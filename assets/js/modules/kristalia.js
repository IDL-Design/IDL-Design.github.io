/* =========================================================================
   Modulo KRISTALIA — "Impilabile".
   02 La copertina: quattro sedie si impilano; la seconda pila, rossa, è la prima
      ruotata di 180° attorno al centro della copertina; poi la copertina com'è stampata.
      Animazione realizzata per il portfolio a partire dalle tavole.
   03 Il testo sopra l'immagine: le aperture LP, MEM, PULP ricostruite a strati.
   04 Il catalogo, pagina per pagina: una pila di pagine da sfogliare.
   Dati e immagini: assets/projects/kristalia/module/ (tools/modules/kristalia.py).
   Ogni movimento segue la diagonale delle sedie impilate: u = (0.8269, 0.5623), 34,2°.
   ========================================================================= */
(function () {
  "use strict";
  var $ = function (s, r) { return r.querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call(r.querySelectorAll(s)); };
  var U = [0.8269, 0.5623];
  var PIV = [365, 456.5];                 // centre della copertina = centro della simmetria (spazio copertina)
  var BC = [448, 323.5], RC = [282, 589.5]; // centri della pila nera e di quella rossa
  var PRODS = [
    { key: "LP", credit: "Designed by LucidiPevere, 2017", folio: "06" },
    { key: "MEM", credit: "Designed by Christophe Pillet, 2012", folio: "09" },
    { key: "PULP", credit: "Designed by Christophe Pillet, 2017", folio: "12" }
  ];
  /* 02: finestre di caduta (la sedia 3, in basso, è già a terra: è "una sedia") */
  var WIN = [[.18, .27], [.11, .20], [.04, .13]];          // sedie 0, 1, 2
  /* i testi visibili sono coppie [italiano, inglese], risolte con ctx.t al momento di disegnare */
  var STEPS1 = [[["Una sedia", "One chair"], .02], [["Quattro, impilate", "Four, stacked"], .30], [["Ruotate di 180°", "Rotated 180°"], .76], [["La copertina", "The cover"], 1]];
  /* 03 */
  var STEPS2 = [[["Il bianco", "White space"], .06], [["L'immagine", "The image"], .24], [["Il testo, sopra", "The text, on top"], .44], [["LP · MEM · PULP", "LP · MEM · PULP"], .53]];
  var PROD_P = [.53, .74, .97];            // stato completo di ogni apertura (anche per "riduci animazioni")
  var TR = [[.54, .68], [.76, .90]];      // LP → MEM, MEM → PULP
  /* 04 */
  var TABS = ["Copertina", "LP", "MEM", "PULP"];
  var TAB_LABEL = [["Copertina", "Cover"], "LP", "MEM", "PULP"];
  var SPREADS = [
    { f: ["cover", "back"], cap: ["Copertina e retro", "Front and back cover"], alt: ["Copertina e retro del catalogo Kristalia", "Front and back cover of the Kristalia catalogue"], tab: 0 },
    { f: ["page-06", "page-07"], cap: ["LP · pagine 6–7", "LP · pages 6–7"], alt: ["Doppia pagina 6–7: apertura LP, titolo sottolineato e testo descrittivo sovrapposto alla foto della sedia nera; a destra foto delle sedie, colonna dei colori e caratteristiche tecniche", "Spread, pages 6–7: LP opening page, underlined title and descriptive text overlaid on the photo of the black chair; on the right, photos of the chairs, a column of colours and technical specifications"], tab: 1 },
    { f: ["page-08", "page-09"], cap: ["LP, MEM · pagine 8–9", "LP, MEM · pages 8–9"], alt: ["Doppia pagina 8–9: foto d'ambiente di LP su una terrazza; apertura MEM con testo descrittivo sovrapposto alla foto della sedia bianca", "Spread, pages 8–9: lifestyle photo of LP on a terrace; MEM opening page with descriptive text overlaid on the photo of the white chair"], tab: 2 },
    { f: ["page-10", "page-11"], cap: ["MEM · pagine 10–11", "MEM · pages 10–11"], alt: ["Doppia pagina 10–11: colori, foto e caratteristiche tecniche di MEM; foto d'ambiente in giardino", "Spread, pages 10–11: MEM colours, photos and technical specifications; lifestyle photo in a garden"], tab: 2 },
    { f: ["page-12", "page-13"], cap: ["PULP · pagine 12–13", "PULP · pages 12–13"], alt: ["Doppia pagina 12–13: apertura PULP con testo descrittivo sovrapposto alla foto della sedia nera; foto, colori e caratteristiche tecniche di PULP", "Spread, pages 12–13: PULP opening page with descriptive text overlaid on the photo of the black chair; PULP photos, colours and technical specifications"], tab: 3 }
  ];
  var SINGLES = [{ f: ["cover"], cap: ["Copertina", "Cover"], alt: ["Copertina del catalogo Kristalia", "Cover of the Kristalia catalogue"], tab: 0 }];
  [[6, "LP", "apertura LP, titolo sottolineato e testo descrittivo sovrapposto alla foto della sedia nera", "LP opening page, underlined title and descriptive text overlaid on the photo of the black chair"],
   [7, "LP", "foto delle sedie LP, colonna dei colori e caratteristiche tecniche", "photos of the LP chairs, a column of colours and technical specifications"],
   [8, "LP", "foto d'ambiente di LP su una terrazza", "lifestyle photo of LP on a terrace"],
   [9, "MEM", "apertura MEM, titolo sottolineato e testo descrittivo sovrapposto alla foto della sedia bianca", "MEM opening page, underlined title and descriptive text overlaid on the photo of the white chair"],
   [10, "MEM", "colori, foto e caratteristiche tecniche di MEM", "MEM colours, photos and technical specifications"],
   [11, "MEM", "foto d'ambiente di MEM in giardino", "lifestyle photo of MEM in a garden"],
   [12, "PULP", "apertura PULP, titolo sottolineato e testo descrittivo sovrapposto alla foto della sedia nera", "PULP opening page, underlined title and descriptive text overlaid on the photo of the black chair"],
   [13, "PULP", "foto, colori e caratteristiche tecniche di PULP", "PULP photos, colours and technical specifications"]].forEach(function (q) {
    SINGLES.push({ f: ["page-" + ("0" + q[0]).slice(-2)], cap: [q[1] + " · pagina " + q[0], q[1] + " · page " + q[0]], alt: ["Pagina " + q[0] + ": " + q[2], "Page " + q[0] + ": " + q[3]], tab: TABS.indexOf(q[1]) });
  });
  SINGLES.push({ f: ["back"], cap: ["Retro", "Back cover"], alt: ["Retro del catalogo Kristalia", "Back cover of the Kristalia catalogue"], tab: 0 });
  /* una coppia [italiano, inglese] nella lingua del sito */
  function L2(ctx, v) { return Array.isArray(v) ? ctx.t(v[0], v[1]) : v; }
  var TAB_CARD = { spread: [0, 1, 2, 4], single: [0, 1, 4, 7] };

  function f1(v) { return (Math.round(v * 10) / 10).toString(); }
  function f2(v) { return (Math.round(v * 100) / 100).toString(); }
  function box(b) { return "left:" + b[0] + "px;top:" + b[1] + "px;width:" + (b[2] - b[0]) + "px;height:" + (b[3] - b[1]) + "px"; }
  function wireSvg(K, cls, rest, vb) {
    var h = '<svg class="' + cls + '" viewBox="' + (vb || "494 561 731 914") + '" aria-hidden="true" focusable="false">';
    var k;
    for (k = 0; k < 4; k++) {
      h += '<g class="kr-wb" data-k="' + k + '"' + (rest ? ' transform="translate(' + f2((k - 3) * K.d[0]) + " " + f2((k - 3) * K.d[1]) + ')"' : "") + '><path d="' + K.body + '"/></g>';
    }
    for (k = 1; k >= 0; k--) {
      h += '<g class="kr-wa" data-k="' + k + '"' + (rest ? ' transform="translate(' + f2(k * K.d[0]) + " " + f2(k * K.d[1]) + ')"' : "") + '><path d="' + K.arm + '"/></g>';
    }
    return h + "</svg>";
  }

  IDL.register("kristalia", {
    deps: ["assets/projects/kristalia/module/data.js"],

    html: function (ctx) {
      var K = window.KRISTALIA, H = ctx.H, A = ctx.asset, esc = ctx.esc, escA = ctx.escA, t = ctx.t;
      if (!K) return "";
      var bl = K.black, rd = K.red, wd = K.word, ct = K.cat;
      var NOTE = t("Animazione realizzata per questo portfolio a partire dalle tavole del progetto.", "Animation built for this portfolio from the project plates.");
      function steps(list) {
        return '<ol class="mod-steps kr-steps">' + list.map(function (s, i) {
          return '<li><button type="button" class="kr-step" data-i="' + i + '" data-p="' + s[1] + '">' + esc(L2(ctx, s[0])) + "</button></li>";
        }).join("") + "</ol>";
      }
      /* ---- 02 La copertina ---- */
      var cov = '<div class="mod-pin kr-cov" data-scene style="--len:280;--len-m:220"><div class="mod-stick kr-stick">' +
        '<div class="mod-head kr-head"><h3 class="cs-h">' + H(t("La copertina", "The cover")) + "</h3>" +
          '<p class="mod-lede">' + t("Quattro sedie, una sull'altra. Una seconda pila, identica e ruotata di 180° attorno al centro della copertina, <em>è rossa</em>.", "Four chairs, one on top of the other. A second stack, identical and rotated 180° around the centre of the cover, <em>is red</em>.") + "</p>" +
          steps(STEPS1) +
          '<p class="mod-sub kr-sub">' + t("Scorri: le sedie si impilano una alla volta, poi la pila gira attorno al centro.", "Scroll: the chairs stack up one at a time, then the stack turns around the centre.") + "</p>" +
          '<p class="mod-note kr-anote">' + NOTE + "</p>" +
          '<figure class="kr-mini" aria-hidden="true">' + wireSvg(K, "kr-mini__svg", true, "820 730 240 310") + '<figcaption class="mono">' + t("Quattro, impilate", "Four, stacked") + "</figcaption></figure>" +
        "</div>" +
        '<div class="kr-stage kr-cstage" role="img" aria-label="' + escA(t("Ricostruzione animata della copertina: due pile di quattro sedie, una nera e una rossa, simmetriche rispetto al centro; in alto il marchio KRISTALIA®, in basso «Catalogo 2019/2020».", "Animated reconstruction of the cover: two stacks of four chairs, one black and one red, symmetrical about the centre; at the top the KRISTALIA® wordmark, at the bottom “Catalogo 2019/2020”.")) + '">' +
          '<div class="kr-space kr-cspace">' +
            '<div class="kr-cover"></div>' +
            '<svg class="kr-guide" viewBox="0 0 731 914" aria-hidden="true"><rect x="0.5" y="0.5" width="730" height="913"/></svg>' +
            wireSvg(K, "kr-wire", false) +
            '<img class="kr-black" src="' + A("chairs-black.webp") + '" alt="" style="left:' + bl[0] + "px;top:" + bl[1] + "px;width:" + bl[2] + "px;height:" + bl[3] + 'px" decoding="async">' +
            '<div class="kr-copy">' +
              '<img class="kr-red" src="' + A("chairs-red.webp") + '" alt="" style="left:' + rd[0] + "px;top:" + rd[1] + "px;width:" + rd[2] + "px;height:" + rd[3] + "px;transform-origin:" + (PIV[0] - rd[0]) + "px " + (PIV[1] - rd[1]) + 'px" decoding="async">' +
              '<img class="kr-cblack" src="' + A("chairs-black.webp") + '" alt="" style="left:' + bl[0] + "px;top:" + bl[1] + "px;width:" + bl[2] + "px;height:" + bl[3] + 'px" decoding="async">' +
            "</div>" +
            '<svg class="kr-over" viewBox="0 0 731 914" aria-hidden="true"><path class="kr-arc"/><path class="kr-arrow"/><path class="kr-cross"/></svg>' +
            '<img class="kr-word" src="' + A("wordmark.svg") + '" alt="" style="left:' + wd[0] + "px;top:" + wd[1] + "px;width:" + wd[2] + "px;height:" + wd[3] + 'px">' +
            '<img class="kr-catl" src="' + A("catalogo.svg") + '" alt="" style="left:' + ct[0] + "px;top:" + ct[1] + "px;width:" + ct[2] + "px;height:" + ct[3] + 'px">' +
          "</div>" +
          '<span class="kr-tag kr-tag--c mono" aria-hidden="true">' + t("Centro", "Centre") + "</span>" +
          '<span class="kr-tag kr-tag--a mono" aria-hidden="true">180°</span>' +
        "</div>" +
        '<span class="mod-hint" aria-hidden="true">' + t("Scorri per impilare ↓", "Scroll to stack ↓") + '</span><span class="mod-meter kr-meter1" aria-hidden="true">' + t("Sedie", "Chairs") + " 01/04</span>" +
      "</div></div>";

      /* ---- 03 Il testo sopra l'immagine ---- */
      var prods = PRODS.map(function (P, i) {
        var o = K.openers[P.key], t = o.title;
        return '<div class="kr-prod" data-i="' + i + '">' +
          '<img class="kr-ph" src="' + A("op-" + P.key + "-photo.webp") + '" alt="" style="' + box(o.photo) + '" loading="lazy" decoding="async">' +
          '<div class="kr-band"><img class="kr-tt" src="' + A("op-" + P.key + "-title.svg") + '" alt="" style="left:' + t[0] + "px;top:" + (t[1] - 18) + "px;width:" + (t[2] - t[0]) + "px;height:" + (t[3] - t[1]) + 'px"></div>' +
          '<img class="kr-sh" src="' + A("op-" + P.key + "-shadow.webp") + '" alt="" style="' + box(o.shadow) + '" loading="lazy" decoding="async">' +
          '<img class="kr-tx" src="' + A("op-" + P.key + "-text.webp") + '" alt="" style="' + box(o.layer) + '" loading="lazy" decoding="async">' +
          '<img class="kr-cr" src="' + A("op-" + P.key + "-credit.svg") + '" alt="" style="' + box(o.credit) + '">' +
          '<img class="kr-fo" src="' + A("op-" + P.key + "-folio.svg") + '" alt="" style="' + box(o.folio) + '">' +
        "</div>";
      }).join("");
      var txt = '<div class="mod-pin kr-txt" data-scene style="--len:260;--len-m:200"><div class="mod-stick kr-stick">' +
        '<div class="mod-head kr-head"><h3 class="cs-h">' + H(t("Il testo sopra l'immagine", "Text over the image")) + "</h3>" +
          '<p class="mod-lede">' + t("Come le sedie impilate, <em>il testo si sovrappone</em> all'immagine senza disturbarla.", "Like the stacked chairs, <em>the text overlaps</em> the image without disturbing it.") + "</p>" +
          '<p class="mod-sub kr-sub">' + t("Spazio al bianco, immagini e testi in equilibrio nelle aperture di LP, MEM e PULP.", "Room for white space, with images and text in balance on the LP, MEM and PULP opening pages.") + "</p>" +
          steps(STEPS2) +
          '<p class="mod-note kr-anote">' + NOTE + "</p>" +
          '<div class="kr-chips" role="group" aria-label="' + escA(t("Aperture di prodotto", "Product opening pages")) + '">' +
            PRODS.map(function (P, i) {
              return '<button type="button" class="kr-chip" data-i="' + i + '" aria-pressed="' + (i === 0) + '"><b>' + P.key + '</b> <span class="kr-chip__cr">' + t("Sedia:", "Chair:") + ' <span lang="en">' + esc(P.credit) + "</span></span></button>";
            }).join("") +
            '<button type="button" class="kr-gridbtn" aria-pressed="true" aria-label="' + escA(t("Griglia della pagina", "Page grid")) + '"><i aria-hidden="true"></i>' + t("Griglia", "Grid") + "</button>" +
          "</div>" +
        "</div>" +
        '<div class="kr-stage kr-pstage" role="img" aria-label="' + escA(t("Aperture di prodotto LP, MEM e PULP: il testo descrittivo si sovrappone alla foto della sedia.", "LP, MEM and PULP opening pages: the descriptive text overlaps the photo of the chair.")) + '">' +
          '<div class="kr-space kr-page">' + prods +
            '<svg class="kr-grid" viewBox="0 0 548 685" aria-hidden="true">' +
              '<defs><pattern id="krHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-34.2)"><rect width="2" height="6" fill="#B0413E"/></pattern></defs>' +
              '<rect class="kr-g-hatch"/><rect class="kr-g-ov"/>' +
              '<path class="kr-g kr-g-m" pathLength="1"/><path class="kr-g kr-g-p" pathLength="1"/><path class="kr-g kr-g-t"/>' +
            "</svg>" +
          "</div>" +
          '<span class="kr-lab" data-l="0"><span class="mono">' + t("Bianco", "White space") + "</span></span>" +
          '<span class="kr-lab kr-lab--br" data-l="1"><span class="mono">' + t("Immagine", "Image") + "</span></span>" +
          '<span class="kr-lab kr-lab--tl" data-l="2"><span class="mono">' + t("Testo", "Text") + "</span></span>" +
          '<span class="kr-lab kr-lab--bl" data-l="3"><span class="mono">' + t("Sovrapposizione", "Overlap") + "</span></span>" +
        "</div>" +
        '<span class="mod-meter kr-meter2" aria-hidden="true">LP · 06</span>' +
      "</div></div>";

      /* ---- 04 Il catalogo, pagina per pagina ---- */
      var sw = { LP: K.swatches.LP, MEM: K.swatches.MEM, PULP: K.swatches.PULP };
      var tabs = TABS.map(function (t, i) {
        var dots = (sw[t] || []).map(function (c, j) { return '<i class="kr-dot' + (j === 0 ? " kr-dot--ring" : "") + '" style="background:' + c + '"></i>'; }).join("");
        return '<button type="button" role="tab" class="kr-tab" id="krTab' + i + '" data-t="' + i + '" aria-controls="krPile" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : "") + ">" +
          esc(L2(ctx, TAB_LABEL[i])) + (dots ? '<span class="kr-dots" aria-hidden="true">' + dots + "</span>" : "") + "</button>";
      }).join("");
      var cat = '<div class="mod-free kr-pages" data-scene>' +
        '<div class="mod-head"><h3 class="cs-h">' + H(t("Il catalogo, pagina per pagina", "The catalogue, page by page")) + "</h3>" +
          '<p class="mod-lede kr-lede3">' + t("Prodotti diversi, <em>con le loro caratteristiche tecniche</em> e una breve descrizione.", "Different products, <em>with their technical specifications</em> and a short description.") + "</p>" +
          '<p class="mod-sub">' + (ctx.finePointer ? t("Trascina la pagina in cima alla pila, usa le frecce o scegli una sezione.", "Drag the top page of the stack, use the arrows or choose a section.") : t("Sfoglia con il dito o scegli una sezione.", "Swipe through the pages or choose a section.")) + "</p></div>" +
        '<div class="kr-tabs" role="tablist" aria-label="' + escA(t("Sezioni del catalogo", "Catalogue sections")) + '" data-keys>' + tabs + "</div>" +
        '<div class="kr-pilewrap"><div class="kr-pile" id="krPile" role="tabpanel" aria-roledescription="' + escA(t("pila di pagine", "stack of pages")) + '" aria-label="' + escA(t("Pagine del catalogo", "Catalogue pages")) + '" tabindex="0" data-keys></div></div>' +
        '<div class="kr-caprow"><span class="kr-cap mono" aria-live="off"></span>' +
          '<span class="kr-nav"><button type="button" class="kr-prev" aria-label="' + escA(t("Pagina precedente", "Previous page")) + '">←</button><button type="button" class="kr-next" aria-label="' + escA(t("Pagina successiva", "Next page")) + '">→</button></span>' +
          '<span class="kr-count mono" aria-hidden="true"></span></div>' +
        '<p class="mod-note kr-note">' + t("Pagine originali del progetto, ritagliate dalle tavole.", "Original pages from the project, cropped from the plates.") + "</p>" +
      "</div>";

      return '<section class="kr" aria-label="' + escA(t("Kristalia: la copertina, il testo sopra l'immagine, il catalogo", "Kristalia: the cover, text over the image, the catalogue")) + '">' + cov + txt + cat + "</section>";
    },

    init: function (root, ctx) {
      var K = window.KRISTALIA, clamp = ctx.clamp, lerp = ctx.lerp, range = ctx.range;
      var io = ctx.ease.inOut, oc = ctx.ease.out, oq = ctx.ease.outQuart, reduce = ctx.reduce, sc = ctx.scroller;
      if (!K) return;
      if (reduce) {
        root.classList.add("kr--static");
        /* con "riduci animazioni" i passi non portano da nessuna parte: diventano semplici etichette */
        $$(".kr-step", root).forEach(function (b) {
          var s = document.createElement("span"); s.className = "kr-step"; s.textContent = b.textContent;
          b.parentNode.replaceChild(s, b);
        });
      }

      function scrollToP(pin, p) {
        var sr = sc.getBoundingClientRect(), r = pin.getBoundingClientRect();
        var top = r.top - sr.top + sc.scrollTop, span = Math.max(0, r.height - sc.clientHeight);
        var y = Math.round(top + span * p);
        try { sc.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" }); } catch (e) { sc.scrollTop = y; }
      }
      function inner(el) {
        var r = el.getBoundingClientRect(), cs = getComputedStyle(el);
        var pl = parseFloat(cs.paddingLeft), pr = parseFloat(cs.paddingRight), pt = parseFloat(cs.paddingTop), pb = parseFloat(cs.paddingBottom);
        return { w: r.width - pl - pr, h: r.height - pt - pb, pl: pl, pt: pt, W: r.width, H: r.height };
      }

      /* =========================== 02 · LA COPERTINA =========================== */
      (function () {
        var pin = $(".kr-cov", root), stage = $(".kr-cstage", pin), space = $(".kr-cspace", pin);
        var cover = $(".kr-cover", pin), guide = $(".kr-guide", pin), wire = $(".kr-wire", pin), black = $(".kr-black", pin);
        var copy = $(".kr-copy", pin), cblack = $(".kr-cblack", pin), word = $(".kr-word", pin), catl = $(".kr-catl", pin);
        var over = $(".kr-over", pin), arc = $(".kr-arc", pin), arrow = $(".kr-arrow", pin), cross = $(".kr-cross", pin);
        var tagC = $(".kr-tag--c", pin), tagA = $(".kr-tag--a", pin);
        var bodies = $$(".kr-wire .kr-wb", pin), arms = $$(".kr-wire .kr-wa", pin);   // arms: [k=1, k=0]
        var steps = $$(".kr-steps li", pin), meter = $(".kr-meter1", pin), hint = $(".mod-hint", pin);
        var G = { s: 1, cx: 0, cy: 0, zb: 1.3, drop: [600, 600, 600] }, last = { s: -1, m: "" };
        var R = Math.hypot(BC[0] - PIV[0], BC[1] - PIV[1]), A0 = Math.atan2(BC[1] - PIV[1], BC[0] - PIV[0]);
        var armOf = function (k) { return arms[1 - k]; };
        function layout() {
          var b = inner(stage); if (b.w < 40 || b.h < 40) return false;
          G.s = Math.min(b.w / 731, b.h / 914); G.cx = b.pl + b.w / 2; G.cy = b.pt + b.h / 2;
          var bp = ctx.bp(), zb = bp === "mobile" ? 1.6 : (bp === "tablet" ? 1.4 : 1.3);
          G.zb = Math.max(1, Math.min(zb, 1.12 / G.s));   // la sua immagine mai oltre ~1,1 px per pixel
          var Sb = G.s * G.zb;
          for (var k = 0; k < 3; k++) {                   // dal bordo alto dello stage fino all'appoggio
            var top = 206.9 + (k - 3) * K.d[1];
            G.drop[k] = (G.cy + (top - BC[1]) * Sb + 40) / Sb;
          }
        }
        function dropY(u, D) {
          if (u <= 0) return -D;
          if (u < .82) { var t = u / .82; return -D * (1 - t * t); }
          var v = (u - .82) / .18; return -7 * Math.sin(Math.PI * v) * (1 - v);
        }
        function setCover(p, info) {
          var st = !!(info && info.isStatic);
          /* camera: dalla pila (zoom) alla copertina intera */
          var e = io(range(p, .38, .50)), fx = lerp(BC[0], PIV[0], e), fy = lerp(BC[1], PIV[1], e);
          var S = G.s * lerp(G.zb, 1, e), tx = G.cx - fx * S, ty = G.cy - fy * S;
          space.style.transform = "translate(" + f2(tx) + "px," + f2(ty) + "px) scale(" + S.toFixed(4) + ")";
          /* le sedie cadono una alla volta (la 3 è già a terra) */
          var landed = 1;
          for (var k = 0; k < 3; k++) {
            var u = range(p, WIN[k][0], WIN[k][1]), y = dropY(u, G.drop[k]);
            if (u >= .82) landed++;
            var col = u > .82 && u < 1 ? "var(--m-accent)" : "";
            var g = bodies[k];
            g.setAttribute("transform", "translate(" + f2((k - 3) * K.d[0]) + " " + f2((k - 3) * K.d[1] + y) + ")");
            g.style.opacity = String(range(u, 0, .18)); g.style.color = col;
            var a = armOf(k);
            if (a) { a.setAttribute("transform", "translate(" + f2(k * K.d[0]) + " " + f2(k * K.d[1] + y) + ")"); a.style.opacity = String(range(u, 0, .18)); a.style.color = col; }
          }
          bodies[3].setAttribute("transform", "translate(0 0)");
          /* solidità: la sua immagine sale dal pavimento, il filo sparisce */
          black.style.clipPath = "inset(" + f2((1 - oc(range(p, .34, .43))) * 100) + "% 0 0 0)";
          wire.style.opacity = String(1 - range(p, .40, .46));
          guide.style.opacity = String(range(p, .38, .46) * (1 - range(p, .79, .85)));
          /* la copia si solleva, ruota di 180° attorno al centro, diventa rossa, si posa */
          var lift = range(p, .44, .48), land = range(p, .72, .76), rot = io(range(p, .48, .72));
          copy.style.opacity = p >= .44 ? "1" : "0";
          copy.style.transform = "rotate(" + f2(rot * 180) + "deg) scale(" + (1 + .015 * lift * (1 - land)).toFixed(4) + ")";
          cblack.style.opacity = String(1 - range(p, .53, .66));
          /* centro, arco, etichette */
          var pv = st ? 1 : range(p, .40, .48) * (1 - range(p, .79, .85));
          var at = st ? 1 : rot;
          over.style.opacity = String(pv);
          var h = 9 / S;
          cross.setAttribute("d", "M" + f1(PIV[0] - h) + "," + PIV[1] + "H" + f1(PIV[0] + h) + "M" + PIV[0] + "," + f1(PIV[1] - h) + "V" + f1(PIV[1] + h));
          if (at > .004) {
            var an = A0 + Math.PI * Math.min(at, .9999), ex = PIV[0] + R * Math.cos(an), ey = PIV[1] + R * Math.sin(an);
            arc.setAttribute("d", "M" + f1(BC[0]) + "," + f1(BC[1]) + "A" + f1(R) + "," + f1(R) + " 0 0 1 " + f2(ex) + "," + f2(ey));
            var L = 8 / S, tX = -Math.sin(an), tY = Math.cos(an), nX = Math.cos(an), nY = Math.sin(an);
            arrow.setAttribute("d", "M" + f2(ex - L * tX + .6 * L * nX) + "," + f2(ey - L * tY + .6 * L * nY) + "L" + f2(ex) + "," + f2(ey) + "L" + f2(ex - L * tX - .6 * L * nX) + "," + f2(ey - L * tY - .6 * L * nY));
          } else { arc.setAttribute("d", ""); arrow.setAttribute("d", ""); }
          var o = Math.max(12, 26 * S);
          tagC.style.transform = "translate(" + f1(tx + PIV[0] * S - o) + "px," + f1(ty + PIV[1] * S - o) + "px) translate(-100%,-100%)";
          tagC.style.opacity = String(pv);
          var am = A0 + Math.PI * .5;                                  // a metà dell'arco, fuori
          tagA.style.transform = "translate(" + f1(tx + (PIV[0] + (R + 14) * Math.cos(am)) * S) + "px," + f1(ty + (PIV[1] + (R + 14) * Math.sin(am)) * S) + "px)";
          tagA.style.opacity = String(st ? 1 : range(p, .70, .76) * (1 - range(p, .79, .85)));
          /* la copertina cresce dal centro, poi il marchio e la riga */
          var c = 50 * (1 - oc(range(p, .79, .88)));
          cover.style.clipPath = "inset(" + f2(c) + "%)";
          word.style.clipPath = "inset(0 " + f2((1 - oc(range(p, .85, .91))) * 100) + "% 0 0)";
          var ct = range(p, .89, .94);
          catl.style.opacity = String(ct); catl.style.transform = "translateY(" + f2((1 - oc(ct)) * 14) + "px)";
          /* passi, contatore, invito */
          var s = p < .13 ? 0 : (p < .48 ? 1 : (p < .79 ? 2 : 3));
          if (s !== last.s) { last.s = s; steps.forEach(function (li, i) { li.classList.toggle("is-on", st || i === s); }); }
          var m = p < .44 ? ctx.t("Sedie", "Chairs") + " " + ("0" + landed).slice(-2) + "/04" : (p < .79 ? ("00" + Math.round(rot * 180)).slice(-3) + "°" : ctx.t("Copertina", "Cover"));
          if (m !== last.m) { last.m = m; meter.textContent = m; }
          hint.style.opacity = p > .03 ? "0" : "1";
        }
        ctx.scrub(pin, setCover, { layout: layout });
        $$(".kr-step", pin).forEach(function (b) {
          ctx.on(b, "click", function () { if (!reduce) scrollToP(pin, +b.getAttribute("data-p")); });
        });
      })();

      /* =========================== 03 · IL TESTO SOPRA L'IMMAGINE =========================== */
      (function () {
        var pin = $(".kr-txt", root), stage = $(".kr-pstage", pin), page = $(".kr-page", pin);
        var gM = $(".kr-g-m", pin), gP = $(".kr-g-p", pin), gT = $(".kr-g-t", pin), gH = $(".kr-g-hatch", pin), gO = $(".kr-g-ov", pin);
        var labs = $$(".kr-lab", pin), steps = $$(".kr-steps li", pin), chips = $$(".kr-chip", pin);
        var meter = $(".kr-meter2", pin), gridBtn = $(".kr-gridbtn", pin);
        var L = { s: 1, ox: 0, oy: 0, narrow: false }, last = { cur: -1, st: -1 }, staticSel = null;
        var E = $$(".kr-prod", pin).map(function (r) {
          return { r: r, ph: $(".kr-ph", r), tt: $(".kr-tt", r), sh: $(".kr-sh", r), tx: $(".kr-tx", r), cr: $(".kr-cr", r), fo: $(".kr-fo", r) };
        });
        var GEO = PRODS.map(function (P) {
          var o = K.openers[P.key];
          return { m: o.side === "verso" ? [23, 505] : [43, 524], ph: o.photo, t: o.text };
        });
        function layout() {
          var b = inner(stage); if (b.w < 40 || b.h < 40) return false;
          L.s = Math.min(b.w / 548, b.h / 685, 1.05);
          L.ox = b.pl + (b.w - 548 * L.s) / 2; L.oy = b.pt + (b.h - 685 * L.s) / 2;
          L.narrow = b.W < 400;
          page.style.transform = "translate(" + f1(L.ox) + "px," + f1(L.oy) + "px) scale(" + L.s.toFixed(4) + ")";
        }
        /* stati dei livelli (in unità della pagina) */
        function hidden() { return { ph: [0, 0, 0], tt: [0, 0, 0], tx: [0, 0], sh: [0, 0], ln: 0 }; }
        function full() { return { ph: [1, 0, 0], tt: [1, 0, 0], tx: [1, 0], sh: [0, 0], ln: 1 }; }
        function photoIn(S, u) { var off = 150 * (1 - oq(u)); S.ph = [range(u, 0, .5), U[0] * off, U[1] * off]; }
        function photoOut(S, u) { S.ph = [1 - u, -8 * U[0] * u, -8 * U[1] * u]; }
        function textDrop(S, u) { var y = -36 * (1 - oq(u)); S.tx = [range(u, 0, .35), y]; S.sh = [.22 * range(u, 0, .3) * (1 - range(u, .6, 1)), 10 + .3 * y]; }
        function textLift(S, u) { var y = -24 * oq(u); S.tx = [1 - range(u, .45, 1), y]; S.sh = [.22 * range(u, 0, .4) * (1 - range(u, .6, 1)), 10 + .3 * y]; }
        function apply(e, S, vis) {
          e.r.style.visibility = vis ? "visible" : "hidden";
          if (!vis) return;
          e.ph.style.opacity = String(S.ph[0]); e.ph.style.transform = "translate(" + f2(S.ph[1]) + "px," + f2(S.ph[2]) + "px)";
          e.tt.style.opacity = String(S.tt[0]); e.tt.style.transform = "translateY(" + f2(S.tt[1]) + "px)";
          e.tt.style.clipPath = S.tt[2] > 0 ? "inset(0 " + f2(S.tt[2]) + "% 0 0)" : "none";
          e.tx.style.opacity = String(S.tx[0]); e.tx.style.transform = "translateY(" + f2(S.tx[1]) + "px)";
          e.sh.style.opacity = String(S.sh[0]); e.sh.style.transform = "translate(5px," + f2(S.sh[1]) + "px)";
          e.cr.style.opacity = e.fo.style.opacity = String(S.ln);
        }
        function geoLerp(a, b, t) {
          var A = GEO[a], B = GEO[b], l = function (x, y) { return x.map(function (v, i) { return lerp(v, y[i], t); }); };
          return { m: l(A.m, B.m), ph: l(A.ph, B.ph), t: l(A.t, B.t) };
        }
        function rect(r) { return "M" + f1(r[0]) + "," + f1(r[1]) + "H" + f1(r[2]) + "V" + f1(r[3]) + "H" + f1(r[0]) + "Z"; }
        function setLab(i, x, y, o) {
          var el = labs[i];
          el.style.transform = "translate(" + f1(L.ox + x * L.s) + "px," + f1(L.oy + y * L.s) + "px)";
          el.style.opacity = String((L.narrow && (i === 1 || i === 2)) ? 0 : o);
        }
        function setText(p, info) {
          var st = !!(info && info.isStatic);
          var S = [hidden(), hidden(), hidden()], vis = [false, false, false];
          var cur = 0, g, hatchO = 0, lineO = 0, lv = [0, 0, 0, 0], k;
          if (st && staticSel != null) p = PROD_P[staticSel];
          var draw = range(p, -.05, .08);
          lv[0] = range(p, -.03, .05);
          if (p < TR[0][0]) {                       /* LP si compone */
            vis[0] = true; S[0] = hidden();
            photoIn(S[0], range(p, .10, .26));
            var tw = range(p, .20, .30); S[0].tt = [tw > 0 ? 1 : 0, 0, (1 - oq(tw)) * 100];
            textDrop(S[0], range(p, .28, .42));
            S[0].ln = range(p, .36, .44);
            lineO = range(p, .46, .52); hatchO = .55 * range(p, .40, .44) * (1 - lineO);
            lv[1] = range(p, .16, .24); lv[2] = range(p, .34, .42); lv[3] = range(p, .40, .44);
            g = geoLerp(0, 0, 0);
          } else {
            var ti = p < TR[1][0] ? 0 : 1, a = ti, b = ti + 1, u = range(p, TR[ti][0], TR[ti][1]);
            vis[a] = u < 1; vis[b] = true;
            S[a] = full(); S[b] = hidden();
            textLift(S[a], range(u, 0, .30)); photoOut(S[a], range(u, .10, .42));
            var to = io(range(u, .20, .38)); S[a].tt = [1 - to, 0, 0];   // esce in dissolvenza: mai lettere tagliate a metà
            S[a].ln = 1 - range(u, .55, .67);
            photoIn(S[b], range(u, .24, .68));
            var tn = range(u, .38, .56); S[b].tt = [tn > 0 ? 1 : 0, 0, (1 - oq(tn)) * 100];   // entra con la stessa tendina di LP (sinistra → destra)
            textDrop(S[b], range(u, .55, .90));
            S[b].ln = range(u, .67, .80);
            g = geoLerp(a, b, io(range(u, .40, .60)));
            cur = u < .5 ? a : b;
            if (u < 1) { lineO = 1 - range(u, 0, .12); hatchO = .55 * range(u, .85, .95); }
            else { var hs = TR[ti][1]; lineO = range(p, hs + .01, hs + .05); hatchO = .55 * (1 - lineO); }
            var lo = (1 - range(u, .02, .14)) + range(u, .86, 1);
            lv[1] = lv[2] = lv[3] = clamp(lo, 0, 1);
          }
          if (st) { hatchO = 0; lineO = 1; draw = 1; lv = [1, 1, 1, 1]; }
          for (k = 0; k < 3; k++) apply(E[k], S[k], vis[k]);
          /* griglia */
          gM.setAttribute("d", "M" + f1(g.m[0]) + ",0V685M" + f1(g.m[1]) + ",0V685M0," + f1(g.ph[1]) + "H548M0," + f1(g.ph[3]) + "H548");
          gP.setAttribute("d", rect(g.ph)); gT.setAttribute("d", rect(g.t));
          var dd = draw >= 1 ? "none" : "1 1";
          gM.style.strokeDasharray = gP.style.strokeDasharray = dd;
          gM.style.strokeDashoffset = gP.style.strokeDashoffset = String(1 - draw);
          gT.style.opacity = String(range(draw, .5, 1));
          var ov = [g.ph[0], g.t[1], Math.max(g.ph[0], g.t[2]), g.t[3]];
          [gH, gO].forEach(function (r) { r.setAttribute("x", f1(ov[0])); r.setAttribute("y", f1(ov[1])); r.setAttribute("width", f1(ov[2] - ov[0])); r.setAttribute("height", f1(ov[3] - ov[1])); });
          gH.style.opacity = String(hatchO);
          gO.style.opacity = String(lineO);
          /* etichette, fuori dalla pagina scalata */
          setLab(0, 274, 98, lv[0]);
          setLab(1, g.ph[2], g.ph[1] - 5, lv[1]);
          setLab(2, g.t[0], g.t[3] + 5, lv[2]);
          setLab(3, g.ph[0], g.ph[1] - 4, lv[3]);     // nel bianco sopra la foto, la stanghetta cade sul bordo della sovrapposizione
          /* passi, prodotti, contatore */
          var s = p < .10 ? 0 : (p < .28 ? 1 : (p < .44 ? 2 : 3));
          if (s !== last.st || cur !== last.cur) {
            last.st = s; last.cur = cur;
            steps.forEach(function (li, i) { li.classList.toggle("is-on", st || i === s); });
            chips.forEach(function (c, i) { var on = i === cur; c.classList.toggle("is-on", on); c.setAttribute("aria-pressed", String(on)); });
            meter.textContent = PRODS[cur].key + " · " + PRODS[cur].folio;
          }
        }
        ctx.scrub(pin, setText, { layout: layout, "static": PROD_P[0] });
        $$(".kr-step", pin).forEach(function (b) {
          ctx.on(b, "click", function () { if (!reduce) scrollToP(pin, +b.getAttribute("data-p")); });
        });
        chips.forEach(function (c, i) {
          ctx.on(c, "click", function () {
            if (reduce) { staticSel = i; layout(); setText(PROD_P[i], { isStatic: true }); }
            else scrollToP(pin, PROD_P[i]);
          });
        });
        ctx.on(gridBtn, "click", function () {
          var on = gridBtn.getAttribute("aria-pressed") !== "true";
          gridBtn.setAttribute("aria-pressed", String(on));
          stage.classList.toggle("kr-nogrid", !on);
        });
      })();

      /* =========================== 04 · IL CATALOGO, PAGINA PER PAGINA =========================== */
      (function () {
        var sec = $(".kr-pages", root), pile = $(".kr-pile", sec), wrap = $(".kr-pilewrap", sec);
        var cap = $(".kr-cap", sec), count = $(".kr-count", sec), tabs = $$(".kr-tab", sec);
        var prevB = $(".kr-prev", sec), nextB = $(".kr-next", sec);
        var mode = "", list = [], cards = [], cur = 0, n = 0, W = 0, Hh = 0, STEP = 16, DEPTH = 4;
        var interacted = false, inView = false, entered = !!reduce, timers = [], drag = null;
        function clearTimers() { timers.forEach(clearTimeout); timers = []; }
        function later(ms, fn) { var id = ctx.after(ms, fn); timers.push(id); return id; }
        function slot(i) { return (i - cur + n) % n; }
        function slotT(k) { return "translate(" + f1(k * STEP * U[0]) + "px," + f1(k * STEP * U[1]) + "px)"; }
        function loadCard(c) {
          if (c.loaded) return; c.loaded = true;
          $$("img", c.el).forEach(function (im) { im.src = im.getAttribute("data-src"); });
        }
        function build() {
          var m = ctx.bp() === "mobile" ? "single" : "spread";
          if (m === mode) return false;
          var was = mode;
          mode = m; list = m === "single" ? SINGLES : SPREADS; n = list.length;
          STEP = m === "single" ? 9 : 16;
          if (!was) cur = 0;
          else if (m === "single") cur = [0, 1, 3, 5, 7][cur] || 0;
          else cur = (cur === 0 || cur === 9) ? 0 : Math.floor((cur - 1) / 2) + 1;
          pile.innerHTML = list.map(function (c, i) {
            return '<div class="kr-card' + (c.f.length === 1 ? " kr-card--one" : "") + '" data-i="' + i + '" role="img" aria-label="' + ctx.escA(L2(ctx, c.alt)) + '">' +
              c.f.map(function (f) { return '<img data-src="' + ctx.asset(f + ".webp") + '" alt="" width="548" height="685" draggable="false" decoding="async">'; }).join("") +
              '<span class="kr-veil"></span></div>';
          }).join("");
          cards = $$(".kr-card", pile).map(function (el, i) { return { el: el, i: i, veil: $(".kr-veil", el), loaded: false }; });
          return true;
        }
        function size() {
          var avail = wrap.clientWidth, cs = getComputedStyle(wrap);
          avail -= parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
          var extraX = (DEPTH - 1) * STEP * U[0], extraY = (DEPTH - 1) * STEP * U[1];
          if (mode === "single") { W = Math.min(320, avail - extraX); Hh = W * 685 / 548; }
          else {
            var vh = (window.innerHeight || 800) - 58;
            W = Math.min(1100, avail - extraX, Math.max(420, (vh - 210) * 1.6)); Hh = W * 685 / 1096;
          }
          W = Math.max(200, Math.floor(W)); Hh = Math.round(Hh);
          pile.style.width = W + "px"; pile.style.height = Hh + "px";
          pile.style.marginBottom = Math.ceil(extraY) + "px"; pile.style.marginRight = Math.ceil(extraX) + "px";
        }
        function render(instant, stagger) {
          cards.forEach(function (c) {
            var k = slot(c.i), el = c.el;
            if (k <= 2) loadCard(c);
            el.style.transition = instant ? "none" : "";
            el.style.transitionDelay = (!instant && stagger) ? (Math.min(k, DEPTH) * 40) + "ms" : "";
            el.style.zIndex = String(100 - k);
            el.style.transform = slotT(Math.min(k, DEPTH));
            el.style.opacity = k < DEPTH && entered ? "1" : "0";
            el.setAttribute("aria-hidden", String(k !== 0));
            c.veil.style.opacity = String(Math.min(k, DEPTH) * .025);
          });
          if (instant) void pile.offsetWidth;
          var c0 = list[cur];
          cap.textContent = L2(ctx, c0.cap);
          count.textContent = ("0" + (cur + 1)).slice(-2) + " / " + ("0" + n).slice(-2);
          tabs.forEach(function (t, i) { var on = i === c0.tab; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; });
        }
        function userAct() {
          if (interacted) return; interacted = true; cap.setAttribute("aria-live", "polite");
        }
        function go(target, dir, fly) {
          target = (target + n) % n;
          if (target === cur) { render(false); return; }
          clearTimers();
          cards.forEach(function (c) { c.el.style.transition = "none"; });   // chiude un volo precedente
          void pile.offsetWidth;
          var old = cards[cur], incoming = cards[target];
          if (dir > 0) {
            cur = target;
            render(false, true);
            var fx = fly ? fly[0] : -U[0] * .42 * W, fy = fly ? fly[1] : -U[1] * .42 * W;
            old.el.style.transitionDelay = "0ms";
            old.el.style.zIndex = "200";
            old.el.style.transform = "translate(" + f1(fx) + "px," + f1(fy) + "px) rotate(-2deg)";
            old.el.style.opacity = "0";
            later(reduce ? 0 : 540, function () { render(true); });
          } else {
            incoming.el.style.transition = "none";
            incoming.el.style.zIndex = "200";
            incoming.el.style.transform = "translate(" + f1(-U[0] * .42 * W) + "px," + f1(-U[1] * .42 * W) + "px) rotate(-2deg)";
            incoming.el.style.opacity = "0";
            loadCard(incoming);
            void pile.offsetWidth;
            cur = target;
            render(false, true);
            incoming.el.style.zIndex = "200";
            later(reduce ? 0 : 540, function () { render(true); });
          }
        }
        function next(fly) { go(cur + 1, 1, fly); }
        function prev() { go(cur - 1, -1); }
        function toTab(i) {
          var t = TAB_CARD[mode][i];
          if (t === cur) return;
          go(t, t > cur ? 1 : -1);
        }
        /* pulsanti, schede, tastiera */
        ctx.on(nextB, "click", function () { userAct(); next(); });
        ctx.on(prevB, "click", function () { userAct(); prev(); });
        tabs.forEach(function (t, i) {
          ctx.on(t, "click", function () { userAct(); toTab(i); });
          ctx.on(t, "keydown", function (e) {
            var j = null;
            if (e.key === "ArrowRight") j = (i + 1) % tabs.length; else if (e.key === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
            else if (e.key === "Home") j = 0; else if (e.key === "End") j = tabs.length - 1;
            if (j === null) return;
            e.preventDefault(); e.stopPropagation(); userAct(); toTab(j); tabs[j].focus();
          });
        });
        ctx.on(pile, "keydown", function (e) {
          var k = e.key;
          if (k === "ArrowRight") next(); else if (k === "ArrowLeft") prev();
          else if (k === "Home") go(0, -1); else if (k === "End") go(n - 1, 1);
          else return;
          e.preventDefault(); e.stopPropagation(); userAct();
        });
        /* trascinare / sfogliare con il dito (pan-y lascia lo scroll verticale al browser) */
        ctx.on(pile, "pointerdown", function (e) {
          if (e.button > 0 || !n) return;
          var ce = e.target.closest ? e.target.closest(".kr-card") : null;
          drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), dx: 0, dy: 0, vx: 0, on: false, card: ce ? +ce.getAttribute("data-i") : -1, lt: performance.now(), lx: e.clientX };
        });
        ctx.on(pile, "pointermove", function (e) {
          if (!drag || e.pointerId !== drag.id) return;
          var dx = e.clientX - drag.x, dy = e.clientY - drag.y, now = performance.now();
          if (!drag.on) {
            if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
              drag.on = true; userAct();
              try { pile.setPointerCapture(e.pointerId); } catch (err) { /* ok */ }
              clearTimers(); render(true);
              pile.classList.add("is-drag");
            } else if (Math.abs(dy) > 10) { drag = null; return; }
            else return;
          }
          var dt = Math.max(1, now - drag.lt);
          drag.vx = .7 * drag.vx + .3 * ((e.clientX - drag.lx) / dt); drag.lt = now; drag.lx = e.clientX;
          drag.dx = dx; drag.dy = dy;
          var top = cards[cur].el;
          top.style.transform = "translate(" + f1(dx) + "px," + f1(.35 * dy) + "px) rotate(" + f2(.012 * dx) + "deg)";
        });
        function endDrag(e, cancel) {
          if (!drag || (e && e.pointerId !== drag.id)) return;
          var d = drag; drag = null;
          pile.classList.remove("is-drag");
          if (!d.on) {
            if (!cancel && d.card >= 0 && d.card !== cur && slot(d.card) < DEPTH) { userAct(); go(d.card, 1); }
            return;
          }
          var th = .16 * W;
          if (!cancel && (d.dx < -th || d.vx < -.45)) {
            var len = Math.hypot(d.dx, .35 * d.dy) || 1, f = Math.max(.6 * W, len * 1.6) / len;
            next([d.dx * f, .35 * d.dy * f]);
          } else if (!cancel && (d.dx > th || d.vx > .45)) {
            prev();
          } else {
            var top = cards[cur].el;
            top.style.transition = "transform .38s var(--ease)";
            top.style.transform = slotT(0);
          }
        }
        ctx.on(pile, "pointerup", function (e) { endDrag(e, false); });
        ctx.on(pile, "pointercancel", function (e) { endDrag(e, true); });
        ctx.on(pile, "lostpointercapture", function (e) { if (e.target === pile && drag && drag.on) endDrag(e, false); });   // il tocco cattura prima la pagina: ignora quel passaggio
        ctx.on(pile, "dragstart", function (e) { e.preventDefault(); });
        /* entrata: le pagine cadono nella pila, dalla più bassa */
        function enter() {
          if (entered) return; entered = true;
          cards.forEach(function (c) {
            var k = slot(c.i), el = c.el;
            if (k >= DEPTH) return;
            el.style.transition = "none"; el.style.opacity = "0";
            el.style.transform = "translate(" + f1(k * STEP * U[0]) + "px," + f1(k * STEP * U[1] - 48) + "px)";
          });
          void pile.offsetWidth;
          cards.forEach(function (c) {
            var k = slot(c.i), el = c.el;
            if (k >= DEPTH) return;
            el.style.transition = "transform .42s var(--ease),opacity .1s linear";
            el.style.transitionDelay = ((DEPTH - 1 - k) * 90) + "ms";
            el.style.transform = slotT(k); el.style.opacity = "1";
          });
          later(420 + DEPTH * 90 + 40, function () { render(true); });
        }
        function relayout() {
          var rebuilt = build();
          size(); render(true);
          if (rebuilt && !entered) cards.forEach(function (c) { c.el.style.opacity = "0"; });
        }
        relayout();
        var rz = 0;
        ctx.on(window, "resize", function () { clearTimeout(rz); rz = setTimeout(relayout, 140); });
        ctx.onCleanup(function () { clearTimeout(rz); clearTimers(); });
        ctx.inView(pile, function () { enter(); }, null, { threshold: .3 });
        ctx.inView(pile, function () { inView = true; }, function () { inView = false; }, { threshold: .6 });
        ctx.on(sec, "focusin", function () { userAct(); });   // il fuoco nella sezione ferma lo scorrimento automatico
        ["pointerdown", "keydown"].forEach(function (ev) { ctx.on(sec, ev, function (e) { if (e.target.closest && e.target.closest("button,[tabindex]")) userAct(); }); });
        if (!reduce) ctx.every(4200, function () {
          if (interacted || !inView || drag || document.hidden || !entered) return;
          next();
        });
      })();
    }
  });
})();
