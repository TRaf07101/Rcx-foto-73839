import { useState } from 'react';
import type { LogoAsset } from '../data/assets';
import { formatBytesPtBR } from '../utils/assetHelpers';

type BackdropMode = 'black' | 'graphite' | 'grid';

interface ComparisonSectionProps {
  assets: LogoAsset[];
  onInspect: (asset: LogoAsset) => void;
}

const BACKDROP_OPTIONS: { id: BackdropMode; label: string; className: string }[] = [
  { id: 'black', label: 'Fundo preto', className: 'bg-black' },
  { id: 'graphite', label: 'Fundo grafite', className: 'bg-zinc-900' },
  { id: 'grid', label: 'Grade neutra', className: 'preview-grid-surface' },
];

export function ComparisonSection({ assets, onInspect }: ComparisonSectionProps) {
  const [backdrop, setBackdrop] = useState<BackdropMode>('black');
  const activeOption =
    BACKDROP_OPTIONS.find((option) => option.id === backdrop) ?? BACKDROP_OPTIONS[0];

  return (
    <section
      id="comparar"
      aria-labelledby="comparar-titulo"
      className="scroll-mt-24 border-t border-zinc-800/80 py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-2.5">
            <p className="text-xs font-medium text-zinc-400">
              Proporções e enquadramento
            </p>
            <h2
              id="comparar-titulo"
              className="font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance]"
            >
              Comparação lado a lado
            </h2>
            <p className="text-sm leading-relaxed text-zinc-400">
              Alterne o fundo da moldura para visualizar as margens da versão horizontal
              (3:2) e da versão quadrada (1:1) antes de aplicar em sites ou perfis.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Fundo de visualização"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-[#111114] border border-zinc-800/80 p-1"
          >
            {BACKDROP_OPTIONS.map((option) => {
              const isActive = option.id === backdrop;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setBackdrop(option.id)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E] ${
                    isActive
                      ? 'bg-zinc-800 text-white'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="comparison-grid"
          data-backdrop={backdrop}
          className="grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          {assets.map((asset) => (
            <div key={asset.id} className="space-y-4">
              <button
                type="button"
                onClick={() => onInspect(asset)}
                aria-label={`Inspecionar ${asset.title} em tela cheia`}
                className={`flex aspect-[4/3] w-full items-center justify-center rounded-xl border border-zinc-800/80 p-8 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E] ${activeOption.className}`}
              >
                <img
                  src={asset.path}
                  alt={asset.alt}
                  width={asset.width}
                  height={asset.height}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain rounded-sm shadow-sm"
                />
              </button>

              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-800/70 pb-3">
                <span className="font-medium text-zinc-100">{asset.shortLabel}</span>
                <span className="font-mono text-xs text-zinc-400 tabular-nums">
                  {asset.aspectRatio} · {asset.width}×{asset.height} px · {formatBytesPtBR(asset.sizeBytes)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
