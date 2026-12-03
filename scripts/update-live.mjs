// Collects Dark War: Survival gift codes from public code-list pages
// and writes them to data/live.json. Run by .github/workflows/update-live.yml.
import { readFile, writeFile } from 'node:fs/promises';

const SOURCES = [
  { name: 'Pocket Gamer', url: 'https://www.pocketgamer.com/dark-war-survival/codes/' },
  { name: 'MrGuider', url: 'https://www.mrguider.org/codes/dark-war-survival-codes/' },
  { name: 'LDShop', url: 'https://www.ldshop.gg/blog/dark-war-survival/dark-war-survival-codes.html' },
];
const OUT = 'data/live.json';
const STOP = new Set(['ACTIVE', 'EXPIRED', 'UPDATE', 'UPDATED', 'HTTPS', 'WORKING', 'REWARDS', 'REWARD',
  'CODES', 'GIFT', 'REDEEM', 'STATUS', 'UID', 'FAQ', 'NEW', 'VALID', 'CONFIRM', 'LOGIN', 'SETTINGS',
  'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER',
  'NOVEMBER', 'DECEMBER', 'RUBIES', 'DIAMONDS', 'SPEEDUPS', 'NOTE', 'TIP', 'IMPORTANT']);

function activePart(html) {
  // Keep the page from the first "active/working codes" heading up to the first "expired" heading.
  const start = html.search(/(active|working|valid)[^<]{0,40}codes?/i);
  let s = start >= 0 ? html.slice(start) : html;
  const end = s.search(/expired/i);
  return end > 0 ? s.slice(0, end) : s;
}

function extract(html) {
  const part = activePart(html);
  const found = new Set();
  const re = /<(strong|b|code|td|li)[^>]*>\s*([A-Z0-9]{5,20})\s*(?:<|[\s:=–—-])/g;
  let m;
  while ((m = re.exec(part))) {
    const c = m[2];
    if (STOP.has(c) || !/[A-Z]/.test(c)) continue;
    if (!/\d/.test(c) && c.length < 6) continue;
    found.add(c);
  }
  return [...found];
}

async function main() {
  let prev = null;
  try { prev = JSON.parse(await readFile(OUT, 'utf8')); } catch {}
  const map = new Map();
  const sources = [];
  for (const s of SOURCES) {
    try {
      const r = await fetch(s.url, { headers: { 'user-agent': 'Mozilla/5.0 (dws-bio-banner code checker; +https://github.com/crrrowz/dws-bio-banner)' } });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const codes = extract(await r.text());
      for (const c of codes) (map.get(c) || map.set(c, []).get(c)).push(s.name);
      sources.push({ name: s.name, url: s.url, ok: true, count: codes.length });
    } catch (e) {
      sources.push({ name: s.name, url: s.url, ok: false, error: String(e.message || e) });
    }
  }
  if (!sources.some(s => s.ok) && prev) { console.log('All sources failed, keeping previous data.'); return; }
  const codes = [...map.entries()]
    .map(([code, from]) => ({ code, sources: from }))
    .sort((a, b) => b.sources.length - a.sources.length || a.code.localeCompare(b.code))
    .slice(0, 20);
  const data = { checked: new Date().toISOString(), giftCenter: 'https://darkwar-survival.com/giftCenter/', codes, sources };
  await writeFile(OUT, JSON.stringify(data, null, 2) + '\n');
  console.log(JSON.stringify(data, null, 2));
}
main();
