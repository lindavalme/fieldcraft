/* Runs axe on the built app (dist/) at 390 wide for four tabs and fails on any problem that is not in the known list.
   Run `npm run build:web` first. Set CHROMIUM_PATH to use an installed Chromium. */
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { createRequire } from 'node:module';

const axeSource = await readFile(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const KNOWN = JSON.parse(await readFile(new URL('./a11y-known.json', import.meta.url), 'utf8'));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff': 'font/woff', '.webp': 'image/webp' };
const root = join(process.cwd(), 'dist');
const server = createServer(async (req, res) => {
  const path = new URL(req.url, 'http://x').pathname;
  try { const f = await readFile(join(root, path === '/' ? 'index.html' : path)); res.writeHead(200, { 'content-type': types[extname(path)] ?? (path === '/' ? 'text/html' : 'application/octet-stream') }); res.end(f); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const url = `http://localhost:${server.address().port}/?embed=1&cover=0`;

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto(url); await page.waitForTimeout(2000);
let fresh = 0;
for (const tab of [null, 'Pathway', 'Insights', 'Discover']) {
  if (tab) { await page.getByRole('button', { name: tab }).first().click(); await page.waitForTimeout(1000); }
  await page.evaluate(axeSource);
  const { violations } = await page.evaluate(() => axe.run({ exclude: ['.fbar'] }, { resultTypes: ['violations'] }));
  for (const v of violations) {
    const known = KNOWN[v.id] !== undefined;
    console.log(`${known ? 'known' : 'NEW  '} ${tab ?? 'Home'}: ${v.impact} ${v.id} (${v.nodes.length}) ${v.nodes[0].target.join(' ').slice(0, 70)}`);
    if (!known) fresh++;
  }
}
await browser.close(); server.close();
if (fresh) { console.error(`${fresh} new accessibility problem(s). Fix them, or add the rule to scripts/a11y-known.json with a reason.`); process.exit(1); }
console.log('No new accessibility problems.');
