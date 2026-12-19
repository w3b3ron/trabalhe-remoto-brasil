import Link from 'next/link';
import type { Job } from '@/types';
import {
  companyFacts,
  experienceLabel,
  formatDay,
  salaryLabel,
  websiteHost,
} from '@/lib/job-format';
import { CompanyLogo } from './CompanyLogo';
import { SaveJobButton } from './SaveJobButton';

interface JobCardProps {
  job: Job;
}

const MAX_TAGS = 6;

/**
 * Card de vaga: sempre exibido completo (sem expandir/recolher).
 * Campos ausentes são omitidos; nunca exibimos placeholders.
 */
export function JobCard({ job }: JobCardProps) {
  const company = job.company;
  const companyName = company?.name ?? 'Empresa não informada';
  const level = experienceLabel(job.experience_level);
  const tags = job.tags ?? [];
  const visibleTags = tags.slice(0, MAX_TAGS);
  const hiddenTags = tags.length - visibleTags.length;
  // created_at carrega a data da edição em que a vaga entrou no site.
  const published = formatDay(job.created_at);
  const host = websiteHost(company?.website);
  const facts = companyFacts(company);
  // Salário só aparece quando informado; "não informado" fica na página da vaga.
  const salary = salaryLabel(job.salary_min, job.salary_max, job.salary_currency);

  const details = [
    { label: 'Contrato', value: job.contract_type },
    { label: 'Senioridade', value: level },
    { label: 'Fonte', value: job.source_site },
    { label: 'Publicada em', value: published },
  ].filter((d) => Boolean(d.value));

  return (
    <article className="flex h-full flex-col gap-[18px] overflow-hidden rounded-3xl border border-brand-border border-t-4 border-t-brand-mint bg-brand-card p-6 text-brand-soft shadow-[0_4px_24px_rgba(16,62,61,0.18)]">
      {/* Linha superior: logo, empresa, destaque */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <CompanyLogo
            name={companyName}
            logoUrl={company?.logo_url}
            size={48}
            className="rounded-[14px]"
          />
          <span className="truncate text-[15px] font-semibold text-brand-soft/80">
            {companyName}
          </span>
        </div>
        {job.is_featured && (
          <span className="shrink-0 rounded-full bg-brand-gold px-3 py-1.5 text-sm font-bold text-brand-card">
            Destaque
          </span>
        )}
      </div>

      {/* Título e área */}
      <div>
        <h3 className="line-clamp-2 text-[21px] font-bold leading-tight tracking-tight">
          {job.title}
        </h3>
        {job.area && (
          <p className="mt-1.5 text-sm font-semibold text-brand-mint">{job.area}</p>
        )}
      </div>

      {/* Chips principais */}
      <div className="flex flex-wrap gap-2">
        {job.contract_type && (
          <span className="rounded-lg bg-brand-mint/15 px-2.5 py-1.5 text-sm font-semibold text-brand-mint">
            {job.contract_type}
          </span>
        )}
        {level && (
          <span className="rounded-lg bg-white/10 px-2.5 py-1.5 text-sm font-semibold text-brand-soft">
            {level}
          </span>
        )}
        {job.location && (
          <span className="rounded-lg bg-brand-soft px-2.5 py-1.5 text-sm font-semibold text-brand-deep">
            {job.location}
          </span>
        )}
      </div>

      {/* Descrição */}
      {job.description && (
        <p className="line-clamp-4 text-[15px] leading-[1.55] text-brand-soft/85">
          {job.description}
        </p>
      )}

      {/* Tecnologias */}
      {visibleTags.length > 0 && (
        <div className="space-y-2 border-t border-white/10 pt-[18px]">
          <h4 className="text-xs font-bold uppercase tracking-[0.08em] text-brand-soft/60">
            Tecnologias
          </h4>
          <ul className="flex flex-wrap gap-2">
            {visibleTags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold text-brand-soft"
              >
                {tag}
              </li>
            ))}
            {hiddenTags > 0 && (
              <li className="rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold text-brand-soft/70">
                +{hiddenTags}
              </li>
            )}
          </ul>
        </div>
      )}

      {/* Detalhes */}
      {details.length > 0 && (
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3.5">
          {details.map((d) => (
            <div key={d.label} className="min-w-0">
              <dt className="text-xs font-semibold text-brand-soft/60">
                {d.label}
              </dt>
              <dd className="text-[15px] font-semibold" suppressHydrationWarning>
                {d.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {/* Sobre a empresa (só quando há dado real) */}
      {(facts.length > 0 || host) && (
        <div className="flex items-center gap-3 rounded-2xl bg-white/5 p-3.5">
          <CompanyLogo
            name={companyName}
            logoUrl={company?.logo_url}
            size={40}
            className="rounded-xl"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">Sobre a {companyName}</p>
            {facts.length > 0 && (
              <p className="line-clamp-2 text-sm text-brand-soft/60">
                {facts.join(' · ')}
              </p>
            )}
            {host && (
              <a
                href={company?.website ?? undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="block truncate text-sm font-medium text-brand-mint underline-offset-2 hover:underline"
              >
                {host} ↗
              </a>
            )}
          </div>
        </div>
      )}

      {/* Rodapé: salário (só quando informado) e ações */}
      <div className="mt-auto space-y-3 border-t border-white/10 pt-4">
        {salary && (
          <p className="text-[17px] font-extrabold tracking-tight">{salary}</p>
        )}
        <div className="flex items-center gap-2">
          <SaveJobButton jobId={job.id} jobTitle={job.title} />
          <Link
            href={`/vaga/${job.slug}`}
            className="tap-target inline-flex items-center rounded-full flex-1 justify-center bg-brand-mint px-6 text-[15px] font-bold text-brand-card transition hover:bg-[#35B28C]"
          >
            Ver vaga completa →
          </Link>
        </div>
      </div>
    </article>
  );
}
