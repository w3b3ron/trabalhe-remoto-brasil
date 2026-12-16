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
      <nav className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between gap-2 px-3 sm:h-24 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label="TrabalheRemotoBrasil.com — página inicial"
        >
          <span className="relative block h-8 w-[76px] sm:h-[84px] sm:w-64">
            <Image
              src="/brand/trabalheremoto_logo01_transparent.png"
              alt="TrabalheRemotoBrasil.com"
              fill
              className="object-contain object-left"
              priority
            />
          </span>
        </Link>

        <div className="flex items-center gap-0 sm:gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="tap-target inline-flex items-center rounded-full px-1 py-1.5 text-[10px] font-medium text-brand-graphite transition hover:bg-brand-soft hover:text-brand-deep sm:px-4 sm:py-2 sm:text-sm"
            >
              {item.label}
            </Link>
          ))}
          <div className="ml-1 flex flex-col gap-1 sm:ml-2 sm:flex-row sm:gap-2">
            <a
              href="https://www.instagram.com/workulheta"
              target="_blank"
              rel="noopener noreferrer"
              className="tap-target inline-flex items-center justify-center rounded-full bg-brand-mint px-1.5 py-0.5 text-[9px] font-bold text-brand-card transition hover:bg-[#35B28C] sm:px-4 sm:py-2 sm:text-sm"
            >
              @workulheta
            </a>
            <a
              href="https://www.instagram.com/achadulheta"
              target="_blank"
              rel="noopener noreferrer"
              className="tap-target inline-flex items-center justify-center rounded-full bg-brand-gold px-1.5 py-0.5 text-[9px] font-bold text-brand-card transition hover:brightness-105 sm:px-4 sm:py-2 sm:text-sm"
            >
              @achadulheta
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
