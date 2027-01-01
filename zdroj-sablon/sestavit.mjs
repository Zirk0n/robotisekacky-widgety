#!/usr/bin/env node
// Sestaví šablony popisů produktů (widget-<název>-v2.css a .js, widget-bazen.css) ze společného zdroje.
// Použití: node zdroj-sablon/sestavit.mjs            zapíše soubory do kořene repozitáře
//          node zdroj-sablon/sestavit.mjs --kontrola  nic nezapisuje, jen porovná se soubory v repozitáři
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const TADY = dirname(fileURLToPath(import.meta.url));
const KOREN = join(TADY, '..');
// Název šablony ve značkách zdroje -> soubor v kořeni repozitáře (bez přípony).
const SOUBOR = {
  sekacka: 'widget-sekacka-v2', vysavac: 'widget-vysavac-v2', bazen: 'widget-bazen-v2', zavlaha: 'widget-zavlaha-v2',
  'bazen-v1': 'widget-bazen', // starší šablona bazénů, jen styly
};
const ZDROJE = [
  ['sablona-v2.css', 'css', ['sekacka', 'vysavac', 'bazen', 'zavlaha', 'bazen-v1']],
  ['sablona-v2.js', 'js', ['sekacka', 'vysavac', 'bazen', 'zavlaha']],
];
const ZNACKA = /(?:\n|^)\/\*@(vsechny|jen [a-z0-9,-]+)\*\/\n/gm;
const BARVA = /@barva\((#[0-9a-fA-F]{3,8}(?:\|\d+)?)\)|@rgb\((\d+,\d+,\d+(?:\|\d+)?)\)/g;
const { palety, barvy } = JSON.parse(readFileSync(join(TADY, 'barvy.json'), 'utf8'));

function obarvi(text, sablona, soubor) {
  return text.replace(BARVA, (cele, hex, rgb) => {
    const radek = barvy[hex || rgb];
    const hodnota = radek && radek[palety[sablona]];
    if (!hodnota) throw new Error(`${soubor}: barva ${cele} nemá v barvy.json hodnotu pro paletu „${palety[sablona]}“`);
    return hodnota;
  });
}

function sestav(zdroj, soubor, SABLONY) {
  const vystup = Object.fromEntries(SABLONY.map(s => [s, '']));
  let pro = SABLONY, od = 0, m;
  const pridej = text => { for (const s of pro) vystup[s] += text; };
  ZNACKA.lastIndex = 0;
  while ((m = ZNACKA.exec(zdroj))) {
    pridej(zdroj.slice(od, m.index));
    od = m.index + m[0].length;
    if (m[1] === 'vsechny') pro = SABLONY;
    else {
      pro = m[1].slice(4).split(',');
      const cizi = pro.filter(s => !SABLONY.includes(s));
      if (cizi.length) throw new Error(`${soubor}: neznámá šablona „${cizi.join(', ')}“ ve značce ${m[0].trim()}`);
    }
  }
  pridej(zdroj.slice(od));
  for (const s of SABLONY) vystup[s] = obarvi(vystup[s], s, soubor);
  return vystup;
}

const kontrola = process.argv.includes('--kontrola');
let rozdilu = 0, zapsano = 0;
for (const [soubor, pripona, sablony] of ZDROJE) {
  const vystup = sestav(readFileSync(join(TADY, soubor), 'utf8'), soubor, sablony);
  for (const s of sablony) {
    const jmeno = `${SOUBOR[s]}.${pripona}`;
    const cil = join(KOREN, jmeno);
    const stary = existsSync(cil) ? readFileSync(cil, 'utf8') : null;
    if (stary === vystup[s]) continue;
    if (kontrola) { rozdilu++; console.log(`LIŠÍ SE: ${jmeno}`); }
    else { writeFileSync(cil, vystup[s]); zapsano++; console.log(`zapsáno: ${jmeno}`); }
  }
}
if (kontrola) { console.log(rozdilu ? `Rozdílů: ${rozdilu}` : 'Vše se shoduje se zdrojem.'); process.exit(rozdilu ? 1 : 0); }
console.log(zapsano ? `Zapsáno souborů: ${zapsano}` : 'Beze změny.');
