<script lang="ts">
	import { site, hours } from '#lib';
	import { provideI18n, type Lang } from './i18n';
	import Nav from '#lib/components/Nav.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Intro from '#lib/components/Intro.svelte';
	import Menu from '#lib/components/Menu.svelte';
	import Story from '#lib/components/Story.svelte';
	import Gallery from '#lib/components/Gallery.svelte';
	import Reviews from '#lib/components/Reviews.svelte';
	import Visit from '#lib/components/Visit.svelte';
	import Faq from '#lib/components/Faq.svelte';
	import Footer from '#lib/components/Footer.svelte';

	let { lang }: { lang: Lang } = $props();
	// Language is fixed per route, so reading the prop once is intended.
	// svelte-ignore state_referenced_locally
	const { t } = provideI18n(lang);
	// svelte-ignore state_referenced_locally
	const path = lang === 'nl' ? '/nl' : '/';

	// schema.org structured data for search engines
	const ld = {
		'@context': 'https://schema.org',
		'@type': 'Restaurant',
		name: site.fullName,
		servesCuisine: t.meta.cuisine,
		priceRange: '€€',
		telephone: '+31 20 624 6033',
		email: site.email,
		url: 'https://samratrestaurant.nl' + path,
		image: 'https://samratrestaurant.nl/images/logo.png',
		address: {
			'@type': 'PostalAddress',
			streetAddress: site.address.street,
			postalCode: '1012 CB',
			addressLocality: 'Amsterdam',
			addressCountry: 'NL'
		},
		geo: { '@type': 'GeoCoordinates', latitude: 52.3714355, longitude: 4.8979246 },
		openingHoursSpecification: [
			{
				'@type': 'OpeningHoursSpecification',
				dayOfWeek: hours.map((h) => h.name),
				opens: '13:00',
				closes: '23:00'
			}
		],
		acceptsReservations: true,
		hasMenu: 'https://samratrestaurant.nl' + path + '#menu',
		inLanguage: path === '/nl' ? 'nl' : 'en',
		sameAs: [...site.social, ...site.listings].map((l) => l.href)
	};
	const ldScript = `<script type="application/ld+json">${JSON.stringify(ld)}</` + `script>`;
</script>

<svelte:head>
	<title>{t.meta.title}</title>
	<meta name="description" content={t.meta.description} />
	<meta property="og:title" content={t.meta.title} />
	<meta property="og:description" content={t.meta.description} />
	<meta property="og:type" content="restaurant" />
	<meta property="og:locale" content={lang === 'nl' ? 'nl_NL' : 'en_GB'} />
	<link rel="alternate" hreflang="en" href="https://samratrestaurant.nl/" />
	<link rel="alternate" hreflang="nl" href="https://samratrestaurant.nl/nl" />
	{@html ldScript}
</svelte:head>

<Nav />

<main id="top">
	<Hero />
	<Intro />
	<Menu />
	<Story />
	<Gallery />
	<Reviews />
	<Visit />
	<Faq />
</main>

<Footer />
