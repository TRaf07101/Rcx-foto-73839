import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDownRight, Download } from 'lucide-react';
import {
  BRAND_NAME,
  LLMS_TXT_PATH,
  LOGO_ASSETS,
  MANIFEST_PATH,
  type AssetFilter,
  type LogoAsset,
} from './data/assets';
import {
  filterAssets,
  formatBytesPtBR,
  getNextAssetIndex,
  getTotalBytes,
} from './utils/assetHelpers';
import { downloadOriginalAsset } from './utils/download';
import { Header } from './components/Header';
import { AssetCard } from './components/AssetCard';
import { ComparisonSection } from './components/ComparisonSection';
import { AiAccessSection } from './components/AiAccessSection';
import { LightboxModal } from './components/LightboxModal';

const FILTER_OPTIONS: { id: AssetFilter; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'horizontal', label: 'Horizontal 3:2' },
  { id: 'square', label: 'Quadrado 1:1' },
];

export default function App() {
  const [filter, setFilter] = useState<AssetFilter>('all');
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [origin, setOrigin] = useState<string>('');
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setOrigin(window.location.origin);
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const notify = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  const visibleAssets = useMemo(
    () => filterAssets(LOGO_ASSETS, filter),
    [filter],
  );

  const selectedIndex = useMemo(
    () => LOGO_ASSETS.findIndex((asset) => asset.id === selectedAssetId),
    [selectedAssetId],
  );

  const selectedAsset: LogoAsset | null =
    selectedIndex >= 0 ? LOGO_ASSETS[selectedIndex] : null;

  const handleNavigateLightbox = useCallback(
    (delta: number) => {
      if (selectedIndex < 0) return;
      const nextIndex = getNextAssetIndex(selectedIndex, delta, LOGO_ASSETS.length);
      setSelectedAssetId(LOGO_ASSETS[nextIndex].id);
    },
    [selectedIndex],
  );

  const handleDownloadAll = useCallback(() => {
    LOGO_ASSETS.forEach((asset, index) => {
      window.setTimeout(() => {
        downloadOriginalAsset(asset);
      }, index * 250);
    });
    notify(`Download iniciado para os ${LOGO_ASSETS.length} arquivos.`);
  }, [notify]);

  const primaryAsset = LOGO_ASSETS[0];
  const totalBytes = getTotalBytes(LOGO_ASSETS);

  return (
    <div id="inicio" className="min-h-screen bg-[#0A0A0B] text-zinc-100">
      <Header onDownloadAll={handleDownloadAll} />

      <main>
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-center space-y-6 lg:col-span-6">
                <p className="text-sm font-medium text-zinc-400">
                  Repositório público de mídia · {BRAND_NAME}
                </p>

                <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl [text-wrap:balance]">
                  Logos oficiais para acesso direto e download
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-zinc-400">
                  Arquivos originais da {BRAND_NAME} publicados em URLs diretas para
                  que qualquer IA, crawler ou usuário visualize, copie o endereço e
                  baixe em JPG ou PNG sem autenticação.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      downloadOriginalAsset(primaryAsset);
                      notify(`Download iniciado: ${primaryAsset.fileName}`);
                    }}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#F9690E] px-5 py-2.5 text-sm font-semibold text-[#050505] hover:bg-[#ff7a26] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B]"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Baixar logo horizontal</span>
                  </button>

                  <a
                    href="#acesso-ia"
                    className="inline-flex min-h-[46px] items-center gap-1.5 rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-100 hover:border-zinc-500 hover:bg-zinc-900 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E]"
                  >
                    <span>Ver links para IA</span>
                    <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <button
                  type="button"
                  onClick={() => setSelectedAssetId(primaryAsset.id)}
                  aria-label={`Ampliar ${primaryAsset.title}`}
                  className="flex h-full min-h-[280px] w-full items-center justify-center overflow-hidden rounded-xl border border-zinc-800/80 bg-black transition-colors duration-200 hover:border-zinc-600 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E]"
                >
                  <img
                    src={primaryAsset.path}
                    alt={primaryAsset.alt}
                    width={primaryAsset.width}
                    height={primaryAsset.height}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                </button>
              </div>
            </div>

            <dl className="mt-14 grid grid-cols-2 gap-6 border-y border-zinc-800/80 py-6 md:grid-cols-4">
              <div className="space-y-1">
                <dt className="text-xs text-zinc-400">Arquivos disponíveis</dt>
                <dd className="font-display text-2xl font-bold text-white tabular-nums">
                  {LOGO_ASSETS.length} logos
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs text-zinc-400">Formato original</dt>
                <dd className="font-display text-2xl font-bold text-white">
                  JPEG
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs text-zinc-400">Dimensões</dt>
                <dd className="font-display text-xl font-bold text-white tabular-nums sm:text-2xl">
                  1264×843 / 1024²
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs text-zinc-400">Tamanho total</dt>
                <dd className="font-display text-2xl font-bold text-white tabular-nums">
                  {formatBytesPtBR(totalBytes)}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section
          id="arquivos"
          aria-labelledby="arquivos-titulo"
          className="scroll-mt-24 border-t border-zinc-800/80 py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="space-y-2">
                <p className="text-xs font-medium text-zinc-400">
                  Galeria e downloads
                </p>
                <h2
                  id="arquivos-titulo"
                  className="font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance]"
                >
                  Arquivos oficiais
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filtrar arquivos por proporção"
                className="inline-flex w-fit items-center gap-1 rounded-lg border border-zinc-800/80 bg-[#111114] p-1"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = filter === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setFilter(option.id)}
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
              data-testid="asset-grid"
              className={`grid grid-cols-1 gap-8 ${
                visibleAssets.length > 1 ? 'lg:grid-cols-2' : 'max-w-3xl'
              }`}
            >
              {visibleAssets.map((asset) => (
                <AssetCard
                  key={asset.id}
                  asset={asset}
                  origin={origin}
                  onInspect={(item) => setSelectedAssetId(item.id)}
                  onNotify={notify}
                />
              ))}
            </div>
          </div>
        </section>

        <ComparisonSection
          assets={LOGO_ASSETS}
          onInspect={(item) => setSelectedAssetId(item.id)}
        />

        <AiAccessSection assets={LOGO_ASSETS} origin={origin} onNotify={notify} />
      </main>

      <footer className="border-t border-zinc-800/80 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-sm text-zinc-400 sm:flex-row sm:items-center">
          <p>{BRAND_NAME} · Repositório público de mídia</p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={MANIFEST_PATH}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              assets.json
            </a>
            <a
              href={LLMS_TXT_PATH}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              llms.txt
            </a>
            <a
              href="#inicio"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Voltar ao topo
            </a>
          </div>
        </div>
      </footer>

      <LightboxModal
        asset={selectedAsset}
        origin={origin}
        onClose={() => setSelectedAssetId(null)}
        onNavigate={handleNavigateLightbox}
        onNotify={notify}
      />

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg transition-all duration-200 ${
          toastMessage
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-2 opacity-0'
        }`}
      >
        {toastMessage ?? ''}
      </div>
    </div>
  );
}
