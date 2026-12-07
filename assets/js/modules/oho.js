/* =========================================================================
   Modulo OHO — "cambiare stato".
   01 il marchio (uovo di rami) si scioglie in una goccia che si divide in O·H·O,
      poi "no pack" viene colato nelle sue lettere (metaball sullo scheletro del marchio);
   02 la fustella dell'involucro (tavola 03) si chiude in 3D e cambia colore per formato;
   03 la label di OHO No Pack (tavola 05): cartellini da girare e il codice sull'uovo.
   Dati: assets/projects/oho/module/oho-data.js (tools/modules/oho.py).
   ========================================================================= */
(function () {
  "use strict";
  var $ = function (s, r) { return r.querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call(r.querySelectorAll(s)); };
  var MAROON = "#75121B", ORANGE = "#F5A121", RIM = "#9A343C", BG = "#F4ECEA";
  var SIZES = ["S", "M", "L", "XL"];
  var SIZE_P = [0.44, 0.60, 0.74, 0.92];            // dove ogni misura è piena (cap. 2)
  var WIPES = [[0.48, 0.58], [0.62, 0.72], [0.76, 0.86]];
  var TAGS = [                                        // ordine nel ventaglio: C (sinistra), A (centro), B (destra)
    { id: "c", n: 3, front: "valori nutrizionali, scadenza e conservazione", back: "certificazioni, dati del confezionatore e codice a barre",
      frontEn: "nutrition facts, expiry date and storage", backEn: "certifications, packer details and barcode" },
    { id: "a", n: 1, front: "OHO, il marchio e «uova fresche biologiche»", back: "l'invito «Scopri di più» con l'indirizzo del sito",
      frontEn: "OHO, the mark and “uova fresche biologiche” (fresh organic eggs)", backEn: "the prompt “Scopri di più” (find out more) with the website address" },
    { id: "b", n: 2, front: "4 uova, 240 g, misura M, categoria A", back: "come si legge il codice stampato sull'uovo",
      frontEn: "4 eggs, 240 g, size M, class A", backEn: "how to read the code printed on the egg" }
  ];
  // lettura del codice in inglese, stesso ordine di OHO_DATA.eggcode: traduzione dei testi del cartellino
  var EGG_EN = [
    { text: "0: farming method", note: "0 = organic, 1 = free range, 2 = barn, 3 = cages" },
    { text: "IT: code of the country of production", note: "IT = Italy" },
    { text: "070: ISTAT code of the municipality where the farm is located" },
    { text: "MN: code of the province where the farm is located" },
    { text: "222: unique code of the farm where the hen laid the egg" }
  ];
  function eggText(ctx, k) {
    var c = window.OHO_DATA.eggcode[k], e = EGG_EN[k] || {};
    if (ctx.lang === "en" && e.text) return { text: e.text, note: c.note ? (e.note || c.note) : "" };
    return { text: c.text, note: c.note || "" };
  }
  var FAN = { c: { x: -1.15, r: -9, y: 0, z: 1 }, a: { x: -0.5, r: 0, y: 10, z: 3 }, b: { x: 0.15, r: 9, y: 0, z: 2 } };

  // nome del cartellino: posizione, faccia visibile (senza dire quale sia fronte o retro: non confermato) e azione
  function tagText(ctx, k, other) {
    var g = TAGS[k];
    return ctx.t("Cartellino " + g.n + " di 3, " + (other ? "l'altra faccia: " + g.back : "una faccia: " + g.front) + ". Premi per girarlo.",
      "Tag " + g.n + " of 3, " + (other ? "the other side: " + g.backEn : "one side: " + g.frontEn) + ". Press to flip it.");
  }
  function svgPaths(ps) { return ps.map(function (d) { return '<path d="' + d + '"/>'; }).join(""); }
  function cl(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function ss(a, b, x) { var t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function eio(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function sine(t) { return -(Math.cos(Math.PI * t) - 1) / 2; }

  IDL.register("oho", {
    deps: ["assets/projects/oho/module/oho-data.js"],

    html: function (ctx) {
      var D = window.OHO_DATA, H = ctx.H, esc = ctx.esc, escA = ctx.escA, A = ctx.asset, t = ctx.t;
      if (!D) return "";
      var L = D.lockup, mk = D.mark, oh = D.oho, np = D.nopack;
      var lockSvg = '<svg class="oh-static__lock" viewBox="0 0 ' + L.w + " " + L.h + '" fill-rule="evenodd" aria-hidden="true" focusable="false">' +
        '<g fill="' + MAROON + '" transform="translate(' + L.oho_at[0] + "," + L.oho_at[1] + ')">' + svgPaths(oh.paths) + "</g>" +
        '<g fill="' + ORANGE + '" transform="translate(' + L.nopack_at[0] + "," + L.nopack_at[1] + ')">' + svgPaths(np.paths) + "</g></svg>";
      var face = function (k) { return '<div class="oh-face oh-face--' + k + '"><i class="oh-face__cur"></i><i class="oh-face__nx"></i></div>'; };
      var chips = SIZES.map(function (s, i) {
        return '<button type="button" class="oh-chip" data-i="' + i + '" style="--c:' + D.palette[s] + '" aria-pressed="' + (i === 0) + '" aria-label="' + escA(t("Formato ", "Size ")) + s + '"' + (i ? ' tabindex="-1"' : "") + '><i aria-hidden="true"></i>' + s + "</button>";
      }).join("");
      var tags = TAGS.map(function (g, i) {
        return '<button type="button" class="oh-tag oh-tag--' + g.id + '" data-i="' + i + '" aria-label="' + escA(tagText(ctx, i, false)) + '">' +
          '<span class="oh-tag__in">' +
            '<span class="oh-tag__f"><img src="' + A("tag-" + g.id + "-front.webp") + '" alt="" width="346" height="503" loading="lazy" decoding="async"></span>' +
            '<span class="oh-tag__b"><img src="' + A("tag-" + g.id + "-back.webp") + '" alt="" width="346" height="503" loading="lazy" decoding="async">' +
              (g.id === "b" ? '<i class="oh-tag__hot" aria-hidden="true"></i>' : "") + "</span>" +
          "</span></button>";
      }).join("");
      var codes = D.eggcode.map(function (c, i) {
        return '<button type="button" class="oh-code__chip" data-i="' + i + '" aria-pressed="false" aria-label="' + escA(eggText(ctx, i).text.replace(":", ",")) + '"' + (i ? ' tabindex="-1"' : "") + ">" + esc(c.code) + "</button>";
      }).join("");

      return '<section class="oh" aria-label="' + escA(t("OHO: il marchio e il logo, l'involucro per formati e la label", "OHO: the mark and the logo, the wrapper by size and the label")) + '">' +
        '<svg class="oh-edge" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 48V24H1440V48Z"/></svg>' +

        /* -- 01 solido, liquido, solido -- */
        '<div class="mod-pin oh-melt" data-scene style="--len:340;--len-m:270"><div class="mod-stick oh-melt__stick">' +
          '<div class="mod-head oh-head">' +
            '<h3 class="cs-h">' + H(t("Solido, liquido, solido", "Solid, liquid, solid")) + "</h3>" +
            '<p class="mod-lede">' + t("L'agar agar passa dallo stato <em>solido</em> allo stato <em>liquido</em> e viceversa.", "Agar agar goes from a <em>solid</em> state to a <em>liquid</em> state and back again.") + '</p>' +
            '<ol class="mod-steps oh-steps">' + t("<li>Il marchio</li><li>Liquido</li>", "<li>The mark</li><li>Liquid</li>") + '<li>OHO</li><li>OHO No Pack</li></ol>' +
            '<p class="mod-note oh-melt__note">' + t("Animazione realizzata per questo portfolio a partire dal marchio e dal logo della tavola 01.", "Animation built for this portfolio from the mark and the logo on plate 01.") + '</p>' +
          "</div>" +
          '<div class="oh-melt__stage">' +
            '<canvas class="oh-melt__cv" role="img" aria-label="' + escA(t("Il marchio di OHO, un uovo fatto di rami, si scioglie in una goccia che si divide nelle lettere O, H, O; sotto, «no pack» si riempie di arancione.", "The OHO mark, an egg made of branches, melts into a drop that splits into the letters O, H, O; below, “no pack” fills with orange.")) + '"></canvas>' +
            '<p class="oh-melt__cap mono">' + t("Il nome riprende la composizione chimica di agar e acqua.", "The name echoes the chemical make-up of agar and water.") + '</p>' +
          "</div>" +
          '<figure class="oh-static">' +
            '<div class="oh-static__row">' +
              '<svg class="oh-static__mark" viewBox="0 0 ' + mk.w + " " + mk.h + '" fill="' + MAROON + '" fill-rule="evenodd" role="img" aria-label="' + escA(t("Il marchio di OHO: un uovo fatto di rami", "The OHO mark: an egg made of branches")) + '">' + svgPaths(mk.paths) + "</svg>" +
              '<svg class="oh-static__oho" viewBox="0 0 ' + oh.w + " " + oh.h + '" fill="' + MAROON + '" fill-rule="evenodd" role="img" aria-label="' + escA(t("Il logo OHO", "The OHO logo")) + '">' + svgPaths(oh.paths) + "</svg>" +
              lockSvg.replace('aria-hidden="true" focusable="false"', 'role="img" aria-label="' + escA(t("Il logo OHO No Pack", "The OHO No Pack logo")) + '"') +
            "</div>" +
            '<figcaption class="mono">' + t("Il marchio, il logo OHO e il logo OHO No Pack (tavola 01).", "The mark, the OHO logo and the OHO No Pack logo (plate 01).") + '</figcaption>' +
          "</figure>" +
          '<span class="mod-hint oh-hint" aria-hidden="true">' + t("Scorri: il marchio cambia stato ↓", "Scroll: the mark changes state ↓") + '</span><span class="mod-meter oh-meter" aria-hidden="true">' + t("Stato · solido", "State · solid") + '</span>' +
        "</div></div>" +

        /* -- 02 un colore per formato -- */
        '<div class="mod-pin oh-fold" data-scene style="--len:280;--len-m:230"><div class="mod-stick oh-fold__stick">' +
          '<div class="mod-head oh-head">' +
            '<h3 class="cs-h">' + H(t("Un colore per formato", "One colour per size")) + "</h3>" +
            '<p class="mod-lede">' + t("Quattro misure, quattro colori: il nome <em>OHO</em> e la fascetta cambiano con il formato.", "Four sizes, four colours: the name <em>OHO</em> and the band change by size.") + '</p>' +
            '<p class="mod-sub oh-fold__sub">' + t("Scorri per chiudere l'involucro e cambiare misura, oppure scegli un formato.", "Scroll to close the wrapper and switch sizes, or pick one.") + '</p>' +
            '<div class="oh-chips" role="group" aria-label="' + escA(t("Formato dell'involucro", "Wrapper size")) + '" data-keys>' + chips + "</div>" +
            '<ol class="mod-steps oh-steps oh-fold__steps">' + t("<li>La grafica aperta</li><li>L'involucro</li>", "<li>The flat artwork</li><li>The wrapper</li>") + '<li>S</li><li>M</li><li>L</li><li>XL</li></ol>' +
            '<p class="mod-note oh-fold__note">' + t("Animazione realizzata per questo portfolio a partire dalle quattro grafiche dell'involucro (tavola 03).", "Animation built for this portfolio from the four wrapper artworks (plate 03).") + '</p>' +
          "</div>" +
          '<div class="oh-fold__stage" role="img" aria-label="' + escA(t("L'involucro di OHO: la grafica aperta si chiude in una confezione che gira su sé stessa e cambia colore per le misure S, M, L e XL.", "The OHO wrapper: the flat artwork closes into a pack that turns on itself and changes colour for sizes S, M, L and XL.")) + '">' +
            '<div class="oh-fold__shadow" aria-hidden="true"></div>' +
            '<div class="oh-box" aria-hidden="true">' + face("back") + face("top") + face("front") + '<div class="oh-face oh-face--w"></div><div class="oh-face oh-face--e"></div></div>' +
          "</div>" +
          '<span class="mod-hint oh-hint" aria-hidden="true">' + t("Scorri: l'involucro si chiude ↓", "Scroll: the wrapper closes ↓") + '</span><span class="mod-meter oh-meter" aria-hidden="true">' + t("Mis. S", "Size S") + '</span>' +
        "</div></div>" +

        /* -- 03 la label -- */
        '<div class="mod-free oh-label" data-scene>' +
          '<div class="mod-head oh-label__head">' +
            '<h3 class="cs-h">' + H(t("OHO No Pack, la label", "OHO No Pack, the label")) + "</h3>" +
            '<p class="mod-lede">' + t("Il blocco di agar, legato con lo spago, porta la sua <em>label</em>.", "The agar block, tied with twine, carries its own <em>label</em>.") + '</p>' +
            '<p class="mod-sub oh-label__sub">' + t("Passa su un cartellino per sollevarlo, cliccalo per girarlo.", "Hover over a tag to lift it, click it to flip it.") + '</p>' +
          "</div>" +
          '<figure class="oh-label__photo"><img src="' + A("nopack-photo.webp") + '" alt="' + escA(t("OHO No Pack: il blocco di agar legato con lo spago e la sua label.", "OHO No Pack: the agar block tied with twine, with its label.")) + '" width="910" height="683" loading="lazy" decoding="async"></figure>' +
          '<div class="oh-fan" data-keys>' +
            '<svg class="oh-twine" aria-hidden="true" focusable="false"><path class="oh-twine__sh"/><path class="oh-twine__s"/></svg>' +
            '<div class="oh-fan__tags">' + tags + "</div>" +
            '<div class="oh-deck"><button type="button" class="oh-deck__btn" data-d="-1" aria-label="' + escA(t("Cartellino precedente", "Previous tag")) + '">‹</button>' +
              '<span class="oh-deck__n mono" aria-hidden="true">1/3</span>' +
              '<button type="button" class="oh-deck__btn" data-d="1" aria-label="' + escA(t("Cartellino successivo", "Next tag")) + '">›</button></div>' +
          "</div>" +
          '<div class="oh-code">' +
            '<p class="oh-code__t mono">' + t("Il codice sull'uovo", "The code on the egg") + '</p>' +
            '<div class="oh-code__chips" role="group" aria-label="' + escA(t("Il codice sull'uovo", "The code on the egg")) + '" data-keys>' + codes + "</div>" +
            '<p class="oh-code__out" aria-live="polite"></p>' +
            '<p class="mod-note oh-label__note">' + t("Le sei facce dei tre cartellini, dalla tavola 05.", "The six faces of the three tags, from plate 05. The code readings are translated from the Italian on the tag.") + '</p>' +
          "</div>" +
        "</div>" +
      "</section>";
    },

    init: function (root, ctx) {
      var D = window.OHO_DATA, reduce = ctx.reduce, range = ctx.range, tx = ctx.t;
      var preloaded = false;
      function preload() {
        if (preloaded) return; preloaded = true;
        var files = SIZES.map(function (s) { return "net-" + s + ".webp"; }).concat(["tag-a-front.webp", "tag-b-front.webp", "tag-c-front.webp", "tag-a-back.webp", "tag-b-back.webp", "tag-c-back.webp", "nopack-photo.webp"]);
        files.forEach(function (f) { var im = new Image(); im.decoding = "async"; im.src = ctx.asset(f); if (im.decode) im.decode().catch(function () {}); });
      }

      /* ---------------- bordo liquido ---------------- */
      var edge = $(".oh-edge path", root);
      function setEdge(p) {
        var amp = 22 * (1 - p), ph = 3 * p, pts = [], n = 24;
        for (var i = 0; i <= n; i++) {
          var x = 1440 * i / n, y = 26 + amp * Math.sin(i / n * Math.PI * 3 + ph * 2) * (0.6 + 0.4 * Math.sin(i / n * Math.PI));
          pts.push((i ? "L" : "M") + x.toFixed(0) + " " + y.toFixed(1));
        }
        edge.setAttribute("d", pts.join("") + "L1440 48L0 48Z");
      }
      ctx.scrub(root, setEdge, { mode: "enter", smooth: 0.2, "static": 1 });

      /* ================= 01 · SOLIDO, LIQUIDO, SOLIDO ================= */
      var melt = $(".oh-melt", root), mStage = $(".oh-melt__stage", melt), cv = $(".oh-melt__cv", melt), g2 = cv.getContext("2d");
      var mSteps = $$(".oh-steps li", melt), mHint = $(".oh-hint", melt), mMeter = $(".oh-meter", melt), mCap = $(".oh-melt__cap", melt);
      var M = D.melt, N = M.P0.length, NB = M.B.length, T = M.T;
      var x0 = new Float32Array(N), y0 = new Float32Array(N), r0 = new Float32Array(N), ph = new Float32Array(N), stg = new Float32Array(N);
      var isB = new Uint8Array(N), bIdx = new Int32Array(N), dripK = new Int8Array(N);
      var X = new Float32Array(N), Y = new Float32Array(N), R = new Float32Array(N);
      var ymin = 1e9, ymax = -1e9, i, j;
      for (i = 0; i < N; i++) { x0[i] = M.P0[i][0]; y0[i] = M.P0[i][1]; r0[i] = M.R0[i]; if (y0[i] < ymin) ymin = y0[i]; if (y0[i] > ymax) ymax = y0[i]; bIdx[i] = -1; dripK[i] = -1; }
      var seed = 3, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      for (i = 0; i < N; i++) { ph[i] = rnd() * Math.PI * 2; stg[i] = (y0[i] - ymin) / (ymax - ymin); }
      for (j = 0; j < NB; j++) { isB[M.B[j]] = 1; bIdx[M.B[j]] = j; }
      M.drips.forEach(function (d, k) { dripK[d] = k; });
      var DC = M.drop_centre, DK = M.drop_scale, SK = M.stretch_scale;
      var markPath = new Path2D(D.mark.paths.join(" ")), ohoPath = new Path2D(D.oho.paths.join(" ")), npPath = new Path2D(D.nopack.paths.join(" "));
      var MKO = [M.mark_centre_page[0] - D.mark.page_origin[0], M.mark_centre_page[1] - D.mark.page_origin[1]];    // centro del marchio nel suo riquadro
      var OHO_C = [M.oho_centre_page[0] - D.oho.page_origin[0], M.oho_centre_page[1] - D.oho.page_origin[1]];
      var Lk = D.lockup, LKC = [Lk.w / 2, Lk.h / 2];
      var OHO_END = [Lk.oho_at[0] + OHO_C[0] - LKC[0], Lk.oho_at[1] + OHO_C[1] - LKC[1]];   // centro di OHO nel lockup centrato
      var NP_AT = [Lk.nopack_at[0] - LKC[0], Lk.nopack_at[1] - LKC[1]];
      var NP_TOP = 0, NP_BOT = 0;
      D.nopack.boxes.forEach(function (b, k) { if (!k || b[1] < NP_TOP) NP_TOP = b[1]; if (b[3] > NP_BOT) NP_BOT = b[3]; });

      var mMob = false, W = 0, Hh = 0, u = 1, step = 3, gw = 0, gh = 0, F = null, dpr = 1, cx = 0, cy = 0, mp = 0, tNow = 0;
      var dent = { x: 0, y: 0, s: 0, target: 0, on: false };
      function mLayout() {
        var r = mStage.getBoundingClientRect(); if (!r.width || !r.height) return false;
        dpr = Math.min(2, window.devicePixelRatio || 1);
        W = r.width; Hh = r.height;
        cv.width = Math.round(W * dpr); cv.height = Math.round(Hh * dpr);
        var mob = mMob = ctx.bp() === "mobile", reserve = mob ? 96 : 100;
        var artH = Hh - reserve;
        u = Math.min(W * 0.8 / 650, artH / 820);
        cx = W / 2; cy = artH / 2 + (mob ? 6 : 14);
        step = mob ? 2.5 : 3;
        gw = Math.ceil(W / step) + 2; gh = Math.ceil(Hh / step) + 2; F = new Float32Array(gw * gh);
        nb1 = null;
      }
      function state(p) {
        var m = ss(0.06, 0.32, p), q = cl((p - 0.42) / 0.22, 0, 1);
        var wob = ss(0.28, 0.36, p) * (1 - ss(0.44, 0.52, p)), s = Math.sin(2 * Math.PI * (p - 0.32) / 0.1);
        var br = reduce ? 0 : ss(0.26, 0.32, p) * (1 - ss(0.44, 0.50, p)) * 0.012 * Math.sin(2 * Math.PI * 0.55 * tNow / 1000);
        for (i = 0; i < N; i++) {
          var local = cl(m * 1.7 - stg[i] * 0.7, 0, 1);
          var sag = local * local * 90 * (1 - stg[i] * 0.7);
          var x = x0[i] + Math.sin(ph[i] + 7 * m) * 6 * Math.sin(Math.PI * m), y = y0[i] + sag;
          var r = r0[i] * (1 + 0.9 * ss(0, 0.5, local));
          if (!isB[i]) {
            var dx = (x0[i] - DC[0]) * DK[0] + DC[0], dy = (y0[i] - DC[1]) * DK[1] + DC[1], k = ss(0.1, 0.8, local);
            x += (dx - x) * k; y += (dy - y) * k;
            r *= 1 - ss(0.72, 1, local);
            var dk = dripK[i];
            if (dk >= 0) { var t0 = 0.35 + 0.1 * dk; if (m > t0) { var uu = (m - t0) / (1 - t0); y = y0[i] + 900 * uu * uu; r = r0[i] * 1.8 * (1 - 0.3 * uu); } }
          } else {
            var jb = bIdx[i], kb = eio(ss(0.05, 0.95, local));
            x = x0[i] * (1 - kb) + M.PD[jb][0] * kb;
            y = (y0[i] + sag) * (1 - kb) + M.PD[jb][1] * kb;
            r = r0[i] * (1 - kb) + M.R_drop * kb;
            x *= 1 + 0.05 * wob * s + br; y = DC[1] + (y - DC[1]) * (1 - 0.05 * wob * s - br);
            if (q > 0) {
              var a = eio(cl(q / 0.4, 0, 1));
              var ex = (M.PD[jb][0] - DC[0]) * SK[0], ey = (M.PD[jb][1] - DC[1]) * SK[1];
              x += (ex - x) * a; y += (ey - y) * a;
              var lead = M.LT[jb] === 1 ? cl((q - 0.42) / 0.58, 0, 1) : cl((q - 0.3) / 0.6, 0, 1), e = eio(lead);
              x += (M.PT[jb][0] - x) * e; y += (M.PT[jb][1] - y) * e;
              var rr = ss(0.35, 1, q); r = M.R_drop * (1 - rr) + M.RT[jb] * rr;
            }
          }
          X[i] = x; Y[i] = y; R[i] = r;
        }
      }
      function field() {
        F.fill(0);
        var gx0 = 1e9, gy0 = 1e9, gx1 = -1, gy1 = -1, gx, gy;
        for (i = 0; i < N; i++) {
          var r = R[i] * u; if (r < 0.6) continue;
          var px = (cx + X[i] * u) / step, py = (cy + Y[i] * u) / step, rg = r / step, inv = 1 / (rg * rg);
          var xa = Math.max(0, Math.floor(px - rg)), xb = Math.min(gw - 1, Math.ceil(px + rg));
          var ya = Math.max(0, Math.floor(py - rg)), yb = Math.min(gh - 1, Math.ceil(py + rg));
          if (xa > xb || ya > yb) continue;
          if (xa < gx0) gx0 = xa; if (ya < gy0) gy0 = ya; if (xb > gx1) gx1 = xb; if (yb > gy1) gy1 = yb;
          for (gy = ya; gy <= yb; gy++) {
            var ddy = gy - py, row = gy * gw, d2y = ddy * ddy * inv;
            for (gx = xa; gx <= xb; gx++) {
              var ddx = gx - px, d2 = ddx * ddx * inv + d2y;
              if (d2 < 1) { var k = 1 - d2; F[row + gx] += k * k * k; }
            }
          }
        }
        if (dent.s > 0.01 && gx1 >= 0) {                 // "tocca il liquido": una sfera negativa
          var dr = 70 * u / step, di = 1 / (dr * dr), dpx = dent.x / step, dpy = dent.y / step, w8 = 0.8 * dent.s;
          var ax = Math.max(gx0, Math.floor(dpx - dr)), bx = Math.min(gx1, Math.ceil(dpx + dr));
          var ay = Math.max(gy0, Math.floor(dpy - dr)), by = Math.min(gy1, Math.ceil(dpy + dr));
          for (gy = ay; gy <= by; gy++) for (gx = ax; gx <= bx; gx++) {
            var e2 = ((gx - dpx) * (gx - dpx) + (gy - dpy) * (gy - dpy)) * di;
            if (e2 < 1) { var kk = 1 - e2; F[gy * gw + gx] -= w8 * kk * kk * kk; }
          }
        }
        return [gx0, gy0, gx1, gy1];
      }
      /* marching squares con contorni collegati -> un Path2D (evenodd) */
      var nb1 = null, nb2, ex, ey, seen, stamp = 0, used = [];
      function contour(bb) {
        var n = gw * gh * 2;
        if (!nb1 || nb1.length !== n) { nb1 = new Int32Array(n).fill(-1); nb2 = new Int32Array(n).fill(-1); ex = new Float32Array(n); ey = new Float32Array(n); seen = new Uint32Array(n); used = []; }
        for (var z = 0; z < used.length; z++) { nb1[used[z]] = -1; nb2[used[z]] = -1; }
        used.length = 0;
        var gx, gy, xg0 = Math.max(0, bb[0] - 1), xg1 = Math.min(gw - 2, bb[2] + 1), yg0 = Math.max(0, bb[1] - 1), yg1 = Math.min(gh - 2, bb[3] + 1);
        function pt(key, xa, ya, fa, xb, yb, fb) {
          if (nb1[key] === -1 && nb2[key] === -1) { var t = (T - fa) / (fb - fa); ex[key] = (xa + (xb - xa) * t) * step; ey[key] = (ya + (yb - ya) * t) * step; }
        }
        function seg(k1, k2) {
          if (nb1[k1] === -1) { nb1[k1] = k2; used.push(k1); } else nb2[k1] = k2;
          if (nb1[k2] === -1) { nb1[k2] = k1; used.push(k2); } else nb2[k2] = k1;
        }
        for (gy = yg0; gy <= yg1; gy++) {
          for (gx = xg0; gx <= xg1; gx++) {
            var ia = gy * gw + gx, a = F[ia], b = F[ia + 1], c = F[ia + gw + 1], d = F[ia + gw];
            var idx = (a > T ? 8 : 0) | (b > T ? 4 : 0) | (c > T ? 2 : 0) | (d > T ? 1 : 0);
            if (idx === 0 || idx === 15) continue;
            var kT = ia * 2, kB = (ia + gw) * 2, kL = ia * 2 + 1, kR = (ia + 1) * 2 + 1;
            if ((a > T) !== (b > T)) pt(kT, gx, gy, a, gx + 1, gy, b);
            if ((d > T) !== (c > T)) pt(kB, gx, gy + 1, d, gx + 1, gy + 1, c);
            if ((a > T) !== (d > T)) pt(kL, gx, gy, a, gx, gy + 1, d);
            if ((b > T) !== (c > T)) pt(kR, gx + 1, gy, b, gx + 1, gy + 1, c);
            var cen = (a + b + c + d) * 0.25 > T;
            switch (idx) {
              case 1: case 14: seg(kL, kB); break;
              case 2: case 13: seg(kB, kR); break;
              case 3: case 12: seg(kL, kR); break;
              case 4: case 11: seg(kT, kR); break;
              case 6: case 9: seg(kT, kB); break;
              case 7: case 8: seg(kL, kT); break;
              case 5: if (cen) { seg(kT, kL); seg(kB, kR); } else { seg(kT, kR); seg(kL, kB); } break;
              case 10: if (cen) { seg(kT, kR); seg(kL, kB); } else { seg(kL, kT); seg(kB, kR); } break;
            }
          }
        }
        stamp++;
        var path = new Path2D();
        for (var u0 = 0; u0 < used.length; u0++) {
          var s0 = used[u0]; if (seen[s0] === stamp) continue;
          var prev = -1, cur = s0, guard = 0;
          path.moveTo(ex[cur], ey[cur]);
          while (guard++ < 200000) {
            seen[cur] = stamp;
            var nx = nb1[cur] !== prev ? nb1[cur] : nb2[cur];
            if (nx === -1 || nx === s0 || seen[nx] === stamp) break;
            path.lineTo(ex[nx], ey[nx]); prev = cur; cur = nx;
          }
          path.closePath();
        }
        return path;
      }
      function vec(path, ox, oy, alpha, fill) {         // un vettore di Ilaria in unità pagina, centrato in (ox, oy)
        g2.save(); g2.globalAlpha = alpha; g2.translate(cx + ox * u, cy + oy * u); g2.scale(u, u);
        g2.fillStyle = fill; g2.fill(path, "evenodd"); g2.restore();
      }
      function drawMelt() {
        var p = mp;
        g2.setTransform(dpr, 0, 0, dpr, 0, 0);
        g2.clearRect(0, 0, W, Hh);
        var aMark = 1 - range(p, 0.06, 0.11);
        if (aMark > 0) vec(markPath, -MKO[0], -MKO[1], aMark, MAROON);
        var aField = range(p, 0.05, 0.08) * (1 - range(p, 0.60, 0.66));
        if (aField > 0) {
          state(p);
          var path = contour(field());
          var gl = ss(0.08, 0.20, p) * (1 - ss(0.60, 0.68, p));
          g2.globalAlpha = aField;
          g2.fillStyle = gl > 0.01 ? RIM : MAROON; g2.fill(path, "evenodd");
          if (gl > 0.01) { g2.save(); g2.clip(path, "evenodd"); g2.translate(4 * u * gl, 6 * u * gl); g2.fillStyle = MAROON; g2.fill(path, "evenodd"); g2.restore(); }
          g2.globalAlpha = 1;
        }
        var aOho = range(p, 0.60, 0.66);
        if (aOho > 0) {
          var k = eio(range(p, 0.68, 0.76));
          vec(ohoPath, OHO_END[0] * k - OHO_C[0], OHO_END[1] * k - OHO_C[1], aOho, MAROON);
        }
        var mould = ss(0.70, 0.76, p);
        if (mould > 0) {
          var f = sine(range(p, 0.76, 0.94));
          g2.save(); g2.translate(cx + NP_AT[0] * u, cy + NP_AT[1] * u); g2.scale(u, u);
          if (f < 1) { g2.globalAlpha = mould; g2.fillStyle = "rgba(245,161,33,.18)"; g2.fill(npPath, "evenodd"); g2.globalAlpha = 1; }
          if (f >= 1) { g2.fillStyle = ORANGE; g2.fill(npPath, "evenodd"); }
          else if (f > 0) {
            g2.clip(npPath, "evenodd");
            var level = NP_BOT + 2 - (NP_BOT - NP_TOP + 14) * f, amp = 9 * Math.pow(1 - f, 0.7), phs = 40 * p + (reduce ? 0 : tNow * 0.0025);
            g2.beginPath(); g2.moveTo(-10, NP_BOT + 20);
            for (var x = -10; x <= Lk.w + 10; x += 8) g2.lineTo(x, level + amp * Math.sin(2 * Math.PI * x / 46 + phs));
            g2.lineTo(Lk.w + 10, NP_BOT + 20); g2.closePath();
            g2.fillStyle = ORANGE; g2.fill();
          }
          g2.restore();
        }
      }
      var lastStep = -1, lastMeter = "";
      function setMelt(p, info) {
        mp = p;
        if (p > 0.5) preload();
        drawMelt();
        var s = p < 0.10 ? 0 : (p < 0.60 ? 1 : (p < 0.74 ? 2 : 3));
        if (s !== lastStep || (info && info.isStatic)) { lastStep = s; mSteps.forEach(function (li, k) { li.classList.toggle("is-on", reduce || k === s); }); }
        var mt = p >= 0.12 && p < 0.62 ? tx("Stato · liquido", "State · liquid") : tx("Stato · solido", "State · solid");
        if (mt !== lastMeter) { lastMeter = mt; mMeter.textContent = mt; }
        var hintOn = p <= 0.03;
        mHint.style.opacity = hintOn ? "1" : "0";
        mMeter.style.opacity = hintOn && mMob ? "0" : "1";
        var c = range(p, 0.62, 0.68);
        mCap.style.opacity = String(c);
        mCap.style.transform = "translate(-50%," + (8 * (1 - c)).toFixed(1) + "px)";
      }
      if (reduce) root.classList.add("oh--static");
      ctx.scrub(melt, setMelt, { smooth: 0.16, layout: mLayout, "static": 1 });
      // tempo: respiro della goccia, onda della colata, ammaccatura (solo quando serve ridisegnare)
      var dentVel = 0, lastLive = false;
      ctx.loop(mStage, function (t, dt) {
        tNow = t;
        var live = (mp > 0.26 && mp < 0.50) || (mp > 0.76 && mp < 0.94);
        var tgt = dent.on && mp > 0.26 && mp < 0.50 ? 1 : 0;
        // molla critica ~400 ms
        var k = dt / 1000, acc = 220 * (tgt - dent.s) - 28 * dentVel;
        dentVel += acc * k; dent.s += dentVel * k;
        if (dent.s < 0.001 && tgt === 0) { dent.s = 0; dentVel = 0; }
        var moving = dent.s > 0 || dentVel !== 0;
        if (live || moving || lastLive) drawMelt();
        lastLive = live || moving;
      });
      function dentAt(e) {
        var r = mStage.getBoundingClientRect();
        dent.x = e.clientX - r.left; dent.y = e.clientY - r.top;
      }
      if (!reduce) {
        ctx.on(mStage, "pointermove", function (e) { if (e.pointerType === "mouse" || e.pointerType === "pen" || dent.on) { dentAt(e); dent.on = true; } }, { passive: true });
        ctx.on(mStage, "pointerdown", function (e) { dentAt(e); dent.on = true; }, { passive: true });
        ["pointerleave", "pointercancel"].forEach(function (ev) { ctx.on(mStage, ev, function () { dent.on = false; }, { passive: true }); });
        ctx.on(mStage, "pointerup", function (e) { if (e.pointerType !== "mouse") dent.on = false; }, { passive: true });
      }

      /* ================= 02 · UN COLORE PER FORMATO ================= */
      var fold = $(".oh-fold", root), fStick = $(".oh-fold__stick", fold), fStage = $(".oh-fold__stage", fold), box = $(".oh-box", fold);
      var shadow = $(".oh-fold__shadow", fold), chipsWrap = $(".oh-chips", fold), chips = $$(".oh-chip", fold);
      var fSteps = $$(".oh-steps li", fold), fHint = $(".oh-hint", fold), fMeter = $(".oh-meter", fold);
      var faces = {}; ["back", "top", "front", "w", "e"].forEach(function (k) { faces[k] = $(".oh-face--" + k, box); });
      var TEX = ["back", "top", "front"].map(function (k) { return { k: k, cur: $(".oh-face__cur", faces[k]), nx: $(".oh-face__nx", faces[k]), y0: D.nets.faces[k][0], h: D.nets.faces[k][1] - D.nets.faces[k][0] }; });
      var texUrl = SIZES.map(function (s) { return 'url("' + ctx.asset("net-" + s + ".webp") + '")'; });
      var fMob = false, fu = 0.5, fH = 0, fSc = 1.22, fp = 0, drag = 0, curTex = -1, nxTex = -1, pick = 3, lastIdx = -1, lastFStep = -1;
      function fLayout() {
        var r = fStage.getBoundingClientRect(); if (!r.width || !r.height) return false;
        fMob = ctx.bp() === "mobile";
        var h = r.height - (fMob ? 44 : 56);
        fu = Math.min(r.width * 0.86 / 893, h * 0.78 / 677);
        fH = r.height;
        fSc = fMob ? 1.4 : 1.22;
        fStage.style.setProperty("--u", fu.toFixed(4));
        fStage.style.setProperty("--cy", (h / 2).toFixed(1) + "px");
      }
      function setTex(el, idx) { el.style.backgroundImage = idx < 0 ? "none" : texUrl[idx]; }
      function wipe(t) {
        var Yl = 677 - 691 * eio(t), amp = 7 * Math.sin(Math.PI * t);
        TEX.forEach(function (f) {
          var pts = [];
          for (var q = 0; q <= 16; q++) {
            var x = q / 16, wy = cl(Yl + amp * Math.sin(x * 9 + 6 * t) - f.y0, 0, f.h);
            pts.push((x * 100).toFixed(1) + "% " + (wy / f.h * 100).toFixed(2) + "%");
          }
          pts.push("100% 100%", "0% 100%");
          f.nx.style.clipPath = "polygon(" + pts.join(",") + ")";
        });
      }
      function sizeAt(p) { return p < 0.53 ? 0 : (p < 0.67 ? 1 : (p < 0.81 ? 2 : 3)); }
      function poseFold() {
        var p = fp, isStatic = reduce;
        var fs = eio(range(p, 0.06, 0.24)), fn = eio(range(p, 0.14, 0.32)), tilt = eio(range(p, 0.08, 0.36));
        var yaw = -20 * tilt + 360 * sine(range(p, 0.36, 0.96)) + drag;
        var s = 1 + (fSc - 1) * tilt;
        faces.w.style.transform = "rotateY(" + (-90 * fs).toFixed(2) + "deg)";
        faces.e.style.transform = "rotateY(" + (90 * fs).toFixed(2) + "deg)";
        faces.back.style.transform = "rotateX(" + (90 * fn).toFixed(2) + "deg)";
        faces.front.style.transform = "rotateX(" + (-90 * fn).toFixed(2) + "deg)";
        box.style.setProperty("--line", (1 - Math.max(fs, fn)).toFixed(3));
        box.style.setProperty("--shade", (0.10 * fs).toFixed(3));
        box.style.transform = "translateY(" + (0.06 * fH * tilt).toFixed(1) + "px) translateZ(" + (-60 * tilt).toFixed(1) + "px) scale3d(" + s.toFixed(4) + "," + s.toFixed(4) + "," + s.toFixed(4) + ") rotateX(" + (56 * tilt).toFixed(2) + "deg) rotateZ(" + yaw.toFixed(2) + "deg) translateZ(" + (179 * fu * fn).toFixed(1) + "px)";
        shadow.style.opacity = tilt.toFixed(3);
        // colori
        var cur = 0, nx = -1, t = 0, mixT = 0;
        if (isStatic) cur = pick;
        else {
          for (var w = 0; w < WIPES.length; w++) {
            if (p >= WIPES[w][1]) cur = w + 1;
            else if (p > WIPES[w][0]) { cur = w; nx = w + 1; t = range(p, WIPES[w][0], WIPES[w][1]); break; }
          }
        }
        if (cur !== curTex) { curTex = cur; TEX.forEach(function (f) { setTex(f.cur, cur); }); }
        if (nx !== nxTex) { nxTex = nx; TEX.forEach(function (f) { setTex(f.nx, nx); if (nx < 0) f.nx.style.clipPath = "polygon(0 100%,100% 100%,100% 100%,0 100%)"; }); }
        if (nx >= 0) { wipe(t); mixT = ss(0.4, 0.6, t); }
        var cA = ctx.rgb(D.palette[SIZES[cur]]), cB = nx >= 0 ? ctx.rgb(D.palette[SIZES[nx]]) : cA;
        var col = [ctx.lerp(cA[0], cB[0], mixT), ctx.lerp(cA[1], cB[1], mixT), ctx.lerp(cA[2], cB[2], mixT)];
        var tint = isStatic ? 0.07 : 0.07 * range(p, 0, 0.06);
        fStick.style.backgroundColor = ctx.mix(BG, col, tint);
        var idx = isStatic ? pick : (nx >= 0 && t >= 0.5 ? nx : cur);
        if (idx !== lastIdx) {
          lastIdx = idx;
          chips.forEach(function (c, k) { c.setAttribute("aria-pressed", String(k === idx)); c.classList.toggle("is-on", k === idx); });
          fMeter.textContent = tx("Mis. ", "Size ") + SIZES[idx];
        }
        var st = isStatic ? -1 : (p < 0.06 ? 0 : (p < 0.36 ? 1 : 2 + sizeAt(p)));
        if (st !== lastFStep) { lastFStep = st; fSteps.forEach(function (li, k) { li.classList.toggle("is-on", isStatic || k === st); }); }
        fHint.style.opacity = p <= 0.03 ? "1" : "0";
        fMeter.style.opacity = p <= 0.03 && fMob ? "0" : "1";
        fStage.classList.toggle("is-turn", p > 0.36);
      }
      function setFold(p) { fp = p; poseFold(); }
      ctx.scrub(fold, setFold, { smooth: 0.12, layout: fLayout, "static": 1 });
      function pinTarget(p) {
        var sc = ctx.scroller, sr = sc.getBoundingClientRect(), r = fold.getBoundingClientRect();
        var top = r.top - sr.top + sc.scrollTop, vh = sc.clientHeight;
        return top + p * Math.max(0, r.height - vh);
      }
      function choose(k, focus) {
        if (focus) chips[k].focus();
        chips.forEach(function (c, n) { c.tabIndex = n === k ? 0 : -1; });
        if (reduce) { pick = k; poseFold(); return; }
        ctx.scroller.scrollTo({ top: pinTarget(SIZE_P[k]), behavior: "smooth" });
      }
      chips.forEach(function (c, k) {
        ctx.on(c, "click", function () { choose(k); });
        ctx.on(c, "keydown", function (e) {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault(); e.stopPropagation();
          choose((k + (e.key === "ArrowRight" ? 1 : -1) + chips.length) % chips.length, true);
        });
      });
      // trascina per girare (solo a confezione chiusa): pan-y lascia lo scroll verticale al telefono
      var dragging = null, springRaf = 0;
      function cancelSpring() { if (springRaf) cancelAnimationFrame(springRaf); springRaf = 0; }
      ctx.onCleanup(cancelSpring);
      if (!reduce) {
        ctx.on(fStage, "pointerdown", function (e) {
          if (fp <= 0.36 || (e.pointerType === "mouse" && e.button !== 0)) return;
          cancelSpring();
          dragging = { id: e.pointerId, x: e.clientX, d0: drag };
          try { fStage.setPointerCapture(e.pointerId); } catch (er) { /* niente */ }
          fStage.classList.add("is-drag");
        });
        ctx.on(fStage, "pointermove", function (e) {
          if (!dragging || e.pointerId !== dragging.id) return;
          drag = cl(dragging.d0 + (e.clientX - dragging.x) * 0.3, -40, 40); poseFold();
        });
        var release = function (e) {
          if (!dragging || (e && e.pointerId !== dragging.id)) return;
          dragging = null; fStage.classList.remove("is-drag");
          var from = drag, t0 = performance.now();
          var tick = function (t) {
            var k = cl((t - t0) / 600, 0, 1), e2 = 1 - Math.pow(1 - k, 3);
            drag = from * (1 - e2); poseFold();
            springRaf = k < 1 ? requestAnimationFrame(tick) : 0;
          };
          springRaf = requestAnimationFrame(tick);
        };
        ctx.on(fStage, "pointerup", release); ctx.on(fStage, "pointercancel", release); ctx.on(fStage, "lostpointercapture", release);
      }

      /* ================= 03 · LA LABEL ================= */
      var lab = $(".oh-label", root), fan = $(".oh-fan", lab), tagEls = $$(".oh-tag", lab), sub = $(".oh-label__sub", lab);
      var twS = $(".oh-twine__s", lab), twSh = $(".oh-twine__sh", lab), twSvg = $(".oh-twine", lab), photo = $(".oh-label__photo img", lab);
      var codeChips = $$(".oh-code__chip", lab), codeOut = $(".oh-code__out", lab), hot = $(".oh-tag__hot", lab);
      var deckN = $(".oh-deck__n", lab), deckBtns = $$(".oh-deck__btn", lab);
      var flipped = [false, false, false], hover = -1, swing = 0, swingV = 0, swingT = 0, deckMode = false;
      var order = [1, 2, 0];                              // mazzo: A in cima, poi B, poi C
      var tagW = 0, tagH = 0, tagTop = 0, fanW = 0, codeSel = -1;
      function lLayout() {
        var r = fan.getBoundingClientRect(); if (!r.width) return false;
        deckMode = ctx.bp() === "mobile";
        root.classList.toggle("oh--deck", deckMode);
        fanW = r.width;
        tagW = tagEls[0].offsetWidth; tagH = tagEls[0].offsetHeight; tagTop = tagEls[0].offsetTop;
        sub.textContent = deckMode ? tx("Tocca un cartellino per girarlo, scorri di lato per sfogliarli.", "Tap a tag to flip it, swipe sideways to browse them.") :
          (ctx.finePointer ? tx("Passa su un cartellino per sollevarlo, cliccalo per girarlo.", "Hover over a tag to lift it, click it to flip it.") : tx("Tocca un cartellino per girarlo.", "Tap a tag to flip it."));
        twSvg.setAttribute("viewBox", "0 0 " + fanW.toFixed(1) + " " + Math.max(1, r.height).toFixed(1));
        placeTags();
      }
      function fanPos(k) {                                // posizione del cartellino k (indice in TAGS)
        var id = TAGS[k].id, f = FAN[id];
        if (reduce) {
          var w = tagW, gap = Math.max(10, (fanW - 3 * w) / 4), x = fanW / 2 + (k - 1) * (w + gap) - w / 2;
          return { x: x, y: 0, r: 0, z: f.z };
        }
        return { x: fanW / 2 + f.x * tagW, y: f.y, r: f.r, z: f.z };
      }
      function placeTags() {
        if (deckMode) {
          order.forEach(function (k, pos) {
            var el = tagEls[k], off = pos === 0 ? 0 : (pos === 1 ? 12 : -12), rot = pos === 0 ? 0 : (pos === 1 ? 3 : -3);
            el.style.zIndex = String(3 - pos);
            el.style.left = "50%"; el.style.marginLeft = (-tagW / 2) + "px";
            if (!el.classList.contains("is-out")) el.style.transform = "translateX(" + (off + (pos === 0 ? deckDx : 0)).toFixed(1) + "px) rotate(" + (rot + (pos === 0 ? deckDx * 0.04 : 0)).toFixed(2) + "deg)";
            el.tabIndex = pos === 0 ? 0 : -1;
            el.setAttribute("aria-hidden", pos === 0 ? "false" : "true");
          });
          deckN.textContent = TAGS[order[0]].n + "/3";
          twSvg.style.display = "none";
          return;
        }
        twSvg.style.display = "";
        var holes = [];
        tagEls.forEach(function (el, k) {
          var q = fanPos(k), lift = hover === k ? -10 : 0, sc = hover === k ? 1.03 : 1;
          var amp = (k === 1 ? 1 : (k === 0 ? 0.8 : 0.9)), ang = q.r * (hover === k ? 0.4 : 1) + swing * amp;
          el.style.left = q.x.toFixed(1) + "px"; el.style.marginLeft = "0px";
          el.style.zIndex = String(hover === k ? 5 : q.z);
          el.style.transform = "translateY(" + (q.y + lift).toFixed(1) + "px) rotate(" + ang.toFixed(2) + "deg) scale(" + sc + ")";
          el.tabIndex = 0; el.removeAttribute("aria-hidden");
          holes.push([q.x + tagW * 0.5, tagTop + q.y + lift + tagH * D.tags.hole[1] / D.tags.h]);
        });
        holes.sort(function (a, b) { return a[0] - b[0]; });
        var d = "M0 " + (holes[0][1] + 26).toFixed(1), prev = [0, holes[0][1] + 26];
        holes.concat([[fanW, holes[2][1] + 18]]).forEach(function (h) {
          var mx = (prev[0] + h[0]) / 2, my = Math.max(prev[1], h[1]) + 16 + swing * 0.6;
          d += " Q" + mx.toFixed(1) + " " + my.toFixed(1) + " " + h[0].toFixed(1) + " " + h[1].toFixed(1);
          prev = h;
        });
        twS.setAttribute("d", d); twSh.setAttribute("d", d);
      }
      function flip(k, v) {
        flipped[k] = v == null ? !flipped[k] : v;
        var el = tagEls[k];
        el.classList.toggle("is-flipped", flipped[k]);
        el.setAttribute("aria-label", tagText(ctx, k, flipped[k]));
        updateHot();
      }
      function updateHot() {
        var on = flipped[2] && codeSel >= 0;
        hot.classList.toggle("is-on", on);
        if (codeSel >= 0) {
          var b = D.eggcode[codeSel].box, tw0 = D.tags.w, th0 = D.tags.h;
          hot.style.left = (b[0] / tw0 * 100).toFixed(2) + "%"; hot.style.top = (b[1] / th0 * 100).toFixed(2) + "%";
          hot.style.width = ((b[2] - b[0]) / tw0 * 100).toFixed(2) + "%"; hot.style.height = ((b[3] - b[1]) / th0 * 100).toFixed(2) + "%";
        }
      }
      var swallowClick = false;
      tagEls.forEach(function (el, k) {
        ctx.on(el, "click", function () {
          if (swallowClick) { swallowClick = false; return; }
          if (deckMode && order[0] !== k) return;
          flip(k);
        });
        ctx.on(el, "pointerenter", function (e) { if (e.pointerType === "mouse" && !deckMode) { hover = k; placeTags(); } });
        ctx.on(el, "pointerleave", function (e) { if (e.pointerType === "mouse" && hover === k) { hover = -1; placeTags(); } });
        ctx.on(el, "keydown", function (e) {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault(); e.stopPropagation();
          var dir = e.key === "ArrowRight" ? 1 : -1;
          if (deckMode) { deckStep(dir); tagEls[order[0]].focus(); return; }
          tagEls[(k + dir + 3) % 3].focus();
        });
      });
      // mazzo (telefono): swipe con pointer events + pulsanti
      var deckDx = 0, deckDrag = null, deckBusy = false;
      function deckStep(dir) {
        if (deckBusy) return;
        var top = tagEls[order[0]];
        if (reduce) { rotate(dir); placeTags(); return; }
        deckBusy = true;
        top.classList.add("is-out");
        top.style.transform = "translateX(" + (dir > 0 ? -115 : 115) + "%) rotate(" + (dir > 0 ? -8 : 8) + "deg)";
        ctx.after(240, function () {
          rotate(dir); top.classList.remove("is-out"); deckDx = 0; placeTags(); deckBusy = false;
        });
      }
      function rotate(dir) { if (dir > 0) order.push(order.shift()); else order.unshift(order.pop()); }
      // al tocco agisce già al pointerup: Chromium può sopprimere il click di un tocco che arriva subito dopo uno swipe
      var btnTouchT = 0;
      deckBtns.forEach(function (b) {
        ctx.on(b, "pointerup", function (e) { if (e.pointerType === "touch") { btnTouchT = Date.now(); deckStep(+b.getAttribute("data-d")); } });
        ctx.on(b, "click", function () { if (Date.now() - btnTouchT < 700) return; deckStep(+b.getAttribute("data-d")); });
      });
      var tagsWrap = $(".oh-fan__tags", lab);
      ctx.on(tagsWrap, "pointerdown", function (e) {
        if (!deckMode || deckBusy) return;
        deckDrag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
        tagsWrap.classList.add("is-drag");
      }, { passive: true });
      ctx.on(tagsWrap, "pointermove", function (e) {
        if (!deckDrag || e.pointerId !== deckDrag.id) return;
        var dx = e.clientX - deckDrag.x;
        if (Math.abs(dx) > 6) deckDrag.moved = true;
        deckDx = dx; placeTags();
      }, { passive: true });
      var deckEnd = function (e) {
        if (!deckDrag || (e && e.pointerId !== deckDrag.id)) return;
        var dx = e && e.type !== "pointercancel" ? e.clientX - deckDrag.x : 0, moved = deckDrag.moved;
        deckDrag = null; tagsWrap.classList.remove("is-drag");
        if (Math.abs(dx) >= 40) { swallowClick = true; ctx.after(400, function () { swallowClick = false; }); deckStep(dx < 0 ? 1 : -1); }
        else {
          if (moved) { swallowClick = true; ctx.after(400, function () { swallowClick = false; }); }
          else if (e && e.type === "pointerup" && e.pointerType === "touch" && !deckBusy) {   // tocco: gira subito il cartellino in cima
            var top = tagEls[order[0]];
            if (top.contains(e.target)) { flip(order[0]); swallowClick = true; ctx.after(700, function () { swallowClick = false; }); }
          }
          deckDx = 0; placeTags();
        }
      };
      ctx.on(tagsWrap, "pointerup", deckEnd); ctx.on(tagsWrap, "pointercancel", deckEnd);
      // il codice sull'uovo
      function selectCode(k, focus) {
        codeSel = k;
        codeChips.forEach(function (c, n) { c.setAttribute("aria-pressed", String(n === k)); c.tabIndex = n === k ? 0 : -1; });
        if (focus) codeChips[k].focus();
        var c = eggText(ctx, k);
        codeOut.textContent = c.text + (c.note ? " — " + c.note : "");
        if (!flipped[2]) flip(2, true);
        if (deckMode && order[0] !== 2) { while (order[0] !== 2) rotate(1); placeTags(); }
        updateHot();
      }
      codeChips.forEach(function (c, k) {
        ctx.on(c, "click", function () { selectCode(k); });
        ctx.on(c, "keydown", function (e) {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault(); e.stopPropagation();
          selectCode((k + (e.key === "ArrowRight" ? 1 : -1) + codeChips.length) % codeChips.length, true);
        });
      });
      // oscillazione da scroll + parallasse della foto
      function setLabel(p, info) {
        if (!info.isStatic) {
          swingT = cl((info.v || 0) * 0.35, -7, 7);
          photo.style.transform = "translateY(" + ((0.5 - p) * 40).toFixed(1) + "px)";
        }
      }
      ctx.scrub(lab, setLabel, { mode: "cross", velocity: true, smooth: 0.2, layout: lLayout, "static": 0.5 });
      if (!reduce) {
        ctx.loop(fan, function (t, dt) {
          if (deckMode) return;
          var k = Math.min(0.05, dt / 1000);
          var acc = 120 * (swingT - swing) - 12 * swingV;
          swingV += acc * k; swing += swingV * k;
          if (Math.abs(swing) < 0.01 && Math.abs(swingV) < 0.01 && Math.abs(swingT) < 0.01) { if (swing !== 0) { swing = 0; swingV = 0; placeTags(); } return; }
          placeTags();
        });
      }
    }
  });
})();
