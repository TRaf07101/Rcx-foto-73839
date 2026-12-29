export type AssetOrientation = 'horizontal' | 'square';
export type AssetFilter = 'all' | AssetOrientation;
export type SnippetKind = 'url' | 'markdown' | 'html' | 'curl';

export interface LogoAsset {
  id: string;
  title: string;
  shortLabel: string;
  fileName: string;
  originalFileName: string;
  path: string;
  mimeType: string;
  format: string;
  orientation: AssetOrientation;
  aspectRatio: string;
  width: number;
  height: number;
  sizeBytes: number;
  backgroundColor: string;
  accentColors: string[];
  description: string;
  recommendedUse: string;
  alt: string;
}

export const BRAND_NAME = 'RCX Instalações';
export const MANIFEST_PATH = '/assets.json';
export const LLMS_TXT_PATH = '/llms.txt';
export const ROBOTS_TXT_PATH = '/robots.txt';

export const LOGO_ASSETS: LogoAsset[] = [
  {
    id: 'rcx-horizontal',
    title: 'Logo RCX Instalações — Horizontal',
    shortLabel: 'Horizontal',
    fileName: 'rcx-instalacoes-logo-horizontal.jpg',
    originalFileName: 'IMG-20260926-WA0016_c2c14bb8.jpg',
    path: '/assets/aistudio/IMG-20260926-WA0016_c2c14bb8.jpg',
    mimeType: 'image/jpeg',
    format: 'JPEG',
    orientation: 'horizontal',
    aspectRatio: '3:2',
    width: 1264,
    height: 843,
    sizeBytes: 85989,
    backgroundColor: '#000000',
    accentColors: ['#FFFFFF', '#F9690E', '#000000'],
    description:
      'Versão horizontal (3:2) com escudo geométrico em branco e laranja e tipografia sobre fundo preto sólido.',
    recommendedUse: 'Capas, banners, cabeçalhos de site, apresentações e documentos horizontais.',
    alt: 'Logo horizontal da RCX Instalações com escudo geométrico branco e laranja ao lado do texto RCX Instalações sobre fundo preto',
  },
  {
    id: 'rcx-quadrada',
    title: 'Logo RCX Instalações — Quadrada',
    shortLabel: 'Quadrada',
    fileName: 'rcx-instalacoes-logo-quadrada.jpg',
    originalFileName: 'IMG-20260926-WA0015_e6f9c72d.jpg',
    path: '/assets/aistudio/IMG-20260926-WA0015_e6f9c72d.jpg',
    mimeType: 'image/jpeg',
    format: 'JPEG',
    orientation: 'square',
    aspectRatio: '1:1',
    width: 1024,
    height: 1024,
    sizeBytes: 63528,
    backgroundColor: '#000000',
    accentColors: ['#FFFFFF', '#F9690E', '#000000'],
    description:
      'Versão quadrada (1:1) com margem simétrica sobre fundo preto sólido.',
    recommendedUse: 'Fotos de perfil, avatares, WhatsApp, Instagram, ícones e miniaturas quadradas.',
    alt: 'Logo quadrada da RCX Instalações centralizada com margem preta simétrica para avatares e perfis',
  },
];
