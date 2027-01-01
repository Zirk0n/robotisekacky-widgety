// Mapa „URL produktu → hlavní fotka“ z veřejného feedu pro Heureku (bez API klíče).
// Web-v2.js ji používá tam, kde Shoptet fotku nevykreslí (blok „Nejprodávanější“ v kategoriích).
// Fotka se bere ve velikosti „detail“ (≈ 423 px, cca 30 kB) místo „orig“ z feedu.
// Kopie v repu robotisekacky-widgety: scripts/obrazky-sber.mjs (GitHub Action .github/workflows/obrazky.yml denně).
// Použití: node obrazky-sber.mjs data/obrazky.json
import fs from 'node:fs';
const out = process.argv[2] || 'data/obrazky.json';
const FEED = 'https://www.robotisekacky.cz/heureka/export/products.xml';
// Feed se občas vrátí prázdný (Shoptet ho zrovna generuje) → až 4 pokusy s pauzou.
// Záložní cesta (1. 1. 2027): Shoptet stroje GitHubu občas odmítá (HTTP 403). Když přímé stažení neprojde,
// přečte feed náš n8n (workflow „Web – čtení stránek e-shopu pro sběr“). Jeho adresa je v tajné hodnotě
// SBER_ZALOHA_URL v GitHub Actions a nikam se nevypisuje. SBER_JEN_ZALOHA=1 přímé stažení přeskočí (zkouška).
const ZALOHA = process.env.SBER_ZALOHA_URL || '';
async function pokusO(adresa, popis) {
  try {
    const res = await fetch(adresa, { headers: { 'cache-control': 'no-cache' } });
    const text = await res.text();
    const pocet = text.split('<SHOPITEM>').length - 1;
    console.log(`${popis}: HTTP ${res.status}, ${text.length} B, položek ${pocet}`);
    return res.ok && pocet >= 50 ? text : '';
  } catch (e) {
    console.log(`${popis}: chyba stažení`);
    return '';
  }
}
async function stahni() {
  for (let pokus = 1; pokus <= 4; pokus++) {
    let text = process.env.SBER_JEN_ZALOHA && ZALOHA ? '' : await pokusO(FEED, `pokus ${pokus}`);
    if (!text && ZALOHA) text = await pokusO(`${ZALOHA}?co=feed`, `pokus ${pokus} záložní cestou`);
    if (text) return text;
    if (pokus < 4) await new Promise(r => setTimeout(r, 120000));
  }
  return '';
}
const xml = await stahni();
const map = {};
for (const it of xml.split('<SHOPITEM>').slice(1)) {
  const url = (it.match(/<URL>\s*([^<\s]+)\s*<\/URL>/) || [])[1];
  const img = (it.match(/<IMGURL>\s*([^<\s]+)\s*<\/IMGURL>/) || [])[1];
  if (!url || !img) continue;
  const path = new URL(url).pathname;
  // Jen fotky z úložiště e-shopu: cizí adresa se do mapy nedostane, ani kdyby ji feed nebo záložní cesta vrátily.
  if (!img.startsWith('https://cdn.myshoptet.com/usr/www.robotisekacky.cz/')) continue;
  if (!map[path]) map[path] = img.replace('/user/shop/orig/', '/user/shop/detail/').replace(/\?.*$/, '');
}
const n = Object.keys(map).length;
if (n < 50) { console.error('Podezřele málo položek (' + n + ') – nezapisuji'); process.exit(1); }
fs.writeFileSync(out, JSON.stringify({ aktualizovano: new Date().toISOString().slice(0, 10), pocet: n, obrazky: map }));
console.log('obrázků:', n, '→', out);
