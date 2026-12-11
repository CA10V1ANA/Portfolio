import type { Project } from '@/types';

/**
 * Translation key mapping for each project.
 * Keys reference the `projects` namespace in i18n files.
 */
export const PROJECT_I18N_MAP: Record<string, string> = {
  'js-boy': 'jsBoy',
  'sonho-de-pudim': 'sonhoDePudim',
  'md-films': 'mdFilms',
  'if-make': 'ifMake',
  'cantinho-das-cores': 'cantinhoDasCores',
  gymflow: 'gymflow',
  'codementor-ia': 'codementorIa',
};

/**
 * Add real images from `public/projects/` to `screenshots`.
 * - Entries without `slot` become the main card & case cover (first entry wins).
 * - Entries with `slot` ('built-0', 'built-1', 'decision-0', 'decision-1') render
 *   directly alongside the corresponding feature or technical decision in the case page.
 */
export const PROJECTS: Project[] = [
  {
    id: 'js-boy',
    screenshots: [],
    title: 'JS BOY',
    status: 'staging',
    technologies: ['Java 21', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Flyway'],
    githubUrl: 'https://github.com/CA10V1ANA/js-boy',
    featured: true,
  },
  {
    id: 'sonho-de-pudim',
    screenshots: [],
    title: 'Sonho de Pudim',
    status: 'deployed',
    technologies: ['Angular 22', 'TypeScript', 'Signals', 'SCSS', 'Vercel'],
    githubUrl: 'https://github.com/CA10V1ANA/sonho-de-pudim',
    demoUrl: 'https://sonho-de-pudim-hazel.vercel.app/',
    featured: true,
  },
  {
    id: 'md-films',
    screenshots: [],
    title: 'Madu Films',
    status: 'active',
    technologies: ['Angular 22', 'TypeScript', 'Angular Router', 'SCSS', 'Vercel'],
    githubUrl: 'https://github.com/CA10V1ANA/Md-films',
    demoUrl: 'https://md-films-sigma.vercel.app/pacotes',
    featured: true,
  },
  {
    id: 'if-make',
    screenshots: [],
    title: 'IF Videomaker',
    status: 'deployed',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    demoUrl: 'https://if-make.vercel.app/',
    featured: true,
  },
  {
    id: 'cantinho-das-cores',
    screenshots: [],
    title: 'Cantinho das Cores',
    status: 'deployed',
    technologies: ['React', 'Vite', 'JavaScript', 'CSS3', 'Python', 'FastAPI', 'SQLite', 'JWT'],
    githubUrl: 'https://github.com/CA10V1ANA/Cantinho_Das_Cores',
    demoUrl: 'https://cantinho-das-cores.vercel.app/',
    featured: true,
  },
  {
    id: 'gymflow',
    title: 'GymFlow Pro',
    status: 'study',
    technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    githubUrl: 'https://github.com/CA10V1ANA/GymFlow',
    featured: false,
  },
  {
    id: 'codementor-ia',
    title: 'CodeMentor IA',
    status: 'study',
    technologies: ['Python', 'Flask', 'SQLite', 'JavaScript'],
    githubUrl: 'https://github.com/CA10V1ANA/CodeMentor-IA',
    featured: false,
  },
];

/**
 * Public catalog shown in the home carousel, Stack relations, and case study pager.
 * Preserves published order and appends Cantinho das Cores.
 */
export const CATALOG_PROJECTS: Project[] = PROJECTS.filter((project) => project.featured);
