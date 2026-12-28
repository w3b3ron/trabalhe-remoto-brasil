import cursos from '@/data/cursos.json';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cursos gratuitos — TrabalheRemotoBrasil',
  description:
    'Curadoria dos cursos gratuitos mais procurados para conquistar vagas remotas: programação, dados, design, marketing, idiomas e mais.',
};

type Area = (typeof cursos.areas)[number];

export default function CoursesPage() {
  const areas = cursos.areas as Area[];

  return (
    <div className="space-y-10">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Cursos <span className="text-accent">gratuitos</span> mais procurados
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-neutral-600 dark:text-neutral-400">
          Curadoria trabalheremotobrasil.com para quem quer se preparar para vagas remotas —
          só plataformas confiáveis, com links conferidos. Alguns certificados
          são opcionais e pagos; o conteúdo pode ser acessado gratuitamente,
          confira as condições em cada plataforma.
        </p>
      </div>

      {areas.map((area) => (
        <section key={area.id} aria-labelledby={`area-${area.id}`} className="space-y-4">
          <div>
            <h2 id={`area-${area.id}`} className="text-2xl font-bold tracking-tight">
              {area.name}
            </h2>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              {area.description}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {area.courses.map((course) => (
              <article
                key={course.url}
                className="flex flex-col overflow-hidden rounded-app-card border border-brand-border bg-brand-card shadow-app-card"
              >
                <div className="h-1 bg-brand-mint" />
                <div className="flex flex-1 flex-col p-5 text-brand-soft">
                  <span className="text-xs font-medium uppercase tracking-wide text-brand-mint">
                    {course.provider}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-white">
                    {course.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-brand-soft/80">
                    {course.description}
                  </p>
                  <p className="mt-3 text-xs text-brand-soft/60">{course.price_note}</p>
                  <a
                    href={course.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tap-target mt-4 rounded-full bg-brand-mint px-5 py-2.5 text-center text-sm font-bold text-brand-graphite transition hover:brightness-110"
                  >
                    Ver curso →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      <div className="rounded-app-card bg-brand-deep p-6 text-center text-brand-soft">
        <p className="text-lg font-semibold text-white">
          Cursos feitos para a vaga que você quer
        </p>
        <p className="mt-1 text-sm text-brand-soft/80">
          Na página de cada vaga do dia, a newsletter indica cursos gratuitos
          de preparação ligados aos requisitos daquela oportunidade.
        </p>
        <a
          href="/newsletter"
          className="mt-4 inline-block rounded-full bg-brand-gold px-6 py-2.5 text-sm font-bold text-brand-graphite transition hover:brightness-110"
        >
          Assinar a newsletter grátis
        </a>
      </div>
    </div>
  );
}
