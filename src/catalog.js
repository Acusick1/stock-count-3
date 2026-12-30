export function loadCatalog(items) {
  const catalog = new Map();
  for (const item of items) {
    if (!item.sku) throw new Error('item without a sku');
    if (catalog.has(item.sku)) throw new Error(`duplicate sku ${item.sku}`);
    for (const field of ['qty', 'unitCost']) {
      const value = item[field] ?? 0;
      // the stock system occasionally exports negatives after a bad adjustment
      if (!Number.isInteger(value) || value < 0) {
        throw new Error(`${item.sku}: bad ${field} ${value}`);
      }
    }
    catalog.set(item.sku, {
      sku: item.sku,
      name: item.name,
      bin: item.bin ?? '-',
      qty: item.qty ?? 0,
      unitCost: item.unitCost ?? 0,
      discontinued: Boolean(item.discontinued),
    });
  }
  return catalog;
}
