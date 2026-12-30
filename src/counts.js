// Scanners send one entry per beep or one per box, so add them up per sku.
export function tallyScans(scans) {
  const totals = new Map();
  for (const { sku: scanned, qty = 1 } of scans) {
    // hand typed codes come through in lower case or with stray spaces
    const sku = String(scanned ?? '').trim().toUpperCase();
    if (!sku) throw new Error('scan without a sku');
    if (!Number.isInteger(qty) || qty < 0) {
      throw new Error(`bad quantity for ${sku}: ${qty}`);
    }
    totals.set(sku, (totals.get(sku) ?? 0) + qty);
  }
  return totals;
}
