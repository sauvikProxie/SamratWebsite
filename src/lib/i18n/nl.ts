import type { Dict } from './en';
import { menuNl } from './nl-menu';

// Dutch copy — from samrat_website_content_nl.md (reviewed).
export const nl: Dict = {
	meta: {
		title: 'Samrat Indian Restaurant — Indiaas restaurant in het centrum van Amsterdam',
		description:
			'Samrat Indian Restaurant in het centrum van Amsterdam, vlak bij de Dam en Centraal Station. Tandoori, biryani en curries, halal en vegetarisch. Elke dag geopend 13:00–23:00.',
		cuisine: 'Indiaas'
	},
	hoursSummary: 'Elke dag geopend 13:00 – 23:00',
	nav: {
		menu: 'Menu',
		about: 'Over ons',
		reviews: 'Reviews',
		visit: 'Bezoek',
		reserve: 'Tafel reserveren',
		reserveShort: 'Reserveren',
		homeAria: 'Samrat startpagina',
		openMenu: 'Menu openen',
		closeMenu: 'Menu sluiten',
		primary: 'Hoofdnavigatie',
		langAria: 'Taal wijzigen'
	},
	hero: {
		imageAlt:
			'Een tafel bij Samrat: een bord gegrilde kip met salade, knoflooknaan en een karahi met curry naast wijnglazen',
		taglineA: 'Authentiek Indiaas koken in het hart van Amsterdam — ',
		taglineEm: 'leef het leven met een beetje pit',
		taglineB: '.',
		ctaReserve: 'Tafel reserveren',
		ctaMenu: 'Bekijk het menu',
		today: 'Vandaag',
		address: 'Adres',
		addressValue: 'Bethaniendwarsstraat 17, Amsterdam',
		rated: 'Beoordeling',
		ratedValue: '{score} / 5 op {source}',
		order: 'Bestellen',
		orderValue: 'Afhaal & bezorging →'
	},
	status: {
		openNow: 'Nu geopend · tot {time}',
		opensToday: 'Gesloten · Opent vandaag om {time}',
		opensTomorrow: 'Gesloten · Opent morgen om {time}',
		opensDay: 'Gesloten · Opent {day} om {time}',
		closed: 'Gesloten'
	},
	days: {
		short: ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'],
		long: ['Zondag', 'Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag']
	},
	intro: {
		label: 'Het huis',
		a: 'Een rustig, gezellig Indiaas restaurant',
		b: 'tussen de Dam en de Nieuwmarkt, waar we tandoori en curries serveren',
		muted: 'van het noorden van India tot het verre zuiden',
		c: '— zodat u zich meteen thuis voelt.',
		ps: 'p.s. niet gewend aan pittig? vraag het gerust, wij maken het milder',
		points: [
			{
				title: 'Specerijen uit India',
				body: 'Onze kruiden en specerijen komen rechtstreeks uit India, voor de smaak van de echte recepten.'
			},
			{
				title: 'Op uw gewenste pittigheid',
				body: 'Niet gewend aan pittig eten? Wij bereiden dezelfde authentieke gerechten graag milder.'
			},
			{
				title: 'Halal & vegetarisch',
				body: 'Halal vlees en een ruime keuze aan vegetarische curries, broden en voorgerechten.'
			}
		]
	},
	menuSection: {
		label: 'Menu',
		headingA: 'Het ',
		headingEm: 'menu',
		intro:
			'Gerechten van het noorden van India tot het verre zuiden. Al ons vlees is halal, er is volop keuze voor vegetariërs en elk gerecht kan op verzoek milder worden bereid.',
		setMenuLabel: 'Menu · {serves}',
		setMenuServes: 'Voor 2 personen',
		setMenuName: 'Samrat Special',
		setMenuCourses: [
			'Mulligatawny-soep & papadum',
			'Chicken tikka tandoori',
			'Lamb bhuna · chicken bhuna piaza',
			'Dal & groenten',
			'Pilau-rijst & salade',
			'IJs'
		],
		house: 'Specialiteit van het huis',
		veg: 'Vega',
		side: 'bijgerecht {price}',
		spice: 'Pittigheid: {level}',
		foot: 'Geef eventuele allergieën gerust aan ons door. Rijst en salade zijn inbegrepen bij tandoori-, biryani- en currygerechten. Prijzen in euro’s, incl. btw.',
		order: 'Bestel voor afhaal of bezorging'
	},
	heat: {
		'Very mild': 'Zeer mild',
		Mild: 'Mild',
		Medium: 'Medium',
		'Medium-hot': 'Medium-pittig',
		Hot: 'Pittig',
		'Extra hot': 'Extra pittig'
	},
	story: {
		label: 'Over Samrat',
		headingA: 'Echte Indiase smaken, ',
		headingEm: 'Amsterdamse',
		headingB: ' warmte',
		imageAlt:
			'Twee spiesen met geblakerde chicken tikka, net uit de tandoor in de keuken van Samrat',
		caption: 'Vers uit de tandoor',
		chapters: [
			{
				when: 'Keuken',
				title: 'Van noord tot zuid',
				body: 'De Indiase keuken is net zo rijk en veelzijdig als het land en zijn inwoners. Onze keuken bereidt traditionele gerechten uit het uiterste noorden van India, uit Centraal-India en uit het verre zuiden.'
			},
			{
				when: 'Tafel',
				title: 'Voor ieder wat wils',
				body: 'Of u nu zin heeft in een vurige vindaloo, een klassieke korma of een van onze tandoorispecialiteiten, er is altijd een gerecht voor u. Gasten die niet gewend zijn aan pittig eten krijgen dezelfde authentieke keuken, maar dan milder bereid.'
			},
			{
				when: 'Sfeer',
				title: 'Voel u thuis',
				body: 'Samrat staat bekend om zijn rustige, gezellige sfeer en vriendelijke, persoonlijke bediening. Binnen is er airconditioning en ons terras is elke dag geopend.'
			}
		],
		quote: '“Leef het leven met een beetje pit.”'
	},
	gallery: {
		aria: 'Galerij',
		items: [
			{
				alt: 'Een tafel voor twee met een sissende tandoori mixed grill, kip korma en twee mango lassi’s',
				cap: 'Een tafel voor twee'
			},
			{ alt: 'Chicken tikka aan spiesen in de kleioven', cap: 'In de tandoor' },
			{
				alt: 'Een hand in een handschoen tilt een spies met kip in rode tandoorimarinade op',
				cap: 'Met de hand gemarineerd'
			},
			{ alt: 'Flessen op de planken van de bar van Samrat', cap: 'Aan de bar' }
		]
	},
	reviews: {
		label: 'Gasten',
		ratingAria: '{score} van de 5 sterren',
		source: 'Beoordeling op {source}',
		readAll: 'Alle reviews lezen',
		prev: 'Vorige review',
		next: 'Volgende review'
	},
	visit: {
		label: 'Bezoek',
		headingA: 'Kom met ',
		headingEm: 'trek',
		intro:
			'In het centrum van Amsterdam, op loopafstand van de Dam en de Nieuwmarkt en goed bereikbaar vanaf Centraal Station. Wij zijn een gezellig restaurant — reserveer voor de avond het liefst vooraf.',
		hoursTitle: 'Openingstijden',
		todayBadge: 'Vandaag',
		hoursNote: 'Elke dag geopend, inclusief het terras. Binnen voorzien van airconditioning.',
		findTitle: 'Zo vindt u ons',
		address: 'Adres',
		phone: 'Telefoon',
		email: 'E-mail',
		whatsapp: 'WhatsApp',
		whatsappLink: 'Stuur ons een bericht',
		mapTitle: 'Samrat op Google Maps'
	},
	reserve: {
		title: 'Tafel reserveren',
		date: 'Datum',
		time: 'Tijd',
		guests: 'Gasten',
		phone: 'Telefoon',
		name: 'Naam',
		notes: 'Opmerkingen (optioneel)',
		notesPlaceholder: 'Terras, allergieën, gelegenheid…',
		submit: 'Reservering aanvragen',
		noteA: 'Dit opent een e-mail naar ',
		noteB: '. Liever even bellen? Bel ',
		noteC: ' of ',
		noteLink: 'stuur een WhatsApp',
		noteD: '.',
		doneTitle: 'Bijna klaar.',
		doneA:
			'In uw e-mailapp staat nu een reserveringsaanvraag klaar — u hoeft alleen nog op verzenden te drukken. Opent er niets? Mail naar ',
		doneB: ' of bel ',
		doneC: '.',
		email: {
			subject: 'Tafelreservering – {date} {time} – {guests} gasten',
			name: 'Naam',
			phone: 'Telefoon',
			date: 'Datum',
			time: 'Tijd',
			guests: 'Gasten',
			notes: 'Opmerkingen'
		}
	},
	faq: {
		label: 'Vragen',
		headingA: 'Goed om te ',
		headingEm: 'weten',
		aside:
			'Staat uw vraag er niet bij? Ons team helpt u graag met allergieën, groepen en speciale gelegenheden.',
		call: 'Bel {phone}',
		items: [
			{
				q: 'Waar bent u gevestigd en hoe kom ik er?',
				a: 'Bethaniendwarsstraat 17 in het centrum van Amsterdam — op korte loopafstand van de Dam en de Nieuwmarkt, en gemakkelijk bereikbaar vanaf Amsterdam Centraal Station.'
			},
			{
				q: 'Moet ik een tafel reserveren?',
				a: 'Wij zijn een gezellig restaurant en ’s avonds kan het druk zijn, dus we raden aan om te reserveren. Reserveer online of bel ons op 020 624 6033.'
			},
			{
				q: 'Heeft u vegetarische gerechten?',
				a: 'Jazeker, volop. Probeer bijvoorbeeld onze Shahi Paneer, Dal Makhani, Mixed Vegetable Kurma of Vegetable Biryani. Elke vegetarische curry kan als hoofdgerecht of als bijgerecht worden besteld.'
			},
			{
				q: 'Kan het eten minder pittig worden bereid?',
				a: 'Natuurlijk. Voor gasten die niet gewend zijn aan pittige kruiden bereiden we dezelfde authentieke gerechten op een mildere basis. Geef het gerust aan bij het bestellen.'
			},
			{
				q: 'Is het vlees halal?',
				a: 'Ja, wij serveren halal vlees. Vraag het ons personeel gerust als u vragen heeft over specifieke gerechten of allergieën.'
			},
			{
				q: 'Biedt u ook afhaal en bezorging aan?',
				a: 'Ja — bestel online voor afhaal of bezorging, of bel ons even.'
			},
			{
				q: 'Heeft u een terras?',
				a: 'Ons terras is elke dag geopend en binnen hebben we airconditioning voor uw comfort.'
			},
			{
				q: 'Wat kan ik het beste bestellen bij mijn eerste bezoek?',
				a: 'Chicken Tikka Masala, Lamb Rogan Josh, een Garlic Naan en Gulab Jamun als afsluiter — of de Samrat Special (Menu voor 2), waarmee u van alles een beetje kunt proeven.'
			}
		]
	},
	footer: {
		headingA: 'Uw tafel',
		headingB: 'staat ',
		headingEm: 'klaar',
		headingC: '.',
		reserve: 'Tafel reserveren',
		order: 'Afhaal bestellen',
		logoAlt: 'Samrat-logo',
		brand: 'authentiek Indiaas eten in het centrum van Amsterdam. Elke dag geopend 13:00 – 23:00.',
		visit: 'Bezoek',
		explore: 'Ontdekken',
		faq: 'Veelgestelde vragen',
		orderOnline: 'Online bestellen',
		follow: 'Volgen'
	},
	menu: menuNl,
	reviewTr: [
		{
			quote:
				'Ontzettend lekker eten en buitengewoon vriendelijke bediening. We komen zeker terug om meer van het menu te proeven.',
			meta: 'Google-review · ★★★★★'
		},
		{
			quote: 'Geweldig eten, geweldig personeel — al met al gewoon de beste maaltijd ooit.',
			meta: 'Google-review · ★★★★★'
		},
		{ meta: 'Google-review · ★★★★★' },
		{ meta: 'Google-review · ★★★★★ · “Een charmante plek, gerund door de eigenaren”' },
		{
			quote: 'Geweldig eten, geweldige bediening en een prachtige plek!',
			meta: 'Google-review · ★★★★★'
		}
	]
};
