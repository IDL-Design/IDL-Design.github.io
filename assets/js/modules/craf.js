/* =========================================================================
   Modulo CRAF — il marchio nasce da una fotografia scansionata fino a un pixel,
   poster e sito condividono la stessa scacchiera, le brochure a fisarmonica in 3D.
   Vettori e misure: assets/projects/craf/module/data.js (tools/modules/craf.py).
   ========================================================================= */
(function () {
  "use strict";
  var $ = function (s, r) { return r.querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call(r.querySelectorAll(s)); };
  var eOut = function (t) { return 1 - Math.pow(1 - t, 3); };
  var eIn = function (t) { return t * t * t; };
  function sstep(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  function pct(t) { return ("00" + Math.round(t * 100)).slice(-3) + "%"; }
  function svg(cls, w, h, d, extra) {
    return '<svg class="' + cls + '" viewBox="0 0 ' + w + " " + h + '" aria-hidden="true" focusable="false"' + (extra || "") + '><path d="' + d + '"/></svg>';
  }

  /* Testi bilingui (t = ctx.t). I titoli stampati nei lavori di Ilaria (poster, intestazioni delle ante)
     restano in italiano anche in inglese, tra virgolette e con la traduzione tra parentesi. */
  var BRO, CAT, LAB_P, LAB_W, sub3;
  function strings(t) {
    BRO = {
      generale: { title: t("Brochure generale", "General brochure"),
        fuori: [t("Dove siamo", "“Dove siamo” (where we are)"), t("Fotografia", "Photograph"), t("Fotografie", "Photographs"), t("Copertina", "Cover")],
        dentro: [t("Storia", "“Storia” (history)"), t("Sedi", "“Sedi” (locations)"), t("Mostre", "“Mostre” (exhibitions)"), t("Attività", "“Attività” (activities)")] },
      mostra: { title: t("Brochure mostra", "Exhibition brochure"),
        fuori: [t("Contatti", "Contacts"), "Carlo Leidi", t("Ritratto", "Portrait"), t("Copertina", "Cover")],
        dentro: [t("Fotografia su due ante (1/2) e testo", "Photograph across two panels (1/2) and text"), t("Fotografia su due ante (2/2)", "Photograph across two panels (2/2)"), t("Fotografia e testo", "Photograph and text"), t("Fotografie", "Photographs")] }
    };
    CAT = [
      { k: "muro", n: "01", kind: "Poster", t: t("Il muro infinito", "“Il muro infinito”"), s: t("Muro", "Wall"), p: .30, ro: "IL MURO INFINITO", aria: t("Poster «Il muro infinito»", "Poster “Il muro infinito” (The infinite wall)") },
      { k: "luna", n: "02", kind: "Poster", t: t("Fotografare la luna", "“Fotografare la luna”"), s: t("Luna", "Moon"), p: .56, ro: "FOTOGRAFARE LA LUNA", aria: t("Poster «Fotografare la luna»", "Poster “Fotografare la luna” (Photographing the moon)") },
      { k: "web", n: "03", kind: t("Sito web", "Website"), t: t("Pagina iniziale", "Home page"), s: t("Sito", "Website"), p: .97, ro: t("PAGINA INIZIALE", "HOME PAGE"), aria: t("Sito web, pagina iniziale con «Fotografario 2019»", "Website, home page with “Fotografario 2019”") }
    ];
    LAB_P = [t("TITOLO", "TITLE"), t("COLORE", "COLOUR"), t("FOTO", "PHOTO"), t("NERO", "BLACK"), t("COLORE", "COLOUR")];
    LAB_W = [t("TESTATA", "HEADER"), t("COLORE", "COLOUR"), t("FOTO", "PHOTO"), t("NERO", "BLACK"), t("COLORE", "COLOUR")];
    sub3 = function (hover, bp) {            // istruzione coerente con i comandi davvero presenti
      if (hover) return t("Scegli «Dentro» per vedere l'interno; passa sulle ante per leggerne il nome.", "Choose “Inside” to see the inner side; hover over the panels to read their names.");
      return bp === "mobile" ? t("Scegli «Dentro» per vedere l'interno; tocca un'anta per leggerne il nome e scorri di lato per sfogliarla.", "Choose “Inside” to see the inner side; tap a panel to read its name and swipe sideways to browse it.")
        : t("Scegli «Dentro» per vedere l'interno; tocca un'anta per leggerne il nome.", "Choose “Inside” to see the inner side; tap a panel to read its name.");
    };
  }
  var G_POSTER = { r1: 400 / 1398, r2: 900 / 1398, r3: 1, col: .5 };

  IDL.register("craf", {
    deps: ["assets/projects/craf/module/data.js"],

    html: function (ctx) {
      var C = window.CRAF, H = ctx.H, esc = ctx.esc, escA = ctx.escA, t = ctx.t;
      if (!C) return "";
      strings(t);
      var M = C.mark;
      var frame = '<svg class="cr-frame" viewBox="0 0 13 13" aria-hidden="true" focusable="false">' +
        '<path class="cr-corev" d="' + M.core + '"/><g class="cr-tr"><path d="' + M.tr + '"/></g><g class="cr-bl"><path d="' + M.bl + '"/></g>' +
        '<g class="cr-stl"><path d="' + M.stl + '"/></g><g class="cr-sbr"><path d="' + M.sbr + '"/></g></svg>';
      var lock = svg("cr-word", C.word.w, C.word.h, C.word.d) +
        C.light.map(function (l, i) { return svg("cr-d cr-dl", l.w, l.h, l.d, ' data-i="' + i + '"'); }).join("") +
        C.bold.map(function (l, i) { return svg("cr-d cr-db", l.w, l.h, l.d, ' data-i="' + i + '"'); }).join("");
      var stepNames = [t("Inquadratura", "Framing"), t("Scansione", "Scanning"), t("Il segno finito", "The finished mark")];
      var strip = ctx.reduce ? '<div class="cr-strip" aria-hidden="true">' + stepNames.map(function (nm, i) {
        return '<figure><canvas class="cr-mini-cv" data-i="' + i + '"></canvas><figcaption class="mono">' + nm + "</figcaption></figure>";
      }).join("") + "</div>" : "";
      var steps = [[stepNames[0], .30], [stepNames[1], .62], [stepNames[2], 1]].map(function (s, i) {
        return '<li><button type="button" data-p="' + s[1] + '" data-i="' + i + '">' + s[0] + "</button></li>";
      }).join("");

      var cat = CAT.map(function (c, i) {
        return '<li><button type="button" data-i="' + i + '" aria-label="' + escA(t(c.n + " · " + c.kind + " · " + c.t, c.n + " · " + c.aria)) + '">' +
          '<span class="cr-thumb cr-thumb--' + c.k + '" aria-hidden="true"><img src="' + ctx.asset(c.k === "web" ? "ch2-web-home.webp" : "ch2-poster-" + c.k + ".webp") + '" alt="" decoding="async"></span>' +
          '<span class="cr-cat__n mono" aria-hidden="true">' + c.n + '</span><span class="cr-cat__t" aria-hidden="true"><span class="cr-cat__k">' + esc(c.kind) + " · </span>" + esc(c.t) + "</span>" +
          '<span class="cr-cat__s mono" aria-hidden="true">' + esc(c.s) + "</span></button></li>";
      }).join("");
      var sub2 = t("Il quadrato nero con il marchio è identico nei due poster. Scegli una voce per andare a quel pezzo.", "The black square with the mark is identical on both posters. Choose an item to jump to that piece.");
      var figs = "";
      if (ctx.reduce) {
        var P = function (v) { return (v * 100).toFixed(2) + "%"; };
        var gridHtml = function (web) {           // linee della griglia sopra il pezzo (solo filetti, nessuna etichetta)
          var g = web ? C.web : null, r1 = web ? g.rows[1] : G_POSTER.r1, r2 = web ? g.rows[2] : G_POSTER.r2, r3 = web ? g.rows[3] : 1, col = web ? g.col : .5;
          return '<span class="cr-fgrid" aria-hidden="true"><i style="top:' + P(r1) + '"></i><i style="top:' + P(r2) + '"></i>' + (r3 < 1 ? '<i style="top:' + P(r3) + '"></i>' : "") +
            '<i class="v" style="left:' + P(col) + ";top:" + P(r1) + '"></i></span>';
        };
        var legend = function (k) {               // schema della scacchiera con i colori misurati e le etichette delle celle
          var web = k === "web", g = web ? C.web : null, r1 = web ? g.rows[1] : G_POSTER.r1, r2 = web ? g.rows[2] : G_POSTER.r2, r3 = web ? g.rows[3] : 1, col = web ? g.col : .5;
          var c = k === "muro" ? "#D74D58" : (k === "luna" ? "#FFF1B4" : "#D0D03E"), L = web ? LAB_W : LAB_P;
          var cols = web ? ["#19171C", c, "#8F7F72", "#19171C", c] : [c, c, k === "muro" ? "#7F7F7F" : "#484E51", "#000", c];
          var cells = [[0, 0, 1, r1], [0, r1, col, r2], [col, r1, 1, r2], [0, r2, col, r3], [col, r2, 1, r3]];
          var h = cells.map(function (q, i) {
            return '<span style="left:' + P(q[0]) + ";top:" + P(q[1]) + ";width:" + P(q[2] - q[0]) + ";height:" + P(q[3] - q[1]) + ";background:" + cols[i] + '"><b class="cr-chip">' + L[i] + "</b></span>";
          }).join("");
          if (web) h += '<span style="left:0;top:' + P(r3) + ";width:" + P(col) + ";height:" + P(1 - r3) + ';background:#C0B9DA"></span><span style="left:' + P(col) + ";top:" + P(r3) + ";width:" + P(1 - col) + ";height:" + P(1 - r3) + ';background:#8085CE"></span>';
          return '<span class="cr-legend" aria-hidden="true">' + h + "</span>";
        };
        figs = '<div class="cr-figs">' + CAT.map(function (c) {
          var web = c.k === "web", src = ctx.asset(web ? "ch2-web-home.webp" : "ch2-poster-" + c.k + ".webp");
          var im = '<span class="cr-fig__img"><img src="' + src + '" alt="' + escA(c.aria) + '" decoding="async" width="' + (web ? 824 : 1000) + '" height="' + (web ? 513 : 1398) + '">' + gridHtml(web) + "</span>";
          return '<figure class="cr-fig' + (web ? " cr-fig--web" : "") + '">' + (web ? '<span class="cr-chrome cr-chrome--static"><span class="cr-chrome__bar" aria-hidden="true"><i></i><i></i><i></i><span class="mono">craf · Home</span></span>' + im + "</span>" : im) +
            legend(c.k) + '<figcaption class="mono">' + c.n + " · " + esc(c.kind) + " · " + esc(c.t) + "</figcaption></figure>";
        }).join("") + "</div>";
      }

      var pans = [0, 1, 2, 3].map(function (i) {
        return '<button class="cr-pan" type="button" data-i="' + i + '"><span class="cr-pan__in"><span class="cr-face cr-face--f"></span><span class="cr-face cr-face--b"></span></span></button>';
      }).join("");
      var hover = window.matchMedia && window.matchMedia("(hover:hover)").matches;

      return '<section class="cr" aria-label="' + escA(t("CRAF: il marchio, il modulo, le brochure", "CRAF: the mark, the module, the brochures")) + '">' +
        /* 1 · Il marchio */
        '<div class="mod-pin cr-mk" id="crMark" data-scene role="region" aria-labelledby="crH1"><div class="mod-stick cr-stick">' +
          '<div class="cr-head"><h3 class="cs-h" id="crH1">' + H(t("Il marchio", "The mark")) + "</h3>" +
            '<p class="mod-lede cr-lede">' + t("Due angoli vivi, due a gradini, un quadrato pieno: <em>inquadratura</em> e <em>scansione</em> in un solo segno.", "Two sharp corners, two stepped ones, a solid square: <em>framing</em> and <em>scanning</em> in a single mark.") + '</p>' +
            strip + '<ol class="cr-steps" aria-label="' + escA(t("Fasi dell'animazione", "Animation stages")) + '">' + steps + "</ol></div>" +
          '<div class="cr-stage"><div class="cr-panel" role="img" aria-label="' + escA(t("Il marchio CRAF letto in animazione: due angoli vivi inquadrano una fotografia della brochure, due gradini di pixel completano la cornice, la fotografia si riduce a un solo pixel e diventa il quadrato pieno del marchio.", "The CRAF mark, read through an animation: two sharp corners frame a photograph from the brochure, two pixel steps complete the frame, and the photograph shrinks to a single pixel that becomes the solid square of the mark.")) + '">' +
              '<div class="cr-cam"><canvas class="cr-core"></canvas>' + frame + "</div>" +
              '<div class="cr-lock">' + lock + "</div><i class=\"cr-scan\" aria-hidden=\"true\"></i></div>" +
            '<div class="cr-foot mono"><span class="cr-hint" aria-hidden="true">' + t("Scorri per inquadrare ↓", "Scroll to frame ↓") + '</span><span class="cr-cap">' + t("Fotografia dalla brochure generale · tavola 03", "Photograph from the general brochure · plate 03") + '</span><span class="cr-meter" aria-hidden="true">FRAME 000%</span></div>' +
          "</div>" +
        "</div></div>" +
        /* 2 · Il modulo */
        '<div class="mod-pin cr-md" id="crModulo" data-scene role="region" aria-labelledby="crH2"><div class="mod-stick cr-stick">' +
          '<div class="cr-head"><h3 class="cs-h" id="crH2">' + H(t("Il modulo", "The module")) + "</h3>" +
            '<p class="mod-lede cr-lede">' + t("Poster e sito condividono la stessa scacchiera: <em>colore e fotografia</em> sopra, <em>nero e colore</em> sotto.", "The posters and the website share the same chequerboard: <em>colour and photograph</em> on top, <em>black and colour</em> below.") + '</p>' +
            '<ol class="cr-cat" aria-label="' + escA(t("Formati", "Formats")) + '">' + cat + "</ol>" +
            '<p class="mod-sub cr-sub">' + sub2 + "</p></div>" +
          '<div class="cr-stage">' +
            '<div class="cr-bedwrap"><div class="cr-chrome" aria-hidden="true"><span class="cr-chrome__bar"><i></i><i></i><i></i><span class="mono">craf · Home</span></span></div>' +
              '<canvas class="cr-bed" role="img" aria-label="' + escA(CAT[0].aria) + '"></canvas>' +
              '<div class="cr-chips" aria-hidden="true">' + LAB_P.map(function (l) { return '<b class="cr-chip">' + l + "</b>"; }).join("") + "</div>" + figs +
            "</div>" +
            '<div class="cr-foot mono"><button type="button" class="cr-gridbtn" aria-pressed="false">' + t("Griglia", "Grid") + '</button><span class="cr-readout" aria-hidden="true">SCAN 01/03 · 000%</span></div>' +
            '<p class="cr-sub--m mono">' + sub2 + "</p>" +
          "</div>" +
        "</div></div>" +
        /* 3 · Le brochure */
        '<div class="cr-br" id="crBro" data-scene role="region" aria-labelledby="crH3" style="background-image:url(' + ctx.asset("craf-pattern-tile.svg") + ')">' +
          '<div class="cr-head cr-head--br"><div><h3 class="cs-h" id="crH3">' + H(t("Le brochure", "The brochures")) + "</h3>" +
            '<p class="mod-lede cr-lede">' + t("Quattro ante a fisarmonica, <em>fuori e dentro</em>: si aprono mentre scorri.", "Four accordion-fold panels, <em>outside and inside</em>: they open as you scroll.") + '</p>' +
            '<p class="mod-sub cr-sub cr-sub3">' + sub3(hover, ctx.bp ? ctx.bp() : "desktop") + "</p></div>" +
            '<div class="cr-ctrl"><div class="cr-tabs" role="tablist" aria-label="' + escA(t("Brochure", "Brochures")) + '" data-keys>' +
              '<button type="button" role="tab" id="crTab-generale" data-b="generale" aria-selected="true" aria-controls="crScene">' + esc(BRO.generale.title) + '</button>' +
              '<button type="button" role="tab" id="crTab-mostra" data-b="mostra" aria-selected="false" aria-controls="crScene" tabindex="-1">' + esc(BRO.mostra.title) + '</button></div>' +
              '<div class="cr-side" role="group" aria-label="' + escA(t("Lato", "Side")) + '"><button type="button" data-side="0" aria-pressed="true">' + t("Fuori", "Outside") + '</button><button type="button" data-side="1" aria-pressed="false">' + t("Dentro", "Inside") + '</button></div>' +
            "</div></div>" +
          '<div class="cr-scroller"><div class="cr-track"><div class="cr-scene" id="crScene" role="tabpanel" aria-labelledby="crTab-generale">' +
            '<div class="cr-snaps" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>' +
            '<div class="cr-lift"><div class="cr-acc" data-keys>' + pans + "</div></div>" +
            '<div class="cr-shadow" aria-hidden="true"></div>' +
          "</div></div></div>" +
          '<p class="cr-hint3 mono" aria-hidden="true">' + t("Scorri di lato →", "Swipe sideways →") + '</p>' +
          '<p class="cr-label mono" aria-live="polite">' + esc(BRO.generale.title + " · " + t("fuori", "outside")) + '</p>' +
          '<p class="mod-note cr-note">' + t("Animazioni e ante in 3D realizzate per questo portfolio a partire dalle tavole del progetto.", "Animations and 3D panels built for this portfolio from the project plates.") + '</p>' +
        "</div>" +
      "</section>";
    },

    init: function (root, ctx) {
      var C = window.CRAF, t = ctx.t, clamp = ctx.clamp, lerp = ctx.lerp, seg = ctx.range, eIO = ctx.ease.inOut, reduce = ctx.reduce, sc = ctx.scroller;
      var DPR = Math.min(2, window.devicePixelRatio || 1);
      strings(t);
      if (reduce) root.classList.add("cr--static");

      function scrollToP(pin, p) {
        var sr = sc.getBoundingClientRect(), r = pin.getBoundingClientRect();
        var top = r.top - sr.top + sc.scrollTop, span = Math.max(0, r.height - sc.clientHeight);
        var y = reduce ? top : Math.round(top + span * p);
        try { sc.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" }); } catch (e) { sc.scrollTop = y; }
      }
      function loadImg(src, cb) {
        var im = new Image(); im.decoding = "async";
        im.onload = function () { if (root.isConnected) cb(im); };
        im.src = src; return im;
      }

      /* ================= 1 · IL MARCHIO ================= */
      var mk = $("#crMark", root), panel = $(".cr-panel", mk), cam = $(".cr-cam", mk), core = $(".cr-core", mk), cctx = core.getContext("2d");
      var gTR = $(".cr-tr", mk), gBL = $(".cr-bl", mk), gSTL = $(".cr-stl", mk), gSBR = $(".cr-sbr", mk), coreV = $(".cr-corev", mk);
      var word = $(".cr-word", mk), dl = $$(".cr-dl", mk), db = $$(".cr-db", mk), scan = $(".cr-scan", mk);
      var hint = $(".cr-hint", mk), cap = $(".cr-cap", mk), meter = $(".cr-meter", mk), stepBtns = $$(".cr-steps button", mk);
      var N1 = [32, 16, 8, 4, 2, 1], photo = null, levels = null, g1 = null, p1 = 0, coreState = "";
      var cache = {};
      function put(el, key, prop, val) { var k = key; if (cache[k] === val) return; cache[k] = val; if (prop === "attr") el.setAttribute("transform", val); else el.style[prop] = val; }

      function layout1() {
        var W = panel.clientWidth, Hh = panel.clientHeight;
        if (!W || !Hh) return false;
        var mob = ctx.bp() === "mobile", minS = Math.min(W, Hh), sFit = .84 * minS / 13;
        var Z0 = (mob ? .60 : .46) * 13 / (.84 * 5), Sb = sFit * Z0;
        cam.style.width = cam.style.height = (13 * Sb) + "px";
        core.style.left = core.style.top = (4 * Sb) + "px";
        core.style.width = core.style.height = (5 * Sb) + "px";
        var dev = Math.min(1400, Math.round(5 * Sb * DPR));
        if (core.width !== dev) { core.width = core.height = dev; coreState = ""; }
        var L, ms, mx, my, u;
        dl.concat(db).forEach(function (d) { d.style.display = "none"; });
        var place = function (el, x, y, w, h) { el.style.display = "block"; el.style.left = x + "px"; el.style.top = y + "px"; el.style.width = w + "px"; el.style.height = h + "px"; };
        if (!mob) {           // lockup orizzontale, come la tavola del logo
          L = C.lockH; var LW = 1764 - 704.5, LH = L.mark[3];
          u = Math.min(W * .94 / LW, Hh * .42 / LH);
          var ox = (W - LW * u) / 2, oy = (Hh - LH * u) / 2;
          ms = L.mark[2] * u; mx = ox; my = oy;
          place(word, ox + L.word[0] * u, oy + L.word[1] * u, L.word[2] * u, L.word[3] * u);
          L.desc.forEach(function (b, i) { place(dl[i], ox + b[0] * u, oy + b[1] * u, b[2] * u, b[3] * u); });
        } else {              // lockup verticale, come sul quadrato nero dei poster
          L = C.lockV; var x0 = -2, BW = 250, BH = 200;
          u = Math.min(.86 * W / 246, Hh * .62 / BH);
          var ox2 = (W - BW * u) / 2 - x0 * u, oy2 = (Hh - BH * u) / 2;
          ms = 43 * u; mx = ox2; my = oy2;
          place(word, ox2 + L.word[0] * u, oy2 + L.word[1] * u, L.word[2] * u, L.word[3] * u);
          L.desc.forEach(function (b, i) { place(db[i], ox2 + b[0] * u, oy2 + b[1] * u, b[2] * u, b[3] * u); });
        }
        g1 = { W: W, H: Hh, sFit: sFit, Z0: Z0, Sb: Sb, Sl: ms / 13, lx: mx + ms / 2, ly: my + ms / 2,
          trx: .75 * W / Sb, try_: -.75 * Hh / Sb };
        cache = {};
      }
      function buildLevels() {
        levels = [];
        var src = photo;
        N1.forEach(function (n, i) {
          var c = document.createElement("canvas"); c.width = c.height = n;
          var x = c.getContext("2d"); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high";
          if (n === 1) { x.fillStyle = C.photoMean; x.fillRect(0, 0, 1, 1); }
          else x.drawImage(src, 0, 0, src.width, src.height, 0, 0, n, n);
          levels.push(c); src = c;
          void i;
        });
      }
      function drawCore(state, k, yFrac) {
        var key = state + "|" + k + "|" + (yFrac == null ? "" : Math.round(yFrac * core.height));
        if (key === coreState || !photo) return;
        coreState = key;
        var s = core.width;
        cctx.clearRect(0, 0, s, s);
        if (state === "photo") { cctx.imageSmoothingEnabled = true; cctx.imageSmoothingQuality = "high"; cctx.drawImage(photo, 0, 0, s, s); return; }
        if (state === "fill") { cctx.fillStyle = k; cctx.fillRect(0, 0, s, s); return; }
        // passata k: sopra la linea il nuovo livello, sotto il precedente
        if (k === 0) { cctx.imageSmoothingEnabled = true; cctx.drawImage(photo, 0, 0, s, s); }
        else { cctx.imageSmoothingEnabled = false; cctx.drawImage(levels[k - 1], 0, 0, s, s); }
        var y = Math.round(yFrac * s);
        if (y > 0) {
          cctx.save(); cctx.beginPath(); cctx.rect(0, 0, s, y); cctx.clip();
          cctx.imageSmoothingEnabled = false; cctx.drawImage(levels[k], 0, 0, s, s);
          cctx.restore();
        }
      }
      function render1(p) {
        p1 = p; if (!g1) return;
        var G = g1, z = G.Z0 + (1 - G.Z0) * eIO(seg(p, .30, .48)), S = G.sFit * z, cx = G.W / 2, cy = G.H / 2;
        var tl = eIO(seg(p, .72, .84));
        if (tl > 0) { S = lerp(S, G.Sl, tl); cx = lerp(cx, G.lx, tl); cy = lerp(cy, G.ly, tl); }
        var tx = cx - 6.5 * S, ty = cy - 6.5 * S;
        put(cam, "cam", "transform", "translate(" + tx.toFixed(2) + "px," + ty.toFixed(2) + "px) scale(" + (S / G.Sb).toFixed(5) + ")");
        // gli angoli vivi arrivano dai bordi e scattano sugli ultimi pixel
        var b = eOut(seg(p, .08, .30)), ox = (1 - b) * G.trx, oy = (1 - b) * G.try_;
        if (b > .85) { ox = Math.round(ox); oy = Math.round(oy); }
        put(gTR, "tr", "attr", "translate(" + ox.toFixed(3) + " " + oy.toFixed(3) + ")");
        put(gBL, "bl", "attr", "translate(" + (-ox).toFixed(3) + " " + (-oy).toFixed(3) + ")");
        var s1 = eOut(seg(p, .40, .45)), s2 = eOut(seg(p, .45, .50));
        put(gSTL, "stl", "attr", "translate(" + (-2 * (1 - s1)).toFixed(3) + " " + (-2 * (1 - s1)).toFixed(3) + ")");
        put(gSTL, "stlo", "opacity", s1.toFixed(3));
        put(gSTL, "stlf", "fill", ctx.mix("#B9BABA", "#000000", s1));
        put(gSBR, "sbr", "attr", "translate(" + (2 * (1 - s2)).toFixed(3) + " " + (2 * (1 - s2)).toFixed(3) + ")");
        put(gSBR, "sbro", "opacity", s2.toFixed(3));
        put(gSBR, "sbrf", "fill", ctx.mix("#B9BABA", "#000000", s2));
        // fotografia -> sei passate di scansione -> un pixel -> il quadrato nero
        var q0 = eOut(seg(pe1, .2, .8)), lineY = -1, vec = p >= .72;
        put(core, "corevis", "visibility", vec ? "hidden" : "visible");
        put(coreV, "corev", "visibility", vec ? "visible" : "hidden");
        put(core, "clip", "clipPath", q0 < 1 ? "inset(0 0 " + ((1 - q0) * 100).toFixed(2) + "% 0)" : "none");
        var meterTxt;
        if (p < .48) {
          drawCore("photo", 0);
          if (q0 > 0 && q0 < 1) lineY = q0;
          meterTxt = "FRAME " + pct(p < .30 ? b * .55 : .55 + .45 * eIO(seg(p, .30, .48)));
        } else if (p < .66) {
          var k = Math.min(5, Math.floor((p - .48) / .03)), f = clamp((p - .48 - .03 * k) / .03, 0, 1), yf = Math.min(1, 1.25 * f);
          drawCore("pass", k, yf);
          if (yf < 1) lineY = yf;
          var shown = yf >= 1 ? N1[k] : (k ? N1[k - 1] : 0);
          meterTxt = shown ? shown + "×" + shown + " PX" : "FRAME 100%";
        } else if (!vec) {
          drawCore("fill", ctx.mix(C.photoMean, "#000000", eOut(seg(p, .66, .72))));
          meterTxt = "1×1 PX";
        } else meterTxt = "1×1 PX";
        if (lineY >= 0) {
          put(scan, "scanv", "visibility", "visible");
          put(scan, "scant", "transform", "translate(" + (tx + 4 * S).toFixed(2) + "px," + (ty + 4 * S + lineY * 5 * S - 1).toFixed(2) + "px) scaleX(" + (5 * S).toFixed(2) + ")");
        } else put(scan, "scanv", "visibility", "hidden");
        // logotipo e descrittore
        var w = eIO(seg(p, .82, .90));
        put(word, "wv", "visibility", w > 0 ? "visible" : "hidden");
        put(word, "wc", "clipPath", "inset(0 " + ((1 - w) * 100).toFixed(2) + "% 0 0)");
        var dd = ctx.bp() === "mobile" ? db : dl;
        dd.forEach(function (d, i) {
          var q = Math.floor(6 * seg(p, .86 + .02 * i, .89 + .02 * i)) / 6;
          put(d, "dv" + i, "visibility", q > 0 ? "visible" : "hidden");
          put(d, "dc" + i, "clipPath", "inset(0 " + ((1 - q) * 100).toFixed(2) + "% 0 0)");
        });
        put(hint, "hint", "opacity", p > .03 ? "0" : "1");
        put(cap, "cap", "opacity", (q0 >= 1 && p > .03 && p < .62) || reduce ? "1" : "0");
        put(meter, "meterO", "opacity", p < .76 ? "1" : "0");
        if (cache.meterT !== meterTxt) { cache.meterT = meterTxt; meter.textContent = meterTxt; }
        var st = p < .40 ? 0 : (p < .72 ? 1 : 2);
        if (cache.step !== st) {
          cache.step = st;
          stepBtns.forEach(function (bt, i) { if (i === st && !reduce) bt.setAttribute("aria-current", "step"); else bt.removeAttribute("aria-current"); });
        }
      }
      stepBtns.forEach(function (bt) {
        ctx.on(bt, "click", function () {
          if (reduce) { panel.scrollIntoView({ block: "center" }); return; }
          scrollToP(mk, +bt.getAttribute("data-p"));
        });
      });
      // striscia statica (riduci animazioni): tre stati disegnati con la stessa geometria
      function drawMini() {
        $$(".cr-mini-cv", mk).forEach(function (cv) {
          var i = +cv.getAttribute("data-i"), s = Math.round(cv.clientWidth * DPR) || 280;
          cv.width = cv.height = s;
          var x = cv.getContext("2d"), u = s * .84 / 13, o = (s - 13 * u) / 2;
          x.fillStyle = "#ECEDED"; x.fillRect(0, 0, s, s);
          var R = function (a, b2, w, h) { x.fillRect(o + a * u, o + b2 * u, w * u, h * u); };
          x.fillStyle = "#000";
          R(4, 0, 9, 2); R(11, 2, 2, 7); R(0, 4, 2, 9); R(2, 11, 7, 2);
          if (i > 0) { R(2, 2, 2, 2); R(9, 9, 2, 2); }
          if (i === 0 && photo) { x.imageSmoothingEnabled = true; x.drawImage(photo, o + 4 * u, o + 4 * u, 5 * u, 5 * u); }
          else if (i === 1 && levels) { x.imageSmoothingEnabled = false; x.drawImage(levels[3], o + 4 * u, o + 4 * u, 5 * u, 5 * u); }
          else if (i === 2) R(4, 4, 5, 5);
        });
      }
      loadImg(ctx.asset("ch1-fotografo.webp"), function (im) {
        photo = im; buildLevels(); coreState = ""; render1(p1);
        if (reduce) drawMini();
      });
      // la fotografia entra con una scansione mentre il capitolo sale nello schermo
      var pe1 = reduce ? 1 : 0;
      if (!reduce) ctx.scrub(mk, function (q) { pe1 = q; render1(p1); }, { mode: "enter", smooth: .2 });
      ctx.scrub(mk, render1, { layout: function () { var r = layout1(); if (r !== false && reduce) drawMini(); return r; } });

      /* ================= 2 · IL MODULO ================= */
      var md = $("#crModulo", root), wrap = $(".cr-bedwrap", md), bed = $(".cr-bed", md), bctx = bed.getContext("2d");
      var chrome = $(".cr-chrome", md), chips = $$(".cr-chips .cr-chip", md), gridBtn = $(".cr-gridbtn", md), readout = $(".cr-readout", md);
      var catBtns = $$(".cr-cat button", md);
      var pe2 = reduce ? 1 : 0, c2 = {}, IM = {}, g2 = null, p2 = 0, gridOn = false, hovering = false, mos = {}, bedLabel = 0, chipTxt = "";
      ["muro", "luna", "web"].forEach(function (k) {
        IM[k] = loadImg(ctx.asset(k === "web" ? "ch2-web-home.webp" : "ch2-poster-" + k + ".webp"), function () { IM[k].ok = true; draw2(p2, true); });
      });
      var WG = { r1: C.web.rows[1], r2: C.web.rows[2], r3: C.web.rows[3], col: C.web.col };
      var COL_P = ["#FFF1B4", "#FFF1B4", "#484E51", "#000000", "#FFF1B4"];
      var COL_W = ["#19171C", "#D0D03E", "#8F7F72", "#19171C", "#D0D03E", "#C0B9DA", "#8085CE"];
      function cellsOf(G) {
        return [[0, 0, 1, G.r1], [0, G.r1, G.col, G.r2], [G.col, G.r1, 1, G.r2], [0, G.r2, G.col, G.r3], [G.col, G.r2, 1, G.r3], [0, G.r3, G.col, 1], [G.col, G.r3, 1, 1]];
      }
      function layout2() {
        var Wb = wrap.clientWidth, Hb = wrap.clientHeight;
        if (!Wb || !Hb || reduce) return reduce ? undefined : false;
        var mob = ctx.bp() === "mobile";
        var h = .86 * Hb, w = h / 1.398;
        if (w > .94 * Wb) { w = .94 * Wb; h = 1.398 * w; }
        var PR = { x: (Wb - w) / 2, y: (Hb - h) / 2, w: w, h: h };
        var ww = Math.min(.94 * Wb, 760), wh = ww * 513 / 824, bar = mob ? 24 : 30;
        var WR = { x: (Wb - ww) / 2, y: (Hb - wh) / 2 + (mob ? 11 : 14), w: ww, h: wh };
        chrome.style.left = (WR.x - 8) + "px"; chrome.style.top = (WR.y - bar) + "px";
        chrome.style.width = (WR.w + 16) + "px"; chrome.style.height = (WR.h + bar + 8) + "px";
        var dw = Math.round(Wb * DPR), dh = Math.round(Hb * DPR);
        if (bed.width !== dw || bed.height !== dh) { bed.width = dw; bed.height = dh; }
        g2 = { Wb: Wb, Hb: Hb, PR: PR, WR: WR, mob: mob };
      }
      function mosaic(key, img, cell, n, srcW, srcH) {      // livello N di una cella (canvas offscreen ≤ 64px)
        var id = key + cell.join(",") + "|" + n;
        if (mos[id]) return mos[id];
        var sx = cell[0] * srcW, sy = cell[1] * srcH, sw = (cell[2] - cell[0]) * srcW, sh = (cell[3] - cell[1]) * srcH;
        var ny = Math.max(1, Math.round(n * sh / sw)), c = document.createElement("canvas");
        c.width = n; c.height = ny;
        var x = c.getContext("2d"); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high";
        x.drawImage(img, sx, sy, sw, sh, 0, 0, n, ny);
        mos[id] = c; return c;
      }
      function D(v) { return Math.round(v * DPR); }
      function devRect(R, c) {         // cella normalizzata -> rettangolo intero in pixel del dispositivo
        var X0 = D(R.x + c[0] * R.w), Y0 = D(R.y + c[1] * R.h), X1 = D(R.x + c[2] * R.w), Y1 = D(R.y + c[3] * R.h);
        return [X0, Y0, X1 - X0, Y1 - Y0];
      }
      function full(img, R) { var r = devRect(R, [0, 0, 1, 1]); if (img.ok) { bctx.imageSmoothingEnabled = true; bctx.imageSmoothingQuality = "high"; bctx.drawImage(img, r[0], r[1], r[2], r[3]); } }
      function staircase(R, t) {       // fronte a gradini (diagonale TL -> BR), 10 colonne di gradini quadrati
        var r = devRect(R, [0, 0, 1, 1]), step = r[2] / 10, ny = Math.ceil(r[3] / step), T = t * (10 + ny), pts = [];
        bctx.beginPath();
        for (var i = 0; i < 10; i++) {
          var rows = clamp(Math.ceil(T - i), 0, ny), x0 = r[0] + Math.round(i * step), x1 = r[0] + Math.round((i + 1) * step), y = r[1] + Math.min(r[3], Math.round(rows * step));
          if (rows > 0) bctx.rect(x0, r[1], x1 - x0, y - r[1]);
          pts.push([x0, y], [x1, y]);
        }
        return pts;
      }
      function scanOver(imgNew, R, t) {
        if (t <= 0) return;
        if (t >= 1) { full(imgNew, R); return; }
        bctx.save(); var pts = staircase(R, t); bctx.clip(); full(imgNew, R); bctx.restore();
        var r = devRect(R, [0, 0, 1, 1]);
        bctx.save(); bctx.globalCompositeOperation = "difference"; bctx.strokeStyle = "#fff"; bctx.lineWidth = 2 * DPR;
        bctx.beginPath();
        var started = false;
        pts.forEach(function (pt) {
          if (pt[1] <= r[1] || pt[1] >= r[1] + r[3]) { started = false; return; }
          if (!started) { bctx.moveTo(pt[0], pt[1]); started = true; } else bctx.lineTo(pt[0], pt[1]);
        });
        // tratti verticali tra i gradini
        for (var i = 0; i < pts.length - 2; i += 2) {
          var a = pts[i + 1], b2 = pts[i + 2];
          if (a[1] !== b2[1]) { bctx.moveTo(a[0], Math.max(r[1], Math.min(a[1], b2[1]))); bctx.lineTo(a[0], Math.min(r[1] + r[3], Math.max(a[1], b2[1]))); }
        }
        bctx.stroke(); bctx.restore();
      }
      function hline(x0, x1, y, g) { var m = (x0 + x1) / 2, h = (x1 - x0) / 2 * g; bctx.moveTo(m - h, y); bctx.lineTo(m + h, y); }
      function vline(x, y0, y1, g) { var m = (y0 + y1) / 2, h = (y1 - y0) / 2 * g; bctx.moveTo(x, m - h); bctx.lineTo(x, m + h); }
      function gridLines(R, G, g, alpha, outline) {
        var lw = outline ? DPR : Math.max(2, Math.round(1.5 * DPR)), o = (lw % 2) ? .5 : 0, X0 = D(R.x) + o, X1 = D(R.x + R.w) - o, Y0 = D(R.y) + o, Y1 = D(R.y + R.h) - o;
        var yr = function (v) { return D(R.y + v * R.h) + o; }, xc = D(R.x + G.col * R.w) + o;
        bctx.save(); bctx.lineWidth = lw; bctx.globalCompositeOperation = "difference"; bctx.strokeStyle = "rgba(255,255,255," + alpha + ")";
        bctx.beginPath();
        if (outline) { hline(X0, X1, Y0, g); hline(X0, X1, Y1, g); vline(X0, Y0, Y1, g); vline(X1, Y0, Y1, g); }
        hline(X0, X1, yr(G.r1), g); hline(X0, X1, yr(G.r2), g);
        if (G.r3 < .999) hline(X0, X1, yr(G.r3), g);
        vline(xc, yr(G.r1), Y1, g);
        bctx.stroke(); bctx.restore();
      }
      function ticks(R, G, alpha) {    // segni di taglio fuori dal formato, 12px
        var L = D(12), gap = D(5), lw = DPR, o = (lw % 2) ? .5 : 0;
        var X0 = D(R.x), X1 = D(R.x + R.w), Y0 = D(R.y), Y1 = D(R.y + R.h);
        bctx.save(); bctx.lineWidth = lw; bctx.strokeStyle = "rgba(0,0,0," + (.5 * alpha) + ")"; bctx.beginPath();
        [0, G.r1, G.r2, G.r3, 1].forEach(function (v) { var y = D(R.y + v * R.h) + o; bctx.moveTo(X0 - gap - L, y); bctx.lineTo(X0 - gap, y); bctx.moveTo(X1 + gap, y); bctx.lineTo(X1 + gap + L, y); });
        [0, G.col, 1].forEach(function (v) { var x = D(R.x + v * R.w) + o; bctx.moveTo(x, Y0 - gap - L); bctx.lineTo(x, Y0 - gap); bctx.moveTo(x, Y1 + gap); bctx.lineTo(x, Y1 + gap + L); });
        bctx.stroke(); bctx.restore();
      }
      function lerpG(a, b, t) { return { r1: lerp(a.r1, b.r1, t), r2: lerp(a.r2, b.r2, t), r3: lerp(a.r3, b.r3, t), col: lerp(a.col, b.col, t) }; }
      function lerpR(a, b, t) { return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t) }; }
      function draw2(p, force) {
        if (!g2) return;
        if (!force && p === p2 && draw2.done) return;
        p2 = p; draw2.done = true;
        var G2 = g2, PR = G2.PR, R = PR, G = G_POSTER, auto = 0, chipA = 0, readTxt, i, cells, r;
        bctx.setTransform(1, 0, 0, 1, 0, 0);
        bctx.clearRect(0, 0, bed.width, bed.height);
        var gw = eOut(seg(pe2, .25, .85));
        if (p < .08) {                                        // griglia in fil di ferro, poi il nero
          r = devRect(PR, [0, 0, 1, 1]); bctx.fillStyle = "#fff"; bctx.fillRect(r[0] - D(2), r[1] - D(2), r[2] + D(4), r[3] + D(4));
          gridLines(PR, G, gw, .35, true);
          var bk = Math.floor(4 * seg(p, .05, .08)) / 4;
          if (bk > 0) { r = devRect(PR, cellsOf(G)[3]); bctx.fillStyle = "rgba(0,0,0," + bk + ")"; bctx.fillRect(r[0], r[1], r[2], r[3]); }
          readTxt = "SCAN 01/03 · 000%";
        } else if (p < .60) {
          var s1 = eIO(seg(p, .08, .26)), s2 = eIO(seg(p, .34, .52));
          if (s1 < 1) {
            r = devRect(PR, [0, 0, 1, 1]); bctx.fillStyle = "#fff"; bctx.fillRect(r[0] - D(2), r[1] - D(2), r[2] + D(4), r[3] + D(4));
            gridLines(PR, G, 1, .35, true);
            r = devRect(PR, cellsOf(G)[3]); bctx.fillStyle = "#000"; bctx.fillRect(r[0], r[1], r[2], r[3]);
          }
          if (s2 <= 0) scanOver(IM.muro, PR, s1); else { full(IM.muro, PR); scanOver(IM.luna, PR, s2); }
          auto = Math.max(1 - seg(p, .08, .10), seg(p, .26, .28) * (1 - seg(p, .33, .34)), seg(p, .52, .54) * (1 - seg(p, .59, .60)));
          readTxt = p < .26 ? "SCAN 01/03 · " + pct(s1) : (p < .34 ? "01/03 · " + CAT[0].ro : (p < .52 ? "SCAN 02/03 · " + pct(s2) : "02/03 · " + CAT[1].ro));
        } else if (p < .70) {                                 // la luna si scompone cella per cella
          var L = Math.min(4, Math.floor(seg(p, .60, .70) * 5)), N = [16, 8, 4, 2, 1][L];
          cells = cellsOf(G);
          bctx.imageSmoothingEnabled = false;
          for (i = 0; i < 5; i++) {
            r = devRect(PR, cells[i]);
            if (N === 1 || !IM.luna.ok) { bctx.fillStyle = COL_P[i]; bctx.fillRect(r[0], r[1], r[2], r[3]); }
            else bctx.drawImage(mosaic("luna", IM.luna, cells[i], N, 1000, 1398), r[0], r[1], r[2], r[3]);
          }
          readTxt = N + "×" + N;
        } else if (p < .80) {                                 // i blocchi scivolano nella griglia del sito
          var t = eIO(seg(p, .70, .80));
          R = lerpR(PR, G2.WR, t); G = lerpG(G_POSTER, WG, t); cells = cellsOf(G);
          for (i = 0; i < 7; i++) {
            r = devRect(R, cells[i]); if (r[3] <= 0) continue;
            bctx.fillStyle = i < 5 ? ctx.mix(COL_P[i], COL_W[i], t) : COL_W[i]; bctx.fillRect(r[0], r[1], r[2], r[3]);
          }
          auto = seg(p, .70, .72) * (1 - seg(p, .80, .82));
          readTxt = "SCAN 03/03 · " + pct(t);
        } else {                                              // il sito si ricompone
          R = G2.WR; G = WG; cells = cellsOf(G);
          if (p >= .94 || !IM.web.ok) {
            if (IM.web.ok) full(IM.web, R);
            else for (i = 0; i < 7; i++) { r = devRect(R, cells[i]); bctx.fillStyle = COL_W[i]; bctx.fillRect(r[0], r[1], r[2], r[3]); }
            readTxt = "03/03 · " + CAT[2].ro; auto = Math.max(seg(p, .94, .96), 1 - seg(p, .80, .82));
          } else {
            var L2 = Math.min(6, Math.floor(seg(p, .80, .94) * 7)), N2 = Math.pow(2, L2);
            bctx.imageSmoothingEnabled = false;
            for (i = 0; i < 7; i++) {
              r = devRect(R, cells[i]);
              if (N2 === 1) { bctx.fillStyle = COL_W[i]; bctx.fillRect(r[0], r[1], r[2], r[3]); }
              else bctx.drawImage(mosaic("web", IM.web, cells[i], N2, 824, 513), r[0], r[1], r[2], r[3]);
            }
            readTxt = N2 + "×" + N2; auto = 1 - seg(p, .80, .82);
          }
        }
        if (p < .10) chipA = gw * (1 - seg(p, .08, .10));
        else if (p >= .70 && p < .82) chipA = auto;
        var forced = gridOn || hovering ? 1 : 0, ov = Math.max(auto, forced);
        if (p >= .08 && ov > 0) gridLines(R, G, 1, .85 * ov, false);
        ticks(R, G, p < .08 ? gw : 1);
        chrome.style.opacity = String(p < .70 ? 0 : seg(p, .76, .80));
        // etichette delle celle
        var chipOp = Math.max(chipA, forced), txt = (p >= .75 ? LAB_W : LAB_P).join();
        if (txt !== chipTxt) { chipTxt = txt; chips.forEach(function (c, j) { c.textContent = (p >= .75 ? LAB_W : LAB_P)[j]; }); }
        cells = cellsOf(G);
        chips.forEach(function (c, j) {
          var x = R.x + cells[j][0] * R.w, y = R.y + cells[j][1] * R.h, inset = G2.mob ? 4 : 8;
          if (p >= .70 && j === 0) inset = Math.max(2, Math.min(inset, (cells[0][3] * R.h - 16) / 2));
          c.style.transform = "translate(" + (x + inset).toFixed(1) + "px," + (y + inset).toFixed(1) + "px)";
          c.style.opacity = chipOp.toFixed(3);
        });
        if (readout.textContent !== readTxt) readout.textContent = readTxt;
        var ci = p < .34 ? 0 : (p < .60 ? 1 : 2);
        if (c2.cat !== ci) {
          c2.cat = ci;
          catBtns.forEach(function (bt, j) { if (j === ci) bt.setAttribute("aria-current", "true"); else bt.removeAttribute("aria-current"); });
        }
        var done = p >= .94 ? 3 : (p >= .52 ? 2 : (p >= .26 ? 1 : 0));
        if (c2.done !== done) { c2.done = done; catBtns.forEach(function (bt, j) { bt.classList.toggle("is-done", j < done); }); }
        var bl = p < .34 ? 0 : (p < .80 ? 1 : 2);
        if (bl !== bedLabel) { bedLabel = bl; bed.setAttribute("aria-label", CAT[bl].aria); }
      }
      catBtns.forEach(function (bt, i) {
        ctx.on(bt, "click", function () {
          if (reduce) { var f = $$(".cr-fig", md)[i]; if (f) f.scrollIntoView({ block: "center" }); return; }
          scrollToP(md, CAT[i].p);
        });
      });
      function setGrid(on) { gridOn = on; gridBtn.setAttribute("aria-pressed", String(on)); wrap.classList.toggle("is-grid", on); draw2(p2, true); }
      ctx.on(gridBtn, "click", function () { setGrid(!gridOn); });
      ctx.on(wrap, "pointerenter", function (e) { if (e.pointerType === "mouse") { hovering = true; draw2(p2, true); } });
      ctx.on(wrap, "pointerleave", function (e) { if (e.pointerType === "mouse") { hovering = false; draw2(p2, true); } });
      ctx.on(wrap, "pointerup", function (e) { if (e.pointerType !== "mouse" && !reduce) setGrid(!gridOn); });
      if (!reduce) ctx.scrub(md, function (q) { pe2 = q; draw2(p2, true); }, { mode: "enter", smooth: .2 });
      if (reduce) ctx.scrub(md, function () { /* tre figure statiche */ });
      if (!reduce) ctx.scrub(md, draw2, { layout: function () { var r = layout2(); if (r === false) return false; draw2.done = false; } });

      /* ================= 3 · LE BROCHURE ================= */
      var br = $("#crBro", root), scroller = $(".cr-scroller", br), track = $(".cr-track", br), scene = $(".cr-scene", br);
      var lift = $(".cr-lift", br), acc = $(".cr-acc", br), pansEl = $$(".cr-pan", br), shadow = $(".cr-shadow", br);
      var snaps = $$(".cr-snaps i", br), label = $(".cr-label", br), tabs = $$(".cr-tabs [role=tab]", br), sideBtns = $$(".cr-side button", br);
      var sub3El = $(".cr-sub3", br), fronts = $$(".cr-face--f", br), backs = $$(".cr-face--b", br);
      var st3 = { b: "generale", side: 0, c: reduce ? 1 : 0, k: 0, up: -1, w: 200, h: 284, phiEnd: 20, mob: false, tw: 0 };
      function setSprites() {
        var f = ctx.asset("ch3-" + st3.b + "-fuori.webp"), d = ctx.asset("ch3-" + st3.b + "-dentro.webp");
        pansEl.forEach(function (pn, i) {
          fronts[i].style.backgroundImage = "url(" + f + ")"; fronts[i].style.backgroundPosition = (i / 3 * 100) + "% 0";
          backs[i].style.backgroundImage = "url(" + d + ")"; backs[i].style.backgroundPosition = ((3 - i) / 3 * 100) + "% 0";
        });
        names();
      }
      function panelName(i) {                  // retro dell'anta i = anta interna 3-i
        var B = BRO[st3.b];
        return st3.side ? { pos: 4 - i, name: B.dentro[3 - i] } : { pos: i + 1, name: B.fuori[i] };
      }
      function names() { pansEl.forEach(function (pn, i) { var n = panelName(i); pn.setAttribute("aria-label", t("Anta ", "Panel ") + n.pos + t(" di 4: ", " of 4: ") + n.name); }); }
      function setLabel() {
        var B = BRO[st3.b], txt;
        if (st3.up >= 0) { var n = panelName(st3.up); txt = t("Anta ", "Panel ") + n.pos + "/4 · " + n.name; }
        else txt = B.title + " · " + (st3.side ? t("dentro", "inside") : t("fuori", "outside"));
        label.setAttribute("aria-live", st3.up >= 0 ? "off" : "polite");   // il nome dell'anta lo annuncia già il pulsante
        if (label.textContent !== txt) label.textContent = txt;
      }
      function layout3() {
        var vw = sc.clientWidth; if (!vw) return false;
        var bp = ctx.bp(), pad = clamp(.05 * vw, 20, 72), w;
        if (bp === "mobile") w = .62 * vw;
        else if (bp === "tablet") w = Math.min(185, (vw - 2 * pad) / (4 * .985));
        else w = clamp(.17 * vw, 200, 250);
        var s3t = sub3(window.matchMedia && window.matchMedia("(hover:hover)").matches, bp);
        if (sub3El && sub3El.textContent !== s3t) sub3El.textContent = s3t;
        st3.mob = bp === "mobile"; st3.w = w; st3.h = w * 428 / 301; st3.phiEnd = st3.mob ? 24 : 20;
        scene.style.setProperty("--w", w.toFixed(1) + "px"); scene.style.setProperty("--h", st3.h.toFixed(1) + "px");
        scene.style.height = (st3.h + (st3.mob ? 90 : 140)) + "px";
        var cw = w * (reduce ? 1 : Math.cos(st3.phiEnd / 2 * Math.PI / 180)), PW = 4 * cw;
        if (st3.mob) {
          var cl = scroller.clientWidth || vw, padL = Math.max(16, (cl - cw) / 2), TW = PW + 2 * padL;
          track.style.width = TW + "px";
          snaps.forEach(function (s, i) { s.style.left = (i < 4 ? padL + (i + .5) * cw : TW / 2) + "px"; });
          scroller.scrollLeft = (TW - cl) / 2;
        } else { track.style.width = ""; }
        apply3(); persp();
      }
      function apply3() {
        var w = st3.w, phiS = 180 - (180 - st3.phiEnd) * sstep(0, 1, st3.c), phi = phiS + (180 - phiS) * st3.k;
        var R = reduce ? 0 : 90 * sstep(60, 180, phi), x = 0, z = 0, pts = [], i;
        for (i = 0; i < 4; i++) {
          var a = reduce ? 0 : R + (i % 2 ? -1 : 1) * phi / 2;
          pts.push({ x: x, z: z, a: a });
          var rad = a * Math.PI / 180; x += w * Math.cos(rad); z -= w * Math.sin(rad);
        }
        var xs = pts.map(function (q) { return q.x; }).concat([x]), mn = Math.min.apply(null, xs), mx = Math.max.apply(null, xs), cx = (mn + mx) / 2;
        var closed = reduce ? 0 : sstep(150, 180, phi);
        pts.forEach(function (q, j) {
          pansEl[j].style.transform = "translate3d(" + (q.x - cx).toFixed(2) + "px,0," + (q.z + 1.2 * j * closed).toFixed(2) + "px) rotateY(" + (-q.a).toFixed(2) + "deg)";
        });
        lift.style.transform = reduce ? "none" : "translateY(" + ((1 - st3.c) * 60).toFixed(1) + "px)";
        shadow.style.opacity = (.25 * st3.c).toFixed(3);
        shadow.style.transform = "translateX(-50%) scaleX(" + Math.max(.2, (mx - mn) / 100).toFixed(3) + ")";
        acc.classList.toggle("is-moving", !reduce && (st3.c < 1 || st3.tw !== 0));
      }
      ctx.scrub(scene, function (p, info) { st3.c = info.isStatic ? 1 : clamp(2 * p, 0, 1); apply3(); }, { mode: "cross", layout: layout3 });
      // perspective dal centro della parte visibile (telefono)
      var sraf = 0;
      function persp() { sraf = 0; if (st3.mob && !reduce) scene.style.perspectiveOrigin = (scroller.scrollLeft + scroller.clientWidth / 2).toFixed(0) + "px 40%"; else scene.style.perspectiveOrigin = ""; }
      ctx.on(scroller, "scroll", function () { if (!sraf) sraf = requestAnimationFrame(persp); }, { passive: true });
      ctx.onCleanup(function () { cancelAnimationFrame(sraf); });
      ctx.on(window, "resize", function () { requestAnimationFrame(persp); });
      // Fuori / Dentro
      function setSide(s) {
        st3.side = s;
        acc.classList.toggle("is-flip", !!s);
        sideBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-side") === s)); });
        names(); setLabel();
      }
      sideBtns.forEach(function (b) { ctx.on(b, "click", function () { setSide(+b.getAttribute("data-side")); }); });
      // schede: si chiude, cambia, si riapre
      var tweenRaf = 0;
      ctx.onCleanup(function () { cancelAnimationFrame(tweenRaf); });
      function tween(from, to, ms, ez, done) {
        var t0 = performance.now();
        var tick = function (t) {
          var q = Math.min(1, (t - t0) / ms); st3.k = from + (to - from) * ez(q); apply3();
          if (q < 1) tweenRaf = requestAnimationFrame(tick); else { tweenRaf = 0; if (done) done(); }
        };
        tweenRaf = requestAnimationFrame(tick);
      }
      function setTab(b, focus) {
        if (b === (st3.target || st3.b)) return;
        st3.target = b;
        tabs.forEach(function (t) { var on = t.getAttribute("data-b") === b; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
        scene.setAttribute("aria-labelledby", "crTab-" + b);
        setUp(-1);
        cancelAnimationFrame(tweenRaf);
        if (reduce) { st3.b = b; setSprites(); setLabel(); return; }
        st3.tw = 1;
        tween(st3.k, 1, 320, eIn, function () {
          st3.b = st3.target; setSprites(); setLabel();
          tween(1, 0, 520, eOut, function () { st3.tw = 0; apply3(); });
        });
      }
      tabs.forEach(function (t, i) {
        ctx.on(t, "click", function () { setTab(t.getAttribute("data-b")); });
        ctx.on(t, "keydown", function (e) {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault(); e.stopPropagation();
          setTab(tabs[(i + 1) % 2].getAttribute("data-b"), true);
        });
      });
      // ante: passaggio, fuoco, tocco, frecce
      function setUp(i) {
        st3.up = i;
        pansEl.forEach(function (pn, j) { pn.classList.toggle("is-up", j === i); pn.setAttribute("aria-pressed", String(j === i)); });
        setLabel();
      }
      function visualOrder() { return st3.side ? [3, 2, 1, 0] : [0, 1, 2, 3]; }
      pansEl.forEach(function (pn, i) {
        ctx.on(pn, "pointerenter", function (e) { if (e.pointerType === "mouse") setUp(i); });
        ctx.on(pn, "focus", function () { var fv = true; try { fv = pn.matches(":focus-visible"); } catch (er) { /* vecchi browser */ } if (fv) setUp(i); });
        ctx.on(pn, "click", function (e) {
          if (e.detail === 0) { setUp(st3.up === i ? -1 : i); return; }   // tastiera (Invio / spazio)
          setUp(st3.up === i && !ctx.finePointer ? -1 : i);
        });
        ctx.on(pn, "keydown", function (e) {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault(); e.stopPropagation();
          var ord = visualOrder(), at = ord.indexOf(i), n = ord[clamp(at + (e.key === "ArrowRight" ? 1 : -1), 0, 3)];
          pansEl[n].focus();
          if (st3.mob) pansEl[n].scrollIntoView({ inline: "center", block: "nearest", behavior: reduce ? "auto" : "smooth" });
        });
      });
      ctx.on(acc, "pointerleave", function (e) { if (e.pointerType === "mouse" && !acc.contains(document.activeElement)) setUp(-1); });
      ctx.on(acc, "focusout", function (e) { if (!acc.contains(e.relatedTarget)) setUp(-1); });
      setSprites(); setUp(-1);
    }
  });
})();
