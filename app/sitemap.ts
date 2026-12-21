import type { MetadataRoute } from 'next';
import { firm } from '@/lib/content';
import { services } from '@/lib/services';

// Al crear una página nueva fuera de lib/services.ts, añadirla aquí.
const pages = [
  '/',
  '/el-despacho',
  ...services.map(({ slug }) => `/${slug}`),
  '/contacto',
  '/aviso-legal',
  '/politica-de-privacidad',
  '/politica-de-cookies',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({ url: new URL(path, firm.url).toString() }));
}
