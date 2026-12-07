/* =========================================================================
   Modulo ZODIAK — i quattro toni del moodboard diventano la notte, la ruota
   della home si apre nella griglia dei dodici segni, le schermate tornano
   un'app che si scorre. Dati (vettori ricalcati, misure, schermate):
   assets/projects/zodiak/module/data.js, generati da tools/modules/zodiak.py.
   ========================================================================= */
(function () {
  "use strict";
  var $ = function (s, r) { return r.querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call(r.querySelectorAll(s)); };
  var ROLES = ["testi e selezione", "tasti e segni", "menu e pannelli", "sfondo"];
  var ROLES_EN = ["text and selection", "buttons and signs", "menus and panels", "background"];
  /* in inglese: i nomi dei segni e le etichette restano quelli stampati nelle sue schermate, con la traduzione accanto */
  var SIGNS_EN = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
  var GLOSS_EN = { "Amore": "love", "Famiglia": "family", "Lavoro": "work", "Denaro": "money", "Benessere": "wellbeing", "Compatibilità": "compatibility", "Amicizia": "friendship" };
  var DARK = "#340D40", LIGHT = "#F0EFF4", MAUVE = "#9978A0", SOFT = "rgba(240,239,244,.66)";
  var BARS = [["Amore", 85, .22, .30], ["Famiglia", 95, .25, .33], ["Lavoro", 52, .28, .36], ["Denaro", 65, .36, .44], ["Benessere", 87, .40, .48]];
  var RINGS = [["Compatibilità", 58, .74, .82], ["Amore", 85, .80, .86], ["Amicizia", 90, .82, .88], ["Business", 78, .84, .90]];
  var ACQ = 10, NSCR = 12;

  function paths(ps, cls) { return ps.map(function (d) { return '<path' + (cls ? ' class="' + cls + '"' : "") + ' d="' + d + '"/>'; }).join(""); }
  function n1(v) { return (Math.round(v * 10) / 10).toString(); }
  function T(x, y, s, sy) { return "translate(" + n1(x) + "px," + n1(y) + "px)" + (s == null ? "" : " scale(" + s.toFixed(4) + (sy == null ? "" : "," + sy.toFixed(4)) + ")"); }
  function zdist(a, b) { var d = Math.abs(a - b) % 12; return Math.min(d, 12 - d); }
  function pad3(v) { return ("00" + Math.max(0, Math.round(v))).slice(-3); }
  /* etichetta stampata nella schermata + traduzione (solo in inglese) */
  function glossed(ctx, lab) {
    var g = ctx.lang === "en" && GLOSS_EN[lab];
    return ctx.esc(lab) + (g ? '<span class="zk-gl">' + g + "</span>" : "");
  }
  function devText(ctx, n) { return ctx.t("Schermata " + n + " di 12 dell'app Zodiak: premi per la successiva", "Zodiak app, screen " + n + " of 12: press for the next one"); }
  function tileSVG(Z, k) {
    var g = Z.glyphs[k];
    return '<svg viewBox="2 2 96 96" aria-hidden="true" focusable="false"><rect class="zk-tile__bg" x="2" y="2" width="96" height="96" rx="15.5"/>' +
      '<g class="zk-tile__g">' + paths(g.g) + '</g><g class="zk-tile__l">' + paths(g.l) + "</g></svg>";
  }

  IDL.register("zodiak", {
    deps: ["assets/projects/zodiak/module/data.js"],

    html: function (ctx) {
      var Z = window.ZODIAK, H = ctx.H, esc = ctx.esc, escA = ctx.escA, A = ctx.asset, t = ctx.t, en = ctx.lang === "en";
      if (!Z) return "";
      var pl = ctx.plates[0], W = Z.wheel, L = Z.logo;
      var roles = en ? ROLES_EN : ROLES;
      /* citazione dalla sua descrizione: in inglese resta l'originale, con la traduzione dichiarata */
      var quote = function (it, tr) {
        return '<p class="mod-sub zk-quote">«' + esc(it) + "» — " + t("dalla descrizione del progetto.", "from the project description.") +
          (en ? '<span class="zk-tr">Translation from Italian: “' + esc(tr) + "”</span>" : "") + "</p>";
      };
      var steps = function (list) { return '<ol class="mod-steps zk-steps">' + list.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>"; };
      var legend = '<ul class="zk-legend" aria-label="' + escA(t("I quattro toni dell'app", "The app's four tones")) + '">' + Z.tones.map(function (c, i) {
        return '<li><i style="background:' + c + '"></i><span class="mono">' + c + " · " + roles[i] + "</span></li>";
      }).join("") + "</ul>";
      var logo = '<svg class="zk-logo" viewBox="0 0 ' + L.w + " " + L.h + '" role="img" aria-label="' + escA(t("Logo Zodiak", "Zodiak logo")) + '"><g class="zk-logo__planet">' + paths(L.planet) + '</g><g class="zk-logo__word">' + paths(L.word, "zk-logo__l") + "</g></svg>";

      /* 01 — quattro toni di notte */
      var c1 = '<div class="mod-pin zk-ch zk-c1" data-scene style="--len:220;--len-m:190"><div class="mod-stick zk-stick">' +
        '<div class="zk-field" aria-hidden="true"><div class="zk-mb"><img class="zk-mb__img" src="' + pl.src + '-1000.webp" srcset="' + pl.src + "-1000.webp 1000w, " + pl.src + '-2000.webp 1832w" sizes="100vw" alt="" decoding="async"></div>' +
          [0, 1, 2, 3].map(function (k) { return '<i class="zk-sq" style="background:' + Z.tones[k] + '"></i>'; }).join("") + "</div>" +
        '<div class="mod-head zk-head">' +
          '<h3 class="cs-h">' + H(t("Quattro toni di notte", "Four night tones")) + "</h3>" +
          '<p class="mod-lede">' + t("I quattro toni del moodboard sono gli stessi dell'app: sfondo, pannelli, tasti e testi.", "The four tones of the moodboard are the same as the app's: background, panels, buttons and text.") + "</p>" +
          steps(t(["Il moodboard", "Quattro toni", "Il cielo di Zodiak"], ["The moodboard", "Four tones", "The Zodiak sky"])) +
          quote("La scelta dei colori si concentra sui toni viola, evocativi del mistero dell'universo…", "The choice of colours focuses on shades of purple, evocative of the mystery of the universe…") +
          legend +
        "</div>" +
        '<div class="zk-stage"></div>' + logo +
        '<p class="zk-tone mono" aria-hidden="true"></p>' +
        '<span class="mod-hint zk-hint" aria-hidden="true">' + t("Scorri: scende la notte ↓", "Scroll: night falls ↓") + '</span><span class="mod-meter zk-meter" aria-hidden="true">01/04 · #F0EFF4</span>' +
        '<p class="sr-only">' + t("Il moodboard di Zodiak, con immagini a tema cosmico e notturno, e i suoi quattro campioni di colore: #F0EFF4, #9978A0, #562365 e #340D40. Sono gli stessi colori dell'interfaccia dell'app.", "The Zodiak moodboard, with cosmic and night-time images, and its four colour swatches: #F0EFF4, #9978A0, #562365 and #340D40. They are the same colours as the app's interface.") + "</p>" +
      "</div></div>";

      /* 02 — dodici segni (momento firma) */
      var rings = W.rings.map(function (r) { return '<circle cx="' + W.c[0] + '" cy="' + W.c[1] + '" r="' + r[0] + '" stroke-width="' + r[1] + '"/>'; }).join("");
      var divs = [];
      for (var d = 0; d < 12; d++) {
        var a = d * Math.PI / 6, s = Math.sin(a), c = Math.cos(a);
        divs.push('<line x1="' + n1(W.c[0] + W.div[0] * s) + '" y1="' + n1(W.c[1] - W.div[0] * c) + '" x2="' + n1(W.c[0] + W.div[1] * s) + '" y2="' + n1(W.c[1] - W.div[1] * c) + '"/>');
      }
      var wglyphs = W.glyphs.map(function (g, k) { return '<g class="zk-wgl" data-k="' + k + '">' + paths(g) + "</g>"; }).join("");
      var parts = W.stars.map(function (s) { return '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="' + s[2] + '"/>'; }).join("");
      var vec = '<svg class="zk-wheel__vec" viewBox="0 0 ' + W.n + " " + W.n + '" aria-hidden="true" focusable="false">' +
        '<g class="zk-wheel__geo">' + rings + divs.join("") + "</g>" +
        '<polygon class="zk-wheel__sun" points="' + W.sun + '"/>' +
        '<g class="zk-wheel__gls" stroke-width="' + W.stroke + '">' + wglyphs + "</g>" +
        '<g class="zk-wheel__pt">' + parts + "</g></svg>";
      var tiles = Z.glyphs.map(function (g, k) {
        return '<button type="button" class="zk-tile" data-k="' + k + '" aria-pressed="' + (k === ACQ) + '" tabindex="' + (k === ACQ ? 0 : -1) + '" aria-label="' + escA(en ? g.n + " (" + SIGNS_EN[k] + ")" : g.n) + '">' + tileSVG(Z, k) + "</button>";
      }).join("");
      var hd = Z.heading;
      var c2 = '<div class="mod-pin zk-ch zk-c2" data-scene style="--len:260;--len-m:220"><div class="mod-stick zk-stick">' +
        '<div class="mod-head zk-head">' +
          '<h3 class="cs-h">' + H(t("Dodici segni", "Twelve signs")) + "</h3>" +
          '<p class="mod-lede">' + t("La ruota dello zodiaco della home e la griglia dei dodici segni, unite in un solo gesto.", "The zodiac wheel from the home screen and the grid of the twelve signs, joined in a single gesture.") + "</p>" +
          steps(t(["La ruota", "Il segno", "La griglia"], ["The wheel", "The sign", "The grid"])) +
          '<p class="mod-sub zk-sub2">' + t("Passa sopra un segno, toccalo o scegli con le frecce: si accende come l'Acquario nella schermata originale.", "Hover over a sign, tap it or choose with the arrow keys: it lights up like Aquarius on the original screen.") + "</p>" +
          '<p class="zk-ro2" aria-hidden="true"><span class="zk-ro2__i mono">01/12</span><b class="zk-ro2__n">Ariete</b>' + (en ? '<span class="zk-ro2__e mono">' + SIGNS_EN[0] + "</span>" : "") + "</p>" +
        "</div>" +
        '<div class="zk-stage"></div>' +
        '<div class="zk-wheel" role="img" aria-label="' + escA(t("La ruota della home di Zodiak, con le dodici costellazioni", "The wheel from the Zodiak home screen, with the twelve constellations")) + '">' +
          '<div class="zk-wheel__rot"><img class="zk-wheel__sky" src="' + A("wheel_sky.webp") + '" alt="" loading="lazy" decoding="async">' + vec + "</div>" +
          '<div class="zk-wheel__lit"><img src="' + A("wheel_sky.webp") + '" alt="" loading="lazy" decoding="async"></div>' +
        "</div>" +
        '<span class="zk-pointer" aria-hidden="true"></span>' +
        '<svg class="zk-heading" viewBox="0 0 ' + hd.w + " " + hd.h + '" role="img" aria-label="' + escA(t("Titolo della schermata: Scegli il tuo segno e guarda l'oroscopo", "Screen title, in Italian: “Scegli il tuo segno e guarda l'oroscopo” (choose your sign and see your horoscope)")) + '">' + paths(hd.paths) + "</svg>" +
        '<div class="zk-grid" role="group" aria-label="' + escA(t("I dodici segni: scegli un segno", "The twelve signs: choose a sign")) + '" data-keys>' + tiles + "</div>" +
        '<p class="sr-only zk-live" aria-live="polite"></p>' +
        '<span class="mod-hint zk-hint" aria-hidden="true">' + t("Scorri: la ruota gira ↓", "Scroll: the wheel turns ↓") + '</span><span class="mod-meter zk-meter" aria-hidden="true">000°</span>' +
      "</div></div>";

      /* 03 — nelle mani */
      var det = Z.det, res = Z.res, sc = Z.screen, tb = Z.glyphs[ACQ].bb;
      var bars = det.bars.map(function (b) {
        return '<img class="zk-bar" src="' + A("bar_" + b.n + ".webp") + '" alt="" loading="lazy" decoding="async" style="left:' + b.box[0] + "px;top:" + b.box[1] + "px;width:" + b.box[2] + "px;height:" + b.box[3] + 'px">';
      }).join("");
      var arcs = res.rings.map(function (r) {
        return '<img class="zk-arc" src="' + A("arc_" + r.n + ".webp") + '" alt="" loading="lazy" decoding="async" style="left:' + r.box[0] + "px;top:" + r.box[1] + "px;width:" + r.box[2] + "px;height:" + r.box[3] + 'px">';
      }).join("");
      var detL = '<div class="zk-L zk-L--det"><div class="zk-L__scroll"><img src="' + A("detail_base.webp") + '" alt="" loading="lazy" decoding="async" style="width:' + sc[0] + "px;height:" + det.h + 'px">' + bars + "</div></div>";
      var phone = function (cls, inner) {
        return '<div class="zk-phone ' + cls + '"><div class="zk-scr"><div class="zk-scr__in">' + inner + '<span class="zk-notch" aria-hidden="true"></span></div></div></div>';
      };
      var main = phone("zk-phone--main",
        '<div class="zk-L zk-L--grid"><img src="' + A("s05.webp") + '" alt="" loading="lazy" decoding="async"></div>' +
        detL +
        '<div class="zk-L zk-L--tile"><span class="zk-ftile"></span><svg class="zk-fglyph" viewBox="' + tb[0] + " " + tb[1] + " " + (tb[2] - tb[0]) + " " + (tb[3] - tb[1]) + '" aria-hidden="true" focusable="false" style="left:' + (116 + tb[0] - 2) + "px;top:" + (588 + tb[1] - 2) + "px;width:" + (tb[2] - tb[0]) + "px;height:" + (tb[3] - tb[1]) + 'px">' + paths(Z.glyphs[ACQ].g) + "</svg></div>" +
        '<div class="zk-L zk-L--cmp"><img src="' + A("s09.webp") + '" alt="" loading="lazy" decoding="async"><img class="zk-btn" src="' + A("btn_pressed.webp") + '" alt="" loading="lazy" decoding="async" style="left:' + Z.btn[0] + "px;top:" + Z.btn[1] + "px;width:" + Z.btn[2] + "px;height:" + Z.btn[3] + 'px"></div>' +
        '<div class="zk-L zk-L--res"><div class="zk-L__scroll"><img src="' + A("result_base.webp") + '" alt="" loading="lazy" decoding="async" style="width:' + sc[0] + "px;height:" + res.h + 'px">' + arcs + "</div></div>" +
        '<div class="zk-L zk-L--browse"><img alt="" decoding="async"><img alt="" decoding="async"></div>');
      var twin = phone("zk-phone--twin", detL.replace("zk-L zk-L--det", "zk-L zk-L--det zk-L--on"));
      var row = function (lab) { return '<div class="zk-ro3__row"><dt class="mono">' + glossed(ctx, lab) + '</dt><dd><b>0</b>%</dd></div>'; };
      var ro3 = '<div class="zk-ro3" aria-hidden="true">' +
        '<div class="zk-ro3__a"><p class="zk-ro3__cap mono">' + t("Oroscopo · Acquario", "Horoscope · Aquarius") + '</p><dl>' + BARS.map(function (b) { return row(b[0]); }).join("") + "</dl></div>" +
        '<div class="zk-ro3__b"><p class="zk-ro3__cap mono">' + t("Acquario + Sagittario", "Aquarius + Sagittarius") + '</p><p class="zk-ro3__big"><b>0</b>%</p><dl>' + RINGS.slice(1).map(function (r) { return row(r[0]); }).join("") + "</dl></div>" +
      "</div>";
      var c3 = '<div class="mod-pin zk-ch zk-c3" data-scene style="--len:260;--len-m:210"><div class="mod-stick zk-stick">' +
        '<div class="mod-head zk-head">' +
          '<h3 class="cs-h">' + H(t("Nelle mani", "In users' hands")) + "</h3>" +
          '<p class="mod-lede">' + t("Le schermate del progetto, ricomposte in un'app che si scorre: l'oroscopo dell'Acquario e la compatibilità con il Sagittario.", "The project's screens, reassembled into an app you can scroll: the Aquarius horoscope and its compatibility with Sagittarius.") + "</p>" +
          steps(t(["Oroscopo", "Acquario", "Compatibilità", "58%"], ["Horoscope", "Aquarius", "Compatibility", "58%"])) +
          quote("…portare la magia dell'astrologia direttamente nelle mani degli utenti…", "…bringing the magic of astrology directly into users' hands…") +
          ro3 +
        "</div>" +
        '<div class="zk-stage"></div>' +
        '<div class="zk-device" role="button" tabindex="0" data-keys aria-label="' + escA(devText(ctx, 5)) + '">' + main + "</div>" + twin +
        '<div class="zk-ro3m" aria-hidden="true"><span><i class="mono"></i><b></b></span><span><i class="mono"></i><b></b></span><span><i class="mono"></i><b></b></span></div>' +
        '<p class="sr-only">' + t("Oroscopo dell'Acquario: Amore 85%, Famiglia 95%, Lavoro 52%, Denaro 65%, Benessere 87%. Compatibilità tra Acquario e Sagittario: 58%; Amore 85%, Amicizia 90%, Business 78%.", "Aquarius horoscope: love 85%, family 95%, work 52%, money 65%, wellbeing 87%. Compatibility between Aquarius and Sagittarius: 58%; love 85%, friendship 90%, business 78%. On the screens these labels are in Italian.") + "</p>" +
        '<span class="mod-hint zk-hint" aria-hidden="true">' + t("Tocca o clicca il telefono, oppure usa ← →, per sfogliare le dodici schermate.", "Tap or click the phone, or use ← →, to browse the twelve screens.") + '</span><span class="mod-meter zk-meter" aria-hidden="true">05/12</span>' +
      "</div></div>";

      return '<section class="zk" aria-label="' + escA(t("Zodiak: i quattro toni, i dodici segni e l'app", "Zodiak: the four tones, the twelve signs and the app")) + '">' +
        '<div class="zk-sky" aria-hidden="true"><canvas></canvas></div>' + c1 + c2 + c3 +
        '<p class="mod-note zk-note">' + t("Schermate e colori originali del progetto, ricomposti in un percorso navigabile. Animazione realizzata per questo portfolio a partire dalle tavole del progetto. I valori sono quelli stampati nelle tavole.", "Original screens and colours from the project, reassembled into a browsable sequence. Animation built for this portfolio from the project plates. The values are the ones printed on the plates.") + "</p>" +
      "</section>";
    },

    init: function (root, ctx) {
      var Z = window.ZODIAK, E = ctx.ease, range = ctx.range, lerp = ctx.lerp, clamp = ctx.clamp, mix = ctx.mix, reduce = ctx.reduce, pad2 = ctx.pad2, en = ctx.lang === "en";
      var bp = "";
      function setBp() {
        var b = ctx.bp(); if (b === bp) return;
        root.classList.remove("zk--desktop", "zk--tablet", "zk--mobile");
        root.classList.add("zk--" + b); bp = b;
      }
      setBp();
      function measure(stick, stage) {
        var s = stick.getBoundingClientRect(); if (!s.width || !s.height) return null;
        var a = stage.getBoundingClientRect(), band = 48, top = bp === "desktop" ? 10 : 6;
        return { W: s.width, H: s.height, x: a.left - s.left, y: a.top - s.top + top, w: a.width, h: Math.max(80, a.height - band - top), sl: s.left, st: s.top };
      }
      function setRect(el, x, y, w, h) { var st = el.style; st.left = n1(x) + "px"; st.top = n1(y) + "px"; if (w != null) st.width = n1(w) + "px"; if (h != null) st.height = n1(h) + "px"; }
      function vis(el, on) { el.style.visibility = on ? "visible" : "hidden"; }
      function setSteps(list, s) { list.forEach(function (li, i) { li.classList.toggle("is-on", reduce || i === s); }); }
      function scrollToP(pin, p) {
        var sc = ctx.scroller, r = pin.getBoundingClientRect(), sr = sc.getBoundingClientRect();
        var top = r.top - sr.top + sc.scrollTop, vh = sc.clientHeight;
        sc.scrollTop = top + p * Math.max(0, r.height - vh);
      }

      /* ================= cielo persistente: le stelle di Ilaria ================= */
      var skyEl = $(".zk-sky", root), cv = $("canvas", skyEl), g2 = cv.getContext("2d"), sky = { w: 0, h: 0, dpr: 1, stars: [], P: 0, t: 0 };
      function rnd(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
      function skyLayout() {
        var w = root.clientWidth, h = skyEl.clientHeight; if (!w || !h) return false;
        var dpr = Math.min(2, window.devicePixelRatio || 1);
        if (w === sky.w && h === sky.h && dpr === sky.dpr) return;
        sky.w = w; sky.h = h; sky.dpr = dpr;
        cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
        var R = rnd(72), n = Math.round(clamp(w * h / 9000, 40, 160)), Zs = [.35, .65, 1];
        sky.stars = [];
        for (var i = 0; i < n; i++) {
          var t = R(), ring = t > .9, big = t > .6 && !ring;
          sky.stars.push({ x: R() * w, y: R() * h, z: Zs[Math.floor(R() * 3)], ring: ring,
            r: ring ? 3 + R() * 1.5 : (big ? 1.3 + R() * .9 : .6 + R() * .5),
            tw: !ring && R() < .2, per: 2400 + R() * 1800, ph: R() * 6.283 });
        }
      }
      function dim(v, a0, a1) { return .28 + .72 * range(v, a0, a1); }   /* stelle attenuate sotto i testi */
      function skyDraw() {
        var w = sky.w, h = sky.h; if (!w) return;
        g2.setTransform(sky.dpr, 0, 0, sky.dpr, 0, 0);
        g2.clearRect(0, 0, w, h);
        g2.fillStyle = LIGHT; g2.strokeStyle = LIGHT; g2.lineWidth = 1;
        for (var i = 0; i < sky.stars.length; i++) {
          var s = sky.stars[i], y = s.y - sky.P * h * .15 * s.z;
          y = ((y % h) + h) % h;
          var a = (.45 + .55 * s.z) * (bp === "desktop" ? dim(s.x / w, .40, .47) : dim(y / h, .34, .44));
          if (s.tw && !reduce) a *= .55 + .45 * Math.sin(sky.t / s.per * 6.283 + s.ph);
          g2.globalAlpha = a;
          g2.beginPath(); g2.arc(s.x, y, s.r, 0, 6.283);
          if (s.ring) g2.stroke(); else g2.fill();
        }
        g2.globalAlpha = 1;
      }
      ctx.scrub(root, function (P) { sky.P = P; skyDraw(); }, { mode: "cross", layout: skyLayout });
      var lastTw = 0;
      ctx.loop(skyEl, function (t) { if (t - lastTw < 33) return; lastTw = t; sky.t = t; skyDraw(); });

      /* ================= 01 — quattro toni di notte ================= */
      var c1 = $(".zk-c1", root), st1 = $(".zk-stick", c1), stage1 = $(".zk-stage", c1), head1 = $(".zk-head", c1);
      var field = $(".zk-field", c1), mbWrap = $(".zk-mb", c1), mbImg = $(".zk-mb__img", c1), sqs = $$(".zk-sq", c1);
      var logo = $(".zk-logo", c1), planet = $(".zk-logo__planet", c1), letters = $$(".zk-logo__l", c1);
      var legend = $(".zk-legend", c1), toneLine = $(".zk-tone", c1), hint1 = $(".zk-hint", c1), meter1 = $(".zk-meter", c1);
      var clipC = null, clipH = null, clone = null, steps1 = [], legItems = [], legEls = [legend], g1 = null;
      var SQF = [1, .72, .46, .24];
      function buildClone() {
        if (clone) clone.remove();
        clone = head1.cloneNode(true);
        clone.classList.add("zk-head--ink"); clone.setAttribute("aria-hidden", "true");
        $$(".cs-n", clone).forEach(function (n) { var s = document.createElement("span"); s.textContent = n.textContent; n.replaceWith(s); });
        $$("[id]", clone).forEach(function (e) { e.removeAttribute("id"); });
        var h3 = $("h3", clone), dv = document.createElement("div"); dv.className = h3.className; dv.innerHTML = h3.innerHTML; h3.replaceWith(dv);
        head1.after(clone); clipC = clipH = null;
        steps1 = [$$(".zk-steps li", head1), $$(".zk-steps li", clone)];
        legItems = [$$(".zk-legend li", head1), $$(".zk-legend li", clone)];
        legEls = [legend].concat($$(".zk-legend", clone));
      }
      function lay1() {
        setBp();
        if (bp === "desktop") { if (legend.parentNode !== head1) head1.appendChild(legend); }
        else if (legend.parentNode !== st1) st1.insertBefore(legend, toneLine);
        var m = measure(st1, stage1); if (!m) return false;
        var mw = Math.min(m.w, 1.8 * m.h), ms = mw / Z.mb.w, mh = Z.mb.h * ms;
        var mx = m.x + (m.w - mw) / 2, my = m.y + (m.h - mh) / 2;
        var sw = Z.mb.sw.map(function (r) { return { x: mx + r[0] * ms, y: my + r[1] * ms, w: r[2] * ms, h: r[3] * ms }; });
        var r0x = (sw[0].x + sw[3].x + sw[3].w) / 2, r0y = (sw[0].y + sw[0].h / 2 + sw[3].y + sw[3].h / 2) / 2;
        var Cx = m.x + m.w / 2, Cy = m.y + m.h / 2, U = .62 * Math.min(m.w, m.h);
        var cover = 2 * Math.max(Cx, m.W - Cx, Cy, m.H - Cy);
        setRect(mbImg, mx, my, mw, mh);
        mbImg.style.transformOrigin = n1(r0x - mx) + "px " + n1(r0y - my) + "px";
        mbWrap.style.clipPath = "inset(" + n1(m.y) + "px " + n1(m.W - m.x - m.w) + "px " + n1(Math.max(0, m.H - m.y - m.h - 48)) + "px " + n1(m.x) + "px)";
        var nest = SQF.map(function (f) { return { x: Cx - U * f / 2, y: Cy - U * f / 2, w: U * f, h: U * f }; });
        sqs.forEach(function (q, k) { setRect(q, nest[k].x, nest[k].y, nest[k].w, nest[k].h); });
        var mob = bp === "mobile";
        var lw = Math.min(bp === "desktop" ? 480 : 520, m.w * (mob ? .86 : .7)), lh = lw * Z.logo.h / Z.logo.w;
        var legH = bp === "desktop" ? 0 : 64, ly = Cy - lh / 2 - legH / 2;
        setRect(logo, Cx - lw / 2, ly, lw, lh);
        if (bp !== "desktop") setRect(legend, m.x, ly + lh + 26, m.w);
        setRect(toneLine, m.x, Cy + U / 2 + 16, m.w);
        var hr = head1.getBoundingClientRect();
        g1 = { m: m, sw: sw, r0x: r0x, r0y: r0y, Sd: .86 * m.w / (sw[3].x + sw[3].w - sw[0].x), Cx: Cx, Cy: Cy, U: U, nest: nest,
          cover: cover, Zmax: cover / (.24 * U) * 1.04, hx: hr.left - m.sl, hy: hr.top - m.st, hw: hr.width, hh: hr.height,
          lx: Cx - lw / 2, ly: ly, lw: lw, lh: lh, legY: ly + lh + 26 };
        buildClone();
        var mr = meter1.getBoundingClientRect(), hn = hint1.getBoundingClientRect(), tl = toneLine.getBoundingClientRect();
        g1.pts = { meter: [mr.left - m.sl + mr.width / 2, mr.top - m.st + mr.height / 2], hint: [hn.left - m.sl + 20, hn.top - m.st + hn.height / 2], tone: [Cx, tl.top - m.st + 8] };
      }
      function rectT(q, b, r) { q.style.transform = T(r.x - b.x, r.y - b.y, r.w / b.w, r.h / b.h); }
      function inkFor(tone) { return tone === 0 || tone === 1 ? DARK : null; }
      function c1fn(p, info) {
        if (!g1) return;
        var G = g1, m = G.m, isSt = info && info.isStatic, k, q;
        var s1 = p < .22 ? 0 : (p < .80 ? 1 : 2);
        steps1.forEach(function (l) { setSteps(l, s1); });
        if (isSt) {                                  /* stato statico: il cielo, il marchio, i quattro toni annidati */
          field.style.background = "transparent"; vis(mbWrap, false);
          var Us = Math.min(140, .26 * m.h), my2 = G.ly - 26 - Us / 2 - (bp === "desktop" ? 30 : 10);
          if (bp !== "desktop") {                    /* testa più lunga (es. la traduzione inglese): i quadrati non la toccano */
            var top2 = G.hy + G.hh + 18;
            if (my2 - Us / 2 < top2) { Us = Math.max(60, Math.min(Us, G.ly - 22 - top2)); my2 = Math.max(my2, top2 + Us / 2); }
          }
          sqs.forEach(function (q2, j) { vis(q2, true); rectT(q2, G.nest[j], { x: G.Cx - Us * SQF[j] / 2, y: my2 - Us * SQF[j] / 2, w: Us * SQF[j], h: Us * SQF[j] }); });
          planet.style.opacity = "1"; planet.style.transform = "none"; planet.style.clipPath = "none";
          letters.forEach(function (l) { l.style.clipPath = "none"; });
          logo.style.opacity = "1"; legEls.forEach(function (l) { l.style.opacity = "1"; });
          legItems.forEach(function (l) { l.forEach(function (li) { li.classList.add("is-lit"); }); });
          if (clone) clone.style.clipPath = "inset(0 0 100% 0)";
          toneLine.style.opacity = "0";
          return;
        }
        /* carrello sul moodboard */
        var e = E.inOutSine(range(p, .05, .26)), s = lerp(1, G.Sd, e), cx = lerp(G.r0x, G.Cx, e), cy = lerp(G.r0y, G.Cy, e);
        mbImg.style.transform = T(cx - G.r0x, cy - G.r0y, s);
        var ph = 1 - E["in"](range(p, .14, .26));
        mbImg.style.opacity = String(ph); vis(mbWrap, ph > 0);
        /* annidamento + caduta nei toni */
        var Zf = Math.exp(Math.log(G.Zmax) * E.inOutSine(range(p, .38, .76)));
        var rects = [], c = -1;
        for (k = 0; k < 4; k++) {
          var sr = G.sw[k], dr = { x: cx + (sr.x - G.r0x) * s, y: cy + (sr.y - G.r0y) * s, w: sr.w * s, h: sr.h * s };
          var side = G.U * SQF[k] * Zf, nz = { x: G.Cx - side / 2, y: G.Cy - side / 2, w: side, h: side };
          var t = E.out(range(p, .22 + .025 * k, .34 + .025 * k));
          rects.push({ x: lerp(dr.x, nz.x, t), y: lerp(dr.y, nz.y, t), w: lerp(dr.w, nz.w, t), h: lerp(dr.h, nz.h, t), t: t, side: side });
          if (t >= 1 && side >= G.cover) c = k;
        }
        var night = range(p, .76, .84);
        for (k = 0; k < 4; k++) {
          q = sqs[k];
          if (p >= .76 || k < c) { vis(q, false); continue; }
          vis(q, true);
          var rk = rects[k], x0c = Math.max(0, rk.x), y0c = Math.max(0, rk.y);      /* ritaglio allo schermo: niente livelli giganti */
          rectT(q, G.nest[k], k === c ? { x: 0, y: 0, w: m.W, h: m.H } : { x: x0c, y: y0c, w: Math.max(.5, Math.min(m.W, rk.x + rk.w) - x0c), h: Math.max(.5, Math.min(m.H, rk.y + rk.h) - y0c) });
        }
        if (p >= .76) field.style.background = "rgba(52,13,64," + (1 - E.out(night)).toFixed(3) + ")";
        else field.style.background = c < 0 ? "#0B0B0C" : Z.tones[c];
        /* tono sotto un punto (per l'inchiostro di testi piccoli) */
        function toneAt(pt) {
          if (p >= .76) return 3;
          for (var j = 3; j >= 0; j--) {
            if (j < c) break;
            if (j === c) return j;
            var r = rects[j];
            if (r.t > 0 && pt[0] >= r.x && pt[0] <= r.x + r.w && pt[1] >= r.y && pt[1] <= r.y + r.h) return j;
          }
          return -1;
        }
        /* il testo cambia inchiostro esattamente lungo il bordo dei quadrati: la copia scura vede solo
           l'anello chiaro (quadrato 0 meno quadrato 2), l'originale tutto il resto */
        if (clone) {
          var ring = null;
          if (p >= .30 && p < .76) {
            var hx = G.hx, hy = G.hy, BIG = 1e5;
            var outer = c >= 0 ? { x: -BIG, y: -BIG, w: 2 * BIG, h: 2 * BIG } : (rects[0].t >= 1 ? rects[0] : null);
            var inner = c >= 2 ? null : (rects[2].t >= 1 ? rects[2] : null);
            var P_ = function (r, rev) {
              var x0 = n1(r.x - hx) + "px", y0 = n1(r.y - hy) + "px", x1 = n1(r.x + r.w - hx) + "px", y1 = n1(r.y + r.h - hy) + "px";
              return rev ? [x0 + " " + y0, x0 + " " + y1, x1 + " " + y1, x1 + " " + y0, x0 + " " + y0] : [x0 + " " + y0, x1 + " " + y0, x1 + " " + y1, x0 + " " + y1, x0 + " " + y0];
            };
            if (outer && c < 2) {
              ring = P_(outer, false);
              if (inner) ring = ring.concat(P_(inner, true), [ring[0]]);
            }
          }
          /* il bordo attraversa la testa solo per pochi fotogrammi: altrimenti nessun ritaglio (niente ridisegno) */
          var hb = { x: G.hx, y: G.hy, w: G.hw, h: G.hh };
          var rel = function (r) {
            if (!r) return 0;
            if (r.x <= hb.x && r.y <= hb.y && r.x + r.w >= hb.x + hb.w && r.y + r.h >= hb.y + hb.h) return 2;   // contiene
            if (r.x >= hb.x + hb.w || r.y >= hb.y + hb.h || r.x + r.w <= hb.x || r.y + r.h <= hb.y) return 0;  // fuori
            return 1;
          };
          var cc, hc;
          if (!ring) { cc = "inset(0 0 100% 0)"; hc = ""; }
          else {
            var ro = rel(outer), ri = c >= 2 ? 2 : rel(inner);
            if (ro !== 1 && ri !== 1) {
              var dark = ro === 2 && ri === 0;
              cc = dark ? "none" : "inset(0 0 100% 0)"; hc = dark ? "inset(0 0 100% 0)" : "";
            } else {
              cc = "polygon(evenodd, " + ring.join(", ") + ")";
              var H2 = 3e5, all = ["-" + H2 + "px -" + H2 + "px", H2 + "px -" + H2 + "px", H2 + "px " + H2 + "px", "-" + H2 + "px " + H2 + "px", "-" + H2 + "px -" + H2 + "px"];
              hc = "polygon(evenodd, " + all.concat(ring, [all[0]]).join(", ") + ")";
            }
          }
          if (cc !== clipC) { clone.style.clipPath = cc; clipC = cc; }
          if (hc !== clipH) { head1.style.clipPath = hc; clipH = hc; }
        }
        var tm = toneAt(G.pts.meter), th = toneAt(G.pts.hint), tt = toneAt(G.pts.tone);
        meter1.style.color = inkFor(tm) || SOFT; hint1.style.color = inkFor(th) || SOFT; toneLine.style.color = inkFor(tt) || LIGHT;
        /* legenda e misuratore: il tono che occupa più schermo */
        var dom = 0;
        if (p >= .38) {
          var best = -1, prevA = 0;
          for (var j2 = 3; j2 >= Math.max(0, c); j2--) {
            var r2 = j2 === c ? { x: 0, y: 0, w: m.W, h: m.H } : rects[j2];
            var iw = Math.max(0, Math.min(m.W, r2.x + r2.w) - Math.max(0, r2.x)), ih = Math.max(0, Math.min(m.H, r2.y + r2.h) - Math.max(0, r2.y));
            var ar = iw * ih, own = ar - prevA; prevA = ar;
            if (own > best) { best = own; dom = j2; }
          }
        }
        var lit = p >= .94 ? 4 : dom;
        var cur = Math.min(3, lit);
        legItems.forEach(function (l) { l.forEach(function (li, j) { li.classList.toggle("is-lit", lit === 4 || j === cur); }); });
        var lo = String(bp === "desktop" ? range(p, .30, .38) : range(p, .88, .94));
        legEls.forEach(function (l) { l.style.opacity = lo; });
        var tl = range(p, .30, .34) * (1 - range(p, .72, .76));
        toneLine.style.opacity = bp === "desktop" ? "0" : String(tl);
        if (tl > 0) toneLine.textContent = "0" + (cur + 1) + "/04 · " + Z.tones[cur] + " · " + (en ? ROLES_EN : ROLES)[cur];
        meter1.textContent = "0" + (p >= .94 ? 4 : cur + 1) + "/04 · " + Z.tones[p >= .94 ? 3 : cur];
        meter1.style.opacity = bp !== "desktop" && tl > 0 ? "0" : "1";
        hint1.style.opacity = p > .04 ? "0" : "1";
        /* il nome: pianeta e lettere */
        planet.style.opacity = String(range(p, .77, .81));
        var ps = lerp(.6, 1, E.outBack(range(p, .77, .84)));
        planet.style.transform = "scale(" + ps.toFixed(4) + ")";
        planet.style.clipPath = "inset(0 " + ((1 - E.out(range(p, .775, .83))) * 100).toFixed(1) + "% 0 0)";
        letters.forEach(function (l, i) {
          var t = E.out(range(p, .84 + .012 * i, .89 + .012 * i));
          l.style.clipPath = "inset(0 " + ((1 - t) * 100).toFixed(1) + "% 0 0)";
        });
        logo.style.opacity = p >= .77 ? "1" : "0";
      }
      ctx.scrub(c1, c1fn, { layout: lay1 });

      /* ================= 02 — dodici segni ================= */
      var c2 = $(".zk-c2", root), st2 = $(".zk-stick", c2), stage2 = $(".zk-stage", c2), head2 = $(".zk-head", c2);
      var wheel = $(".zk-wheel", c2), wrot = $(".zk-wheel__rot", c2), wsky = $(".zk-wheel__sky", c2), wlit = $(".zk-wheel__lit", c2), wlitImg = $("img", wlit);
      var wgeo = $(".zk-wheel__geo", c2), wsun = $(".zk-wheel__sun", c2), wgls = $$(".zk-wgl", c2), wpt = $(".zk-wheel__pt", c2), pointer = $(".zk-pointer", c2);
      var grid = $(".zk-grid", c2), tiles = $$(".zk-tile", c2), heading = $(".zk-heading", c2), ro2 = $(".zk-ro2", c2);
      var ro2i = $(".zk-ro2__i", c2), ro2n = $(".zk-ro2__n", c2), sub2 = $(".zk-sub2", c2), hint2 = $(".zk-hint", c2), meter2 = $(".zk-meter", c2), live2 = $(".zk-live", c2), ro2e = $(".zk-ro2__e", c2);
      function showSign(k) { if (ro2n.textContent !== Z.glyphs[k].n) ro2n.textContent = Z.glyphs[k].n; if (ro2e && ro2e.textContent !== SIGNS_EN[k]) ro2e.textContent = SIGNS_EN[k]; }
      var steps2 = $$(".zk-steps li", c2), tbg = tiles.map(function (t) { return $(".zk-tile__bg", t); }), tgl = tiles.map(function (t) { return $(".zk-tile__g", t); }), tlb = tiles.map(function (t) { return $(".zk-tile__l", t); });
      var sel = ACQ, g2g = null, isLive = false, p2 = 0;
      var WC = Z.wheel.c;
      function lay2() {
        setBp();
        if (bp === "desktop") { if (ro2.parentNode !== head2) head2.appendChild(ro2); }
        else if (ro2.parentNode !== st2) st2.insertBefore(ro2, live2);
        var m = measure(st2, stage2); if (!m) return false;
        var mob = bp === "mobile", tab = bp === "tablet", isSt = c2.classList.contains("is-static");
        var roH = bp === "desktop" ? 0 : 30;
        var D = bp === "desktop" ? Math.min(.78 * m.H, .92 * m.w, m.h - 40) : Math.min(.62 * m.h, (mob ? .92 : .9) * m.w);
        var Cx = m.x + m.w / 2, Cy = m.y + (m.h - roH) / 2 + 8;
        var g = Math.min(.86 * (m.h - roH) / 586, .9 * m.w / 299);
        var gx = Cx - 299 * g / 2, gy = m.y + (m.h - roH - 586 * g) / 2;
        if (isSt) {                                    /* statico: ruota piccola accanto (o sopra) alla griglia */
          if (bp === "desktop") {
            D = Math.min(280, m.w * .36); g = Math.min(.86 * m.h / 586, (m.w - D - 40) * .95 / 299);
            Cx = m.x + D / 2 + 10; Cy = m.y + m.h / 2;
            gx = m.x + m.w - 299 * g - 10; gy = m.y + (m.h - 586 * g) / 2;
          } else {
            D = mob ? 220 : 260; g = Math.min(.9 * m.w / 299, 1.1);
            Cx = m.x + m.w / 2; Cy = m.y + D / 2 + 26;
            gx = Cx - 299 * g / 2; gy = Cy + D / 2 + 40;
            st2.style.height = Math.ceil(gy + 586 * g + 70 + roH) + "px";
          }
        }
        var sw = D / 279, N = Z.wheel.n * sw;
        setRect(wheel, Cx - WC[0] * sw, Cy - WC[1] * sw, N, N);
        var org = n1(WC[0] * sw) + "px " + n1(WC[1] * sw) + "px";
        wrot.style.transformOrigin = org; wlitImg.style.transformOrigin = org;
        var rr = 150 * sw, ox = WC[0] * sw, oy = WC[1] * sw, poly = [n1(ox) + "px " + n1(oy) + "px"];
        [-15, -7.5, 0, 7.5, 15].forEach(function (a) { var r = a * Math.PI / 180; poly.push(n1(ox + rr * Math.sin(r)) + "px " + n1(oy - rr * Math.cos(r)) + "px"); });
        wlit.style.clipPath = "polygon(" + poly.join(", ") + ")";
        setRect(pointer, Cx - 7, Cy - D / 2 - 18);
        var Tz = 96 * g;
        tiles.forEach(function (t) { t.style.width = t.style.height = n1(Tz) + "px"; });
        setRect(heading, gx + 31 * g, gy, 240 * g, 105 * g);
        var cells = tiles.map(function (t, k) { return [gx + (Z.tile.cols[k % 3] - 15 + 48) * g, gy + (Z.tile.rows[Math.floor(k / 3)] - 98 + 48) * g]; });
        if (bp !== "desktop") { ro2.style.left = n1(m.x) + "px"; ro2.style.width = n1(m.w) + "px"; }
        g2g = { m: m, D: D, Cx: Cx, Cy: Cy, sw: sw, g: g, T: Tz, cells: cells, rw: 53.7 * sw,
          rmid: (mob ? .38 : .40) * D, smid: mob ? .5 : .62, s0: 14 * sw / (53 * g),
          roWheel: Cy + D / 2 + 14, roGrid: gy + 586 * g + 12 };
      }
      function setSel(k, focus, announce) {
        sel = k;
        tiles.forEach(function (t, j) { var on = j === k; t.classList.toggle("is-sel", on); t.setAttribute("aria-pressed", String(on)); t.tabIndex = on ? 0 : -1; });
        if (focus) tiles[k].focus({ preventScroll: true });
        ro2i.textContent = pad2(k + 1) + "/12"; showSign(k);
        if (announce) live2.textContent = en ? Z.glyphs[k].n + " (" + SIGNS_EN[k] + ")" : Z.glyphs[k].n;
      }
      function setLive(on) {
        if (on === isLive) return;
        isLive = on;
        c2.classList.toggle("is-live", on);
        if (on) tiles.forEach(function (t, j) { tbg[j].style.fill = ""; tgl[j].style.fill = ""; });
      }
      function c2fn(p, info) {
        if (!g2g) return;
        var G = g2g, isSt = info && info.isStatic, k;
        p2 = p;
        var u = range(p, .06, .58), f = u * 10, i = Math.min(9, Math.floor(f)), loc = f - i;
        var R = isSt ? 285 : -15 + 30 * i + 30 * E.inOut(loc);
        var sign = p >= .58 || isSt ? ACQ : Math.min(ACQ, i + (loc >= .5 ? 1 : 0));
        var rot = "rotate(" + R.toFixed(2) + "deg)";
        wrot.style.transform = rot; wlitImg.style.transform = rot;
        /* la ruota lascia andare */
        var lg = isSt ? 0 : range(p, .62, .74), skyF = isSt ? 0 : range(p, .62, .70);
        var C0 = WC[0], C1 = WC[1];
        wgeo.setAttribute("transform", "translate(" + C0 + " " + C1 + ") scale(" + (1 + .14 * E["in"](lg)).toFixed(4) + ") translate(" + (-C0) + " " + (-C1) + ")");
        wgeo.style.opacity = String(1 - E["in"](lg));
        var sunS = 1 - (isSt ? 0 : range(p, .62, .68));
        wsun.setAttribute("transform", "translate(" + C0 + " " + C1 + ") scale(" + Math.max(.001, sunS).toFixed(4) + ") translate(" + (-C0) + " " + (-C1) + ")");
        wsky.style.opacity = String(.55 * (1 - skyF)); wlit.style.opacity = String(1 - skyF);
        var dwell = p >= .58 || isSt, gfade = isSt ? 0 : range(p, .64, .68);
        wgls.forEach(function (gr, j) { gr.style.opacity = String((dwell && j !== ACQ ? .5 : 1) * (1 - gfade)); });
        var pp = range(p, .62, .80), pin = range(p, .62, .645), pout = 1 - range(p, .84, .92);
        wpt.style.opacity = isSt ? "0" : String(pin * lerp(1, .45, E.out(pp)) * pout);
        wpt.setAttribute("transform", "translate(" + C0 + " " + C1 + ") scale(" + (1 + .7 * E.out(pp)).toFixed(4) + ") translate(" + (-C0) + " " + (-C1) + ")");
        var wheelOn = isSt || p < .76;
        vis(wheel, wheelOn); vis(pointer, wheelOn); pointer.style.opacity = String(1 - (isSt ? 0 : range(p, .62, .68)));
        /* tessere: anello, poi griglia */
        var t1all = isSt ? 1 : E.out(range(p, .64, .74));
        for (k = 0; k < 12; k++) {
          var a = (15 - 30 * k + 285) * Math.PI / 180, x, y, sc, bgA, gFill;
          var r1 = lerp(G.rw, G.rmid, t1all);
          var x1 = G.Cx + r1 * Math.sin(a), y1 = G.Cy - r1 * Math.cos(a);
          var dd = .006 * zdist(k, ACQ), t2 = isSt ? 1 : E.inOut(range(p, .74 + dd, .84 + dd));
          if (t2 <= 0) { x = x1; y = y1; sc = lerp(G.s0, G.smid, t1all); bgA = .75 * t1all; gFill = LIGHT; }
          else {
            var x0 = G.Cx + G.rmid * Math.sin(a), y0 = G.Cy - G.rmid * Math.cos(a), X2 = G.cells[k][0], Y2 = G.cells[k][1];
            var dx = X2 - x0, dy = Y2 - y0, mx = (x0 + X2) / 2 - .12 * dy, my = (y0 + Y2) / 2 + .12 * dx, it = 1 - t2;
            x = it * it * x0 + 2 * it * t2 * mx + t2 * t2 * X2; y = it * it * y0 + 2 * it * t2 * my + t2 * t2 * Y2;
            sc = lerp(G.smid, 1, t2); bgA = lerp(.75, 1, t2); gFill = mix(LIGHT, "#000000", range(t2, .4, .9));
          }
          var press = 1;
          if (k === sel && !isSt) press = p < .90 ? 1 : (p < .92 ? lerp(1, .94, E.out(range(p, .90, .92))) : lerp(.94, 1, E.outBack(range(p, .92, .94))));
          var tile = tiles[k];
          tile.style.transform = T(x - G.T / 2, y - G.T / 2, sc * press);
          var on = isSt || p >= .64;
          tile.style.opacity = on ? "1" : "0";              /* opacità, non visibility: la tessera resta raggiungibile col Tab */
          if (!isLive) {
            var bg = "rgba(153,120,160," + bgA.toFixed(3) + ")";
            if (k === sel) { var sT = E.out(range(p, .88, .91)); if (sT > 0) bg = mix(MAUVE, LIGHT, sT); }
            tbg[k].style.fill = bg; tgl[k].style.fill = gFill;
          }
          tlb[k].style.opacity = String(isSt ? 1 : range(p, .80 + .004 * k, .84 + .004 * k));
        }
        var hop = isSt ? 1 : E.out(range(p, .80, .90));
        heading.style.opacity = String(hop); heading.style.transform = "translateY(" + n1(12 * (1 - hop)) + "px)";
        /* lettura, passi, misuratore */
        var shown = p >= .88 || isSt ? sel : sign;
        ro2i.textContent = pad2(shown + 1) + "/12"; showSign(shown);
        if (bp !== "desktop") ro2.style.top = n1(p >= .76 || isSt ? G.roGrid : G.roWheel) + "px";
        setSteps(steps2, p < .64 ? 0 : (p < .80 ? 1 : 2));
        meter2.textContent = pad3(R + 15) + "°";
        var liveOn = isSt || p >= .94;
        setLive(liveOn);
        sub2.style.opacity = liveOn ? "1" : "0";
        hint2.style.opacity = p > .04 ? "0" : "1";
        meter2.style.opacity = bp !== "desktop" && p >= .76 ? "0" : "1";
      }
      ctx.scrub(c2, c2fn, { layout: lay2 });
      setSel(ACQ);
      tiles.forEach(function (t, k) {
        t.addEventListener("click", function () { if (isLive) setSel(k, false, true); });
        t.addEventListener("pointerenter", function (e) { if (isLive && ctx.finePointer && e.pointerType === "mouse") setSel(k); });
        t.addEventListener("focus", function () {
          if (!isLive) { scrollToP(c2, .985); return; }
          if (sel !== k) setSel(k, false, true);
        });
      });
      ctx.on(grid, "keydown", function (e) {
        var k = sel, n = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 3, ArrowUp: -3 }[e.key];
        if (e.key === "Home") k = 0; else if (e.key === "End") k = 11;
        else if (n) k = (sel + n + 12) % 12; else return;
        e.preventDefault(); e.stopPropagation();
        if (!isLive) scrollToP(c2, .985);
        setSel(k, true, true);
      });

      /* ================= 03 — nelle mani ================= */
      var c3 = $(".zk-c3", root), st3 = $(".zk-stick", c3), stage3 = $(".zk-stage", c3), head3 = $(".zk-head", c3);
      var dev = $(".zk-device", c3), ph = $(".zk-phone--main", c3), twin = $(".zk-phone--twin", c3);
      var Lg = $(".zk-L--grid", ph), Lt = $(".zk-L--tile", ph), Ld = $(".zk-L--det", ph), Ldsc = $(".zk-L__scroll", Ld), Lc = $(".zk-L--cmp", ph), Lr = $(".zk-L--res", ph), Lrsc = $(".zk-L__scroll", Lr), Lb = $(".zk-L--browse", ph);
      var ftile = $(".zk-ftile", Lt), fgl = $(".zk-fglyph", Lt), btn = $(".zk-btn", Lc), barsEl = $$(".zk-bar", Ld), arcsEl = $$(".zk-arc", Lr), bImgs = $$("img", Lb);
      var ro3 = $(".zk-ro3", c3), roA = $(".zk-ro3__a", c3), roB = $(".zk-ro3__b", c3), roAv = $$(".zk-ro3__a dd b", c3), roBv = $$(".zk-ro3__b dd b", c3), roBig = $(".zk-ro3__big b", c3);
      var ro3m = $(".zk-ro3m", c3), mCells = $$(".zk-ro3m span", c3), steps3 = $$(".zk-steps li", c3), hint3 = $(".zk-hint", c3), meter3 = $(".zk-meter", c3);
      var g3 = null, browse = { ready: false, on: false, i: NSCR - 1, front: 0 };
      var tb = Z.glyphs[ACQ].bb, HG = Z.det.glyph, gw = tb[2] - tb[0];
      var FG = { x0: 116 + tb[0] - 2, y0: 588 + tb[1] - 2, s: HG[2] / gw };
      function placePhone(el, x, y, P, bez) {
        var sh = P - 2 * bez, swd = sh * Z.screen[0] / Z.screen[1], k = sh / Z.screen[1];
        setRect(el, x, y, swd + 2 * bez, P);
        el.style.padding = bez + "px"; el.style.borderRadius = n1(46 * k + bez) + "px";
        var scr = $(".zk-scr", el); scr.style.width = n1(swd) + "px"; scr.style.height = n1(sh) + "px"; scr.style.borderRadius = n1(40 * k) + "px";
        $(".zk-scr__in", el).style.transform = "scale(" + k.toFixed(5) + ")";
        return swd + 2 * bez;
      }
      function lay3() {
        setBp();
        if (bp === "desktop") { if (ro3.parentNode !== head3) head3.appendChild(ro3); }
        else if (ro3.parentNode !== st3) st3.insertBefore(ro3, ro3m);
        var isSt = c3.classList.contains("is-static"), P, bez, pw, x, y;
        if (isSt && bp === "desktop") {               /* statico: la testa con tutte le letture non va tagliata */
          st3.style.height = ""; ro3.classList.add("is-all");
          var need = Math.ceil(head3.offsetHeight + 96);
          if (need > st3.clientHeight) st3.style.height = need + "px";
        }
        var m = measure(st3, stage3); if (!m) return false;
        var phW = function (P_, b_) { return (P_ - 2 * b_) * Z.screen[0] / Z.screen[1] + 2 * b_; };
        if (bp === "desktop") {
          bez = 12; P = Math.min(.84 * m.H, 760, m.h + 30);
          if (isSt) { P = Math.min(P, ((m.w - 40) / 2 - 2 * bez) * Z.screen[1] / Z.screen[0] + 2 * bez); }
          pw = phW(P, bez); y = m.y + (m.h - P) / 2 + 14;
          if (isSt) { placePhone(twin, m.x + m.w / 2 - 20 - pw, y, P, bez); x = m.x + m.w / 2 + 20; }
          else x = m.x + (m.w - pw) / 2;
          placePhone(dev, x, y, P, bez);
        } else if (bp === "tablet") {
          bez = 10; P = Math.min(.8 * m.h, 700);
          var roW = Math.min(300, m.w * .4);
          if (isSt) {
            P = Math.min(P, ((m.w - 30) / 2 - 2 * bez) * Z.screen[1] / Z.screen[0] + 2 * bez);
            pw = phW(P, bez); y = m.y + 6;
            placePhone(twin, m.x + m.w / 2 - 15 - pw, y, P, bez); placePhone(dev, m.x + m.w / 2 + 15, y, P, bez);
            setRect(ro3, m.x, y + P + 28, m.w);
            st3.style.height = Math.ceil(y + P + 28 + 300) + "px";
          } else {
            pw = phW(P, bez); x = m.x + (m.w - (pw + 36 + roW)) / 2; y = m.y + (m.h - P) / 2;
            placePhone(dev, x, y, P, bez);
            setRect(ro3, x + pw + 36, y + P * .18, roW);
          }
        } else {
          bez = 8; P = Math.min(m.h - 64 - (en ? 14 : 0), 560);   /* in inglese le celle hanno una riga in più (la traduzione) */
          pw = phW(P, bez); x = m.x + (m.w - pw) / 2; y = m.y;
          placePhone(dev, x, y, P, bez);
          setRect(ro3m, m.x, y + P + 12, m.w);
        }
        g3 = { m: m };
      }
      function setLayer(el, op, tf) { el.style.opacity = String(op); vis(el, op > 0.001); if (tf != null) el.style.transform = tf; }
      function maskArc(el, r, th) {
        var end = (r.to < 180 ? r.to : r.to - 360) + 3, mk;
        if (th <= 0) { vis(el, false); return; }
        vis(el, true);
        if (th >= r.span + 6) mk = "none";
        else mk = "conic-gradient(from " + (end - th).toFixed(2) + "deg at " + (r.c[0] / r.box[2] * 100).toFixed(2) + "% " + (r.c[1] / r.box[3] * 100).toFixed(2) + "%, #000 " + th.toFixed(2) + "deg, transparent " + th.toFixed(2) + "deg)";
        el.style.webkitMaskImage = mk; el.style.maskImage = mk;
      }
      function showBrowse(on) {
        browse.on = on;
        [Lg, Lt, Ld, Lc, Lr].forEach(function (l) { if (on) vis(l, false); });
        setLayer(Lb, on ? 1 : 0);
        dev.classList.toggle("is-browse", on);
      }
      function browseTo(i) {
        browse.i = (i + NSCR) % NSCR;
        var next = bImgs[1 - browse.front], cur = bImgs[browse.front];
        next.src = ctx.asset("s" + pad2(browse.i + 1) + ".webp");
        next.classList.add("is-on"); cur.classList.remove("is-on");
        browse.front = 1 - browse.front;
        meter3.textContent = pad2(browse.i + 1) + "/12";
        devLabel();
      }
      function devLabel() {
        var l = devText(ctx, browse.i + 1);
        if (dev.getAttribute("aria-label") !== l) dev.setAttribute("aria-label", l);
      }
      function step(dir) {
        if (!browse.ready) return false;
        if (!browse.on) {
          bImgs[browse.front].src = ctx.asset("s" + pad2(browse.i + 1) + ".webp");
          bImgs[browse.front].classList.add("is-on");
          showBrowse(true);
        }
        browseTo(browse.i + dir);
        return true;
      }
      function count(el, v) { var s = String(v); if (el.textContent !== s) el.textContent = s; }
      function c3fn(p, info) {
        if (!g3) return;
        var isSt = info && info.isStatic, j;
        if (isSt) {
          browse.ready = true;
          dev.style.transform = "none";
          setLayer(Lg, 0); setLayer(Lt, 0); setLayer(Ld, 0); setLayer(Lc, 0); setLayer(Lr, 1, "none");
          Lrsc.style.transform = "none";
          res.forEach(function (r, i) { maskArc(arcsEl[i], r, 999); });
          roAv.forEach(function (b, i) { count(b, BARS[i][1]); }); roBv.forEach(function (b, i) { count(b, RINGS[i + 1][1]); }); count(roBig, 58);
          roA.style.opacity = roB.style.opacity = "1"; ro3.classList.add("is-all");
          fillMobile(RINGS.slice(1), [85, 90, 78]);
          setSteps(steps3, 3);
          devLabel();
          return;
        }
        if (p < .96 && browse.on) showBrowse(false);
        browse.ready = p >= .96;
        if (browse.ready && pending) { var pd = pending; pending = 0; step(pd); }
        dev.style.transform = "scale(" + lerp(.96, 1, E.out(range(p, 0, .08))).toFixed(4) + ")";
        if (browse.on) return;
        /* tocco sulla tessera e volo del segno verso l'intestazione */
        setLayer(Lg, 1 - range(p, .12, .20));
        var tapS = p < .10 ? lerp(1, .96, E.out(range(p, .08, .10))) : lerp(.96, 1, E.outBack(range(p, .10, .12)));
        var fl = E.inOut(range(p, .12, .20));
        setLayer(Lt, p >= .08 && p < .20 ? 1 : 0);
        ftile.style.transform = "scale(" + tapS.toFixed(4) + ")"; ftile.style.opacity = String(1 - fl);
        var gs = lerp(tapS, FG.s, fl);
        fgl.style.transform = T((HG[0] - FG.x0) * fl, (HG[1] - FG.y0) * fl, gs);
        fgl.style.fill = mix("#000000", LIGHT, fl);
        /* l'oroscopo che scorre, con le barre */
        var di = E.out(range(p, .12, .20)), out = E.inOut(range(p, .50, .58));
        setLayer(Ld, p < .58 ? di : 0, "translate(" + n1(-329 * out) + "px," + n1(24 * (1 - di)) + "px)");
        var scroll = 330 * E.inOutSine(range(p, .22, .48));
        Ldsc.style.transform = "translateY(" + n1(-scroll) + "px)";
        var bk = BARS.map(function (b, i) { var t = E.out(range(p, b[2], b[3])); barsEl[i].style.clipPath = "inset(0 " + ((1 - t) * 100).toFixed(2) + "% 0 0)"; return t; });
        /* compatibilità */
        setLayer(Lc, p > .50 && p < .78 ? 1 : 0, "translateX(" + n1(329 * (1 - out)) + "px)");
        btn.style.opacity = String(range(p, .60, .62));
        btn.style.transform = "scale(" + lerp(.97, 1, E.out(range(p, .60, .64))).toFixed(4) + ")";
        var ri = E.inOut(range(p, .66, .74));
        setLayer(Lr, ri, "none");
        Lrsc.style.transform = "translateY(" + n1(-200 * E.inOutSine(range(p, .88, .96))) + "px)";
        var rk = RINGS.map(function (r, i) { return E.inOut(range(p, r[2], r[3])); });
        res.forEach(function (r, i) { maskArc(arcsEl[i], r, rk[i] * (r.span + 6)); });
        /* letture */
        var rc = RINGS.map(function (r, i) { return range(p, r[2], r[3]); });
        bk.forEach(function (t, i) { count(roAv[i], Math.round(BARS[i][1] * t)); });
        rc.slice(1).forEach(function (t, i) { count(roBv[i], Math.round(RINGS[i + 1][1] * t)); });
        count(roBig, Math.round(58 * rc[0]));
        var xf = range(p, .50, .58);
        roA.style.opacity = String(1 - xf); roB.style.opacity = String(xf);
        if (bp === "mobile") {
          if (p < .54) fillMobile(BARS, bk.map(function (t, i) { return Math.round(BARS[i][1] * t); }), BARS.map(function (b) { return b[2]; }), p);
          else fillMobile(RINGS, rc.map(function (t, i) { return Math.round(RINGS[i][1] * t); }), RINGS.map(function (r) { return r[2]; }), p);
        }
        setSteps(steps3, p < .12 ? 0 : (p < .50 ? 1 : (p < .74 ? 2 : 3)));
        var mtr = p < .12 ? 5 : (p < .50 ? (scroll > 299 ? 7 : 6) : (p < .60 ? 9 : (p < .66 ? 10 : (p < .92 ? 11 : 12))));
        meter3.textContent = pad2(mtr) + "/12";
        browse.i = mtr - 1;
        devLabel();
        hint3.style.opacity = browse.ready ? "1" : "0";
        meter3.style.opacity = bp === "mobile" && browse.ready ? "0" : "1";
      }
      var res = Z.res.rings;
      function fillMobile(items, vals, starts, p) {
        var n = items.length, w = 0;
        if (starts) { var started = starts.filter(function (s) { return p >= s; }).length; w = clamp(started - 3, 0, n - 3); }
        mCells.forEach(function (c, i) {
          var it = items[w + i]; if (!it) return;
          var lab = c.firstChild, val = c.lastChild;
          if (lab.getAttribute("data-l") !== it[0]) { lab.setAttribute("data-l", it[0]); lab.innerHTML = glossed(ctx, it[0]); }
          count(val, vals[w + i] + "%");
        });
      }
      ctx.scrub(c3, c3fn, { layout: lay3 });
      /* sfogliare le dodici schermate: tocco, tastiera, trascinamento orizzontale */
      var down = null, pending = 0;
      ctx.on(dev, "pointerdown", function (e) { down = { x: e.clientX, y: e.clientY, id: e.pointerId }; });
      ctx.on(dev, "pointerup", function (e) {
        if (!down || down.id !== e.pointerId) return;
        var dx = e.clientX - down.x, dy = e.clientY - down.y; down = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) step(dx < 0 ? 1 : -1);
        else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) step(1);
      });
      ctx.on(dev, "pointercancel", function () { down = null; });
      ctx.on(dev, "keydown", function (e) {
        var dir = e.key === "ArrowRight" ? 1 : (e.key === "ArrowLeft" ? -1 : (e.key === "Enter" || e.key === " " ? 1 : 0));
        if (!dir) return;
        e.preventDefault(); e.stopPropagation();
        if (!browse.ready) { pending = dir; scrollToP(c3, .99); return; }
        step(dir);
      });
      if (reduce) root.classList.add("zk--static");
      ctx.on(window, "resize", setBp);
    }
  });
})();
