/* PTAM — shared header, footer, accessibility tools, language switch,
   and renderers that turn data.js into page content. No build step. */
(function () {
  "use strict";
  var D = window.PTAM || {};
  var ORG = D.org || {};
  var page = document.body.getAttribute("data-page") || "";
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------------- Navigation ----------------
     Top-level items; an item with "items" becomes a drop-down menu. */
  var NAV = [
    { id: "home", href: "index.html", en: "Home", mr: "मुख्यपृष्ठ" },
    { en: "About Us", mr: "आमच्याबद्दल", items: [
      { id: "about", href: "about.html", en: "About the Association", mr: "असोसिएशनविषयी" },
      { id: "leadership", href: "leadership.html", en: "Office Bearers", mr: "पदाधिकारी" },
      { id: "people", href: "people.html", en: "Founder of Para Throwball", mr: "पॅरा थ्रोबॉलचे जनक" },
      { id: "about-aff", href: "about.html#affiliation", en: "Affiliation & Recognition", mr: "संलग्नता व मान्यता" }
    ] },
    { en: "The Sport", mr: "खेळ", items: [
      { id: "sport", href: "sport.html", en: "Rules of the Game", mr: "खेळाचे नियम" },
      { id: "sport-class", href: "sport.html#team", en: "Classification", mr: "वर्गीकरण" },
      { id: "sport-hist", href: "sport.html#history", en: "History", mr: "इतिहास" }
    ] },
    { en: "Events", mr: "स्पर्धा", items: [
      { id: "events", href: "events.html", en: "Event Calendar", mr: "स्पर्धा दिनदर्शिका" },
      { id: "events-res", href: "events.html#results", en: "Results & Honours", mr: "निकाल व सन्मान" }
    ] },
    { id: "districts", href: "districts.html", en: "District Units", mr: "जिल्हा संघटना" },
    { id: "athletes", href: "athletes.html", en: "Athletes", mr: "खेळाडू" },
    { en: "Media", mr: "माध्यमे", items: [
      { id: "news", href: "news.html", en: "News & Notices", mr: "बातम्या व सूचना" },
      { id: "media", href: "media.html", en: "Press & Videos", mr: "वृत्तपत्र व व्हिडिओ" },
      { id: "gallery", href: "gallery.html", en: "Photo Gallery", mr: "छायाचित्रे" }
    ] },
    { id: "downloads", href: "downloads.html", en: "Downloads", mr: "डाउनलोड" },
    { id: "contact", href: "contact.html", en: "Contact Us", mr: "संपर्क" }
  ];
  /* Flat list used by the footer */
  var LINKS = {};
  NAV.forEach(function (n) { (n.items || [n]).forEach(function (i) { LINKS[i.id] = i; }); });

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function tr(en, mr) { return '<span data-en="' + esc(en) + '" data-mr="' + esc(mr) + '">' + esc(en) + "</span>"; }
  function link(n) {
    return '<li><a href="' + n.href + '"' + (n.id === page ? ' aria-current="page"' : "") + ">" + tr(n.en, n.mr) + "</a></li>";
  }
  function navItem(n, i) {
    if (!n.items) return link(n);
    var active = n.items.some(function (c) { return c.id === page; });
    return '<li class="dd' + (active ? " active" : "") + '"><button type="button" aria-expanded="false" aria-controls="dd' + i + '">' + tr(n.en, n.mr) + '<span class="caret" aria-hidden="true"></span></button><ul id="dd' + i + '">' + n.items.map(link).join("") + "</ul></li>";
  }
  var tag = function (item) { return item && item.placeholder ? '<span class="placeholder-tag">To be updated</span>' : ""; };

  var header =
    '<a class="skip" href="#main">Skip to main content</a>' +
    '<div class="tricolour" aria-hidden="true"></div>' +
    '<div class="accessbar"><div class="wrap">' +
      '<p><a href="about.html#affiliation">' + tr("Affiliated to The Para Throwball Federation of India (R) | Federation recognised by the Paralympic Committee of India", "पॅरा थ्रोबॉल फेडरेशन ऑफ इंडियाशी संलग्न | फेडरेशनला भारतीय पॅरालिम्पिक समितीची मान्यता") + "</a></p>" +
      '<div class="tools" role="group" aria-label="Accessibility and language">' +
        '<a href="#main" class="tool-link">' + tr("Skip to main content", "मुख्य मजकुराकडे जा") + "</a>" +
        '<a href="policies.html#accessibility" class="tool-link">' + tr("Screen reader access", "स्क्रीन रीडर") + "</a>" +
        '<button type="button" data-size="-1" aria-label="A− smaller text">A−</button>' +
        '<button type="button" data-size="0" aria-label="A normal text size">A</button>' +
        '<button type="button" data-size="1" aria-label="A+ larger text">A+</button>' +
        '<button type="button" id="contrastBtn" aria-pressed="false"><span aria-hidden="true">◐</span><span class="visually-hidden">High contrast</span></button>' +
        '<button type="button" id="langBtn" aria-pressed="false" lang="mr">मराठी</button>' +
      "</div>" +
    "</div></div>" +
    '<header class="site-header"><div class="wrap">' +
      '<a class="brand" href="index.html">' +
        '<picture><source srcset="emblem.webp" type="image/webp"><img src="emblem.png" alt="" width="90" height="90"></picture>' +
        '<div class="brand-text"><span class="brand-mr" lang="mr">पॅरा थ्रोबॉल असोसिएशन ऑफ महाराष्ट्र</span>' +
        '<strong class="brand-en">Para Throwball Association of Maharashtra</strong>' +
        '<span class="brand-sub">' + tr("State governing body for Para Throwball · Regd. No. " + (ORG.regNo || "") + " · Affiliated to The Para Throwball Federation of India", "महाराष्ट्रातील पॅरा थ्रोबॉलची राज्यस्तरीय संघटना · नोंदणी क्र. " + (ORG.regNo || "") + " · पॅरा थ्रोबॉल फेडरेशन ऑफ इंडियाशी संलग्न") + "</span></div></a>" +
      '<div class="head-right">' +
      '<div class="head-contact"><span>' + tr("Email", "ईमेल") + '</span><a href="mailto:' + esc(ORG.email) + '">' + esc(ORG.email) + "</a>" +
        '<span>' + tr("Phone", "दूरध्वनी") + '</span><a href="tel:' + esc((ORG.phone || "").replace(/\s/g, "")) + '">' + esc(ORG.phone) + "</a></div>" +
      (ORG.headerPortrait && ORG.headerPortrait.src ? '<figure class="head-portrait"><img src="' + esc(ORG.headerPortrait.src) + '" alt="' + esc(ORG.headerPortrait.en) + '" width="84" height="100"><figcaption>' + tr(ORG.headerPortrait.en, ORG.headerPortrait.mr) + "</figcaption></figure>" : "") +
      "</div>" +
    "</div></header>" +
    '<nav class="mainnav" aria-label="Main"><div class="wrap">' +
      '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="siteNav"><span aria-hidden="true">☰</span> ' + tr("Menu", "मेनू") + "</button>" +
      '<ul id="siteNav">' + NAV.map(navItem).join("") +
        '<li class="reg"><a href="join.html"' + (page === "join" ? ' aria-current="page"' : "") + ">" + tr("Registration", "नोंदणी") + "</a></li>" +
      "</ul>" +
    "</div></nav>" +
    '<div class="ticker" data-render="ticker"></div>';

  var footer =
    '<footer class="site-footer"><div class="wrap"><div class="foot-grid">' +
      '<div><h2>Para Throwball Association of Maharashtra</h2>' +
        "<p>" + esc(ORG.address) + "</p>" +
        '<p>Email: <a href="mailto:' + esc(ORG.email) + '">' + esc(ORG.email) + "</a><br>Phone: " + '<a href="tel:' + esc((ORG.phone || "").replace(/\s/g, "")) + '">' + esc(ORG.phone) + "</a></p>" +
        "<p>" + esc(ORG.registration) + "</p></div>" +
      "<div><h2>Quick links</h2><ul>" + ["about", "leadership", "people", "sport", "events", "districts"].map(function (k) { return '<li><a href="' + LINKS[k].href + '">' + LINKS[k].en + "</a></li>"; }).join("") + "</ul></div>" +
      "<div><h2>Services</h2><ul>" +
        '<li><a href="join.html?role=athlete">Athlete registration</a></li><li><a href="join.html?role=district">District affiliation</a></li><li><a href="join.html?role=referee">Officials\' training</a></li>' +
        '<li><a href="downloads.html">Forms &amp; documents</a></li><li><a href="news.html">Notices</a></li><li><a href="contact.html">Contact us</a></li></ul></div>' +
      "<div><h2>Related links</h2><ul>" +
        (D.recognition ? '<li><a href="' + esc(D.recognition.url) + '" rel="noopener" target="_blank">' + esc(D.recognition.body) + "</a></li>" : "") +
        (D.affiliations || []).filter(function (a) { return !a.self && a.url; }).map(function (a) { return '<li><a href="' + esc(a.url) + '" rel="noopener" target="_blank">' + esc(a.name) + "</a></li>"; }).join("") +
      "</ul></div>" +
    "</div></div>" +
    '<div class="foot-policies"><div class="wrap"><ul>' +
      [["terms", "Terms of use"], ["privacy", "Privacy policy"], ["copyright", "Copyright policy"], ["hyperlinking", "Hyperlinking policy"], ["disclaimer", "Disclaimer"], ["accessibility", "Accessibility statement"], ["help", "Help"]]
        .map(function (p) { return '<li><a href="policies.html#' + p[0] + '">' + p[1] + "</a></li>"; }).join("") +
    "</ul></div></div>" +
    '<div class="foot-base"><div class="wrap"><p>Content owned, updated and maintained by the Para Throwball Association of Maharashtra. © ' + new Date().getFullYear() + ".</p>" +
      '<p>Last updated: <time datetime="' + esc(ORG.lastUpdated || "") + '">' + esc(ORG.lastUpdatedText || "") + "</time></p></div></div>" +
    (ORG.motto ? '<div class="foot-motto"><div class="wrap">' + esc(ORG.motto) + "</div></div>" : "") +
    "</footer>";

  var top = document.getElementById("site-top");
  var bottom = document.getElementById("site-bottom");
  if (top) top.outerHTML = header;
  if (bottom) bottom.outerHTML = footer;

  /* Menu (mobile) + drop-downs */
  var toggle = document.querySelector(".menu-toggle");
  var navList = document.getElementById("siteNav");
  if (toggle && navList) {
    toggle.addEventListener("click", function () {
      var open = navList.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
  }
  var dds = document.querySelectorAll(".mainnav .dd");
  function closeAll(except) {
    dds.forEach(function (d) { if (d !== except) { d.classList.remove("open"); d.querySelector("button").setAttribute("aria-expanded", "false"); } });
  }
  dds.forEach(function (d) {
    var b = d.querySelector("button");
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !d.classList.contains("open");
      closeAll(d);
      d.classList.toggle("open", open);
      b.setAttribute("aria-expanded", open);
    });
  });
  document.addEventListener("click", function () { closeAll(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });

  /* ---------------- Accessibility tools ---------------- */
  var root = document.documentElement;
  var scale = parseFloat(store.get("ptam-scale") || "1");
  function applyScale() { root.style.setProperty("--scale", scale); store.set("ptam-scale", scale); }
  applyScale();
  document.querySelectorAll("[data-size]").forEach(function (b) {
    b.addEventListener("click", function () {
      var d = parseInt(b.getAttribute("data-size"), 10);
      scale = d === 0 ? 1 : Math.min(1.4, Math.max(0.9, +(scale + d * 0.1).toFixed(2)));
      applyScale();
    });
  });
  var cBtn = document.getElementById("contrastBtn");
  function applyContrast(on) { root.classList.toggle("contrast", on); if (cBtn) cBtn.setAttribute("aria-pressed", on); store.set("ptam-contrast", on ? "1" : "0"); }
  applyContrast(store.get("ptam-contrast") === "1");
  if (cBtn) cBtn.addEventListener("click", function () { applyContrast(!root.classList.contains("contrast")); });

  /* ---------------- Language (English / Marathi) ----------------
     Any element with data-mr="..." swaps to Marathi. Add data-mr to
     more elements in the HTML to translate them. */
  var lBtn = document.getElementById("langBtn");
  function applyLang(mr) {
    root.lang = mr ? "mr" : "en";
    document.querySelectorAll("[data-mr]").forEach(function (el) {
      if (!el.hasAttribute("data-en")) el.setAttribute("data-en", el.innerHTML);
      el.innerHTML = mr ? el.getAttribute("data-mr") : el.getAttribute("data-en");
    });
    if (lBtn) { lBtn.textContent = mr ? "English" : "मराठी"; lBtn.lang = mr ? "en" : "mr"; lBtn.setAttribute("aria-pressed", mr); }
    store.set("ptam-lang", mr ? "mr" : "en");
  }
  if (lBtn) lBtn.addEventListener("click", function () { applyLang(root.lang !== "mr"); });

  /* ---------------- Helpers ---------------- */
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function parse(d) { if (!d) return null; var p = d.split("-"); return new Date(+p[0], (+p[1] || 1) - 1, +p[2] || 1); }
  function fmt(d) { var x = parse(d); return x ? x.getDate() + " " + MONTHS[x.getMonth()] + " " + x.getFullYear() : ""; }
  function range(e) {
    if (e.when) return e.when;
    if (!e.start) return "Dates to be announced";
    var a = parse(e.start), b = parse(e.end);
    if (!b || +a === +b) return fmt(e.start);
    if (a.getMonth() === b.getMonth()) return a.getDate() + "–" + b.getDate() + " " + MONTHS[b.getMonth()] + " " + b.getFullYear();
    return fmt(e.start) + " – " + fmt(e.end);
  }
  function dateBlock(e) {
    var raw = e.start || e.end, x = parse(raw);
    if (x && raw.length === 4) return '<div class="date" aria-hidden="true"><b>' + raw + "</b><span>Year</span></div>";
    if (x && raw.length === 7) return '<div class="date" aria-hidden="true"><b>' + MONTHS[x.getMonth()] + "</b><span>" + x.getFullYear() + "</span></div>";
    if (!x) return '<div class="date tba" aria-hidden="true"><b>TBA</b><span>Dates soon</span></div>';
    return '<div class="date" aria-hidden="true"><b>' + x.getDate() + "</b><span>" + MONTHS[x.getMonth()] + " " + x.getFullYear() + "</span></div>";
  }
  function initials(n) { return (n || "").replace(/to be added|name/gi, "").trim().split(/\s+/).map(function (w) { return w[0] || ""; }).slice(0, 2).join("").toUpperCase() || "PT"; }

  /* ---------------- Renderers ---------------- */
  var R = {};

  R.events = function (el) {
    var limit = +el.getAttribute("data-limit") || 0;
    var status = el.getAttribute("data-status");
    var list = (D.events || []).filter(function (e) { return !status || e.status === status; });
    list.sort(function (a, b) {
      var A = parse(a.start || a.end), B = parse(b.start || b.end);
      if (a.status === "past") return (B || 0) - (A || 0);
      if (!A) return 1; if (!B) return -1; return A - B;
    });
    if (limit) list = list.slice(0, limit);
    if (!list.length) { el.innerHTML = '<div class="empty"><h3>No events listed yet</h3><p>New fixtures appear here as soon as the association announces them.</p></div>'; return; }
    el.innerHTML = '<ul class="events">' + list.map(function (e) {
      return '<li class="event" data-level="' + esc(e.level) + '">' + dateBlock(e) +
        '<div><span class="level ' + esc(e.level) + '">' + esc(e.level) + "</span>" + tag(e) +
        "<h3>" + esc(e.title) + "</h3><p><span class=\"where\">" + esc(range(e)) + "</span> · " + esc(e.venue) + (e.city ? ", " + esc(e.city) : "") + "</p>" +
        (e.note ? "<p>" + esc(e.note) + "</p>" : "") +
        (e.contacts ? '<p class="ev-contacts"><strong>For details:</strong> ' + e.contacts.map(function (c) { return esc(c[0]) + " (" + esc(c[1]) + '), <a href="tel:+91' + esc(c[2]) + '">' + esc(c[2]) + "</a>"; }).join("; ") + "</p>" : "") + "</div>" +
        '<div class="cta">' + (e.poster ? '<button type="button" class="btn btn-outline" data-zoom="' + esc(e.poster) + '" data-caption="' + esc(e.title) + ' poster">View poster</button>' : "") +
        (e.status === "upcoming" ? '<a class="btn btn-dark" href="' + esc(e.cta || "join.html?role=athlete") + '">' + esc(e.ctaText || "Register interest") + "</a>" : (e.link ? '<a class="btn btn-ghost" href="' + esc(e.link) + '">' + esc(e.linkText || "Report") + "</a>" : "")) + "</div></li>";
    }).join("") + "</ul>";
  };

  R.eventFilters = function (el) {
    var targets = document.querySelectorAll(el.getAttribute("data-target")), status = document.querySelector(".filter-status");
    var NAMES = { all: "", International: "international", National: "national", State: "state", Camp: "camp" };
    function count(lv) { var n = 0; targets.forEach(function (t) { t.querySelectorAll(".event").forEach(function (r) { if (lv === "all" || r.getAttribute("data-level") === lv) n++; }); }); return n; }
    setTimeout(function () {
    el.querySelectorAll("button").forEach(function (b) { var c = document.createElement("span"); c.className = "f-count"; c.textContent = count(b.getAttribute("data-level")); b.appendChild(document.createTextNode(" ")); b.appendChild(c); });
    function apply(lv) {
      var total = 0;
      targets.forEach(function (t) {
        var shown = 0;
        t.querySelectorAll(".event").forEach(function (row) { var on = lv === "all" || row.getAttribute("data-level") === lv; row.hidden = !on; if (on) shown++; });
        total += shown;
        var msg = t.querySelector(".filter-empty");
        if (!msg) { msg = document.createElement("p"); msg.className = "filter-empty"; t.appendChild(msg); }
        msg.hidden = shown > 0;
        msg.textContent = shown ? "" : (t.id === "upcoming" ? "No upcoming " + NAMES[lv] + " events right now. See recent events below." : "No recent " + NAMES[lv] + " events.");
      });
      if (status) status.textContent = lv === "all" ? "" : "Showing " + total + " " + NAMES[lv] + " event" + (total === 1 ? "" : "s") + ".";
    }
    el.addEventListener("click", function (ev) {
      var b = ev.target.closest("button"); if (!b) return;
      el.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      apply(b.getAttribute("data-level"));
    });
    var want = new URLSearchParams(location.search).get("level");
    if (want) { var wb = el.querySelector('[data-level="' + want.replace(/[^A-Za-z]/g, "") + '"]'); if (wb) wb.click(); }
    }, 0);
  };

  R.results = function (el) {
    var rows = D.results || [];
    el.innerHTML = '<div class="table-wrap" tabindex="0" role="region" aria-label="Medal results table"><table><caption class="visually-hidden">Medal results</caption><thead><tr><th scope="col">Event</th><th scope="col">Category</th><th scope="col">Gold</th><th scope="col">Silver</th><th scope="col">Bronze</th></tr></thead><tbody>' +
      rows.map(function (r) {
        function cell(v) { v = esc(v); return r.highlight ? v.replace(esc(r.highlight), "<strong>" + esc(r.highlight) + "</strong>") : v; }
        return "<tr><td>" + esc(r.event) + tag(r) + "</td><td>" + esc(r.category) + "</td><td>" + cell(r.gold) + "</td><td>" + cell(r.silver) + "</td><td>" + cell(r.bronze) + "</td></tr>"; }).join("") +
      "</tbody></table></div>";
  };

  R.leadership = function (el) {
    var limit = +el.getAttribute("data-limit") || 0;
    var list = D.leadership || [];
    if (limit) list = list.slice(0, limit);
    el.innerHTML = list.map(function (p) {
      return '<article class="person' + (p.photo ? "" : " text-only") + '">' + (p.photo ? '<div class="portrait"><img src="' + esc(p.photo) + '" alt="Portrait of ' + esc(p.name) + '" loading="lazy"></div>' : "") +
        '<p class="role">' + esc(p.role) + "</p><h3>" + esc(p.name) + tag(p) + "</h3>" + (p.city ? "<p>" + esc(p.city) + "</p>" : "") + "</article>";
    }).join("");
  };

  R.committees = function (el) {
    el.innerHTML = (D.committees || []).map(function (c) {
      return '<div class="feature"><h3>' + esc(c.name) + "</h3><p>" + esc(c.job) + "</p><p><strong>Chair:</strong> " + esc(c.lead) + tag(c) + "</p></div>";
    }).join("");
  };

  R.patrons = function (el) {
    el.innerHTML = (D.patrons || []).map(function (p) { return "<li><strong>" + esc(p.name) + "</strong> — " + esc(p.role) + "</li>"; }).join("");
  };

  R.news = function (el) {
    var limit = +el.getAttribute("data-limit") || 0;
    var list = (D.news || []).slice().sort(function (a, b) { return (parse(b.date) || 0) - (parse(a.date) || 0); });
    if (limit) list = list.slice(0, limit);
    el.innerHTML = list.map(function (n, i) {
      var lead = i === 0 && el.hasAttribute("data-lead");
      return '<article class="news-card' + (lead ? " news-lead" : "") + '"><span class="tag">' + esc(n.tag) + "</span>" + tag(n) +
        "<h3>" + esc(n.title) + "</h3>" + (n.date ? '<time datetime="' + esc(n.date) + '">' + fmt(n.date) + "</time>" : "") + "<p>" + esc(n.body) + "</p>" + (n.link ? '<p><a class="more-link" href="' + esc(n.link) + '">Read more</a></p>' : "") + "</article>";
    }).join("");
  };

  R.districts = function (el) {
    var contacts = D.districtContacts || {};
    var detail = document.getElementById("districtDetail");
    el.innerHTML = (D.divisions || []).map(function (v) {
      return '<section class="division" aria-labelledby="div-' + esc(v.name).replace(/\W/g, "") + '"><h3 id="div-' + esc(v.name).replace(/\W/g, "") + '">' + esc(v.name) + " <small>" + v.districts.length + ' districts</small></h3><ul class="chips">' +
        v.districts.map(function (d) { return '<li><button type="button" data-d="' + esc(d) + '" data-v="' + esc(v.name) + '"' + (contacts[d] ? ' class="has-unit"' : "") + ">" + esc(d) + "</button></li>"; }).join("") +
        "</ul></section>";
    }).join("");
    el.addEventListener("click", function (ev) {
      var b = ev.target.closest("button[data-d]"); if (!b || !detail) return;
      var d = b.getAttribute("data-d"), c = contacts[d];
      detail.hidden = false;
      detail.innerHTML = "<h3>" + esc(d) + "</h3><p>" + esc(b.getAttribute("data-v")) + " division. " +
        (c ? "District secretary: <strong style=\"color:#fff\">" + esc(c.secretary) + "</strong>" + (c.phone ? " · " + esc(c.phone) : "") :
          'No district unit is affiliated yet. <a style="color:#fff" href="join.html?role=district">Start the ' + esc(d) + " unit</a>.") + "</p>";
      detail.focus();
    });
    var search = document.getElementById("districtSearch");
    if (search) search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      el.querySelectorAll("button[data-d]").forEach(function (b) { b.parentNode.hidden = q && b.getAttribute("data-d").toLowerCase().indexOf(q) < 0; });
    });
  };

  R.athletes = function (el) {
    el.innerHTML = (D.athletes || []).map(function (a) {
      return '<article class="person"><div class="portrait">' + (a.photo ? '<img src="' + esc(a.photo) + '" alt="Portrait of ' + esc(a.name) + '" loading="lazy">' : a.placeholder ? '<svg class="silhouette" viewBox="0 0 100 110" aria-hidden="true"><circle cx="50" cy="30" r="24"/><path d="M4 110c0-28 20-48 46-48s46 20 46 48z"/></svg>' : '<span class="initials" aria-hidden="true">' + esc(initials(a.name)) + "</span>") +
        '</div><p class="role">' + esc(a.category) + " · " + esc(a.district) + "</p><h3>" + esc(a.name) + tag(a) + "</h3><p>" + esc(a.honours) + "</p></article>";
    }).join("");
  };

  R.gallery = function (el) {
    var items = D.gallery || [];
    if (!items.length) {
      el.innerHTML = '<div class="empty"><h3>Photos from our first state event will appear here</h3><p>Have pictures from a district match or camp? Send them to <a href="mailto:' + esc(ORG.email) + '">' + esc(ORG.email) + "</a> with the event name and the photographer's name.</p></div>";
      return;
    }
    var albums = [], byAlbum = {};
    items.forEach(function (g, i) { var a = g.album || "Photos"; if (!byAlbum[a]) { byAlbum[a] = []; albums.push(a); } byAlbum[a].push(i); });
    el.innerHTML = albums.map(function (a) {
      return '<section class="album"><h2 class="album-title">' + esc(a) + ' <span>' + byAlbum[a].length + ' photos</span></h2><div class="gallery">' + byAlbum[a].map(function (i) {
        var g = items[i];
        return '<figure><button type="button" data-i="' + i + '" aria-label="Open photo: ' + esc(g.caption) + '"><img src="' + esc(g.thumb || g.src) + '" alt="' + esc(g.caption) + '" loading="lazy"></button><figcaption>' + esc(g.caption) + "</figcaption></figure>";
      }).join("") + "</div></section>";
    }).join("") +
      '<div class="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer"><button type="button">Close</button><div><img alt=""><p></p></div></div>';
    var lb = el.querySelector(".lightbox"), img = lb.querySelector("img"), cap = lb.querySelector("p"), close = lb.querySelector("button"), last;
    el.addEventListener("click", function (ev) {
      var b = ev.target.closest("button[data-i]"); if (!b) return;
      var g = items[+b.getAttribute("data-i")]; last = b;
      img.src = g.src; img.alt = g.caption; cap.textContent = g.caption; lb.classList.add("open"); close.focus();
    });
    function shut() { lb.classList.remove("open"); if (last) last.focus(); }
    close.addEventListener("click", shut);
    lb.addEventListener("click", function (e) { if (e.target === lb) shut(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && lb.classList.contains("open")) shut(); });
  };

  R.downloads = function (el) {
    var groups = {};
    (D.downloads || []).forEach(function (d) { (groups[d.group] = groups[d.group] || []).push(d); });
    el.innerHTML = Object.keys(groups).map(function (g) {
      return '<section class="section-block" style="margin-bottom:2.5rem"><h2 style="font-size:var(--step-3)">' + esc(g) + '</h2><div class="grid grid-2">' +
        groups[g].map(function (d) {
          var href = d.file ? ' href="' + esc(d.file) + '"' + (d.external ? ' rel="noopener" target="_blank"' : " download") : ' aria-disabled="true"';
          return '<a class="doc"' + href + '><span class="ft">' + esc(d.type) + "</span><div><strong>" + esc(d.title) + tag(d) + "</strong><span>" + (d.external ? "Opens on the World Para Throwball website" : d.file ? "Download " + esc(d.type) : "Will be published here soon") + "</span></div></a>";
        }).join("") + "</div></section>";
    }).join("");
  };

  R.partners = function (el) {
    var list = D.partners || [];
    if (!list.length) { el.innerHTML = '<div class="empty"><h3>Partner with Para Throwball in Maharashtra</h3><p>Sponsors\' logos appear here. <a href="join.html?role=sponsor">Become a sponsor</a>.</p></div>'; return; }
    el.innerHTML = list.map(function (p) {
      return '<a href="' + esc(p.url) + '" rel="noopener" target="_blank">' + (p.logo ? '<img src="' + esc(p.logo) + '" alt="" height="40">' : "") + "<span>" + esc(p.name) + "<small>Opens their website</small></span></a>";
    }).join("");
  };

  R.contact = function (el) {
    el.innerHTML =
      "<h3>Association office</h3><p>" + esc(ORG.address) + "</p>" +
      '<p><strong>Email</strong><br><a href="mailto:' + esc(ORG.email) + '">' + esc(ORG.email) + "</a></p>" +
      '<p><strong>Phone</strong><br><a href="tel:' + esc((ORG.phone || "").replace(/\s/g, "")) + '">' + esc(ORG.phone) + "</a></p>" +
      (ORG.whatsapp ? '<p><a class="btn btn-dark" href="https://wa.me/' + esc(ORG.whatsapp) + '">Message us on WhatsApp</a></p>' : "") +
      (ORG.mapEmbed ? '<iframe title="Map to the association office" src="' + esc(ORG.mapEmbed) + '" style="width:100%;height:280px;border:0;border-radius:14px" loading="lazy"></iframe>' : "");
  };

  R.count = function (el) {
    var k = el.getAttribute("data-key");
    var v = { districts: (D.divisions || []).reduce(function (n, d) { return n + d.districts.length; }, 0), divisions: (D.divisions || []).length }[k];
    if (v != null) el.textContent = v;
  };

  /* ---- Affiliation chain: World → Asia → India → Maharashtra ---- */
  R.affiliations = function (el) {
    var list = D.affiliations || [], rc = D.recognition;
    var recog = rc ? '<div class="recog"><div class="badge">' + (rc.logo ? '<img src="' + esc(rc.logo) + '" alt="' + esc(rc.body) + ' logo">' : '<span class="mono" aria-hidden="true">' + esc(rc.short) + "</span>") + "</div>" +
      '<div><p class="lvl">' + esc(rc.label || "Recognition") + '</p><h3>' + (rc.url ? '<a href="' + esc(rc.url) + '" rel="noopener" target="_blank">' + esc(rc.body) + "</a>" : esc(rc.body)) + "</h3><p>" + esc(rc.text) + "</p></div>" +
      (rc.letter ? '<a class="btn btn-ghost" href="' + esc(rc.letter) + '">View recognition letter</a>' : '<span class="placeholder-tag">Letter to be uploaded</span>') + "</div>" : "";
    el.innerHTML = recog + '<ol class="chain">' + list.map(function (a) {
      var badge = a.logo ? '<img src="' + esc(a.logo) + '" alt="' + esc(a.name) + ' logo" loading="lazy">' : '<span class="mono" aria-hidden="true">' + esc(a.short) + "</span>";
      var name = a.url && !a.self ? '<a href="' + esc(a.url) + '" rel="noopener" target="_blank">' + esc(a.name) + "</a>" : esc(a.name);
      return '<li class="tier' + (a.self ? " self" : "") + (a.wide ? " wide" : "") + '"><div class="badge">' + badge + '</div><p class="lvl">' + esc(a.level) + "</p><h3>" + name + "</h3><p>" + esc(a.role) + "</p></li>";
    }).join("") + "</ol>" +
      '<div class="aff-meta"><p><strong>' + esc(ORG.affiliation) + ".</strong> " + esc(ORG.affiliationNo || "") + "</p>" +
      (ORG.affiliationCertificate ? '<button type="button" class="btn btn-primary" data-zoom="' + esc(ORG.affiliationCertificate) + '" data-caption="PTFI affiliation certificate, Ref. No. PTFI/SEL-NOT/2026/09">View affiliation certificate</button>' : '<span class="placeholder-tag">Certificate to be uploaded</span>') + "</div>";
  };

  R.reach = function (el) {
    el.innerHTML = (D.reach || []).map(function (r) {
      return '<div class="reach-item"><b>' + esc(r.value) + "</b><p>" + esc(r.label) + '</p><small>Source: ' + esc(r.source) + "</small></div>";
    }).join("");
  };

  /* ---- Next event countdown (hero) ---- */
  R.nextUp = function (el) {
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var up = (D.events || []).filter(function (e) { return e.status === "upcoming"; });
    var dated = up.filter(function (e) { var d = parse(e.start); return d && d >= today && e.start.length > 7; })
      .sort(function (a, b) { return parse(a.start) - parse(b.start); });
    var e = dated[0] || up[0];
    if (!e) { el.hidden = true; return; }
    var n = dated[0] ? Math.round((parse(e.start) - today) / 864e5) : null;
    el.innerHTML = '<span class="n">' + (n === null ? "TBA" : n === 0 ? "Today" : n + "<small>" + (n === 1 ? "day to go" : "days to go") + "</small>") + "</span>" +
      "<strong>Next: " + esc(e.title) + "</strong><span>" + esc(range(e)) + " · " + esc(e.city || e.venue) + "</span>";
  };

  /* ---- Home page: countdown to the next featured event ---- */
  R.countdown = function (el) {
    var now = Date.now();
    var list = (D.events || []).filter(function (e) { return e.featured && e.status === "upcoming" && e.startsAt && Date.parse(e.startsAt) > now; })
      .sort(function (a, b) { return Date.parse(a.startsAt) - Date.parse(b.startsAt); });
    var e = list[0];
    if (!e) { el.closest("section").hidden = true; return; }
    var t0 = Date.parse(e.startsAt);
    var g = new Date(t0).toISOString().replace(/[-:]|\.\d{3}/g, ""), g2 = new Date(t0 + 9 * 36e5).toISOString().replace(/[-:]|\.\d{3}/g, "");
    var gcal = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(e.title) + "&dates=" + g + "/" + g2 +
      "&location=" + encodeURIComponent(e.venue + ", " + e.city) + "&details=" + encodeURIComponent(e.note || "");
    function unit(cls, en, mr) { return '<div class="cd-unit ' + cls + '"><b>00</b><span>' + tr(en, mr) + "</span></div>"; }
    el.innerHTML = '<div class="cd-info"><p class="cd-tag">' + tr("Coming up next", "पुढील स्पर्धा") + ' · <span class="level ' + esc(e.level) + '">' + esc(e.level) + "</span></p>" +
      "<h2>" + esc(e.title) + "</h2>" + (e.organiserLogo ? '<p class="cd-org"><img src="' + esc(e.organiserLogo) + '" alt="" width="400" height="400" loading="lazy"><span class="cd-org-txt"><small>' + tr("Under the aegis of the", "यांच्या अधिपत्याखाली") + "</small><strong>" + esc(e.organiser || "") + "</strong></span></p>" : "") + '<ul class="cd-meta"><li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>' + esc(e.venue) + ", " + esc(e.city) + "</li>" +
      '<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 10.4 3.5 2.1-.8 1.3L11 13V7h2v5.4z"/></svg><span><strong>Starts:</strong> ' + esc(e.when ? e.when.replace(/^Starts /, "") : range(e)) + "</span></li></ul></div>" +
      '<div class="cd-box"><p class="cd-label">' + tr("Championship begins in", "स्पर्धा सुरू होण्यास") + '</p><div class="cd-clock" role="timer" aria-live="off">' +
      unit("d", "Days", "दिवस") + '<i aria-hidden="true">:</i>' + unit("h", "Hours", "तास") + '<i aria-hidden="true">:</i>' + unit("m", "Minutes", "मिनिटे") + '<i aria-hidden="true">:</i>' + unit("s", "Seconds", "सेकंद") + "</div>" +
      '<p class="visually-hidden cd-sr"></p><div class="cd-actions">' +
      (e.ics ? '<a class="btn cd-cal" href="' + esc(e.ics) + '" download><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7zM5 9h14v11H5V9zm6 2v3H8v2h3v3h2v-3h3v-2h-3v-3h-2z"/></svg>' + tr("Add to calendar", "दिनदर्शिकेत जोडा") + "</a>" : "") +
      '<a class="cd-gcal" href="' + esc(gcal) + '" rel="noopener" target="_blank">' + tr("Add to Google Calendar", "Google Calendar मध्ये जोडा") + "</a></div></div>";
    var B = { d: el.querySelector(".d b"), h: el.querySelector(".h b"), m: el.querySelector(".m b"), s: el.querySelector(".s b") }, sr = el.querySelector(".cd-sr");
    function p2(n) { return (n < 10 ? "0" : "") + n; }
    function upd() {
      var left = Math.max(0, t0 - Date.now()), sec = Math.floor(left / 1000);
      var d = Math.floor(sec / 86400), h = Math.floor(sec % 86400 / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
      B.d.textContent = d; B.h.textContent = p2(h); B.m.textContent = p2(m); B.s.textContent = p2(s);
      sr.textContent = d + " days, " + h + " hours and " + m + " minutes to go.";
      if (!left) clearInterval(iv);
    }
    var iv = setInterval(upd, 1000); upd();
  };

  /* ---- Interactive rally demo ---- */
  R.rally = function (el) {
    /* Sitting Para Throwball, from the WPTF rulebook: court 10 m x 6 m, 60 cm neutral box
       at the net, seven players a side in a 2-3-2 formation, position 7 serves, and the
       team that loses a point rotates (1→2→…→7, 7→1). Drawn at 52 px per metre. */
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var X0 = 60, Y0 = 44, M = 52, W = 10 * M, H = 6 * M, NET = X0 + W / 2;
    function at(mx, my) { return [X0 + mx * M, Y0 + my * M]; }
    /* Team A plays the left half facing right. Index = position number - 1. */
    var A = [at(4.15, 1.9), at(4.15, 4.1), at(2.75, 1), at(2.75, 3), at(2.75, 5), at(0.9, 1.9), at(0.9, 4.1)];
    var B = A.map(function (p) { return [2 * NET - p[0], 2 * (Y0 + H / 2) - p[1]]; });
    var SERVE_FROM = [X0 - 24, A[6][1]];
    var STEPS = [
      { t: "Serve", d: "The player in position 7 serves from the service zone behind the end line, seated, with one action from shoulder level, within 5 seconds of the whistle. A serve that touches the net loses the service.", from: SERVE_FROM, to: B[3], peak: 20, hi: "A:6", serve: true },
      { t: "Catch", d: "One Team B player catches it with both hands in a single clean touch. A fumble, a one-handed catch, or the ball touching the body is a foul.", from: B[3], to: B[3], hi: "B:3" },
      { t: "Throw back", d: "Still seated, with buttocks on the floor, the catcher throws it back one-handed from above the shoulder, within 3 seconds and from the same side the ball was caught.", from: B[3], to: at(1.9, 3), peak: 14, hi: "B:3" },
      { t: "Point", d: "The ball lands in Team A's court. Point to Team B. Every rally scores a point; a set goes to 21 with a two-point lead.", from: at(1.9, 3), to: at(1.9, 3), hi: "floor", point: "B" },
      { t: "Rotate", d: "Team A lost the point, so Team A rotates: each player moves up one position and the player in position 7 moves to position 1. Forgetting to rotate gives the opponents a point.", from: at(1.9, 3), to: at(1.9, 3), rotate: "A" }
    ];
    function dots(arr, team) {
      return arr.map(function (p, i) { return '<g class="pl ' + team + '" data-id="' + team + i + '" style="transform:translate(' + p[0] + 'px,' + p[1] + 'px)"><circle r="15"/><text y="5">' + (i + 1) + "</text></g>"; }).join("");
    }
    var lab = function (x, y, t, a) { return '<text class="lbl" x="' + x + '" y="' + y + '" text-anchor="' + (a || "middle") + '">' + t + "</text>"; };
    el.innerHTML =
      '<div class="rally-stage"><div class="score" aria-live="polite"><span>Team A <b data-s="A">0</b></span><span>Team B <b data-s="B">0</b></span></div>' +
      '<svg viewBox="0 0 640 410" role="img" aria-label="Animated sitting Para Throwball court, 10 by 6 metres, seven players a side, showing one rally and a rotation">' +
      '<rect class="zone" x="' + (X0 - 44) + '" y="' + Y0 + '" width="44" height="' + H + '"/><rect class="zone" x="' + (X0 + W) + '" y="' + Y0 + '" width="44" height="' + H + '"/>' +
      '<rect class="floor" x="' + X0 + '" y="' + Y0 + '" width="' + W + '" height="' + H + '" rx="2"/>' +
      '<rect class="box" x="' + (NET - 0.3 * M) + '" y="' + Y0 + '" width="' + 0.6 * M + '" height="' + H + '"/>' +
      '<line class="netl" x1="' + NET + '" y1="' + (Y0 - 14) + '" x2="' + NET + '" y2="' + (Y0 + H + 14) + '"/>' +
      lab(NET, Y0 - 20, "Net 1.20 m · neutral box 60 cm") + lab(X0 + W / 2, Y0 + H + 34, "10 m") + lab(X0 + W + 52, Y0 + H / 2 + 4, "6 m", "start") +
      lab(X0 - 22, Y0 + H + 18, "Service zone") +
      '<path class="trail" d=""/><circle class="mark" cx="0" cy="0" r="0"/>' + dots(A, "A") + dots(B, "B") +
      '<circle class="ball" r="10" cx="' + SERVE_FROM[0] + '" cy="' + SERVE_FROM[1] + '"/></svg></div>' +
      '<div class="rally-panel"><ol class="rally-steps">' + STEPS.map(function (s, i) { return '<li><button type="button" data-step="' + i + '"><span>' + (i + 1) + "</span>" + s.t + "</button></li>"; }).join("") + "</ol>" +
      '<p class="rally-text" aria-live="polite"></p><div class="rally-ctl"><button type="button" class="btn btn-primary" data-act="play">Play the rally</button><button type="button" class="btn btn-ghost" data-act="next">Next step</button></div>' +
      '<p class="rally-note">Drawn to scale from the WPTF rulebook. Numbers are positions: 2-3-2 formation, position 7 serves.</p></div>';
    var svg = el.querySelector("svg"), ball = svg.querySelector(".ball"), trail = svg.querySelector(".trail"), mark = svg.querySelector(".mark");
    var text = el.querySelector(".rally-text"), cur = -1, timer = null, raf = null, score = { A: 0, B: 0 }, rot = { A: 0, B: 0 };
    function place() {
      ["A", "B"].forEach(function (t) {
        var pos = t === "A" ? A : B;
        for (var k = 0; k < 7; k++) { var p = pos[(k + rot[t]) % 7]; svg.querySelector('[data-id="' + t + k + '"]').style.transform = "translate(" + p[0] + "px," + p[1] + "px)"; }
      });
    }
    function setBall(x, y) { ball.setAttribute("cx", x); ball.setAttribute("cy", y); }
    function fly(s, done) {
      var f = s.from, t = s.to, cx = (f[0] + t[0]) / 2, cy = s.peak != null ? s.peak : (f[1] + t[1]) / 2;
      cancelAnimationFrame(raf);
      if (f[0] === t[0] && f[1] === t[1]) { setBall(t[0], t[1]); trail.setAttribute("d", ""); if (done) done(); return; }
      trail.setAttribute("d", "M" + f + " Q" + cx + "," + cy + " " + t);
      if (reduce) { setBall(t[0], t[1]); if (done) done(); return; }
      var t0 = null, dur = 900;
      (function step(ts) {
        t0 = t0 || ts; var k = Math.min(1, (ts - t0) / dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, u = 1 - e;
        setBall(u * u * f[0] + 2 * u * e * cx + e * e * t[0], u * u * f[1] + 2 * u * e * cy + e * e * t[1]);
        if (k < 1) raf = requestAnimationFrame(step); else if (done) done();
      })(performance.now());
    }
    function go(i) {
      cur = i; var s = STEPS[i];
      if (i === 0) { rot = { A: 0, B: 0 }; place(); }
      if (s.rotate) { rot[s.rotate] = (rot[s.rotate] + 1) % 7; place(); }
      el.querySelectorAll("[data-step]").forEach(function (b, j) { b.setAttribute("aria-current", j === i ? "step" : "false"); b.classList.toggle("done", j < i); });
      text.innerHTML = "<strong>" + (i + 1) + ". " + s.t + ".</strong> " + s.d;
      svg.querySelectorAll(".pl").forEach(function (g) { g.classList.remove("hi"); });
      if (s.hi && s.hi !== "floor") {
        var tp = s.hi.split(":"), k = ((+tp[1] - rot[tp[0]]) % 7 + 7) % 7;
        svg.querySelector('[data-id="' + tp[0] + k + '"]').classList.add("hi");
      }
      mark.setAttribute("cx", s.to[0]); mark.setAttribute("cy", s.to[1]); mark.setAttribute("r", s.hi === "floor" ? 22 : 0);
      fly(s, function () { if (s.point) { score[s.point]++; el.querySelector('[data-s="' + s.point + '"]').textContent = score[s.point]; } });
    }
    el.addEventListener("click", function (ev) {
      var b = ev.target.closest("button"); if (!b) return;
      clearTimeout(timer);
      if (b.hasAttribute("data-step")) go(+b.getAttribute("data-step"));
      else if (b.getAttribute("data-act") === "next") go((cur + 1) % STEPS.length);
      else if (b.getAttribute("data-act") === "play") { var i = 0; (function loop() { go(i); i++; if (i < STEPS.length) timer = setTimeout(loop, 1700); })(); }
    });
    text.innerHTML = "Press <strong>Play the rally</strong> to watch how one point is won, or step through it at your own pace.";
  };

  /* ---- "Latest updates" ticker under the menu ---- */
  R.ticker = function (el) {
    var items = (D.news || []).filter(function (n) { return n.date; }).sort(function (a, b) { return parse(b.date) - parse(a.date); }).slice(0, 6);
    if (!items.length) { el.hidden = true; return; }
    var li = items.map(function (n) { return '<li><a href="' + esc(n.link || "news.html") + '">' + esc(n.title) + "</a> <span>(" + fmt(n.date) + ")</span></li>"; }).join("");
    el.innerHTML = '<div class="wrap"><strong class="t-label">' + tr("Latest updates", "ताज्या घडामोडी") + '</strong>' +
      '<div class="t-viewport"><ul class="t-track">' + li + '</ul><ul class="t-track" aria-hidden="true">' + li.replace(/<a /g, '<a tabindex="-1" ') + "</ul></div>" +
      '<button type="button" class="t-pause" aria-pressed="false" aria-label="Pause the updates">❚❚</button></div>';
    var b = el.querySelector(".t-pause");
    b.addEventListener("click", function () {
      var p = el.classList.toggle("paused"); b.setAttribute("aria-pressed", p);
      b.textContent = p ? "▶" : "❚❚"; b.setAttribute("aria-label", p ? "Play the updates" : "Pause the updates");
    });
  };

  /* ---- Home page notice board ---- */
  R.notices = function (el) {
    var ref = parse(ORG.lastUpdated) || new Date();
    var list = (D.news || []).slice().sort(function (a, b) { return (parse(b.date) || 0) - (parse(a.date) || 0); });
    el.innerHTML = '<ul class="notice-list">' + list.map(function (n) {
      var isNew = n.date && (ref - parse(n.date)) / 864e5 <= 30;
      return "<li>" + (n.date ? '<time datetime="' + esc(n.date) + '">' + fmt(n.date) + "</time>" : '<time>Coming soon</time>') +
        '<a href="' + esc(n.link || "news.html") + '">' + esc(n.title) + "</a>" + (isNew ? '<span class="new-badge">New</span>' : "") + tag(n) + "</li>";
    }).join("") + "</ul>";
  };

  /* ---- Shared photo viewer ---- */
  var LB = null;
  function openViewer(src, caption, opener) {
    if (!LB) {
      LB = document.createElement("div");
      LB.className = "lightbox"; LB.setAttribute("role", "dialog"); LB.setAttribute("aria-modal", "true"); LB.setAttribute("aria-label", "Image viewer");
      LB.innerHTML = '<button type="button">Close</button><div><img alt=""><p></p></div>';
      document.body.appendChild(LB);
      LB.shut = function () { LB.classList.remove("open"); if (LB.opener) LB.opener.focus(); };
      LB.querySelector("button").addEventListener("click", LB.shut);
      LB.addEventListener("click", function (e) { if (e.target === LB) LB.shut(); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && LB.classList.contains("open")) LB.shut(); });
    }
    LB.opener = opener;
    var img = LB.querySelector("img"); img.src = src; img.alt = caption;
    LB.querySelector("p").textContent = caption;
    LB.classList.add("open"); LB.querySelector("button").focus();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-zoom]"); if (!b) return;
    openViewer(b.getAttribute("data-zoom"), b.getAttribute("data-caption") || "", b);
  });

  var SIL = '<svg class="silhouette" viewBox="0 0 100 110" aria-hidden="true"><circle cx="50" cy="30" r="24"/><path d="M4 110c0-28 20-48 46-48s46 20 46 48z"/></svg>';
  function photo(p, cls) {
    return '<div class="' + cls + '">' + (p.photo ? '<img src="' + esc(p.photo) + '" alt="Portrait of ' + esc(p.name) + '" loading="lazy">' : SIL + '<span class="photo-soon">Photo to be added</span>') + "</div>";
  }

  /* ---- Founder & coaches ---- */
  R.peopleTeaser = function (el) {
    el.innerHTML = (D.people || []).map(function (p) {
      return '<a class="hero-card" href="people.html#' + esc(p.id) + '">' + photo(p, "hc-photo") +
        '<div class="hc-body"><p class="hc-title">' + esc(p.title) + "</p><h3>" + esc(p.name) + "</h3><p>" + esc(p.summary) + '</p><span class="hc-more">Read the full story</span></div></a>';
    }).join("");
  };
  R.people = function (el) {
    el.innerHTML = (D.people || []).map(function (p, i) {
      return '<article class="profile' + (i % 2 ? " flip" : "") + '" id="' + esc(p.id) + '">' + photo(p, "pf-photo") +
        '<div class="pf-body"><p class="hc-title">' + esc(p.title) + tag(p) + "</p><h2>" + esc(p.name) + "</h2>" +
        '<ul class="pf-roles">' + (p.roles || []).map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul>" +
        (p.story || []).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
        '<dl class="pf-facts">' + (p.facts || []).map(function (f) { return "<div><dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd></div>"; }).join("") + "</dl></div></article>";
    }).join("");
  };
  R.coachingStaff = function (el) {
    el.innerHTML = '<dl class="staff">' + (D.coachingStaff || []).map(function (s) { return "<div><dt>" + esc(s.role) + "</dt><dd>" + esc(s.name) + "</dd></div>"; }).join("") + "</dl>";
  };

  /* ---- Team India honours ---- */
  R.honours = function (el) {
    el.innerHTML = (D.honours || []).map(function (h) {
      function medal(kind, team) { return kind ? '<div class="medal ' + esc(kind.toLowerCase()) + '"><span class="disc" aria-hidden="true">' + esc(kind[0]) + "</span><div><b>" + esc(kind) + "</b><span>" + team + "</span></div></div>" : ""; }
      return '<div class="honour"><div class="medals">' + medal(h.men, "India men") + medal(h.women, "India women") + "</div>" +
        '<div class="honour-txt"><h3>' + esc(h.event) + "</h3><p>" + esc(h.place) + " · " + esc(h.when) + "</p></div></div>";
    }).join("");
  };

  R.stateHonours = function (el) {
    el.innerHTML = (D.stateHonours || []).map(function (h) {
      function medal(kind, team) { return kind ? '<div class="medal ' + esc(kind.toLowerCase()) + '"><span class="disc" aria-hidden="true">' + esc(kind[0]) + "</span><div><b>" + esc(kind) + "</b><span>" + team + "</span></div></div>" : ""; }
      return '<div class="honour"><div class="medals">' + medal(h.women, "Maharashtra women") + medal(h.men, "Maharashtra men") + "</div>" +
        '<div class="honour-txt"><h3>' + esc(h.event) + "</h3><p>" + esc(h.place) + " · " + esc(h.when) + "</p>" + (h.note ? "<p>" + esc(h.note) + "</p>" : "") + "</div></div>";
    }).join("");
  };

  /* ---- Championship podiums with team officials ---- */
  R.podiums = function (el) {
    var PL = { 1: ["Gold", "Winners", "gold"], 2: ["Silver", "Runners-up", "silver"], 3: ["Bronze", "Third place", "bronze"] };
    el.innerHTML = (D.podiums || []).map(function (p) {
      return '<article class="podium-event" id="' + esc(p.id) + '"><header><h2>' + esc(p.event) + "</h2><p>" + esc(p.when) + " · " + esc(p.place) + "</p></header>" +
        '<div class="podium-cats">' + p.categories.map(function (c) {
          return '<section class="podium-cat"><h3>' + esc(c.name) + '</h3><ol class="podium-list">' + c.teams.map(function (t) {
            var k = PL[t.place] || PL[3], who = [["Captain", t.captain], ["Vice-captain", t.vice], ["Coach", t.coach], ["Team manager", t.manager]].filter(function (x) { return x[1]; });
            return '<li class="pt ' + k[2] + (t.ours ? " ours" : "") + '"><span class="disc" aria-hidden="true">' + t.place + '</span><div class="pt-body"><p class="pt-place">' + k[0] + " · " + k[1] + "</p><h4>" + esc(t.team) + (t.ours ? ' <span class="ours-tag">Maharashtra</span>' : "") + "</h4>" +
              (who.length ? "<dl>" + who.map(function (w) { return "<div><dt>" + w[0] + "</dt><dd>" + esc(w[1]) + "</dd></div>"; }).join("") + "</dl>" : "") + "</div></li>";
          }).join("") + "</ol></section>";
        }).join("") + "</div>" + (p.maharashtraNote ? '<p class="podium-note">' + esc(p.maharashtraNote) + "</p>" : "") + "</article>";
    }).join("");
  };

  /* ---- Home page slideshow ---- */
  R.heroSlides = function (el) {
    var list = D.heroSlides || []; if (list.length < 2) return;
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var cur = 0, timer = null, paused = false, hover = false, MS = 5500;
    el.style.setProperty("--hs-ms", MS + "ms");
    el.innerHTML = '<div class="hs-frame">' + list.map(function (s, i) {
      var lazy = i ? ' loading="lazy"' : "";
      return '<figure class="hs-slide' + (i === 0 ? " on" : "") + '"' + (i ? ' aria-hidden="true"' : "") + '><img class="hs-bg" src="' + esc(s.src) + '" alt=""' + lazy + '>' +
        '<img class="hs-fg" src="' + esc(s.src) + '" alt="' + esc(s.caption) + '" width="1600" height="1067"' + (i ? lazy : ' fetchpriority="high"') + "></figure>";
    }).join("") + '<p class="hs-badge">' + tr("5th National Championship, Ranchi 2026", "पाचवी राष्ट्रीय स्पर्धा, रांची २०२६") + "</p>" +
      '<button type="button" class="hs-arrow hs-prev" aria-label="Previous photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.4 5.4 14 4l-8 8 8 8 1.4-1.4L8.8 12z"/></svg></button>' +
      '<button type="button" class="hs-arrow hs-next" aria-label="Next photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.6 18.6 10 20l8-8-8-8-1.4 1.4 6.6 6.6z"/></svg></button>' +
      '<div class="hs-overlay"><p class="hs-cap">' + esc(list[0].caption) + '</p><div class="hs-ctrl"><div class="hs-dots">' +
      list.map(function (s, i) { return '<button type="button" class="hs-dot" aria-label="Show photo ' + (i + 1) + ' of ' + list.length + '"' + (i ? "" : ' aria-current="true"') + "></button>"; }).join("") +
      '</div><button type="button" class="hs-pause" aria-pressed="false" aria-label="Pause the slideshow"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-pause" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/><path class="i-play" d="M8 5v14l11-7z"/></svg></button></div></div>' +
      '<div class="hs-progress" aria-hidden="true"><span></span></div></div>';
    var slides = el.querySelectorAll(".hs-slide"), dots = el.querySelectorAll(".hs-dot"), cap = el.querySelector(".hs-cap"), pb = el.querySelector(".hs-pause"), bar = el.querySelector(".hs-progress span");
    function restartBar() { bar.classList.remove("run"); void bar.offsetWidth; if (!paused && !hover) bar.classList.add("run"); }
    function show(n) {
      slides[cur].classList.remove("on"); slides[cur].setAttribute("aria-hidden", "true"); dots[cur].removeAttribute("aria-current");
      cur = (n + list.length) % list.length;
      slides[cur].querySelectorAll("img").forEach(function (m) { m.loading = "eager"; });
      slides[cur].classList.add("on"); slides[cur].removeAttribute("aria-hidden"); dots[cur].setAttribute("aria-current", "true");
      cap.classList.remove("in"); void cap.offsetWidth; cap.textContent = list[cur].caption; cap.classList.add("in");
      slides[(cur + 1) % list.length].querySelectorAll("img").forEach(function (m) { m.loading = "eager"; });
      restartBar();
    }
    function tick() {
      clearInterval(timer); el.classList.toggle("is-paused", paused || hover);
      if (!paused && !hover && !document.hidden) { timer = setInterval(function () { show(cur + 1); }, MS); restartBar(); } else bar.classList.remove("run");
    }
    el.querySelector(".hs-prev").addEventListener("click", function () { show(cur - 1); tick(); });
    el.querySelector(".hs-next").addEventListener("click", function () { show(cur + 1); tick(); });
    dots.forEach(function (d, i) { d.addEventListener("click", function () { show(i); tick(); }); });
    pb.addEventListener("click", function () {
      paused = !paused; pb.setAttribute("aria-pressed", paused); el.classList.toggle("user-paused", paused);
      pb.setAttribute("aria-label", paused ? "Play the slideshow" : "Pause the slideshow"); tick();
    });
    el.addEventListener("mouseenter", function () { hover = true; tick(); });
    el.addEventListener("mouseleave", function () { hover = false; tick(); });
    el.addEventListener("focusin", function () { hover = true; tick(); });
    el.addEventListener("focusout", function () { hover = false; tick(); });
    var x0 = null;
    el.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener("touchend", function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) { show(cur + (dx < 0 ? 1 : -1)); tick(); } });
    document.addEventListener("visibilitychange", tick);
    if (reduce) el.classList.add("no-fade");
    tick();
  };

  /* ---- Media ---- */
  R.press = function (el) {
    var list = (D.press || []).slice().sort(function (a, b) { return (parse(b.date) || 0) - (parse(a.date) || 0); });
    var limit = +el.getAttribute("data-limit") || 0; if (limit) list = list.slice(0, limit);
    if (!list.length) { el.innerHTML = '<div class="empty"><h3>No clippings yet</h3><p>Newspaper coverage will appear here.</p></div>'; return; }
    el.innerHTML = list.map(function (c) {
      var cap = c.outlet + ", " + fmt(c.date) + ": " + c.title;
      return '<article class="clip"><button type="button" class="clip-img" data-zoom="' + esc(c.full || c.image) + '" data-caption="' + esc(cap) + '" aria-label="Open clipping: ' + esc(cap) + '"><img src="' + esc(c.image) + '" alt="Newspaper clipping from ' + esc(c.outlet) + '" loading="lazy"></button>' +
        '<div class="clip-body"><p class="tag">' + esc(c.outlet) + (c.language ? " · " + esc(c.language) : "") + "</p><h3>" + esc(c.title) + "</h3>" +
        '<p class="clip-meta"><time datetime="' + esc(c.date) + '">' + fmt(c.date) + "</time>" + (c.edition ? " · " + esc(c.edition) : "") + "</p><p>" + esc(c.about) + "</p>" +
        (c.link ? '<p><a href="' + esc(c.link) + '" rel="noopener" target="_blank">Read on ' + esc(c.outlet) + "</a></p>" : "") + "</div></article>";
    }).join("");
  };
  R.videos = function (el) {
    var list = (D.videos || []).filter(function (v) { return v.youtube; });
    if (!list.length) { el.innerHTML = '<div class="empty"><h3>Match videos are coming</h3><p>Highlights, interviews and full matches will be posted here. Have footage from an event? Send the link to <a href="mailto:' + esc(ORG.email) + '">' + esc(ORG.email) + "</a>.</p></div>"; return; }
    el.innerHTML = '<div class="grid grid-3">' + list.map(function (v) {
      return '<figure class="video"><button type="button" data-yt="' + esc(v.youtube) + '" aria-label="Play video: ' + esc(v.title) + '"><img src="https://i.ytimg.com/vi/' + esc(v.youtube) + '/hqdefault.jpg" alt="" loading="lazy"><span class="play" aria-hidden="true"></span></button><figcaption><strong>' + esc(v.title) + "</strong>" + (v.date ? "<span>" + fmt(v.date) + "</span>" : "") + "</figcaption></figure>";
    }).join("") + "</div>";
    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-yt]"); if (!b) return;
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(b.getAttribute("data-yt")) + "?autoplay=1&rel=0";
      f.title = b.getAttribute("aria-label").replace("Play video: ", ""); f.allow = "autoplay; encrypted-media; picture-in-picture"; f.allowFullscreen = true;
      b.replaceWith(f);
    });
  };

  document.querySelectorAll("[data-render]").forEach(function (el) {
    var fn = R[el.getAttribute("data-render")]; if (fn) fn(el);
  });

  /* ---------------- Forms ---------------- */
  var params = new URLSearchParams(location.search);
  var role = params.get("role");
  if (role) { var r = document.getElementById("role-" + role); if (r) r.checked = true; }

  document.querySelectorAll("form[data-form]").forEach(function (form) {
    var status = form.querySelector(".form-status");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var data = new FormData(form);
      var subject = form.getAttribute("data-form") + " — " + (data.get("name") || "");
      var done = function (ok, msg) { status.className = "form-status " + (ok ? "ok" : "err"); status.textContent = msg; status.focus(); };
      if (ORG.formEndpoint) {
        data.append("_subject", subject);
        fetch(ORG.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then(function (res) { if (!res.ok) throw 0; form.reset(); done(true, "Sent. The association office will reply to the email you gave within a few working days."); })
          .catch(function () { done(false, "This form could not be sent. Check your connection and try again, or email " + ORG.email + "."); });
      } else {
        var body = []; data.forEach(function (v, k) { body.push(k + ": " + v); });
        location.href = "mailto:" + ORG.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body.join("\n"));
        done(true, "Your email app has opened with these details filled in. Press send there to finish.");
      }
    });
  });


  /* ---------------- Page-specific behaviour (kept here so pages need no inline scripts) ---------------- */
  if (page === "join") {
    document.querySelectorAll("select.mh-district").forEach(function (sel) {
      (D.divisions || []).forEach(function (v) {
        var g = document.createElement("optgroup"); g.label = v.name + " division";
        v.districts.forEach(function (d) { var o = document.createElement("option"); o.textContent = d; g.appendChild(o); });
        sel.appendChild(g);
      });
    });
    var STATES = ["Maharashtra", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry", "Outside India"];
    document.querySelectorAll("select.state-list").forEach(function (sel) {
      STATES.forEach(function (s) { var o = document.createElement("option"); o.textContent = s; sel.appendChild(o); });
    });
    var showRole = function () {
      var r = document.querySelector('input[name="role"]:checked');
      var key = r ? r.id.replace("role-", "") : "athlete";
      document.querySelectorAll(".role-fields").forEach(function (f) {
        var on = f.getAttribute("data-for") === key; f.hidden = !on; f.disabled = !on;
      });
    };
    document.querySelectorAll('input[name="role"]').forEach(function (r) { r.addEventListener("change", showRole); });
    showRole();
  }
  if (page === "contact") {
    var t = params.get("topic"), ts = document.getElementById("topic");
    if (t && ts && ts.querySelector('option[value="' + t.replace(/[^a-z-]/g, "") + '"]')) ts.value = t;
  }

  /* Apply saved language last, after everything has rendered */
  if (store.get("ptam-lang") === "mr") applyLang(true);
})();
