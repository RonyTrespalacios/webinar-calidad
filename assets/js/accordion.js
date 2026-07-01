/* ============================================================
   ACCORDION — Sub-accordion (env) + Main navigation accordion
   + Sidebar link handlers
   ============================================================ */

// Mapeo: id de sección de contenido → id del item del acordeón principal
var SECTION_TO_ACC = {
  'inicio':     'mai-inicio',
  'problema':   'mai-problema',
  'tdd-teoria': 'mai-tddteoria',
  'entorno':    'mai-entorno',
  'proyecto':   'mai-proyecto',
  'tdd':        'mai-tdd',
  'git':        'mai-git',
  'sonar':      'mai-sonar',
  'resultados': 'mai-resultados'
};

// ─── Sub-acordeón (entorno nube/local) — solo un panel abierto a la vez ──────
function toggleAcc(id) {
  var items = document.querySelectorAll('.acc-item');
  items.forEach(function (item) {
    if (item.id === id) {
      item.classList.toggle('open');
    } else {
      item.classList.remove('open');
    }
  });
}

// ─── Acordeón principal de secciones — solo una sección abierta a la vez ─────
function toggleMainAcc(id) {
  var items = document.querySelectorAll('.main-acc-item');
  items.forEach(function (item) {
    if (item.id === id) {
      var isOpening = !item.classList.contains('open');
      item.classList.toggle('open');
      if (isOpening) {
        setTimeout(function () {
          item.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    } else {
      item.classList.remove('open');
    }
  });

  // Actualizar link activo en el sidebar
  var navLinks = document.querySelectorAll('.sidebar-nav a');
  navLinks.forEach(function (link) {
    var href = link.getAttribute('href').replace('#', '');
    var accId = SECTION_TO_ACC[href];
    link.classList.toggle('active', accId === id);
  });
}

// ─── Links del sidebar: abren el acordeón correspondiente ────────────────────
document.querySelectorAll('.sidebar-nav a').forEach(function (link) {
  link.addEventListener('click', function (e) {
    var targetId = this.getAttribute('href').replace('#', '');
    var accId = SECTION_TO_ACC[targetId];
    if (accId) {
      e.preventDefault();
      toggleMainAcc(accId);
    }
  });
});
