// Load decorative typefaces after the initial page has rendered.
function loadFonts() {
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = 'https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&family=Sora:wght@500;600;700;800&family=Syne:wght@600;700;800&display=swap';
  document.head.append(stylesheet);
}

if (document.readyState === 'complete') loadFonts();
else window.addEventListener('load', loadFonts, { once: true });
