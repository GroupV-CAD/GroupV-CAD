/* CAD-style SPA router — hash-less, pushState-based routing.
   Each "page" is built dynamically from structured content. */

(function () {
  "use strict";

  /* ---- Страницы ---- */
  const pages = {
    home: {
      title: "Тема 2. Классы систем инженерного ПО",
      html: `
        <p class="paragraph">Добро пожаловать на сайт курсовой работы по классам
        систем инженерного программного обеспечения. Ниже представлены основные
        группы систем, которые используются на всех этапах создания и выпуска
        изделия — от проектирования до управления производством.</p>

        <h2>Содержание</h2>
        <ul class="placeholder">
          <li><a href="/classes">Классы систем в инженерном ПО</a></li>
          <li><a href="/ca-systems">CAD, CAM, CAE</a></li>
          <li><a href="/data-control">PDM и PLM: управление данными</a></li>
          <li><a href="/org-control">ERP, MRP, QMS: управление предприятием</a></li>
        </ul>

        <div class="placeholder">
          [текст]
        </div>
      `
    },

    classes: {
      title: "Классы систем в инженерном ПО",
      html: `
        <p class="paragraph">Инженерные системы программного обеспечения
        подразделяются на несколько классов, каждый из которых решает
        свои задачи на определённом этапе жизненного цикла изделия.</p>

        <div class="placeholder">
          [текст]
        </div>
      `
    },

    "ca-systems": {
      title: "CAD, CAM, CAE",
      html: `
        <ul class="placeholder">
          <li><strong>CAD</strong> (Computer-Aided Design) — системы
          компьютерного проектирования.</li>
          <li><strong>CAM</strong> (Computer-Aided Manufacturing) — системы
          компьютерного управления производством.</li>
          <li><strong>CAE</strong> (Computer-Aided Engineering) — системы
          компьютерного инжиниринга и анализа.</li>
        </ul>

        <div class="placeholder">
          [текст]
        </div>
      `
    },

    "data-control": {
      title: "PDM и PLM: управление данными",
      html: `
        <ul class="placeholder">
          <li><strong>PDM</strong> (Product Data Management) — управление
          данными изделия.</li>
          <li><strong>PLM</strong> (Product Lifecycle Management) —
          управление жизненным циклом изделия.</li>
        </ul>

        <div class="placeholder">
          [текст]
        </div>
      `
    },

    "org-control": {
      title: "ERP, MRP, QMS: управление предприятием",
      html: `
        <ul class="placeholder">
          <li><strong>ERP</strong> (Enterprise Resource Planning) —
          корпоративное планирование ресурсов.</li>
          <li><strong>MRP</strong> (Material Requirements Planning) —
          планирование материальных потребностей.</li>
          <li><strong>QMS</strong> (Quality Management System) — система
          управления качеством.</li>
        </ul>

        <div class="placeholder">
          [текст]
        </div>
      `
    }
  };

  /* ---- Утилиты ---- */
  function renderPage(name) {
    const page = pages[name];
    const canvas = document.getElementById("canvas");

    if (!page || !canvas) {
      canvas.innerHTML = `<div class="placeholder">Страница не найдена.</div>`;
      return;
    }

    const h1 = document.createElement("h1");
    h1.className = "h1";
    h1.textContent = page.title;

    const wrap = document.createElement("div");
    wrap.innerHTML = page.html.trim();

    const indicator = document.createElement("div");
    indicator.className = "page-indicator";
    indicator.textContent = `Страница: /${name || "home"} · Тема 2 · Классы систем инженерного ПО`;

    canvas.innerHTML = "";
    canvas.appendChild(h1);
    canvas.appendChild(wrap);
    canvas.appendChild(indicator);

    document.title = `${page.title} — Группа В`;
    updateActiveTab(name);
  }

  function updateActiveTab(name) {
    const tabs = document.querySelectorAll(".ribbon__tab");
    tabs.forEach(function (tab) {
      tab.classList.toggle("ribbon__tab--active", tab.dataset.tab === name);
    });
  }

  /* Имя страницы по произвольному пути: /classes, /classes.html, /classes/ */
  function pageFromPath(path) {
    const name = (path || "")
      .replace(/^\/+|\/+$/g, "")
      .replace(/\.html$/i, "");
    return pages[name] ? name : "home";
  }

  function handleNav(path) {
    const clean = (path || "")
      .replace(/^\/+|\/+$/g, "")
      .replace(/\.html$/i, "");

    // неизвестная страница — показываем home и чистим адрес
    if (clean !== "" && !pages[clean]) {
      renderPage("home");
      history.replaceState({ page: "home" }, "", "/");
      return;
    }

    renderPage(clean || "home");
    if (window.location.pathname !== path) {
      history.pushState({ page: clean || "home" }, "", path);
    }
  }

  /* ---- Инициализация ---- */
  document.addEventListener("DOMContentLoaded", function () {
    document.addEventListener("click", function (e) {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target;
      const link = target && target.closest ? target.closest('a[href^="/"]') : null;
      if (!link) return;
      e.preventDefault();
      handleNav(link.getAttribute("href"));
    });

    // back / forward
    window.addEventListener("popstate", function () {
      renderPage(pageFromPath(window.location.pathname));
    });

    // первичная загрузка (! тут проблема была!, рендерилась всегда home)
    renderPage(pageFromPath(window.location.pathname));
  });
})();
