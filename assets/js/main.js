/* Head Down — site behaviour: bilingual switch, mobile nav, gallery, snow. */
(function () {
  "use strict";

  var html = document.documentElement;
  var STORE = "hd-lang";
  var langBtn = document.getElementById("langToggle");

  /* ------------------------------------------------------------ language */
  function readStored() {
    try { return localStorage.getItem(STORE); } catch (e) { return null; }
  }
  function saveStored(v) {
    try { localStorage.setItem(STORE, v); } catch (e) { /* private mode */ }
  }

  var params = new URLSearchParams(window.location.search);
  var fromUrl = params.get("lang");
  var guess = (navigator.language || "en").toLowerCase().indexOf("vi") === 0 ? "vi" : "en";
  var lang = fromUrl === "vi" || fromUrl === "en" ? fromUrl : readStored() || guess;

  function applyLang(next, persist) {
    lang = next === "vi" ? "vi" : "en";
    html.setAttribute("lang", lang);
    html.setAttribute("data-lang", lang);

    document.querySelectorAll("[data-vi]").forEach(function (el) {
      if (!("en" in el.dataset)) el.dataset.en = el.innerHTML;
      el.innerHTML = lang === "vi" ? el.dataset.vi : el.dataset.en;
    });

    document.querySelectorAll("img[data-shot]").forEach(function (img) {
      var n = img.getAttribute("data-shot");
      img.src = "assets/img/shot-" + lang + "-" + n + ".webp";
      if (lang === "vi" && img.dataset.altVi) img.alt = img.dataset.altVi;
      if (lang === "en" && img.dataset.altEn) img.alt = img.dataset.altEn;
    });

    if (document.body.dataset.titleVi) {
      document.title =
        lang === "vi" ? document.body.dataset.titleVi : document.body.dataset.titleEn || document.title;
    }
    var desc = document.getElementById("metaDesc");
    if (desc && desc.dataset.contentVi) {
      desc.setAttribute(
        "content",
        lang === "vi" ? desc.dataset.contentVi : desc.dataset.contentEn || desc.getAttribute("content")
      );
    }

    if (langBtn) {
      langBtn.textContent = lang === "vi" ? "EN" : "VI";
      langBtn.setAttribute(
        "aria-label",
        lang === "vi" ? "Switch to English" : "Chuyển sang tiếng Việt"
      );
      langBtn.setAttribute("lang", lang === "vi" ? "en" : "vi");
    }

    document.querySelectorAll("[data-href-vi]").forEach(function (a) {
      a.href = lang === "vi" ? a.dataset.hrefVi : a.dataset.hrefEn;
    });

    if (persist) saveStored(lang);
  }

  if (langBtn) {
    langBtn.addEventListener("click", function () {
      applyLang(lang === "en" ? "vi" : "en", true);
    });
  }

  /* ------------------------------------------------------------ mobile nav */
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* --------------------------------------------------------- header shadow */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-stuck", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* -------------------------------------------------------------- gallery */
  var gallery = document.getElementById("gallery");
  if (gallery) {
    var step = function () {
      var first = gallery.querySelector(".shot");
      return first ? first.getBoundingClientRect().width + 20 : 240;
    };
    var prev = document.getElementById("shotPrev");
    var next = document.getElementById("shotNext");
    if (prev) prev.addEventListener("click", function () { gallery.scrollBy({ left: -step(), behavior: "smooth" }); });
    if (next) next.addEventListener("click", function () { gallery.scrollBy({ left: step(), behavior: "smooth" }); });
  }

  /* ----------------------------------------------------------------- year */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ----------------------------------------------------------------- snow */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    var layer = document.createElement("div");
    layer.className = "snow";
    layer.setAttribute("aria-hidden", "true");
    var count = window.innerWidth < 700 ? 22 : 44;
    for (var i = 0; i < count; i++) {
      var flake = document.createElement("i");
      var size = 1.6 + Math.random() * 3.4;
      flake.style.left = (Math.random() * 100).toFixed(2) + "%";
      flake.style.width = size.toFixed(1) + "px";
      flake.style.height = size.toFixed(1) + "px";
      flake.style.opacity = (0.25 + Math.random() * 0.55).toFixed(2);
      flake.style.setProperty("--drift", (Math.random() * 90 - 40).toFixed(0) + "px");
      flake.style.animationDuration = (11 + Math.random() * 16).toFixed(1) + "s";
      flake.style.animationDelay = (-Math.random() * 26).toFixed(1) + "s";
      layer.appendChild(flake);
    }
    document.body.appendChild(layer);
  }

  /* ----------------------------------------------------------------- init */
  applyLang(lang, false);
})();
