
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
  function pageFromPath(path) {
    var name = (path || "")
      .replace(/^\/+|\/+$/g, "")
      .replace(/\.html$/i, "");

    if (name === "" || name === "index") return "home";
    return window.PAGES[name] ? name : "home";
  }

  function updateActiveTab(name) {
    var tabs = document.querySelectorAll(".ribbon__tab");
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.toggle("ribbon__tab--active",
        tabs[i].getAttribute("data-tab") === name);
    }
  }

  /* ---- Рендер страницы ---- */
  function renderPage(name) {
    var canvas = document.getElementById("canvas");
    if (!canvas) return;

    var page = window.PAGES[name];
    if (!page) {
      canvas.innerHTML = '<div class="placeholder">Страница не найдена.</div>';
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
  function handleNav(href) {
    var name = pageFromPath(href);
    renderPage(name);

    if (window.location.pathname !== href) {
      history.pushState({ page: name }, "", href);
    }
  }

  /* ---- Инициализация ---- */
  document.addEventListener("DOMContentLoaded", function () {
    buildRibbon();

    document.addEventListener("click", function (e) {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      var target = e.target;
      var link = target && target.closest ? target.closest('a[href^="/"]') : null;
      if (!link) return;

      var href = link.getAttribute("href");
      if (href.indexOf("/media/") === 0) return;

      e.preventDefault();
      handleNav(href);
    });

    window.addEventListener("popstate", function () {
      renderPage(pageFromPath(window.location.pathname));
    });

    renderPage(pageFromPath(window.location.pathname));
  });
})();