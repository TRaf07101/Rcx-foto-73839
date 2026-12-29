import {
  BRAND_NAME,
  LLMS_TXT_PATH,
  MANIFEST_PATH,
  type AssetFilter,
  type LogoAsset,
  type SnippetKind,
} from '../data/assets';

export function formatBytesPtBR(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) {
    return '0 B';
  }
  if (bytes < 1024) {
    return `${Math.round(bytes)} B`;
  }
  const kb = bytes / 1024;
  return `${kb.toFixed(1).replace('.', ',')} KB`;
}

export function getTotalBytes(assets: LogoAsset[]): number {
  return assets.reduce((sum, asset) => sum + asset.sizeBytes, 0);
}

export function filterAssets(assets: LogoAsset[], filter: AssetFilter): LogoAsset[] {
  if (filter === 'all') {
    return assets;
  }
  return assets.filter((asset) => asset.orientation === filter);
}

export function resolvePublicUrl(origin: string, assetPath: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const cleanPath = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  return cleanOrigin ? `${cleanOrigin}${cleanPath}` : cleanPath;
}

export function toPngFileName(fileName: string): string {
  return fileName.replace(/\.[^.]+$/, '') + '.png';
}

export function buildSnippet(
  asset: LogoAsset,
  kind: SnippetKind,
  origin: string,
): string {
  const absoluteUrl = resolvePublicUrl(origin, asset.path);
  switch (kind) {
    case 'url':
      return absoluteUrl;
    case 'markdown':
      return `![${asset.alt}](${absoluteUrl})`;
    case 'html':
      return `<img src="${absoluteUrl}" alt="${asset.alt}" width="${asset.width}" height="${asset.height}" />`;
    case 'curl':
      return `curl -L "${absoluteUrl}" -o "${asset.fileName}"`;
  }
}

export function buildAiPrompt(assets: LogoAsset[], origin: string): string {
  const manifestUrl = resolvePublicUrl(origin, MANIFEST_PATH);
  const llmsUrl = resolvePublicUrl(origin, LLMS_TXT_PATH);
  const lines = [
    `Acesse as logos oficiais da ${BRAND_NAME} nos links diretos abaixo:`,
    ...assets.map(
      (asset) =>
        `- ${asset.shortLabel} (${asset.width}x${asset.height}, ${asset.aspectRatio}): ${resolvePublicUrl(origin, asset.path)}`,
    ),
    '',
    `Manifesto JSON estruturado: ${manifestUrl}`,
    `Índice para IA (llms.txt): ${llmsUrl}`,
  ];
  return lines.join('\n');
}

export function buildManifestJson(assets: LogoAsset[], origin: string): string {
  const payload = {
    schemaVersion: '1.0',
    brand: BRAND_NAME,
    title: `${BRAND_NAME} — Repositório de Mídia`,
    language: 'pt-BR',
    access: 'public',
    files: assets.map((asset) => ({
      id: asset.id,
      title: asset.title,
      fileName: asset.fileName,
      originalFileName: asset.originalFileName,
      path: asset.path,
      url: resolvePublicUrl(origin, asset.path),
      mimeType: asset.mimeType,
      format: asset.format,
      orientation: asset.orientation,
      aspectRatio: asset.aspectRatio,
      width: asset.width,
      height: asset.height,
      sizeBytes: asset.sizeBytes,
      backgroundColor: asset.backgroundColor,
      accentColors: asset.accentColors,
      description: asset.description,
      recommendedUse: asset.recommendedUse,
      alt: asset.alt,
    })),
  };
  return JSON.stringify(payload, null, 2);
}

export function getNextAssetIndex(
  currentIndex: number,
  delta: number,
  total: number,
): number {
  if (total <= 0) {
    return 0;
  }
  return (currentIndex + delta + total) % total;
}
