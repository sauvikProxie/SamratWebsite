import type { AssetPath } from '$app/types';

// Site content — sourced from samratrestaurant.nl (homepage, EN homepage, food menu) and public listings, Dec 2026.

export const site = {
	name: 'Samrat',
	fullName: 'Samrat Indian Restaurant',
	tagline: 'Indian Restaurant in Amsterdam City Centre',
	slogan: 'Live life with a little spice',
	address: {
		street: 'Bethaniendwarsstraat 17',
		city: '1012 CB Amsterdam',
		country: 'The Netherlands'
	},
	phone: { display: '020 624 6033', href: 'tel:+31206246033' },
	whatsapp: 'https://api.whatsapp.com/send?phone=31683012112',
	email: 'info@samratrestaurant.nl',
	hoursSummary: 'Open every day 13:00 – 23:00',
	links: {
		orderOnline: 'https://samratrestaurant.nl/online/online-order.php',
		googleReviews: 'https://search.google.com/local/reviews?placeid=ChIJm0LWL78JxkcR8OkN56eMmDk',
		maps: 'https://www.google.com/maps/search/?api=1&query=Samrat+Indian+Restaurant&query_place_id=ChIJm0LWL78JxkcR8OkN56eMmDk',
		mapEmbed:
			'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d152.24649965156325!2d4.897924643165857!3d52.37143552025719!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c609bf2fd6429b%3A0x39988ca7e70de9f0!2sSamrat%20Indian%20restaurant!5e0!3m2!1sen!2snl!4v1727249680698!5m2!1sen!2snl'
	},
	social: [
		{ label: 'Instagram', href: 'https://www.instagram.com/samratrestaurantnl/' },
		{ label: 'Facebook', href: 'https://www.facebook.com/samratrestaurantnl' },
		{ label: 'Pinterest', href: 'https://www.pinterest.com/samratrestaurantnl/' }
	],
	listings: [
		{
			label: 'Tripadvisor',
			href: 'https://www.tripadvisor.nl/Restaurant_Review-g188590-d2708597-Reviews-Samrat-Amsterdam_North_Holland_Province.html'
		},
		{ label: 'TheFork', href: 'https://www.thefork.nl/restaurant/samrat/414541' },
		{ label: 'Yelp', href: 'https://www.yelp.nl/biz/samrat-amsterdam' },
		{ label: 'EET.NU', href: 'https://www.eet.nu/amsterdam/samrat' }
	],
	rating: { score: 4.7, source: 'Google' },
	otherRatings: [
		{ label: 'TheFork', score: '9.1 / 10' },
		{ label: 'Tripadvisor', score: '4.5 / 5' }
	]
};

export const navLinks = [
	{ href: '#menu', label: 'Menu' },
	{ href: '#story', label: 'About' },
	{ href: '#reviews', label: 'Reviews' },
	{ href: '#visit', label: 'Visit' }
];

export type Heat = 'Very mild' | 'Mild' | 'Medium' | 'Medium-hot' | 'Hot' | 'Extra hot';
export type Dish = {
	name: string;
	desc?: string;
	price: string;
	/** Vegetarian dishes: price as a side dish (without rice & salad) */
	sidePrice?: string;
	veg?: boolean;
	house?: boolean;
	heat?: Heat;
};
/** A photo clipped into a menu category; `dishes` must be names from that category (used for the translated caption). */
export type MenuPhoto = { src: AssetPath; dishes: string[]; pos?: string };
export type MenuCategory = {
	id: string;
	label: string;
	note?: string;
	photo?: MenuPhoto;
	dishes: Dish[];
};

