import type { Metadata } from 'next';
import { fetchJobs } from '@/services/jobs';
import {
  editionDate,
  editionFound,
  editionJobsByDate,
  previousEditionDates,
  retainedJobsCount,
} from '@/services/edition';
import { formatDay } from '@/lib/job-format';
import { Hero } from '@/components/home/Hero';
import { JobList } from '@/components/jobs/JobList';
import type { Job } from '@/types';

export const metadata: Metadata = {
  title: 'TrabalheRemotoBrasil — Vagas Remotas para Brasileiros',
};

export const revalidate = 60; // ISR: revalida a cada 60s

const TOP_TAGS = 4;
/** Cards escuros na home: as 6 primeiras vagas da edição mais recente. */
const TODAY_CARDS = 6;

/** Tags mais frequentes entre as vagas publicadas (empate: ordem alfabética). */
function topTagsOf(jobs: Job[]): string[] {
  const counts = new Map<string, number>();
  for (const job of jobs) {
    const unique = Array.from(new Set((job.tags ?? []).map((t) => t.trim()).filter(Boolean)));
    for (const tag of unique) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'pt-BR'))
    .slice(0, TOP_TAGS)
    .map(([tag]) => tag);
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    contract?: string;
    level?: string;
    tag?: string | string[];
    sort?: string;
  }>;
}) {
  const sp = await searchParams;

  // Os filtros ficam só no banner (Hero), que envia ?q=&contract=&level=&tag=&sort= para esta página.
  // Contrato, senioridade e tags filtram no servidor; a busca por texto (?q=) é aplicada na
  // lista (título, empresa, descrição e tags).
  const tags = Array.isArray(sp.tag) ? sp.tag : sp.tag ? [sp.tag] : [];
  const sortBy: 'recent' | 'salary' | 'featured' | undefined =
    sp.sort === 'salary' || sp.sort === 'featured' ? sp.sort : undefined;

  const jobs = await fetchJobs({
    query: sp.q,
    contract_type: sp.contract,
    experience_level: sp.level,
    tags,
    sortBy,
  });

  const hasFilters = Boolean(sp.q || sp.contract || sp.level || tags.length);

  // Home em lista única (prévia aprovada pelo Weber em 19/12/2026), sem
  // separação por dia: 6 cards com as vagas do dia + "Outras vagas" numa
  // lista contínua (restante de hoje seguido dos dias anteriores, janela
  // de 7 dias); a data de cada vaga está na linha "Publicada em".
  // Com busca/filtro, só a lista única filtrada, sem os cards fixos.
  const todayJobs = editionJobsByDate(editionDate);
  const cardJobs = todayJobs.slice(0, TODAY_CARDS);
  const rowJobs = [
    ...todayJobs.slice(TODAY_CARDS),
    ...previousEditionDates.flatMap((date) => editionJobsByDate(date)),
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Hero
        topTags={topTagsOf(jobs)}
        initialQuery={sp.q ?? ''}
        initialContract={sp.contract ?? ''}
        initialLevel={sp.level ?? ''}
      />

      {hasFilters ? (
        <section className="mt-10" aria-labelledby="titulo-resultados">
          <h2
            id="titulo-resultados"
            className="text-2xl font-bold text-text-primary-light"
          >
            Resultados da busca
          </h2>
          <p className="mt-1 text-text-primary-light/70">
            {jobs.length} {jobs.length === 1 ? 'vaga encontrada' : 'vagas encontradas'}{' '}
            entre as vagas dos últimos 7 dias.
          </p>
          <div className="mt-8">
            <JobList
              key={`${sp.q ?? ''}|${sp.contract ?? ''}|${sp.level ?? ''}`}
              rowJobs={jobs}
              query={sp.q}
              hasFilters={hasFilters}
            />
          </div>
        </section>
      ) : (
        <>
          <section className="mt-10" aria-labelledby="titulo-vagas-hoje">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <h2
                id="titulo-vagas-hoje"
                className="text-2xl font-bold text-text-primary-light"
              >
                Vagas de hoje
              </h2>
              <span className="rounded-full bg-brand-deep px-3 py-1 text-sm font-bold text-brand-gold">
                {retainedJobsCount}{' '}
                {retainedJobsCount === 1
                  ? 'vaga dos últimos 7 dias'
                  : 'vagas dos últimos 7 dias'}
              </span>
            </div>
            <p className="mt-1 text-text-primary-light/70">
              Edição trabalheremotobrasil.com de {formatDay(editionDate)}: {todayJobs.length}{' '}
              {todayJobs.length === 1 ? 'vaga selecionada' : 'vagas selecionadas'}{' '}
              entre {editionFound} oportunidades remotas elegíveis para o Brasil —
              as mesmas da newsletter e do Instagram.
            </p>
            <div className="mt-8">
              <JobList cardJobs={cardJobs} rowJobs={[]} />
            </div>
          </section>

          {rowJobs.length > 0 && (
            <section className="mt-14" aria-labelledby="titulo-outras-vagas">
              <h2
                id="titulo-outras-vagas"
                className="text-2xl font-bold text-text-primary-light"
              >
                Outras vagas
              </h2>
              <p className="mt-1 text-text-primary-light/70">
                O restante de hoje e as vagas dos dias anteriores, numa lista só,
                da mais recente para a mais antiga. A data de cada vaga está na
                linha “Publicada em” — confirme no anúncio original se ela ainda
                está aberta antes de se candidatar.
              </p>
              <div className="mt-8">
                <JobList rowJobs={rowJobs} />
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
