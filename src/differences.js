/**
 * Every sku where the count and the system disagree. A sku we expected but
 * nobody scanned counts as zero. A scanned sku that isn't in the catalogue is
 * returned separately. Discontinued items are left out entirely: nobody
 * counts them any more, and scanning one isn't news.
 */
export function differences(catalog, totals) {
  const rows = [];
  for (const item of catalog.values()) {
    if (item.discontinued) continue;
    const counted = totals.get(item.sku) ?? 0;
    const diff = counted - item.qty;
    if (diff === 0) continue;
    rows.push({
      sku: item.sku,
      name: item.name,
      bin: item.bin,
      expected: item.qty,
      counted,
      diff,
      value: diff * item.unitCost,
    });
  }

  rows.sort((a, b) => Math.abs(b.value) - Math.abs(a.value) || a.sku.localeCompare(b.sku));

  const unknown = [...totals.keys()].filter((sku) => !catalog.has(sku)).sort();
  return { rows, unknown };
}

export function netValue(rows) {
  return rows.reduce((sum, row) => sum + row.value, 0);
}
