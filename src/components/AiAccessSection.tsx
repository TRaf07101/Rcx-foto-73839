import { useState } from 'react';
import { Check, Copy, Download, ExternalLink } from 'lucide-react';
import {
  LLMS_TXT_PATH,
  MANIFEST_PATH,
  ROBOTS_TXT_PATH,
  type LogoAsset,
} from '../data/assets';
import {
  buildAiPrompt,
  buildManifestJson,
  formatBytesPtBR,
  resolvePublicUrl,
} from '../utils/assetHelpers';
import { copyToClipboard, downloadTextFile } from '../utils/download';

interface AiAccessSectionProps {
  assets: LogoAsset[];
  origin: string;
  onNotify: (message: string) => void;
}

export function AiAccessSection({ assets, origin, onNotify }: AiAccessSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const aiPrompt = buildAiPrompt(assets, origin);
  const manifestJson = buildManifestJson(assets, origin);

  const handleCopy = async (id: string, text: string, label: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedId(id);
      onNotify(`${label} copiado.`);
      window.setTimeout(() => setCopiedId(null), 1800);
    } else {
      onNotify('Não foi possível copiar automaticamente.');
    }
  };

  const handleDownloadManifest = () => {
    downloadTextFile(manifestJson, 'assets.json', 'application/json;charset=utf-8');
    onNotify('Download iniciado: assets.json');
  };

  const endpoints = [
    ...assets.map((asset) => ({
      id: asset.id,
      label: asset.title,
      detail: `${asset.format} · ${asset.width}×${asset.height} px · ${formatBytesPtBR(asset.sizeBytes)}`,
      path: asset.path,
    })),
    {
      id: 'manifest-json',
      label: 'Manifesto estruturado (JSON)',
      detail: 'Metadados completos para scripts e agentes',
      path: MANIFEST_PATH,
    },
    {
      id: 'llms-txt',
      label: 'Índice em texto simples (llms.txt)',
      detail: 'Resumo direto para leitura por modelos de linguagem',
      path: LLMS_TXT_PATH,
    },
    {
      id: 'robots-txt',
      label: 'Política de acesso (robots.txt)',
      detail: 'Permite leitura pública dos arquivos',
      path: ROBOTS_TXT_PATH,
    },
  ];

  return (
    <section
      id="acesso-ia"
      aria-labelledby="acesso-ia-titulo"
      className="scroll-mt-24 border-t border-zinc-800/80 py-20"
    >
      <div className="mx-auto max-w-6xl px-6 space-y-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-medium text-zinc-400">
              Links públicos e leitura automatizada
            </p>
            <h2
              id="acesso-ia-titulo"
              className="font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance]"
            >
              Acesso direto para qualquer IA
            </h2>
            <p className="text-sm leading-relaxed text-zinc-400">
              Todos os arquivos são servidos estaticamente, sem login e sem bloqueios.
              A página já inclui marcação Schema.org, índice <span className="font-mono text-zinc-200">llms.txt</span> e
              manifesto <span className="font-mono text-zinc-200">assets.json</span> para
              que qualquer assistente ou crawler encontre as fotos na primeira leitura.
            </p>

            <div className="space-y-2.5 pt-2">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-zinc-200">
                  Prompt pronto para enviar à IA
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('ai-prompt', aiPrompt, 'Prompt')}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900/70 px-3 py-1.5 text-xs font-medium text-zinc-100 hover:border-zinc-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E]"
                >
                  {copiedId === 'ai-prompt' ? (
                    <Check className="h-3.5 w-3.5 text-[#F9690E]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedId === 'ai-prompt' ? 'Copiado' : 'Copiar prompt'}</span>
                </button>
              </div>
              <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-zinc-800/80 bg-[#111114] p-4 font-mono text-xs leading-relaxed text-zinc-300">
                <code>{aiPrompt}</code>
              </pre>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="mb-4 text-sm font-semibold text-zinc-200">
              Endereços diretos
            </h3>
            <ul className="divide-y divide-zinc-800/80 border-y border-zinc-800/80">
              {endpoints.map((item) => {
                const fullUrl = resolvePublicUrl(origin, item.path);
                return (
                  <li
                    key={item.id}
                    className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 space-y-1">
                      <p className="text-sm font-medium text-white">{item.label}</p>
                      <p className="text-xs text-zinc-400">{item.detail}</p>
                      <p className="truncate font-mono text-xs text-zinc-500">
                        {item.path}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(item.id, fullUrl, 'URL')}
                        aria-label={`Copiar URL de ${item.label}`}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#111114] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-zinc-600 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E]"
                      >
                        {copiedId === item.id ? (
                          <Check className="h-3.5 w-3.5 text-[#F9690E]" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{copiedId === item.id ? 'Copiado' : 'Copiar URL'}</span>
                      </button>

                      <a
                        href={item.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Abrir ${item.label}`}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E]"
                      >
                        <span>Abrir</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div
          id="manifesto"
          className="scroll-mt-24 space-y-4 border-t border-zinc-800/80 pt-14"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                Manifesto JSON
              </h3>
              <p className="text-sm text-zinc-400">
                Estrutura disponível em <span className="font-mono text-zinc-200">/assets.json</span> com
                as URLs completas calculadas para o endereço atual.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => handleCopy('manifest-json-copy', manifestJson, 'JSON')}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-700 bg-[#111114] px-4 py-2 text-sm font-medium text-zinc-100 hover:border-zinc-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9690E]"
              >
                {copiedId === 'manifest-json-copy' ? (
                  <Check className="h-4 w-4 text-[#F9690E]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{copiedId === 'manifest-json-copy' ? 'Copiado' : 'Copiar JSON'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadManifest}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#F9690E] px-4 py-2 text-sm font-semibold text-[#050505] hover:bg-[#ff7a26] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B]"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Baixar JSON</span>
              </button>
            </div>
          </div>

          <pre className="max-h-[420px] overflow-auto rounded-xl border border-zinc-800/80 bg-[#0D0D10] p-5 font-mono text-xs leading-relaxed text-zinc-300">
            <code>{manifestJson}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
