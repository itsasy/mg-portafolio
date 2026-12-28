import projectsData from './projects.json';
import esPE from './locales/es-PE.json';
import esAR from './locales/es-AR.json';
import en from './locales/en.json';

export type LocaleCode = 'es-PE' | 'es-AR' | 'en';
export type LocaleDictionary = typeof esPE;

export const LOCALES: Record<LocaleCode, LocaleDictionary> = {
  'es-PE': esPE,
  'es-AR': esAR,
  en,
};

export interface ServiceItem {
  category: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ProjectTranslation {
  number: string;
  label: string;
  relationshipLabel: string;
  title: string;
  summary: string;
  imageAlt: string;
  tags: string[];
  problem: string;
  solution: string;
  scope: string[];
  technologies: string[];
  results: string[];
}

export interface ProjectItem extends ProjectTranslation {
  slug: string;
  displayGroup: 'featured' | 'more' | 'collaborations' | 'solutions';
  image: string;
  en: ProjectTranslation;
}

export const COMPANY = {
  brandShort: 'M&G',
  name: 'M&G Consultoría Informática EIRL',
  tagline: 'Consultoría Informática, Software & Datos',
  email: 'soft.mg.solutions@gmail.com',
  whatsappUrl: 'https://wa.me/5491100000000',
  location: 'Consultoría Tecnológica · Atención Remota y Presencial',
  githubUrl: 'https://github.com',
  linkedinUrl: 'https://www.linkedin.com/company/mg-consultory',
  siteUrl: 'https://itsasy.github.io/mg-portafolio',
};

export const DEFAULT_LOCALE = esPE;
export const HERO_DATA = DEFAULT_LOCALE.hero;
export const ABOUT_DATA = DEFAULT_LOCALE.about;
export const SERVICES_DATA = DEFAULT_LOCALE.services;
export const PHILOSOPHY_DATA = DEFAULT_LOCALE.criterio;
export const PROJECTS: ProjectItem[] = projectsData;
