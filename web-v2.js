/* robotisekacky.cz – celoplošná vrstva vzhledu v2 (15. 10. 2026)
   Zdroj pravdy: Firma/nastroje/web/web-v2.js → repo Zirk0n/robotisekacky-widgety/web-v2.js (načítá se ze zápatí, pinovaný hash).
   Obsah: 1) horní kontaktní lišta  2) menu v našem vzhledu  3) produktové karty (všude)  4) kategorie: filtry
   (desktop rozbalené, mobil sbalené), posuvníky u číselných parametrů, vzhled  5) patička.
   Barvy: tmavě zelená #1b3f20, zelená #86BB41, rámeček #e6f0db, světlé pozadí #f2f7ec. */
(function () {
  if (window.__rsWeb2) return; window.__rsWeb2 = 1;
  var FOTO = 'https://cdn.jsdelivr.net/gh/Zirk0n/robotisekacky-widgety@main/img/hp/michael-bohacek-profil-2026.webp';
  var TEL = '+420792325839', TELT = '+420 792 325 839', MAIL = 'info@robotisekacky.cz';
  /* barvy a tvary bereme z design tokenů (:root níže) – jediné místo pro změnu vzhledu */
  var G = 'var(--rs-g)', L = 'var(--rs-l)', LINE = 'var(--rs-line)';
  var CSS = '' +
    /* 29. 11. 2026 (Michael schválil 29. 11.; návrh z 25. 11.): vzdušnější výpis – větší mezery mezi kartami jen od 768 px
       (na mobilu by delší stránka odrazovala od rolování – Kvasnička), Porovnat jako nenápadný odkaz, bez štítků AKCE a TIP
       (slevu říká pilulka −%); ikony rozcestníku potřeb bez podkladu (méně rámečků). */
    '@media(min-width:768px){html:root body .products-block .product{padding:15px!important}}' +
    'html:root body #products .rs-cmp-t{border:0!important;background:none!important;box-shadow:none!important;padding:0!important;margin-top:10px!important;font-weight:600!important;color:#6b7468!important;font-size:13px!important}' +
    'html:root body #products .flags .flag-action,html:root body #products .flags .flag-tip{display:none!important}' +
    'html:root body #products .p .image{margin-bottom:6px!important}' +
    'html:root body .rsn .rsn__c svg{background:none!important;padding:0!important;width:30px!important;height:30px!important;flex:0 0 30px!important;stroke-width:1.5!important;border-radius:0!important}' +
    /* 11. 11. (Michael): šipka hledání se při najetí posouvala (obecný hover tlačítek přebil transform) */
    'html:root body #header#header#header#header .rs-hs .btn-arrow-right.btn-arrow-right.btn-arrow-right,html:root body #header#header#header#header .rs-hs .btn-arrow-right.btn-arrow-right.btn-arrow-right:hover,html:root body #header#header#header#header .rs-hs .btn-arrow-right.btn-arrow-right.btn-arrow-right:focus,html:root body #header#header#header#header .rs-hs .btn-arrow-right.btn-arrow-right.btn-arrow-right:active{--rs-btn-lift:translateY(-50%)!important;transform:translateY(-50%)!important;top:50%!important}' +
    /* „Zobrazit všechny podobné / související produkty“ – místo svítivě zeleného tlačítka šablony obrysové tlačítko webu */
    'html:root body .browse-p .p-all,html:root body .browse-p a.btn.p-all{display:inline-flex!important;align-items:center;justify-content:center;width:auto!important;max-width:100%;margin:14px auto 0!important;padding:11px 22px!important;background:#fff!important;color:var(--rs-g)!important;border:2px solid var(--rs-g)!important;border-radius:999px!important;font-size:15px!important;font-weight:700!important;text-transform:none!important;letter-spacing:0!important;line-height:1.3!important;box-shadow:none!important;text-align:center}html:root body .browse-p .p-all:hover{background:var(--rs-g)!important;color:#fff!important}.browse-p{text-align:center}' +
    '.rs-rel-off{display:none!important}' +
    /* --- 0) design tokeny: od 21. 10. 2026 JEN ve web-global.css (zdroj Firma/nastroje/web/tokeny-a-tlacitka.css).
       Tady je nedefinovat – web-v2 se načítá později a přebil by je. Tlačítka celého webu se stylují tamtéž. --- */
    /* hodnoty převzaté ze šablon produktů v2 (widget-*-v2.css: karta hover, tlačítka) – Michael 16. 10. 2026: prvky brát ze šablon */
    '.rsh-cta a,.rso-c a,.rs-foot__btn,.rs-topbar__kontakt,.products-block .btn-cart,.products-block .p-tools .btn,.type-detail .p-to-cart-block .add-to-cart-button,.rsr__btn{transition:transform var(--rs-ease),box-shadow var(--rs-ease),background var(--rs-ease)!important}' +
    '.rsh-cta a:hover,.rso-c a:hover,.rs-foot__btn:hover,.products-block .btn-cart:hover,.products-block .p-tools .btn:hover,.type-detail .p-to-cart-block .add-to-cart-button:hover,.rsr__btn:hover{transform:translateY(-2px)!important;box-shadow:var(--rs-btn-shadow)!important}' +
    /* jednotný hover všech karet – stejný jako u produktů (Michael 16. 10. 2026) */
    '.products-block .product .p,.subcategories.with-image li a,.benefitBanner__item,.rsv-t,.rss-c,.rsz-c,.rsr__card,.in-index .homepage-blog-wrapper .news-item>a,.in-index .next-to-carousel-banners .banner-wrapper a,#navigation .rs-mega>li:not(.rs-mega__foot)>a,.rs-foot__heu{transition:transform var(--rs-ease),box-shadow var(--rs-ease),border-color var(--rs-ease)!important}' +
    '.products-block .product .p:hover,.subcategories.with-image li a:hover,.benefitBanner__item:hover,.rsv-t:hover,.rss-c:hover,.rsz-c:hover,.rsr__card:hover,.in-index .homepage-blog-wrapper .news-item>a:hover,.in-index .next-to-carousel-banners .banner-wrapper a:hover,.rs-foot__heu:hover{transform:var(--rs-lift)!important;box-shadow:var(--rs-shadow-hover)!important}' +
    '#navigation .rs-mega>li:not(.rs-mega__foot)>a:hover{background:#fff!important;transform:translateY(-2px);box-shadow:var(--rs-shadow-hover)}' +
    '@media(hover:none){.products-block .product .p:hover,.subcategories.with-image li a:hover,.benefitBanner__item:hover,.rsv-t:hover,.rss-c:hover,.rsz-c:hover,.rsr__card:hover{transform:none!important}}' +
    /* --- 17. 10. 2026: sjednocení hoverů menu, Více, ikony, šipky karuselu, zaškrtávátka, MIME podpis --- */
    '@media(min-width:992px){#navigation .menu-level-1>li>a{transition:transform var(--rs-ease),box-shadow var(--rs-ease),background var(--rs-ease)!important}' +
    '#navigation .menu-level-1>li:hover>a,#navigation .menu-level-1>li.exp>a{background:#fff!important;transform:translateY(-2px);box-shadow:var(--rs-shadow-hover)}' +
    '#header .navigation-buttons>a:not(.heureka-header-seal),#header .navigation-buttons>button{width:46px!important;height:46px!important;margin:17px 2px!important;border-radius:50%!important;display:grid!important;place-items:center;transition:transform var(--rs-ease),box-shadow var(--rs-ease)!important}' +
    '#header .navigation-buttons>a:not(.heureka-header-seal):hover,#header .navigation-buttons>button:hover{background:#fff!important;transform:translateY(-2px);box-shadow:var(--rs-shadow-hover)!important}' +
    '.menu-helper:hover>span{background:#fff!important;transform:translateY(-2px);box-shadow:var(--rs-shadow-hover)}.menu-helper>span{transition:transform var(--rs-ease),box-shadow var(--rs-ease)}}' + /* konec @media(min-width:992px) – chybějící závorka 17. 10. rozbila mobil */
    /* rozbalené „Více“ – kompaktní seznam s malými logy */
    '.menu-helper .menu-level-1{min-width:300px;max-height:70vh;overflow:auto!important;text-align:left!important}.menu-helper .menu-level-1>li{text-align:left!important}.menu-helper .menu-level-1>li>a{display:flex!important;justify-content:flex-start!important;text-align:left!important;font-weight:800!important;font-size:15px!important}' +
    '.menu-helper .menu-level-2{position:static!important;display:block!important;box-shadow:none!important;border:0!important;padding:0 0 6px 10px!important;margin:0!important;width:auto!important;background:transparent!important}' +
    '.menu-helper .menu-level-2>li>a{display:flex!important;align-items:center;gap:10px;padding:6px 10px!important;border-radius:10px;font-size:14px!important;font-weight:600!important;color:var(--rs-g)!important;text-align:left!important}' +
    '.menu-helper .menu-level-2>li>a:hover{background:var(--rs-soft)!important}' +
    '.menu-helper .menu-level-2 img,.menu-helper .rs-mega__img img{max-width:34px!important;max-height:22px!important;width:auto!important;height:auto!important}' +
    '.menu-helper .rs-mega__img{flex:0 0 40px;width:40px;height:28px;border-radius:8px;background:#fff;border:1px solid var(--rs-line);display:grid;place-items:center}' +
    '.menu-helper .rs-mega__foot{display:none!important}' +
    /* šipky hlavního karuselu = šipky šablon produktů */
    '.carousel .carousel-control,#carousel .carousel-control{width:46px!important;height:46px!important;border-radius:50%!important;top:50%!important;bottom:auto!important;transform:translateY(-50%);background:rgba(27,63,32,.80)!important;border:1px solid rgba(255,255,255,.6)!important;box-shadow:0 14px 28px rgba(0,0,0,.18)!important;opacity:1!important;display:grid!important;place-items:center;transition:transform var(--rs-ease),box-shadow var(--rs-ease),background var(--rs-ease)!important}' +
    '.carousel .carousel-control.left{left:18px!important}.carousel .carousel-control.right{right:18px!important}' +
    '.carousel .carousel-control:hover{transform:translateY(-50%) scale(1.04);box-shadow:0 16px 32px rgba(0,0,0,.28)!important;background:rgba(27,63,32,.92)!important}' +
    '.carousel .carousel-control>*,.carousel .carousel-control::before{display:none!important}' +
    '.carousel .carousel-control::after{content:"❮"!important;display:block!important;position:static!important;color:#fff!important;font-size:18px!important;line-height:1!important;background:none!important;border:0!important;width:auto!important;height:auto!important;transform:none!important}' +
    '.carousel .carousel-control.right::after{content:"❯"!important}' +
    /* zaškrtávátka: kroužek, po výběru zelená tečka; šablonové čtverečky pryč */
    '#filters label.filter-label::before,#filters label.filter-label::after,#filters input+label::before,#filters input+label::after{display:none!important;content:none!important}' +
    '#filters label.filter-label{padding-left:2px!important;margin-left:0!important}' +
    '#filters input[type=checkbox]:checked{background:radial-gradient(circle,var(--rs-l) 0 5px,#fff 5.5px)!important;border-color:var(--rs-g)!important}' +
    '#filters input[type=checkbox]:checked::after{display:none!important}' +
    /* podpis agentury v patičce – Michael 17. 10. 2026: nechat jen Shoptet */
    '#signature>span,#signature a[href*="mime"],#signature img[src*="mime"]{display:none!important}' +
    /* loga v kartách podkategorií větší */
    '.subcategories.with-image .image{height:72px!important}.subcategories.with-image .image img{max-width:150px!important;max-height:64px!important}' +
    /* --- košík a objednávka (17. 10. 2026) – jazyk šablon v2 --- */
    '.cart-header{display:flex!important;gap:10px;border:0!important;margin:10px 0 22px!important}' +
    '.cart-header .step{flex:1;border:1px solid var(--rs-line)!important;border-radius:var(--rs-pill)!important;background:#fff!important;text-align:center;padding:12px 16px!important;color:var(--rs-muted)!important;font-weight:700;box-shadow:none!important}' +
    '.cart-header .step::before,.cart-header .step::after{display:none!important}' +
    '.cart-header .step{flex:1 1 0!important;width:auto!important;max-width:none!important;display:flex!important;align-items:center;justify-content:center;min-height:0!important;height:auto!important}' +
    '.cart-header .step>strong,.cart-header .step>a,.cart-header .step span{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;min-height:0!important;height:auto!important;width:auto!important;color:inherit!important;display:inline!important;font-size:15px!important;line-height:1.3!important}' +
    '.cart-header .step>strong::after,.cart-header .step>a::after{display:none!important}' +
    '.cart-header .step.active{background:var(--rs-g)!important;border-color:var(--rs-g)!important;color:#fff!important}' +
    '.cart-header .step.completed{background:var(--rs-soft2)!important;color:var(--rs-g)!important}.cart-header .step a{color:inherit!important;text-decoration:none!important}' +
    '.cart-inner .cart-table{border:1px solid var(--rs-line);border-radius:var(--rs-r);overflow:hidden;background:#fff;box-shadow:var(--rs-shadow)}' +
    '.cart-table tr{border-color:var(--rs-line)!important}.cart-table .p-name a,.cart-table .main-link{color:var(--rs-g)!important;font-weight:700}' +
    '.cart-table .price-final,.cart-table .p-total{color:var(--rs-g)!important;font-weight:800}' +
    '.quantity{border:1px solid var(--rs-line)!important;border-radius:var(--rs-pill)!important;overflow:hidden;background:#fff}.quantity input,.quantity button{border:0!important;background:#fff!important;color:var(--rs-g)!important;font-weight:700}' +
    '.discount-coupon .form-control{border-radius:var(--rs-pill) 0 0 var(--rs-pill)!important;border-color:var(--rs-line)!important}' +
    '.discount-coupon .btn,.discount-coupon button{border-radius:0 var(--rs-pill) var(--rs-pill) 0!important;background:var(--rs-g)!important;border-color:var(--rs-g)!important;color:#fff!important;text-transform:none!important;font-weight:700}' +
    '.co-box,.order-recapitulation,.order-summary{border:1px solid var(--rs-line)!important;border-radius:var(--rs-r)!important;background:#fff!important;box-shadow:var(--rs-shadow);overflow:hidden}' +
    '.co-box h4,.co-box .h4,.order-summary h4,.order-recapitulation h4,.cart-inner h4{color:var(--rs-g)!important;font-weight:800!important;text-transform:none!important}' +
    '.co-box .radio-wrapper{border-color:var(--rs-line)!important;transition:background var(--rs-ease)}.co-box .radio-wrapper:hover{background:var(--rs-soft)}' +
    '.co-box .radio-wrapper.active{background:var(--rs-soft2)!important}.co-box .radio-wrapper label{text-transform:none!important;color:var(--rs-text)!important;font-weight:700}' +
    '.co-box input[type=radio]{-webkit-appearance:none;appearance:none;width:20px;height:20px;border:2px solid #b9cfa9;border-radius:50%;background:#fff;vertical-align:middle}' +
    '.co-box input[type=radio]:checked{background:radial-gradient(circle,var(--rs-l) 0 5px,#fff 5.5px);border-color:var(--rs-g)}' +
    '.co-box .radio-wrapper label::before,.co-box .radio-wrapper label::after{display:none!important}' +
    '.for-free,.payment-shipping-price.for-free{color:var(--rs-l)!important;font-weight:800}' +
    '.next-step .btn-conversion,.next-step-forward{background:var(--rs-g)!important;border-color:var(--rs-g)!important;color:#fff!important;border-radius:var(--rs-pill)!important;text-transform:none!important;font-weight:800!important;padding:14px 28px!important;box-shadow:var(--rs-btn-shadow);transition:transform var(--rs-ease),background var(--rs-ease)!important}' +
    '.next-step .btn-conversion:hover,.next-step-forward:hover{background:var(--rs-l)!important;transform:translateY(-2px)}' +
    '.next-step-back,.continue-shopping{color:var(--rs-g)!important;font-weight:700}' +
    '.cart-inner .summary .price-final,.order-summary .price-final,.order-recapitulation .price-primary{color:var(--rs-g)!important;font-weight:800}' +
    /* --- vlastní základ webu (17. 10. 2026) – napsáno od nuly, nahrazuje vzhled agentury MIME (jejich kód nekopírujeme) --- */
    ':root body,:root body h1,:root body h2,:root body h3,:root body h4,:root body h5,:root body h6,:root body .h1,:root body .h2,:root body .h3,:root body .h4,:root body #navigation,:root body .menu-helper,:root body .p-detail-tabs,:root body .cart-table .main-link,:root body .btn,:root body button,:root body input,:root body select,:root body textarea{font-family:"Helvetica Neue",Helvetica,Arial,sans-serif}' +
    'html{font-size:16px}body{-webkit-font-smoothing:antialiased;color:#4b4f49;font-size:16px}a{color:' + G + '}li::marker{color:' + G + '}' +
    '.in-index{overflow-x:hidden}.in-index .top-products-wrapper,.in-index .shp-tabs-row{display:none!important}.in-index .tab-content>#homepageProducts2,.in-index .tab-content>.tab-pane.active+.tab-pane{display:block!important;opacity:1!important}' +
    '.detail-parameters tr,.detail-parameters-wrapper tr{border-bottom:1px solid ' + LINE + '}.browse-p .p-prev,.browse-p .p-next{color:' + L + '!important;background:none!important}' +
    /* karusel produktů na titulce (vlastní, bez knihovny): vodorovné posouvání se zarovnáním + naše šipky */
    '.rs-car-w{position:relative}.products-block.rs-car{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:none;padding:4px 0 22px!important;margin-bottom:-14px!important}.products-block.rs-car::-webkit-scrollbar{display:none}' +
    '.products-block.rs-car>.product{flex:0 0 25%!important;max-width:25%!important;width:25%!important;scroll-snap-align:start;border:0!important;padding:0!important;float:none!important}.products-block.rs-car .product .p{margin:16px}' +
    '@media(max-width:991px){.products-block.rs-car>.product{flex-basis:50%!important;max-width:50%!important;width:50%!important}}@media(max-width:560px){.products-block.rs-car>.product{flex-basis:82%!important;max-width:82%!important;width:82%!important}.products-block.rs-car .product .p{margin:10px 8px}}' +
    '.in-index .homepage-group-title{display:block;text-align:center}#filters .has-parametric-slider .more-filters,#filters .rs-has-range .more-filters{display:none!important}' +
    '.rs-car__btn{position:absolute;top:42%;z-index:5;width:46px;height:46px;border-radius:50%;border:0;background:' + G + '!important;color:transparent;font-size:0;cursor:pointer;box-shadow:var(--rs-btn-shadow);transition:transform var(--rs-ease),opacity var(--rs-ease)}' +
    '.rs-car__btn::after{content:"";position:absolute;left:50%;top:50%;width:11px;height:11px;border-top:2.5px solid #fff;border-right:2.5px solid #fff;transform:translate(-77%,-50%) rotate(45deg)}' +
    '.rs-car__prev{left:-6px}.rs-car__prev::after{transform:translate(-23%,-50%) rotate(-135deg)}.rs-car__next{right:-6px}.rs-car__btn:hover{transform:translateY(-2px)}.rs-car__btn:disabled{opacity:0;pointer-events:none}' +
    '@media(max-width:560px){.rs-car__btn{width:38px;height:38px}.rs-car__prev{left:2px}.rs-car__next{right:2px}}' +
    /* filtry: „Zobrazit všechny“ a sbalené sekce na mobilu (třídy přidává skript filtrů) */
    '#filters .filter-section form{max-height:244px;overflow:hidden}#filters .filter-section form fieldset{overflow:auto}#filters .filter-section.filter-showall form{max-height:none;overflow:visible}#filters .filter-section.filter-showall .more-filters{display:none}' +
    '#filters .more-filters{display:inline-flex;align-items:center;gap:6px;margin:10px 0 2px;padding:6px 14px;border:1px solid ' + LINE + ';border-radius:var(--rs-pill);background:#fff;color:' + G + ';font-size:13px;font-weight:700;cursor:pointer}#filters .more-filters span{display:none}#filters .more-filters:hover{box-shadow:var(--rs-shadow-hover)}' +
    '@media(max-width:767px){#filters .filter-section-button{display:none}#filters .filter-section>h4,#filters .slider-wrapper>h4{display:flex;justify-content:space-between;align-items:center;cursor:pointer;margin-bottom:0}' +
    '#filters .filter-section>h4::after,#filters .slider-wrapper>h4::after{content:"";width:9px;height:9px;border-right:2px solid ' + G + ';border-bottom:2px solid ' + G + ';transform:rotate(45deg);margin:-4px 6px 0 0;transition:transform var(--rs-ease)}' +
    '#filters .filter-open>h4::after{transform:rotate(-135deg);margin-top:4px}#filters .filter-section.filter-section-boolean{display:block}' +
    '#filters .filter-section:not(.filter-open)>form,#filters .filter-section:not(.filter-open) .more-filters,#filters .filter-section:not(.filter-open) .rs-range,#filters .filter-section:not(.filter-open) .parametric-slider-wrapper,#filters .slider-wrapper:not(.filter-open)>.slider-header,#filters .slider-wrapper:not(.filter-open)>.slider-content{display:none!important}' +
    '#filters .filter-section.has-parametric-slider .more-filters{display:none!important}.filters-wrapper{margin-bottom:20px}}' +
    /* mobil: tlačítko Otevřít filtr (Shoptet ho barví křiklavě zeleně) v našem vzhledu */
    '.filters-unveil-button-wrapper .unveil-button{background:' + G + '!important;color:#fff!important;border:0!important;border-radius:var(--rs-pill)!important;font-weight:700!important;text-transform:none!important;letter-spacing:0!important;padding:13px 22px!important;box-shadow:var(--rs-btn-shadow)!important}' +
    /* posuvník ceny: bez šedého rámečku kolem dráhy (Michael 17. 10.) */
    '.slider-wrapper .slider-content{border:0!important;background:none!important;box-shadow:none!important}' +
    /* informační lišta Shoptetu dole (site-msg) v našem vzhledu */
    '.site-msg.information{background:rgba(255,255,255,.96)!important;border:1px solid ' + LINE + '!important;border-radius:16px!important;box-shadow:0 16px 36px rgba(27,63,32,.16)!important;color:var(--rs-text)!important;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}' +
    'html.rs-rkform body .site-msg.information{display:none!important}' +
    '.site-msg.information .text a{color:' + G + '!important;text-decoration:none!important;font-size:15px!important}.site-msg.information .text a:hover{color:' + L + '!important}.site-msg.information .close{opacity:.6}' +
    /* kontrast WCAG AA (audit 20. 10., nastroje/web/kontrast-audit.mjs): dostupnost, kód, šedé popisky – tmavší odstíny stejných barev */
    '.availability [style*="009901" i],.up-in-stock-label{color:#1d7a22!important}.availability [style*="77bb41" i]{color:#2f6f1a!important}.availability [style*="f8a102" i]{color:#a35c00!important}' +
    '.p-code,.p-code span,.p-code-label{color:#6b7468!important}' +
    '.button-wrapper .chevron-after{color:' + G + '!important}.link-icon,.link-icon span,.rs-who small,.vote-time{color:#5b6b5d!important}' +
    '#content .vote-time{color:#5b6b5d!important}' +
    /* popisy služeb: blok .icon-row dostával písmo „shoptet“ (ikonový font šablony pro třídy icon-*) → patkové náhradní písmo; vrátit písmo webu */
    '#description .icon-row,#description .icon-row *{font-family:"Helvetica Neue",Helvetica,Arial,sans-serif!important;letter-spacing:0!important;word-spacing:normal!important}' +
    /* splátková kalkulačka Cofidis: místo křiklavě zeleného obdélníku obrysové tlačítko v našem vzhledu */
    '.cofidis-wrap .btn-cofidis{background:#fff!important;border:1px solid ' + LINE + '!important;border-radius:var(--rs-pill)!important;color:' + G + '!important;text-transform:none!important;font-weight:700!important;font-size:14px!important;padding:10px 18px!important;box-shadow:none!important;min-height:0!important}' +
    '.cofidis-wrap .btn-cofidis:hover{background:#f4f9ee!important}.cofidis-wrap .btn-cofidis *{color:inherit!important}' +
    /* „Zeptat se“ → výrazné „Poradit se s výběrem“ (formulář dotazu Shoptetu, ESHOP BOOSTER: poradenství přímo u produktu) */
    '.link-icons .link-icon.chat.rs-ask{display:inline-flex!important;align-items:center;gap:8px;background:' + G + '!important;color:#fff!important;border-radius:var(--rs-pill);padding:9px 16px!important;font-weight:700;text-decoration:none!important;margin:4px 0}' +
    '.link-icons .link-icon.chat.rs-ask::before{display:none!important}.link-icons .link-icon.chat.rs-ask span{color:#fff!important}.link-icons .link-icon.chat.rs-ask:hover{background:' + L + '!important}' +
    /* popisy služeb (liquid glass): světle zelené štítky a šedé poznámky → čitelné odstíny; velké zelené zvýraznění o tón tmavší */
    '#description .hi-eyebrow,#description .tech-eyebrow,#description .trust-kicker,#description .rs-svc-k{color:#4a7a1f!important}' +
    '#description .hi-headline em,#description .hi-headline .hl,#description h2[style*="86bb41" i],#description .inner>h2{color:#5f9a2a!important}' +
    '#description .price-vat,#description .price-tier,#description .hi-note,#description .brands-label,#description .pricing-sub{color:#5e655c!important}' +
    '.rs-ver,.rs-svc-k{color:#3c6e1f!important}.rsr__badges small,.rsr__kick,.rsr__since{color:#4f6b44!important}.rsr__tile em,.rsr__tile b{color:#56634f!important}.rss-pr i{color:#3f7322!important}' +
    /* lišta výhod usps() – kategorie a produkty bez widget-prodej */
    '.rs-usps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0 20px}' +
    '.rs-usps a{display:flex;align-items:center;gap:10px;padding:10px 12px;background:#fff;border:1px solid ' + LINE + ';border-radius:var(--rs-r-sm);box-shadow:var(--rs-shadow);text-decoration:none!important;color:var(--rs-text)!important;transition:transform var(--rs-ease),box-shadow var(--rs-ease)}' +
    '.rs-usps a:hover{transform:translateY(-2px);box-shadow:var(--rs-shadow-hover)}' +
    '.rs-usps i{flex:0 0 34px;height:34px;border-radius:50%;background:#eef6e6;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:17px}.rs-usps i svg,.rs-ico-svg{width:19px;height:19px;fill:none;stroke:#1b3f20;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.rs-usps--bazen i svg{stroke:#0e5a7e}' +
    '.rs-usps a>span{display:flex;flex-direction:column;min-width:0}.rs-usps b{font-size:14px;line-height:1.25;color:' + G + '}.rs-usps small{font-size:13px;line-height:1.3;color:#4f5f51;margin-top:2px}' +
    '.rs-usps--bazen i{background:#e6f3fa}' +
    '.rs-usps--detail{grid-template-columns:repeat(2,minmax(0,1fr))!important;margin:16px 0}' +
    '@media(max-width:991px){.rs-usps{grid-template-columns:repeat(2,minmax(0,1fr))}}' +
    '@media(max-width:480px){.rs-usps{gap:8px}.rs-usps a{padding:9px 10px;gap:8px}.rs-usps i{flex-basis:28px;height:28px;font-size:14px}.rs-usps b{font-size:13.5px}.rs-usps small{display:none}}' +
    /* upoutávka pop-upu Leadhub („Chcete občas tipy…“): nahoru pod hlavičku, menší, v našem vzhledu (Michael 20. 10.); třídu rs-lh přidává leadhubTeaser() */
    'html body .rs-lh{top:calc(var(--rs-hb,130px) + 12px)!important;bottom:auto!important;right:24px!important;left:auto!important;transform:none!important;width:auto!important;max-width:380px!important;min-height:0!important;display:flex!important;align-items:center!important;gap:6px!important;padding:6px 6px 6px 16px!important;background:rgba(255,255,255,.97)!important;color:' + G + '!important;border:1px solid ' + LINE + '!important;border-radius:var(--rs-pill)!important;box-shadow:0 10px 28px rgba(27,63,32,.16)!important;font-family:inherit!important;font-size:13px!important;line-height:1.3!important;font-weight:600!important;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);z-index:8!important;transition:top .2s ease}' +
    'html body .rs-lh>span{position:static!important;display:inline-flex!important;align-items:center!important;height:auto!important;min-height:0!important;margin:0!important;border:0!important;background:none!important;color:inherit!important;font:inherit!important;padding:4px 0!important;width:auto!important;flex:0 0 auto!important;cursor:pointer}' +
    'html body .rs-lh>span:first-child{flex:1 1 auto!important;cursor:default;white-space:normal}' +
    'html body .rs-lh>span:nth-child(2){background:' + G + '!important;color:#fff!important;border-radius:var(--rs-pill)!important;padding:7px 14px!important;font-weight:700!important}html body .rs-lh>span:nth-child(2):hover{background:' + L + '!important}' +
    'html body .rs-lh>span:nth-child(3),html body .rs-lh>span:nth-child(3)>span{opacity:1!important;color:#5b6b5d!important}html body .rs-lh>span:nth-child(3){padding:7px 10px!important;font-weight:600!important}html body .rs-lh>span:nth-child(3):hover{color:' + G + '!important}' +
    '@media(max-width:767px){html body .rs-lh{top:calc(var(--rs-hb,60px) + 8px)!important;right:12px!important;left:12px!important;width:auto!important;max-width:none!important;transform:none!important;margin:0!important;font-size:13px!important;padding:5px 5px 5px 14px!important}' +
    /* mobil: informační lišta dole nesmí zajet pod bublinu chatu vpravo */
    'html body .site-msg.information{max-width:calc(100vw - 122px)!important;right:auto!important}}' +
    /* blok Shoptetu „Nejprodávanější“ nad výpisem – malé karty */
    '.products-top-wrapper{margin:6px 0 18px!important}.products-top-header{font-size:20px!important;color:' + G + '!important;margin:0 0 10px!important}' +
    '.products-top .product .p{background:#fff;border:1px solid ' + LINE + '!important;border-radius:14px!important;padding:12px 14px!important;box-shadow:var(--rs-shadow);height:100%}.products-top .product .name{font-size:14px!important;font-weight:700;color:' + G + '!important}' +
    /* 1. 11. (Michael): šablona Step v „Nejprodávanější“ fotku nevykreslí → topImgs() ji doplní; fotka vlevo, text vpravo */
    '.products-top .product .p.rs-has-img{display:grid!important;grid-template-columns:78px minmax(0,1fr);column-gap:12px;align-items:center}' +
    '.products-top .product .p.rs-has-img>.rs-top-img{grid-row:1/span 2;display:block;width:78px;height:78px;border-radius:10px;overflow:hidden;background:#fff}' +
    '.products-top .product .p.rs-has-img>.rs-top-img img{width:100%;height:100%;object-fit:contain;display:block}' +
    '.products-top .product .p.rs-has-img>.p-in,.products-top .product .p.rs-has-img>.p-bottom{grid-column:2;min-width:0}' +
    'html body .products-top .product .p.rs-has-img>.p-in{width:auto!important;max-width:none!important;padding-left:0!important}' +
    'html body .products-top .product .p.rs-has-img .p-in-in{padding-right:0!important}' +
    '@media(max-width:767px){.products-top .product .p.rs-has-img{grid-template-columns:64px minmax(0,1fr)}.products-top .product .p.rs-has-img>.rs-top-img{width:64px;height:64px}}' +
    /* produktové karty: kód nenápadně, sleva červeně (Michael 17. 10.) */
    '.products-block .p-code{font-size:13px!important;color:#6b7468!important;opacity:.8;font-weight:400!important}' +
    '.flag.flag-discount,.flag.flag-action{background-color:#e2231a!important}' +
    /* tlačítka pod výpisem: Načíst další, Nahoru, stránkování */
    '.listingControls .loadMore__button,.listingControls .btn{text-transform:none!important;letter-spacing:0!important}.listingControls .loadMore__button{border:0!important;background:' + G + '!important;color:#fff!important;border-radius:var(--rs-pill)!important;padding:12px 26px!important;font-weight:700!important;box-shadow:var(--rs-btn-shadow);transition:transform var(--rs-ease)}.listingControls .loadMore__button:hover{transform:var(--rs-lift)}' +
    '.listingControls .btn:not(.loadMore__button),.listingControls a.btn{border:1px solid ' + LINE + '!important;background:#fff!important;color:' + G + '!important;border-radius:var(--rs-pill)!important;font-weight:700!important}' +
    '.pagination__list{gap:6px}.pagination__link,.pagination__currentPage{min-width:40px;height:40px;border-radius:50%!important;display:inline-flex!important;align-items:center;justify-content:center;border:1px solid ' + LINE + '!important;background:#fff;color:' + G + '!important;font-weight:700}.pagination__currentPage{background:' + G + '!important;color:#fff!important;border-color:' + G + '!important}.pagination__link:hover{box-shadow:var(--rs-shadow-hover)}' +
    /* --- 17. 10. odpoledne: drobnosti z kontroly Michaela --- */
    '#category-header{border-bottom:0!important}' + /* zbytečná linka pod tlačítky řazení */
    '.order-summary .order-recapitulation{border:0!important;box-shadow:none!important;background:none!important;padding:0!important;border-radius:0!important;margin:0!important}.order-summary .recapitulation-single{border-bottom:1px solid ' + LINE + '!important;padding:12px 0!important}' +
    '.ordering-process .form-control,.ordering-process input[type=text],.ordering-process input[type=email],.ordering-process input[type=tel],.ordering-process input[type=password],.ordering-process select,.ordering-process textarea{border:1px solid ' + LINE + '!important;border-radius:12px!important;background:#fff!important;box-shadow:inset 0 1px 2px rgba(27,63,32,.05)!important;min-height:46px;transition:border-color var(--rs-ease),box-shadow var(--rs-ease)}' +
    '.ordering-process .form-control:focus,.ordering-process input:focus,.ordering-process select:focus,.ordering-process textarea:focus{border-color:' + L + '!important;box-shadow:0 0 0 3px rgba(134,187,65,.25)!important;outline:0!important}' +
    '.ordering-process .login-button,.ordering-process .btn-secondary{border:1px solid ' + G + '!important;color:' + G + '!important;background:#fff!important;border-radius:var(--rs-pill)!important;text-transform:none!important;letter-spacing:0!important;font-weight:700!important;padding:11px 22px!important}.ordering-process .login-button:hover{background:' + G + '!important;color:#fff!important}' +
    /* zaškrtávátka v objednávce: Shoptet kreslí vlastní čtvereček přes label::before → nativní input jen schovat (18. 10.: byly zdvojené) */
    '.ordering-process input[type=checkbox]{position:absolute!important;opacity:0!important;width:1px!important;height:1px!important;margin:0!important;pointer-events:none}' +
    '.ordering-process input[type=checkbox]+label::before{border-radius:5px!important;border-color:#b9c9ad!important;background-color:#fff!important}' +
    '.ordering-process input[type=checkbox]:checked+label::before{background-color:' + G + '!important;border-color:' + G + '!important}' +
    '.ordering-process input[type=checkbox]:focus-visible+label::before{box-shadow:0 0 0 3px rgba(134,187,65,.35)}' +
    /* krok 3 – souhlasy (18. 10., Michael: táhnout k tomu, co potřebujeme): souhlas s podmínkami jako výrazná karta,
       odhlášení dotazníků (Zboží, Heureka, hodnocení produktů) nenápadně a s vysvětlením, proč nám pomáhají */
    '.ordering-process .form-group:has(> input[name="consents[]"]){padding:14px 16px;border:2px solid ' + L + ';border-radius:16px;background:#f6faf1;margin:6px 0 14px!important}' +
    '.ordering-process input[name="consents[]"]+label{font-weight:700!important;color:' + G + '!important;font-size:15.5px!important}' +
    '.ordering-process .form-group:has(> input[name="consents[]"]):has(> input:checked){border-color:' + G + ';background:#eef6e6}' +
    '.ordering-process .form-group:has(> #consentszboziConsent),.ordering-process .form-group:has(> #consentsheurekaConsent),.ordering-process .form-group:has(> #consentsproductRatingRequestOptOut){opacity:.72;margin:2px 0!important}' +
    '.ordering-process #consentszboziConsent+label,.ordering-process #consentsheurekaConsent+label,.ordering-process #consentsproductRatingRequestOptOut+label{font-size:13px!important;color:#6b7a69!important;font-weight:400!important}' +
    '.rs-optout-note{font-size:13px;color:#4f5d4c;margin:14px 0 4px;padding-left:2px}.rs-optout-note b{color:' + G + '}' +
    /* košík – dárek zdarma výrazněji */
    '.free-product-gifts-wrapper .free-product-gifts>li,.free-product-gifts>li{position:relative;border:2px solid #f2c94c!important;border-radius:16px!important;background:linear-gradient(135deg,#fffaf0,#fff3d6)!important;padding:14px 16px 14px 16px!important;box-shadow:0 10px 24px rgba(242,201,76,.25)}' +
    '.free-product-gifts>li::before{content:"Dárek zdarma k vaší objednávce";padding-left:24px;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%238a5a00%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Crect x=%273%27 y=%279%27 width=%2718%27 height=%2712%27 rx=%272%27/%3E%3Cpath d=%27M12 9v12M3 13h18M12 9c-2 0-4-1-4-3s2-2 4 1c2-3 4-3 4-1s-2 3-4 3z%27/%3E%3C/svg%3E") left center/18px no-repeat;display:block;font-weight:800;color:#8a5a00;font-size:14px;margin:0 0 6px}' +
    '.free-gift-name{font-weight:700;color:#3d3a2a}' +
    /* rekapitulace objednávky: řádek dárku jako zlatá karta, text tlačítka Pokračovat bez verzálek */
    '.order-summary-item.gift-items{border:2px solid #f2c94c!important;border-radius:16px!important;background:linear-gradient(135deg,#fffaf0,#fff3d6)!important;padding:12px 16px!important;margin:8px 0!important}.order-summary-item.gift-items strong{display:block;color:#8a5a00;font-weight:800}.order-summary-item.gift-items strong::before{content:"🎁 "}.order-summary-item.gift-items [data-testid=recapItemName]{color:#3d3a2a;font-weight:600}' +
    '.next-step-forward .order-button-text,.btn-conversion .order-button-text{text-transform:none!important;letter-spacing:0!important}' +
    '.ordering-process .next-step-finish,.ordering-process .btn-conversion{background:' + G + '!important;border:0!important;border-radius:var(--rs-pill)!important;color:#fff!important}' +
    '.co-box h4,.co-box .h4,.ordering-process .co-box label,.ordering-process .co-box label *,.ordering-process .radio-wrapper *{text-transform:none!important;letter-spacing:0!important}' +
    '.type-detail .p-code,.type-detail .p-detail-info .p-code{font-size:13px!important;color:#6b7468!important;font-weight:400!important}.type-detail .p-code span{font-weight:400!important}' +
    /* --- 18. 10.: jednotné najetí v menu (dřív se míchalo bílé pozadí + stín + světle zelené + zvýrazněný sloupec) --- */
    '#navigation .menu-level-1>li>a,#header .menu-helper>span,#navigation .rs-mega>li>a,#header .menu-helper a{transition:background-color .15s,color .15s!important;transform:none!important}' +
    '#navigation .menu-level-1>li:hover>a,#navigation .menu-level-1>li.exp>a,#navigation .menu-level-1>li>a:focus,#header .menu-helper:hover>span{background:#eef6e6!important;color:' + G + '!important;box-shadow:none!important;transform:none!important}' +
    '#navigation .rs-mega>li:not(.rs-mega__foot)>a:hover,#navigation .rs-mega .menu-level-3 a:hover,#header .menu-helper .menu-level-2>li>a:hover,#header .menu-helper>ul>li>a:hover{background:#f2f7ec!important;color:' + G + '!important;box-shadow:none!important;transform:none!important}' +
    '#header .menu-helper>ul>li:hover,#header .menu-helper>ul>li{background:transparent!important}' +
    '#navigation a:hover,#header .menu-helper a:hover{color:' + G + '!important}' +
    /* --- texty kategorií rs-cat-* (18. 10.): jednotný vzhled z CDN místo inline <style> v každém popisu; tokeny webu, šipky jako CSS chevron --- */
    'body:not(.rs-cat-blue) .rs-cat-intro,body:not(.rs-cat-blue) .rs-cat-guide{color:#2b3328;line-height:1.62}body:not(.rs-cat-blue) .rs-cat-intro{margin:18px 0 30px}' +
    'body:not(.rs-cat-blue) .rs-cat-intro h2{font-size:32px;line-height:1.18;color:' + G + ';font-weight:800;margin:0 0 14px}body:not(.rs-cat-blue) .rs-cat-intro>p{font-size:17px;margin:0 0 16px}body:not(.rs-cat-blue) .rs-cat-intro strong,body:not(.rs-cat-blue) .rs-cat-guide strong{color:' + G + '}' +
    'body:not(.rs-cat-blue) .rs-cat-topgrid,body:not(.rs-cat-blue) .rs-cat-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:20px 0}' +
    'body:not(.rs-cat-blue) .rs-cat-topitem,body:not(.rs-cat-blue) .rs-cat-mini,body:not(.rs-cat-blue) .rs-cat-more,body:not(.rs-cat-blue) .rs-cat-card{border:1px solid ' + LINE + ';border-radius:20px;background:#fff;box-shadow:0 12px 28px rgba(27,63,32,.07);clip-path:none}' +
    'body:not(.rs-cat-blue) .rs-cat-topitem{position:relative;min-height:0;padding:20px 58px 18px 20px;overflow:hidden;cursor:pointer;transition:box-shadow .2s,border-color .2s;transform:none}' +
    'body:not(.rs-cat-blue) .rs-cat-topitem:hover,body:not(.rs-cat-blue) .rs-cat-topitem:focus-within,body:not(.rs-cat-blue) .rs-cat-topitem.is-open{transform:none;border-color:#cfe3bd;box-shadow:0 16px 34px rgba(27,63,32,.11)}' +
    'body:not(.rs-cat-blue) .rs-cat-topitem strong,body:not(.rs-cat-blue) .rs-cat-mini strong{display:block;color:' + G + ';font-size:19px;font-weight:800;line-height:1.2;margin:0 0 8px}' +
    'body:not(.rs-cat-blue) .rs-cat-topitem span{display:block;max-height:74px;overflow:hidden;color:#3d4a3d;font-size:15.5px;transition:max-height .25s}' +
    'body:not(.rs-cat-blue) .rs-cat-topitem.is-open span,body:not(.rs-cat-blue) .rs-cat-topitem:hover span,body:not(.rs-cat-blue) .rs-cat-topitem:focus-within span{max-height:240px}' +
    /* tlačítko se znakem „⌄“ → čistá šipka (chevron) */
    'body:not(.rs-cat-blue) .rs-cat-topitem button{position:absolute;right:16px;top:22px;transform:none;width:32px;height:32px;border-radius:50%;border:1px solid ' + LINE + ';background:#f2f7ec;font-size:0!important;color:transparent;box-shadow:none;cursor:pointer;padding:0;transition:background .15s}' +
    'body:not(.rs-cat-blue) .rs-cat-topitem button::before,body:not(.rs-cat-blue) .rs-cat-more summary::after,body:not(.rs-cat-blue) .rs-cat-faq summary::after{content:"";position:absolute;left:50%;top:50%;width:8px;height:8px;border:solid ' + G + ';border-width:0 2px 2px 0;transform:translate(-50%,-70%) rotate(45deg);transition:transform .2s;background:none;border-radius:0}' +
    'body:not(.rs-cat-blue) .rs-cat-topitem.is-open button::before,body:not(.rs-cat-blue) .rs-cat-topitem:hover button::before,body:not(.rs-cat-blue) .rs-cat-more[open] summary::after,body:not(.rs-cat-blue) .rs-cat-faq details[open] summary::after{transform:translate(-50%,-30%) rotate(-135deg)}' +
    'body:not(.rs-cat-blue) .rs-cat-topitem.is-open button,body:not(.rs-cat-blue) .rs-cat-topitem:hover button{transform:none;background:#e3eed8}' +
    'body:not(.rs-cat-blue) .rs-cat-more{overflow:hidden;margin:16px 0}body:not(.rs-cat-blue) .rs-cat-more summary,body:not(.rs-cat-blue) .rs-cat-faq summary{list-style:none;cursor:pointer;position:relative;color:' + G + ';font-weight:800}' +
    'body:not(.rs-cat-blue) .rs-cat-more summary{padding:16px 58px 16px 20px;font-size:17px}body:not(.rs-cat-blue) .rs-cat-more summary::-webkit-details-marker,body:not(.rs-cat-blue) .rs-cat-faq summary::-webkit-details-marker{display:none}' +
    'body:not(.rs-cat-blue) .rs-cat-more summary::after{left:auto;right:24px}body:not(.rs-cat-blue) .rs-cat-more summary::before,body:not(.rs-cat-blue) .rs-cat-faq summary::before{content:"";position:absolute;right:16px;top:50%;width:32px;height:32px;margin-top:-16px;border-radius:50%;background:#f2f7ec;border:1px solid ' + LINE + '}' +
    'body:not(.rs-cat-blue) .rs-cat-more summary::after{content:"";width:8px;height:8px;display:block;z-index:1}body:not(.rs-cat-blue) .rs-cat-more p{padding:0 20px 18px;margin:0;color:#3d4a3d}' +
    'body:not(.rs-cat-blue) .rs-cat-guide{margin:36px 0}body:not(.rs-cat-blue) .rs-cat-card,body:not(.rs-cat-blue) .rs-cat-cta{position:relative;padding:24px;margin:18px 0}' +
    'body:not(.rs-cat-blue) .rs-cat-guide h2{color:' + G + ';font-size:28px;font-weight:800;line-height:1.2;margin:0 0 14px}body:not(.rs-cat-blue) .rs-cat-guide h3{color:' + G + ';margin:0 0 8px}body:not(.rs-cat-blue) .rs-cat-guide p{font-size:16.5px;margin:0 0 14px;color:#3d4a3d}' +
    'body:not(.rs-cat-blue) .rs-cat-intro p a,body:not(.rs-cat-blue) .rs-cat-guide p a,body:not(.rs-cat-blue) .rs-cat-more a{color:' + G + '!important;font-weight:700;text-decoration:underline;text-decoration-color:' + L + ';text-decoration-thickness:2px;text-underline-offset:3px}body:not(.rs-cat-blue) .rs-cat-cta p a{color:#fff!important;text-decoration-color:rgba(255,255,255,.6)}' +
    'body:not(.rs-cat-blue) .rs-cat-mini{padding:18px}body:not(.rs-cat-blue) .rs-cat-mini span{color:#3d4a3d}' +
    /* FAQ: otázky jako řádky se šipkou (dřív holé texty bez značky) */
    'body:not(.rs-cat-blue) .rs-cat-faq details{border-top:1px solid ' + LINE + ';padding:0}body:not(.rs-cat-blue) .rs-cat-faq details:first-of-type{border-top:0}' +
    'body:not(.rs-cat-blue) .rs-cat-faq summary{padding:14px 56px 14px 0;font-size:16.5px}body:not(.rs-cat-blue) .rs-cat-faq summary::after{left:auto;right:24px;z-index:1}body:not(.rs-cat-blue) .rs-cat-faq details p{margin:0 0 14px;padding-right:40px}' +
    'body:not(.rs-cat-blue) .rs-cat-cta{border-radius:20px;border:0;background:linear-gradient(135deg,' + G + ',#4f8a2a);color:#fff;box-shadow:0 18px 40px rgba(27,63,32,.22);clip-path:none}' +
    'body:not(.rs-cat-blue) .rs-cat-cta h2,body:not(.rs-cat-blue) .rs-cat-cta p{color:#fff!important}body:not(.rs-cat-blue) .rs-cat-cta a{color:#fff!important;font-weight:800}' +
    'body:not(.rs-cat-blue) .rs-cat-contact{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 0!important}' +
    'body:not(.rs-cat-blue) .rs-cat-contact a{display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:999px;background:#fff;border:0;color:' + G + '!important;text-decoration:none!important;font-weight:800;white-space:nowrap;box-shadow:none;transition:background .15s}body:not(.rs-cat-blue) .rs-cat-contact a:hover{background:#eef6e6;transform:none}' +
    /* recenze v kategoriích */
    'body:not(.rs-cat-blue) .rs-cat-reviews{position:relative;margin:24px 0 8px;padding:22px 22px 30px;border-radius:24px;clip-path:none;border:1px solid ' + LINE + ';background:linear-gradient(160deg,#fff 0,#f4f9ef 100%);box-shadow:0 14px 32px rgba(27,63,32,.08);overflow:hidden}' +
    'body:not(.rs-cat-blue) .rs-cat-reviews::before{display:none}body:not(.rs-cat-blue) .rs-review-head{display:flex;align-items:center;gap:16px;margin:0 120px 16px 0}' +
    'body:not(.rs-cat-blue) .rs-review-badge{width:68px;height:68px;flex:0 0 68px;border-radius:18px;background:#fff;box-shadow:0 8px 20px rgba(27,63,32,.08);display:flex;align-items:center;justify-content:center}body:not(.rs-cat-blue) .rs-review-badge img{width:58px;height:58px}' +
    'body:not(.rs-cat-blue) .rs-review-title{margin:0;color:' + G + ';font-size:24px;font-weight:800;line-height:1.16}body:not(.rs-cat-blue) .rs-review-sub{margin:6px 0 0;color:#3d4a3d;font-size:15px}body:not(.rs-cat-blue) .rs-review-sub a{color:' + G + ';font-weight:800}' +
    'body:not(.rs-cat-blue) .rs-review-controls{position:absolute;right:22px;top:28px;display:flex;gap:10px}' +
    'body:not(.rs-cat-blue) .rs-review-btn{width:42px;height:42px;border-radius:50%;border:1px solid ' + LINE + ';background:#fff;color:transparent;font-size:0;position:relative;cursor:pointer;box-shadow:none;transition:background .15s}body:not(.rs-cat-blue) .rs-review-btn:hover{background:#eef6e6;transform:none}' +
    'body:not(.rs-cat-blue) .rs-review-btn::before{content:"";position:absolute;left:50%;top:50%;width:9px;height:9px;border:solid ' + G + ';border-width:0 2px 2px 0;transform:translate(-65%,-50%) rotate(-45deg)}body:not(.rs-cat-blue) .rs-review-btn[data-rs-review-prev]::before{transform:translate(-35%,-50%) rotate(135deg)}' +
    'body:not(.rs-cat-blue) .rs-review-window{overflow:hidden;padding:2px 0 26px}body:not(.rs-cat-blue) .rs-review-track{display:flex;gap:14px;transition:transform .42s ease}' +
    'body:not(.rs-cat-blue) .rs-review-card{flex:0 0 calc((100% - 28px)/3);min-height:200px;box-sizing:border-box;border:1px solid ' + LINE + ';border-radius:18px;background:#fff;box-shadow:0 8px 20px rgba(27,63,32,.06);padding:18px;text-decoration:none!important;color:#2b3328!important;display:flex;flex-direction:column;justify-content:space-between;transition:box-shadow .18s}body:not(.rs-cat-blue) .rs-review-card:hover{transform:none;box-shadow:0 14px 30px rgba(27,63,32,.11)}' +
    'body:not(.rs-cat-blue) .rs-review-stars{color:#F6A000;font-size:24px;letter-spacing:1px;line-height:1;margin:0 0 10px}body:not(.rs-cat-blue) .rs-review-text{font-size:16px;line-height:1.4;margin:0}body:not(.rs-cat-blue) .rs-review-author{font-size:13.5px;color:#6b7a69;margin-top:14px}' +
    'body:not(.rs-cat-blue) .rs-review-dots{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);display:flex;gap:7px}body:not(.rs-cat-blue) .rs-review-dot{width:8px;height:8px;border-radius:999px;border:0;background:#d6e6c6;padding:0;cursor:pointer}body:not(.rs-cat-blue) .rs-review-dot.is-active{width:26px;background:' + L + '}' +
    '@media(max-width:991px){body:not(.rs-cat-blue) .rs-cat-topgrid,body:not(.rs-cat-blue) .rs-cat-grid{grid-template-columns:1fr}body:not(.rs-cat-blue) .rs-cat-intro h2{font-size:27px}body:not(.rs-cat-blue) .rs-review-head{margin-right:0;padding-right:100px}body:not(.rs-cat-blue) .rs-review-card{flex-basis:calc((100% - 14px)/2)}}' +
    '@media(max-width:767px){body:not(.rs-cat-blue) .rs-review-head{display:block;padding-right:0}body:not(.rs-cat-blue) .rs-review-badge{margin:0 0 10px}body:not(.rs-cat-blue) .rs-review-controls{position:static;margin:12px 0 0}body:not(.rs-cat-blue) .rs-review-card{flex-basis:86%}body:not(.rs-cat-blue) .rs-cat-contact a{width:100%;justify-content:center}}' +
    /* menu: informační stránky ve Více + průvodce výběrem sekačky v mega nabídce */
    '#header .menu-helper .rs-vice-info{display:flex!important;flex-direction:column;gap:2px;padding:6px!important;border-left:1px solid ' + LINE + '}' +
    '.rs-vice-info__h{font-weight:800;color:' + G + ';font-size:15px;padding:6px 8px}#header .menu-helper .rs-vice-info>a{padding:5px 8px!important;font-size:14px!important;font-weight:600!important;color:' + G + '!important;border-radius:10px}.rs-vice-info a:hover{background:#f2f7ec!important}' +
    '#navigation .rs-mega>li.rs-mega__guide{grid-column:1/-1}#navigation .rs-mega>li.rs-mega__guide>a{display:flex!important;flex-wrap:wrap;align-items:baseline;gap:4px 10px;padding:12px 16px!important;border-radius:14px;background:#f2f7ec!important;border:1px solid ' + LINE + '}' +
    '#navigation .rs-mega__guide b{color:' + G + ';font-weight:800}#navigation .rs-mega__guide span{color:#3d4a3d;font-weight:600;font-size:13.5px}' +
    /* --- akční kategorie /akce/ (1. 11., vzor ESHOP BOOSTER): blok aktuální kampaně + odpočet (akceKampan) --- */
    '.rs-akce{margin:4px 0 22px}.rs-akce-kampan{position:relative;padding:24px 28px;border-radius:22px;background:linear-gradient(135deg,#132617 0,#1f3d1e 60%,#2a5a30 100%);color:#fff;box-shadow:0 16px 36px rgba(19,38,23,.22);margin:0 0 14px;overflow:hidden}' +
    /* silný selektor – popis kategorie má vlastní barvu nadpisů (zelená na tmavém by nebyla vidět) */
    'html body .rs-akce .rs-akce-kampan h2{color:#fff!important;font-size:28px;font-weight:800;line-height:1.2;margin:0 0 8px!important}html body .rs-akce .rs-akce-kampan p{color:rgba(255,255,255,.9)!important;font-size:16.5px;line-height:1.55;margin:0 0 8px;max-width:760px}' +
    '.rs-akce-kicker{display:inline-block;margin:0 0 10px!important;padding:5px 13px;border-radius:999px;background:#d92d20;color:#fff!important;font-size:13px!important;font-weight:800;letter-spacing:.04em;text-transform:uppercase}' +
    '.rs-akce-termin{font-weight:700;color:#fff!important}.rs-akce-odpocet{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:12px 0 0}.rs-akce-odpocet__t{font-weight:700;margin-right:4px}' +
    '.rs-akce-odpocet b{display:inline-flex;flex-direction:column;align-items:center;min-width:58px;padding:7px 10px;border-radius:12px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);font-size:22px;line-height:1.05;font-variant-numeric:tabular-nums}' +
    '.rs-akce-odpocet b small{font-size:13px;font-weight:600;opacity:.8;margin-top:2px}' +
    '.rs-akce-intro{color:#3d4a3d;font-size:15.5px;line-height:1.55;margin:0;max-width:900px}' +
    /* položka „Akce“ v hlavním menu červeně (jako u EB e-shopů – akce má být vidět) */
    '.menu-level-1>li>a[href$="/akce/"],.menu-level-1>li>a[href$="/akce/"] b{color:#c4170f!important}' +
    '@media(max-width:767px){.rs-akce-kampan{padding:20px 18px;border-radius:18px}html body .rs-akce .rs-akce-kampan h2{font-size:23px}html body .rs-akce .rs-akce-kampan p{font-size:15.5px}.rs-akce-odpocet{gap:6px}.rs-akce-odpocet__t{flex-basis:100%;margin:0 0 2px}.rs-akce-odpocet b{flex:1 1 0;min-width:0;font-size:19px;padding:6px 4px}}' +
    /* --- statické stránky rs-pg-* (O nás, Kontakty; 18. 10.) – obsah v Shoptetu bez inline stylů, vzhled odsud --- */
    '.rs-pg{color:#2b3328;line-height:1.62;font-size:16.5px}.rs-pg h2{color:' + G + ';font-weight:800;line-height:1.2;margin:0 0 14px}.rs-pg h3{color:' + G + ';font-weight:800;font-size:18px;margin:0 0 6px}' +
    '.rs-pg a:not(.rs-pg-btn):not(.rs-pg-contact){color:' + G + ';font-weight:700;text-decoration:underline;text-decoration-color:' + L + ';text-decoration-thickness:2px;text-underline-offset:3px}' +
    '.rs-pg-hero{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,.9fr);gap:32px;align-items:center;padding:30px;border:1px solid ' + LINE + ';border-radius:24px;background:linear-gradient(160deg,#fff 0,#f2f7ec 100%);box-shadow:0 14px 34px rgba(27,63,32,.08);margin:6px 0 30px}' +
    '.rs-pg-hero h2{font-size:34px}.rs-pg-kicker{display:inline-block;margin:0 0 10px!important;padding:4px 12px;border-radius:999px;background:#e8f2dd;color:' + G + ';font-size:13px;font-weight:800}' +
    '.rs-pg-lead{font-size:17.5px;margin:0 0 18px}.rs-pg-hero-f{margin:0;position:relative}.rs-pg-hero-f img{width:100%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:22px;box-shadow:0 18px 40px rgba(27,63,32,.18)}' +
    '.rs-pg-hero-f figcaption{position:absolute;left:14px;bottom:14px;background:rgba(255,255,255,.9);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-radius:14px;padding:8px 14px;font-size:13px;color:#3d4a3d}.rs-pg-hero-f figcaption strong{display:block;color:' + G + ';font-size:15px}' +
    '.rs-pg-hero-f--sm{max-width:300px;justify-self:end}' +
    '.rs-pg-btns{display:flex;flex-wrap:wrap;gap:10px;margin:0!important}.rs-pg-btn{display:inline-flex;align-items:center;gap:8px;padding:12px 20px;border-radius:999px;background:' + G + ';color:#fff!important;font-weight:800;text-decoration:none!important;transition:background .15s}.rs-pg-btn:hover{background:#2a5a30}' +
    '.rs-pg-btn--o{background:#fff;color:' + G + '!important;border:1px solid ' + LINE + '}.rs-pg-btn--o:hover{background:#eef6e6}.rs-pg-btn--w{background:#fff;color:' + G + '!important}.rs-pg-btn--w:hover{background:#eef6e6}.rs-pg-btn--wo{background:transparent;border:1px solid rgba(255,255,255,.6)}.rs-pg-btn--wo:hover{background:rgba(255,255,255,.15)}' +
    '.rs-pg-sec{margin:0 0 30px}.rs-pg-sec>h2{font-size:28px}' +
    '.rs-pg-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:22px;align-items:stretch}.rs-pg-split-t{display:grid;gap:14px;align-content:start}.rs-pg-split-f{margin:0;display:flex;flex-direction:column}.rs-pg-split-f img{display:block;width:100%;height:auto;flex:1 1 auto;min-height:0;object-fit:cover;border-radius:20px}.rs-pg-split-f figcaption{margin-top:6px;font-size:13px;color:#6b756b}@media(max-width:767px){.rs-pg-split{grid-template-columns:1fr}}' +
    '.rs-pg-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.rs-pg-card{display:block;padding:20px;border:1px solid ' + LINE + ';border-radius:20px;background:#fff;box-shadow:0 10px 24px rgba(27,63,32,.06);color:#2b3328!important;text-decoration:none!important}.rs-pg-card p{margin:0;font-size:15.5px}' +
    /* prázdný košík: stejné karty, odkazy a tlačítka jako statické stránky (rs-pg) */
    '.cart-empty{max-width:1180px;margin:0 auto}.cart-empty .cart-heading{display:flex;align-items:center;gap:14px;color:' + G + '!important;font-weight:800!important;font-size:32px!important;line-height:1.2;margin:8px 0 22px!important}.cart-empty .cart-heading::before{color:' + L + '!important}' +
    '.cart-empty .cart-content{background:#fff;border:1px solid ' + LINE + ';border-radius:20px;padding:22px 24px;box-shadow:0 10px 24px rgba(27,63,32,.06);height:100%}.cart-empty .cart-row{row-gap:18px}' +
    '.cart-empty .empty-cart-boxes{row-gap:22px}.cart-empty .empty-cart-boxes>div{flex:0 0 100%!important;max-width:100%!important;width:100%!important}.cart-empty .empty-cart-boxes>div+div{margin-top:20px}.cart-empty .search,.cart-empty .search-form{width:100%!important;max-width:560px;position:relative}.cart-empty .search-form fieldset{width:100%}.cart-empty .search-input{width:auto!important;min-width:0}.cart-empty h3,.cart-empty .cart-content>h2{color:' + G + '!important;font-weight:800!important;font-size:19px!important;margin:0 0 12px!important}' +
    '.cart-empty .empty-cart-boxes ul{list-style:none!important;padding:0!important;margin:0!important;display:flex;flex-wrap:wrap;gap:8px}.cart-empty .empty-cart-boxes li{margin:0!important;padding:0!important}.cart-empty .empty-cart-boxes li::before{display:none!important}' +
    '.cart-empty .empty-cart-boxes li a{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border:1px solid ' + LINE + ';border-radius:var(--rs-pill);background:var(--rs-soft,#f2f7ec);color:' + G + '!important;font-weight:700;font-size:14.5px;text-decoration:none!important;transition:transform var(--rs-ease),box-shadow var(--rs-ease)}.cart-empty .empty-cart-boxes li a::after{content:"→";color:' + L + '}.cart-empty .empty-cart-boxes li a:hover{transform:translateY(-2px);box-shadow:var(--rs-shadow-hover)}' +
    '.cart-empty .search-form fieldset,.search-form.compact-form fieldset{display:flex;gap:8px;align-items:stretch}.cart-empty .search-input{border:1px solid ' + LINE + '!important;border-radius:var(--rs-pill)!important;padding:0 18px!important;height:50px!important;box-shadow:none!important;flex:1}' +
    '.search-form .btn-arrow-right,.compact-form .btn-arrow-right{background:' + G + '!important;border:0!important;border-radius:var(--rs-pill)!important;color:#fff!important;min-width:56px;height:50px;box-shadow:var(--rs-btn-shadow);display:inline-flex!important;align-items:center;justify-content:center;padding:0 16px!important}.search-form .btn-arrow-right::before,.compact-form .btn-arrow-right::before{color:#fff!important;margin:0!important;position:static!important;line-height:1!important;transform:none!important}.search-form .btn-arrow-right:hover{background:#2a5a30!important}' +
    '.cart-empty .box{background:none!important;padding:0!important;border:0!important}.cart-empty .contact-box strong{display:block;color:' + G + ';font-size:16px;margin-bottom:8px}.cart-empty .contact-box ul{list-style:none;padding:0;margin:0}.cart-empty .contact-box li{padding:5px 0!important}.cart-empty .contact-box li:has(.tel){display:none!important}' +
    '.cart-empty .contact-box a{color:' + G + '!important;font-weight:600;text-decoration:none!important}.cart-empty .contact-box a:hover{color:#4f8a2a!important}.cart-empty .contact-box span::before{color:' + L + '!important}' +
    '@media(max-width:767px){.cart-empty .cart-heading{font-size:24px!important}.cart-empty .cart-content{padding:18px}}' +
    '.rs-pg-ic{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:14px;background:#f2f7ec;font-size:22px;margin:0 0 10px}' +
    '.rs-pg-contact{transition:box-shadow .15s,border-color .15s}.rs-pg-contact:hover{border-color:#cfe3bd;box-shadow:0 16px 32px rgba(27,63,32,.12)}.rs-pg-big{font-size:18px!important;font-weight:800;color:' + G + ';margin:2px 0 4px!important;word-break:break-word}' +
    '.rs-pg-contact{position:relative}.rs-pg .rs-pg-stretch{color:' + G + '!important;text-decoration:none!important}.rs-pg-stretch::after{content:"";position:absolute;inset:0;border-radius:20px}' +
    '.rs-pg-form input[type=text],.rs-pg-form input[type=email],.rs-pg-form input[type=tel],.rs-pg-form textarea,.rs-pg-form .form-control{width:100%;max-width:560px;border:1px solid ' + LINE + '!important;border-radius:12px!important;padding:11px 14px!important;background:#fff!important;box-shadow:inset 0 1px 2px rgba(27,63,32,.05)}' +
    '.rs-pg-form input:focus,.rs-pg-form textarea:focus{border-color:' + L + '!important;box-shadow:0 0 0 3px rgba(134,187,65,.25)!important;outline:0}' +
    '.rs-pg-form .btn,.rs-pg-form button[type=submit],.rs-pg-form input[type=submit]{background:' + G + '!important;color:#fff!important;border:0!important;border-radius:999px!important;padding:12px 28px!important;text-transform:none!important;letter-spacing:0!important;font-weight:800!important}.rs-pg-form .btn:hover,.rs-pg-form button[type=submit]:hover{background:#2a5a30!important}' +
    '.rs-pg-grid--contact{margin:0 0 16px}.rs-pg-grid--contact .rs-pg-big{font-size:15.5px!important;word-break:normal;overflow-wrap:anywhere}.rs-pg-links{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 30px}.rs-pg .rs-pg-links a{padding:7px 14px;border-radius:999px;border:1px solid ' + LINE + ';background:#fff;text-decoration:none!important;font-size:14px}' +
    '.rs-pg-steps{list-style:none;counter-reset:s;padding:0;margin:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}' +
    '.rs-pg-steps li{counter-increment:s;position:relative;padding:20px 18px 18px;border:1px solid ' + LINE + ';border-radius:20px;background:#fff}.rs-pg-steps li::before{content:counter(s);display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:' + G + ';color:#fff;font-weight:800;margin:0 0 10px}' +
    '.rs-pg-steps strong{display:block;color:' + G + ';font-size:17px;margin:0 0 4px}.rs-pg-steps span{font-size:15px;color:#3d4a3d}' +
    '.rs-pg-gal{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px}.rs-pg-gal img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:16px;display:block}.rs-pg-gal--3{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.rs-pg-gal--3 img{aspect-ratio:4/3}.rs-pg-big--xl{font-size:30px!important;line-height:1.15}.rs-pg-split-f--jm{position:relative}.rs-pg-split-f--jm figcaption{position:absolute;left:14px;bottom:14px;margin:0;background:rgba(255,255,255,.72);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.65);border-radius:14px;padding:8px 14px;font-size:13px;color:#2b3328}.rs-pg-split-f--jm figcaption strong{display:block;color:#1b3f20;font-size:15px}' +
    '.rs-pg-cta{padding:28px;border-radius:24px;background:linear-gradient(135deg,' + G + ',#4f8a2a);color:#fff;margin:0 0 18px}.rs-pg-cta h2,.rs-pg-cta p{color:#fff!important}' +
    '.rs-pg-grid--3{grid-template-columns:repeat(3,minmax(0,1fr))}.rs-pg-table-w{overflow-x:auto;border:1px solid ' + LINE + ';border-radius:18px;background:#fff}' +
    '.rs-pg-table{width:100%;border-collapse:collapse;font-size:15.5px}.rs-pg-table th{background:#f2f7ec;color:' + G + ';text-align:left;padding:12px 16px;font-weight:800}.rs-pg-table td{padding:12px 16px;border-top:1px solid ' + LINE + '}.rs-pg-free{color:#2f7d1e;font-weight:800}' +
    '.rs-pg-list{margin:0;padding:0 0 0 2px;list-style:none}.rs-pg-list li{position:relative;padding:6px 0 6px 28px}.rs-pg-list li::before{content:"";position:absolute;left:4px;top:13px;width:12px;height:7px;border:solid ' + L + ';border-width:0 0 3px 3px;transform:rotate(-45deg)}' +
    '.rs-pg-toc{display:flex;flex-wrap:wrap;gap:8px;padding:16px 18px;border:1px solid ' + LINE + ';border-radius:18px;background:#f6faf1;margin:0 0 24px}.rs-pg-toc strong{width:100%;color:' + G + '}.rs-pg .rs-pg-toc a{padding:7px 14px;border-radius:999px;background:#fff;border:1px solid ' + LINE + ';text-decoration:none!important;font-size:14px}' +
    '.rs-pg-story{padding:24px 26px;border:1px solid ' + LINE + ';border-radius:20px;background:linear-gradient(180deg,#fff,#f6faf1);box-shadow:var(--rs-shadow)}.rs-pg-story p{max-width:820px}.rs-pg-sign{font-weight:800;color:' + G + ';margin:6px 0 0!important}' +
    '.rs-pg-faq details{border-top:1px solid ' + LINE + '}.rs-pg-faq details:first-of-type{border-top:0}.rs-pg-faq summary{list-style:none;cursor:pointer;position:relative;padding:14px 50px 14px 0;font-weight:800;color:' + G + ';font-size:16.5px}.rs-pg-faq summary::-webkit-details-marker{display:none}' +
    '.rs-pg-faq summary::before{content:"";position:absolute;right:0;top:50%;width:32px;height:32px;margin-top:-16px;border-radius:50%;background:#f2f7ec;border:1px solid ' + LINE + '}.rs-pg-faq summary::after{content:"";position:absolute;right:12px;top:50%;width:8px;height:8px;border:solid ' + G + ';border-width:0 2px 2px 0;transform:translateY(-70%) rotate(45deg);transition:transform .2s}' +
    '.rs-pg-faq details[open] summary::after{transform:translateY(-30%) rotate(-135deg)}.rs-pg-faq details p{margin:0 0 14px;padding-right:40px}' +
    /* 8. 11. (Michael: „rada odborníka je u nás fajn věc“): blok rady s fotkou – kategorie, průvodci, FAQ (bez svislé čáry) */
    '.rs-pg-expert{display:flex;gap:18px;align-items:flex-start;background:#f5faf0;border:1px solid #dce9cf;border-radius:20px;padding:20px 22px;margin:22px 0}.rs-pg-expert img{width:72px;height:72px;border-radius:50%;object-fit:cover;flex:0 0 72px;border:3px solid #86bb41;margin:0}' +
    '.rs-pg-expert__k{font-size:13px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#4d7a2a;margin:0 0 6px!important}.rs-pg-expert blockquote{margin:0 0 8px;padding:0;border:0;font-size:16.5px;line-height:1.55;color:#1f2a1f;font-style:normal}.rs-pg-expert cite{font-style:normal;font-size:14px;color:#5d6b5d}.rs-pg-expert cite b{color:#1b3f20}' +
    '@media(max-width:600px){.rs-pg-expert{flex-direction:column;gap:12px;padding:16px}.rs-pg-expert img{width:60px;height:60px;flex-basis:60px}}' +
    /* 9. 11. (Michael: „Bčko vypadá líp“): karta ve výpisu – oranžové tlačítko zůstává, zklidněné červené prvky:
       přeškrtnutá cena šedá, Skladem tučně se zelenou tečkou, štítek AKCE jen obrysem (−% pilulka zůstává červená) */
    'html body .products-block .product .price-standard,html body .products-block .product .price-standard *,html body #products .product .prices .rs-was,html body #products .product .prices .rs-was s,html body .products-block .product .prices .rs-was,html body .products-block .product .prices .rs-was s{color:#7b867b!important;text-decoration-color:#9aa59a!important}' +
    'html body #products .product .flags .flag.flag-action,html body .products-block .product .flags .flag.flag-action{background:#fff!important;color:#C9311B!important;border:1.5px solid #E4A196!important;box-shadow:none!important}' +
    /* barvu dostupnosti nechává Shoptet/availColors (zelená skladem, oranžová na objednávku) – jen tučně + tečka v barvě textu */
    'html body .products-block .product .availability,html body .products-block .product .availability *{font-weight:800!important}' +
    'html body .products-block .product .availability .availability-label::before,html body .products-block .product .availability>span:first-child::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:currentColor;margin-right:6px;vertical-align:1px}' +
    'html body .products-block .product .flag-action{background:#fff!important;color:#C9311B!important;border:1.5px solid #E4A196!important}' +
    /* 8. 11.: Názor Michaela v boxu pod galerií (michaelOpinion); zdrojový odstavec v popisu skrytý */
    '.rs-nazor{display:none!important}.rs-advisor--nazor{align-items:flex-start}.rs-advisor--nazor .s{font-size:.95rem!important;color:#253025!important;margin:4px 0 8px!important;line-height:1.5!important}' +
    '.rs-advisor--nazor .s q{quotes:"„" "“";font-style:normal}.rs-advisor__sig{display:block;margin-top:4px;font-size:13px;color:#5d6b5d}' +
    /* 8. 11.: panel košíku po najetí myší (cartPop) */
    '.rs-cpop{position:fixed;z-index:10050;width:360px;max-width:calc(100vw - 24px);background:#fff;border:1px solid #dce9cf;border-radius:20px;box-shadow:0 22px 50px rgba(20,40,20,.18);padding:18px 18px 16px;opacity:0;visibility:hidden;transform:translateY(-6px);transition:opacity .16s,transform .16s,visibility .16s;font-size:14.5px;color:#253025}' +
    '.rs-cpop.is-on{opacity:1;visibility:visible;transform:none}.rs-cpop::before{content:"";position:absolute;top:-7px;left:var(--rs-cpop-arrow,50%);width:12px;height:12px;margin-left:-6px;background:#fff;border-left:1px solid #dce9cf;border-top:1px solid #dce9cf;transform:rotate(45deg)}' +
    '.rs-cpop p{margin:0}.rs-cpop__h{font-weight:800;font-size:16.5px;color:#1b3f20;margin-bottom:6px!important}.rs-cpop__t{color:#4f5d4f;line-height:1.5;margin-bottom:12px!important}' +
    '.rs-cpop__cats{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}.rs-cpop .rs-cpop__cats a{display:block;padding:9px 10px;border-radius:12px;background:#f2f7ec;border:1px solid #dce9cf;color:#1b3f20!important;font-weight:700;font-size:13.5px;text-decoration:none!important;text-align:center}.rs-cpop .rs-cpop__cats a:hover{background:#e6f0da}' +
    '.rs-cpop__links{display:flex;flex-wrap:wrap;gap:4px 14px;padding-bottom:12px;border-bottom:1px solid #e8efe0}.rs-cpop .rs-cpop__links a{color:#2f5a1f!important;font-size:13.5px;text-decoration:underline!important;text-underline-offset:2px}' +
    '.rs-cpop__help{display:flex;gap:10px;align-items:center;padding-top:12px;font-size:13px;color:#5d6b5d;line-height:1.35}.rs-cpop__help img{width:40px;height:40px;border-radius:50%;object-fit:cover;border:2px solid #86bb41;margin:0}.rs-cpop .rs-cpop__help a{color:#1b3f20!important;font-weight:800;text-decoration:none!important}' +
    '.rs-cpop .rs-cpop__it{display:flex;gap:12px;align-items:center;padding:8px 0;border-bottom:1px solid #eef3e8;color:#253025!important;text-decoration:none!important}.rs-cpop__it img,.rs-cpop__ph{width:56px;height:56px;object-fit:contain;border-radius:10px;background:#f6f8f3;flex:0 0 56px;margin:0}' +
    '.rs-cpop__it b{display:block;font-size:14px;line-height:1.3;color:#1b3f20;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.rs-cpop__it small{display:block;margin-top:2px;color:#5d6b5d;font-size:13px}' +
    '.rs-cpop__more{font-size:13px;color:#5d6b5d;padding-top:6px}.rs-cpop__sum{display:flex;justify-content:space-between;align-items:baseline;padding:12px 0}.rs-cpop__sum b{font-size:18px;color:#1b3f20}' +
    '.rs-cpop .rs-cpop__go{display:block;text-align:center;padding:12px;border-radius:999px;background:#C9560A;background-image:linear-gradient(180deg,#D4610F 0%,#B84D08 100%);color:#fff!important;font-weight:800;text-decoration:none!important}.rs-cpop .rs-cpop__go:hover{background-image:linear-gradient(180deg,#C2510A 0%,#A84607 100%)}' +
    /* 8. 11. (Michael: „dlouhá FAQ stránka bez fotek je nic moc“): fotodlaždice-rozcestník + sekce s fotkou vedle otázek */
    '.rs-pg-tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin:0 0 34px}.rs-pg .rs-pg-tile{position:relative;display:block;border-radius:20px;overflow:hidden;aspect-ratio:4/3;color:#fff!important;text-decoration:none!important;box-shadow:0 10px 26px rgba(27,63,32,.12);transition:transform .2s,box-shadow .2s}' +
    '.rs-pg-tile img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;margin:0;transition:transform .35s}.rs-pg-tile::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,32,16,0) 35%,rgba(14,32,16,.78) 100%)}' +
    '.rs-pg-tile span{position:absolute;left:16px;right:16px;bottom:14px;z-index:1;font-weight:800;font-size:17px;line-height:1.25}.rs-pg-tile small{display:block;font-weight:600;font-size:13px;opacity:.88;margin-top:2px}' +
    '.rs-pg .rs-pg-tile:hover{transform:translateY(-3px);box-shadow:0 16px 34px rgba(27,63,32,.2)}.rs-pg-tile:hover img{transform:scale(1.04)}' +
    '.rs-pg-faqsec{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:28px;align-items:start;scroll-margin-top:110px}.rs-pg-faqsec>figure{margin:0;position:sticky;top:110px}.rs-pg-faqsec>figure img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:20px;display:block;margin:0;box-shadow:0 14px 30px rgba(27,63,32,.14)}' +
    '.rs-pg-faqsec>figure figcaption{font-size:13.5px;color:#5d6b5d;margin-top:8px;line-height:1.4}.rs-pg-faqsec h2{margin-top:0}.rs-pg-faqsec .rs-pg-faq{background:#fff;border:1px solid ' + LINE + ';border-radius:20px;padding:4px 22px}' +
    '@media(max-width:991px){.rs-pg-tiles{grid-template-columns:1fr 1fr}.rs-pg-faqsec{grid-template-columns:1fr;gap:14px}.rs-pg-faqsec>figure{position:static}.rs-pg-faqsec>figure img{aspect-ratio:3/2;object-position:50% 22%}.rs-pg-faqsec>figure img.rs-pos-b{object-position:50% 58%}}' +
    '@media(max-width:560px){.rs-pg-tiles{gap:10px}.rs-pg-tile span{left:12px;bottom:10px;font-size:15px}.rs-pg-tile small{font-size:13px}.rs-pg-faqsec .rs-pg-faq{padding:2px 14px}.rs-pg-faq details p{padding-right:0}}' +
    '.rs-pg-small{font-size:13.5px;color:#6b7a69}.rs-pg-form{padding:24px;border:1px solid ' + LINE + ';border-radius:22px;background:#fff}' +
    '.rs-pg-firma{padding:22px 24px;border-radius:20px;background:#f6faf1;border:1px solid ' + LINE + '}.rs-pg-firma-g{display:grid;grid-template-columns:1fr 1fr;gap:16px}.rs-pg-firma p{margin:0}' +
    '@media(max-width:991px){.rs-pg-hero{grid-template-columns:1fr;padding:22px}.rs-pg-hero-f--sm{justify-self:start;max-width:220px}.rs-pg-grid,.rs-pg-steps{grid-template-columns:1fr 1fr}.rs-pg-gal{grid-template-columns:repeat(3,1fr)}.rs-pg-hero h2{font-size:27px}}' +
    '@media(max-width:560px){.rs-pg-grid,.rs-pg-steps,.rs-pg-firma-g{grid-template-columns:1fr}.rs-pg-gal{grid-template-columns:repeat(2,1fr)}.rs-pg-btn{flex:1 1 100%;justify-content:center}.rs-pg-table{font-size:14px}.rs-pg-table th,.rs-pg-table td{padding:10px 9px}}' +
    /* archivní kategorie: odkaz na servis i pro starší roboty (místo zařazení služeb do archivu) */
    '.rs-arch-svc{margin:0 0 18px;padding:14px 18px;border:1px solid ' + LINE + ';border-radius:16px;background:#f6faf1;color:#2b3328;font-size:15.5px;line-height:1.55}.rs-arch-svc strong{color:' + G + '}.rs-arch-svc a{color:' + G + '!important;font-weight:700;text-decoration:underline;text-decoration-color:' + L + ';text-underline-offset:3px}' +
    /* okna Shoptetu (colorbox: „Přidáno do košíku“, hlídací pes, dotaz…) a hlavní tlačítko v našem vzhledu (18. 10.) */
    '#cboxOverlay{background:rgba(20,40,22,.45)!important;backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}' +
    '#colorbox,#cboxWrapper,#cboxContent,#cboxLoadedContent{border-radius:24px!important}#cboxContent,#cboxLoadedContent{overflow:hidden;background:#fff!important}#colorbox{box-shadow:0 30px 70px rgba(20,40,22,.28)!important}' +
    '#cboxClose{width:40px!important;height:40px!important;border-radius:50%!important;background:#f2f7ec!important;top:14px!important;right:14px!important;transition:background .15s}#cboxClose:hover{background:#e3eed8!important}' +
    '.advanced-order .h1{color:' + G + '!important;font-weight:800!important;font-size:28px!important}.advanced-order .h2{color:#2b3328!important;font-weight:700!important;font-size:19px!important}' +
    '.advanced-order .extras-wrap .extra{margin:0!important;padding:0!important}.advanced-order .extras-wrap{display:inline-flex;align-items:center;gap:8px;background:#f2f7ec;border-radius:999px;padding:8px 16px;color:' + G + '}' +
    '.advancedOrder__buttons{display:flex;justify-content:center;align-items:center;gap:12px;flex-wrap:wrap}' +
    '.advancedOrder__buttons .colorbox-close,.advancedOrder__buttons .next-step-back{border:1px solid ' + LINE + '!important;background:#fff!important;color:' + G + '!important;border-radius:999px!important;padding:12px 22px!important;font-weight:700!important;text-transform:none!important}' +
    '.advanced-order .advanced-order-suggestion{color:' + G + '!important;font-size:24px!important}' +
    '.btn.btn-conversion,a.btn-conversion,button.btn-conversion{background:' + G + '!important;border:0!important;color:#fff!important;border-radius:999px!important;text-transform:none!important;letter-spacing:0!important;font-weight:800!important;box-shadow:0 10px 22px rgba(27,63,32,.18);transition:background .15s,transform .15s}' +
    '.btn.btn-conversion:hover,a.btn-conversion:hover,button.btn-conversion:hover{background:#2a5a30!important;transform:translateY(-1px)}' +
    /* košík: související produkty (upsell) automaticky rozbalené jako jeden vodorovný pás */
    '.cart-table tr.related.rs-rel>td{padding:4px 18px 16px!important;border:0!important}' +
    '.rs-rel-h{font-weight:800;color:' + G + ';font-size:14px;margin:0 0 8px 2px}' +
    '.cart-table tr.rs-rel>td{max-width:0}' +
    '.rs-rel-strip{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 8px;scrollbar-width:thin;width:100%}' +
    '.rs-rel-strip .cart-related-product{flex:0 0 250px;scroll-snap-align:start;display:grid!important;grid-template-columns:52px 1fr;grid-template-rows:auto auto;column-gap:10px;row-gap:6px;align-items:center;margin:0!important;padding:10px 12px!important;border:1px solid ' + LINE + '!important;border-radius:16px!important;background:#fff!important;box-shadow:0 6px 16px rgba(27,63,32,.06);float:none!important;width:auto!important}' +
    '.rs-rel-strip .cart-related-info{display:contents!important}' +
    '.rs-rel-strip .cart-related-img{grid-row:1/3;grid-column:1}.rs-rel-strip .cart-related-img img{width:52px!important;height:52px!important;object-fit:contain}' +
    '.rs-rel-strip .cart-related-name{grid-column:2;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:13px!important;line-height:1.3;font-weight:700;color:' + G + '!important;white-space:normal!important}' +
    '.rs-rel-strip .cart-related-availability{display:none!important}' +
    '.rs-rel-strip .cart-related-button{grid-column:2;display:flex!important;align-items:center;justify-content:space-between;gap:8px;float:none!important;width:auto!important;padding:0!important;white-space:nowrap}' +
    '.rs-rel-strip .cart-related-button .price{font-size:13px!important;color:' + G + '!important;margin:0!important}' +
    '.rs-rel-strip .cart-related-button .btn,.rs-rel-strip .cart-related-button button{padding:5px 12px!important;font-size:13px!important;text-transform:none!important;letter-spacing:0!important;border-radius:999px!important;min-height:0!important;line-height:1.2!important;background:' + G + '!important;color:#fff!important;border:0!important}' +
    '.rs-rel-strip .cart-related-button .btn::after,.rs-rel-strip .cart-related-button .btn::before,.rs-rel-strip .cart-related-button button::after,.rs-rel-strip .cart-related-button button::before{display:none!important}' +
    '.rs-rel-strip .rs-rel-na{opacity:.55}' +
    /* „Více“ jako přehledný panel (Michael 17. 10.): skupiny vedle sebe ve sloupcích místo dlouhého seznamu */
    '@media(min-width:992px){#header .menu-helper>ul,#header .menu-helper .menu-level-1{display:none;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:6px 18px;width:min(980px,calc(100vw - 80px))!important;min-width:0!important;max-height:calc(100vh - 140px)!important;overflow:auto!important;left:auto!important;right:0!important;padding:18px!important;border-radius:20px!important;background:rgba(255,255,255,.98)!important;border:1px solid ' + LINE + '!important;box-shadow:0 24px 48px rgba(27,63,32,.16)!important}' +
    '#header .menu-helper:hover>ul,#header .menu-helper:focus-within>ul{display:grid!important}' +
    '#header .menu-helper>ul>li{float:none!important;width:auto!important;break-inside:avoid;padding:6px!important;border-radius:14px}#header .menu-helper>ul>li:hover{background:var(--rs-soft)}' +
    '#header .menu-helper>ul>li>a{padding:6px 8px!important;font-size:15px!important}#header .menu-helper .menu-level-2>li>a{padding:5px 8px!important;font-size:13.5px!important}' +
    '#header .menu-helper .rs-mega__img{flex-basis:32px;width:32px;height:24px}#header .menu-helper .rs-mega__quick{padding:4px 8px 6px!important}}' +
    /* --- 1) horní lišta --- */
    '.rs-topbar{background:' + G + ';color:#fff;font-size:13.5px;line-height:1.2}' +
    '.rs-topbar__in{max-width:1400px;margin:0 auto;padding:7px 20px;display:flex;align-items:center;justify-content:space-between;gap:16px}' +
    '.rs-topbar__claim{opacity:.9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.rs-topbar__links{display:flex;align-items:center;gap:18px;flex-shrink:0}' +
    '.rs-topbar a{color:#fff!important;text-decoration:none!important;font-weight:600;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}' +
    '.rs-topbar a:hover{color:' + L + '!important}' +
    '.rs-topbar svg{width:15px;height:15px;flex:0 0 15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '.rs-topbar .rs-topbar__kontakt{border:1px solid rgba(255,255,255,.45);border-radius:999px;padding:4px 12px}' +
    '.rs-topbar__who{display:inline-flex;align-items:center;gap:7px;opacity:.95;white-space:nowrap}.rs-topbar__who img{width:26px;height:26px;border-radius:50%;object-fit:cover;border:2px solid var(--rs-l)}' +
    '.rs-seal{display:none}@media(min-width:1600px){#header .heureka-header-seal{width:auto!important;flex:0 0 auto!important;gap:8px;padding-right:6px}.rs-seal{display:flex;flex-direction:column;line-height:1.15;font-size:13px;color:var(--rs-g);white-space:nowrap}.rs-seal b{font-size:14px}.rs-seal i{color:#f5b301;font-style:normal;letter-spacing:1px}}' +
    '@media(max-width:1199px){.rs-topbar__wt{display:none}.rs-topbar__who img{width:24px;height:24px}}' +
    '@media(max-width:991px){.rs-topbar__claim{display:none}.rs-topbar__in{justify-content:center;padding:6px 12px}.rs-topbar__links{gap:14px}}' +
    '@media(max-width:420px){.rs-topbar{font-size:13px}.rs-topbar__links{gap:10px}.rs-topbar .rs-topbar__mail span{display:none}.rs-topbar .rs-topbar__kontakt{padding:3px 10px}}' +
    /* --- 2) hlavička a menu (liquid glass) --- */
    '#header{background:#fff!important;border-bottom:1px solid ' + LINE + ';transition:box-shadow .25s}' +
    '@media(min-width:992px){#header{background:rgba(255,255,255,.86)!important;-webkit-backdrop-filter:saturate(1.4) blur(14px);backdrop-filter:saturate(1.4) blur(14px)}}' +
    '#header.rs-scrolled{box-shadow:0 10px 30px rgba(27,63,32,.10)}' +
    '#navigation .menu-level-1>li>a{border-radius:999px;transition:background .2s,color .2s;color:' + G + '!important;font-weight:700!important}' +
    '#header .navigation-buttons,#header .navigation-buttons>a,#header .navigation-buttons>button,#header .menu-helper,#header .menu-helper>span,#header .site-name,#header .navigation-wrapper,#header .navigation-buttons>a::before,#header .navigation-buttons>button::before{background:transparent!important;box-shadow:none!important}' +
    '#header .navigation-buttons>a,#header .navigation-buttons>button{border-radius:50%;transition:background .2s}' +
    '@media(min-width:992px){#navigation .menu-level-1{align-items:center!important}#navigation .menu-level-1>li{display:flex!important;align-items:center;height:80px}#navigation .menu-level-1>li>a{padding:9px 14px!important;margin:0 1px;line-height:1.2!important;height:auto!important}' +
    '#navigation .menu-level-1>li:hover>a,#navigation .menu-level-1>li.exp>a,#navigation .menu-level-1>li>a:focus{background:#eef6e6!important}' +
    '#navigation .menu-level-1>li.active>a{background:' + G + '!important;color:#fff!important}' +
    '#header .navigation-buttons>a:not(.heureka-header-seal):hover,#header .navigation-buttons>button:hover{background:#eef6e6!important}#header .heureka-header-seal:hover{background:transparent!important;transform:scale(1.05)}#header .heureka-header-seal{transition:transform .2s}' +
    '@media(min-width:992px){#navigation,#navigation .navigation-in{background:transparent!important}#navigation .navigation-in{height:auto!important;overflow:visible!important}}' +
    '.menu-helper>span{border-radius:999px;padding:9px 14px;color:' + G + ';font-weight:700}.menu-helper:hover>span{background:#eef6e6}' +
    /* mega nabídka */
    '#navigation .menu-level-2.rs-mega{display:none;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;width:540px!important;padding:12px!important;background:rgba(255,255,255,.97)!important;border:1px solid ' + LINE + '!important;border-radius:20px!important;box-shadow:0 24px 48px rgba(27,63,32,.16)!important;margin-top:6px!important;left:0}' +
    '#navigation li:hover>.menu-level-2.rs-mega,#navigation li.exp>.menu-level-2.rs-mega,#navigation li:focus-within>.menu-level-2.rs-mega{display:grid!important}' +
    '#navigation .rs-mega>li{width:auto!important;float:none!important}' +
    '#navigation .rs-mega>li>a{display:flex!important;align-items:center;gap:12px;border-radius:12px;padding:8px 10px!important;color:' + G + '!important;font-weight:700;font-size:14.5px;line-height:1.25;white-space:normal}' +
    '#navigation .rs-mega .rs-mega__img{flex:0 0 54px;width:54px;height:38px;border-radius:10px;background:#fff;border:1px solid ' + LINE + ';display:grid;place-items:center;overflow:hidden}' +
    '#navigation .rs-mega .rs-mega__img img{max-width:46px;max-height:30px;object-fit:contain}' +
    '#navigation .rs-mega>li.rs-mega__foot{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:6px;padding:10px 12px;border-radius:14px;background:#f2f7ec;font-size:14px;color:#3d4a3d}' +
    '#navigation .rs-mega>li.rs-mega__quick{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:6px;padding:10px 4px 2px;border-top:1px solid ' + LINE + '}' +
    '#navigation .rs-mega>li.rs-mega__quick b{font-size:13px;text-transform:uppercase;letter-spacing:.06em;color:var(--rs-muted);margin-right:4px}' +
    '#navigation .rs-mega>li.rs-mega__quick a{display:inline-flex!important;padding:6px 12px!important;border:1px solid ' + LINE + '!important;border-radius:var(--rs-pill)!important;background:#fff!important;font-size:13px!important;font-weight:700!important;color:' + G + '!important;line-height:1.2!important;transition:transform var(--rs-ease),box-shadow var(--rs-ease)}' +
    '#navigation .rs-mega>li.rs-mega__quick a:hover{transform:translateY(-2px);box-shadow:var(--rs-shadow-hover)}' +
    /* „Více“: skupiny jako nadpisy, rychlé odkazy i tady, kolečko neskroluje stránku pod menu */
    '.menu-helper .menu-level-1,.menu-helper>ul{overscroll-behavior:contain;padding-bottom:8px!important}.menu-helper .menu-level-1>li>a,.menu-helper .menu-level-1>li>a>b,.menu-helper>ul>li>a{font-weight:800!important;color:' + G + '!important;font-size:14.5px!important;padding-top:10px!important}' +
    '.menu-helper>ul>li>a .submenu-arrow,.menu-helper>ul>li>a::after,.menu-helper .menu-level-1>li>a::after{display:none!important}' +
    '.menu-helper .rs-mega__quick{display:flex!important;flex-wrap:wrap;gap:5px;padding:2px 10px 10px 20px!important;border:0!important;margin:0!important}.menu-helper .rs-mega__quick b{display:none}' +
    '.menu-helper .rs-mega__quick a{padding:4px 10px!important;font-size:13px!important;border:1px solid ' + LINE + '!important;border-radius:var(--rs-pill)!important;background:#fff!important;color:' + G + '!important;font-weight:700!important;display:inline-flex!important}' +
    '#navigation .rs-mega>li.rs-mega__foot a{display:inline-flex!important;padding:0!important;background:none!important;font-weight:800;color:' + G + '!important}' +
    '.menu-helper .menu-level-1{border:1px solid ' + LINE + '!important;border-radius:18px!important;box-shadow:0 24px 48px rgba(27,63,32,.16)!important;padding:10px!important;background:#fff!important;margin-top:6px}' +
    '.menu-helper .menu-level-1>li>a{border-radius:10px;padding:9px 12px!important;color:' + G + '!important;font-weight:700}' +
    '.menu-helper .menu-level-1>li>a:hover{background:#f2f7ec}}' +
    /* drobečková navigace – světlý pruh místo tmavého */
    /* 1. 11.: pilulka odsazená od okrajů a zarovnaná s obsahem (dřív šla od kraje okna a zaoblený roh odhaloval bílý „čtvereček“);
       mezera nad ní je padding bílého obalu, ne margin (ten propadl ven a ukazoval jiný odstín pozadí body) */
    '@media(min-width:992px){#content-wrapper:has(>.breadcrumbs){padding-top:12px}}' +
    '.breadcrumbs{background:#f4f5f3!important;box-shadow:none!important;clip-path:none!important;border-radius:999px;margin:0 auto 4px!important;padding-left:18px!important;padding-right:18px!important;width:auto!important;box-sizing:border-box}.breadcrumbs::before,.breadcrumbs::after{display:none!important}' +
    /* detail produktu má obal na celou šířku okna (container_resetted) → pilulku zúžit na šířku obsahu (padding 20 px, max 1418 px) */
    '.container_resetted>.breadcrumbs{width:calc(100% - 40px)!important;max-width:1418px}' +
    '@media(max-width:767px){.container_resetted>.breadcrumbs{width:calc(100% - 24px)!important}}' +
    '.breadcrumbs,.breadcrumbs a,.breadcrumbs span{color:#5f6b60!important}.breadcrumbs a{font-weight:600}.breadcrumbs a:hover,.breadcrumbs a:hover span{color:' + G + '!important}' +
    /* 24. 12. 2026 (Míša 4. 12.): drobečky bez šedého podkladu a menší (na telefonu se nezobrazují, tam se nic nemění); v kategorii s filtrem na počítači leží nad filtrem (rs-drob-side), obsah tak začíná výš */
    '@media(min-width:768px){html:root body .breadcrumbs{background:none!important;border-radius:0!important;padding-top:0!important;padding-bottom:0!important;margin-bottom:6px!important;min-height:0!important;display:flex!important;flex-wrap:nowrap;align-items:center;font-size:13px!important;line-height:1.5!important}' +
    'html:root body .breadcrumbs>span{display:inline-flex!important;align-items:center;flex:0 0 auto;white-space:nowrap;padding:0!important;margin:0!important;height:auto!important;min-height:0!important}' +
    'html:root body .breadcrumbs>span *{font-size:13px!important;line-height:1.5!important;padding:0!important;margin:0!important;height:auto!important;min-height:0!important}' +
    'html:root body .breadcrumbs>span>a{display:inline-flex!important;align-items:center;font-weight:500!important;text-decoration:none!important}html:root body .breadcrumbs>span>a>span{text-decoration:underline;text-decoration-color:#c5cec0;text-underline-offset:3px}' +
    'html:root body .breadcrumbs>span>a::after{padding:0!important;margin:0 7px!important;width:auto!important;height:auto!important;font-size:9px!important;line-height:1!important}' +
    'html:root body .breadcrumbs>span:last-child{display:block!important;flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis}}' +
    '@media(min-width:992px){html:root body #content-wrapper:has(>.breadcrumbs){padding-top:8px!important}' +
    'html:root body .breadcrumbs.rs-drob-side{flex-wrap:wrap;gap:2px 0;width:auto!important;max-width:none!important;margin:4px 0 12px!important;padding:0 6px 0 16px!important;border:0!important}' +
    'html:root body .breadcrumbs.rs-drob-side>span:last-child{white-space:normal;overflow:visible}html:root body #content-wrapper.rs-drob-moved{padding-top:14px!important}}' +
    /* mobilní menu */
    '@media(max-width:991px){.navigation-window-visible #navigation{background:#fff}' +
    '#navigation .menu-level-1>li{border-bottom:1px solid ' + LINE + '}' +
    '#navigation .menu-level-1>li>a{border-radius:0!important}' +
    '#navigation .menu-level-2>li>a{color:' + G + '!important;font-weight:600}' +
    '.rs-navcontact{display:block;margin:16px;padding:16px;border-radius:18px;background:#f2f7ec;border:1px solid ' + LINE + '}' +
    '.rs-navcontact b{display:block;color:' + G + ';margin-bottom:8px}' +
    '.rs-navcontact a{display:flex;align-items:center;gap:8px;color:' + G + '!important;font-weight:700;padding:6px 0;text-decoration:none!important}' +
    '.rs-navcontact svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}}' +
    '@media(min-width:992px){.rs-navcontact{display:none!important}}' +
    /* --- 3) produktové karty – stejné na homepage, v kategoriích i v doporučených --- */
    '.products-block .product{border:0!important;background:transparent!important;padding:8px!important}' +
    '.products-block .product .p{background:#fff!important;border:1px solid ' + LINE + '!important;border-radius:var(--rs-r)!important;overflow:hidden;box-shadow:var(--rs-shadow);height:100%}' +
    '.products-block .product .image img{transition:transform .35s}.products-block .product .p:hover .image img{transform:scale(1.04)}' +
    '.products-block .product .name{color:' + G + '!important;font-weight:700!important}' +
    /* 1. 11.: název + doplněk (typ + přínos) – Shoptet dával názvu pevnou výšku 2 řádky (delší doplněk se ořízl do půli
       slova a vlezl do „Skladem“); teď 3 řádky se stejnou výškou v řadě. Mobil: úvodní typ skrytý (appTyp), 4 řádky, doplněk o kousek menší
       (úzká karta ve 2 sloupcích – jinak by se přínos u delších názvů nevešel). */
    'html body .products-block .product .p-in-in a.name{height:auto!important;max-height:none!important;min-height:4.2em!important;display:-webkit-box!important;-webkit-box-orient:vertical;-webkit-line-clamp:3!important;overflow:hidden!important}' +
    '@media(max-width:767px){html body .product .product-appendix .rs-app-typ{display:none!important}html body .products-block .product .p-in-in a.name{min-height:5.6em!important;-webkit-line-clamp:4!important}.products-block .product .product-appendix{font-size:.88em}}' +
    '.products-block .price-final strong{color:' + G + '!important;font-size:20px!important;font-weight:800!important}' +
    '.products-block .btn-cart,.products-block .p-tools .btn{background:' + G + '!important;border-color:' + G + '!important;color:#fff!important;border-radius:999px!important;text-transform:none!important;font-weight:700!important;letter-spacing:0!important}' +
    '.products-block .btn-cart:hover,.products-block .p-tools .btn:hover{background:' + L + '!important;border-color:' + L + '!important}' +
    '.products-block .p-tools .btn[href]{background:#fff!important;color:' + G + '!important;border:2px solid ' + G + '!important}' +
    '.products-block .flags .flag{border-radius:999px!important;padding:3px 10px!important;font-weight:700!important;font-size:13px!important;margin:0 0 4px!important;box-shadow:0 4px 10px rgba(0,0,0,.08)}' +
    '.products-block .flags .flag::before,.products-block .flags .flag::after{display:none!important}' +
    '.products-block .flags-default{left:12px!important;top:12px!important}' +
    '@media(max-width:767px){.products-block{margin-left:-4px!important;margin-right:-4px!important;width:auto!important}.products-block .product{padding:4px!important}.products-block .product .p{border-radius:16px!important}}' +
    /* --- 3b) výhody, záložky a nákupní box na produktu (jazyk šablon v2) --- */
    '.benefitBanner{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px!important}.benefitBanner__item{width:auto!important;max-width:none!important;margin:0!important}' +
    '@media(max-width:560px){.benefitBanner{display:grid!important;grid-template-columns:1fr!important;gap:8px!important;overflow:visible!important;padding:0!important}.benefitBanner__item{display:flex!important;align-items:center;gap:12px;padding:12px 14px!important;border-radius:14px!important}.benefitBanner__item:hover{transform:none}.benefitBanner__link{display:flex!important;align-items:center!important;gap:14px!important;width:100%}.benefitBanner__picture,.benefitBanner__item img{flex:0 0 42px!important;width:42px!important;max-width:42px!important;height:auto!important;margin:0!important}.benefitBanner__content{padding:0!important;margin:0!important;text-align:left!important}.benefitBanner__title{font-size:15px!important;line-height:1.25!important;margin:0 0 2px!important}.benefitBanner__data,.benefitBanner__data p{font-size:13.5px!important;line-height:1.4!important;margin:0!important}}' +
    '.benefitBanner__item{background:#fff;border:1px solid #e6f0db;border-radius:18px;box-shadow:0 8px 20px rgba(27,63,32,.06);padding:16px!important;transition:transform .2s,box-shadow .2s}' +
    '.benefitBanner__title{color:#1b3f20!important}' +
    /* 1. 11. (Michael): záložky subtilněji – textové s podtržením místo pilulek; žádné ☰ menu (Shoptet tam schovával
       Související, Videa, Hodnocení, Diskuzi…), co se nevejde, posouvá se do strany (tabsScroll) */
    '.p-detail-tabs{border:0!important;box-shadow:none!important;display:flex!important;flex-wrap:nowrap!important;gap:2px;margin:0!important;padding:0!important;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-webkit-overflow-scrolling:touch;max-width:100%}.p-detail-tabs::-webkit-scrollbar{display:none}' +
    '.p-detail-tabs .shp-tab{border:0!important;margin:0!important;background:none!important;flex:0 0 auto!important;float:none!important}' +
    '.p-detail-tabs .shp-tab-link{display:inline-block;border:0!important;border-bottom:2px solid transparent!important;border-radius:0!important;background:none!important;color:#5d6b5d!important;font-weight:600!important;font-size:14px!important;line-height:1.3!important;padding:9px 9px 8px!important;text-transform:none!important;white-space:nowrap;box-shadow:none!important}' +
    '.p-detail-tabs .shp-tab-link:hover{background:none!important;color:' + G + '!important}' +
    '.p-detail-tabs .shp-tab.active .shp-tab-link{background:none!important;color:' + G + '!important;border-bottom-color:' + G + '!important;font-weight:700!important}' +
    '.p-detail-tabs .shp-tab::before,.p-detail-tabs .shp-tab::after,.p-detail-tabs::after{display:none!important}' +
    '.p-detail-tabs-wrapper .navigation-btn,.p-detail-tabs-wrapper .hidden-links{display:none!important}.p-detail-tabs-wrapper .shp-tabs-holder{width:100%!important;max-width:100%!important;overflow:visible!important;border-bottom:1px solid #e3eed8!important;margin-bottom:18px!important}' +
    '.type-detail .p-to-cart-block>*{order:3}.type-detail .p-to-cart-block>.p-final-price-wrapper{order:1}.type-detail .p-to-cart-block>.rs-buy-meta{order:2}' +
    '.p-detail-tabs.rs-tabs-more{-webkit-mask-image:linear-gradient(90deg,#000 80%,transparent);mask-image:linear-gradient(90deg,#000 80%,transparent)}' +
    /* 1. 11. (Michael + vzor deNatura): dostupnost a doručení v jednom řádku pod cenou (blok „Skladem“ zbytečně zabíral místo),
       kód a značka drobně pod nákupním boxem; na mobilu nákupní box hned pod nadpisem, hodnocení obchodu hned pod ním */
    '.rs-buy-meta{display:flex;flex-wrap:wrap;align-items:center;gap:2px 10px;flex:0 0 100%;width:100%;margin:2px 0 8px;font-size:14.5px;line-height:1.45;color:#3d4a3d}' +
    '.rs-buy-meta .availability-label{font-weight:700!important;display:inline-flex!important;align-items:center;gap:6px;margin:0!important;padding:0!important;background:none!important;border:0!important}.rs-buy-meta .availability-label::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor;flex:0 0 8px}' +
    '.rs-buy-meta .availability-label .show-tooltip{border:0!important;text-decoration:none!important;color:inherit!important}' +
    '.rs-buy-meta__dl{display:inline-flex;flex-wrap:wrap;align-items:baseline;gap:0 5px}.rs-buy-meta .delivery-time-label{font-weight:400!important;margin:0!important}.rs-buy-meta .delivery-time{display:inline!important;font-weight:400!important;margin:0!important}.rs-buy-meta .delivery-time span{font-weight:400}' + /* 7. 11. (Michael): doručení nezvýrazňovat – není naše silná stránka */
    '.rs-buy-meta .shipping-options{font-size:13px!important;color:#5d6b5d!important;text-decoration:underline!important;margin:0!important}' +
    '.type-detail .p-basic-info-block.rs-basic-low{display:flex!important;flex-wrap:wrap;gap:2px 14px;margin:10px 0 0!important;padding:0!important;border:0!important;background:none!important;font-size:13px!important;color:#6b776b!important}.type-detail .p-basic-info-block.rs-basic-low .block{margin:0!important;padding:0!important;font-size:13px!important;width:auto!important;flex:0 0 auto;float:none!important}' +
    /* 1. 11. stránky služeb (svcPage, shopRatingTop, cleanVariants, svcHours) */
    'html.rs-svc .rs-buy-meta .availability-label,html.rs-svc .rs-buy-meta__dl,html.rs-svc .p-basic-info-block.rs-basic-low,html.rs-svc #product-detail-form .add-to-cart .quantity{display:none!important}' +
    '.rs-svc-term{display:inline-flex;align-items:center;gap:7px;font-weight:700;color:#1d7a22}.rs-svc-term::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor;flex:0 0 8px}' +
    'html.rs-svc .p-variants-block tr.variant-list,html.rs-svc .p-variants-block tr.surcharge-list{display:block!important;margin:0 0 14px!important}html.rs-svc .p-variants-block tr.variant-list>th,html.rs-svc .p-variants-block tr.variant-list>td,html.rs-svc .p-variants-block tr.surcharge-list>th,html.rs-svc .p-variants-block tr.surcharge-list>td{display:block!important;width:100%!important;padding:0!important;text-align:left!important;border:0!important}' +
    'html.rs-svc .p-variants-block tr>th label{display:block;margin:0 0 8px!important;font-size:15px!important;font-weight:800!important;text-transform:none!important;letter-spacing:0!important;color:#1b3f20!important}' +
    'html.rs-svc .shkRadioSelectList__item{display:flex!important;align-items:center;justify-content:space-between;gap:12px}.rs-v-n{min-width:0;line-height:1.35}.rs-v-n b{color:#1b3f20;margin-right:4px}.rs-v-p{flex:0 0 auto;font-weight:800;color:#1b3f20;white-space:nowrap}' +
    '.rs-shoprate{display:inline-flex;align-items:center;flex-wrap:wrap;gap:4px 8px;padding:5px 14px 5px 5px;margin:0 0 10px;border:1px solid #e3eed8;border-radius:999px;background:#fff;color:#3d4a3d!important;font-size:14px;text-decoration:none!important;box-shadow:0 4px 12px rgba(27,63,32,.06)}.rs-shoprate img{width:34px;height:34px;display:block}.rs-shoprate .rs-stars{color:#f5b301;letter-spacing:1px;font-size:16px}.rs-shoprate b{color:#1b3f20}.rs-shoprate:hover{border-color:#cfe3bd}' +
    '.rs-hours{display:inline-block;margin:0 0 0 10px;font-size:13px;font-weight:600;color:#5d6b5d;white-space:nowrap;vertical-align:middle}#description p.rs-hours--row{display:block;margin:8px 0 0!important;font-size:13.5px;text-align:inherit;white-space:normal}' +
    '#description .rs-svc-real{margin:28px 0;padding:26px 24px}#description .rs-svc-real__h{margin:0 0 4px!important}#description .rs-svc-real__p{margin:0 0 16px!important;font-size:15px;color:#4a5a4a}#description .rs-svc-real .rsr3-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}#description .rs-svc-real figure{margin:0}' +
    '@media(max-width:900px){#description .rs-svc-real .rsr3-g{grid-template-columns:repeat(3,minmax(0,1fr))}#description .rs-svc-real .rsr3-c:nth-child(n+7){display:none}}@media(max-width:600px){#description .rs-svc-real{padding:20px 14px}#description .rs-svc-real .rsr3-g{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}#description .rs-svc-real .rsr3-c:nth-child(n+5){display:none}}' +
    /* vysvětlení „Dvě kalkulačky splátek“ bylo na desktopu dvakrát (v nákupním boxu i pod ním) */
    '.type-detail .p-data-wrapper:has(.p-to-cart-block .rs-spl)>details.rs-spl{display:none!important}' +
    /* 1. 11. odpoledne (Michael): na mobilu hodnocení obchodu a krátký popis zůstávají hned pod galerií (běžné pořadí) –
       přeskládání „nákupní box nahoru“ z dopoledne zrušeno; Do košíku je dosažitelné přes plovoucí bublinu */
    /* plovoucí bublina Do košíku (stickyBuy): jen mobil, vzdušná pilulka s odsazením od okrajů (Michael: ne celá lišta);
       objeví se, když nákupní tlačítko není na obrazovce; vpravo místo pro chat, telefon a hláška se posunou nad ni */
    /* 25. 11. 2026 (Michael + Blakar): připravované modely 2027 – na webu bez ceny (cena v Shoptetu je jen zástupná). Seznam kódů i v UPC_CODES. 11. 12. 2026: LUBA 4 3000F/6000F/12000F (2548, 2551, 2554) odebrány – Blakar uvolnil ceny, předobjednávka. */
    'body:has(#product-detail-form meta[itemprop="productID"][content="2557"]) :is(.p-final-price-wrapper,.price-additional,.price-measure,.watchdog,.rs-spl,.rs-cw,.cofidis-wrap,.p-to-cart-block .delivery-time,tr.sold-out),body:has(#product-detail-form meta[itemprop="productID"][content="2560"]) :is(.p-final-price-wrapper,.price-additional,.price-measure,.watchdog,.rs-spl,.rs-cw,.cofidis-wrap,.p-to-cart-block .delivery-time,tr.sold-out),body:has(#product-detail-form meta[itemprop="productID"][content="2563"]) :is(.p-final-price-wrapper,.price-additional,.price-measure,.watchdog,.rs-spl,.rs-cw,.cofidis-wrap,.p-to-cart-block .delivery-time,tr.sold-out){display:none!important}' +
    '.p[data-micro-product-id="2557"] .prices,.p[data-micro-product-id="2560"] .prices,.p[data-micro-product-id="2563"] .prices{visibility:hidden!important;height:0!important;overflow:hidden!important}' +
    '.rs-upc{margin:10px 0 6px;padding:12px 14px;border-radius:12px;background:#f1f7ea;color:#1b3f20;font-size:15px;line-height:1.45}.rs-upc a{color:#3d7a1f;font-weight:600}.rs-upc-t{display:block;font-weight:600;color:#1b3f20;font-size:14px;margin:4px 0}' +
    '.rs-sb{display:none}' +
    /* 10. 11. (Michael): bublina i na počítači (uprostřed dole, jen na šířku obsahu), ukazuje slevu; na mobilu bez
       telefonního tlačítka šablony (volání je v hlavičce) a bez spodního odsazení stránky (dělalo neprůhledný pruh za lištou Safari) */
    '.rs-sb{display:flex;align-items:center;gap:10px;position:fixed;bottom:calc(14px + env(safe-area-inset-bottom));z-index:900;padding:6px 6px 6px 16px;border-radius:999px;background:rgba(255,255,255,.94);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid #e3eed8;box-shadow:0 10px 28px rgba(27,63,32,.18);opacity:0;transition:opacity .2s ease,transform .25s ease;pointer-events:none}' +
    '.rs-sb.on{opacity:1;pointer-events:auto}html.rs-cmp-bar .rs-sb{display:none}' +
    '.rs-sb__img{display:none}' +
    '.rs-sb__t{display:flex;flex-direction:column;min-width:0;flex:1 1 auto;line-height:1.15}.rs-sb__p{font-size:16px;font-weight:800;color:#1b3f20;white-space:nowrap}.rs-sb__a{font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.rs-sb__d{display:inline-block;margin-left:7px;padding:1px 7px;border-radius:999px;background:#d92d20;color:#fff;font-size:13px;font-weight:800;font-style:normal;vertical-align:1px}.rs-sb__d:empty{display:none}' +
    '.rs-sb__btn{flex:0 0 auto;display:inline-flex;align-items:center;gap:7px;border:0;border-radius:999px;background:' + G + ';color:#fff;font-weight:800;font-size:15px;padding:11px 16px;box-shadow:0 6px 14px rgba(27,63,32,.22);cursor:pointer;font-family:inherit}.rs-sb__btn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '.rs-vid2{display:grid;grid-template-columns:minmax(200px,280px) 1fr;gap:28px;align-items:center;max-width:820px;margin:28px auto}.rs-vid2-f{position:relative;aspect-ratio:9/16;border-radius:16px;overflow:hidden;background:#f2f4f0;box-shadow:0 10px 26px rgba(27,63,32,.12)}.rs-vid2-f iframe{position:absolute;inset:0;width:100%;height:100%;border:0}.rs-vid2-t h3{margin:0 0 8px;font-size:22px;line-height:1.25;color:#1b3f20}.rs-vid2-t p{margin:0 0 10px;font-size:16px;line-height:1.6}.rs-vid2 .rs-vid2-n{font-size:13px;color:#5a6b56}@media(max-width:640px){.rs-vid2{grid-template-columns:1fr;gap:14px}.rs-vid2-f{width:100%;max-width:300px;margin:0 auto}.rs-vid2-t{text-align:center}}.rs-gvid{position:relative;float:left;width:100px;height:100px;margin-left:-1px;overflow:hidden;background:#f2f4f0;cursor:pointer}.rs-gvid img{width:100px;height:100px;object-fit:cover;display:block}.rs-gvid::after{content:"";position:absolute;left:50%;top:50%;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:rgba(27,63,32,.86) url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27%3E%3Cpath d=%27M9 7l9 5-9 5z%27 fill=%27%23fff%27/%3E%3C/svg%3E") center/20px no-repeat;box-shadow:0 2px 8px rgba(0,0,0,.25)}.p-image.rs-gvid-on{position:relative;cursor:pointer}.p-image.rs-gvid-on img{width:100%!important;height:auto!important;aspect-ratio:4/3;object-fit:contain;background:#f2f4f0}.p-image.rs-gvid-on::after{content:"";position:absolute;left:50%;top:50%;width:72px;height:72px;margin:-36px 0 0 -36px;border-radius:50%;background:rgba(27,63,32,.86) url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27%3E%3Cpath d=%27M9 7l9 5-9 5z%27 fill=%27%23fff%27/%3E%3C/svg%3E") center/42px no-repeat;box-shadow:0 6px 18px rgba(0,0,0,.3);pointer-events:none;z-index:1000}.p-image.rs-gvid-on #cloud-zoom-big,.p-image.rs-gvid-on .cloud-zoom-lens{display:none!important}.rs-vbox{position:fixed;inset:0;z-index:2147483647;background:rgba(16,24,16,.82);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:12px 16px 16px}.rs-vbox__in{position:relative;flex:none;width:min(100%,428px,calc((100vh - 96px)*9/16));width:min(100%,428px,calc((100dvh - 96px)*9/16));aspect-ratio:9/16;border-radius:16px;overflow:hidden;background:#000}.rs-vbox__in iframe{position:absolute;inset:0;width:100%;height:100%;border:0}.rs-predch{margin:34px 0 8px}.rs-predch--stred{max-width:1044px;margin-left:auto;margin-right:auto}.rs-predch h2{font-size:22px;line-height:1.25;color:#1b3f20;margin:0 0 6px}.rs-predch__u{font-size:15px;line-height:1.55;color:#3d4a3d;margin:0 0 16px;max-width:760px}.rs-predch__r{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}.rs-predch__k{background:#fff;border:1px solid #e3ecd9;border-radius:18px;padding:18px;display:flex;flex-direction:column;gap:10px;box-shadow:0 8px 20px rgba(27,63,32,.06)}.rs-predch__h{color:#f5b301;font-size:18px;letter-spacing:2px;line-height:1}.rs-predch__t{font-size:15px;line-height:1.55;color:#2b3328;margin:0;display:-webkit-box;-webkit-line-clamp:7;-webkit-box-orient:vertical;overflow:hidden}.rs-predch__m{margin:auto 0 0;font-size:13px;color:#5a6b56}.rs-predch__m a{color:#1b3f20;font-weight:700;text-decoration:underline}.rs-predch__p{font-size:13px;line-height:1.5;color:#5a6b56;margin:14px 0 0;max-width:760px}@media(max-width:767px){.rs-predch h2{font-size:20px}.rs-predch__r{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;padding-bottom:6px;margin-right:-16px;padding-right:16px}.rs-predch__k{flex:0 0 84%;scroll-snap-align:start}}.rs-vbox__x{flex:none;align-self:flex-end;width:44px;height:44px;border-radius:50%;border:0;background:#fff url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27%3E%3Cpath d=%27M6 6l12 12M18 6L6 18%27 stroke=%27%231b3f20%27 stroke-width=%272.4%27 stroke-linecap=%27round%27 fill=%27none%27/%3E%3C/svg%3E") center/22px no-repeat;cursor:pointer}' +
    '@media(max-width:767px){.rs-sb{left:12px;right:88px;max-width:340px;transform:translateY(14px) scale(.98)}.rs-sb.on{transform:none}#fab{display:none!important}.page-tint{display:none!important}html.rs-sb-on .site-msg.information{bottom:calc(76px + env(safe-area-inset-bottom))!important}}' +
    '@media(min-width:768px){html.rs-sb-on .site-msg.information{bottom:calc(88px + env(safe-area-inset-bottom))!important}.rs-sb{left:50%;gap:14px;padding:7px 7px 7px 9px;transform:translate(-50%,14px)}.rs-sb.on{transform:translate(-50%,0)}.rs-sb__img{display:block;width:46px;height:46px;border-radius:50%;object-fit:contain;background:#fff;border:1px solid #e3eed8}.rs-sb__n{display:block;font-size:13px;font-weight:700;color:#3d4a3d;max-width:300px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rs-sb__btn{padding:12px 22px}}' +
    '@media(max-width:767px){.rs-sb__n{display:none}}' +
    /* 24. 12. 2026 (Michael): telefon. Lišta předobjednávek a dotaz na e-maily zmizí 20 s po prvním zobrazení (listaCas).
       Košík: kroky objednávky v jednom řádku, bez horního odkazu Zpět, fotka položky odsazená od okraje karty.
       Detail: tři údaje z parametrů pod názvem (udaje) a zhuštěný krátký popis. */
    '@media(max-width:767px){html body.rs-bez-info .site-msg.information{display:none!important}html body.rs-bez-lh .rs-lh:not(:has(input)){display:none!important}' +
    'body.ordering-process ol.cart-header{flex-direction:row!important;flex-wrap:nowrap!important;gap:6px!important;margin:8px 0 14px!important}body.ordering-process ol.cart-header li{min-width:0;margin:0!important;padding:8px 4px!important;float:none!important;overflow:hidden}' +
    'body.ordering-process ol.cart-header li,body.ordering-process ol.cart-header li a,body.ordering-process ol.cart-header li strong,body.ordering-process ol.cart-header li span,body.ordering-process ol.cart-header li::before,body.ordering-process ol.cart-header li a::before,body.ordering-process ol.cart-header li strong::before{font-size:13px!important;line-height:1.2!important;white-space:normal!important}' +
    'body.in-kosik aside.sidebar-left{display:none}body.in-kosik table.cart-table tr.removeable{padding-top:12px}.rs-sb--cart .rs-sb__t{padding-left:6px}' +
    'html body.type-detail .p-short-description,html body.type-detail .p-short-description p,html body.type-detail .p-short-description span,html body.type-detail .p-short-description strong{font-size:16px;line-height:1.45}html body.type-detail .p-short-description p{margin:6px 0}' +
    'ul.rs-fit{list-style:none;margin:0 0 12px;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}ul.rs-fit>li{background:#fff;border:1px solid #e3eed8;border-radius:14px;padding:8px 10px;min-width:0}ul.rs-fit>li>span{display:block;font-size:13px;line-height:1.3;color:#5a6b56}ul.rs-fit>li>b{display:block;font-size:15px;line-height:1.25;color:#1b3f20;font-weight:800;margin-top:2px}}' +
    '.type-detail .p-to-cart-block .add-to-cart-button,.type-detail .p-to-cart-block .btn-conversion{background:' + G + '!important;border-color:' + G + '!important;color:#fff!important;border-radius:999px!important;font-weight:800!important;text-transform:none!important;letter-spacing:0!important;padding-left:26px!important;padding-right:26px!important;box-shadow:0 10px 22px rgba(27,63,32,.18)}' +
    '.type-detail .p-to-cart-block .add-to-cart-button:hover{background:' + L + '!important;border-color:' + L + '!important}' +
    '.type-detail .p-to-cart-block .quantity{border-radius:999px!important;overflow:hidden;border:1px solid ' + LINE + '!important}' +
    '.type-detail .p-to-cart-block .quantity input,.type-detail .p-to-cart-block .quantity button{border:0!important;background:#fff!important;color:' + G + '!important;font-weight:700}' +
    '.type-detail .p-final-price-wrapper .price-final,.type-detail .p-final-price-wrapper .price-final strong{color:' + G + '!important;font-weight:800!important}' +
    '.type-detail .price-save{display:inline-block!important;width:auto!important;align-self:flex-start!important;justify-self:start!important;max-width:max-content!important;background:#fde8e7;color:#c4170f!important;border-radius:999px;padding:2px 10px;font-weight:700}' + /* 20. 10.: stejně červeně jako kolečko slevy na fotce */
    /* --- 4) kategorie --- */
    '.type-category .category-title,.type-category h1,.type-detail h1,.type-page h1,.type-article h1,.type-posts-listing h1{color:' + G + '!important;font-weight:800!important}' +
    '.type-category .rs-cat-intro h2,.type-category .category-perex h2,.type-category .category-perex h3{color:' + G + '!important}' +
    '.subcategories.with-image{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px;margin:18px 0 26px!important;padding:0!important}' +
    '.subcategories.with-image li{display:block!important;width:auto!important;max-width:none!important;flex:none!important;padding:0!important;margin:0!important}.subcategories.with-image li a{width:100%!important;max-width:none!important;box-sizing:border-box}' +
    '.subcategories.with-image li a{display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:10px;height:100%;min-height:128px;padding:16px 12px!important;background:#fff!important;border:1px solid ' + LINE + '!important;border-radius:18px!important;box-shadow:var(--rs-shadow);color:' + G + '!important;font-weight:700;font-size:14.5px;line-height:1.25;text-align:center;text-decoration:none!important}' +
    '.subcategories.with-image .image{display:grid!important;place-items:center;width:100%;height:56px;margin:0!important}' +
    '.subcategories.with-image .image img{max-width:120px!important;max-height:52px!important;width:auto!important;height:auto!important;object-fit:contain}' +
    '.subcategories.with-image .text{padding:0!important;margin:0!important}' +
    '@media(max-width:560px){.subcategories.with-image{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.subcategories.with-image li a{min-height:108px;font-size:13.5px}}' +
    '#filters{background:transparent;border:0;border-radius:0;padding:0 6px 0 16px;box-shadow:none}' +
    '#filters h4,#filters h4 span{color:' + G + '!important;font-weight:800!important;font-size:15px!important;text-transform:none!important}' +
    '#filters .filter-section{border-color:' + LINE + '!important}' +
    '#filters input[type=checkbox]{-webkit-appearance:none;appearance:none;width:20px;height:20px;min-width:20px;border:2px solid #b9cfa9;border-radius:50%;background:#fff;margin:0 8px 0 0!important;vertical-align:middle;position:relative;cursor:pointer;transition:border-color .15s,background .15s}' +
    '#filters input[type=checkbox]:hover{border-color:' + G + '}' +
    '#filters input[type=checkbox]:checked{background:' + G + ';border-color:' + G + '}' +
    '#filters input[type=checkbox]:checked::after{content:"";position:absolute;left:6px;top:2px;width:5px;height:10px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}' +
    '#filters input[type=checkbox]:focus-visible{outline:3px solid rgba(134,187,65,.45);outline-offset:2px}' +
    '#filters .filter-label::before,#filters .filter-label::after{display:none!important}' +
    '#filters .ui-slider{height:5px!important;border:0!important;border-radius:5px!important;background:' + LINE + '!important;margin:14px 10px 12px!important}' +
    '#filters .ui-slider .ui-slider-range{background:' + L + '!important;border-radius:5px}' +
    '#filters .ui-slider .ui-slider-handle{width:22px!important;height:22px!important;top:-9px!important;margin-left:-11px!important;border-radius:50%!important;background:#fff!important;border:3px solid ' + G + '!important;box-shadow:0 3px 8px rgba(0,0,0,.18)!important;cursor:pointer}' +
    '#filters .slider-header{font-weight:700;color:' + G + ';font-size:14px}' +
    '#filters .parametric-slider-input{border:1px solid ' + LINE + '!important;border-radius:999px!important;text-align:center;font-weight:700;color:' + G + ';height:34px}' +
    '#filters .parametric-slider-submit-btn{border-radius:999px!important;background:' + G + '!important;border-color:' + G + '!important;font-weight:700}' +
    '#filters .filter-label{color:#2b3328}#filters .filter-count{color:#7a8a76;font-weight:600}' +
    '#filters .toggle-filters{color:' + G + '!important;font-weight:700}' +
    '.listSorting__controls{gap:6px;flex-wrap:wrap}.listSorting__control,.listSorting__controls button{border-radius:999px!important}' +
    /* 16. 11. (Kvasnička: aktivní záložka řazení byla nejvýraznější prvek stránky, i když na ni nejde kliknout) → jen tučně s podtržením */
    'html:root body #category-header .listSorting__controls .listSorting__control--current,html:root body #category-header .listSorting__controls .active{background:transparent!important;color:' + G + '!important;border-color:transparent!important;box-shadow:none!important;font-weight:800!important;text-decoration:underline!important;text-decoration-thickness:2px!important;text-underline-offset:6px!important;cursor:default!important}' +
    '.pagination a,.pagination strong,.pagination span{border-radius:999px!important}.pagination .current,.pagination strong{background:' + G + '!important;color:#fff!important;border-color:' + G + '!important}' +
    /* 2. 11. (Michael): levý sloupec jen tam, kde má smysl. Článek blogu má prázdný sidebar, Instalace a servis jen cenu/sklad/
       1 značku → bez sloupce, obsah přes celou šířku. Obecně: noSide() přidá body.rs-noside kategoriím bez skutečných filtrů. */
    'body.type-post .sidebar-left,body.in-instalace-sekacek .sidebar-left,body.rs-noside .sidebar-left{display:none!important}' +
    'body.in-instalace-sekacek .filters-unveil-button-wrapper,body.rs-noside .filters-unveil-button-wrapper{display:none!important}' +
    'body.in-instalace-sekacek #content,body.rs-noside #content{width:100%!important;max-width:none!important;flex:1 1 100%!important;float:none!important;margin-left:0!important}' +
    'body.type-post #content{width:100%!important;max-width:1180px!important;flex:0 1 1180px!important;float:none!important;margin:0 auto!important}' +
    /* plovoucí štítek Ověřeno zákazníky (vlevo, ~36 px) zakrýval začátek textu na stránkách přes celou šířku → odsazení */
    '@media(min-width:992px){body.type-post #content,body.in-instalace-sekacek #content,body.rs-noside #content{padding-left:44px!important;padding-right:20px!important}}' +
    /* blog: výpis článků jako karty (stejné tokeny jako karty článků na titulce: --rs-card-*, zaoblení, stín, zvednutí) */
    '@media(min-width:768px){body.type-posts-listing #content{padding-left:44px!important;padding-right:24px!important}}' +
    'body.type-posts-listing .rs-rubric-cta{display:none!important}' + /* pilulky rubrik dublovaly dlaždice rubrik pod nimi */
    'body.type-posts-listing .news-wrapper{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;margin:22px 0 10px!important}' +
    '@media(max-width:991px){body.type-posts-listing .news-wrapper{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}}' +
    '@media(max-width:600px){body.type-posts-listing .news-wrapper{grid-template-columns:1fr}}' +
    'body.type-posts-listing .news-wrapper .news-item{display:flex!important;flex-direction:column!important;width:auto!important;max-width:none!important;float:none!important;margin:0!important;padding:0!important;' +
    'background:var(--rs-card-bg,#fff);border:1px solid var(--rs-card-bd,#e6f0db);border-radius:var(--rs-card-radius,20px);box-shadow:var(--rs-card-shadow);overflow:hidden;transition:transform var(--rs-ease),box-shadow var(--rs-ease)}' +
    'body.type-posts-listing .news-wrapper .news-item:hover{transform:var(--rs-lift);box-shadow:var(--rs-shadow-hover)}' +
    'body.type-posts-listing .news-wrapper .news-item .image{width:100%!important;max-width:none!important;flex:none!important;float:none!important;margin:0!important;padding:0!important}' +
    'body.type-posts-listing .news-wrapper .news-item .image img{display:block;width:100%!important;height:auto!important;aspect-ratio:16/10;object-fit:cover;border-radius:0!important}' +
    'body.type-posts-listing .news-wrapper .news-item .text{width:auto!important;max-width:none!important;float:none!important;flex:1;display:flex;flex-direction:column;gap:6px;padding:16px 20px 20px!important;margin:0!important}' +
    'body.type-posts-listing .news-wrapper .news-item .title{color:' + G + '!important;font-weight:800!important;font-size:18px!important;line-height:1.3!important;text-decoration:none!important}' +
    'body.type-posts-listing .news-wrapper .news-item time{font-size:13px;color:#6b7a67}' +
    'body.type-posts-listing .news-wrapper .news-item .description,body.type-posts-listing .news-wrapper .news-item .description p{font-size:14.5px!important;line-height:1.55!important;color:#3d4a3d!important;margin:0!important;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}' +
    /* článek: spodek článku ve společných tlačítkách (aliasy v tokeny-a-tlacitka.css) */
    'body.type-post .next-prev{margin:28px 0!important}body.type-post .comments{margin-top:10px}' +
    'html body .next-prev .btn{min-height:var(--rs-btn-h)!important;padding:0 var(--rs-btn-px)!important;line-height:var(--rs-btn-h)!important;font-size:var(--rs-btn-fs)!important}' +
    'html body .add-comment .btn{min-height:36px!important;padding:0 16px!important;line-height:36px!important;font-size:14px!important}' +
    /* titulka: odkaz na celý blog pod kartami článků */
    '.rs-blog-all{display:flex;justify-content:center;margin:18px 0 6px}' +
    /* posuvník číselných parametrů */
    '.rs-range{padding:4px 2px 8px}.rs-range__vals{display:flex;justify-content:space-between;font-weight:700;color:' + G + ';font-size:14px;margin:2px 0 10px}' +
    '.rs-range__box{position:relative;height:28px}' +
    '.rs-range__track{position:absolute;left:0;right:0;top:12px;height:5px;border-radius:5px;background:' + LINE + '}' +
    '.rs-range__fill{position:absolute;top:12px;height:5px;border-radius:5px;background:' + L + '}' +
    '.rs-range input[type=range]{position:absolute;left:0;top:0;width:100%;height:28px;margin:0;background:none;pointer-events:none;-webkit-appearance:none;appearance:none}' +
    '.rs-range input[type=range]::-webkit-slider-thumb{pointer-events:auto;-webkit-appearance:none;width:22px;height:22px;border-radius:50%;background:#fff;border:3px solid ' + G + ';box-shadow:0 3px 8px rgba(0,0,0,.18);cursor:pointer}' +
    '.rs-range input[type=range]::-moz-range-thumb{pointer-events:auto;width:18px;height:18px;border-radius:50%;background:#fff;border:3px solid ' + G + ';box-shadow:0 3px 8px rgba(0,0,0,.18);cursor:pointer}' +
    '.rs-range input[type=range]::-webkit-slider-runnable-track{background:none}.rs-range input[type=range]::-moz-range-track{background:none}' +
    '.rs-range__hint{font-size:13px;color:#6b7a67;margin-top:2px}.rs-range__reset{background:none;border:0;padding:0;color:' + G + ';text-decoration:underline;font-size:13px;cursor:pointer;margin-left:6px}' +
    '.rs-range-src{display:none!important}' +
    /* --- 5) patička (vlastní rozložení podle e-shopů ESHOP BOOSTER: 4 sloupce + pruh plateb) --- */
    '#footer{background:' + G + '!important;color:#e9f1e3;border-radius:28px 28px 0 0;margin-top:40px;overflow:hidden}' +
    '#footer .socials-block,#footer .footer-symbol,#footer .footer-rows{display:none!important}' +
    '#footer a{color:#e9f1e3!important;text-decoration:none!important}#footer a:hover{color:' + L + '!important}' +
    '.rs-foot{max-width:1320px;margin:0 auto;padding:44px 24px 10px;box-sizing:border-box}' +
    '.rs-foot__help{display:flex;align-items:center;gap:20px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:22px;padding:18px 22px;margin-bottom:38px}' +
    '.rs-foot__help img{width:72px;height:72px;border-radius:50%;object-fit:cover;border:3px solid ' + L + ';flex:0 0 72px}' +
    '.rs-foot__help b{display:block;color:#fff;font-size:19px;font-weight:800;margin-bottom:2px}.rs-foot__help p{margin:0;color:#c9d8c2;font-size:14.5px}' +
    '.rs-foot__help .rs-foot__btns{margin-left:auto;display:flex;gap:10px;flex-wrap:wrap}' +
    '.rs-foot__btn{display:inline-flex;align-items:center;gap:8px;border-radius:999px;padding:10px 18px;font-weight:700;font-size:15px;white-space:nowrap}' +
    '#footer .rs-foot__btn--p{background:#fff;color:' + G + '!important}#footer .rs-foot__btn--p:hover{background:' + L + ';color:#fff!important}' +
    '#footer .rs-foot__btn--s{border:1px solid rgba(255,255,255,.5)}' +
    '.rs-foot__btn svg,.rs-foot__soc svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '.rs-foot__cols{display:grid;grid-template-columns:1.25fr 1fr 1fr 1fr;gap:32px}' +
    '.rs-foot__h{color:#fff;font-size:16px;font-weight:800;margin:0 0 14px}' +
    '.rs-foot ul{list-style:none;margin:0;padding:0}.rs-foot li{padding:4px 0;font-size:15px}' +
    '.rs-foot__logo img{height:54px;width:auto;display:block;margin-bottom:14px}' +
    '.rs-foot__about{color:#c9d8c2;font-size:14.5px;line-height:1.6;margin:0 0 16px}' +
    '.rs-foot__socs{display:flex;gap:10px}.rs-foot__soc{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.1)}' +
    '#footer .rs-foot__soc:hover{background:' + L + ';color:#fff!important}.rs-foot__soc svg{fill:currentColor;stroke:none}' +
    '.rs-foot__heu{display:flex;align-items:center;gap:12px;margin:0 0 16px;padding:10px 14px 10px 10px;border-radius:18px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);width:max-content;max-width:100%}' +
    '.rs-foot__heu img{width:58px;height:58px;flex:0 0 58px}.rs-foot__heu>span{display:flex;flex-direction:column;line-height:1.3}.rs-foot__stars{color:#f5b301;font-size:15px;letter-spacing:1px}.rs-foot__stars i{color:#fff;font-style:normal;letter-spacing:0;font-size:14px;margin-left:4px}.rs-foot__cnt{color:#e9f1e3;font-size:14px;font-weight:600}' +
    '.rs-foot__contact li{display:flex;align-items:center;gap:8px}.rs-foot__contact li.ic::before{display:none!important}.rs-foot a.rs-foot__odst{font-weight:700}@media(max-width:560px){html.rs-rkform body .rs-wrap .rk-formbox>summary{flex-direction:column;gap:1px;border-radius:26px;padding:13px 22px}}.rs-foot__contact li.ic a{display:inline-flex;align-items:center;gap:8px;font-weight:700}' +
    '.rs-foot__contact svg{width:16px;height:16px;flex:0 0 16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '.rs-foot__pay{display:flex;align-items:center;flex-wrap:wrap;gap:10px 14px;border-top:1px solid rgba(255,255,255,.14);margin-top:34px;padding:20px 0 6px;font-size:14px;color:#c9d8c2}' +
    '.rs-foot__pay b{color:#fff;margin-right:4px}' +
    '.rs-foot__logos{display:inline-flex;align-items:center;gap:16px;background:#fff;border-radius:999px;padding:7px 18px}.rs-foot__logos img{height:22px;width:auto;display:block}.rs-foot__logos img.mc{height:26px}.rs-foot__logos img.ap,.rs-foot__logos img.gp{height:24px}' +
    '.rs-foot__pay .rs-cw--foot{flex-basis:100%;margin:0!important;color:#fff!important}' +
    '.rs-foot__pay span.t{background:rgba(255,255,255,.1);border-radius:999px;padding:6px 12px}' +
    '#footer .footer-bottom{border-top:1px solid rgba(255,255,255,.14);padding:14px 24px!important;color:#c9d8c2;font-size:13px;background:transparent!important}' +
    '#footer .footer-bottom a,#footer .footer-bottom strong{color:#c9d8c2!important}#footer #signature img{filter:grayscale(1) brightness(1.8);opacity:.7}' +
    '@media(max-width:991px){.rs-foot__cols{grid-template-columns:1fr 1fr}.rs-foot__help{flex-wrap:wrap}.rs-foot__help .rs-foot__btns{margin-left:0;width:100%}}' +
    '@media(max-width:560px){.rs-foot{padding:32px 16px 6px}.rs-foot__cols{grid-template-columns:1fr;gap:26px}.rs-foot__help{padding:16px}.rs-foot__help img{width:56px;height:56px;flex-basis:56px}.rs-foot__btn{flex:1;justify-content:center}}' +
    '#filters .ui-slider-handle,#filters .noUi-handle{border-radius:50%!important;background:#fff!important;border:3px solid ' + G + '!important;box-shadow:0 3px 8px rgba(0,0,0,.18)!important}#filters .ui-slider-range,#filters .noUi-connect{background:' + L + '!important}' +
    '.rs-range-more{display:none!important}';

  var ICON = {
    tel: '<svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>'
  };

  /* mobilní menu musí stát mimo blok @media(min-width:992px) → samostatně na konec CSS */
  var CSS_MOB =
    '.rs-navcontact b{display:flex;align-items:center;gap:10px}.rs-navcontact__foto{width:36px;height:36px;border-radius:50%;object-fit:cover;border:2px solid var(--rs-l)}' +
    /* mobilní menu (do 991 px): podmenu jako na počítači – karty s malým logem, štítky „Podle potřeby“, zelený box s telefonem (Michael 20. 10.) */
    '@media(max-width:991px){#navigation .menu-level-2.rs-mega{display:none;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:10px 14px 16px!important;margin:0!important;background:#f6faf1!important;border:0!important;box-shadow:none!important;width:auto!important}' +
    '#navigation li.exp>.menu-level-2.rs-mega{display:grid!important}#navigation .rs-mega>li{width:auto!important;float:none!important;border:0!important;padding:0!important;margin:0!important;background:none!important}' +
    '#navigation .rs-mega>li:not(.rs-mega__quick):not(.rs-mega__foot)>a{display:flex!important;align-items:center;gap:10px;min-height:52px;padding:8px 10px!important;background:#fff!important;border:1px solid ' + LINE + '!important;border-radius:12px!important;color:' + G + '!important;font-size:14px!important;font-weight:700!important;line-height:1.25!important;text-decoration:none!important}' +
    '#navigation .rs-mega .rs-mega__img{flex:0 0 44px;width:44px;height:32px;border-radius:8px;background:#fff;border:1px solid ' + LINE + ';display:grid;place-items:center;overflow:hidden}' +
    '#navigation .rs-mega .rs-mega__img img{max-width:38px!important;max-height:24px!important;width:auto!important;height:auto!important;object-fit:contain}' +
    '#navigation .rs-mega>li.rs-mega__guide,#navigation .rs-mega>li.rs-mega__quick,#navigation .rs-mega>li.rs-mega__foot{grid-column:1/-1}' +
    '#navigation .rs-mega>li.rs-mega__quick{display:flex!important;flex-wrap:wrap;align-items:center;gap:6px;padding:6px 0 0!important}' +
    '#navigation .rs-mega>li.rs-mega__quick b{width:100%;font-size:13px;text-transform:uppercase;letter-spacing:.06em;color:#5e655c;margin:2px 0}' +
    '#navigation .rs-mega>li.rs-mega__quick a{display:inline-flex!important;min-height:0!important;padding:7px 12px!important;border:1px solid ' + LINE + '!important;border-radius:var(--rs-pill)!important;background:#fff!important;color:' + G + '!important;font-size:13.5px!important;font-weight:700!important}' +
    '#navigation .rs-mega>li.rs-mega__foot{display:flex!important;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px 12px;margin-top:4px!important;padding:10px 12px!important;border-radius:12px;background:#e9f3dd!important;color:#3d4a3d;font-size:13.5px}' +
    '#navigation .rs-mega>li.rs-mega__foot a{display:inline!important;padding:0!important;min-height:0!important;border:0!important;background:none!important;color:' + G + '!important;font-weight:800!important}' +
    '#navigation .rs-mega>li.rs-mega__guide>a{display:block!important;padding:10px 12px!important;background:#fff!important;border:1px solid ' + LINE + '!important;border-radius:12px!important}}';
  /* box „Naposledy prohlížené“ nad patičkou – zelená verze boxu náhrad u nedostupného modelu (widget-prodej .rs-alt), bez bočního pruhu */
  var CSS_REC =
    '.rs-recent{padding:8px 16px 34px}.rs-recent__in{max-width:1080px;margin:0 auto;padding:22px 24px;border-radius:var(--rs-r);border:1px solid var(--rs-line);background:linear-gradient(135deg,#f7faf5,#eef6e6);box-shadow:var(--rs-shadow)}' +
    '.rs-recent__h{margin:0 0 4px!important;color:var(--rs-g)!important;font-size:1.3rem!important;font-weight:800!important;line-height:1.3}' +
    '.rs-recent__sub{margin:0 0 14px!important;color:var(--rs-muted);font-size:15px}.rs-recent__sub a{color:var(--rs-g)!important;font-weight:700;text-decoration:none}' +
    '.rs-recent__g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}' +
    '.rs-recent__c{display:flex;flex-direction:column;gap:8px;padding:14px;border-radius:16px;background:#fff;border:1px solid var(--rs-line);text-decoration:none!important;color:var(--rs-text)!important;box-shadow:0 6px 16px rgba(27,63,32,.06);transition:transform var(--rs-ease),box-shadow var(--rs-ease)}' +
    '.rs-recent__c:hover{transform:var(--rs-lift);box-shadow:var(--rs-shadow-hover)}' +
    '.rs-recent__c img{width:100%;height:150px;object-fit:contain;display:block}.rs-recent__t{display:flex;flex-direction:column;gap:6px}' +
    '.rs-recent__n{font-weight:800;font-size:15px;line-height:1.3;color:var(--rs-g)}.rs-recent__go{font-size:13.5px;font-weight:700;color:#3f7f1f}' +
    '@media(max-width:700px){.rs-recent__in{padding:18px 16px}.rs-recent__g{grid-template-columns:1fr;gap:10px}.rs-recent__c{flex-direction:row;align-items:center;padding:10px 12px}.rs-recent__c img{width:84px;height:84px;flex:none}}';
  /* rezerva místa pro horní lištu (26. 10. 2026): lišta se vkládá skriptem až po vykreslení → obsah poskočil dolů.
     Než lišta vznikne, drží místo okraj hlavičky; topbar() pak přidá html.rs-tb-on. Pojistka: po 4 s se rezerva sama zruší. */
  var CSS_TB =
    '@keyframes rsTbOff{to{margin-top:0}}' +
    '@media(min-width:992px){html:not(.rs-tb-on) #header{margin-top:40px;animation:rsTbOff 0s 4s forwards}}' +
    '@media(min-width:768px) and (max-width:991px){html:not(.rs-tb-on) #header{margin-top:38px;animation:rsTbOff 0s 4s forwards}}' +
    '@media(max-width:767px){html:not(.rs-tb-on) #header+*{margin-top:57px;animation:rsTbOff 0s 4s forwards}}';
  /* 26. 10. 2026: štítek slevy jako pilulka (místo velkého červeného kolečka – přeškrtnutá cena je u ceny), štítky v detailu
     jako pilulky, patička „Proč u nás“, Doprava: podpis majitele a rozcestník „Vše o nákupu“ */
  var CSS_UI =
    '.flags-extra{right:10px!important;bottom:10px!important}' +
    '.flags-extra .flag.flag-discount{width:auto!important;height:auto!important;min-width:0!important;min-height:0!important;border-radius:999px!important;padding:6px 13px!important;background:#d92d20!important;box-shadow:0 8px 18px rgba(196,23,15,.22)!important;flex-direction:row!important;align-items:center!important;justify-content:center!important}' +
    '.flags-extra .flag.flag-discount::before,.flags-extra .flag.flag-discount::after{display:none!important}' +
    '.flags-extra .flag-discount .price-standard{display:inline-block!important;margin:0 8px 0 0!important;padding:0 8px 0 0!important;border-right:1px solid rgba(255,255,255,.45)!important;background:none!important;color:rgba(255,255,255,.88)!important;font-size:13px!important;font-weight:600!important;line-height:1.1!important;white-space:nowrap}' +
    '.flags-extra .flag-discount .price-standard span{text-decoration:line-through!important;color:inherit!important;font-size:inherit!important}' +
    '.type-detail .p-image .flags-extra .flag-discount .price-standard{font-size:14px!important}' +
    '.flags-extra .flag.flag-discount,.flags-extra .flag.flag-discount *{text-transform:none!important;white-space:nowrap!important;letter-spacing:0!important}' +
    '@media(max-width:767px){.products-block .flags-extra{right:6px!important;bottom:6px!important}.products-block .flags-extra .flag.flag-discount{padding:4px 9px!important}.products-block .flags-extra .flag-discount .price-standard{font-size:13px!important;margin-right:5px!important;padding-right:5px!important}.products-block .flags-extra .flag-discount .price-save{font-size:13px!important}}' +
    // Štítky v kartách výpisu na mobilu (Michael 26. 10.: zakrývaly obrázek): jeden řádek nahoře, menší, bez kapitálek;
    // „Akce“ se skryje, když karta má štítek slevy (−18 % říká totéž).
    '@media(max-width:767px){html body .product .image .flags-default{top:6px!important;left:6px!important;right:6px!important;display:flex!important;flex-direction:row!important;flex-wrap:wrap!important;gap:4px!important}html body .product .image .flags-default .flag{font-size:13px!important;padding:2px 7px!important;margin:0!important;text-transform:none!important;line-height:1.4!important;letter-spacing:0!important}html body .product:has(.flag-discount) .image .flag-action{display:none!important}html body .products-block .flags-extra{left:6px!important;right:auto!important}html body .products-block .flags-extra .flag.flag-discount{padding:3px 8px!important}}' +
    // Přeškrtnutá cena u aktuální ceny v kartě (cardPrices), kód produktu ve výpisu skrytý (EB audit 27. 10.)
    // Michael 27. 10.: přeškrtnutou cenu zvýraznit (červená, tučnější, větší), pilulku −% vpravo
    'html body .product .prices .rs-was{display:block!important;font-size:16px!important;font-weight:700!important;color:#c8281e!important;line-height:1.2!important;margin:0 0 2px!important}html body .product .prices .rs-was s{text-decoration:line-through!important;text-decoration-thickness:2px!important;color:inherit!important}' +
    'html body .product.rs-has-was .flags-extra .flag-discount .price-standard{display:none!important}html body .product.rs-has-was .flags-extra{left:auto!important;right:8px!important;display:flex!important;justify-content:flex-end!important}html body .product.rs-has-was .flags-extra .flag.flag-discount{display:inline-flex!important;width:auto!important;max-width:max-content!important}' +
    'html body .products-block .p-code,html body .product .p-code{display:none!important}' +
    // „S čím vám poradíme?“ v2 (needsBlock) – titulka i kategorie
    // Detail produktu (EB audit 27. 10. + úklid z 26. 10., Michael: „implementuj další návrhy“): méně duplicit, výraznější nákupní box
    'html body.type-detail .container--bannersBenefit{display:none!important}html body.type-detail a.link-icon.print,html body.type-detail a.link-icon.watchdog{display:none!important}' +
    'html body.type-detail .p-short-description ul{list-style:none!important;padding-left:0!important}html body.type-detail .p-short-description li{position:relative}html body.type-detail .p-short-description li .rs-ei{color:#2f7d1f;margin-right:8px}html body.type-detail .p-short-description li .rs-ei svg{width:1.15em;height:1.15em;stroke-width:2.6}' +
    'html body.type-detail .p-to-cart-block{background:#f5faf0!important;border:1.5px solid #cfe2bf!important;border-radius:20px!important;padding:16px 18px!important;box-shadow:0 10px 24px rgba(27,63,32,.08)!important;margin:6px 0 14px!important}' +
    'html.rs-pool body.type-detail .p-to-cart-block{background:#eef8fd!important;border-color:#bfe3f5!important;box-shadow:0 10px 24px rgba(7,89,133,.10)!important}html.rs-pool body.type-detail .p-final-price-wrapper .price-final,html.rs-pool body.type-detail .p-final-price-wrapper .price-final strong{color:#075985!important}' +
    'html body.type-detail .p-to-cart-block .price-final,html body.type-detail .p-to-cart-block .price-final strong{font-size:30px!important;font-weight:800!important;color:#1b3f20!important}' +
    'html body.type-detail .p-to-cart-block .add-to-cart-button{min-height:54px!important;font-size:17px!important}' +
    // Splátky (Michael 27. 10.: obě kalkulačky nechat, sladit vzhled, skryté info o rozdílu) – splatkyInfo()
    'html body.type-detail .cofidis-wrap .btn-cofidis{display:inline-flex!important;align-items:center;gap:8px;background:#fff!important;border:1.5px solid #cfdcc4!important;border-radius:999px!important;padding:8px 16px!important;color:#1b3f20!important;font-weight:600!important;text-transform:none!important;box-shadow:none!important;height:auto!important}' +
    'html body.type-detail .cofidis-wrap .btn-cofidis strong,html body.type-detail .cofidis-wrap .btn-cofidis b{color:#1b3f20!important}html body.type-detail .cofidis-wrap .btn-cofidis:hover,html body.type-detail a.pp_cofidis:hover{border-color:#86BB41!important;background:#f4f9ee!important}' +
    'html body.type-detail .p-to-cart-block{flex-wrap:wrap!important}html body.type-detail .p-to-cart-block>.rs-spl{flex-basis:100%}html body.type-detail a.pp_cofidis{flex-basis:100%;max-width:max-content;display:inline-flex!important;align-items:center;gap:8px;margin-top:10px;padding:6px 14px!important;border:1.5px solid #cfdcc4;border-radius:999px;background:#fff;color:#1b3f20!important;font-weight:600;font-size:14px;text-decoration:none!important;cursor:pointer}html body.type-detail a.pp_cofidis img{height:18px!important;width:auto!important}' +
    'html body.type-detail .cofidis-wrap .btn-cofidis.hidden{display:none!important}.cofidis-wrap:has(.btn-cofidis.hidden) .rs-cw{display:none!important}' +
    '.rs-cw{margin:8px 0 0!important;font-size:14px!important;line-height:1.4;font-weight:600;color:#1b3f20!important}html body.type-detail .p-to-cart-block>.rs-cw{flex-basis:100%;margin:6px 0 0!important}' +
    '.rs-spl{margin:8px 0 0;font-size:13.5px;color:#3f4a3c}.rs-spl summary{cursor:pointer;color:#1b3f20;font-weight:600;list-style:none;display:inline-flex;align-items:center;gap:6px}.rs-spl summary::-webkit-details-marker{display:none}.rs-spl summary::after{content:"";width:7px;height:7px;border:solid #1b3f20;border-width:0 2px 2px 0;transform:rotate(45deg);margin-top:-3px}.rs-spl[open] summary::after{transform:rotate(-135deg);margin-top:3px}' +
    '.rs-spl__b{margin-top:8px;padding:12px 14px;border:1px solid #e3eddb;border-radius:14px;background:#fff;line-height:1.5}.rs-spl__b p{margin:0 0 6px!important}.rs-spl__b p:last-child{margin:0!important}' +
    // počet položek nahoře ve výpisu (listCount)
    '.rs-count{display:inline-flex;align-items:center;font-size:14px;font-weight:700;color:#3f5a3c;margin-right:12px;white-space:nowrap}' +
    // titulka mobil: šipky banneru nepřekrývají text – dole v rohu, menší
    /* 31. 10. (Michael): na mobilu šipky na protilehlých stranách, dole, aby nezakrývaly text banneru */
    '@media(max-width:767px){html body .carousel .carousel-control,html body #carousel .carousel-control{top:auto!important;bottom:12px!important;transform:none!important;width:38px!important;height:38px!important;margin:0!important}html body .carousel .carousel-control.left,html body #carousel .carousel-control.left{left:12px!important;right:auto!important}html body .carousel .carousel-control.right,html body #carousel .carousel-control.right{right:12px!important;left:auto!important}html body .carousel .carousel-control:hover{transform:none!important}}' +
    '.rs-ei{display:inline-flex;vertical-align:-3px;margin:0 5px 0 0}html body .rs-ei.rs-ei--solo{margin:0!important;vertical-align:0!important;display:flex!important}.rs-ei svg{width:1.1em;height:1.1em;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}.benefitBanner__data .rs-ei{margin:0 3px;color:#e0a100}.site-msg .rs-ei{color:#4f8a2a}' +
    // Kontakty (30. 10.): 2 kontaktní karty, „Proč nakoupit u nás“ s odkazy, sociální sítě jen jako doplněk
    '.rs-pg-grid.rs-pg-grid--2{grid-template-columns:repeat(2,minmax(0,1fr))}.rs-pg-why .rs-pg-grid--4{grid-template-columns:repeat(4,minmax(0,1fr))}a.rs-pg-card{text-decoration:none!important;color:inherit!important;transition:transform .15s,box-shadow .15s}a.rs-pg-card:hover{transform:translateY(-2px);box-shadow:0 16px 32px rgba(27,63,32,.12)}a.rs-pg-card h3{color:#1b3f20!important}' +
    '.rs-pg-ic svg{display:block}.rs-pg-social{text-align:center;font-size:13.5px;color:#6b7468;margin:18px 0 0!important}.rs-pg-social a{color:#3f5a3c!important}' +
    '@media(max-width:767px){.rs-pg-grid.rs-pg-grid--2,.rs-pg-why .rs-pg-grid--4{grid-template-columns:1fr}}' +
    // mega menu: potřeby první (30. 10.)
    '#navigation .rs-mega>li.rs-mega__needs{grid-column:1/-1;padding:4px 4px 10px!important;border-bottom:1px solid #e3eddb;margin-bottom:6px}#navigation .rs-mega>li.rs-mega__needs>b,#navigation .rs-mega>li.rs-mega__brands>b{display:block;font-size:13px;text-transform:uppercase;letter-spacing:.06em;color:#6b7468;margin:2px 6px 8px}' +
    '#navigation .rs-mega__needs>div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}#navigation .rs-mega__needs a{display:flex!important;align-items:center;gap:10px;padding:7px 8px!important;border-radius:12px;color:#1b3f20!important;font-weight:700;font-size:14px;line-height:1.25;white-space:normal}#navigation .rs-mega__needs a:hover{background:#f2f7ec}' +
    '#navigation .rs-mega__ni{flex:0 0 34px;width:34px;height:34px;border-radius:10px;background:#eef6e6;display:grid;place-items:center}#navigation .rs-mega__ni svg{width:20px;height:20px;fill:none;stroke:#1b3f20;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
    '#navigation .rs-mega>li.rs-mega__brands{grid-column:1/-1;padding:0!important}' +
    // menu: položky se nezalamují do druhého řádku (Zavlažování „spadlo“ pod menu) – co se nevejde, schová Shoptet do Více
    'html body #navigation .menu-level-1{flex-wrap:nowrap!important;white-space:nowrap}' +
    /* 31. 10.: Shoptet dává .navigation-in šířku 9999em → stránka byla 160 000 px široká (riziko „obsah mimo layout“ u Google) */
    /* 8. 11.: overflow-x:clip na .navigation-wrapper v Safari ořezával i svisle → panel „Naposledy jste si prohlížel“ pod
       vyhledáváním byl useknutý pod hlavičkou. Ořez přesunut na body (svislý ořez tam nevadí, sticky hlavička funguje). */
    'html body #navigation .navigation-in{width:auto!important}html body{overflow-x:clip}' +
    /* 31. 10. audit Kvasnička: písmo min. 13 px (štítky na mobilu 12 px = práh Lighthouse, aby se vešly do 1 řádku), bez „Abecedně“,
       objednávka (krok 2+) bez menu/hledání/horní lišty, upsell v košíku na mobilu nebyl zmáčknutý do 36 px, slevový kód schovaný za odkaz */
    'html body .products-block .flags .flag,html body .product .image .flags-default .flag{font-size:13px!important}' +
    '@media(min-width:768px){html body .products-block .flags .flag,html body .product .image .flags-default .flag{font-size:13px!important}}' +
    'html body .rsr__ver,html body .rs-ver,html body .products-block .flags-extra .flag-discount .price-save,html body .listSorting__control,html body .listSorting__controls button,' +
    'html body .rsr2-f figcaption small,html body .rsw-m figcaption,html body .rs-hc small,html body .rs-topbar__claim,html body .p-code-label,html body .p-code,html body .rsz-tag,html body .type-detail .p-image .flags-default .flag{font-size:13px!important}' +
    'html body .rsr2-f figcaption{font-size:14px!important}' +
    '@media(max-width:767px){html body .product .image .flags-default{flex-wrap:nowrap!important;gap:3px!important}html body .product .image .flags-default .flag{padding:2px 7px!important;letter-spacing:-.1px}}' +
    'html body .rs-topbar small,html body .rs-topbar__m small,html body .p-code span{font-size:13px!important}' +
    'html body #listSortingControl-name{display:none!important}' +
    'body.ordering-process:not(.in-kosik) #navigation,body.ordering-process:not(.in-kosik) .rs-topbar,body.ordering-process:not(.in-kosik) .rs-hs,body.ordering-process:not(.in-kosik) #formSearchForm,' +
    'body.ordering-process:not(.in-kosik) .navigation-buttons .toggle-window[data-target=search],body.ordering-process:not(.in-kosik) .rs-hs-lupa,body.ordering-process .rs-lh,.navigation-window-visible .rs-lh{display:none!important}' +
    /* 31. 10. mobilní hlavička = jedna lišta: bílý kontaktní pruh skrytý (zůstává jen jako mezera pod fixní hlavičkou), kontakt = tlačítko s fotkou */
    /* 31. 10. (Michael: „odskoky pozadí, zelené obdélníky – chceme příjemně prolínající design“): na mobilu
       .index-content-wrapper ořezával (overflow-x:hidden) stíny karet a celošířkové pozadí → tvrdé hrany 20 px od kraje.
       Ořez zrušen (celou stránku ořezává #content-wrapper) a vodorovné posuvníky jdou od kraje ke kraji obrazovky. */
    '@media(max-width:767px){html body .index-content-wrapper{overflow:visible!important}' +
    'html body .rsr__track,html body .rs-car,html body .rss-g,html body .rsr2-m{margin-left:calc(50% - 50vw)!important;margin-right:calc(50% - 50vw)!important;padding-left:calc(50vw - 50%)!important;padding-right:calc(50vw - 50%)!important;scroll-padding-left:calc(50vw - 50%);box-sizing:content-box!important;width:auto!important;max-width:none!important}' +
    'html body .rsr__track,html body .rss-g{padding-bottom:22px!important;margin-bottom:-12px!important}}' +
    '.rs-mtop{display:none}@media(max-width:991px){html body #header .rs-mtop{display:flex;justify-content:space-between;align-items:center;gap:10px;background:' + G + ';padding:6px 14px;font-size:13px;line-height:1.2}' +
    'html body #header .rs-mtop a{display:inline-flex;align-items:center;gap:6px;color:#fff!important;text-decoration:none!important;white-space:nowrap}html body #header .rs-mtop b{font-weight:700}html body #header .rs-mtop a span{opacity:.85;font-weight:600}' +
    'html body #header .rs-mtop svg{width:14px;height:14px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:0 0 14px}' +
    'html body #header .rs-mtop{flex-wrap:wrap;row-gap:4px;column-gap:12px;justify-content:center}html body #header .rs-mtop__nav{display:flex;flex:0 0 100%;justify-content:center;gap:6px;flex-wrap:wrap}html body #header .rs-mtop__nav a{padding:2px 9px;border-radius:999px;background:rgba(255,255,255,.12);font-weight:600}html body #header .rs-mtop__m{position:relative;z-index:2}' +
    'html body #header.rs-scrolled .rs-mtop{display:none}}@media(max-width:420px){html body #header .rs-mtop{font-size:13px;padding:5px 10px}}' +
    'html body #header .navigation-buttons .rs-mcall{display:none!important}@media(min-width:992px){html body #navigation .rs-mnav-info,html body #navigation .rs-mnav-h,html body #navigation .rs-navcontact{display:none!important}}@media(max-width:991px){html body .rs-topbar{background:transparent!important;border:0!important;padding:0!important;min-height:0!important}html body .rs-topbar .rs-topbar__in{display:none!important}' +
    'html body #header .navigation-buttons .rs-mcall{display:inline-flex!important;position:relative;align-items:center;justify-content:center;width:42px;height:42px;margin:0 2px;flex:0 0 42px}' +
    '.rs-mcall img{width:36px;height:36px;border-radius:50%;object-fit:cover;border:2px solid #86BB41;display:block}' +
    '.rs-mcall__ic{position:absolute;right:-1px;bottom:-1px;width:18px;height:18px;border-radius:50%;background:' + G + ';display:grid;place-items:center;border:2px solid #fff}' +
    '.rs-mcall__ic svg{width:10px;height:10px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}' +
    '#navigation .rs-navcontact{margin:62px 14px 12px!important}#navigation .rs-navcontact b small{margin-left:auto;font-size:13px;font-weight:600;color:#5f6d5c}' +
    '#navigation .menu-level-1>li.rs-mnav-h{border:0!important;padding:18px 20px 6px!important;font-size:13px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#5e655c;list-style:none}' +
    '#navigation .menu-level-1>li.rs-mnav-sec>a{font-weight:600!important;font-size:15px!important;color:#3d4a3d!important}' +
    '.rs-mnav-info{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 14px 90px}.rs-mnav-info a{display:block;padding:10px 12px;border:1px solid ' + LINE + ';border-radius:12px;background:#fff;color:' + G + '!important;font-weight:700;font-size:14px;text-decoration:none!important}}' +
    '@media(max-width:767px){html body .cart-table tr.rs-rel{display:block!important;width:100%!important}html body .cart-table tr.rs-rel>td{max-width:none!important;width:100%!important;display:block!important;box-sizing:border-box}}' +
    /* 16. 12. 2026: pokladna – skupina úvěrových plateb (payFold); telefon: v krocích objednávky bez tlačítka Menu a odkazů v horním pruhu */
    '#order-billing-methods{display:flex;flex-direction:column}#order-billing-methods>*{order:1}#order-billing-methods>.rs-uver{order:2}#order-billing-methods>.rs-uver-r{order:4}#order-billing-methods>.rs-uver-b{order:3}#order-billing-methods:not(.rs-uver-open)>.rs-uver-r:not(:has(input:checked)){display:none!important}.rs-uver{margin:10px 0 0;border:1px solid #d9e2d2;border-radius:14px;background:#fff}#order-billing-methods.rs-uver-open>.rs-uver{margin-bottom:6px}.rs-uver__b{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:14px 16px 6px;border:0;background:none;text-align:left;cursor:pointer;font:inherit;color:inherit}.rs-uver__b b{display:block;font-size:15.5px;color:#1f261f}.rs-uver__n{display:block;font-size:13px;line-height:1.4;color:#5f6b60;margin-top:2px;font-weight:400}.rs-uver__b::after{content:"";flex:0 0 9px;width:9px;height:9px;border-right:2px solid #1b3f20;border-bottom:2px solid #1b3f20;transform:rotate(45deg);margin:-4px 6px 0 0}.rs-uver__b[aria-expanded=true]::after{transform:rotate(-135deg);margin-top:4px}.rs-uver__b:focus-visible{outline:2px solid #86bb41;outline-offset:2px;border-radius:12px}.rs-uver__w{margin:0;padding:0 16px 12px;font-size:13.5px;font-weight:700;color:#1f261f}@media(max-width:767px){body.ordering-process:not(.in-kosik) .navigation-buttons a[data-target="navigation"],body.ordering-process:not(.in-kosik) .rs-mtop__nav{display:none!important}body.ordering-process:not(.in-kosik) aside.sidebar-left{visibility:hidden}}' +
    '.rs-ctrust{display:flex;align-items:center;justify-content:center;gap:10px;margin:14px 0 6px;font-size:13.5px;line-height:1.4;color:#4b554b}.rs-ctrust img{width:34px;height:34px;flex:0 0 34px;margin:0}@media(min-width:768px){.next-step.rs-ns-t{flex-wrap:wrap}.next-step.rs-ns-t .rs-ctrust{order:3;flex:0 0 100%;justify-content:flex-end;margin:18px 0 0}}' +
    '.rs-ctrust__t{min-width:0;text-align:left}.rs-ctrust__t b{color:#1f261f}.rs-ctrust__h{display:block;font-size:14.5px;font-weight:700;color:#1f261f}' +
    '.rs-coupon-link,.discount-coupon button.rs-coupon-link{background:none!important;border:0!important;border-radius:0!important;padding:0!important;color:' + G + '!important;text-decoration:underline;font-weight:600!important;cursor:pointer;font-size:14px}' +
    // statické stránky s prázdným levým panelem → obsah na celou šířku (O nás, Kontakty…)
    'body.rs-nosb .sidebar-left{display:none!important}body.rs-nosb .content-wrapper-in>#content{width:100%!important;max-width:1180px!important;margin-left:auto!important;margin-right:auto!important;float:none!important;flex:1 1 100%!important}' +
    '#rsn,#products{scroll-margin-top:calc(var(--rs-hb,140px) + 12px)}' +
    // porovnání (compare)
    '.rs-cmp-t{display:inline-flex;align-items:center;gap:7px;margin:10px auto 0;padding:5px 12px;border:1.5px solid #dfe9d6;border-radius:999px;background:#fff;color:#3f5a3c;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit}.rs-cmp-t i{width:15px;height:15px;border:2px solid #b9cbb0;border-radius:4px;position:relative;box-sizing:border-box}.rs-cmp-t.on{border-color:#1b3f20;color:#1b3f20;background:#f4f9ee}.rs-cmp-t.on i{background:#1b3f20;border-color:#1b3f20}.rs-cmp-t.on i::after{content:"";position:absolute;left:3px;top:0;width:4px;height:8px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}' +
    '#products .product .p-bottom .rs-cmp-t{display:flex;width:max-content}.p-to-cart-block .rs-cmp-t{flex-basis:100%;max-width:max-content;margin:10px 0 0}' +
    '.rs-cmpbar{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9990;background:#fff;border:1px solid #dfe9d6;border-radius:20px;box-shadow:0 20px 50px rgba(27,63,32,.22);padding:10px 14px;max-width:calc(100vw - 24px)}.rs-cmpbar__in{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.rs-cmpbar b{color:#1b3f20}.rs-cmpbar__l{display:flex;gap:8px}.rs-cmpbar__i{position:relative;width:48px;height:48px;border:1px solid #e3eddb;border-radius:12px;background:#fff;display:grid;place-items:center}.rs-cmpbar__i img{max-width:40px;max-height:40px;object-fit:contain}.rs-cmpbar__i button{position:absolute;top:-7px;right:-7px;width:20px;height:20px;border-radius:50%;border:0;background:#1b3f20;color:#fff;font-size:13px;line-height:1;cursor:pointer}' +
    '.rs-cmpbar__go{padding:10px 18px!important;font-size:14.5px!important}.rs-cmpbar__go[disabled]{opacity:.55;cursor:default}.rs-cmpbar__clr{border:0;background:none;color:#6b7468;text-decoration:underline;cursor:pointer;font-family:inherit}.rs-cmpbar__msg{display:none;color:#a33;font-size:13px;font-weight:700}.rs-cmpbar--full .rs-cmpbar__msg{display:inline}' +
    'html.rs-cmp-open{overflow:hidden}.rs-cmpm{position:fixed;inset:0;z-index:99999;background:rgba(20,35,20,.45);display:flex;align-items:center;justify-content:center;padding:16px}.rs-cmpm__box{background:#fff;border-radius:22px;max-width:1100px;width:100%;max-height:92vh;display:flex;flex-direction:column;box-shadow:0 30px 70px rgba(0,0,0,.3)}' +
    '.rs-cmpm__h{display:flex;align-items:center;gap:16px;padding:16px 20px;border-bottom:1px solid #e3eddb}.rs-cmpm__h h2{margin:0!important;font-size:22px!important;color:#1b3f20!important;flex:1}.rs-cmpm__h label{font-size:14px;color:#3f5a3c;display:flex;gap:6px;align-items:center}.rs-cmpm__x{border:0;background:#eef6e6;width:36px;height:36px;border-radius:50%;font-size:22px;cursor:pointer;color:#1b3f20}' +
    '.rs-cmpm__body{overflow:auto;padding:0 6px}.rs-cmpm__scroll{overflow:auto}.rs-cmpm__t{width:100%;border-collapse:collapse;font-size:14.5px}.rs-cmpm__t th,.rs-cmpm__t td{padding:9px 12px;border-bottom:1px solid #eef3ea;text-align:left;vertical-align:top}.rs-cmpm__t tbody th{color:#1b3f20;font-weight:700;width:220px;position:sticky;left:0;background:#fff}.rs-cmpm__t tbody th small{display:block;font-weight:500;color:#6b7468;font-size:13px}' +
    '.rs-cmpm__t thead th{position:sticky;top:0;background:#fff;z-index:1;border-bottom:2px solid #dfe9d6}.rs-cmpm__t thead a{display:flex;flex-direction:column;gap:6px;color:#1b3f20!important;text-decoration:none!important;font-weight:700}.rs-cmpm__t thead img{width:90px;height:70px;object-fit:contain}.rs-cmpm__t thead b{display:block;margin-top:4px;color:#1b3f20}.rs-cmpm__t thead small{color:#2f6f1a;font-weight:600}' +
    '.rs-cmpm__t td.best{background:#eef7e3;font-weight:800;color:#1b3f20}.rs-cmpm--diff tr.s{display:none}.rs-cmpm__leg{font-size:13px;color:#6b7468;margin:8px 12px!important}.rs-cmpm__leg .best{background:#eef7e3;padding:1px 6px;border-radius:6px;font-weight:700;color:#1b3f20}.rs-cmpm__f{margin:0!important;padding:12px 20px;border-top:1px solid #e3eddb;font-size:14px;color:#3f5a3c}.rs-cmpm__load{padding:30px;text-align:center;color:#6b7468}' +
    '@media(max-width:767px){.rs-cmpbar{bottom:10px;left:10px;right:10px;transform:none;padding:8px 10px;max-width:none}.rs-cmpbar__in{flex-wrap:nowrap;gap:8px}.rs-cmpbar__l{gap:6px;flex:1;min-width:0;overflow:hidden}.rs-cmpbar__i{width:38px;height:38px;flex:0 0 38px}.rs-cmpbar__i img{max-width:32px;max-height:32px}.rs-cmpbar__go{padding:9px 12px!important;font-size:13.5px!important;white-space:nowrap}.rs-cmpbar__clr{font-size:13px}.rs-cmpbar b{display:none}.rs-cmpm{padding:0}.rs-cmpm__box{border-radius:0;max-height:100vh;height:100%}.rs-cmpm__t tbody th{width:120px;font-size:13px}}' +
    /* 31. 10. večer (Michael): desktop – hlavička o ~10 % nižší (136 → 122 px), bez hamburgeru (na desktopu nic nedělal), e-mail u fotky klikací
       (překrývalo ho široké UL menu), mega nabídka do šířky (4 sloupce, max. výška obrazovky), ve „Více“ bez bloků potřeb (černé obří ikony) */
    '@media(min-width:992px){html.rs-hs-on body #header .navigation-wrapper{grid-template-rows:72px 50px}html.rs-hs-on body #header .navigation-buttons{max-height:72px;align-self:center}' +
    'html.rs-hs-on body #header .navigation-wrapper>nav,html.rs-hs-on body #header .menu-helper{height:50px!important}html.rs-hs-on body #navigation .menu-level-1>li{height:48px!important}' +
    'html.rs-hs-on body #header .rs-hc{padding:6px 0 6px 18px;position:relative;z-index:5}html.rs-hs-on body #header .rs-hc__img{flex:0 0 92px}html.rs-hs-on body #header .rs-hc img{width:92px;height:92px;flex-basis:92px}' +
    'html body #header .navigation-buttons a[data-target="navigation"],html body #header .navigation-buttons .toggle-window[data-target="navigation"]{display:none!important}' +
    'html body #navigation .menu-level-2.rs-mega{width:min(880px,calc(100vw - 56px))!important;grid-template-columns:repeat(4,minmax(0,1fr));max-height:calc(100vh - var(--rs-hb,200px) - 20px);overflow-y:auto;overscroll-behavior:contain;z-index:30}' +
    'html body #navigation .rs-mega__needs>div{grid-template-columns:repeat(3,minmax(0,1fr))}html body #header .menu-helper>ul,html body #header .menu-helper .menu-level-1{z-index:30}' +
    'html body #header .menu-helper .rs-mega__needs,html body #header .menu-helper .rs-mega__brands,html body #header .menu-helper .rs-mega__guide,html body #header .menu-helper .rs-mega__foot,html body #header .menu-helper .rs-mega__quick,html body #header .menu-helper .rs-mnav-h{display:none!important}html body #header .menu-helper svg{max-width:22px;max-height:22px}}' +
    /* mobil: recenze se přichytávaly k levému okraji obrazovky (scroll-padding 16 px vs. odsazení 20 px) a stín se ořezával do šedého obdélníku */
    '@media(max-width:767px){html body section.rsr,html body .container:has(>section.rsr){overflow:visible!important}html body .rsr__track{scroll-padding-left:20px!important;scroll-padding-right:20px!important}html body .rsr__card{scroll-snap-align:start}' +
    'html body .rs-car,html body .rss-g,html body .rsr2-m{scroll-padding-left:20px;scroll-padding-right:20px}' +
    /* mobil: rozcestník potřeb v kategorii kompaktně – 4 možnosti v řádcích, zbytek pod tlačítkem */
    'html body .rsn--cat .rsn__c{flex-direction:row;align-items:center;gap:9px;min-height:58px;padding:8px 32px 8px 8px;font-size:14px}html body .rsn--cat .rsn__c svg{width:22px;height:22px;flex:0 0 22px;padding:6px;border-radius:10px}html body .rsn--cat .rsn__c i{top:50%;right:9px;transform:translateY(-50%);width:18px;height:18px}' +
    'html body .rsn--cat .rsn__head p{font-size:14.5px!important}' +
    '.rsn__more{display:flex!important;width:100%;justify-content:center;align-items:center;margin:8px 0 4px;padding:10px 14px;border:1.5px dashed #cfdcc4;border-radius:14px;background:#fff;color:#1b3f20;font-weight:700;font-size:14.5px;font-family:inherit;cursor:pointer}' +
    /* mobil: dlouhý popis kategorie sbalený na úvod + tlačítko */
    '.category-perex.rs-fold:not(.rs-fold--open){max-height:230px;overflow:hidden;position:relative}.category-perex.rs-fold:not(.rs-fold--open)::after{content:"";position:absolute;left:0;right:0;bottom:0;height:90px;background:linear-gradient(rgba(255,255,255,0),#fff);pointer-events:none}' +
    '.rs-fold__btn{display:flex!important;align-items:center;justify-content:center;width:100%;margin:6px 0 18px;padding:11px 16px;border:1.5px solid #cfdcc4;border-radius:999px;background:#fff;color:#1b3f20;font-weight:700;font-size:15px;font-family:inherit;cursor:pointer}' +
    /* porovnání: stejná šířka tlačítka v obou stavech (neposkakuje) a odstup od spodku dlaždice */
    '#products .product .p-bottom .rs-cmp-t{margin:10px auto 12px}' +
    /* lišta porovnání nesmí zakrýt bublinu chatu; promo zpráva Shoptetu dole se při porovnávání schová */
    'html body .rs-cmpbar{right:84px}html.rs-cmp-bar body .site-msg.information{display:none!important}}' +
    '.rsn__more,.rs-fold__btn{display:none}.rsn--all .rsn__more{display:none!important}.rs-cmp-t{min-width:136px;justify-content:center}' +
    '.rs-paybox{margin:6px 0 26px;padding:18px;border:1px solid #e3eddb;border-radius:18px;background:#fff;box-shadow:0 10px 24px rgba(27,63,32,.06)}' +
    '.rs-paybox__logos{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;padding:0 2px 14px;margin-bottom:14px;border-bottom:1px solid #eef3ea}.rs-paybox__logos img{height:24px;width:auto;display:block}.rs-paybox__logos img.mc{height:28px}' +
    '.rs-paybox__g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:0!important;padding:0!important;list-style:none}' +
    '.rs-paybox__g li{display:flex;align-items:center;gap:12px;margin:0!important;padding:12px!important;border-radius:14px;background:#f6faf1}.rs-paybox__g li::before{display:none!important}' +
    '.rs-paybox__ic{flex:0 0 40px;width:40px;height:40px;border-radius:12px;background:#fff;border:1px solid #dfe9d6;display:grid;place-items:center}.rs-paybox__ic svg{width:22px;height:22px;fill:none;stroke:#1b3f20;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
    '.rs-paybox__g b{display:block;color:#1b3f20;font-size:15.5px;line-height:1.3}.rs-paybox__g small{display:block;color:#5a6b56;font-size:14px;line-height:1.35}' +
    '.rs-paybox__f{margin:14px 2px 0!important;font-size:15px;color:#33402f}@media(max-width:560px){.rs-paybox__g{grid-template-columns:1fr}}' +
    '.rs-fx-btn{display:none}@media(max-width:991px){html body #filters:not(.rs-fx-all) .rs-fx{display:none!important}' +
    'html body #filters .rs-fx-btn{display:flex;width:100%;justify-content:center;align-items:center;margin:10px 0 6px;padding:11px 14px;border:1.5px solid #1b3f20;border-radius:999px;background:#fff;color:#1b3f20;font:inherit;font-weight:700;font-size:15px;cursor:pointer}}' +
    '.rs-stars{color:#f5b301!important;letter-spacing:1px;font-size:1em;line-height:1;white-space:nowrap}' +
    '.rs-heu-meta{display:flex!important;align-items:center;flex-wrap:wrap;gap:3px 6px;margin-top:2px;font-size:13px;font-weight:600;color:#4f5f51;line-height:1.2}.rs-heu-meta b{color:#1b3f20}' +
    '.rs-heu-ic{background:#fff!important;border:1px solid #f1e3a8!important;overflow:hidden;padding:2px!important}.rs-heu-ic img.rs-heu-seal{width:100%!important;height:100%!important;object-fit:contain;display:block;max-width:none!important}' +
    '.rs-heu-card{position:relative}.rs-heu-card>h3{padding-right:54px}img.rs-heu-seal--card{position:absolute;top:16px;right:16px;width:44px!important;height:44px!important;margin:0!important;border-radius:0!important;box-shadow:none!important}' +
    '.rs-usps a.rs-heu-item small{display:block}@media(max-width:480px){.rs-usps a.rs-heu-item small{display:none}}' +
    '.rs-pg-ic.rs-pg-ic--heu{background:#fff!important;border:1px solid #f1e3a8;display:grid;place-items:center}.rs-pg-ic--heu img{width:40px;height:40px;display:block}' +
    '.rs-pg-rating{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;margin:4px 0 8px!important;font-size:15px;color:#3d4a3d}.rs-pg-rating__n{font-size:20px;color:#1b3f20}.rs-pg-rating__s{color:#f5b301;letter-spacing:1px;font-size:16px}.rs-pg-rating b[data-rs-review-count]{color:#1b3f20}' +
    /* 1. 11.: detail na mobilu – pilulka „5,0 z 424+ hodnocení obchodu“ u recenzí přetékala vpravo (316 px v 300 px) → na úzkém displeji plyne jako text */
    '@media(max-width:480px){html body .rs-rev-sum{display:block!important;border-radius:16px!important;padding:8px 12px!important;max-width:100%;box-sizing:border-box;line-height:1.7}html body .rs-rev-sum img{display:inline-block!important;vertical-align:middle;margin-right:6px}html body .rs-rev-sum strong{vertical-align:middle}}' +
    /* 31. 10. 22:00 (Michael, iPhone): Robotické sekačky (706) v menu dvakrát → nadřazenou schovat (příslušenství je v mega nabídce bezdrátových) */
    'html body #navigation .menu-level-1>li.menu-item-706,html body #header .menu-helper li.menu-item-706{display:none!important}' +
    /* mobilní menu: šlo posunout do strany (dlouhé texty a dlaždice širší než panel) + dlaždice splývaly s pozadím */
    '@media(max-width:991px){html body #navigation,html body #navigation .navigation-in,html body #navigation .menu-level-1{overflow-x:hidden!important;max-width:100vw}' +
    'html body #navigation .rs-mega>li{min-width:0!important}html body #navigation .rs-mega>li>a,html body #navigation .rs-mega__needs a{min-width:0;white-space:normal!important;overflow-wrap:anywhere}' +
    'html body #navigation .rs-mega__guide a,html body #navigation .rs-mega__guide a *{white-space:normal!important}html body #navigation .rs-mega__guide a span{display:block}' +
    'html body #navigation .menu-level-2.rs-mega{background:#eaf3df!important;border-top:1px solid #d6e5c6!important;border-bottom:1px solid #d6e5c6!important}' +
    'html body #navigation .rs-mega>li:not(.rs-mega__quick):not(.rs-mega__foot):not(.rs-mega__needs):not(.rs-mega__brands)>a{border:1px solid #c9dbb8!important;box-shadow:0 2px 8px rgba(27,63,32,.07)!important}' +
    'html body #navigation .rs-mega__needs>div{gap:8px!important}html body #navigation .rs-mega__needs a{background:#fff!important;border:1px solid #c9dbb8!important;border-radius:12px!important;box-shadow:0 2px 8px rgba(27,63,32,.07);min-height:52px;padding:8px 10px!important}' +
    'html body #navigation .rs-mega__needs .rs-mega__ni{background:#e3efd6!important}html body #navigation .rs-mega>li.rs-mega__needs>b,html body #navigation .rs-mega>li.rs-mega__brands>b{color:#3d4a3d!important;margin:4px 2px 8px!important}' +
    'html body #navigation .rs-mega>li.rs-mega__needs{border-bottom:0!important;padding:2px 0 6px!important}' +
    'html body #navigation .menu-level-1>li.exp>a{background:#dcebcb!important;font-weight:800!important}html body #navigation .menu-level-1>li{border-bottom:1px solid #e3eddb}}' +
    '.rsn__sub{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 12px}.rsn__sub span{font-size:13px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#6b7468}.rsn__sub a{padding:7px 14px;border-radius:999px;border:1.5px solid #cfdcc4;background:#fff;color:#1b3f20!important;font-weight:700;font-size:14px;text-decoration:none!important}.rsn__sub a:hover{border-color:#86BB41;background:#f4f9ee}' +
    '.rsn__reset{color:#6b7468!important;font-weight:600;text-decoration:underline!important}.rsn__c--load{opacity:.6;pointer-events:none}.rsn__c--load i{border-color:#86BB41!important}' +
    '.rsn.rsh .rsn__head,.rsn.rsh .rsn__hint{text-align:center}.rsn.rsh .rsn__tabs{justify-content:center}' +
    '.rsn{max-width:1180px;margin:0 auto;padding:28px 16px;box-sizing:border-box}.rsn--cat{padding:22px 0 8px;max-width:none}' +
    '.rsn__head h2{margin:0 0 6px!important;font-size:30px!important;font-weight:800;color:#1b3f20!important}.rsn--cat .rsn__head h2{font-size:24px!important}.rsn__head p{margin:0 0 16px!important;color:#4a5a47;font-size:16px}' +
    /* záložky typů v kategorii (zatím /akce/): na mobilu jedna posuvná řada místo tří pilulek pod sebou */
    '@media(max-width:767px){.rsn--cat .rsn__tabs{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}.rsn--cat .rsn__tabs::-webkit-scrollbar{display:none}.rsn--cat .rsn__tabs button{flex:0 0 auto;padding:7px 14px!important;font-size:14px!important;white-space:nowrap}}' +
    '.rsn__tabs{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}.rsn__tabs button{border:1.5px solid #cfdcc4;background:#fff;border-radius:999px;padding:9px 18px;font-weight:700;font-size:15px;color:#1b3f20;cursor:pointer;font-family:inherit}.rsn__tabs button[aria-selected=true]{background:#1b3f20;border-color:#1b3f20;color:#fff}' +
    '.rsn__g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.rsn--cat .rsn__g{grid-template-columns:repeat(6,minmax(0,1fr))}' +
    'a.rsn__c--link{text-decoration:none!important}a.rsn__c--link:hover{border-color:#86BB41;transform:translateY(-1px)}.rsn__arr{position:absolute;top:50%;right:14px;transform:translateY(-50%);color:#1b3f20;font-size:18px;font-weight:800}' +
    '.rsn__c{position:relative;display:flex;align-items:center;gap:12px;min-height:64px;padding:12px 40px 12px 14px;border:1.5px solid #dfe9d6;border-radius:18px;background:#fff;color:#1b3f20;font-weight:700;font-size:15.5px;line-height:1.25;text-align:left;cursor:pointer;font-family:inherit;box-shadow:0 6px 16px rgba(27,63,32,.05);transition:border-color .15s,background .15s,transform .15s}' +
    '.rsn--cat .rsn__c{flex-direction:column;align-items:flex-start;gap:8px;padding:14px 14px 14px;min-height:108px;font-size:14.5px}' +
    '.rsn__c:hover{border-color:#86BB41;transform:translateY(-1px)}.rsn__c svg{width:30px;height:30px;flex:0 0 30px;fill:none;stroke:#1b3f20;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;padding:7px;box-sizing:content-box;border-radius:12px;background:#eef6e6}' +
    '.rsn__c i{position:absolute;top:12px;right:12px;width:20px;height:20px;border-radius:6px;border:2px solid #b9cbb0;background:#fff;box-sizing:border-box}' +
    '.rsn__c[aria-pressed=true]{border-color:#1b3f20;background:#f4f9ee}.rsn__c[aria-pressed=true] i{background:#1b3f20;border-color:#1b3f20}.rsn__c[aria-pressed=true] i::after{content:"";position:absolute;left:5px;top:1px;width:5px;height:10px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}' +
    '.rsn__c[aria-pressed=true] svg{background:#1b3f20;stroke:#fff}' +
    '.rsn__res{margin-top:14px}.rsn__hint{margin:0!important;color:#6b7468;font-size:14.5px}.rsn__tips{list-style:none;margin:0 0 12px!important;padding:14px 18px!important;border-radius:16px;background:#f4f9ee;display:grid;gap:6px}.rsn__tips li{margin:0!important;font-size:15px;line-height:1.5;color:#2b3328}.rsn__tips b{color:#1b3f20}.rsn__tips a{color:#1b3f20!important;font-weight:700}' +
    '.rsn__cta{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px}.rsn__go{font-size:16px!important;padding:13px 24px!important}.rsn__tel{color:#1b3f20!important;font-weight:700;text-decoration:underline!important}.rsn__none{margin:0!important;padding:12px 16px;border-radius:14px;border:1px solid #f0c9a8;background:#fff7f0;color:#6b3a12;font-size:15px}' +
    '@media(max-width:1199px){.rsn--cat .rsn__g{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:767px){.rsn__g,.rsn--cat .rsn__g{grid-template-columns:1fr 1fr;gap:8px}.rsn__c,.rsn--cat .rsn__c{flex-direction:column;align-items:flex-start;gap:8px;min-height:96px;padding:12px 32px 12px 12px;font-size:14.5px}.rsn__head h2{font-size:24px!important}.rsn--cat .rsn__head h2{font-size:21px!important}.rsn__go{width:100%;justify-content:center;text-align:center}}' +
    // značky v kategoriích upozadit: kompaktní řada místo velkých dlaždic
    '.rs-sub-label{margin:14px 0 6px!important;font-size:13px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#6b7468}' +
    'html body ul.subcategories.rs-sub-compact{display:flex!important;flex-wrap:wrap;gap:8px;margin:0 0 18px!important;padding:0!important}html body ul.subcategories.rs-sub-compact>li{width:auto!important;max-width:none!important;flex:0 0 auto!important;padding:0!important;margin:0!important;float:none!important}' +
    'html body ul.subcategories.rs-sub-compact>li>a{display:flex!important;flex-direction:row!important;align-items:center!important;gap:8px!important;height:auto!important;min-height:0!important;padding:6px 14px 6px 8px!important;border-radius:999px!important;border:1px solid #dfe9d6!important;background:#fff!important;box-shadow:none!important;font-size:14px!important}' +
    'html body ul.subcategories.rs-sub-compact .image{width:44px!important;height:26px!important;flex:0 0 44px!important;margin:0!important;padding:0!important}html body ul.subcategories.rs-sub-compact .image img{max-width:44px!important;max-height:26px!important;width:auto!important;height:auto!important;object-fit:contain}html body ul.subcategories.rs-sub-compact .text{font-size:14px!important;font-weight:700!important;margin:0!important;padding:0!important;text-align:left!important}' +
    // Hledání v hlavičce (headSearch) – společné
    'html body #header .rs-hs{position:relative}.rs-hs-rec{position:absolute;top:calc(100% + 8px);left:0;right:0;z-index:1199;background:#fff;border:1px solid #e6f0db;border-radius:18px;box-shadow:0 20px 40px rgba(27,63,32,.16);padding:12px 14px 14px;text-align:left}.rs-hs-rec[hidden]{display:none!important}' +
    '.rs-hs-rec__h{font-size:13px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#5f6d5c;margin:4px 2px 8px}.rs-hs-rec__h+.rs-hs-rec__g{margin-bottom:10px}' +
    '.rs-hs-rec__g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.rs-hs-rec__g a{display:flex;align-items:center;gap:10px;padding:6px 8px;border-radius:12px;color:#1b3f20!important;text-decoration:none!important;font-weight:700;font-size:14px;line-height:1.25}.rs-hs-rec__g a:hover{background:#f2f7ec}.rs-hs-rec__g img{width:48px;height:48px;object-fit:contain;border-radius:10px;background:#fff;border:1px solid #e6f0db;flex:0 0 48px}' +
    '.rs-hs-rec__t{display:flex;flex-wrap:wrap;gap:6px}.rs-hs-rec__t button{border:1px solid #cfdcc4;background:#fff;border-radius:999px;padding:6px 12px;font-size:13.5px;color:#1b3f20;cursor:pointer;font-family:inherit}.rs-hs-rec__t button:hover{background:#eef6e6}' +
    '@media(max-width:600px){.rs-hs-rec__g{grid-template-columns:1fr}}' +
    '.rs-hs-ph{height:48px;border:2px solid #cfdcc4;border-radius:999px;padding:0 20px;display:flex;align-items:center;color:#5f6d5c;font-size:16px;background:#fff;box-sizing:border-box}' +
    '.rs-hc{display:none}html body #header .rs-hs .search-form{margin:0!important;width:100%!important;max-width:none!important}' +
    'html body #header .rs-hs fieldset{display:flex!important;align-items:center;position:relative;margin:0!important;padding:0!important;border:0!important;width:100%!important}' +
    'html body #header .rs-hs .search-input{width:100%!important;flex:1 1 auto!important;height:48px!important;border:2px solid #cfdcc4!important;border-radius:999px!important;padding:0 56px 0 20px!important;font-size:16px!important;background:#fff!important;box-shadow:0 4px 14px rgba(27,63,32,.06)!important;outline:none!important;color:#1b3f20!important;margin:0!important}' +
    'html body #header .rs-hs .search-input::placeholder{color:#5f6d5c;opacity:1}html body #header .rs-hs .search-input:focus{border-color:#86BB41!important;box-shadow:0 0 0 4px rgba(134,187,65,.22)!important}' +
    'html body #header .rs-hs .btn-arrow-right{position:absolute!important;right:5px!important;top:50%!important;transform:translateY(-50%)!important;width:38px!important;height:38px!important;min-width:0!important;border-radius:50%!important;margin:0!important;padding:0!important;background-color:#1b3f20!important;border:0!important;color:#fff!important}' +
    'html body #header .rs-hs .search-whisperer{position:absolute!important;top:calc(100% + 8px)!important;left:0!important;right:0!important;width:auto!important;z-index:1200!important;background:#fff!important;border-radius:16px!important;border:1px solid #e6f0db!important;box-shadow:0 20px 40px rgba(27,63,32,.16)!important;max-height:70vh;overflow:auto;margin:0!important}html body #header .rs-hs .search-whisperer:empty{display:none!important}' +
    'html body #header .rs-hs .search-whisperer a,html body #header .rs-hs .search-whisperer .p-name{color:#1b3f20!important;text-transform:none!important}' +
    'html.rs-hs-on:not(.rs-hs-min) body #header .navigation-buttons>.toggle-window[data-target="search"]{display:none!important}html.rs-hs-min:not(.rs-hs-open) body #header .rs-hs{display:none!important}' +
    '.rs-hc{align-items:center;gap:10px;text-decoration:none!important;color:#1b3f20!important;white-space:nowrap}.rs-hc img{width:44px;height:44px;border-radius:50%;object-fit:cover;border:2px solid #86BB41;flex:0 0 44px}.rs-hc span{display:flex;flex-direction:column;line-height:1.2}.rs-hc small{font-size:13px;color:#5f6d5c;font-weight:600}.rs-hc b{font-size:16px;font-weight:800;color:#1b3f20}.rs-hc a{text-decoration:none!important;color:#1b3f20!important}.rs-hc__mail{font-size:13px;font-weight:600;color:#3f5a3c!important}.rs-hc__mail:hover,.rs-hc a:hover b{color:#4f8a2a!important}.rs-hc__img{display:block;flex:0 0 44px}.rsn__hrs{font-size:14px;color:#5f6d5c}.rs-topbar__hrs{font-size:13px;font-weight:600;opacity:.85;margin-left:6px;padding:1px 7px;border-radius:999px;background:rgba(255,255,255,.14)}.rs-hc:hover b{color:#4f8a2a}' +
    // desktop: rozbalený stav = 2 řádky (logo, hledání, kontakt, ikony / menu); sbalený = původní 1 řádek
    /* 27. 10. večer: grid – logo | hledání | ikony | kontakt (fotka přes oba řádky) / menu | Více | kontakt; na desktopu se hlavička nesbaluje */
    '@media(min-width:992px){html.rs-hs-on body #header .navigation-wrapper{display:grid!important;grid-template-columns:auto minmax(0,1fr) auto auto;grid-template-areas:"logo search btns hc" "nav nav helper hc";column-gap:22px;align-items:center;border-top:0}' +
    'html.rs-hs-on body #header .navigation-wrapper::before,html.rs-hs-on body #header .navigation-wrapper::after{display:none!important;content:none!important}' +
    'html.rs-hs-on body #header .site-name{grid-area:logo}html.rs-hs-on body #header .rs-hs{grid-area:search;margin:0 6px;max-width:700px}html.rs-hs-on body #header .navigation-buttons{grid-area:btns;margin:0!important}' +
    'html.rs-hs-on body #header .navigation-wrapper>nav{grid-area:nav;min-width:0!important;width:auto!important;height:56px!important;overflow:visible!important}html.rs-hs-on body #header .menu-helper{grid-area:helper;justify-self:end;height:56px!important;display:flex;align-items:center}' +
    'html.rs-hs-on body #navigation .menu-level-1>li{height:54px!important}' +
    'html.rs-hs-on body #header .rs-hc{grid-area:hc;display:flex!important;align-self:stretch;align-items:center;gap:14px;padding:8px 0 8px 18px;border-left:1px solid #e3eddb;margin:0}' +
    'html.rs-hs-on body #header .rs-hc__img{flex:0 0 104px}html.rs-hs-on body #header .rs-hc img{width:104px;height:104px;flex-basis:104px;border-width:3px}html.rs-hs-on body #header .rs-hc b{font-size:18px}' +
    'html.rs-hs-min.rs-hs-open body #header .rs-hs{display:block!important;position:absolute;top:100%;left:50%;transform:translateX(-50%);width:min(680px,92vw);margin-top:8px;z-index:1100;padding:10px;background:#fff;border-radius:22px;box-shadow:0 24px 48px rgba(27,63,32,.18)}' +
    'html.rs-hs-on .rs-topbar__links{display:none!important}.rs-topbar__nav{display:flex!important;gap:4px;align-items:center}.rs-topbar__nav a{padding:3px 12px;border-radius:999px;font-weight:600!important}.rs-topbar__nav a:hover{background:rgba(255,255,255,.12)}html.rs-hs-on .rs-topbar__claim{font-size:13px;opacity:.75}}' +
    '.rs-topbar__nav{display:none}.rs-topbar__m{display:none}' +
    '@media(max-width:991px){html body .rs-topbar{background:#fff!important;color:#1b3f20!important;border-bottom:1px solid #e3eddb}html body .rs-topbar .rs-topbar__links,html body .rs-topbar .rs-topbar__claim{display:none!important}html body .rs-topbar .rs-topbar__in{justify-content:flex-start!important;padding:8px 14px!important}' +
    'html body .rs-topbar .rs-topbar__m{display:flex;align-items:center;gap:12px}html body .rs-topbar .rs-topbar__mi img{width:44px;height:44px;border-radius:50%;object-fit:cover;border:2px solid #86BB41;display:block}html body .rs-topbar .rs-topbar__m>span{display:flex;flex-direction:column;line-height:1.25}' +
    'html body .rs-topbar .rs-topbar__m small{font-size:13px;color:#5f6d5c;font-weight:600}html body .rs-topbar .rs-topbar__m a{color:#1b3f20!important;padding:0!important;border:0!important}html body .rs-topbar .rs-topbar__m b{font-size:16px;font-weight:800}html body .rs-topbar .rs-topbar__mm{font-size:13px!important;font-weight:600!important;text-decoration:underline!important;text-underline-offset:2px}}' +
    '@media(min-width:992px) and (max-width:1199px){html.rs-hs-on:not(.rs-hs-min) body #header .rs-hc span{display:none}html.rs-hs-on:not(.rs-hs-min) body #header .rs-hs{margin:0 16px}}' +
    // mobil a tablet: hledání jako druhý řádek fixní hlavičky; po odscrollování jen lupa
    '@media(max-width:991px){html.rs-hs-on body #header,html.rs-hs-on body #header .navigation-wrapper{overflow:visible!important}html.rs-hs-on body #header .rs-hs{order:1000;flex:0 0 100%;width:100%;padding:0 12px 10px;box-sizing:border-box}html body #header .rs-hs .search-input{height:46px!important;font-size:16px!important}' +
    '.rs-topbar__who img{width:34px!important;height:34px!important}}' +
    // Data u hodnocení (obchod i produkty) skrytá – staré datum snižuje důvěru (EB audit 27. 10.)
    'html body .vote-wrap .vote-time,html body .vote-wrap .vote-delimeter{display:none!important}' +
    // Štítek „Ověřená recenze“ – všechna hodnocení na webu jsou ověřená (Michael 27. 10.)
    'html body .vote-wrap .vote-rating::after{content:"✓ Ověřená recenze";display:inline-block;margin-left:8px;padding:2px 9px;border-radius:999px;background:#eef6e6;color:#2f6b1f;font-size:13px;font-weight:700;vertical-align:middle;white-space:nowrap}' +
    '.rs-ver{display:inline-block;margin-left:6px;padding:2px 9px;border-radius:999px;background:#eef6e6;color:#2f6b1f;font-size:13px;font-weight:700;white-space:nowrap}' +
    '@media(max-width:767px){html body .product .prices .rs-was{font-size:14.5px!important}html body .product.rs-has-was .flags-extra{right:6px!important}}' +
    // Jemná průhlednost štítků jako u zelených šipek galerie (rgba … .82), Michael 26. 10.
    'html body .flags .flag{-webkit-backdrop-filter:blur(6px) saturate(1.2);backdrop-filter:blur(6px) saturate(1.2)}html body .flags .flag.flag-new{background-color:rgba(58,128,14,.82)!important}html body .flags .flag.flag-gift{background-color:rgba(211,67,67,.82)!important}html body .flags .flag.flag-action{background-color:rgba(226,35,26,.82)!important}html body .flags-extra .flag.flag-discount{background:rgba(217,45,32,.82)!important}' +
    '.flags-extra .flag-discount .price-save{background:none!important;color:#fff!important;font-size:14px!important;font-weight:800!important;line-height:1.1!important;padding:0!important;margin:0!important;border-radius:0!important;box-shadow:none!important;max-width:none!important}' +
    '.type-detail .p-image .flags-extra .flag.flag-discount{padding:8px 16px!important}.type-detail .p-image .flags-extra .flag-discount .price-save{font-size:17px!important}' +
    '.type-detail .p-image .flags-default .flag{border-radius:999px!important;padding:4px 12px!important;font-weight:700!important;font-size:13px!important;margin:0 0 5px!important;box-shadow:0 4px 10px rgba(0,0,0,.08)!important}' +
    '.type-detail .p-image .flags-default .flag::before,.type-detail .p-image .flags-default .flag::after{display:none!important}' +
    '.rs-foot__why{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin:0 0 30px}' +
    '.rs-foot__w{display:flex;flex-direction:column;gap:6px;padding:18px 18px 16px;border-radius:var(--rs-r);background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);color:rgba(255,255,255,.85)!important;text-decoration:none!important;transition:background var(--rs-ease),transform var(--rs-ease)}' +
    '.rs-foot__w:hover{background:rgba(255,255,255,.12);transform:translateY(-2px)}' +
    '.rs-foot__w b{color:#fff;font-size:17px;font-weight:800;line-height:1.25}.rs-foot__w span{font-size:14.5px;line-height:1.5}.rs-foot__w i{font-style:normal;margin-top:auto;padding-top:4px;color:#b8e08a;font-weight:700;font-size:14px}' +
    '@media(max-width:991px){.rs-foot__why{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.rs-foot__why{grid-template-columns:1fr;gap:10px}}' +
    '.rs-pg-hub{display:flex;flex-wrap:wrap;gap:10px;margin:6px 0 0}' +
    '.rs-pg-sign{display:flex;align-items:center;gap:16px;margin:8px 0 0;padding:18px 20px;border-radius:var(--rs-r);border:1px solid var(--rs-line);background:linear-gradient(135deg,#fff,#f6faf1);box-shadow:var(--rs-shadow)}' +
    '.rs-pg-sign img{width:72px;height:72px;border-radius:50%;object-fit:cover;flex:0 0 72px;border:3px solid var(--rs-l)}' +
    '.rs-pg-sign p{margin:0!important}.rs-pg-sign b{display:block;color:var(--rs-g);font-size:17px}.rs-pg-sign span{display:block;margin-top:2px;color:var(--rs-muted);font-size:15px;font-weight:400;line-height:1.5}' +
    '@media(max-width:600px){.rs-pg-sign{align-items:flex-start;gap:12px;padding:16px}.rs-pg-sign img{width:56px;height:56px;flex-basis:56px}}';
  /* vyhledávání (26. 10. 2026): pole přes celou šířku okna (max 760 px), zaoblené, zelené zvýraznění, větší písmo; našeptávač tmavší text (senioři) */
  var CSS_SEARCH = '.search-window .search-form{max-width:760px;margin:0 auto!important;justify-content:center}' +
    '.search-window .search-form fieldset{display:flex!important;align-items:center;gap:10px;width:100%!important;position:relative}' +
    '.search-window .search-form .search-input{flex:1 1 auto!important;width:auto!important;min-width:0!important;height:58px!important;border:2px solid var(--rs-line)!important;border-radius:var(--rs-pill)!important;padding:0 24px!important;font-size:18px!important;background:#fff!important;box-shadow:var(--rs-shadow)!important;outline:none!important}' +
    '.search-window .search-form .search-input:focus{border-color:var(--rs-l)!important;box-shadow:0 0 0 4px rgba(134,187,65,.22)!important}' +
    '.search-window .search-form .btn-arrow-right{flex:0 0 58px!important;width:58px!important;height:58px!important;min-width:0!important;border-radius:50%!important;margin:0!important}' +
    '.search-window .name,.search-window .p .name,.search-window h3.name{text-transform:none!important}' +
    '@media(max-width:600px){.search-window .search-form .search-input{height:52px!important;font-size:17px!important;padding:0 18px!important}.search-window .search-form .btn-arrow-right{flex-basis:52px!important;width:52px!important;height:52px!important}}' +
    '.search-window .search-whisperer{border-radius:16px!important;border:1px solid var(--rs-line)!important;box-shadow:var(--rs-shadow-hover)!important;overflow:hidden}' +
    '.search-window .search-whisperer a,.search-window .search-whisperer .p-name{color:var(--rs-g)!important;font-size:15px!important}';
  function css() { if (document.getElementById('rs-web2-css')) return; /* vkládat i když jsou styly v hlavičce (web-global.css): pořadí kaskády – doplňky Shoptetu (sticky header, dlaždice) načítají CSS až v <body> a jinak by naše pravidla přebily */ var s = document.createElement('style'); s.id = 'rs-web2-css'; s.textContent = CSS + CSS_MOB + CSS_REC + CSS_TB + CSS_UI + CSS_SEARCH + CSS_NAV + CSS_K + CSS_404 + CSS_ZZ; document.head.appendChild(s); }

  /* 25. 11. 2026 (Michael): vánoční lišta „Doručení do Vánoc“ pod kontaktní lištou, všude kromě objednávky.
     Do 20. 12. 23:59 (pak Michael v neděli pošle objednávky dodavatelům, ti odešlou 21. 12., PPL/DPD doručí do Vánoc).
     Po datu se sama skryje. Ikona SVG (emoji jen v textu, ne jako ikona). */
  function xmasBar() {
    if (document.querySelector('.rs-xmas') || document.body.classList.contains('ordering-process') && !document.body.classList.contains('in-kosik')) return;
    var now = new Date(), end = new Date('2026-12-20T23:59:59+01:00'), start = new Date('2026-11-25T00:00:00+01:00');
    if (/[?&]rsxmas=1/.test(location.search)) now = start; /* náhled */
    if (now < start || now > end) return;
    var tb = document.querySelector('.rs-topbar'); if (!tb) return;
    if (!document.getElementById('rs-xmas-css')) { var st = document.createElement('style'); st.id = 'rs-xmas-css'; st.textContent =
      '.rs-xmas{background:#fbf3e4;color:#3d2a12;border-bottom:1px solid #ecdcbc;font-size:14px;line-height:1.35}' +
      '.rs-xmas__in{max-width:1400px;margin:0 auto;padding:7px 16px;display:flex;align-items:center;justify-content:center;gap:9px;text-align:center}' +
      '.rs-xmas svg{width:18px;height:18px;flex:0 0 18px;fill:none;stroke:#b4382a;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
      '.rs-xmas b{color:#8c2a1f}.rs-xmas a{color:#3d2a12!important;font-weight:700;text-decoration:underline!important;text-underline-offset:2px;white-space:nowrap}' +
      '.rs-xmas__dot{flex:0 0 10px;width:10px;height:10px;border-radius:50%;background:#35c126;box-shadow:0 0 0 0 rgba(53,193,38,.55),0 0 8px rgba(53,193,38,.9);animation:rsXd 1.8s ease-out infinite}@keyframes rsXd{0%{box-shadow:0 0 0 0 rgba(53,193,38,.55),0 0 8px rgba(53,193,38,.9)}70%,100%{box-shadow:0 0 0 9px rgba(53,193,38,0),0 0 8px rgba(53,193,38,.9)}}@media(prefers-reduced-motion:reduce){.rs-xmas__dot{animation:none}}' +
      '@media(max-width:600px){.rs-xmas{font-size:13px}.rs-xmas__in{padding:6px 12px;gap:7px}.rs-xmas .rs-xmas__more,.rs-xmas .rs-xmas__d{display:none}}';
      document.head.appendChild(st); }
    var d = document.createElement('div'); d.className = 'rs-xmas'; d.setAttribute('role', 'note');
    d.innerHTML = '<div class="rs-xmas__in"><i class="rs-xmas__dot" aria-hidden="true"></i><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>' +
      '<span><b>Doručení do Vánoc:</b> <span class="rs-xmas__d">zboží skladem </span>objednejte do <b><span class="rs-xmas__d">neděle </span>20.&nbsp;12.</b><span class="rs-xmas__more"> – odešleme v pondělí 21.&nbsp;12. přes PPL nebo DPD</span></span></div>';
    tb.parentNode.insertBefore(d, tb.nextSibling);
  }
  function topbar() {
    var h = document.getElementById('header'); if (!h || document.querySelector('.rs-topbar')) return;
    var d = document.createElement('div'); d.className = 'rs-topbar'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Kontakt');
    /* desktop (27. 10.): kontakt je v hlavičce → v liště informační stránky (jako x-trenink); mobil beze změny */
    d.innerHTML = '<div class="rs-topbar__in"><nav class="rs-topbar__nav" aria-label="Informace"><a href="/o-nas/">O nás</a><a href="/hodnoceni-obchodu/">Hodnocení obchodu</a><a href="/doprava/">Doprava a platba</a><a href="/instalace-sekacek/">Instalace a servis</a><a href="/kontakty/">Kontakty</a></nav>' +
      '<span class="rs-topbar__claim">Robotické sekačky, vysavače a bazénové vysavače – poradíme, nainstalujeme, zprovozníme</span>' +
      /* mobil (30. 10.): stejný kontakt jako v hlavičce na počítači – bílý pruh, fotka, telefon i e-mail klikací */
      '<span class="rs-topbar__m"><a href="/o-nas/" class="rs-topbar__mi"><img src="' + FOTO + '" alt="Michael Boháček" width="40" height="40"></a><span><small>Poradí vám Michael</small><a href="tel:' + TEL + '"><b>' + TELT + '</b></a><small>' + HOURS + '</small><a class="rs-topbar__mm" href="mailto:' + MAIL + '">' + MAIL + '</a></span></span>' +
      '<span class="rs-topbar__links"><span class="rs-topbar__who" title="Poradí vám Michael Boháček"><img src="' + FOTO + '" alt="Michael Boháček" width="26" height="26"><span class="rs-topbar__wt">Poradí vám Michael</span></span><a href="tel:' + TEL + '">' + ICON.tel + '<span>' + TELT + '</span><small class="rs-topbar__hrs">' + HOURS + '</small></a>' +
      '<a class="rs-topbar__mail" href="mailto:' + MAIL + '" aria-label="E-mail ' + MAIL + '">' + ICON.mail + '<span>' + MAIL + '</span></a>' +
      '<a class="rs-topbar__kontakt" href="/kontakty/">Kontakty</a></span></div>';
    if (getComputedStyle(h).position === 'fixed') {
      /* mobil: hlavička je fixní → lišta pod ní */
      var pad = parseFloat(getComputedStyle(h.parentNode).paddingTop) || 0;
      d.style.marginTop = Math.max(0, h.offsetHeight - pad) + 'px';
      h.parentNode.insertBefore(d, h.nextSibling);
      /* výška hlavičky se po načtení stylů mění → přepočítat, aby lišta nezajela pod hlavičku */
      /* 31. 10. (Michael: fotka karuselu zajížděla pod hlavičku): dřív se přepočítávalo jen při scrollY < 5 – když byla
         stránka už posunutá (obnovení pozice v Safari, rychlý scroll), zůstalo odsazení z doby před vložením zelené lišty.
         Teď podle výšky nesbalené hlavičky, bez ohledu na scroll, a při každé změně její výšky (ResizeObserver). */
      var fix = function () { if (h.classList.contains('rs-scrolled')) return; var need = Math.max(0, h.offsetHeight - (parseFloat(getComputedStyle(h.parentNode).paddingTop) || 0)); if (Math.abs((parseFloat(d.style.marginTop) || 0) - need) > 1) d.style.marginTop = need + 'px'; };
      if (window.ResizeObserver) new ResizeObserver(fix).observe(h);
      fix(); setTimeout(fix, 600); window.addEventListener('load', function () { fix(); setTimeout(fix, 1200); });
    } else h.parentNode.insertBefore(d, h);
    document.documentElement.classList.add('rs-tb-on');
  }

  /* filtry: na desktopu rozbalit, na mobilu nechat sbalené */
  function filtersOpen() {
    if (!window.matchMedia('(min-width: 992px)').matches) return;
    var hidden = [].some.call(document.querySelectorAll('#filters .filter-section-parametric, #filters .filter-section-manufacturer'), function (s) { return s.offsetHeight === 0; });
    var b = document.querySelector('#filters .filter-section-button .toggle-filters');
    if (!hidden || !b || b.offsetParent === null) return;
    if ((+b.dataset.rsTries || 0) > 6) return;
    b.dataset.rsTries = (+b.dataset.rsTries || 0) + 1; b.click();
    /* Shoptet si obsluhu tlačítka váže až po načtení – když klik ještě nezabral, zkusit znovu */
    setTimeout(filtersOpen, 600);
  }

  /* 31. 10. 22:20 (Michael): na telefonu po „Otevřít filtr“ jen pár filtrů – posuvníky (rs-has-range), cena a Skladem
     zůstávají rozbalené, ostatní parametry a značky pod tlačítkem „Zobrazit všechny filtry“. Když je v schovaném filtru
     něco zaškrtnuté, zobrazí se rovnou všechny. Desktop beze změny. Zápis do DOM jen při chybějícím tlačítku (žádná smyčka observeru). */
  function filtersMobile() {
    var f = document.getElementById('filters'); if (!f) return;
    /* posuvníky (vč. ceny) na mobilu rovnou rozbalené – sekce jsou jinak sbalené akordeony (třída filter-open) */
    if (window.matchMedia('(max-width: 767px)').matches) [].forEach.call(f.querySelectorAll('.rs-has-range, .slider-wrapper'), function (s) { if (!s.dataset.rsAutoOpen) { s.dataset.rsAutoOpen = 1; s.classList.add('filter-open'); } });
    var extra = [].filter.call(f.querySelectorAll('.filter-section-parametric, .filter-section-manufacturer'), function (s) { return !s.classList.contains('rs-has-range'); });
    if (extra.length < 2) return;
    extra.forEach(function (s) { s.classList.add('rs-fx'); });
    if (extra.some(function (s) { return s.querySelector('input:checked'); })) f.classList.add('rs-fx-all');
    if (f.querySelector('.rs-fx-btn')) return;
    var lbl = function () { return f.classList.contains('rs-fx-all') ? 'Méně filtrů ↑' : 'Zobrazit všechny filtry (' + extra.length + ') ↓'; };
    var b = document.createElement('button'); b.type = 'button'; b.className = 'rs-fx-btn'; b.textContent = lbl();
    b.addEventListener('click', function () { f.classList.toggle('rs-fx-all'); b.textContent = lbl(); });
    var cnt = f.querySelector('.filter-section-count'); if (cnt && cnt.parentNode) cnt.parentNode.insertBefore(b, cnt); else f.appendChild(b);
  }
  /* posuvník pro parametr s číselnými hodnotami (≥ 4 hodnoty) */
  var NUM = /^\d+(?:[.,]\d+)?$/;
  function unitOf(title) { var m = title.match(/\sv\s(.+)$/); return m ? m[1].replace('m2', 'm²') : ''; }
  function fmt(n) { return String(n).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function sliders() {
    [].forEach.call(document.querySelectorAll('#filters .filter-section-parametric'), function (sec) {
      if (sec.querySelector('.rs-range')) return;
      var inputs = [].slice.call(sec.querySelectorAll('input[type=checkbox][data-filter-id]'));
      if (inputs.length < 4 || !inputs.every(function (i) { return NUM.test(i.value.trim()); })) return;
      var fid = inputs[0].getAttribute('data-filter-id'), code = inputs[0].getAttribute('data-filter-code') || 'pv';
      var items = inputs.map(function (i) {
        var m = (i.id || '').match(/(\d+)$/); return { v: parseFloat(i.value.replace(',', '.')), id: m ? m[1] : null, on: i.checked };
      }).filter(function (x) { return x.id; }).sort(function (a, b) { return a.v - b.v; });
      if (items.length < 4) return;
      var title = (sec.querySelector('h4 span') || sec.querySelector('h4') || {}).textContent || '';
      var unit = unitOf(title.trim());
      var on = items.map(function (x, k) { return x.on ? k : -1; }).filter(function (k) { return k >= 0; });
      var lo = on.length ? on[0] : 0, hi = on.length ? on[on.length - 1] : items.length - 1, max = items.length - 1;
      var fs = sec.querySelector('fieldset') || sec; fs.classList.add('rs-range-src');
      var box = document.createElement('div'); box.className = 'rs-range'; sec.classList.add('rs-has-range');
      box.innerHTML = '<div class="rs-range__vals"><span class="a"></span><span class="b"></span></div><div class="rs-range__box"><div class="rs-range__track"></div><div class="rs-range__fill"></div>' +
        '<input type="range" min="0" max="' + max + '" step="1" value="' + lo + '" aria-label="' + title + ' od"><input type="range" min="0" max="' + max + '" step="1" value="' + hi + '" aria-label="' + title + ' do"></div>' +
        '<div class="rs-range__hint">Posuňte jezdce' + (on.length ? '<button type="button" class="rs-range__reset">zrušit</button>' : '') + '</div>';
      fs.parentNode.insertBefore(box, fs);
      [].forEach.call(sec.querySelectorAll('a,button,span'), function (el) { if (!el.closest('.rs-range') && /Zobrazit všechny|Skrýt/.test(el.textContent) && el.children.length < 2) (el.closest('div:not(.filter-section)') || el).classList.add('rs-range-more'); });
      var r = box.querySelectorAll('input'), a = box.querySelector('.a'), bb = box.querySelector('.b'), fill = box.querySelector('.rs-range__fill');
      function draw() {
        var x = +r[0].value, y = +r[1].value; if (x > y) { var t = x; x = y; y = t; }
        a.textContent = fmt(items[x].v) + (unit ? ' ' + unit : ''); bb.textContent = fmt(items[y].v) + (unit ? ' ' + unit : '');
        fill.style.left = (x / max * 100) + '%'; fill.style.width = ((y - x) / max * 100) + '%'; return [x, y];
      }
      function go(ids) {
        var u = new URL(location.href); u.searchParams.delete(code + fid); u.searchParams.delete('page');
        if (ids) u.searchParams.set(code + fid, ids);
        location.href = u.toString().replace(/%2C/g, ',');
      }
      function apply() {
        var s = draw(); if (s[0] === 0 && s[1] === max) { if (on.length) go(null); return; }
        go(items.slice(s[0], s[1] + 1).map(function (x) { return x.id; }).join(','));
      }
      [].forEach.call(r, function (el) { el.addEventListener('input', draw); el.addEventListener('change', apply); });
      var rs = box.querySelector('.rs-range__reset'); if (rs) rs.addEventListener('click', function () { go(null); });
      draw();
    });
  }

  /* patička: vlastní rozložení. Odkazy „Informace pro vás“ se berou z původní patičky Shoptetu,
     takže úprava článků v adminu se projeví i tady. */
  var PAY = 'https://cdn.myshoptet.com/usr/www.robotisekacky.cz/user/documents/upload/';
  var ODST = 'odstoupeni';   /* kotva formuláře odstoupení na stránce reklamací */
  var SOC = {
    facebook: '<svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3c-2.8 0-4 1.7-4 4.2V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24"><path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 3.6c2.7 0 3 0 4.1.1 2.7.1 4 1.4 4.1 4.1.1 1 .1 1.4.1 4.1s0 3-.1 4.1c-.1 2.7-1.4 4-4.1 4.1-1 .1-1.4.1-4.1.1s-3 0-4.1-.1c-2.7-.1-4-1.4-4.1-4.1C3.7 15 3.6 14.7 3.6 12s0-3 .1-4.1c.1-2.7 1.4-4 4.1-4.1 1-.1 1.4-.1 4.2-.1z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z"/></svg>'
  };
  function footer() {
    var f = document.getElementById('footer'); if (!f || f.querySelector('.rs-foot')) return;
    var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var arts = [].map.call(f.querySelectorAll('.custom-footer__articles a'), function (a) { return [a.textContent.trim(), a.getAttribute('href')]; });
    var poradime = /jak-vybrat|blog|kontakty|hodnoceni|caste-dotazy/;
    var nakup = arts.filter(function (x) { return !poradime.test(x[1]); });
    var rady = arts.filter(function (x) { return poradime.test(x[1]); });
    /* nové informační stránky (18. 10.), pokud je Shoptet v patičce ještě nemá */
    [['Doprava', '/doprava/'], ['O nás', '/o-nas/']].forEach(function (x) { if (!arts.some(function (a) { return a[1].indexOf(x[1]) > -1; })) nakup.unshift(x); });
    /* stránka Časté dotazy (8. 11.) – do „Poradíme vám“ jako první */
    if (!arts.some(function (a) { return a[1].indexOf('/caste-dotazy/') > -1; })) rady.unshift(['Časté dotazy', '/caste-dotazy/']);
    /* odstoupení od smlouvy online (§ 1830a OZ, od 1. 1. 2027): vlastní odkaz hned nad odkazem na stránku reklamací, vede rovnou na formulář */
    var rkI = -1; nakup.forEach(function (x, i) { if (rkI < 0 && /reklamace/.test(x[1])) rkI = i; });
    if (rkI > -1) nakup.splice(rkI, 0, ['Odstoupit od smlouvy', nakup[rkI][1].split('#')[0] + '#' + ODST, 'rs-foot__odst']);
    var li = function (x) { return '<li><a' + (x[2] ? ' class="' + x[2] + '"' : '') + ' href="' + esc(x[1]) + '">' + esc(x[0]) + '</a></li>'; };
    var socs = [].map.call(f.querySelectorAll('.custom-footer__contact a[href*="facebook"],.custom-footer__contact a[href*="instagram"],.custom-footer__contact a[href*="youtube"]'), function (a) {
      var k = /facebook/.test(a.href) ? 'facebook' : /instagram/.test(a.href) ? 'instagram' : 'youtube';
      return '<a class="rs-foot__soc" href="' + esc(a.href) + '" target="_blank" rel="noopener" aria-label="' + k + '">' + SOC[k] + '</a>';
    }).join('');
    var logo = (f.querySelector('.custom-footer__banner9 img') || {}).src || '';
    var isHome = document.body.classList.contains('in-index');
    var box = document.createElement('div'); box.className = 'rs-foot';
    box.innerHTML = (isHome ? '' :
      '<div class="rs-foot__help"><img src="' + FOTO + '" alt="Michael Boháček" loading="lazy" width="72" height="72"><div><b>Potřebujete poradit s výběrem?</b><p>Zavolejte nebo napište – poradíme podle vaší zahrady, bytu nebo bazénu. Michael Boháček, majitel</p></div>' +
      '<div class="rs-foot__btns"><a class="rs-foot__btn rs-foot__btn--p" href="tel:' + TEL + '">' + ICON.tel + TELT + '</a><a class="rs-foot__btn rs-foot__btn--s" href="mailto:' + MAIL + '">' + ICON.mail + 'Napsat e-mail</a></div></div>') +
      /* „Proč u nás“ – čtyři důvody s proklikem na vysvětlení (Višňák: x-training.cz „Čtyřikrát proč“; 26. 10. 2026) */
      '<div class="rs-foot__why" aria-label="Proč nakoupit u nás">' +
      '<a class="rs-foot__w" href="/instalace-sekacek/"><b>Instalujeme sami</b><span>Robota přivezeme, nainstalujeme a ukážeme vám, jak ho ovládat.</span><i>Jak instalace probíhá →</i></a>' +
      '<a class="rs-foot__w" href="/o-nas/"><b>Poradí vám technik</b><span>Na telefonu je Michael, který roboty sám instaluje a opravuje.</span><i>Kdo jsme →</i></a>' +
      '<a class="rs-foot__w" href="/jak-vybrat-robotickou-sekacku/"><b>Vybereme podle zahrady</b><span>Pošlete fotku a řekneme, který robot se k vám hodí – i když to bude levnější model.</span><i>Jak vybrat robota →</i></a>' +
      '<a class="rs-foot__w" href="/zimni-servis-a-cisteni-robota/"><b>Postaráme se i po nákupu</b><span>Zimní servis, nové nože, oprava drátu i pomoc s aplikací.</span><i>Servis a údržba →</i></a>' +
      '</div>' +
      '<div class="rs-foot__cols">' +
      '<div><a class="rs-foot__logo" href="/">' + (logo ? '<img src="' + esc(logo) + '" alt="Robotí Sekačky" loading="lazy">' : '') + '</a>' +
      '<p class="rs-foot__about">Robotické sekačky, robotické vysavače a bazénové vysavače s instalací, zprovozněním a servisem. Roboty známe, sami je instalujeme a poradíme.</p>' +
      '<a class="rs-foot__heu" href="/hodnoceni-obchodu/"><img src="https://cdn.myshoptet.com/usr/www.robotisekacky.cz/user/banners/logo-overeno--gold.svg?69c559fe" alt="Ověřeno zákazníky – Heureka" width="58" height="58" loading="lazy"><span><b class="rs-foot__stars">★★★★★ <i>5,0 z 5</i></b><span class="rs-foot__cnt">400 ověřených hodnocení</span></span></a>' +
      '<div class="rs-foot__socs">' + socs + '</div></div>' +
      '<div><p class="rs-foot__h">Naše služby</p><ul>' +
      '<li><a href="/instalace-sekacek/">Instalace robotických sekaček</a></li>' +
      '<li><a href="/zprovozneni-robotickeho-vysavace/">Zprovoznění robotického vysavače</a></li>' +
      '<li><a href="/predvedeni-bazenovych-vysavacu/">Předvedení bazénových vysavačů</a></li>' +
      '<li><a href="/zimni-servis-a-cisteni-robota/">Zimní servis a čištění robota</a></li></ul></div>' +
      '<div><p class="rs-foot__h">Vše o nákupu</p><ul>' + nakup.map(li).join('') + '</ul></div>' +
      '<div><p class="rs-foot__h">Poradíme vám</p><ul class="rs-foot__contact">' + rady.map(li).join('') +
      '<li class="ic"><a href="tel:' + TEL + '">' + ICON.tel + TELT + '</a></li><li class="ic"><a href="mailto:' + MAIL + '">' + ICON.mail + MAIL + '</a></li></ul></div>' +
      '</div>' +
      '<div class="rs-foot__pay"><b>Platby:</b>' +
      '<span class="rs-foot__logos"><img src="' + PAY + 'mceclip2.png" alt="Visa" loading="lazy"><img class="mc" src="' + PAY + 'mceclip1.png" alt="Mastercard" loading="lazy">' +
      '<img class="ap" src="' + PAY + 'mceclip5.png" alt="Apple Pay" loading="lazy"><img class="gp" src="' + PAY + 'mceclip6.png" alt="Google Pay" loading="lazy"></span>' +
      '<span class="t">Převod na účet / QR kód</span><span class="t">Splátky a nákup na třetiny</span><span class="t">Platba u vás doma při instalaci</span>' +
      '<a href="/platby/" style="text-decoration:underline!important">Více o platbách</a><p class="rs-cw rs-cw--foot">Pozor! Půjčit si peníze stojí peníze.</p></div>';
    try { fetch('https://raw.githubusercontent.com/Zirk0n/robotisekacky-widgety/main/data/recenze.json').then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.celkem) return; var c = box.querySelector('.rs-foot__cnt'), i = box.querySelector('.rs-foot__stars i');
      if (c) c.textContent = d.celkem + ' ověřených hodnocení'; if (i && d.prumer) i.textContent = String(d.prumer).replace('.', ',') + ' z 5';
    }).catch(function () {}); } catch (e) {}
    var bottom = f.querySelector('.footer-bottom');
    f.insertBefore(box, bottom || null);
  }


  /* menu: obrázky podkategorií (data-image ze Shoptetu) + patička nabídky s kontaktem */
  /* počet hodnocení v pásku výhod (text banneru v Shoptetu má pevné „310+ recenzí“) → aktuální číslo z recenze.json */
  function benefitCount() {
    var items = [].filter.call(document.querySelectorAll('.benefitBanner__item'), function (i) { return /recenz|hodnocen/i.test(i.textContent) && !i.dataset.rsCnt; });
    if (!items.length) return;
    items.forEach(function (i) { i.dataset.rsCnt = 1; });
    try { fetch('https://raw.githubusercontent.com/Zirk0n/robotisekacky-widgety/main/data/recenze.json').then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.celkem) return;
      items.forEach(function (it) {
        var w = document.createTreeWalker(it, NodeFilter.SHOW_TEXT), n;
        while ((n = w.nextNode())) { if (/\d[\d\s]*\+?\s*(recenz|hodnocen)/i.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/\d[\d\s]*\+?(\s*)(recenz\S*|hodnocen\S*)/i, d.celkem + '$1hodnocení'); }
      });
    }).catch(function () {}); } catch (e) {}
  }
  /* vyprodané a ukončené produkty na konec výpisu (Michael 17. 10. 2026) – v rámci načtené stránky výpisu;
     jen při výchozím řazení (bez ?order= v adrese), aby se nerozbilo řazení podle ceny nebo abecedy */
  // texty kategorií (rs-cat-*): rozbalovací karty a karusel recenzí – dřív inline <script> v každém popisu kategorie,
  // od 18. 10. jen tady (CDN, cache). Příznaky data-ready zabrání dvojímu spuštění, dokud inline kopie ještě existuje.
  function catBlocks() {
    // bazénové kategorie mají vlastní modrý vzhled a jiný karusel (rs-cat-review-*) → jednotné zelené styly se na ně nepoužijí
    if (document.querySelector('.rs-cat-theme-blue, .rs-cat-theme-pool, .rs-cat-review-track')) {
      document.body.classList.add('rs-cat-blue');
      // modrý (bazénový) vzhled textů z CDN – načte se jen na těchto stránkách (18. 10.: dřív 25 kB inline v každém popisu)
      if (document.querySelector('.rs-cat-review-track') && !document.getElementById('rs-cat-blue-css')) {
        var CB = 'https://cdn.jsdelivr.net/gh/Zirk0n/robotisekacky-widgety@main/cat-modre-v1';
        var lk = document.createElement('link'); lk.id = 'rs-cat-blue-css'; lk.rel = 'stylesheet'; lk.href = CB + '.css'; document.head.appendChild(lk);
        if (!document.querySelector('.rs-cat-reviews--carousel[data-rs-js]')) { var sj = document.createElement('script'); sj.src = CB + '.js'; sj.defer = true; if (/^https?:/.test(sj.src) && sj.src.indexOf(location.host) < 0) sj.crossOrigin = 'anonymous'; document.head.appendChild(sj); [].forEach.call(document.querySelectorAll('.rs-cat-reviews--carousel'), function (x) { x.setAttribute('data-rs-js', '1'); }); }
      }
      return;
    }
    [].forEach.call(document.querySelectorAll('.rs-cat-topitem'), function (card) {
      if (card.dataset.ready === '1') return; card.dataset.ready = '1'; card.setAttribute('tabindex', '0');
      var toggle = function (e) { if (e && e.target && e.target.tagName === 'A') return; card.classList.toggle('is-open'); };
      card.addEventListener('click', toggle);
      card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(e); } });
    });
    [].forEach.call(document.querySelectorAll('.rs-cat-reviews'), function (box) {
      if (box.dataset.reviewReady === '1') return; box.dataset.reviewReady = '1';
      var track = box.querySelector('.rs-review-track'), cards = [].slice.call(box.querySelectorAll('.rs-review-card')), dots = box.querySelector('.rs-review-dots');
      if (!track || !cards.length) return;
      var i = 0, timer = null;
      function per() { return window.innerWidth < 768 ? 1 : (window.innerWidth < 992 ? 2 : 3); }
      function max() { return Math.max(0, cards.length - per()); }
      function buildDots() { if (!dots) return; dots.innerHTML = ''; for (var d = 0; d <= max(); d++) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Recenze ' + (d + 1)); b.className = 'rs-review-dot' + (d === i ? ' is-active' : ''); (function (n) { b.addEventListener('click', function () { go(n, true); }); })(d); dots.appendChild(b); } }
      function render() { if (i > max()) i = max(); track.style.transform = 'translateX(' + (-(cards[i] ? cards[i].offsetLeft : 0)) + 'px)'; if (dots) [].forEach.call(dots.children, function (dot, n) { dot.classList.toggle('is-active', n === i); }); }
      function go(n, manual) { i = (n < 0 ? max() : (n > max() ? 0 : n)); render(); if (manual) restart(); }
      function restart() { if (timer) clearInterval(timer); timer = setInterval(function () { go(i + 1, false); }, 5200); }
      var pv = box.querySelector('[data-rs-review-prev]'), nx = box.querySelector('[data-rs-review-next]');
      if (pv) pv.addEventListener('click', function () { go(i - 1, true); }); if (nx) nx.addEventListener('click', function () { go(i + 1, true); });
      window.addEventListener('resize', function () { buildDots(); render(); });
      buildDots(); render(); restart();
    });
    var cnt = [].filter.call(document.querySelectorAll('[data-rs-review-count]'), function (e) { return !e.dataset.rsDone; });
    if (cnt.length) { cnt.forEach(function (e) { e.dataset.rsDone = 1; }); try { fetch('https://raw.githubusercontent.com/Zirk0n/robotisekacky-widgety/main/data/recenze.json').then(function (r) { return r.json(); }).then(function (d) { if (d && d.celkem) cnt.forEach(function (e) { e.textContent = String(d.celkem); }); }).catch(function () {}); } catch (e) {} }
  }
  // košík (18. 10., Michael: zvýšit upsell, ale nezabrat celou obrazovku): související produkty se rozbalí samy
  // jako jeden vodorovný pás karet; nedostupné na konec. Jen při max. 3 položkách v košíku.
  function cartRelated() {
    var rows = document.querySelectorAll('.cart-table tr.related');
    if (!rows.length || document.querySelectorAll('.cart-table tr.removeable').length > 3) return;
    [].forEach.call(rows, function (tr) {
      if (tr.classList.contains('rs-rel')) return;
      var td = tr.querySelector('td'); if (!td) return;
      var items = [].slice.call(td.querySelectorAll('.cart-related-product')); if (!items.length) return;
      var strip = document.createElement('div'); strip.className = 'rs-rel-strip';
      items.forEach(function (it) { if (/nedostupn|ukončen/i.test((it.querySelector('.cart-related-availability') || {}).textContent || '')) it.classList.add('rs-rel-na'); });
      items.sort(function (a, b) { return a.classList.contains('rs-rel-na') - b.classList.contains('rs-rel-na'); }).forEach(function (it) { strip.appendChild(it); });
      td.innerHTML = '<p class="rs-rel-h">K tomuto produktu se hodí</p>'; td.appendChild(strip);
      tr.classList.add('rs-rel', 'visible'); tr.style.display = 'table-row';
    });
  }
  // krok 3 objednávky: krátké vysvětlení nad odhlášením dotazníků (zaškrtnutí dál možné, jen víc kontextu)
  // stránka Reklamace (bloky rk-*): styl z CDN místo inline <style> v obsahu stránky (18. 10. 2026)
  function pageCss() {
    if (document.querySelector('.rk-hero, .rk-sec') && !document.getElementById('rs-rk-css')) {
      var lk = document.createElement('link'); lk.id = 'rs-rk-css'; lk.rel = 'stylesheet';
      lk.href = 'https://cdn.jsdelivr.net/gh/Zirk0n/robotisekacky-widgety@main/reklamace-v1.css'; document.head.appendChild(lk);
    }
  }
  function checkoutNotes() {
    var first = document.getElementById('consentszboziConsent') || document.getElementById('consentsheurekaConsent');
    if (!first || document.querySelector('.rs-optout-note')) return;
    var g = first.closest('.form-group') || first.parentElement;
    var n = document.createElement('p'); n.className = 'rs-optout-note';
    n.innerHTML = '<b>Krátký dotazník po nákupu</b> – vaše hodnocení pomáhá dalším zákazníkům s výběrem a nám se zlepšovat. Pokud ho dostávat nechcete, zaškrtněte:';
    g.parentNode.insertBefore(n, g);
  }
  function soldOutLast() {
    if (/[?&]order=/.test(location.search)) return;
    var list = document.querySelector('#products'); if (!list) return;
    var items = [].slice.call(list.querySelectorAll(':scope > .product'));
    var out = items.filter(function (it) { var a = it.querySelector('.availability, .p-availability'); return a && /nedostupn|ukončen/i.test(a.textContent); });
    if (!out.length || out.length === items.length) return;
    var lastIn = items.filter(function (it) { return out.indexOf(it) < 0; }).pop();
    if (out.every(function (it) { return items.indexOf(it) > items.indexOf(lastIn); })) return; /* už jsou na konci */
    out.forEach(function (it) { list.appendChild(it); });
  }
  /* blok „Nejprodávanější“ nad výpisem nemá smysl, když má kategorie jen pár produktů */
  function topProducts() {
    var w = document.querySelector('.products-top-wrapper'); if (!w) return;
    var n = document.querySelectorAll('#products .product').length; if (n && n < 5) w.style.display = 'none';
  }
  function sealRating() {
    var a = document.querySelector('#header .heureka-header-seal'); if (!a || a.querySelector('.rs-seal')) return;
    var t = document.createElement('span'); t.className = 'rs-seal'; t.innerHTML = '<b>5,0 <i>★★★★★</i></b><span>400 hodnocení</span>'; a.appendChild(t); try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    try { fetch('https://raw.githubusercontent.com/Zirk0n/robotisekacky-widgety/main/data/recenze.json').then(function (r) { return r.json(); }).then(function (d) {
      if (d && d.celkem) { t.querySelector('span').textContent = d.celkem + ' hodnocení'; if (d.prumer) t.querySelector('b').firstChild.nodeValue = String(d.prumer).replace('.', ',') + ' '; }
    }).catch(function () {}); } catch (e) {}
  }
  var QUICK = [
    ['/roboticke-bezdratove-sekacky/', [['Do svahu (AWD od 65 %)', '?pv40=663,672,730,2264,2258'], ['Velká zahrada 1 500 m²+', '?pv28=124,2148,2163,2252,136,2166,2169'], ['Do 1 000 m²', '?pv28=2142,154,2181,2130,2178'], ['Stromy a budovy (LiDAR/kamera)', '?pv34=2245,2136']]],
    ['/roboticke-vysavace/', [['Na zvířecí chlupy', '?pv186=636'], ['I vytírá', '?pv201=516&pv228=459'], ['Bez vysypávání', '?pv180=465'], ['Pod nízký nábytek', '?pv195=2643,2769,612,2563,2658']]],
    ['/bazenove-vysavace/', [['Zapuštěný bazén', '?pv913=2338'], ['Nadzemní bazén', '?pv913=2347'], ['Vodní linka', '?pv346=991'], ['Listí na hladině', '?pv907=2302']]]
  ];
  function megaMenu() {
    [].forEach.call(document.querySelectorAll('#navigation .menu-level-1>li.ext'), function (li) {
      var ul = li.querySelector(':scope>.menu-level-2'); if (!ul || ul.classList.contains('rs-mega')) return;
      ul.classList.add('rs-mega');
      [].forEach.call(ul.querySelectorAll(':scope>li>a'), function (a) {
        if (a.querySelector('.rs-mega__img')) return; var src = a.getAttribute('data-image');
        var w = document.createElement('span'); w.className = 'rs-mega__img';
        if (!src) return; w.innerHTML = '<img src="' + src + '" alt="" loading="lazy">';
        a.insertBefore(w, a.firstChild);
      });
      /* 31. 10.: v širší mega nabídce se dlouhé názvy značek lámaly do 4 řádků – „Mammotion bezdrátové robotické sekačky“ → „Mammotion“ (plný název v title) */
      [].forEach.call(ul.querySelectorAll(':scope>li>a'), function (a) {
        if (a.dataset.rsShort) return; a.dataset.rsShort = 1;
        var full = (a.textContent || '').replace(/\s+/g, ' ').trim(), sh = full.replace(/\s+(bezdrátové|robotické)(\s+(robotické|bezdrátové))?(\s+(sekačky|vysavače))?$/i, '');
        if (!sh || sh === full || sh.length < 3) return;
        var tw = document.createTreeWalker(a, NodeFilter.SHOW_TEXT), n;
        while ((n = tw.nextNode())) { if (n.textContent.replace(/\s+/g, ' ').trim() === full) { n.textContent = sh; a.title = full; break; } }
      });
      var top = li.querySelector(':scope>a');
      /* rychlé odkazy „Podle potřeby“ do filtrů (Michael 17. 10. 2026) – ID hodnot viz playbooky/webove-stranky/bannery-a-homepage.md */
      var href = top ? top.getAttribute('href') || '' : '';
      var q = QUICK.filter(function (x) { return href.indexOf(x[0]) > -1; })[0];
      /* 30. 10. (Michael): v menu nejdřív problémy zákazníka, až potom značky – stejně jako rozcestník v kategorii */
      var nt = null; Object.keys(NEEDS).forEach(function (k) { if (href.indexOf(NEEDS[k].base) > -1) nt = k; });
      if (!nt && /sekack/.test(href)) nt = 'sekacka';
      if (nt && !ul.querySelector('.rs-mega__needs')) {
        var ni = document.createElement('li'); ni.className = 'rs-mega__needs';
        ni.innerHTML = '<b>Podle toho, co potřebujete</b><div>' + NEEDS[nt].items.map(function (n, ix) {
          var u = Object.keys(n.p).length ? needsUrl(nt, [ix]) : (n.a ? n.a[0] : NEEDS[nt].base);
          return '<a href="' + u + '"><span class="rs-mega__ni"><svg viewBox="0 0 24 24" aria-hidden="true">' + NI[n.i] + '</svg></span>' + n.t + '</a>'; }).join('') + '</div>';
        ul.insertBefore(ni, ul.firstChild);
        var bl = document.createElement('li'); bl.className = 'rs-mega__brands'; bl.innerHTML = '<b>Podle značky</b>'; ni.insertAdjacentElement('afterend', bl);
        q = null; /* starý řádek „Podle potřeby“ nahrazen */
      }
      if (q) {
        var qi = document.createElement('li'); qi.className = 'rs-mega__quick';
        qi.innerHTML = '<b>Podle potřeby</b>' + q[1].map(function (c) { return '<a href="' + q[0] + c[1] + '">' + c[0] + '</a>'; }).join('');
        ul.appendChild(qi);
      }
      /* 31. 10. (Michael: „v menu máme dvakrát robotické sekačky“): nadřazená kategorie Robotické sekačky (706) je z menu
         schovaná CSS, její Příslušenství se přesouvá sem mezi značky bezdrátových sekaček */
      if (/roboticke-bezdratove-sekacky/.test(href) && !ul.querySelector('.rs-mega__acc')) {
        var ai = document.createElement('li'); ai.className = 'rs-mega__acc';
        ai.innerHTML = '<a href="/prislusenstvi/"><span class="rs-mega__img"><svg viewBox="0 0 24 24" aria-hidden="true" style="width:20px;height:20px;fill:none;stroke:#1b3f20;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round">' + NI.wrench + '</svg></span>Příslušenství k sekačkám</a>';
        ul.appendChild(ai);
      }
      /* průvodce výběrem sekačky jako hlavní rozcestník (Michael 18. 10. 2026) */
      if (/sekack/.test(href) && !ul.querySelector('.rs-mega__guide')) {
        var gi = document.createElement('li'); gi.className = 'rs-mega__guide';
        gi.innerHTML = '<a href="/jak-vybrat-robotickou-sekacku/"><b>Nevíte, kterou vybrat?</b><span>Průvodce výběrem robotické sekačky podle vaší zahrady →</span></a>';
        ul.appendChild(gi);
      }
      var f = document.createElement('li'); f.className = 'rs-mega__foot';
      f.innerHTML = '<a href="' + (top ? top.getAttribute('href') : '/') + '">Zobrazit vše →</a><span>Nevíte si rady? <a href="tel:' + TEL + '">' + TELT + '</a></span>';
      ul.appendChild(f);
    });
    /* panel „Více“ udržet celý na obrazovce (posunout doprava, když by přetekl vlevo) */
    var helper = document.querySelector('#header .menu-helper');
    if (helper && !helper.dataset.rsFit) {
      helper.dataset.rsFit = 1;
      var fit = function () { var ul = helper.querySelector(':scope>ul'); if (!ul) return;
        /* informační stránky na konec panelu Více (Michael 18. 10.); Shoptet panel přestavuje, proto vkládat při otevření */
        if (!ul.querySelector('.rs-vice-info')) { var ii = document.createElement('li'); ii.className = 'rs-vice-info'; ii.innerHTML = '<span class="rs-vice-info__h">Nakupování u nás</span><a href="/o-nas/">O nás</a><a href="/doprava/">Doprava</a><a href="/platby/">Platby</a><a href="/reklamace-a-vraceni-zbozi/">Reklamace a vrácení</a><a href="/kontakty/">Kontakty</a>'; ul.appendChild(ii); }
        ul.style.setProperty('right', '0px', 'important'); requestAnimationFrame(function () { var r = ul.getBoundingClientRect(); if (r.width && r.left < 16) ul.style.setProperty('right', Math.round(r.left - 16) + 'px', 'important'); }); };
      helper.addEventListener('mouseenter', fit); helper.addEventListener('focusin', fit);
    }
    var nav = document.getElementById('navigation');
    if (nav && !nav.querySelector('.rs-navcontact')) {
      var c = document.createElement('div'); c.className = 'rs-navcontact';
      c.innerHTML = '<b><img src="' + FOTO + '" alt="Michael Boháček" width="36" height="36" class="rs-navcontact__foto">Poradíme s výběrem</b><a href="tel:' + TEL + '">' + ICON.tel + TELT + '</a><a href="mailto:' + MAIL + '">' + ICON.mail + MAIL + '</a><a href="/kontakty/">Kontakty →</a>';
      (nav.querySelector('.navigation-in') || nav).appendChild(c);
    }
    /* 31. 10. (Michael: „menu na telefonu je nekonzistentní, ať je to jedna lišta“): kontakt je v hlavičce jako tlačítko
       s fotkou (bílý pruh pod hlavičkou zmizel), v otevřeném menu nahoře stejný kontakt jako v hlavičce na počítači,
       hlavní kategorie stejně jako na počítači, ostatní sortiment zvlášť, dole informační stránky jako v liště na počítači */
    var nb = document.querySelector('#header .navigation-buttons');
    if (nb && !nb.querySelector('.rs-mcall')) {
      var mc = document.createElement('a'); mc.className = 'rs-mcall'; mc.href = 'tel:' + TEL; mc.setAttribute('aria-label', 'Zavolat Michaelovi ' + TELT + ' (' + HOURS + ')');
      mc.innerHTML = '<img src="' + FOTO + '" alt="" width="36" height="36"><span class="rs-mcall__ic">' + ICON.tel + '</span>';
      var cart = nb.querySelector('[data-target=cart]'); nb.insertBefore(mc, cart || null);
    }
    /* 8. 11. (Michael): na telefonu pořadí Heureka → fotka → lupa → košík (lupa hned vedle košíku) */
    var mobOrder = function () { var mcEl = nb && nb.querySelector('.rs-mcall'), srch = nb && nb.querySelector('[data-target=search]'), seal = nb && nb.querySelector('.heureka-header-seal');
      if (!mcEl || !srch || srch.parentNode !== nb) return; if (mcEl.nextElementSibling !== srch) nb.insertBefore(mcEl, srch);
      if (seal && seal.parentNode === nb && (mcEl.compareDocumentPosition(seal) & Node.DOCUMENT_POSITION_FOLLOWING)) nb.insertBefore(seal, mcEl); };
    mobOrder(); [800, 2500, 5000].forEach(function (t) { setTimeout(mobOrder, t); });
    /* 31. 10. večer (Michael): nad mobilní hlavičku zelená kontaktní lišta jako na počítači; při scrollu se schová */
    var hh = document.getElementById('header');
    if (hh && !hh.querySelector('.rs-mtop')) {
      var mt = document.createElement('div'); mt.className = 'rs-mtop';
      mt.innerHTML = '<a href="tel:' + TEL + '">' + ICON.tel + '<b>' + TELT + '</b><span>' + HOURS + '</span></a><a href="mailto:' + MAIL + '" class="rs-mtop__m">' + ICON.mail + '<b>' + MAIL + '</b></a><nav class="rs-mtop__nav" aria-label="Informace"><a href="/o-nas/">O nás</a><a href="/hodnoceni-obchodu/">Hodnocení</a><a href="/doprava/">Doprava</a><a href="/kontakty/" class="rs-mtop__k">Kontakty</a></nav>';
      hh.insertBefore(mt, hh.firstChild);
    }
    var nin = nav && (nav.querySelector('.navigation-in') || nav);
    if (nin && !nin.dataset.rsMob) {
      nin.dataset.rsMob = 1;
      var cc = nin.querySelector('.rs-navcontact'); if (cc) { cc.querySelector('b').insertAdjacentHTML('beforeend', '<small>' + HOURS + '</small>'); nin.insertBefore(cc, nin.firstChild); }
      var lis = [].slice.call(nin.querySelectorAll('.menu-level-1>li'));
      if (lis.length > 5) { lis.slice(5).forEach(function (li) { li.classList.add('rs-mnav-sec'); }); var hd = document.createElement('li'); hd.className = 'rs-mnav-h'; hd.textContent = 'Další sortiment'; lis[5].parentNode.insertBefore(hd, lis[5]); }
      var inf = document.createElement('div'); inf.className = 'rs-mnav-info';
      inf.innerHTML = '<a href="/o-nas/">O nás</a><a href="/hodnoceni-obchodu/">Hodnocení obchodu</a><a href="/doprava/">Doprava a platba</a><a href="/instalace-sekacek/">Instalace a servis</a><a href="/reklamace-a-vraceni-zbozi/">Reklamace</a><a href="/kontakty/">Kontakty</a>';
      nin.appendChild(inf);
      /* na počítači jsou vložené prvky skryté, ale Shoptet už menu rozdělil → přepočítat „Více“ */
      setTimeout(function () { try { shoptet.menu.splitMenu(); } catch (e) {} }, 50);
    }
    var h = document.getElementById('header');
    if (h && !h.dataset.rsScroll) { h.dataset.rsScroll = 1; var on = function () { h.classList.toggle('rs-scrolled', window.scrollY > 40); }; window.addEventListener('scroll', on, { passive: true }); on(); }
  }

  /* ===== vlastní náhrada funkcí, které dřív dělal skript agentury (odpojen 19. 10. 2026) – psáno od nuly ===== */
  /* filtry: nadpis Dostupnost, „Zobrazit všechny“ u dlouhých seznamů, sbalování sekcí na mobilu */
  function filtersExtra() {
    var box = document.getElementById('filters'); if (!box) return;
    [].forEach.call(box.querySelectorAll('.filter-section'), function (sec) {
      if (sec.classList.contains('filter-section-button')) return;
      if (!sec.querySelector(':scope>h4') && sec.querySelector('form[action*="StockFilter"]')) {
        var h = document.createElement('h4'); h.innerHTML = '<span>Dostupnost</span>'; sec.insertBefore(h, sec.firstChild);
      }
      /* Navigace u vysavačů: hodnoty senzorů (gyroskop, enkodér…) nejsou typ navigace – nezobrazovat, typ navigace zůstává (LiDAR, kamera, vSLAM) */
      var ht = ((sec.querySelector(':scope>h4') || {}).textContent || '').trim();
      if (/^Navigace\b/.test(ht)) [].forEach.call(sec.querySelectorAll('label.filter-label'), function (l) { if (/Fix-Distances|Gyroskop|E-compass|Encoder|proti pádu/i.test(l.textContent) && l.parentNode) l.parentNode.style.display = 'none'; });
      if (sec.classList.contains('rs-has-range') || sec.classList.contains('has-parametric-slider') || sec.querySelector(':scope>.more-filters')) return;
      var form = sec.querySelector(':scope>form'); if (!form) return;
      var n = form.querySelectorAll('input[type=checkbox]').length;
      if (n > 7 && (form.scrollHeight > 250 || form.offsetParent === null)) {
        var m = document.createElement('div'); m.className = 'more-filters'; m.setAttribute('role', 'button'); m.tabIndex = 0;
        m.innerHTML = '<div>Zobrazit všechny</div><span> ' + n + '</span>'; form.parentNode.insertBefore(m, form.nextSibling);
      }
    });
  }
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest) return;
    var more = t.closest('#filters .more-filters');
    if (more) { more.parentNode.classList.add('filter-showall'); return; }
    if (!window.matchMedia('(max-width: 767px)').matches || t.closest('.show-tooltip')) return;
    var h = t.closest('#filters .filter-section>h4, #filters .slider-wrapper>h4');
    if (h) h.parentNode.classList.toggle('filter-open');
  });

  /* detail produktu: parametry do vlastní záložky „Parametry“ hned za Popis */
  function paramTab() {
    var tabs = document.getElementById('p-detail-tabs'), tc = document.getElementById('tab-content');
    if (!tabs || !tc || document.getElementById('parameters')) return;
    var w = document.querySelector('.p-param-block .detail-parameters-wrapper') || document.querySelector('.detail-parameters-wrapper');
    if (!w || !w.querySelector('tr')) return;
    var pane = document.createElement('div'); pane.id = 'parameters'; pane.className = 'tab-pane fade'; pane.setAttribute('role', 'tabpanel');
    pane.innerHTML = '<h2>Parametry</h2>'; pane.appendChild(w);
    var d = document.getElementById('description');
    if (d && d.parentNode === tc) tc.insertBefore(pane, d.nextSibling); else tc.appendChild(pane);
    var li = document.createElement('li'); li.className = 'shp-tab param'; li.setAttribute('role', 'none'); li.setAttribute('data-width', '123');
    li.innerHTML = '<a href="#parameters" class="shp-tab-link" role="tab" data-toggle="tab">Parametry</a>';
    var first = tabs.querySelector('.shp-tab'); tabs.insertBefore(li, first ? first.nextSibling : tabs.firstChild);
  }

  /* titulka: uvítací blok mezi skupiny produktů, karusel u dalších skupin (Novinky…) */
  function homeBlocks() {
    var tc = document.querySelector('.homepage-tabs-wrapper .tab-content'); if (!tc) return;
    var wel = document.querySelector('.welcome-wrapper');
    if (wel && wel.parentNode !== tc) { var p3 = document.getElementById('homepageProducts3'); if (p3 && p3.parentNode === tc) tc.insertBefore(wel, p3); else tc.appendChild(wel); }
    [].forEach.call(tc.querySelectorAll('.tab-pane:not(:first-child) .products-block'), function (blk) {
      if (blk.classList.contains('rs-car') || blk.querySelectorAll(':scope>.product').length < 4) return;
      blk.classList.add('rs-car');
      var w = document.createElement('div'); w.className = 'rs-car-w'; blk.parentNode.insertBefore(w, blk); w.appendChild(blk);
      var btn = {};
      ['prev', 'next'].forEach(function (d) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'rs-car__btn rs-car__' + d; b.setAttribute('aria-label', d === 'prev' ? 'Předchozí produkty' : 'Další produkty');
        b.addEventListener('click', function () { var c = blk.querySelector(':scope>.product'); var step = c ? c.getBoundingClientRect().width : blk.clientWidth; blk.scrollBy({ left: d === 'prev' ? -step : step, behavior: 'smooth' }); });
        w.appendChild(b); btn[d] = b;
      });
      function upd() { var max = blk.scrollWidth - blk.clientWidth - 2; btn.prev.disabled = blk.scrollLeft <= 2; btn.next.disabled = blk.scrollLeft >= max; }
      blk.addEventListener('scroll', function () { clearTimeout(blk.rsT); blk.rsT = setTimeout(upd, 80); }, { passive: true });
      window.addEventListener('resize', upd); upd(); setTimeout(upd, 1500);
    });
  }

  /* STRUKTUROVANÁ DATA (8. 11. 2026, pravidla: playbooky/webove-stranky/strukturovana-data.md)
     Shoptet sám dává: Product+Offer+shipping (microdata), BreadcrumbList, WebSite+SearchAction, Article, Organization (minimální).
     My doplňujeme: FAQPage ze všech typů FAQ bloků, VideoObject k YouTube videím, rozšířenou Organization (OnlineStore)
     s adresou, kontaktem a pravidly vrácení (platí pro všechny produkty). Nic nevymýšlet – jen údaje viditelné na webu. */
  function ldAdd(id, obj) { if (document.getElementById(id)) return; var s = document.createElement('script'); s.type = 'application/ld+json'; s.id = id; s.textContent = JSON.stringify(obj); document.head.appendChild(s); }
  /* platné JSON-LD daného typu už na stránce je? (rozbité – např. useknutý popis – se nepočítá) */
  function ldHas(type) { return [].some.call(document.querySelectorAll('script[type="application/ld+json"]'), function (x) { if (x.textContent.indexOf(type) < 0) return false; try { JSON.parse(x.textContent); return true; } catch (e) { return false; } }); }
  function faqSchema() {
    if (document.getElementById('rs-faq-ld') || ldHas('FAQPage')) return;
    var txt = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }, q = [];
    /* naše stránky a průvodci (details/summary) + FAQ v textech kategorií */
    [].forEach.call(document.querySelectorAll('.rs-pg-faq details, .rs-cat-faq details, .rs-faq details'), function (d) { var a = d.cloneNode(true), s = a.querySelector('summary'); var n = txt(s); if (s) s.remove(); q.push([n, txt(a)]); });
    /* FAQ v popisu produktu a služeb (šablona v2: .faq-item > .faq-question + .faq-answer) */
    [].forEach.call(document.querySelectorAll('.faq-item'), function (d) { q.push([txt(d.querySelector('.faq-question')), txt(d.querySelector('.faq-answer'))]); });
    var seen = {}; q = q.filter(function (x) { if (!x[0] || !x[1] || seen[x[0]]) return false; seen[x[0]] = 1; return true; });
    if (!q.length) return;
    ldAdd('rs-faq-ld', { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: q.map(function (x) { return { '@type': 'Question', name: x[0], acceptedAnswer: { '@type': 'Answer', text: x[1] } }; }) });
  }
  /* VideoObject k vloženým YouTube videím; metadata (název, datum nahrání, délka) z videa.json na CDN – stahuje se jen na stránkách s videem.
     Datum nahrání Google vyžaduje, proto video bez metadat přeskočíme. Aktualizace: nastroje/web/sd-videa.py */
  function videoSchema() {
    if (document.getElementById('rs-video-ld')) return;
    var ids = [];
    [].forEach.call(document.querySelectorAll('iframe[src*="youtube"], iframe[data-src*="youtube"]'), function (f) { var m = (f.getAttribute('src') || f.getAttribute('data-src') || '').match(/embed\/([A-Za-z0-9_-]{11})/); if (m && ids.indexOf(m[1]) < 0) ids.push(m[1]); });
    if (!ids.length) return;
    fetch('https://cdn.jsdelivr.net/gh/Zirk0n/robotisekacky-widgety@main/sd/videa.json').then(function (r) { return r.json(); }).then(function (meta) {
      var v = ids.map(function (id) { var x = meta[id]; if (!x || !x.up) return null;
        return { '@type': 'VideoObject', name: x.name, description: x.desc || x.name, thumbnailUrl: ['https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'], uploadDate: x.up, duration: x.dur || undefined, embedUrl: 'https://www.youtube.com/embed/' + id, contentUrl: 'https://www.youtube.com/watch?v=' + id }; }).filter(Boolean);
      if (v.length) ldAdd('rs-video-ld', { '@context': 'https://schema.org', '@graph': v });
    }).catch(function () {});
  }
  /* obchod jako celek: údaje z obchodních podmínek a kontaktů (provozovatel, místo podnikání, IČO/DIČ, vrácení do 14 dnů na náklady zákazníka) */
  function orgSchema() {
    var logo = document.querySelector('img[src*="/user/logos/"]');
    ldAdd('rs-org-ld', { '@context': 'https://schema.org', '@type': 'OnlineStore', '@id': 'https://www.robotisekacky.cz/#obchod',
      name: 'Robotí Sekačky', alternateName: 'Robotisekacky.cz', url: 'https://www.robotisekacky.cz/',
      logo: logo ? logo.src : undefined, image: FOTO,
      description: 'Specializovaný e-shop s robotickými sekačkami, robotickými vysavači a bazénovými vysavači. Instalace, zprovoznění a servis u zákazníka.',
      telephone: '+420792325839', email: 'info@robotisekacky.cz', vatID: 'CZ9801034705', taxID: '17981042', foundingDate: '2023',
      legalName: 'Michael Boháček', address: { '@type': 'PostalAddress', streetAddress: 'Vysoké Studnice 74', postalCode: '588 21', addressLocality: 'Vysoké Studnice', addressCountry: 'CZ' },
      founder: { '@type': 'Person', name: 'Michael Boháček', jobTitle: 'majitel, technik', image: FOTO, url: 'https://www.robotisekacky.cz/o-nas/' },
      areaServed: { '@type': 'Country', name: 'Česká republika' },
      contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: '+420792325839', email: 'info@robotisekacky.cz', availableLanguage: 'cs' },
      sameAs: ['https://www.facebook.com/robotisekacky/', 'https://www.instagram.com/robotisekacky.cz/'],
      hasMerchantReturnPolicy: { '@type': 'MerchantReturnPolicy', applicableCountry: 'CZ', returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow', merchantReturnDays: 14,
        returnMethod: ['https://schema.org/ReturnByMail', 'https://schema.org/ReturnInStore'], returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility', merchantReturnLink: 'https://www.robotisekacky.cz/reklamace-a-vraceni-zbozi/' } });
  }

  /* lišta výhod (ESHOP BOOSTER: výhody na každé vstupní stránce, proklikávací) – kategorie + produkty bez widget-prodej (20. 10.) */
  function usps() {
    var b = document.body, isCat = b.classList.contains('type-category'), isDet = b.classList.contains('type-detail');
    if ((!isCat && !isDet) || document.querySelector('.rs-usps')) return;
    var crumbs = [].map.call(document.querySelectorAll('.breadcrumbs a, [class*="breadcrumb"] a'), function (a) { return (a.getAttribute('href') || '') + ' ' + a.textContent; }).join(' ') + ' ' + location.pathname;
    if (/instalace|predveden|zprovozn|servis|darkov/i.test(location.pathname)) return;
    var seg = /bazen/i.test(crumbs) ? 'bazen' : /vysava/i.test(crumbs) ? 'vysavac' : /sekac/i.test(crumbs) ? 'sekacka' : 'obecne';
    /* 8. 11. (Michael): bazénové produkty – nákupní box modře jako zbytek bazénové stránky */
    if (isDet && seg === 'bazen') document.documentElement.classList.add('rs-pool');
    var svc = { vysavac: ['house', 'Zprovozníme u vás doma', 'Wi-Fi, mapu a plán úklidu nastavíme za vás', '/zprovozneni-robotickeho-vysavace/'],
      sekacka: ['wrench', 'Instalace po celé ČR', 'Mapu, hranice i plán sekání nastavíme za vás', '/instalace-sekacek/'],
      bazen: ['pool', 'Poradíme podle bazénu', 'Vybrané modely předvedeme v Praze a okolí', '/predvedeni-bazenovych-vysavacu/'],
      obecne: ['wrench', 'Instalace a servis', 'Roboty nainstalujeme, zprovozníme i opravíme', '/instalace-sekacek/'] }[seg];
    var items = [svc, ['chat', 'Poradí vám Michael', 'Majitel, který roboty sám instaluje a opravuje', '/o-nas/'],
      ['star', 'Heureka 5,0', 'Certifikát Ověřeno zákazníky', '/hodnoceni-obchodu/'],
      ['truck', 'Doprava zdarma od 3\u00a0000\u00a0Kč', 'S instalací robota přivezeme sami', '/doprava/']];
    var d = document.createElement('div'); d.className = 'rs-usps rs-usps--' + seg; d.setAttribute('aria-label', 'Proč nakoupit u nás');
    d.innerHTML = items.map(function (x) { return '<a href="' + x[3] + '"><i aria-hidden="true" class="rs-ico"><svg viewBox="0 0 24 24">' + (NI[x[0]] || '') + '</svg></i><span><b>' + x[1] + '</b><small>' + x[2] + '</small></span></a>'; }).join('');
    var ok = false;
    if (isCat) { /* 16. 11. varianta K: výhody pod výpisem (Kvasnička bod 2) */ var lc = document.body.classList.contains('rs-k') && (document.querySelector('.category-content-wrapper .listingControls') || document.getElementById('products'));
      if (lc) { d.classList.add('rs-usps--dole'); lc.insertAdjacentElement('afterend', d); ok = true; } else { var h = document.querySelector('.category-title, #content h1'); if (h) { h.insertAdjacentElement('afterend', d); ok = true; } } }
    else { /* produkt: komponenty widget-prodej (stejné jako šablona vysavačů v2); typ podle drobečkové navigace */
      setTimeout(function () {
        if (window.__rsProdej || document.querySelector('script[src*="widget-prodej.js"]')) return;
        var cr = [].map.call(document.querySelectorAll('.breadcrumbs a, [class*="breadcrumb"] a'), function (a) { return a.textContent; }).join(' / ') + ' ' + ((document.querySelector('h1') || {}).textContent || '');
        if (/příslušenství|náhradní|nože|baterie|instalace|servis|zprovozn|předveden|obhlídk|oprava|dárkov|poukaz|zavlažov|reproduktor/i.test(cr)) return;
        window.__rsProdejType = seg === 'bazen' ? 'bazen' : seg === 'vysavac' ? 'vysavac' : seg === 'sekacka' ? 'sekacka' : '';
        if (!window.__rsProdejType) return;
        var sc = document.createElement('script'); sc.src = 'https://cdn.jsdelivr.net/gh/Zirk0n/robotisekacky-widgety@main/widget-prodej.js'; sc.defer = true; sc.crossOrigin = 'anonymous'; document.head.appendChild(sc);
      }, 1500);
      return; }
    if (ok) fill();
    function fill() { try { fetch('https://raw.githubusercontent.com/Zirk0n/robotisekacky-widgety/main/data/recenze.json').then(function (r) { return r.json(); }).then(function (j) { if (j && j.celkem) [].forEach.call(document.querySelectorAll('[data-rs-usp-cnt]'), function (e) { e.textContent = String(j.celkem); }); }).catch(function () {}); } catch (e) {} }
  }

  /* Leadhub vkládá upoutávku pop-upu dynamicky (třídy s hashem, inline styly) → označit ji třídou rs-lh a držet pod hlavičkou */
  function leadhubTeaser() {
    var root = document.documentElement, h = document.getElementById('header');
    var pos = function () { var b = h ? h.getBoundingClientRect().bottom : 0, tb = document.querySelector('.rs-topbar'); if (tb && tb.offsetHeight) b = Math.max(b, tb.getBoundingClientRect().bottom); root.style.setProperty('--rs-hb', Math.max(8, Math.round(b)) + 'px'); };
    pos(); window.addEventListener('scroll', pos, { passive: true }); window.addEventListener('resize', pos);
    var tag = function () { [].forEach.call(document.querySelectorAll('.LEAD_GENERATION:not(.rs-lh)'), function (el) { if (/tipy|e-mailem/i.test(el.textContent || '') && el.children.length <= 4 && !el.querySelector('input')) { el.classList.add('rs-lh'); try { listaCas('lh'); } catch (e) {} } }); };
    /* 31. 10.: throttle místo debounce – při neustálých změnách DOM (kategorie) se debounce nikdy nespustil a lišta zůstala v tmavém vzhledu Leadhubu */
    tag(); var o = new MutationObserver(function () { if (o.t) return; o.t = setTimeout(function () { o.t = 0; tag(); }, 200); }); o.observe(document.body, { childList: true, subtree: true });
  }

  /* dostupnost: Shoptet barví štítky světlými barvami z administrace (kontrast pod 4,5:1) → tmavší odstín stejné barvy */
  function availColors() {
    var MAP = { 'rgb(0, 153, 1)': '#1d7a22', 'rgb(119, 187, 65)': '#2f6f1a', 'rgb(248, 161, 2)': '#a35c00' };
    [].forEach.call(document.querySelectorAll('.availability-label, .availability span, .availability-amount'), function (e) { if (e.dataset.rsAv) return; var c = getComputedStyle(e).color; if (MAP[c]) { e.style.setProperty('color', MAP[c], 'important'); e.dataset.rsAv = 1; } });
  }

  /* ===== Naposledy prohlížené produkty (Michael 20. 10. 2026) =====
     Produkt: uloží se název, obrázek a adresa (jen se souhlasem s personalizačními cookies, jen v prohlížeči návštěvníka).
     Statické stránky, Hodnocení, blog: nad patičkou box „Vraťte se k produktu…“ (název + obrázek, bez ceny).
     Článek bez historie: nejprodávanější modely SKLADEM podle tématu článku (značka + typ robota). Jinde bez historie nic. */
  var REC_KEY = 'rs_recent_v1';
  var REC_MAP = {
    sekacka: { _: '/roboticke-bezdratove-sekacky/', mova: '/mova/', dreame: '/dreame/', gardena: '/gardena-bezdratova/', mammotion: '/bezdratova-sekacka-luba/', luba: '/bezdratova-sekacka-luba/', yuka: '/bezdratova-sekacka-luba/', roborock: '/roborock-2/', segway: '/segway-navimow/', navimow: '/segway-navimow/', ecovacs: '/ecovacs/', goat: '/ecovacs/' },
    vysavac: { _: '/roboticke-vysavace/', ecovacs: '/ecovacs-2/', deebot: '/ecovacs-2/', roborock: '/roborock/', dreame: '/dreame-2/', irobot: '/irobot/', roomba: '/irobot/', hobot: '/hobot/' },
    bazen: { _: '/bazenove-vysavace/', ecovacs: '/ecovacs-4/', ultramarine: '/ecovacs-4/', aiper: '/aiper/', scuba: '/aiper/', mammotion: '/mammotion-2/', spino: '/mammotion-2/' }
  };
  var REC_BRAND = { mova: 'MOVA', dreame: 'Dreame', gardena: 'Gardena', mammotion: 'Mammotion', luba: 'Mammotion', yuka: 'Mammotion', roborock: 'Roborock', segway: 'Segway Navimow', navimow: 'Segway Navimow', ecovacs: 'Ecovacs', goat: 'Ecovacs', deebot: 'Ecovacs', irobot: 'iRobot', roomba: 'iRobot', hobot: 'Hobot', ultramarine: 'Ecovacs', aiper: 'Aiper', scuba: 'Aiper', spino: 'Mammotion' };
  var REC_TYPE = { sekacka: 'robotické sekačky', vysavac: 'robotické vysavače', bazen: 'bazénové vysavače' };
  function recConsent() { try { var c = window.shoptet && shoptet.config; if (c && !c.cookiesConsentIsActive) return true; return !!(shoptet.consent && shoptet.consent.isAccepted((c && c.cookiesConsentOptPersonalisation) || 'personalisation')); } catch (e) { return false; } }
  function recRead() { try { return JSON.parse(localStorage.getItem(REC_KEY) || '[]') || []; } catch (e) { return []; } }
  function recSave() {
    var b = document.body; if (!b.classList.contains('type-detail') || !recConsent()) return;
    var h = document.querySelector('h1'); if (!h) return; var hc = h.cloneNode(true); [].forEach.call(hc.querySelectorAll('.product-appendix'), function (x) { x.remove(); });
    var n = hc.textContent.replace(/\s+/g, ' ').trim().split(' + ')[0]; var og = document.querySelector('meta[property="og:image"]');
    if (!n || /zprovozn|instalace|servis|obhlídk|předveden|oprava|poukaz/i.test(n)) return;
    var it = { u: location.pathname, n: n, img: og ? og.content : '', t: Date.now() };
    var list = recRead().filter(function (x) { return x && x.u !== it.u; }); list.unshift(it);
    try { localStorage.setItem(REC_KEY, JSON.stringify(list.slice(0, 6))); } catch (e) {}
  }
  function recTopic() {
    var h1 = ((document.querySelector('h1') || {}).textContent || '').toLowerCase();
    var art = document.querySelector('.content .text, #content .text, .content-inner, #content'); var tx = ((art && art.innerText) || '').toLowerCase().slice(0, 20000);
    function cnt(re) { return ((h1.match(re) || []).length * 5) + (tx.match(re) || []).length; }
    var sc = { sekacka: cnt(/sekačk|sekack|trávník|goat|luba|navimow|sekání/g), bazen: cnt(/bazén|ultramarine|scuba|spino|beatbot/g), vysavac: cnt(/robotick\S* vysavač|vytírá|deebot|mop|saros|qrevo|roomba/g) };
    var type = Object.keys(sc).sort(function (a, b) { return sc[b] - sc[a]; })[0]; if (sc[type] < 3) return null;
    var best = null, bs = 0; Object.keys(REC_MAP[type]).forEach(function (k) { if (k === '_') return; var s = cnt(new RegExp(k, 'g')); if (s > bs) { bs = s; best = k; } });
    return { type: type, url: REC_MAP[type][best || '_'], brand: best ? REC_BRAND[best] : '' };
  }
  function recBox(title, sub, items, cta, kind) {
    var f = document.getElementById('footer'); if (!f || document.querySelector('.rs-recent')) return;
    var s = document.createElement('section'); s.className = 'rs-recent'; s.setAttribute('aria-label', title);
    s.innerHTML = '<div class="rs-recent__in"><h2 class="rs-recent__h"></h2><p class="rs-recent__sub"></p><div class="rs-recent__g"></div></div>';
    s.querySelector('.rs-recent__h').textContent = title; s.querySelector('.rs-recent__sub').innerHTML = sub;
    var g = s.querySelector('.rs-recent__g');
    items.forEach(function (x) { var a = document.createElement('a'); a.className = 'rs-recent__c'; a.href = x.u; a.innerHTML = (x.img ? '<img alt="" loading="lazy">' : '') + '<span class="rs-recent__t"><span class="rs-recent__n"></span><span class="rs-recent__go"></span></span>'; if (x.img) a.querySelector('img').src = x.img; a.querySelector('.rs-recent__n').textContent = x.n; a.querySelector('.rs-recent__go').textContent = cta; a.addEventListener('click', function () { try { (window.dataLayer = window.dataLayer || []).push({ event: 'rs_recent_click', rs_recent_type: kind }); } catch (e) {} }); g.appendChild(a); });
    f.parentNode.insertBefore(s, f);
    /* jiné widgety (recenze, Leadhub) se vkládají před patičku později → box posunout zpět na úplný konec obsahu */
    var last = function () { if (s.nextElementSibling !== f && f.parentNode) f.parentNode.insertBefore(s, f); };
    [800, 2500, 5000].forEach(function (t) { setTimeout(last, t); }); window.addEventListener('load', function () { setTimeout(last, 300); });
  }
  /* Panel košíku po najetí myší na ikonu košíku (inspirace deNatura, 8. 11. 2026). Jen zařízení s myší; klik dál vede do /kosik/.
     Prázdný košík: rozcestník kategorií a odkazy na rady. Plný: položky z dataLayer (Shoptet), fotky z /action/Cart/GetCartContent/. */
  function cartPop() {
    if (!window.matchMedia || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    var a = document.querySelector('#header a.cart-count, a.cart-count[data-testid="headerCart"]'); if (!a || a.dataset.rsPop) return; a.dataset.rsPop = '1';
    if (/\/(kosik|objednavka)/.test(location.pathname)) return;
    var pop = document.createElement('div'); pop.className = 'rs-cpop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Obsah košíku'); document.body.appendChild(pop);
    var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var kc = function (n) { return Math.round(n).toLocaleString('cs-CZ').replace(/ /g, ' ') + ' Kč'; };
    var imgs = {}, imgKey = '', tShow, tHide;
    var items = function () { var d = (window.dataLayer || []).filter(function (x) { return x && x.shoptet && x.shoptet.cart; }); return d.length ? d[d.length - 1].shoptet.cart : []; };
    function loadImgs(list, cb) {
      var key = list.map(function (x) { return x.guid; }).join(','); if (key === imgKey) return cb();
      fetch('/action/Cart/GetCartContent/?simple_ajax_cart=1', { headers: { 'X-Requested-With': 'XMLHttpRequest' }, credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (j) {
        var d = document.createElement('div'); d.innerHTML = (j.payload && j.payload.content) || '';
        [].forEach.call(d.querySelectorAll('.cart-widget-product'), function (p) { var im = p.querySelector('img'), ln = p.querySelector('a[href]'); imgs[p.getAttribute('data-micro-identifier')] = { src: im ? (im.getAttribute('data-src') || im.src) : '', href: ln ? ln.getAttribute('href') : '' }; });
        imgKey = key; cb();
      }).catch(cb);
    }
    function render() {
      var list = items();
      if (!list.length) {
        pop.innerHTML = '<p class="rs-cpop__h">Košík je zatím prázdný</p><p class="rs-cpop__t">Nevíte si rady s výběrem? Pošlete mi fotku zahrady, bytu nebo bazénu a doporučím model, který u vás bude fungovat.</p>' +
          '<div class="rs-cpop__cats"><a href="/roboticke-vysavace/">Robotické vysavače</a><a href="/roboticke-bezdratove-sekacky/">Robotické sekačky</a><a href="/bazenove-vysavace/">Bazénové vysavače</a><a href="/akce/">Akce a slevy</a></div>' +
          '<div class="rs-cpop__links"><a href="/caste-dotazy/">Časté dotazy</a><a href="/doprava/">Doprava a platba</a><a href="/jak-vybrat-robotickou-sekacku/">Jak vybrat sekačku</a></div>' +
          '<div class="rs-cpop__help"><img src="' + FOTO + '" alt="" width="40" height="40"><span>Poradí vám Michael<br><a href="tel:' + TEL + '">' + TELT + '</a> · 10–20 h</span></div>';
        return;
      }
      var n = 0, sum = 0; list.forEach(function (x) { n += +x.quantity || 0; sum += (+x.priceWithVat || 0) * (+x.quantity || 0); });
      var rows = list.slice(0, 3).map(function (x) { var im = imgs[x.guid] || {}, nm = String(x.name || '').split(/\s{2,}/)[0];
        return '<a class="rs-cpop__it" href="' + esc(im.href || '/kosik/') + '">' + (im.src ? '<img src="' + esc(im.src) + '" alt="" width="56" height="56">' : '<span class="rs-cpop__ph"></span>') +
          '<span><b>' + esc(nm) + '</b><small>' + (x.quantity > 1 ? x.quantity + ' × ' : '') + kc(x.priceWithVat) + '</small></span></a>'; }).join('');
      var more = list.length > 3 ? '<p class="rs-cpop__more">a další ' + (list.length - 3) + ' ' + (list.length - 3 === 1 ? 'položka' : 'položky') + '</p>' : '';
      pop.innerHTML = '<p class="rs-cpop__h">V košíku máte ' + n + ' ' + (n === 1 ? 'položku' : n < 5 ? 'položky' : 'položek') + '</p>' + rows + more +
        '<p class="rs-cpop__sum"><span>Celkem s DPH</span><b>' + kc(sum) + '</b></p><a class="rs-cpop__go" href="/kosik/">Přejít do košíku</a>';
    }
    function place() { var r = a.getBoundingClientRect(), w = pop.offsetWidth || 360; var left = Math.min(Math.max(12, r.left + r.width / 2 - w / 2), innerWidth - w - 12); pop.style.left = left + 'px'; pop.style.top = (r.bottom + 10) + 'px'; pop.style.setProperty('--rs-cpop-arrow', (r.left + r.width / 2 - left) + 'px'); }
    function show() { clearTimeout(tHide); tShow = setTimeout(function () { render(); place(); pop.classList.add('is-on'); var l = items(); if (l.length) loadImgs(l, function () { render(); place(); }); }, 120); }
    function hide() { clearTimeout(tShow); tHide = setTimeout(function () { pop.classList.remove('is-on'); }, 280); }
    [a, pop].forEach(function (el) { el.addEventListener('mouseenter', show); el.addEventListener('mouseleave', hide); });
    a.addEventListener('focus', show); a.addEventListener('blur', hide);
    addEventListener('scroll', function () { if (pop.classList.contains('is-on')) place(); }, { passive: true });
  }

  /* „Názor Michaela“ (8. 11. 2026): když popis produktu obsahuje <p class="rs-nazor">…</p>, text se přesune do boxu
     s fotkou pod galerií (.rs-advisor z widget-prodej.js) místo obecného „Nevíte, jestli se k vám hodí?“. Kontakty zůstanou.
     Bez .rs-nazor se nic nemění. Zdroj textu je u produktu v Shoptetu (editovatelné v adminu i přes n8n). */
  function michaelOpinion() {
    var src = document.querySelector('.rs-nazor'), box = document.querySelector('.rs-advisor'); if (!src || !box || box.classList.contains('rs-advisor--nazor')) return;
    var txt = src.textContent.replace(/\s+/g, ' ').trim(); if (txt.length < 20) return;
    var t = box.querySelector('.t'), s = box.querySelector('.s'); if (!t || !s) return;
    box.classList.add('rs-advisor--nazor'); t.textContent = 'Názor Michaela – pro koho se hodí';
    s.innerHTML = ''; var q = document.createElement('q'); q.textContent = txt; s.appendChild(q);
    var sig = document.createElement('span'); sig.className = 'rs-advisor__sig'; sig.textContent = 'Michael Boháček, majitel – roboty sám instaluje a opravuje'; s.appendChild(sig);
  }

  /* 24. 11. 2026 (Michael): lišta služeb pod kategorií podle tématu – na sekačkách nezobrazovat
     „Zprovozníme vysavač“, na vysavačích „Instalace a opravy sekaček“. Banner sám je globální (Shoptet benefitCategory). */
  function benefitCtx() {
    if (!document.body.classList.contains('type-category')) return;
    var crumbs = [].map.call(document.querySelectorAll('.breadcrumbs a, [class*="breadcrumb"] a'), function (a) { return (a.getAttribute('href') || '') + ' ' + a.textContent; }).join(' ') + ' ' + location.pathname + ' ' + ((document.querySelector('h1') || {}).textContent || '');
    var seg = /bazen/i.test(crumbs) ? 'bazen' : /vysava/i.test(crumbs) ? 'vysavac' : /sekac/i.test(crumbs) ? 'sekacka' : '';
    if (!seg) return;
    var hide = { sekacka: /zprovozneni-robotickeho-vysavace/, vysavac: /instalace-sekacek/, bazen: /zprovozneni-robotickeho-vysavace|instalace-sekacek/ }[seg];
    [].forEach.call(document.querySelectorAll('.benefitBanner__item'), function (it) { var a = it.querySelector('a[href]'); if (!a) return; var h = a.getAttribute('href');
      if (hide.test(h)) { it.style.setProperty('display', 'none', 'important'); return; }   /* important: na telefonu má položka display:flex!important a zůstávala vidět */
      /* 24. 11. (Michael): na vysavačích vede „Zprovozníme vysavač“ rovnou do kategorie služby Instalace robotických vysavačů */
      if (seg === 'vysavac' && /zprovozneni-robotickeho-vysavace/.test(h)) a.setAttribute('href', '/instalace-robotickych-vysavacu/'); });
  }
  /* 16. 12. 2026 (Míša, zákon o spotřebitelském úvěru): okno „Postup objednání a instalace“ v bloku instalací, který je vložený
     v popisech produktů, nezmiňuje splátky ani odloženou platbu (zmínka o úvěru bez povinného varování). Text v popisech se nemění, jen zobrazení. */
  function rswPlatba() {
    [].forEach.call(document.querySelectorAll('#rsw-modal-quick li'), function (li) {
      [].forEach.call(li.childNodes, function (n) { if (n.nodeType === 3 && /splátk|odložen/i.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/,\s*(splátky|odložená platba)/gi, ''); });
    });
  }
  function recentViewed() {
    recSave();
    var b = document.body.classList; if (!(b.contains('type-page') || b.contains('type-post') || b.contains('type-posts-listing') || b.contains('in-hodnoceni-obchodu'))) return;
    var SUB = 'Nejste si jistí výběrem? Zavolejte <a href="tel:+420792325839">+420 792 325 839</a> – poradíme.';
    var list = recConsent() ? recRead().filter(function (x) { return x && x.u && x.u !== location.pathname; }).slice(0, 3) : [];
    if (list.length) { recBox(list.length > 1 ? 'Vraťte se k produktům, které jste si prohlíželi' : 'Vraťte se k produktu, který jste si prohlíželi', SUB, list, 'Zpět na produkt →', 'recent'); return; }
    if (!b.contains('type-post')) return;
    var tp = recTopic(); if (!tp) return;
    function pick(url) { return fetch(url + '?order=bestseller').then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), seen = {}, out = [], box = d.getElementById('products'); if (!box) return out;
      [].forEach.call(box.querySelectorAll('.product'), function (c) {
        if (out.length >= 3) return; var a = c.querySelector('a.name') || c.querySelector('a[href]'); if (!a) return; var u = a.getAttribute('href'); if (!u || seen[u]) return; seen[u] = 1;
        var n = ((c.querySelector('[data-testid="productCardName"], .name') || {}).textContent || '').replace(/\s+/g, ' ').trim(); var av = ((c.querySelector('.availability') || {}).textContent || '').trim();
        var pr = parseInt(((c.querySelector('.price-final') || {}).textContent || '').replace(/[^\d]/g, ''), 10) || 0;
        if (!n || !/^Skladem/i.test(av) || pr < 4000 || /příslušenství|náhradní|nůž|nož|cívka|sada|sáčk|filtr|kartáč|válec|baterie|garáž|zprovozn|instalace|servis|předveden/i.test(n)) return;
        var im = c.querySelector('img'); out.push({ u: u, n: n.split(' + ')[0], img: im ? (im.getAttribute('data-src') || im.getAttribute('src')) : '' });
      });
      return out; }); }
    /* značka nemá nic skladem → nejprodávanější skladem z celého typu (bez značky v nadpisu) */
    var def = REC_MAP[tp.type]._;
    pick(tp.url).then(function (out) { if (out.length || tp.url === def) return { out: out, brand: tp.brand }; return pick(def).then(function (o) { return { out: o, brand: '' }; }); })
      .then(function (r) { if (r.out.length) recBox('Nejoblíbenější ' + REC_TYPE[tp.type] + (r.brand ? ' ' + r.brand : '') + ' skladem', SUB, r.out, 'Zobrazit detail →', 'topic'); }).catch(function () {});
  }

  /* 1. 11. (Michael): doplněk názvu je „typ + přínos“ („Robotický vysavač s oplachovaným válcem“). V kartách výpisu
     se úvodní typ zabalí do .rs-app-typ – na desktopu zůstává, na mobilu se skryje (v kategorii je typ zřejmý a úzká
     karta by ukázala jen „Robotický vysavač s…“). Nadpis v detailu (h1) se nemění. Zapisuje jen jednou na prvek. */
  var APP_TYP = /^(\s*)((?:Robotick[áý]|Bazénový|Ruční bazénový) (?:sekačka|vysavač))(,?\s+)(\S[\s\S]*)$/;
  function appTyp() {
    [].forEach.call(document.querySelectorAll('.product .product-appendix:not([data-rs-typ])'), function (ap) {
      ap.setAttribute('data-rs-typ', '');
      var t = ap.firstChild; if (!t || t.nodeType !== 3) return;
      var m = t.nodeValue.match(APP_TYP); if (!m) return;
      var s = document.createElement('span'); s.className = 'rs-app-typ'; s.textContent = m[2] + m[3];
      t.nodeValue = m[4].charAt(0).toUpperCase() + m[4].slice(1); ap.insertBefore(document.createTextNode(m[1]), t); ap.insertBefore(s, t);
    });
  }

  /* 1. 11. (Michael): blok „Nejprodávanější“ (Shoptet, šablona Step) je bez fotek – doplnit je.
     Zdroj fotky v pořadí: stejný produkt ve výpisu na stránce (už načtená) → mapa data/obrazky.json v repu widgetů
     (z feedu pro Heureku, denně GitHub Action obrazky.yml) → og:image z detailu produktu (jen u viditelných, max 3).
     Obrázky mají loading=lazy, takže skryté položky („Zobrazit více produktů“) se načtou až po rozbalení. */
  var IMG_URL = 'https://raw.githubusercontent.com/Zirk0n/robotisekacky-widgety/main/data/obrazky.json', IMG_PROM = null;
  function imgMap() { if (!IMG_PROM) { try { IMG_PROM = fetch(IMG_URL).then(function (r) { return r.json(); }).then(function (d) { return (d && d.obrazky) || {}; }).catch(function () { return {}; }); } catch (e) { IMG_PROM = Promise.resolve({}); } } return IMG_PROM; }
  /* 2. 11. (Michael): kategorie bez skutečných filtrů (jen cena, sklad, jedna značka) nemají levý sloupec – obsah přes celou šířku */
  function noSide() {
    var b = document.body; if (!b.classList.contains('type-category') || b.classList.contains('rs-noside')) return;
    var box = document.querySelector('.sidebar-left .box-filters'); if (!box) return;
    var real = [].filter.call(box.querySelectorAll('.filter-section'), function (s) {
      if (/filter-section-(boolean|button|count|price)/.test(s.className)) return false;
      if (/filter-section-manufactur/.test(s.className)) return s.querySelectorAll('input[type=checkbox]').length > 1;
      return true;
    });
    var cats = document.querySelectorAll('.sidebar-left .box-categories li, .sidebar-left .categories li').length;
    if (!real.length && !cats) b.classList.add('rs-noside');
  }
  /* 2. 11. (Michael): titulka má výpis článků, ale chyběl odkaz na celý blog → společné tlačítko .rs-btn--outline */
  function blogAll() {
    var w = document.querySelector('.in-index .homepage-blog-wrapper'); if (!w || document.querySelector('.rs-blog-all')) return;
    var d = document.createElement('div'); d.className = 'rs-blog-all';
    d.innerHTML = '<a class="rs-btn rs-btn--outline" href="/blog/">Všechny články na blogu →</a>';
    w.parentNode.insertBefore(d, w.nextSibling);
  }
  function topImgs() {
    var items = [].filter.call(document.querySelectorAll('.products-top .product'), function (pr) { return !pr.hasAttribute('data-rs-img'); });
    if (!items.length) return;
    items.forEach(function (pr) { pr.setAttribute('data-rs-img', ''); });
    var put = function (pr, src) {
      var p = pr.querySelector('.p'), a = pr.querySelector('a.name'); if (!p || !a || !src || p.querySelector('.rs-top-img')) return;
      var l = document.createElement('a'); l.className = 'rs-top-img'; l.href = a.getAttribute('href'); l.setAttribute('tabindex', '-1'); l.setAttribute('aria-hidden', 'true');
      var im = document.createElement('img'); im.loading = 'lazy'; im.decoding = 'async'; im.alt = ''; im.src = src; im.onerror = function () { l.remove(); p.classList.remove('rs-has-img'); };
      l.appendChild(im); p.insertBefore(l, p.firstChild); p.classList.add('rs-has-img');
    };
    imgMap().then(function (map) {
      var og = 0;
      items.forEach(function (pr) {
        var a = pr.querySelector('a.name'); if (!a) return; var h = a.getAttribute('href');
        var same = document.querySelector('.products-block:not(.products-top) a.image[href="' + h + '"] img, #products a.image[href="' + h + '"] img');
        var s = same && (same.getAttribute('data-src') || same.getAttribute('src'));
        if (s && !/^data:/.test(s)) return put(pr, s.trim());
        if (map[h]) return put(pr, map[h]);
        if (og < 3 && pr.offsetWidth) { og++; fetch(h).then(function (r) { return r.text(); }).then(function (t) { var m = t.match(/property="og:image" content="([^"]+)"/); if (m) put(pr, m[1].replace(/&amp;/g, '&')); }).catch(function () {}); }
      });
    });
  }

  /* Karta ve výpisu: přeškrtnutá původní cena přímo u aktuální ceny (EB audit 27. 10.); ve štítku na obrázku pak jen „−18 %“. */
  function cardPrices() {
    [].forEach.call(document.querySelectorAll('.product'), function (c) {
      if (c.classList.contains('rs-has-was')) return; var ps = c.querySelector('.flags-extra .price-standard'), fin = c.querySelector('.prices .price-final');
      if (!ps || !fin) return; var t = (ps.textContent || '').replace(/\s+/g, ' ').trim(); if (!/\d/.test(t)) return;
      var w = document.createElement('span'); w.className = 'rs-was'; w.innerHTML = '<s></s>'; w.firstChild.textContent = t; w.setAttribute('aria-label', 'Původní cena ' + t);
      fin.parentNode.insertBefore(w, fin); c.classList.add('rs-has-was');
    });
  }

  /* „S čím vám poradíme?“ v2 (EB audit 27. 10., Michael): vlastní ikony místo emoji, víc potřeb najednou, v kategoriích
     vysavače/sekačky/bazény (každá jen své potřeby) + na titulce se záložkami. Výsledek = odkaz do vyfiltrované kategorie
     (pv<id parametru>=<hodnoty>, stejné parametry se sjednotí, různé = A ZÁROVEŇ) s počtem robotů z .itemsTotal.
     ID parametrů a hodnot: playbook bannery-a-homepage.md („Výběr podle situace“). g = skupina, kde jde vybrat jen jedna možnost. */
  var NI = {
    /* 31. 10.: ikony pro O nás (🧭 poradíme podle situace, 🔁 jsme tu i po nákupu) */
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    /* 25. 11.: Reklamace a vrácení – ↩ vrácení, ⏱ lhůta */
    back: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    cycle: '<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 20v-4h-4"/>',
    paw:'<circle cx="6.5" cy="9.5" r="1.8"/><circle cx="12" cy="6.5" r="1.8"/><circle cx="17.5" cy="9.5" r="1.8"/><path d="M8 17c0-2.8 1.8-5 4-5s4 2.2 4 5c0 1.6-1.4 2.2-4 2.2S8 18.6 8 17z"/>',
    drop: '<path d="M12 3s5 5.4 5 9a5 5 0 0 1-10 0c0-3.6 5-9 5-9z"/><path d="M4 21h16"/>',
    bin: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/><path d="M10 11v6M14 11v6"/>',
    sofa: '<path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3"/><path d="M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v4H2z"/><path d="M5 17v2M19 17v2"/>',
    house: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M5 15h14"/>',
    gift: '<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M12 9v12M3 13h18M12 9c-2 0-4-1-4-3s2-2 4 1c2-3 4-3 4-1s-2 3-4 3z"/>',
    slope: '<path d="M3 20 21 8v12z"/><circle cx="10" cy="14.5" r="1.5"/>',
    tree: '<path d="M12 3 6 12h3l-3 5h12l-3-5h3z"/><path d="M12 17v4"/>',
    big: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    sprout: '<path d="M12 21v-9"/><path d="M12 12C12 8 9 6 5 6c0 4 3 6 7 6zM12 14c0-3 2.5-5 6-5 0 3-2.5 5-6 5z"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
    pool: '<path d="M3 18c2 0 2 1.5 4.5 1.5S10 18 12 18s2 1.5 4.5 1.5S19 18 21 18"/><path d="M8 15V6a2 2 0 0 1 4 0M14 15V6a2 2 0 0 1 4 0M8 9h6M8 12h6"/>',
    tub: '<ellipse cx="12" cy="8" rx="8" ry="3"/><path d="M4 8v8c0 1.7 3.6 3 8 3s8-1.3 8-3V8"/>',
    wave: '<path d="M3 9c2 0 2-1.5 4.5-1.5S10 9 12 9s2-1.5 4.5-1.5S19 9 21 9"/><path d="M4 4v16h16"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19 13 11"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    eye: '<path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    wrench: '<path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.4 2.4-2.6-.6-.6-2.6z"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.8z"/>',
    truck: '<path d="M2 6h11v10H2zM13 9h4l3 3v4h-7z"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>',
    check: '<path d="m5 12.5 4.2 4.2L19 7"/>',
    phone: '<path d="M5 4h3l2 5-2 1.5a11 11 0 0 0 5.5 5.5L15 14l5 2v3a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 0 1 5 4z"/>',
    shield: '<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>',
    mail2: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 7 8.5-7"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'
  };
  window.rsIcon = function (k) { return NI[k] ? '<svg class="rs-ico-svg" viewBox="0 0 24 24" aria-hidden="true">' + NI[k] + '</svg>' : ''; };
  var NEEDS = {
    vysavac: { label: 'Robotický vysavač', base: '/roboticke-vysavace/', what: 'vysavače', items: [
      { i: 'paw', t: 'Máme psa nebo kočku', d: 'Chlupy se nejvíc namotávají na štětinové kartáče. Pomůže gumový válec a kamera, která objede misky i kabely.', p: { 186: [636] } },
      { i: 'drop', t: 'Chci, aby i vytíral', d: 'Na pořádné vytírání rotační mopy nebo mycí válec. Stanice, která mopy sama pere, a zvedání mopů nad koberci.', p: { 201: [516], 228: [459] } },
      { i: 'bin', t: 'Nechci nic vysypávat', d: 'Stanice s automatickým vysypáváním – prach jde do sáčku, který vydrží několik týdnů.', p: { 180: [465] } },
      { i: 'sofa', t: 'Nízký nábytek a postele', d: 'Rozhoduje výška robota. Změřte mezeru pod gaučem – vybereme roboty do 9,5 cm.', p: { 195: [2643, 2769, 612, 2563, 2658] } },
      { i: 'house', t: 'Velký byt nebo dům s patrem', d: 'Navigace LiDAR a ukládání více map. Schody robot nevyjede – na patro ho přenesete.', p: { 183: [468], 228: [459] } },
      { i: 'gift', t: 'Kupuji rodičům', d: 'Nejvíc pomůže plně automatická stanice. A zprovozníme ho přímo u rodičů doma.', p: { 228: [459], 180: [465] }, a: ['/zprovozneni-robotickeho-vysavace/', 'Zprovoznění u rodičů doma'] }
    ] },
    sekacka: { label: 'Robotická sekačka', base: '/roboticke-bezdratove-sekacky/', what: 'sekačky', items: [
      { i: 'slope', t: 'Zahrada ve svahu', d: 'Do prudšího svahu patří čtyřkolky (AWD) – obvykle 65 % (33°) a víc. Na mokré trávě si nechte rezervu.', p: { 40: [663, 672, 730, 2264, 2258, 2885] } },
      /* 27. 10.: sekačkám doplněn filtrační parametr Navigace (LiDAR 468, Kamera (AI Vision) 2797, RTK GPS 2800) – nastroje/web/param-pridat.mjs */
      { i: 'tree', t: 'Hodně stromů a vysoké budovy', d: 'Stromy a domy ruší GPS/RTK. Spolehlivější jsou sekačky s LiDARem, které signál z oblohy nepotřebují.', p: { 183: [468] } },
      { i: 'big', t: 'Velká zahrada', d: 'Plocha od výrobce je strop, ne doporučení. Vybírejte s rezervou.', p: { 28: [124, 2148, 2163, 2252, 136, 2166, 2169, 2879] }, g: 'plocha' },
      { i: 'sprout', t: 'Menší zahrada do 1 000 m²', d: 'Nepotřebujete nejvýkonnější model. Důležitější je přesnost u záhonů a sekání k okrajům.', p: { 28: [2142, 154, 2181, 2130, 2178] }, g: 'plocha' },
      { i: 'map', t: 'Více ploch a úzké průjezdy', d: 'Oddělené části a průchody nastavíme při instalaci – zóny i trasy mezi nimi.', p: {}, a: ['/instalace-sekacek/', 'Instalace sekačky'] },
      { i: 'gift', t: 'Sekačka jako dárek', d: 'Koupíte teď, instalaci domluvíme na jaro. Nebo darujte dárkový poukaz.', p: {}, a: ['/darkove-poukazy/', 'Dárkový poukaz'] }
    ] },
    bazen: { label: 'Bazénový vysavač', base: '/bazenove-vysavace/', what: 'vysavače', items: [
      { i: 'pool', t: 'Zapuštěný bazén', d: 'Vyplatí se robot, který vyjede stěny až k vodní lince.', p: { 913: [2338] }, g: 'typ' },
      { i: 'tub', t: 'Nadzemní bazén', d: 'Stačí lehčí robot. Hlídejte tvar, povrch a jak ho vytáhnete z vody.', p: { 913: [2347] }, g: 'typ' },
      { i: 'wave', t: 'Stěny i vodní linka', d: 'Trápí vás okraj u hladiny? Robot musí čistit i vodní linku, ne jen dno.', p: { 346: [991] } },
      { i: 'leaf', t: 'Listí na hladině', d: 'Na listí a pyl funkce skimmeru – robot je sebere dřív, než klesnou ke dnu.', p: { 907: [2302] } },
      { i: 'layers', t: 'Bazén s fólií', d: 'Fólie potřebuje šetrné kartáče a dobrou přilnavost.', p: { 64: [2287] } },
      { i: 'eye', t: 'Chci ho nejdřív vyzkoušet', d: 'Vybrané modely vám předvedeme přímo ve vašem bazénu.', p: {}, a: ['/predvedeni-bazenovych-vysavacu/', 'Předvedení u vás'] }
    ] }
  };
  var NEEDS_BRANDS = { '/roborock/': 'vysavac', '/ecovacs-2/': 'vysavac', '/dreame-2/': 'vysavac', '/irobot/': 'vysavac', '/hobot/': 'vysavac',
    '/bezdratova-sekacka-luba/': 'sekacka', '/dreame/': 'sekacka', '/ecovacs/': 'sekacka', '/gardena-bezdratova/': 'sekacka', '/roborock-2/': 'sekacka', '/segway-navimow/': 'sekacka', '/bezdratove-roboticke-sekacky-terramow/': 'sekacka', '/aiper/': 'bazen', '/ecovacs-4/': 'bazen', '/mammotion-2/': 'bazen' };
  var NCOUNT = {}, NBASE = '';
  function needsUrl(type, sel) {
    var g = NEEDS[type], m = {}, base = NBASE || g.base;
    sel.forEach(function (ix) { var p = g.items[ix].p; Object.keys(p).forEach(function (k) { m[k] = m[k] || {}; p[k].forEach(function (v) { m[k][v] = 1; }); }); });
    var q = Object.keys(m).map(function (k) { return 'pv' + k + '=' + Object.keys(m[k]).join(','); }).join('&');
    return base + (q ? '?' + q : '');
  }
  function needsCount(url) {
    if (NCOUNT[url]) return NCOUNT[url];
    NCOUNT[url] = fetch(url, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var m = h.match(/class="itemsTotal"[^>]*>\s*<strong>(\d+)<\/strong>/); if (m) return +m[1];
      var d = new DOMParser().parseFromString(h, 'text/html'); return d.querySelectorAll('#products .product').length;
    }).catch(function () { return -1; });
    return NCOUNT[url];
  }
  function needsBlock(type, opt) {
    opt = opt || {}; if (opt.base) NBASE = opt.base;
    var sec = document.createElement('section'); sec.className = 'rsn' + (opt.compact ? ' rsn--cat' : ''); sec.setAttribute('aria-label', 'Výběr podle toho, co potřebujete');
    var types = opt.tabs ? (opt.order ? opt.order.filter(function (k) { return NEEDS[k]; }) : Object.keys(NEEDS)) : [type], cur = type || types[0], sel = [];
    /* 31. 10. (Michael): na titulní straně bez zaškrtávání – dlaždice rovnou prokliknou do kategorie s filtrem,
       další potřeby si zákazník zaškrtne až v kategorii (živý rozcestník #rsn) */
    var links = !!opt.tabs && !opt.live;
    sec.innerHTML = '<div class="rsn__head"><h2>' + (opt.title || 'S čím vám poradíme?') + '</h2><p>' + (links ? 'Klikněte na to, co potřebujete – ukážeme vhodné <span class="rsn__what"></span>. Další požadavky si přidáte v kategorii.' : 'Zaškrtněte všechno, co u vás platí – ukážeme ' + '<span class="rsn__what"></span>, které to zvládnou najednou.') + '</p></div>' +
      (opt.tabs ? '<div class="rsn__tabs" role="tablist">' + types.map(function (k) { return '<button type="button" role="tab" data-k="' + k + '">' + NEEDS[k].label + '</button>'; }).join('') + '</div>' : '') +
      '<div class="rsn__g"></div>' +
      /* 31. 10. 22:20 (Michael): dlaždice potřeb mají být vidět všechny – schovávají se jen parametrické filtry (filtersMobile) */
      '<div class="rsn__res" aria-live="polite"></div>';
    var grid = sec.querySelector('.rsn__g'), res = sec.querySelector('.rsn__res');
    /* živý režim v kategorii (Michael 27. 10.): klik = hned vyfiltrovat výpis; výběr se čte zpět z URL */
    if (opt.live) {
      var cp = {}; location.search.replace(/^\?/, '').split('&').forEach(function (kv) { var m = kv.match(/^pv(\d+)=(.+)$/); if (m) cp[m[1]] = decodeURIComponent(m[2]).split(','); });
      NEEDS[cur].items.forEach(function (n, ix) { var ks = Object.keys(n.p); if (ks.length && ks.every(function (k) { return cp[k] && n.p[k].every(function (v) { return cp[k].indexOf(String(v)) >= 0; }); })) sel.push(ix); });
      if (sel.some(function (ix) { return ix >= 4; })) sec.classList.add('rsn--all');
    }
    /* 27. 12.: ve značkové kategorii nevykreslit dlaždici, jejíž hodnoty filtr kategorie vůbec nenabízí – vedla by na prázdný výpis */
    function fits(n) {
      var ks = Object.keys(n.p); if (!opt.base || !ks.length || !document.querySelector('#filters input[name="pv[]"]')) return true;
      return ks.every(function (k) { return n.p[k].some(function (v) { return document.getElementById('pv[]' + v); }); });
    }
    function draw() {
      sec.querySelector('.rsn__what').textContent = NEEDS[cur].what;
      [].forEach.call(sec.querySelectorAll('.rsn__tabs button'), function (b) { b.setAttribute('aria-selected', b.dataset.k === cur ? 'true' : 'false'); });
      if (links) { grid.innerHTML = NEEDS[cur].items.map(function (n, ix) {
          var u = Object.keys(n.p).length ? needsUrl(cur, [ix]) + '#rsn' : (n.a ? n.a[0] : NEEDS[cur].base);
          return '<a class="rsn__c rsn__c--link" href="' + u + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + NI[n.i] + '</svg><span>' + n.t + '</span><b class="rsn__arr" aria-hidden="true">→</b></a>'; }).join('');
        res.innerHTML = ''; return; }
      grid.innerHTML = NEEDS[cur].items.map(function (n, ix) { var on = sel.indexOf(ix) >= 0; if (!on && !fits(n)) return '';
        return '<button type="button" class="rsn__c" aria-pressed="' + on + '" data-i="' + ix + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + NI[n.i] + '</svg><span>' + n.t + '</span><i aria-hidden="true"></i></button>'; }).join('');
      result();
    }
    function result() {
      var g = NEEDS[cur];
      if (!sel.length) { res.innerHTML = '<p class="rsn__hint">' + (opt.live ? 'Klikněte na to, co potřebujete – výpis níže se hned vyfiltruje.' : 'Vyberte jednu nebo víc možností.') + '</p>'; return; }
      if (opt.live) {
        var tl = sel.map(function (ix) { var n = g.items[ix]; return '<li><b>' + n.t + ':</b> ' + n.d + (n.a ? ' <a href="' + n.a[0] + '">' + n.a[1] + ' →</a>' : '') + '</li>'; }).join('');
        var subs = []; sel.forEach(function (ix) { (g.items[ix].sub || []).forEach(function (x) { subs.push('<a href="' + x[1] + '">' + x[0] + '</a>'); }); });
        var tot = document.querySelector('.itemsTotal strong'), nn = tot ? +tot.textContent.replace(/\D/g, '') : 0;
        /* 7. 11. (EB feedback F1, Michael): výpis se aktualizuje bez obnovení stránky (liveList); tlačítko „Zobrazit“
           jen posune k výsledkům, „Zrušit výběr“ je tlačítko vedle něj; během načítání se ukáže stav */
        res.innerHTML = '<div class="rsn__bar"><span class="rsn__cnt">' + (opt.busy ? '<i class="rsn__spin" aria-hidden="true"></i>Hledám vhodné roboty…' : (nn ? '<b>' + nn + '</b> ' + (nn >= 2 && nn <= 4 ? 'vhodné roboty' : nn === 1 ? 'vhodný robot' : 'vhodných robotů') : 'Výsledky jsou níže')) + '</span>' +
          '<a class="rsn__go rs-btn rs-btn--primary" href="#products">Zobrazit ↓</a><button type="button" class="rsn__reset">Zrušit výběr ✕</button></div>' +
          '<ul class="rsn__tips">' + tl + '</ul>' + (subs.length ? '<div class="rsn__sub"><span>Upřesněte:</span>' + subs.join('') + '</div>' : '') +
          '<div class="rsn__cta"><a class="rsn__tel" href="tel:' + TEL + '">Nejste si jistí? ' + TELT + '</a></div>';
        if (location.search && !sel.some(function (ix) { return Object.keys(g.items[ix].p).length; })) {}
        return;
      }
      var url = needsUrl(cur, sel), filt = sel.some(function (ix) { return Object.keys(g.items[ix].p).length; });
      var tips = sel.map(function (ix) { var n = g.items[ix]; return '<li><b>' + n.t + ':</b> ' + n.d + (n.a ? ' <a href="' + n.a[0] + '">' + n.a[1] + ' →</a>' : '') + '</li>'; }).join('');
      res.innerHTML = '<ul class="rsn__tips">' + tips + '</ul><div class="rsn__cta"><a class="rsn__go rs-btn rs-btn--primary" href="' + url + '">Zobrazit vhodné ' + g.what + (filt ? ' <span class="rsn__n">…</span>' : '') + ' →</a>' +
        '<a class="rsn__tel" href="tel:' + TEL + '">Nejste si jistí? ' + TELT + '</a><span class="rsn__hrs">volejte ' + HOURS + '</span></div>';
      if (!filt) return;
      var mine = url; needsCount(url).then(function (n) { if (needsUrl(cur, sel) !== mine) return; var s = res.querySelector('.rsn__n'), go = res.querySelector('.rsn__go');
        if (n === 0) { go.outerHTML = '<p class="rsn__none">Tuhle kombinaci teď nesplňuje žádný model v nabídce. Zkuste jednu možnost odebrat, nebo zavolejte – poradíme i robota na objednávku.</p>'; return; }
        if (s) s.textContent = n > 0 ? '(' + n + ')' : ''; });
    }
    sec.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('.rsn__tabs button'); if (t) { cur = t.dataset.k; sel = []; draw(); return; }
      if (e.target.closest && e.target.closest('.rsn__more')) { sec.classList.add('rsn--all'); return; }
      var c = e.target.closest && e.target.closest('.rsn__c'); if (!c || links) return;
      var ix = +c.dataset.i, k = sel.indexOf(ix), grp = NEEDS[cur].items[ix].g;
      if (k >= 0) sel.splice(k, 1); else { if (grp) sel = sel.filter(function (j) { return NEEDS[cur].items[j].g !== grp; }); sel.push(ix); }
      if (opt.live && Object.keys(NEEDS[cur].items[ix].p).length) { live(); return; }
      draw();
    });
    /* 7. 11.: živé filtrování bez přenačtení – stáhne vyfiltrovanou kategorii a vymění jen výpis (liveList) */
    function live() {
      var u = needsUrl(cur, sel.filter(function (j) { return Object.keys(NEEDS[cur].items[j].p).length; }));
      opt.busy = 1; draw();
      liveList(u).then(function () { opt.busy = 0; draw(); }, function () { location.href = u + '#rsn'; });
    }
    sec.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('.rsn__reset')) { e.preventDefault(); sel = []; if (opt.live) live(); else draw(); }
    });
    draw(); return sec;
  }
  window.rsNeedsBlock = needsBlock;
  /* v kategorii: hned pod lištou výhod; značky (podkategorie) zmenšit a posunout za rozcestník */
  function catNeeds() {
    if (!document.body.classList.contains('type-category') || document.querySelector('.rsn')) return;
    var path = location.pathname, type = null, brand = ''; Object.keys(NEEDS).forEach(function (k) { if (path === NEEDS[k].base) type = k; });
    /* podkategorie značek – filtry v nich zapnuty 27. 10. 2026 (nastroje/web/filtr-kategorie.mjs); bazénové značky filtry nemají */
    if (!type && NEEDS_BRANDS[path]) { type = NEEDS_BRANDS[path]; var h1 = document.querySelector('h1'); brand = h1 ? h1.textContent.replace(/\s+/g, ' ').trim() : ''; }
    if (!type && path === '/akce/') return akceNeeds();
    if (!type) return;
    var top = document.querySelector('.category-top'); if (!top) return;
    var after = top.querySelector('.rs-usps') || top.querySelector('h1'); var b = needsBlock(type, { live: true, compact: true, base: brand ? path : '', title: brand ? brand + ': vyberte podle toho, co potřebujete' :'Vyberte podle toho, co potřebujete' });
    b.id = 'rsn'; after.parentNode.insertBefore(b, after.nextSibling);
    /* blok vzniká až skriptem → prohlížeč na #rsn sám nesjede; po prokliku z titulky/menu ho dorolovat */
    if (location.hash === '#rsn') { var go = function () { var hd = document.getElementById('header'), off = hd && getComputedStyle(hd).position === 'fixed' ? hd.getBoundingClientRect().bottom : 0; window.scrollTo({ top: Math.max(0, b.getBoundingClientRect().top + window.pageYOffset - off - 12), behavior: 'instant' }); }; setTimeout(go, 300); setTimeout(go, 1500); }
    var sub = top.querySelector('ul.subcategories'); if (sub) { sub.classList.add('rs-sub-compact'); var lab = document.createElement('p'); lab.className = 'rs-sub-label'; lab.textContent = brand ? 'Další v této kategorii:' : 'Nebo podle značky:'; sub.parentNode.insertBefore(lab, sub); b.parentNode.insertBefore(lab, b.nextSibling); b.parentNode.insertBefore(sub, lab.nextSibling); }
  }

  /* 7. 11. (EB feedback K. Rusňákové, Michael): rozcestník bez přenačítání stránky. Stáhne vyfiltrovanou kategorii,
     vymění výpis (#products), počty a stránkování (.listingControls) i levé filtry (#filters), URL přepíše přes
     history.replaceState (odkaz jde sdílet, zpět vede o stránku dřív) a znovu spustí úpravy karet. Selže-li fetch,
     rozcestník přejde na URL klasicky. Staré odpovědi (rychlé klikání) se zahazují. */
  var LIVE_N = 0;
  /* 16. 11. 2026 – vstup do kategorie podle Jana Kvasničky (Skool 12. 11., Michael 16. 11.: „naprogramuj, jak to chce Kvasnička“):
     1) vpravo ve vstupu jen rady k výběru – žádné odkazy na další sortiment (příslušenství, instalace patří do detailu produktu),
     2) lišta výhod pod výpis (usps) a služba jako dlaždice místo jednoho produktu (desktop 3. pozice, mobil za 4. produktem;
        jen ve výchozím výpisu – ne při řazení, filtru, výběru v rozcestníku ani na 2. straně),
     3) aktivní záložka řazení už není nejvýraznější prvek (CSS u .listSorting__control--current).
     Značky jako nenápadný řádek pod řazením, dlouhý text kategorie pod výpis. Rozcestník #rsn beze změny.
     Měření: Clarity tag kat_vstup=K, události kat_dlazdice_klik a kat_rady_klik (+ dataLayer rs_…). */
  var K_SEG = {
    vysavac: { t: 'Nechcete nic nastavovat?', d: 'Přijedeme, připojíme robota k Wi-Fi, vytvoříme mapu bytu a naplánujeme úklid.', u: '/zprovozneni-robotickeho-vysavace/', b: 'Jak to probíhá', p: 'bytu', c: 1 },
    sekacka: { t: 'Nechcete nic nastavovat?', d: 'Sekačku přivezeme, nastavíme mapu zahrady, hranice a plán sekání a ukážeme vám ovládání.', u: '/instalace-sekacek/', b: 'Jak instalace probíhá', p: 'pozemku' },
    bazen: { t: 'Chcete ho nejdřív vidět v akci?', d: 'Vybrané modely předvedeme přímo ve vašem bazénu v Praze a okolí.', u: '/predvedeni-bazenovych-vysavacu/', b: 'Jak předvedení probíhá', p: 'bazénu' } };
  var K_GUIDE = { sekacka: ['Průvodce výběrem podle zahrady', 'Svah, stromy, velikost a členitost pozemku', '/jak-vybrat-robotickou-sekacku/'],
    bazen: ['Srovnání bazénových robotů 2026', 'Aiper, Mammotion SPINO a Ecovacs', '/blog/jak-vybrat-roboticky-bazenovy-vysavac-2026/'] };
  var K_TYPE = null;
  function kType() {
    if (K_TYPE !== null) return K_TYPE; var path = location.pathname.replace(/strana-\d+\/$/, ''); K_TYPE = '';
    Object.keys(NEEDS).forEach(function (k) { if (path === NEEDS[k].base) K_TYPE = k; }); if (!K_TYPE && NEEDS_BRANDS[path]) K_TYPE = NEEDS_BRANDS[path];
    return K_TYPE;
  }
  function kEvt(n) { try { if (window.clarity) window.clarity('event', n); } catch (e) {} try { (window.dataLayer = window.dataLayer || []).push({ event: 'rs_' + n }); } catch (e) {} }
  function kSub(t, seg) {
    if (/vybrat|vybírat/i.test(t)) return seg === 'vysavac' ? 'Podlahy, koberce, prahy a nízký nábytek' : 'Na co se dívat podle vašeho ' + K_SEG[seg].p;
    if (/připlatit/i.test(t)) return 'Stanice, vysypávání, ochrana proti namotávání';
    if (/chyb/i.test(t)) return 'Co lidé často zjistí až doma';
    if (/otázk|dotaz/i.test(t)) return 'Krátké odpovědi na to, na co se ptáte nejčastěji';
    return '';
  }
  function catK() {
    var b = document.body; if (!b.classList.contains('type-category') || b.classList.contains('rs-k')) return;
    var seg = kType(); if (!seg) return;
    var top = document.querySelector('.category-top'), h1 = top && top.querySelector('h1'), wrap = document.querySelector('.category-content-wrapper'); if (!top || !h1 || !wrap) return;
    b.classList.add('rs-k', 'rs-k--' + seg);
    var esc = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var perex = top.querySelector('.category-perex');
    var intro = perex ? ((perex.querySelector('.rs-cat-intro p') || perex.querySelector('p') || {}).textContent || '').replace(/\s+/g, ' ').trim() : '';
    var sent = intro.match(/[^.!?]+[.!?]+(\s|$)/g) || (intro ? [intro] : []);
    /* rady = nadpisy druhého popisu kategorie (pod výpisem; odkaz sjede na ně) + průvodce; pořadí: výběr, chyby, otázky, připlatit */
    var sec = document.querySelector('.category__secondDescription'), cand = [];
    if (sec) [].forEach.call(sec.querySelectorAll('h2'), function (h, i) {
      var t = h.textContent.replace(/\s+/g, ' ').trim(); if (!t || /^chcete/i.test(t)) return;
      var pr = /vybrat|vybírat/i.test(t) ? 0 : /chyb/i.test(t) ? 1 : /otázk|dotaz/i.test(t) ? 2 : /připlatit/i.test(t) ? 3 : 9; if (pr === 9) return;
      if (!h.id) h.id = 'rs-rada-' + (i + 1); cand.push([pr, t, kSub(t, seg), '#' + h.id]);
    });
    cand.sort(function (x, y) { return x[0] - y[0]; });
    var rady = cand.map(function (c) { return [c[1], c[2], c[3]]; });
    if (K_GUIDE[seg]) rady.splice(Math.min(1, rady.length), 0, K_GUIDE[seg]);
    if (!rady.length) rady.push(['Časté dotazy', 'Doprava, splátky, zprovoznění, reklamace', '/caste-dotazy/']);
    rady = rady.slice(0, 3);
    var hero = document.createElement('div'); hero.className = 'rs-khero';
    hero.innerHTML = '<div class="rs-khero__l"></div><details class="rs-khero__r" open><summary>Rady k výběru</summary><div class="rs-khero__list">' +
      rady.map(function (r) { return '<a class="rs-krada" href="' + esc(r[2]) + '"><b>' + esc(r[0]) + '</b>' + (r[1] ? '<span>' + esc(r[1]) + '</span>' : '') + '</a>'; }).join('') + '</div></details>';
    var l = hero.querySelector('.rs-khero__l'); l.appendChild(h1);
    if (sent.length) { var p = document.createElement('p'); p.className = 'rs-khero__p'; p.innerHTML = esc(sent[0].trim()) + (sent[1] ? '<span class="rs-khero__more"> ' + esc(sent[1].trim()) + '</span>' : ''); l.appendChild(p); }
    top.insertBefore(hero, top.firstChild);
    var det = hero.querySelector('details'), mq = window.matchMedia('(max-width: 767px)');
    if (mq.matches) det.removeAttribute('open');
    det.querySelector('summary').addEventListener('click', function (e) { if (!mq.matches) e.preventDefault(); });
    hero.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.rs-krada')) kEvt('kat_rady_klik'); });
    /* značky jako nenápadný řádek pod řazením; příslušenství na konec řádku, instalace/předvedení řeší dlaždice ve výpisu */
    var links = [].slice.call(top.querySelectorAll('ul.subcategories a')), svc = /instalace|předveden|zprovozn/i, acc = /příslušenství/i;
    var brands = links.filter(function (a) { return !svc.test(a.textContent) && !acc.test(a.textContent); }), accs = links.filter(function (a) { return acc.test(a.textContent); });
    if (brands.length || accs.length) {
      var row = document.createElement('div'); row.className = 'rs-kbrands';
      var isBrand = !Object.keys(NEEDS).some(function (k) { return NEEDS[k].base === location.pathname.replace(/strana-\d+\/$/, ''); });
      row.innerHTML = (brands.length ? '<span>' + (isBrand ? 'Další v kategorii:' : 'Značky:') + '</span>' : '') +
        brands.map(function (a) { return '<a href="' + esc(a.getAttribute('href')) + '">' + esc(a.textContent.replace(/\s+/g, ' ').trim().replace(/ (bezdrátové )?(robotické )?sekačky$/i, '')) + '</a>'; }).join('') +
        (accs.length ? (brands.length ? '<span class="rs-kbrands__sep" aria-hidden="true">·</span>' : '') + accs.map(function (a) { return '<a href="' + esc(a.getAttribute('href')) + '">Příslušenství</a>'; }).join('') : '');
      var hd = wrap.querySelector('#category-header'); if (hd) hd.insertAdjacentElement('afterend', row); else wrap.insertBefore(row, wrap.firstChild);
    }
    /* dlouhý text kategorie pod výpis (úvod je teď ve vstupu) */
    if (perex) { var fb = perex.nextElementSibling && perex.nextElementSibling.classList.contains('rs-fold__btn') ? perex.nextElementSibling : null; /* tlačítko „Číst celý popis“ (perexFold) jde s textem */
      var lc = wrap.querySelector('.listingControls') || document.getElementById('products'); if (lc) { lc.insertAdjacentElement('afterend', perex); if (fb) perex.insertAdjacentElement('afterend', fb); } }
    kTile();
    var tag = function () { try { if (window.clarity) { window.clarity('set', 'kat_vstup', 'K'); return 1; } } catch (e) {} return 0; };
    if (!tag()) setTimeout(tag, 3000);
  }
  function kTile() {
    if (!document.body.classList.contains('rs-k')) return; var pr = document.getElementById('products'); if (!pr || pr.querySelector('.rs-ktile')) return;
    var q = location.search.replace(/^\?/, '').split('&').filter(function (x) { return x && !/^(utm_|gclid|fbclid|gbraid|wbraid|srsltid|_gl|gad_)/.test(x); });
    if (q.length || /\/strana-\d+\//.test(location.pathname) || document.querySelector('#rsn .rsn__c[aria-pressed="true"]')) return;
    var s = K_SEG[kType()]; if (!s) return;
    var items = pr.querySelectorAll(':scope>.product:not(.rs-revtile)'), at = window.matchMedia('(max-width: 767px)').matches ? 4 : 2; if (items.length <= at) return;
    var t = document.createElement('div'); t.className = 'product rs-ktile';
    t.innerHTML = '<a class="p rs-ktile__in" href="' + s.u + '"><span class="rs-ktile__k">Služba navíc</span><b class="rs-ktile__t">' + s.t + '</b><span class="rs-ktile__d">' + s.d + '</span>' +
      '<span class="rs-ktile__h"><img src="' + HEU_LOGO + '" alt="" width="36" height="36"><span><span class="rs-stars" aria-hidden="true">★★★★★</span> <b data-rs-review-avg>5,0</b><br><b data-rs-review-count>424</b> hodnocení na Heurece</span></span>' +
      '<span class="rs-ktile__c" hidden></span><span class="rs-ktile__btn">' + s.b + ' →</span></a>';
    pr.insertBefore(t, items[at]); t.addEventListener('click', function () { kEvt('kat_dlazdice_klik'); });
    try { rsReviewCount(); } catch (e) {}
    if (s.c) setTimeout(function () { try { kPrice(t, s.u); } catch (e) {} }, 1200);
  }
  /* 4. 12. 2026 – cena služby v dlaždici se čte ze stránky služby (nic natvrdo), jednou za návštěvu; když se nenačte, řádek s cenou se neukáže */
  function kPrice(t, u) {
    var el = t.querySelector('.rs-ktile__c'); if (!el) return;
    var show = function (v) { if (/^(od )?\d[\d ]*Kč$/.test(v)) { el.textContent = 'Zprovoznění ' + (v.indexOf('od ') === 0 ? v : 'za ' + v); el.hidden = false; try { zzTile(); } catch (e) {} } };
    var c = null; try { c = sessionStorage.getItem('rs_k_cena'); } catch (e) {}
    if (c) { show(c); return; }
    fetch(u, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), e = d.querySelector('.p-final-price-wrapper .price-final') || d.querySelector('.price-final'); if (!e) return;
      var x = e.textContent.replace(/[\s\u00a0]+/g, ' '), m = x.match(/\d[\d ]*Kč/); if (!m) return;
      var v = (/(^|\s)od\s/i.test(x) ? 'od ' : '') + m[0].replace(/\s*Kč$/, ' Kč');
      try { sessionStorage.setItem('rs_k_cena', v); } catch (y) {} show(v);
    }).catch(function () {});
  }
  var CSS_K =
    'body.rs-k .category-top>.rs-sub-label,body.rs-k .category-top>ul.subcategories{display:none!important}' +
    '.rs-khero{display:grid;grid-template-columns:1.3fr 1fr;border-radius:22px;overflow:hidden;margin:0 0 6px;box-shadow:0 10px 26px rgba(27,63,32,.07)}' +
    '.rs-khero__l{background:#f4eee4;padding:28px 34px}.rs-khero__l h1{margin:0 0 10px!important}.rs-khero__p{font-size:16.5px;line-height:1.6;color:#3d4a3d;margin:0;max-width:58ch}' +
    '.rs-khero__r{background:#e9f3df;padding:20px 24px;margin:0}.rs-khero__r>summary{list-style:none;cursor:default;font-size:15px;font-weight:800;color:#1b3f20;margin:0 0 10px}.rs-khero__r>summary::-webkit-details-marker{display:none}' +
    '.rs-khero__list{display:flex;flex-direction:column;gap:8px}.rs-krada{display:flex;flex-direction:column;gap:1px;padding:10px 14px;border-radius:12px;background:#fff;border:1px solid #d9e7cb;text-decoration:none!important;transition:border-color .15s,box-shadow .15s}' +
    '.rs-krada:hover{border-color:#86bb41;box-shadow:0 6px 16px rgba(27,63,32,.08)}.rs-krada b{color:#1b3f20;font-size:15px;line-height:1.3}.rs-krada b::after{content:" →";color:#86bb41}.rs-krada span{color:#5f6b60;font-size:13.5px;line-height:1.35}' +
    'body.rs-k--bazen .rs-khero__r{background:#e6f3fa}body.rs-k--bazen .rs-krada{border-color:#cfe6f2}body.rs-k--bazen .rs-krada b,body.rs-k--bazen .rs-khero__r>summary{color:#0e4a66}body.rs-k--bazen .rs-krada b::after{color:#1098ad}body.rs-k--bazen .rs-krada:hover{border-color:#1098ad}' +
    '.rs-kbrands{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin:8px 0 16px;font-size:14px;color:#5f6b60}.rs-kbrands a{color:#2f4a31!important;text-decoration:underline!important;text-underline-offset:3px;font-weight:600}.rs-kbrands__sep{color:#b9c2b5}' +
    '.rs-usps.rs-usps--dole{margin:28px 0 10px!important}.category__secondDescription h2{scroll-margin-top:calc(var(--rs-hb,140px) + 12px)}' +
    '#products>.rs-ktile{display:flex}#products>.rs-ktile>.rs-ktile__in{display:flex!important;flex-direction:column;justify-content:center;align-items:flex-start;gap:14px;width:calc(100% - 16px);height:calc(100% - 16px);margin:8px;padding:26px 24px!important;border-radius:18px;background:#1b3f20!important;border:1px solid #1b3f20!important;color:#fff!important;text-decoration:none!important;box-sizing:border-box;box-shadow:none!important;text-align:left!important}' +
    '.rs-ktile__k{font-size:14px;color:#b9dd8c;font-weight:700}.rs-ktile__t{font-size:26px;line-height:1.15;color:#fff;font-weight:800}.rs-ktile__d{font-size:15.5px;line-height:1.5;color:rgba(255,255,255,.88)}.rs-ktile__c{font-size:17.5px;line-height:1.3;font-weight:800;color:#fff}.rs-ktile__c[hidden]{display:none}' +
    '.rs-ktile__h{display:flex;align-items:center;gap:10px;font-size:13.5px;line-height:1.35;color:#fff}.rs-ktile__h b{color:#fff}.rs-ktile__h img{width:36px;height:36px;flex:0 0 36px}.rs-ktile__h .rs-stars{color:#f5a623;letter-spacing:1px}' +
    '.rs-ktile__btn{margin-top:4px;padding:10px 18px;border-radius:999px;background:#fff;color:#1b3f20;font-weight:800;font-size:14.5px;transition:background .15s}.rs-ktile__in:hover .rs-ktile__btn{background:#e9f3df}' +
    'body.rs-k--bazen #products>.rs-ktile>.rs-ktile__in{background:#0e4a66!important;border-color:#0e4a66!important}body.rs-k--bazen .rs-ktile__k{color:#a9dcee}body.rs-k--bazen .rs-ktile__btn{color:#0e4a66}body.rs-k--bazen .rs-ktile__in:hover .rs-ktile__btn{background:#e6f3fa}' +
    '@media(max-width:767px){.rs-khero{grid-template-columns:1fr;border-radius:18px}.rs-khero__l{padding:18px 18px 14px}.rs-khero__l h1{font-size:26px!important;margin-bottom:6px!important}.rs-khero__p{font-size:15px;line-height:1.5}.rs-khero__more{display:none}' +
      '.rs-khero__r{padding:0}.rs-khero__r>summary{cursor:pointer;margin:0;padding:13px 18px;display:flex;justify-content:space-between;align-items:center}.rs-khero__r>summary::after{content:"";width:8px;height:8px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);margin:-4px 4px 0}.rs-khero__r[open]>summary::after{transform:rotate(-135deg);margin-top:4px}.rs-khero__list{padding:0 14px 14px}' +
      '#products>.rs-ktile{flex:0 0 100%!important;max-width:100%!important;width:100%!important}#products>.rs-ktile>.rs-ktile__in{padding:22px 18px!important;gap:11px}.rs-ktile__t{font-size:22px}.rs-kbrands{font-size:13.5px;margin:6px 0 12px}}';
  /* 4. 12. 2026 – stránka 404 (Michael 4. 12.: upravit podle doporučení, klidně i odkazy na kategorie): hledání, hlavní kategorie a pár modelů s fotkou a cenou.
     Fotky kategorií a modely se berou z živého výpisu kategorií (nic natvrdo); když se nenačtou, zůstanou dlaždice kategorií bez fotek. */
  var E404_KAT = [['/roboticke-bezdratove-sekacky/', 'Robotické sekačky'], ['/roboticke-vysavace/', 'Robotické vysavače'], ['/bazenove-vysavace/', 'Bazénové vysavače'], ['/zavlazovani/', 'Zavlažování']];
  function page404() {
    if (!document.body.classList.contains('in-404')) return;
    var box = document.querySelector('.empty-content-404'); if (!box || box.dataset.rs404) return; box.dataset.rs404 = 1;
    var esc = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var tel = document.querySelector('a[href^="tel:"]'), num = tel ? tel.getAttribute('href').replace(/^tel:(\+420)?/, '').replace(/\D/g, '') : '';
    box.classList.add('rs-404');
    box.innerHTML = '<h1>Tuhle stránku jsme nenašli</h1><p class="rs-404__p">Odkaz je nejspíš starý, nebo se do adresy dostal překlep. Zkuste hledání, nebo pokračujte rovnou do kategorie.</p>' +
      '<form class="rs-404__s" action="/vyhledavani/" method="get" role="search"><input type="search" name="string" placeholder="Napište, co hledáte" aria-label="Hledat v obchodě" required><button type="submit">Hledat</button></form>' +
      '<h2>Kam dál</h2><div class="rs-404__k">' + E404_KAT.map(function (k) { return '<a href="' + k[0] + '"><span class="rs-404__ki"></span><b>' + k[1] + '</b></a>'; }).join('') + '</div>' +
      '<h2 class="rs-404__mh" hidden>Vybrané modely</h2><div class="rs-404__m"></div>' +
      '<p class="rs-404__c">Nenašli jste, co hledáte? ' + (num.length === 9 ? 'Zavolejte na <a href="tel:+420' + num + '">' + num.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3') + '</a> nebo <a href="/kontakty/">napište</a>' : '<a href="/kontakty/">Napište nám</a>') + ', poradí vám Michael.</p>';
    kEvt('stranka_404');
    box.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a'); if (a) kEvt(a.closest('.rs-404__k') ? 'stranka_404_kategorie' : a.closest('.rs-404__m') ? 'stranka_404_model' : 'stranka_404_odkaz'); });
    var get = function (u) { return fetch(u, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html');
      return [].map.call(d.querySelectorAll('#products > .product'), function (p) {
        var a = p.querySelector('a.image'), im = a && a.querySelector('img'), n = p.querySelector('[data-micro="name"]'), pr = p.querySelector('.price-final strong'), av = p.querySelector('.availability span');
        if (!a || !im || !n || !pr) return null; var ap = n.querySelector('.product-appendix'); if (ap) ap.remove();
        var o = { u: a.getAttribute('href'), i: (im.getAttribute('data-src') || im.getAttribute('src') || '').trim(), n: n.textContent.replace(/\s+/g, ' ').trim(), p: pr.textContent.replace(/\s+/g, ' ').trim(), a: av ? av.textContent.replace(/\s+/g, ' ').trim() : '' };
        return /^https:\/\//.test(o.i) && +o.p.replace(/\D/g, '') > 0 && !/nedostupn|ukončen|dotaz/i.test(o.a) ? o : null;
      }).filter(Boolean);
    }).catch(function () { return []; }); };
    Promise.all(E404_KAT.map(function (k) { return get(k[0]); })).then(function (all) {
      [].forEach.call(box.querySelectorAll('.rs-404__ki'), function (el, i) { if (all[i] && all[i][0]) el.style.backgroundImage = 'url("' + all[i][0].i.replace(/"/g, '') + '")'; });
      var pick = (all[1] || []).slice(1, 3).concat((all[0] || []).slice(1, 3)); if (pick.length < 2) return;
      box.querySelector('.rs-404__m').innerHTML = pick.map(function (o) { return '<a href="' + esc(o.u) + '"><img src="' + esc(o.i) + '" alt="" loading="lazy" width="423" height="318"><b>' + esc(o.n) + '</b>' + (o.a ? '<span>' + esc(o.a) + '</span>' : '') + '<strong>' + esc(o.p) + '</strong></a>'; }).join('');
      box.querySelector('.rs-404__mh').hidden = false;
    });
  }
  var CSS_404 =
    '.empty-content-404.rs-404{max-width:1120px;margin:0 auto;padding:18px 0 44px;text-align:left;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif}.rs-404 h1{font-size:34px;line-height:1.15;margin:0 0 10px!important}.rs-404 h2::before,.rs-404 h2::after{display:none!important}.rs-404 .rs-404__p{font-size:16.5px;line-height:1.6;color:#3d4a3d;margin:0 0 18px;max-width:62ch}' +
    '.rs-404__s{display:flex;gap:8px;max-width:560px;margin:0 0 34px}.rs-404__s input{flex:1;min-width:0;height:50px;padding:0 18px;border:1px solid #cfd8c8;border-radius:999px;font-size:16px;background:#fff;color:#1f261f}.rs-404__s input:focus{outline:0;border-color:#86bb41;box-shadow:0 0 0 3px rgba(134,187,65,.25)}' +
    '.rs-404__s button{height:50px;padding:0 24px;border:0;border-radius:999px;background:#1b3f20;color:#fff;font-weight:800;font-size:15.5px;cursor:pointer}.rs-404__s button:hover{background:#2c5a31}' +
    '.rs-404 h2{font-size:21px;line-height:1.25;margin:0 0 14px!important;color:#1f261f;font-weight:800}.rs-404 h2[hidden]{display:none}.rs-404__k,.rs-404__m{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin:0 0 36px}.rs-404__m:empty{display:none}' +
    '.rs-404__k a,.rs-404__m a{display:flex;flex-direction:column;border:1px solid #e6e8e3;border-radius:18px;background:#fff;overflow:hidden;text-decoration:none!important;transition:border-color .15s,box-shadow .15s}.rs-404__k a:hover,.rs-404__m a:hover{border-color:#86bb41;box-shadow:0 8px 20px rgba(27,63,32,.08)}' +
    '.rs-404__ki{display:block;aspect-ratio:4/3;background:#fff center/86% auto no-repeat;border-bottom:1px solid #eef0ea}.rs-404__k b{padding:13px 16px;font-size:16px;line-height:1.3;color:#1b3f20;font-weight:800}.rs-404__k b::after{content:" →";color:#86bb41}' +
    '.rs-404__m a{gap:6px;padding:14px}.rs-404__m img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:contain}.rs-404__m b{font-size:15px;line-height:1.35;color:#1f261f;font-weight:700}.rs-404__m span{font-size:13px;line-height:1.3;color:#4a7a1f}.rs-404__m strong{font-size:18px;color:#1b3f20;font-weight:800;margin-top:auto;padding-top:4px}' +
    '.rs-404 .rs-404__c{font-size:15.5px;line-height:1.6;color:#3d4a3d;margin:0}.rs-404__c a{color:#1b3f20!important;font-weight:700;text-decoration:underline!important;text-underline-offset:3px}' +
    '@media(max-width:767px){.empty-content-404.rs-404{padding:6px 0 30px}.rs-404 h1{font-size:26px}.rs-404__k,.rs-404__m{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:28px}.rs-404__s{margin-bottom:26px}.rs-404__s button{padding:0 18px}.rs-404__k b{padding:11px 12px;font-size:14.5px}.rs-404__k b::after{content:none}.rs-404__m a{padding:10px}.rs-404__m b{font-size:14px}}';
  /* 6. 12. 2026 (Míša: zprovoznění zdarma má být na stránce to hlavní; reklamy se nemění) – roboti se štítkem
     „Zprovoznění u vás doma zdarma“ (příznak v Shoptetu, spravuje copywriter). Nic natvrdo: které roboty to jsou, se pozná
     podle štítku, kraje bez příplatku se čtou z příplatku s volbou kraje. Po odebrání štítku všechno samo zmizí.
     Detail: panel pod galerií bez „od 3 490 Kč“, volba kraje jako čitelný blok u ceny, řádek v plovoucí liště.
     Titulní stránka a kategorie vysavačů: blok s odkazy na označené roboty. */
  var ZZ_FLAG = '.flag-zprovozneni-u-vas-doma-zdarma', ZZ_KAT = '/roboticke-vysavace/', ZZ_T = 'Zprovoznění u vás doma zdarma', ZZ_SUF = /\s*\+\s*(instalace|zprovoznění)[^+]*zdarma\s*$/i;
  function zzKraje(sel) { /* „Praha, Středočeský kraj, Vysočina – zdarma +0 Kč“ → „Praha, Středočeský kraj a Vysočina“ */
    var o = [].filter.call(sel ? sel.options : [], function (x) { return /zdarma/i.test(x.textContent) && !/^\s*bez /i.test(x.textContent); })[0]; if (!o) return '';
    var t = o.textContent.replace(/[\s ]+/g, ' ').trim().replace(/\s*\+\s*[\d ]+Kč$/, '').replace(/\s+[–-]\s+zdarma.*$/i, ''), i = t.lastIndexOf(', ');
    return i > 0 ? t.slice(0, i) + ' a ' + t.slice(i + 2) : t;
  }
  function zzIs() { return document.body.classList.contains('type-detail') && [].some.call(document.querySelectorAll(ZZ_FLAG), function (x) { return x.closest('.p-image-wrapper, .p-image') && !x.closest('.product'); }); }
  function zzDetail() {
    if (!zzIs()) return; var f = document.getElementById('product-detail-form'); if (!f) return;
    document.documentElement.classList.add('rs-zzd');
    var esc = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var sel = f.querySelector('select.surcharge-parameter'), kraje = zzKraje(sel);
    /* panel pod galerií vytváří widget-prodej.js se zpožděním a s obecným textem služby (cena od …) */
    var ins = document.querySelector('.rs-install');
    if (ins && !ins.dataset.rsZz) { ins.dataset.rsZz = 1; var ib = ins.querySelector('.tx b'), is = ins.querySelector('.tx span');
      if (ib) ib.textContent = ZZ_T; if (is) is.textContent = is.textContent.split(' · ')[0] + (kraje ? ' · ' + kraje + ' bez příplatku' : '');
      ins.addEventListener('click', function () { kEvt('zdarma_panel_klik'); }); }
    var tr = sel && sel.closest('tr.surcharge-list');
    if (tr && kraje && !tr.dataset.rsZz) { tr.dataset.rsZz = 1; tr.classList.add('rs-zzd-tr');
      var lab = tr.querySelector('th label');
      if (lab) { var lt = lab.textContent.replace(/\s+/g, ' ').trim().split(/\s+[–-]\s+/)[0]; lab.textContent = /zdarma/i.test(lt) ? lt : lt + ' zdarma';
        var sub = document.createElement('span'); sub.className = 'rs-zzd-s'; sub.textContent = 'Vyberte kraj, kam za vámi přijedeme. Po objednávce se ozveme a domluvíme termín.'; lab.insertAdjacentElement('afterend', sub); }
      tr.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.shkRadioSelectList__item')) { tr.classList.remove('rs-zzd-err'); kEvt('zdarma_kraj_volba'); } });
      sel.addEventListener('change', function () { if (sel.value) tr.classList.remove('rs-zzd-err'); });
      /* bez vybraného kraje Shoptet do košíku nevloží a jen orámuje možnosti – říct to i slovy a ukázat blok */
      var ab = f.querySelector('.add-to-cart-button'); if (ab) ab.addEventListener('click', function () { if (sel.required && !sel.value) { tr.classList.add('rs-zzd-err'); var r = tr.getBoundingClientRect(); if (r.top < 90 || r.bottom > innerHeight) tr.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }, true);
    }
    if (tr && tr.dataset.rsZz) [].forEach.call(tr.querySelectorAll('.shkRadioSelectList__item'), function (li) {
      if (li.dataset.rsV) return; var t = li.textContent.replace(/[\s ]+/g, ' ').trim(), m = t.match(/^(.*?)\s*\+\s*([\d ]+)\s*Kč$/); if (!m) return; li.dataset.rsV = 1;
      var nm = m[1].split(/\s+[–-]\s+/), amt = +m[2].replace(/\s/g, ''), note = (nm[1] || '').trim();
      var pt = amt ? (note ? note + ' ' : '') + '+' + m[2].trim() + ' Kč' : (/zdarma/i.test(note) ? 'zdarma' : '');
      li.innerHTML = '<span class="rs-v-n">' + esc(nm[0]) + '</span>' + (pt ? '<span class="rs-v-p' + (amt ? '' : ' rs-v-p--0') + '">' + esc(pt) + '</span>' : ''); li.setAttribute('aria-label', nm[0] + (pt ? ', ' + pt : ''));
    });
    var sb = document.querySelector('.rs-sb');
    if (sb && !sb.dataset.rsZz) { sb.dataset.rsZz = 1; var n = sb.querySelector('.rs-sb__n'), h1 = document.querySelector('.p-detail-inner-header h1'), tx = sb.querySelector('.rs-sb__t');
      if (n && h1) n.textContent = (h1.firstChild && h1.firstChild.textContent || h1.textContent).replace(/\s+/g, ' ').trim().replace(ZZ_SUF, '');
      if (tx) { var z = document.createElement('span'); z.className = 'rs-sb__z'; z.textContent = '+ instalace zdarma'; tx.appendChild(z); } }
  }
  function zzItems(d) {
    return [].map.call(d.querySelectorAll('#products > .product'), function (p) {
      if (!p.querySelector(ZZ_FLAG)) return null;
      var a = p.querySelector('a.image'), im = a && a.querySelector('img'), n = p.querySelector('[data-micro="name"]'), pr = p.querySelector('.price-final strong'), av = p.querySelector('.availability span'); if (!a || !im || !n || !pr) return null;
      n = n.cloneNode(true); var ap = n.querySelector('.product-appendix'); if (ap) ap.remove();
      var o = { u: a.getAttribute('href'), i: (im.getAttribute('data-src') || im.getAttribute('src') || '').trim(), n: n.textContent.replace(/\s+/g, ' ').trim().replace(ZZ_SUF, ''), p: pr.textContent.replace(/\s+/g, ' ').trim() };
      return /^https:\/\//.test(o.i) && +o.p.replace(/\D/g, '') > 0 && !/nedostupn|ukončen|dotaz/i.test(av ? av.textContent : '') ? o : null;
    }).filter(Boolean).slice(0, 5);
  }
  function zzHtml(u) { return fetch(u, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) { return new DOMParser().parseFromString(h, 'text/html'); }); }
  /* dlaždice služby ve výpisu vysavačů píše cenu zprovoznění – s nabídkou zdarma by si odporovaly */
  function zzTile() { var el = document.querySelector('.rs-ktile__c'); if (!el || el.hidden || !window.__rsZz) return; var m = el.textContent.match(/^Zprovoznění ((za|od) .*)$/); if (m) el.textContent = 'K vybraným robotům zdarma, jinak ' + m[1]; }
  function zzBlock() {
    var b = document.body, hp = b.classList.contains('in-index'), akce = b.classList.contains('type-category') && /^\/akce\/?$/.test(location.pathname), kat = !akce && b.classList.contains('type-category') && kType() === 'vysavac', big = hp || akce;
    if ((!hp && !kat && !akce) || document.querySelector('.rs-zz')) return;
    var esc = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var ss = function (k, v) { try { if (v === undefined) return JSON.parse(sessionStorage.getItem(k) || 'null'); sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} return null; };
    var draw = function (items) {
      if (!items || items.length < (hp ? 2 : 1) || document.querySelector('.rs-zz')) return;
      var at = document.querySelector(hp ? '#content .banners-row' : akce ? '.category-top .rs-akce' : '.category-top .rs-khero'); if (!at) return;
      var s = document.createElement('section'); s.className = 'rs-zz rs-zz--' + (big ? 'hp' : 'kat') + (akce ? ' rs-zz--akce' : ''); s.setAttribute('aria-label', ZZ_T);
      s.innerHTML = '<div class="rs-zz__t"><' + (hp ? 'h2' : 'b') + ' class="rs-zz__h">' + ZZ_T + '</' + (hp ? 'h2' : 'b') + '><p class="rs-zz__p">' + (big ? 'K těmto robotům přijedeme, připojíme je k Wi-Fi, vytvoříme mapu bytu a vše vysvětlíme. ' : '') + '<span class="rs-zz__k"></span></p></div><div class="rs-zz__l">' +
        items.map(function (o) { return '<a class="rs-zz__c" href="' + esc(o.u) + '"><img src="' + esc(o.i) + '" alt="" loading="lazy" width="423" height="318"><span class="rs-zz__x"><span class="rs-zz__n">' + esc(o.n) + '</span><strong>' + esc(o.p) + '</strong></span></a>'; }).join('') + '</div>';
      if (hp) { var w = document.createElement('div'); w.className = 'container rs-zz-w'; w.appendChild(s); at.insertAdjacentElement('afterend', w); } else at.insertAdjacentElement(akce ? 'afterbegin' : 'afterend', s);
      s.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.rs-zz__c')) kEvt(hp ? 'zdarma_blok_hp_klik' : akce ? 'zdarma_blok_akce_klik' : 'zdarma_blok_kat_klik'); });
      if (kat) { window.__rsZz = items.length; zzTile(); }
      var kr = function (k) { if (k) s.querySelector('.rs-zz__k').textContent = k + ' bez příplatku, jinam jen dojezd podle kraje.'; };
      var k = ss('rs_zz_k'); if (k) kr(k); else zzHtml(items[0].u).then(function (d) { var x = zzKraje(d.querySelector('select.surcharge-parameter')); if (x) { ss('rs_zz_k', x); kr(x); } }).catch(function () {});
    };
    if (kat) { draw(zzItems(document)); return; }
    var c = ss('rs_zz'); if (c && c.length) { draw(c); return; }
    setTimeout(function () { zzHtml(ZZ_KAT).then(function (d) { var it = zzItems(d); if (it.length) ss('rs_zz', it); draw(it); }).catch(function () {}); }, 600);
  }
  /* 6. 12. 2026 (Michael): záložka „Doprava a instalace“ v detailu robotických vysavačů a sekaček (ne u příslušenství a služeb) – kroky 1–5, jak objednat robota a instalaci.
     Tři znění: robot se zprovozněním zdarma (štítek), vysavač s placeným zprovozněním, sekačka s placenou instalací. Nic natvrdo: cena služby se čte z její stránky,
     kraje z příplatku, telefon z hlavičky. S instalací robota vezeme s sebou a zprovozníme na místě, kurýrem předem jen na přání zákazníka. */
  function jakTab() {
    if (jakTab.on || !document.body.classList.contains('type-detail')) return; jakTab.on = 1;
    var JF = 'https://cdn.jsdelivr.net/gh/Zirk0n/robotisekacky-widgety@main/img/doprava/michael-nese-krabici-luba-';
    var FOTO = '<figure class="rs-jak__f"><img src="' + JF + '800.jpg" srcset="' + JF + '800.jpg 800w, ' + JF + '1200.jpg 1200w" sizes="(max-width:991px) 92vw, 400px" alt="Michael nese krabici s robotickou sekačkou brankou na zahradu" width="800" height="597" loading="lazy"></figure>';
    var esc = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    function seg() {
      var c = [].map.call(document.querySelectorAll('.breadcrumbs a, [class*="breadcrumb"] a'), function (a) { return a.textContent; }).join(' | ');
      if (/příslušenství|náhradní|instalace a servis/i.test(c)) return '';
      return /robotické vysavače/i.test(c) ? 'vysavac' : /sekačk/i.test(c) ? 'sekacka' : '';
    }
    function kraje() {
      var s = document.querySelector('#product-detail-form select.surcharge-parameter'), o = [].filter.call(s ? s.options : [], function (x) { return /zdarma/i.test(x.textContent) && !/^\s*bez /i.test(x.textContent); })[0]; if (!o) return '';
      var t = o.textContent.replace(/[\s ]+/g, ' ').trim().replace(/\s*\+\s*[\d ]+Kč$/, '').replace(/\s+[–-]\s+zdarma.*$/i, ''), i = t.lastIndexOf(', ');
      return i > 0 ? t.slice(0, i) + ' a ' + t.slice(i + 2) : t;
    }
    function zd() { return [].some.call(document.querySelectorAll(ZZ_FLAG), function (x) { return x.closest('.p-image-wrapper, .p-image') && !x.closest('.product'); }); }
    function mk() {
      if (document.getElementById('rs-jak')) return true;
      var tabs = document.getElementById('p-detail-tabs'), tc = document.getElementById('tab-content'), s = seg(); if (!tabs || !tc || !s) return !!(tabs && tc);
      var h1 = document.querySelector('.p-detail-inner-header h1'); if (h1 && /^(Instalace|Zprovoznění|Předvedení|Zimní servis|Servis|Obhlídka|Oprava)/i.test(h1.textContent.trim())) return true;
      var zdarma = zd();
      var kr = kraje(), tel = document.querySelector('a[href^="tel:"]'), num = tel ? tel.getAttribute('href').replace(/^tel:(\+420)?/, '').replace(/\D/g, '') : '';
      var SVC = s === 'vysavac' ? ['/zprovozneni-robotickeho-vysavace/', 'zprovoznění'] : ['/instalace-bezdratove-roboticke-sekacky-2/', 'instalace'];
      var co = s === 'vysavac' ? 'robota' : 'sekačku', kroky;
      /* 24. 12. 2026 (Michael): instalace trvá běžně 5–6 hodin, platí pro LUBA a nové Gardeny na rok 2027. Délka se čte
         z popisu produktu (krok „5–6 hodin práce“), aby záložka a popis říkaly totéž. LUBA 4 ji v popisu zatím nemá. */
      var pop = document.getElementById('description'), dm = pop && (pop.textContent || '').match(/(\d)\s*[–-]\s*(\d)\s*hodin[ay]?\s+(?:práce|instalace)/i);
      var doba = dm && +dm[1] >= 5 ? dm[1] + '–' + dm[2] : (h1 && /LUBA 4/i.test(h1.textContent) ? '5–6' : '3–5');
      var PLAT = 'Zaplatit můžete kartou, převodem nebo dalšími způsoby, které uvidíte v košíku. <a href="/platby/">Způsoby platby</a>';
      var DRIV = function (ho) { return 'Chcete ' + ho + ' mít doma dřív? Napište to do poznámky k objednávce nebo nám to řekněte po telefonu. Pošleme ' + ho + ' kurýrem předem a přijedeme potom.'; };
      if (zdarma) kroky = [
        ['Vložte robota do košíku', 'U ceny vyberte kraj, kam za vámi přijedeme. Zprovoznění je v ceně robota, nic dalšího do košíku nepřidáváte.' + (kr ? ' ' + esc(kr) + ' bez příplatku, jinam jen dojezd podle kraje.' : '')],
        ['Dokončete objednávku', PLAT],
        ['Ozveme se a domluvíme termín', 'Po objednávce vám zavoláme a vybereme den, který se vám hodí.'],
        ['Robota přivezeme s sebou', 'Nečekáte na kurýra. V domluvený den ho přivezeme a rovnou zprovozníme. ' + DRIV('ho')],
        ['Zprovozníme ho u vás doma', 'Připojíme robota k Wi-Fi, vytvoříme mapu bytu, naplánujeme úklid a všechno vysvětlíme. Obvykle to trvá 1–2 hodiny.']
      ];
      else if (s === 'vysavac') kroky = [
        ['Vložte robota do košíku', 'Když chcete jen robota, pošleme ho kurýrem. Termín doručení vidíte u ceny.'],
        ['Chcete ho nastavit u vás doma? Přidejte zprovoznění', 'Do košíku vložte i službu <a href="' + SVC[0] + '">Zprovoznění robotického vysavače</a><span data-rs-jak-cena></span>. Když ji nechcete, tento krok přeskočte.'],
        ['Dokončete objednávku', PLAT],
        ['Se zprovozněním robota přivezeme s sebou', 'Po objednávce se ozveme a domluvíme termín. Robota přivezeme ten den sami, na kurýra nečekáte. ' + DRIV('ho')],
        ['Zprovozníme ho u vás doma', 'Připojíme robota k Wi-Fi, vytvoříme mapu bytu, naplánujeme úklid a všechno vysvětlíme. Obvykle to trvá 1–2 hodiny.']
      ];
      else kroky = [
        ['Vložte sekačku do košíku', 'Když chcete jen sekačku, pošleme ji kurýrem. Termín doručení vidíte u ceny.'],
        ['Chcete ji rovnou nainstalovat? Přidejte instalaci', 'Do košíku vložte i službu <a href="' + SVC[0] + '">Instalace bezdrátové robotické sekačky</a><span data-rs-jak-cena></span> a vyberte u ní zónu podle kraje. Když ji nechcete, tento krok přeskočte.'],
        ['Dokončete objednávku', PLAT],
        ['S instalací sekačku přivezeme s sebou', 'Po objednávce se ozveme a domluvíme termín. Sekačku přivezeme v den instalace sami, na kurýra nečekáte. ' + DRIV('ji')],
        ['Nainstalujeme ji na zahradě', 'Zmapujeme zahradu, nastavíme zóny a plán sekání a ukážeme vám obsluhu. U běžné zahrady jsme hotoví za ' + doba + ' hodin a sekačka ten den už seká.']
      ];
      var pane = document.createElement('div'); pane.id = 'rs-jak'; pane.className = 'tab-pane fade rs-jak'; pane.setAttribute('role', 'tabpanel');
      pane.innerHTML = '<h2>' + (zdarma ? 'Jak objednat robota se zprovozněním zdarma' : s === 'vysavac' ? 'Jak objednat robota a zprovoznění' : 'Jak objednat sekačku a instalaci') + '</h2><div class="rs-jak__in"><ol class="rs-jak__l">' +
        kroky.map(function (k, i) { return '<li><span class="rs-jak__n" aria-hidden="true">' + (i + 1) + '</span><div><b>' + k[0] + '</b><p>' + k[1] + '</p></div></li>'; }).join('') + '</ol>' +
        '<aside class="rs-jak__a">' + (s === 'sekacka' ? FOTO : '') + '<b>Nejste si jistí, jak objednat?</b><p>' + (num.length === 9 ? 'Zavolejte na <a href="tel:+420' + num + '">' + num.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3') + '</a>, objednávku s vámi projde Michael.' : '<a href="/kontakty/">Napište nám</a>, objednávku s vámi projdeme.') + '</p><p><a href="/doprava/">Doprava a její ceny</a><br><a href="' + SVC[0] + '">Jak probíhá ' + SVC[1] + '</a></p></aside></div>';
      var after = document.getElementById('parameters') || document.getElementById('description'); if (after && after.parentNode === tc) tc.insertBefore(pane, after.nextSibling); else tc.appendChild(pane);
      var li = document.createElement('li'); li.className = 'shp-tab rs-jak-tab'; li.setAttribute('role', 'none'); li.setAttribute('data-width', '190');
      li.innerHTML = '<a href="#rs-jak" class="shp-tab-link" role="tab" data-toggle="tab">Doprava a instalace</a>';
      var pt = tabs.querySelector('.shp-tab.param') || tabs.querySelector('.shp-tab'); tabs.insertBefore(li, pt ? pt.nextSibling : null);
      li.addEventListener('click', function () { kEvt('doprava_zalozka_klik'); });
      var ce = pane.querySelector('[data-rs-jak-cena]'); if (ce) fetch(SVC[0], { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) { var d = new DOMParser().parseFromString(h, 'text/html'), e = d.querySelector('.p-final-price-wrapper .price-final-holder.default-variant') || d.querySelector('.p-final-price-wrapper .price-final'), m = e && e.textContent.replace(/[\s\u00a0]+/g, ' ').match(/(od )?\d[\d ]*Kč/); if (m) ce.textContent = (m[1] ? ' ' : ' za ') + m[0].replace(/ /g, '\u00a0'); }).catch(function () {});
      return true;
    }
    /* u volby kraje odkaz, který záložku otevře (blok volby kraje vzniká později než záložka, proto zvlášť) */
    function link() {
      var sub = document.querySelector('.rs-zzd-s'), li = document.querySelector('.rs-jak-tab'), tabs = document.getElementById('p-detail-tabs'); if (!sub || !li || !tabs || sub.querySelector('.rs-jak-open')) return;
      var a = document.createElement('a'); a.href = '#rs-jak'; a.className = 'rs-jak-open'; a.textContent = 'Jak to probíhá'; sub.appendChild(document.createTextNode(' ')); sub.appendChild(a);
      a.addEventListener('click', function (e) { e.preventDefault(); li.querySelector('a').click(); tabs.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    }
    var n = 0; (function go() { try { mk(); link(); } catch (e) {} if ((!document.getElementById('rs-jak') || (zd() && !document.querySelector('.rs-jak-open'))) && ++n < 16) setTimeout(go, 600); })();
  }
  var CSS_ZZ =
    'html.rs-zzd .p-variants-block table.detail-parameters,html.rs-zzd .p-variants-block table.detail-parameters>tbody{display:block;width:100%}' +
    'html.rs-zzd tr.rs-zzd-tr{display:block!important;margin:0 0 4px!important;padding:16px 18px!important;border:1px solid #cfe0bd!important;border-radius:18px;background:#f4f9ee;box-sizing:border-box}' +
    'html.rs-zzd tr.rs-zzd-tr>th,html.rs-zzd tr.rs-zzd-tr>td{display:block!important;width:100%!important;padding:0!important;text-align:left!important;border:0!important;background:none!important}' +
    'html.rs-zzd tr.rs-zzd-tr>th label{display:block;margin:0 0 3px!important;font-size:19px!important;line-height:1.25!important;font-weight:800!important;text-transform:none!important;letter-spacing:0!important;color:#1b3f20!important}' +
    '.rs-zzd-s{display:block;margin:0 0 12px;font-size:14.5px;line-height:1.45;font-weight:400;color:#3d4a3d;text-transform:none;letter-spacing:0}tr.rs-zzd-err .rs-zzd-s{color:#b3261e;font-weight:700}' +
    'html.rs-zzd tr.rs-zzd-tr .shkRadioSelectList{display:flex!important;flex-direction:column;gap:7px;margin:0!important;padding:0!important}' +
    'html.rs-zzd tr.rs-zzd-tr .shkRadioSelectList__item{display:flex!important;align-items:center;justify-content:space-between;gap:12px;width:100%!important;max-width:none!important;margin:0!important;box-sizing:border-box;background:#fff;border-radius:12px;font-size:15px;line-height:1.35}.rs-v-p--0{color:#1d7a22}html.rs-zzd tr.rs-zzd-tr .shkRadioSelectList__item.is-selected{border-color:#2e7d1f!important;box-shadow:0 0 0 1px #2e7d1f}' +
    '.rs-sb__z{display:none}html.rs-zzd .rs-sb__z{display:block;font-size:13px;font-weight:800;color:#1d7a22;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}html.rs-zzd .rs-sb__a{display:none}@media(max-width:767px){html.rs-zzd .rs-sb__z{font-size:13px}}' +
    '.rs-zz{margin:18px 0;padding:22px 24px;border-radius:22px;background:#1b3f20;color:#fff;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;text-align:left}' +
    '.rs-zz .rs-zz__h{display:block;margin:0!important;padding:0;font-size:24px;line-height:1.2;font-weight:800;color:#fff!important;text-transform:none}.rs-zz .rs-zz__p{margin:6px 0 0;font-size:15.5px;line-height:1.5;color:rgba(255,255,255,.9);max-width:74ch}' +
    '.rs-zz__l{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin-top:16px}' +
    '.rs-zz__c{display:flex;flex-direction:column;gap:6px;padding:12px;border-radius:14px;background:#fff;text-decoration:none!important;color:#1f261f!important;transition:box-shadow .15s}.rs-zz__c:hover,.rs-zz__c:focus-visible{box-shadow:0 0 0 3px #86bb41;outline:0}' +
    '.rs-zz__c img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:contain}.rs-zz__x{display:flex;flex-direction:column;gap:3px;flex:1 1 auto;min-width:0}.rs-zz__n{font-size:14.5px;line-height:1.3;font-weight:700;color:#1f261f}.rs-zz__c strong{margin-top:auto;font-size:16.5px;font-weight:800;color:#1b3f20}' +
    '@media(min-width:1100px){.rs-zz--hp{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:30px;align-items:center;padding:26px 28px}.rs-zz--hp .rs-zz__l{margin-top:0}.rs-zz--hp .rs-zz__h{font-size:30px}}' +
    '.rs-zz--kat{margin:14px 0 8px;padding:16px 18px}.rs-zz--kat .rs-zz__t{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 14px}.rs-zz--kat .rs-zz__h{font-size:20px}.rs-zz--kat .rs-zz__p{margin:0;font-size:14.5px;max-width:none}.rs-zz--kat .rs-zz__l{margin-top:12px;gap:8px}' +
    '.rs-zz--kat .rs-zz__c{flex-direction:row;align-items:center;gap:10px;padding:6px 10px 6px 6px;border-radius:12px}.rs-zz--kat .rs-zz__c img{width:62px;flex:0 0 62px;aspect-ratio:1/1}.rs-zz--kat .rs-zz__x{gap:1px}.rs-zz--kat .rs-zz__n{font-size:13.5px;line-height:1.25}.rs-zz--kat .rs-zz__c strong{font-size:14px}' +
    '@media(max-width:767px){.rs-zz{margin:14px 0;padding:18px 16px;border-radius:18px}.rs-zz .rs-zz__h{font-size:21px}.rs-zz .rs-zz__p{font-size:15px}.rs-zz--kat .rs-zz__h{font-size:18.5px}.rs-zz--kat .rs-zz__p{font-size:14px}.rs-zz__l{display:flex;overflow-x:auto;gap:8px;margin:14px -16px 0;padding:0 16px 2px;scrollbar-width:none;-webkit-overflow-scrolling:touch}.rs-zz__l::-webkit-scrollbar{display:none}.rs-zz__c{flex:0 0 150px}.rs-zz--kat .rs-zz__c{flex:0 0 218px}}' +
    '.rs-zz--akce{margin:0 0 18px}@media(min-width:768px){.rs-zz--akce .rs-zz__l{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}.rs-zz--akce .rs-zz__c:only-child{grid-column:1/-1;flex-direction:row;align-items:center;gap:14px;max-width:420px;padding:10px 16px 10px 10px}.rs-zz--akce .rs-zz__c:only-child img{width:128px;flex:0 0 128px}.rs-zz--akce .rs-zz__c:only-child .rs-zz__n{font-size:16px}.rs-zz--akce .rs-zz__c:only-child strong{margin-top:4px;font-size:18px}}@media(min-width:1100px){.rs-zz--akce:has(.rs-zz__c:nth-child(3)){grid-template-columns:minmax(0,1fr);gap:16px}}' +
    '.rs-jak{padding-bottom:30px}.rs-jak h2{margin:0 0 18px!important;outline:0}.rs-jak__in{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:36px;align-items:start;max-width:1060px}.rs-jak__l{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:18px}.rs-jak__l li{display:flex;gap:16px;align-items:flex-start;margin:0;padding:0}.rs-jak__l li::before{content:none!important}.rs-jak__n{flex:0 0 36px;width:36px;height:36px;border-radius:50%;background:#1b3f20;color:#fff;font-weight:800;font-size:16px;line-height:1;display:flex;align-items:center;justify-content:center;font-variant-numeric:tabular-nums}.rs-jak__l b{display:block;font-size:17.5px;line-height:1.3;color:#1f261f;margin:6px 0 3px}.rs-jak__l p{margin:0;font-size:15.5px;line-height:1.55;color:#3d4a3d;max-width:62ch}.rs-jak a{color:#1b3f20;font-weight:700;text-decoration:underline;text-underline-offset:3px}.rs-jak__a{padding:20px 22px;border:1px solid #dfe8d5;border-radius:18px;background:#f4f9ee}.rs-jak__a b{display:block;font-size:16.5px;color:#1b3f20;margin:0 0 6px}.rs-jak__a p{margin:0 0 10px;font-size:15px;line-height:1.55;color:#3d4a3d}.rs-jak__a p:last-child{margin:0}.rs-jak__f{margin:0 0 14px}.rs-jak__f img{display:block;width:100%;height:auto;border-radius:12px}.rs-jak__f[hidden]{display:none}.siteCookies__text sup,.siteCookies__text sup *{font-size:13px!important}.cart-related-button .price small{font-size:13px!important}html:root body .trust-kicker,html:root body .trust-badge,html:root body .hi-label,html:root body .hi-note,html:root body .tech-photo-overlay span,html:root body .tech-eyebrow,html:root body .test-author,html:root body .price-hot-badge,html:root body .price-tier,html:root body .price-vat,html:root body .tips-media>.tips-badge>span,html:root body .brands-label,html:root body .rsw-modal-stat .lbl,html:root body .ir-note,html:root body .rs-svc-k,html:root body .rk-formbox>summary small,html:root body .price-measure,html:root body [style*="font-size:.7"][style*="rem"],html:root body [style*="font-size:.8rem"],html:root body [style*="font-size:11px"],html:root body [style*="font-size:12px"],html:root body [style*="font-size:12.5px"]{font-size:13px!important}html:root body .trust-kicker{letter-spacing:.03em!important}@media(max-width:767px){html:root body .qt-p,html:root body .qt-stat,html:root body .rsw-cap{font-size:13px!important}html:root body .hi-stats .hi-stat{padding-left:4px!important;padding-right:4px!important}html:root body .hi-label{letter-spacing:-.01em!important}}.rs-jak__f figcaption{margin-top:6px;font-size:13px;color:#6b756b}html body .rs-jak-open{color:#1b3f20;font-weight:700;text-decoration:underline!important;text-underline-offset:3px;white-space:nowrap}@media(max-width:991px){.rs-jak__in{grid-template-columns:1fr;gap:22px}}@media(max-width:767px){.rs-jak__l{gap:15px}.rs-jak__l li{gap:12px}.rs-jak__n{flex-basis:32px;width:32px;height:32px;font-size:15px}.rs-jak__l b{font-size:16.5px;margin-top:5px}.rs-jak__l p{font-size:15px}}';
  function liveList(url) {
    var my = ++LIVE_N, pr = document.getElementById('products');
    if (pr) pr.classList.add('rs-loading');
    return fetch(url, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (h) {
      if (my !== LIVE_N) return;
      var d = new DOMParser().parseFromString(h, 'text/html');
      [['#products', 1], ['.listingControls', 0], ['#filters', 1]].forEach(function (x) {
        var a = document.querySelector(x[0]), b = d.querySelector(x[0]); if (!a) return;
        if (!b) { if (x[0] === '#products') a.innerHTML = ''; return; }
        if (x[1]) a.innerHTML = b.innerHTML; else a.outerHTML = b.outerHTML;
      });
      try { history.replaceState(history.state, '', url.replace(/#.*$/, '') + '#rsn'); } catch (e) {}
      pr = document.getElementById('products'); if (pr) pr.classList.remove('rs-loading');
      /* líně načítané obrázky Shoptetu (data-src) – po výměně výpisu je nikdo nespustí; a dát Shoptetu vědět o novém obsahu (košík, porovnání) */
      if (pr) [].forEach.call(pr.querySelectorAll('img[data-src]'), function (im) { var s = im.getAttribute('src') || ''; if (!s || /^data:|blank\.gif|placeholder/.test(s)) im.src = im.getAttribute('data-src').trim(); im.classList.remove('lazy', 'lazyload'); im.style.opacity = ''; });
      /* 8. 11.: NEvolat ShoptetDOMPageContentLoaded – Shoptet při něm znovu inicializuje vše a zdvojuje posluchače
         (+75 při každém výběru, k tomu XHR navíc); po několika desítkách kliků stránka zamrzla („Stránka nereaguje“). */
      [cardPrices, appTyp, soldOutLast, listCount, availColors, sliders, filtersExtra, filtersOpen, kTile, revTile].forEach(function (f) { try { f(); } catch (e) {} });
    }, function (e) { if (pr) pr.classList.remove('rs-loading'); throw e; });
  }
  /* 7. 11. (Michael): recenze v kategorii jako dlaždice místo 5. produktu (2. řada) – pečeť, 5,0, počet a střídající se
     texty recenzí z data/recenze.json (stejný zdroj jako hodnocení jinde). Velký karusel recenzí v popisu kategorie se skryje (CSS). */
  /* 8. 11. (Michael): v některých šířkách se dlaždice „zvláštně vyplnila“ – ve 2 sloupcích (768–1279 px) měla 66 %
     a citace se lámala po slovech. Šířka teď podle skutečného počtu sloupců výpisu. */
  function revTileSize() {
    var t = document.querySelector('#products > .rs-revtile'); if (!t) return;
    var pr = t.parentNode, c = pr.querySelector(':scope>.product:not(.rs-revtile)'); if (!c) return;
    var pw = pr.getBoundingClientRect().width, cw = c.getBoundingClientRect().width; if (!pw || !cw) return;
    var cols = Math.max(1, Math.round(pw / cw)), span = cols >= 3 ? 2 : cols, pct = (span / cols * 100).toFixed(3) + '%', tw = pw * span / cols;
    ['flex', 'max-width', 'width'].forEach(function (k) { t.style.setProperty(k, k === 'flex' ? '0 0 ' + pct : pct, 'important'); });
    t.classList.toggle('rs-revtile--row', tw >= 520); t.classList.toggle('rs-revtile--narrow', tw >= 520 && tw < 760); t.classList.toggle('rs-revtile--mini', tw < 520);
  }
  var REV_DATA = null;
  function revData() { if (!REV_DATA) { try { REV_DATA = fetch('https://raw.githubusercontent.com/Zirk0n/robotisekacky-widgety/main/data/recenze.json').then(function (r) { return r.json(); }).catch(function () { return null; }); } catch (e) { REV_DATA = Promise.resolve(null); } } return REV_DATA; }
  function revTile() {
    if (!document.body.classList.contains('type-category')) return;
    var pr = document.getElementById('products'); if (!pr || pr.querySelector('.rs-revtile')) return;
    var items = pr.querySelectorAll(':scope>.product:not(.rs-ktile)'), kat = pr.querySelector('.rs-ktile') ? (window.matchMedia('(max-width: 767px)').matches ? 8 : 6) : 4; if (items.length < kat + 2) return;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var t = document.createElement('div'); t.className = 'product rs-revtile';
    t.innerHTML = '<a class="p rs-revtile__in" href="/hodnoceni-obchodu/"><span class="rs-revtile__l"><span class="rs-revtile__top"><img src="' + HEU_LOGO + '" alt="Ověřeno zákazníky – Heureka" width="64" height="64"><span><b class="rs-revtile__avg" data-rs-review-avg>5,0</b><span class="rs-stars" aria-hidden="true">★★★★★</span></span></span>' +
      '<span class="rs-revtile__cnt"><b data-rs-review-count>424</b> ověřených hodnocení obchodu</span></span><span class="rs-revtile__r"><span class="rs-revtile__q"></span><span class="rs-revtile__more">Přečíst hodnocení →</span></span></a>';
    pr.insertBefore(t, items[kat]); revTileSize();
    if (!window.rsRevRz) { window.rsRevRz = 1; var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(revTileSize, 150); }); }
    revData().then(function (d) {
      if (!d || !d.recenze || !d.recenze.length) { t.remove(); return; } /* 25. 11.: bez dat žádný poloprázdný box */ var q = t.querySelector('.rs-revtile__q');
      t.querySelector('[data-rs-review-count]').textContent = d.celkem || 424; if (d.prumer) t.querySelector('[data-rs-review-avg]').textContent = String(d.prumer).replace('.', ',');
      var L = d.recenze.filter(function (r) { return r.text && r.text.length > 40 && r.text.length < 230; }); if (!L.length) { t.remove(); return; } var i = 0;
      /* v kategorii vysavačů přednostně recenze o vysavačích, u sekaček o sekačkách (ať nesedí recenze sekačky u vysavačů) */
      var kind = /vysava/.test(location.pathname) && !/bazen/.test(location.pathname) ? /vysava/i : /sekac/.test(location.pathname) ? /sekač|sekac|zahrad/i : /bazén|bazen/.test(location.pathname) ? /bazén|bazen/i : null;
      if (kind) { var other = /vysava/.test(kind.source) ? /sekač|sekačk|zahrad|bazén/i : /vysavač/i; var K = L.filter(function (r) { return kind.test(r.text); }); var N = L.filter(function (r) { return !kind.test(r.text) && !other.test(r.text); }); L = K.concat(N); if (!L.length) return; }
      var show = function () { var r = L[i % L.length]; q.classList.remove('on'); setTimeout(function () { q.innerHTML = '„' + esc(r.text.trim()) + '“<b>— ' + esc(r.jmeno || 'zákazník') + '</b>'; q.classList.add('on'); }, 250); i++; };
      show(); if (!t.dataset.rsT) t.dataset.rsT = setInterval(function () { if (!document.body.contains(t)) return; show(); }, 6000);
    });
  }
  /* 7. 11. (Michael): karty značek (Roborock / Ecovacs / Dreame) v popisu kategorie schovat pod rozbalovací roletku –
     zůstává nadpis a úvodní odstavec; šipky karet, které „nic nedělají“, tím zmizí z prvního pohledu (EB F11) */
  function brandFold() {
    var g = document.querySelector('.category-perex .rs-cat-topgrid'); if (!g || g.closest('.rs-cat-brands')) return;
    var names = [].map.call(g.querySelectorAll('.rs-cat-topitem strong'), function (s) { return s.textContent.trim(); }).filter(Boolean);
    var d = document.createElement('details'); d.className = 'rs-cat-more rs-cat-brands';
    d.innerHTML = '<summary>Značky v nabídce' + (names.length ? ': ' + names.slice(0, -1).join(', ') + (names.length > 1 ? ' a ' : '') + names[names.length - 1] : '') + '</summary>';
    g.parentNode.insertBefore(d, g); d.appendChild(g);
  }
  var CSS_NAV =
    /* Nejprodávanější v kategoriích pryč (Michael 7. 11.: ukazoval příslušenství před roboty) */
    'body.type-category .products-top-wrapper{display:none!important}' +
    /* velký karusel recenzí v popisu kategorie → nahrazen dlaždicí ve výpisu */
    'body.type-category .category-perex .rs-cat-reviews{display:none!important}' +
    '.rs-cat-brands>.rs-cat-topgrid{margin:4px 0 14px}' +
    /* rozcestník v liquid designu: skleněný panel, čipy, lišta s počtem a Zrušit výběr */
    'html body .rsn--cat{position:relative;margin:18px 0 10px;padding:20px 20px 16px!important;border-radius:26px;background:linear-gradient(135deg,rgba(255,255,255,.82),rgba(239,247,231,.72));border:1px solid rgba(255,255,255,.9);box-shadow:0 18px 40px rgba(27,63,32,.10),inset 0 1px 0 rgba(255,255,255,.9);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}' +
    'html body .rsn--cat .rsn__c{border-radius:18px;border:1.5px solid rgba(27,63,32,.10);background:rgba(255,255,255,.78);box-shadow:0 6px 16px rgba(27,63,32,.06)}' +
    'html body .rsn--cat .rsn__c[aria-pressed=true]{background:#1b3f20;border-color:#1b3f20;color:#fff;box-shadow:0 10px 22px rgba(27,63,32,.25)}html body .rsn--cat .rsn__c[aria-pressed=true] svg{background:rgba(255,255,255,.14);stroke:#fff}' +
    'html body .rsn--cat .rsn__c[aria-pressed=true] i{background:#9fd14f;border-color:#9fd14f}' +
    '.rsn__bar{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin:0 0 12px;padding:10px 12px 10px 18px;border-radius:999px;background:rgba(255,255,255,.9);border:1px solid rgba(27,63,32,.10);box-shadow:0 8px 20px rgba(27,63,32,.08)}' +
    '.rsn__cnt{flex:1 1 auto;font-size:15.5px;color:#2b3328;display:inline-flex;align-items:center;gap:8px}.rsn__cnt b{font-size:20px;color:#1b3f20}' +
    '.rsn__bar .rsn__go{padding:10px 20px!important;font-size:15px!important}' +
    'button.rsn__reset{border:1.5px solid rgba(27,63,32,.18)!important;background:#fff!important;color:#1b3f20!important;border-radius:999px!important;padding:9px 16px!important;font:inherit;font-size:14.5px!important;font-weight:700!important;text-decoration:none!important;cursor:pointer}button.rsn__reset:hover{border-color:#1b3f20!important}' +
    '.rsn__spin{width:16px;height:16px;border-radius:50%;border:2.5px solid #cfe3bd;border-top-color:#1b3f20;animation:rsspin .7s linear infinite}@keyframes rsspin{to{transform:rotate(360deg)}}' +
    '#products.rs-loading{opacity:.45;pointer-events:none;transition:opacity .15s}' +
    '@media(max-width:767px){.rsn__bar{border-radius:18px;padding:10px 12px}.rsn__cnt{flex:1 0 100%}.rsn__bar .rsn__go{flex:1 1 auto;justify-content:center}}' +
    /* dovětek (co robot vyřeší) na vlastním řádku pod názvem – tmavší pro kontrast, dlaždice o kousek vyšší */
    'html body .products-block .product .p-in-in a.name{-webkit-line-clamp:unset!important;display:block!important;min-height:0!important;max-height:none!important}' +
    'html body .products-block .product .p-in-in a.name>span{display:block}html body #products .product .product-appendix{display:block;margin-top:5px;font-size:14px;line-height:1.35;font-weight:600;color:#3a4a36;min-height:2.7em}' +
    'html body #products .product .product-appendix .rs-app-typ{display:none!important}' +
    /* 7. 11. (Michael + EB feedback F3): konverzní barva – oranžová jen pro cestu ke košíku (Do košíku ve výpisu, v detailu,
       plovoucí bublina, kroky košíku). Zelená zůstává značce a ostatním tlačítkům, červená slevám. #C9560A: kontrast s bílým
       písmem 4,4 : 1 (tučné písmo tlačítek). */
    'html body .products-block .btn-cart,html body .type-detail .p-to-cart-block .add-to-cart-button,html body .type-detail .p-to-cart-block .btn-conversion,html body .rs-sb__btn,html body .next-step .btn-conversion,html body .next-step-forward,html body .ordering-process .btn-conversion,html body .ordering-process .next-step-finish,html body .btn.btn-conversion,html body a.btn-conversion,html body button.btn-conversion{--rs-btn-primary-bg:linear-gradient(180deg,#D8620F 0%,#C2510A 100%);--rs-btn-primary-bg-hover:#B04A08;--rs-btn-primary-fg:#fff;--rs-btn-shadow:0 10px 22px rgba(201,86,10,.28);--rs-g:#C9560A;--rs-l:#B04A08;background:#C9560A!important;background-image:linear-gradient(180deg,#D8620F 0%,#C2510A 100%)!important;border-color:#C2510A!important;color:#fff!important;box-shadow:0 10px 22px rgba(201,86,10,.28)!important}' +
    'html body .products-block .btn-cart:hover,html body .type-detail .p-to-cart-block .add-to-cart-button:hover,html body .rs-sb__btn:hover,html body .next-step .btn-conversion:hover,html body .next-step-forward:hover,html body .btn.btn-conversion:hover,html body a.btn-conversion:hover,html body button.btn-conversion:hover{background-image:linear-gradient(180deg,#C2510A 0%,#A84607 100%)!important;border-color:#A84607!important}' +
    /* 8. 11. (Michael: „oranžová na stejných tlačítkách jako deNatura“): ve výpisu a karuselech Do košíku jen OBRYS oranžovou,
       plné až po najetí – mřížka karet nekřičí; plné zůstává v detailu, v plovoucí bublině a v košíku. (Odznak počtu v hlavičce zatím ne – .cart-count je celé tlačítko.) */
    'html body .products-block .product .btn-cart:not(#rsx){background:#fff!important;background-image:none!important;color:#B04A08!important;border:2px solid #C9560A!important;box-shadow:none!important}' +
    'html body .products-block .product .btn-cart:not(#rsx) *{color:inherit!important}' +
    'html body .products-block .product .btn-cart:not(#rsx):hover,html body .products-block .product .btn-cart:not(#rsx):focus-visible{background:#C9560A!important;background-image:linear-gradient(180deg,#D8620F 0%,#C2510A 100%)!important;color:#fff!important;box-shadow:0 8px 18px rgba(201,86,10,.25)!important}' +
    /* 8. 11.: hover bez bliknutí – dřív se při najetí vypnul gradient a barva pozadí se 0,2 s přelévala z průhledné;
       teď se jen vymění gradient za tmavší a animuje se pouze stín/posun */
    'html body .products-block .btn-cart,html body .type-detail .p-to-cart-block .add-to-cart-button,html body .rs-sb__btn,html body .next-step .btn-conversion,html body .next-step-forward,html body .btn.btn-conversion,html body a.btn-conversion,html body button.btn-conversion{background-color:#C9560A!important;transition:transform .2s,box-shadow .2s!important}' +
    /* 8. 11.: „Porovnat“ nesmí sedět na spodní hraně karty – cena + tlačítka zarovnané dole, pod nimi vždy odstup */
    'html body #products .product .p-in{flex:1 1 auto;display:flex;flex-direction:column}html body #products .product .p-bottom{margin-top:auto;padding-bottom:14px!important}html body #products .product .p-bottom .rs-cmp-t{margin-bottom:0!important}' +
    /* recenzní dlaždice */
    '.rs-revtile .rs-revtile__in{display:flex!important;flex-direction:column;gap:10px;height:100%;min-height:360px;padding:26px 22px!important;text-decoration:none!important;color:#1f2a1f;}html body .products-block .product.rs-revtile .p.rs-revtile__in{background:linear-gradient(150deg,#eef6e4 0%,#dcedc9 100%)!important;border-color:#cfe3bd!important}' +
    '.rs-revtile__l,.rs-revtile__r{display:flex;flex-direction:column;gap:10px}.rs-revtile__top{display:flex;align-items:center;gap:14px}.rs-revtile__top img{width:64px;height:64px}.rs-revtile__avg{display:block;font-size:40px;line-height:1;font-weight:900;color:#1b3f20}.rs-revtile .rs-stars{color:#f5b301;font-size:20px;letter-spacing:2px}' +
    '.rs-revtile__cnt{font-size:14.5px;color:#3d4a3d}.rs-revtile__cnt b{color:#1b3f20}' +
    '.rs-revtile__q{flex:1 1 auto;font-size:15.5px;line-height:1.5;font-style:italic;color:#2b3328;opacity:0;transition:opacity .25s}.rs-revtile__q.on{opacity:1}.rs-revtile__q b{display:block;margin-top:6px;font-style:normal;font-size:14px;color:#1b3f20}' +
    '.rs-revtile__more{font-weight:800;color:#1b3f20;font-size:14.5px}' +
    /* 8. 11.: šířku a rozložení určuje revTileSize() podle skutečného počtu sloupců (1280+ = 3 sloupce → dlaždice přes 2;
       768–1279 a mobil = 2 sloupce → přes celou šířku). Třídy: --row (vedle sebe, šířka ≥ 520 px), --narrow (< 760 px),
       --mini (pod sebou, kompaktní – mobil; pevná výška citace, aby obsah pod ní při střídání neposkakoval).
       Media query jen jako záloha, než JS doběhne. */
    '@media(min-width:768px){html body #products .rs-revtile{flex:0 0 66.666%!important;max-width:66.666%!important;width:66.666%!important}}' +
    '@media(max-width:767px){html body #products .rs-revtile{flex:0 0 100%!important;max-width:100%!important;width:100%!important}}' +
    '.rs-revtile--row .rs-revtile__in{flex-direction:row!important;align-items:center;gap:32px;min-height:0;padding:28px 34px!important}.rs-revtile--row .rs-revtile__l{flex:0 0 190px;align-items:center;text-align:center;padding-right:28px;border-right:1px solid rgba(27,63,32,.12)}.rs-revtile--row .rs-revtile__top{flex-direction:column;gap:8px}.rs-revtile--row .rs-revtile__top img{width:92px;height:92px}.rs-revtile--row .rs-revtile__r{flex:1 1 auto;gap:14px}.rs-revtile--row .rs-revtile__q{flex:0 0 auto;font-size:18px;line-height:1.55}' +
    '.rs-revtile--narrow .rs-revtile__in{gap:22px;padding:22px 24px!important}.rs-revtile--narrow .rs-revtile__l{flex-basis:150px;padding-right:20px}.rs-revtile--narrow .rs-revtile__top img{width:76px;height:76px}.rs-revtile--narrow .rs-revtile__q{font-size:16px}' +
    '.rs-revtile--mini .rs-revtile__in{min-height:0!important;padding:16px 18px!important;gap:10px}.rs-revtile--mini .rs-revtile__l{flex-direction:row;align-items:center;justify-content:space-between;gap:12px}.rs-revtile--mini .rs-revtile__top{gap:10px}.rs-revtile--mini .rs-revtile__top img{width:48px;height:48px}.rs-revtile--mini .rs-revtile__avg{font-size:28px}.rs-revtile--mini .rs-stars{font-size:15px}.rs-revtile--mini .rs-revtile__cnt{font-size:13px;line-height:1.3;text-align:right;max-width:130px}.rs-revtile--mini .rs-revtile__q{flex:0 0 auto;height:8.9em;overflow:hidden;font-size:14.5px;line-height:1.45}.rs-revtile--mini .rs-revtile__more{font-size:14px}';
  /* 1. 11. (Michael): rozcestník potřeb i na akční stránce /akce/ – záložky typů (vysavač / sekačka / bazénový) a stejné
     potřeby jako v kategoriích („Chci, aby i vytíral“ → /akce/?pv201=516…). Kategorie 1102 má zapnuté parametrické filtry
     186, 201, 228, 180, 195, 183, 40, 28, 913, 346, 907, 64 (nastroje/web/filtr-kategorie.mjs). Blok stojí pod kampaní. */
  function akceNeeds() {
    var top = document.querySelector('.category-top'); if (!top) return;
    var q = location.search, best = 'vysavac', bs = 0;
    Object.keys(NEEDS).forEach(function (k) { var s = 0; NEEDS[k].items.forEach(function (n) { var ks = Object.keys(n.p); if (ks.length && ks.every(function (pk) { return q.indexOf('pv' + pk + '=') >= 0; })) s++; }); if (s > bs) { bs = s; best = k; } });
    var b = needsBlock(best, { live: true, compact: true, tabs: true, base: '/akce/', title: 'Vyberte z akce podle toho, co potřebujete' });
    b.id = 'rsn';
    var anchor = top.querySelector('.rs-akce') || document.querySelector('.rs-akce') || top.querySelector('.rs-usps') || top.querySelector('h1');
    anchor.parentNode.insertBefore(b, anchor.nextSibling);
    if (location.hash === '#rsn') { var go = function () { var hd = document.getElementById('header'), off = hd && getComputedStyle(hd).position === 'fixed' ? hd.getBoundingClientRect().bottom : 0; window.scrollTo({ top: Math.max(0, b.getBoundingClientRect().top + window.pageYOffset - off - 12), behavior: 'instant' }); }; setTimeout(go, 300); setTimeout(go, 1500); }
  }

  /* Hledání trvale v hlavičce (EB audit 27. 10., Michael: vždy viditelné, při scrollu dolů se schová do lupy, běžící nápověda).
     Nativní formulář Shoptetu (#formSearchForm) se PŘESOUVÁ (ne klonuje) – jen tak zůstane funkční našeptávač.
     Desktop: 2 řádky (logo + hledání + kontakt s fotkou + ikony / menu). Po odscrollování html.rs-hs-min = původní 1 řádek s lupou.
     Klik na lupu ve sbaleném stavu hledání rozbalí (html.rs-hs-open) místo otevření okna Shoptetu. */
  var HOURS = 'Po–Ne 10–20 h'; /* kdy volat (Michael 27. 10. 2026) – při změně upravit jen tady */
  var HS_HINTS = ['robotický vysavač na zvířecí chlupy', 'sekačka do svahu', 'Mammotion LUBA', 'vysavač, který i vytírá', 'bazénový vysavač Aiper', 'filtr do Roborocku', 'sekačka bez obvodového drátu', 'náhradní nože'];
  function headSearch() {
    var h = document.getElementById('header'), f = document.getElementById('formSearchForm'); if (!h || !f || h.querySelector('.rs-hs')) return;
    var w = h.querySelector('.navigation-wrapper'), lupa = h.querySelector('.toggle-window[data-target="search"]'); if (!w) return;
    var box = document.createElement('div'); box.className = 'rs-hs'; box.innerHTML = '<div class="rs-hs-ph">Hledat…</div>'; w.appendChild(box);
    /* přesunout až po inicializaci našeptávače Shoptetu (DOMContentLoaded vytvoří .search-whisperer a naváže události) – dřív by našeptávač nefungoval */
    var tries = 0;
    (function move() {
      var i0 = f.querySelector('input.search-input'), ev = null; try { ev = i0 && window.jQuery && jQuery._data(i0, 'events'); } catch (e) {}
      if ((ev && ev.keyup && f.querySelector('.search-whisperer')) || ++tries > 100) { var ph = box.querySelector('.rs-hs-ph'); if (ph) ph.remove(); box.insertBefore(f, box.firstChild); return; }
      setTimeout(move, 50);
    })();
    /* kontakt v hlavičce: fotka, telefon, e-mail a doba (Michael 27. 10.: e-mail patří vedle telefonu) */
    var c = document.createElement('div'); c.className = 'rs-hc'; c.title = 'Poradí vám Michael Boháček';
    c.innerHTML = '<a href="/o-nas/" class="rs-hc__img"><img src="' + FOTO + '" alt="Michael Boháček" width="44" height="44"></a><span><small>Poradí vám Michael</small>' +
      '<a href="tel:' + TEL + '"><b>' + TELT + '</b></a><small class="rs-hc__hrs">' + HOURS + '</small><a class="rs-hc__mail" href="mailto:' + MAIL + '">' + MAIL + '</a></span>'; w.appendChild(c);
    var inp = f.querySelector('input.search-input'), root = document.documentElement;
    /* běžící nápověda v poli (jen když je vidět, prázdné a bez fokusu; při omezení animací statický text) */
    if (inp) {
      inp.setAttribute('placeholder', 'Hledat: ' + HS_HINTS[0]);
      if (!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
        var hi = 0, ch = 0, del = false;
        (function tick() {
          var word = HS_HINTS[hi], wait = 70;
          if (document.activeElement !== inp && !inp.value && inp.getClientRects().length) {
            if (!del) { ch++; if (ch >= word.length) { del = true; wait = 1800; } } else { ch -= 2; wait = 30; if (ch <= 0) { ch = 0; del = false; hi = (hi + 1) % HS_HINTS.length; wait = 400; } }
            inp.setAttribute('placeholder', 'Hledat: ' + word.slice(0, ch));
          } else wait = 600;
          setTimeout(tick, wait);
        })();
      }
    }
    /* prázdné pole + fokus: naposledy prohlížené produkty (rs_recent_v1, jen se souhlasem) a rychlé tipy hledání (Michael 27. 10.) */
    var pan = document.createElement('div'); pan.className = 'rs-hs-rec'; pan.hidden = true; box.appendChild(pan);
    function esc2(s) { return String(s).replace(/[&<>"]/g, function (x) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]; }); }
    function showPan() {
      if (!inp || inp.value) { pan.hidden = true; return; }
      var list = []; try { list = (typeof recConsent === 'function' && recConsent()) ? recRead().filter(function (x) { return x && x.u && x.n; }).slice(0, 4) : []; } catch (e) {}
      var tips = HS_HINTS.slice(0, 6);
      pan.innerHTML = (list.length ? '<div class="rs-hs-rec__h">Naposledy jste si prohlížel</div><div class="rs-hs-rec__g">' + list.map(function (x) {
        return '<a href="' + esc2(x.u) + '">' + (x.img ? '<img src="' + esc2(x.img) + '" alt="" width="48" height="48" loading="lazy">' : '') + '<span>' + esc2(x.n) + '</span></a>'; }).join('') + '</div>' : '') +
        '<div class="rs-hs-rec__h">Lidé často hledají</div><div class="rs-hs-rec__t">' + tips.map(function (t) { return '<button type="button">' + esc2(t) + '</button>'; }).join('') + '</div>';
      pan.hidden = false;
    }
    if (inp) {
      inp.addEventListener('focus', showPan); inp.addEventListener('input', function () { pan.hidden = !!inp.value ? true : (showPan(), false); });
      inp.addEventListener('blur', function () { setTimeout(function () { if (document.activeElement !== inp) pan.hidden = true; }, 200); });
      pan.addEventListener('mousedown', function (e) { e.preventDefault(); }); /* klik do panelu neshodí fokus */
      pan.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('button'); if (!t) return; inp.value = t.textContent; pan.hidden = true; try { inp.dispatchEvent(new Event('keyup', { bubbles: true })); if (window.jQuery) jQuery(inp).trigger('keyup'); } catch (er) {} inp.focus(); });
    }
    /* sbalení do lupy při scrollu dolů (s hysterezí; na desktopu dorovnat skok sticky hlavičky) */
    var min = false, plna = 0, mala = 0;
    function zmer() { if (!min && window.pageYOffset < 12) plna = h.offsetHeight; }
    [400, 1500].forEach(function (t) { setTimeout(zmer, t); });
    function set(v) { if (v === min) return; var b = h.offsetHeight; min = v; root.classList.toggle('rs-hs-min', v); if (!v) root.classList.remove('rs-hs-open');
      if (headSearch.rz) headSearch.rz(); /* Shoptet přepočítá položky menu (co se nevejde → Více) */
      if (getComputedStyle(h).position === 'sticky') { var d = h.offsetHeight - b; if (d && window.pageYOffset > 0) window.scrollBy(0, d); } }
    window.addEventListener('scroll', function () { var y = window.pageYOffset, desk = window.matchMedia('(min-width: 992px)').matches; if (desk) { if (min) set(false); return; } if (y < 12) zmer(); else if (min && !mala) mala = h.offsetHeight; var nahoru = plna && mala ? Math.max(12, plna - mala) : 12; if (!min && y > Math.max(160, nahoru + 24)) set(true); else if (min && y < nahoru) set(false); if (min && root.classList.contains('rs-hs-open') && document.activeElement !== inp && y > 160 && Math.abs(y - (set.y || y)) > 250) root.classList.remove('rs-hs-open'); }, { passive: true });
    if (lupa) lupa.addEventListener('click', function (e) { e.preventDefault(); e.stopImmediatePropagation(); root.classList.add('rs-hs-open'); set.y = window.pageYOffset; setTimeout(function () { if (inp) inp.focus(); }, 30); }, true);
    root.classList.add('rs-hs-on');
    /* menu Shoptetu skrývá položky, které se „nevejdou“ (spočteno před naším rozvržením) → nechat přepočítat */
    var rz = function () { try { if (window.shoptet && shoptet.menu && shoptet.menu.splitMenu && window.matchMedia('(min-width: 992px)').matches) shoptet.menu.splitMenu(); else window.dispatchEvent(new Event('resize')); } catch (e) {} };
    headSearch.rz = rz;
    [50, 400, 1500].forEach(function (t) { setTimeout(rz, t); }); window.addEventListener('load', function () { setTimeout(rz, 100); });
  }

  /* Recenze v popisech kategorií (.rs-review-author „Jméno · 13.4.2026“) – datum pryč (EB audit 27. 10.) */
  function reviewDates() {
    [].forEach.call(document.querySelectorAll('.rs-review-author'), function (e) { var t = e.textContent, n = t.replace(/\s*[·•|-]\s*\d{1,2}\.\s?\d{1,2}\.\s?\d{4}\s*$/, ''); if (n !== t) e.textContent = n;
      if (!e.querySelector('.rs-ver')) { var v = document.createElement('span'); v.className = 'rs-ver'; v.textContent = '✓ Ověřená recenze'; e.appendChild(v); } });
    /* 1. 11.: reference v popisech služeb (.test-author „Jan Marek · 17. 5. 2026“) – také bez data (pravidlo EB auditu) */
    [].forEach.call(document.querySelectorAll('#description .test-author'), function (e) { [].forEach.call(e.childNodes, function (n) { if (n.nodeType === 3) { var t = n.nodeValue, x = t.replace(/\s*[·•|–-]\s*\d{1,2}\.\s?\d{1,2}\.\s?\d{4}\s*/, ' '); if (x !== t) n.nodeValue = x.replace(/\s+$/, ''); } }); });
  }

  /* Emoji ve vlastních i nativních prvcích → vlastní ikony (Michael 27. 10.: emoji jsou AI stopa, nesedí ke značce).
     Texty zákazníků v recenzích se nemění. */
  function deEmoji() {
    var RX = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{2604}\u{2607}-\u{262F}\u{2631}-\u{2712}\u{2716}-\u{276D}\u{2770}-\u{27BF}\u{2B50}\u{21A9}\u{21AA}\u{231A}\u{231B}\u{23E9}-\u{23F3}\u{2B05}-\u{2B07}️]/gu;
    var MAP = { '🎁': 'gift', '🏆': 'star', '🥇': 'star', '🏅': 'star', '☎': 'phone', '✉': 'mail2', '⭐': 'star', '💬': 'chat', '🏠': 'house', '🚚': 'truck', '✅': 'check', '🛠': 'wrench', '🔧': 'wrench', '📞': 'phone', '📱': 'phone', '🌿': 'sprout', '🌱': 'sprout', '🏊': 'pool', '🛡': 'shield', '💡': 'bulb', '👀': 'eye', '🗺': 'map', '📐': 'big', '🧭': 'compass', '🔁': 'cycle', '🔄': 'cycle', '♻': 'cycle', '🤝': 'chat', '⚙': 'wrench', '🔋': 'bulb', '📦': 'truck', '🏡': 'house', '❤': 'check', '👍': 'check', '↩': 'back', '↪': 'back', '⏱': 'clock', '⏰': 'clock', '⏳': 'clock', '⌚': 'clock', '⌛': 'clock', '🧽': 'drop', '🤖': 'vysavac' };
    function swap(el) {
      if (!el || el.dataset.rsNoEmoji) return; el.dataset.rsNoEmoji = 1;
      [].slice.call(el.childNodes).forEach(function (n) {
        if (n.nodeType !== 3 || !RX.test(n.nodeValue)) return; RX.lastIndex = 0;
        var f = document.createDocumentFragment(), parts = n.nodeValue.split(/([\u{1F300}-\u{1FAFF}\u{2600}-\u{2604}\u{2607}-\u{262F}\u{2631}-\u{2712}\u{2716}-\u{276D}\u{2770}-\u{27BF}\u{2B50}\u{21A9}\u{21AA}\u{231A}\u{231B}\u{23E9}-\u{23F3}\u{2B05}-\u{2B07}])️?/u);
        /* v kontejneru ikony (dlaždice O nás apod.) nesmí zůstat prázdno, když emoji není v mapě → zatržítko */
        var icBox = el.matches && el.matches('.rs-pg-ic, [class$="-ic"], [class*="-ic "]');
        parts.forEach(function (s) { if (!s) return; var k = MAP[s] || (icBox && RX.test(s) ? 'check' : null); RX.lastIndex = 0; if (k && NI[k]) { var i = document.createElement('span'); i.className = 'rs-ei'; i.setAttribute('aria-hidden', 'true'); i.innerHTML = '<svg viewBox="0 0 24 24">' + NI[k] + '</svg>'; f.appendChild(i); } else if (!RX.test(s)) { var tx = s.replace(/[\uFE0E\uFE0F]/g, ''); if (tx) f.appendChild(document.createTextNode(tx)); } RX.lastIndex = 0; });
        n.parentNode.replaceChild(f, n);
      });
    }
    [].forEach.call(document.querySelectorAll('.site-msg .text a, .site-msg .text, .rs-cat-contact a, .benefitBanner__data, .filter-section h4 span, .filter-section label, .rs-usps i, .link-icon.chat span, .type-detail .p-short-description li'), swap);
    /* všechny naše bloky v obsahu (šablony v2, widget-prodej, služby, popisy kategorií) – texty zákazníků se nechávají */
    var root = document.body; if (!root) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      if (!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{2604}\u{2607}-\u{262F}\u{2631}-\u{2712}\u{2716}-\u{276D}\u{2770}-\u{27BF}\u{2B50}\u{21A9}\u{21AA}\u{231A}\u{231B}\u{23E9}-\u{23F3}\u{2B05}-\u{2B07}]/u.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
      var p = n.parentElement; if (!p || p.closest('.rsr__q, .vote-content, .rs-review-text, .rs-review-card p, script, style, textarea, .rs-ei')) return NodeFilter.FILTER_REJECT;
      /* 30. 10. (Michael): emoji v běžném textu nechat, nahrazovat jen emoji v roli ikony – samotné emoji, nebo emoji na začátku krátkého štítku */
      var tv = n.nodeValue.trim(), lead = /^[\u{1F300}-\u{1FAFF}\u{2600}-\u{2604}\u{2607}-\u{262F}\u{2631}-\u{2712}\u{2716}-\u{276D}\u{2770}-\u{27BF}\u{2B50}\u{21A9}\u{21AA}\u{231A}\u{231B}\u{23E9}-\u{23F3}\u{2B05}-\u{2B07}]/u.test(tv);
      var only = /^[\s\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{21A9}\u{21AA}\u{231A}\u{231B}\u{23E9}-\u{23F3}\u{2B05}-\u{2B07}\uFE0F\u200D]+$/u.test(tv);
      if (!only && !(lead && tv.length <= 60 && !/^(P|LI|TD)$/.test(p.tagName) || lead && tv.length <= 60 && p.closest('a, button, label, .rs-usps, h3, h4'))) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT; } }), list = [], t;
    while ((t = w.nextNode())) list.push(t.parentElement);
    list.forEach(function (el) { delete el.dataset.rsNoEmoji; swap(el); });
    /* 6. 12.: ikona sama v rámečku s pevnou šířkou (kroužek výhod, čtverec u instalace) – bez odsazení určeného pro text,
       jinak sedí 2,5 px vlevo od středu. Rámeček široký jen jako ikona se nechává (odsazení tam dělá mezeru před textem).
       8. 12.: řádkový rodič (zatržítko samotné ve <span> v krátkém popisu) rámeček není – jinak ikona skočí na vlastní řádek.
       Kontroluje se při každém průchodu, styly šablon se načítají později než skript. */
    [].forEach.call(document.querySelectorAll('.rs-ei:not(.rs-ei--solo)'), function (i) { var b = i.parentElement; if (b && b.children.length === 1 && !b.textContent.trim() && getComputedStyle(b).display !== 'inline' && b.getBoundingClientRect().width - i.getBoundingClientRect().width > 9) i.classList.add('rs-ei--solo'); });
  }
  /* Splátky v detailu: obě kalkulačky Cofidisu zůstávají, k oběma skryté vysvětlení rozdílu (údaje z kalkulaček 27. 10. 2026,
     konkrétní RPSN a částky se mění podle ceny a nabídky Cofidisu → v textu jen principy, ne čísla) */
  function splatkyInfo() {
    if (!document.body.classList.contains('type-detail')) return;
    var html = '<summary>Dvě kalkulačky splátek – jaký je mezi nimi rozdíl?</summary><div class="rs-spl__b">' +
      '<p><b>Cofidis Pay</b> – celé vyřízení online, smlouvu podepíšete v aplikaci a zboží vyexpedujeme stejně rychle jako na dobírku. Nabízí i typ splátek FLEXI a účet, přes který další nákup uděláte na pár kliknutí.</p>' +
      '<p><b>Měsíční splátkový kalendář</b> – rychlý přehled, kolik zaplatíte měsíčně podle počtu splátek a případné platby předem.</p>' +
      '<p>Obě nabídky jsou od společnosti Cofidis. Porovnejte v nich <b>RPSN a celkovou zaplacenou částku</b> – mohou se lišit. Nevíte si rady? Zavolejte ' + TELT + ' (' + HOURS + ').</p></div>';
    [].forEach.call(document.querySelectorAll('.type-detail .cofidis-wrap, .type-detail a.pp_cofidis'), function (el) {
      if (el.dataset.rsSpl) return; el.dataset.rsSpl = 1;
      if (el.matches('a.pp_cofidis') && !el.querySelector('.rs-spl-t')) { var t = document.createElement('span'); t.className = 'rs-spl-t'; t.textContent = 'Spočítat splátky'; el.appendChild(t); }
      var d = document.createElement('details'); d.className = 'rs-spl'; d.innerHTML = html; el.insertAdjacentElement('afterend', d);
      /* 2. 12. 2026: zákon o spotřebitelském úvěru (novela od 1. 2. 2027) – u výše splátky přímo pod tlačítkem povinné varování, stejně čitelné */
      var w = document.createElement('p'); w.className = 'rs-cw'; w.textContent = 'Pozor! Půjčit si peníze stojí peníze.';
      if (el.matches('.cofidis-wrap')) el.appendChild(w); else el.insertAdjacentElement('afterend', w);
    });
  }
  /* Porovnání robotů (EB audit 27. 10.; doplněk pro Shoptet není → vlastní). Až 4 produkty, uložené v prohlížeči (rs_cmp_v1).
     Data se čtou z tabulky filtračních parametrů v detailu (table.detail-parameters.second) – stejné názvy napříč produkty. */
  var CMP_KEY = 'rs_cmp_v1', CMP_MAX = 4;
  var CMP_HINT = { 'Sací výkon v Pa': ['vyšší = lépe vysaje koberce', 1], 'Výška robota v cm': ['nižší = vleze pod nábytek', -1], 'Prahové přechody v cm': ['vyšší = přejede vyšší prahy', 1], 'Výdrž baterie v min': ['déle uklízí na jedno nabití', 1], 'Hlučnost v dB(A)': ['nižší = tišší', -1], 'Kapacita baterie v mAh': ['', 1], 'Nádrž na vodu v ml': ['', 1], 'Kapacita odpadní nádobky v ml': ['', 1], 'Počet map': ['víc pater / bytů', 1], 'Maximální svah': ['vyšší = zvládne prudší svah', 1], 'Velikost trávníku v m2': ['', 1], 'Šířka záběru v cm': ['širší = rychleji poseká', 1], 'Šířka sečení v cm': ['širší = rychleji poseká', 1] };
  /* sjednocení názvů parametrů, dokud nejsou data v Shoptetu srovnaná (audit 30. 10.) */
  var CMP_ALIAS = { 'Výdrž na baterii': 'Výdrž baterie v min', 'Výdrž baterie': 'Výdrž baterie v min', 'Sací výkon': 'Sací výkon v Pa', 'Baterie': 'Kapacita baterie v mAh', 'Kapacita baterie': 'Kapacita baterie v mAh', 'Hlučnost': 'Hlučnost v dB(A)', 'Výška robota': 'Výška robota v cm', 'Výška': 'Výška robota v cm', 'Prahové přechody': 'Prahové přechody v cm', 'Překonání prahů': 'Prahové přechody v cm' };
  /* 31. 10. (Michael): lišta porovnání jen na stránkách, kde se porovnává, a jen roboty stejného druhu (vysavače × sekačky × bazény) */
  var CMP_K = null;
  function cmpKind() {
    var b = document.body, p = location.pathname, k = null;
    if (b.classList.contains('type-category')) { Object.keys(NEEDS).forEach(function (x) { if (NEEDS[x].base === p) k = x; }); return k || NEEDS_BRANDS[p] || null; }
    var t = (document.querySelector('table.detail-parameters.second') || {}).textContent || '';
    return /Sací výkon/.test(t) ? 'vysavac' : /Typ bazénu/.test(t) ? 'bazen' : /Maximální svah|Navigace|Velikost trávníku/.test(t) ? 'sekacka' : null;
  }
  function cmpAll() { try { return JSON.parse(localStorage.getItem(CMP_KEY) || '[]') || []; } catch (e) { return []; } }
  /* položky uložené před 31. 10. nemají druh → odhad podle názvu (jinak se v sekačkách ukazovaly vysavače) */
  function cmpGuess(x) { var s = ((x.n || '') + ' ' + (x.u || '')).toLowerCase(); return /aiper|scuba|spino|ultramarine|bazén|bazen|beatbot|wybot/.test(s) ? 'bazen' : /luba|yuka|navimow|sekač|sekac|goat|mova|husqvarna|gardena|automower/.test(s) ? 'sekacka' : /deebot|roborock|dreame|vysav|roomba|qrevo|saros|hobot|ecovacs/.test(s) ? 'vysavac' : null; }
  function cmpSame(x) { var k = x.k || cmpGuess(x); return !CMP_K || !k || k === CMP_K; }
  function cmpRead() { return cmpAll().filter(cmpSame); }
  function cmpWrite(l) { var other = cmpAll().filter(function (x) { return !cmpSame(x); }); try { localStorage.setItem(CMP_KEY, JSON.stringify(other.concat(l.slice(0, CMP_MAX)))); } catch (e) {} cmpBar(); cmpMarks(); }
  function cmpToggle(it) { var l = cmpRead(), i = -1; l.forEach(function (x, j) { if (x.u === it.u) i = j; }); if (i >= 0) l.splice(i, 1); else { if (l.length >= CMP_MAX) { alertCmp(); return; } it.k = CMP_K; l.push(it); } cmpWrite(l); }
  function alertCmp() { var b = document.querySelector('.rs-cmpbar'); if (b) { b.classList.add('rs-cmpbar--full'); setTimeout(function () { b.classList.remove('rs-cmpbar--full'); }, 1600); } }
  function cmpEligible() {
    var b = document.body, p = location.pathname;
    if (b.classList.contains('type-category')) return Object.keys(NEEDS).some(function (k) { return NEEDS[k].base === p; }) || !!NEEDS_BRANDS[p];
    if (b.classList.contains('type-detail')) return !!document.querySelector('table.detail-parameters.second') && /Sací výkon|Maximální svah|Typ bazénu|Navigace|Velikost trávníku/.test((document.querySelector('table.detail-parameters.second') || {}).textContent || '');
    return false;
  }
  function cmpMarks() {
    var l = cmpRead().map(function (x) { return x.u; });
    [].forEach.call(document.querySelectorAll('.rs-cmp-t'), function (t) { var on = l.indexOf(t.dataset.u) >= 0, s = t.querySelector('span'), tx = on ? 'V porovnání' : 'Porovnat'; t.classList.toggle('on', on); if (t.getAttribute('aria-pressed') !== String(on)) t.setAttribute('aria-pressed', on); if (s.textContent !== tx) s.textContent = tx; });
  }
  function cmpBar() {
    var l = cmpRead(), bar = document.querySelector('.rs-cmpbar');
    document.documentElement.classList.toggle('rs-cmp-bar', !!l.length);
    if (!l.length) { if (bar) bar.remove(); return; }
    if (!bar) { bar = document.createElement('div'); bar.className = 'rs-cmpbar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Porovnání produktů'); document.body.appendChild(bar);
      bar.addEventListener('click', function (e) { var x = e.target.closest('[data-rm]'); if (x) { var ll = cmpRead().filter(function (i) { return i.u !== x.dataset.rm; }); cmpWrite(ll); return; } if (e.target.closest('.rs-cmpbar__go')) cmpOpen(); if (e.target.closest('.rs-cmpbar__clr')) cmpWrite([]); }); }
    var html = '<div class="rs-cmpbar__in"><b>Porovnání</b><div class="rs-cmpbar__l">' + l.map(function (x) { return '<span class="rs-cmpbar__i" title="' + x.n.replace(/"/g, '') + '">' + (x.img ? '<img src="' + x.img + '" alt="">' : '') + '<button type="button" data-rm="' + x.u + '" aria-label="Odebrat z porovnání">×</button></span>'; }).join('') +
      '</div><span class="rs-cmpbar__msg">Porovnat lze nejvýš ' + CMP_MAX + ' produkty</span><button type="button" class="rs-cmpbar__go rs-btn rs-btn--primary"' + (l.length < 2 ? ' disabled' : '') + '>' + (l.length < 2 ? 'Přidejte 2. produkt' : 'Porovnat (' + l.length + ')') + '</button><button type="button" class="rs-cmpbar__clr">Zrušit</button></div>';
    /* překreslit jen při změně – opakované innerHTML znovu načítalo obrázky a lišta blikala */
    if (bar.__h !== html) { bar.__h = html; bar.innerHTML = html; }
  }
  function cmpOpen() {
    var l = cmpRead(); if (l.length < 2) return;
    var m = document.createElement('div'); m.className = 'rs-cmpm'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Porovnání produktů');
    m.innerHTML = '<div class="rs-cmpm__box"><div class="rs-cmpm__h"><h2>Porovnání robotů</h2><label><input type="checkbox" class="rs-cmpm__diff"> Jen rozdíly</label><button type="button" class="rs-cmpm__x" aria-label="Zavřít">×</button></div><div class="rs-cmpm__body"><p class="rs-cmpm__load">Načítám parametry…</p></div><p class="rs-cmpm__f">Nevíte si rady? Zavolejte ' + TELT + ' (' + HOURS + ') – poradím, který se k vám hodí. Michael</p></div>';
    document.body.appendChild(m); document.documentElement.classList.add('rs-cmp-open');
    var close = function () { m.remove(); document.documentElement.classList.remove('rs-cmp-open'); };
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('.rs-cmpm__x')) close(); });
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); } });
    m.querySelector('.rs-cmpm__diff').addEventListener('change', function () { m.classList.toggle('rs-cmpm--diff', this.checked); });
    Promise.all(l.map(function (x) { return fetch(x.u, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), rows = {}, order = [];
      [].forEach.call(d.querySelectorAll('table.detail-parameters.second tr'), function (tr) { var th = tr.querySelector('th'), td = tr.querySelector('td'); if (!th || !td) return; var k = th.textContent.replace(/[?:]/g, '').replace(/\s+/g, ' ').trim(); k = CMP_ALIAS[k] || k; if (!k || /^(EAN|Kategorie|Hmotnost)$/.test(k)) return; rows[k] = td.textContent.replace(/\s+/g, ' ').trim(); order.push(k); });
      var pr = d.querySelector('.p-final-price-wrapper .price-final, .price-final'), av = d.querySelector('.availability-label, .availability');
      return { it: x, rows: rows, order: order, price: pr ? pr.textContent.replace(/\s+/g, ' ').trim() : '', av: av ? av.textContent.replace(/\s+/g, ' ').trim() : '' };
    }).catch(function () { return { it: x, rows: {}, order: [], price: '', av: '' }; }); })).then(function (data) {
      var keys = []; data.forEach(function (p) { p.order.forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); }); });
      var pri = Object.keys(CMP_HINT); keys.sort(function (a, b) { var ia = pri.indexOf(a), ib = pri.indexOf(b); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); });
      var num = function (v) { var n = parseFloat(String(v || '').replace(/\s/g, '').replace(',', '.')); return isNaN(n) ? null : n; };
      var head = '<tr><th></th>' + data.map(function (p) { return '<th><a href="' + p.it.u + '">' + (p.it.img ? '<img src="' + p.it.img + '" alt="">' : '') + '<span>' + p.it.n + '</span></a><b>' + p.price + '</b><small>' + p.av + '</small></th>'; }).join('') + '</tr>';
      var body = keys.map(function (k) {
        var vals = data.map(function (p) { return p.rows[k] || '–'; }), diff = vals.some(function (v) { return v !== vals[0]; }), h = CMP_HINT[k], best = null;
        if (h && h[1]) { var ns = vals.map(num).filter(function (n) { return n !== null; }); if (ns.length > 1) best = h[1] > 0 ? Math.max.apply(null, ns) : Math.min.apply(null, ns); }
        return '<tr class="' + (diff ? 'd' : 's') + '"><th>' + k + (h && h[0] ? '<small>' + h[0] + '</small>' : '') + '</th>' + vals.map(function (v) { var b = best !== null && num(v) === best && diff; return '<td' + (b ? ' class="best"' : '') + '>' + v + '</td>'; }).join('') + '</tr>';
      }).join('');
      m.querySelector('.rs-cmpm__body').innerHTML = '<div class="rs-cmpm__scroll"><table class="rs-cmpm__t"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div><p class="rs-cmpm__leg"><span class="best">zeleně</span> = nejlepší hodnota v řádku</p>';
    });
  }
  function compare() {
    if (!cmpEligible()) { var ob = document.querySelector('.rs-cmpbar'); if (ob) ob.remove(); document.documentElement.classList.remove('rs-cmp-bar'); return; }
    CMP_K = cmpKind(); cmpBar();
    var mk = function (it) { var b = document.createElement('button'); b.type = 'button'; b.className = 'rs-cmp-t'; b.dataset.u = it.u; b.innerHTML = '<i aria-hidden="true"></i><span>Porovnat</span>'; b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); cmpToggle(it); }); return b; };
    if (document.body.classList.contains('type-detail')) {
      if (document.querySelector('.p-to-cart-block .rs-cmp-t')) return;
      var h1 = document.querySelector('h1'), og = document.querySelector('meta[property="og:image"]'), box = document.querySelector('.p-to-cart-block');
      if (box && h1) { var n = h1.cloneNode(true); [].forEach.call(n.querySelectorAll('.product-appendix'), function (x) { x.remove(); }); box.appendChild(mk({ u: location.pathname, n: n.textContent.replace(/\s+/g, ' ').trim().split(' + ')[0], img: og ? og.content : '' })); }
    } else {
      [].forEach.call(document.querySelectorAll('#products .product'), function (c) {
        if (c.querySelector('.rs-cmp-t')) return; var a = c.querySelector('a.name') || c.querySelector('a[href]'); if (!a) return;
        /* název bez doplňku (doplněk „+ GARÁŽ zdarma“, „+ 3 sáčky“ apod. by spustil vyloučení příslušenství) */
        var ne = c.querySelector('[data-testid="productCardName"], .name'); if (!ne) return; ne = ne.cloneNode(true); [].forEach.call(ne.querySelectorAll('.product-appendix'), function (x) { x.remove(); });
        var nm = (ne.textContent || '').replace(/\s+/g, ' ').trim().split(' + ')[0];
        if (/příslušenství|náhradní|nože|kartáč|filtr|sáček|mopovací|hadřík|podložka|baterie |garáž|domeček|instalace|zprovozn|servis|inhibitor|čisticí/i.test(nm)) return;
        var im = c.querySelector('img'); var t = c.querySelector('.p-bottom') || c; t.appendChild(mk({ u: a.getAttribute('href'), n: nm, img: im ? (im.getAttribute('data-src') || im.getAttribute('src') || '').trim() : '' }));
      });
    }
    cmpMarks();
  }
  /* statické stránky: prázdný levý panel Shoptetu posouval obsah doprava (O nás, Kontakty – Michael 30. 10.) */
  function noSidebar() {
    var b = document.body, sb = document.querySelector('.sidebar-left'); if (!sb) return;
    /* 10. 11. (Michael): Hodnocení obchodu – panel je tam prázdný (obsah skrytý, formulář je v obsahu) → na celou šířku */
    if (b.classList.contains('in-hodnoceni-obchodu')) { var vis = [].some.call(sb.querySelectorAll('*'), function (e) { return !e.children.length && e.offsetHeight > 0 && e.offsetWidth > 0 && (e.innerText || '').trim() && !/Postranní panel/.test(e.innerText); }); if (!vis) b.classList.add('rs-nosb'); return; }
    if (!b.classList.contains('type-page')) return;
    if ((sb.innerText || '').replace(/\s+/g, '').length < 15 && !sb.querySelector('img, form, iframe')) b.classList.add('rs-nosb');
  }
  /* titulka: Nejprodávanější před Novinkami (EB: bestseller nese sociální důkaz) */
  function hpOrder() {
    if (!document.body.classList.contains('in-index')) return;
    var best = document.getElementById('homepageProducts1'), nov = document.getElementById('homepageProducts2');
    if (best && nov && best.parentNode === nov.parentNode && (nov.compareDocumentPosition(best) & Node.DOCUMENT_POSITION_FOLLOWING)) nov.parentNode.insertBefore(best, nov);
  }
  /* 31. 10. (checklist Kvasnička HP15/D13): lišta Leadhub „tipy e-mailem“ ne hned na první stránce návštěvy (html.rs-pv1)
     a nikdy v košíku/objednávce; slevový kód v košíku schovaný za odkaz (O2) */
  /* 31. 10. (Michael): v patičce roky na trhu „© 2023–2026“ místo jen aktuálního roku (checklist Kvasnička F8) */
  function copyrightYears() {
    var c = document.querySelector('.footer-bottom .copyright'); if (!c || c.dataset.rsY) return; c.dataset.rsY = 1;
    var y = new Date().getFullYear(); c.innerHTML = c.innerHTML.replace(/Copyright\s+\d{4}/, '© 2023–' + y);
  }
  /* 16. 12. 2026 (Míša): krok 1 pokladny – úvěrové platby (splátky, třetiny, odložená platba) sbalené do jedné skupiny s povinným varováním.
     Řádky plateb zůstávají přímými potomky #order-billing-methods (Shoptet s nimi dál pracuje), mění se jen pořadí přes flex a viditelnost.
     Co je úvěrová platba, se pozná z názvu platby v Shoptetu. Zvolená úvěrová platba zůstává vidět i ve sbalené skupině. */
  function payFold() {
    var box = document.getElementById('order-billing-methods'); if (!box) return;
    var RX = /splátk|třetin|odložen|rozložen/i, ZN = /Cofidis|ESSOX|Home Credit|Twisto|PlatímPak|Skip Pay/g;
    var rows = [].filter.call(box.children, function (e) { return e.classList.contains('radio-wrapper'); });
    var nm = function (e) { return ((e.querySelector('.shipping-billing-name') || e).textContent || '').replace(/\s+/g, ' ').trim(); };
    var uver = rows.filter(function (e) { return RX.test(nm(e)); });
    /* 16. 12. 2026 (Míša): do skupiny patří i online bankovní převod, na očích má zůstat převod s QR kódem */
    var bank = rows.filter(function (e) { return uver.indexOf(e) < 0 && /online.{0,12}převod|výběr banky/i.test(nm(e)); }), skup = uver.concat(bank);
    if (uver.length < 3 || skup.length === rows.length) return;
    rows.forEach(function (e) { e.classList.toggle('rs-uver-r', skup.indexOf(e) > -1); e.classList.toggle('rs-uver-b', bank.indexOf(e) > -1); });
    var h = box.querySelector(':scope > .rs-uver');
    if (!h) {
      h = document.createElement('div'); h.className = 'rs-uver';
      h.innerHTML = '<button type="button" class="rs-uver__b" aria-expanded="false"><span><b></b><span class="rs-uver__n"></span></span></button><p class="rs-uver__w">Pozor! Půjčit si peníze stojí peníze.</p>';
      box.appendChild(h);
      h.querySelector('button').addEventListener('click', function () { var o = !box.classList.contains('rs-uver-open'); box.classList.toggle('rs-uver-open', o); this.setAttribute('aria-expanded', o ? 'true' : 'false'); });
    }
    var zn = []; uver.forEach(function (e) { (nm(e).match(ZN) || []).forEach(function (z) { if (zn.indexOf(z) < 0) zn.push(z); }); });
    var bn = bank.length ? nm(bank[0]).replace(/\s*\(.*$/, '') : '';
    h.querySelector('.rs-uver__b b').textContent = bn ? 'Další způsoby platby' : 'Splátky a odložená platba';
    h.querySelector('.rs-uver__n').textContent = (bn ? bn + ', splátky a odložená platba: ' : '') + (zn.length ? zn.join(', ') : uver.length + ' možností');
    if (skup.some(function (e) { var i = e.querySelector('input[type=radio]'); return i && i.checked; })) { box.classList.add('rs-uver-open'); h.querySelector('button').setAttribute('aria-expanded', 'true'); }
  }
  /* Hodnocení obchodu pod tlačítkem Pokračovat v košíku. Čísla doplňuje rsReviewCount(). */
  /* 24. 12. 2026 (Michael: „Lištu na email a předobjednávky tam nech… aby po čase zmizely“). Na telefonu obě lišty
     zakrývají fotku a název produktu. Každá zmizí LISTY_MS po tom, co ji návštěvník poprvé uviděl, a do konce návštěvy
     (sessionStorage) se nevrátí. Při další návštěvě se ukážou znovu. */
  var LISTY_MS = 20000;
  function listaCas(k) {
    var b = document.body, c = 'rs-bez-' + k, t0 = 0;
    if (b.classList.contains(c) || listaCas[k]) return;
    try { t0 = +sessionStorage.getItem('rs_lista_' + k) || 0; if (!t0) { t0 = Date.now(); sessionStorage.setItem('rs_lista_' + k, t0); } } catch (e) { t0 = Date.now(); }
    var z = LISTY_MS - (Date.now() - t0);
    if (z <= 0) b.classList.add(c); else listaCas[k] = setTimeout(function () { b.classList.add(c); }, z);
  }
  /* 24. 12. 2026: košík na telefonu. Tlačítko Pokračovat bylo 1 434 px od začátku stránky, proto dole stejná lišta
     jako v detailu (cena celkem + Pokračovat). Je vidět, dokud není na obrazovce hlavní tlačítko. Jen v košíku:
     v dalším kroku by zákazník přeskočil výběr dopravy a platby. */
  function kosikLista() {
    var b = document.body, root = document.documentElement;
    if (!b.classList.contains('in-kosik') || document.querySelector('.rs-sb--cart') || !window.IntersectionObserver || !window.matchMedia('(max-width: 767px)').matches) return;
    if (!document.getElementById('continue-order-button')) return;
    var bar = document.createElement('div'); bar.className = 'rs-sb rs-sb--cart'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Pokračovat v objednávce');
    bar.innerHTML = '<span class="rs-sb__t"><span><b class="rs-sb__p"></b></span><span class="rs-sb__a">Celkem s DPH</span></span><button type="button" class="rs-sb__btn">Pokračovat</button>';
    var io = new IntersectionObserver(function (es) { var show = !es[es.length - 1].isIntersecting; bar.classList.toggle('on', show); root.classList.toggle('rs-sb-on', show); });
    /* Shoptet po změně množství košík překreslí: cenu i tlačítko je potřeba najít znovu */
    var sync = function () {
      var btn = document.getElementById('continue-order-button'), p = document.querySelector('[data-testid="recapFullPrice"]'), pe = bar.querySelector('.rs-sb__p');
      io.disconnect();
      if (!btn) { bar.classList.remove('on'); root.classList.remove('rs-sb-on'); return; }
      var pt = p ? p.textContent.replace(/\s+/g, ' ').trim() : ''; if (pe.textContent !== pt) pe.textContent = pt;
      io.observe(btn);
    };
    bar.querySelector('.rs-sb__btn').addEventListener('click', function () { var btn = document.getElementById('continue-order-button'); if (btn) btn.click(); });
    b.appendChild(bar); sync();
    ['ShoptetCartUpdated', 'ShoptetDOMCartContentLoaded'].forEach(function (ev) { document.addEventListener(ev, function () { setTimeout(sync, 80); }); });
  }
  /* 24. 12. 2026: většina sekaček se prodá bez instalace, zákazník musí sám poznat, jestli se mu robot hodí.
     Na telefonu proto hned pod názvem tři údaje z tabulky parametrů (plocha, svah, navigace). Nic se nevymýšlí:
     když parametry chybí, řádek se neukáže. */
  function parametr(re) {
    var rows = document.querySelectorAll('table.detail-parameters tr');
    for (var i = 0; i < rows.length; i++) { var th = rows[i].querySelector('th'), td = rows[i].querySelector('td'); if (th && td && re.test(th.textContent)) return td.textContent.replace(/\s+/g, ' ').trim(); }
    return '';
  }
  function udaje() {
    if (!document.body.classList.contains('type-detail') || document.querySelector('ul.rs-fit') || !window.matchMedia('(max-width: 767px)').matches) return;
    var h1 = document.querySelector('.p-detail-inner-header h1'); if (!h1) return;
    var items = [], plocha = parametr(/Velikost trávníku/i).replace(/\D/g, '');
    if (plocha) items.push(['Plocha podle výrobce', 'do ' + String(+plocha).replace(/\B(?=(\d{3})+$)/g, ' ') + ' m²']);
    var svah = (parametr(/Maximální svah/i).split('/')[0] || '').replace(/\s*%/, ' %').trim(); if (svah) items.push(['Svah', 'až ' + svah]);
    var nav = parametr(/^\W*Navigace/i).replace(/\s*\([^)]*\)/g, ''); if (nav) items.push(['Navigace', nav]);
    if (items.length < 2) return;
    var ul = document.createElement('ul'); ul.className = 'rs-fit';
    items.forEach(function (it) { var li = document.createElement('li'), s = document.createElement('span'), v = document.createElement('b'); s.textContent = it[0]; v.textContent = it[1]; li.appendChild(s); li.appendChild(v); ul.appendChild(li); });
    h1.parentNode.insertBefore(ul, h1.nextSibling);
  }
  /* 24. 12. 2026: košík – u výše splátky („Na splátky již od …“) stejné povinné varování jako v detailu; po překreslení košíku se doplní znovu */
  function splatkyKosik() {
    if (!/\bin-kosik\b/.test(document.body.className)) return;
    function dopln() { [].forEach.call(document.querySelectorAll('.extra.cofidis'), function (el) { if (!el.querySelector('a.installments') || el.querySelector('.rs-cw')) return; var w = document.createElement('p'); w.className = 'rs-cw'; w.textContent = 'Pozor! Půjčit si peníze stojí peníze.'; el.appendChild(w); }); }
    dopln();
    if (!splatkyKosik.on) { splatkyKosik.on = 1; ['ShoptetCartUpdated', 'ShoptetDOMCartContentLoaded'].forEach(function (ev) { document.addEventListener(ev, function () { setTimeout(dopln, 80); }); }); }
  }
  /* 24. 12. 2026 (Míša 4. 12.): v kategorii s filtrem na počítači se drobečky přesunou nad filtr. Když Shoptet po filtrování vloží nové, staré se odstraní. */
  function drobecky() {
    var stare = document.querySelector('.breadcrumbs.rs-drob-side'), bc = [].filter.call(document.querySelectorAll('.breadcrumbs'), function (x) { return x !== stare; })[0];
    if (!bc) return;
    var side = document.querySelector('aside.sidebar .sidebar-inner'), f = document.getElementById('filters');
    if (window.innerWidth < 992 || !side || !f || !f.getBoundingClientRect().height) return;
    if (stare) stare.parentNode.removeChild(stare);
    bc.classList.add('rs-drob-side'); side.insertBefore(bc, side.firstChild);
    var cw = document.getElementById('content-wrapper'); if (cw) cw.classList.add('rs-drob-moved');
    if (!drobecky.on) { drobecky.on = 1; document.addEventListener('ShoptetDOMPageContentLoaded', function () { setTimeout(drobecky, 60); }); }
  }
  function cartTrust() {
    if (!/\bin-kosik\b/.test(document.body.className)) return;
    var n = document.querySelector('.next-step'); if (!n || document.querySelector('.rs-ctrust')) return;
    var d = document.createElement('div'); d.className = 'rs-ctrust';
    d.innerHTML = '<img src="' + HEU_LOGO + '" alt="" width="34" height="34"><span class="rs-ctrust__t"><span class="rs-ctrust__h">Staňte se dalším naším spokojeným zákazníkem</span>' +
      '<span><span class="rs-stars" aria-hidden="true">★★★★★</span> <b data-rs-review-avg>5,0</b> · <b data-rs-review-count>424</b> hodnocení na Heurece</span></span>';
    var f = n.querySelector('.next-step-forward'); if (f && f.parentNode === n) { n.insertBefore(d, f); n.classList.add('rs-ns-t'); } else n.parentNode.insertBefore(d, n.nextSibling);
    try { rsReviewCount(); } catch (e) {}
  }
  function calmCheckout() {
    /* 31. 10. večer Michael: načasování lišty Leadhub vrátit (zobrazuje se zase hned) – zůstává jen skrytí v košíku/objednávce a v otevřeném menu */
    if (!document.body.classList.contains('in-kosik')) return;
    var inp = document.querySelector('input[name=discountCouponCode]'); if (!inp || inp.value) return;
    var f = inp.closest('form'); if (!f || f.dataset.rsCp) return; f.dataset.rsCp = 1;
    if (document.querySelector('.discount-coupon .remove, [class*=coupon] .remove-item, .applied-coupon')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'rs-coupon-link'; b.textContent = 'Mám slevový kód';
    f.style.display = 'none'; f.parentNode.insertBefore(b, f);
    b.addEventListener('click', function () { f.style.display = ''; b.remove(); inp.focus(); });
  }
  /* počet položek nahoře ve výpisu (EB: zákazník hned vidí, jestli má filtrovat) */
  function listCount() {
    if (!document.body.classList.contains('type-category')) return;
    var t = document.querySelector('.itemsTotal strong'), hd = document.querySelector('#category-header, .category-header'); if (!t || !hd) return;
    var n = +t.textContent.replace(/\D/g, ''); if (!n) return;
    var w = n === 1 ? 'položka' : (n >= 2 && n <= 4) ? 'položky' : 'položek';
    var s = hd.querySelector('.rs-count'); if (!s) { s = document.createElement('span'); s.className = 'rs-count'; hd.insertBefore(s, hd.firstChild); }
    /* zapisovat jen při změně – jinak MutationObserver výpisu běžel ve smyčce každých ~130 ms (blikání porovnání, Leadhub) */
    if (s.textContent !== n + ' ' + w) s.textContent = n + ' ' + w;
  }

  /* 31. 10. 22:06 (Michael): „všude, kde se mluví o hodnocení nebo Heurece, má být 5 hvězdiček, počet hodnocení a certifikát“.
     Najde texty „Heureka 5,0“ (lišta výhod v kategoriích, widget-prodej v detailu…) → ikona = zlatá pečeť Ověřeno zákazníky,
     pod text hvězdičky a počet hodnocení z recenze.json. V pásku výhod Shoptetu (titulka) obrysová hvězdička → ★★★★★. */
  function heuEnhance() {
    var root = document.getElementById('content') || document.body, tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, hits = [];
    while ((n = tw.nextNode())) { if (/Heureka\s*5,0/.test(n.nodeValue) && n.parentElement && !n.parentElement.closest('[data-rs-heu], .rsr, .rsr2, script, style, .heureka-header-seal')) hits.push(n); }
    hits.forEach(function (t) {
      var el = t.parentElement, item = el.closest('a, li') || el.parentElement; if (!item || item.dataset.rsHeu) return; item.dataset.rsHeu = 1; item.classList.add('rs-heu-item');
      var ic = item.querySelector('i, .rs-ico, .rs-ei, [class*="__ic"], [class*="-ic"]'); if (ic && !ic.contains(t)) { ic.classList.add('rs-heu-ic'); ic.innerHTML = '<img class="rs-heu-seal" src="' + HEU_LOGO + '" alt="Ověřeno zákazníky – Heureka">'; }
      else if (!ic && item.classList.contains('rs-pg-card')) { item.classList.add('rs-heu-card'); item.insertAdjacentHTML('afterbegin', '<img class="rs-heu-seal--card" src="' + HEU_LOGO + '" alt="Ověřeno zákazníky – Heureka" width="44" height="44">'); } /* 16. 12. 2026: dlaždice bez ikony (Kontakty) dostane pečeť do rohu */
      var m = document.createElement('span'); m.className = 'rs-heu-meta'; m.innerHTML = '<span class="rs-stars" aria-label="5 z 5 hvězdiček">★★★★★</span><span><b data-rs-review-count>400</b> hodnocení</span>';
      if (el === item) item.appendChild(m); else el.insertAdjacentElement('afterend', m);
    });
    [].forEach.call(document.querySelectorAll('.benefitBanner__item'), function (it) {
      if (it.dataset.rsHeuB || !/hodnocen|recenz/i.test(it.textContent)) return; var st = it.querySelector('.rs-ei'); if (!st && !/[☆⭐]/.test(it.textContent)) return; it.dataset.rsHeuB = 1;
      var s = document.createElement('span'); s.className = 'rs-stars'; s.setAttribute('aria-label', '5 z 5 hvězdiček'); s.textContent = '★★★★★';
      if (st) st.replaceWith(s); else { var w = document.createTreeWalker(it, NodeFilter.SHOW_TEXT), x; while ((x = w.nextNode())) { if (/[☆⭐]/.test(x.nodeValue)) { var parts = x.nodeValue.split(/[☆⭐]️?/); x.nodeValue = parts[0]; x.parentNode.insertBefore(s, x.nextSibling); if (parts[1]) s.insertAdjacentText('afterend', parts[1]); break; } } }
    });
    try { trustTile(); } catch (e) {}
  }
  /* 31. 10. 22:03 (Michael): Doprava – „Jak můžete zaplatit“ byl jen odstavec → loga (Visa, Mastercard, Apple Pay, Google Pay)
     a 4 dlaždice. Fakta beze změny proti původnímu textu stránky; podrobnosti dál na /platby/. */
  function payBlock() {
    if (location.pathname !== '/doprava/' || document.querySelector('.rs-paybox')) return;
    var h = [].filter.call(document.querySelectorAll('#content h2'), function (x) { return /Jak můžete zaplatit/i.test(x.textContent); })[0]; if (!h) return;
    var p = h.nextElementSibling; if (!p || p.tagName !== 'P' || !/Apple Pay/.test(p.textContent)) return;
    var it = function (ic, t, s) { return '<li><span class="rs-paybox__ic" aria-hidden="true"><svg viewBox="0 0 24 24">' + ic + '</svg></span><span><b>' + t + '</b><small>' + s + '</small></span></li>'; };
    var IC = { card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>', qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2"/>', split: '<path d="M4 7h16M4 12h10M4 17h6"/><path d="m17 14 3 3-3 3"/>', third: '<circle cx="12" cy="12" r="8"/><path d="M12 4v8l7 4"/>' };
    var b = document.createElement('div'); b.className = 'rs-paybox';
    b.innerHTML = '<div class="rs-paybox__logos"><img src="' + PAY + 'mceclip2.png" alt="Visa" loading="lazy"><img class="mc" src="' + PAY + 'mceclip1.png" alt="Mastercard" loading="lazy"><img src="' + PAY + 'mceclip5.png" alt="Apple Pay" loading="lazy"><img src="' + PAY + 'mceclip6.png" alt="Google Pay" loading="lazy"></div>' +
      '<ul class="rs-paybox__g">' + it(IC.card, 'Kartou nebo mobilem', 'Visa, Mastercard, Apple Pay, Google Pay') + it(IC.qr, 'Převodem na bankovní účet / QR kódem', 'QR kód načtete v bankovní aplikaci') +
      it(IC.split, 'Na splátky', 'Cofidis, ESSOX, Home Credit') + it(IC.third, 'Na třetiny', 'se Skip Pay') + '</ul>' +
      '<p class="rs-cw">Pozor! Půjčit si peníze stojí peníze.</p>' +
      '<p class="rs-paybox__f">Podrobnosti ke všem způsobům platby najdete na stránce <a href="/platby/">Platby</a>.</p>';
    p.style.display = 'none'; p.insertAdjacentElement('afterend', b);
  }
  /* 31. 10. 22:00 (Michael): dlaždice „Ověřeno zákazníky“ (O nás a další statické stránky) – logo Heureky a aktuální
     počet hodnocení z recenze.json (stejný zdroj jako widget recenzí); prvky [data-rs-review-count] se plní kdekoli */
  var HEU_LOGO = 'https://cdn.myshoptet.com/usr/www.robotisekacky.cz/user/banners/logo-overeno--gold.svg?69c559fe';
  function trustTile() {
    [].forEach.call(document.querySelectorAll('.rs-pg-card'), function (c) {
      if (c.dataset.rsTrust) return; var h = c.querySelector('h3, h2'); if (!h || !/Ověřeno zákazníky/i.test(h.textContent)) return; c.dataset.rsTrust = 1;
      var ic = c.querySelector('.rs-pg-ic'); if (ic) { ic.classList.add('rs-pg-ic--heu'); ic.innerHTML = '<img src="' + HEU_LOGO + '" alt="" width="40" height="40">'; }
      var r = document.createElement('p'); r.className = 'rs-pg-rating';
      r.innerHTML = '<b class="rs-pg-rating__n" data-rs-review-avg>5,0</b><span class="rs-pg-rating__s" aria-hidden="true">★★★★★</span><span><b data-rs-review-count>400</b> ověřených hodnocení na Heurece</span>';
      h.insertAdjacentElement('afterend', r);
    });
    rsReviewCount();
  }
  /* 1. 11. (Michael: „hodnocení se má opisovat z jednoho místa“) – JEDINÝ zdroj počtu a průměru hodnocení obchodu na
     celém webu = recenze.json (GitHub Action ho týdně stahuje ze stránky Hodnocení obchodu). Načte se jednou za stránku
     (rcData) a rsReviewCount() ho propíše do VŠECH míst: [data-rs-review-count], .rs-cnt (widget-prodej), #heurekaCount*
     (šablony popisů – služby měly napevno 421, roboti 250), patička, hlavička, lišta výhod Shoptetu (pevný text v adminu),
     tlačítko „Přečíst všechna hodnocení (N)“, statistiky widgetu recenzí. Zapisuje jen při změně (bez smyček observerů);
     Od 1. 11. večer všude přesné číslo bez „+“. Když recenze.json nejde načíst, nic se nemění (zůstane text ze šablony).
     Pravidlo: nikde jinde počet hodnocení nestahovat ani nepočítat (cat-modre-v1.js dřív parsoval /hodnoceni-obchodu/). */
  var RC_URL = 'https://raw.githubusercontent.com/Zirk0n/robotisekacky-widgety/main/data/recenze.json', RC_PROM = null;
  function rcData() { if (!RC_PROM) { try { RC_PROM = fetch(RC_URL).then(function (r) { return r.json(); }).catch(function () { return null; }); } catch (e) { RC_PROM = Promise.resolve(null); } } return RC_PROM; }
  function rsReviewCount() {
    [].forEach.call(document.querySelectorAll('[id^="heurekaCount"]'), function (e) { if (!e.hasAttribute('data-rs-review-count')) e.setAttribute('data-rs-review-count', ''); });
    [].forEach.call(document.querySelectorAll('p strong'), function (s) { if (!s.hasAttribute('data-rs-review-count') && /^\s*\d{2,4}\s*$/.test(s.textContent) && s.parentElement && /hodnocení na Heurece/.test(s.parentElement.textContent)) s.setAttribute('data-rs-review-count', ''); });
    rcData().then(function (d) {
      var n = d && +d.celkem; if (!n) return; var avg = d.prumer ? String(d.prumer).replace('.', ',') : '5,0';
      /* přesné číslo bez „+“ (jinde bylo „424+“, jinde „424“ – na jedné stránce to působilo nejednotně) */
      var setNum = function (e) { var t = String(n); if (e.textContent !== t) e.textContent = t; var s = e.nextSibling; if (s && s.nodeType === 3 && /^\+/.test(s.nodeValue)) s.nodeValue = s.nodeValue.replace(/^\+/, ''); };
      [].forEach.call(document.querySelectorAll('[data-rs-review-count], .rs-cnt, [data-rs-usp-cnt], .rs-cat-review-count'), setNum);
      [].forEach.call(document.querySelectorAll('[data-rs-review-avg], .rs-cat-rating-val'), function (e) { if (e.textContent !== avg) e.textContent = avg; });
      /* číslo uvnitř textu: „424 ověřených hodnocení“, „(424)“, „z 424 hodnocení na Heurece“, „424 hodnocení“ */
      var RX = /\b\d{3,4}\+?(?=\s*(?:ověřen|hodnocen|recenz|\)))/g;
      var fixTxt = function (box) { var tw = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), t; while ((t = tw.nextNode())) { var v = t.nodeValue, x = v.replace(RX, String(n)); if (x !== v) t.nodeValue = x; } };
      [].forEach.call(document.querySelectorAll('.rs-foot__cnt, .rsr__btn, .benefitBanner__data, #header .rs-seal, .rs-heu-meta, .rs-usps a'), fixTxt);
      /* tučné „424+ ověřených hodnocení …“ v textech stránek (Kontakty) – jen krátké prvky začínající číslem */
      [].forEach.call(document.querySelectorAll('#content strong, #content b'), function (s) { if (s.textContent.length < 90 && /^\s*\d{3,4}\+?\s*(?:ověřen|hodnocen|recenz)/.test(s.textContent)) fixTxt(s); });
      /* statistiky widgetu recenzí: <b>424+</b><span>Hodnocení</span> – jen tam, kde popisek říká hodnocení/recenze (ne „300+ realizací“) */
      [].forEach.call(document.querySelectorAll('.rsr__st b, .rsr__ostats b'), function (b) { var l = b.nextElementSibling || b.parentElement; if (/^\s*\d{3,4}\+?\s*$/.test(b.textContent) && l && /hodnocen|recenz/i.test(l.textContent.replace(b.textContent, ''))) setNum(b); });
      /* widget-prodej si sám každých 500 ms (12 s) dopisuje „N+“ do .rs-cnt – po jeho doběhnutí srovnat ještě jednou */
      if (!window.__rsRcLate) { window.__rsRcLate = 1; setTimeout(function () { [].forEach.call(document.querySelectorAll('.rs-cnt'), setNum); }, 13000); }
    });
  }
  window.rsReviewCount = rsReviewCount; /* pro samostatné skripty (cat-modre-v1.js) – ať nepočítají vlastní číslo */
  /* 1. 11. (Michael): „Skladem“ zabíral v detailu samostatný blok → dostupnost + „Můžeme doručit do“ v jednom řádku pod cenou,
     kód a značka drobně pod nákupní box. Uzly Shoptetu se jen přesouvají uvnitř formuláře (varianty je dál aktualizují). */
  function buyBox() {
    var f = document.getElementById('product-detail-form'); if (!f || f.dataset.rsBuy) return;
    var cart = f.querySelector('.p-to-cart-block'), price = cart && cart.querySelector('.p-final-price-wrapper'); if (!price) return;
    f.dataset.rsBuy = 1;
    var m = document.createElement('div'); m.className = 'rs-buy-meta';
    var av = f.querySelector('.p-basic-info-block .availability-label'); if (av) m.appendChild(av);
    var dt = f.querySelector('.delivery-time'), lab = f.querySelector('.delivery-time-label'), so = f.querySelector('.shipping-options');
    if (dt || so) { /* u nedostupného zboží chybí datum, zůstává jen odkaz Možnosti doručení */
      var dl = document.createElement('span'); dl.className = 'rs-buy-meta__dl'; var row = (dt || so).closest('tr');
      /* 7. 11. (EB feedback F7): „Můžeme doručit do:“ zní nejistě → „Doručíme“ (bez zvýraznění) */
      if (lab && /můžeme doručit/i.test(lab.textContent)) lab.textContent = 'Doručíme';
      if (lab && dt) dl.appendChild(lab); if (dt) dl.appendChild(dt); if (so) dl.appendChild(so); m.appendChild(dl);
      if (row && !row.textContent.trim() && !row.querySelector('select, input, button')) row.style.display = 'none';
      var vb = f.querySelector('.p-variants-block'); if (vb && !vb.textContent.trim() && !vb.querySelector('select, input:not([type=hidden]), button')) vb.style.display = 'none';
    }
    if (!m.children.length) return;
    price.insertAdjacentElement('afterend', m);
    var bi = f.querySelector('.p-basic-info-block');
    if (bi) { [].forEach.call(bi.querySelectorAll('.block'), function (b) { if (!b.textContent.trim()) b.style.display = 'none'; }); bi.classList.add('rs-basic-low'); var dw = f.closest('.p-data-wrapper'); if (dw) dw.appendChild(bi); else cart.insertAdjacentElement('afterend', bi); }
  }
  /* 1. 11. (Michael, vzor deNatura): na mobilu lišta s cenou a Do košíku dole, kdykoli skutečné tlačítko není na obrazovce
     (nahoře nad ním i po odscrollování). Klik = klik na tlačítko Shoptetu (množství, varianty, AJAX košík beze změny);
     nevybraná varianta → posun k formuláři. Vpravo místo pro chat, telefon (#fab) se posune nad lištu. */
  var CART_IC = '<path d="M3 4h2l2.4 10.2a1.5 1.5 0 0 0 1.5 1.1h8.6a1.5 1.5 0 0 0 1.4-1l2-6.3H6.2"/><circle cx="9.5" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/>';
  // video z popisu (blok .rs-vid2) i jako snímek v galerii produktu; adresu bere z popisu
  function galVideo() {
    if (!document.body.classList.contains('type-detail') || document.querySelector('.rs-gvid')) return;
    var f = document.querySelector('#description .rs-vid2 iframe[src*="youtube"]'), kam = document.querySelector('.p-thumbnails-inner > div'), hl = document.querySelector('.p-image');
    var id = f && (f.getAttribute('src').match(/embed\/([\w-]{6,})/) || [])[1];
    if (!id || !kam) return;
    var nazev = f.getAttribute('title') || 'Video', obr = 'https://i.ytimg.com/vi/' + id + '/oardefault.jpg';
    // běžný náhled galerie: přepnutí hlavního obrázku, zvýraznění i šipky řeší Shoptet stejně jako u fotek
    var a = document.createElement('a'); a.className = 'p-thumbnail rs-gvid'; a.href = obr; a.setAttribute('aria-label', 'Přehrát video: ' + nazev);
    var im = document.createElement('img'); im.src = obr; im.alt = 'Video: ' + nazev; im.width = 100; im.height = 100; im.loading = 'lazy'; a.appendChild(im);
    var prvni = kam.querySelector('.p-thumbnail'), za = prvni ? prvni.nextElementSibling : null;
    while (za && !za.classList.contains('p-thumbnail')) za = za.nextElementSibling;
    kam.insertBefore(a, za);
    var w = parseFloat(kam.style.width); if (w) kam.style.width = (w + 99) + 'px';
    function otevri() {
      if (document.querySelector('.rs-vbox')) return;
      // Safari nepustí video se zvukem bez klepnutí přímo do přehrávače, proto tam startuje ztlumené
      var ua = navigator.userAgent, ticho = /iP(hone|ad|od)/.test(ua) || (/Safari/.test(ua) && !/Chrome|Chromium|Android/.test(ua)), zpet = document.activeElement;
      var o = document.createElement('div'); o.className = 'rs-vbox'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', nazev);
      o.innerHTML = '<button type="button" class="rs-vbox__x" aria-label="Zavřít video"></button><div class="rs-vbox__in"><iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1' + (ticho ? '&mute=1' : '') + '" title="" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>';
      o.querySelector('iframe').setAttribute('title', nazev);
      function zavri() { o.remove(); document.removeEventListener('keydown', kl); if (zpet && zpet.focus) zpet.focus(); }
      function kl(ev) { if (ev.key === 'Escape') zavri(); }
      o.addEventListener('click', function (ev) { if (ev.target === o || ev.target.classList.contains('rs-vbox__x')) zavri(); });
      document.addEventListener('keydown', kl); document.body.appendChild(o); o.querySelector('button').focus();
    }
    a.addEventListener('click', function (e) { e.preventDefault(); otevri(); });
    if (!hl) return;
    function jeVideo() { var m = hl.querySelector('a.p-main-image'); return !!m && m.getAttribute('href') === obr; }
    var bod = null;
    hl.addEventListener('pointerdown', function (e) { bod = [e.clientX, e.clientY]; }, true);
    hl.addEventListener('click', function (e) {
      if (!jeVideo() || e.target.closest('.carousel-control')) return;
      if (e.detail && bod && (Math.abs(e.clientX - bod[0]) > 12 || Math.abs(e.clientY - bod[1]) > 12)) return;
      e.preventDefault(); e.stopPropagation(); otevri();
    }, true);
    new MutationObserver(function () { hl.classList.toggle('rs-gvid-on', jeVideo()); }).observe(hl, { subtree: true, childList: true, attributes: true, attributeFilter: ['href'] });
  }

  // hodnocení starších modelů u nového modelu: kde = adresa nového, zdroje = stránky starších modelů, které už nějaké hodnocení mají
  var PREDCH = [
    { kde: /^\/mammotion-luba-4-awd-/, novy: 'LUBA 4 AWD', stare: 'LUBA 3 AWD a LUBA 2 AWD', zdroje: ['/mammotion-luba-3-awd-1500/', '/roboticka-bezdratova-sekacka-mammotion-luba-2-awd-1000/', '/roboticka-bezdratova-sekacka-mammotion-luba-2-awd-10000/'] }
  ];
  function predchozi() {
    if (!document.body.classList.contains('type-detail') || document.querySelector('.rs-predch') || !window.IntersectionObserver || !window.DOMParser) return;
    var cfg = null, i; for (i = 0; i < PREDCH.length; i++) if (PREDCH[i].kde.test(location.pathname)) cfg = PREDCH[i];
    var kam = document.querySelector('#description .basic-description'); if (!cfg || !kam) return;
    var s = document.createElement('section'); s.className = 'rs-predch'; s.setAttribute('data-nosnippet', ''); if (kam.querySelector('.wrap')) s.className += ' rs-predch--stred'; kam.appendChild(s);
    var MES = ['leden', 'únor', 'březen', 'duben', 'květen', 'červen', 'červenec', 'srpen', 'září', 'říjen', 'listopad', 'prosinec'];
    function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function kresli(rec) {
      if (!rec.length) { s.remove(); return; }
      s.innerHTML = '<h2>Jak lidé hodnotili předchozí generaci</h2><p class="rs-predch__u">' + esc(cfg.novy) + ' je nový model a vlastní hodnocení teprve sbírá. Tohle napsali lidé ke starším modelům ' + esc(cfg.stare) + ', na které navazuje.</p><div class="rs-predch__r">' +
        rec.map(function (r) { var d = r.d.split('.'); return '<article class="rs-predch__k"><span class="rs-predch__h" role="img" aria-label="Hodnocení ' + r.h + ' z 5">' + '★★★★★'.slice(0, r.h) + '</span><p class="rs-predch__t">' + esc(r.t) + '</p><p class="rs-predch__m"><a href="' + esc(r.u) + '">' + esc(r.m) + '</a> · ' + (MES[d[1] - 1] || '') + ' ' + esc(d[2] || '') + '</p></article>'; }).join('') +
        '</div><p class="rs-predch__p">Hodnocení se týkají starších modelů ' + esc(cfg.stare) + ', ne modelu ' + esc(cfg.novy) + ', a do jeho hodnocení se nezapočítávají. Zobrazujeme tři nejnovější s delším textem. Napsat je mohl každý návštěvník webu, neověřujeme, zda autor výrobek koupil nebo používal. Všechna hodnocení najdete u jednotlivých modelů.</p>';
    }
    function nacti() {
      var klic = 'rs_predch_' + cfg.novy, ted = Date.now(), ul = null; try { ul = JSON.parse(localStorage.getItem(klic)); } catch (e) {}
      if (ul && ul.rec && ted - ul.kdy < 864e5) { kresli(ul.rec); return; }
      Promise.all(cfg.zdroje.map(function (u) {
        return fetch(u, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) {
          var doc = new DOMParser().parseFromString(h, 'text/html'), h1 = doc.querySelector('h1'), m = h1 ? h1.textContent.replace(/\s+/g, ' ').trim().replace(/^Robotická bezdrátová sekačka /, '') : '';
          return [].slice.call(doc.querySelectorAll('#ratingsList .vote-wrap')).map(function (v) {
            var h = v.querySelector('[itemprop="ratingValue"]'), d = v.querySelector('.vote-time'), t = v.querySelector('.vote-content');
            return { u: u, m: m, h: h ? parseInt(h.textContent, 10) || 0 : 0, d: d ? d.textContent.trim() : '', t: t ? t.textContent.replace(/\s+/g, ' ').trim() : '' };
          });
        }).catch(function () { return []; });
      })).then(function (vse) {
        function cas(x) { var p = x.d.split('.'); return new Date(+p[2] || 0, (+p[1] || 1) - 1, +p[0] || 1).getTime(); }
        var rec = [].concat.apply([], vse).filter(function (x) { return x.t.length >= 60 && x.h && x.d; }).sort(function (a, b) { return cas(b) - cas(a); }).slice(0, 3);
        try { localStorage.setItem(klic, JSON.stringify({ kdy: ted, rec: rec })); } catch (e) {}
        kresli(rec);
      });
    }
    var io = new IntersectionObserver(function (z) { if (z[0].isIntersecting) { io.disconnect(); nacti(); } }, { rootMargin: '800px 0px' }); io.observe(s);
  }

  function stickyBuy() {
    if (!document.body.classList.contains('type-detail') || document.querySelector('.rs-sb') || !window.IntersectionObserver) return;
    var f = document.getElementById('product-detail-form'), w = f && f.querySelector('.p-add-to-cart-wrapper'), btn = w && w.querySelector('.add-to-cart-button');
    if (!btn || btn.disabled) return;
    /* nedostupné zboží: velké Do košíku v liště by tlačilo k objednávce něčeho, co nemáme (stránka nabízí náhrady) */
    var av0 = f.querySelector('.availability-label'); if (av0 && /nedostup|vyprod|ukonč/i.test(av0.textContent)) return;
    var bar = document.createElement('div'); bar.className = 'rs-sb'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Rychlý nákup');
    var svc = isSvc();
    bar.innerHTML = '<img class="rs-sb__img" alt="" width="44" height="44"><span class="rs-sb__t"><span class="rs-sb__n"></span><span><b class="rs-sb__p"></b><i class="rs-sb__d"></i></span><span class="rs-sb__a"></span></span><button type="button" class="rs-sb__btn"><svg viewBox="0 0 24 24" aria-hidden="true">' + CART_IC + '</svg>Do košíku</button>'; /* stejný popisek jako tlačítko v nákupním boxu (i u služeb) */
    var img = document.querySelector('.p-image-wrapper img'), im = bar.querySelector('.rs-sb__img'); if (img) im.src = img.currentSrc || img.src; else im.remove();
    var fill = function () {
      var p = f.querySelector('.price-final-holder') || f.querySelector('.price-final'), a = f.querySelector('.availability-label'), pe = bar.querySelector('.rs-sb__p'), ae = bar.querySelector('.rs-sb__a');
      var pt = p ? p.textContent.trim().replace(/\s+/g, ' ') : ''; if (pe.textContent !== pt) pe.textContent = pt;
      /* sleva v % z přeškrtnuté a aktuální ceny (jen když je sleva aspoň 1 %) */
      var st = f.querySelector('.price-standard'), kc = function (t) { return +String(t || '').replace(/[^\d]/g, '') || 0; }, a0 = kc(st && st.textContent), b0 = kc(pt), de = bar.querySelector('.rs-sb__d');
      var pc = (a0 > b0 && b0 > 0 && !svc) ? Math.round((1 - b0 / a0) * 100) : 0, dt = (pc >= 1 && pc <= 90) ? '−' + pc + ' %' : ''; if (de && de.textContent !== dt) de.textContent = dt;
      var ne = bar.querySelector('.rs-sb__n'), h1 = document.querySelector('.p-detail-inner-header h1'); if (ne && h1 && !ne.textContent) ne.textContent = (h1.firstChild && h1.firstChild.textContent || h1.textContent).trim();
      var at = svc ? 'Termín po domluvě' : (a ? a.textContent.trim().replace(/\s+/g, ' ') : ''); if (ae.textContent !== at) { ae.textContent = at; ae.style.color = svc ? '#1d7a22' : (a ? getComputedStyle(a).color : ''); }
    };
    bar.querySelector('.rs-sb__btn').addEventListener('click', function () {
      /* select bývá skrytý doplňkem (shkRadioSelect → karty), proto rozhoduje povinnost, ne viditelnost */
      var need = [].some.call(f.querySelectorAll('select'), function (s) { return (s.required || s.name === 'priceId' || s.offsetParent) && !s.value; }) || document.body.classList.contains('disabled-add-to-cart');
      var rad = f.querySelectorAll('.p-variants-block input[type=radio]'); if (rad.length && ![].some.call(rad, function (r) { return r.checked; })) need = rad[0];
      if (need || btn.disabled) { ((need && need.closest && need.closest('.p-variants-block')) || f.querySelector('.p-variants-block') || w).scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      btn.click();
    });
    document.body.appendChild(bar);
    new IntersectionObserver(function (es) { var show = !es[es.length - 1].isIntersecting; fill(); bar.classList.toggle('on', show); document.documentElement.classList.toggle('rs-sb-on', show); }).observe(w);
  }
  /* 1. 11. odpoledne (Michael: „stránky služeb pozvedni na vyšší úroveň podle nových pravidel“) – společná vrstva pro
     všechny produkty-služby (instalace, zprovoznění, předvedení, servis, obhlídka, oprava):
     – místo „Skladem · Můžeme doručit do: Zvolte variantu“ (u služby nedává smysl) řádek „Termín domluvíme po objednávce“;
     – zóny dojezdu jako čitelné karty „Zóna A Praha, … | 7 999 Kč“ (bez „Zóna A - Skladem“), popisek nad nimi;
     – v plovoucí bublině „Objednat“ a „Termín po domluvě“; nevybraná zóna → posun k výběru. */
  var SVC_RX = /^(Instalace|Zprovoznění|Předvedení|Zimní servis|Servis|Obhlídka|Oprava|Uskladnění|Pomoc s)/i;
  function isSvc() {
    if (!document.body.classList.contains('type-detail')) return false;
    var h = document.querySelector('.p-detail-inner-header h1'), c = [].map.call(document.querySelectorAll('.breadcrumbs a, [class*="breadcrumb"] a'), function (a) { return a.textContent; }).join(' ');
    return /Instalace a servis/i.test(c) || !!(h && SVC_RX.test(h.textContent.trim()));
  }
  function svcPage() {
    if (window.__rsSvc || !isSvc()) return; window.__rsSvc = 1;
    document.documentElement.classList.add('rs-svc');
    var f = document.getElementById('product-detail-form'); if (!f) return;
    var m = f.querySelector('.rs-buy-meta');
    if (m && !m.querySelector('.rs-svc-term')) { var t = document.createElement('span'); t.className = 'rs-svc-term'; t.textContent = 'Termín domluvíme po objednávce telefonicky'; m.insertBefore(t, m.firstChild); }
    var lab = f.querySelector('tr.variant-list th label'); if (lab && /^\s*Varianta\s*$/i.test(lab.textContent)) lab.textContent = 'Vyberte oblast (podle dojezdu)';
    cleanVariants();
  }
  function cleanVariants() {
    if (!document.documentElement.classList.contains('rs-svc')) return;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    [].forEach.call(document.querySelectorAll('.p-variants-block .shkRadioSelectList__item'), function (li) {
      if (li.dataset.rsV) return; var t = li.textContent.replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
      if (/Prodej ukončen/i.test(t)) { li.dataset.rsV = 1; li.style.display = 'none'; return; }
      /* příplatkové parametry (balíček, dojezd): „Praha + Středočeský kraj (bez příplatku) +0 Kč“ → název | „v ceně“ / „+500 Kč“ */
      var sp = t.match(/^(.*?)\s*\+\s*([\d\s]+)\s*Kč$/);
      if (sp) { li.dataset.rsV = 1; var amt = sp[2].replace(/\s/g, ''); var pt = +amt ? '+' + sp[2].trim() + ' Kč' : 'v ceně';
        li.innerHTML = '<span class="rs-v-n">' + esc(sp[1].replace(/\s*\(bez příplatku\)/i, '')) + '</span><span class="rs-v-p">' + esc(pt) + '</span>'; li.setAttribute('aria-label', sp[1] + ', ' + pt); return; }
      var mm = t.match(/^(.*?)\s*:\s*.*?-\s*[^()]*\(([^)]*Kč)\)\s*$/); if (!mm) return; li.dataset.rsV = 1;
      var z = mm[1].match(/^(Zóna\s+\S+)\s*\((.*)\)$/);
      li.innerHTML = '<span class="rs-v-n">' + (z ? '<b>' + esc(z[1]) + '</b> ' + esc(z[2]) : '<b>' + esc(mm[1]) + '</b>') + '</span><span class="rs-v-p">' + esc(mm[2]) + '</span>';
      li.setAttribute('aria-label', (z ? z[1] + ' ' + z[2] : mm[1]) + ', ' + mm[2]);
    });
  }
  /* „☆☆☆☆☆ Neohodnoceno · Podrobnosti hodnocení“ nahoře (služby, příslušenství bez recenzí) → hodnocení obchodu s pečetí
     Heureky, hvězdami a živým počtem (pravidlo: kde se mluví o hodnocení, vždy 5 hvězd, počet a certifikát). Robotům
     s widget-prodej zůstává jejich rámeček u ceny – tam se prázdné hvězdy jen schovají. */
  function shopRatingTop() {
    var sw = document.querySelector('.p-detail-inner-header .stars-wrapper'); if (!sw || sw.dataset.rsShop || !/Neohodnoceno/.test(sw.textContent)) return;
    sw.dataset.rsShop = 1; sw.style.display = 'none'; if (document.querySelector('.rs-rating')) return;
    var a = document.createElement('a'); a.className = 'rs-shoprate'; a.href = '/hodnoceni-obchodu/';
    a.innerHTML = '<img src="' + HEU_LOGO + '" alt="Ověřeno zákazníky – Heureka" width="34" height="34"><span class="rs-stars" aria-hidden="true">★★★★★</span><b data-rs-review-avg>5,0</b><span><b data-rs-review-count>400</b> hodnocení obchodu</span>';
    sw.insertAdjacentElement('afterend', a);
    try { trustTile(); } catch (e) {}
  }
  /* „Z našich realizací“ na stránkách služeb – skutečné fotky od zákazníků (EB: fotky z realizací, Kvasnička D8/D9).
     Data = výběr z R3 v homepage-v2.js (při přidání fotek upravit obojí); styl karet .rsr3-* je ve web-global.css. */
  var RJ = 'https://cdn.jsdelivr.net/gh/Zirk0n/robotisekacky-widgety@main/img/realizace/', RH = 'https://cdn.jsdelivr.net/gh/Zirk0n/robotisekacky-widgety@main/img/hp/';
  var REAL = {
    sekacka: [[RJ + 'realizace-2026-10-palisada.webp', 'Mammotion LUBA', 'Středočeský kraj', 'Sečení těsně podél palisády'], [RJ + 'realizace-2026-05-plot.webp', 'Mammotion LUBA', 'Praha', 'Úzký pruh podél plotu a obrubníku'],
      [RJ + 'realizace-2026-04-sterk.webp', 'Mammotion LUBA', 'okolí Kroměříže', 'Sečení podél štěrkového chodníku'], [RJ + 'realizace-2026-05-pergola.webp', 'Mammotion LUBA', 'Praha', 'Kolem sloupu pergoly a mladých stromků'],
      [RJ + 'realizace-2026-luba-mini-03.webp', 'Mammotion LUBA mini', 'instalace u zákazníka', 'Bezdrátová sekačka na zahradě'], [RJ + 'realizace-2026-04-zahony.webp', 'Mammotion LUBA', 'Praha-západ', 'Mezi pěstebními truhlíky'],
      [RJ + 'realizace-2026-jezirko.webp', 'Mammotion LUBA', 'zahrada s jezírkem', 'Až k okraji jezírka a kolem sauny'], [RJ + 'realizace-2026-04-ker.webp', 'Mammotion LUBA', 'Praha-západ', 'Objíždí keře a záhony']],
    /* drátové sekačky a pokládka kabelu (Michael 11. 11.: na stránce drátové instalace nemá být samá LUBA) */
    dratova: [[RJ + 'realizace-dratova-01-zasekavani.webp', 'Zasekávání kabelu strojem', 'instalace u zákazníka', 'Obvodový kabel ukládáme do úzkého zářezu'], [RJ + 'realizace-dratova-02-gardena-novy-drat.webp', 'Gardena SILENO', 'instalace u zákazníka', 'Čerstvě zaseknutý obvodový kabel'],
      [RJ + 'realizace-dratova-03-stroj-u-domu.webp', 'Kabel podél domu', 'instalace u zákazníka', 'Zasekávání kabelu podél domu'], [RJ + 'realizace-dratova-04-stanice.webp', 'Gardena SILENO', 'instalace u zákazníka', 'Umístění nabíjecí stanice'],
      [RJ + 'realizace-dratova-05-gardena-plot.webp', 'Gardena SILENO', 'instalace u zákazníka', 'Sečení podél plotu a záhonu'], [RJ + 'realizace-dratova-06-sekacka-ve-stanici.webp', 'Drátová sekačka ve stanici', 'instalace u zákazníka', 'Stanice na okraji trávníku'],
      [RJ + 'realizace-dratova-07-worx-stroj.webp', 'Worx Landroid', 'instalace u zákazníka', 'Pokládka kabelu strojem'], [RJ + 'realizace-dratova-08-gardena-travnik.webp', 'Gardena SILENO', 'instalace u zákazníka', 'Sekačka na trávníku po instalaci']],
    vysavac: [[RH + 'dreame-roller.webp', 'Robotický vysavač Dreame', 'u zákazníka doma', 'Zprovoznění: Wi-Fi, mapa bytu, plán úklidu'], [RH + 'ecovacs.webp', 'Robotický vysavač Ecovacs', 'u zákazníka doma', 'Zprovoznění a nastavení aplikace']],
    bazen: [[RH + 'aiper-scuba-s1-teplice.webp', 'Aiper Scuba S1', 'Teplice', 'Bazénový vysavač u zákazníka'], [RH + 'spino-e1-praha.webp', 'Mammotion Spino E1', 'Praha', 'Bazénový vysavač bez kabelu']]
  };
  /* Související / podobné produkty: na stránce PRODÁVANÉHO produktu skrýt karty „Momentálně nedostupné“ (Michael 11. 11.:
     párování je v Shoptetu vzájemné, takže ho v adminu nerušíme – staré produkty dál odkazují na služby a nástupce).
     Na stránce nedostupného produktu se nic neskrývá. Když nezbude žádná karta, schová se celý blok. */
  function relAvail() {
    if (!document.body.classList.contains('type-detail')) return;
    var own = (document.querySelector('.p-info-wrapper .availability-label, .p-detail-inner .availability-label, .p-info-wrapper .availability-value') || {}).textContent || '';
    if (/nedostupn|vyprod|vyřazen/i.test(own)) return;
    [].forEach.call(document.querySelectorAll('h2,h3,h4'), function (h) {
      if (!/^(Související|Podobné) produkty/i.test((h.textContent || '').trim())) return; var w = h.parentElement; if (!w) return;
      var cards = w.querySelectorAll('.product'); if (!cards.length) return; var left = 0;
      [].forEach.call(cards, function (c) { var a = (c.querySelector('.availability') || {}).textContent || ''; var off = /nedostupn|vyprod/i.test(a); c.classList.toggle('rs-rel-off', off); if (!off) left++; });
      h.classList.toggle('rs-rel-off', !left);
      [].forEach.call(w.children, function (x) { if (x === h) return; if (x.classList.contains('browse-p')) x.classList.toggle('rs-rel-off', left <= 4); else if (x.querySelector('.product')) x.classList.toggle('rs-rel-off', !left); });
    });
    /* štítek slevy u variant: „od až –45 %“ → „až –45 %“ */
    [].forEach.call(document.querySelectorAll('.flag-discount'), function (f) { [].forEach.call(f.childNodes, function (n) { if (n.nodeType === 3 && /^\s*od\s*$/i.test(n.textContent)) n.textContent = ''; }); });
  }
  /* Diagnostika iPhonu: adresa s ?rsvf=1 zapne viewport-fit=cover (zkouška, zda zmizí zlom pod spodní lištou Safari). Zákazníků se netýká. */
  function vfTest() { if (!/[?&]rsvf=1/.test(location.search)) return; var m = document.querySelector('meta[name=viewport]'); if (m && !/viewport-fit/.test(m.content)) m.content += ',viewport-fit=cover'; }
  function svcRealizace() {
    if (!document.documentElement.classList.contains('rs-svc') || document.querySelector('.rs-svc-real')) return;
    var wrap = document.querySelector('#description .wrap'); if (!wrap) return;
    var h = ((document.querySelector('.p-detail-inner-header h1') || {}).textContent || '').toLowerCase();
    var kind = /vysavač|vysavac/.test(h) && !/bazén|scuba|aiper/.test(h) ? 'vysavac' : /bazén|scuba|aiper|spino/.test(h) ? 'bazen' : (/drátov|obvodového drátu/.test(h) && !/bezdrát/.test(h)) ? 'dratova' : /konkurence/.test(h) ? 'mix' : 'sekacka';
    var L = kind === 'mix' ? REAL.sekacka.slice(0, 4).concat(REAL.dratova.slice(0, 4)) : REAL[kind]; if (!L || !L.length) return;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var sec = document.createElement('section'); sec.className = 'rs-svc-real card-glass';
    sec.innerHTML = '<h2 class="rs-svc-real__h">Z našich realizací</h2><p class="rs-svc-real__p">Skutečné fotky od zákazníků – žádné ilustrační obrázky.</p><div class="rsr3-g">' +
      L.slice(0, 8).map(function (r) { return '<figure class="rsr3-c"><span class="rsr3-i"><img src="' + r[0] + '" alt="' + esc(r[1] + ' – ' + r[3]) + '" loading="lazy" width="800" height="600"></span><figcaption><b>' + esc(r[1]) + '</b><span class="rsr3-w">' + esc(r[2]) + '</span><span class="rsr3-s">' + esc(r[3]) + '</span></figcaption></figure>'; }).join('') + '</div>';
    var faq = wrap.querySelector('.faq'); var anchor = faq ? (faq.closest('section, .card-glass') || faq) : null; while (anchor && anchor.parentElement !== wrap) anchor = anchor.parentElement;
    if (anchor) wrap.insertBefore(sec, anchor); else wrap.appendChild(sec);
  }
  /* telefon v popisu služeb bez pracovní doby → „volejte 10–20 h“ (EB audit: kontaktní doba u telefonu);
     odkaz „Poradit se s výběrem“ (pro roboty) u služby → „Zeptat se na termín nebo cenu“ */
  function svcHours() {
    if (!document.documentElement.classList.contains('rs-svc')) return;
    var ask = document.querySelector('.type-detail .link-icon.chat.rs-ask'); if (ask && !ask.dataset.rsSvcAsk) { ask.dataset.rsSvcAsk = 1; var sp = ask.querySelector('span'); if (sp) { var ic = sp.querySelector('.rs-ei'); sp.textContent = 'Zeptat se na termín nebo cenu'; if (ic) sp.insertBefore(ic, sp.firstChild); } ask.title = 'Napište dotaz k termínu nebo ceně – odpoví vám Michael'; }
    [].forEach.call(document.querySelectorAll('#description a[href^="tel:"]'), function (a) {
      if (a.dataset.rsH) return; a.dataset.rsH = 1; var box = a.parentElement; if (!box || /10\s*[–-]\s*20/.test(box.textContent) || (box.nextElementSibling && box.nextElementSibling.classList.contains('rs-hours'))) return;
      /* řada tlačítek (Zavolat + Napsat e-mail) → hodiny jako řádek pod ní; samostatný odkaz → hned za něj */
      if (box.querySelectorAll('a').length >= 2) { var p = document.createElement('p'); p.className = 'rs-hours rs-hours--row'; p.textContent = 'Telefon beru ' + HOURS; if (box.querySelector('.rs-hours')) return; if (box.parentElement && /grid|flex/.test(getComputedStyle(box.parentElement).display)) box.appendChild(p); else box.insertAdjacentElement('afterend', p); }
      else { var s = document.createElement('span'); s.className = 'rs-hours'; s.textContent = 'volejte ' + HOURS; a.insertAdjacentElement('afterend', s); }
    });
  }
  /* 1. 11. (Michael): záložky bez ☰ – Shoptet (responsive-nav) přesouvá záložky, které se nevejdou, do skrytého seznamu
     pod hamburger → vrátit je do řádku, který se posouvá do strany. Observer zapisuje, jen když ve skrytém seznamu něco je. */
  function tabsScroll() {
    var ul = document.getElementById('p-detail-tabs'); if (!ul || ul.dataset.rsTabs) return; ul.dataset.rsTabs = 1;
    var row = ul.closest('.responsive-nav') || ul.parentNode;
    var more = function () { var m = ul.scrollWidth - ul.clientWidth - ul.scrollLeft > 6; if (ul.classList.contains('rs-tabs-more') !== m) ul.classList.toggle('rs-tabs-more', m); };
    var back = function () { var hid = row.querySelector('.hidden-links'); if (!hid || !hid.children.length) return; [].slice.call(hid.children).forEach(function (li) { li.style.display = ''; ul.appendChild(li); }); more(); };
    back();
    var hid = row.querySelector('.hidden-links'); if (hid && window.MutationObserver) new MutationObserver(back).observe(hid, { childList: true });
    ul.addEventListener('scroll', more, { passive: true }); window.addEventListener('resize', more); setTimeout(more, 600);
    ul.addEventListener('click', function (e) { var li = e.target.closest && e.target.closest('.shp-tab'); if (li) setTimeout(function () { var l = li.offsetLeft - ul.offsetLeft, r = l + li.offsetWidth; if (l < ul.scrollLeft || r > ul.scrollLeft + ul.clientWidth) ul.scrollTo({ left: Math.max(0, l - 24), behavior: 'smooth' }); }, 50); });
  }
  /* 31. 10. (Michael): mega nabídka na desktopu širší (do boku místo do výšky) – posunout ji doleva, aby se vešla do šířky hlavičky */
  function megaPos() {
    if (window.__rsMegaPos) return; window.__rsMegaPos = 1;
    var place = function (li) {
      if (!window.matchMedia('(min-width: 992px)').matches) return;
      var m = li.querySelector(':scope>.menu-level-2.rs-mega'), w = document.querySelector('#header .navigation-wrapper'); if (!m || !w) return;
      var wr = w.getBoundingClientRect(), lr = li.getBoundingClientRect(), mw = Math.min(880, window.innerWidth - 56, wr.width);
      var x = Math.max(Math.min(0, wr.right - lr.left - mw), wr.left - lr.left);
      m.style.setProperty('left', Math.round(x) + 'px', 'important');
    };
    var on = function (e) { var li = e.target.closest && e.target.closest('#navigation .menu-level-1>li'); if (li) place(li); };
    document.addEventListener('mouseover', on, { passive: true }); document.addEventListener('focusin', on);
  }
  /* 31. 10.: na mobilu byl první produkt v kategorii až ~3 500 px dole – dlouhý popis kategorie sbalit (text zůstává na stránce celý) */
  /* 1. 11.: akční kategorie /akce/ – blok kampaně v popisu kategorie (section.rs-akce-kampan[data-rs-konec="RRRR-MM-DD"]).
     Z data udělá text „Platí do 30. 11. 2026 nebo do vyprodání zásob“ a odpočet (dny/hodiny/minuty/sekundy);
     po konci akce blok schová. Bez data nedělá nic (zůstane text z popisu). Konec = konec dne 23:59:59 místního času. */
  function akceKampan() {
    [].forEach.call(document.querySelectorAll('.rs-akce-kampan[data-rs-konec]:not([data-rs-ok])'), function (box) {
      var v = box.getAttribute('data-rs-konec'), m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ''); if (!m) return;
      box.setAttribute('data-rs-ok', '');
      var end = new Date(+m[1], +m[2] - 1, +m[3], 23, 59, 59), now = new Date();
      if (end <= now) { box.style.display = 'none'; return; }
      var t = box.querySelector('.rs-akce-termin'); if (t) t.textContent = 'Platí do ' + (+m[3]) + '. ' + (+m[2]) + '. ' + m[1] + ' nebo do vyprodání zásob.';
      var o = document.createElement('div'); o.className = 'rs-akce-odpocet'; o.setAttribute('aria-live', 'off'); box.appendChild(o);
      var pl = function (n, a, b, c) { return n === 1 ? a : n >= 2 && n <= 4 ? b : c; };
      var tick = function () {
        var s = Math.max(0, Math.floor((end - new Date()) / 1000)); if (!s) { box.style.display = 'none'; clearInterval(iv); return; }
        var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), mi = Math.floor(s % 3600 / 60), se = s % 60, z = function (x) { return (x < 10 ? '0' : '') + x; };
        o.innerHTML = '<span class="rs-akce-odpocet__t">Do konce akce zbývá</span><b>' + d + '<small>' + pl(d, 'den', 'dny', 'dní') + '</small></b><b>' + z(h) + '<small>hod</small></b><b>' + z(mi) + '<small>min</small></b><b>' + z(se) + '<small>s</small></b>';
      };
      tick(); var iv = setInterval(tick, 1000);
    });
  }
  window.rsAkceKampan = akceKampan; /* pro náhled s testovacím datem */

  function perexFold() {
    var p = document.querySelector('.type-category .category-perex'); if (!p || p.dataset.rsFold) return;
    if (!window.matchMedia('(max-width: 767px)').matches || p.scrollHeight < 520) return; p.dataset.rsFold = 1;
    p.classList.add('rs-fold');
    var b = document.createElement('button'); b.type = 'button'; b.className = 'rs-fold__btn'; b.setAttribute('aria-expanded', 'false'); b.textContent = 'Číst celý popis ↓';
    p.parentNode.insertBefore(b, p.nextSibling);
    b.addEventListener('click', function () { var o = p.classList.toggle('rs-fold--open'); b.setAttribute('aria-expanded', o); b.textContent = o ? 'Sbalit popis ↑' : 'Číst celý popis ↓'; if (!o) window.scrollTo({ top: Math.max(0, p.getBoundingClientRect().top + window.pageYOffset - 140), behavior: 'instant' }); });
  }

  /* připravované modely bez ceny (25. 11. 2026): poznámka místo ceny na detailu i v dlaždicích */
  var UPC_CODES = ['2557', '2560', '2563'];
  function upcomingPrice() {
    var m = document.querySelector('#product-detail-form meta[itemprop="productID"]');
    if (m && UPC_CODES.indexOf(m.getAttribute('content')) > -1 && !document.querySelector('.rs-upc')) {
      var box = document.querySelector('.p-to-cart-block') || document.getElementById('product-detail-form');
      var n = document.createElement('p'); n.className = 'rs-upc';
      n.innerHTML = 'Cena a termín dostupnosti v ČR zatím nejsou oznámené. <a href="' + location.pathname.replace(/\/$/, '') + ':dotaz/" rel="nofollow">Napište nám</a> a ozveme se, jakmile je budeme znát.';
      if (box) box.insertBefore(n, box.firstChild);
    }
    [].forEach.call(document.querySelectorAll('.p[data-micro-product-id]'), function (p) {
      if (UPC_CODES.indexOf(p.getAttribute('data-micro-product-id')) < 0 || p.querySelector('.rs-upc-t')) return;
      var pr = p.querySelector('.prices'); if (!pr) return;
      var t = document.createElement('span'); t.className = 'rs-upc-t'; t.textContent = 'Cena bude oznámena'; pr.parentNode.insertBefore(t, pr);
    });
  }
  /* stránka reklamací: blok s formulářem odstoupení dostane kotvu; s kotvou v adrese (odkaz z patičky, z e-mailu) se rozbalí
     a stránka na něj sjede. Informační lišta se tu nezobrazuje, zakrývala poslední tlačítko formuláře. */
  function odstoupeni() {
    var fr = document.querySelector('details.rk-formbox iframe[src*="eshop_return"]'), d = fr && fr.closest('details'); if (!d) return;
    document.documentElement.classList.add('rs-rkform');
    if (!d.id) d.id = ODST;
    /* telefon: bublina chatu zakrývala okraj potvrzovacího tlačítka formuláře, na této stránce se proto nezobrazuje (chat se načítá až po stránce, proto opakovaně) */
    if (!d.rsOdst && window.matchMedia && matchMedia('(max-width: 767px)').matches) {
      var tn = 0, ti = setInterval(function () {
        var T = window.Tawk_API, hot = false;
        try { if (T && typeof T.hideWidget === 'function') { T.hideWidget(); hot = typeof T.isChatHidden !== 'function' || T.isChatHidden(); } } catch (e) {}
        if (hot || ++tn > 90) clearInterval(ti);
      }, 1000);
    }
    /* výška formuláře podle obsahu: Reklamačník ji posílá zprávou, stránka ji dosud nepřebírala a formulář se posouval uvnitř okna 1000 px */
    if (!d.rsOdst) window.addEventListener('message', function (ev) {
      var t = ev.data && ev.data.type, h = ev.data && +ev.data.height; if (!h || !/reklamacnik/.test(ev.origin)) return;
      var f = t === 'resizeReturn' ? fr : t === 'resizeReklamace' ? document.querySelector('details.rk-formbox iframe[src*="eshop_reklamace"]') : null;
      if (f) f.style.height = (h + 50) + 'px';
    });
    var jed = function () {
      var e = document.elementFromPoint(window.innerWidth / 2, 4), o = 0;
      for (; e && e !== document.body; e = e.parentElement) if (/fixed|sticky/.test(getComputedStyle(e).position)) o = Math.max(o, e.getBoundingClientRect().bottom);
      window.scrollTo(0, d.getBoundingClientRect().top + window.pageYOffset - o - 14);
    };
    var go = function () { if (location.hash !== '#' + d.id) return; d.open = true; fr.loading = 'eager'; jed(); setTimeout(jed, 600); };
    if (!d.rsOdst) { d.rsOdst = 1; window.addEventListener('hashchange', go); }
    go();
  }
  function run() { css(); try { calmCheckout(); } catch (e) {} try { noSide(); } catch (e) {} try { blogAll(); } catch (e) {} try { megaPos(); } catch (e) {} try { buyBox(); } catch (e) {} try { svcPage(); } catch (e) {} [0, 900, 2500, 6000].forEach(function (t) { setTimeout(function () { try { relAvail(); } catch (e) {} }, t); }); try { vfTest(); } catch (e) {} try { tabsScroll(); } catch (e) {} try { stickyBuy(); } catch (e) {} try { galVideo(); } catch (e) {} try { predchozi(); } catch (e) {} [0, 1500, 4000].forEach(function (t) { setTimeout(function () { try { upcomingPrice(); } catch (e) {} }, t); }); try { rsReviewCount(); } catch (e) {} [700, 2000, 4500, 8000].forEach(function (t) { setTimeout(function () { try { rsReviewCount(); } catch (e) {} try { shopRatingTop(); } catch (e) {} try { cleanVariants(); } catch (e) {} try { svcHours(); } catch (e) {} try { svcRealizace(); } catch (e) {} try { reviewDates(); } catch (e) {} }, t); }); try { akceKampan(); } catch (e) {} try { perexFold(); } catch (e) {} setTimeout(function () { try { trustTile(); } catch (e) {} try { payBlock(); } catch (e) {} }, 0); [600, 2000, 4500, 8000].forEach(function (t) { setTimeout(function () { try { heuEnhance(); } catch (e) {} }, t); }); try { copyrightYears(); } catch (e) {} try { headSearch(); } catch (e) {} try { deEmoji(); } catch (e) {} try { listCount(); } catch (e) {} try { hpOrder(); } catch (e) {} try { noSidebar(); } catch (e) {} [1500, 4000].forEach(function (t) { setTimeout(function () { try { deEmoji(); } catch (e) {} try { splatkyInfo(); } catch (e) {} }, t); }); try { splatkyInfo(); } catch (e) {} try { compare(); } catch (e) {} topbar(); try { xmasBar(); } catch (e) {} try { cardPrices(); } catch (e) {} try { appTyp(); } catch (e) {} try { topImgs(); } catch (e) {} try { catNeeds(); } catch (e) {} try { catK(); } catch (e) {} try { page404(); } catch (e) {} try { zzBlock(); } catch (e) {} [0, 400, 900, 1600, 2600, 4200, 7000].forEach(function (t) { setTimeout(function () { try { zzDetail(); } catch (e) {} }, t); }); try { brandFold(); } catch (e) {} try { revTile(); } catch (e) {} try { reviewDates(); } catch (e) {} try { recentViewed(); } catch (e) {} try { cartPop(); } catch (e) {} [0, 800, 2200, 5000].forEach(function (t) { setTimeout(function () { try { michaelOpinion(); } catch (e) {} }, t); }); try { leadhubTeaser(); } catch (e) {} try { usps(); } catch (e) {} try { benefitCtx(); } catch (e) {} try { availColors(); } catch (e) {} try { [].forEach.call(document.querySelectorAll('img[src*="Sek%C3%A1%C4%8Dky"]'), function (im) { im.src = im.src.replace('Sek%C3%A1%C4%8Dky', 'Seka%C4%8Dky'); }); } catch (e) {} try { var ask = document.querySelector('.type-detail .link-icon.chat'); if (ask && !ask.classList.contains('rs-ask')) { ask.classList.add('rs-ask'); var sp = ask.querySelector('span'); if (sp) sp.innerHTML = '<span class="rs-ei" aria-hidden="true"><svg viewBox="0 0 24 24">' + NI.chat + '</svg></span>Poradit se s výběrem'; ask.title = 'Napište dotaz – odpoví vám Michael'; } } catch (e) {} sealRating(); megaMenu(); footer(); filtersOpen(); sliders(); try { filtersExtra(); } catch (e) {} try { filtersMobile(); } catch (e) {} try { paramTab(); } catch (e) {} try { jakTab(); } catch (e) {} try { homeBlocks(); } catch (e) {} try { faqSchema(); } catch (e) {} try { videoSchema(); } catch (e) {} try { orgSchema(); } catch (e) {} benefitCount(); topProducts(); soldOutLast(); try { cartRelated(); } catch (e) {} try { catBlocks(); } catch (e) {} try { checkoutNotes(); } catch (e) {} try { pageCss(); } catch (e) {} try { odstoupeni(); } catch (e) {} try { rswPlatba(); } catch (e) {} try { cartTrust(); } catch (e) {} try { splatkyKosik(); } catch (e) {} [0, 900, 2500].forEach(function (t) { setTimeout(function () { try { drobecky(); } catch (e) {} }, t); }); try { kosikLista(); } catch (e) {} try { udaje(); } catch (e) {} [0, 1500].forEach(function (t) { setTimeout(function () { try { if (document.querySelector('.site-msg.information')) listaCas('info'); } catch (e) {} }, t); }); try { payFold(); } catch (e) {} [800, 2500, 5000].forEach(function (t) { setTimeout(function () { try { payFold(); } catch (e) {} }, t); }); }
  window.addEventListener('load', function () { setTimeout(filtersOpen, 300); setTimeout(sealRating, 300); setTimeout(sealRating, 2500); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  /* Shoptet po AJAXu filtrů přepisuje obsah → znovu */
  var mo = new MutationObserver(function () { clearTimeout(mo.t); mo.t = setTimeout(function () { filtersOpen(); sliders(); try { filtersExtra(); } catch (e) {} try { filtersMobile(); } catch (e) {} try { cardPrices(); } catch (e) {} try { appTyp(); } catch (e) {} try { topImgs(); } catch (e) {} try { deEmoji(); } catch (e) {} try { listCount(); } catch (e) {} try { compare(); } catch (e) {} soldOutLast(); try { cartRelated(); } catch (e) {} try { checkoutNotes(); } catch (e) {} try { availColors(); } catch (e) {} try { cleanVariants(); } catch (e) {} }, 120); });
  function watch() { var c = document.getElementById('content') || document.body; mo.observe(c, { childList: true, subtree: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
})();
