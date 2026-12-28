import { withBase } from './urls';

// Brand glyphs from Simple Icons (CC0); other terms use a neutral code icon.
const icons: Record<string, string> = {
  php: 'php', java: 'java', laravel: 'laravel', mysql: 'mysql', bootstrap: 'bootstrap',
  'google maps api': 'googlemaps', paypal: 'paypal', 'mercado pago': 'mercadopago',
  react: 'react', 'next.js': 'nextdotjs', zoom: 'zoom', 'zoom api': 'zoom',
  nestjs: 'nestjs', revenuecat: 'revenuecat', shopify: 'shopify', claude: 'claude',
  codeigniter: 'codeigniter', stripe: 'stripe', firebase: 'firebase', graphql: 'graphql',
  openai: 'openai', twilio: 'twilio', 'github copilot': 'githubcopilot',
  javascript: 'javascript', 'spring boot': 'springboot', vue: 'vuedotjs', 'nuxt.js': 'nuxt',
  xml: 'xml', python: 'python', 'python 3': 'python', fastapi: 'fastapi', flask: 'flask',
  postgresql: 'postgresql', sqlite: 'sqlite', typescript: 'typescript', 'node.js': 'nodejs',
  astro: 'astro', pandas: 'pandas', numpy: 'numpy', opencv: 'opencv',
};

export function technologyLogo(name: string): string | undefined {
  const slug = icons[name.trim().toLowerCase().replace(/\s+/g, ' ')];
  return slug ? withBase(`/images/technology-icons/${slug}.svg`) : undefined;
}

export function technologyIcons(name: string): string[] {
  const key = name.trim().toLowerCase().replace(/\s+/g, ' ');
  let slugs: string[];
  if (key.startsWith('scikit-learn')) slugs = ['scikitlearn'];
  else if (key === 'numpy & pandas') slugs = ['numpy', 'pandas'];
  else if (key === 'html / css') slugs = ['html5', 'css'];
  else slugs = [icons[key] ?? 'code'];
  return slugs.map((slug) => withBase(`/images/technology-icons/${slug}.svg`));
}

export function createTechnologyIcons(name: string): HTMLImageElement[] {
  return technologyIcons(name).map((src) => {
    const img = document.createElement('img');
    img.className = 'technology-icon';
    img.src = src;
    img.alt = '';
    img.setAttribute('aria-hidden', 'true');
    return img;
  });
}
