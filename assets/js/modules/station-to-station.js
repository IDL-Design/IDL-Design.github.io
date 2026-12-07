/* =========================================================================
   Modulo STATION TO STATION — "il movimento lascia tre copie".
   Il titolo della copertina è fatto di tre copie bianche al 50 %, sfalsate 0 / 3 / 7:
   ogni movimento del modulo lascia tre copie con ritardi in quella proporzione (0, 3/7, 1)
   e quando il movimento si ferma tutto torna esattamente sulla sua composizione.
   1 Sovrapposizioni · 2 Il disco (stesso stage fissato) · 3 Da stazione a stazione.
   Dati (vettori ricalcati, geometria): assets/projects/station-to-station/module/data.js,
   generati da tools/modules/station-to-station.py.
   ========================================================================= */
(function () {
  "use strict";
  var $ = function (s, r) { return r.querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call(r.querySelectorAll(s)); };
  var TRACKS = ["STATION TO STATION", "GOLDEN YEARS", "WORD ON A WING", "TVC 15", "STAY", "WILD IS THE WIND"];
  var NAMES = ["Station to Station", "Golden Years", "Word on a Wing", "TVC 15", "Stay", "Wild Is the Wind"];
  var LAG = [0, 3 / 7, 1];                                  // ritardi delle tre copie, proporzione 0 : 3 : 7
  var START = [[-0.34, 0.08, 0.44], [0.30, -0.06, -0.40]];  // ingresso delle copie (larghezze dello stage)
  // tutti i testi del modulo, in italiano e in inglese (t = ctx.t). I titoli dei brani sono quelli stampati: non si traducono.
  function strings(t) {
    var L = {
      title: t("Il titolo Station to station composto da tre copie sovrapposte e trasparenti; sotto, David Bowie",
        "The title Station to station made of three overlapping, transparent copies; below it, David Bowie"),
      disc: t("Il CD con il titolo Station to station e il nome David Bowie", "The CD with the title Station to station and the name David Bowie"),
      back: t("Retro del booklet: fotografia in bianco e nero di una figura di spalle con il braccio alzato",
        "Back of the booklet: black-and-white photograph of a figure seen from behind with one arm raised"),
      book: t("Il booklet: la copertina e, girandolo, il retro con una fotografia in bianco e nero di una figura di spalle con il braccio alzato",
        "The booklet: the cover and, turned over, the back with a black-and-white photograph of a figure seen from behind with one arm raised"),
      // una descrizione per foto: solo ciò che si vede, senza nomi
      photo: [
        t("un volto in bianco e nero attraversato da strisce orizzontali", "a black-and-white face crossed by horizontal stripes"),
        t("un volto in primo piano in bianco e nero, nitido", "a sharp black-and-white close-up of a face"),
        t("un volto capovolto in bianco e nero, con sbavature orizzontali", "an upside-down black-and-white face with horizontal smears"),
        t("una figura sfocata nel fumo, in bianco e nero, con le braccia tese in avanti", "a blurred figure in smoke, in black and white, with arms stretched forward"),
        t("una figura controluce in bianco e nero, sovraesposta", "a backlit, overexposed figure in black and white"),
        t("i gradini mossi di una scala mobile in bianco e nero, con i piedi di una figura", "the motion-blurred steps of an escalator in black and white, with a figure's feet")
      ],
      section: t("Station to Station: il titolo, il disco, il booklet", "Station to Station: the title, the disc, the booklet"),
      h1: t("Sovrapposizioni", "Overlaps"), h2: t("Il disco", "The disc"), h3: t("Da stazione a stazione", "From station to station"),
      lede1: t("<em>Tre copie</em> dello stesso titolo, trasparenti e sfalsate: dove si sovrappongono, la luce si somma.",
        "<em>Three copies</em> of the same title, transparent and offset: where they overlap, the light adds up."),
      lede2: t("Il CD esce dalla custodia: sul fondo resta <em>il cerchio stampato</em> che lo accoglie, e il titolo gira con il disco.",
        "The CD leaves the case: <em>the printed circle</em> that holds it stays on the tray, and the title turns with the disc."),
      lede3: t("Sei brani, <em>sei doppie pagine</em>: il testo a sinistra, a destra una fotografia in bianco e nero.",
        "Six tracks, <em>six spreads</em>: the lyrics on the left, a black-and-white photograph on the right."),
      sub1: t("Scorri e le copie si ricompongono nella copertina; scorri veloce e si separano di nuovo.",
        "Scroll and the copies come back together into the cover; scroll fast and they separate again."),
      sub2: t("Scorri e il disco gira; scegli un brano e il disco si sposta lì.", "Scroll and the disc turns; choose a track and the disc moves there."),
      sub3: t("Scorri per viaggiare tra le pagine; fermati e ogni pagina si ricompone.", "Scroll to travel through the pages; stop and each page comes back together."),
      steps: [t("Tre copie del titolo", "Three copies of the title"), t("Trasparenti, sfalsate", "Transparent, offset"), t("La copertina", "The cover")],
      copies: [t("1 copia", "1 copy"), t("2 copie", "2 copies"), t("3 copie", "3 copies")],
      copy: t("Copia", "Copy"), cover: t("La copertina", "The cover"),
      made: t("Animazione realizzata per questo portfolio a partire dalle tavole del progetto.", "Animation built for this portfolio from the project plates."),
      listH: t("Scaletta · retro della custodia", "Track list · back of the case"), tracks: t("Scaletta", "Track list"),
      printed: t("Titoli come stampati sul retro.", "Titles as printed on the back."),
      originals: t("Doppie pagine originali del booklet.", "Original spreads from the booklet."),
      track: t("Brano", "Track"), nav: t("Le doppie pagine del booklet", "The booklet spreads"),
      goTo: t("Vai a ", "Go to "), goCredits: t("Vai ai crediti", "Go to the credits"),
      hint1: t("Scorri per sovrapporre ↓", "Scroll to overlap ↓"), hint3: t("Scorri per viaggiare ↓", "Scroll to travel ↓"),
      offset: t("Scarto", "Offset"), speed: t("Velocità", "Speed"),
      credits: t("Crediti", "Credits")
    };
    L.spreadAlt = function (i) {
      return i < 6 ? t("Booklet, doppia pagina «" + NAMES[i] + "»: a sinistra il testo del brano, a destra " + L.photo[i],
          "Booklet, “" + NAMES[i] + "” spread: the lyrics on the left, on the right " + L.photo[i])
        : t("Booklet, doppia pagina dei crediti: a sinistra i crediti dei brani, a destra una fotografia in bianco e nero di una scala mobile in un tunnel",
          "Booklet, credits spread: the track credits on the left, on the right a black-and-white photograph of an escalator in a tunnel");
    };
    L.sign = function (i) { return i < 6 ? "0" + (i + 1) + " / 06 · " + TRACKS[i] : L.credits; };
    L.say = function (i) {   // per lo screen reader
      return i < 6 ? t("Doppia pagina " + (i + 1) + " di 6: " + NAMES[i], "Spread " + (i + 1) + " of 6: " + NAMES[i]) : t("Doppia pagina dei crediti", "Credits spread");
    };
    return L;
  }

  /* ---- markup condiviso ---- */
  function lineD(l) { return l.d.join(" "); }
  function copySvg(l, cls) {
    return '<svg class="' + cls + '" viewBox="' + l.vb.join(" ") + '" aria-hidden="true" focusable="false"><path d="' + lineD(l) + '"/></svg>';
  }
  // la copertina com'è: fondo nero, tre copie al 50 % sfalsate 0/3/7, DAVID BOWIE, filo del formato
  function coverSvg(S, cls, frame) {
    var both = '<path d="' + lineD(S.title.l1) + " " + lineD(S.title.l2) + '"/>';
    return '<svg class="' + cls + '" viewBox="0 0 483 479" aria-hidden="true" focusable="false"><rect width="483" height="479" fill="#000"/>' +
      S.offs.map(function (d) { return '<g fill="#fff" fill-opacity=".5" transform="translate(' + d + ' 0)">' + both + "</g>"; }).join("") +
      '<path fill="#fff" d="' + S.david.d + '"/>' +
      (frame ? '<rect x=".5" y=".5" width="482" height="478" fill="none" stroke="rgba(233,233,236,.25)" stroke-width="1" vector-effect="non-scaling-stroke"/>' : "") +
      "</svg>";
  }
  function traySvg(S, extraW) {
    var T = S.tray;
    return '<svg class="st-tray__svg" viewBox="0 0 ' + (T.w + (extraW || 0)) + " " + T.h + '" aria-hidden="true" focusable="false">' +
      '<rect width="' + T.w + '" height="' + T.h + '" fill="#1A171C"/><rect width="' + T.strip + '" height="' + T.h + '" fill="#F6F6F6"/>' +
      '<circle cx="' + T.cx + '" cy="' + T.cy + '" r="' + T.r + '" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1" vector-effect="non-scaling-stroke"/>' +
      '<circle cx="' + T.cx + '" cy="' + T.cy + '" r="' + T.hole + '" fill="#fff"/>';
  }
  function discTitle(S, k) {
    return '<g transform="translate(' + S.disc.t[0] + " " + S.disc.t[1] + ") translate(" + S.offs[k] + ' 0)"><path d="' + lineD(S.title.l1) + " " + lineD(S.title.l2) + '"/></g>';
  }
  function head(ctx, n, title, lede, sub, extra) {
    return '<div class="mod-head st-head st-head--' + n + '"><h3 class="cs-h">' + ctx.H(title) + "</h3>" +
      '<p class="mod-lede st-lede">' + lede + "</p>" + (sub ? '<p class="mod-sub st-sub">' + sub + "</p>" : "") + (extra || "") + "</div>";
  }
  function legend(L) {
    return '<ul class="st-legend" aria-hidden="true"><li><i style="background:#808080"></i>' + L.copies[0] + '</li><li><i style="background:#BFBFBF"></i>' + L.copies[1] +
      '</li><li><i style="background:#DFDFDF"></i>' + L.copies[2] + "</li></ul>";
  }
  function num(i) {   // numero del brano fatto di tre copie, come sul retro della custodia
    var n = "0" + (i + 1);
    return '<span class="st-num" aria-hidden="true"><i>' + n + "</i><i>" + n + "</i><i>" + n + "</i></span>";
  }

  /* ---- versione statica ("riduci animazioni") ---- */
  function htmlStatic(ctx, S, L) {
    var T = S.tray, D = 479, shift = 0.56 * D, cx = T.cx + shift, extra = Math.ceil(cx + D / 2 - T.w);
    var copies = [0, 1, 2].map(function (k) {
      return '<figure class="st-xp__c"><svg viewBox="40 40 290 90" aria-hidden="true" focusable="false"><g fill="#fff" fill-opacity=".5" transform="translate(' + S.offs[k] + ' 0)"><path d="' +
        lineD(S.title.l1) + " " + lineD(S.title.l2) + '"/></g></svg><figcaption>' + L.copy + " " + (k + 1) + "</figcaption></figure>";
    }).join("");
    var disc = '<g transform="translate(' + (cx - D / 2).toFixed(1) + " " + (T.cy - D / 2).toFixed(1) + ')"><image href="' + ctx.asset("disc-base.webp") + '" width="479" height="479"/>' +
      '<g fill="#fff" fill-opacity=".5">' + [0, 1, 2].map(function (k) { return discTitle(S, k); }).join("") + "</g></g>";
    return '<section class="st st--static" aria-label="' + ctx.escA(L.section) + '">' +
      '<div class="st-s st-s1" data-scene>' + head(ctx, 1, L.h1, L.lede1, "", "") +
        '<div class="st-xp"><div class="st-xp__copies">' + copies + '</div><span class="st-xp__eq" aria-hidden="true">=</span>' +
        '<figure class="st-xp__cover" role="img" aria-label="' + ctx.escA(L.title) + '">' + coverSvg(S, "st-xp__svg", true) + "<figcaption>" + L.cover + "</figcaption></figure></div>" + legend(L) + "</div>" +
      '<div class="st-s st-s2" data-scene>' + head(ctx, 2, L.h2, L.lede2, "", "") +
        '<div class="st-row"><img class="st-row__back" src="' + ctx.asset("booklet-back.webp") + '" alt="' + ctx.escA(L.back) + '" width="483" height="480" loading="lazy" decoding="async">' +
        '<div class="st-row__case" role="img" aria-label="' + ctx.escA(L.disc) + '">' + traySvg(S, extra) + disc + "</svg></div>" +
        '<div class="st-row__list"><p class="st-list__h">' + L.listH + '</p><ol class="st-tracks st-tracks--static">' +
          TRACKS.map(function (t, i) { return '<li class="st-tr">' + num(i) + '<span class="st-tr__t">' + t + "</span></li>"; }).join("") +
        '</ol><p class="mod-note st-note">' + L.printed + "</p></div></div></div>" +
      '<div class="st-s st-s3" data-scene>' + head(ctx, 3, L.h3, L.lede3, "", "") +
        '<ol class="st-list3">' + S.spreads.map(function (s, i) {
          return '<li><p class="st-sign">' + ctx.esc(L.sign(i)) + '</p><img src="' + ctx.asset("spread-" + (i + 1) + ".webp") + '" alt="' + ctx.escA(L.spreadAlt(i)) + '" width="1142" height="567" loading="lazy" decoding="async"></li>';
        }).join("") + '</ol><p class="mod-note st-note">' + L.originals + "</p></div>" +
      "</section>";
  }

  IDL.register("station-to-station", {
    deps: ["assets/projects/station-to-station/module/data.js"],

    html: function (ctx) {
      var S = window.STS, esc = ctx.esc, escA = ctx.escA;
      if (!S) return "";
      var L = strings(ctx.t);
      if (ctx.reduce) return htmlStatic(ctx, S, L);
      var t = S.title;
      var copies = [t.l1, t.l2].map(function (l, li) {
        return [0, 1, 2].map(function (k) { return copySvg(l, "st-c st-c--" + li + k); }).join("");
      }).join("");
      var discCopies = [0, 1, 2].map(function (k) {
        return '<svg class="st-disc__t" viewBox="0 0 479 479" aria-hidden="true" focusable="false">' + discTitle(S, k) + "</svg>";
      }).join("");
      var rows = TRACKS.map(function (tr, i) {
        return '<li><button type="button" class="st-tr" data-i="' + i + '" aria-label="' + escA(L.track + " " + (i + 1) + ", " + NAMES[i]) + '"' + (i ? ' tabindex="-1"' : "") + ">" +
          num(i) + '<span class="st-tr__t">' + tr + '</span><span class="st-tr__bar" aria-hidden="true"></span></button></li>';
      }).join("");
      var spreads = S.spreads.map(function (s, i) {
        var src = ctx.asset("spread-" + (i + 1) + ".webp"), lazy = i < 2 ? "" : ' loading="lazy"';
        return '<figure class="st-sp" data-i="' + i + '"><img class="st-sp__img" src="' + src + '" alt="' + escA(L.spreadAlt(i)) + '" width="1142" height="567" decoding="async"' + lazy + ">" +
          '<img class="st-sp__g" src="' + src + '" alt="" aria-hidden="true" decoding="async"' + lazy + '><img class="st-sp__g" src="' + src + '" alt="" aria-hidden="true" decoding="async"' + lazy + "></figure>";
      }).join("");
      var stops = S.spreads.map(function (s, i) {
        return '<button type="button" class="st-stop" data-i="' + i + '" aria-label="' + escA(i < 6 ? L.goTo + NAMES[i] : L.goCredits) + '"' + (i ? ' tabindex="-1"' : "") + "><span>" + (i < 6 ? "0" + (i + 1) : "C") + "</span></button>";
      }).join("");
      return '<section class="st" aria-label="' + escA(L.section) + '">' +
        '<div class="mod-pin st-a" data-scene style="--len:480;--len-m:390"><div class="mod-stick st-stage">' +
          '<i class="st-mask" aria-hidden="true"></i>' +
          '<div class="st-cv"><div class="st-title" role="img" aria-label="' + escA(L.title) + '">' + copies + "</div>" +
            '<svg class="st-db" viewBox="' + S.david.vb.join(" ") + '" aria-hidden="true" focusable="false"><path d="' + S.david.d + '"/></svg></div>' +
          '<i class="st-frame" aria-hidden="true"></i>' +
          head(ctx, 1, L.h1, L.lede1, L.sub1,
            '<ol class="mod-steps st-steps"><li class="is-on">' + L.steps[0] + "</li><li>" + L.steps[1] + "</li><li>" + L.steps[2] + "</li></ol>" + legend(L) +
            '<p class="mod-note st-made">' + L.made + "</p>") +
          '<div class="st-book" role="img" aria-label="' + escA(L.book) + '"><div class="st-book__in">' + coverSvg(S, "st-book__f", true) +
            '<img class="st-book__b" src="' + ctx.asset("booklet-back.webp") + '" alt="" width="483" height="480" decoding="async"></div></div>' +
          '<div class="st-tray">' + traySvg(S) + "</svg></div>" +
          '<div class="st-disc" role="img" aria-label="' + escA(L.disc) + '"><i class="st-disc__sh"></i><div class="st-disc__in">' +
            '<img class="st-disc__base" src="' + ctx.asset("disc-base.webp") + '" alt="" width="479" height="479" decoding="async">' + discCopies + "</div></div>" +
          head(ctx, 2, L.h2, L.lede2, L.sub2, "") +
          '<div class="st-list"><p class="st-list__h">' + L.listH + '</p><ol class="st-tracks" data-keys aria-label="' + escA(L.tracks) + '">' + rows + "</ol>" +
            '<p class="st-tick" aria-hidden="true"></p><p class="mod-note st-note">' + L.printed + "</p></div>" +
          '<span class="mod-hint st-hint" aria-hidden="true">' + L.hint1 + '</span><span class="mod-meter st-meter" aria-hidden="true">' + L.offset + " 000</span>" +
        "</div></div>" +
        '<div class="mod-pin st-b" data-scene style="--len:280;--len-m:230"><div class="mod-stick st-stage st-stage--b">' +
          head(ctx, 3, L.h3, L.lede3, L.sub3, "") +
          '<div class="st-rail"><div class="st-track">' + spreads + "</div></div>" +
          '<p class="st-sign" aria-hidden="true">' + esc(L.sign(0)) + "</p>" +
          '<nav class="st-line" aria-label="' + escA(L.nav) + '" data-keys><i class="st-line__rule" aria-hidden="true"></i><i class="st-line__dot" aria-hidden="true"></i>' + stops + "</nav>" +
          '<img class="st-esc" src="' + ctx.asset("escalator.webp") + '" alt="" aria-hidden="true" width="570" height="566" decoding="async" loading="lazy"><i class="st-black" aria-hidden="true"></i>' +
          '<p class="sr-only st-live" aria-live="polite"></p>' +
          '<span class="mod-hint st-hint3" aria-hidden="true">' + L.hint3 + '</span><span class="mod-meter st-meter3" aria-hidden="true">' + L.speed + " 00</span>" +
        "</div></div>" +
      "</section>";
    },

    init: function (root, ctx) {
      var S = window.STS;
      if (!S || ctx.reduce || root.classList.contains("st--static")) return;
      var L = strings(ctx.t);
      var clamp = ctx.clamp, lerp = ctx.lerp, range = ctx.range, EZ = ctx.ease, sc = ctx.scroller;
      var f2 = function (v) { return (Math.round(v * 100) / 100).toFixed(2); };
      var pad3 = function (n) { return ("000" + Math.min(999, Math.round(n))).slice(-3); };

      /* molla unica per tutti i ritardi: frena come un treno (~6 % di rimbalzo, ~0,35 s) */
      function Spring() { return { x: 0, v: 0, t: 0 }; }
      function step(s, dt) {
        if (s.x === s.t && s.v === 0) return false;
        var n = clamp(Math.round(dt / 16.7), 1, 4);
        for (var i = 0; i < n; i++) { var a = 0.1 * (s.t - s.x) - 0.42 * s.v; s.v += a; s.x += s.v; }
        if (Math.abs(s.t - s.x) < 0.02 && Math.abs(s.v) < 0.02) { s.x = s.t; s.v = 0; }
        return true;
      }
      // salti di scroll (link, tasto Fine, test automatici) non sono "velocità": nessuna scia
      var lastTop = sc.scrollTop, jumpUntil = 0;
      function scrollVel(t) {
        var top = sc.scrollTop, d = top - lastTop; lastTop = top;
        if (Math.abs(d) > 420) jumpUntil = t + 450;
        return t < jumpUntil ? 0 : ctx.velocity();
      }
      function goTo(pin, stick, p) {
        var top = pin.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop + p * (pin.offsetHeight - stick.offsetHeight);
        sc.scrollTo({ top: Math.round(top), behavior: "smooth" });
      }

      /* =================== PIN A: 1 Sovrapposizioni + 2 Il disco =================== */
      var pinA = $(".st-a", root), stA = $(".st-stage", pinA);
      var mask = $(".st-mask", pinA), cv = $(".st-cv", pinA), titleEl = $(".st-title", pinA), dbEl = $(".st-db", pinA), frame = $(".st-frame", pinA);
      var cps = $$(".st-c", pinA), h1 = $(".st-head--1", pinA), h2 = $(".st-head--2", pinA), steps = $$(".st-steps li", pinA);
      var book = $(".st-book", pinA), bookIn = $(".st-book__in", pinA), tray = $(".st-tray", pinA), disc = $(".st-disc", pinA);
      var discSh = $(".st-disc__sh", pinA), discIn = $(".st-disc__in", pinA), discBase = $(".st-disc__base", pinA), discT = $$(".st-disc__t", pinA);
      var list = $(".st-list", pinA), trBtns = $$(".st-tr", pinA), trLis = $$(".st-tracks li", pinA), tick = $(".st-tick", pinA);
      var hint = $(".st-hint", pinA), meter = $(".st-meter", pinA);
      var A = null, pA = 0, pAseen = false;
      var trail = Spring(), lam = Spring(), drag = Spring(), par = { x: 0, t: 0 };
      var theta = 0, thetaPrev = null, active = -1, rowsShown = -1;
      var tv = S.title, TX0 = tv.l1.vb[0], TX1 = tv.l2.vb[0] + tv.l2.vb[2] + S.offs[2], TY0 = tv.l1.vb[1], TY1 = tv.l2.vb[1] + tv.l2.vb[3];
      var TW = TX1 - TX0, TCX = (TX0 + TX1) / 2, TCY = (TY0 + TY1) / 2;

      function layoutA() {
        var r = stA.getBoundingClientRect(); if (!r.width || !r.height) return false;
        var W = r.width, Hs = r.height, bp = ctx.bp(), pad = parseFloat(getComputedStyle(h1).paddingLeft) || 20;
        var g = { W: W, Hs: Hs, bp: bp, pad: pad };
        root.setAttribute("data-bp", bp);
        var cyH, cyE, cxH, E, uH;
        var h1b = h1.offsetTop + h1.offsetHeight, bottom = Hs - 58;
        if (bp === "desktop") {
          uH = Math.min(0.56 * W, 0.64 * W - pad) / TW;
          cxH = 0.66 * W; cyH = 0.52 * Hs; cyE = 0.50 * Hs;
          E = Math.min(0.60 * Hs, 0.42 * W);
          g.startK = 1;
        } else {
          var top = h1b + 20;
          uH = (bp === "tablet" ? Math.min(0.80 * W, W - 2 * pad) : 0.88 * W) / TW;
          E = Math.min(bp === "tablet" ? 0.70 * W : 0.86 * W, bp === "tablet" ? 0.46 * Hs : 0.52 * Hs, bottom - top);
          E = Math.max(E, 160);
          cxH = W / 2;
          cyE = clamp((bp === "tablet" ? 0.58 : 0.60) * Hs, top + E / 2, bottom - E / 2);
          cyH = cyE;
          g.startK = bp === "tablet" ? 0.9 : 1;
        }
        g.uH = uH; g.uE = E / 483;
        g.OH = [cxH - uH * TCX, cyH - uH * TCY];
        g.OE = [cxH - g.uE * 241.5, cyE - g.uE * 239.5];
        // stage della copertina, disegnato alla dimensione massima e solo rimpicciolito
        cv.style.width = (483 * uH) + "px"; cv.style.height = (479 * uH) + "px";
        cps.forEach(function (el, i) {
          var l = i < 3 ? tv.l1 : tv.l2, k = i % 3;
          el.style.left = ((l.vb[0] + S.offs[k]) * uH) + "px"; el.style.top = (l.vb[1] * uH) + "px";
          el.style.width = (l.vb[2] * uH) + "px"; el.style.height = (l.vb[3] * uH) + "px";
        });
        var dv = S.david.vb;
        dbEl.style.left = (dv[0] * uH) + "px"; dbEl.style.top = (dv[1] * uH) + "px"; dbEl.style.width = (dv[2] * uH) + "px"; dbEl.style.height = (dv[3] * uH) + "px";
        frame.style.left = g.OE[0] + "px"; frame.style.top = g.OE[1] + "px"; frame.style.width = (483 * g.uE) + "px"; frame.style.height = (479 * g.uE) + "px";
        // il buio sotto la colonna di testo: pieno fin oltre il testo, poi sfuma (le copie ne emergono)
        var solid = pad + 0.30 * W + 24, mw = solid + 0.07 * W;
        mask.style.width = (bp === "desktop" ? mw : 0) + "px";
        mask.style.setProperty("--st-solid", (solid / mw * 100).toFixed(1) + "%");

        /* -- capitolo 2: libretto, custodia, disco, scaletta -- */
        var h2b = h2.offsetTop + h2.offsetHeight, B, trH, trW, cy, liftX = 0, liftY, bookX, trX, listTop = 0, listH;
        root.classList.remove("st--tick", "st--nosub");
        if (bp === "desktop") {
          B = Math.min(0.44 * Hs, (0.64 * W - pad - 10) / 2.269);
          trH = B * 479 / 483; trW = trH * 613 / 479;
          trX = W - pad - trW; bookX = trX - 10 - B;
          liftY = 0.62;
          cy = clamp(0.58 * Hs, trH / 2 + liftY * trH + 14, Hs - 58 - trH / 2);
          listTop = h2b + 22;
          list.style.left = pad + "px"; list.style.width = (0.30 * W) + "px";
          if (listTop + list.offsetHeight > Hs - 52) { root.classList.add("st--nosub"); h2b = h2.offsetTop + h2.offsetHeight; listTop = h2b + 22; }
        } else {
          list.style.left = pad + "px"; list.style.width = (W - 2 * pad) + "px";
          listH = list.offsetHeight;
          if (bp === "tablet") { B = Math.min(0.36 * W, (W - 2 * pad - 10) / 2.269); liftY = 0.60; }
          else { B = (W - 2 * pad + 4) * 479 / 613 * 483 / 479; liftY = 0.50; liftX = 0.30; }
          var lo, hi, fits = function () {
            trH = B * 479 / 483; trW = trH * 613 / 479;
            lo = h2b + 10 + trH / 2 + liftY * trH; hi = Hs - (bp === "mobile" ? 34 : 52) - listH - 18 - trH / 2;
            return lo <= hi;
          };
          var B0 = B, it = 0;
          while (!fits() && B > 0.86 * B0) B *= 0.96;
          if (!fits() && bp === "mobile") { root.classList.add("st--tick"); listH = list.offsetHeight; B = B0; while (!fits() && B > 0.86 * B0) B *= 0.96; }
          for (; it < 12 && !fits(); it++) B *= 0.94;
          cy = lo <= hi ? clamp((bp === "tablet" ? 0.61 : 0.56) * Hs, lo, hi) : (lo + hi) / 2;
          if (bp === "tablet") { bookX = (W - (2.269 * B + 10)) / 2; trX = bookX + B + 10; }
          else { trX = (W - trW) / 2; bookX = (W - B) / 2; }
          listTop = cy + trH / 2 + 18;
        }
        list.style.top = listTop + "px";
        var D = trH;
        g.book = { x: bookX, y: cy - trH / 2, B: B, sE: 483 * g.uE };
        book.style.width = (483 * g.uE) + "px"; book.style.height = (479 * g.uE) + "px";
        tray.style.left = trX + "px"; tray.style.top = (cy - trH / 2) + "px"; tray.style.width = trW + "px"; tray.style.height = trH + "px";
        var k = trH / 479, dcx = trX + S.tray.cx * k, dcy = cy - trH / 2 + S.tray.cy * k;
        disc.style.width = D + "px"; disc.style.height = D + "px"; disc.style.left = (dcx - D / 2) + "px"; disc.style.top = (dcy - D / 2) + "px";
        g.D = D; g.lift = [liftX * D, -liftY * D]; g.trX = trX;
        A = g;
      }

      function renderA() {
        if (!A) return;
        var g = A, W = g.W, p1 = range(pA, 0, 0.5), p2 = range(pA, 0.5, 1), inCh2 = pA > 0.5;
        theta = 1080 * EZ.inOutSine(range(p2, 0.28, 0.92));
        /* ---- 1 · Sovrapposizioni ---- */
        var e = EZ.inOut(range(p1, 0.74, 0.96)), u = lerp(g.uH, g.uE, e), s = u / g.uH;
        var ox = lerp(g.OH[0], g.OE[0], e), oy = lerp(g.OH[1], g.OE[1], e);
        cv.style.visibility = inCh2 ? "hidden" : "visible";
        frame.style.visibility = inCh2 ? "hidden" : "visible";
        if (!inCh2) {
          cv.style.transform = "translate(" + f2(ox) + "px," + f2(oy) + "px) scale(" + s.toFixed(4) + ")";
          // la parallasse del puntatore vive solo mentre le copie sono sparse: a titolo composto conta solo il movimento
          var lagX = trail.x + par.x * (1 - range(p1, 0.52, 0.64)), off2 = 0;
          for (var i = 0; i < 6; i++) {
            var li = i < 3 ? 0 : 1, kk = i % 3;
            var sk = 1 - EZ.inOut(range(p1, 0.04 + 0.03 * kk, 0.56 + 0.03 * kk));
            var X = START[li][kk] * W * g.startK * sk + lagX * LAG[kk];
            if (i === 2) off2 = X;
            cps[i].style.transform = "translate3d(" + f2(X / s) + "px,0,0)";
          }
          var dbo = range(p1, 0.86, 0.95);
          dbEl.style.opacity = String(dbo);
          dbEl.style.transform = "translateY(" + f2((1 - EZ.out(dbo)) * 6 / s) + "px)";
          var fs = u / g.uE;
          frame.style.transform = "translate(" + f2(ox - g.OE[0]) + "px," + f2(oy - g.OE[1]) + "px) scale(" + fs.toFixed(4) + ")";
          frame.style.opacity = String(range(p1, 0.80, 0.92));
          meter.textContent = L.offset + " " + pad3(Math.abs(off2));
        } else {
          meter.textContent = ("0000" + Math.round(Math.abs(theta + drag.x))).slice(-4) + "°";
        }
        var si = p1 < 0.25 ? 0 : (p1 < 0.62 ? 1 : 2);
        for (var j = 0; j < steps.length; j++) steps[j].classList.toggle("is-on", j === si);
        hint.style.opacity = pA > 0.02 ? "0" : "1";

        /* ---- teste: 1 esce, 2 entra ---- */
        var o1 = 1 - range(p2, 0, 0.06), o2 = range(p2, 0.06, 0.14);
        h1.style.opacity = String(o1); h1.style.transform = "translateY(" + f2(-10 * (1 - o1)) + "px)";
        h1.style.visibility = o1 <= 0 ? "hidden" : "visible";
        mask.style.opacity = String(o1);
        h2.style.opacity = String(o2); h2.style.transform = "translateY(" + f2(10 * (1 - o2)) + "px)";
        h2.style.visibility = o2 <= 0 ? "hidden" : "visible";
        list.style.visibility = p2 < 0.10 ? "hidden" : "visible";

        /* ---- 2 · Il disco ---- */
        var mob = g.bp === "mobile", bk = g.book;
        book.style.visibility = inCh2 ? "visible" : "hidden";
        if (inCh2) {
          var m = EZ.inOut(range(p2, 0, 0.16)), sl = bk.B / bk.sE;
          var bx = lerp(g.OE[0], bk.x, m), by = lerp(g.OE[1], bk.y, m), bs = lerp(1, sl, m);
          if (mob) bx -= 1.1 * W * EZ.inOut(range(p2, 0.12, 0.24));
          book.style.transform = "translate(" + f2(bx) + "px," + f2(by) + "px) scale(" + bs.toFixed(4) + ")";
          bookIn.style.transform = "rotateY(" + (180 * EZ.inOut(range(p2, 0.02, 0.16))).toFixed(2) + "deg)";
          book.style.opacity = mob && p2 > 0.24 ? "0" : "1";
        }
        var tin = mob ? range(p2, 0.14, 0.26) : range(p2, 0.04, 0.20);
        var tx = (mob ? 1.0 : 0.6) * W * (1 - EZ.out(tin));
        tray.style.transform = "translate3d(" + f2(tx) + "px,0,0)";
        tray.style.opacity = String(mob ? range(p2, 0.14, 0.20) : range(p2, 0.04, 0.10));
        tray.style.visibility = inCh2 ? "visible" : "hidden";
        disc.style.visibility = inCh2 ? "visible" : "hidden";
        var lift = EZ.inOut(range(p2, 0.24, 0.38)) * (1 - EZ.inOut(range(p2, 0.92, 1)));
        disc.style.transform = "translate3d(" + f2(tx + g.lift[0] * lift) + "px," + f2(g.lift[1] * lift) + "px,0) scale(" + (1 + 0.05 * lift).toFixed(4) + ")";
        disc.style.opacity = tray.style.opacity;
        discSh.style.opacity = String(0.8 * lift);
        var th = theta + drag.x;
        discBase.style.transform = "rotate(" + th.toFixed(2) + "deg)";
        for (var c = 0; c < 3; c++) discT[c].style.transform = "rotate(" + (th - lam.x * LAG[c]).toFixed(2) + "deg)";
        var ai = Math.min(5, Math.floor(range(p2, 0.30, 0.90) * 6));
        if (ai !== active) {
          active = ai;
          trBtns.forEach(function (b, n) { b.classList.toggle("is-on", n === ai); if (n === ai) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
          tick.textContent = L.sign(ai);
        }
        var bar = $(".st-tr__bar", trBtns[ai]);
        bar.style.transform = "scaleX(" + range(p2, 0.30 + ai * 0.10, 0.40 + ai * 0.10).toFixed(3) + ")";
        var shown = Math.round(range(p2, 0.10, 0.24) * 100);
        if (shown !== rowsShown) {
          rowsShown = shown;
          trLis.forEach(function (l, n) { var o = range(p2, 0.10 + 0.02 * n, 0.14 + 0.02 * n); l.style.opacity = String(o); l.style.transform = "translateY(" + f2(8 * (1 - o)) + "px)"; });
          $(".st-list__h", list).style.opacity = String(range(p2, 0.08, 0.14));
          $(".st-note", list).style.opacity = String(range(p2, 0.20, 0.26));
          tick.style.opacity = String(range(p2, 0.10, 0.16));
        }
      }

      ctx.scrub(pinA, function (p) { pA = p; pAseen = true; renderA(); }, { layout: layoutA });
      ctx.loop(pinA, function (t, dt) {
        if (!A || !pAseen) return;
        var v = scrollVel(t), moving = false, W = A.W;
        // 1 · scia orizzontale guidata dalla velocità di scroll
        trail.t = pA < 0.5 ? clamp(1.6 * v, -0.07 * W, 0.07 * W) : 0;
        moving = step(trail, dt) || moving;
        if (par.x !== par.t) { par.x += (par.t - par.x) * (1 - Math.pow(0.92, dt / 16.7)); if (Math.abs(par.t - par.x) < 0.05) par.x = par.t; moving = true; }
        // 2 · ritardo di rotazione delle copie sul disco
        var th = theta + drag.x;
        if (thetaPrev == null) thetaPrev = th;
        var w = (th - thetaPrev) * 16.7 / Math.max(1, dt); thetaPrev = th;
        if (Math.abs(w) > 90) w = 0;
        lam.t = clamp(2.4 * w, -28, 28);
        moving = step(lam, dt) || moving;
        if (!dragging) moving = step(drag, dt) || moving;
        if (moving) renderA();
      });
      // tocco / clic sul titolo: le copie saltano via e tornano (l'equivalente touch di un colpo di rotella)
      ctx.on(titleEl, "click", function () { if (A && pA < 0.5) trail.v += 0.035 * A.W; });
      if (ctx.finePointer) {
        ctx.on(stA, "pointermove", function (e) {
          if (!A || e.pointerType !== "mouse") return;
          var r = stA.getBoundingClientRect(); par.t = ((e.clientX - r.left) / r.width - 0.5) * 12;
        });
        ctx.on(stA, "pointerleave", function () { par.t = 0; });
      }
      // brani: clic / Invio portano il disco al brano; ↑ ↓ Home Fine muovono il fuoco
      function goTrack(i) { goTo(pinA, stA, 0.5 + 0.5 * (0.30 + (i + 0.5) * 0.10)); }
      trBtns.forEach(function (b, i) {
        ctx.on(b, "click", function () { goTrack(i); });
        ctx.on(b, "keydown", function (e) {
          var n = e.key === "ArrowDown" ? i + 1 : e.key === "ArrowUp" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? 5 : null;
          if (n == null) return;
          e.preventDefault(); e.stopPropagation();
          n = (n + 6) % 6;
          trBtns.forEach(function (x, m) { x.tabIndex = m === n ? 0 : -1; });
          trBtns[n].focus();
        });
      });
      // disco: tocco = brano successivo; trascinamento col mouse = un giro in più che torna indietro
      var dragging = false, dx0 = 0, moved = 0;
      ctx.on(disc, "pointerdown", function (e) {
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        dragging = true; dx0 = e.clientX; moved = 0; drag.v = 0;
        try { disc.setPointerCapture(e.pointerId); } catch (err) { /* nessuna cattura */ }
      });
      ctx.on(disc, "pointermove", function (e) {
        if (!dragging) return;
        var d = e.clientX - dx0; moved = Math.max(moved, Math.abs(d));
        drag.x = drag.t = clamp(d * 0.6, -240, 240); renderA();
      });
      var endDrag = function () { if (!dragging) return; dragging = false; drag.t = 0; };
      ctx.on(disc, "pointerup", endDrag); ctx.on(disc, "pointercancel", endDrag);
      ctx.on(disc, "click", function () {
        if (moved > 4) { moved = 0; return; }
        if (pA <= 0.5) return;
        goTrack(Math.min(5, active + 1 > 5 ? 0 : active + 1));
      });

      /* =================== PIN B: 3 Da stazione a stazione =================== */
      var pinB = $(".st-b", root), stB = $(".st-stage", pinB), h3 = $(".st-head--3", pinB);
      var rail = $(".st-rail", pinB), track = $(".st-track", pinB), sps = $$(".st-sp", pinB), sign = $(".st-sign", pinB);
      var line = $(".st-line", pinB), dot = $(".st-line__dot", pinB), stopsB = $$(".st-stop", pinB);
      var escI = $(".st-esc", pinB), black = $(".st-black", pinB), live = $(".st-live", pinB);
      var hint3 = $(".st-hint3", pinB), meter3 = $(".st-meter3", pinB);
      var ghosts = sps.map(function (f) { return $$(".st-sp__g", f); });
      var Bg = null, pB = 0, pBseen = false, X = 0, Xprev = null, vx = 0, cur = -1;
      var gh = [Spring(), Spring()], ghOn = [], visLo = 0, visHi = 1;

      function layoutB() {
        var r = stB.getBoundingClientRect(); if (!r.width || !r.height) return false;
        var W = r.width, Hs = r.height, bp = ctx.bp(), pad = parseFloat(getComputedStyle(h3).paddingLeft) || 20;
        var h3b = h3.offsetTop + h3.offsetHeight, navTop = Hs - 52 - 40, H3, cy, SW, G, anchor, top, bottom;
        if (bp === "mobile") {
          top = h3b + 16 + 30; bottom = navTop - 16;
          H3 = Math.min(0.40 * Hs, 0.62 * W, bottom - top); G = 40;
        } else {
          top = h3b + 24; bottom = navTop - 18 - 22 - 14;
          H3 = bp === "desktop" ? Math.min(0.46 * Hs, 0.62 * W / 2.014, bottom - top) : Math.min(0.34 * Hs, 0.88 * W / 2.014, bottom - top);
          G = 0.10 * W;
        }
        H3 = Math.max(H3, 120);
        SW = H3 * 1142 / 567;
        cy = clamp((bp === "desktop" ? 0.58 : 0.55) * Hs, top + H3 / 2, Math.max(top + H3 / 2, bottom - H3 / 2));
        anchor = bp === "mobile" ? W / 2 - 0.75 * SW : (W - SW) / 2;
        track.style.top = (cy - H3 / 2) + "px"; track.style.height = H3 + "px";
        sps.forEach(function (f, i) { f.style.width = SW + "px"; f.style.height = H3 + "px"; f.style.left = (i * (SW + G)) + "px"; });
        sign.style.top = (bp === "mobile" ? cy - H3 / 2 - 30 : cy + H3 / 2 + 14) + "px";
        sign.style.left = (bp === "mobile" ? pad : Math.max(pad, (W - SW) / 2)) + "px";
        // la scala mobile: dalla pagina destra dei crediti (a fine corsa) a tutto stage
        var fx = 572 / 1142, fw = 570 / 1142;
        var R0 = { x: anchor + fx * SW, y: cy - H3 / 2, w: fw * SW, h: H3 };
        var cs = Math.max(W / 570, Hs / 566), w1 = 570 * cs, h1_ = 566 * cs;
        var R1 = { x: (W - w1) / 2, y: clamp(Hs / 2 - S.esc_vp[1] * h1_, Hs - h1_, 0), w: w1, h: h1_ };
        escI.style.left = R1.x + "px"; escI.style.top = R1.y + "px"; escI.style.width = R1.w + "px"; escI.style.height = R1.h + "px";
        Bg = { W: W, Hs: Hs, bp: bp, SW: SW, G: G, anchor: anchor, R0: R0, R1: R1, vp: [S.esc_vp[0] * R1.w, S.esc_vp[1] * R1.h] };
        Xprev = null;
      }

      function setStation(n, announce) {
        if (n === cur) return;
        cur = n;
        sign.classList.remove("is-in"); void sign.offsetWidth;
        sign.textContent = L.sign(n); sign.classList.add("is-in");
        stopsB.forEach(function (b, i) { b.classList.toggle("is-on", i === n); if (i === n) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
        if (announce) live.textContent = L.say(n);
      }
      function renderB() {
        if (!Bg) return;
        var g = Bg, W = g.W, p = pB, t = range(p, 0.03, 0.84) * 6, stepW = g.SW + g.G;
        X = g.anchor - t * stepW;
        track.style.transform = "translate3d(" + f2(X) + "px,0,0)";
        setStation(Math.round(t), false);
        dot.style.left = (t / 6 * 100).toFixed(3) + "%";
        // spread visibili: solo loro ricevono le copie fantasma
        visLo = Math.max(0, Math.floor((-X - g.SW) / stepW) + 1); visHi = Math.min(6, Math.floor((W - X) / stepW));
        renderGhosts();
        // finale: la scala mobile riempie lo stage, poi si entra nel tunnel
        var q = EZ.inOut(range(p, 0.86, 0.95)), fade = 1 - range(p, 0.86, 0.91);
        [h3, sign, line].forEach(function (el) { el.style.opacity = String(fade); });
        line.style.visibility = fade <= 0 ? "hidden" : "visible";
        rail.style.opacity = String(p < 0.855 ? 1 : fade);
        hint3.style.opacity = p > 0.02 ? "0" : "1";
        meter3.style.opacity = String(fade);
        if (p >= 0.85) {
          var R0 = g.R0, R1 = g.R1, k0 = R0.w / R1.w, sx = lerp(k0, 1, q);
          var x = lerp(R0.x - R1.x, 0, q), y = lerp(R0.y - R1.y, 0, q);
          var z = 1 + 0.9 * EZ["in"](range(p, 0.92, 1)), vx_ = g.vp[0], vy_ = g.vp[1];
          // prima la corsa verso lo stage (origine 0 0), poi lo zoom attorno al punto di fuga
          escI.style.transform = "translate(" + f2(x) + "px," + f2(y) + "px) scale(" + sx.toFixed(4) + ") translate(" + f2(vx_) + "px," + f2(vy_) + "px) scale(" + z.toFixed(4) + ") translate(" + f2(-vx_) + "px," + f2(-vy_) + "px)";
          escI.style.visibility = "visible";
        } else escI.style.visibility = "hidden";
        black.style.opacity = String(0.62 * EZ["in"](range(p, 0.94, 1)));
      }
      function renderGhosts() {
        var op = 0.5 * clamp(Math.abs(gh[1].x) / 36, 0, 1);
        for (var i = 0; i < sps.length; i++) {
          var on = op > 0.01 && i >= visLo && i <= visHi;
          if (on !== !!ghOn[i]) { ghOn[i] = on; sps[i].classList.toggle("is-ghost", on); }
          if (!on) continue;
          for (var k = 0; k < 2; k++) {
            ghosts[i][k].style.transform = "translate3d(" + f2(gh[k].x) + "px,0,0)";
            ghosts[i][k].style.opacity = String(op);
          }
        }
      }
      ctx.scrub(pinB, function (p) { pB = p; pBseen = true; renderB(); }, { layout: layoutB, smooth: 0.14 });
      ctx.loop(pinB, function (t, dt) {
        if (!Bg || !pBseen) return;
        if (Xprev == null) Xprev = X;
        var v = (X - Xprev) * 16.7 / Math.max(1, dt); Xprev = X;
        if (Math.abs(v) > 0.5 * Bg.W) v = 0;          // salto, non corsa
        vx += (v - vx) * 0.5;
        if (Math.abs(vx) < 0.05) vx = 0;
        var lim = 0.12 * Bg.W, moving = false;
        for (var k = 0; k < 2; k++) { gh[k].t = clamp(-6 * vx * LAG[k + 1], -lim, lim); moving = step(gh[k], dt) || moving; }
        if (moving || vx) renderGhosts();
        meter3.textContent = L.speed + " " + ("00" + Math.min(99, Math.round(Math.abs(vx)))).slice(-2);
      });
      function goStation(i, focus) {
        i = clamp(i, 0, 6);
        goTo(pinB, stB, 0.03 + i * 0.135);
        live.textContent = L.say(i);
        if (focus) { stopsB.forEach(function (b, n) { b.tabIndex = n === i ? 0 : -1; }); stopsB[i].focus({ preventScroll: true }); }
      }
      stopsB.forEach(function (b, i) {
        ctx.on(b, "click", function () { goStation(i, false); stopsB.forEach(function (x, n) { x.tabIndex = n === i ? 0 : -1; }); });
      });
      ctx.on(line, "keydown", function (e) {
        var base = Math.max(0, stopsB.indexOf(document.activeElement)); if (document.activeElement && stopsB.indexOf(document.activeElement) < 0) base = Math.max(cur, 0);
        var n = e.key === "ArrowRight" ? base + 1 : e.key === "ArrowLeft" ? base - 1 : e.key === "Home" ? 0 : e.key === "End" ? 6 : null;
        if (n == null) return;
        e.preventDefault(); e.stopPropagation();
        goStation(n, true);
      });
      // la doppia pagina: clic/tocco = vai lì (o alla successiva se è già al centro); trascinamento orizzontale = stazione vicina
      var sw = null, swiped = false;
      ctx.on(rail, "pointerdown", function (e) { if (e.button > 0) return; sw = { x: e.clientX, y: e.clientY }; swiped = false; });
      ctx.on(rail, "pointerup", function (e) {
        if (!sw) return;
        var dx = e.clientX - sw.x, dy = e.clientY - sw.y; sw = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) { swiped = true; goStation(Math.max(cur, 0) + (dx < 0 ? 1 : -1), false); }
      });
      ctx.on(rail, "pointercancel", function () { sw = null; });
      sps.forEach(function (f, i) {
        ctx.on(f, "click", function () {
          if (swiped) { swiped = false; return; }
          if (pB > 0.85) return;
          goStation(i === cur ? (i + 1) % 7 : i, false);
        });
      });
    }
  });
})();
