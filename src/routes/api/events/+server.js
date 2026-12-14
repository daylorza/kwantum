// Count contact intent in Netlify function logs without collecting link or form data.
export function POST({ url }) {
	const name = url.searchParams.get('name');
	if (name !== 'contact_click' && name !== 'calendly_click') {
		return new Response(null, { status: 400 });
	}
	console.info('conversion', name);
	return new Response(null, { status: 204 });
}
