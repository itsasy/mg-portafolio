(function () {
  function getPreferredTheme() {
    const saved = localStorage.getItem('mg-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'light';
  }
  document.documentElement.dataset.theme = getPreferredTheme();
})();
