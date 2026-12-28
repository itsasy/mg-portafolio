import { COMPANY, type LocaleCode, type ProjectItem } from '../data/site';
import { localePath } from './urls';

export const supportedLocales = ['es-PE', 'es-AR', 'en'] as const;
export const socialLocales: Record<LocaleCode, string> = {
  'es-PE': 'es_PE', 'es-AR': 'es_AR', en: 'en_US',
};

export function localizedProject(project: ProjectItem, locale: LocaleCode): ProjectItem {
  return locale === 'en' ? { ...project, ...project.en } : project;
}

export function pageUrl(locale: LocaleCode, slug?: string): string {
  return new URL(localePath(locale, slug), COMPANY.siteUrl).href;
}
