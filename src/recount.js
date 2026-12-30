const THRESHOLD_PENCE = 2000;

/**
 * Bins worth walking back to before anything is adjusted: any line that is out
 * by a lot of money, or where nothing at all was scanned.
 */
export function recountList(rows, threshold = THRESHOLD_PENCE) {
  const bins = new Map();
  for (const row of rows) {
    const missing = row.counted === 0 && row.expected > 0;
    if (!missing && Math.abs(row.value) < threshold) continue;
    if (!bins.has(row.bin)) bins.set(row.bin, []);
    bins.get(row.bin).push(row.sku);
  }
  // walk order
  return [...bins]
    .sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }))
    .map(([bin, skus]) => ({ bin, skus: skus.sort() }));
}
