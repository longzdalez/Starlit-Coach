// Starlit Coach: the money maths, kept separate so it can be tested on its own.
// All amounts are in pence.

// Clients buy hours in "lots" (one per payment). A confirmed session uses hours
// from the oldest lot first. Returns the new lots and what was used from each.
function useHours(lots, hours) {
  const out = lots.map(l => ({ ...l }));
  const used = [];
  let need = hours;
  for (const lot of out) {
    if (need <= 1e-9) break;
    const take = Math.min(lot.hoursLeft, need);
    if (take <= 0) continue;
    lot.hoursLeft = +(lot.hoursLeft - take).toFixed(4);
    need = +(need - take).toFixed(4);
    used.push({ charge: lot.charge, hours: take, value: Math.round(take * lot.perHour) });
  }
  if (need > 1e-6) return null;   // not enough hours
  return { lots: out.filter(l => l.hoursLeft > 1e-6), used };
}

// Split a session's value between the app owners (the cut) and the trainer.
function split(value, cut) {
  const c = Math.min(Math.max(Number(cut) || 0, 0), 0.9);
  const fee = Math.round(value * c);
  return { fee, share: value - fee };
}

const hoursLeft = lots => +(lots || []).reduce((a, l) => a + l.hoursLeft, 0).toFixed(2);

module.exports = { useHours, split, hoursLeft };
