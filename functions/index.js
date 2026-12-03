// Starlit Coach: server functions (Firebase Cloud Functions + Stripe Connect).
// Clients pay the app; each hour is held by the app and the trainer's share
// (after the app's cut) is sent to them when the client confirms a session.
// Settings come from functions/.env (written by the GitHub deploy workflow):
//   STRIPE_SECRET, STRIPE_WEBHOOK_SECRET, APP_URL
const { onCall, onRequest, HttpsError } = require('firebase-functions/v2/https');
const { setGlobalOptions } = require('firebase-functions/v2');
const admin = require('firebase-admin');
const Stripe = require('stripe');
const { useHours, split, hoursLeft } = require('./money');

admin.initializeApp();
setGlobalOptions({ region: 'europe-west2', maxInstances: 5 });
const db = admin.firestore();
const stripe = () => new Stripe(process.env.STRIPE_SECRET);
const APP = () => (process.env.APP_URL || 'https://longzdalez.github.io/Starlit-Coach/').replace(/\/?$/, '/');
const pairId = (c, t) => `${c}_${t}`;
const newRoom = () => 'StarlitCoach-' + require('crypto').randomBytes(8).toString('hex');

const signedIn = req => { if (!req.auth) throw new HttpsError('unauthenticated', 'Please sign in.'); return req.auth.uid; };
const isAdmin = async uid => (await db.doc('admins/' + uid).get()).exists;
async function settings() { const s = await db.doc('settings/app').get(); return { cut: 0.2, bundles: [1, 5, 10], ...(s.exists ? s.data() : {}) }; }

/* ---------- Trainers: Stripe payouts set-up ---------- */
exports.connectLink = onCall(async req => {
  const uid = signedIn(req);
  const t = await db.doc('trainers/' + uid).get();
  if (!t.exists) throw new HttpsError('permission-denied', 'Only approved trainers can set up payouts.');
  const privRef = db.doc('trainerPrivate/' + uid);
  let acct = ((await privRef.get()).data() || {}).stripeAccount;
  const s = stripe();
  if (!acct) {
    const user = await admin.auth().getUser(uid);
    const a = await s.accounts.create({
      type: 'express', country: 'GB', email: user.email,
      capabilities: { transfers: { requested: true } },
      business_type: 'individual', metadata: { uid },
    });
    acct = a.id;
    await privRef.set({ stripeAccount: acct }, { merge: true });
  }
  const link = await s.accountLinks.create({ account: acct, type: 'account_onboarding', refresh_url: APP() + '?payouts=retry', return_url: APP() + '?payouts=done' });
  return { url: link.url };
});

exports.connectDashboard = onCall(async req => {
  const uid = signedIn(req);
  const acct = ((await db.doc('trainerPrivate/' + uid).get()).data() || {}).stripeAccount;
  if (!acct) throw new HttpsError('failed-precondition', 'Payouts are not set up yet.');
  const link = await stripe().accounts.createLoginLink(acct);
  return { url: link.url };
});

// Re-check a trainer's Stripe status (also done automatically by the webhook).
exports.connectRefresh = onCall(async req => {
  const uid = signedIn(req);
  const acct = ((await db.doc('trainerPrivate/' + uid).get()).data() || {}).stripeAccount;
  if (!acct) return { payouts: false };
  const a = await stripe().accounts.retrieve(acct);
  const payouts = a.capabilities && a.capabilities.transfers === 'active' && !!a.details_submitted;
  await db.doc('trainers/' + uid).set({ payouts }, { merge: true });
  return { payouts };
});

/* ---------- Clients: buy hours with a trainer ---------- */
exports.buyHours = onCall(async req => {
  const uid = signedIn(req);
  const { trainerId, hours } = req.data || {};
  const cfg = await settings();
  if (!cfg.bundles.includes(Number(hours))) throw new HttpsError('invalid-argument', 'Please choose one of the hour bundles.');
  const t = (await db.doc('trainers/' + trainerId).get()).data();
  if (!t || t.status !== 'live' || !t.payouts) throw new HttpsError('failed-precondition', 'That trainer is not taking bookings right now.');
  const me = (await db.doc('users/' + uid).get()).data();
  if (!me) throw new HttpsError('failed-precondition', 'Please finish creating your account first.');
  if (me.status === 'paused') throw new HttpsError('permission-denied', 'Your account is paused. Please get in touch.');
  const user = await admin.auth().getUser(uid);
  const meta = { clientId: uid, trainerId, hours: String(hours), rate: String(t.rate) };
  const session = await stripe().checkout.sessions.create({
    mode: 'payment',
    line_items: [{ quantity: Number(hours), price_data: { currency: 'gbp', unit_amount: t.rate, product_data: { name: `Coaching hour with ${t.name}`, description: 'Starlit Coach one-to-one coaching' } } }],
    customer_email: user.email, client_reference_id: uid, metadata: meta,
    payment_intent_data: { transfer_group: 'client_' + uid, metadata: meta },
    success_url: APP() + '?paid=1', cancel_url: APP() + '?paid=0',
  });
  return { url: session.url };
});

