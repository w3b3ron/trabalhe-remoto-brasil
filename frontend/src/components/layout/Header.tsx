'use client';

import Link from 'next/link';
import Image from 'next/image';

const navItems = [
  { label: 'Vagas', href: '/' },
  { label: 'Newsletter', href: '/newsletter' },
  { label: 'Cursos', href: '/cursos' },
  { label: 'Loja', href: '/loja' },
];

/**
 * Cabeçalho branco com o logo principal TrabalheRemotoBrasil.com em destaque,
 * direto sobre o fundo (sem moldura), a pedido do Weber em 2026-12-16.
 * O restante do site segue a identidade workulheta (verde escuro/mint/dourado).
 */
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-2 gap-y-2 px-3 py-2.5 sm:h-24 sm:flex-nowrap sm:px-6 sm:py-0">
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label="TrabalheRemotoBrasil.com — página inicial"
        >
          <span className="relative block h-10 w-[112px] sm:h-[84px] sm:w-64">
            <Image
              src="/brand/trabalheremoto_logo01_transparent.png"
              alt="TrabalheRemotoBrasil.com"
              fill
              className="object-contain object-left"
              priority
            />
          </span>
        </Link>

        <div className="flex items-center gap-0.5 sm:gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="tap-target inline-flex items-center rounded-full px-1 py-1.5 text-xs font-medium text-brand-graphite transition hover:bg-brand-soft hover:text-brand-deep sm:px-4 sm:py-2 sm:text-sm"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="order-3 flex w-full gap-2 sm:order-none sm:ml-2 sm:w-auto">
            <a
              href="https://www.instagram.com/workulheta"
              target="_blank"
              rel="noopener noreferrer"
              className="tap-target inline-flex flex-1 items-center justify-center rounded-full bg-brand-mint px-3 py-2 text-[13px] font-bold text-brand-card transition hover:bg-[#35B28C] sm:flex-none sm:px-4 sm:text-sm"
            >
              @workulheta
            </a>
            <a
              href="https://www.instagram.com/achadulheta"
              target="_blank"
              rel="noopener noreferrer"
              className="tap-target inline-flex flex-1 items-center justify-center rounded-full bg-brand-gold px-3 py-2 text-[13px] font-bold text-brand-card transition hover:brightness-105 sm:flex-none sm:px-4 sm:text-sm"
            >
              @achadulheta
            </a>
        </div>
      </nav>
    </header>
  );
}
