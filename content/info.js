window.PAGES = window.PAGES || {};
/* Страница «Информация»: авторы разделов и источники */
window.PAGES["info"] = {
  title: "Информация",
  html: `
    <p class="lead">Разделы сайта подготовлены участниками группы по
    распределению тем. Ниже — кто за какую тему отвечал и какие источники
    использовались при подготовке материала.</p>

    <h2 id="authors">Авторы разделов</h2>

    <div class="authors">
      <div class="author">
        <div class="author__name">Тимакин Виктор</div>
        <div class="author__topic">
          <a href="/classes/">Классы систем в инженерном ПО</a><br />
          Полная статья с разбиенем на три типа.
        </div>
      </div>

      <div class="author">
        <div class="author__name">Бастрыкин Максим</div>
        <div class="author__topic">
          <a href="/ca-systems/">CAD, CAM, CAE</a><br />
          Текстовые материалы и иллюстрации (схемы и фотографии САПР).
        </div>
      </div>

      <div class="author">
        <div class="author__name">Гончаров Даниил</div>
        <div class="author__topic">
          <a href="/data-control/">PDM и PLM: управление данными</a><br />
          Тексты-выдержки по управлению данными, PDM и PLM, иллюстрации.
        </div>
      </div>

      <div class="author">
        <div class="author__name">Денис Кульбеда</div>
        <div class="author__topic">
          <a href="/org-control/">ERP, MRP, QMS: управление предприятием</a><br />
          Тексты по ERP, MRP и QMS, схемы-иллюстрации.
        </div>
      </div>

      <div class="author">
        <div class="author__name">Попов Иван</div>
        <div class="author__topic">
          <a>Техническая часть работы</a><br />
          Настройка сервера для доступа к сайту через сеть Интернет.
        </div>
      </div>
  
      <div class="author">
        <div class="author__name">Азаренко Данил</div>
        <div class="author__topic">
          <a>Техническая часть работы</a><br />
          Координация материала, и верстка сайта.
        </div>
      </div>
    </div>

    <h2 id="sources">Источники по темам</h2>

    <div class="sources-block">
      <h3>Классы систем в инженерном ПО</h3>
      <ul class="sources">
        <li><a href="http://bigor.bmstu.ru/?cnt/?doc=190_CAD/8004.mod/?cou=Default/AIS.cou" target="_blank" rel="noopener noreferrer">bigor.bmstu.ru</a>
          — лекция «Типы САПР в области машиностроения» (МГТУ им. Н.Э. Баумана): деление CAD-систем на лёгкие, средние и тяжёлые, примеры систем каждого класса.</li>
        <li><a href="https://isicad.ru/ru/articles.php?article_num=17381" target="_blank" rel="noopener noreferrer">isicad.ru</a>
          — интервью «T-FLEX CAD 14: на пути к тяжёлой САПР»: границы классов САПР, сборки из десятков и сотен тысяч деталей, принадлежность NX, CATIA и Creo к «тяжёлому» уровню.</li>
        <li><a href="https://controleng.ru/programmnye-sredstva/sapr/t-flex-cad-17/" target="_blank" rel="noopener noreferrer">controleng.ru</a>
          — статья «Новая версия отечественной САПР T-FLEX CAD 17»: демо-модель самолёта (около 49 тыс. тел) со структурой сборки, поверхностным моделированием и деревом построений.</li>
      </ul>
    </div>


    <div class="sources-block">
      <h3>CAD, CAM, CAE</h3>
      <ul class="sources">
        <li><a href="https://ru.wikipedia.org/" target="_blank" rel="noopener noreferrer">https://ru.wikipedia.org/</a>
          — статьи о САПР (CAD), CAM и CAE.</li>
        <li><a href="https://itglobal.com/" target="_blank" rel="noopener noreferrer">https://itglobal.com/</a>
          — обзоры российских CAD- и CAE-систем.</li>
        <li><a href="https://kospas.ru/" target="_blank" rel="noopener noreferrer">https://kospas.ru/</a>
          — обзор CAM-систем на российских предприятиях.</li>
      </ul>
    </div>

    <div class="sources-block">
      <h3>PDM и PLM: управление данными</h3>
      <p class="note">НЕТ ТОЧНОГО ИСТОЧНИКА! БЫЛ ПРОСТО ru.wikipedia.org. БЕРУ ПРИМЕРНЫЕ САЙТЫ ПО ИМЕНИ ФАЙЛОВ!</p>
      <ul class="sources">
        <li><a href="https://ru.wikipedia.org/wiki/%D0%A3%D0%BF%D1%80%D0%B0%D0%B2%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5_%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D0%BC%D0%B8"
              target="_blank" rel="noopener noreferrer">ru.wikipedia.org — «Управление данными»</a>
          — процессы управления данными (создание, изменение, хранение, поиск).</li>
        <li><a href="https://ru.wikipedia.org/wiki/PDM-%D1%81%D0%B8%D1%81%D1%82%D0%B5%D0%BC%D0%B0"
              target="_blank" rel="noopener noreferrer">ru.wikipedia.org — «PDM-система»</a>
          — определение, обобщённые технологии и базовые функции PDM.</li>
        <li><a href="https://ru.wikipedia.org/wiki/%D0%96%D0%B8%D0%B7%D0%BD%D0%B5%D0%BD%D0%BD%D1%8B%D0%B9_%D1%86%D0%B8%D0%BA%D0%BB_%D0%B8%D0%B7%D0%B4%D0%B5%D0%BB%D0%B8%D1%8F"
              target="_blank" rel="noopener noreferrer">ru.wikipedia.org — «Жизненный цикл изделия»</a>
          (статья также содержит раздел о PLM-системе и истории концепции —
          AMC/Chrysler, Rockwell B-1B).</li>
      </ul>
    </div>

    <div class="sources-block">
      <h3>ERP, MRP, QMS: управление предприятием</h3>
      <ul class="sources">
        <li><strong>ERP:</strong></li>
        <li><a href="https://omsk.1cbit.ru/blog/mrp-i-erp-sistemy-v-chyem-otlichie-i-chto-vybrat-proizvodstvu/"
              target="_blank" rel="noopener noreferrer">https://omsk.1cbit.ru/blog/mrp-i-erp-sistemy-v-chyem-otlichie-i-chto-vybrat-proizvodstvu/</a>
          — отличие MRP и ERP-систем.</li>
        <li><a href="https://habr.com/ru/articles/819255/" target="_blank" rel="noopener noreferrer">https://habr.com/ru/articles/819255/</a>
          — материал по ERP на Habr.</li>
        <li><strong>MRP:</strong></li>
        <li><a href="https://korusconsulting.ru/infohub/mrp-sistemy-upravlenie-proizvodstvennymi-resursami/"
              target="_blank" rel="noopener noreferrer">https://korusconsulting.ru/infohub/mrp-sistemy-upravlenie-proizvodstvennymi-resursami/</a>
          — системы управления производственными ресурсами.</li>
        <li><a href="https://ru.wikipedia.org/wiki/MRP" target="_blank" rel="noopener noreferrer">https://ru.wikipedia.org/wiki/MRP</a>
          — статья о MRP.</li>
        <li><strong>QMS:</strong></li>
        <li><a href="https://www.iso.org/ru/quality-management/what-is-qms"
              target="_blank" rel="noopener noreferrer">https://www.iso.org/ru/quality-management/what-is-qms</a>
          — что такое система менеджмента качества (ISO).</li>
        <li><a href="https://korusconsulting.ru/infohub/qms-sistemy/" target="_blank" rel="noopener noreferrer">https://korusconsulting.ru/infohub/qms-sistemy/</a>
          — QMS-системы: обзор.</li>
      </ul>
    </div>
  `
};
