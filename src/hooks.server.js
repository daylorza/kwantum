import { redirect } from '@sveltejs/kit';

// Netlify's static header rules don't reach function responses. Reuse the
// global rule injected by Vite, including on SSR error pages.
export async function handle({ event, resolve }) {
	const path = event.url.pathname;
	if (path === '/wellness') redirect(301, '/med-spa' + event.url.search);
	if (path === '/ai-employees') redirect(301, '/ai-agents' + event.url.search);
	const response = await resolve(event);
	for (const [name, value] of Object.entries(__SITE_HEADERS__)) response.headers.set(name, value);
	if (path === '/haven') response.headers.set('X-Robots-Tag', 'noindex');
	// Hide the session ID but retain Origin for form posts after client-side navigation.
	if (path === '/success') response.headers.set('Referrer-Policy', 'strict-origin');
	return response;
}
