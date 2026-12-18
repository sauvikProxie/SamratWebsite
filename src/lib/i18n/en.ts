import type { MenuTr } from './nl-menu';
import type { Heat } from '../data';

export const en = {
	meta: {
		title: 'Samrat Indian Restaurant — Indian Restaurant in Amsterdam City Centre',
		description:
			'Samrat Indian Restaurant in Amsterdam city centre, near Dam Square and Centraal Station. Tandoori, biryani and curries, halal and vegetarian. Open every day 13:00–23:00.',
		cuisine: 'Indian'
	},
	hoursSummary: 'Open every day 13:00 – 23:00',
	nav: {
		menu: 'Menu',
		about: 'About',
		reviews: 'Reviews',
		visit: 'Visit',
		reserve: 'Reserve a table',
		reserveShort: 'Reserve',
		homeAria: 'Samrat home',
		openMenu: 'Open menu',
		closeMenu: 'Close menu',
		primary: 'Primary',
		langAria: 'Switch language'
	},
	hero: {
		imageAlt:
			'A table at Samrat: a plate of grilled chicken with salad, garlic naan and a karahi of curry beside wine glasses',
		taglineA: 'Authentic Indian cooking in the heart of Amsterdam — ',
		taglineEm: 'live life with a little spice',
		taglineB: '.',
		ctaReserve: 'Reserve a table',
		ctaMenu: 'See the menu',
		today: 'Today',
		address: 'Address',
		addressValue: 'Bethaniendwarsstraat 17, Amsterdam',
		rated: 'Rated',
		ratedValue: '{score} / 5 on {source}',
		order: 'Order',
		orderValue: 'Takeaway & delivery →'
	},
	status: {
		openNow: 'Open now · until {time}',
		opensToday: 'Closed · Opens today at {time}',
		opensTomorrow: 'Closed · Opens tomorrow at {time}',
		opensDay: 'Closed · Opens {day} at {time}',
		closed: 'Closed'
	},
	days: {
		short: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
		long: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
	},
	intro: {
		label: 'The house',
		a: 'A peaceful, cosy Indian restaurant',
		b: 'between Dam Square and Nieuwmarkt, serving tandoori and curries',
		muted: 'from the north of India to the far south',
		c: '— made to feel like home.',
		ps: 'p.s. new to spice? just ask, we’ll make it milder',
		points: [
			{
				title: 'Spices from India',
				body: 'Our herbs and spices come directly from India, for the taste of the real recipes.'
			},
			{
				title: 'Made to your heat',
				body: 'New to spicy food? We prepare the same authentic dishes on a milder basis.'
			},
			{
				title: 'Halal & vegetarian',
				body: 'Halal meat, and a long list of vegetarian curries, breads and starters.'
			}
		]
	},
	menuSection: {
		label: 'Menu',
		headingA: 'The ',
		headingEm: 'menu',
		intro:
			'Dishes from the north of India to the far south. All meat is halal, there is plenty for vegetarians, and any dish can be prepared milder on request.',
		setMenuLabel: 'Set menu · {serves}',
		setMenuServes: 'For 2 people',
		setMenuName: 'Samrat Special',
		setMenuCourses: [
			'Mulligatawny soup & papadum',
			'Chicken tikka tandoori',
			'Lamb bhuna · chicken bhuna piaza',
			'Dal & vegetables',
			'Pilau rice & salad',
			'Ice cream'
		],
		house: 'House special',
		veg: 'Veg',
		side: 'side {price}',
		spice: 'Spice: {level}',
		foot: 'Please tell us about any allergies. Rice and salad are included with tandoori, biryani and curry dishes. Prices in euros, incl. VAT.',
		order: 'Order takeaway or delivery'
	},
	heat: {
		'Very mild': 'Very mild',
		Mild: 'Mild',
		Medium: 'Medium',
		'Medium-hot': 'Medium-hot',
		Hot: 'Hot',
		'Extra hot': 'Extra hot'
	} as Record<Heat, string>,
	story: {
		label: 'About Samrat',
		headingA: 'Real Indian flavour, ',
		headingEm: 'Amsterdam',
		headingB: ' warmth',
		imageAlt:
			'Two skewers of charred chicken tikka just lifted from the tandoor in the Samrat kitchen',
		caption: 'Fresh from the tandoor',
		chapters: [
			{
				when: 'Kitchen',
				title: 'North to south',
				body: 'Indian cuisine is as richly varied as the country and its people. Our kitchen cooks traditional dishes from the northernmost point of India, from central India and from the far south.'
			},
			{
				when: 'Table',
				title: 'Something for everyone',
				body: 'Whether you want a fiery vindaloo, a classic korma or one of our tandoori specialities, there is a dish for you. Guests who are new to spice get the same authentic food, cooked milder.'
			},
			{
				when: 'Room',
				title: 'Feel at home',
				body: 'Samrat is known for its peaceful, cosy atmosphere and friendly, personal service. Inside we are air-conditioned, and our terrace is open every day.'
			}
		],
		quote: '“Live life with a little spice.”'
	},
	gallery: {
		aria: 'Gallery',
		items: [
			{
				alt: 'A table for two with a sizzling tandoori mixed grill, chicken korma and two mango lassis',
				cap: 'A table for two'
			},
			{ alt: 'Chicken tikka roasting on skewers inside the clay oven', cap: 'Inside the tandoor' },
			{
				alt: 'A gloved hand lifting a skewer of chicken coated in red tandoori marinade',
				cap: 'Marinated by hand'
			},
			{ alt: 'Bottles lined up along the shelves of the Samrat bar', cap: 'At the bar' }
		]
	},
	reviews: {
		label: 'Guests',
		ratingAria: '{score} out of 5 stars',
		source: 'Rating on {source}',
		readAll: 'Read all reviews',
		prev: 'Previous review',
		next: 'Next review'
	},
	visit: {
		label: 'Visit',
		headingA: 'Come ',
		headingEm: 'hungry',
		intro:
			'In the centre of Amsterdam, within walking distance of Dam Square and Nieuwmarkt and easy to reach from Centraal Station. We are a cosy restaurant — book ahead for the evening.',
		hoursTitle: 'Opening hours',
		todayBadge: 'Today',
		hoursNote: 'Open every day, including the terrace. Air-conditioned inside.',
		findTitle: 'Find us',
		address: 'Address',
		phone: 'Phone',
		email: 'Email',
		whatsapp: 'WhatsApp',
		whatsappLink: 'Message us',
		mapTitle: 'Samrat on Google Maps'
	},
	reserve: {
		title: 'Reserve a table',
		date: 'Date',
		time: 'Time',
		guests: 'Guests',
		phone: 'Phone',
		name: 'Name',
		notes: 'Notes (optional)',
		notesPlaceholder: 'Terrace, allergies, occasion…',
		submit: 'Request booking',
		noteA: 'This opens an email to ',
		noteB: '. Prefer to talk? Call ',
		noteC: ' or ',
		noteLink: 'WhatsApp us',
		noteD: '.',
		doneTitle: 'Almost done.',
		doneA:
			'Your email app should now have a booking request ready — just press send. Nothing opened? Email ',
		doneB: ' or call ',
		doneC: '.',
		email: {
			subject: 'Table reservation – {date} {time} – {guests} guests',
			name: 'Name',
			phone: 'Phone',
			date: 'Date',
			time: 'Time',
			guests: 'Guests',
			notes: 'Notes'
		}
	},
	faq: {
		label: 'Questions',
		headingA: 'Good to ',
		headingEm: 'know',
		aside:
			'Can’t find what you’re looking for? Our team is happy to help with allergies, groups and special occasions.',
		call: 'Call {phone}',
		items: [
			{
				q: 'Where are you, and how do I get there?',
				a: 'Bethaniendwarsstraat 17 in the centre of Amsterdam — a short walk from Dam Square and Nieuwmarkt, and easy to reach from Amsterdam Centraal Station.'
			},
			{
				q: 'Do I need to reserve a table?',
				a: 'We are a cosy restaurant and evenings get busy, so we recommend reserving. Book online or call us on 020 624 6033.'
			},
			{
				q: 'Do you have vegetarian dishes?',
				a: 'Yes — plenty. Try Shahi Paneer, Dal Makhani, Mixed Vegetable Kurma or Vegetable Biryani. Every vegetarian curry can be ordered as a main course or as a side.'
			},
			{
				q: 'Can the food be made less spicy?',
				a: 'Of course. For guests who are not used to spicy herbs, we prepare the same authentic dishes on a milder basis. Just tell us when you order.'
			},
			{
				q: 'Is your meat halal?',
				a: 'Yes, we serve halal meat. Please ask our staff if you have any questions about specific dishes or allergies.'
			},
			{
				q: 'Do you offer takeaway and delivery?',
				a: 'Yes — order online for pickup or delivery, or give us a call.'
			},
			{
				q: 'Do you have a terrace?',
				a: 'Our terrace is open every day, and inside we are air-conditioned for your comfort.'
			},
			{
				q: 'What should I order on my first visit?',
				a: 'Chicken Tikka Masala, Lamb Rogan Josh, a Garlic Naan and Gulab Jamun to finish — or the Samrat Special set menu for two, which lets you taste a bit of everything.'
			}
		]
	},
	footer: {
		headingA: 'Your table',
		headingB: 'is ',
		headingEm: 'waiting',
		headingC: '.',
		reserve: 'Reserve a table',
		order: 'Order takeaway',
		logoAlt: 'Samrat logo',
		brand: 'authentic Indian food in the centre of Amsterdam. Open every day 13:00 – 23:00.',
		visit: 'Visit',
		explore: 'Explore',
		faq: 'FAQ',
		orderOnline: 'Order online',
		follow: 'Follow'
	},
	/** Per-category/dish overrides; English uses the source data in data.ts. */
	menu: undefined as MenuTr | undefined,
	reviewTr: undefined as { quote?: string; meta?: string }[] | undefined
};

export type Dict = typeof en;
