import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const baseUrl = site ?? new URL('https://agropecuariamultiagro.com');

  return new Response(
    [
      'User-agent: *',
      'Allow: /',
      'Disallow: /admin/',
      `Sitemap: ${new URL('/sitemap.xml', baseUrl)}`,
      '',
    ].join('\n'),
    {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
      },
    },
  );
};
