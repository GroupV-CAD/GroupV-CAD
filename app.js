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
          [Здесь будет введение и общая информация о проекте. Вы можете
          добавить текст, изображения и схемы вручную.]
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
          [Подробное описание классов систем: их функции, взаимосвязи и
          классификация. Добавьте информацию здесь.]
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
          [Добавьте подробное описание каждой из систем, примеры и схемы.]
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
          [Добавьте информацию о функциях PDM и PLM, их роли в производстве.]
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
          [Добавьте подробности об ERP, MRP, QMS и их взаимодействии.]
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

  function handleNav(path) {
    const name = path.replace(/^\/+|\/+$/g, "") || "home";
    if (!pages[name]) {
      // если страница неизвестна — показываем home
      renderPage("home");
      history.replaceState({ page: "home" }, "", "/");
      return;
    }
    renderPage(name);
    history.pushState({ page: name }, "", path);
  }

  /* ---- Инициализация ---- */
  document.addEventListener("DOMContentLoaded", function () {
    // клик по вкладкам ленты
    const tabs = document.querySelectorAll(".ribbon__tab");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function (e) {
        e.preventDefault();
        const path = e.currentTarget.getAttribute("href");
        handleNav(path);
      });
    });

    // back / forward
    window.addEventListener("popstate", function (e) {
      const name = (e.state && e.state.page) || "home";
      renderPage(name);
    });

    // первичная загрузка
    renderPage("home");
  });
})();
