import editionData from '@/data/edicao.json';
import type { Job, JobFilters } from '@/types';

// ============================================================
// Edição do dia (workulheta) — fonte única de vagas do site.
//
// A seleção diária da newsletter é gravada em src/data/edicao.json
// pela rotina diária (cron do Muse) e publicada no repo; o push
// dispara o deploy. Site, newsletter e Instagram exibem as MESMAS
// vagas. Cada vaga no site linka para o anúncio original
// (apply_url), com a fonte creditada (source_site).
// ============================================================

export interface EditionCourse {
  title: string;
  provider: string;
  url: string;
}

interface EditionJob {
  slug: string;
  title: string;
  company: string;
  area?: string;
  description: string;
  responsibilities?: string[];
  tags?: string[];
  source: string;
  published_at: string;
  apply_url: string;
  featured?: boolean;
  courses?: EditionCourse[];
}

export const editionDate: string = editionData.edition_date;
export const editionFound: number = editionData.found;

function toJob(j: EditionJob): Job {
  return {
    id: `edicao-${j.slug}`,
    company_id: '',
    title: j.title,
    slug: j.slug,
    description: j.description,
    location: 'Remoto — aberta para o Brasil segundo o anúncio',
    contract_type: '' as Job['contract_type'],
    experience_level: '' as Job['experience_level'],
    salary_min: null,
    salary_max: null,
    salary_currency: 'BRL',
    apply_url: j.apply_url,
    tags: j.tags ?? [],
    responsibilities: j.responsibilities ?? null,
    benefits: null,
    is_featured: Boolean(j.featured),
    is_active: true,
    views_count: 0,
    source_site: j.source,
    external_id: null,
    published_at: j.published_at,
    created_at: editionDate,
    company: {
      id: '',
      name: j.company,
      slug: '',
      logo_url: null,
      website: null,
      about: j.area ?? null,
      created_at: editionDate,
    },
  };
}

export function editionJobs(filters: JobFilters = {}): Job[] {
  let jobs = (editionData.jobs as EditionJob[]).map(toJob);

  if (filters.query) {
    const q = filters.query.trim().toLowerCase();
    if (q) {
      jobs = jobs.filter((j) =>
        [j.title, j.description, j.company?.name ?? '', ...(j.tags ?? [])]
          .join(' ')
          .toLowerCase()
          .includes(q)
      );
    }
  }
  if (filters.tags?.length) {
    const wanted = filters.tags.map((t) => t.toLowerCase());
    jobs = jobs.filter((j) =>
      (j.tags ?? []).some((t) => wanted.includes(t.toLowerCase()))
    );
  }
  if (filters.sortBy === 'featured') {
    jobs = [...jobs].sort(
      (a, b) => Number(b.is_featured) - Number(a.is_featured)
    );
  }
  return jobs;
}

export function editionJobBySlug(slug: string): Job | null {
  const found = (editionData.jobs as EditionJob[]).find((j) => j.slug === slug);
  return found ? toJob(found) : null;
}

/** Cursos gratuitos de preparação da vaga (vindos da newsletter). */
export function editionCoursesBySlug(slug: string): EditionCourse[] | null {
  const found = (editionData.jobs as EditionJob[]).find((j) => j.slug === slug);
  if (!found) return null;
  return found.courses ?? [];
}
