import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error('Set the site URL in astro.config.mjs to generate robots.txt.');
  }

  const sitemapUrl = new URL('sitemap-index.xml', site);
  const content = `User-agent: *
Allow: /

Sitemap: ${sitemapUrl.href}
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
