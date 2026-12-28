import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { ThemeProvider } from '@/components/providers/ThemeProvider';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: {
    default: 'TrabalheRemotoBrasil — Vagas Remotas para Brasileiros',
    template: '%s | TrabalheRemotoBrasil',
  },
  description:
    'Central de vagas 100% remotas para profissionais brasileiros. Busque por tecnologia, salário e empresa. Cursos recomendados e loja do home office.',
  keywords: [
    'vagas remotas',
    'trabalho remoto',
    'home office',
    'emprego remoto brasil',
    'vagas brasil',
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: 'TrabalheRemotoBrasil',
    title: 'TrabalheRemotoBrasil — Vagas Remotas para Brasileiros',
    description:
      'Central de vagas 100% remotas para profissionais brasileiros. Cursos recomendados e loja do home office.',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#103E3D' },
    { media: '(prefers-color-scheme: dark)', color: '#10201C' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <Header />
          <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:px-6">
            {children}
          </main>
          <footer className="border-t border-brand-border bg-brand-deep py-10 text-sm text-brand-soft/80">
            <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 text-center sm:px-6">
              <p className="font-semibold text-brand-soft">
                trabalheremotobrasil.com — Seu próximo trabalho começa aqui.
              </p>
              <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                <a href="/newsletter" className="font-medium text-brand-mint hover:underline">
                  Newsletter diária
                </a>
                <a
                  href="https://www.instagram.com/trabalheremotobrasil"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-brand-mint hover:underline"
                >
                  Instagram @trabalheremotobrasil
                </a>
                <a href="/sobre" className="hover:text-white">Sobre</a>
                <a href="/contato" className="hover:text-white">Contato</a>
                <a href="/termos" className="hover:text-white">Termos</a>
                <a href="/privacidade" className="hover:text-white">Privacidade</a>
              </nav>
              <p>
                © {new Date().getFullYear()} TrabalheRemotoBrasil.com — Feito com
                💻 no Brasil
              </p>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
