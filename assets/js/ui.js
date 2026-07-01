/* ============================================================
   UI UTILITIES — Copy-to-clipboard + Reading progress bar
   ============================================================ */

// ─── Copiar código al portapapeles ────────────────────────────────────────────
function copyCode(btn) {
  var block = btn.closest('.code-block').querySelector('pre');
  var text = block.innerText || block.textContent;

  navigator.clipboard.writeText(text).then(function () {
    btn.classList.add('copied');
    btn.innerHTML =
      '<svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">' +
      '<polyline points="20 6 9 12 4 12"/><polyline points="20 6 20 18 9 18 9 12"/></svg> Copiado!';

    setTimeout(function () {
      btn.classList.remove('copied');
      btn.innerHTML =
        '<svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">' +
        '<rect x="9" y="9" width="13" height="13" rx="2"/>' +
        '<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copiar';
    }, 2000);
  });
}

// ─── Barra de progreso de lectura ─────────────────────────────────────────────
window.addEventListener('scroll', function () {
  var max = document.documentElement.scrollHeight - window.innerHeight;
  var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  document.getElementById('progressBar').style.width = pct + '%';
});
