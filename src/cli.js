import { readFileSync } from 'node:fs';
import { loadCatalog } from './catalog.js';
import { tallyScans } from './counts.js';
import { differences } from './differences.js';
import { renderReport } from './report.js';
import { recountList } from './recount.js';
import { toCsv } from './csv.js';

const args = process.argv.slice(2);
const flags = args.filter((a) => a.startsWith('--'));
const [systemFile, countFile] = args.filter((a) => !a.startsWith('--'));

if (!systemFile || !countFile) {
  console.error('usage: node src/cli.js <system.json> <count.json> [--csv | --recount]');
  process.exit(2);
}

const json = (file) => JSON.parse(readFileSync(file, 'utf8'));
const result = differences(loadCatalog(json(systemFile)), tallyScans(json(countFile)));

if (flags.includes('--csv')) console.log(toCsv(result.rows));
else if (flags.includes('--recount')) {
  for (const { bin, skus } of recountList(result.rows)) console.log(`${bin}: ${skus.join(', ')}`);
} else console.log(renderReport(result));
