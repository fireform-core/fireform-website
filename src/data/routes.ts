import rawRouteMeta from './route-meta.json';

export interface RouteMeta {
  file: string;
  title: string;
  description: string | null;
  keywords: string | null;
  author: string | null;
  robots: string | null;
  themeColor: string | null;
  canonical: string | null;
  og: {
    type: string | null;
    siteName: string | null;
    url: string | null;
    title: string | null;
    description: string | null;
    image: string | null;
    imageWidth: string | null;
    imageHeight: string | null;
    imageAlt: string | null;
  };
  twitter: {
    card: string | null;
    title: string | null;
    description: string | null;
    image: string | null;
  };
  jsonLd: Array<Record<string, unknown>>;
}

export const ALL_ROUTES = [
  '/',
  '/download',
  '/dpg',
  '/privacy',
  '/terms',
  '/tutorial',
  '/about',
  '/about/contribute',
  '/about/news',
  '/about/publications',
  '/about/team',
  '/products',
  '/products/digital-signing',
  '/products/form-filling',
  '/products/languages',
  '/products/llm-providers',
  '/products/periodic-reports',
  '/products/profile-context',
  '/products/service-analyzer',
  '/products/submissions-analytics',
  '/products/template-packs',
  '/products/template-studio',
  '/products/voice-recognition',
] as const;

export type RoutePath = (typeof ALL_ROUTES)[number];

export const ROUTE_META = rawRouteMeta as Record<RoutePath, RouteMeta>;

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const withoutIndex = pathname.replace(/\/index\.html$/, '');
  if (!withoutIndex || withoutIndex === '/') return '/';
  return withoutIndex.replace(/\/+$/, '') || '/';
}

export function getRouteMeta(pathname: string): RouteMeta | null {
  const normalized = normalizePath(pathname);
  return (ROUTE_META as Record<string, RouteMeta>)[normalized] ?? null;
}
