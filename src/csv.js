const FIELDS = ['sku', 'name', 'bin', 'expected', 'counted', 'diff', 'value'];

const cell = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replaceAll('"', '""')}"` : String(v));

// value goes out in pounds so it sums straight away in a spreadsheet
export function toCsv(rows) {
  const body = rows.map((row) =>
    FIELDS.map((f) => cell(f === 'value' ? (row.value / 100).toFixed(2) : row[f])).join(','),
  );
  return [FIELDS.join(','), ...body].join('\n');
}
