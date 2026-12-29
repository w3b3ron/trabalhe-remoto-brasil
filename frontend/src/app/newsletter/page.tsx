import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Newsletter trabalheremotobrasil.com — vagas remotas todo dia às 7h',
  description:
    'Assine grátis a newsletter trabalheremotobrasil.com: vagas remotas selecionadas para o Brasil, todo dia às 7h no seu e-mail. Assinatura por e-mail com confirmação dupla.',
};

const ASSINAR_MAILTO = 'mailto:workulheta@gmail.com?subject=ASSINAR';

const PASSOS = [
  {
    titulo: '1. Envie ASSINAR',
    texto:
      'Toque no botão abaixo: seu aplicativo de e-mail abre com a mensagem pronta para workulheta@gmail.com. É só enviar — não precisa escrever nada no corpo.',
  },
  {
    titulo: '2. Responda CONFIRMO',
    texto:
      'Você recebe uma resposta pedindo a confirmação. Responda CONFIRMO para entrar na lista. Essa confirmação dupla garante que ninguém assina o e-mail dos outros.',
  },
  {
    titulo: '3. Receba todo dia às 7h',
    texto:
      'A edição diária chega às 7h (horário de Brasília) com vagas remotas selecionadas, salários transparentes quando informados e link para o anúncio original.',
  },
];

export default function NewsletterPage() {
  return (
    <div className="mx-auto max-w-3xl py-6">
      <section className="overflow-hidden rounded-3xl bg-brand-deep px-6 py-10 text-center text-white sm:px-10">
        <h1 className="text-balance break-words text-[clamp(24px,5vw,40px)] font-bold leading-[1.1] tracking-tight">
          trabalheremotobrasil.com — vagas remotas no seu e-mail, todo dia às 7h
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-base text-brand-soft/85 sm:text-lg">
          Seu próximo trabalho começa aqui. Grátis, sem spam e com
          descadastro simples quando quiser.
        </p>
        <a
          href={ASSINAR_MAILTO}
          className="tap-target mt-7 inline-flex items-center justify-center rounded-full bg-brand-mint px-8 py-3 text-base font-bold text-brand-card transition hover:bg-[#35B28C]"
        >
          Assinar grátis por e-mail →
        </a>
        <p className="mt-3 text-sm text-brand-soft/70">
          Ou envie um e-mail com o assunto <strong>ASSINAR</strong> para{' '}
          workulheta@gmail.com
        </p>
      </section>

      <section aria-label="Como funciona a assinatura" className="mt-8 grid gap-4 sm:grid-cols-3">
        {PASSOS.map((passo) => (
          <article
            key={passo.titulo}
            className="rounded-3xl border border-brand-border border-t-4 border-t-brand-mint bg-brand-card p-5 text-brand-soft"
          >
            <h2 className="font-bold text-brand-gold">{passo.titulo}</h2>
            <p className="mt-2 text-sm leading-relaxed text-brand-soft/85">{passo.texto}</p>
          </article>
        ))}
      </section>

      <section className="mt-8 rounded-3xl bg-brand-soft p-6 text-brand-graphite dark:bg-white/5 dark:text-brand-soft">
        <h2 className="text-lg font-bold">Para sair, é um e-mail também</h2>
        <p className="mt-2 text-sm leading-relaxed">
          Envie um e-mail com o assunto <strong>SAIR</strong> para
          workulheta@gmail.com e você é removido da lista na hora, com
          confirmação. Sem senha, sem formulário escondido.
        </p>
        <p className="mt-3 text-sm leading-relaxed">
          Prefere ver as vagas no Instagram? Siga{' '}
          <a
            href="https://www.instagram.com/trabalheremotobrasil"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand-green underline underline-offset-2 dark:text-brand-mint"
          >
            @trabalheremotobrasil
          </a>{' '}
          — carrossel diário com as vagas do dia e links nos stories.
        </p>
      </section>
    </div>
  );
}
