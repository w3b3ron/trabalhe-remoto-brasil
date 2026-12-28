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
 * Atalhos de Instagram minimalistas (Opção C aprovada pelo Weber em
 * 2026-12-19): ícone na cor de cada perfil + nome curto, sem "@",
 * alinhados à direita, abaixo dos itens do menu, para o logo do site
 * não ter "concorrência" visual. Ordem: o Instagram do site primeiro,
 * à esquerda do @workulheta, depois o @achadulheta.
 */
const socialLinks = [
  {
    label: 'trabalheremotobrasil',
    href: 'https://www.instagram.com/trabalheremotobrasil',
    iconClassName: 'text-brand-deep',
  },
  {
    label: 'workulheta',
    href: 'https://www.instagram.com/workulheta',
    iconClassName: 'text-[#1D9E78]',
  },
  {
    label: 'achadulheta',
    href: 'https://www.instagram.com/achadulheta',
    iconClassName: 'text-[#C9932B]',
  },
];

function InstagramIcon({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Cabeçalho branco com o logo principal TrabalheRemotoBrasil.com em destaque,
 * direto sobre o fundo (sem moldura), a pedido do Weber em 2026-12-16.
 * O restante do site segue a identidade trabalheremotobrasil.com (verde escuro/mint/dourado).
 */
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto grid w-full max-w-6xl grid-cols-[auto_1fr] items-center gap-x-2 gap-y-1 px-3 py-2.5 sm:h-24 sm:gap-x-6 sm:px-6 sm:py-0">
        <Link
          href="/"
          className="flex shrink-0 items-center sm:row-span-2"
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

        <div className="flex items-center justify-end gap-0.5 sm:gap-2">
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

        <div className="col-span-2 flex items-center justify-end gap-3 sm:col-span-1 sm:col-start-2 sm:gap-[18px]">
          {socialLinks.map((social) => (
            <a
              key={social.href}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram @${social.label}`}
              className="inline-flex items-center gap-1.5 whitespace-nowrap px-0.5 py-1.5 text-xs font-semibold text-[#36554D] transition hover:text-brand-deep sm:gap-1.5 sm:py-1 sm:text-[13.5px]"
            >
              <InstagramIcon
                className={`h-[15px] w-[15px] shrink-0 sm:h-[17px] sm:w-[17px] ${social.iconClassName}`}
              />
              {social.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
