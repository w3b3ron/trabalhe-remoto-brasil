import type { Metadata } from 'next';
import { fetchJobs } from '@/services/jobs';
import {
  editionDate,
  editionFound,
  editionJobsByDate,
  previousEditionDates,
} from '@/services/edition';
import { Hero } from '@/components/home/Hero';
import { JobList } from '@/components/jobs/JobList';
import type { Job } from '@/types';

export const metadata: Metadata = {
  title: 'TrabalheRemotoBrasil — Vagas Remotas para Brasileiros',
};

export const revalidate = 60; // ISR: revalida a cada 60s

const TOP_TAGS = 4;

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

  // Sem busca/filtro: hoje em destaque + edições dos últimos dias (retenção
  // de 7 dias). Com busca/filtro, a lista única cobre todo o conjunto retido.
  const todayJobs = hasFilters ? jobs : editionJobsByDate(editionDate);
  const previousEditions = hasFilters
    ? []
    : previousEditionDates
        .map((date) => ({ date, jobs: editionJobsByDate(date) }))
        .filter((e) => e.jobs.length > 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Hero
        topTags={topTagsOf(jobs)}
        initialQuery={sp.q ?? ''}
        initialContract={sp.contract ?? ''}
        initialLevel={sp.level ?? ''}
      />

      <section className="mt-10 mb-2">
        <h2 className="text-2xl font-bold text-text-primary-light">
          Vagas de hoje — edição workulheta de{' '}
          {editionDate.split('-').reverse().join('/')}
        </h2>
        <p className="mt-1 text-text-primary-light/70">
          As mesmas vagas da newsletter e do Instagram: selecionadas entre{' '}
          {editionFound} oportunidades remotas elegíveis para o Brasil. Toque
          numa vaga para ver os detalhes e o anúncio original.
        </p>
      </section>

      <JobList
        // key: a cada nova busca, o estado da lista ("ver todas") é recriado.
        key={`${sp.q ?? ''}|${sp.contract ?? ''}|${sp.level ?? ''}`}
        jobs={todayJobs}
        query={sp.q}
        hasFilters={hasFilters}
      />

      {previousEditions.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-bold text-text-primary-light">
            Vagas dos últimos dias
          </h2>
          <p className="mt-1 text-text-primary-light/70">
            As edições anteriores ficam no site por 7 dias. Confirme no
            anúncio original se a vaga ainda está aberta antes de se
            candidatar.
          </p>
          {previousEditions.map((edition) => (
            <div key={edition.date} className="mt-10">
              <h3 className="text-xl font-bold text-text-primary-light">
                Edição de {edition.date.split('-').reverse().join('/')} —{' '}
                {edition.jobs.length}{' '}
                {edition.jobs.length === 1 ? 'vaga' : 'vagas'}
              </h3>
              <JobList jobs={edition.jobs} />
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
