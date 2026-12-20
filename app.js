window.PAGES = window.PAGES || {};

(function () {
  "use strict";

  /* ---- Вкладки ленты ---- */
  var NAV = [
    { id: "home",         href: "/",              label: "Введение",                icon: "\uD83C\uDFEB", title: "Введение" },
    { id: "classes",      href: "/classes/",      label: "Классы систем",           icon: "\u2699",       title: "Классы систем" },
    { id: "ca-systems",   href: "/ca-systems/",   label: "CAD, CAM, CAE",           icon: "\uD83D\uDCCA", title: "CAD, CAM, CAE" },
    { id: "data-control", href: "/data-control/", label: "Управление данными",      icon: "\uD83D\uDCBE", title: "PDM, PLM" },
    { id: "org-control",  href: "/org-control/",  label: "Управление предприятием", icon: "\uD83D\uDCC2", title: "ERP, MRP, QMS" },
    { id: "info",         href: "/info/",         label: "Информация",              icon: "\u2139",       title: "Информация" }
  ];

  var HOME = "/";
  var HASH_OFFSET = 12; /* отступ от верха области прокрутки при переходе к якорю */

  function canonicalHref(name) {
    for (var i = 0; i < NAV.length; i++) {
      if (NAV[i].id === name) return NAV[i].href;
    }
    return HOME;
  }

  function buildRibbon() {
    var ribbon = document.getElementById("ribbon");
    if (!ribbon) return;

    var brand = document.createElement("div");
    brand.className = "ribbon__brand";
    brand.textContent = "GroupV";

    var nav = document.createElement("nav");
    nav.className = "ribbon__tabs";
    nav.id = "ribbonTabs";

    NAV.forEach(function (item) {
      var a = document.createElement("a");
      a.href = item.href;
      a.className = "ribbon__tab";
      a.setAttribute("data-tab", item.id);
      a.title = item.title;

      var icon = document.createElement("span");
      icon.className = "ribbon__icon";
      icon.textContent = item.icon;

      var label = document.createElement("span");
      label.className = "ribbon__label";
      label.textContent = item.label;

      a.appendChild(icon);
      a.appendChild(label);
      nav.appendChild(a);
    });

    ribbon.appendChild(brand);
    ribbon.appendChild(nav);
  }

  /* ---- Определение страницы по адресу ---- */

  /* "/classes/" -> "classes", "/classes.html" -> "classes", "/classes/index.html" -> "classes" */
  function normalizePath(path) {
    return (path || "")
      .replace(/^\/+|\/+$/g, "")
      .replace(/\/index\.html?$/i, "")
      .replace(/\.html?$/i, "")
      .replace(/\/index$/i, "");
  }

  /* Имя страницы или null, если такого раздела нет. */
  function pageFromPath(path) {
    var name = normalizePath(path);
    if (name === "" || name === "index") return "home";
    return Object.prototype.hasOwnProperty.call(window.PAGES, name) ? name : null;
  }

  /* "/classes/#cad" -> { path: "/classes/", hash: "#cad" } */
  function splitHref(href) {
    var i = (href || "").indexOf("#");
    if (i < 0) return { path: href || "", hash: "" };
    return { path: href.slice(0, i), hash: href.slice(i) };
  }

  function hashId(hash) {
    var id = String(hash || "").replace(/^#/, "");
    if (!id) return "";
    try {
      return decodeURIComponent(id);
    } catch (e) {
      return id;
    }
  }

  function updateActiveTab(name) {
    var tabs = document.querySelectorAll(".ribbon__tab");
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.toggle("ribbon__tab--active",
        tabs[i].getAttribute("data-tab") === name);
    }
  }

  var pinUntil = 0; /* до какого времени доверять якорю (ленивые картинки сдвигают разметку) */

  function scrollToHash() {
    var canvas = document.getElementById("canvas");
    if (!canvas) return false;

    var id = hashId(window.location.hash);
    if (!id) {
      canvas.scrollTop = 0;
      return false;
    }

    var target = document.getElementById(id);
    if (!target) return false; /* якоря нет — позицию не сбрасываем */

    if (target.scrollIntoView) {
      target.scrollIntoView({ block: "start", inline: "nearest", behavior: "auto" });
    } else {
      canvas.scrollTop += target.getBoundingClientRect().top -
        canvas.getBoundingClientRect().top - HASH_OFFSET;
    }
    pinUntil = Date.now() + 3000;
    return true;
  }

  /* ---- Рендер страницы ---- */
  function renderPage(name) {
    var canvas = document.getElementById("canvas");
    if (!canvas) return;

    var page = window.PAGES[name];
    if (!page) {
      /* Неизвестный раздел — сразу на главную */
      window.location.replace(HOME);
      return;
    }

    var h1 = document.createElement("h1");
    h1.className = "h1";
    h1.textContent = page.title;

    var wrap = document.createElement("div");
    wrap.className = "page";
    wrap.innerHTML = page.html;

    var indicator = document.createElement("div");
    indicator.className = "page-indicator";
    indicator.textContent = "Страница: " +
      (name === "home" ? "/" : "/" + name + "/") +
      " · Тема 2 · Классы систем инженерного ПО";

    canvas.innerHTML = "";
    canvas.appendChild(h1);
    canvas.appendChild(wrap);
    canvas.appendChild(indicator);
    canvas.scrollTop = 0;

    document.title = page.title + " — Группа В";
    updateActiveTab(name);
  }

  /* ---- Навигация ---- */
  function handleNav(name, hash) {
    if (!name) {
      window.location.replace(HOME);
      return;
    }

    renderPage(name);

    var url = canonicalHref(name) + (hash || "");
    if (window.location.pathname + window.location.hash !== url) {
      history.pushState({ page: name }, "", url);
    }

    if (hash) scrollToHash();
  }

  var startName = pageFromPath(window.location.pathname);
  if (!startName) {
    if (window.history && window.history.replaceState) {
      try {
        window.history.replaceState({ page: "home" }, "", HOME);
        startName = "home";
      } catch (e) {
        window.location.replace(HOME);
        return;
      }
    } else {
      window.location.replace(HOME);
      return;
    }
  }

  /* ---- Инициализация ---- */
  document.addEventListener("DOMContentLoaded", function () {
    buildRibbon();

    document.addEventListener("click", function (e) {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      var target = e.target;
      var link = target && target.closest ? target.closest("a[href]") : null;
      if (!link) return;

      var href = link.getAttribute("href");
      if (!href) return;

      var parts = splitHref(href);

      /* Якорь внутри текущей страницы: href="#cad" */
      if (parts.path === "") {
        var id = hashId(parts.hash);
        if (!id || !document.getElementById(id)) return; /* пусть решает браузер */
        e.preventDefault();
        if (window.location.hash !== parts.hash) {
          history.pushState({ page: pageFromPath(window.location.pathname) }, "", parts.hash);
        }
        scrollToHash();
        return;
      }

      /* Внешние ссылки, картинки и прочие файлы не перехватываем */
      if (parts.path.charAt(0) !== "/") return;
      if (parts.path.indexOf("/media/") === 0) return;
      if (parts.path.indexOf("/content/") === 0) return;

      e.preventDefault();
      handleNav(pageFromPath(parts.path), parts.hash);
    });

    window.addEventListener("popstate", function () {
      var name = pageFromPath(window.location.pathname);
      if (!name) {
        window.location.replace(HOME);
        return;
      }
      renderPage(name);
      scrollToHash();
    });

    window.addEventListener("hashchange", function () {
      scrollToHash();
    });

    window.addEventListener("load", function () {
      if (window.location.hash) scrollToHash();
    });


    document.addEventListener("load", function (e) {
      var el = e.target;
      if (!el || el.tagName !== "IMG" || Date.now() > pinUntil) return;
      scrollToHash();
    }, true);

    ["wheel", "touchstart", "keydown"].forEach(function (ev) {
      window.addEventListener(ev, function () { pinUntil = 0; }, { passive: true });
    });

    renderPage(startName);
    scrollToHash();
  });
})();
