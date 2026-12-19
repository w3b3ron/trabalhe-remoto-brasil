import Link from 'next/link';
import type { Job } from '@/types';
import { experienceLabel, formatDay, salaryLabel } from '@/lib/job-format';

interface JobRowProps {
  job: Job;
}

/**
 * Vaga em formato horizontal (lista única da home). Três linhas:
 *   Empresa - Título (Salário, só quando informado)
 *   Área · Fonte: X
 *   Publicada em DD/MM/AAAA (data da edição em que a vaga entrou no site)
 * A linha inteira é um link para a página da vaga. Campos ausentes são
 * omitidos — salário não informado não aparece aqui (fica na página da
 * vaga), conforme pedido do Weber em 19/12/2026.
 */
export function JobRow({ job }: JobRowProps) {
  const company = job.company?.name ?? 'Empresa não informada';
  const meta =
    [job.area, job.source_site ? `Fonte: ${job.source_site}` : null]
      .filter(Boolean)
      .join(' · ') ||
    [job.contract_type, experienceLabel(job.experience_level), job.location]
      .filter(Boolean)
      .join(' - ');
  // created_at carrega a data da edição (ver services/edition.ts).
  const published = formatDay(job.created_at);
  const salary = salaryLabel(job.salary_min, job.salary_max, job.salary_currency);

  return (
    <Link
      href={`/vaga/${job.slug}`}
      className="group flex min-h-[44px] items-center justify-between gap-4 px-5 py-4 transition hover:bg-neutral-50 focus-visible:relative focus-visible:z-10 dark:hover:bg-white/5"
    >
      <span className="min-w-0 space-y-1">
        <span className="block text-base leading-snug">
          <span className="font-semibold text-neutral-600 dark:text-neutral-400">{company}</span>
          {' - '}
          <span className="font-bold">{job.title}</span>
          {salary && (
            <>
              {' '}
              <span className="whitespace-nowrap font-semibold text-brand-green dark:text-brand-mint">
                ({salary})
              </span>
            </>
          )}
        </span>
        {meta && (
          <span className="block text-sm text-neutral-600 dark:text-neutral-300">{meta}</span>
        )}
        {published && (
          <span className="block text-sm text-neutral-500 dark:text-neutral-400">
            Publicada em {published}
          </span>
        )}
      </span>
      <span
        aria-hidden="true"
        className="shrink-0 text-lg font-bold text-brand-green transition group-hover:translate-x-0.5 dark:text-brand-mint"
      >
        →
      </span>
    </Link>
  );
}
