/* Starlit Coach: keeps this app's saved data separate from Starlit Living.
   Both apps live on the same website (longzdalez.github.io), so they would share browser storage.
   The shared code saves under names starting "sl_"; here those become "sc_" instead.
   Must load before every other script. */
(() => {
  const swap = k => (typeof k === 'string' && k.startsWith('sl_')) ? 'sc_' + k.slice(3) : k;
  const p = Storage.prototype, get = p.getItem, set = p.setItem, del = p.removeItem;
  p.getItem = function (k) { return get.call(this, swap(k)); };
  p.setItem = function (k, v) { return set.call(this, swap(k), v); };
  p.removeItem = function (k) { return del.call(this, swap(k)); };
})();