export const menu: MenuCategory[] = [
	{
		id: 'starters',
		label: 'Starters',
		photo: { src: 'images/menu-mixed-platter.webp', dishes: ['Mixed Platter'], pos: '50% 55%' },
		dishes: [
			{ name: 'Mulligatawny Soup', desc: 'Chicken and lentil soup.', price: '€ 5.75' },
			{ name: 'Chicken Soup', price: '€ 5.75' },
			{ name: 'Dal Soup', desc: 'Lentil soup.', price: '€ 5.25', veg: true },
			{
				name: 'Onion Bhaji',
				desc: 'Onion fritters in chickpea batter, served with salad and sauce.',
				price: '€ 6.50',
				veg: true
			},
			{
				name: 'Samosa',
				desc: 'Mixed vegetables with spices in pastry, fried and served with salad and sauce.',
				price: '€ 6.50',
				veg: true
			},
			{
				name: 'Seekh Kebab',
				desc: 'Spiced minced lamb, roasted on the grill, with salad and sauce.',
				price: '€ 8.50'
			},
			{ name: 'Butterfly Prawns', desc: 'Marinated king prawns, deep-fried.', price: '€ 12.50' },
			{
				name: 'Pepper Chicken Tikka',
				desc: 'Chicken in black pepper, grilled.',
				price: '€ 8.50',
				heat: 'Hot'
			},
			{ name: 'Hot Chicken Wings', desc: 'Wings grilled in the clay oven.', price: '€ 8.50' },
			{
				name: 'Mixed Platter',
				desc: 'Chicken wings, pepper chicken tikka, seekh kebab and butterfly prawns.',
				price: '€ 15.50'
			},
			{
				name: 'Paneer Pakora',
				desc: 'Paneer fried in chickpea batter.',
				price: '€ 8.50',
				veg: true
			},
			{ name: 'Chicken Pakora', desc: 'Chicken fried in chickpea batter.', price: '€ 8.50' },
			{ name: 'Fish Pakora', desc: 'Tilapia fried in chickpea batter.', price: '€ 9.50' },
			{
				name: 'Chilli Chicken',
				desc: 'Chicken with soy, chilli sauce, peppers and onion.',
				price: '€ 8.50'
			},
			{ name: 'Vegetable Momo', desc: 'Steamed vegetable dumplings.', price: '€ 8.50', veg: true },
			{ name: 'Chicken Momo', desc: 'Steamed chicken dumplings.', price: '€ 8.50' }
		]
	},
	{
		id: 'tandoori',
		label: 'Tandoori',
		note: 'Grilled in the tandoor. Served with rice, salad and aloo matar.',
		photo: {
			src: 'images/menu-mixed-grill.webp',
			dishes: ['Tandoori Mixed Grill'],
			pos: '70% 55%'
		},
		dishes: [
			{
				name: 'Tandoori Chicken',
				desc: 'Chicken on the bone, marinated and grilled.',
				price: '€ 22.50'
			},
			{
				name: 'Chicken Tikka Tandoori',
				desc: 'Boneless chicken, marinated and grilled.',
				price: '€ 23.50'
			},
			{
				name: 'Garlic Chicken Tikka Tandoori',
				desc: 'Boneless chicken tikka with garlic.',
				price: '€ 23.50'
			},
			{ name: 'Lamb Chops Tandoori', price: '€ 28.50' },
			{
				name: 'Tandoori Mixed Grill',
				desc: 'Chicken, chicken tikka, lamb chops, prawns and seekh kebab.',
				price: '€ 28.50',
				house: true
			},
			{
				name: 'Fish Tikka Tandoori',
				desc: 'Salmon fillet, grilled over charcoal.',
				price: '€ 28.50'
			},
			{ name: 'Tandoori Prawns', price: '€ 28.50' },
			{
				name: 'Kebab Tandoori',
				desc: 'Spiced lamb on a sizzling plate with mint, tamarind and curry sauces.',
				price: '€ 24.50'
			},
			{
				name: 'Paneer Tikka Tandoori',
				desc: 'House-made paneer, grilled.',
				price: '€ 24.50',
				veg: true
			},
			{ name: 'Soya Chaap Tandoori', desc: 'Grilled soya chaap.', price: '€ 22.50', veg: true }
		]
	},
	{
		id: 'biryani',
		label: 'Biryani',
		note: 'Rice cooked together with medium spices. Served with salad and raita.',
		photo: {
			src: 'images/menu-biryani.webp',
			dishes: ['Vegetable Biryani', 'Chicken Tikka Biryani'],
			pos: '50% 50%'
		},
		dishes: [
			{
				name: 'Chicken Tikka Biryani',
				desc: 'Boneless chicken cooked with rice.',
				price: '€ 21.50',
				heat: 'Medium'
			},
			{
				name: 'Lamb Biryani',
				desc: 'Lamb cooked with rice; served with curry sauce.',
				price: '€ 22.50',
				heat: 'Medium'
			},
			{
				name: 'Vegetable Biryani',
				desc: 'Mixed vegetables cooked with rice.',
				price: '€ 20.50',
				heat: 'Medium',
				veg: true
			},
			{
				name: 'King Prawn Biryani',
				desc: 'Large prawns cooked with rice.',
				price: '€ 23.50',
				heat: 'Medium'
			},
			{
				name: 'Mixed Biryani',
				desc: 'Chicken, lamb and prawns cooked with rice.',
				price: '€ 24.50',
				heat: 'Medium'
			},
			{
				name: 'Paneer Tikka Biryani',
				desc: 'Paneer tikka cooked with rice.',
				price: '€ 22.50',
				heat: 'Medium',
				veg: true
			}
		]
	},
	{
		id: 'chicken',
		label: 'Chicken curries',
		note: 'Served with rice and salad.',
		photo: { src: 'images/menu-kurma.webp', dishes: ['Chicken Kurma'], pos: '40% 50%' },
		dishes: [
			{
				name: 'Chicken Kurma',
				desc: 'Creamy sauce with pineapple and raisins.',
				price: '€ 22.50',
				heat: 'Very mild',
				house: true
			},
			{
				name: 'Chicken Tikka Masala',
				desc: 'Grilled chicken tikka in masala sauce.',
				price: '€ 22.50',
				heat: 'Medium-hot',
				house: true
			},
			{
				name: 'Butter Chicken',
				desc: 'Creamy tomato and butter sauce.',
				price: '€ 22.50'
			},
			{ name: 'Mango Chicken', desc: 'Sweet mango sauce.', price: '€ 22.50', heat: 'Mild' },
			{ name: 'Chicken Curry', desc: 'A light, classic curry.', price: '€ 19.50' },
			{
				name: 'Chicken Chilli Masala',
				desc: 'With peppers and green chillies.',
				price: '€ 19.50',
				heat: 'Medium-hot'
			},
			{
				name: 'Chicken Bhuna Piaza',
				desc: 'With roasted onions.',
				price: '€ 19.50',
				heat: 'Medium-hot'
			},
			{
				name: 'Chicken Dhansak',
				desc: 'With lentils and lemon.',
				price: '€ 19.50',
				heat: 'Medium-hot'
			},
			{ name: 'Chicken Saag', desc: 'With spinach.', price: '€ 19.50', heat: 'Medium-hot' },
			{ name: 'Chicken Mushroom', price: '€ 19.50', heat: 'Medium-hot' },
			{ name: 'Garlic Chicken', desc: 'With extra garlic.', price: '€ 19.50', heat: 'Medium-hot' },
			{
				name: 'Chicken Karahi',
				desc: 'Thick sauce with peppers and onion.',
				price: '€ 19.50',
				heat: 'Medium-hot'
			},
			{ name: 'Chicken Madras', price: '€ 19.50', heat: 'Hot' },
			{ name: 'Chicken Vindaloo', desc: 'With potatoes.', price: '€ 19.50', heat: 'Extra hot' }
		]
	},
	{
		id: 'lamb',
		label: 'Lamb curries',
		note: 'Served with rice and salad.',
		dishes: [
			{
				name: 'Lamb Korma',
				desc: 'Cream, almonds and coconut.',
				price: '€ 22.50',
				heat: 'Very mild'
			},
			{ name: 'Lamb Rogan Josh', price: '€ 21.50', heat: 'Medium' },
			{ name: 'Lamb Chop Masala', price: '€ 22.50', heat: 'Medium-hot' },
			{
				name: 'Lamb Chilli Masala',
				desc: 'With peppers and green chillies.',
				price: '€ 22.50',
				heat: 'Medium-hot'
			},
			{ name: 'Lamb Saag', desc: 'With spinach and tomato.', price: '€ 21.50', heat: 'Medium-hot' },
			{
				name: 'Lamb Dhansak',
				desc: 'With lentils and lemon.',
				price: '€ 21.50',
				heat: 'Medium-hot'
			},
			{
				name: 'Lamb Bhuna Piaza',
				desc: 'With roasted onions.',
				price: '€ 21.50',
				heat: 'Medium-hot'
			},
			{
				name: 'Lamb Karahi',
				desc: 'Thick sauce with peppers and onion.',
				price: '€ 21.50',
				heat: 'Medium-hot'
			},
			{ name: 'Lamb Mushroom', price: '€ 21.50', heat: 'Medium-hot' },
			{ name: 'Garlic Lamb', desc: 'With extra garlic.', price: '€ 21.50', heat: 'Medium-hot' },
			{ name: 'Keema Curry', desc: 'Minced lamb in a light curry.', price: '€ 21.50' },
			{ name: 'Keema Matar', desc: 'Minced lamb with peas.', price: '€ 21.50', heat: 'Medium-hot' },
			{ name: 'Lamb Madras', price: '€ 21.50', heat: 'Hot' },
			{ name: 'Keema Madras', desc: 'Minced lamb.', price: '€ 21.50', heat: 'Hot' },
			{ name: 'Lamb Vindaloo', desc: 'With potatoes.', price: '€ 21.50', heat: 'Extra hot' },
			{
				name: 'Lamb Laal Maans',
				desc: 'Our hottest lamb dish — extremely hot and spicy.',
				price: '€ 22.50',
				heat: 'Extra hot'
			}
		]
	},
	{
		id: 'seafood',
		label: 'Prawn & fish',
		note: 'Served with rice and salad. Fish curries are made with tilapia.',
		dishes: [
			{ name: 'King Prawn Kurma', desc: 'Creamy and mild.', price: '€ 23.50', heat: 'Very mild' },
			{ name: 'King Prawn Masala', price: '€ 23.50', heat: 'Medium-hot' },
			{ name: 'King Prawn Curry', price: '€ 21.50', heat: 'Medium' },
			{ name: 'King Prawn Mango', desc: 'Sweet mango sauce.', price: '€ 22.50', heat: 'Medium' },
			{ name: 'King Prawn Dhansak', desc: 'With lentils.', price: '€ 22.50', heat: 'Medium' },
			{ name: 'King Prawn Karahi', desc: 'Thick sauce.', price: '€ 22.50', heat: 'Medium' },
			{ name: 'King Prawn Saag', desc: 'With spinach.', price: '€ 22.50', heat: 'Medium-hot' },
			{ name: 'King Prawn Mushroom', price: '€ 22.50', heat: 'Medium-hot' },
			{ name: 'Garlic Prawn', desc: 'With extra garlic.', price: '€ 22.50', heat: 'Medium' },
			{ name: 'King Prawn Madras', price: '€ 21.50', heat: 'Hot' },
			{ name: 'King Prawn Vindaloo', price: '€ 21.50', heat: 'Extra hot' },
			{ name: 'Fish Curry', price: '€ 20.50', heat: 'Medium' },
			{ name: 'Fish Tikka Masala', price: '€ 21.50', heat: 'Medium-hot' },
			{ name: 'Fish Mango', desc: 'Sweet mango sauce.', price: '€ 21.50', heat: 'Medium' },
			{ name: 'Fish Dhansak', desc: 'With lentils.', price: '€ 21.50', heat: 'Medium' },
			{ name: 'Fish Karahi', desc: 'Thick sauce.', price: '€ 21.50', heat: 'Medium' },
			{ name: 'Garlic Fish', desc: 'With extra garlic.', price: '€ 21.50', heat: 'Medium' },
			{ name: 'Fish Saag', desc: 'With spinach.', price: '€ 21.50', heat: 'Medium-hot' },
			{ name: 'Fish Madras', price: '€ 21.50', heat: 'Hot' },
			{ name: 'Fish Vindaloo', price: '€ 21.50', heat: 'Extra hot' },
			{ name: 'Egg Curry', price: '€ 18.50', heat: 'Medium' },
			{ name: 'Egg Aloo Curry', desc: 'Egg and potato.', price: '€ 18.50', heat: 'Medium' }
		]
	},
	{
		id: 'vegetarian',
		label: 'Vegetarian',
		note: 'Main course with rice and salad, or as a side dish.',
		photo: { src: 'images/menu-dal-makhani.webp', dishes: ['Dal Makhani'], pos: '50% 55%' },
		dishes: [
			{
				name: 'Shahi Paneer',
				desc: 'Creamy sauce with nuts.',
				price: '€ 21.50',
				sidePrice: '€ 12.50',
				veg: true,
				heat: 'Mild'
			},
			{
				name: 'Mixed Vegetable Kurma',
				desc: 'Creamy and mild.',
				price: '€ 21.50',
				sidePrice: '€ 12.50',
				veg: true,
				heat: 'Very mild',
				house: true
			},
			{
				name: 'Paneer Masala',
				price: '€ 21.50',
				sidePrice: '€ 12.50',
				veg: true,
				heat: 'Medium-hot'
			},
			{
				name: 'Saag Paneer',
				desc: 'Spinach and paneer.',
				price: '€ 21.50',
				sidePrice: '€ 12.50',
				veg: true
			},
			{
				name: 'Matar Paneer',
				desc: 'Peas and paneer.',
				price: '€ 21.50',
				sidePrice: '€ 12.50',
				veg: true
			},
			{
				name: 'Karahi Paneer',
				desc: 'Thick sauce with peppers and onion.',
				price: '€ 21.50',
				veg: true,
				heat: 'Medium-hot'
			},
			{
				name: 'Vegetable Malai Kofta',
				desc: 'Vegetable dumplings in a creamy sauce.',
				price: '€ 21.50',
				veg: true,
				heat: 'Mild'
			},
			{
				name: 'Dal Makhani',
				desc: 'Black lentils and kidney beans.',
				price: '€ 21.50',
				sidePrice: '€ 12.50',
				veg: true,
				heat: 'Medium-hot'
			},
			{ name: 'Soya Chaap Masala', price: '€ 21.50', sidePrice: '€ 11.50', veg: true },
			{
				name: 'Dal Tarka',
				desc: 'Lentils with tomato and butter.',
				price: '€ 19.50',
				sidePrice: '€ 10.50',
				veg: true
			},
			{
				name: 'Saag Punjabi',
				desc: 'Spinach and tomato.',
				price: '€ 19.50',
				sidePrice: '€ 10.50',
				veg: true
			},
			{
				name: 'Mixed Vegetable Masala',
				price: '€ 19.50',
				sidePrice: '€ 10.50',
				veg: true,
				heat: 'Medium-hot'
			},
			{
				name: 'Mixed Vegetable Dhansak',
				desc: 'With lentils.',
				price: '€ 19.50',
				sidePrice: '€ 10.50',
				veg: true,
				heat: 'Medium-hot'
			},
			{
				name: 'Mixed Vegetable Madras',
				price: '€ 19.50',
				sidePrice: '€ 10.50',
				veg: true,
				heat: 'Hot'
			},
			{
				name: 'Aloo Matar',
				desc: 'Potatoes and peas.',
				price: '€ 19.50',
				sidePrice: '€ 10.50',
				veg: true
			},
			{
				name: 'Aloo Gobi',
				desc: 'Potato and cauliflower.',
				price: '€ 19.50',
				sidePrice: '€ 10.50',
				veg: true,
				heat: 'Medium-hot'
			},
			{
				name: 'Saag Aloo',
				desc: 'Spinach and potato.',
				price: '€ 19.50',
				sidePrice: '€ 10.50',
				veg: true
			},
			{
				name: 'Bombay Aloo',
				desc: 'Spiced potatoes.',
				price: '€ 19.50',
				sidePrice: '€ 10.50',
				veg: true,
				heat: 'Hot'
			},
			{
				name: 'Rajma Aloo',
				desc: 'Kidney beans and potato.',
				price: '€ 19.50',
				sidePrice: '€ 10.50',
				veg: true
			},
			{
				name: 'Channa Masala',
				desc: 'Chickpeas.',
				price: '€ 19.50',
				sidePrice: '€ 10.50',
				veg: true
			},
			{
				name: 'Channa Aloo',
				desc: 'Chickpeas and potato.',
				price: '€ 19.50',
				sidePrice: '€ 10.50',
				veg: true
			},
			{
				name: 'Baingan Bharta',
				desc: 'Aubergine.',
				price: '€ 19.50',
				sidePrice: '€ 11.50',
				veg: true
			},
			{ name: 'Bhindi Bhajee', desc: 'Okra.', price: '€ 19.50', sidePrice: '€ 11.50', veg: true },
			{
				name: 'Mushroom Bhajee',
				desc: 'Spiced mushrooms.',
				price: '€ 19.50',
				sidePrice: '€ 11.50',
				veg: true,
				heat: 'Hot'
			}
		]
	},
	{
		id: 'sides',
		label: 'Rice, breads & sides',
		photo: { src: 'images/menu-methi-paratha.webp', dishes: ['Methi Paratha'], pos: '50% 65%' },
		dishes: [
			{ name: 'Naan', price: '€ 3.75', veg: true },
			{ name: 'Garlic Naan', price: '€ 4.50', veg: true },
			{ name: 'Cheese Naan', price: '€ 4.50', veg: true },
			{
				name: 'Peshwari Naan',
				desc: 'Almonds, raisins, coconut and sugar.',
				price: '€ 4.50',
				veg: true
			},
			{ name: 'Keema Naan', desc: 'Filled with minced lamb.', price: '€ 4.50' },
			{ name: 'Garlic Cheese Naan', price: '€ 5.50', veg: true },
			{ name: 'Garlic Chilli Naan', price: '€ 5.50', veg: true },
			{ name: 'Roti', price: '€ 3.00', veg: true },
			{ name: 'Paratha', desc: 'Brown flatbread with butter.', price: '€ 3.75', veg: true },
			{ name: 'Aloo Paratha', desc: 'Filled with potato.', price: '€ 5.50', veg: true },
			{ name: 'Methi Paratha', desc: 'Filled with fenugreek.', price: '€ 5.50', veg: true },
			{ name: 'Pilau Rice', price: '€ 5.50', veg: true },
			{ name: 'Jeera Rice', desc: 'Rice with cumin seeds.', price: '€ 7.50', veg: true },
			{ name: 'Mushroom Rice', price: '€ 8.50', veg: true },
			{ name: 'Egg Rice', price: '€ 8.50' },
			{ name: 'Keema Rice', desc: 'Rice with minced lamb.', price: '€ 8.50' },
			{ name: 'Mixed Salad', desc: 'Tomato, cucumber and lettuce.', price: '€ 5.50', veg: true },
			{
				name: 'Onion Salad',
				desc: 'Red and white onions with spices.',
				price: '€ 2.50',
				veg: true
			},
			{ name: 'Raita', desc: 'Yoghurt with cucumber and spices.', price: '€ 3.25', veg: true },
			{ name: 'Pickles or Mango Chutney', price: '€ 2.25', veg: true },
			{ name: 'Papadum', price: '€ 1.00', veg: true },
			{ name: 'Fries', price: '€ 3.50', veg: true }
		]
	},
	{
		id: 'desserts',
		label: 'Desserts',
		dishes: [
			{ name: 'Gulab Jamun', desc: 'Milk dumplings in syrup.', price: '€ 6.50', veg: true },
			{
				name: 'Rasmalai',
				desc: 'Soft cheese dumplings in sweetened milk.',
				price: '€ 6.50',
				veg: true
			},
			{ name: 'Rasgulla', desc: 'Cheese dumplings in light syrup.', price: '€ 6.50', veg: true },
			{ name: 'Kheer', desc: 'Indian rice pudding.', price: '€ 5.50', veg: true },
			{ name: 'Kulfi', desc: 'Indian ice cream.', price: '€ 5.50', veg: true },
			{ name: 'Mango Ice Cream', price: '€ 4.75', veg: true },
			{ name: 'Pistachio Ice Cream', price: '€ 4.75', veg: true },
			{ name: 'Vanilla Ice Cream', price: '€ 4.50', veg: true }
		]
	}
];

