import { Download } from 'lucide-react';
import { BRAND_NAME } from '../data/assets';

interface HeaderProps {
  onDownloadAll: () => void;
}

export function Header({ onDownloadAll }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#0A0A0B]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        <a
          href="#inicio"
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E] rounded-sm"
        >
          {BRAND_NAME}
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400"
        >
          <a
            href="#arquivos"
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E] rounded-sm"
          >
            Arquivos
          </a>
          <a
            href="#comparar"
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E] rounded-sm"
          >
            Comparar
          </a>
          <a
            href="#acesso-ia"
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E] rounded-sm"
          >
            Acesso IA
          </a>
          <a
            href="#manifesto"
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E] rounded-sm"
          >
            Manifesto
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onDownloadAll}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#F9690E] px-4 py-2 text-sm font-semibold text-[#050505] hover:bg-[#ff7a26] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B]"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Baixar tudo</span>
          </button>
        </div>
      </div>
    </header>
  );
}
