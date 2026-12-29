import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  ImageOff,
  Maximize2,
} from 'lucide-react';
import type { LogoAsset, SnippetKind } from '../data/assets';
import { buildSnippet, formatBytesPtBR } from '../utils/assetHelpers';
import {
  copyToClipboard,
  downloadAssetAsPng,
  downloadOriginalAsset,
} from '../utils/download';

interface AssetCardProps {
  asset: LogoAsset;
  origin: string;
  onInspect: (asset: LogoAsset) => void;
  onNotify: (message: string) => void;
}

const SNIPPET_TABS: { id: SnippetKind; label: string }[] = [
  { id: 'url', label: 'URL direta' },
  { id: 'markdown', label: 'Markdown' },
  { id: 'html', label: 'HTML' },
  { id: 'curl', label: 'cURL' },
];

export function AssetCard({ asset, origin, onInspect, onNotify }: AssetCardProps) {
  const [snippetKind, setSnippetKind] = useState<SnippetKind>('url');
  const [copiedKey, setCopiedKey] = useState<'url' | 'snippet' | null>(null);
  const [convertingPng, setConvertingPng] = useState(false);
  const [imageError, setImageError] = useState(false);

  const snippetValue = buildSnippet(asset, snippetKind, origin);
  const directUrl = buildSnippet(asset, 'url', origin);

  const handleCopy = async (text: string, key: 'url' | 'snippet', label: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      onNotify(`${label} copiado.`);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } else {
      onNotify('Não foi possível copiar automaticamente.');
    }
  };

  const handleDownloadJpg = () => {
    downloadOriginalAsset(asset);
    onNotify(`Download iniciado: ${asset.fileName}`);
  };

  const handleDownloadPng = async () => {
    if (convertingPng) return;
    setConvertingPng(true);
    try {
      await downloadAssetAsPng(asset);
      onNotify(`Download PNG iniciado (${asset.shortLabel}).`);
    } catch {
      onNotify('Erro ao converter imagem para PNG.');
    } finally {
      setConvertingPng(false);
    }
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-zinc-800/80 bg-[#111114]">
      <div className="p-5 pb-0">
        <button
          type="button"
          onClick={() => onInspect(asset)}
          aria-label={`Ampliar ${asset.title}`}
          className="group relative flex w-full items-center justify-center overflow-hidden rounded-lg bg-black border border-zinc-800/70 aspect-[3/2] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E]"
        >
          {imageError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-zinc-950 p-6 text-zinc-400">
              <ImageOff className="h-6 w-6 text-zinc-500" aria-hidden="true" />
              <span className="text-sm font-medium text-zinc-300">{asset.title}</span>
              <span className="text-xs text-zinc-500">Imagem indisponível</span>
            </div>
          ) : (
            <img
              src={asset.path}
              alt={asset.alt}
              width={asset.width}
              height={asset.height}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          )}

          <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-black/80 px-2.5 py-1.5 text-xs font-medium text-zinc-100 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ampliar</span>
          </span>
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-6">
        <div className="space-y-2">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400 tabular-nums">
            <span>{asset.shortLabel}</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span>{asset.aspectRatio}</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span>{asset.width} × {asset.height} px</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span>{formatBytesPtBR(asset.sizeBytes)}</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span>{asset.format}</span>
          </p>
          <h3 className="font-display text-xl font-semibold tracking-tight text-white">
            {asset.title}
          </h3>
          <p className="text-sm leading-relaxed text-zinc-400">
            {asset.recommendedUse}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownloadJpg}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#F9690E] px-4 py-2 text-sm font-semibold text-[#050505] hover:bg-[#ff7a26] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111114]"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Baixar JPG</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={convertingPng}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-transparent px-4 py-2 text-sm font-medium text-zinc-100 hover:border-zinc-500 hover:bg-zinc-800/50 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E]"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{convertingPng ? 'Gerando PNG…' : 'Baixar PNG'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleCopy(directUrl, 'url', 'Link direto')}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3.5 py-2 text-sm font-medium text-zinc-200 hover:border-zinc-600 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E]"
          >
            {copiedKey === 'url' ? (
              <Check className="h-4 w-4 text-[#F9690E] shrink-0" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{copiedKey === 'url' ? 'Copiado' : 'Copiar link'}</span>
          </button>

          <a
            href={asset.path}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir arquivo original de ${asset.title}`}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E]"
          >
            <span>Abrir</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-auto space-y-2.5 border-t border-zinc-800/80 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              role="tablist"
              aria-label={`Formatos de código para ${asset.title}`}
              className="inline-flex items-center gap-1 rounded-lg bg-zinc-900/90 p-1"
            >
              {SNIPPET_TABS.map((tab) => {
                const active = snippetKind === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSnippetKind(tab.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E] ${
                      active
                        ? 'bg-zinc-800 text-white'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                const label =
                  SNIPPET_TABS.find((t) => t.id === snippetKind)?.label ?? 'Trecho';
                handleCopy(snippetValue, 'snippet', label);
              }}
              aria-label={`Copiar ${SNIPPET_TABS.find((t) => t.id === snippetKind)?.label ?? 'código'} de ${asset.title}`}
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-zinc-400 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E]"
            >
              {copiedKey === 'snippet' ? (
                <Check className="h-3.5 w-3.5 text-[#F9690E]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copiedKey === 'snippet' ? 'Copiado' : 'Copiar código'}</span>
            </button>
          </div>

          <pre className="overflow-x-auto rounded-lg bg-[#09090B] px-3.5 py-2.5 font-mono text-xs leading-relaxed text-zinc-300 border border-zinc-800/70">
            <code>{snippetValue}</code>
          </pre>
        </div>
      </div>
    </article>
  );
}
