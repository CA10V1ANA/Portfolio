import { CATALOG_PROJECTS } from '@/data/projects';
import { TECHNOLOGIES, type PortfolioTechnology } from '@/data/technologies';
import type { Project } from '@/types';

/**
 * Normalizes technology labels that appear with version numbers or variants
 * across project covers and case study details into canonical Stack technology IDs.
 */
const TECH_LABEL_TO_ID: Record<string, string> = {
  react: 'react',
  'react.js': 'react',
  typescript: 'typescript',
  javascript: 'javascript',
  html: 'html',
  html5: 'html',
  css: 'css',
  css3: 'css',
  scss: 'css',
  sass: 'css',
  'tailwind css': 'css',
  vite: 'vite',
  'react router': 'react-router',
  axios: 'axios',
  zustand: 'zustand',
  redux: 'redux',
  'react hook form': 'react-hook-form',
  zod: 'zod',
  java: 'java',
  'java 21': 'java',
  'spring boot': 'spring-boot',
  'spring security': 'spring-security',
  jwt: 'jwt',
  'groovy / grails': 'groovy-grails',
  'groovy/grails': 'groovy-grails',
  'node.js': 'nodejs',
  nodejs: 'nodejs',
  nestjs: 'nestjs',
  'apis rest': 'rest-apis',
  'rest apis': 'rest-apis',
  python: 'python',
  postgresql: 'postgresql',
  oracle: 'oracle',
  mysql: 'mysql',
  'spring data jpa': 'spring-data-jpa',
  flyway: 'flyway',
  git: 'git',
  github: 'github',
  maven: 'maven',
  'swagger / openapi': 'swagger',
  swagger: 'swagger',
  insomnia: 'insomnia',
  'junit 5': 'junit5',
  mockito: 'mockito',
  testcontainers: 'testcontainers',
  vitest: 'vitest',
  'react testing library': 'react-testing-library',
};

export function normalizeTechnologyLabel(label: string): string | null {
  const normalized = label.trim().toLowerCase();
  return TECH_LABEL_TO_ID[normalized] ?? null;
}

export function getProjectTechnologyIds(project: Project): string[] {
  const ids = new Set<string>();
  for (const label of project.technologies) {
    const id = normalizeTechnologyLabel(label);
    if (id) ids.add(id);
  }
  return Array.from(ids);
}

export function getProjectsForTechnology(
  techId: string,
  catalog: Project[] = CATALOG_PROJECTS,
): Project[] {
  return catalog.filter((project) => getProjectTechnologyIds(project).includes(techId));
}

export function getTechnologyById(techId: string): PortfolioTechnology | undefined {
  return TECHNOLOGIES.find((item) => item.id === techId);
}
