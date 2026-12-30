<script>
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/raleway';
	import '@fontsource/share-tech-mono';
	import '../app.css';
	import { setContext } from 'svelte';

	import favicon from '$lib/assets/favicon.svg';
	import Header from '$lib/Header.svelte';
	import Footer from '$lib/Footer.svelte';
	import Spark from '$lib/Spark.svelte';

	let { children } = $props();
	const studio = $state({ style: 'coastal', comparing: false, example: 0, appsTab: 'dash', setAppsTab: null, ask: null, busy: false, reply: null });
	setContext('studio', studio);

	function trackContactClick(event) {
		const link = event.target.closest?.('a[href]');
		if (!link || event.defaultPrevented) return;
		if (link.origin === location.origin && link.pathname === '/contact') {
			navigator.sendBeacon?.('/api/events?name=contact_click');
		}
		if (link.origin === 'https://calendly.com') navigator.sendBeacon?.('/api/events?name=calendly_click');
	}
</script>

<!-- Capture before SvelteKit cancels the native click for internal navigation. -->
<svelte:document onclickcapture={trackContactClick} />

<svelte:head>
	<link rel="icon" type="image/svg+xml" href={favicon} />
	<link rel="icon" href="/favicon.ico" sizes="any" />
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>
<Header />

<div id="main" style="display: contents">
	{@render children()}
</div>

<Footer />
<Spark />
