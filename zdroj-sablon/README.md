# Zdroj šablon popisů produktů

Soubory `widget-sekacka-v2`, `widget-vysavac-v2`, `widget-bazen-v2` a `widget-zavlaha-v2` (`.css` i `.js`) a starší `widget-bazen.css` v kořeni repozitáře se neupravují ručně. Sestavují se z této složky a stránky produktů je dál načítají pod stejnými názvy z větve `main`.

| Soubor | K čemu je |
| --- | --- |
| `sablona-v2.css` | společný zdroj stylů všech čtyř šablon |
| `sablona-v2.js` | společný zdroj skriptu všech čtyř šablon |
| `barvy.json` | barvy palet (zelená pro sekačky a vysavače, modrá pro bazény a závlahu) |
| `sestavit.mjs` | sestaví z toho devět souborů v kořeni repozitáře |

Jména šablon ve značkách: `sekacka`, `vysavac`, `bazen`, `zavlaha` a `bazen-v1`. Poslední je starší šablona bazénů (`widget-bazen.css`), kterou načítají dříve založené produkty. Obsahuje jen část pravidel, proto jsou novější pravidla v bloku `/*@jen sekacka,vysavac,bazen,zavlaha*/`. Starší skript `widget-bazen.js` se nesestavuje, upravuje se zvlášť.

## Jak se upravuje

**Změna pro všechny šablony.** Upravte text mimo bloky `/*@jen …*/`. Po sestavení se projeví ve všech čtyřech šablonách, tedy i na starších stránkách produktů.

**Změna jen pro některou šablonu.** Pravidlo dejte do bloku se jménem šablony. Značky musí být samy na řádku.

```css
/*@jen bazen*/
.tips-card li{margin:.35rem 0}
/*@vsechny*/
```

Jmen může být víc (`/*@jen bazen,zavlaha*/`). Když se má existující společné pravidlo lišit, rozdělte ho na dva bloky za sebou, každý pro své šablony, a ukončete je značkou `/*@vsechny*/`.

**Barva.** Barvy, které se mezi paletami liší, jsou ve stylech zapsané jako `@barva(#1b3f20)` nebo `rgba(@rgb(27,63,32),.78)`. V závorce je název barvy, shodný s její hodnotou v zelené paletě. Skutečné hodnoty jsou v `barvy.json`:

```json
"#1b3f20": { "zelena": "#1b3f20", "modra": "#0C4A6E" }
```

Změna barvy u bazénů je tedy změna hodnoty `modra` na jednom řádku. Modrou paletu sdílí bazény (nová i starší šablona) se závlahou. Má-li se barva změnit jen u jedné z nich, použijte blok `/*@jen …*/`, nebo v `barvy.json` přidejte šabloně vlastní paletu (`palety`) a doplňte její hodnotu ke každé barvě.

## Sestavení a nasazení

```bash
node zdroj-sablon/sestavit.mjs             # zapíše widget-*-v2.css, .js a widget-bazen.css
node zdroj-sablon/sestavit.mjs --kontrola  # jen ověří, že soubory odpovídají zdroji
```

Po sestavení zkontrolujte `git diff`, udělejte commit a push do `main` a vyprázdněte mezipaměť jsDelivr pro změněné soubory:

```bash
curl https://purge.jsdelivr.net/gh/Zirk0n/robotisekacky-widgety@main/widget-bazen-v2.css
```

Když `--kontrola` hlásí rozdíl, někdo upravil sestavený soubor ručně. Jeho změnu přeneste do zdroje a sestavte znovu, jinak ji příští sestavení přepíše.
