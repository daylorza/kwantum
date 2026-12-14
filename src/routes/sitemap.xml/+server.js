import { SITE_URL } from '$lib/seo/schema.js';

// Prerendered so it is emitted as a static sitemap.xml at build time.
export const prerender = true;

// Public, indexable pages with relative priorities.
const pages = [
	{ path: '/', lastmod: '2026-12-14', changefreq: 'weekly', priority: '1.0' },
	{ path: '/real-estate', lastmod: '2026-12-14', changefreq: 'weekly', priority: '0.9' },
	{ path: '/med-spa', lastmod: '2026-12-14', changefreq: 'weekly', priority: '0.9' },
	{ path: '/audit', lastmod: '2026-12-14', changefreq: 'weekly', priority: '0.9' },
	{ path: '/ai-agents', lastmod: '2026-12-14', changefreq: 'weekly', priority: '0.9' },
	{ path: '/apps', lastmod: '2026-12-14', changefreq: 'weekly', priority: '0.8' },
	{ path: '/contact', lastmod: '2026-12-14', changefreq: 'monthly', priority: '0.7' },
	{ path: '/privacy', lastmod: '2026-12-14', changefreq: 'yearly', priority: '0.3' },
	{ path: '/terms', lastmod: '2026-12-14', changefreq: 'yearly', priority: '0.3' }
];

export function GET() {
	const urls = pages
		.map(
			(p) => `	<url>
		<loc>${SITE_URL}${p.path}</loc>
		<lastmod>${p.lastmod}</lastmod>
		<changefreq>${p.changefreq}</changefreq>
		<priority>${p.priority}</priority>
	</url>`
		)
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml',
			'Cache-Control': 'max-age=0, s-maxage=3600'
		}
	});
}
