/* =========================================================================
   Modulo KYKLOS — il marchio nasce dalla k, le otto fibre in orbita,
   il sito ricostruito dalle schermate originali.
   Dati (vettori e schermate): assets/projects/kyklos/module/kyklos.js,
   generati da tools/behance_extract.py kyklos.
   ========================================================================= */
(function () {
  "use strict";
  var TABS = [{ key: "home", label: "Home" }, { key: "shop", label: "Shop" }, { key: "su-di-noi", label: "Su di noi" }, { key: "storie", label: "Storie" }];
  var $ = function (s, r) { return r.querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call(r.querySelectorAll(s)); };
  function paths(ps) { return ps.map(function (d) { return '<path d="' + d + '"/>'; }).join(""); }
  var FIBRE_EN = { "Rosa": "rose", "Arancia": "orange", "Lana": "wool", "Cotone": "cotton", "Latte": "milk", "Banana": "banana", "Soia": "soy", "Bambù": "bamboo" };
  function fibreName(ctx, n) { return ctx.lang === "en" ? (FIBRE_EN[n] || n.toLowerCase()) : n.toLowerCase(); }

  IDL.register("kyklos", {
    deps: ["assets/projects/kyklos/module/kyklos.js"],

    html: function (ctx) {
      var KY = window.KYKLOS, H = ctx.H, esc = ctx.esc, escA = ctx.escA, t = ctx.t;
      if (!KY) return "";
      var mk = KY.mark;
      var blades = [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<g class="ky-blade" data-i="' + i + '">' + paths(KY.blade.paths) + "</g>"; }).join("");
      var icons = KY.icons.map(function (ic, i) {
        return '<button class="ky-fibre" type="button" data-i="' + i + '" style="--pastel:' + ic.pastel + '" aria-label="' + escA(t("Fibra di " + fibreName(ctx, ic.name), "Fibre: " + fibreName(ctx, ic.name))) + '" aria-pressed="false">' +
          '<span class="ky-fibre__rot"><span class="ky-fibre__in"><svg viewBox="0 0 ' + ic.w + " " + ic.h + '" aria-hidden="true" focusable="false">' + paths(ic.paths) + "</svg></span></span></button>";
      }).join("");
      return '<section class="ky" aria-label="' + escA(t("Kyklos: il marchio, le fibre e il sito", "Kyklos: the mark, the fibres and the website")) + '">' +
        '<div class="ky-birth" id="kyBirth" data-scene><div class="ky-birth__stick">' +
          '<div class="ky-head">' +
            '<h3 class="cs-h">' + H(t("Il marchio", "The mark")) + "</h3>" +
            '<p class="ky-lede">' + t("Una <em>k</em> che gira su sé stessa: la sua gamba, ripetuta otto volte, diventa un continuum.", "A <em>k</em> turning on itself: its leg, repeated eight times, becomes a continuum.") + '</p>' +
            '<ol class="ky-steps mono">' + t('<li>La lettera k</li><li>La gamba ruota × 8</li><li>Il marchio</li>', '<li>The letter k</li><li>The leg turns × 8</li><li>The mark</li>') + '</ol>' +
          "</div>" +
          '<div class="ky-stage"><div class="ky-lockup">' +
            '<svg class="ky-svg" viewBox="0 0 ' + mk.w + " " + mk.h + '" role="img" aria-label="' + escA(t("Costruzione del marchio Kyklos: dalla lettera k a otto pale in rotazione", "Construction of the Kyklos mark: from the letter k to eight rotating blades")) + '">' +
              '<g class="ky-k">' + paths(KY.k.grey) + '</g><g class="ky-blades">' + blades + '</g><g class="ky-mark">' + paths(mk.paths) + "</g>" +
            "</svg>" +
            '<svg class="ky-word" viewBox="0 0 ' + KY.wordmark.w + " " + KY.wordmark.h + '" aria-hidden="true" focusable="false">' + paths(KY.wordmark.paths) + "</svg>" +
          "</div></div>" +
          '<span class="ky-scrollhint mono" aria-hidden="true">' + t("Scorri per costruire il marchio ↓", "Scroll to build the mark ↓") + '</span>' +
          '<span class="ky-meter mono" aria-hidden="true">000°</span>' +
        "</div></div>" +
        '<div class="ky-fibres" data-scene>' +
          '<div class="ky-head"><h3 class="cs-h">' + H(t("Otto fibre, un ciclo", "Eight fibres, one cycle")) + "</h3>" +
            '<p class="ky-lede">' + t("Materiali di scarto che diventano <em>otto fibre tessili</em>, ognuna con la sua icona.", "Waste materials that become <em>eight textile fibres</em>, each with its own icon.") + '</p>' +
            '<p class="ky-sub">' + t("Passa sulle icone, oppure selezionale con la tastiera.", "Hover over the icons, or select them with the keyboard.") + '</p></div>' +
          '<div class="ky-orbit" id="kyOrbit" data-keys><div class="ky-orbit__ring" aria-hidden="true"></div>' +
            '<div class="ky-orbit__track">' + icons + "</div>" +
            '<div class="ky-orbit__core"><svg class="ky-core-mark" viewBox="0 0 ' + mk.w + " " + mk.h + '" aria-hidden="true" focusable="false">' + paths(mk.paths) + "</svg>" +
            '<p class="ky-core-label" aria-live="polite"><span class="mono">' + t("Fibra di", "Fibre") + '</span><b id="kyFibreName">' + esc(fibreName(ctx, KY.icons[0].name)) + "</b></p></div>" +
          "</div>" +
        "</div>" +
        '<div class="ky-live" id="kyLive" data-scene data-keys>' +
          '<div class="ky-head"><h3 class="cs-h">' + H(t("Il sito, dal vivo", "The website, live")) + "</h3>" +
            '<p class="ky-lede">' + t("Le schermate del progetto ricomposte in un sito che si <em>scorre</em> davvero.", "The project's screens reassembled into a website you can really <em>scroll</em>.") + '</p>' +
            '<p class="ky-sub">' + t("Scorri dentro lo schermo, passa sul banner della home, cambia pagina: il telefono segue la stessa pagina.", "Scroll inside the screen, hover over the home banner, change page: the phone follows the same page.") + '</p></div>' +
          '<div class="ky-tabs" role="tablist" aria-label="' + escA(t("Pagine del sito Kyklos", "Pages of the Kyklos website")) + '">' +
            TABS.map(function (t, i) {
              return '<button type="button" role="tab" id="kyTab-' + t.key + '" aria-selected="' + (i === 0) + '" aria-controls="kyScreen" data-tab="' + t.key + '"' + (i === 0 ? "" : ' tabindex="-1"') + ">" + esc(t.label) + "</button>";
            }).join("") +
          "</div>" +
          '<div class="ky-devices">' +
            '<div class="ky-laptop"><div class="ky-laptop__lid">' +
              '<div class="ky-laptop__bar" aria-hidden="true"><i></i><i></i><i></i><span class="ky-url mono" id="kyUrl">kyklos · Home</span><span class="ky-livedot mono" id="kyLiveDot">Auto</span></div>' +
              '<div class="ky-laptop__screen" id="kyScreen" role="tabpanel" tabindex="0" aria-labelledby="kyTab-home"><div class="ky-site" id="kySite"></div></div>' +
            '</div><div class="ky-laptop__base" aria-hidden="true"></div></div>' +
            '<div class="ky-phone"><div class="ky-phone__screen" id="kyPhone" role="img" aria-label="' + escA(t("Sito Kyklos, versione mobile: tocca per la schermata successiva", "Kyklos website, mobile version: tap for the next screen")) + '"></div>' +
            '<span class="ky-phone__count mono" id="kyPhoneCount" aria-hidden="true"></span></div>' +
          "</div>" +
          '<p class="ky-note mono">' + t("Schermate originali del progetto di tesi, ricomposte in pagine navigabili.", "Original screens from the thesis project, reassembled into browsable pages.") + '</p>' +
        "</div>" +
      "</section>";
    },

    init: function (root, ctx) {
      var KY = window.KYKLOS, mk = KY.mark, clamp = ctx.clamp, ease = ctx.ease.inOut, pad2 = ctx.pad2, reduce = ctx.reduce;

      /* -- il marchio nasce dalla k, guidato dallo scroll -- */
      var blades = $$(".ky-blade", root), kGrey = $(".ky-k", root), markG = $(".ky-mark", root), bladesG = $(".ky-blades", root);
      var word = $(".ky-word", root), svg = $(".ky-svg", root), steps = $$(".ky-steps li", root);
      var meter = $(".ky-meter", root), hint = $(".ky-scrollhint", root), birth = $("#kyBirth", root);
      var stage = $(".ky-stage", root), lockup = $(".ky-lockup", root);
      var Lk = KY.lockup, mw = mk.w, mh = mk.h, ww = KY.wordmark.w, wh = KY.wordmark.h;
      var minX = Math.min(Lk.mark_cx - mw / 2, 0), maxX = Math.max(Lk.mark_cx + mw / 2, ww);
      var minY = Math.min(Lk.mark_cy - mh / 2, 0), maxY = Math.max(Lk.mark_cy + mh / 2, wh);
      var LW = maxX - minX, LH = maxY - minY, geo = { dx: 0, dy: 0, S: 1 };
      function layout() {
        var r = stage.getBoundingClientRect(); if (!r.width || !r.height) return false;
        var cs = getComputedStyle(stage), w = r.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        var u = Math.min(w * 0.94 / LW, r.height * 0.42 / LH);
        lockup.style.width = (LW * u) + "px"; lockup.style.height = (LH * u) + "px";
        word.style.left = (-minX * u) + "px"; word.style.top = (-minY * u) + "px"; word.style.width = (ww * u) + "px";
        var mx = (Lk.mark_cx - mw / 2 - minX) * u, my = (Lk.mark_cy - mh / 2 - minY) * u;
        svg.style.left = mx + "px"; svg.style.top = my + "px"; svg.style.width = (mw * u) + "px";
        var M = Math.min(r.height * 0.66, w * 0.62);
        geo = { dx: LW * u / 2 - (mx + mw * u / 2), dy: LH * u / 2 - (my + mh * u / 2), S: M / (mw * u) };
      }
      var GREY = [189, 189, 189], MAROON = [122, 31, 24];
      function setBirth(p) {
        var fadeK = clamp((p - .10) / .16, 0, 1);
        var spread = clamp((p - .26) / .44, 0, 1);
        var colour = clamp((p - .66) / .14, 0, 1);
        var fin = clamp((p - .80) / .12, 0, 1);
        var spin = clamp((p - .86) / .14, 0, 1) * 45;
        kGrey.style.opacity = String(1 - fadeK);
        var fill = ctx.mix(GREY, MAROON, colour);
        blades.forEach(function (b, i) {
          if (i === 0) { b.style.fill = "rgb(122,31,24)"; return; }
          var local = clamp(spread * 1.35 - (i - 1) * 0.05, 0, 1);
          b.setAttribute("transform", "rotate(" + (45 * i * ease(local)).toFixed(2) + " " + mk.cx + " " + mk.cy + ")");
          b.style.opacity = local > 0 ? "1" : "0";
          b.style.fill = fill;
        });
        markG.style.opacity = String(fin);
        bladesG.style.opacity = String(1 - fin);
        var wr = clamp((fin - .62) / .38, 0, 1);       // il logotipo entra quando il marchio si è spostato
        word.style.opacity = String(wr);
        word.style.clipPath = "inset(0 " + ((1 - ease(wr)) * 100).toFixed(1) + "% 0 0)";
        var e = 1 - ease(fin);
        svg.style.transform = "translate(" + (geo.dx * e).toFixed(1) + "px," + (geo.dy * e).toFixed(1) + "px) scale(" + (1 + (geo.S - 1) * e).toFixed(4) + ") rotate(" + spin.toFixed(1) + "deg)";
        var s = p < .2 ? 0 : (p < .78 ? 1 : 2);
        steps.forEach(function (li, i) { li.classList.toggle("is-on", reduce || i === s); });
        if (meter) meter.textContent = ("00" + Math.round(spread * 315 + spin)).slice(-3) + "°";
        if (hint) hint.style.opacity = p > .04 ? "0" : "1";
      }
      if (reduce) root.classList.add("ky--static");
      ctx.scrub(birth, setBirth, { layout: layout });

      /* -- otto fibre in orbita -- */
      var orbit = $("#kyOrbit", root), fibres = $$(".ky-fibre", root), nameEl = $("#kyFibreName", root);
      fibres.forEach(function (f, i) {
        var a = (i / fibres.length) * Math.PI * 2 - Math.PI / 2;
        f.style.left = (50 + 41 * Math.cos(a)).toFixed(3) + "%";
        f.style.top = (50 + 41 * Math.sin(a)).toFixed(3) + "%";
      });
      var active = 0, autoF = null;
      function setActive(i) {
        active = i;
        fibres.forEach(function (f, k) { f.classList.toggle("is-on", k === i); f.setAttribute("aria-pressed", String(k === i)); });
        nameEl.textContent = fibreName(ctx, KY.icons[i].name);
      }
      function startF() { if (reduce || autoF) return; autoF = setInterval(function () { setActive((active + 1) % fibres.length); }, 1900); }
      function stopF() { clearInterval(autoF); autoF = null; }
      setActive(0);
      fibres.forEach(function (f, i) {
        f.addEventListener("mouseenter", function () { setActive(i); });
        f.addEventListener("focus", function () { setActive(i); });
        f.addEventListener("click", function () { setActive(i); });
      });
      orbit.addEventListener("mouseenter", stopF); orbit.addEventListener("mouseleave", startF);
      orbit.addEventListener("focusin", stopF); orbit.addEventListener("focusout", startF);
      ctx.inView(orbit, startF, stopF, { threshold: .3 });
      ctx.onCleanup(stopF);

      /* -- il sito dal vivo -- */
      var screen = $("#kyScreen", root), site = $("#kySite", root), phone = $("#kyPhone", root);
      var count = $("#kyPhoneCount", root), url = $("#kyUrl", root), dot = $("#kyLiveDot", root);
      var tabs = $$(".ky-tabs [role=tab]", root);
      var heroTimer = null, phoneTimer = null, phoneIdx = 0, auto = null, interacted = false, swapT = null;
      function seg(s, cut) {
        return '<div class="ky-seg" style="aspect-ratio:' + s.w + "/" + (s.h - cut) + '"><img src="' + s.src + '" alt="" loading="lazy" decoding="async" style="margin-top:' + (-cut / s.w * 100).toFixed(4) + '%"></div>';
      }
      function buildSite(key) {
        var scr = KY.desktop[key], f0 = scr[0], c0 = f0.cut;
        var h = '<div class="ky-site__head" style="aspect-ratio:' + f0.w + "/" + c0 + '"><img src="' + f0.src + '" alt=""></div>';
        if (key === "home") {
          var mt = ' style="margin-top:' + (-c0 / f0.w * 100).toFixed(4) + '%"';
          h += '<div class="ky-seg ky-hero on-s1" style="aspect-ratio:' + f0.w + "/" + (f0.h - c0) + '">' +
            '<img class="ky-hero__s is-on" src="' + f0.src + '" alt=""' + mt + ">" +
            '<img class="ky-hero__s" src="' + scr[2].src + '" alt=""' + mt + ">" +
            '<img class="ky-hero__hover" src="' + scr[1].src + '" alt=""' + mt + "></div>";
          [3, 4, 5].forEach(function (i) { h += seg(scr[i], scr[i].cut); });
        } else {
          h += seg(f0, c0);
          for (var i = 1; i < scr.length; i++) h += seg(scr[i], scr[i].cut);
        }
        return h;
      }
      function stopHero() { clearInterval(heroTimer); heroTimer = null; }
      function startHero() {
        stopHero();
        var heroEl = $(".ky-hero", site); if (!heroEl || reduce) return;
        var slides = $$(".ky-hero__s", heroEl), k = 0;
        heroTimer = setInterval(function () {
          k = (k + 1) % slides.length;
          slides.forEach(function (s, j) { s.classList.toggle("is-on", j === k); });
          heroEl.classList.toggle("on-s1", k === 0);
        }, 3600);
      }
      function buildPhone(key) {
        var list = KY.mobile[key] || [];
        phone.innerHTML = '<span class="ky-phone__notch" aria-hidden="true"></span>' + list.map(function (m, i) {
          return '<img src="' + m.src + '" alt="" loading="lazy" decoding="async"' + (i === 0 ? ' class="is-on"' : "") + ">";
        }).join("");
        phoneIdx = 0; count.textContent = "01/" + pad2(list.length);
      }
      function stepPhone() {
        var imgs = $$("img", phone); if (imgs.length < 2) return;
        var prev = imgs[phoneIdx]; phoneIdx = (phoneIdx + 1) % imgs.length;
        imgs.forEach(function (im) { im.classList.remove("is-out"); });
        prev.classList.remove("is-on"); prev.classList.add("is-out");
        imgs[phoneIdx].classList.add("is-on");
        count.textContent = pad2(phoneIdx + 1) + "/" + pad2(imgs.length);
      }
      function stopPhone() { clearInterval(phoneTimer); phoneTimer = null; }
      function startPhone() { stopPhone(); if (!reduce) phoneTimer = setInterval(stepPhone, 2600); }
      phone.addEventListener("click", function () { stepPhone(); startPhone(); });

      function stopAuto() { if (auto) cancelAnimationFrame(auto.raf); auto = null; }
      function userAct() { if (interacted) return; interacted = true; stopAuto(); dot.textContent = "Live"; }
      function startAuto() {
        if (reduce || interacted || auto) return;
        var dir = 1, pause = 900, last = performance.now(), pos = screen.scrollTop;
        auto = { raf: 0 };
        var tick = function (t) {
          if (!auto) return;
          var dt = Math.min(64, t - last); last = t;
          var max = screen.scrollHeight - screen.clientHeight;
          if (pause > 0) pause -= dt;
          else {
            pos += dir * dt * (dir > 0 ? 0.07 : 0.22);
            if (pos >= max) { pos = max; dir = -1; pause = 1500; }
            else if (pos <= 0) { pos = 0; dir = 1; pause = 1500; }
            screen.scrollTop = pos;
          }
          auto.raf = requestAnimationFrame(tick);
        };
        auto.raf = requestAnimationFrame(tick);
      }
      ["wheel", "touchstart", "pointerdown", "keydown"].forEach(function (ev) { screen.addEventListener(ev, userAct, { passive: true }); });

      function setTab(key, focus) {
        tabs.forEach(function (t) {
          var on = t.getAttribute("data-tab") === key;
          t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1;
          if (on && focus) t.focus();
        });
        screen.setAttribute("aria-labelledby", "kyTab-" + key);
        TABS.forEach(function (t) { if (t.key === key) url.textContent = "kyklos · " + t.label; });
        site.classList.add("is-swap");
        clearTimeout(swapT);
        swapT = setTimeout(function () {
          site.innerHTML = buildSite(key); screen.scrollTop = 0; site.classList.remove("is-swap"); startHero();
        }, reduce ? 0 : 180);
        buildPhone(key); startPhone();
      }
      tabs.forEach(function (t, i) {
        t.addEventListener("click", function () { userAct(); setTab(t.getAttribute("data-tab")); });
        t.addEventListener("keydown", function (e) {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault(); e.stopPropagation();
          var n = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
          userAct(); setTab(tabs[n].getAttribute("data-tab"), true);
        });
      });
      ctx.inView(screen, function () { startAuto(); startHero(); startPhone(); }, function () { stopAuto(); stopHero(); stopPhone(); }, { threshold: .35 });
      ctx.onCleanup(function () { stopAuto(); stopHero(); stopPhone(); clearTimeout(swapT); });
      setTab("home");
    }
  });
})();
