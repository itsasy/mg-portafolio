const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  return path.startsWith('/') && !path.startsWith('//') ? `${base}${path}` : path;
}

import type { LocaleCode } from '../data/site';

export function localePath(locale: LocaleCode, slug?: string): string {
  const prefix = locale === 'es-PE' ? '' : `/${locale}`;
  return withBase(`${prefix}${slug ? `/proyectos/${encodeURIComponent(slug)}` : ''}/`);
}
