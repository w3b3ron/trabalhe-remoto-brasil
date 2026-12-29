import editionData from '@/data/edicao.json';
import editionsData from '@/data/edicoes.json';
import type { Job, JobFilters } from '@/types';

// ============================================================
// Edições do trabalheremotobrasil.com — fonte única de vagas do site.
//
// A seleção diária da newsletter é gravada em src/data/edicao.json
// pela rotina diária (cron do Muse) e publicada no repo; o push
// dispara o deploy. Site, newsletter e Instagram exibem as MESMAS
// vagas. Cada vaga no site linka para o anúncio original
// (apply_url), com a fonte creditada (source_site).
//
// Retenção de 7 dias: src/data/edicoes.json guarda as edições dos
// últimos 7 dias corridos ({ editions: [edição, ...] }, da mais
// recente para a mais antiga). A rotina diária acrescenta a edição
// do dia no topo e poda as com mais de 7 dias. Se edicao.json for
// mais recente que a primeira de edicoes.json (rotina ainda não
// arquivou), ela entra na frente — nada some. A leitura também
// filtra edições fora da janela de 7 dias contada da edição mais
// recente, para uma poda esquecida não exibir vaga velha.
//
// company_about (opcional por vaga): { text, sector?, website?,
// source_url, source_label } — texto curto pesquisado em fonte
// real (site da empresa, documento oficial), exibido com a fonte
// linkada. Sem fonte confiável, o campo é omitido e a página
// mostra texto honesto + link do anúncio original. Nunca inventar.
// ============================================================

export interface EditionCourse {
  title: string;
  provider: string;
  url: string;
}

export interface CompanyAbout {
  text: string;
  sector?: string;
  website?: string;
  source_url: string;
  source_label: string;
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
  company_about?: CompanyAbout;
}

interface Edition {
  edition_date: string;
  found: number;
  jobs: EditionJob[];
}

const RETENTION_DAYS = 7;

function allEditions(): Edition[] {
  const archived = (editionsData.editions as Edition[]).slice();
  const current = editionData as Edition;
  const editions = archived.some((e) => e.edition_date === current.edition_date)
    ? archived.map((e) => (e.edition_date === current.edition_date ? current : e))
    : [current, ...archived];
  editions.sort((a, b) => b.edition_date.localeCompare(a.edition_date));
  if (!editions.length) return editions;
  const latest = new Date(`${editions[0].edition_date}T00:00:00Z`).getTime();
  const cutoff = latest - (RETENTION_DAYS - 1) * 24 * 60 * 60 * 1000;
  return editions.filter(
    (e) => new Date(`${e.edition_date}T00:00:00Z`).getTime() >= cutoff
  );
}

const EDITIONS = allEditions();

export const editionDate: string = EDITIONS[0]?.edition_date ?? editionData.edition_date;
export const editionFound: number = EDITIONS[0]?.found ?? editionData.found;

/** Datas das edições anteriores retidas (sem a de hoje), recentes primeiro. */
export const previousEditionDates: string[] = EDITIONS.slice(1).map(
  (e) => e.edition_date
);

/** Total de vagas retidas na janela de 7 dias (hoje + dias anteriores). */
export const retainedJobsCount: number = EDITIONS.reduce(
  (sum, e) => sum + e.jobs.length,
  0
);

function toJob(j: EditionJob, edition_date: string): Job {
  const about = j.company_about;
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
    area: j.area?.trim() ? j.area : null,
    responsibilities: j.responsibilities ?? null,
    benefits: null,
    is_featured: Boolean(j.featured),
    is_active: true,
    views_count: 0,
    source_site: j.source,
    external_id: null,
    published_at: j.published_at,
    // created_at carrega a data da edição (agrupamento na home).
    created_at: edition_date,
    company: {
      id: '',
      name: j.company,
      slug: '',
      logo_url: null,
      website: about?.website ?? null,
      about: about?.text ?? null,
      about_source_url: about?.source_url ?? null,
      about_source_label: about?.source_label ?? null,
      sector: about?.sector ?? null,
      created_at: edition_date,
    },
  };
}

function applyFilters(jobs: Job[], filters: JobFilters): Job[] {
  let out = jobs;
  if (filters.query) {
    const q = filters.query.trim().toLowerCase();
    if (q) {
      out = out.filter((j) =>
        [j.title, j.description, j.company?.name ?? '', ...(j.tags ?? [])]
          .join(' ')
          .toLowerCase()
          .includes(q)
      );
    }
  }
  if (filters.tags?.length) {
    const wanted = filters.tags.map((t) => t.toLowerCase());
    out = out.filter((j) =>
      (j.tags ?? []).some((t) => wanted.includes(t.toLowerCase()))
    );
  }
  if (filters.sortBy === 'featured') {
    out = [...out].sort(
      (a, b) => Number(b.is_featured) - Number(a.is_featured)
    );
  }
  return out;
}

/** Todas as vagas retidas (hoje + últimos dias), recentes primeiro. */
export function editionJobs(filters: JobFilters = {}): Job[] {
  const jobs = EDITIONS.flatMap((e) =>
    e.jobs.map((j) => toJob(j, e.edition_date))
  );
  return applyFilters(jobs, filters);
}

/** Vagas de uma edição específica (data AAAA-MM-DD). */
export function editionJobsByDate(
  date: string,
  filters: JobFilters = {}
): Job[] {
  const edition = EDITIONS.find((e) => e.edition_date === date);
  if (!edition) return [];
  return applyFilters(
    edition.jobs.map((j) => toJob(j, edition.edition_date)),
    filters
  );
}

function findEditionJob(slug: string): { job: EditionJob; date: string } | null {
  for (const e of EDITIONS) {
    const job = e.jobs.find((j) => j.slug === slug);
    if (job) return { job, date: e.edition_date };
  }
  return null;
}

export function editionJobBySlug(slug: string): Job | null {
  const found = findEditionJob(slug);
  return found ? toJob(found.job, found.date) : null;
}

/** Slugs de todas as vagas retidas (generateStaticParams). */
export function editionSlugs(): string[] {
  return EDITIONS.flatMap((e) => e.jobs.map((j) => j.slug));
}

/** Cursos gratuitos de preparação da vaga (vindos da newsletter). */
export function editionCoursesBySlug(slug: string): EditionCourse[] | null {
  const found = findEditionJob(slug);
  if (!found) return null;
  return found.job.courses ?? [];
}
