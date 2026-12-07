/* =========================================================================
   Modulo GAZEL SECOND LIFE — «Una riga, due cromie».
   01 la copertina si compone (RE × 3, inchiostro, bicromia, retro)
   02 la riga di p. 10 esce dalla pagina, si arrotola e scopre la stessa riga in blu e crema
   03 la rivista da sfogliare (trascina, tocca, frecce): a ogni sezione cambia la cromia
   Dati (maschere dei titoli come data URI, LUT della bicromia, geometria):
   assets/projects/gazel-second-life/module/gazel.js, generati da tools/modules/gazel-second-life.py
   ========================================================================= */
(function () {
  "use strict";
  var MAG = "#9D2772", YEL = "#FECD1A", NAVY = "#003572", CREAM = "#FFFAD1";
  var $ = function (s, r) { return r.querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call(r.querySelectorAll(s)); };
  var WORDS = ["the", "art", "of", "re1", "use", "re2", "cycle", "re3", "work"];
  var FACES = ["cover", 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, "back"];
  /* testi alternativi [italiano, inglese]: i titoli stampati restano in italiano, tra virgolette, con la traduzione tra parentesi */
  var ALT = {
    cover: ["Copertina: foto in bicromia magenta e giallo di una persona sdraiata sulla sabbia con una borsa a righe a tracolla, titoli «Second Life Collection 2020» e «The art of re use, re cycle, re work», in basso Gazèl.",
      "Cover: magenta and yellow duotone photo of a person lying on the sand with a striped bag worn across the body, headlines “Second Life Collection 2020” and “The art of re use, re cycle, re work”, Gazèl at the bottom."],
    10: ["Pagina 10: la riga magenta e gialla.", "Page 10: the magenta and yellow stripe."],
    11: ["Pagina 11: tessuto a righe colorate in primo piano e titolo «Upcycle: l'arte del recupero ricco di idee originali per un riuso creativo».",
      "Page 11: close-up of colourful striped fabric and the headline “Upcycle: l'arte del recupero ricco di idee originali per un riuso creativo” (Upcycle: the art of salvage, full of original ideas for creative reuse)."],
    12: ["Pagina 12: titolo «Nascono così, dalla collaborazione con un piccolo laboratorio di artigianato locale, due linee di borse: la linea sdraio e la linea vela», testo su due colonne e foto in bicromia di piedi su tessuti piegati.",
      "Page 12: headline “Nascono così, dalla collaborazione con un piccolo laboratorio di artigianato locale, due linee di borse: la linea sdraio e la linea vela” (This is how two bag lines were born, from a collaboration with a small local craft workshop: the deckchair line and the sail line), two-column text and a duotone photo of feet on folded fabrics."],
    13: ["Pagina 13: dettaglio di un tessuto tecnico e foto di una barca a vela.", "Page 13: detail of a technical fabric and a photo of a sailing boat."],
    14: ["Pagina 14: titolo sull'identità del brand e ritratto in bicromia magenta e giallo con un breve testo.", "Page 14: headline about the brand identity and a magenta and yellow duotone portrait with a short text."],
    15: ["Pagina 15: due foto di borse a righe rosse, bianche e verdi.", "Page 15: two photos of red, white and green striped bags."],
    16: ["Pagina 16: titolo «Nuove pratiche sostenibili», dettaglio di una rete e foto di una ragazza con una borsa.",
      "Page 16: headline “Nuove pratiche sostenibili” (New sustainable practices), detail of a net and a photo of a girl with a bag."],
    17: ["Pagina 17: foto in bicromia magenta e giallo di una donna con una borsa a rete.", "Page 17: magenta and yellow duotone photo of a woman with a mesh bag."],
    18: ["Pagina 18: la riga blu e crema.", "Page 18: the blue and cream stripe."],
    19: ["Pagina 19: titolo «Collezione 2019/2020» e foto in bicromia blu di una ragazza che cammina con una borsa trasparente.",
      "Page 19: headline “Collezione 2019/2020” (2019/2020 collection) and a blue duotone photo of a girl walking with a transparent bag."],
    20: ["Pagina 20: quattro borse a righe fotografate su fondo chiaro.", "Page 20: four striped bags photographed on a light background."],
    21: ["Pagina 21: due foto di una borsa a righe sottili, tenuta in mano e indossata.", "Page 21: two photos of a bag with thin stripes, held in the hand and worn."],
    22: ["Pagina 22: tre foto di borse trasparenti con manici a righe.", "Page 22: three photos of transparent bags with striped handles."],
    23: ["Pagina 23: due borse trasparenti fotografate su fondo chiaro.", "Page 23: two transparent bags photographed on a light background."],
    24: ["Pagina 24: titolo «L'origine della tela olona», testo, tessuti a righe impilati e foto in bicromia blu di un veliero.",
      "Page 24: headline “L'origine della tela olona” (The origin of olona sailcloth), text, stacked striped fabrics and a blue duotone photo of a sailing ship."],
    25: ["Pagina 25: foto in bianco e nero di rotoli di tessuto e testo.", "Page 25: black and white photo of fabric rolls, and text."],
    back: ["Retro: la riga magenta su fondo giallo.", "Back cover: the magenta stripe on a yellow background."]
  };
  function alt(t, k) { return t(ALT[k][0], ALT[k][1]); }
  function secA(t) { return t("magenta e giallo", "magenta and yellow"); }
  function secB(t) { return t("blu e crema", "blue and cream"); }

  function pc(v, tot) { return (v / tot * 100).toFixed(4) + "%"; }
  function stripe(cls, d, l, css) {
    return '<div class="gz-stripe ' + (cls || "") + '" style="--d:' + d + ";--l:" + l + (css ? ";" + css : "") + '"><i></i><i></i></div>';
  }
  function boxStyle(b, G) { return "left:" + pc(b[0], G.cover[0]) + ";top:" + pc(b[1], G.cover[1]) + ";width:" + pc(b[2], G.cover[0]) + ";height:" + pc(b[3], G.cover[1]); }
  function backCover(G) {
    var s = G.backStripe;
    return '<div class="gz-backcover">' + stripe("gz-backcover__s", MAG, YEL, "left:0;top:" + pc(s[1], G.cover[1]) + ";width:" + pc(s[2], 782) + ";height:" + pc(s[3], G.cover[1])) + "</div>";
  }
  // cubic-bezier(x1,y1,x2,y2) come in CSS
  function bezier(x1, y1, x2, y2) {
    function a(p1, p2) { return 1 - 3 * p2 + 3 * p1; }
    function b(p1, p2) { return 3 * p2 - 6 * p1; }
    function c(p1) { return 3 * p1; }
    function at(t, p1, p2) { return ((a(p1, p2) * t + b(p1, p2)) * t + c(p1)) * t; }
    function sl(t, p1, p2) { return 3 * a(p1, p2) * t * t + 2 * b(p1, p2) * t + c(p1); }
    return function (x) {
      if (x <= 0) return 0; if (x >= 1) return 1;
      var t = x, i, s;
      for (i = 0; i < 8; i++) { s = sl(t, x1, x2); if (Math.abs(s) < 1e-6) break; var e = at(t, x1, x2) - x; if (Math.abs(e) < 1e-5) return at(t, y1, y2); t -= e / s; }
      var lo = 0, hi = 1; t = x;
      for (i = 0; i < 20; i++) { var xv = at(t, x1, x2); if (Math.abs(xv - x) < 1e-5) break; if (xv < x) lo = t; else hi = t; t = (lo + hi) / 2; }
      return at(t, y1, y2);
    };
  }
  var TURN = bezier(0.2, 0.7, 0.2, 1);

  IDL.register("gazel-second-life", {
    deps: ["assets/projects/gazel-second-life/module/gazel.js"],

    html: function (ctx) {
      var G = window.GZEL, H = ctx.H, escA = ctx.escA, A = ctx.asset, t = ctx.t;
      if (!G) return "";
      var ph = G.photo;
      var words = WORDS.map(function (k) {
        var m = G.masks[k];
        return '<i class="gz-w gz-w--' + k + '" style="' + boxStyle(G.boxes[k], G) + ";-webkit-mask-image:url(" + m + ");mask-image:url(" + m + ')"></i>';
      }).join("");
      var lm = G.masks.logo;
      var cm = G.cm.map(function (v) { return v.toFixed(5); }).join(" ");
      var photoBox = boxStyle(ph, G);
      var touch = !ctx.finePointer;

      /* ---- 01 la copertina ---- */
      var ch1 = '<div class="mod-pin gz-cover" data-scene style="--len:260;--len-m:210"><div class="mod-stick gz-cover__stick">' +
        '<div class="mod-head gz-cover__text">' +
          '<h3 class="cs-h">' + H(t("La copertina", "The cover")) + "</h3>" +
          '<p class="mod-lede">' + t("In copertina RE si ripete tre volte, staccato dalla parola, sopra una foto in bicromia magenta e giallo.", "On the cover, RE repeats three times, set apart from its word, over a magenta and yellow duotone photo.") + "</p>" +
          '<ol class="mod-steps gz-steps"><li class="is-on">Re · use · cycle · work</li><li>' + t("Magenta, poi giallo", "Magenta, then yellow") + "</li><li>" + t("Il retro", "The back cover") + "</li></ol>" +
          '<p class="gz-steps-m" aria-hidden="true">01/03 · Re · use · cycle · work</p>' +
        "</div>" +
        '<div class="gz-cover__area">' +
          '<div class="gz-cv-wrap" role="img" aria-label="' + escA(t("Copertina della rivista: «The art of re use, re cycle, re work», «Second Life Collection 2020», foto in bicromia magenta e giallo; sul retro la riga magenta su fondo giallo.", "Magazine cover: “The art of re use, re cycle, re work”, “Second Life Collection 2020”, magenta and yellow duotone photo; on the back, the magenta stripe on a yellow background.")) + '">' +
            '<i class="gz-cv-shadow" aria-hidden="true"></i>' +
            '<div class="gz-cv">' +
              '<div class="gz-face gz-front">' +
                '<i class="gz-crop gz-crop--tl"></i><i class="gz-crop gz-crop--tr"></i><i class="gz-crop gz-crop--bl"></i><i class="gz-crop gz-crop--br"></i>' +
                '<i class="gz-guide" style="' + photoBox + '"></i>' +
                '<i class="gz-ink" style="' + photoBox + ";background:rgb(" + G.lut[0].join(",") + ')"></i>' +
                '<i class="gz-inkroll" style="left:' + pc(ph[0], G.cover[0]) + ";width:" + pc(ph[2], G.cover[0]) + ";top:" + pc(ph[1], G.cover[1]) + ";height:" + pc(10, G.cover[1]) + ";background:rgb(" + G.lut[0].join(",") + ')"></i>' +
                '<svg class="gz-dev" style="' + photoBox + '" viewBox="0 0 ' + ph[2] + " " + ph[3] + '" aria-hidden="true" focusable="false"><defs>' +
                  '<filter id="gzDev" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">' +
                    '<feColorMatrix type="matrix" values="' + cm + " " + cm + " " + cm + ' 0 0 0 1 0"/>' +
                    '<feComponentTransfer><feFuncR type="table" tableValues="0 0"/><feFuncG type="table" tableValues="0 0"/><feFuncB type="table" tableValues="0 0"/></feComponentTransfer>' +
                  "</filter></defs>" +
                  '<image href="' + A("cover_photo_dev.webp") + '" width="' + ph[2] + '" height="' + ph[3] + '" filter="url(#gzDev)"/></svg>' +
                '<img class="gz-photo" src="' + A("cover_photo.webp") + '" alt="" decoding="async" style="' + photoBox + '">' +
                words +
                '<i class="gz-logo" style="' + boxStyle(G.boxes.logo, G) + ";-webkit-mask-image:url(" + lm + ");mask-image:url(" + lm + ')"></i>' +
                '<i class="gz-light"></i>' +
              "</div>" +
              '<div class="gz-face gz-back">' + backCover(G) + '<i class="gz-light"></i></div>' +
            "</div>" +
          "</div>" +
          '<div class="gz-cover__static">' +
            '<figure class="gz-fig"><div class="gz-fig__p"><img src="' + A("cover.webp") + '" alt="' + escA(alt(t, "cover")) + '" loading="lazy" decoding="async"></div><figcaption>' + t("Copertina", "Cover") + "</figcaption></figure>" +
            '<figure class="gz-fig"><div class="gz-fig__p" role="img" aria-label="' + escA(alt(t, "back")) + '">' + backCover(G) + "</div><figcaption>" + t("Retro", "Back cover") + "</figcaption></figure>" +
          "</div>" +
        "</div>" +
        '<span class="mod-hint gz-hint" aria-hidden="true"><span class="gz-d">' + t("Scorri per comporre la copertina ↓", "Scroll to compose the cover ↓") + '</span><span class="gz-m">' + t("Scorri ↓", "Scroll ↓") + "</span></span>" +
        '<span class="mod-meter gz-meter" aria-hidden="true">#9D2772</span>' +
      "</div></div>";

      /* ---- 02 una riga, due cromie ---- */
      function spread(cls, a, b) {
        return '<div class="gz-spread ' + cls + '" aria-hidden="true"><img src="' + A("p" + a + ".webp") + '" alt="" loading="lazy" decoding="async">' +
          '<img src="' + A("p" + b + ".webp") + '" alt="" loading="lazy" decoding="async"><i class="gz-gutter"></i></div>';
      }
      function secLabel(a) { return a ? t("Magenta e giallo · pp. 10–11", "Magenta and yellow · pp. 10–11") : t("Blu e crema · pp. 18–19", "Blue and cream · pp. 18–19"); }
      function hudSet(sec) {
        var a = sec === "a";
        return '<span class="gz-tag gz-tag--label">' + secLabel(a) + "</span>" +
          '<span class="gz-tag gz-tag--meter">' + (a ? "#9D2772 + #FECD1A" : "#003572 + #FFFAD1") + "</span>" +
          '<span class="gz-chip gz-chip--d">' + (a ? "#9D2772" : "#003572") + '</span><span class="gz-chip gz-chip--l">' + (a ? "#FECD1A" : "#FFFAD1") + "</span>";
      }
      function half(sec) {
        var a = sec === "a";
        return '<figure class="gz-half gz-half--' + sec + '">' +
          '<figcaption class="gz-tag">' + secLabel(a) + "</figcaption>" +
          '<div class="gz-half__sp"><img src="' + A("p" + (a ? 10 : 18) + ".webp") + '" alt="' + escA(alt(t, a ? 10 : 18)) + '" loading="lazy" decoding="async">' +
          '<img src="' + A("p" + (a ? 11 : 19) + ".webp") + '" alt="' + escA(alt(t, a ? 11 : 19)) + '" loading="lazy" decoding="async"><i class="gz-gutter"></i></div>' +
          '<p class="gz-half__chips"><span class="gz-sw" style="--c:' + (a ? MAG : NAVY) + '"></span>' + (a ? "#9D2772" : "#003572") +
          '<span class="gz-sw" style="--c:' + (a ? YEL : CREAM) + '"></span>' + (a ? "#FECD1A" : "#FFFAD1") + "</p></figure>";
      }
      var ch2 = '<div class="mod-head gz-riga__head">' +
          '<h3 class="cs-h">' + H(t("Una riga, due cromie", "One stripe, two colourways")) + "</h3>" +
          '<p class="mod-lede">' + t("La riga delle sedie a sdraio torna in ogni sezione e cambia cromia: da magenta e giallo a blu e crema.", "The deckchair stripe returns in every section and changes colourway: from magenta and yellow to blue and cream.") + "</p>" +
          '<p class="mod-sub">' + t("Anche i titoli e le foto in bicromia di ogni sezione riprendono i suoi colori.", "Each section’s headlines and duotone photos take up the stripe’s colours too.") + "</p>" +
        "</div>" +
        '<div class="mod-pin gz-riga" data-scene style="--len:300;--len-m:240">' +
          '<div class="mod-stick gz-riga__stage" role="img" aria-label="' + escA(t("La riga di pagina 10, magenta e gialla, si allarga a tutto schermo e si arrotola, scoprendo la stessa riga in blu e crema che rientra a pagina 18.", "The magenta and yellow stripe from page 10 expands to fill the screen and rolls up, revealing the same stripe in blue and cream, which settles back onto page 18.")) + '">' +
            '<div class="gz-riga__film" aria-hidden="true">' +
              spread("gz-spread--a", 10, 11) + spread("gz-spread--b", 18, 19) +
              '<div class="gz-layer gz-layer--b">' + stripe("gz-canvas", NAVY, CREAM) + hudSet("b") + "</div>" +
              '<div class="gz-clip"><div class="gz-clip__in">' + stripe("gz-canvas", MAG, YEL) + hudSet("a") + "</div></div>" +
              stripe("gz-roll", MAG, YEL) +
              '<span class="mod-hint gz-hint"><span class="gz-d">' + t("Scorri: la riga esce dalla pagina ↓", "Scroll: the stripe leaves the page ↓") + '</span><span class="gz-m">' + t("Scorri ↓", "Scroll ↓") + "</span></span>" +
            "</div>" +
            '<div class="gz-riga__static">' + half("a") + half("b") + "</div>" +
          "</div>" +
        "</div>";

      /* ---- 03 sfoglia la rivista ---- */
      var tiles = "";
      for (var i = 0; i < 10; i++) {
        var b2 = i >= 5 && i <= 8;
        tiles += '<button type="button" class="gz-tile" data-n="' + i + '" aria-label="' + escA(tileLabel(t, i)) + '">' +
          stripe("gz-tile__s", b2 ? NAVY : MAG, b2 ? CREAM : YEL) + "</button>";
      }
      var ch3 = '<div class="gz-seam" aria-hidden="true"><i class="gz-seam__sheet"></i>' + '<i class="gz-seam__roll"></i></div>' +
        '<div class="mod-free gz-book" data-scene data-keys>' +
          '<i class="gz-book__sheet" aria-hidden="true"></i><i class="gz-book__roll" aria-hidden="true"></i>' +
          '<div class="mod-head gz-book__head">' +
            '<h3 class="cs-h">' + H(t("Sfoglia la rivista", "Leaf through the magazine")) + "</h3>" +
            '<p class="mod-lede">' + t("Copertina, pagine interne e retro: a ogni cambio di sezione cambia anche la cromia.", "Cover, inside pages and back cover: with each new section, the colourway changes too.") + "</p>" +
            '<p class="mod-sub">' + (touch ? t("Trascina o tocca una pagina per girarla.", "Drag or tap a page to turn it.") : t("Trascina l'angolo, clicca una pagina o usa le frecce ← →.", "Drag the corner, click a page or use the ← → arrow keys.")) + "</p>" +
          "</div>" +
          '<div class="gz-book__wrap">' +
            '<div class="gz-book__stage" tabindex="0" role="group" aria-roledescription="' + escA(t("rivista", "magazine")) + '" aria-label="' + escA(t("Rivista Gazel Second Life: usa le frecce sinistra e destra per sfogliare", "Gazel Second Life magazine: use the left and right arrow keys to turn the pages")) + '">' +
              '<div class="gz-book__body"></div>' +
            "</div>" +
            '<div class="gz-bar">' +
              '<button type="button" class="gz-nav gz-nav--prev" aria-label="' + escA(t("Pagina precedente", "Previous page")) + '"><span aria-hidden="true">←</span></button>' +
              '<div class="gz-tiles">' + tiles + "</div>" +
              '<button type="button" class="gz-nav gz-nav--next" aria-label="' + escA(t("Pagina successiva", "Next page")) + '"><span aria-hidden="true">→</span></button>' +
            "</div>" +
            '<p class="gz-cap" aria-live="polite">' + t("Copertina", "Cover") + "</p>" +
          "</div>" +
          '<p class="mod-note gz-book__note">' + t("Pagine 10–25 come presentate nelle tavole del progetto. Animazioni realizzate per questo portfolio.", "Pages 10–25 as presented in the project plates. Animations built for this portfolio.") + "</p>" +
        "</div>";

      return '<section class="gz" aria-label="' + escA(t("Gazel Second Life: la copertina, la riga che cambia cromia, la rivista da sfogliare", "Gazel Second Life: the cover, the stripe that changes colourway, the magazine to leaf through")) + '">' + ch1 + ch2 + ch3 + "</section>";
    },

    init: function (root, ctx) {
      var G = window.GZEL; if (!G) return;
      var tr = ctx.t, clamp = ctx.clamp, lerp = ctx.lerp, range = ctx.range, E = ctx.ease, reduce = ctx.reduce;
      var ACTIVE = { on: true };
      ctx.onCleanup(function () { ACTIVE.on = false; });
      if (reduce) root.classList.add("gz--static");
      /* ===================================================== 01 LA COPERTINA */
      (function cover() {
        var pin = $(".gz-cover", root), stick = $(".gz-cover__stick", root), area = $(".gz-cover__area", root);
        var wrap = $(".gz-cv-wrap", root), cv = $(".gz-cv", root), shadow = $(".gz-cv-shadow", root);
        var crops = $$(".gz-crop, .gz-guide", root), ink = $(".gz-ink", root), inkroll = $(".gz-inkroll", root);
        var dev = $(".gz-dev", root), photo = $(".gz-photo", root), logo = $(".gz-logo", root);
        var lights = $$(".gz-cv .gz-light", root);
        var funcs = $$("#gzDev feFuncR, #gzDev feFuncG, #gzDev feFuncB", root);
        var steps = $$(".gz-steps li", root), stepM = $(".gz-steps-m", root);
        var meter = $(".gz-cover .gz-meter", root), hint = $(".gz-cover .gz-hint", root);
        var W = {}; WORDS.forEach(function (k) { W[k] = $(".gz-w--" + k, root); });
        var mid = {}; WORDS.forEach(function (k) { var b = G.boxes[k]; mid[k] = b[1] + b[3] / 2; });
        var LUT = G.lut, L0 = LUT[0], ph = G.photo;
        var s = 1, lastU = -1, lastStep = -1, lastMeter = "", colCache = {};
        var devOn = null, fallback = false, samples = [], lastT = 0;
        (new Image()).src = ctx.asset("cover_photo_dev.webp");

        function layout() {
          if (reduce) return;
          var rw = area.clientWidth, rh = area.clientHeight; if (!rw || !rh) return false;
          var cs = getComputedStyle(area);
          var aw = rw - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
          var ah = rh - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
          var stacked = window.matchMedia("(max-width:860px)").matches;
          var h = Math.min(ah * (stacked ? 0.96 : 0.78), aw * 0.9 / 0.7507);
          h = Math.max(120, Math.floor(h));
          s = h / G.cover[1];
          wrap.style.height = h + "px"; wrap.style.width = Math.round(h * G.cover[0] / G.cover[1]) + "px";
          shadow.style.filter = "blur(" + Math.round(26 * s + 6) + "px)";
          lastU = -1; lastStep = -1; lastMeter = ""; colCache = {};
        }
        function setCol(k, c) { if (colCache[k] !== c) { colCache[k] = c; W[k].style.backgroundColor = c; } }
        function setTables(u) {
          var tv = [[], [], []];
          for (var i = 0; i < 33; i++) {
            var w = clamp((u - i / 32) / 0.06 + 0.5, 0, 1), c = LUT[i];
            for (var k = 0; k < 3; k++) tv[k].push(((L0[k] + (c[k] - L0[k]) * w) / 255).toFixed(4));
          }
          for (var j = 0; j < 3; j++) funcs[j].setAttribute("tableValues", tv[j].join(" "));
        }
        function setCover(p) {
          var o = E.out, io = E.inOut, sine = E.inOutSine;
          // use / cycle / work: si srotolano da dietro il loro RE
          [["use", .06], ["cycle", .12], ["work", .18]].forEach(function (a) {
            var e = o(range(p, a[1], a[1] + .10)), el = W[a[0]];
            el.style.clipPath = e >= 1 ? "none" : "inset(0 " + ((1 - e) * 100).toFixed(2) + "% 0 0)";
            el.style.transform = e >= 1 ? "" : "translateX(" + (-(1 - e) * 25).toFixed(2) + "%)";
            el.style.visibility = e <= 0 ? "hidden" : "visible";
          });
          // the art of: scendono dall'alto
          [["the", .24], ["art", .26], ["of", .28]].forEach(function (a) {
            var e = o(range(p, a[1], a[1] + .10)), el = W[a[0]];
            el.style.clipPath = e >= 1 ? "none" : "inset(0 0 " + ((1 - e) * 100).toFixed(2) + "% 0)";
            el.style.transform = e >= 1 ? "" : "translateY(" + (-(1 - e) * 30).toFixed(2) + "%)";
            el.style.visibility = e <= 0 ? "hidden" : "visible";
          });
          // l'inchiostro scuro si srotola nella finestra della foto; ogni parola diventa gialla quando il bordo la passa
          var eI = io(range(p, .36, .46)), edge = ph[1] + ph[3] * eI;
          ink.style.clipPath = "inset(0 0 " + ((1 - eI) * 100).toFixed(3) + "% 0)";
          ink.style.visibility = eI <= 0 ? "hidden" : "visible";
          if (eI > 0 && eI < 1) {
            inkroll.style.visibility = "visible";
            inkroll.style.transform = "translateY(" + ((ph[3] * eI - 5) * s).toFixed(2) + "px)";
          } else inkroll.style.visibility = "hidden";
          WORDS.forEach(function (k) { setCol(k, ctx.mix(MAG, YEL, clamp((edge - mid[k]) / 30 + .5, 0, 1))); });
          var cropO = 1 - range(p, .36, .42);
          crops.forEach(function (c) { c.style.opacity = cropO.toFixed(3); });
          // bicromia: la foto si sviluppa dall'inchiostro magenta (filtro SVG solo nella sua finestra)
          var u = sine(range(p, .46, .62)), inDev = p >= .46 && p <= .66;
          if (fallback) {
            if (devOn !== false) { dev.style.display = "none"; devOn = false; }
            photo.style.opacity = p >= .46 ? "1" : "0";
            photo.style.clipPath = p >= .62 ? "none" : "inset(0 0 " + ((1 - u) * 100).toFixed(2) + "% 0)";
          } else {
            if (inDev !== devOn) { dev.style.display = inDev ? "block" : "none"; devOn = inDev; samples = []; lastT = 0; }
            if (inDev) {
              var uq = Math.round(u * 1000) / 1000;
              if (uq !== lastU) {
                lastU = uq; setTables(uq);
                var now = performance.now();       // guardia: se il filtro costa troppo, passa alla tendina
                if (lastT && now - lastT < 100) {
                  samples.push(now - lastT);
                  if (samples.length >= 10) {
                    var avg = samples.reduce(function (a, b) { return a + b; }, 0) / samples.length;
                    if (avg > 24) { fallback = true; dev.style.display = "none"; devOn = false; }
                    samples = samples.slice(-5);
                  }
                }
                lastT = now;
              }
            }
            photo.style.opacity = range(p, .62, .65).toFixed(3);
            photo.style.clipPath = "none";
          }
          // Gazèl
          var eL = o(range(p, .64, .72));
          logo.style.clipPath = "inset(0 " + ((1 - eL) * 100).toFixed(2) + "% 0 0)";
          logo.style.visibility = eL <= 0 ? "hidden" : "visible";
          // la rivista si solleva e si gira: il retro
          var lift = io(range(p, .72, .78)), flip = sine(range(p, .78, .96)), settle = io(range(p, .96, 1));
          var rot = -8 * lift - 172 * flip, sc = 1 - .08 * lift + .03 * settle;
          cv.style.transform = "scale(" + sc.toFixed(4) + ") rotateY(" + rot.toFixed(2) + "deg)";
          var cosA = Math.abs(Math.cos(rot * Math.PI / 180)), sinA = Math.abs(Math.sin(rot * Math.PI / 180));
          shadow.style.opacity = (0.85 * lift).toFixed(3);
          shadow.style.transform = "translateY(" + (16 * s).toFixed(1) + "px) scale(" + (sc * Math.max(.08, cosA)).toFixed(4) + "," + sc.toFixed(4) + ")";
          lights.forEach(function (l) { l.style.opacity = (Math.min(1, sinA * 1.6) * lift).toFixed(3); });
          // testi
          var st = p < .36 ? 0 : (p < .72 ? 1 : 2);
          if (st !== lastStep) {
            lastStep = st;
            steps.forEach(function (li, i) { li.classList.toggle("is-on", reduce || i === st); });
            stepM.textContent = ["01/03 · Re · use · cycle · work", "02/03 · " + tr("Magenta, poi giallo", "Magenta, then yellow"), "03/03 · " + tr("Il retro", "The back cover")][st];
          }
          var m = p < .36 ? "#9D2772" : (p < .72 ? "#9D2772 + #FECD1A" : ("00" + Math.round(-rot)).slice(-3) + "°");
          if (m !== lastMeter) { lastMeter = m; meter.textContent = m; }
          var hinting = p <= .04;
          hint.style.opacity = hinting ? "1" : "0";
          stick.classList.toggle("gz-hinting", hinting);
        }
        ctx.scrub(pin, setCover, { layout: layout });
      })();

      /* ===================================================== 02 UNA RIGA, DUE CROMIE */
      (function riga() {
        var pin = $(".gz-riga", root), stage = $(".gz-riga__stage", root);
        var spA = $(".gz-spread--a", root), spB = $(".gz-spread--b", root);
        var layB = $(".gz-layer--b", root), canB = $(".gz-layer--b .gz-canvas", root);
        var clip = $(".gz-clip", root), clipIn = $(".gz-clip__in", root), canA = $(".gz-clip__in .gz-canvas", root);
        var roll = $(".gz-riga .gz-roll", root), hint = $(".gz-riga .gz-hint", root);
        var chipsA = $$(".gz-clip__in .gz-chip", root), chipsB = $$(".gz-layer--b .gz-chip", root);
        if (reduce) { stage.removeAttribute("role"); stage.removeAttribute("aria-label"); }
        var Wd = 0, Ht = 0, S = null, Dmax = 72, mobile = false, BL = G.block, AR = G.spreadAR;

        function layout() {
          if (reduce) return;
          Wd = stage.clientWidth; Ht = stage.clientHeight; if (!Wd || !Ht) return false;
          var w, h;
          mobile = Wd <= 560;
          if (mobile) { w = Wd - 32; h = w / AR; }
          else if (Wd <= 860) { w = Math.min(Wd * .9, Ht * .62 * AR); h = w / AR; }
          else { h = Math.min(Ht * .74, Wd * .84 / AR); w = h * AR; }
          S = { x: (Wd - w) / 2, y: (Ht - h) / 2 - (mobile ? 24 : 0), w: w, h: h };
          Dmax = mobile ? 40 : (Wd <= 1024 ? 56 : 72);
          [spA, spB].forEach(function (el) {
            el.style.left = S.x.toFixed(1) + "px"; el.style.top = S.y.toFixed(1) + "px";
            el.style.width = S.w.toFixed(1) + "px"; el.style.height = S.h.toFixed(1) + "px";
          });
          roll.style.height = Dmax + "px";
        }
        function blockAt(sc) {          // il blocco della riga sulla pagina sinistra, con la scala dello spread
          var cx = S.x + S.w / 2, cy = S.y + S.h / 2;
          var bx = S.x, by = S.y + BL[0] * S.h, bw = BL[1] * S.w, bh = BL[2] * S.h;
          return { x: cx + (bx - cx) * sc, y: cy + (by - cy) * sc, w: bw * sc, h: bh * sc };
        }
        function rectT(R) { return "translate(" + R.x.toFixed(2) + "px," + R.y.toFixed(2) + "px) scale(" + (R.w / Wd).toFixed(5) + "," + (R.h / Ht).toFixed(5) + ")"; }
        function lr(a, b, t) { return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t) }; }
        var lastWorld = null;
        function setRiga(p) {
          if (!S) return;
          var io = E.inOut, F = { x: 0, y: 0, w: Wd, h: Ht };
          var e = io(range(p, .08, .28)), r = E.inOutSine(range(p, .38, .68)), c = io(range(p, .76, .94));
          // spread pp. 10-11
          var sA = (0.96 + 0.04 * E.out(range(p, 0, .08))) * (1 + 0.04 * e);
          var oA = 1 - range(p, .18, .28);
          spA.style.visibility = oA <= 0 ? "hidden" : "visible";
          spA.style.opacity = oA.toFixed(3);
          spA.style.transform = "scale(" + sA.toFixed(4) + ")";
          // S1: dalla pagina a tutto schermo
          var R = lr(blockAt(sA), F, e);
          canA.style.transform = rectT(R);
          // si arrotola: la parte visibile è l'alto (1 - r), il rullo sale
          var on = r < 1;
          clip.style.visibility = on ? "visible" : "hidden";
          clip.style.transform = "translateY(" + (-r * Ht).toFixed(2) + "px)";
          clipIn.style.transform = "translateY(" + (r * Ht).toFixed(2) + "px)";
          if (r > 0 && r < 1) {
            var D = lerp(10, Dmax, Math.sqrt(r)), top = lerp(Ht - D / 2, -D, r);
            roll.style.visibility = "visible";
            roll.style.transform = "translateY(" + top.toFixed(2) + "px) scaleY(" + (D / Dmax).toFixed(4) + ")";
          } else roll.style.visibility = "hidden";
          var chA = range(p, .28, .33);
          chipsA.forEach(function (ch) { ch.style.opacity = chA.toFixed(3); ch.style.transform = ch.classList.contains("gz-chip--l") ? "translate(-50%," + (8 * (1 - chA)).toFixed(1) + "px)" : "translateY(" + (8 * (1 - chA)).toFixed(1) + "px)"; });
          // S2 sotto: blu e crema, poi rientra a pagina 18
          layB.style.visibility = p >= .27 ? "visible" : "hidden";
          var sB = 1 + 0.04 * (1 - E.out(range(p, .76, .84))), oB = range(p, .76, .84);
          spB.style.visibility = oB <= 0 ? "hidden" : "visible";
          spB.style.opacity = oB.toFixed(3);
          spB.style.transform = "scale(" + sB.toFixed(4) + ")";
          canB.style.transform = rectT(lr(F, blockAt(sB), c));
          var oC = 1 - range(p, .92, .94);
          canB.style.opacity = oC.toFixed(3);
          canB.style.visibility = oC <= 0 ? "hidden" : "inherit";
          var chB = range(p, .66, .72) * (1 - range(p, .76, .80));
          chipsB.forEach(function (ch) { ch.style.opacity = chB.toFixed(3); ch.style.transform = ch.classList.contains("gz-chip--l") ? "translate(-50%," + (8 * (1 - range(p, .66, .72))).toFixed(1) + "px)" : "translateY(" + (8 * (1 - range(p, .66, .72))).toFixed(1) + "px)"; });
          // mondo: crema quando il rullo è uscito
          var world = r >= .98 ? "b" : "a";
          if (world !== lastWorld) { lastWorld = world; stage.classList.toggle("gz-world--b", world === "b"); }
          var hinting = p <= .04;
          hint.style.opacity = hinting ? "1" : "0";
          stage.classList.toggle("gz-hinting", hinting);
        }
        ctx.scrub(pin, setRiga, { layout: layout });
      })();

      /* ===================================================== cucitura: il crema si arrotola */
      (function seam() {
        var el = $(".gz-seam", root), sheet = $(".gz-seam__sheet", root), rl = $(".gz-seam__roll", root), h = 0, Dm = 44;
        if (reduce) return;
        ctx.scrub(el, function (p) {
          var r = E.inOutSine(range(p, .25, .75));
          sheet.style.clipPath = "inset(0 0 " + (r * 100).toFixed(2) + "% 0)";
          if (r > 0 && r < 1) {
            var D = lerp(10, Dm, Math.sqrt(r));
            rl.style.visibility = "visible";
            rl.style.transform = "translateY(" + lerp(h - D / 2, -D, r).toFixed(2) + "px) scaleY(" + (D / Dm).toFixed(4) + ")";
          } else rl.style.visibility = "hidden";
          sheet.style.visibility = r >= 1 ? "hidden" : "visible";
        }, { mode: "cross", layout: function () {
          h = el.offsetHeight; if (!h) return false;
          Dm = ctx.bp() === "mobile" ? 28 : 44; rl.style.height = Dm + "px";
        } });
      })();

      /* ===================================================== 03 SFOGLIA LA RIVISTA */
      (function book() {
        var sec = $(".gz-book", root), stage = $(".gz-book__stage", root), body = $(".gz-book__body", root);
        var tilesEl = $$(".gz-tile", root), prevB = $(".gz-nav--prev", root), nextB = $(".gz-nav--next", root);
        var cap = $(".gz-cap", root), sheet = $(".gz-book__sheet", root), wroll = $(".gz-book__roll", root);
        var single = false, units = [], k = 0, maxK = 9, pageW = 300, pageH = 400;
        var anim = null, raf = 0, touched = false, enterU = 0, hoverU = null, world = "a", worldAnim = null;
        var cast = null;

        function sectionOfK(kk) {
          if (single) { var f = FACES[kk]; return (typeof f === "number" && f >= 18) ? "b" : "a"; }
          return kk >= 5 && kk <= 8 ? "b" : "a";
        }
        function nOfK(kk) { return single ? Math.ceil(kk / 2) : kk; }
        function kOfN(n) { return single ? (n === 0 ? 0 : (n === 9 ? 17 : 2 * n - 1)) : n; }
        function faceHTML(f) {
          var inner = f === "back" ? '<div role="img" aria-label="' + ctx.escA(alt(tr, "back")) + '">' + backCover(G) + "</div>" :
            '<img data-src="' + ctx.asset(f === "cover" ? "cover.webp" : "p" + f + ".webp") + '" alt="' + ctx.escA(alt(tr, f)) + '" decoding="async" draggable="false">';
          return '<div class="gz-pg__f" data-face="' + f + '">' + inner + '<i class="gz-shade"></i></div>';
        }
        function build() {
          var h = "";
          if (single) {
            FACES.forEach(function (f, i) { h += '<div class="gz-unit gz-unit--single" data-i="' + i + '"><div class="gz-pg gz-pg--front">' + faceHTML(f) + "</div></div>"; });
          } else {
            for (var i = 0; i < 9; i++) {
              h += '<div class="gz-unit gz-unit--leaf" data-i="' + i + '"><div class="gz-pg gz-pg--front">' + faceHTML(FACES[2 * i]) + "</div>" +
                '<div class="gz-pg gz-pg--back">' + faceHTML(FACES[2 * i + 1]) + "</div></div>";
            }
          }
          body.innerHTML = h + '<i class="gz-cast"></i>';
          units = $$(".gz-unit", body).map(function (el) { return { el: el, u: 0, faces: $$(".gz-pg__f", el), shades: $$(".gz-shade", el) }; });
          cast = $(".gz-cast", body);
          maxK = single ? 17 : 9;
          body.classList.toggle("is-single", single);
        }
        function angleOf(u) { return single ? -95 * u : -180 * u; }
        function setU(i, u) {
          var U = units[i]; if (!U) return;
          U.u = u;
          U.el.style.transform = "rotateY(" + angleOf(u).toFixed(2) + "deg)";
        }
        function zOf(i, moving) { return moving ? 60 : (i < k ? 10 + i : 40 - i); }
        var lastUiK = 0;
        function render(uiK) {
          var lo = k - 2, hi = k + 1;
          if (uiK == null) uiK = k;
          units.forEach(function (U, i) {
            var vis = i >= lo && i <= hi;
            U.el.style.display = vis ? "" : "none";
            if (vis) $$("img[data-src]", U.el).forEach(function (im) { im.src = im.getAttribute("data-src"); im.removeAttribute("data-src"); });
            if (!anim || anim.i !== i) { setU(i, i < k ? 1 : 0); U.el.style.zIndex = zOf(i, false); U.shades.forEach(function (s) { s.style.opacity = ""; }); }
            // solo le facce aperte sono lette dagli screen reader
            U.faces.forEach(function (fc, j) {
              var open = single ? i === k : ((j === 0 && i === k) || (j === 1 && i === k - 1));
              fc.setAttribute("aria-hidden", open ? "false" : "true");
            });
          });
          var off = 0;
          if (!single) { if (k === 0) off = -25 * (1 - enterU); else if (k === 9) off = 25; }
          body.style.transform = off ? "translateX(" + off + "%)" : "";
          var n = nOfK(uiK);
          tilesEl.forEach(function (t, i) { t.classList.toggle("is-on", i === n); t.setAttribute("aria-current", i === n ? "true" : "false"); });
          prevB.setAttribute("aria-disabled", String(uiK <= 0)); nextB.setAttribute("aria-disabled", String(uiK >= maxK));
          setCaption(uiK);
          setWorld(sectionOfK(uiK), uiK >= lastUiK);
          lastUiK = uiK;
        }
        function spreadNameK(kk) {
          if (single) {
            var f = FACES[kk];
            return f === "cover" ? tr("Copertina", "Cover") : (f === "back" ? tr("Retro", "Back cover") : "p. " + f + " · " + (f >= 18 ? secB(tr) : secA(tr)));
          }
          return spreadName(tr, kk) + (kk > 0 && kk < 9 ? " · " + (kk >= 5 ? secB(tr) : secA(tr)) : "");
        }
        var capLive = true;
        function setCaption(kk) {
          var t = spreadNameK(kk);
          if (cap.textContent === t) return;
          if (!capLive) { cap.setAttribute("aria-live", "off"); ctx.after(80, function () { cap.setAttribute("aria-live", "polite"); }); }
          cap.textContent = t;
        }
        /* -- il mondo cambia cromia con la sezione: il vecchio si arrotola (avanti) o il nuovo scende (indietro) -- */
        function worldVars(w) { sec.classList.toggle("gz-world--b", w === "b"); }
        function setWorld(w, fwd) {
          if (w === world) return;
          var from = world; world = w;
          if (reduce || !ACTIVE.on) { sec.style.setProperty("--book-bg", w === "b" ? CREAM : YEL); worldVars(w); return; }
          if (worldAnim) worldAnim.finish();
          var oldC = from === "b" ? CREAM : YEL, newC = w === "b" ? CREAM : YEL;
          var Hs = sec.offsetHeight, Dm = single ? 28 : 44;
          sheet.style.background = fwd ? oldC : newC;
          wroll.style.background = fwd ? oldC : newC;
          wroll.style.height = Dm + "px";
          sec.style.setProperty("--book-bg", fwd ? newC : oldC);
          var t0 = performance.now(), swapped = false;
          var wa = worldAnim = { done: false, finish: function () { end(); } };
          function end() {
            if (wa.done) return; wa.done = true;
            sec.style.setProperty("--book-bg", newC); worldVars(w);
            sheet.style.visibility = "hidden"; wroll.style.visibility = "hidden";
            if (worldAnim === wa) worldAnim = null;
          }
          sheet.style.visibility = "visible"; wroll.style.visibility = "visible";
          function step() {
            if (wa.done || !ACTIVE.on) return;
            var q = Math.min(1, (performance.now() - t0) / 700), r = E.inOutSine(q);
            var cov = fwd ? 1 - r : r;                 // parte coperta dal foglio, dall'alto
            sheet.style.clipPath = "inset(0 0 " + ((1 - cov) * 100).toFixed(2) + "% 0)";
            var edge = cov * Hs;
            wroll.style.transform = "translateY(" + (edge - Dm / 2).toFixed(1) + "px)";
            if (!swapped && q >= .5) { swapped = true; worldVars(w); }
            if (q >= 1) end(); else requestAnimationFrame(step);
          }
          step();
        }
        /* -- motore dei giri -- */
        function tick() {
          raf = 0;
          if (!anim || !ACTIVE.on) return;
          var q = Math.min(1, (performance.now() - anim.t0) / anim.dur), e = anim.ease(q);
          var u = anim.fn ? anim.fn(q) : anim.from + (anim.to - anim.from) * e;
          drawTurn(anim.i, u);
          if (q >= 1) { var a = anim; anim = null; a.done(); } else raf = requestAnimationFrame(tick);
        }
        function drawTurn(i, u) {
          setU(i, u);
          var U = units[i]; if (!U) return;
          var th = Math.sin(Math.PI * clamp(u, 0, 1));
          U.shades.forEach(function (s) { s.style.opacity = (0.10 + 0.25 * th).toFixed(3); });
          if (cast) {
            cast.style.opacity = (0.4 * th).toFixed(3);
            cast.classList.toggle("is-left", !single && u > .5);
          }
        }
        function startAnim(i, from, to, dur, ease, done, fn) {
          if (anim) finishAnim();
          var U = units[i]; if (!U) { if (done) done(); return; }
          U.el.style.zIndex = zOf(i, true);
          anim = { i: i, from: from, to: to, fn: fn || null, t0: performance.now(), dur: reduce ? 0 : dur, ease: ease || TURN, done: function () {
            if (cast) cast.style.opacity = "0";
            if (done) done();
          } };
          if (reduce) { tick(); return; }
          if (!raf) raf = requestAnimationFrame(tick);
        }
        function finishAnim() {
          if (!anim) return;
          var a = anim; anim = null; cancelAnimationFrame(raf); raf = 0;
          drawTurn(a.i, a.to); a.done();
        }
        ctx.onCleanup(function () { gen++; cancelAnimationFrame(raf); cancelAnimationFrame(hoverAnim); anim = null; if (worldAnim) worldAnim.done = true; });

        function turnOne(dir, dur, done) {     // dir +1 avanti, -1 indietro
          if (dir > 0 && k < maxK) {
            var i = k;
            startAnim(i, units[i].u, 1, dur, null, function () { k = i + 1; render(); if (done) done(); });
          } else if (dir < 0 && k > 0) {
            var j = k - 1;
            k = j; render(j + 1); units[j].el.style.zIndex = zOf(j, true);
            setU(j, 1);
            startAnim(j, 1, 0, dur, null, function () { render(); if (done) done(); });
          } else if (done) done();
        }
        var gen = 0;
        function go(target, user) {
          if (user) markTouched();
          clearHover();
          target = clamp(target, 0, maxK);
          var my = ++gen;
          if (anim) finishAnim();
          var steps = Math.abs(target - k); if (!steps) return;
          var dir = target > k ? 1 : -1, left = steps;
          (function next() {
            if (!ACTIVE.on || my !== gen || k === target) return;
            left--;
            var dur = left > 0 ? 170 : 620;          // sfogliata veloce, l'ultima pagina con calma
            turnOne(dir, dur, next);
          })();
        }
        function markTouched() {
          if (touched) return;
          touched = true; capLive = true;
          body.classList.remove("gz-notr");
          if (enterU > 0 && enterU < 1) { enterU = 1; setU(0, 1); k = Math.max(k, 1); render(); }
          enterU = 1;
        }

        /* -- trascinare / toccare -- */
        var drag = null;
        function sideOf(x) {
          var r = body.getBoundingClientRect();
          if (single) return x - r.left < r.width / 2 ? -1 : 1;
          return x < r.left + r.width / 2 ? -1 : 1;
        }
        function onDown(e) {
          if (e.button != null && e.button !== 0) return;
          gen++;
          if (anim) finishAnim();
          clearHover();
          drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), side: sideOf(e.clientX), locked: false, dead: false, i: -1, dir: 0, vx: 0, lx: e.clientX, lt: performance.now() };
        }
        function onMove(e) {
          if (!drag) { if (e.pointerType === "mouse") hoverAt(e); return; }
          if (e.pointerId !== drag.id || drag.dead) return;
          var dx = e.clientX - drag.x, dy = e.clientY - drag.y, now = performance.now();
          if (!drag.locked) {
            if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
            if (Math.abs(dy) > Math.abs(dx)) { drag.dead = true; return; }     // è uno scroll verticale
            // direzione: in modalità pagina singola decide il verso del trascinamento, nello spread la pagina presa
            var dir = single ? (dx < 0 ? 1 : -1) : drag.side;
            if (dir > 0 && k >= maxK) { drag.dead = true; return; }
            if (dir < 0 && k <= 0) { drag.dead = true; return; }
            markTouched();
            drag.locked = true; drag.dir = dir;
            try { stage.setPointerCapture(e.pointerId); } catch (err) { /* già rilasciato */ }
            if (dir > 0) { drag.i = k; }
            else { drag.i = k - 1; k = drag.i; render(k + 1); setU(drag.i, 1); }
            units[drag.i].el.style.zIndex = zOf(drag.i, true);
            stage.classList.add("is-dragging");
          }
          var dt = Math.max(1, now - drag.lt);
          drag.vx = drag.vx * 0.6 + ((e.clientX - drag.lx) / dt) * 0.4; drag.lx = e.clientX; drag.lt = now;
          var u = drag.dir > 0 ? clamp(-dx / pageW, 0, 1) : 1 - clamp(dx / pageW, 0, 1);
          drawTurn(drag.i, u);
          e.preventDefault();
        }
        function onUp(e) {
          if (!drag || e.pointerId !== drag.id) return;
          var d = drag; drag = null;
          stage.classList.remove("is-dragging");
          try { if (stage.hasPointerCapture && stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId); } catch (err) { /* niente */ }
          if (!d.locked) {
            if (d.dead || e.type === "pointercancel") return;
            var dx = e.clientX - d.x, dy = e.clientY - d.y;
            if (Math.abs(dx) < 10 && Math.abs(dy) < 10) go(k + d.side, true);     // tocco / clic
            return;
          }
          var U = units[d.i], u = U.u, cancel = e.type === "pointercancel";
          if (d.dir > 0) {
            var fwd = !cancel && (u > 1 / 3 || d.vx < -0.5);
            startAnim(d.i, u, fwd ? 1 : 0, fwd ? 520 * (1 - u) + 200 : 420, null, function () { if (fwd) k = d.i + 1; render(); });
          } else {
            var back = !cancel && (u < 2 / 3 || d.vx > 0.5);
            startAnim(d.i, u, back ? 0 : 1, back ? 520 * u + 200 : 420, null, function () { if (!back) k = d.i + 1; render(); });
          }
        }
        ctx.on(stage, "pointerdown", onDown);
        ctx.on(stage, "pointermove", onMove);
        ctx.on(stage, "pointerup", onUp);
        ctx.on(stage, "pointercancel", onUp);
        ctx.on(stage, "lostpointercapture", function (e) { if (e.target === stage && drag && drag.locked && e.pointerId === drag.id) onUp({ pointerId: e.pointerId, type: "pointercancel", clientX: drag.lx, clientY: drag.y }); });
        ctx.on(stage, "dragstart", function (e) { e.preventDefault(); });

        /* -- angolo che si solleva al passaggio del mouse (solo puntatore preciso) -- */
        var hoverAnim = 0;
        function hoverTo(i, u) {
          cancelAnimationFrame(hoverAnim);
          var U = units[i]; if (!U) return;
          var from = U.u, t0 = performance.now();
          U.el.style.zIndex = zOf(i, true);
          (function st() {
            if (!ACTIVE.on || anim || drag) return;
            var q = Math.min(1, (performance.now() - t0) / 220), v = from + (u - from) * E.out(q);
            setU(i, v);
            if (q < 1) hoverAnim = requestAnimationFrame(st);
            else if ((i < k && u === 1) || (i >= k && u === 0)) U.el.style.zIndex = zOf(i, false);
          })();
        }
        function clearHover() {
          cancelAnimationFrame(hoverAnim);
          if (hoverU) { var h = hoverU; hoverU = null; if (!anim) { setU(h.i, h.rest); units[h.i] && (units[h.i].el.style.zIndex = zOf(h.i, false)); } }
          stage.classList.remove("is-grab");
        }
        function hoverAt(e) {
          if (!ctx.finePointer || reduce || anim || single) return;
          var r = body.getBoundingClientRect(), x = e.clientX - r.left, pw = r.width / 2, want = null;
          if (x > r.width - pw * 0.18 && k < maxK) want = { i: k, rest: 0, lift: 14 / 180 };
          else if (x < pw * 0.18 && k > 0) want = { i: k - 1, rest: 1, lift: 1 - 14 / 180 };
          if (want && hoverU && hoverU.i === want.i) return;
          if (hoverU) { var h = hoverU; hoverU = null; hoverTo(h.i, h.rest); }
          if (want) { hoverU = want; hoverTo(want.i, want.lift); }
          stage.classList.toggle("is-grab", !!want);
        }
        ctx.on(stage, "pointerleave", function (e) { if (e.pointerType === "mouse" && !drag && hoverU) { var h = hoverU; hoverU = null; hoverTo(h.i, h.rest); stage.classList.remove("is-grab"); } });

        /* -- tastiera, bottoni, indice -- */
        ctx.on(sec, "keydown", function (e) {
          var t = e.target; if (t && t.closest && t.closest("input,textarea,select")) return;
          var key = e.key, to = null;
          if (key === "ArrowRight") to = k + 1; else if (key === "ArrowLeft") to = k - 1;
          else if (key === "Home" && t === stage) to = 0; else if (key === "End" && t === stage) to = maxK;
          if (to == null) return;
          e.preventDefault(); e.stopPropagation();
          go(to, true);
        });
        ctx.on(prevB, "click", function () { if (k > 0) go(k - 1, true); });
        ctx.on(nextB, "click", function () { if (k < maxK) go(k + 1, true); });
        tilesEl.forEach(function (t) { ctx.on(t, "click", function () { go(kOfN(+t.getAttribute("data-n")), true); }); });

        /* -- misure e modalità (spread / pagina singola) -- */
        function layout() {
          var wasSingle = single, n = nOfK(k);
          single = ctx.bp() === "mobile";
          var wrapW = stage.parentNode.clientWidth;
          var AR = G.pageAR, vh = window.innerHeight;
          if (single) { pageH = Math.min(wrapW / AR, vh * .64); pageW = pageH * AR; }
          else { pageH = Math.min(vh * .62, 682, (wrapW / 2) / AR); pageW = pageH * AR; }
          stage.style.setProperty("--pw", pageW.toFixed(1) + "px");
          stage.style.setProperty("--ph", pageH.toFixed(1) + "px");
          if (wasSingle !== single || !units.length) {
            if (anim) finishAnim();
            var wasK = k;
            build();
            k = units.length ? (wasSingle !== single && units.length ? kOfN(n) : wasK) : 0;
            k = clamp(k, 0, maxK);
            render();
          }
        }
        layout();
        ctx.on(window, "resize", layout);

        /* -- apertura guidata dallo scroll, finché nessuno ha toccato la rivista -- */
        if (!reduce) {
          ctx.scrub(stage, function (p) {
            if (touched || anim || drag || hoverU) return;
            if (k > 1) return;
            var u = E.inOutSine(range(p, .16, .44));
            enterU = u;
            body.classList.add("gz-notr");
            capLive = false;
            if (u >= 1) { if (k !== 1) { k = 1; render(); } setU(0, 1); }
            else {
              if (k !== 0) { k = 0; render(); }
              if (u > 0) { units[0].el.style.zIndex = zOf(0, true); drawTurn(0, u); }
              else { setU(0, 0); units[0].el.style.zIndex = zOf(0, false); units[0].shades.forEach(function (s) { s.style.opacity = ""; }); if (cast) cast.style.opacity = "0"; }
              if (!single) body.style.transform = "translateX(" + (-25 * (1 - u)).toFixed(3) + "%)";
            }
            capLive = true;
            if (u >= 1) tryPeel();
          }, { mode: "cross", smooth: .2 });
        }
        /* -- suggerimento al tocco: la pagina si solleva e torna giù, una volta -- */
        var peelWanted = false, peelDone = false;
        function tryPeel() {
          if (!peelWanted || peelDone || touched || anim || drag || reduce) return;
          if (enterU > 0 && enterU < 1) return;
          if (k >= maxK) return;
          peelDone = true;
          var i = k;
          startAnim(i, 0, 0, 900, null, function () { setU(i, 0); render(); }, function (q) { return Math.sin(Math.PI * E.inOutSine(q)) * (22 / (single ? 95 : 180)); });
        }
        if (!ctx.finePointer && !reduce) {
          ctx.inView(stage, function () { peelWanted = true; ctx.after(350, tryPeel); }, null, { threshold: .5 });
        }
      })();

    }
  });

  function tileLabel(t, n) {
    if (n === 0) return t("Vai alla copertina", "Go to the cover");
    if (n === 9) return t("Vai al retro", "Go to the back cover");
    return t("Vai alle pagine ", "Go to pages ") + (8 + 2 * n) + "–" + (9 + 2 * n);
  }
  function spreadName(t, n) {
    if (n === 0) return t("Copertina", "Cover");
    if (n === 9) return t("Retro", "Back cover");
    return "pp. " + (8 + 2 * n) + "–" + (9 + 2 * n);
  }
})();
