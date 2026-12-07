/* =========================================================================
   Modulo CIFRA X — "Lo scorrere del tempo": la copertina scatta come una
   paletta, le pagine delle sezioni si voltano, le palette di Cifra 3
   diventano il rullo virtuale di Cifra x (i sei fotogrammi della tavola).
   Dati (glifi, linea del corpo): assets/projects/cifra-x/module/data.js,
   generati da tools/modules/cifra-x.py.
   ========================================================================= */
(function () {
  "use strict";
  var $ = function (s, r) { return r.querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call(r.querySelectorAll(s)); };

  var CAP = 709, RR = 0.78, SEP = 130;                       // cilindro misurato sui suoi fotogrammi
  var TK = [0, .11, .39, .62, .86, 1];                       // parametro del rullo nei sei fotogrammi
  var PK = [.46, .544, .628, .712, .796, .88];               // ancore di scroll dei fotogrammi
  var V = ["Av", "Bv", "Cv", "Dv", "Ev"], RP = ["Ar", "Br", "Cr", "Dr", "Er"];
  var HEAD = ["solarilineadesign", "solarilineadesign", "design: gino valle", "design: gino valle", "cifra 3 / cifra x"];
  var SECS = ["solarilineadesign", "design: gino valle", "cifra 3 / cifra x"];
  var TURNS = [[.08, .24], [.32, .48], [.56, .72], [.80, .94]];
  var HOLDS = [.06, .28, .52, .76, .97], SEC_P = [.06, .52, .97];
  /* le citazioni stampate nelle sue pagine restano in italiano; en = traduzione (solo nella versione inglese) */
  var QUOTES = [
    { t: "L’orgoglio per il nostro passato diventa visione per il futuro, un lascito alle nuove generazioni che le aziende come la nostra hanno il dovere etico di costruire", a: "solari udine", b: true,
      en: "Pride in our past becomes a vision for the future, a legacy for the new generations that companies like ours have an ethical duty to build" },
    { t: "quando uno cerca di essere sempre riconoscibile, è finito", a: "gino valle", b: false,
      en: "when you try to always be recognisable, you are finished" }
  ];
  var MIRROR_IT = "Il blocco nero della citazione ricompare, specchiato, sul retro della pagina.";
  var MIRROR_EN = "The quote’s black block reappears, mirrored, on the back of the page.";
  var WD = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  /* posizioni misurate sui suoi disegni (px della pagina, origine del corpo 860,1073 / 1376,1072) */
  var C3 = { left: [37, 61, 108.5, 143], ch: ["1", "2", "5", "8"], top: 39.5, cap: 50 };
  var CXL = { left: [26, 61, 122, 167], ch: ["1", "3", "5", "8"], top: 51.5, cap: 61, date: 222 };
  var W8 = ["b", "b", "r", "r"];                             // ore Bold, minuti Roman
  var WIN = { x: 17, y: 37, w: 170, h: 85 }, SCR = { x: 9, y: 18, w: 270, h: 127 }, SPLIT = 66;

  var eIn3 = function (t) { return t * t * t; };
  var eSine = function (t) { return -(Math.cos(Math.PI * t) - 1) / 2; };
  var smooth = function (t) { return t * t * (3 - 2 * t); };
  var f2 = function (v) { return (Math.round(v * 100) / 100).toString(); };
  function tLin(tau) {                                       // le sue ancore nel tempo (τ = k/5)
    tau = Math.max(0, Math.min(1, tau));
    var s = Math.min(4, Math.floor(tau * 5)), l = tau * 5 - s;
    return TK[s] + (TK[s + 1] - TK[s]) * l;
  }
  function gl(w, ch) { return window.CIFRAX[w][ch]; }
  function slotCentres(L) {                                  // centri delle celle (unità del disegno)
    return L.left.map(function (x, i) { var g = gl(W8[i], L.ch[i]); return x + (g.x1 - g.x0) / CAP * L.cap / 2; });
  }
  function glyphPath(w, ch, extra) {
    var g = gl(w, ch);
    return '<path transform="translate(' + f2(-(g.x0 + g.x1) / 2) + ' 0)' + (extra || "") + '" d="' + g.d + '"/>';
  }
  function dateInner(key) {                                  // "24 mon": unità = cap gigante (709)
    var p = key.split(" "), out = "", x = 0, s1 = .23, s2 = .18 * CAP / 540;
    p[0].split("").forEach(function (c, i) {
      var g = gl("b", c); if (i === 0) x = -g.x0 * s1;
      out += '<path transform="translate(' + f2(x) + " " + f2(.74 * CAP) + ") scale(" + s1 + ')" d="' + g.d + '"/>';
      x += (c === "1" ? g.x1 + 74 : g.adv) * s1;
    });
    x = 0;
    p[1].split("").forEach(function (c, i) {
      var g = gl("b", c); if (i === 0) x = -g.x0 * s2;
      out += '<path transform="translate(' + f2(x) + " " + f2(.97 * CAP) + ") scale(" + f2(s2 * 1000) / 1000 + ')" d="' + g.d + '"/>';
      x += g.adv * s2;
    });
    return out;
  }
  function nowParts() {
    var d = new Date(), h = d.getHours(), m = d.getMinutes();
    return { dg: [String(Math.floor(h / 10)), String(h % 10), String(Math.floor(m / 10)), String(m % 10)],
      date: ("0" + d.getDate()).slice(-2) + " " + WD[d.getDay()], hm: ("0" + h).slice(-2) + ":" + ("0" + m).slice(-2) };
  }
  /* display statico (riduci animazioni): proporzioni di Cifra x, unità = cap */
  function staticDisplay(dg, date, cls, label) {
    var cs = slotCentres(CXL).map(function (c) { return (c - 26) / 61 * CAP; });
    var out = "";
    dg.forEach(function (ch, i) { out += '<g transform="translate(' + f2(cs[i] + 40) + ' 709)">' + glyphPath(W8[i], ch) + "</g>"; });
    out += '<g transform="translate(' + f2((222 - 26) / 61 * CAP + 40) + ' 0)">' + dateInner(date) + "</g>";
    return '<svg class="' + cls + '" viewBox="0 -60 ' + Math.round(3.87 * CAP + 80) + ' 830" role="img" aria-label="' + label + '" fill="#fff">' + out + "</svg>";
  }
  function staticDevice(label) {
    var cs = slotCentres(C3), k = C3.cap / CAP, out = "";
    C3.ch.forEach(function (ch, i) { out += '<g transform="translate(' + f2(cs[i] + 3) + " " + f2(C3.top + 2 + C3.cap) + ") scale(" + f2(k * 10000) / 10000 + ')">' + glyphPath(W8[i], ch) + "</g>"; });
    return '<svg class="cx-rm__dev" viewBox="0 0 300 154" role="img" aria-label="' + label + '">' +
      '<path class="cx-body__line" d="' + window.CIFRAX.line + '"/>' +
      '<rect x="' + (WIN.x + 3) + '" y="' + (WIN.y + 2) + '" width="' + WIN.w + '" height="' + WIN.h + '" rx="8.5" fill="#424242"/>' +
      '<g fill="#fff">' + out + "</g>" +
      '<rect x="' + (WIN.x + 3) + '" y="' + (SPLIT + 2) + '" width="' + WIN.w + '" height=".7" fill="#262626"/></svg>';
  }

  IDL.register("cifra-x", {
    deps: ["assets/projects/cifra-x/module/data.js"],

    html: function (ctx) {
      if (!window.CIFRAX) return "";
      var H = ctx.H, A = ctx.asset, reduce = ctx.reduce, t = ctx.t, escA = ctx.escA;
      var MIRROR = t(MIRROR_IT, MIRROR_EN);
      var secAria = escA(t("Cifra X: la copertina, le sezioni e l'orologio", "Cifra X: the cover, the sections and the clock"));
      var coverLabel = t("Copertina di Cifra X: timeless, con l'ultima s rossa; scorrendo la copertina si piega e mostra solari", "Cifra X cover: timeless, with the last s in red; as you scroll, the cover folds and reveals solari");
      var h03 = '<h3 class="cs-h">' + H(t("La copertina", "The cover")) + "</h3>" +
        '<p class="mod-lede cx-lede">' + t('Fondo nero e una parola per faccia: <em>timeless</em>, con l\'ultima s in rosso, e <em>solari</em>.', 'A black background and one word per side: <em>timeless</em>, with the last s in red, and <em>solari</em>.') + '</p>';
      var steps03 = '<ol class="mod-steps cx-steps cx-cov__steps"><li>timeless</li><li>' + t("la paletta", "the flap") + '</li><li>solari</li></ol>';
      var h04 = '<h3 class="cs-h">' + H(t("Le sezioni", "The sections")) + "</h3>" +
        '<p class="mod-lede cx-lede">' + t('Le sezioni si aprono con una citazione di <em>Valle</em> o della <em>Solari</em>, bianca su un blocco nero.', 'The sections open with a quote from <em>Valle</em> or from <em>Solari</em>, white on a black block.') + '</p>';
      var h05 = '<h3 class="cs-h">' + H(t("Lo scorrere del tempo", "The passing of time")) + "</h3>" +
        '<p class="mod-lede cx-lede">' + t('Le palette di Cifra 3 <em>scattano</em>; in Cifra x i numeri <em>scorrono</em> con un movimento virtuale circolare.', 'The flaps of Cifra 3 <em>snap</em>; in Cifra x the numbers <em>roll</em> with a virtual circular motion.') + '</p>';
      var steps05 = [t("Cifra 3 · le palette", "Cifra 3 · the flaps"), t("Schermo senza cornici, numeri più grandi", "Frameless screen, bigger numbers"), t("Il rullo virtuale", "The virtual drum"), t("La tua ora", "Your time")];
      var endNote = '<p class="mod-note cx-endnote">' + t('Cifra 3: l\'orologio a palette ideato da Gino Valle e prodotto da Solari. Cifra x: il nuovo modello in formato digitale presentato nella pubblicazione. Animazione realizzata per questo portfolio a partire dalle tavole del progetto.', 'Cifra 3: the split-flap clock designed by Gino Valle and made by Solari. Cifra x: the new digital model presented in the publication. Animation built for this portfolio from the project plates.') + '</p>';
      var pg = function (k, alt, lazy) { return '<img src="' + A("pages/" + k + ".webp") + '" width="507" height="685" alt="' + ctx.escA(alt || "") + '"' + (lazy ? ' loading="lazy"' : "") + ' decoding="async">'; };
      var frameImg = function (k, lazy) { return '<img src="' + A("frame-" + k + ".webp") + '" width="180" height="85" alt=""' + (lazy ? ' loading="lazy"' : "") + ' decoding="async">'; };

      /* ---------------- versione statica (riduci animazioni) ---------------- */
      if (reduce) {
        var now = nowParts();
        var spread = function (a, b, altA, altB) { return '<div class="cx-rs__spread">' + pg(a, altA, true) + pg(b, altB, true) + "</div>"; };
        var qAlt = function (sec, q) { return t("Apertura della sezione «" + sec + "»: su un blocco nero la citazione «" + q.t + "», " + q.a, "Opening of the “" + sec + "” section: on a black block, the Italian quote «" + q.t + "», " + q.a + " (translation: “" + q.en + "”)"); };
        var fr = [1, 2, 3, 4, 5, 6].map(function (k) { return frameImg(k, true); }).join("");
        return '<section class="cx cx--static" aria-label="' + secAria + '">' +
          '<div class="cx-cov" data-scene><div class="mod-head cx-cov__head">' + h03 +
            '<p class="mod-sub">' + t("La parola timeless poggia esattamente a metà altezza della copertina.", "The word timeless sits exactly halfway up the cover.") + '</p></div>' +
            '<div class="cx-faces"><img src="' + A("cover-timeless.svg") + '" width="772" height="1043" alt="' + escA(t("Copertina di Cifra X: su fondo nero timeless, con l'ultima s rossa, e in alto la scritta solari udine / cifra x", "Cifra X cover: timeless on a black background, with the last s in red, and the words solari udine / cifra x at the top")) + '">' +
            '<img src="' + A("cover-solari.svg") + '" width="772" height="1043" alt="' + escA(t("Copertina di Cifra X, l'altra faccia: solari in rosso su fondo nero", "Cifra X cover, the other side: solari in red on a black background")) + '" loading="lazy"></div>' +
            steps03.replace(/<li>/g, '<li class="is-on">') + "</div>" +
          '<div class="cx-sec" data-scene><div class="mod-head">' + h04 + "</div>" +
            '<div class="cx-rs">' +
              '<figure class="cx-rs__row">' + spread("Av", "Ar", "", qAlt("solarilineadesign", QUOTES[0])) + spread("Bv", "Br", "") + "<figcaption class=\"mod-note\">" + MIRROR + "</figcaption></figure>" +
              '<figure class="cx-rs__row">' + spread("Cv", "Cr", "", qAlt("design: gino valle", QUOTES[1])) + spread("Dv", "Dr", "") + "<figcaption class=\"mod-note\">" + MIRROR + "</figcaption></figure>" +
              '<figure class="cx-rs__row cx-rs__row--e">' + spread("Ev", "Er", t("Le pagine cifra 3 e cifra x", "The cifra 3 and cifra x pages"), "") + "</figure>" +
            "</div></div>" +
          '<div class="cx-clk" data-scene><div class="mod-head">' + h05 + '<p class="mod-sub">' + t("I sei fotogrammi stampati nella tavola e, nel display, la tua ora.", "The six frames printed on the plate and, on the display, your time.") + '</p></div>' +
            '<div class="cx-rm">' +
              '<figure class="cx-rm__w">' + staticDevice(escA(t("Ricostruzione del disegno di Cifra 3: la finestra scura con le palette che segnano 12 58", "Reconstruction of the Cifra 3 drawing: the dark window with the flaps showing 12 58"))) + '<figcaption class="mono">cifra 3</figcaption></figure>' +
              '<span class="cx-rm__arr mono" aria-hidden="true">→</span>' +
              '<figure class="cx-rm__b">' + staticDisplay(now.dg, now.date, "cx-rm__disp", escA(t("Display di Cifra x con l'ora attuale", "Cifra x display showing the current time"))) +
                '<div class="cx-rm__frames" role="img" aria-label="' + escA(t("I sei fotogrammi stampati nella tavola: 13 58 diventa 13 59", "The six frames printed on the plate: 13 58 becomes 13 59")) + '">' + fr + "</div>" +
                '<figcaption class="mono">cifra x · <span class="cx-rm__now">' + t("Ora attuale: ", "Current time: ") + now.hm + "</span></figcaption></figure>" +
            "</div>" + endNote + "</div>" +
        "</section>";
      }

      /* ---------------- versione animata ---------------- */
      var drum = function (i) {
        return '<div class="cx-drum" data-i="' + i + '">' +
          '<svg class="cx-g" viewBox="-284 -709 568 709" aria-hidden="true" focusable="false"><path/></svg>' +
          '<svg class="cx-g" viewBox="-284 -709 568 709" aria-hidden="true" focusable="false"><path/></svg>' +
          '<i class="cx-fb cx-fb--t"></i><i class="cx-fb cx-fb--b"></i></div>';
      };
      var dateDrum = '<div class="cx-drum cx-drum--date">' +
        '<svg class="cx-g" viewBox="0 319 567 440" aria-hidden="true" focusable="false"></svg>' +
        '<svg class="cx-g" viewBox="0 319 567 440" aria-hidden="true" focusable="false"></svg>' +
        '<i class="cx-fb cx-fb--t"></i><i class="cx-fb cx-fb--b"></i></div>';
      var flapGlyph = '<svg viewBox="-284 -709 568 709" aria-hidden="true" focusable="false"><path/></svg>';
      return '<section class="cx" aria-label="' + secAria + '">' +
        /* 03 · la copertina */
        '<div class="cx-cov" data-scene>' +
          '<div class="mod-head cx-cov__head">' + h03 +
            '<p class="mod-sub">' + t("Scorri: la copertina si piega a metà, proprio sulla linea di base di timeless, e scatta come una paletta.", "Scroll: the cover folds in half, right on the baseline of timeless, and snaps like a flap.") + '</p></div>' +
          steps03 +
          '<p class="cx-cov__hint mono" aria-hidden="true">' + t("Scorri: la copertina scatta ↓", "Scroll: the cover snaps ↓") + '</p>' +
          '<div class="cx-cov__fig"><div class="cx-cover" role="img" aria-label="' + escA(coverLabel) + '">' +
            '<div class="cx-half cx-half--t"><img src="' + A("cover-solari.svg") + '" alt=""></div>' +
            '<div class="cx-half cx-half--b"><img src="' + A("cover-timeless.svg") + '" alt=""><i class="cx-shade"></i></div>' +
            '<div class="cx-cleaf"><div class="cx-face cx-face--f"><img src="' + A("cover-timeless.svg") + '" alt=""><i class="cx-shade"></i></div>' +
              '<div class="cx-face cx-face--b"><img src="' + A("cover-solari.svg") + '" alt=""><i class="cx-shade"></i></div></div>' +
            '<i class="cx-hinge"></i></div>' +
            '<span class="cx-cov__meter mono" aria-hidden="true">000°</span></div>' +
        "</div>" +
        /* 04 · le sezioni */
        '<div class="mod-pin cx-sec" data-scene style="--len:260;--len-m:240"><div class="mod-stick cx-sec__stick">' +
          '<div class="mod-head cx-sec__head">' + h04 +
            '<p class="mod-sub cx-sec__sub">' + t("Scorri per sfogliare: voltata la pagina, il blocco nero ricompare, specchiato, sul retro.", "Scroll to leaf through: once the page turns, the black block reappears, mirrored, on the back.") + '</p></div>' +
          '<div class="cx-secbtns" role="group" aria-label="' + escA(t("Pagine della pubblicazione", "Pages of the publication")) + '">' +
            SECS.map(function (s, i) { return '<button type="button" data-s="' + i + '"' + (i === 0 ? ' class="is-on" aria-current="true"' : "") + ">" + s + "</button>"; }).join("") + "</div>" +
          '<div class="cx-sec__stage"><div class="cx-bookwrap">' +
            '<div class="cx-book" tabindex="0" role="group" aria-roledescription="' + escA(t("libro", "book")) + '" aria-label="' + escA(t("Le pagine della pubblicazione: frecce sinistra e destra per sfogliare", "The pages of the publication: left and right arrows to turn the pages")) + '" data-keys>' +
              '<div class="cx-pg cx-pg--l">' + pg("Av") + "</div>" +
              '<div class="cx-pg cx-pg--r">' + pg("Br") + '<i class="cx-gsh"></i></div>' +
              '<div class="cx-leaf"><div class="cx-leaf__in">' +
                '<div class="cx-leaf__f">' + pg("Ar", t("Apertura della sezione solarilineadesign", "Opening of the solarilineadesign section")) + '<i class="cx-sh"></i></div>' +
                '<div class="cx-leaf__b">' + pg("Bv") + '<i class="cx-sh"></i></div></div></div>' +
              '<button type="button" class="cx-hit cx-hit--l" tabindex="-1" aria-label="' + escA(t("Pagina precedente", "Previous page")) + '"></button>' +
              '<button type="button" class="cx-hit cx-hit--r" tabindex="-1" aria-label="' + escA(t("Pagina successiva", "Next page")) + '"></button>' +
              '<span class="cx-corner" aria-hidden="true"><i></i><b class="mono">' + t("tocca o scorri", "tap or scroll") + '</b></span>' +
            "</div></div>" +
            '<div class="cx-quote" aria-hidden="true"><p class="cx-quote__t"' + (ctx.lang === "en" ? ' lang="it"' : "") + '></p>' +
              (ctx.lang === "en" ? '<p class="cx-quote__tr"></p>' : "") + '<p class="cx-quote__a mono"></p></div>' +
            '<p class="sr-only cx-sec__sr" aria-live="polite"></p>' +
          "</div>" +
          '<span class="mod-hint" aria-hidden="true">' + t("Scorri per voltare pagina ↓", "Scroll to turn the page ↓") + '</span>' +
          '<span class="mod-meter cx-sec__meter" aria-hidden="true"><span class="cx-mh">solarilineadesign · </span><span class="cx-mn">01/05</span></span>' +
        "</div></div>" +
        /* 05 · lo scorrere del tempo */
        '<div class="mod-pin cx-clk" data-scene style="--len:300;--len-m:240"><div class="mod-stick cx-clk__stick">' +
          '<i class="cx-black"></i>' +
          '<div class="cx-device" aria-hidden="true">' +
            '<i class="cx-scr"><i class="cx-scr__grad"></i></i><i class="cx-split"></i>' +
            '<svg class="cx-body" viewBox="0 0 300 154" focusable="false"><path class="cx-body__line" d="' + window.CIFRAX.line + '"/></svg>' +
            '<div class="cx-flap"><div class="cx-fh cx-fh--t">' + flapGlyph + '</div><div class="cx-fh cx-fh--b">' + flapGlyph + '<i class="cx-shade"></i></div>' +
              '<div class="cx-fleaf"><div class="cx-ff cx-ff--f">' + flapGlyph + '<i class="cx-shade"></i></div><div class="cx-ff cx-ff--b">' + flapGlyph + '<i class="cx-shade"></i></div></div></div>' +
          "</div>" +
          '<div class="cx-digits" aria-hidden="true">' + [0, 1, 2, 3].map(drum).join("") + dateDrum + "</div>" +
          '<button type="button" class="cx-replay" hidden aria-label="' + escA(t("Rivedi lo scorrimento dei numeri", "Replay the rolling numbers")) + '"></button>' +
          '<div class="mod-head cx-clk__head">' + h05 +
            '<ol class="mod-steps cx-steps cx-clk__steps">' + steps05.map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ol>" +
            '<p class="mod-sub cx-clk__sub">' + t("I sei fotogrammi stampati nella tavola, riprodotti dallo scroll. Alla fine l'orologio segna la tua ora.", "The six frames printed on the plate, played back as you scroll. At the end the clock shows your time.") + '</p></div>' +
          '<p class="cx-model mono" aria-hidden="true"><span>cifra 3</span><span>cifra x</span></p>' +
          '<div class="cx-frames" role="group" aria-label="' + escA(t("I sei fotogrammi della tavola", "The six frames from the plate")) + '" data-keys>' +
            [1, 2, 3, 4, 5, 6].map(function (k) { return '<button type="button" class="cx-fr" data-k="' + (k - 1) + '" aria-label="' + escA(t("Fotogramma " + k + " di 6", "Frame " + k + " of 6")) + '">' + frameImg(k, true) + "</button>"; }).join("") + "</div>" +
          '<div class="cx-fcard"><button type="button" class="cx-fcard__b" data-d="-1" aria-label="' + escA(t("Fotogramma precedente", "Previous frame")) + '">‹</button>' +
            '<span class="cx-fcard__img">' + frameImg(1, true) + '</span><button type="button" class="cx-fcard__b" data-d="1" aria-label="' + escA(t("Fotogramma successivo", "Next frame")) + '">›</button>' +
            '<span class="cx-fcard__cap mono" aria-hidden="true">' + t("fotogramma 1/6 · dalla tavola", "frame 1/6 · from the plate") + '</span></div>' +
          '<p class="sr-only cx-now"></p>' +
          '<span class="mod-hint cx-clk__hint" aria-hidden="true">' + t("Scorri: il tempo scorre ↓", "Scroll: time passes ↓") + '</span>' +
          '<span class="mod-meter cx-clk__meter" aria-hidden="true">12:58</span>' +
        "</div></div>" + endNote +
      "</section>";
    },

    init: function (root, ctx) {
      var CX = window.CIFRAX, clamp = ctx.clamp, lerp = ctx.lerp, range = ctx.range, ease = ctx.ease.inOut, sc = ctx.scroller;
      var t = ctx.t, en = ctx.lang === "en", MIRROR = t(MIRROR_IT, MIRROR_EN), NOW_LBL = t("Ora attuale: ", "Current time: ");
      var anims = [];
      ctx.onCleanup(function () { anims.forEach(function (a) { cancelAnimationFrame(a.id); }); anims = []; });
      function anim(dur, step, done) {                    // piccola animazione a tempo, si ferma alla chiusura
        var a = { id: 0, t0: 0, off: false };
        var tick = function (t) {
          if (a.off) return;
          if (!a.t0) a.t0 = t;
          var u = Math.min(1, (t - a.t0) / dur);
          step(u);
          if (u < 1) a.id = requestAnimationFrame(tick); else { a.off = true; if (done) done(); }
        };
        a.id = requestAnimationFrame(tick); anims.push(a);
        return { stop: function () { a.off = true; cancelAnimationFrame(a.id); } };
      }
      function pinTop(pin) { return pin.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop; }
      function scrollToP(pin, p) {
        var total = pin.offsetHeight - sc.clientHeight;
        sc.scrollTo({ top: Math.round(pinTop(pin) + clamp(p, 0, 1) * total), behavior: ctx.reduce ? "auto" : "smooth" });
      }

      /* ---------------- riduci animazioni: solo l'ora, aggiornata ogni minuto ---------------- */
      if (ctx.reduce) {
        var nowEl = $(".cx-rm__now", root), disp = $(".cx-rm__disp", root), lastHm = "";
        var upd = function () {
          var n = nowParts(); if (n.hm === lastHm) return; lastHm = n.hm;
          if (nowEl) nowEl.textContent = NOW_LBL + n.hm;
          if (disp) { var tmp = document.createElement("div"); tmp.innerHTML = staticDisplay(n.dg, n.date, "cx-rm__disp", ctx.escA(t("Display di Cifra x con l'ora attuale", "Cifra x display showing the current time"))); disp.replaceWith(tmp.firstChild); disp = $(".cx-rm__disp", root); }
        };
        upd(); ctx.every(1000, upd);
        return;
      }

      /* =============== 03 · la copertina: una sola paletta =============== */
      var cov = $(".cx-cover", root), cleaf = $(".cx-cleaf", root);
      var shF = $(".cx-face--f .cx-shade", root), shB = $(".cx-face--b .cx-shade", root), shBot = $(".cx-half--b .cx-shade", root);
      var covSteps = $$(".cx-cov__steps li", root), covMeter = $(".cx-cov__meter", root), covHint = $(".cx-cov__hint", root);
      var covH = 0, lastA = -1, lastS = -1;
      ctx.scrub(cov, function (p, info) {
        var vh = info.vh, span = .35 * vh;
        var y = vh - p * (vh + covH), c = y + covH / 2 - vh / 2;
        var q = clamp((span - c) / (2 * span), 0, 1), a;
        if (q < .18) a = 0;
        else if (q < .66) a = 180 * eIn3((q - .18) / .48);
        else if (q < .76) a = 180 - 7 * Math.sin(Math.PI * (q - .66) / .10);
        else a = 180;
        if (Math.abs(a - lastA) > .01) {
          lastA = a;
          var s = Math.sin(a * Math.PI / 180);
          cleaf.style.transform = a ? "rotateX(" + (-a).toFixed(2) + "deg)" : "none";
          cleaf.style.willChange = a > 0 && a < 180 ? "transform" : "auto";
          shF.style.opacity = a <= 90 ? (.6 * s).toFixed(3) : "0";
          shB.style.opacity = a > 90 ? (.6 * s).toFixed(3) : "0";
          shBot.style.opacity = a <= 90 ? (.45 * s).toFixed(3) : "0";
          covMeter.textContent = ("00" + Math.round(a)).slice(-3) + "°";
        }
        var st = q < .18 ? 0 : (q < .76 ? 1 : 2);
        if (st !== lastS) { lastS = st; covSteps.forEach(function (li, i) { li.classList.toggle("is-on", i === st); }); }
        covHint.style.opacity = q > .05 ? "0" : "1";
      }, { mode: "cross", layout: function () { var r = cov.getBoundingClientRect(); if (!r.height) return false; covH = r.height; } });

      /* =============== 04 · le sezioni: le pagine si voltano =============== */
      var secPin = $(".cx-sec", root), book = $(".cx-book", root), bookWrap = $(".cx-bookwrap", root), secStage = $(".cx-sec__stage", root);
      var imL = $(".cx-pg--l img", root), imR = $(".cx-pg--r img", root), imF = $(".cx-leaf__f img", root), imB = $(".cx-leaf__b img", root);
      var leaf = $(".cx-leaf", root), leafIn = $(".cx-leaf__in", root), gsh = $(".cx-gsh", root);
      var lsF = $(".cx-leaf__f .cx-sh", root), lsB = $(".cx-leaf__b .cx-sh", root);
      var secBtns = $$(".cx-secbtns button", root), secMh = $(".cx-sec__meter .cx-mh", root), secMn = $(".cx-sec__meter .cx-mn", root), secSr = $(".cx-sec__sr", root);
      var btnRow = $(".cx-secbtns", root), secHint = $(".cx-sec .mod-hint", root), quote = $(".cx-quote", root), qT = $(".cx-quote__t", root), qA = $(".cx-quote__a", root), qTr = $(".cx-quote__tr", root);
      var secP = 0, curK = -1, curSpread = -1, curSec = -1, lastTurnA = -1, secLaid = null;
      function src(k) { return ctx.asset("pages/" + k + ".webp"); }
      function setK(k) {                                   // turno k: sinistra V[k] · foglio R[k]/V[k+1] · sotto R[k+1]
        if (k === curK) return; curK = k;
        leaf.style.visibility = k > 3 ? "hidden" : "visible";       // fine: pagine piatte, niente 3D a riposo
        if (k > 3) { imL.src = src(V[4]); imR.src = src(RP[4]); return; }
        imL.src = src(V[k]); imF.src = src(RP[k]); imB.src = src(V[k + 1]); imR.src = src(RP[k + 1]);
        imF.alt = k === 0 ? t("Apertura della sezione solarilineadesign", "Opening of the solarilineadesign section") : (k === 2 ? t("Apertura della sezione design: gino valle", "Opening of the design: gino valle section") : "");
      }
      function setSpread(s) {
        if (s === curSpread) return; curSpread = s;
        secMh.textContent = HEAD[s] + " · "; secMn.textContent = ctx.pad2(s + 1) + "/05";
        var sec = s < 2 ? 0 : (s < 4 ? 1 : 2);
        var qd = sec < 2 ? QUOTES[sec] : null;
        if (en && (s === 0 || s === 2)) secSr.innerHTML = '<span lang="it">«' + ctx.esc(qd.t) + "»</span>, " + ctx.esc(qd.a) + ". Translation: “" + ctx.esc(qd.en) + "”";
        else secSr.textContent = (s === 0 || s === 2) ? "«" + qd.t + "», " + qd.a : (s === 4 ? t("Le pagine cifra 3 e cifra x.", "The cifra 3 and cifra x pages.") : MIRROR);
        if (qTr) qTr.textContent = (s === 0 || s === 2) ? "Translation: “" + qd.en + "”" : "";
        if (s === 0 || s === 2) { qT.textContent = "«" + qd.t + "»"; qA.textContent = qd.a; quote.className = "cx-quote" + (qd.b ? " is-bold" : ""); }
        else if (s === 4) { qT.textContent = ""; qA.textContent = "cifra 3 / cifra x"; quote.className = "cx-quote is-label"; }
        else { qT.textContent = MIRROR; qA.textContent = HEAD[s]; quote.className = "cx-quote is-note"; }
        if (en) { if (quote.className === "cx-quote is-note") qT.removeAttribute("lang"); else qT.setAttribute("lang", "it"); }
        if (sec !== curSec) {
          curSec = sec;
          secBtns.forEach(function (b, i) { b.classList.toggle("is-on", i === sec); if (i === sec) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
          if (btnRow.scrollWidth > btnRow.clientWidth + 2) btnRow.scrollTo({ left: Math.max(0, secBtns[sec].offsetLeft - btnRow.offsetLeft - 16), behavior: "smooth" });
        }
      }
      function turnState(p) {
        for (var k = 0; k < 4; k++) {
          if (p < TURNS[k][0]) return { k: k, a: 0, moving: false };
          if (p < TURNS[k][1]) return { k: k, a: 180 * eSine(range(p, TURNS[k][0], TURNS[k][1])), moving: true };
        }
        return { k: 4, a: 0, moving: false };
      }
      function doneTurns(p) { var n = 0; TURNS.forEach(function (t) { if (p >= t[1] - .001) n++; }); return n; }
      function layoutSec() {
        var bp = ctx.bp(), stick = secPin.querySelector(".mod-stick").getBoundingClientRect(); if (!stick.width || !stick.height) return false;
        var r = bp === "mobile" ? stick : secStage.getBoundingClientRect();
        if (bp !== "mobile") { var cs = getComputedStyle(secStage); r = { width: r.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), height: r.height - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) }; }
        var w;
        if (bp === "mobile") w = Math.min(stick.width - 32, 520);
        else if (stick.width <= 860) w = Math.min(r.width, (r.height - 40) * 1.48, 980);
        else w = Math.min(r.width, 980, (stick.height - 120) * 1.48);
        bookWrap.style.width = Math.floor(w) + "px";
        if (bp === "mobile") btnRow.scrollLeft = 0;
        secLaid = { w: w };
      }
      var secItem = ctx.scrub(secPin, function (p) {
        secP = p;
        var ts = turnState(p);
        setK(ts.k);
        var a = ts.a;
        if (Math.abs(a - lastTurnA) > .01) {
          lastTurnA = a;
          var s = Math.sin(a * Math.PI / 180);
          leaf.style.transform = a ? "rotateY(" + (-a).toFixed(2) + "deg)" : "none";
          leaf.style.willChange = ts.moving ? "transform" : "auto";
          lsF.style.opacity = a <= 90 ? (s).toFixed(3) : "0";
          lsB.style.opacity = a > 90 ? (s).toFixed(3) : "0";
          gsh.style.opacity = s.toFixed(3);
        }
        book.classList.toggle("is-moving", ts.moving);
        var spread = p < .16 ? 0 : (p < .40 ? 1 : (p < .64 ? 2 : (p < .87 ? 3 : 4)));
        setSpread(spread);
        var rise = 1 - ease(range(p, 0, .04)), zoom = ease(range(p, .94, 1));
        bookWrap.style.transform = (rise > 0 || zoom > 0) ? "translateY(" + (24 * rise).toFixed(1) + "px) scale(" + (1 + .18 * zoom).toFixed(4) + ")" : "none";
        secHint.style.opacity = p > .04 ? "0" : "1";
      }, { layout: layoutSec });
      /* decodifica le dieci pagine quando il capitolo si avvicina */
      var preloaded = false;
      ctx.inView(secPin, function () {
        if (preloaded) return; preloaded = true;
        V.concat(RP).forEach(function (k) { var im = new Image(); im.src = src(k); if (im.decode) im.decode().catch(function () {}); });
      }, null, { threshold: 0, margin: "100% 0px" });
      function goSpread(d) {
        var tp = secItem && secItem.target != null ? secItem.target : secP, n = doneTurns(tp), moving = turnState(tp).moving, t;
        if (d > 0) t = HOLDS[Math.min(4, n + 1)];
        else t = HOLDS[moving ? n : Math.max(0, n - 1)];
        scrollToP(secPin, t);
      }
      ctx.on($(".cx-hit--r", root), "click", function () { goSpread(1); });
      ctx.on($(".cx-hit--l", root), "click", function () { goSpread(-1); });
      secBtns.forEach(function (b, i) { ctx.on(b, "click", function () { scrollToP(secPin, SEC_P[i]); }); });
      ctx.on(book, "keydown", function (e) {
        var k = e.key;
        if (k !== "ArrowRight" && k !== "ArrowLeft" && k !== "Home" && k !== "End") return;
        e.preventDefault(); e.stopPropagation();
        if (k === "Home") scrollToP(secPin, HOLDS[0]);
        else if (k === "End") scrollToP(secPin, HOLDS[4]);
        else goSpread(k === "ArrowRight" ? 1 : -1);
      });
      /* scorrimento orizzontale col dito sul libro (lo scroll verticale resta libero: touch-action pan-y) */
      var sw = null;
      ctx.on(book, "pointerdown", function (e) { if (e.pointerType !== "mouse") sw = { x: e.clientX, y: e.clientY }; });
      ctx.on(book, "pointerup", function (e) {
        if (!sw) return; var dx = e.clientX - sw.x, dy = e.clientY - sw.y; sw = null;
        if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) { swiped = Date.now(); goSpread(dx < 0 ? 1 : -1); }
      });
      ctx.on(book, "pointercancel", function () { sw = null; });
      var swiped = 0;
      ctx.on(book, "click", function (e) { if (Date.now() - swiped < 400) { e.stopPropagation(); e.preventDefault(); } }, true);
      /* invito col mouse: il foglio si solleva di 8° */
      if (ctx.finePointer) {
        ctx.on(book, "pointermove", function (e) {
          if (e.pointerType !== "mouse") return;
          var r = book.getBoundingClientRect(), right = e.clientX > r.left + r.width / 2;
          book.classList.toggle("is-lift", right && !turnState(secP).moving && doneTurns(secP) < 4);
        });
        ctx.on(book, "pointerleave", function () { book.classList.remove("is-lift"); });
      } else book.classList.add("is-touch");

      /* =============== 05 · lo scorrere del tempo =============== */
      var clkPin = $(".cx-clk", root), stick = $(".cx-clk__stick", root), black = $(".cx-black", root);
      var dev = $(".cx-device", root), scr = $(".cx-scr", root), grad = $(".cx-scr__grad", root), split = $(".cx-split", root);
      var bodySvg = $(".cx-body", root), digits = $(".cx-digits", root), head = $(".cx-clk__head", root);
      var flap = $(".cx-flap", root), fleaf = $(".cx-fleaf", root);
      var model = $(".cx-model", root), mSpans = $$(".cx-model span", root);
      var frames = $(".cx-frames", root), frBtns = $$(".cx-fr", root), fcard = $(".cx-fcard", root);
      var fcImg = $(".cx-fcard__img img", root), fcCap = $(".cx-fcard__cap", root);
      var clkSteps = $$(".cx-clk__steps li", root), clkMeter = $(".cx-clk__meter", root), clkHint = $(".cx-clk__hint", root);
      var replayBtn = $(".cx-replay", root), nowSr = $(".cx-now", root), sub05 = $(".cx-clk__sub", root), steps05El = $(".cx-clk__steps", root);
      var drums = $$(".cx-drum", root).map(function (el, i) {
        var gs = $$(".cx-g", el);
        return { el: el, w: W8[i] || "b", g: gs.map(function (s) { return { el: s, path: s.querySelector("path"), ch: null, vis: true, tr: "" }; }), tr: "" };
      });
      var dateD = drums[4];
      /* il flap di Cifra 3 (decina delle ore 2 → 3) */
      var flapSv = $$(".cx-flap svg path", root);
      function setPath(path, w, ch) { var g = gl(w, ch); path.setAttribute("d", g.d); path.setAttribute("transform", "translate(" + f2(-(g.x0 + g.x1) / 2) + " 0)"); }
      setPath(flapSv[0], "b", "3");   // metà alta: la cifra che arriva
      setPath(flapSv[1], "b", "2");   // metà bassa: la cifra corrente
      setPath(flapSv[2], "b", "2");   // foglio, fronte: metà alta del 2
      setPath(flapSv[3], "b", "3");   // foglio, retro: metà bassa del 3
      var fShT = $(".cx-ff--f .cx-shade", root), fShB = $(".cx-ff--b .cx-shade", root), fShBot = $(".cx-fh--b .cx-shade", root);

      var G = null, clkP = 0, visible = false, override = null, hoverK = -1, ovAnim = null;
      var live = nowParts(), shown = live;
      nowSr.textContent = NOW_LBL + live.hm;

      function layoutClk() {
        var r = stick.getBoundingClientRect(); if (!r.width || !r.height) return false;
        var W = r.width, H = r.height, bp = ctx.bp(), narrow = W <= 860;
        var hr = head.getBoundingClientRect(), hb = hr.bottom - r.top, hRight = hr.right - r.left, stb = steps05El.getBoundingClientRect().bottom - r.top;
        var pad = parseFloat(getComputedStyle(head).paddingLeft) || 20;
        var g = { W: W, H: H, bp: bp, narrow: narrow };
        /* dispositivo */
        var dw, dcx, dcy;
        if (!narrow) {
          var ax0 = Math.max(hRight + 24, W * .36), ax1 = W - pad;
          dw = Math.min(760, ax1 - ax0, W * .52); dcx = (ax0 + ax1) / 2; dcy = H * .5;
        } else if (bp !== "mobile") { dw = Math.min(640, W - 2 * pad); dcx = W / 2; dcy = hb + (H - hb) * .45; }
        else { dw = Math.min(W - 32, 358); dcx = W / 2; dcy = Math.max(H * .42, hb + dw * 154 / 300 / 2 + 30); }
        var u = dw / 300, dh = 154 * u;
        g.dev = { x: dcx - dw / 2, y: dcy - dh / 2, w: dw, h: dh, u: u };
        dev.style.width = dw.toFixed(1) + "px"; dev.style.height = dh.toFixed(1) + "px";
        dev.style.left = g.dev.x.toFixed(1) + "px"; dev.style.top = g.dev.y.toFixed(1) + "px";
        var toS = function (bx, by) { return [g.dev.x + (bx + 3) * u, g.dev.y + (by + 2) * u]; };
        /* finestra e schermo (locali al dispositivo) */
        scr.style.left = ((SCR.x + 3) * u).toFixed(1) + "px"; scr.style.top = ((SCR.y + 2) * u).toFixed(1) + "px";
        scr.style.width = (SCR.w * u).toFixed(1) + "px"; scr.style.height = (SCR.h * u).toFixed(1) + "px";
        g.ins = [(WIN.y - SCR.y) * u, (SCR.x + SCR.w - WIN.x - WIN.w) * u, (SCR.y + SCR.h - WIN.y - WIN.h) * u, (WIN.x - SCR.x) * u, 8.5 * u];
        split.style.left = ((WIN.x + 3) * u).toFixed(1) + "px"; split.style.width = (WIN.w * u).toFixed(1) + "px";
        split.style.top = ((SPLIT + 2) * u - .5).toFixed(1) + "px";
        var s0 = toS(SCR.x, SCR.y);
        g.scr = { x: s0[0], y: s0[1], w: SCR.w * u, h: SCR.h * u };
        g.scrC = [g.scr.x + g.scr.w / 2, g.scr.y + g.scr.h / 2];
        dev.style.transformOrigin = (g.scrC[0] - g.dev.x).toFixed(1) + "px " + (g.scrC[1] - g.dev.y).toFixed(1) + "px";
        /* il flap: cella della decina delle ore, simmetrica sulla linea di divisione */
        var c3c = slotCentres(C3), cellW = 30, half = SPLIT - WIN.y;
        flap.style.left = ((c3c[1] - cellW / 2 + 3) * u).toFixed(1) + "px"; flap.style.top = ((SPLIT - half + 2) * u).toFixed(1) + "px";
        flap.style.width = (cellW * u).toFixed(1) + "px"; flap.style.height = (2 * half * u).toFixed(1) + "px";
        var gsz = C3.cap * u, gw = gsz * 568 / 709;               // glifo nella cella: cap top a y 39.5
        $$(".cx-flap svg", root).forEach(function (s) {
          s.style.width = gw.toFixed(1) + "px"; s.style.height = gsz.toFixed(1) + "px";
          s.style.left = ((cellW * u - gw) / 2).toFixed(1) + "px";
        });
        flap.style.setProperty("--gt", ((C3.top - (SPLIT - half)) * u).toFixed(1) + "px");
        flap.style.setProperty("--hh", (half * u).toFixed(1) + "px");
        /* display gigante */
        var gx0, gx1, gcy;
        if (!narrow) { gx0 = Math.max(hRight, W * .3); gx1 = W - pad; gcy = H * .5; }
        else { gx0 = bp === "mobile" ? 16 : pad; gx1 = W - gx0; gcy = H * (bp === "mobile" ? .42 : .46); }
        var C = Math.min(.9 * (gx1 - gx0) / 3.87, .30 * H);
        if (narrow && bp === "mobile") gcy = Math.max(gcy, hb + C * 1.1);
        g.C = C;
        var gl0 = (gx0 + gx1) / 2 - 3.87 * C / 2;
        var cxc = slotCentres(CXL);
        g.L3 = { cx: c3c.map(function (c) { return toS(c, 0)[0]; }), top: toS(0, C3.top)[1], cap: C3.cap * u, date: toS(CXL.date, 0)[0] };
        g.LX = { cx: cxc.map(function (c) { return toS(c, 0)[0]; }), top: toS(0, CXL.top)[1], cap: CXL.cap * u, date: toS(CXL.date, 0)[0] };
        g.LG = { cx: cxc.map(function (c) { return gl0 + (c - 26) / 61 * C; }), top: gcy - C / 2, cap: C, date: gl0 + (CXL.date - 26) / 61 * C };
        /* drum a misura gigante (scala ≤ 1) */
        var Wc = C * 568 / 709;
        drums.forEach(function (d, i) {
          if (i < 4) { d.el.style.width = Wc.toFixed(1) + "px"; d.el.style.height = C.toFixed(1) + "px"; }
          else { d.el.style.width = (C * 567 / 709).toFixed(1) + "px"; d.el.style.height = (C * 440 / 709).toFixed(1) + "px"; }
          d.tr = ""; d.g.forEach(function (x) { x.tr = null; });
        });
        digits.style.setProperty("--C", C.toFixed(1) + "px");
        replayBtn.style.left = (gl0 - C * .1).toFixed(1) + "px"; replayBtn.style.top = (gcy - C * .65).toFixed(1) + "px";
        replayBtn.style.width = (3.87 * C + C * .2).toFixed(1) + "px"; replayBtn.style.height = (C * 1.3).toFixed(1) + "px";
        /* modello sotto il dispositivo */
        model.style.left = g.dev.x.toFixed(1) + "px"; model.style.top = (g.dev.y + g.dev.h + Math.max(14, 10 * u)).toFixed(1) + "px";
        /* fotogrammi */
        if (!narrow) {
          var ft = (stb > 0 ? stb : hb) + 26, fw = Math.min(176, (H - ft - 64) / 6 * 180 / 85);
          frames.style.left = pad + "px"; frames.style.top = ft.toFixed(1) + "px"; frames.style.width = Math.max(90, fw).toFixed(1) + "px";
          g.fr = "col";
        } else if (bp !== "mobile") {
          var fwid = Math.min(118, (W - 2 * pad - 40) / 6);
          frames.style.width = (fwid * 6 + 40).toFixed(1) + "px"; frames.style.left = ((W - fwid * 6 - 40) / 2).toFixed(1) + "px";
          frames.style.top = (H - 60 - fwid * 85 / 180 - 8).toFixed(1) + "px";
          g.fr = "strip";
        } else g.fr = "card";
        G = g;
        clkLast = null;
      }

      /* stato dei rulli per un avanzamento p (contenuto, non posizione) */
      function drumsAt(p, liveT) {
        var st = [["1", "1", 0], ["2", "2", 0], ["5", "5", 0], ["8", "8", 0]], dt = null;
        if (p >= .06) st[1] = ["3", "3", 0];
        if (p >= .26) dt = p < .34 ? [null, "24 mon", range(p, .26, .34), true] : ["24 mon", "24 mon", 0];
        if (p >= .46) {
          var t = 0, k;
          for (k = 0; k < 5; k++) if (p < PK[k + 1]) break;
          if (k >= 5) t = 1; else t = TK[k] + (TK[k + 1] - TK[k]) * smooth(range(p, PK[k], PK[k + 1]));
          st[3] = ["8", "9", t];
          if (t >= 1) st[3] = ["9", "9", 0];
        }
        if (p >= .88) {
          var u = range(p, .88, 1), L = liveT || shown, start = [1, 3, 5, 9], ring = [3, 10, 6, 10];
          for (var i = 0; i < 4; i++) {
            var n = (Number(L.dg[i]) - start[i] + ring[i]) % ring[i], s = n * ease(u), fl = Math.floor(s + 1e-6);
            if (fl >= n) st[i] = [L.dg[i], L.dg[i], 0];
            else { var o = (start[i] + fl) % ring[i]; st[i] = [String(o), String((o + 1) % ring[i]), s - fl]; }
          }
          var du = ease(range(u, .3, .8));
          dt = du >= 1 || L.date === "24 mon" ? [L.date, L.date, 0] : (du <= 0 ? ["24 mon", "24 mon", 0] : ["24 mon", L.date, du]);
        }
        return { d: st, date: dt };
      }
      function placeG(gg, w, ch, th, R, isDate) {
        if (Math.abs(th) >= 89.5 || ch == null) { if (gg.vis) { gg.el.style.visibility = "hidden"; gg.vis = false; } return; }
        if (!gg.vis) { gg.el.style.visibility = ""; gg.vis = true; }
        if (gg.ch !== ch) {
          gg.ch = ch;
          if (isDate) gg.el.innerHTML = dateInner(ch); else setPath(gg.path, w, ch);
        }
        var r = th * Math.PI / 180;
        var tr = th === 0 ? "none" : "translateY(" + (R * Math.sin(r)).toFixed(2) + "px) scaleY(" + Math.cos(r).toFixed(4) + ")";
        if (gg.tr !== tr) { gg.tr = tr; gg.el.style.transform = tr; }
      }
      function setDrum(d, o, n, t, isDate) {
        var R = isDate ? .39 * G.C : RR * G.C;
        placeG(d.g[0], d.w, o, SEP * t, R, isDate);
        placeG(d.g[1], d.w, n, -SEP + SEP * t, R, isDate);
      }
      function frameAt(p) { if (p < .40) return -1; var best = 0; PK.forEach(function (a, k) { if (Math.abs(p - a) < Math.abs(p - PK[best])) best = k; }); return p > .9 ? 5 : best; }
      var clkLast = null, lastFrame = -2, lastStep = -1, lastMeter = "";
      function renderClk(p) {
        if (!G) return;
        clkP = p;
        var u = G.dev.u;
        /* -- fasi -- */
        var fl = range(p, .06, .18), a = 0;
        if (p >= .06 && p < .18) a = 180 * eIn3(fl); else if (p >= .18 && p < .20) a = 180 - 6 * Math.sin(Math.PI * range(p, .18, .20)); else if (p >= .20) a = 180;
        var m = ease(range(p, .22, .32)), d = ease(range(p, .34, .46));
        /* dispositivo: entra, poi il tuffo */
        var ds = 1 + .9 * d;
        dev.style.transform = ds !== 1 ? "scale(" + ds.toFixed(4) + ")" : "none";
        dev.style.willChange = d > 0 && d < 1 ? "transform" : "auto";
        dev.style.visibility = d >= 1 ? "hidden" : "";
        bodySvg.style.opacity = (1 - range(p, .34, .42)).toFixed(3);
        scr.style.opacity = (1 - range(d, 0, .7)).toFixed(3);
        var ins = G.ins, k = 1 - m;
        scr.style.clipPath = "inset(" + (ins[0] * k).toFixed(1) + "px " + (ins[1] * k).toFixed(1) + "px " + (ins[2] * k).toFixed(1) + "px " + (ins[3] * k).toFixed(1) + "px round " + (ins[4] * k).toFixed(1) + "px)";
        grad.style.opacity = m.toFixed(3);
        split.style.opacity = (1 - range(p, .20, .24)).toFixed(3);
        /* flap 2 → 3 */
        var flapOn = p >= .06 && p < .20;
        flap.style.visibility = flapOn ? "visible" : "hidden";
        if (flapOn) {
          var sa = Math.sin(a * Math.PI / 180);
          fleaf.style.transform = "rotateX(" + (-a).toFixed(2) + "deg)";
          fShT.style.opacity = a <= 90 ? (.6 * sa).toFixed(3) : "0";
          fShB.style.opacity = a > 90 ? (.6 * sa).toFixed(3) : "0";
          fShBot.style.opacity = a <= 90 ? (.45 * sa).toFixed(3) : "0";
        }
        /* nero: dallo schermo al viewport */
        if (d > 0) {
          var sx = G.scrC[0] - G.scr.w * ds / 2, sy = G.scrC[1] - G.scr.h * ds / 2;
          var t0 = sy * (1 - d), l0 = sx * (1 - d), r0 = (G.W - sx - G.scr.w * ds) * (1 - d), b0 = (G.H - sy - G.scr.h * ds) * (1 - d);
          black.style.clipPath = d < 1 ? "inset(" + t0.toFixed(1) + "px " + r0.toFixed(1) + "px " + b0.toFixed(1) + "px " + l0.toFixed(1) + "px)" : "none";
          black.style.visibility = "visible";
        } else black.style.visibility = "hidden";
        /* cifre: Cifra 3 → Cifra x → gigante */
        var A0, A1, mix;
        if (p < .22) { A0 = G.L3; A1 = G.L3; mix = 0; }
        else if (p < .34) { A0 = G.L3; A1 = G.LX; mix = m; }
        else { A0 = G.LX; A1 = G.LG; mix = d; }
        var top = lerp(A0.top, A1.top, mix), cap = lerp(A0.cap, A1.cap, mix), s = cap / G.C, Wc = G.C * 568 / 709;
        for (var i = 0; i < 4; i++) {
          var cx = lerp(A0.cx[i], A1.cx[i], mix);
          var tr = "translate(" + (cx - Wc * s / 2).toFixed(1) + "px," + top.toFixed(1) + "px) scale(" + s.toFixed(4) + ")";
          if (drums[i].tr !== tr) { drums[i].tr = tr; drums[i].el.style.transform = tr; }
        }
        var dtr = "translate(" + lerp(A0.date, A1.date, mix).toFixed(1) + "px," + (top + .45 * cap).toFixed(1) + "px) scale(" + s.toFixed(4) + ")";
        if (dateD.tr !== dtr) { dateD.tr = dtr; dateD.el.style.transform = dtr; }
        drums[1].el.style.visibility = flapOn ? "hidden" : "";
        /* clip delle cifre allo schermo finché non c'è il nero */
        if (d < 1) {
          var cl = G.scr, kk = 1 - d;
          var sxx = G.scrC[0] - cl.w * ds / 2, syy = G.scrC[1] - cl.h * ds / 2;
          digits.style.clipPath = "inset(" + (syy * kk).toFixed(1) + "px " + ((G.W - sxx - cl.w * ds) * kk).toFixed(1) + "px " + ((G.H - syy - cl.h * ds) * kk).toFixed(1) + "px " + (sxx * kk).toFixed(1) + "px)";
        } else digits.style.clipPath = "none";
        digits.style.setProperty("--fbo", range(d, .7, 1).toFixed(3));
        /* contenuto dei rulli */
        var pv = override ? override.pv : p;
        var S = override && override.state ? override.state : drumsAt(pv);
        for (i = 0; i < 4; i++) setDrum(drums[i], S.d[i][0], S.d[i][1], S.d[i][2], false);
        if (S.date) setDrum(dateD, S.date[3] ? null : S.date[0], S.date[1], S.date[2], true);
        else setDrum(dateD, null, null, 0, true);
        /* testo: #111 → #fff */
        var dk = d < .5, inkC = dk ? "#111" : "#fff";
        head.style.opacity = (dk ? 1 - range(d, .04, .3) : range(d, .68, .94)).toFixed(3);
        head.style.setProperty("--m-ink", inkC);
        head.style.setProperty("--m-soft", d > .5 ? "rgba(255,255,255,.62)" : "rgba(17,17,17,.62)");
        head.style.setProperty("--m-line", d > .5 ? "rgba(255,255,255,.2)" : "rgba(17,17,17,.14)");
        stick.style.setProperty("--hud", d > .5 ? "rgba(255,255,255,.55)" : "rgba(17,17,17,.55)");
        /* modello: cifra 3 → cifra x */
        var mu = range(p, .24, .32), mt = tLin(mu), lh = 16;
        mSpans[0].style.transform = mt > 0 ? "translateY(" + (RR * lh * Math.sin(SEP * mt * Math.PI / 180)).toFixed(2) + "px) scaleY(" + Math.max(0, Math.cos(SEP * mt * Math.PI / 180)).toFixed(3) + ")" : "none";
        mSpans[0].style.opacity = SEP * mt < 89 ? "1" : "0";
        var thi = -SEP + SEP * mt;
        mSpans[1].style.transform = "translateY(" + (RR * lh * Math.sin(thi * Math.PI / 180)).toFixed(2) + "px) scaleY(" + Math.max(0, Math.cos(thi * Math.PI / 180)).toFixed(3) + ")";
        mSpans[1].style.opacity = thi > -89 ? "1" : "0";
        model.style.opacity = (1 - range(p, .34, .40)).toFixed(3);
        sub05.style.opacity = (1 - range(p, .34, .40)).toFixed(3);
        /* fotogrammi */
        var fo = range(p, .40, .46);
        var fEl = G.fr === "card" ? fcard : frames;
        (G.fr === "card" ? frames : fcard).style.visibility = "hidden";
        fEl.style.opacity = fo.toFixed(3);
        fEl.style.visibility = fo > 0 ? "visible" : "hidden";
        fEl.style.transform = fo < 1 ? (G.fr === "col" ? "translateX(" + (-16 * (1 - fo)).toFixed(1) + "px)" : "translateY(" + (12 * (1 - fo)).toFixed(1) + "px)") : "none";
        var fk = hoverK >= 0 ? hoverK : frameAt(override && override.pv != null ? override.pv : p);
        if (fk !== lastFrame) {
          lastFrame = fk;
          frBtns.forEach(function (b, j) { b.classList.toggle("is-on", j === fk); });
          var kk2 = Math.max(0, fk);
          fcImg.src = ctx.asset("frame-" + (kk2 + 1) + ".webp");
          fcCap.textContent = t("fotogramma " + (kk2 + 1) + "/6 · dalla tavola", "frame " + (kk2 + 1) + "/6 · from the plate");
        }
        /* passi, metro, suggerimento */
        var stp = p < .22 ? 0 : (p < .34 ? 1 : (p < .88 ? 2 : 3));
        if (stp !== lastStep) { lastStep = stp; clkSteps.forEach(function (li, j) { li.classList.toggle("is-on", j === stp); }); }
        var mt2 = p < .46 ? ((p >= .06 && a > 90) || p >= .20 ? "13:58" : "12:58") : (p < .88 ? t("fotogramma ", "frame ") + (Math.max(0, frameAt(p)) + 1) + "/6" : t("ora locale", "local time"));
        if (mt2 !== lastMeter) { lastMeter = mt2; clkMeter.textContent = mt2; }
        clkHint.style.opacity = p > .03 ? "0" : "1";
        var atEnd = p >= .999;
        if (replayBtn.hidden === atEnd) replayBtn.hidden = !atEnd;
        if (atEnd && !override && visible && shown.hm + shown.date !== live.hm + live.date) liveRoll();
      }
      var clkItem = ctx.scrub(clkPin, function (p) { if (override && override.kind !== "hover" && p < .999) stopOverride(); renderClk(p); }, { layout: layoutClk });
      ctx.inView(clkPin, function () { visible = true; }, function () { visible = false; stopOverride(); }, { threshold: 0 });

      function stopOverride() { if (ovAnim) ovAnim.stop(); ovAnim = null; override = null; }
      /* ogni minuto: la tua ora (il rullo scorre solo a fine capitolo e quando è visibile) */
      ctx.every(1000, function () {
        var n = nowParts();
        if (n.hm === live.hm && n.date === live.date) return;
        live = n; nowSr.textContent = NOW_LBL + n.hm;
        if (clkP < .88) { shown = live; return; }
        if (clkP >= .999 && visible && !override) liveRoll();
      });
      function liveRoll() {
        var A0 = shown, B = live;
        override = { kind: "live", pv: 1, state: null };
        ovAnim = anim(900, function (tu) {
          var t = tLin(tu), st = { d: [], date: null };
          for (var i = 0; i < 4; i++) st.d.push(A0.dg[i] === B.dg[i] ? [B.dg[i], B.dg[i], 0] : (t >= 1 ? [B.dg[i], B.dg[i], 0] : [A0.dg[i], B.dg[i], t]));
          st.date = A0.date === B.date || t >= 1 ? [B.date, B.date, 0] : [A0.date, B.date, t];
          override.state = st; renderClk(clkP);
        }, function () { shown = B; override = null; ovAnim = null; renderClk(clkP); });
      }
      /* tocca il display: rivedi 58 → 59, poi torna all'ora */
      ctx.on(replayBtn, "click", function () {
        if (override && override.kind === "replay") return;
        stopOverride();
        override = { kind: "replay", pv: .46, state: null };
        ovAnim = anim(2600, function (tu) {
          var ms = tu * 2600;
          override.pv = ms < 1200 ? .46 + .42 * (ms / 1200) : (ms < 1500 ? .88 : .88 + .12 * ((ms - 1500) / 1100));
          renderClk(clkP);
        }, function () { override = null; ovAnim = null; renderClk(clkP); });
      });
      /* fotogrammi: clic = scorri all'ancora; mouse sopra = anteprima */
      function previewTo(k) {
        hoverK = k;
        var from = override && override.pv != null ? override.pv : clkP, to = PK[k];
        if (ovAnim) ovAnim.stop();
        override = { kind: "hover", pv: from, state: null };
        ovAnim = anim(180, function (tu) { override.pv = from + (to - from) * ease(tu); renderClk(clkP); });
      }
      frBtns.forEach(function (b, k) {
        ctx.on(b, "click", function () { hoverK = -1; stopOverride(); scrollToP(clkPin, PK[k] + .002); });
        if (ctx.finePointer) {
          ctx.on(b, "pointerenter", function (e) { if (e.pointerType === "mouse" && clkP >= .40 && clkP < .999) previewTo(k); });
          ctx.on(b, "pointerleave", function (e) { if (e.pointerType === "mouse" && hoverK >= 0) { hoverK = -1; stopOverride(); renderClk(clkP); } });
        }
      });
      ctx.on(frames, "keydown", function (e) {
        if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault(); e.stopPropagation();
        var i = frBtns.indexOf(document.activeElement); if (i < 0) i = 0;
        var n = clamp(i + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1), 0, 5);
        frBtns[n].focus();
      });
      $$(".cx-fcard__b", root).forEach(function (b) {
        ctx.on(b, "click", function () {
          var k = frameAt(clkItem && clkItem.target != null ? clkItem.target : clkP); if (k < 0) k = 0;
          var n = clamp(k + Number(b.getAttribute("data-d")), 0, 5);
          scrollToP(clkPin, PK[n] + .002);
        });
      });
    }
  });
})();
