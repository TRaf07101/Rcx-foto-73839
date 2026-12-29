import { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  X,
} from 'lucide-react';
import type { LogoAsset } from '../data/assets';
import { formatBytesPtBR, resolvePublicUrl } from '../utils/assetHelpers';
import {
  copyToClipboard,
  downloadAssetAsPng,
  downloadOriginalAsset,
} from '../utils/download';

interface LightboxModalProps {
  asset: LogoAsset | null;
  origin: string;
  onClose: () => void;
  onNavigate: (delta: number) => void;
  onNotify: (message: string) => void;
}

export function LightboxModal({
  asset,
  origin,
  onClose,
  onNavigate,
  onNotify,
}: LightboxModalProps) {
  const [copied, setCopied] = useState(false);
  const [convertingPng, setConvertingPng] = useState(false);

  useEffect(() => {
    if (!asset) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate(1);
      if (event.key === 'ArrowLeft') onNavigate(-1);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [asset, onClose, onNavigate]);

  if (!asset) return null;

  const directUrl = resolvePublicUrl(origin, asset.path);

  const handleCopy = async () => {
    const ok = await copyToClipboard(directUrl);
    if (ok) {
      setCopied(true);
      onNotify('Link direto copiado.');
      window.setTimeout(() => setCopied(false), 1800);
    }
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
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Visualização ampliada: ${asset.title}`}
      className="fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between gap-4 border-b border-zinc-800/80 px-6 py-4">
        <div className="min-w-0">
          <h2 className="truncate font-display text-lg font-semibold text-white">
            {asset.title}
          </h2>
          <p className="text-xs text-zinc-400 tabular-nums">
            {asset.aspectRatio} · {asset.width} × {asset.height} px · {formatBytesPtBR(asset.sizeBytes)} · {asset.format}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar visualização"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-sm font-medium text-white hover:border-zinc-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
          <span>Fechar</span>
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-6 sm:p-10">
        <button
          type="button"
          onClick={() => onNavigate(-1)}
          aria-label="Imagem anterior"
          className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/90 text-white hover:border-zinc-500 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E]"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <img
          src={asset.path}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          referrerPolicy="no-referrer"
          className="max-h-full max-w-full rounded-lg border border-zinc-800/80 bg-black object-contain"
        />

        <button
          type="button"
          onClick={() => onNavigate(1)}
          aria-label="Próxima imagem"
          className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/90 text-white hover:border-zinc-500 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E]"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800/80 px-6 py-4">
        <p className="font-mono text-xs text-zinc-400 truncate max-w-md">
          {asset.path}
        </p>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              downloadOriginalAsset(asset);
              onNotify(`Download iniciado: ${asset.fileName}`);
            }}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#F9690E] px-4 py-2 text-sm font-semibold text-[#050505] hover:bg-[#ff7a26] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Baixar JPG</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={convertingPng}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-100 hover:border-zinc-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{convertingPng ? 'Gerando PNG…' : 'Baixar PNG'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-sm font-medium text-zinc-200 hover:border-zinc-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E]"
          >
            {copied ? (
              <Check className="h-4 w-4 text-[#F9690E]" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{copied ? 'Copiado' : 'Copiar link'}</span>
          </button>

          <a
            href={asset.path}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E]"
          >
            <span>Abrir original</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
