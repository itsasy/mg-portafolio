import type { APIRoute } from 'astro';
import { PROJECTS } from '../data/site';
import { pageUrl, supportedLocales } from '../lib/seo';

export const prerender = true;

export const GET: APIRoute = () => {
  const entries = [undefined, ...PROJECTS.map((project) => project.slug)].flatMap((slug) =>
    supportedLocales.map((locale) => `  <url>
    <loc>${pageUrl(locale, slug)}</loc>
${supportedLocales.map((code) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${pageUrl(code, slug)}" />`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl('es-PE', slug)}" />
  </url>`)
  );
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
