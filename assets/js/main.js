/* =========================================================================
   Logica del sito. Non serve modificarlo: i contenuti sono in content.js,
   le tavole in assets/projects/plates.js (generato dallo strumento in /tools).
   ========================================================================= */
(function () {
  "use strict";
  var PL = window.PLATES || {};
  var VER = "20261020g";   // cambia questo valore dopo aver modificato un modulo: i browser ricaricano i file
  var IDL = window.IDL = window.IDL || {};
  IDL.modules = IDL.modules || {};
  IDL.register = function (name, def) { IDL.modules[name] = def; };

  /* ---- Lingua: italiano / inglese ---------------------------------------
     ?lang=en o ?lang=it nell'indirizzo, poi l'ultima scelta, poi la lingua del browser. */
  var lang = (function () {
    var q = /[?&]lang=(it|en)\b/.exec(location.search); if (q) return q[1];
    try { var s = localStorage.getItem("idl-lang"); if (s === "it" || s === "en") return s; } catch (e) { /* memoria bloccata */ }
    return /^it\b/i.test(navigator.language || "") ? "it" : "en";
  })();
  try { localStorage.setItem("idl-lang", lang); } catch (e) { /* ignore */ }
  document.documentElement.lang = lang;
  IDL.lang = lang;
  var restore = null;   // dopo un cambio di lingua: torna dov'eri, senza rifare le animazioni d'apertura
  try { restore = JSON.parse(sessionStorage.getItem("idl-restore") || "null"); sessionStorage.removeItem("idl-restore"); } catch (e) { restore = null; }
  if (restore) document.documentElement.classList.add("no-intro");
  var UI = {
    it: {
      logoHome: "Ilaria De Luca — inizio", navMain: "Navigazione principale", navWork: "Lavori", navAbout: "Chi sono", navContact: "Contatti", navCta: "Scrivimi",
      langGroup: "Lingua", heroAria: "Introduzione", scroll: "Scorri", introAria: "Presentazione",
      eyWork: "01 — Lavori", eyCaps: "02 — Cosa faccio", eyAbout: "03 — Chi sono", eyContact: "04 — Contatti", filtersAria: "Filtra i progetti per ambito",
      backTop: "Torna su", backTopLabel: "↑ Torna su", all: "Tutti", noPlates: "nessuna tavola", cover: "Copertina",
      caseWord: "Caso", plates: "tavole", platesShort: "tav.", openCase: "Apri il caso studio: ",
      emailMe: "Scrivimi una mail", downloadCv: "Scarica il CV (PDF)",
      copyMail: "Copia l'indirizzo", copied: "Indirizzo copiato ✓",
      formTitle: "Scrivimi un messaggio", formName: "Nome", formEmail: "La tua email", formMsg: "Messaggio",
      formSend: "Invia il messaggio", formSending: "Invio in corso…", formOk: "Messaggio inviato. Grazie!",
      formErr: "Non è stato possibile inviare il messaggio. Puoi scrivermi direttamente a", formClose: "Chiudi",
      formSubject: "Nuovo messaggio dal portfolio",
      hudBrand: "IDL / Archivio", prevCase: "Caso precedente", nextCaseAria: "Caso successivo", closeCase: "Chiudi il caso studio", scene: "Scena",
      fContext: "Contesto", fSupervision: "Supervisione", fField: "Ambito", fPlates: "Tavole", deliverables: "Elaborati",
      concept: "Il concept", platesTitle: "Le tavole", nextCase: "Prossimo caso", inspect: "⤢ Ispeziona",
      plateOf: function (i, n) { return "tavola " + i + " di " + n; }, inspectPlate: function (i, c) { return "Ispeziona la tavola " + i + ": " + c; },
      inspectAria: "Ispeziona la tavola", inspectHint: "Clic: adatta / ingrandisci · trascina per muoverti · ← → tavole", closeInspect: "Chiudi l'ispezione",
      prevPlate: "Tavola precedente", nextPlate: "Tavola successiva", toOther: "Read in English", otherCode: "EN"
    },
    en: {
      logoHome: "Ilaria De Luca — home", navMain: "Main navigation", navWork: "Work", navAbout: "About", navContact: "Contact", navCta: "Get in touch",
      langGroup: "Language", heroAria: "Introduction", scroll: "Scroll", introAria: "Introduction",
      eyWork: "01 — Work", eyCaps: "02 — What I do", eyAbout: "03 — About me", eyContact: "04 — Contact", filtersAria: "Filter projects by field",
      backTop: "Back to top", backTopLabel: "↑ Back to top", all: "All", noPlates: "no plates", cover: "Cover",
      caseWord: "Case", plates: "plates", platesShort: "plates", openCase: "Open the case study: ",
      emailMe: "Email me", downloadCv: "Download my CV (PDF)",
      copyMail: "Copy address", copied: "Address copied ✓",
      formTitle: "Send me a message", formName: "Name", formEmail: "Your email", formMsg: "Message",
      formSend: "Send message", formSending: "Sending…", formOk: "Message sent. Thank you!",
      formErr: "The message could not be sent. You can write to me directly at", formClose: "Close",
      formSubject: "New message from the portfolio",
      hudBrand: "IDL / Archive", prevCase: "Previous case", nextCaseAria: "Next case", closeCase: "Close the case study", scene: "Scene",
      fContext: "Context", fSupervision: "Supervision", fField: "Field", fPlates: "Plates", deliverables: "Deliverables",
      concept: "The concept", platesTitle: "The plates", nextCase: "Next case", inspect: "⤢ Inspect",
      plateOf: function (i, n) { return "plate " + i + " of " + n; }, inspectPlate: function (i, c) { return "Inspect plate " + i + ": " + c; },
      inspectAria: "Inspect the plate", inspectHint: "Click: fit / zoom · drag to move · ← → plates", closeInspect: "Close the inspection",
      prevPlate: "Previous plate", nextPlate: "Next plate", toOther: "Leggi in italiano", otherCode: "IT"
    }
  }[lang];
  /* i testi in inglese di content.js (SITE_EN) si sovrappongono a quelli italiani */
  function mergeLang(base, tr) {
    var o = {};
    Object.keys(base).forEach(function (k) { o[k] = base[k]; });
    o.plateCaptions = {};
    if (!tr) return o;
    Object.keys(tr).forEach(function (k) { if (k !== "projects" && k !== "about" && k !== "plateCaptions") o[k] = tr[k]; });
    if (tr.about) o.about = Object.assign({}, base.about || {}, tr.about);
    var tp = tr.projects || {};
    o.projects = (base.projects || []).map(function (p) {
      var q = Object.assign({}, p), t = tp[p.slug] || {};
      Object.keys(t).forEach(function (k) { q[k] = k === "cover" ? Object.assign({}, p.cover || {}, t.cover) : t[k]; });
      return q;
    });
    o.plateCaptions = tr.plateCaptions || {};
    return o;
  }
  var S = mergeLang(window.SITE || {}, lang === "en" ? window.SITE_EN : null);
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer:fine)").matches;
  document.documentElement.classList.add("js");
  var esc = function (t) { var d = document.createElement("div"); d.textContent = t == null ? "" : String(t); return d.innerHTML; };
  var escA = function (t) { return esc(t).replace(/"/g, "&quot;"); };
  var pad2 = function (n) { return (n < 10 ? "0" : "") + n; };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var hexRgb = function (h) {
    var m = /^#?([0-9a-f]{6})$/i.exec(h || ""); if (!m) return "199,255,159";
    var n = parseInt(m[1], 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(",");
  };
  var baseTitle = (S.name || "Portfolio") + " — " + (S.role || "");

  /* ---- Interfaccia nella lingua scelta + selettore IT/EN --------------- */
  $$("[data-i18n]").forEach(function (el) { var v = UI[el.getAttribute("data-i18n")]; if (typeof v === "string") el.textContent = v; });
  $$("[data-i18n-aria]").forEach(function (el) { var v = UI[el.getAttribute("data-i18n-aria")]; if (typeof v === "string") el.setAttribute("aria-label", v); });
  function switchLang(next) {
    if (next === lang) return;
    try {
      localStorage.setItem("idl-lang", next);
      sessionStorage.setItem("idl-restore", JSON.stringify({ y: window.scrollY || 0, c: caseEl.hidden ? null : caseScroll.scrollTop }));
    } catch (e) { /* ignore */ }
    location.replace(location.pathname + "?lang=" + next + location.hash);
  }
  $$("[data-lang]").forEach(function (b) {
    b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    b.addEventListener("click", function () { switchLang(b.getAttribute("data-lang")); });
  });
  var caseLangBtn = $("#caseLang");
  if (caseLangBtn) {
    caseLangBtn.textContent = UI.otherCode;
    caseLangBtn.setAttribute("aria-label", UI.toOther);
    caseLangBtn.setAttribute("lang", lang === "en" ? "it" : "en");
    caseLangBtn.addEventListener("click", function () { switchLang(lang === "en" ? "it" : "en"); });
  }

  /* ---- Testi base ------------------------------------------------------ */
  function text(id, v) { var el = document.getElementById(id); if (el && v != null) el.textContent = v; }
  document.title = baseTitle;
  if (S.name) {
    var parts = S.name.split(" ");
    var first = parts.shift(), last = parts.join(" ") || " ";
    $("#heroName").innerHTML =
      '<span class="line"><span>' + esc(first) + '</span></span>' +
      '<span class="line"><span>' + esc(last) + '</span></span>';
  }
  text("heroRole", S.role);
  text("heroTag", S.tagline);
  text("heroKicker", (S.kicker || "Portfolio") + " · " + (S.year || ""));
  text("footName", S.name);
  if (S.footerNote) $("#footNote").innerHTML = "© <span>" + esc(S.year || new Date().getFullYear()) + "</span> · " + esc(S.footerNote);
  else text("footYear", (S.year || new Date().getFullYear()));
  if (S.credit) text("footCredit", S.credit);

  /* ---- Contatti (hero) ------------------------------------------------- */
  var hc = $("#heroContact"), bits = [];
  if (S.email) bits.push('<a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a>");
  if (S.phone) bits.push('<a href="tel:' + esc(S.phoneHref || S.phone) + '">' + esc(S.phone) + "</a>");
  if (S.location) bits.push("<span>" + esc(S.location) + "</span>");
  if (hc) hc.innerHTML = bits.join("");

  /* ---- Intro ----------------------------------------------------------- */
  if (S.intro) {
    var it = esc(S.intro).replace(/\s—\s([^—]+)$/, ' <span class="hl">— $1</span>');
    $("#introText").innerHTML = it;
  }

  /* ---- Marquee (duplicato per loop continuo) --------------------------- */
  if (S.marquee && S.marquee.length) {
    var one = S.marquee.map(function (w) { return "<span>" + esc(w) + "</span>"; }).join("");
    $("#marquee").innerHTML = one + one;
  }

  /* ---- Progetti: dati + tavole ----------------------------------------- */
  var capT = S.plateCaptions || {};
  var PROJECTS = (S.projects || []).map(function (p) {
    var o = {}; Object.keys(p).forEach(function (k) { o[k] = p[k]; });
    o.section = o.section || ""; o.context = o.context || ""; o.deliverables = o.deliverables || [];
    o.plates = ((p.plates && p.plates.length) ? p.plates : (PL[p.slug] || [])).map(function (pl) {
      return capT[pl.caption] ? Object.assign({}, pl, { caption: capT[pl.caption] }) : pl;
    });
    return o;
  });
  function bySlug(slug) { for (var i = 0; i < PROJECTS.length; i++) if (PROJECTS[i].slug === slug) return PROJECTS[i]; return null; }
  function coverOf(p) {
    if (p.cover && p.cover.src) return { src: p.cover.src, w: p.cover.w || 2000, h: p.cover.h || 1200, caption: p.cover.caption || UI.cover };
    return p.plates[((p.cover && p.cover.plate) || 1) - 1] || p.plates[0];
  }
  function plateImg(pl, alt, sizes, eager, extra) {
    if (!pl) return "";
    return '<img src="' + pl.src + '-1000.webp" srcset="' + pl.src + '-1000.webp 1000w, ' + pl.src + '-2000.webp 2000w" sizes="' + sizes + '"' +
      ' width="' + pl.w + '" height="' + pl.h + '" alt="' + escA(alt) + '"' + (eager ? "" : ' loading="lazy"') + ' decoding="async"' + (extra || "") + ">";
  }

  /* ---- Griglia lavori -------------------------------------------------- */
  var grid = $("#workGrid");
  PROJECTS.forEach(function (p, i) {
    var num = pad2(i + 1), cover = coverOf(p);
    var card = document.createElement("article");
    card.className = "card" + (p.featured ? " card--featured" : "");
    card.setAttribute("data-section", p.section);
    card.setAttribute("data-reveal", "up");
    var sizes = p.featured ? "(max-width: 860px) 100vw, 92vw" : "(max-width: 860px) 100vw, 46vw";
    var pos = ' style="object-position:' + escA((p.cover && p.cover.position) || "50% 50%") + '"';
    card.innerHTML =
      '<span class="card__num" aria-hidden="true">' + num + "</span>" +
      '<span class="card__arrow" aria-hidden="true">↗</span>' +
      '<div class="card__media">' +
        (cover ? '<div class="card__par">' + plateImg(cover, p.title + " — " + (cover.caption || ""), sizes, false, pos) + "</div>" : "") +
        '<div class="card__ph"' + (cover ? ' style="display:none"' : "") + "><span>" + esc(p.title) + "<br>" + esc(UI.noPlates) + "</span></div>" +
        '<span class="card__scan" aria-hidden="true"></span>' +
        '<span class="card__hud mono" aria-hidden="true"><b>' + UI.caseWord + " " + num + "</b><b>" + p.plates.length + " " + UI.plates + "</b></span>" +
      "</div>" +
      '<div class="card__body"><div>' +
        '<h3 class="card__title">' + esc(p.title) + "</h3>" +
        '<div class="card__cat">' + esc(p.section) + " · " + esc(p.context) + "</div>" +
        (p.featured && p.tagline ? '<p class="card__tag">' + esc(p.tagline) + "</p>" : "") +
      '</div><div class="card__year">' + p.plates.length + " " + UI.platesShort + "</div></div>" +
      '<button class="card__open" type="button" aria-label="' + escA(UI.openCase + p.title) + '"></button>';
    card.querySelector(".card__open").addEventListener("click", function () { openCase(p.slug); });
    if (p.module) {   // il modulo interattivo si scarica appena il puntatore si avvicina alla card
      var warm = function () { loadModule(p.module).catch(function () { /* riprova all'apertura */ }); };
      card.addEventListener("pointerenter", warm, { once: true });
      card.addEventListener("focusin", warm, { once: true });
    }
    grid.appendChild(card);
  });
  grid.addEventListener("error", function (e) {
    if (e.target.tagName === "IMG") { var ph = e.target.closest(".card").querySelector(".card__ph"); if (ph) ph.style.display = "grid"; }
  }, true);

  /* ---- Filtri per ambito ---------------------------------------------- */
  var filters = $("#filters");
  if (filters) {
    var sections = (S.sections && S.sections.length) ? S.sections : PROJECTS.map(function (p) { return p.section; })
      .filter(function (v, i, a) { return v && a.indexOf(v) === i; });
    var chips = [[UI.all, PROJECTS.length, "*"]].concat(sections.map(function (s) {
      return [s, PROJECTS.filter(function (p) { return p.section === s; }).length, s];
    })).filter(function (c) { return c[1] > 0; });
    filters.innerHTML = chips.map(function (c, i) {
      return '<button class="chip" type="button" aria-pressed="' + (i === 0) + '" data-filter="' + escA(c[2]) + '">' +
        esc(c[0]) + "<sup>" + c[1] + "</sup></button>";
    }).join("");
    filters.addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      var val = b.getAttribute("data-filter"), k = 0;
      $$(".chip", filters).forEach(function (c) { c.setAttribute("aria-pressed", String(c === b)); });
      grid.classList.toggle("is-filtered", val !== "*");
      $$(".card", grid).forEach(function (card) {
        var show = val === "*" || card.getAttribute("data-section") === val;
        card.hidden = !show;
        if (!show) return;
        card.style.transitionDelay = (k++ * 70) + "ms";
        if (reduce) { card.classList.add("in"); return; }
        card.classList.remove("in"); void card.offsetWidth;
        requestAnimationFrame(function () { card.classList.add("in"); });
      });
    });
  }

  /* ---- Capabilities ---------------------------------------------------- */
  var cg = $("#capsGrid");
  (S.capabilities || []).forEach(function (c, i) {
    var el = document.createElement("div");
    el.className = "cap"; el.setAttribute("data-reveal", "blur");
    el.innerHTML = '<div class="cap__n" aria-hidden="true">' + pad2(i + 1) + '</div><h3 class="cap__t">' + esc(c.title) + '</h3><div class="cap__d">' + esc(c.desc) + "</div>";
    cg.appendChild(el);
  });

  /* ---- About ----------------------------------------------------------- */
  if (S.about) {
    text("aboutHeading", S.about.heading || "About");
    var at = $("#aboutText");
    (S.about.body || []).forEach(function (para) { var p = document.createElement("p"); p.textContent = para; p.setAttribute("data-reveal", "up"); at.appendChild(p); });
    if (S.about.photo) {
      var ph = $("#aboutPhoto"); ph.classList.add("has-photo");
      ph.innerHTML = '<img src="' + esc(S.about.photo) + '" alt="' + esc(S.name) + '" onerror="this.parentNode.classList.remove(\'has-photo\');this.remove()">';
    }
  }
  var fl = $("#facts");
  (S.facts || []).forEach(function (f) {
    var li = document.createElement("li");
    li.setAttribute("data-reveal", "scale");
    li.innerHTML = '<div class="k">' + esc(f.k) + '</div><div class="v">' + esc(f.v) + "</div>";
    fl.appendChild(li);
  });

  /* ---- Contatto -------------------------------------------------------- */
  text("contactTitle", S.contactHeading || "Lavoriamo insieme?");
  text("contactText", S.contactText || "");
  if (S.email) { var cm = $("#contactMail"); cm.textContent = S.email; cm.href = "mailto:" + S.email; }
  var meta = [];
  if (S.phone) meta.push('<a href="tel:' + esc(S.phoneHref || S.phone) + '">' + esc(S.phone) + "</a>");
  if (S.location) meta.push("<span>" + esc(S.location) + "</span>");
  (S.social || []).forEach(function (s) { if (s.url) meta.push('<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + " ↗</a>"); });
  $("#contactMeta").innerHTML = meta.join("");
  var actions = [];
  /* "Email me" opens a small form on the page instead of mailto: mailto needs a mail app
     on the visitor's computer (with webmail only, nothing happens). The form sends the message
     through FormSubmit (free, no backend: the first message asks Ilaria to confirm her address). */
  if (S.email) {
    actions.push('<button class="btn btn--solid" type="button" id="openMailForm">' + esc(UI.emailMe) + "</button>");
    actions.push('<button class="btn" type="button" id="copyMail">' + esc(UI.copyMail) + "</button>");
  }
  if (S.cvFile) actions.push('<a class="btn" href="' + esc(S.cvFile) + '" target="_blank" rel="noopener">' + esc(UI.downloadCv) + "</a>");
  $("#contactActions").innerHTML = actions.join("");
  var copyBtn = $("#copyMail");
  if (copyBtn) copyBtn.addEventListener("click", function () {
    var done = function () {
      copyBtn.textContent = UI.copied;
      setTimeout(function () { copyBtn.textContent = UI.copyMail; }, 2200);
    };
    var fallback = function () {
      var t = document.createElement("textarea");
      t.value = S.email; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { if (document.execCommand("copy")) done(); } catch (e) {}
      document.body.removeChild(t);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(S.email).then(done, fallback);
    else fallback();
  });

  /* ---- Modulo "Scrivimi" ------------------------------------------------ */
  var openForm = $("#openMailForm");
  if (openForm) {
    var dlg = document.createElement("dialog");
    dlg.className = "mailform";
    dlg.setAttribute("aria-labelledby", "mailFormTitle");
    dlg.innerHTML =
      '<form class="mailform__box">' +
        '<button type="button" class="mailform__x" aria-label="' + esc(UI.formClose) + '">×</button>' +
        '<h3 id="mailFormTitle">' + esc(UI.formTitle) + "</h3>" +
        '<label>' + esc(UI.formName) + '<input name="name" required autocomplete="name" maxlength="120" autofocus></label>' +
        '<label>' + esc(UI.formEmail) + '<input name="email" type="email" required autocomplete="email" maxlength="160"></label>' +
        '<label>' + esc(UI.formMsg) + '<textarea name="message" required rows="5" maxlength="5000"></textarea></label>' +
        '<input type="text" name="_honey" tabindex="-1" autocomplete="off" class="mailform__hp" aria-hidden="true">' +
        '<button type="submit" class="btn btn--solid">' + esc(UI.formSend) + "</button>" +
        '<p class="mailform__status" role="status" aria-live="polite"></p>' +
      "</form>";
    document.body.appendChild(dlg);
    var mf = dlg.querySelector("form"), fld = mf.elements, sendBtn = mf.querySelector('[type="submit"]');
    var stat = dlg.querySelector(".mailform__status");
    openForm.addEventListener("click", function () {
      if (typeof dlg.showModal === "function") dlg.showModal();
      else location.href = "mailto:" + S.email;   // very old browsers
    });
    dlg.querySelector(".mailform__x").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });   // click on the dark backdrop
    mf.addEventListener("submit", function (e) {
      e.preventDefault();
      if (fld._honey.value) return;   // spam bots fill the hidden field
      sendBtn.disabled = true; sendBtn.textContent = UI.formSending;
      stat.className = "mailform__status"; stat.textContent = "";
      var subject = UI.formSubject + ": " + fld.name.value;
      // Web3Forms when content.js has its access key (formKey), FormSubmit otherwise.
      // In both the visitor's "email" becomes the reply-to of the message Ilaria receives.
      var req = S.formKey
        ? { url: "https://api.web3forms.com/submit",
            body: { access_key: S.formKey, name: fld.name.value, email: fld.email.value, message: fld.message.value,
                    subject: subject, from_name: "Portfolio " + (S.name || "") } }
        : { url: "https://formsubmit.co/ajax/" + S.email,
            body: { name: fld.name.value, email: fld.email.value, message: fld.message.value,
                    _subject: subject, _template: "table", _captcha: "false" } };
      fetch(req.url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(req.body)
      }).then(function (r) { return r.json(); }).then(function (d) {
        if (String(d.success) !== "true") throw new Error(d.message || "error");
        stat.textContent = UI.formOk; stat.classList.add("ok"); mf.reset();
      }).catch(function () {
        stat.innerHTML = esc(UI.formErr) + ' <a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a>.";
        stat.classList.add("err");
      }).then(function () { sendBtn.disabled = false; sendBtn.textContent = UI.formSend; });
    });
  }

  /* ---- NAV: scroll, menu mobile, smooth scroll ------------------------- */
  var nav = $("#nav"), navLinks = $("#navLinks"), burger = $("#burger");
  var onScroll = function () {
    nav.classList.toggle("scrolled", window.scrollY > 40);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    $("#progress").style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
  };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  function closeMenu() { navLinks.classList.remove("open"); nav.classList.remove("menu-open"); burger.setAttribute("aria-expanded", "false"); }
  burger.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open"); nav.classList.toggle("menu-open", open); burger.setAttribute("aria-expanded", open);
  });
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href"); if (id.length < 2 || id.charAt(1) === "/") return;
      var t = document.querySelector(id); if (!t) return;
      e.preventDefault(); closeMenu();
      t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    });
  });

  /* ---- Reveal allo scroll ---------------------------------------------- */
  $$('[data-reveal="mask"]').forEach(function (el) {
    el.innerHTML = '<span class="rv-inner">' + el.innerHTML + "</span>";
    el.classList.add("rv-ready");
  });
  $$("[data-stagger]").forEach(function (group) {
    var step = parseFloat(group.getAttribute("data-stagger")) || 80;
    $$("[data-reveal]", group).forEach(function (el, i) {
      var d = Math.min(i * step, 520) / 1000 + "s";
      el.style.transitionDelay = d;
      var inner = el.querySelector(".rv-inner"); if (inner) inner.style.transitionDelay = d;
    });
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    $$("[data-reveal]").forEach(function (el) { io.observe(el); });
  } else {
    $$("[data-reveal]").forEach(function (el) { el.classList.add("in"); });
  }
  requestAnimationFrame(function () { $("#hero").classList.add("in"); });

  /* ---- Glow che segue il puntatore nell'hero --------------------------- */
  if (!reduce && finePointer) {
    var hero = $("#hero"), glow = $("#heroGlow");
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      glow.style.setProperty("--mx", (e.clientX - r.left) + "px");
      glow.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  }

  /* ---- Tilt 3D leggero sulle card (solo desktop) ----------------------- */
  if (!reduce && finePointer) {
    $$(".card", grid).forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var rx = ((e.clientY - r.top) / r.height - 0.5) * -4;
        var ry = ((e.clientX - r.left) / r.width - 0.5) * 4;
        card.style.transform = "perspective(900px) translateY(-4px) rotateX(" + rx + "deg) rotateY(" + ry + "deg)";
      });
      card.addEventListener("pointerleave", function () { card.style.transform = ""; });
    });
  }

  /* ---- Parallasse: hero che sfuma, immagini che "respirano" ------------ */
  if (!reduce) {
    var pars = $$(".card__par");
    var heroInner = $(".hero__inner"), pticking = false;
    var pframe = function () {
      var vh = window.innerHeight, y = window.scrollY || window.pageYOffset || 0;
      if (heroInner) {
        var hp = y < vh ? y : vh;
        heroInner.style.transform = "translateY(" + (hp * 0.14) + "px)";
        heroInner.style.opacity = String(Math.max(0, 1 - (hp / vh) * 1.08));
      }
      for (var i = 0; i < pars.length; i++) {
        var par = pars[i]; if (!par.parentNode || !par.offsetParent) continue;
        var r = par.parentNode.getBoundingClientRect();
        if (r.bottom < -60 || r.top > vh + 60) continue;
        var prog = ((r.top + r.height / 2) - vh / 2) / vh;
        par.style.transform = "translateY(" + (prog * -6).toFixed(2) + "%)";
      }
      pticking = false;
    };
    var preq = function () { if (!pticking) { pticking = true; requestAnimationFrame(pframe); } };
    window.addEventListener("scroll", preq, { passive: true });
    window.addEventListener("resize", preq);
    pframe();
  }

  /* =======================================================================
     CASE STUDY VIEWER — ogni progetto si apre a tutto schermo (#/slug)
     ======================================================================= */
  var caseEl = $("#case"), caseScroll = $("#caseScroll"), caseInner = $("#caseInner");
  var hudFrame = $("#caseFrame"), hudProg = $("#caseProgress");
  var current = null, lastFocus = null, cleanups = [];
  function onCleanup(fn) { cleanups.push(fn); }
  function runCleanup() { cleanups.forEach(function (fn) { try { fn(); } catch (e) { /* ignore */ } }); cleanups = []; }
  function lock(on) { document.documentElement.classList.toggle("is-locked", on); }
  function pushUrl(hash) {
    var url = location.pathname + location.search + (hash || "");
    try { history.pushState({ c: hash || "" }, "", url); }
    catch (e) { if (hash) location.hash = hash; }
  }

  var GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>[]#*+";
  function decode(el, txt, dur) {
    dur = dur || 900;
    if (reduce) { el.textContent = txt; return; }
    var t0 = performance.now();
    var step = function (t) {
      if (!el.isConnected) return;
      var k = clamp((t - t0) / dur, 0, 1), shown = Math.floor(k * txt.length), out = "";
      for (var i = 0; i < txt.length; i++) out += (i < shown || txt.charAt(i) === " ") ? txt.charAt(i) : GLYPHS.charAt((Math.random() * GLYPHS.length) | 0);
      el.textContent = out;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function openCase(slug, opts) {
    opts = opts || {};
    var p = bySlug(slug); if (!p) return;
    if (opts.push !== false) pushUrl("#/" + p.slug);
    if (caseEl.hidden) { lastFocus = document.activeElement; lock(true); }
    closeInspect(true);
    runCleanup();
    current = p;
    renderCase(p);
    caseEl.hidden = false;
    caseEl.classList.remove("open", "closing", "ready", "glitch");
    void caseEl.offsetWidth;
    caseEl.classList.add("open");
    caseScroll.scrollTop = 0;
    document.title = p.title + " — " + (S.name || "Portfolio");
    setTimeout(function () { if (current === p) caseEl.classList.add("ready"); }, reduce ? 0 : 120);
    if (!reduce) {
      setTimeout(function () { if (current === p) caseEl.classList.add("glitch"); }, 1050);
      setTimeout(function () { caseEl.classList.remove("glitch"); }, 1600);
    }
    requestAnimationFrame(function () { $("#caseClose").focus({ preventScroll: true }); });
  }

  function closeCase(opts) {
    opts = opts || {};
    if (caseEl.hidden) return;
    if (opts.push !== false) pushUrl("");
    closeInspect(true);
    caseEl.classList.remove("open", "ready", "glitch");
    caseEl.classList.add("closing");
    current = null;
    document.title = baseTitle;
    lock(false);
    var done = function () { if (current) return; caseEl.hidden = true; caseEl.classList.remove("closing"); runCleanup(); caseInner.innerHTML = ""; };
    if (reduce) done(); else setTimeout(done, 420);
    if (lastFocus && document.body.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }

  function renderCase(p) {
    var n = PROJECTS.indexOf(p), total = PROJECTS.length;
    var next = PROJECTS[(n + 1) % total];
    var plates = p.plates, cov = coverOf(p);
    caseEl.style.setProperty("--pa-rgb", hexRgb(p.accent));
    $("#caseCode").textContent = UI.caseWord + " " + pad2(n + 1) + "/" + pad2(total);
    $("#caseSection").textContent = p.section;
    hudFrame.textContent = "Frame 00/" + pad2(plates.length);
    hudProg.style.width = "0%";
    var ci = 0;
    var titleHTML = p.title.split(" ").map(function (w) {
      return '<span class="w">' + w.split("").map(function (ch) {
        return '<span class="ch"><span style="--i:' + (ci++) + '">' + esc(ch) + "</span></span>";
      }).join("") + "</span>";
    }).join(" ");
    var html =
      '<section class="cs-intro">' +
        '<p class="cs-kicker mono" data-decode="' + escA(p.section + " · " + p.context) + '"></p>' +
        '<h2 class="cs-title" id="caseTitle"><span class="sr-only">' + esc(p.title) + '</span><span aria-hidden="true">' + titleHTML + "</span></h2>" +
        (p.tagline ? '<p class="cs-tagline">' + esc(p.tagline) + "</p>" : "") +
        '<dl class="cs-facts">' +
          "<div><dt>" + UI.fContext + "</dt><dd>" + esc(p.context) + "</dd></div>" +
          "<div><dt>" + UI.fSupervision + "</dt><dd>" + esc(p.supervisor || "—") + "</dd></div>" +
          "<div><dt>" + UI.fField + "</dt><dd>" + esc(p.section) + "</dd></div>" +
          "<div><dt>" + UI.fPlates + "</dt><dd>" + plates.length + "</dd></div>" +
        "</dl>" +
        (p.deliverables.length ? '<ul class="cs-chips" aria-label="' + escA(UI.deliverables) + '">' + p.deliverables.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" : "") +
        (cov ? '<figure class="cs-hero" data-cob><div class="cs-hero__clip">' + plateImg(cov, p.title + " — " + cov.caption, "(max-width: 860px) 100vw, 92vw", true) + "</div></figure>" : "") +
      "</section>" +
      '<section class="cs-concept"><h3 class="cs-h">' + H(UI.concept) + '</h3><p class="cs-read">' +
        esc(p.description || "").split(/\s+/).map(function (w) { return '<span class="cw">' + w + "</span>"; }).join(" ") + "</p></section>";
    if (p.module) html += '<div class="mod-slot" data-mod="' + escA(p.module) + '" aria-hidden="true"></div>';
    html += '<section class="cs-frames"><h3 class="cs-h">' + H(UI.platesTitle) + " <span>" + plates.length + "</span></h3>" +
      plates.map(function (pl, i) {
        return '<figure class="frame" data-cob data-frame="' + (i + 1) + '">' +
          '<figcaption class="frame__hud mono"><span>Frame ' + pad2(i + 1) + "/" + pad2(plates.length) + "</span><span>" + esc(pl.caption) + "</span></figcaption>" +
          '<button class="frame__zoom" type="button" data-zoom="' + i + '" aria-label="' + escA(UI.inspectPlate(i + 1, pl.caption)) + '">' +
            plateImg(pl, p.title + " — " + pl.caption + " (" + UI.plateOf(i + 1, plates.length) + ")", "(max-width: 860px) 100vw, 88vw", false) +
            '<span class="frame__ins mono" aria-hidden="true">' + UI.inspect + '</span>' +
          "</button>" +
        "</figure>";
      }).join("") +
      "</section>" +
      '<section class="cs-next"><p class="cs-next__k mono">' + UI.nextCase + ' · ' + pad2((n + 1) % total + 1) + "/" + pad2(total) + "</p>" +
        '<button class="cs-next__btn" type="button" data-goto="' + escA(next.slug) + '"><span class="cs-next__title">' + esc(next.title) +
        '</span><span class="cs-next__meta mono">' + esc(next.section) + " →</span></button>" +
      "</section>";
    caseInner.innerHTML = html;
    renumber();
    wireCase(p);
  }
  // titoli di sezione numerati "01 — ...": il numero si ricalcola quando arriva il modulo
  function H(t) { return '<span class="cs-n"></span>' + t; }
  function renumber() { $$(".cs-n", caseInner).forEach(function (n, i) { n.textContent = pad2(i + 1) + " — "; }); }

  function wireCase(p) {
    $$("[data-decode]", caseInner).forEach(function (el) { decode(el, el.getAttribute("data-decode")); });
    var onClick = function (e) {
      var z = e.target.closest("[data-zoom]"); if (z) { openInspect(p, +z.getAttribute("data-zoom")); return; }
      var g = e.target.closest("[data-goto]"); if (g) { openCase(g.getAttribute("data-goto")); }
    };
    caseInner.addEventListener("click", onClick);
    onCleanup(function () { caseInner.removeEventListener("click", onClick); });
    caseIO = null;
    if ("IntersectionObserver" in window && !reduce) {
      var io1 = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io1.unobserve(en.target); } });
      }, { root: caseScroll, rootMargin: "0px 0px -10% 0px", threshold: 0.04 });
      var frames = $$(".frame", caseInner), totalF = frames.length;
      // l'HUD dice dove sei: "Scena 02/03" dentro il modulo, "Frame 05/12" sulle tavole
      var io2 = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (!en.isIntersecting) return;
          var t = en.target;
          hudFrame.textContent = t.hasAttribute("data-frame")
            ? "Frame " + pad2(+t.getAttribute("data-frame")) + "/" + pad2(totalF)
            : UI.scene + " " + pad2(+t.getAttribute("data-scene-n")) + "/" + pad2(+t.getAttribute("data-scene-t"));
        });
      }, { root: caseScroll, rootMargin: "-50% 0px -50% 0px", threshold: 0 });
      caseIO = { reveal: io1, hud: io2 };
      observeCase(caseInner);
      frames.forEach(function (f) { io2.observe(f); });
      onCleanup(function () { io1.disconnect(); io2.disconnect(); });
    } else {
      observeCase(caseInner);
    }
    var onCaseScroll = function () {
      var h = caseScroll.scrollHeight - caseScroll.clientHeight;
      hudProg.style.width = (h > 0 ? caseScroll.scrollTop / h * 100 : 0) + "%";
    };
    caseScroll.addEventListener("scroll", onCaseScroll, { passive: true });
    onCleanup(function () { caseScroll.removeEventListener("scroll", onCaseScroll); });
    caseCtx = moduleCtx(p);
    readingLine($(".cs-read", caseInner));
    var slot = $(".mod-slot", caseInner);
    if (slot) mountModule(p, slot);
  }
  var caseCtx = null;
  // il testo del concept si "accende" parola per parola quando passa la linea di lettura
  function readingLine(para) {
    if (!para) return;
    var words = $$(".cw", para), tops = [], h = 0, lit = -1;
    caseCtx.scrub(para, function (q, info) {
      var vh = info.vh, y = vh - q * (vh + h), line = vh * (info.isStatic ? 99 : 0.8), n = 0;
      while (n < words.length && y + tops[n] < line) n++;
      if (n === lit) return;
      lit = n;
      for (var i = 0; i < words.length; i++) words[i].classList.toggle("on", i < n);
    }, { mode: "cross", smooth: .2, layout: function () {
      h = para.offsetHeight; if (!h) return false;
      tops = words.map(function (w) { return w.offsetTop + w.offsetHeight * .5; });
    } });
  }
  var caseIO = null;
  function observeCase(scope) {
    $$("[data-cob]", scope).forEach(function (el) { if (caseIO) caseIO.reveal.observe(el); else el.classList.add("in"); });
    var scenes = $$("[data-scene]", scope);
    scenes.forEach(function (s, i) {
      s.setAttribute("data-scene-n", i + 1); s.setAttribute("data-scene-t", scenes.length);
      if (caseIO) caseIO.hud.observe(s);
    });
  }

  $("#caseClose").addEventListener("click", function () { closeCase(); });
  $("#casePrev").addEventListener("click", function () { if (current) openCase(PROJECTS[(PROJECTS.indexOf(current) - 1 + PROJECTS.length) % PROJECTS.length].slug); });
  $("#caseNext").addEventListener("click", function () { if (current) openCase(PROJECTS[(PROJECTS.indexOf(current) + 1) % PROJECTS.length].slug); });

  /* ---- INSPECT: tavola a tutto schermo con zoom ------------------------ */
  var inspectEl = $("#inspect"), inspectView = $("#inspectView"), inspectImg = $("#inspectImg"), inspectCap = $("#inspectCap");
  var insp = null;
  function openInspect(p, i) {
    insp = { p: p, i: i, prevFocus: document.activeElement };
    inspectEl.hidden = false;
    showInspect();
    $("#inspectClose").focus({ preventScroll: true });
  }
  function showInspect() {
    var pl = insp.p.plates[insp.i];
    inspectEl.classList.remove("is-zoom");
    inspectImg.src = pl.src + "-2000.webp";
    inspectImg.alt = insp.p.title + " — " + pl.caption;
    inspectImg.setAttribute("data-w", pl.w);
    inspectCap.textContent = insp.p.title + " · " + pad2(insp.i + 1) + "/" + pad2(insp.p.plates.length) + " · " + pl.caption;
  }
  function stepInspect(d) { if (!insp) return; var n = insp.p.plates.length; insp.i = (insp.i + d + n) % n; showInspect(); }
  function closeInspect(silent) {
    if (inspectEl.hidden) return;
    inspectEl.hidden = true; inspectImg.removeAttribute("src");
    var f = insp && insp.prevFocus; insp = null;
    if (!silent && f && document.body.contains(f)) f.focus({ preventScroll: true });
  }
  $("#inspectClose").addEventListener("click", function () { closeInspect(); });
  $("#inspectPrev").addEventListener("click", function () { stepInspect(-1); });
  $("#inspectNext").addEventListener("click", function () { stepInspect(1); });
  var drag = null, moved = false;
  inspectView.addEventListener("pointerdown", function (e) {
    if (!inspectEl.classList.contains("is-zoom")) return;
    drag = { x: e.clientX, y: e.clientY, l: inspectView.scrollLeft, t: inspectView.scrollTop }; moved = false;
    try { inspectView.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    inspectEl.classList.add("is-drag");
  });
  inspectView.addEventListener("pointermove", function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
    inspectView.scrollLeft = drag.l - dx; inspectView.scrollTop = drag.t - dy;
  });
  var endDrag = function () { drag = null; inspectEl.classList.remove("is-drag"); };
  inspectView.addEventListener("pointerup", endDrag);
  inspectView.addEventListener("pointercancel", endDrag);
  inspectView.addEventListener("click", function (e) {
    if (moved) { moved = false; return; }
    var zoomed = inspectEl.classList.contains("is-zoom");
    if (!zoomed && e.target !== inspectImg) { closeInspect(); return; }
    var r = inspectImg.getBoundingClientRect();
    var fx = clamp((e.clientX - r.left) / r.width, 0, 1), fy = clamp((e.clientY - r.top) / r.height, 0, 1);
    if (!zoomed) {
      var natural = +inspectImg.getAttribute("data-w") || 2000;
      inspectImg.style.setProperty("--zw", Math.max(natural, Math.round(inspectView.clientWidth * 1.6)) + "px");
    }
    inspectEl.classList.toggle("is-zoom", !zoomed);
    if (!zoomed) requestAnimationFrame(function () {
      var r2 = inspectImg.getBoundingClientRect();
      inspectView.scrollLeft = fx * r2.width - inspectView.clientWidth / 2 + 24;
      inspectView.scrollTop = fy * r2.height - inspectView.clientHeight / 2 + 24;
    });
  });

  /* ---- Tastiera: Esc, frecce, focus trap ------------------------------- */
  function trapFocus(e, root) {
    var f = $$('button, a[href], [tabindex]:not([tabindex="-1"])', root).filter(function (el) { return !el.disabled && el.offsetParent !== null; });
    if (!f.length) return;
    var a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
  document.addEventListener("keydown", function (e) {
    if (!inspectEl.hidden) {
      if (e.key === "Escape") { e.preventDefault(); closeInspect(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); stepInspect(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); stepInspect(-1); }
      else if (e.key === "Tab") trapFocus(e, inspectEl);
      return;
    }
    if (caseEl.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); closeCase(); return; }
    if (e.key === "Tab") { trapFocus(e, caseEl); return; }
    if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && !e.altKey && !e.ctrlKey && !e.metaKey) {
      var t = e.target;
      if (t && t.closest && t.closest("[data-keys], input, textarea, select")) return;   // i moduli usano le frecce al loro interno
      e.preventDefault(); (e.key === "ArrowRight" ? $("#caseNext") : $("#casePrev")).click();
    }
  });

  /* =======================================================================
     MODULI SU MISURA — ogni progetto può avere la sua esperienza interattiva:
     assets/js/modules/<nome>.js + assets/css/modules/<nome>.css, scaricati
     solo quando si apre il caso. Guida: tools/MODULI.md
     ======================================================================= */
  var modLoads = {};
  function loadFile(tag, url) {
    return new Promise(function (res, rej) {
      var el = document.createElement(tag);
      if (tag === "link") { el.rel = "stylesheet"; el.href = url; } else { el.src = url; el.async = false; }
      el.onload = function () { res(el); };
      el.onerror = function () { el.remove(); rej(new Error("impossibile caricare " + url)); };
      document.head.appendChild(el);
    });
  }
  function loadModule(name) {
    if (!modLoads[name]) {
      var q = "?v=" + VER;
      modLoads[name] = Promise.all([
        loadFile("link", "assets/css/modules/" + name + ".css" + q).catch(function () { /* stile facoltativo */ }),
        loadFile("script", "assets/js/modules/" + name + ".js" + q)
      ]).then(function () {
        var def = IDL.modules[name];
        if (!def) throw new Error("modulo non registrato: " + name);
        return (def.deps || []).reduce(function (pr, d) {
          return pr.then(function () { return loadFile("script", d + q); });
        }, Promise.resolve()).then(function () { return def; });
      });
      modLoads[name].catch(function () { delete modLoads[name]; });
    }
    return modLoads[name];
  }

  function mountModule(p, slot) {
    loadModule(p.module).then(function (def) {
      if (current !== p || !slot.isConnected) return;
      var ctx = caseCtx;
      var tmp = document.createElement("div");
      tmp.innerHTML = def.html(ctx) || "";
      var root = tmp.firstElementChild;
      if (!root) { slot.remove(); renumber(); return; }
      root.classList.add("mod");
      root.setAttribute("data-mod", p.module);
      slot.replaceWith(root);
      ctx.root = root;
      renumber();
      observeCase(root);
      try { if (def.init) def.init(root, ctx); }
      catch (err) { if (window.console) console.error("[modulo " + p.module + "]", err); }
      root.setAttribute("data-ready", "");
      if (pendingCaseY != null) { caseScroll.scrollTop = pendingCaseY; pendingCaseY = null; }
    }).catch(function (err) {
      if (slot.isConnected) { slot.remove(); renumber(); }
      if (window.console) console.warn("[modulo " + p.module + "]", err);
    });
  }

  /* ---- Strumenti per i moduli ------------------------------------------- */
  var EZ = {
    inOut: ease,
    out: function (t) { return 1 - Math.pow(1 - t, 3); },
    "in": function (t) { return t * t * t; },
    outQuart: function (t) { return 1 - Math.pow(1 - t, 4); },
    outBack: function (t) { var c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
    outExpo: function (t) { return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t); },
    inOutSine: function (t) { return -(Math.cos(Math.PI * t) - 1) / 2; }
  };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var range = function (v, a, b) { return clamp((v - a) / (b - a), 0, 1); };
  function rgbOf(c) {
    if (Array.isArray(c)) return c;
    var m = /^#?([0-9a-f]{6})$/i.exec(c || ""); if (!m) return [0, 0, 0];
    var n = parseInt(m[1], 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function mixColor(a, b, t) {
    var A = rgbOf(a), B = rgbOf(b);
    return "rgb(" + Math.round(lerp(A[0], B[0], t)) + "," + Math.round(lerp(A[1], B[1], t)) + "," + Math.round(lerp(A[2], B[2], t)) + ")";
  }

  /* Il contesto che ogni modulo riceve: html(ctx) e init(root, ctx).
     ctx.scrub(el, fn, opts) è il cuore: chiama fn(p) con p da 0 a 1 mentre si scorre.
       mode "pin"   (predefinito) el è un contenitore alto con uno stage sticky: p va da 0 (inizio) a 1 (fine)
       mode "cross" p va da 0 (el entra dal basso) a 1 (el esce in alto)
       mode "enter" p va da 0 (el entra dal basso) a 1 (il suo bordo alto arriva in cima)
       opts.smooth  inerzia 0..1 (predefinito .16, 0 = segue lo scroll alla lettera)
       opts.layout  funzione di misura, richiamata prima del primo frame e a ogni resize (return false = riprova)
       opts.static  valore di p usato con "riduci animazioni" (predefinito 1); el riceve la classe is-static */
  function moduleCtx(p) {
    var items = [], raf = 0, lastT = 0, lastTop = caseScroll.scrollTop, vel = 0;
    var nosmooth = !!window.IDL_NOSMOOTH;
    function req() { if (!raf) raf = requestAnimationFrame(frame); }
    function frame(t) {
      raf = 0;
      var dt = lastT ? Math.min(64, Math.max(1, t - lastT)) : 16.7; lastT = t;
      var top = caseScroll.scrollTop, inst = (top - lastTop) * (16.7 / dt); lastTop = top;
      vel += (inst - vel) * 0.3;
      if (Math.abs(vel) < 0.02) vel = 0;
      var again = vel !== 0, i, it;
      var sr = caseScroll.getBoundingClientRect(), vh = caseScroll.clientHeight;
      for (i = 0; i < items.length; i++) {          // 1) letture
        it = items[i]; it.skip = false;
        if (!it.laid) {
          if (it.layout && it.layout() === false) { it.skip = true; again = true; continue; }
          it.laid = true; it.force = true;
        }
        var r = it.el.getBoundingClientRect(), y = r.top - sr.top, h = r.height, pr;
        if (!h && !r.width) { it.skip = true; continue; }
        if (it.mode === "pin") pr = h > vh ? -y / (h - vh) : (y <= 0 ? 1 : 0);
        else if (it.mode === "enter") pr = (vh - y) / vh;
        else pr = (vh - y) / (vh + h);
        it.target = clamp(pr, 0, 1);
      }
      for (i = 0; i < items.length; i++) {          // 2) scritture
        it = items[i]; if (it.skip) continue;
        if (it.cur == null || !it.smooth) it.cur = it.target;
        else {
          var k = 1 - Math.pow(1 - it.smooth, dt / 16.7);
          it.cur += (it.target - it.cur) * k;
          if (Math.abs(it.target - it.cur) < 0.0005) it.cur = it.target; else again = true;
        }
        if (it.force || it.cur !== it.last || (it.velocity && vel !== it.lastV)) {
          it.force = false; it.last = it.cur; it.lastV = vel;
          try { it.fn(it.cur, { v: vel, vh: vh, target: it.target }); }
          catch (err) { if (window.console) console.error(err); }
        }
      }
      if (again) req();
    }
    var onScroll = function () { req(); };
    var onResize = function () { items.forEach(function (it) { it.laid = false; }); req(); };
    caseScroll.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onCleanup(function () { caseScroll.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); cancelAnimationFrame(raf); items = []; });

    var ctx = {
      project: p, slug: p.slug, plates: p.plates, accent: p.accent,
      lang: lang, t: function (it, en) { return lang === "en" && en != null ? en : it; },
      reduce: reduce, finePointer: finePointer, scroller: caseScroll, root: null,
      esc: esc, escA: escA, pad2: pad2, clamp: clamp, lerp: lerp, range: range, ease: EZ, mix: mixColor, rgb: rgbOf,
      H: H, plateImg: plateImg, onCleanup: onCleanup,
      asset: function (f) { return "assets/projects/" + p.slug + "/module/" + f; },
      bp: function () { var w = caseScroll.clientWidth; return w <= 560 ? "mobile" : (w <= 1024 ? "tablet" : "desktop"); },
      velocity: function () { return vel; },
      on: function (target, type, fn, o) { target.addEventListener(type, fn, o); onCleanup(function () { target.removeEventListener(type, fn, o); }); },
      every: function (ms, fn) { var id = setInterval(fn, ms); onCleanup(function () { clearInterval(id); }); return id; },
      after: function (ms, fn) { var id = setTimeout(fn, ms); onCleanup(function () { clearTimeout(id); }); return id; },
      inView: function (el, onIn, onOut, o) {
        o = o || {};
        if (!("IntersectionObserver" in window)) { if (onIn) onIn(); return null; }
        var io = new IntersectionObserver(function (es) {
          es.forEach(function (en) { if (en.isIntersecting) { if (onIn) onIn(en); } else if (onOut) onOut(en); });
        }, { root: caseScroll, threshold: o.threshold == null ? 0.25 : o.threshold, rootMargin: o.margin || "0px" });
        io.observe(el); onCleanup(function () { io.disconnect(); });
        return io;
      },
      loop: function (el, fn) {   // animazione continua, attiva solo mentre el è visibile (mai con "riduci animazioni")
        var on = false, id = 0, last = 0;
        var tick = function (t) { if (!on) return; var dt = last ? Math.min(64, t - last) : 16.7; last = t; fn(t, dt); id = requestAnimationFrame(tick); };
        var start = function () { if (on || reduce) return; on = true; last = 0; id = requestAnimationFrame(tick); };
        var stop = function () { on = false; cancelAnimationFrame(id); };
        ctx.inView(el, start, stop, { threshold: 0 });
        onCleanup(stop);
        return { start: start, stop: stop };
      },
      scrub: function (el, fn, o) {
        o = o || {};
        var it = { el: el, fn: fn, mode: o.mode || "pin", smooth: nosmooth ? 0 : (o.smooth == null ? 0.16 : o.smooth),
          layout: o.layout || null, velocity: !!o.velocity, cur: null, last: null, laid: false, force: true };
        if (reduce) {
          el.classList.add("is-static");
          var st = o["static"] == null ? 1 : o["static"];
          var run = function () {
            if (it.layout && it.layout() === false) { requestAnimationFrame(run); return; }
            fn(st, { v: 0, vh: caseScroll.clientHeight, target: st, isStatic: true });
          };
          requestAnimationFrame(run);
          ctx.on(window, "resize", run);
          return it;
        }
        items.push(it); req();
        return it;
      },
      refresh: function () { items.forEach(function (it) { it.laid = false; }); req(); },
      split: function (txt, cls) {   // lettere in <span style="--i:n"> per animazioni carattere per carattere
        var i = 0, c = cls || "sp";
        return String(txt).split(" ").map(function (w) {
          return '<span class="' + c + '-w">' + w.split("").map(function (ch) {
            return '<span class="' + c + '-c" style="--i:' + (i++) + '">' + esc(ch) + "</span>";
          }).join("") + "</span>";
        }).join(" ");
      }
    };
    return ctx;
  }

  /* ---- Router: #/slug apre il caso, Indietro lo chiude ----------------- */
  function route() {
    var m = /^#\/([\w-]+)/.exec(location.hash);
    var p = m && bySlug(m[1]);
    if (p) { if (!current || current.slug !== p.slug) openCase(p.slug, { push: false }); }
    else if (current) closeCase({ push: false });
  }
  window.addEventListener("popstate", route);
  window.addEventListener("hashchange", route);
  var pendingCaseY = restore && restore.c != null ? restore.c : null;
  route();
  if (restore) {
    if (restore.y) window.scrollTo({ top: restore.y, behavior: "instant" });
    setTimeout(function () { document.documentElement.classList.remove("no-intro"); }, 1400);
  }
})();