/** Set menu, shown above the tabs. */
export const setMenu = {
	name: 'Samrat Special',
	serves: 'For 2 people',
	price: '€ 81.00',
	courses: [
		'Mulligatawny soup & papadum',
		'Chicken tikka tandoori',
		'Lamb bhuna · chicken bhuna piaza',
		'Dal & vegetables',
		'Pilau rice & salad',
		'Ice cream'
	]
};

/** Recent Google reviews as shown on samratrestaurant.nl (originals, with translations where needed). */
export const reviews = [
	{
		quote:
			'Very delicious food and extremely friendly service. We will definitely be back to try more from their menu.',
		who: 'Aly Balakareva',
		meta: 'Google review · ★★★★★'
	},
	{
		quote: 'Great food, great staff — overall just the best meal ever.',
		who: 'Mia Fitzpatrick',
		meta: 'Google review · ★★★★★'
	},
	{
		quote: 'Heerlijk gegeten, lekkere smaken, vriendelijke bediening tegen een eerlijke prijs!',
		who: 'Hugo van Schie',
		meta: 'Google review · ★★★★★ · “Delicious, great flavours, friendly service at a fair price”'
	},
	{
		quote: 'Encantador lugar atendido por sus dueños, comida delicada y exquisita.',
		who: 'Guillermo Jofre',
		meta: 'Google review · ★★★★★ · “A charming place run by its owners”'
	},
	{ quote: 'Amazing food, service and place!', who: 'Emma A. Wood', meta: 'Google review · ★★★★★' }
];

/** Opening slots per weekday (0 = Sunday), as decimal hours. Drives the hours table and live open/closed status. */
const DAILY: [number, number][] = [[13, 23]];
export const hours: { day: number; name: string; label: string; slots: [number, number][] }[] = [
	{ day: 1, name: 'Monday', label: '13:00 – 23:00', slots: DAILY },
	{ day: 2, name: 'Tuesday', label: '13:00 – 23:00', slots: DAILY },
	{ day: 3, name: 'Wednesday', label: '13:00 – 23:00', slots: DAILY },
	{ day: 4, name: 'Thursday', label: '13:00 – 23:00', slots: DAILY },
	{ day: 5, name: 'Friday', label: '13:00 – 23:00', slots: DAILY },
	{ day: 6, name: 'Saturday', label: '13:00 – 23:00', slots: DAILY },
	{ day: 0, name: 'Sunday', label: '13:00 – 23:00', slots: DAILY }
];

export const faqs = [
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
];
