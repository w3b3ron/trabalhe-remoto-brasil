import loja from '@/data/loja.json';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Loja — TrabalheRemotoBrasil',
  description:
    'Produtos selecionados para o home office pelo achadulheta, com preço e data. Links de afiliado.',
};

type Product = (typeof loja.products)[number];

function formatPrice(value: number) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

export default function StorePage() {
  const products = loja.products as Product[];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Loja do <span className="text-accent">Home Office</span>
        </h1>
        <p className="mt-2 text-neutral-600 dark:text-neutral-400">
          Achados para trabalhar melhor de casa, selecionados pelo{' '}
          <a
            href="https://www.instagram.com/achadulheta"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent hover:underline"
          >
            @achadulheta
          </a>
          .
        </p>
        <p className="mx-auto mt-4 max-w-2xl rounded-full bg-brand-soft px-4 py-2 text-sm text-brand-graphite">
          #publi — links de afiliado: você não paga nada a mais e ajuda o
          projeto a continuar gratuito.
        </p>
      </div>

      {products.length === 0 ? (
        <div className="glass rounded-app-card p-12 text-center">
          <p>Nenhum produto disponível no momento.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-app-card border border-brand-border bg-brand-card shadow-app-card"
            >
              <div className="h-1 bg-brand-mint" />
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                {'image' in product && product.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-brand-deep">
                    <span className="px-6 text-center text-sm font-medium uppercase tracking-widest text-brand-mint">
                      Achado do dia
                    </span>
                  </div>
                )}
                <span className="absolute left-3 top-3 rounded-full bg-brand-gold px-2.5 py-1 text-xs font-bold text-brand-graphite">
                  #publi
                </span>
                <span className="absolute bottom-3 right-3 rounded-full bg-brand-gold px-3 py-1.5 text-sm font-bold text-brand-graphite">
                  {formatPrice(product.price)}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5 text-brand-soft">
                <span className="text-xs font-medium uppercase tracking-wide text-brand-mint">
                  {product.segment === 'home-office'
                    ? 'Home office'
                    : product.segment}
                </span>
                <h3 className="mt-1 line-clamp-2 text-lg font-semibold text-white">
                  {product.name}
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm text-brand-soft/80">
                  {product.benefit}
                </p>
                <div className="mt-4">
                  <span className="text-2xl font-bold text-brand-gold">
                    {formatPrice(product.price)}
                  </span>{' '}
                  <span className="text-sm text-brand-soft/80">
                    {product.price_note}
                  </span>
                  <p className="mt-1 text-xs text-brand-soft/60">
                    Preço em {formatDate(product.price_date)} ·{' '}
                    {product.store} · pode mudar
                  </p>
                </div>
                <a
                  href={product.affiliate_url}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="tap-target mt-4 rounded-full bg-brand-mint px-5 py-2.5 text-center text-sm font-bold text-brand-graphite transition hover:brightness-110"
                >
                  Ver na loja →
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="rounded-app-card bg-brand-deep p-6 text-center text-brand-soft">
        <p className="text-lg font-semibold text-white">
          Um achado por dia, cada dia um tema
        </p>
        <p className="mt-1 text-sm text-brand-soft/80">
          Home office, informática, casa, telefonia, gadgets e lazer — com
          preço e data, sem promessa milagrosa.
        </p>
        <a
          href="https://www.instagram.com/achadulheta"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block rounded-full bg-brand-gold px-6 py-2.5 text-sm font-bold text-brand-graphite transition hover:brightness-110"
        >
          Seguir @achadulheta
        </a>
      </div>
    </div>
  );
}
