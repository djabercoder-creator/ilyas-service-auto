/* ============================================================================
   ILYES – SERVICE AUTO — منطق الصفحة
   يعتمد على assets/js/config.js لكل المحتوى.
   ========================================================================== */
(function () {
  "use strict";

  var CFG = window.SITE;
  if (!CFG) {
    console.error("SITE config غير موجود.");
    return;
  }

  var $ = function (selector, context) { return (context || document).querySelector(selector); };
  var $$ = function (selector, context) { return Array.prototype.slice.call((context || document).querySelectorAll(selector)); };

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealObserver = null;

  var icons = {
    check: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function telHref(value) {
    return "tel:" + String(value || "").replace(/[^\d+]/g, "");
  }

  /* ------------------------------------------------------------------ STATIC */
  function applyStatic() {
    document.title = CFG.meta.title;

    var desc = $('meta[name="description"]');
    if (desc) desc.setAttribute("content", CFG.meta.description);
    var ogTitle = $('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", CFG.meta.title);
    var ogDesc = $('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", CFG.meta.description);

    $$("[data-tagline]").forEach(function (n) { n.textContent = CFG.brand.tagline; });
    $$("[data-intro]").forEach(function (n) { n.textContent = CFG.brand.intro; });
    $$("[data-area]").forEach(function (n) { n.textContent = CFG.brand.area; });
    $$("[data-owner]").forEach(function (n) { n.textContent = CFG.brand.owner; });
    $$("[data-address]").forEach(function (n) { n.textContent = CFG.contact.address; });
    $$("[data-phone]").forEach(function (n) { n.textContent = CFG.contact.phoneDisplay || CFG.contact.phone; });
    $$("[data-logo]").forEach(function (img) { if (CFG.brand.logo) img.src = CFG.brand.logo; });
    $$("[data-parts-image]").forEach(function (img) { if (CFG.partsImage) img.src = CFG.partsImage; });

    $$("[data-call]").forEach(function (link) { link.href = telHref(CFG.contact.phone); });
    $$("[data-call-label]").forEach(function (n) { n.textContent = CFG.labels.call; });
    $$("[data-maps]").forEach(function (link) { link.href = CFG.contact.maps; });
    $$("[data-maps-label]").forEach(function (n) { n.textContent = CFG.labels.maps; });

    $$("[data-owner-label]").forEach(function (n) { n.textContent = CFG.labels.ownerLabel; });
    $$("[data-nav-about]").forEach(function (n) { n.textContent = CFG.labels.navAbout; });
    $$("[data-nav-services]").forEach(function (n) { n.textContent = CFG.labels.navServices; });
    $$("[data-nav-contact]").forEach(function (n) { n.textContent = CFG.labels.navContact; });

    $$("[data-about-kicker]").forEach(function (n) { n.textContent = CFG.labels.aboutKicker; });
    $$("[data-about-title]").forEach(function (n) { n.textContent = CFG.labels.aboutTitle; });
    $$("[data-about-text]").forEach(function (n) { n.textContent = CFG.about.text; });
    $$("[data-about-text2]").forEach(function (n) { n.textContent = CFG.about.text2; });
    $$("[data-services-kicker]").forEach(function (n) { n.textContent = CFG.labels.servicesKicker; });
    $$("[data-services-title]").forEach(function (n) { n.textContent = CFG.labels.servicesTitle; });
    $$("[data-parts-title]").forEach(function (n) { n.textContent = CFG.labels.partsTitle; });
    $$("[data-parts-text]").forEach(function (n) { n.textContent = CFG.labels.partsText; });
    $$("[data-values-kicker]").forEach(function (n) { n.textContent = CFG.labels.valuesKicker; });
    $$("[data-values-title]").forEach(function (n) { n.textContent = CFG.labels.valuesTitle; });
    $$("[data-contact-kicker]").forEach(function (n) { n.textContent = CFG.labels.contactKicker; });
    $$("[data-contact-title]").forEach(function (n) { n.textContent = CFG.labels.contactTitle; });
    $$("[data-contact-text]").forEach(function (n) { n.textContent = CFG.labels.contactText; });
    $$("[data-footer-note]").forEach(function (n) { n.textContent = CFG.labels.footerNote; });

    var year = $("[data-year]");
    if (year) year.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------ STATS */
  function renderStats() {
    var host = $("[data-stats]");
    if (!host) return;
    host.textContent = "";

    (CFG.stats || []).forEach(function (item, index) {
      var box = el("div", "stat");
      box.style.setProperty("--d", index * 60 + "ms");
      var value = el("span", "stat-value", item.value);
      value.dir = "ltr";
      box.appendChild(value);
      box.appendChild(el("span", "stat-label", item.label));
      host.appendChild(box);
    });
  }

  /* ------------------------------------------------------------------ ABOUT POINTS */
  function renderAboutPoints() {
    var host = $("[data-about-points]");
    if (!host) return;
    host.textContent = "";

    (CFG.about.points || []).forEach(function (text, index) {
      var li = el("li", "reveal");
      li.style.setProperty("--d", index * 70 + "ms");
      var mark = el("span", "check-mark");
      mark.innerHTML = icons.check;
      li.appendChild(mark);
      li.appendChild(el("span", null, text));
      host.appendChild(li);
    });
  }

  /* ------------------------------------------------------------------ SERVICES */
  function renderServices() {
    var host = $("[data-services]");
    if (!host) return;
    host.textContent = "";

    (CFG.services || []).forEach(function (service, index) {
      var card = el("article", "service-card reveal");
      card.style.setProperty("--d", index * 80 + "ms");

      var media = el("div", "service-media");
      var img = document.createElement("img");
      img.src = service.image;
      img.alt = service.alt || service.title;
      img.width = 1100;
      img.height = 517;
      img.loading = "lazy";
      img.decoding = "async";
      media.appendChild(img);

      var body = el("div", "service-body");
      var top = el("div", "service-top");
      top.appendChild(el("span", "service-num", String(index + 1).padStart(2, "0")));
      var fr = el("span", "service-fr", service.fr);
      fr.dir = "ltr";
      top.appendChild(fr);

      body.appendChild(top);
      body.appendChild(el("h3", null, service.title));
      body.appendChild(el("p", null, service.text));

      card.appendChild(media);
      card.appendChild(body);
      host.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------ PARTS */
  function renderParts() {
    var host = $("[data-parts]");
    if (!host) return;
    host.textContent = "";

    (CFG.parts || []).forEach(function (part) {
      var li = el("li", null, part);
      li.dir = "auto";
      host.appendChild(li);
    });
  }

  /* ------------------------------------------------------------------ VALUES */
  function renderValues() {
    var host = $("[data-values]");
    if (!host) return;
    host.textContent = "";

    (CFG.values || []).forEach(function (value, index) {
      var card = el("article", "value-card reveal");
      card.style.setProperty("--d", index * 70 + "ms");
      card.appendChild(el("span", "value-num", String(index + 1).padStart(2, "0")));
      card.appendChild(el("h3", null, value.title));
      card.appendChild(el("p", null, value.text));
      host.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------ REVEAL */
  function observeReveals() {
    if (!("IntersectionObserver" in window) || reduceMotion) {
      $$(".reveal").forEach(function (node) { node.classList.add("is-in"); });
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    }

    $$(".reveal:not(.is-in)").forEach(function (node) {
      revealObserver.observe(node);
    });
  }

  /* ------------------------------------------------------------------ HEADER */
  function onScroll() {
    var header = $(".site-header");
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  /* ------------------------------------------------------------------ INIT */
  function init() {
    applyStatic();
    renderStats();
    renderAboutPoints();
    renderServices();
    renderParts();
    renderValues();
    observeReveals();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
