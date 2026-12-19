(function () {
  function getPreferredTheme() {
    const saved = localStorage.getItem('mg-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  document.documentElement.dataset.theme = getPreferredTheme();
})();
