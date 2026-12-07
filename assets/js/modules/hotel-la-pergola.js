/* =========================================================================
   Modulo HOTEL LA PERGOLA — il sistema sotto la pagina (griglia, sei colori,
   due caratteri) che compone la home; da 12 a 4 colonne; la home dal vivo.
   Asset: assets/projects/hotel-la-pergola/module/, generati da
   tools/modules/hotel-la-pergola.py dalle pagine originali.
   ========================================================================= */
(function () {
  "use strict";
  var $ = function (s, r) { return r.querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call(r.querySelectorAll(s)); };

  /* ---- il sistema (tavole p58-p61, valori misurati) ----------------------------------- */
  var HEX = ["#BD9D6E", "#2D2D2D", "#686565", "#F6F5F5", "#000000", "#FFFFFF"];
  var INK_DARK = { "#BD9D6E": 1, "#F6F5F5": 1, "#FFFFFF": 1 };
  var GRID_D = [[.07025, .12295], [.14391, .19603], [.217, .26969], [.29065, .34278], [.36374, .41643], [.43739, .48952],
    [.51048, .56317], [.58357, .63626], [.65666, .70935], [.73031, .783], [.8034, .85609], [.87705, .92918]];
  var GRID_M = [[.04698, .22148], [.29306, .46532], [.53691, .70917], [.78076, .95526]];
  var PH = { w: 1854, h: 1043 };                       // foto p57 (hero-1600 / hero-1000)

  // tavola di lavoro in px di progetto: desktop 1440x1080 (2x le sue schermate), mobile 390x843 (390/330 il suo telefono)
  var AB = {
    d: { W: 1440, H: 1080, cols: GRID_D, nav: [0, 0, 1440, 110], band: [0, 110, 1440, 726], white: [0, 836, 1440, 244],
      btn: [1148, 34, 191, 43], photo: [-14.4, -99.8, 1468.8], stag: .012, label: "Sito web desktop",
      roles: { "#2D2D2D": ["nav", .46], "#FFFFFF": ["white", .48], "#686565": ["chip", .48], "#F6F5F5": ["chip", .50], "#000000": ["band", .50], "#BD9D6E": ["btn", .52] } },
    m: { W: 390, H: 843, cols: GRID_M, nav: [0, 0, 390, 96], band: [0, 96, 390, 747], white: null,
      btn: [296, 47, 74, 25], photo: [-439.8, -44.3, 1500.5], stag: .03, label: "Sito web mobile",
      roles: { "#2D2D2D": ["nav", .46], "#FFFFFF": ["chip", .48], "#686565": ["chip", .48], "#F6F5F5": ["chip", .50], "#000000": ["band", .50], "#BD9D6E": ["btn", .52] } }
  };
  AB.d.bars = HEX.map(function (h, k) { var L = GRID_D[2 * k][0] * 1440, R = GRID_D[2 * k + 1][1] * 1440; return [L, 110, R - L, 970]; });
  AB.m.bars = HEX.map(function (h, k) { var bh = (843 - 120) / 6; return [0, 120 + k * bh, 390, bh]; });

  /* ---- la home dal vivo (pagine ricucite, ancore in px sorgente) ------------------------ */
  var STOPS = ["Hotel La Pergola", "Chi siamo", "Le nostre camere", "Scegli il tuo alloggio", "Servizi · Svago · Business",
    "Le nostre offerte speciali", "Vivi un'esperienza completa", "Join our Community"];
  var PAGE = {
    d: { w: 721, h: 4501, vh: 540, tiles: [2251, 2250], T: [0, 438, 703, 1253, 1823, 2747, 3286, 3852], end: 3961,
      states: { menu: [13, 409], card: [904, 291], alloggio: [1413, 314] } },
    m: { w: 330, h: 9212, vh: 665, tiles: [2303, 2303, 2303, 2303], T: [0, 693, 1262, 1931, 3990, 5345, 7334, 7824], end: 8547,
      states: { menu: [0, 691], card: [1866, 54] } }
  };
  var SEG = .88 / 7;
  // in inglese: i nomi delle sezioni restano i suoi (stampati sulle schermate), con la traduzione come descrizione
  var STOPS_EN = ["", "About us", "Our rooms", "Choose your accommodation", "Services · Leisure · Business",
    "Our special offers", "Enjoy a complete experience", ""];
  // nome della sezione tra virgolette, nella lingua del sito (il nome resta il suo)
  function stopQ(ctx, i) { return ctx.t("«" + STOPS[i] + "»", "“" + STOPS[i] + "”"); }

  function rect(r) { return "left:" + r[0] + "px;top:" + r[1] + "px;width:" + r[2] + "px;height:" + r[3] + "px"; }
  function heroImg(ctx, cls) {
    return '<img class="' + cls + '" src="' + ctx.asset("hero-1600.webp") + '" srcset="' + ctx.asset("hero-1000.webp") + " 1000w, " +
      ctx.asset("hero-1600.webp") + ' 1600w" sizes="1000px" width="1854" height="1043" alt="" decoding="async">';
  }

  function artboard(ctx, v) {
    var A = AB[v], W = A.W, H = A.H, i;
    var cover = H / PH.h * PH.w;                       // foto della tavola p57 a tutta tavola (cover)
    var h = '<div class="hp-abwrap hp-abwrap--' + v + '"><div class="hp-abshadow"></div>' +
      '<div class="hp-ab hp-ab--' + v + '" style="width:' + W + "px;height:" + H + 'px" role="img" aria-label="' + ctx.escA(ctx.t("Costruzione della home di Hotel La Pergola: griglia, sei colori, Playfair Display e Nunito Sans",
        "Construction of the Hotel La Pergola home page: grid, six colours, Playfair Display and Nunito Sans")) + '">' +
      '<div class="hp-clip"><div class="hp-plate" style="left:' + ((W - cover) / 2).toFixed(1) + "px;width:" + cover.toFixed(1) + 'px">' + heroImg(ctx, "hp-img") + "</div></div>" +
      '<div class="hp-band" style="' + rect(A.band) + '"><div class="hp-hphoto" style="left:' + A.photo[0] + "px;top:" + A.photo[1] + "px;width:" + A.photo[2] + 'px">' + heroImg(ctx, "hp-img") + '</div><div class="hp-shade"></div></div>';
    h += '<div class="hp-cols">';
    for (i = 0; i < A.cols.length; i++) h += '<i class="hp-col" style="left:' + (A.cols[i][0] * W).toFixed(2) + "px;width:" + ((A.cols[i][1] - A.cols[i][0]) * W).toFixed(2) + 'px"></i>';
    h += '</div><div class="hp-bars">';
    // ordine nel DOM = ordine di sovrapposizione: il bottone oro sta sopra la barra di navigazione
    [5, 3, 2, 4, 1, 0].forEach(function (k) { h += '<i class="hp-bar" data-k="' + k + '" style="' + rect(A.bars[k]) + ";background:" + HEX[k] + '"></i>'; });
    h += '</div><div class="hp-xray">';
    for (i = 0; i < A.cols.length; i++) h += '<i style="left:' + (A.cols[i][0] * W).toFixed(2) + "px;width:" + ((A.cols[i][1] - A.cols[i][0]) * W).toFixed(2) + 'px"></i>';
    h += '</div><div class="hp-labels">';
    HEX.forEach(function (x, k) {
      var b = A.bars[k], dark = INK_DARK[x];
      if (x === "#F6F5F5" || x === "#FFFFFF") h += '<i class="hp-hair" data-k="' + k + '" style="' + rect(b) + '"></i>';
      h += '<span class="hp-hex" data-k="' + k + '" style="' + rect(b) + ";color:" + (dark ? "#000" : "#fff") + '">' + x + "</span>";
    });
    // le etichette della sua tavola p58, come le ha scritte lei (anche nel sito in inglese)
    if (v === "d") {
      h += '<span class="hp-group" lang="it" style="left:' + AB.d.bars[0][0] + 'px">Colori identitari</span><span class="hp-group" lang="it" style="left:' + AB.d.bars[4][0] + 'px">Colori neutri</span>';
    } else {
      h += '<span class="hp-group" lang="it" style="top:' + (AB.m.bars[0][1] + 8) + 'px;color:#000">Colori identitari</span><span class="hp-group" lang="it" style="top:' + (AB.m.bars[4][1] + 8) + 'px;color:#fff">Colori neutri</span>';
    }
    h += "</div>" +
      '<i class="hp-btn" style="' + rect(A.btn) + '"></i>' +
      '<div class="hp-navc"><i class="hp-burger"></i><img class="hp-logo" src="' + ctx.asset("logo.svg") + '" alt="" width="78" height="40" decoding="async"><span class="hp-btntxt" lang="it" style="' + rect(A.btn) + '">PRENOTA ORA</span></div>' +
      '<div class="hp-title"><span class="hp-tbox">' +
        [800, 700, 500].map(function (w) { return '<span class="hp-tw hp-tw--x" style="font-weight:' + w + '">' + (v === "m" ? "Hotel<br>La Pergola" : "Hotel La Pergola") + "</span>"; }).join("") +
        '<span class="hp-tw" style="font-weight:400">' + (v === "m" ? "Hotel<br>La Pergola" : "Hotel La Pergola") + "</span>" +
        '<span class="hp-ann hp-ann--pf"><b>Playfair Display</b><i class="hp-lead"></i></span></span></div>' +
      '<div class="hp-sub"><img class="hp-subimg" src="' + ctx.asset(v === "m" ? "sub-m.webp" : "sub-d.webp") + '" alt="" decoding="async">' +
        '<span class="hp-ann hp-ann--ns"><i class="hp-lead"></i><b>Nunito Sans</b></span></div>';
    if (v === "d") h += '<div class="hp-chi" lang="it">Chi siamo</div><img class="hp-iltuo" src="' + ctx.asset("iltuo-d.webp") + '" alt="" decoding="async">';
    return h + "</div></div>";
  }

  function liveScreen(ctx, v) {
    var P = PAGE[v], h = '<div class="hp-stack">';
    P.tiles.forEach(function (th, i) {
      h += '<img class="hp-tile" data-src="' + ctx.asset((v === "d" ? "d-home-" : "m-home-") + (i + 1) + ".webp") + '" alt="" width="' + P.w + '" height="' + th + '" decoding="async">';
    });
    Object.keys(P.states).forEach(function (k) {
      h += '<img class="hp-state" data-state="' + k + '" data-src="' + ctx.asset("state-" + v + "-home-" + k + ".webp") + '" alt="" decoding="async">';
    });
    h += '</div><div class="hp-lgrid" aria-hidden="true">';
    (v === "d" ? GRID_D : GRID_M).forEach(function (c) { h += '<i style="left:' + (c[0] * 100).toFixed(3) + "%;width:" + ((c[1] - c[0]) * 100).toFixed(3) + '%"></i>'; });
    return h + "</div>";
  }

  IDL.register("hotel-la-pergola", {
    html: function (ctx) {
      var H = ctx.H, A = ctx.asset, t = ctx.t, escA = ctx.escA, en = ctx.lang === "en";
      var lede1 = t('Sotto la pagina, <em>un sistema</em>: una griglia, sei colori e due caratteri, uno serif e uno sans serif.',
        'Beneath the page, <em>a&nbsp;system</em>: a grid, six colours and two typefaces, one serif and one sans serif.');
      var lede3 = t("La home su desktop e su mobile: scorri e i due schermi <em>avanzano insieme</em>, sezione dopo sezione.",
        "The home page on desktop and mobile: scroll and the two screens <em>move together</em>, section by section.");
      var steps = ['<span class="hp-st-d">' + t("Griglia · 12 colonne", "Grid · 12 columns") + '</span><span class="hp-st-m">' + t("Griglia · 4 colonne", "Grid · 4 columns") + "</span>",
        t("Colori · 6", "Colours · 6"), t("Caratteri · Playfair Display + Nunito Sans", "Typefaces · Playfair Display + Nunito Sans"), t("La pagina", "The page")];
      var LBL_D = t("Sito web desktop", "Desktop website"), LBL_M = t("Sito web mobile", "Mobile website");
      var legend = HEX.map(function (x) { return '<li><i class="hp-sw' + (x === "#F6F5F5" || x === "#FFFFFF" ? " hp-sw--hair" : "") + '" style="background:' + x + '"></i><span>' + x + "</span></li>"; }).join("");
      var gridCols = function (cols) { return cols.map(function () { return '<i class="hp-wc"><b></b><s></s><s></s></i>'; }).join(""); };
      var staticWin = function (src, w, h, cols, label) {
        return '<figure class="hp-swin"><figcaption class="mono">' + label + '</figcaption><div class="hp-swin__box" style="aspect-ratio:' + w + "/" + h + '">' +
          '<img src="' + A(src) + '" alt="' + escA(t("Hotel La Pergola, «Le nostre offerte speciali»: " + label.toLowerCase(),
            "Hotel La Pergola, the “Le nostre offerte speciali” (Our special offers) section: " + label.toLowerCase())) + '" width="' + w + '" height="' + h + '" loading="lazy" decoding="async">' +
          '<span class="hp-swin__grid" aria-hidden="true">' + cols.map(function (c) { return '<i style="left:' + (c[0] * 100).toFixed(3) + "%;width:" + ((c[1] - c[0]) * 100).toFixed(3) + '%"></i>'; }).join("") + "</span></div></figure>";
      };
      return '<section class="hp" aria-label="' + escA(t("Hotel La Pergola: il sistema, le due griglie e la home dal vivo", "Hotel La Pergola: the system, the two grids and the live home page")) + '">' +

        /* 1 — Il sistema (fissato) */
        '<div class="hp-intro hp-intro--1"><h3 class="cs-h hp-mirror"><span class="hp-n"></span>' + t("Il sistema", "The system") + '</h3><p class="mod-lede hp-lede">' + lede1 + "</p></div>" +
        '<div class="mod-pin hp-sys" data-scene style="--len:300;--len-m:240"><div class="mod-stick hp-sys__stick">' +
          '<div class="hp-copy"><h3 class="cs-h">' + H(t("Il sistema", "The system")) + '</h3><p class="mod-lede hp-lede hp-lede--1">' + lede1 + "</p>" +
            '<ol class="mod-steps hp-steps">' + steps.map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ol></div>" +
          '<div class="hp-stage">' +
            '<p class="hp-flabel mono"><span class="hp-fl-d">' + LBL_D + '</span><span class="hp-fl-m">' + LBL_M + '</span><span class="hp-mstep mono" aria-hidden="true"><i></i><i></i><i></i><i></i><b class="hp-mstep__t"></b></span><span class="hp-mmeter mono" aria-hidden="true"></span></p>' +
            '<div class="hp-abbox">' + artboard(ctx, "d") + artboard(ctx, "m") + "</div>" +
            '<ul class="hp-legend mono" aria-label="' + escA(t("Palette colori, mantenuta dall'identità dell'hotel", "Colour palette, kept from the hotel's identity")) + '">' + legend + "</ul>" +
            '<p class="hp-cap mono">' + t("La home ricomposta con la griglia, i colori e i caratteri del progetto.", "The home page rebuilt with the project's grid, colours and typefaces.") + "</p>" +
          "</div>" +
          '<span class="mod-hint hp-hint1" aria-hidden="true">' + t("Scorri per comporre la pagina ↓", "Scroll to compose the page ↓") + '</span><span class="mod-meter hp-meter1" aria-hidden="true">COL 00 / 12</span>' +
        "</div></div>" +

        /* 2 — Da 12 a 4 colonne (libero, interattivo) */
        '<div class="mod-free hp-resp" data-scene><div class="hp-resp__grid">' +
          '<div class="mod-head hp-resp__copy"><h3 class="cs-h">' + H(t("Da 12 a 4 colonne", "From 12 to 4 columns")) + "</h3>" +
            '<p class="mod-lede hp-lede">' + t("La stessa sezione, due griglie: <em>dodici colonne</em> su desktop, quattro su mobile.", "The same section, two grids: <em>twelve columns</em> on desktop, four on mobile.") + "</p>" +
            '<p class="mod-sub hp-sub2">' + t("Trascina il bordo della finestra o scegli tra Desktop e Mobile.", "Drag the edge of the window or choose between Desktop and Mobile.") + "</p>" +
            '<div class="hp-seg" role="radiogroup" aria-label="' + escA(t("Griglia", "Grid")) + '" data-keys>' +
              '<button type="button" role="radio" aria-checked="true" data-t="0">' + t("Desktop · 12 colonne", "Desktop · 12 columns") + "</button>" +
              '<button type="button" role="radio" aria-checked="false" data-t="1" tabindex="-1">' + t("Mobile · 4 colonne", "Mobile · 4 columns") + "</button></div></div>" +
          '<div class="hp-resp__stage" data-keys>' +
            '<p class="hp-wlabel mono" aria-live="off">' + LBL_D + "</p>" +
            '<div class="hp-win"><div class="hp-win__shadow" aria-hidden="true"></div>' +
              '<div class="hp-win__clip">' +
                '<img class="hp-shot hp-shot--d" src="' + A("offerte-desktop.webp") + '" alt="' + escA(t("Hotel La Pergola, sezione «Le nostre offerte speciali» su griglia a 12 colonne (desktop) e a 4 colonne (mobile)",
                  "Hotel La Pergola, the “Le nostre offerte speciali” (Our special offers) section on a 12-column grid (desktop) and a 4-column grid (mobile)")) + '" width="721" height="540" loading="lazy" decoding="async">' +
                '<img class="hp-shot hp-shot--m" src="' + A("offerte-mobile.webp") + '" alt="" width="330" height="665" loading="lazy" decoding="async">' +
                '<div class="hp-wcols hp-wcols--d" aria-hidden="true">' + gridCols(GRID_D) + "</div>" +
                '<div class="hp-wcols hp-wcols--m" aria-hidden="true">' + gridCols(GRID_M) + "</div>" +
              "</div>" +
              '<i class="hp-wf hp-wf--t"></i><i class="hp-wf hp-wf--b"></i><i class="hp-wf hp-wf--l"></i><i class="hp-wf hp-wf--r"></i>' +
              '<button type="button" class="hp-handle" role="slider" aria-label="' + escA(t("Larghezza della finestra", "Window width")) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100" aria-valuetext="Desktop"><i></i></button>' +
            "</div>" +
          "</div>" +
          '<div class="hp-resp__static">' + staticWin("offerte-desktop.webp", 721, 540, GRID_D, LBL_D) + staticWin("offerte-mobile.webp", 330, 665, GRID_M, LBL_M) + "</div>" +
        "</div></div>" +

        /* passaggio di colore verso le sue sezioni scure */
        '<div class="hp-bridge"><p class="mod-lede hp-lede hp-lede--3m">' + lede3 + '</p><p class="mod-sub hp-sub3m">' +
          t("Tocca ‹ › per cambiare sezione e «Desktop» per l'altra versione.", "Tap ‹ › to change section and “Desktop” for the other version.") + "</p></div>" +

        /* 3 — La home, dal vivo (fissato) */
        '<div class="mod-pin hp-live" data-scene style="--len:320;--len-m:260"><div class="mod-stick hp-live__stick">' +
          '<div class="hp-live__copy"><h3 class="cs-h">' + H(t("La home, dal vivo", "The home page, live")) + "</h3>" +
            '<p class="mod-lede hp-lede hp-lede--3">' + lede3 + "</p>" +
            '<p class="mod-sub hp-sub3">' + t("Salta a una sezione dall'indice; «Griglia» mostra le colonne su cui è impaginata la home.",
              "Jump to a section from the index; “Grid” shows the columns the home page is laid out on.") + "</p>" +
            '<ol class="hp-index mono" data-keys aria-label="' + escA(t("Sezioni della home", "Home page sections")) + '">' + STOPS.map(function (s, i) {
              // in inglese il nome resta il suo (lang="it"); la traduzione va nella descrizione (title)
              var gl = en && STOPS_EN[i] ? ' title="' + escA(STOPS_EN[i]) + '"' : "";
              return '<li><button type="button" data-stop="' + i + '"' + gl + "><span>" + ctx.pad2(i + 1) + "</span> " + (en ? '<b lang="it">' + ctx.esc(s) + "</b>" : ctx.esc(s)) + "</button></li>";
            }).join("") + "</ol>" +
            '<div class="hp-ctrl">' +
              '<div class="hp-dev" role="radiogroup" aria-label="' + escA(t("Versione", "Version")) + '" data-keys><button type="button" role="radio" aria-checked="true" data-dev="m">Mobile</button><button type="button" role="radio" aria-checked="false" data-dev="d" tabindex="-1">Desktop</button></div>' +
              '<button type="button" class="hp-gridbtn" aria-pressed="false">' + t("Griglia", "Grid") + "</button>" +
            "</div>" +
            '<div class="hp-chip mono" data-keys><button type="button" class="hp-chip__b" data-dir="-1" aria-label="' + escA(t("Sezione precedente", "Previous section")) + '">‹</button>' +
              '<span class="hp-chip__t" aria-live="polite" aria-atomic="true">01 / 08 · Hotel La Pergola</span><button type="button" class="hp-chip__b" data-dir="1" aria-label="' + escA(t("Sezione successiva", "Next section")) + '">›</button></div>' +
          "</div>" +
          '<div class="hp-devwrap">' +
            '<div class="hp-devices" role="img" aria-label="' + escA(t("Home di Hotel La Pergola, sezione Hotel La Pergola, desktop e mobile", "Hotel La Pergola home page, “Hotel La Pergola” section, desktop and mobile")) + '">' +
              '<div class="hp-laptop"><div class="hp-laptop__lid"><div class="hp-laptop__bar" aria-hidden="true"><i></i><i></i><i></i><span class="mono">Hotel La Pergola · Home</span></div>' +
                '<div class="hp-screen hp-screen--d">' + liveScreen(ctx, "d") + "</div></div><div class=\"hp-laptop__base\"></div></div>" +
              '<div class="hp-phone"><div class="hp-screen hp-screen--m">' + liveScreen(ctx, "m") + '</div><i class="hp-phone__notch"></i></div>' +
              '<ul class="hp-states mono" aria-hidden="true"><li data-s="menu">' + t("Menu aperto", "Menu open") + '</li><li data-s="card">' + t("Stato attivo", "Active state") + "</li></ul>" +
            "</div>" +
          "</div>" +
          '<span class="mod-meter hp-meter3" aria-hidden="true">' + t("SEZIONE", "SECTION") + " 01 / 08</span>" +
        "</div></div>" +
        '<div class="hp-end"><p class="mod-note">' + t("Schermate originali del progetto, ricomposte in pagine continue.", "Original screens from the project, reassembled into continuous pages.") + "</p></div>" +
      "</section>";
    },

    init: function (root, ctx) {
      var clamp = ctx.clamp, lerp = ctx.lerp, R = ctx.range, eo = ctx.ease.out, eio = ctx.ease.inOut, reduce = ctx.reduce, tl = ctx.t, en = ctx.lang === "en";
      var raf = window.requestAnimationFrame.bind(window), caf = window.cancelAnimationFrame.bind(window);
      if (reduce) root.classList.add("hp--static");
      var mirror = $(".hp-n", root), realN = $(".hp-sys .cs-n", root);
      if (mirror && realN) mirror.textContent = realN.textContent;

      /* ============ 1 — IL SISTEMA ============ */
      var sys = $(".hp-sys", root), stage = $(".hp-stage", root), abbox = $(".hp-abbox", root);
      var steps = $$(".hp-steps li", root), mstepT = $(".hp-mstep__t", root), mdots = $$(".hp-mstep i", root);
      var hint1 = $(".hp-hint1", root), meter1 = $(".hp-meter1", root), mmeter = $(".hp-mmeter", root), cap = $(".hp-cap", root);
      var legendLis = $$(".hp-legend li", root);
      var V = {};                                       // stato per variante (d / m)
      ["d", "m"].forEach(function (v) {
        var w = $(".hp-abwrap--" + v, root), ab = $(".hp-ab--" + v, root);
        var bars = {};
        $$(".hp-bar", ab).forEach(function (b) { bars[+b.getAttribute("data-k")] = b; });
        var hexes = {}, hairs = {};
        $$(".hp-hex", ab).forEach(function (e) { hexes[+e.getAttribute("data-k")] = e; });
        $$(".hp-hair", ab).forEach(function (e) { hairs[+e.getAttribute("data-k")] = e; });
        V[v] = { v: v, A: AB[v], wrap: w, ab: ab, shadow: $(".hp-abshadow", w), plate: $(".hp-plate", ab), cols: $$(".hp-col", ab), bars: bars,
          hexes: hexes, hairs: hairs, groups: $$(".hp-group", ab), xray: $(".hp-xray", ab), hphoto: $(".hp-hphoto", ab), shade: $(".hp-shade", ab),
          btn: $(".hp-btn", ab), navc: $(".hp-navc", ab), title: $(".hp-tbox", ab), tws: $$(".hp-tw", ab), annPf: $(".hp-ann--pf", ab),
          leadPf: $(".hp-ann--pf .hp-lead", ab), sub: $(".hp-subimg", ab), annNs: $(".hp-ann--ns", ab), leadNs: $(".hp-ann--ns .hp-lead", ab),
          chi: $(".hp-chi", ab), iltuo: $(".hp-iltuo", ab), imgs: $$(".hp-img", ab), s: 1, chips: {} };
      });
      var cur = V.d, lastStep = -1, lastMeter = "", p1 = 0;

      function layoutSys() {
        var mob = getComputedStyle(V.m.wrap).display !== "none";
        cur = mob ? V.m : V.d;
        var A = cur.A, sr = stage.getBoundingClientRect();
        if (!sr.width || !sr.height) return false;
        var used = 0;
        Array.prototype.forEach.call(stage.children, function (c) { if (c !== abbox) used += c.offsetHeight; });
        var cs = getComputedStyle(stage), gap = parseFloat(cs.rowGap) || 0;
        var availH = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - used - gap * 3;
        var availW = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        var s = Math.max(.05, Math.min(availW / A.W, availH / A.H));
        cur.s = s;
        cur.wrap.style.width = (A.W * s).toFixed(1) + "px"; cur.wrap.style.height = (A.H * s).toFixed(1) + "px";
        cur.ab.style.transform = "scale(" + s.toFixed(5) + ")";
        var dpr = Math.min(2.5, window.devicePixelRatio || 1);
        // la foto: il browser sceglie 1000w o 1600w in base alla larghezza davvero mostrata
        cur.imgs.forEach(function (im) { im.sizes = Math.round(A.photo[2] * s * Math.max(1, dpr / 2)) + "px"; });
        // dove vanno a finire le barre "chip": i campioni della legenda, in px di progetto
        var wr = cur.wrap.getBoundingClientRect();
        legendLis.forEach(function (li, k) {
          var r = li.querySelector(".hp-sw").getBoundingClientRect();
          cur.chips[k] = [(r.left - wr.left) / s, (r.top - wr.top) / s, r.width / s, r.height / s];
        });
      }

      function flip(el, from, to, e) {
        var x = lerp(from[0], to[0], e), y = lerp(from[1], to[1], e), w = lerp(from[2], to[2], e), h = lerp(from[3], to[3], e);
        el.style.transform = "translate(" + (x - from[0]).toFixed(2) + "px," + (y - from[1]).toFixed(2) + "px) scale(" + (w / from[2]).toFixed(5) + "," + (h / from[3]).toFixed(5) + ")";
      }
      function op(el, o) { if (el) el.style.opacity = o <= 0.001 ? "0" : (o >= .999 ? "1" : o.toFixed(3)); }

      function setSys(p, info) {
        var st = !!(info && info.isStatic);
        p1 = p;
        var c = cur, A = c.A, n = A.cols.length, mob = c.v === "m", i, k;
        // riposo + griglia
        var ps = lerp(1.06, 1, R(p, 0, .24));
        c.plate.style.transform = "scale(" + ps.toFixed(4) + ")";
        op(c.plate, 1 - R(p, .24, .32));
        var risen = 0;
        for (i = 0; i < n; i++) {
          var a = .04 + A.stag * i, rise = eo(R(p, a, a + .08));
          if (rise > .5) risen++;
          var col = c.cols[i], sx = 1, dx = 0, sy = rise, o = 1;
          if (!mob) {
            var pk = i >> 1, m = eio(R(p, .24 + .015 * pk, .32 + .015 * pk));
            var bar = A.bars[pk], cx0 = A.cols[i][0] * A.W, cw = (A.cols[i][1] - A.cols[i][0]) * A.W;
            var nx = (i & 1) ? bar[0] + bar[2] / 2 : bar[0], nw = bar[2] / 2;
            dx = (nx - cx0) * m; sx = lerp(1, nw / cw, m); sy = rise * lerp(1, 970 / 1080, m);
            o = 1 - R(R(p, .28 + .015 * pk, .35 + .015 * pk), .6, 1);
          } else {
            o = 1 - R(p, .28, .36);
          }
          col.style.transform = "translate(" + dx.toFixed(2) + "px,0) scale(" + sx.toFixed(4) + "," + Math.max(0, sy).toFixed(4) + ")";
          op(col, rise > 0 ? o : 0);
        }
        // colori: riempimento, poi ogni barra vola al suo ruolo nella pagina
        var lastHex = "", labelsOut = R(p, .46, .49), legendIn = R(p, .52, .60);
        for (k = 0; k < 6; k++) {
          var hx = HEX[k], el = c.bars[k], fill = eo(R(p, .28 + .015 * k, .35 + .015 * k));
          if (fill > .5) lastHex = hx;
          el.style.clipPath = mob ? "inset(0 " + ((1 - fill) * 100).toFixed(2) + "% 0 0)" : "inset(" + ((1 - fill) * 100).toFixed(2) + "% 0 0 0)";
          var role = A.roles[hx], t0 = role[1], mv = eio(R(p, t0, t0 + .10));
          var to = role[0] === "chip" ? c.chips[k] : A[role[0]];
          if (to) flip(el, A.bars[k], to, mv);
          var o2 = fill > 0 ? 1 : 0;
          if (role[0] === "chip") o2 *= 1 - R(p, t0 + .085, t0 + .105);
          else if (role[0] === "band") o2 *= lerp(1, .62, mv) * (1 - R(p, .56, .62));
          else if (role[0] === "btn") o2 *= 1 - R(p, .60, .64);
          op(el, o2);
          op(c.hexes[k], R(p, .30 + .015 * k, .34 + .015 * k) * (1 - labelsOut));
          if (c.hairs[k]) op(c.hairs[k], fill * (1 - labelsOut));
        }
        c.groups.forEach(function (g) { op(g, R(p, .32, .36) * (1 - labelsOut)); });
        legendLis.forEach(function (li) { op(li, st ? 1 : legendIn); });
        // la foto torna già inquadrata come nella sua home, il velo nero diventa il gradiente
        op(c.hphoto, R(p, .50, .58));
        op(c.shade, R(p, .56, .62));
        op(c.btn, R(p, .60, .64));
        var xr = R(p, .58, .64) * (1 - R(p, .82, .88));
        if (st) xr = .55;
        op(c.xray, xr);
        // caratteri: i suoi quattro pesi di Playfair Display, poi il Regular
        var w8 = R(p, .64, .66) * (1 - R(p, .68, .70)), w7 = R(p, .68, .70) * (1 - R(p, .71, .73)), w5 = R(p, .71, .73) * (1 - R(p, .74, .76)), w4 = R(p, .74, .76);
        op(c.tws[0], w8); op(c.tws[1], w7); op(c.tws[2], w5); op(c.tws[3], w4);
        c.title.style.transform = "translateY(" + ((1 - eo(R(p, .64, .70))) * 12).toFixed(2) + "px)";
        var annOut = st ? 0 : R(p, .88, .92), aPf = R(p, .66, .72), aNs = R(p, .74, .80);
        op(c.annPf, aPf * (1 - annOut)); c.leadPf.style.transform = mob ? "scaleY(" + eo(aPf).toFixed(3) + ")" : "scaleX(" + eo(aPf).toFixed(3) + ")";
        op(c.annNs, aNs * (1 - annOut)); c.leadNs.style.transform = mob ? "scaleY(" + eo(aNs).toFixed(3) + ")" : "scaleX(" + eo(aNs).toFixed(3) + ")";
        var wipe = eio(R(p, .70, .78)) * 50;
        c.sub.style.clipPath = "inset(0 " + (50 - wipe).toFixed(2) + "% 0 " + (50 - wipe).toFixed(2) + "%)";
        op(c.navc, R(p, .72, .80));
        if (c.chi) {
          var ch = eo(R(p, .76, .84));
          op(c.chi, ch); op(c.iltuo, ch);
          c.chi.style.transform = c.iltuo.style.transform = "translateY(" + ((1 - ch) * 10).toFixed(2) + "px)";
        }
        op(c.shadow, R(p, .88, .96));
        op(cap, st ? 1 : R(p, .90, .96));
        // passi + contatore
        var step = p < .24 ? 0 : (p < .64 ? 1 : (p < .86 ? 2 : 3));
        if (step !== lastStep) {
          lastStep = step;
          steps.forEach(function (li, j) { li.classList.toggle("is-on", st || j === step); });
          mdots.forEach(function (d, j) { d.classList.toggle("is-on", j <= step); });
          if (mstepT) mstepT.textContent = steps[step].querySelector(".hp-st-m") ? tl("Griglia · 4 colonne", "Grid · 4 columns") : steps[step].textContent;
        }
        var mt = p < .24 ? "COL " + ctx.pad2(risen) + " / " + ctx.pad2(n) : (p < .46 ? (lastHex || "COL " + ctx.pad2(n) + " / " + ctx.pad2(n)) :
          (p < .64 ? tl("COLORI → PAGINA", "COLOURS → PAGE") : (p < .86 ? "PLAYFAIR DISPLAY · NUNITO SANS" : "HOME")));
        if (mt !== lastMeter) { lastMeter = mt; meter1.textContent = mt; if (mmeter) mmeter.textContent = mt; }
        op(hint1, p > .03 ? 0 : 1);
        if (mob) op(cap, (st ? 1 : R(p, .90, .96)));
      }
      var sysScrub = ctx.scrub(sys, function (p, info) { setSys(p, info); }, { layout: layoutSys, smooth: .14 });
      // i caratteri del progetto: aspetta i file prima di misurare (niente salti di metrica)
      if (document.fonts && document.fonts.load) {
        Promise.all([document.fonts.load('400 106px "hp-playfair"'), document.fonts.load('800 106px "hp-playfair"'), document.fonts.load('700 20px "hp-nunito"')])
          .then(function () { if (!root.isConnected) return; ctx.refresh(); if (reduce && layoutSys() !== false) setSys(1, { isStatic: true }); }, function () { /* ignore */ });
      }
      void sysScrub;

      /* ============ 2 — DA 12 A 4 COLONNE ============ */
      var rstage = $(".hp-resp__stage", root), win = $(".hp-win", root), clip = $(".hp-win__clip", root);
      var shotD = $(".hp-shot--d", root), shotM = $(".hp-shot--m", root), wlabel = $(".hp-wlabel", root);
      var wcD = $$(".hp-wcols--d .hp-wc", root), wcM = $$(".hp-wcols--m .hp-wc", root);
      var wf = { t: $(".hp-wf--t", root), b: $(".hp-wf--b", root), l: $(".hp-wf--l", root), r: $(".hp-wf--r", root) };
      var wshadow = $(".hp-win__shadow", root), handle = $(".hp-handle", root), segBtns = $$(".hp-seg [role=radio]", root);
      var G = null, T = 0, tw = null, touched = false, side = -1;
      function invEio(y) { return y < .5 ? Math.cbrt(y / 4) : 1 - Math.cbrt(2 * (1 - y)) / 2; }
      function layoutResp() {
        var w = rstage.clientWidth; if (!w) return;
        var bp = ctx.bp(), vh = ctx.scroller.clientHeight, g = { mob: bp === "mobile" };
        if (g.mob) {
          g.Wd = Math.min(w, 520); g.Hd = g.Wd * 540 / 721;
          g.Hm = Math.min(468, Math.max(300, vh - 58 - 330)); g.Wm = g.Hm * 330 / 665;
        } else {
          var H = bp === "desktop" ? Math.min(560, vh - 258, w * 540 / 721) : Math.min(520, w * 540 / 721);
          H = Math.max(260, H);
          g.Hd = g.Hm = H; g.Wd = H * 721 / 540; g.Wm = H * 330 / 665;
        }
        g.Hb = Math.max(g.Hd, g.Hm);
        win.style.width = g.Wd.toFixed(1) + "px"; win.style.height = g.Hb.toFixed(1) + "px";
        shotD.style.width = g.Wd.toFixed(1) + "px";
        shotM.style.width = g.Wm.toFixed(1) + "px"; shotM.style.left = ((g.Wd - g.Wm) / 2).toFixed(1) + "px";
        wshadow.style.width = g.Wd.toFixed(1) + "px"; wshadow.style.height = g.Hb.toFixed(1) + "px";
        G = g; renderResp(T);
      }
      function placeCols(list, fr, x0, w, top, h, conv, k) {
        for (var i = 0; i < list.length; i++) {
          var a = x0 + fr[i][0] * w, b = x0 + fr[i][1] * w;
          if (conv) {                                    // la colonna desktop i converge sulla colonna mobile floor(i/3)
            var tg = conv.fr[Math.floor(i / 3)], ta = conv.x0 + tg[0] * conv.w, tb = conv.x0 + tg[1] * conv.w;
            var mid = lerp((a + b) / 2, (ta + tb) / 2, k), hw = lerp((b - a) / 2, (tb - ta) / 6, k);
            a = mid - hw; b = mid + hw;
          }
          var el = list[i], fill = el.children[0], e1 = el.children[1], e2 = el.children[2];
          var ty = "translateY(" + top.toFixed(1) + "px)";
          fill.style.transform = ty + " translateX(" + a.toFixed(2) + "px) scale(" + ((b - a) / 100).toFixed(5) + "," + (h / 100).toFixed(5) + ")";
          e1.style.transform = ty + " translateX(" + a.toFixed(2) + "px) scaleY(" + (h / 100).toFixed(5) + ")";
          e2.style.transform = ty + " translateX(" + (b - 1).toFixed(2) + "px) scaleY(" + (h / 100).toFixed(5) + ")";
        }
      }
      function renderResp(t) {
        if (!G) return;
        T = t;
        var e = eio(t), w = lerp(G.Wd, G.Wm, e), h = lerp(G.Hd, G.Hm, e);
        var cx = G.Wd / 2, x0 = cx - w / 2, top = 0, ins = (G.Wd - w) / 2;
        clip.style.clipPath = "inset(0 " + ins.toFixed(2) + "px " + (G.Hb - h).toFixed(2) + "px " + ins.toFixed(2) + "px round 6px)";
        shotD.style.transform = "translate(0," + top.toFixed(1) + "px) scale(" + (w / G.Wd).toFixed(5) + ")";
        shotM.style.transform = "translate(0," + top.toFixed(1) + "px) scale(" + (w / G.Wm).toFixed(5) + ")";
        var cf = R(t, .47, .53);
        op(shotD, 1 - cf); op(shotM, cf);
        var bk = eio(R(t, .45, .60));
        placeCols(wcD, GRID_D, x0, w, top, h, bk > 0 ? { fr: GRID_M, x0: x0, w: w } : null, bk);
        wcD.forEach(function (el) { el.children[0].style.opacity = ((1 - bk) * (1 - bk)).toFixed(3); op(el.children[1], 1 - bk); op(el.children[2], 1 - bk); });
        var mk = R(t, .48, .62), sp = mk > 0 ? lerp(.55, 1, ctx.ease.outBack(mk)) : .55;
        placeCols(wcM, GRID_M, x0, w, top, h, null, 0);
        wcM.forEach(function (el, i) {
          var c = (GRID_M[i][0] + GRID_M[i][1]) / 2 * w + x0;
          el.style.transform = "translateX(" + (c - c * sp - 0).toFixed(2) + "px) scaleX(" + sp.toFixed(4) + ")";
          op(el, R(t, .48, .58));
        });
        wf.t.style.transform = "translate(" + x0.toFixed(2) + "px," + top.toFixed(2) + "px) scaleX(" + (w / 100).toFixed(5) + ")";
        wf.b.style.transform = "translate(" + x0.toFixed(2) + "px," + (top + h - 1).toFixed(2) + "px) scaleX(" + (w / 100).toFixed(5) + ")";
        wf.l.style.transform = "translate(" + x0.toFixed(2) + "px," + top.toFixed(2) + "px) scaleY(" + (h / 100).toFixed(5) + ")";
        wf.r.style.transform = "translate(" + (x0 + w - 1).toFixed(2) + "px," + top.toFixed(2) + "px) scaleY(" + (h / 100).toFixed(5) + ")";
        wshadow.style.transform = "translate(" + x0.toFixed(2) + "px," + top.toFixed(2) + "px) scale(" + (w / G.Wd).toFixed(5) + "," + (h / G.Hb).toFixed(5) + ")";
        handle.style.transform = "translate(" + (x0 + w).toFixed(1) + "px," + (h / 2).toFixed(1) + "px)";
        var s2 = t >= .5 ? 1 : 0;
        if (s2 !== side) {
          side = s2;
          wlabel.textContent = s2 ? tl("Sito web mobile", "Mobile website") : tl("Sito web desktop", "Desktop website");
          segBtns.forEach(function (b, i) { var on = i === s2; b.setAttribute("aria-checked", String(on)); b.tabIndex = on ? 0 : -1; b.classList.toggle("is-on", on); });
          handle.setAttribute("aria-valuetext", s2 ? "Mobile" : "Desktop");
        }
        handle.setAttribute("aria-valuenow", String(Math.round((1 - t) * 100)));
      }
      function stopTween() { if (tw) { caf(tw.id); tw = null; } }
      function tweenTo(to, ms, ease, done) {
        stopTween();
        var from = T, t0 = 0;
        if (reduce || Math.abs(to - from) < .001) { renderResp(to); if (done) done(); return; }
        tw = { id: 0 };
        var step = function (now) {
          if (!tw) return;
          if (!t0) t0 = now;
          var k = clamp((now - t0) / ms, 0, 1);
          renderResp(lerp(from, to, ease(k)));
          if (k < 1) tw.id = raf(step); else { tw = null; if (done) done(); }
        };
        tw.id = raf(step);
      }
      function userInput() { touched = true; wlabel.setAttribute("aria-live", "polite"); if (autoT) { clearTimeout(autoT); autoT = 0; } if (playing) { playing = false; stopTween(); } }
      // il segmento: Desktop / Mobile
      segBtns.forEach(function (b, i) {
        ctx.on(b, "click", function () { userInput(); tweenTo(i, 900, eio); });
        ctx.on(b, "keydown", function (e) {
          if (["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].indexOf(e.key) < 0) return;
          e.preventDefault(); e.stopPropagation();
          var n = i ? 0 : 1; segBtns[n].focus(); userInput(); tweenTo(n, 900, eio);
        });
      });
      // la maniglia: trascina (simmetrica rispetto al centro) o tastiera
      var drag = null;
      ctx.on(handle, "pointerdown", function (e) {
        if (e.button > 0) return;
        userInput(); stopTween();
        var r = win.getBoundingClientRect();
        drag = { id: e.pointerId, cx: r.left + r.width / 2 };
        try { handle.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
        handle.classList.add("is-drag");
        if (e.pointerType === "mouse") e.preventDefault();   // niente selezione di testo (col tocco: touch-action:pan-y, lo scroll verticale resta al browser)
      });
      ctx.on(handle, "pointermove", function (e) {
        if (!drag || e.pointerId !== drag.id) return;
        var w = clamp(2 * Math.abs(e.clientX - drag.cx), G.Wm, G.Wd);
        renderResp(invEio(clamp((G.Wd - w) / (G.Wd - G.Wm), 0, 1)));
      });
      var endDrag = function (e) {
        if (!drag || (e && e.pointerId !== drag.id)) return;
        var id = drag.id; drag = null; handle.classList.remove("is-drag");
        try { if (handle.hasPointerCapture && handle.hasPointerCapture(id)) handle.releasePointerCapture(id); } catch (er) { /* ignore */ }
        tweenTo(T < .5 ? 0 : 1, 450, eo);
      };
      ctx.on(handle, "pointerup", endDrag); ctx.on(handle, "pointercancel", endDrag); ctx.on(handle, "lostpointercapture", endDrag);
      ctx.on(handle, "keydown", function (e) {
        var to = null;
        if (e.key === "ArrowLeft" || e.key === "ArrowDown") to = clamp(T + .1, 0, 1);
        else if (e.key === "ArrowRight" || e.key === "ArrowUp") to = clamp(T - .1, 0, 1);
        else if (e.key === "Home") to = 1;
        else if (e.key === "End") to = 0;
        if (to == null) return;
        e.preventDefault(); e.stopPropagation(); userInput();
        tweenTo(to, 220, eo);
      });
      ctx.on(rstage, "pointerdown", function (e) { if (e.target !== handle) userInput(); });
      // una sola dimostrazione automatica, quando la finestra è ben visibile e nessuno l'ha toccata
      var autoT = 0, playing = false, seen = false;
      if (!reduce) {
        ctx.inView(win, function () {
          if (touched || seen || autoT) return;
          autoT = ctx.after(600, function () {
            autoT = 0; if (touched || seen) return;
            seen = true; playing = true;
            tweenTo(1, 1400, eio, function () {
              if (!playing) return;
              ctx.after(900, function () { if (playing) tweenTo(0, 1400, eio, function () { playing = false; }); });
            });
          });
        }, function () { if (autoT) { clearTimeout(autoT); autoT = 0; } }, { threshold: .6 });
      }
      ctx.on(window, "resize", layoutResp);
      ctx.onCleanup(stopTween);
      layoutResp();
      raf(function () { if (root.isConnected) layoutResp(); });

      /* ============ passaggio di colore ============ */
      var bridge = $(".hp-bridge", root), dark = -1;
      if (!reduce) {
        ctx.scrub(bridge, function (p) {
          var t = R(p, .32, .82);
          root.style.setProperty("--hp-bg", ctx.mix("#F6F5F5", "#2D2D2D", t));
          var d = t > .5 ? 1 : 0;
          if (d !== dark) { dark = d; root.classList.toggle("hp--dark", !!d); }
        }, { mode: "cross", smooth: .12 });
      }

      /* ============ 3 — LA HOME, DAL VIVO ============ */
      var live = $(".hp-live", root), devices = $(".hp-devices", root), devwrap = $(".hp-devwrap", root);
      var laptop = $(".hp-laptop", root), phone = $(".hp-phone", root), copy3 = $(".hp-live__copy", root);
      var scr = { d: $(".hp-screen--d", root), m: $(".hp-screen--m", root) };
      var stack = { d: $(".hp-screen--d .hp-stack", root), m: $(".hp-screen--m .hp-stack", root) };
      var stImg = { d: {}, m: {} };
      ["d", "m"].forEach(function (v) { $$(".hp-state", scr[v]).forEach(function (im) { stImg[v][im.getAttribute("data-state")] = im; }); });
      var idxBtns = $$(".hp-index button", root), chipT = $(".hp-chip__t", root), meter3 = $(".hp-meter3", root);
      var stChips = { menu: $('.hp-states [data-s="menu"]', root), card: $('.hp-states [data-s="card"]', root) };
      var statesEl = $(".hp-states", root), gridBtn = $(".hp-gridbtn", root), devBtns = $$(".hp-dev [role=radio]", root);
      var K = { d: 1, m: 1 }, active = -1, p3 = 0, hydrated = false, stTop = null;
      function placeStates() { if (stTop) statesEl.style.top = stTop[devices.classList.contains("is-desk") ? "d" : "m"].toFixed(0) + "px"; }

      function hydrate() {
        if (hydrated) return; hydrated = true;
        $$("[data-src]", live).forEach(function (im) {
          im.src = im.getAttribute("data-src"); im.removeAttribute("data-src");
          if (im.decode) im.decode().then(function () { /* pronto */ }, function () { /* ignore */ });
        });
      }
      ctx.inView(live, hydrate, null, { threshold: 0, margin: "120% 0px 120% 0px" });

      function layoutLive() {
        var stick = live.querySelector(".mod-stick"), sr = stick.getBoundingClientRect();
        if (!sr.width || !sr.height) return false;
        var bp = ctx.bp();
        var cs = getComputedStyle(stick), padT = parseFloat(cs.paddingTop), padB = parseFloat(cs.paddingBottom);
        var colW = devwrap.clientWidth, H = stick.clientHeight - padT - padB;
        statesEl.style.top = ""; stTop = null;
        if (live.classList.contains("is-static") && bp !== "mobile") {
          devices.style.width = Math.min(colW, 900) + "px";
        } else if (bp === "desktop") {
          devices.style.width = colW + "px";
          var a = .84 * 540 / 721, h1 = devwrap.offsetHeight, b = h1 - a * colW;
          var W = Math.min(colW, 900, (H - 10 - b) / a);
          devices.style.width = Math.max(320, W).toFixed(0) + "px";
          laptop.style.width = ""; phone.style.width = "";
        } else if (bp === "tablet") {
          var availH = H - copy3.offsetHeight - 24;
          devices.style.width = colW + "px";
          var a2 = .84 * 540 / 721, h2 = devwrap.offsetHeight, b2 = h2 - a2 * colW;
          devices.style.width = Math.max(300, Math.min(colW, (availH - b2) / a2)).toFixed(0) + "px";
          laptop.style.width = ""; phone.style.width = "";
        } else {
          devices.style.width = "";
          var avail = devwrap.clientHeight - 48;
          var sw = Math.min(240, (avail - 16) * 330 / 665, colW * .7);
          phone.style.width = (sw + 16).toFixed(0) + "px";
          laptop.style.width = Math.min(colW, 420) + "px";
          stTop = { m: sw * 665 / 330 + 16 + 14, d: laptop.offsetHeight + 14 };
          placeStates();
        }
        K.d = scr.d.clientWidth / PAGE.d.w; K.m = scr.m.clientWidth / PAGE.m.w;
        ["d", "m"].forEach(function (v) {
          var P = PAGE[v], k = K[v];
          Object.keys(P.states).forEach(function (s) {
            var im = stImg[v][s]; if (!im) return;
            im.style.top = (P.states[s][0] * k).toFixed(2) + "px"; im.style.height = (P.states[s][1] * k).toFixed(2) + "px";
          });
        });
      }
      function where(p) {
        var k, local, u, dw;
        if (p < .12) { k = 0; dw = R(p, 0, .07); u = R(p, .07, .12); local = p / .12; }
        else {
          var i = Math.min(6, Math.floor((p - .12) / SEG)); k = 1 + i; local = clamp((p - .12 - i * SEG) / SEG, 0, 1);
          dw = R(local, 0, .4); u = k < 7 ? R(local, .4, 1) : R(local, .4, .8);
        }
        return { k: k, u: u, dw: dw, inDwell: k === 0 ? p < .07 : local < .4 };
      }
      function setActive(i) {
        if (i === active) return;
        active = i;
        idxBtns.forEach(function (b, j) { var on = j === i; b.classList.toggle("is-on", on); if (on) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
        // il nome della sezione resta il suo; in inglese è marcato come italiano per i lettori di schermo
        if (en) chipT.innerHTML = ctx.pad2(i + 1) + ' / 08 · <span lang="it">' + ctx.esc(STOPS[i]) + "</span>";
        else chipT.textContent = ctx.pad2(i + 1) + " / 08 · " + STOPS[i];
        meter3.textContent = tl("SEZIONE ", "SECTION ") + ctx.pad2(i + 1) + " / 08";
        devices.setAttribute("aria-label", tl("Home di Hotel La Pergola, sezione " + STOPS[i] + (i >= 6 ? " (desktop); su mobile, la parte finale della home" : ", desktop e mobile"),
          "Hotel La Pergola home page, " + stopQ(ctx, i) + " section" + (i >= 6 ? " (desktop); on mobile, the final part of the home page" : ", desktop and mobile")));
      }
      function setLive(p, info) {
        p3 = p;
        if (info && info.isStatic) { setActive(active < 0 ? 0 : active); return; }
        var w = where(p), k = w.k, e = eio(w.u);
        ["d", "m"].forEach(function (v) {
          var P = PAGE[v], next = k < 7 ? P.T[k + 1] : P.end;
          var Y = clamp(lerp(P.T[k], next, e), 0, P.h - P.vh);
          stack[v].style.transform = "translate3d(0," + (-Y * K[v]).toFixed(2) + "px,0)";
        });
        var menu = R(p, .015, .025) * (1 - R(p, .05, .06));
        var card = k === 2 && w.inDwell ? R(w.dw, 0, .3) * (1 - R(w.dw, .8, 1)) : 0;
        var allo = k < 3 ? 1 : (k === 3 && w.inDwell ? 1 - R(w.dw, .3, .7) : 0);
        op(stImg.d.menu, menu); op(stImg.m.menu, menu);
        op(stImg.d.card, card); op(stImg.m.card, card);
        op(stImg.d.alloggio, allo);
        stChips.menu.classList.toggle("is-on", menu > .5);
        stChips.card.classList.toggle("is-on", card > .5);
        setActive(Math.min(7, w.u > .5 && k < 7 ? k + 1 : k));
      }
      ctx.scrub(live, setLive, { layout: layoutLive, smooth: .12, "static": 0 });

      function stopP(i) { return i === 0 ? 0 : .12 + (i - 1) * SEG + SEG * .04; }
      function goStop(i) {
        i = clamp(i, 0, 7);
        if (reduce || live.classList.contains("is-static")) {
          ["d", "m"].forEach(function (v) { scr[v].scrollTop = PAGE[v].T[i] * K[v]; });
          active = -1; setActive(i); return;
        }
        var sc = ctx.scroller, top = live.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop;
        sc.scrollTo({ top: top + stopP(i) * (live.offsetHeight - sc.clientHeight), behavior: "smooth" });
      }
      idxBtns.forEach(function (b) { ctx.on(b, "click", function () { goStop(+b.getAttribute("data-stop")); }); });
      $$(".hp-chip__b", root).forEach(function (b) { ctx.on(b, "click", function () { goStop(Math.max(0, active) + (+b.getAttribute("data-dir"))); }); });
      $$("[data-keys].hp-index, [data-keys].hp-chip", root).forEach(function (el) {
        ctx.on(el, "keydown", function (e) {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault(); goStop(Math.max(0, active) + (e.key === "ArrowRight" ? 1 : -1));
        });
      });
      ctx.on(gridBtn, "click", function () {
        var on = gridBtn.getAttribute("aria-pressed") !== "true";
        gridBtn.setAttribute("aria-pressed", String(on)); live.classList.toggle("is-grid", on);
      });
      function setDev(v, focus) {
        devBtns.forEach(function (b) { var on = b.getAttribute("data-dev") === v; b.setAttribute("aria-checked", String(on)); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
        devices.classList.toggle("is-desk", v === "d");
        placeStates();
      }
      devBtns.forEach(function (b, i) {
        ctx.on(b, "click", function () { setDev(b.getAttribute("data-dev")); });
        ctx.on(b, "keydown", function (e) {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault(); e.stopPropagation(); setDev(devBtns[i ? 0 : 1].getAttribute("data-dev"), true);
        });
      });
      setActive(0);
      if (reduce) hydrate();
      void p1; void p3;
    }
  });
})();
