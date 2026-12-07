/* =========================================================================
   Modulo ROUND — la sfera dell'appendiabiti diventa la o del logo,
   il pattern di aste e sfere diventa tre borse, i biglietti e la busta.
   Dati (vettori ricalcati, geometrie, colori): assets/projects/round/module/data.js,
   generati da tools/modules/round.py dalle pagine 22-24.
   ========================================================================= */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var $ = function (s, r) { return r.querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call(r.querySelectorAll(s)); };
  var TAU = Math.PI * 2;
  /* testi bilingui: [italiano, inglese], scelti con ctx.t */
  var WAYS = [["Giallo · magenta", "Yellow · magenta"], ["Blu · rosso", "Blue · red"], ["Arancio · blu", "Orange · blue"]];
  var BAG_ARIA = [["Borsa gialla con pattern magenta", "Yellow bag with a magenta pattern"], ["Borsa blu con pattern rosso", "Blue bag with a red pattern"], ["Borsa arancio con pattern blu", "Orange bag with a blue pattern"]];
  var CARD_LAB = [["Verde · arancio", "Green · orange"], ["Blu · arancio", "Blue · orange"], ["Giallo · magenta", "Yellow · magenta"]];
  var CARD_NAME = [["verde", "Green"], ["blu", "Blue"], ["giallo", "Yellow"]];
  var MARK = "#E2007A", GUIDE = "#75BAE8";

  function n2(v) { return Math.round(v * 100) / 100; }
  function circ(cx, cy, r) {
    return "M" + n2(cx - r) + "," + n2(cy) + "a" + n2(r) + "," + n2(r) + " 0 1,0 " + n2(2 * r) + ",0a" + n2(r) + "," + n2(r) + " 0 1,0 " + n2(-2 * r) + ",0Z";
  }
  function paths(list, attrs) { return list.map(function (d) { return '<path d="' + d + '"' + (attrs || "") + "/>"; }).join(""); }
  function logoO(L) { var o = L.o, c = o.counter_to; return circ(o.cx, o.cy, o.R) + circ(c.cx, c.cy, c.r); }
  /* logo completo (r, o, u, n, D) nel riquadro 679 x 162 */
  function logoMarkup(L) {
    return paths(L.r_base.concat(L.r_ext, L.glyphs.u, L.glyphs.n), "") + paths(L.glyphs.D, ' fill-rule="evenodd"') +
      '<path fill-rule="evenodd" d="' + logoO(L) + '"/>';
  }
  /* blocco del pattern (cols x rows moduli), come sulle borse e sui biglietti: aste in un path, sfere in un altro */
  function blockSVG(U, x0, y0, c, cols, rows, ink) {
    var r = "", b = "", rp = U.rp * c, bx = U.bx * c, by = U.by * c, g = U.g * c, be = U.bend * c, st = U.stub * c, rs = U.rs * c;
    var L = function (ax, ay, cx, cy) { r += "M" + n2(ax) + "," + n2(ay) + "L" + n2(cx) + "," + n2(cy); };
    for (var j = 0; j < rows; j++) {
      var y = y0 + j * rp;
      for (var k = 0; k < cols; k++) {
        var x = x0 + k * c;
        for (var s = -1; s <= 1; s += 2) {
          b += circ(x + s * bx, y - by, rs) + circ(x + s * bx, y + by, rs);
          L(x + s * bx, y - by, x + s * g, y + be);
          L(x + s * g, y - be, x + s * bx, y + by);
          L(x + s * g, y + be, x + s * g, j < rows - 1 ? y + rp - be : y + be + st);
          if (j === 0) L(x + s * g, y - be - st, x + s * g, y - be);
        }
        if (k < cols - 1) b += circ(x + c / 2, y, U.rb * c);
        if (k % 4 === 0 || k % 4 === 3) b += circ(x, y, rs);
      }
    }
    return '<path d="' + r + '" fill="none" stroke="' + ink + '" stroke-width="' + n2(U.w * c) + '"/><path d="' + b + '" fill="' + ink + '"/>';
  }
  function bagSVG(D, i) {
    var B = D.bags, w = B.ways[i], L = D.logo, lb = B.logo;
    var ls = (lb[2] - lb[0]) / (L.bbox.D[2] - L.bbox.r[0]);
    var tx = lb[0] - L.bbox.r[0] * ls, ty = lb[1] - (L.o.cy - L.o.R) * ls;
    return '<svg viewBox="0 0 ' + B.w + " " + B.h + '" aria-hidden="true" focusable="false">' +
      '<g fill="' + w.bg + '">' + paths(B.handle.paths, ' fill-rule="evenodd"') + '<rect x="' + B.body[0] + '" y="' + B.body[1] + '" width="' + (B.body[2] - B.body[0]) + '" height="' + (B.body[3] - B.body[1]) + '"/></g>' +
      blockSVG(D.pattern.unit, B.pattern.x0, B.pattern.y0, B.pattern.c, 4, 4, w.ink) +
      '<g fill="' + w.ink + '" transform="translate(' + n2(tx) + "," + n2(ty) + ") scale(" + ls.toFixed(5) + ')">' + logoMarkup(L) + "</g></svg>";
  }
  function cardSVG(D, i) {
    var C = D.cards, w = C.ways[i], P = C.pattern;
    return '<svg viewBox="0 0 ' + C.w + " " + C.h + '" aria-hidden="true" focusable="false" preserveAspectRatio="none"><rect width="' + C.w + '" height="' + C.h + '" fill="' + w.bg + '"/>' +
      blockSVG(D.pattern.unit, P.x0, P.y0, P.c, P.cols, P.rows, w.ink) + "</svg>";
  }
  /* una o della costruzione (statica): anello, anello + cerchio magenta, o finale */
  function triO(L, kind) {
    var o = L.o, f = o.counter_from, t = o.counter_to, pad = 4, s = 60 / o.R;
    var cx = 60 + pad, cy = 60 + pad;
    var X = function (v) { return cx + (v - o.cx) * s; }, Y = function (v) { return cy + (v - o.cy) * s; };
    var h = '<svg viewBox="0 0 ' + (120 + 2 * pad) + " " + (120 + 2 * pad) + '" aria-hidden="true" focusable="false"><circle cx="' + cx + '" cy="' + cy + '" r="60" fill="#000"/>';
    if (kind < 2) h += '<circle cx="' + cx + '" cy="' + cy + '" r="' + n2(f.r * s) + '" fill="#fff"/>';
    if (kind === 1) h += '<circle cx="' + n2(X(t.cx)) + '" cy="' + n2(Y(t.cy)) + '" r="' + n2(t.r * s) + '" fill="' + MARK + '"/>';
    if (kind === 2) h += '<circle cx="' + n2(X(t.cx)) + '" cy="' + n2(Y(t.cy)) + '" r="' + n2(t.r * s) + '" fill="#fff"/>';
    return h + "</svg>";
  }

  IDL.register("round", {
    deps: ["assets/projects/round/module/data.js"],

    html: function (ctx) {
      var D = window.ROUND, H = ctx.H, esc = ctx.esc, escA = ctx.escA, A = ctx.asset, t = ctx.t;
      if (!D) return "";
      var tt = function (a) { return t(a[0], a[1]); };
      var L = D.logo, K = D.rack, fine = ctx.finePointer, tap = fine ? t("Clicca", "Click") : t("Tocca", "Tap");
      var rackAlt = t("L’appendiabiti di Charles e Ray Eames con le sue sfere colorate", "Charles and Ray Eames’s coat rack with its coloured spheres");
      var discs = K.balls.map(function (b, i) { return i === K.black ? "" : '<circle r="1" fill="' + b.hex + '" data-i="' + i + '"/>'; }).join("");
      var lines = function (n, cls) { var s = ""; for (var i = 0; i < n; i++) s += '<line class="' + cls + '"/>'; return s; };

      /* ---- 02 La O ---- */
      var ch1 = '<div class="mod-pin rd-o" data-scene style="--len:300;--len-m:250"><div class="mod-stick rd-o__stick">' +
        '<div class="mod-head rd-head">' +
          '<h3 class="cs-h">' + H(t("La O", "The O")) + "</h3>" +
          '<p class="mod-lede">' + t("Il vuoto della <em>o</em> si sposta in alto a destra: la lettera rimanda alla sfera.", "The hollow of the <em>o</em> shifts to the top right: the letter echoes the sphere.") + "</p>" +
          '<ol class="mod-steps rd-steps">' + [["L’oggetto", "The object"], ["La sfera", "The sphere"], ["La o", "The o"], ["Il logo", "The logo"]].map(function (s) { return "<li>" + esc(tt(s)) + "</li>"; }).join("") + "</ol>" +
        "</div>" +
        '<div class="rd-o__stage"><div class="rd-o__box">' +
          '<img class="rd-rack" src="' + A(K.src) + '" width="' + K.w + '" height="' + K.h + '" alt="' + escA(rackAlt) + '" decoding="async">' +
          '<svg class="rd-guides rd-guides--o" aria-hidden="true" focusable="false">' + lines(5, "") + "</svg>" +
          '<svg class="rd-guides rd-guides--w" aria-hidden="true" focusable="false">' + lines(L.guides.h.length + L.guides.v.length, "") + "</svg>" +
          '<svg class="rd-o__svg" role="img" focusable="false" aria-label="' + escA(t("Costruzione del logo Round: una sfera dell’appendiabiti diventa la o, il suo vuoto si sposta in alto a destra, poi arrivano r, u, n e D.", "Construction of the Round logo: a sphere of the coat rack becomes the o, its hollow shifts to the top right, then r, u, n and D arrive.")) + '">' +
            '<g class="rd-discs">' + discs + "</g>" +
            '<circle class="rd-ring" r="1" fill="none" stroke="' + GUIDE + '" stroke-width="1.2" stroke-dasharray="6 5"/>' +
            '<g class="rd-word">' +
              '<g class="rd-L"><g>' + paths(L.r_base) + '</g><g class="rd-rext" fill="' + MARK + '">' + paths(L.r_ext) + "</g></g>" +
              '<g class="rd-L">' + paths(L.glyphs.u) + "</g>" +
              '<g class="rd-L">' + paths(L.glyphs.n) + "</g>" +
              '<g class="rd-L">' + paths(L.glyphs.D, ' fill-rule="evenodd"') +
                '<path class="rd-dinner" d="' + L.D_inner + '" fill="none" stroke="' + MARK + '" stroke-width="2.6" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/></g>' +
              '<g class="rd-ann" stroke="' + MARK + '">' + lines(L.lines.hatch.length + L.lines.top.length, "") + "</g>" +
            "</g>" +
            '<g class="rd-oG"><circle class="rd-o__disc" r="1"/><circle class="rd-o__counter" r="1" fill="#fff"/><circle class="rd-o__mark" r="1" fill="' + MARK + '"/></g>' +
          "</svg>" +
        "</div>" +
        '<div class="rd-o__fig">' +
          '<img class="rd-o__figrack" src="' + A(K.src) + '" width="' + K.w + '" height="' + K.h + '" alt="' + escA(rackAlt) + '" loading="lazy" decoding="async">' +
          '<div class="rd-tri">' + [["La lettera o", "The letter o"], ["Il vuoto si sposta", "The hollow shifts"], ["La o del logo", "The logo’s o"]].map(function (c, i) {
            return '<figure class="rd-tri__it">' + triO(L, i) + '<figcaption class="mono">' + esc(tt(c)) + "</figcaption></figure>";
          }).join("") + "</div>" +
          '<svg class="rd-o__figword" viewBox="0 0 ' + L.w + " " + L.h + '" role="img" aria-label="' + escA(t("Il logo Round", "The Round logo")) + '">' + logoMarkup(L) + "</svg>" +
        "</div></div>" +
        '<span class="mod-hint" aria-hidden="true">' + t("Scorri: dalla sfera alla o ↓", "Scroll: from sphere to o ↓") + '</span><span class="mod-meter rd-meter" aria-hidden="true">↗ ' + t("0,00", "0.00") + " R</span>" +
      "</div></div>";

      /* ---- 03 Il pattern ---- */
      var legend = D.bags.ways.map(function (w, i) {
        return '<li data-i="' + i + '"><i style="--bg:' + w.bg + ";--ink:" + w.ink + '"></i>' + esc(tt(WAYS[i])) + "</li>";
      }).join("");
      var bags = D.bags.ways.map(function (w, i) {
        return '<div class="rd-bagw" data-i="' + i + '"><div class="rd-bag" role="img" aria-label="' + escA(tt(BAG_ARIA[i])) + '">' + bagSVG(D, i) + "</div>" +
          '<span class="rd-bag__lab mono" aria-hidden="true">' + esc(tt(WAYS[i])) + "</span></div>";
      }).join("");
      var ch2 = '<div class="mod-pin rd-pt" data-scene style="--len:260;--len-m:230"><div class="mod-stick rd-pt__stick">' +
        '<div class="rd-pt__wash" aria-hidden="true"></div>' +
        '<div class="mod-head rd-head rd-pt__head">' +
          '<h3 class="cs-h">' + H(t("Il pattern", "The pattern")) + "</h3>" +
          '<p class="mod-lede">' + t("Aste e sfere si ripetono in un pattern: tre combinazioni di colore, tre borse.", "Rods and spheres repeat in a pattern: three colour combinations, three bags.") + "</p>" +
          '<p class="mod-sub rd-pt__sub">' + (ctx.reduce ? t("Le tre borse, nelle tre combinazioni di colore del progetto.", "The three bags, in the project’s three colour combinations.") :
            (fine ? t("Passa con il mouse sul pattern: le sfere si scostano.", "Move the mouse over the pattern: the spheres move aside.") : t("Trascina il dito sul pattern: le sfere si scostano.", "Drag your finger across the pattern: the spheres move aside."))) + "</p>" +
          '<ul class="rd-legend mono" aria-label="' + escA(t("Combinazioni di colore", "Colour combinations")) + '">' + legend + "</ul>" +
        "</div>" +
        '<div class="rd-pt__panel"><canvas class="rd-pt__cv" aria-hidden="true"></canvas><div class="rd-bags">' + bags + "</div></div>" +
        '<span class="mod-hint" aria-hidden="true">' + t("Scorri: il pattern cresce ↓", "Scroll: the pattern grows ↓") + "</span>" +
      "</div></div>";

      /* ---- 04 L'immagine coordinata ---- */
      /* con "riduci animazioni" i biglietti sono figure statiche (fronte e retro affiancati), non pulsanti */
      var cards = D.cards.ways.map(function (w, i) {
        var tag = ctx.reduce ? "div" : "button";
        return '<div class="rd-cardw" style="--i:' + i + '">' +
          (ctx.reduce ? '<div class="rd-card" role="img" aria-label="' + escA(t("Biglietto " + CARD_NAME[i][0] + ": il lato con il pattern e il lato con logo e contatti",
              CARD_NAME[i][1] + " card: the pattern side and the side with the logo and contact details")) + '">' :
            '<button class="rd-card" type="button" aria-pressed="false" aria-label="' + escA(t("Biglietto " + CARD_NAME[i][0] + ": da un lato il pattern, dall’altro logo e contatti. " + tap + " per girarlo.",
              CARD_NAME[i][1] + " card: the pattern on one side, the logo and contact details on the other. " + tap + " to flip it.")) + '">') +
            '<span class="rd-card__in">' +
              '<span class="rd-card__f rd-card__f--a">' + cardSVG(D, i) + "</span>" +
              '<span class="rd-card__f rd-card__f--b"><img src="' + A(w.info) + '" width="364" height="230" alt="" loading="lazy" decoding="async"></span>' +
            "</span></" + tag + ">" +
          '<span class="rd-card__lab mono">' + esc(tt(CARD_LAB[i])) + "</span></div>";
      }).join("");
      var E = D.envelope;
      var ch3 = '<div class="mod-free rd-co" data-scene>' +
        '<div class="rd-co__a">' +
          '<div class="mod-head rd-co__head">' +
            '<h3 class="cs-h">' + H(t("L’immagine coordinata", "The corporate identity")) + "</h3>" +
            '<p class="mod-lede">' + t("Biglietti in tre colori: il pattern da un lato, il logo e i contatti dall’altro.", "Business cards in three colours: the pattern on one side, the logo and contact details on the other.") + "</p>" +
            '<p class="mod-sub">' + (ctx.reduce ? t("Ogni biglietto accanto al suo retro; la busta chiusa e aperta.", "Each card next to its back; the envelope closed and open.") :
              t("Scorri e i biglietti si girano. " + tap + " un biglietto per girarlo, la busta per aprirla.", "Scroll and the cards flip. " + tap + " a card to flip it, or the envelope to open it.")) + "</p>" +
          "</div>" +
          '<div class="rd-cards">' + cards + "</div>" +
        "</div>" +
        '<div class="rd-co__b">' +
          '<div class="mod-head"><p class="mod-lede rd-env__lede">' + t("Sulla busta il logo sta sul lato esterno della linguetta, il pattern su quello interno.", "On the envelope, the logo sits on the outside of the flap and the pattern on the inside.") + "</p></div>" +
          '<div class="rd-envw">' +
            '<button class="rd-env" type="button" aria-pressed="false" aria-label="' + escA(t("Busta Round: " + tap.toLowerCase() + " per aprire o chiudere la linguetta.", "Round envelope: " + tap.toLowerCase() + " to open or close the flap.")) + '">' +
              '<span class="rd-env__sp"></span><span class="rd-env__bw">' +
              '<img class="rd-env__body" src="' + A(E.body.src) + '" width="804" height="403" alt="" loading="lazy" decoding="async">' +
              '<span class="rd-env__flap"><img class="rd-env__in" src="' + A(E.flapIn.src) + '" alt="" loading="lazy" decoding="async">' +
              '<img class="rd-env__out" src="' + A(E.flapOut.src) + '" alt="" loading="lazy" decoding="async"></span></span>' +
            "</button>" +
            '<div class="rd-envs">' +
              '<figure class="rd-envs__it"><span class="rd-envs__env"><img src="' + A(E.body.src) + '" width="804" height="403" alt="" loading="lazy" decoding="async">' +
                '<img class="rd-envs__closed" src="' + A(E.flapOut.src) + '" width="804" height="151" alt="' + escA(t("Busta chiusa: il logo sulla linguetta", "Closed envelope: the logo on the flap")) + '" loading="lazy" decoding="async"></span><figcaption class="mono">' + t("Chiusa", "Closed") + "</figcaption></figure>" +
              '<figure class="rd-envs__it"><span class="rd-envs__env rd-envs__env--open"><img class="rd-envs__open" src="' + A(E.flapIn.src) + '" width="804" height="153" alt="' + escA(t("Busta aperta: il pattern dentro la linguetta", "Open envelope: the pattern inside the flap")) + '" loading="lazy" decoding="async">' +
                '<img src="' + A(E.body.src) + '" width="804" height="403" alt="" loading="lazy" decoding="async"></span><figcaption class="mono">' + t("Aperta", "Open") + "</figcaption></figure>" +
            "</div>" +
          "</div>" +
        "</div>" +
        '<p class="mod-note rd-note">' + t("Logo, pattern e borse sono ridisegnati in vettoriale dalle tavole; il lato dei biglietti con il pattern è ricostruito a partire dal suo modulo. Animazioni realizzate per questo portfolio a partire dalle tavole del progetto. Biglietti, busta e carta intestata sono un esercizio del progetto: azienda e ruoli sono di fantasia.",
          "Logo, pattern and bags are redrawn as vectors from the plates; the pattern side of the cards is rebuilt from its repeating unit. Animations built for this portfolio from the project plates. The cards, envelope and letterhead are a project exercise: the company and roles are fictional.") + "</p>" +
      "</div>";

      return '<section class="rd" aria-label="' + escA(t("Round: dalla sfera alla o, il pattern e l’immagine coordinata", "Round: from the sphere to the o, the pattern and the corporate identity")) + '">' + ch1 + ch2 + ch3 + "</section>";
    },

    init: function (root, ctx) {
      var D = window.ROUND; if (!D) return;
      var clamp = ctx.clamp, lerp = ctx.lerp, range = ctx.range, EZ = ctx.ease, reduce = ctx.reduce;
      if (reduce) root.classList.add("is-reduced");
      initO(root, ctx, D);
      initPattern(root, ctx, D);
      initCoord(root, ctx, D);

      /* =================================================== 02 La O */
      function initO(root, ctx, D) {
        var pin = $(".rd-o", root), box = $(".rd-o__box", root), svg = $(".rd-o__svg", root), rack = $(".rd-rack", root);
        var L = D.logo, K = D.rack, o = L.o;
        if (reduce) { pin.classList.add("is-static"); $$(".rd-steps li", pin).forEach(function (li) { li.classList.add("is-on"); }); return; }
        var discEls = $$(".rd-discs circle", svg), ring = $(".rd-ring", svg), oG = $(".rd-oG", svg);
        var oDisc = $(".rd-o__disc", svg), oCounter = $(".rd-o__counter", svg), oMark = $(".rd-o__mark", svg);
        var word = $(".rd-word", svg), letters = $$(".rd-L", svg), rext = $(".rd-rext", svg), dinner = $(".rd-dinner", svg);
        var ann = $(".rd-ann", svg), annL = $$("line", ann);
        var gO = $(".rd-guides--o", box), gOL = $$("line", gO), gW = $(".rd-guides--w", box), gWL = $$("line", gW);
        var steps = $$(".rd-steps li", pin), hint = $(".mod-hint", pin), meter = $(".rd-meter", pin);
        var cf = { r: o.counter_from.r / o.R }, ct = { dx: (o.counter_to.cx - o.cx) / o.R, dy: (o.counter_to.cy - o.cy) / o.R, r: o.counter_to.r / o.R };
        var LH = 141, G = null, lastStep = -1;
        var LS = ["#232324", "#000000"];

        function layout() {
          var r = box.getBoundingClientRect(); if (!r.width || !r.height) return false;
          var W = r.width, Hh = r.height, mob = ctx.bp() === "mobile";
          [svg, gO, gW].forEach(function (s) { s.setAttribute("viewBox", "0 0 " + n2(W) + " " + n2(Hh)); });
          var pw = Math.min(W * .86, Hh * .78 * K.w / K.h), ph = pw * K.h / K.w, px = (W - pw) / 2, py = (Hh - ph) / 2, kp = pw / K.w;
          rack.style.width = n2(pw) + "px"; rack.style.left = n2(px) + "px"; rack.style.top = n2(py) + "px";
          var b0 = K.balls[K.black], bx = px + b0.cx * kp, by = py + b0.cy * kp;
          rack.style.transformOrigin = n2(b0.cx * kp) + "px " + n2(b0.cy * kp) + "px";
          var ww = mob ? Math.min(W * .94, Hh * .36 * L.w / L.h) : Math.min(W * .92, Hh * .36 * L.w / L.h), s = ww / L.w;
          var wx = (W - ww) / 2, wy = (Hh - L.h * s) / 2;
          word.setAttribute("transform", "translate(" + n2(wx) + "," + n2(wy) + ") scale(" + s.toFixed(5) + ")");
          ann.setAttribute("stroke-width", (1.2 / s).toFixed(3));
          var balls = K.balls.map(function (b) {
            var x = px + b.cx * kp, y = py + b.cy * kp, dx = x - bx, dy = y - by, d = Math.hypot(dx, dy) || 1;
            return { x: x, y: y, r: b.r * kp, ux: dx / d, uy: dy / d, d: d };
          });
          // linee guida del logo (unità del logotipo -> px)
          var k = 0;
          L.guides.h.forEach(function (y) { var l = gWL[k++]; l.setAttribute("x1", 0); l.setAttribute("x2", n2(W)); l.setAttribute("y1", n2(wy + y * s)); l.setAttribute("y2", n2(wy + y * s)); });
          var vy0 = wy - L.h * s * .28, vy1 = wy + L.h * s * 1.28;
          L.guides.v.forEach(function (x) { var l = gWL[k++]; l.setAttribute("x1", n2(wx + x * s)); l.setAttribute("x2", n2(wx + x * s)); l.setAttribute("y1", n2(vy0)); l.setAttribute("y2", n2(vy1)); });
          G = { W: W, H: Hh, pw: pw, bx: bx, by: by, br: b0.r * kp, cx: W / 2, cy: Hh / 2,
                Rb: mob ? W * .33 : Math.min(W, Hh) * .30, s: s, wx: wx, wy: wy,
                fx: wx + o.cx * s, fy: wy + o.cy * s, Rf: o.R * s, balls: balls, push: Math.max(W, Hh) * .55 };
        }
        function show(el, on) { el.style.visibility = on ? "visible" : "hidden"; }
        function setO(p) {
          var g = G; if (!g) return;
          // la foto e i dischi piatti sopra le sue sfere
          var ph = range(p, .16, .26);
          rack.style.opacity = String(1 - ph);
          rack.style.transform = ph > 0 ? "scale(" + (1 + .03 * ph).toFixed(4) + ")" : "";
          show(rack, ph < 1);
          var discIn = range(p, .12, .22), drift = range(p, .20, .34);
          discEls.forEach(function (c) {
            var b = g.balls[+c.getAttribute("data-i")];
            var t = EZ["in"](clamp(drift * 1.25 - b.d / (1.2 * g.pw) * .25, 0, 1)), push = t * g.push;
            var op = discIn * (1 - t);
            show(c, op > 0);
            if (op <= 0) return;
            c.setAttribute("transform", "translate(" + n2(b.x + b.ux * push) + "," + n2(b.y + b.uy * push) + ") scale(" + n2(b.r * (1 - .3 * t)) + ")");
            c.setAttribute("opacity", op.toFixed(3));
          });
          // la sfera nera diventa il disco, poi la o, poi va al suo posto nel logo
          var mv = EZ.inOut(range(p, .20, .36)), set = EZ.inOut(range(p, .62, .72));
          var ocx = lerp(lerp(g.bx, g.cx, mv), g.fx, set), ocy = lerp(lerp(g.by, g.cy, mv), g.fy, set), oR = lerp(lerp(g.br, g.Rb, mv), g.Rf, set);
          show(oG, discIn > 0);
          oG.setAttribute("transform", "translate(" + n2(ocx) + "," + n2(ocy) + ") scale(" + oR.toFixed(3) + ")");
          oDisc.setAttribute("fill", ctx.mix(LS[0], LS[1], range(p, .20, .30)));
          // anello ciano attorno alla sfera
          var rIn = EZ.outQuart(range(p, .04, .14)), rOut = 1 - range(p, .30, .36), rop = rIn * rOut;
          show(ring, rop > 0);
          if (rop > 0) { ring.setAttribute("cx", n2(ocx)); ring.setAttribute("cy", n2(ocy)); ring.setAttribute("r", n2(oR * 1.55 * (.6 + .4 * rIn))); ring.setAttribute("opacity", rop.toFixed(3)); }
          // il vuoto si apre e scivola sotto il cerchio magenta
          var open = EZ.out(range(p, .38, .46)), slide = EZ.inOut(range(p, .50, .62));
          var rc = lerp(cf.r, ct.r, slide) * open, dx = ct.dx * slide, dy = ct.dy * slide;
          show(oCounter, rc > 0);
          oCounter.setAttribute("transform", "translate(" + dx.toFixed(4) + "," + dy.toFixed(4) + ") scale(" + rc.toFixed(4) + ")");
          var mIn = EZ.outBack(range(p, .46, .50)), mOut = 1 - range(p, .60, .64), mOn = range(p, .46, .50) > 0 && mOut > 0;
          show(oMark, mOn);
          if (mOn) {
            oMark.setAttribute("transform", "translate(" + ct.dx.toFixed(4) + "," + ct.dy.toFixed(4) + ") scale(" + Math.max(0, (ct.r + .5 / oR) * mIn).toFixed(4) + ")");
            oMark.setAttribute("opacity", mOut.toFixed(3));
          }
          var mv2 = Math.hypot(dx, dy).toFixed(2);
          meter.textContent = "↗ " + (ctx.lang === "en" ? mv2 : mv2.replace(".", ",")) + " R";
          meter.style.opacity = String(range(p, .44, .50) * (1 - range(p, .92, .98)));
          // guide della o (seguono il disco), rivelate dal disco verso l'esterno
          var gIn = EZ.out(range(p, .34, .42)), gOut = 1 - range(p, .62, .70), gOn = gIn > 0 && gOut > 0;
          show(gO, gOn);
          if (gOn) {
            var xs = [ocx - oR, ocx + oR, ocx + .559 * oR], ys = [ocy - oR, ocy + oR];
            xs.forEach(function (x, i) { var l = gOL[i]; l.setAttribute("x1", n2(x)); l.setAttribute("x2", n2(x)); l.setAttribute("y1", 0); l.setAttribute("y2", n2(g.H)); });
            ys.forEach(function (y, i) { var l = gOL[3 + i]; l.setAttribute("y1", n2(y)); l.setAttribute("y2", n2(y)); l.setAttribute("x1", 0); l.setAttribute("x2", n2(g.W)); });
            var q = 1 - gIn;
            gO.style.clipPath = "inset(" + n2(ocy * q) + "px " + n2((g.W - ocx) * q) + "px " + n2((g.H - ocy) * q) + "px " + n2(ocx * q) + "px)";
            gO.style.opacity = gOut.toFixed(3);
          }
          var cOut = 1 - range(p, .92, .98), wg = EZ.out(range(p, .66, .74)), wOn = wg > 0 && cOut > 0;
          show(gW, wOn);
          if (wOn) {
            var qw = 1 - wg;
            gW.style.clipPath = "inset(0 " + n2((g.W - g.fx) * qw) + "px 0 " + n2(g.fx * qw) + "px)";
            gW.style.opacity = cOut.toFixed(3);
          }
          // le lettere arrivano: r da sinistra, u n D da destra
          [[.70, .78, -1], [.72, .80, 1], [.74, .82, 1], [.76, .84, 1]].forEach(function (a, i) {
            var t = EZ.out(range(p, a[0], a[1])), el = letters[i];
            show(el, t > 0);
            if (t > 0) { el.setAttribute("transform", "translate(" + n2((1 - t) * a[2] * .12 * LH) + ",0)"); el.setAttribute("opacity", t.toFixed(3)); }
          });
          var e = EZ.out(range(p, .82, .86));
          show(rext, e > 0);
          rext.setAttribute("transform", "translate(64.6,0) scale(" + e.toFixed(4) + ",1) translate(-64.6,0)");
          rext.setAttribute("fill", ctx.mix(MARK, "#000000", range(p, .86, .90)));
          var dIn = EZ.out(range(p, .76, .84)), dOut = 1 - range(p, .86, .90);
          show(dinner, dIn > 0 && dOut > 0);
          dinner.setAttribute("stroke-dashoffset", (1 - dIn).toFixed(4));
          dinner.setAttribute("opacity", dOut.toFixed(3));
          // annotazioni magenta: le due coppie a 49° e le due linee orizzontali
          var hz = EZ.out(range(p, .84, .89)), tl = EZ.out(range(p, .86, .91)), aOn = hz > 0 && cOut > 0;
          show(ann, aOn);
          if (aOn) {
            var Ls = L.lines.hatch.map(function (l) { return [l, hz]; }).concat(L.lines.top.map(function (l) { return [l, tl]; }));
            Ls.forEach(function (it, i) {
              var l = it[0], t = it[1], el = annL[i];
              el.setAttribute("x1", l[0]); el.setAttribute("y1", l[1]);
              el.setAttribute("x2", n2(lerp(l[0], l[2], t))); el.setAttribute("y2", n2(lerp(l[1], l[3], t)));
              el.style.visibility = t > 0 ? "" : "hidden";
            });
            ann.setAttribute("opacity", cOut.toFixed(3));
          }
          var st = p < .14 ? 0 : p < .38 ? 1 : p < .70 ? 2 : 3;
          if (st !== lastStep) { lastStep = st; steps.forEach(function (li, i) { li.classList.toggle("is-on", i === st); }); }
          hint.style.opacity = p > .04 ? "0" : "1";
        }
        ctx.scrub(pin, setO, { layout: layout });
      }

      /* =================================================== 03 Il pattern */
      function initPattern(root, ctx, D) {
        var pin = $(".rd-pt", root), stick = $(".rd-pt__stick", pin), wash = $(".rd-pt__wash", pin), panel = $(".rd-pt__panel", pin);
        var cv = $(".rd-pt__cv", pin), c2 = cv.getContext("2d"), bagsBox = $(".rd-bags", pin);
        var bagW = $$(".rd-bagw", pin), bagB = $$(".rd-bag", pin), bagLab = $$(".rd-bag__lab", pin), legend = $$(".rd-legend li", pin);
        var hint = $(".mod-hint", pin);
        var U = D.pattern.unit, B = D.bags, ways = B.ways, Lg = D.logo;
        var handleP = B.handle.paths.map(function (d) { return new Path2D(d); });
        var logoP = Lg.r_base.concat(Lg.r_ext, Lg.glyphs.u, Lg.glyphs.n, Lg.glyphs.D).map(function (d) { return new Path2D(d); });
        var logoOP = new Path2D(logoO(Lg));
        var G = null, last = 0, curC = 50, dpr = 1, legScroll = 0, bagHover = -1, swapped = null;
        var rep = { x: 0, y: 0, tx: 0, ty: 0, s: 0, ts: 0, taps: [], raf: 0, env: 0 };
        var sbOf = function (g) { return g > .45 ? EZ.outBack(Math.min(1, (g - .45) / .55)) : 0; };

        function layout() {
          var sr = stick.getBoundingClientRect(), pr = panel.getBoundingClientRect();
          if (!pr.width || !pr.height) return false;
          var W = pr.width, Hh = pr.height, bp = ctx.bp(), land = window.matchMedia("(max-height:500px) and (orientation:landscape)").matches;
          dpr = Math.min(2, window.devicePixelRatio || 1);
          cv.width = Math.round(W * dpr); cv.height = Math.round(Hh * dpr);
          if (reduce) { G = { W: W, H: Hh, cField: bp === "mobile" ? 40 : bp === "tablet" ? 52 : 56 }; return; }
          var cBig = Math.min(W * (bp === "mobile" ? .62 : bp === "tablet" ? .46 : .42), Hh * .6);
          var cField = land ? 36 : bp === "mobile" ? 40 : bp === "tablet" ? 52 : 56;
          var ks = Math.min(.28 * W, .80 * (Hh - 28) * B.w / B.h) / B.w, Bw = B.w * ks, Bh = B.h * ks, gap = B.gap * ks;
          var bx0 = (W - (3 * Bw + 2 * gap)) / 2, by0 = Math.max(0, (Hh - Bh - 28) / 2);
          var ax = W / 2, ay = Hh / 2, rpF = U.rp * cField, bodies = [], pats = [], k0 = [], j0 = [], bxs = [];
          for (var i = 0; i < 3; i++) {
            var bx = bx0 + i * (Bw + gap);
            bxs.push(bx);
            bodies.push([bx + B.body[0] * ks, by0 + B.body[1] * ks, bx + B.body[2] * ks, by0 + B.body[3] * ks]);
            pats.push({ x: bx + B.pattern.x0 * ks, y: by0 + B.pattern.y0 * ks });
            k0.push(4 * Math.round((pats[i].x - ax) / cField / 4));
            j0.push(Math.round((pats[i].y - ay) / rpF));
            var w = bagW[i];
            w.style.left = n2(bx) + "px"; w.style.top = n2(by0) + "px"; w.style.width = n2(Bw) + "px";
            bagB[i].style.height = n2(Bh) + "px";
          }
          var ox = pr.left - sr.left, oy = pr.top - sr.top;
          var far = function (x, y) { return Math.max(Math.hypot(x, y), Math.hypot(sr.width - x, y), Math.hypot(x, sr.height - y), Math.hypot(sr.width - x, sr.height - y)); };
          var o1 = [ox + W / 2, oy + Hh / 2], o2 = [ox + (bodies[0][0] + bodies[0][2]) / 2, oy + (bodies[0][1] + bodies[0][3]) / 2];
          G = { W: W, H: Hh, cBig: cBig, cField: cField, ax: ax, ay: ay, ks: ks, by0: by0, bxs: bxs, bodies: bodies, pats: pats, k0: k0, j0: j0,
                bagC: B.pattern.c * ks, o1: o1, o2: o2, d1: far(o1[0], o1[1]), d2: far(o2[0], o2[1]) };
        }

        /* ---- disegno del pattern (Canvas 2D: un path per le aste e uno per le sfere, per ogni banda) ---- */
        function dot(P, x, y, r) { P.moveTo(x + r, y); P.arc(x, y, r, 0, TAU); }
        function disp(x, y) {
          var ox = 0, oy = 0, R = 2.2 * curC, dx, dy, d, f;
          if (rep.s > .001) {
            dx = x - rep.x; dy = y - rep.y; d = Math.hypot(dx, dy);
            if (d < R && d > .01) { f = .22 * curC * rep.s * rep.env * Math.pow(1 - d / R, 2); ox += dx / d * f; oy += dy / d * f; }
          }
          for (var i = 0; i < rep.taps.length; i++) {
            var tp = rep.taps[i];
            dx = x - tp.x; dy = y - tp.y; d = Math.hypot(dx, dy);
            if (d < R && d > .01) { f = .35 * curC * tp.a * rep.env * Math.pow(1 - d / R, 2); ox += dx / d * f; oy += dy / d * f; }
          }
          return [ox, oy];
        }
        function addModule(Rp, Bp, x, y, c, g, lens, botLen, topStub, dsp) {
          if (g <= 0) return;
          var gr = clamp(g / .6, 0, 1), td = clamp(gr * 1.6, 0, 1), tg = clamp(gr * 1.4 - .2, 0, 1), sb = sbOf(g);
          var bx = U.bx * c, by = U.by * c, gg = U.g * c, be = U.bend * c, rs = U.rs * c;
          for (var s = -1; s <= 1; s += 2) {
            var tx = x + s * bx, ty = y - by, lx = tx, ly = y + by, ax = x + s * gg;
            if (dsp) { var d1 = dsp(tx, ty), d2 = dsp(lx, ly); tx += d1[0]; ty += d1[1]; lx += d2[0]; ly += d2[1]; }
            if (td > 0) {
              Rp.moveTo(ax, y + be); Rp.lineTo(ax, y + be + botLen * td);
              if (topStub) { Rp.moveTo(ax, y - be); Rp.lineTo(ax, y - be - U.stub * c * td); }
            }
            if (tg > 0) {
              Rp.moveTo(ax, y + be); Rp.lineTo(ax + (tx - ax) * tg, y + be + (ty - y - be) * tg);
              Rp.moveTo(ax, y - be); Rp.lineTo(ax + (lx - ax) * tg, y - be + (ly - y + be) * tg);
            }
            if (sb > 0) { dot(Bp, tx, ty, rs * sb); dot(Bp, lx, ly, rs * sb); }
          }
          if (sb > 0 && lens) dot(Bp, x, y, rs * sb);
        }
        function band(o) {
          var c = o.c, rp = U.rp * c, cl = o.clip, be = U.bend * c;
          if (cl[2] - cl[0] < .5 || cl[3] - cl[1] < .5) return;
          var kA = o.k0 + Math.floor((cl[0] - o.rx) / c) - 1, kB = o.k0 + Math.ceil((cl[2] - o.rx) / c) + 1;
          var jA = o.j0 + Math.floor((cl[1] - o.ry) / rp) - 1, jB = o.j0 + Math.ceil((cl[3] - o.ry) / rp) + 1;
          var In = { r: new Path2D(), b: new Path2D() }, Out = { r: new Path2D(), b: new Path2D() }, out = false;
          for (var j = jA; j <= jB; j++) for (var k = kA; k <= kB; k++) {
            var kk = k - o.k0, jj = j - o.j0, inB = o.block && kk >= 0 && kk < 4 && jj >= 0 && jj < 4;
            if (o.block && !inB && o.keep <= 0) continue;
            var g = o.grow(k, j), first = k === -1 && j === 0;
            if (g <= 0 && !first) continue;
            var x = o.rx + kk * c, y = o.ry + jj * rp, P = (inB || !o.block) ? In : Out;
            if (P === Out) out = true;
            var lens = ((k % 4) + 4) % 4 === 0 || ((k % 4) + 4) % 4 === 3;
            var bot = rp - 2 * be;
            if (inB && jj === 3) bot = lerp(bot, U.stub * c, o.bp);
            addModule(P.r, P.b, x, y, c, g, lens, bot, (inB && jj === 0) || (!o.block && k === 0 && j === 0), o.disp);
            var bs = sbOf(g);
            if (first) bs = Math.max(bs, sbOf(o.grow(0, 0)));
            if (bs > 0) { var PB = (inB && kk === 3) ? Out : P; if (PB === Out) out = true; dot(PB.b, x + c / 2, y, U.rb * c * bs); }
          }
          c2.save();
          c2.beginPath(); c2.rect(cl[0], cl[1], cl[2] - cl[0], cl[3] - cl[1]); c2.clip();
          c2.lineWidth = U.w * c; c2.lineCap = "butt"; c2.strokeStyle = o.ink; c2.fillStyle = o.ink;
          c2.stroke(In.r); c2.fill(In.b);
          if (out && o.keep > 0) { c2.globalAlpha = o.keep; c2.stroke(Out.r); c2.fill(Out.b); }
          c2.restore();
        }
        function growAt(p) {
          if (p >= .5) return function () { return 1; };
          var q = range(p, .20, .50) * 14, g0 = range(p, .06, .22);
          return function (k, j) {
            if (k === 0 && j === 0) return Math.max(g0, clamp((q - 0) / 1.6, 0, 1));
            if (q <= 0) return 0;
            return clamp((q - .9 * Math.hypot(k, j * U.rp)) / 1.6, 0, 1);
          };
        }
        function fillR(r, col) { c2.fillStyle = col; c2.fillRect(r[0], r[1], r[2] - r[0], r[3] - r[1]); }
        function draw(p) {
          var g = G; if (!g) return;
          c2.setTransform(dpr, 0, 0, dpr, 0, 0);
          c2.clearRect(0, 0, g.W, g.H);
          if (p >= .9) return;
          var z = EZ.inOut(range(p, .20, .50)), c = lerp(g.cBig, g.cField, z);
          var bp = EZ.inOut(range(p, .68, .90)), split = EZ.out(range(p, .54, .57)), keep = 1 - range(p, .74, .86);
          var grow = growAt(p);
          rep.env = range(p, .28, .32) * (1 - range(p, .66, .70));
          var dsp = rep.env > 0 && (rep.s > .001 || rep.taps.length) ? disp : null;
          if (!split && !bp) {
            curC = c;
            band({ clip: [0, 0, g.W, g.H], rx: g.ax, ry: g.ay, k0: 0, j0: 0, c: c, ink: ways[0].ink, block: false, bp: 0, keep: 1, grow: grow, disp: dsp });
          } else {
            var cc = lerp(g.cField, g.bagC, bp), rpF = U.rp * g.cField;
            curC = cc;
            for (var i = 0; i < 3; i++) {
              var bandR = [g.W * i / 3, 0, g.W * (i + 1) / 3, g.H], body = g.bodies[i];
              var clip = bp > 0 ? bandR.map(function (v, n) { return lerp(v, body[n], bp); }) : bandR;
              var o = { clip: clip, rx: lerp(g.ax + g.k0[i] * g.cField, g.pats[i].x, bp), ry: lerp(g.ay + g.j0[i] * rpF, g.pats[i].y, bp),
                        k0: g.k0[i], j0: g.j0[i], c: cc, block: bp > 0, bp: bp, keep: keep, grow: grow, disp: bp > 0 ? null : dsp };
              if (i === 0) {
                if (bp > 0) fillR(clip, ways[0].bg);
                o.ink = ways[0].ink; band(o);
              } else {
                var wi = EZ.out(range(p, i === 1 ? .56 : .60, i === 1 ? .62 : .66));
                if (wi < 1) { o.ink = ways[0].ink; band(o); }
                if (wi > 0) {
                  c2.save(); c2.beginPath();
                  c2.arc((clip[0] + clip[2]) / 2, g.H / 2, wi * Math.hypot(g.W / 3, g.H), 0, TAU); c2.clip();
                  fillR(clip, ways[i].bg); o.ink = ways[i].ink; band(o);
                  c2.restore();
                }
              }
            }
            if (split > 0 && bp < 1) {
              c2.globalAlpha = 1 - bp; c2.fillStyle = "#fff";
              c2.fillRect(g.W / 3 - 1, 0, 2, g.H * split); c2.fillRect(2 * g.W / 3 - 1, 0, 2, g.H * split);
              c2.globalAlpha = 1;
            }
            // manici e logo delle borse
            var hIn = EZ.out(range(p, .82, .90)), lIn = range(p, .84, .90), ks = g.ks;
            for (var b = 0; b < 3; b++) {
              var bx = g.bxs[b];
              if (hIn > 0) {
                var hh = B.handle.h * ks;
                c2.save(); c2.beginPath(); c2.rect(bx - 1, g.by0 + hh * (1 - hIn), B.handle.w * ks + 2, hh * hIn + 1); c2.clip();
                c2.translate(bx, g.by0); c2.scale(ks, ks); c2.fillStyle = ways[b].bg;
                handleP.forEach(function (P) { c2.fill(P, "evenodd"); });
                c2.restore();
              }
              if (lIn > 0) {
                var lb = B.logo, ls = (lb[2] - lb[0]) / (Lg.bbox.D[2] - Lg.bbox.r[0]) * ks;
                c2.save(); c2.globalAlpha = lIn;
                c2.translate(bx + lb[0] * ks - Lg.bbox.r[0] * ls, g.by0 + lb[1] * ks - (Lg.o.cy - Lg.o.R) * ls); c2.scale(ls, ls);
                c2.fillStyle = ways[b].ink;
                logoP.forEach(function (P) { c2.fill(P, "evenodd"); });
                c2.fill(logoOP, "evenodd");
                c2.restore();
              }
            }
          }
        }
        function setLegend() {
          var on = bagHover >= 0 ? bagHover : legScroll;
          legend.forEach(function (li, i) { li.classList.toggle("is-on", i === on); });
        }
        function setP(p) {
          var g = G; if (!g) return;
          last = p;
          draw(p);
          // il colore si apre dalla sfera e si richiude sulla borsa gialla
          if (p < .10) {
            var r = lerp(U.rb * g.cBig, g.d1, EZ["in"](range(p, 0, .10)));
            wash.style.visibility = ""; wash.style.clipPath = "circle(" + n2(r) + "px at " + n2(g.o1[0]) + "px " + n2(g.o1[1]) + "px)";
          } else if (p < .68) { wash.style.visibility = ""; wash.style.clipPath = "none"; }
          else if (p < .80) {
            var r2 = (1 - EZ.inOut(range(p, .68, .80))) * g.d2;
            wash.style.visibility = ""; wash.style.clipPath = "circle(" + n2(r2) + "px at " + n2(g.o2[0]) + "px " + n2(g.o2[1]) + "px)";
          } else wash.style.visibility = "hidden";
          var sw = p >= .9;
          if (sw !== swapped) {
            swapped = sw;
            cv.style.visibility = sw ? "hidden" : "";
            bagsBox.classList.toggle("is-on", sw);
          }
          var lab = range(p, .90, .96);
          bagLab.forEach(function (l) { l.style.opacity = lab.toFixed(3); });
          legScroll = p < .56 ? 0 : p < .60 ? 1 : p < .68 ? 2 : -1;
          setLegend();
          hint.style.opacity = p > .04 ? "0" : "1";
        }

        /* ---- le sfere si scostano: mouse (puntatore preciso) o dito (tocco, lo scroll resta libero) ---- */
        function local(e) { var r = panel.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
        function active() { return !reduce && G && last > .28 && last < .70; }
        function kick() { if (!rep.raf) rep.raf = requestAnimationFrame(tick); }
        function tick(t) {
          rep.raf = 0;
          rep.x += (rep.tx - rep.x) * .18; rep.y += (rep.ty - rep.y) * .18; rep.s += (rep.ts - rep.s) * .18;
          if (Math.abs(rep.ts - rep.s) < .002) rep.s = rep.ts;
          rep.taps = rep.taps.filter(function (tp) { var age = t - tp.t0; tp.a = Math.pow(1 - Math.min(1, age / 600), 2); return age < 600; });
          if (last > .26 && last < .72) draw(last);
          var moving = Math.abs(rep.tx - rep.x) * rep.s > .05 || Math.abs(rep.ty - rep.y) * rep.s > .05 || rep.s !== rep.ts || rep.taps.length;
          if (moving) kick();
        }
        function aim(xy, strong) {
          if (rep.s < .01) { rep.x = xy[0]; rep.y = xy[1]; }
          rep.tx = xy[0]; rep.ty = xy[1]; rep.ts = strong; kick();
        }
        ctx.on(panel, "pointermove", function (e) {
          if (!active()) return;
          if (e.pointerType === "mouse") { if (ctx.finePointer || window.matchMedia("(pointer:fine)").matches) aim(local(e), 1); }
          else aim(local(e), 1);
        });
        ctx.on(panel, "pointerleave", function (e) { if (e.pointerType === "mouse") { rep.ts = 0; kick(); } });
        ctx.on(panel, "pointerdown", function (e) {
          if (!active() || e.pointerType === "mouse") return;
          var xy = local(e);
          rep.taps.push({ x: xy[0], y: xy[1], t0: performance.now(), a: 1 });
          aim(xy, 1);
        });
        var release = function (e) { if (e.pointerType !== "mouse") { rep.ts = 0; kick(); } };
        ctx.on(panel, "pointerup", release);
        ctx.on(panel, "pointercancel", function () { /* lo scroll ha preso il dito: continua a seguire con touchmove */ });
        ctx.on(panel, "touchmove", function (e) {
          if (!active() || !e.touches.length) return;
          aim(local(e.touches[0]), 1);
        }, { passive: true });
        ctx.on(panel, "touchend", function () { rep.ts = 0; kick(); }, { passive: true });
        ctx.onCleanup(function () { cancelAnimationFrame(rep.raf); rep.raf = 0; });

        /* ---- le borse finali sono figure: al passaggio del mouse si alza la borsa (CSS) e si accende la sua combinazione ---- */
        bagB.forEach(function (b, i) {
          ctx.on(b, "pointerenter", function (e) { if (e.pointerType === "mouse") { bagHover = i; setLegend(); } });
          ctx.on(b, "pointerleave", function (e) { if (e.pointerType === "mouse") { bagHover = -1; setLegend(); } });
        });

        if (reduce) {
          pin.classList.add("is-static");
          var drawStatic = function () {
            if (layout() === false) return;
            var g = G;
            c2.setTransform(dpr, 0, 0, dpr, 0, 0);
            c2.fillStyle = ways[0].bg; c2.fillRect(0, 0, g.W, g.H);
            curC = g.cField;
            band({ clip: [0, 0, g.W, g.H], rx: g.W / 2, ry: g.H / 2, k0: 0, j0: 0, c: g.cField, ink: ways[0].ink, block: false, bp: 0, keep: 1, grow: function () { return 1; }, disp: null });
          };
          requestAnimationFrame(drawStatic);
          ctx.on(window, "resize", drawStatic);
          legScroll = -1;
          return;
        }
        ctx.scrub(pin, setP, { layout: layout });
      }

      /* =================================================== 04 L'immagine coordinata */
      function initCoord(root, ctx, D) {
        var wraps = $$(".rd-cardw", root), env = $(".rd-env", root), envW = $(".rd-envw", root), flap = $(".rd-env__flap", root);
        if (reduce) {
          /* i biglietti sono già figure statiche (html); la busta animata è nascosta e al suo posto ci sono le due figure chiusa/aperta */
          if (env) { env.setAttribute("tabindex", "-1"); env.setAttribute("aria-hidden", "true"); }
          return;
        }
        wraps.forEach(function (w) {
          var btn = $(".rd-card", w), inner = $(".rd-card__in", w);
          var st = { ty: 48, rx: 16, op: 0, ang: 0, z: 0, tx: 0, tyl: 0, manual: null };
          function apply() {
            btn.style.transform = "translateY(" + st.ty.toFixed(1) + "px) rotateX(" + (st.rx + st.tx).toFixed(2) + "deg) rotateY(" + st.tyl.toFixed(2) + "deg)";
            btn.style.opacity = st.op.toFixed(3);
            var a = st.manual == null ? st.ang : st.manual;
            inner.style.transform = "translateZ(" + st.z.toFixed(1) + "px) rotateY(" + a.toFixed(2) + "deg)";
            btn.setAttribute("aria-pressed", String(Math.round(a / 180) % 2 === 1));
          }
          ctx.scrub(w, function (t) {
            var e = EZ.out(range(t, 0, .25)), f = EZ.inOut(range(t, .30, .55));
            st.ty = 48 * (1 - e); st.rx = 16 * (1 - e); st.op = range(t, 0, .15);
            st.ang = 180 * f; st.z = st.manual == null ? 36 * Math.sin(Math.PI * f) : 0;
            apply();
          }, { mode: "cross", smooth: .2 });
          ctx.on(btn, "click", function () {
            var cur = st.manual == null ? st.ang : st.manual;
            st.manual = (Math.round(cur / 180) + 1) * 180;
            inner.classList.add("is-manual"); w.setAttribute("data-manual", "");
            st.z = 0; apply();
          });
          if (ctx.finePointer) {
            ctx.on(btn, "pointermove", function (e) {
              if (e.pointerType !== "mouse") return;
              var r = btn.getBoundingClientRect();
              st.tyl = ((e.clientX - r.left) / r.width - .5) * 12; st.tx = -((e.clientY - r.top) / r.height - .5) * 12; apply();
            });
            ctx.on(btn, "pointerleave", function () { st.tyl = 0; st.tx = 0; apply(); });
          }
        });
        var es = { ty: 40, ang: -180, manual: null };
        function applyEnv() {
          env.style.transform = "translateY(" + es.ty.toFixed(1) + "px)";
          var a = es.manual == null ? es.ang : es.manual;
          flap.style.transform = "rotateX(" + a.toFixed(2) + "deg)";
          env.setAttribute("aria-pressed", String(a > -90));
        }
        ctx.scrub(envW, function (t) {
          es.ty = 40 * (1 - EZ.out(range(t, 0, .25)));
          es.ang = -180 * (1 - EZ.inOut(range(t, .28, .55)));
          applyEnv();
        }, { mode: "cross", smooth: .2 });
        ctx.on(env, "click", function () {
          var cur = es.manual == null ? es.ang : es.manual;
          es.manual = cur > -90 ? -180 : 0;
          flap.classList.add("is-manual"); applyEnv();
        });
      }
    }
  });
})();
