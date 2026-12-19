'use client';

import Link from 'next/link';
import { JobCard } from './JobCard';
import { JobRow } from './JobRow';
import type { Job } from '@/types';

interface JobListProps {
  /** Cards escuros (6 primeiras vagas da edição mais recente). Vazio com busca ativa. */
  cardJobs?: Job[];
  /** Lista única e contínua ("Outras vagas" ou resultados da busca). */
  rowJobs: Job[];
  /** Busca por texto (?q=): título, empresa, descrição e tags. */
  query?: string;
  /** Há busca, contrato ou senioridade ativos (vindos do banner). */
  hasFilters?: boolean;
}

function filterByQuery(jobs: Job[], query?: string): Job[] {
  const q = query?.trim().toLowerCase();
  if (!q) return jobs;
  return jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(q) ||
      (job.company?.name ?? '').toLowerCase().includes(q) ||
      (job.description ?? '').toLowerCase().includes(q) ||
      (job.tags ?? []).some((tag) => tag.toLowerCase().includes(q))
  );
}

/**
 * Home em lista única (prévia aprovada pelo Weber em 19/12/2026):
 * 6 cards com as vagas do dia + "Outras vagas" numa lista contínua —
 * restante de hoje seguido dos dias anteriores, sem separador por dia;
 * a data de cada vaga está na linha "Publicada em". Com busca/filtro
 * ativos, só a lista única filtrada (sem os cards fixos).
 * Os títulos das seções ficam na página (app/page.tsx).
 */
export function JobList({ cardJobs = [], rowJobs, query, hasFilters = false }: JobListProps) {
  const cards = filterByQuery(cardJobs, query);
  const rows = filterByQuery(rowJobs, query);

  if (cards.length === 0 && rows.length === 0) {
    return (
      <div className="mt-8 rounded-app-card bg-surface-light p-12 text-center shadow-app-card dark:bg-surface-dark">
        <p className="text-lg font-medium">Nenhuma vaga encontrada</p>
        <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
          Tente outros termos de busca ou remova os filtros.
        </p>
        {hasFilters && (
          <Link
            href="/"
            className="tap-target mt-5 inline-flex items-center rounded-full border border-neutral-300 px-5 text-[15px] font-semibold transition hover:bg-neutral-50 dark:border-white/20 dark:hover:bg-white/10"
          >
            Limpar filtros
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {cards.length > 0 && (
        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}

      {rows.length > 0 && (
        <ul className="divide-y divide-neutral-200 overflow-hidden rounded-3xl bg-surface-light shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:divide-white/10 dark:bg-surface-dark">
          {rows.map((job) => (
            <li key={job.id}>
              <JobRow job={job} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