/* ---------- Stripe tells us about payments and trainer accounts ---------- */
exports.stripeWebhook = onRequest(async (req, res) => {
  let event;
  try { event = stripe().webhooks.constructEvent(req.rawBody, req.headers['stripe-signature'], process.env.STRIPE_WEBHOOK_SECRET); }
  catch (e) { res.status(400).send('Bad signature'); return; }
  try {
    if (event.type === 'checkout.session.completed' && event.data.object.payment_status === 'paid') await paid(event.data.object);
    if (event.type === 'account.updated') {
      const a = event.data.object;
      const q = await db.collection('trainerPrivate').where('stripeAccount', '==', a.id).limit(1).get();
      if (!q.empty) await db.doc('trainers/' + q.docs[0].id).set({ payouts: a.capabilities && a.capabilities.transfers === 'active' && !!a.details_submitted }, { merge: true });
    }
    res.json({ received: true });
  } catch (e) { console.error(e); res.status(500).send('Error'); }
});

async function paid(cs) {
  const { clientId, trainerId } = cs.metadata || {};
  const hours = Number(cs.metadata.hours), rate = Number(cs.metadata.rate);
  if (!clientId || !trainerId || !hours) return;
  const pi = await stripe().paymentIntents.retrieve(cs.payment_intent);
  const charge = typeof pi.latest_charge === 'string' ? pi.latest_charge : pi.latest_charge.id;
  const payRef = db.doc('payments/' + cs.id);
  await db.runTransaction(async tx => {
    if ((await tx.get(payRef)).exists) return;   // already handled
    const pid = pairId(clientId, trainerId);
    const credRef = db.doc('credits/' + pid), chatRef = db.doc('chats/' + pid), planRef = db.doc('plans/' + clientId), userRef = db.doc('users/' + clientId);
    const [cred, chat, plan] = await Promise.all([tx.get(credRef), tx.get(chatRef), tx.get(planRef)]);
    const lots = [...((cred.data() || {}).lots || []), { charge, hoursLeft: hours, perHour: Math.round(cs.amount_total / hours), at: Date.now() }];
    tx.set(credRef, { clientId, trainerId, lots, hours: hoursLeft(lots), updatedAt: Date.now() });
    tx.set(payRef, { clientId, trainerId, hours, rate, amount: cs.amount_total, charge, at: Date.now() });
    tx.set(userRef, { trainerId, status: 'active' }, { merge: true });
    if (!chat.exists) tx.set(chatRef, { clientId, trainerId, room: newRoom(), lastAt: 0, lastText: '', lastFrom: '', seenClient: 0, seenTrainer: 0 });
    if (!plan.exists) tx.set(planRef, { items: [], ticks: {}, note: '', updatedAt: Date.now() });
  });
}

/* ---------- Sessions: client confirms, trainer is paid ---------- */
async function confirm(sessionId, byUid, asAdmin) {
  const ref = db.doc('sessions/' + sessionId);
  const cfg = await settings();
  const result = await db.runTransaction(async tx => {
    const snap = await tx.get(ref);
    const s = snap.data();
    if (!s) throw new HttpsError('not-found', 'Session not found.');
    if (!asAdmin && s.clientId !== byUid) throw new HttpsError('permission-denied', 'Not your session.');
    if (s.status !== 'logged' && !(asAdmin && s.status === 'disputed')) throw new HttpsError('failed-precondition', 'This session has already been dealt with.');
    const credRef = db.doc('credits/' + pairId(s.clientId, s.trainerId));
    const cred = (await tx.get(credRef)).data() || { lots: [] };
    const t = (await tx.get(db.doc('trainers/' + s.trainerId))).data() || {};
    const r = useHours(cred.lots || [], s.minutes / 60);
    if (!r) throw new HttpsError('failed-precondition', 'Not enough hours left. Please buy more hours first.');
    const value = r.used.reduce((a, u) => a + u.value, 0);
    const cut = typeof t.cut === 'number' ? t.cut : cfg.cut;
    const { fee, share } = split(value, cut);
    tx.set(credRef, { ...cred, lots: r.lots, hours: hoursLeft(r.lots), updatedAt: Date.now() });
    tx.update(ref, { status: 'confirmed', confirmedAt: Date.now(), confirmedBy: byUid, value, fee, share, cut, used: r.used, paid: false });
    return { s, used: r.used, value, share };
  });
  // Pay the trainer their share, from the client's own payment(s).
  const acct = ((await db.doc('trainerPrivate/' + result.s.trainerId).get()).data() || {}).stripeAccount;
  const transfers = [];
  let left = result.share;
  for (const [i, u] of result.used.entries()) {
    const amt = i === result.used.length - 1 ? left : Math.round(result.share * u.value / (result.value || 1));
    left -= amt;
    if (amt <= 0 || !acct) continue;
    const tr = await stripe().transfers.create({ amount: amt, currency: 'gbp', destination: acct, source_transaction: u.charge, transfer_group: 'client_' + result.s.clientId, metadata: { sessionId } }, { idempotencyKey: `session-${sessionId}-${i}` });
    transfers.push(tr.id);
  }
  await ref.update({ paid: !!acct && transfers.length > 0, transfers });
  return { ok: true };
}

exports.confirmSession = onCall(async req => confirm(String((req.data || {}).sessionId), signedIn(req), false));

exports.resolveSession = onCall(async req => {
  const uid = signedIn(req);
  if (!(await isAdmin(uid))) throw new HttpsError('permission-denied', 'Owner only.');
  const { sessionId, action } = req.data || {};
  if (action === 'confirm') return confirm(String(sessionId), uid, true);
  if (action === 'void') { await db.doc('sessions/' + sessionId).update({ status: 'void', voidedBy: uid, voidedAt: Date.now() }); return { ok: true }; }
  throw new HttpsError('invalid-argument', 'Unknown action.');
});
