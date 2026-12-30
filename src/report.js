import { netValue } from './differences.js';

const money = (pence) => `${pence < 0 ? '-' : ''}£${(Math.abs(pence) / 100).toFixed(2)}`;
// a plus sign makes overs stand out from shorts
const signed = (n) => (n > 0 ? `+${n}` : String(n));

export function renderReport({ rows, unknown }) {
  if (rows.length === 0 && unknown.length === 0) return 'Count matches the system.';

  const lines = ['SKU       Bin    Expected  Counted  Diff   Value'];
  for (const r of rows) {
    lines.push(
      [
        r.sku.padEnd(9),
        r.bin.padEnd(6),
        String(r.expected).padStart(8),
        String(r.counted).padStart(8),
        signed(r.diff).padStart(5),
        ` ${money(r.value)}  ${r.name}`,
      ].join(' '),
    );
  }
  const short = rows.filter((r) => r.diff < 0).length;
  lines.push('', `Lines short: ${short}, lines over: ${rows.length - short}`);
  lines.push(`Net difference: ${money(netValue(rows))}`);
  if (unknown.length > 0) lines.push(`Not in the system: ${unknown.join(', ')}`);
  return lines.join('\n');
}
