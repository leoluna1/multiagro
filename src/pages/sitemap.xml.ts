import type { APIRoute } from 'astro';

export const prerender = true;

const rutas = ['/', '/nosotros/', '/productos/', '/contacto/'];

export const GET: APIRoute = ({ site }) => {
  const baseUrl = site ?? new URL('https://agropecuariamultiagro.com');
  const urls = rutas
    .map((ruta) => {
      const loc = new URL(ruta, baseUrl);
      return `  <url><loc>${loc}</loc></url>`;
    })
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
      },
    },
  );
};
