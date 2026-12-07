/* =========================================================================
   Modulo SOUNDS2GO — dalla foto del concerto all'app, tocco dopo tocco.
   01 Dal palco all'app  la foto della tavola 01 entra nel telefono e diventa la schermata iniziale
   02 Tocco dopo tocco   le dieci schermate in fila: ogni stato premuto ricostruito dal vivo
   03 Prova l'app        le cinque schermate da toccare
   Misure e vettori: assets/projects/sounds2go/module/data.js (tools/modules/sounds2go.py).
   ========================================================================= */
(function () {
  "use strict";
  var NW = 331, NH = 713, OW = 353, OH = 735;            // schermo nativo e telefono con cornice (px delle tavole)
  // testi in due lingue: t(italiano, inglese). Le etichette stampate nell'app (nomi delle schermate,
  // «Ultime Occasioni», «Scopri», «Biglietto acquistato!»…) restano come nelle tavole anche in inglese.
  function texts(t) {
    var TXT = {
      aria: t("Sounds2Go: dalla foto del concerto all'app, tocco dopo tocco", "Sounds2Go: from the concert photo to the app, tap by tap"),
      h1: t("Dal palco all'app", "From the stage to the app"),
      lede1: t("La foto del concerto diventa la <em>schermata iniziale</em>: la folla entra nel telefono e sopra compare il marchio.",
        "The concert photo becomes the <em>splash screen</em>: the crowd moves into the phone and the logo appears on top."),
      steps1: [t("La foto del concerto", "The concert photo"), t("Lo schermo", "The screen"), t("Il marchio", "The logo")],
      hint1: t("Scorri: la foto diventa l'app ↓", "Scroll: the photo becomes the app ↓"),
      stage1: t("La foto del concerto della tavola 01 si restringe nello schermo del telefono e diventa la schermata iniziale di Sounds2Go, con il marchio e la scritta Powered by IDL Design.",
        "The concert photo from plate 01 shrinks into the phone screen and becomes the Sounds2Go splash screen, with the logo and the words Powered by IDL Design."),
      dip1: t("La foto del concerto della tavola 01 accanto alla schermata iniziale di Sounds2Go, ricavata dalla stessa foto, con il marchio e la scritta Powered by IDL Design.",
        "The concert photo from plate 01 next to the Sounds2Go splash screen, made from the same photo, with the logo and the words Powered by IDL Design."),
      static1: t("Tavola 01 → schermata iniziale", "Plate 01 → splash screen"),
      h2: t("Tocco dopo tocco", "Tap by tap"),
      lede2: t("Ogni tocco ha il suo stato: la foto si avvicina, le etichette diventano <em class=\"sg-v\">viola</em>, l'acquisto si conferma in <em class=\"sg-g\">verde</em>.",
        "Every tap has its own state: the photo zooms in, the labels turn <em class=\"sg-v\">purple</em>, the purchase is confirmed in <em class=\"sg-g\">green</em>."),
      steps2: ["Eventi Top", "Ultime Occasioni", "Eventi Preferiti", "Celine Dion", "Biglietto acquistato!"],
      stage2: t("Le dieci schermate delle tavole 02 e 03 in fila: dopo la schermata iniziale, per ognuna delle quattro schermate dell'app compare lo stato premuto disegnato nelle tavole.",
        "The ten screens from plates 02 and 03 in a row: after the splash screen, each of the app's four screens shows the pressed state drawn on the plates."),
      end2: t("Dieci schermate, cinque passaggi", "Ten screens, five steps"),
      strip2: t("Cinque schermate, ciascuna nello stato dopo il tocco", "Five screens, each in its state after the tap"),
      static2: [["Sounds2Go", t("schermata iniziale", "splash screen")], ["Eventi Top", t("«Ultime Occasioni» viola", "“Ultime Occasioni” in purple")], ["Ultime Occasioni", t("«Scopri»", "“Scopri”")],
                ["Eventi Preferiti", t("foto ravvicinata", "photo zoomed in")], ["Celine Dion", t("«Biglietto acquistato!»", "“Biglietto acquistato!”")]],
      h3: t("Prova l'app", "Try the app"),
      lede3: t("Le schermate delle tavole ricomposte in un'app da toccare: i <em>punti luminosi</em> mostrano gli stati disegnati nelle tavole.",
        "The screens from the plates rebuilt into an app you can tap: the <em>glowing dots</em> show the states drawn on the plates."),
      subFine: t("Passa sopra con il mouse per vedere lo stato, clicca per fissarlo o per cambiare schermata. Funziona anche con la tastiera.",
        "Hover with the mouse to see the state, click to pin it or to change screen. It also works with the keyboard."),
      subTouch: t("Tocca i punti luminosi; le miniature cambiano schermata.", "Tap the glowing dots; the thumbnails change screen."),
      note3: t("Schermate originali delle tavole 02 e 03, ricomposte in un'app navigabile. Transizioni e animazioni degli stati realizzate per questo portfolio a partire dalle tavole del progetto.",
        "Original screens from plates 02 and 03, rebuilt into a navigable app. Transitions and state animations built for this portfolio from the project plates."),
      tabsAria: t("Schermate di Sounds2Go", "Sounds2Go screens"),
      plate1: t("Tavola 01", "Plate 01"),
      screen: t("Schermata ", "Screen "),
      el1: t(" elemento interattivo", " interactive element"),
      elN: t(" elementi interattivi", " interactive elements"),
      tabs: ["Sounds2Go", "Eventi Top", "Ultime Occasioni", "Eventi Preferiti", "Celine Dion"]
    };
    // didascalie del capitolo 2: [da p, testo, testo breve (telefono)]
    TXT.caps = [[0, "Eventi Top"], [.14, t("Tocco sulla card", "Tap on the card")],
      [.22, t("Tocco su «Ultime Occasioni»", "Tap on “Ultime Occasioni”"), t("Tocco: «Ultime Occasioni»", "Tap: “Ultime Occasioni”")],
      [.30, "Ultime Occasioni"], [.40, t("Tocco sulla card · etichette viola", "Tap on the card · purple labels"), t("Etichette viola", "Purple labels")],
      [.44, t("«Scopri»", "“Scopri”")], [.48, "Eventi Preferiti"], [.57, t("Tocco sulla card", "Tap on the card")], [.64, "Celine Dion"],
      [.78, t("«Acquista biglietto» → «Biglietto acquistato!»", "“Acquista biglietto” → “Biglietto acquistato!”"), t("«Biglietto acquistato!»", "“Biglietto acquistato!”")],
      [.92, TXT.end2]];
    return TXT;
  }
  var METER2 = [[0, 2], [.04, 3], [.29, 4], [.38, 5], [.45, 6], [.56, 7], [.62, 8], [.73, 9], [.84, 10]];
  var SLOTS = [["s01", "s02"], ["s03", "s04"], ["s05", "s06"], ["s07", "s08"], ["s09", "s10"]];

  var $ = function (s, r) { return r.querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call(r.querySelectorAll(s)); };
  function st(el, prop, v) {               // scrive uno stile solo se cambia
    if (!el) return;
    var c = el._sg || (el._sg = {});
    if (c[prop] === v) return;
    c[prop] = v; el.style[prop] = v;
  }
  function f2(n) { return (Math.round(n * 100) / 100).toString(); }
  function tr(x, y, s) { return "translate(" + f2(x) + "px," + f2(y) + "px) scale(" + (Math.round(s * 100000) / 100000) + ")"; }
  function op(v) { return String(Math.round(v * 1000) / 1000); }
  function box(b) { return "left:" + b[0] + "px;top:" + b[1] + "px;width:" + (b[2] - b[0]) + "px;height:" + (b[3] - b[1]) + "px"; }
  function pick(list, p) { var r = list[0]; for (var i = 0; i < list.length; i++) if (p >= list[i][0]) r = list[i]; return r; }

  IDL.register("sounds2go", {
    deps: ["assets/projects/sounds2go/module/data.js"],

    html: function (ctx) {
      var D = window.SOUNDS2GO; if (!D) return "";
      var A = ctx.asset, H = ctx.H, esc = ctx.esc, escA = ctx.escA, R = ctx.reduce, t = ctx.t, TXT = texts(t), CAPS = TXT.caps;
      var src = function (id) { return A(id + ".webp"); };
      function win(id, b, r, cls) {
        return '<div class="sg-ov ' + cls + '" style="' + box(b) + ";border-radius:" + r + '"><img src="' + src(id) + '" alt="" decoding="async" style="left:' + (-b[0]) + "px;top:" + (-b[1]) + 'px"></div>';
      }
      function zoomWin(file, c, cls, full) {     // finestra con la foto che si avvicina (origine misurata)
        var b = c.box, w = b[2] - b[0], h = b[3] - b[1];
        var im = full ? '<img src="' + src(file) + '" alt="" decoding="async" style="left:' + (-b[0]) + "px;top:" + (-b[1]) + 'px">'
          : '<img src="' + A(file) + '" alt="" decoding="async" style="left:0;top:0;width:' + w + "px;height:" + h + 'px">';
        return '<div class="sg-ov ' + cls + '" style="' + box(b) + ";border-radius:" + c.r + '"><div class="sg-zm" style="transform-origin:' + c.o[0] + "px " + c.o[1] + 'px">' + im + "</div></div>";
      }
      function logoSvgs() {
        var L = D.logo, vb = 'viewBox="0 0 ' + L.w + " " + L.h + '"', bx = box(L.box);
        return '<svg class="sg-lg sg-lg-g" ' + vb + ' style="' + bx + ";transform-origin:" + L.guitar_c[0] + "px " + L.guitar_c[1] + 'px" aria-hidden="true" focusable="false">' + L.guitar.map(function (d) { return '<path d="' + d + '"/>'; }).join("") + "</svg>" +
          '<svg class="sg-lg sg-lg-w" ' + vb + ' style="' + bx + '" aria-hidden="true" focusable="false"><path d="' + L.word + '"/></svg>' +
          '<svg class="sg-lg sg-lg-o" ' + vb + ' style="' + bx + ';transform-origin:205px 25px" aria-hidden="true" focusable="false"><path d="' + L.go + '"/></svg>';
      }
      function iconSvg() {
        var I = D.icon;
        return '<svg class="sg-icon" viewBox="0 0 ' + I.w + " " + I.h + '" style="' + box(I.box) + '" aria-hidden="true" focusable="false">' + I.paths.map(function (d) { return '<path d="' + d + '"/>'; }).join("") + "</svg>";
      }
      function splashUI() {                       // la schermata iniziale ricostruita (sfumatura, marchio, icona, pillola)
        return '<div class="sg-grad" style="background:' + D.splash.overlay + '"></div>' + logoSvgs() + iconSvg() +
          '<img class="sg-pill" src="' + A("pill_powered.webp") + '" alt="" style="' + box(D.pill.box) + '">';
      }
      function check() {
        var c = D.check, b = D.boxes.cta, pb = D.boxes.check_patch;
        var pts = c.map(function (q) { return (q[0] - b[0]) + "," + (q[1] - b[1]); }).join(" ");
        return '<span class="sg-patch" style="left:' + (pb[0] - b[0]) + "px;top:" + (pb[1] - b[1]) + "px;width:" + (pb[2] - pb[0]) + "px;height:" + (pb[3] - pb[1]) + 'px"></span>' +
          '<svg class="sg-chk" viewBox="0 0 ' + (b[2] - b[0]) + " " + (b[3] - b[1]) + '" aria-hidden="true" focusable="false"><polyline points="' + pts + '"/></svg>';
      }
      // livelli di stato di ogni schermata (le stesse finestre servono al capitolo 2 e al 3)
      function layers(i) {
        var C = D.cards, B = D.boxes;
        if (i === 1) return zoomWin("card_elodie.webp", C.elodie, "sg-zA") + win("s04", C.elodie.box, C.elodie.r, "sg-zB") +
          win("s03", B.pill_elodie, "12px", "sg-l0") + win("s04", B.pill_elodie, "12px", "sg-l1") +
          win("s03", B.chip_ultime, "999px", "sg-k0") + win("s04", B.chip_ultime, "999px", "sg-k1");
        if (i === 2) return zoomWin("card_lenny.webp", C.lenny, "sg-zA") + win("s06", C.lenny.box, C.lenny.r, "sg-zB") +
          '<img class="sg-fx" src="' + A("concerti.webp") + '" alt="" style="' + box(B.concerti_fx) + '">' +
          B.pills_lenny.map(function (b) { return win("s05", b, "12px", "sg-l0") + win("s06", b, "12px", "sg-l1"); }).join("") +
          win("s06", B.scopri, "12px", "sg-sc");
        if (i === 3) return zoomWin("s07", C.celine, "sg-zA", true) + win("s08", C.celine.box, C.celine.r, "sg-zB");
        if (i === 4) return '<div class="sg-ov sg-cta" style="' + box(B.cta) + ';border-radius:14px"><img src="' + src("s10") + '" alt="" decoding="async" style="left:' + (-B.cta[0]) + "px;top:" + (-B.cta[1]) + 'px">' + check() + "</div>";
        return "";
      }
      function phone(i, extra, cls) {
        var s = SLOTS[i];
        return '<div class="sg-ph ' + (cls || "") + '" data-i="' + i + '"><div class="sg-scr">' +
          '<img class="sg-b" src="' + src(s[0]) + '" alt="" decoding="async">' + layers(i) +
          '<img class="sg-a" src="' + src(s[1]) + '" alt="" decoding="async">' + (extra || "") +
          '</div><span class="sg-notch" aria-hidden="true"></span></div>';
      }
      var touch = '<span class="sg-touch" aria-hidden="true"><i></i></span>';
      var head1 = '<div class="mod-head sg-head sg-head1"><h3 class="cs-h">' + H(TXT.h1) + "</h3>" +
        '<p class="mod-lede">' + TXT.lede1 + "</p>" +
        '<ol class="mod-steps sg-steps">' + TXT.steps1.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ol></div>";
      var head2 = '<div class="mod-head sg-head sg-head2"><h3 class="cs-h">' + H(TXT.h2) + "</h3>" +
        '<p class="mod-lede">' + TXT.lede2 + "</p>" +
        '<ol class="mod-steps sg-steps sg-steps2">' + TXT.steps2.map(function (t) { return "<li><span>" + esc(t) + '<i class="sg-ul"></i></span></li>'; }).join("") + "</ol></div>";

      var c1, c2;
      if (R) {
        c1 = '<div class="sg-c1 sg-static" data-scene>' + head1.replace("sg-steps\"", "sg-steps sg-all\"") +
          '<figure class="sg-dip" role="img" aria-label="' + escA(TXT.dip1) + '">' +
            '<div class="sg-dip__photo"><img src="' + A("photo_stage.webp") + '" alt=""><img src="' + A("photo_crowd.webp") + '" alt=""></div>' +
            '<span class="sg-dip__arrow mono" aria-hidden="true">→</span>' +
            '<div class="sg-dip__phone"><div class="sg-ph"><div class="sg-scr"><img class="sg-b" src="' + src("s02") + '" alt=""></div><span class="sg-notch"></span></div></div>' +
            '<figcaption class="sg-dip__cap mono">' + esc(TXT.static1) + "</figcaption></figure></div>";
        c2 = '<div class="sg-c2 sg-static" data-scene>' + head2.replace("sg-steps sg-steps2\"", "sg-steps sg-steps2 sg-all\"") +
          '<div class="sg-strip" tabindex="0" data-keys role="group" aria-label="' + escA(TXT.strip2) + '">' +
          SLOTS.map(function (s, i) {
            return '<figure class="sg-strip__it"><div class="sg-strip__fit"><div class="sg-ph"><div class="sg-scr"><img class="sg-b" src="' + src(s[1]) + '" alt=""></div><span class="sg-notch"></span></div></div>' +
              '<figcaption class="mono"><b>' + esc(TXT.static2[i][0]) + "</b><span>" + esc(TXT.static2[i][1]) + "</span></figcaption></figure>";
          }).join("") + "</div></div>";
      } else {
        c1 = '<div class="mod-pin sg-c1" data-scene style="--len:300;--len-m:240"><div class="mod-stick sg-st sg-st1">' +
          '<div class="sg-vis" role="img" aria-label="' + escA(TXT.stage1) + '">' +
            '<div class="sg-navy"></div><div class="sg-amb" style="background-image:url(' + A("photo_ambient.webp") + ')"></div><div class="sg-glow"></div>' +
                        '<div class="sg-win sg-back"><img class="sg-photo sg-pst" src="' + A("photo_stage.webp") + '" alt=""><img class="sg-photo sg-pbl" src="' + A("photo_bloom.webp") + '" alt=""></div>' +
            '<div class="sg-beams">' + D.photo.lights.map(function (l, i) { return '<i class="sg-beam" data-i="' + i + '" style="--c:' + l.rgb.join(",") + '"></i>'; }).join("") + "</div>" +
            '<div class="sg-bezel"></div>' +
            '<div class="sg-win sg-front"><img class="sg-photo sg-pcr" src="' + A("photo_crowd.webp") + '" alt=""></div>' +
            '<div class="sg-scrim"></div>' +
            '<div class="sg-ui">' + splashUI() + '<img class="sg-s02" src="' + src("s02") + '" alt=""></div>' +
            '<div class="sg-bz2"><span class="sg-notch"></span></div>' +
          "</div>" + head1 +
          '<span class="mod-hint" aria-hidden="true">' + esc(TXT.hint1) + '</span><span class="mod-meter" aria-hidden="true">' + esc(TXT.plate1) + '</span>' +
          "</div></div>";
        c2 = '<div class="mod-pin sg-c2" data-scene style="--len:320;--len-m:260"><div class="mod-stick sg-st sg-st2">' +
          '<div class="sg-glow2"></div>' + head2 +
          '<div class="sg-row" role="img" aria-label="' + escA(TXT.stage2) + '">' + SLOTS.map(function (s, i) { return phone(i, i ? touch : ""); }).join("") + "</div>" +
          '<p class="sg-cap mono" aria-live="polite">' + esc(CAPS[0][1]) + "</p>" +
          '<span class="mod-meter" aria-hidden="true">' + esc(TXT.screen) + '02/10</span>' +
          "</div></div>";
      }
      // capitolo 3: l'app da toccare
      var HS = D.boxes, CD = D.cards;
      // in inglese le etichette dell'app restano in italiano, con la traduzione tra parentesi per chi usa un lettore di schermo
      var navTop = t("Filtro «Eventi top»: apri Eventi Top", "“Eventi top” (top events) filter: open Eventi Top");
      var navUlt = t("Filtro «Ultime Occasioni»: apri Ultime Occasioni", "“Ultime Occasioni” (last chances) filter: open Ultime Occasioni");
      var spots = [
        [{ k: "splash", b: [0, 0, NW, NH], ring: [165, 142], label: t("Riproduci il passaggio tra le due schermate iniziali (ricostruito)", "Replay the transition between the two splash screens (reconstructed)") }],
        [{ k: "card", b: CD.elodie.box, label: t("Prima card di «Eventi Top»: mostra lo stato premuto", "First card in “Eventi Top”: show the pressed state"), toggle: 1 },
         { k: "nav", to: 2, b: HS.chip_ultime, label: navUlt, chip: 1 }],
        [{ k: "card", b: CD.lenny.box, label: t("Card Concerti: mostra lo stato premuto", "“Concerti” (concerts) card: show the pressed state"), toggle: 1 },
         { k: "scopri", b: HS.scopri, label: t("Primo riquadro della sezione «Questo Weekend»: mostra «Scopri»", "First tile in the “Questo Weekend” (this weekend) section: show “Scopri” (discover)"), toggle: 1 },
         { k: "nav", to: 1, b: HS.chip_top, label: navTop }],
        [{ k: "card", b: HS.celine_card, to: 4, label: t("Card Celine Dion: vai alla schermata Celine Dion", "Celine Dion card: go to the Celine Dion screen") },
         { k: "nav", to: 1, b: HS.chip_top, label: navTop },
         { k: "nav", to: 2, b: HS.chip_ultime, label: navUlt }],
        [{ k: "cta", b: HS.cta, label: t("Acquista biglietto", "“Acquista biglietto” (buy ticket)"), toggle: 1 },
         { k: "nav", to: 1, b: HS.chip_top, label: navTop },
         { k: "nav", to: 2, b: HS.chip_ultime, label: navUlt }]
      ];
      var panes = SLOTS.map(function (s, i) {
        var inner = i === 0
          ? '<div class="sg-sp"><div class="sg-spz"><img src="' + A("photo_stage.webp") + '" alt=""><img src="' + A("photo_crowd.webp") + '" alt=""></div>' + splashUI() + "</div>" +
            '<img class="sg-a sg-s02b" src="' + src("s02") + '" alt="" decoding="async">'
          : '<img class="sg-b" src="' + src(s[0]) + '" alt="" decoding="async">' + layers(i) + '<img class="sg-a" src="' + src(s[1]) + '" alt="" decoding="async">';
        var hs = spots[i].map(function (h, j) {
          var b = h.b, ring = h.ring || [(b[2] - b[0]) / 2, (b[3] - b[1]) / 2];
          if (h.ring) ring = [h.ring[0] - b[0], h.ring[1] - b[1]];
          return '<button type="button" class="sg-hs sg-hs--' + h.k + '" data-k="' + h.k + '"' + (h.to != null ? ' data-to="' + h.to + '"' : "") +
            (h.toggle ? ' aria-pressed="false"' : "") + (h.chip ? ' data-chip="1"' : "") + ' style="' + box(b) + ";--d:" + (j * 0.8) + 's" aria-label="' + escA(h.label) + '">' +
            '<span class="sg-ring" style="left:' + ring[0] + "px;top:" + ring[1] + 'px"></span></button>';
        }).join("");
        return '<div class="sg-pane" data-i="' + i + '" id="sgPane' + i + '" role="tabpanel" aria-labelledby="sgTab' + i + '"' + (i ? ' hidden' : "") + ">" + inner + hs + "</div>";
      }).join("");
      var c3 = '<div class="mod-free sg-c3" data-scene><div class="sg-c3g">' +
        '<div class="mod-head sg-head3"><h3 class="cs-h">' + H(TXT.h3) + "</h3>" +
          '<p class="mod-lede">' + TXT.lede3 + "</p>" +
          '<p class="mod-sub">' + esc(ctx.finePointer ? TXT.subFine : TXT.subTouch) + "</p></div>" +
        '<div class="sg-tabs" role="tablist" aria-label="' + escA(TXT.tabsAria) + '" data-keys>' + TXT.tabs.map(function (t, i) {
          return '<button type="button" role="tab" id="sgTab' + i + '" aria-controls="sgPane' + i + '" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : "") + ' data-i="' + i + '">' +
            '<span class="sg-th"><img src="' + src(i ? SLOTS[i][0] : "s02") + '" alt="" decoding="async"></span><span class="sg-tl mono"><b>' + ctx.pad2(i + 1) + "</b> " + esc(t) + "</span></button>";
        }).join("") + "</div>" +
        '<div class="sg-app"><div class="sg-fit"><div class="sg-ph sg-ph3"><div class="sg-scr sg-scr3">' + panes + '</div><span class="sg-notch" aria-hidden="true"></span></div></div>' +
          '<p class="sg-status mono" aria-live="polite"></p></div>' +
        '</div><p class="mod-note sg-note">' + esc(TXT.note3) + "</p></div>";
      return '<section class="sg' + (R ? " sg--static" : "") + '" aria-label="' + escA(TXT.aria) + '">' + c1 + c2 + c3 + "</section>";
    },

    init: function (root, ctx) {
      var D = window.SOUNDS2GO, E = ctx.ease, range = ctx.range, lerp = ctx.lerp, clamp = ctx.clamp, R = ctx.reduce;
      var TXT = texts(ctx.t), CAPS = TXT.caps;
      var inOut = E.inOut, outQ = E.outQuart, outB = E.outBack, outC = E.out, sine = E.inOutSine;
      var C = D.cards, B = D.boxes;

      /* -- stati premuti (condivisi fra capitolo 2 e 3): set(v) con v 0 → 1 -- */
      function bindStates(scope, i) {
        var q = function (s) { return $(s, scope); }, qa = function (s) { return $$(s, scope); };
        var o = {};
        if (i === 1) {
          var zA = q(".sg-zA .sg-zm"), zB = q(".sg-zB"), l1 = q(".sg-l1"), k0 = q(".sg-k0"), k1 = q(".sg-k1");
          o.card = function (z) {
            st(zA, "transform", "scale(" + (1 + (C.elodie.s - 1) * outQ(range(z, 0, .86))).toFixed(4) + ")");
            st(l1, "opacity", op(range(z, .29, 1))); st(zB, "opacity", op(range(z, .43, 1)));
          };
          o.chip = function (c) {
            var s = "scale(" + (1 - .04 * Math.sin(Math.PI * c)).toFixed(4) + ")";
            st(k0, "transform", s); st(k1, "transform", s); st(k1, "opacity", op(range(c, .35, 1)));
          };
        } else if (i === 2) {
          var zA2 = q(".sg-zA .sg-zm"), zB2 = q(".sg-zB"), pl = qa(".sg-l1"), sc = q(".sg-sc");
          o.card = function (z) {
            st(zA2, "transform", "scale(" + (1 + (C.lenny.s - 1) * outQ(range(z, 0, .8))).toFixed(4) + ")");
            pl.forEach(function (el, j) { st(el, "opacity", op(range(z, .2 + .2 * j, .6 + .2 * j))); });
            st(zB2, "opacity", op(range(z, .7, 1)));
          };
          o.scopri = function (s) {
            st(sc, "transform", "scale(" + (.9 + .1 * outB(s)).toFixed(4) + ")"); st(sc, "opacity", op(clamp(s * 1.6, 0, 1)));
          };
        } else if (i === 3) {
          var zA3 = q(".sg-zA .sg-zm"), zB3 = q(".sg-zB");
          o.card = function (z) {
            st(zA3, "transform", "scale(" + (1 + (C.celine.s - 1) * outQ(range(z, 0, .85))).toFixed(4) + ")");
            st(zB3, "opacity", op(range(z, .7, 1)));
          };
        } else if (i === 4) {
          var cta = q(".sg-cta"), pl4 = q(".sg-chk polyline"), patch = q(".sg-patch");
          var b = B.cta, w = b[2] - b[0], h = b[3] - b[1], len = 0, pts = D.check;
          for (var k = 1; k < pts.length; k++) len += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
          len = Math.ceil(len) + 1;
          pl4.style.strokeDasharray = len;
          o.origin = [D.touch.cta[0] - b[0], D.touch.cta[1] - b[1]];
          o.cta = function (g, chk) {
            var ox = o.origin[0], oy = o.origin[1];
            var Rm = Math.max(Math.hypot(ox, oy), Math.hypot(w - ox, oy), Math.hypot(ox, h - oy), Math.hypot(w - ox, h - oy)) + 1;
            st(cta, "clipPath", "circle(" + f2(Rm * outC(g)) + "px at " + f2(ox) + "px " + f2(oy) + "px)");
            st(cta, "opacity", g > 0 ? "1" : "0");
            st(patch, "opacity", g > .5 ? "1" : "0");
            st(pl4, "strokeDashoffset", f2(len * (1 - outC(chk))));
          };
        }
        return o;
      }

      /* -- due colonne sopra 860 px, telefono fino a 560 px (misurati sul contenitore del caso) -- */
      function classify() {
        var w = ctx.scroller.clientWidth || root.clientWidth;
        root.classList.toggle("sg--two", w > 860); root.classList.toggle("sg--mob", w <= 560);
      }
      classify();
      ctx.on(window, "resize", classify);

      /* -- geometria condivisa: dove riposa il telefono ("home") -- */
      var pins = $$(".mod-pin", root);
      var c1 = $(".sg-c1", root), c2 = $(".sg-c2", root);
      var G = null;
      function measure() {
        var stick = c1 && $(".mod-stick", c1);
        if (!stick) return false;
        var W = stick.clientWidth, Hs = stick.clientHeight;
        if (!W || !Hs) return false;
        classify();
        var g = { W: W, H: Hs, two: root.classList.contains("sg--two"), mob: root.classList.contains("sg--mob"), pad: clamp(W * 0.05, 20, 72) };
        if (g.two) {
          g.cx = (0.44 * W + W - g.pad) / 2; g.cy = Hs / 2;
          g.ks = Math.min(0.8 * Hs, NH) / NH;
        } else {
          var h1 = $(".sg-head1", root), h2 = $(".sg-head2", root);
          var hb = function (el) { return el ? el.offsetTop + el.offsetHeight : 0; };
          g.C = Math.max(hb(h1), hb(h2)) + 20;
          g.ks = Math.min(0.98 * (Hs - g.C - 60), NH) / NH;
          g.cx = W / 2; g.cy = g.C + (Hs - g.C - 44) / 2;
        }
        g.ks = Math.min(1, g.ks);
        G = g; return true;
      }
      function placePhone(el, x, y, s) { st(el, "transform", tr(x - OW / 2 * s, y - OH / 2 * s, s)); }

      if (!R && c1) {
        /* ================= 01 Dal palco all'app ================= */
        var P = D.photo, PW = P.w, PH = P.h, SP = D.splash;
        var vis = $(".sg-vis", c1), navy = $(".sg-navy", c1), amb = $(".sg-amb", c1), glow = $(".sg-glow", c1);
        var back = $(".sg-back", c1), front = $(".sg-front", c1), pst = $(".sg-pst", c1), pbl = $(".sg-pbl", c1), pcr = $(".sg-pcr", c1);
        var beams = $$(".sg-beam", c1), bezel = $(".sg-bezel", c1), bz2 = $(".sg-bz2", c1), scrim = $(".sg-scrim", c1), ui = $(".sg-ui", c1);
        var grad = $(".sg-grad", ui), lgG = $(".sg-lg-g", ui), lgW = $(".sg-lg-w", ui), lgO = $(".sg-lg-o", ui), icon = $(".sg-icon", ui), pill = $(".sg-pill", ui), s02 = $(".sg-s02", ui);
        var head1 = $(".sg-head1", c1), steps1 = $$(".sg-steps li", c1), hint1 = $(".mod-hint", c1), meter1 = $(".mod-meter", c1);
        var bloomOp = .45, G1 = null;
        var layout1 = function () {
          if (!measure()) return false;
          var g = G, k0, S0;
          if (g.two) { k0 = g.H / PH; S0 = [g.cx, g.H / 2]; }
          else { k0 = Math.max(g.W / PW, g.H / PH); S0 = [g.W / 2, 0.6 * g.H]; }
          var k1 = g.ks / SP.s01.k, k2 = g.ks / SP.s02.k;
          G1 = { k0: k0, k1: k1, k2: k2, S0: S0 };
          st(glow, "transform", "translate(" + f2(g.cx) + "px," + f2(g.cy) + "px) scale(" + f2(g.ks) + ")");
          placePhone(bz2, g.cx, g.cy, g.ks);
          st(ui, "transform", tr(g.cx - NW / 2 * g.ks, g.cy - NH / 2 * g.ks, g.ks));
        };
        var setC1 = function (p, info) {
          if (!G1) return;
          var g = G, k, F, S;
          var e = sine(range(p, 0, .62));
          if (p < .66) {
            k = G1.k0 * Math.pow(G1.k1 / G1.k0, e);
            F = [lerp(P.focus[0], SP.s01.c[0], e), lerp(P.focus[1], SP.s01.c[1], e)];
            S = [lerp(G1.S0[0], g.cx, e), lerp(G1.S0[1], g.cy, e)];
          } else {
            var e2 = inOut(range(p, .66, .86));
            k = G1.k1 * Math.pow(G1.k2 / G1.k1, e2);
            F = [lerp(SP.s01.c[0], SP.s02.c[0], e2), lerp(SP.s01.c[1], SP.s02.c[1], e2)];
            S = [g.cx, g.cy];
          }
          var L = S[0] - F[0] * k, T = S[1] - F[1] * k, cam = tr(L, T, k);
          st(pst, "transform", cam); st(pbl, "transform", cam);
          var c = outC(range(p, 0, .42)), s = 1.08 - .08 * c, ty = 41.7 * (1 - c);
          st(pcr, "transform", tr(L + k * 347 * (1 - s), T + k * (PH * (1 - s) + ty), k * s));
          // la finestra si chiude sullo schermo
          var a = [Math.max(0, L), Math.max(0, T), Math.min(g.W, L + PW * k), Math.min(g.H, T + PH * k)];
          var hw = NW / 2 * g.ks, hh = NH / 2 * g.ks, sb = [g.cx - hw, g.cy - hh, g.cx + hw, g.cy + hh];
          var w = inOut(range(p, .34, .62));
          var r = [lerp(a[0], sb[0], w), lerp(a[1], sb[1], w), lerp(a[2], sb[2], w), lerp(a[3], sb[3], w)];
          var rad = 38 * g.ks * w;
          var clip = "inset(" + f2(r[1]) + "px " + f2(g.W - r[2]) + "px " + f2(g.H - r[3]) + "px " + f2(r[0]) + "px round " + f2(rad) + "px)";
          st(back, "clipPath", w > 0 ? clip : "none");     // finché la finestra è aperta, la foto finisce da sola sui suoi bordi
          st(front, "clipPath", clip);
          // cornice del telefono: cresce attorno allo schermo, la folla ne copre il bordo basso
          var bo = range(p, .30, .50), bs = 1.18 - .18 * outQ(range(p, .30, .58));
          placePhone(bezel, g.cx, g.cy, g.ks * bs); st(bezel, "opacity", op(bo));
          st(bz2, "opacity", op(bo));
          st(amb, "opacity", op(.9 - .65 * w));
          st(scrim, "opacity", op(1 - range(p, .56, .62)));
          st(navy, "opacity", op(range(p, .55, .90)));
          st(glow, "opacity", op(range(p, .70, 1)));
          // luci: fasci e bagliore seguono lo scroll (più forte quando si scorre veloce)
          var vs = Math.min(1, Math.abs(info.v || 0) / 45);
          var bt = (.45 + .4 * vs) * (1 - range(p, .48, .62));
          bloomOp += clamp(bt - bloomOp, -.08, .08);
          st(pbl, "opacity", op(bloomOp));
          var sw = sine(range(p, 0, .45)), bf = (1 - range(p, .40, .55)) * (1 + .5 * vs) * (g.mob ? .6 : 1);
          beams.forEach(function (el, i) {
            var l = P.lights[i];
            if (i === 2 && !g.two) { st(el, "opacity", "0"); return; }
            var ang = l.a0 + (l.a1 - l.a0) * sw;
            st(el, "transform", "translate(" + f2(L + k * l.at[0] - 130) + "px," + f2(T + k * l.at[1]) + "px) scale(" + (Math.round(k * 1e4) / 1e4) + ") rotate(" + ang.toFixed(2) + "deg)");
            st(el, "opacity", op(Math.min(1, l.peak * bf)));
          });
          // la schermata iniziale: sfumatura, marchio, icona, pillola
          st(grad, "opacity", op(range(p, .60, .66)));
          var gq = range(p, .70, .80), gb = outB(gq);
          st(lgG, "transform", "translateX(" + f2(-10 * (1 - gb)) + "px) rotate(" + f2(-35 * (1 - gb)) + "deg)"); st(lgG, "opacity", op(gq));
          var wq = outQ(range(p, .72, .84));
          st(lgW, "clipPath", "inset(0 " + f2((1 - wq) * 100) + "% 0 0)"); st(lgW, "opacity", wq > 0 ? "1" : "0");
          var oq = range(p, .80, .86);
          st(lgO, "transform", "scale(" + (.6 + .4 * outB(oq)).toFixed(4) + ")"); st(lgO, "opacity", op(oq));
          st(icon, "opacity", op(oq));
          var pq = outC(range(p, .82, .88));
          st(pill, "transform", "translateY(" + f2(12 * (1 - pq)) + "px)"); st(pill, "opacity", op(pq));
          st(s02, "opacity", op(range(p, .90, .98)));
          var si = p < .30 ? 0 : (p < .66 ? 1 : 2);
          steps1.forEach(function (li, i) { li.classList.toggle("is-on", i === si); });
          var mt = p < .45 ? TXT.plate1 : (p < .80 ? TXT.screen + "01/10" : TXT.screen + "02/10");
          if (meter1.textContent !== mt) meter1.textContent = mt;
          var hintOn = p <= .04;
          st(hint1, "opacity", hintOn ? "1" : "0");
          st(meter1, "opacity", g.mob && hintOn ? "0" : "1");
        };
        ctx.scrub(c1, setC1, { layout: layout1, velocity: true });

        /* ================= 02 Tocco dopo tocco ================= */
        var row = $(".sg-row", c2), phones = $$(".sg-ph", row), cap = $(".sg-cap", c2), meter2 = $(".mod-meter", c2);
        var head2 = $(".sg-head2", c2), steps2 = $$(".sg-steps2 li", c2), uls = $$(".sg-ul", c2), glow2 = $(".sg-glow2", c2);
        var S2 = phones.map(function (ph, i) {
          var scr = $(".sg-scr", ph);
          return { el: ph, aft: $(".sg-a", scr), touch: $(".sg-touch", scr), rip: $(".sg-touch i", scr), set: bindStates(scr, i) };
        });
        var G2 = null, capKey = "";
        var layout2 = function () {
          if (!measure()) return false;
          var g = G, n = 5, se, gap, xs = [], yE;
          if (g.two) { gap = 36; se = Math.min(.6, (g.W - 2 * g.pad - 4 * gap) / (n * OW)); yE = g.H / 2 - 18; }
          else if (!g.mob) { gap = 14; se = Math.min(.42, (g.W - 2 * g.pad - 4 * gap) / (n * OW)); yE = g.cy; }
          else { gap = 10; se = .55 * g.ks; yE = g.cy; }
          for (var i = 0; i < n; i++) {
            if (g.mob) xs.push(g.W - g.pad - OW / 2 * se - (4 - i) * (OW * se + gap));
            else xs.push(g.W / 2 + (i - 2) * (OW * se + gap));
          }
          G2 = { pitch: 1.18 * OW * g.ks, se: se, xs: xs, yE: yE };
          st(glow2, "transform", "translate(" + f2(g.cx) + "px," + f2(g.cy) + "px) scale(" + f2(g.ks) + ")");
        };
        var SLIDES = [[0, .08], [.30, .38], [.48, .56], [.64, .73]];
        var STEP2 = [0, .30, .48, .64, .78, 1.0001];
        function bez(a, c, b, t) { var m = 1 - t; return [m * m * a[0] + 2 * m * t * c[0] + t * t * b[0], m * m * a[1] + 2 * m * t * c[1] + t * t * b[1]]; }
        function setTouch(s, pos, a, press, rip) {
          var sc = (.6 + .4 * Math.min(1, a * 1.4)) * (1 - .18 * Math.sin(Math.PI * press));
          st(s.touch, "transform", tr(pos[0] - 22, pos[1] - 22, sc)); st(s.touch, "opacity", op(a));
          st(s.rip, "transform", "scale(" + (1 + 1.4 * rip).toFixed(3) + ")"); st(s.rip, "opacity", op(rip > 0 && rip < 1 ? .6 * (1 - rip) : 0));
        }
        var T = D.touch;
        var setC2 = function (p) {
          if (!G2) return;
          var g = G, r = 0;
          SLIDES.forEach(function (sl) { r += inOut(range(p, sl[0], sl[1])); });
          var ee = inOut(range(p, .925, .985));
          S2.forEach(function (s, i) {
            var d = Math.abs(i - r), x = g.cx + (i - r) * G2.pitch, sc = g.ks * (1 - .2 * Math.min(1, d)), o;
            if (i < r && g.two) o = 1 - range(d, 0, .6);   // le schermate passate escono prima di arrivare sotto il titolo
            else o = d > 1.6 ? 0 : 1 - .65 * Math.min(1, d);
            if (ee > 0) { x = lerp(x, G2.xs[i], ee); sc = lerp(sc, G2.se, ee); o = lerp(o, 1, ee); }
            var y = lerp(g.cy, G2.yE, ee);
            placePhone(s.el, x, y, sc); st(s.el, "opacity", op(o));
            st(s.el, "visibility", o < .005 ? "hidden" : "visible");
          });
          // stati premuti, guidati dallo scroll
          var s1 = S2[1].set, s2 = S2[2].set, s3 = S2[3].set, s4 = S2[4].set;
          s1.card(range(p, .14, .21)); s1.chip(range(p, .28, .30));
          s2.card(range(p, .40, .45)); s2.scopri(range(p, .46, .48));
          s3.card(range(p, .57, .63));
          s4.cta(range(p, .78, .86), range(p, .84, .88));
          st(S2[0].aft, "opacity", "1");
          st(S2[1].aft, "opacity", p >= .30 ? "1" : "0");
          st(S2[2].aft, "opacity", p >= .48 ? "1" : "0");
          st(S2[3].aft, "opacity", p >= .63 ? "1" : "0");
          st(S2[4].aft, "opacity", p >= .88 ? "1" : "0");
          // il dito
          var pos, a;
          a = range(p, .08, .14) * (1 - range(p, .30, .32));
          pos = p < .22 ? T.elodie : (p < .28 ? bez(T.elodie, [262, 290], T.chip_ultime, inOut(range(p, .22, .28))) : T.chip_ultime);
          setTouch(S2[1], pos, a, p < .25 ? range(p, .14, .18) : range(p, .28, .30), p < .25 ? range(p, .14, .20) : range(p, .28, .31));
          a = range(p, .37, .40) * (1 - range(p, .48, .50));
          pos = p < .44 ? T.lenny : bez(T.lenny, [150, 520], T.scopri, inOut(range(p, .44, .46)));
          setTouch(S2[2], pos, a, p < .455 ? range(p, .40, .43) : range(p, .46, .475), p < .455 ? range(p, .40, .45) : range(p, .46, .49));
          a = range(p, .555, .57) * (1 - range(p, .63, .65));
          setTouch(S2[3], T.celine, a, range(p, .57, .60), range(p, .57, .62));
          a = range(p, .73, .75) * (1 - range(p, .88, .92));
          pos = bez([165.5, 560], [200, 640], T.cta, inOut(range(p, .73, .78)));
          setTouch(S2[4], pos, a, range(p, .78, .81), range(p, .78, .84));
          // titolo, passi, didascalia, contatore
          if (g.two) {
            var hf = 1 - range(p, .90, .935);
            st(head2, "opacity", op(hf)); st(head2, "visibility", hf < .005 ? "hidden" : "visible");
          } else { st(head2, "opacity", "1"); st(head2, "visibility", "visible"); }
          var si = 0; for (var k = 0; k < 5; k++) if (p >= STEP2[k]) si = k;
          steps2.forEach(function (li, i) { li.classList.toggle("is-on", i === si); });
          uls.forEach(function (u, i) { st(u, "transform", "scaleX(" + (i === si ? range(p, STEP2[i], STEP2[i + 1]).toFixed(3) : (i < si ? "0" : "0")) + ")"); });
          var c = pick(CAPS, p), num = pick(METER2, p)[1], txt;
          if (g.mob) txt = p >= .92 ? c[1] : ctx.pad2(num) + "/10 · " + (c[2] || c[1]);
          else txt = g.two && g.W < 1300 ? (c[2] || c[1]) : c[1];
          if (txt !== capKey) { capKey = txt; cap.textContent = txt; }
          var mt = TXT.screen + ctx.pad2(num) + "/10";
          if (meter2.textContent !== mt) meter2.textContent = mt;
          var capY = lerp(g.cy + OH / 2 * g.ks + 16, G2.yE + OH / 2 * G2.se + 16, ee);
          capY = Math.min(capY, g.H - 40);
          var capX = g.two ? lerp(g.cx, g.W / 2, ee) : g.W / 2;
          st(cap, "transform", "translate(" + f2(capX) + "px," + f2(capY) + "px) translateX(-50%)");
        };
        ctx.scrub(c2, setC2, { layout: layout2, smooth: .12 });
      }

      /* ================= 03 Prova l'app ================= */
      var c3 = $(".sg-c3", root), fit = $(".sg-fit", c3), ph3 = $(".sg-ph3", c3), panes = $$(".sg-pane", c3);
      var tabs = $$(".sg-tabs [role=tab]", c3), status = $(".sg-status", c3);
      var cur = 0, busy = false, ks3 = 1, anims = [], raf3 = 0, timers = [];
      function later(ms, fn) { var id = ctx.after(ms, fn); timers.push(id); return id; }
      function step3(t) {
        raf3 = 0;
        anims = anims.filter(function (a) {
          var k = a.dur ? Math.min(1, (t - a.t0) / a.dur) : 1;
          a.s.v = a.from + (a.to - a.from) * k; a.s.fn(a.s.v);
          return k < 1;
        });
        if (anims.length) raf3 = requestAnimationFrame(step3);
      }
      function animate(s, to, dur) {
        anims = anims.filter(function (a) { return a.s !== s; });
        if (R || !dur) { s.v = to; s.fn(to); return; }
        var d = Math.abs(to - s.v) * dur; if (d < 1) { s.v = to; s.fn(to); return; }
        anims.push({ s: s, from: s.v, to: to, t0: performance.now(), dur: d });
        if (!raf3) raf3 = requestAnimationFrame(step3);
      }
      ctx.onCleanup(function () { cancelAnimationFrame(raf3); anims = []; });
      var PS = panes.map(function (pane, i) {
        var set = bindStates(pane, i), o = { pane: pane, set: set, hs: $$(".sg-hs", pane), states: {} };
        if (set.card) o.states.card = { v: 0, pin: 0, fn: set.card };
        if (set.chip) o.states.chip = { v: 0, pin: 0, fn: set.chip };
        if (set.scopri) o.states.scopri = { v: 0, pin: 0, fn: set.scopri };
        if (set.cta) o.states.cta = { v: 0, pin: 0, fn: function (v) { set.cta(range(v, 0, .7), range(v, .6, 1)); } };
        return o;
      });
      PS.forEach(function (o) { Object.keys(o.states).forEach(function (k) { o.states[k].fn(0); }); });
      var DUR = { card: 620, chip: 180, scopri: 380, cta: 760 };
      function layout3() {
        var W = c3.clientWidth, vh = ctx.scroller.clientHeight - 58;
        var pad = clamp(W * .05, 20, 72);
        if (W > 860) ks3 = Math.min(.8 * vh, NH) / NH;
        else if (W > 560) ks3 = Math.min(1, (W - 2 * pad) / OW, (vh - 120) / OH);
        else ks3 = Math.min(.8, (W - 2 * pad) / OW);
        ks3 = Math.max(.4, Math.min(1, ks3));
        fit.style.width = (OW * ks3) + "px"; fit.style.height = (OH * ks3) + "px";
        ph3.style.transform = "scale(" + ks3.toFixed(4) + ")"; ph3.style.setProperty("--ks", ks3.toFixed(4));
        $$(".sg-hs", c3).forEach(function (b) {
          var w = parseFloat(b.style.width), h = parseFloat(b.style.height), need = 44 / ks3;
          b.style.setProperty("--ex", Math.max(0, (need - w) / 2).toFixed(1) + "px");
          b.style.setProperty("--ey", Math.max(0, (need - h) / 2).toFixed(1) + "px");
        });
      }
      function announce() {
        var n = PS[cur].hs.length;
        status.textContent = TXT.tabs[cur] + " — " + n + (n === 1 ? TXT.el1 : TXT.elN);
      }
      function resetPane(i) {
        var o = PS[i];
        Object.keys(o.states).forEach(function (k) { var s = o.states[k]; s.pin = 0; animate(s, 0, 0); });
        o.hs.forEach(function (b) { if (b.hasAttribute("aria-pressed")) b.setAttribute("aria-pressed", "false"); });
        if (i === 0) PS[0].pane.classList.remove("sg-play");
      }
      function go(n, focusTab) {
        if (n === cur || busy) { if (focusTab) tabs[n].focus(); return; }
        var from = PS[cur].pane, to = PS[n].pane, dir = n > cur ? 1 : -1, old = cur;
        cur = n;
        tabs.forEach(function (t, i) { t.setAttribute("aria-selected", String(i === n)); t.tabIndex = i === n ? 0 : -1; });
        if (focusTab) tabs[n].focus();
        to.hidden = false;
        if (R) { from.hidden = true; resetPane(old); announce(); return; }
        busy = true;
        to.style.transition = "none"; to.style.transform = "translateX(" + (dir * 100) + "%)";
        void to.offsetWidth;
        to.style.transition = ""; from.style.transition = "";
        to.style.transform = "translateX(0)"; from.style.transform = "translateX(" + (-dir * 100) + "%)";
        later(380, function () { from.hidden = true; from.style.transform = ""; busy = false; resetPane(old); });
        announce();
      }
      tabs.forEach(function (t, i) {
        ctx.on(t, "click", function () { go(i); });
        ctx.on(t, "keydown", function (e) {
          var k = e.key, n = -1;
          if (k === "ArrowRight" || k === "ArrowDown") n = (i + 1) % tabs.length;
          else if (k === "ArrowLeft" || k === "ArrowUp") n = (i - 1 + tabs.length) % tabs.length;
          else if (k === "Home") n = 0; else if (k === "End") n = tabs.length - 1;
          if (n < 0) return;
          e.preventDefault(); e.stopPropagation(); go(n, true);
        });
      });
      // punti interattivi
      PS.forEach(function (o, i) {
        o.hs.forEach(function (b) {
          var k = b.getAttribute("data-k"), to = b.getAttribute("data-to"), s = o.states[k === "nav" ? "chip" : k];
          if (k === "nav" && !b.hasAttribute("data-chip")) s = null;
          var used = function () { b.classList.add("sg-used"); };
          if (s) {
            ctx.on(b, "pointerenter", function (e) { if (e.pointerType === "mouse" && !busy) animate(s, 1, DUR[k === "nav" ? "chip" : k]); });
            ctx.on(b, "pointerleave", function (e) { if (e.pointerType === "mouse") animate(s, s.pin, DUR[k === "nav" ? "chip" : k]); });
          }
          ctx.on(b, "click", function (e) {
            if (busy) return;
            used();
            if (k === "splash") {
              var pn = o.pane;
              pn.classList.remove("sg-play"); void pn.offsetWidth;
              if (!R) pn.classList.add("sg-play");
              return;
            }
            if (k === "cta") {
              var pts = o.set, bb = B.cta;
              if (s.pin === 0 && e.clientX && e.detail) {   // il verde parte dal punto toccato
                var r = b.getBoundingClientRect();
                pts.origin = [clamp((e.clientX - r.left) / ks3, 0, bb[2] - bb[0]), clamp((e.clientY - r.top) / ks3, 0, bb[3] - bb[1])];
              } else if (s.pin === 0) pts.origin = [D.touch.cta[0] - bb[0], D.touch.cta[1] - bb[1]];
              s.pin = s.pin ? 0 : 1; b.setAttribute("aria-pressed", String(!!s.pin));
              animate(s, s.pin, s.pin ? DUR.cta : 0);
              return;
            }
            if (b.hasAttribute("aria-pressed")) {
              s.pin = s.pin ? 0 : 1; b.setAttribute("aria-pressed", String(!!s.pin));
              animate(s, s.pin, DUR[k]); return;
            }
            // navigazione: prima lo stato premuto, poi la schermata
            var target = +to;
            if (s) animate(s, 1, DUR[k === "nav" ? "chip" : k]);
            b.classList.add("sg-press");
            later(R ? 0 : (e.pointerType === "mouse" || !e.detail ? 200 : 350), function () { b.classList.remove("sg-press"); go(target); });
          });
        });
      });
      // splash: alla fine dell'animazione resta la schermata 02 (pixel esatti)
      var spz = $(".sg-spz", c3);
      if (spz) {
        var a1 = 1 / D.splash.s01.k, a2 = 1 / D.splash.s02.k, c01 = D.splash.s01.c, c02 = D.splash.s02.c;
        spz.style.setProperty("--z1", tr(NW / 2 - c01[0] * a1, NH / 2 - c01[1] * a1, a1));
        spz.style.setProperty("--z2", tr(NW / 2 - c02[0] * a2, NH / 2 - c02[1] * a2, a2));
      }
      layout3();                    // la regione live si riempie solo al primo cambio di schermata
      ctx.on(window, "resize", function () { classify(); layout3(); });
      ctx.onCleanup(function () { timers.forEach(clearTimeout); });
    }
  });
})();
