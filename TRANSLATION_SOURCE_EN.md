# Samrat Indian Restaurant — Website Content (English source) for Dutch (NL) translation

## Instructions for the translating AI

You are translating the website of **Samrat Indian Restaurant**, a cosy Indian restaurant in Amsterdam city centre, from English into **Dutch (nl-NL)**.

**Output format:** return the document in exactly the same structure, with the same section headings, the same keys (e.g. `hero.tagline`) and the same numbering. Only the text after the key (or the `desc` field in menu rows) changes. This lets the output be placed back into the code mechanically.

**Tone:** warm, inviting, natural restaurant Dutch. Use *u/uw* (polite), not *je/jij*, except where the English is very casual (taglines may use "je" if it reads better — be consistent within the site). Avoid literal word-for-word translation.

**Do NOT translate / keep exactly as is:**
- Dish names (Chicken Tikka Masala, Naan, Rogan Josh, Gulab Jamun, …). Menu rows are `Name | description | price | flags` — translate **only the description**.
- Brand and proper names: Samrat, Samrat Indian Restaurant, Samrat Special, Dam Square → *Dam* is fine (Dutch: "de Dam"), Nieuwmarkt, Centraal Station, Bethaniendwarsstraat 17, Google, TheFork, Tripadvisor, Yelp, EET.NU, Instagram, Facebook, Pinterest, WhatsApp, Google Maps.
- Prices, phone numbers, emails, URLs, times (24h format already), numbers.
- Reviewer names. Review quotes that are already in Dutch/Spanish stay in their original language (see Reviews section).
- Section labels' numbering like `(01)`.
- Placeholders in `{curly braces}` — keep them verbatim.

**Do translate:** everything else, including UI labels, button text, aria-labels, FAQ, meta/SEO text, form labels, spice-level words, day names.

**Length:** some strings sit in tight UI (buttons, tabs, nav, labels). Keep those short — similar length to the English where possible.

**Special markers:**
- `<em>…</em>` marks an italic/accented word in a heading. Keep the tag and wrap the Dutch equivalent of the emphasised word (or the best natural word).
- `<br>` marks a line break. Keep it.
- `—` and `·` are separators; keep them.

---

## 0. Page meta / SEO

| key | English |
|---|---|
| meta.title | Samrat Indian Restaurant — Indian Restaurant in Amsterdam City Centre |
| meta.description | Samrat Indian Restaurant in Amsterdam city centre, near Dam Square and Centraal Station. Tandoori, biryani and curries, halal and vegetarian. Open every day 13:00–23:00. |
| meta.ogTitle | (same as meta.title) |
| meta.ogDescription | (same as meta.description) |
| site.tagline | Indian Restaurant in Amsterdam City Centre |
| site.slogan | Live life with a little spice |
| site.hoursSummary | Open every day 13:00 – 23:00 |
| site.cuisine (schema.org) | Indian |

---

## 1. Navigation (Nav)

| key | English |
|---|---|
| nav.menu | Menu |
| nav.about | About |
| nav.reviews | Reviews |
| nav.visit | Visit |
| nav.reserveButton | Reserve a table |
| nav.mobileReserve | Reserve |
| nav.homeAria | Samrat home |
| nav.openMenuAria | Open menu |
| nav.closeMenuAria | Close menu |
| nav.primaryAria | Primary |
| nav.mobileFooterLine | {street}, Amsterdam · {phone} |
| nav.lang | EN / NL  *(language switcher — leave as is; active language becomes NL)* |

---

## 2. Hero

| key | English |
|---|---|
| hero.imageAlt | A shared Indian feast in copper bowls with naan and curry |
| hero.tagline | Authentic Indian cooking in the heart of Amsterdam — <em>live life with a little spice</em>. |
| hero.ctaReserve | Reserve a table |
| hero.ctaMenu | See the menu |
| hero.title | Samrat  *(brand, do not translate)* |
| hero.meta.todayLabel | Today |
| hero.meta.addressLabel | Address |
| hero.meta.addressValue | Bethaniendwarsstraat 17, Amsterdam |
| hero.meta.ratedLabel | Rated |
| hero.meta.ratedValue | 4.7 / 5 on Google |
| hero.meta.orderLabel | Order |
| hero.meta.orderValue | Takeaway & delivery → |

### Live opening status (generated in code; translate the templates)

| key | English |
|---|---|
| status.openNow | Open now · until {time} |
| status.closedOpensToday | Closed · Opens today at {time} |
| status.closedOpensTomorrow | Closed · Opens tomorrow at {time} |
| status.closedOpensDay | Closed · Opens {dayAbbrev} at {time} |
| status.closed | Closed |
| days.short | Sun, Mon, Tue, Wed, Thu, Fri, Sat  *(→ zo, ma, di, wo, do, vr, za)* |

---

## 3. Intro — section "(01) — The house"

| key | English |
|---|---|
| intro.label | (01) — The house |
| intro.text | A peaceful, cosy Indian restaurant [image] between Dam Square and Nieuwmarkt, serving tandoori and curries [image] **from the north of India to the far south** [image] — made to feel like home. |

*Notes: `[image]` marks small inline photo pills — keep them in place at natural phrase breaks in Dutch. The bold part is displayed in a muted colour; keep it as one contiguous phrase.*

| key | English |
|---|---|
| intro.point1.title | Spices from India |
| intro.point1.body | Our herbs and spices come directly from India, for the taste of the real recipes. |
| intro.point2.title | Made to your heat |
| intro.point2.body | New to spicy food? We prepare the same authentic dishes on a milder basis. |
| intro.point3.title | Halal & vegetarian |
| intro.point3.body | Halal meat, and a long list of vegetarian curries, breads and starters. |

---

## 4. Menu section — "(02) — Menu"

| key | English |
|---|---|
| menu.label | (02) — Menu |
| menu.heading | The <em>menu</em> |
| menu.intro | Dishes from the north of India to the far south. All meat is halal, there is plenty for vegetarians, and any dish can be prepared milder on request. |
| menu.footNote | Please tell us about any allergies. Rice and salad are included with tandoori, biryani and curry dishes. Prices in euros, incl. VAT. |
| menu.orderLink | Order takeaway or delivery |

### Set menu (shown above the tabs)

| key | English |
|---|---|
| setMenu.label | Set menu · For 2 people |
| setMenu.name | Samrat Special *(keep)* |
| setMenu.price | € 81.00 |
| setMenu.course1 | Mulligatawny soup & papadum |
| setMenu.course2 | Chicken tikka tandoori |
| setMenu.course3 | Lamb bhuna · chicken bhuna piaza |
| setMenu.course4 | Dal & vegetables |
| setMenu.course5 | Pilau rice & salad |
| setMenu.course6 | Ice cream |

### Badges and spice levels (shown on dishes)

| key | English |
|---|---|
| badge.house | House special |
| badge.veg | Veg |
| price.side | side {price}  *(vegetarian dishes: price as a side dish, without rice & salad)* |
| heat.tooltip | Spice: {level} |
| heat.veryMild | Very mild |
| heat.mild | Mild |
| heat.medium | Medium |
| heat.mediumHot | Medium-hot |
| heat.hot | Hot |
| heat.extraHot | Extra hot |

### Menu categories

Tab labels and optional category notes are translated. Dish rows: **keep Name, Price and Flags untouched; translate only Description.** An empty description stays empty. Keep row order.

Flags legend: `veg` = vegetarian · `house` = House special · `heat:X` = spice level (X as in the table above; keep the English code in the flags column, the UI translates it) · `side:€ X` = side-dish price.

#### Category 1 — id: `starters`
- tab: **Starters**
- note: *(none)*

| # | Name | Description | Price | Flags |
|---|---|---|---|---|
| 1 | Mulligatawny Soup | Chicken and lentil soup. | € 5.75 | |
| 2 | Chicken Soup | | € 5.75 | |
| 3 | Dal Soup | Lentil soup. | € 5.25 | veg |
| 4 | Onion Bhaji | Onion fritters in chickpea batter, served with salad and sauce. | € 6.50 | veg |
| 5 | Samosa | Mixed vegetables with spices in pastry, fried and served with salad and sauce. | € 6.50 | veg |
| 6 | Seekh Kebab | Spiced minced lamb, roasted on the grill, with salad and sauce. | € 8.50 | |
| 7 | Butterfly Prawns | Marinated king prawns, deep-fried. | € 12.50 | |
| 8 | Pepper Chicken Tikka | Chicken in black pepper, grilled. | € 8.50 | heat:Hot |
| 9 | Hot Chicken Wings | Wings grilled in the clay oven. | € 8.50 | |
| 10 | Mixed Platter | Chicken wings, pepper chicken tikka, seekh kebab and butterfly prawns. | € 15.50 | |
| 11 | Paneer Pakora | Paneer fried in chickpea batter. | € 8.50 | veg |
| 12 | Chicken Pakora | Chicken fried in chickpea batter. | € 8.50 | |
| 13 | Fish Pakora | Tilapia fried in chickpea batter. | € 9.50 | |
| 14 | Chilli Chicken | Chicken with soy, chilli sauce, peppers and onion. | € 8.50 | |
| 15 | Vegetable Momo | Steamed vegetable dumplings. | € 8.50 | veg |
| 16 | Chicken Momo | Steamed chicken dumplings. | € 8.50 | |

#### Category 2 — id: `tandoori`
- tab: **Tandoori**
- note: Grilled in the tandoor. Served with rice, salad and aloo matar.

| # | Name | Description | Price | Flags |
|---|---|---|---|---|
| 1 | Tandoori Chicken | Chicken on the bone, marinated and grilled. | € 22.50 | |
| 2 | Chicken Tikka Tandoori | Boneless chicken, marinated and grilled. | € 23.50 | |
| 3 | Garlic Chicken Tikka Tandoori | Boneless chicken tikka with garlic. | € 23.50 | |
| 4 | Lamb Chops Tandoori | | € 28.50 | |
| 5 | Tandoori Mixed Grill | Chicken, chicken tikka, lamb chops, prawns and seekh kebab. | € 28.50 | house |
| 6 | Fish Tikka Tandoori | Salmon fillet, grilled over charcoal. | € 28.50 | |
| 7 | Tandoori Prawns | | € 28.50 | |
| 8 | Kebab Tandoori | Spiced lamb on a sizzling plate with mint, tamarind and curry sauces. | € 24.50 | |
| 9 | Paneer Tikka Tandoori | House-made paneer, grilled. | € 24.50 | veg |
| 10 | Soya Chaap Tandoori | Grilled soya chaap. | € 22.50 | veg |

#### Category 3 — id: `biryani`
- tab: **Biryani**
- note: Rice cooked together with medium spices. Served with salad and raita.

| # | Name | Description | Price | Flags |
|---|---|---|---|---|
| 1 | Chicken Tikka Biryani | Boneless chicken cooked with rice. | € 21.50 | heat:Medium |
| 2 | Lamb Biryani | Lamb cooked with rice; served with curry sauce. | € 22.50 | heat:Medium |
| 3 | Vegetable Biryani | Mixed vegetables cooked with rice. | € 20.50 | heat:Medium, veg |
| 4 | King Prawn Biryani | Large prawns cooked with rice. | € 23.50 | heat:Medium |
| 5 | Mixed Biryani | Chicken, lamb and prawns cooked with rice. | € 24.50 | heat:Medium |
| 6 | Paneer Tikka Biryani | Paneer tikka cooked with rice. | € 22.50 | heat:Medium, veg |

#### Category 4 — id: `chicken`
- tab: **Chicken curries**
- note: Served with rice and salad.

| # | Name | Description | Price | Flags |
|---|---|---|---|---|
| 1 | Chicken Kurma | Creamy sauce with pineapple and raisins. | € 22.50 | heat:Very mild, house |
| 2 | Chicken Tikka Masala | Grilled chicken tikka in masala sauce. | € 22.50 | heat:Medium-hot, house |
| 3 | Butter Chicken | Creamy tomato and butter sauce. | € 22.50 | |
| 4 | Mango Chicken | Sweet mango sauce. | € 22.50 | heat:Mild |
| 5 | Chicken Curry | A light, classic curry. | € 19.50 | |
| 6 | Chicken Chilli Masala | With peppers and green chillies. | € 19.50 | heat:Medium-hot |
| 7 | Chicken Bhuna Piaza | With roasted onions. | € 19.50 | heat:Medium-hot |
| 8 | Chicken Dhansak | With lentils and lemon. | € 19.50 | heat:Medium-hot |
| 9 | Chicken Saag | With spinach. | € 19.50 | heat:Medium-hot |
| 10 | Chicken Mushroom | | € 19.50 | heat:Medium-hot |
| 11 | Garlic Chicken | With extra garlic. | € 19.50 | heat:Medium-hot |
| 12 | Chicken Karahi | Thick sauce with peppers and onion. | € 19.50 | heat:Medium-hot |
| 13 | Chicken Madras | | € 19.50 | heat:Hot |
| 14 | Chicken Vindaloo | With potatoes. | € 19.50 | heat:Extra hot |

#### Category 5 — id: `lamb`
- tab: **Lamb curries**
- note: Served with rice and salad.

| # | Name | Description | Price | Flags |
|---|---|---|---|---|
| 1 | Lamb Korma | Cream, almonds and coconut. | € 22.50 | heat:Very mild |
| 2 | Lamb Rogan Josh | | € 21.50 | heat:Medium |
| 3 | Lamb Chop Masala | | € 22.50 | heat:Medium-hot |
| 4 | Lamb Chilli Masala | With peppers and green chillies. | € 22.50 | heat:Medium-hot |
| 5 | Lamb Saag | With spinach and tomato. | € 21.50 | heat:Medium-hot |
| 6 | Lamb Dhansak | With lentils and lemon. | € 21.50 | heat:Medium-hot |
| 7 | Lamb Bhuna Piaza | With roasted onions. | € 21.50 | heat:Medium-hot |
| 8 | Lamb Karahi | Thick sauce with peppers and onion. | € 21.50 | heat:Medium-hot |
| 9 | Lamb Mushroom | | € 21.50 | heat:Medium-hot |
| 10 | Garlic Lamb | With extra garlic. | € 21.50 | heat:Medium-hot |
| 11 | Keema Curry | Minced lamb in a light curry. | € 21.50 | |
| 12 | Keema Matar | Minced lamb with peas. | € 21.50 | heat:Medium-hot |
| 13 | Lamb Madras | | € 21.50 | heat:Hot |
| 14 | Keema Madras | Minced lamb. | € 21.50 | heat:Hot |
| 15 | Lamb Vindaloo | With potatoes. | € 21.50 | heat:Extra hot |
| 16 | Lamb Laal Maans | Our hottest lamb dish — extremely hot and spicy. | € 22.50 | heat:Extra hot |

#### Category 6 — id: `seafood`
- tab: **Prawn & fish**
- note: Served with rice and salad. Fish curries are made with tilapia.

| # | Name | Description | Price | Flags |
|---|---|---|---|---|
| 1 | King Prawn Kurma | Creamy and mild. | € 23.50 | heat:Very mild |
| 2 | King Prawn Masala | | € 23.50 | heat:Medium-hot |
| 3 | King Prawn Curry | | € 21.50 | heat:Medium |
| 4 | King Prawn Mango | Sweet mango sauce. | € 22.50 | heat:Medium |
| 5 | King Prawn Dhansak | With lentils. | € 22.50 | heat:Medium |
| 6 | King Prawn Karahi | Thick sauce. | € 22.50 | heat:Medium |
| 7 | King Prawn Saag | With spinach. | € 22.50 | heat:Medium-hot |
| 8 | King Prawn Mushroom | | € 22.50 | heat:Medium-hot |
| 9 | Garlic Prawn | With extra garlic. | € 22.50 | heat:Medium |
| 10 | King Prawn Madras | | € 21.50 | heat:Hot |
| 11 | King Prawn Vindaloo | | € 21.50 | heat:Extra hot |
| 12 | Fish Curry | | € 20.50 | heat:Medium |
| 13 | Fish Tikka Masala | | € 21.50 | heat:Medium-hot |
| 14 | Fish Mango | Sweet mango sauce. | € 21.50 | heat:Medium |
| 15 | Fish Dhansak | With lentils. | € 21.50 | heat:Medium |
| 16 | Fish Karahi | Thick sauce. | € 21.50 | heat:Medium |
| 17 | Garlic Fish | With extra garlic. | € 21.50 | heat:Medium |
| 18 | Fish Saag | With spinach. | € 21.50 | heat:Medium-hot |
| 19 | Fish Madras | | € 21.50 | heat:Hot |
| 20 | Fish Vindaloo | | € 21.50 | heat:Extra hot |
| 21 | Egg Curry | | € 18.50 | heat:Medium |
| 22 | Egg Aloo Curry | Egg and potato. | € 18.50 | heat:Medium |

#### Category 7 — id: `vegetarian`
- tab: **Vegetarian**
- note: Main course with rice and salad, or as a side dish.

All dishes in this category are `veg`.

| # | Name | Description | Price | Flags |
|---|---|---|---|---|
| 1 | Shahi Paneer | Creamy sauce with nuts. | € 21.50 | side:€ 12.50, heat:Mild |
| 2 | Mixed Vegetable Kurma | Creamy and mild. | € 21.50 | side:€ 12.50, heat:Very mild, house |
| 3 | Paneer Masala | | € 21.50 | side:€ 12.50, heat:Medium-hot |
| 4 | Saag Paneer | Spinach and paneer. | € 21.50 | side:€ 12.50 |
| 5 | Matar Paneer | Peas and paneer. | € 21.50 | side:€ 12.50 |
| 6 | Karahi Paneer | Thick sauce with peppers and onion. | € 21.50 | heat:Medium-hot |
| 7 | Vegetable Malai Kofta | Vegetable dumplings in a creamy sauce. | € 21.50 | heat:Mild |
| 8 | Dal Makhani | Black lentils and kidney beans. | € 21.50 | side:€ 12.50, heat:Medium-hot |
| 9 | Soya Chaap Masala | | € 21.50 | side:€ 11.50 |
| 10 | Dal Tarka | Lentils with tomato and butter. | € 19.50 | side:€ 10.50 |
| 11 | Saag Punjabi | Spinach and tomato. | € 19.50 | side:€ 10.50 |
| 12 | Mixed Vegetable Masala | | € 19.50 | side:€ 10.50, heat:Medium-hot |
| 13 | Mixed Vegetable Dhansak | With lentils. | € 19.50 | side:€ 10.50, heat:Medium-hot |
| 14 | Mixed Vegetable Madras | | € 19.50 | side:€ 10.50, heat:Hot |
| 15 | Aloo Matar | Potatoes and peas. | € 19.50 | side:€ 10.50 |
| 16 | Aloo Gobi | Potato and cauliflower. | € 19.50 | side:€ 10.50, heat:Medium-hot |
| 17 | Saag Aloo | Spinach and potato. | € 19.50 | side:€ 10.50 |
| 18 | Bombay Aloo | Spiced potatoes. | € 19.50 | side:€ 10.50, heat:Hot |
| 19 | Rajma Aloo | Kidney beans and potato. | € 19.50 | side:€ 10.50 |
| 20 | Channa Masala | Chickpeas. | € 19.50 | side:€ 10.50 |
| 21 | Channa Aloo | Chickpeas and potato. | € 19.50 | side:€ 10.50 |
| 22 | Baingan Bharta | Aubergine. | € 19.50 | side:€ 11.50 |
| 23 | Bhindi Bhajee | Okra. | € 19.50 | side:€ 11.50 |
| 24 | Mushroom Bhajee | Spiced mushrooms. | € 19.50 | side:€ 11.50, heat:Hot |

#### Category 8 — id: `sides`
- tab: **Rice, breads & sides**
- note: *(none)*

| # | Name | Description | Price | Flags |
|---|---|---|---|---|
| 1 | Naan | | € 3.75 | veg |
| 2 | Garlic Naan | | € 4.50 | veg |
| 3 | Cheese Naan | | € 4.50 | veg |
| 4 | Peshwari Naan | Almonds, raisins, coconut and sugar. | € 4.50 | veg |
| 5 | Keema Naan | Filled with minced lamb. | € 4.50 | |
| 6 | Garlic Cheese Naan | | € 5.50 | veg |
| 7 | Garlic Chilli Naan | | € 5.50 | veg |
| 8 | Roti | | € 3.00 | veg |
| 9 | Paratha | Brown flatbread with butter. | € 3.75 | veg |
| 10 | Aloo Paratha | Filled with potato. | € 5.50 | veg |
| 11 | Methi Paratha | Filled with fenugreek. | € 5.50 | veg |
| 12 | Pilau Rice | | € 5.50 | veg |
| 13 | Jeera Rice | Rice with cumin seeds. | € 7.50 | veg |
| 14 | Mushroom Rice | | € 8.50 | veg |
| 15 | Egg Rice | | € 8.50 | |
| 16 | Keema Rice | Rice with minced lamb. | € 8.50 | |
| 17 | Mixed Salad | Tomato, cucumber and lettuce. | € 5.50 | veg |
| 18 | Onion Salad | Red and white onions with spices. | € 2.50 | veg |
| 19 | Raita | Yoghurt with cucumber and spices. | € 3.25 | veg |
| 20 | Pickles or Mango Chutney | | € 2.25 | veg |
| 21 | Papadum | | € 1.00 | veg |
| 22 | Fries | | € 3.50 | veg |

*(Translatable item names in this category, since they are plain words: "Mixed Salad", "Onion Salad", "Pickles or Mango Chutney", "Fries", "Egg Rice", "Mushroom Rice", "Pilau Rice", "Jeera Rice", "Keema Rice". Suggest Dutch: Gemengde salade, Uiensalade, Pickles of mangochutney, Friet, Eierrijst, Champignonrijst. Keep Indian names like Pilau/Jeera/Keema. If you translate a name, add it in a `name_nl` column; otherwise leave names as is.)*

#### Category 9 — id: `desserts`
- tab: **Desserts**
- note: *(none)*

| # | Name | Description | Price | Flags |
|---|---|---|---|---|
| 1 | Gulab Jamun | Milk dumplings in syrup. | € 6.50 | veg |
| 2 | Rasmalai | Soft cheese dumplings in sweetened milk. | € 6.50 | veg |
| 3 | Rasgulla | Cheese dumplings in light syrup. | € 6.50 | veg |
| 4 | Kheer | Indian rice pudding. | € 5.50 | veg |
| 5 | Kulfi | Indian ice cream. | € 5.50 | veg |
| 6 | Mango Ice Cream | | € 4.75 | veg |
| 7 | Pistachio Ice Cream | | € 4.75 | veg |
| 8 | Vanilla Ice Cream | | € 4.50 | veg |

*(Ice-cream names are plain words — suggested Dutch: Mango-ijs, Pistache-ijs, Vanille-ijs. Add as `name_nl` if used.)*

> Similar `name_nl` suggestion for other plain-English dish names, e.g. "Chicken Soup" → Kippensoep, "Butterfly Prawns" → Butterfly gamba's, "Hot Chicken Wings" → Hete kippenvleugels, "Mixed Platter" → Gemengde schotel, "Egg Curry" → Eiercurry, "Fish Curry" → Viscurry. Only do this for dishes whose names are ordinary English words; keep Indian dish names unchanged. When uncertain, leave the name as is.

---

## 5. About — section "(03) — About Samrat"

| key | English |
|---|---|
| story.label | (03) — About Samrat |
| story.heading | Real Indian flavour, <em>Amsterdam</em> warmth |
| story.imageAlt | Samrat dining room with brass vessels on wooden shelves |
| story.caption1 | The dining room |
| story.caption2 | Bethaniendwarsstraat 17 *(keep)* |
| story.ch1.when | Kitchen |
| story.ch1.title | North to south |
| story.ch1.body | Indian cuisine is as richly varied as the country and its people. Our kitchen cooks traditional dishes from the northernmost point of India, from central India and from the far south. |
| story.ch2.when | Table |
| story.ch2.title | Something for everyone |
| story.ch2.body | Whether you want a fiery vindaloo, a classic korma or one of our tandoori specialities, there is a dish for you. Guests who are new to spice get the same authentic food, cooked milder. |
| story.ch3.when | Room |
| story.ch3.title | Feel at home |
| story.ch3.body | Samrat is known for its peaceful, cosy atmosphere and friendly, personal service. Inside we are air-conditioned, and our terrace is open every day. |
| story.signature.quote | "Live life with a little spice." |
| story.signature.name | Samrat Indian Restaurant *(keep)* |

---

## 6. Gallery

| key | English (alt text) | Caption |
|---|---|---|
| gallery.aria | Gallery | — |
| gallery.1 | A table full of Indian dishes | Sharing plates |
| gallery.2 | Warm dining room with wooden windows | The room |
| gallery.3 | Lamb biryani with raita | Dum biryani *(Indian term — keep)* |
| gallery.4 | Piles of ground spices | Spices from India |

---

## 7. Reviews — section "(04) — Guests"

| key | English |
|---|---|
| reviews.label | (04) — Guests |
| reviews.ratingValue | 4.7 / 5 |
| reviews.ratingAria | 4.7 out of 5 stars |
| reviews.ratingSource | Rating on Google |
| reviews.otherRatings | TheFork 9.1 / 10 · Tripadvisor 4.5 / 5  *(names and scores stay)* |
| reviews.readAll | Read all reviews |
| reviews.prevAria | Previous review |
| reviews.nextAria | Next review |
| reviews.meta | Google review · ★★★★★ |

### Review quotes

These are real guest reviews. **Do not alter reviewer names.** For the Dutch site, translate the English quotes into Dutch and flag them as translated with the meta line given. The Dutch quote stays as written, and the Spanish one stays in Spanish with a Dutch gloss.

| # | Reviewer | Original quote | Original language | Required Dutch output |
|---|---|---|---|---|
| 1 | Aly Balakareva | Very delicious food and extremely friendly service. We will definitely be back to try more from their menu. | EN | translate; meta: `Google-review · ★★★★★` |
| 2 | Mia Fitzpatrick | Great food, great staff — overall just the best meal ever. | EN | translate; meta: `Google-review · ★★★★★` |
| 3 | Hugo van Schie | Heerlijk gegeten, lekkere smaken, vriendelijke bediening tegen een eerlijke prijs! | NL | keep quote as is; meta: `Google-review · ★★★★★` (the English gloss in the old meta is no longer needed) |
| 4 | Guillermo Jofre | Encantador lugar atendido por sus dueños, comida delicada y exquisita. | ES | keep Spanish quote; meta: `Google-review · ★★★★★ · "Een charmante plek, gerund door de eigenaren"` |
| 5 | Emma A. Wood | Amazing food, service and place! | EN | translate; meta: `Google-review · ★★★★★` |

---

## 8. Visit — section "(05) — Visit"

| key | English |
|---|---|
| visit.label | (05) — Visit |
| visit.heading | Come <em>hungry</em> |
| visit.intro | In the centre of Amsterdam, within walking distance of Dam Square and Nieuwmarkt and easy to reach from Centraal Station. We are a cosy restaurant — book ahead for the evening. |

### Opening hours

| key | English |
|---|---|
| visit.hours.title | Opening hours |
| visit.hours.monday | Monday — 13:00 – 23:00 |
| visit.hours.tuesday | Tuesday — 13:00 – 23:00 |
| visit.hours.wednesday | Wednesday — 13:00 – 23:00 |
| visit.hours.thursday | Thursday — 13:00 – 23:00 |
| visit.hours.friday | Friday — 13:00 – 23:00 |
| visit.hours.saturday | Saturday — 13:00 – 23:00 |
| visit.hours.sunday | Sunday — 13:00 – 23:00 |
| visit.hours.todayBadge | Today |
| visit.hours.note | Open every day, including the terrace. Air-conditioned inside. |

*(Only day names need translating; times stay.)*

### Contact

| key | English |
|---|---|
| visit.find.title | Find us |
| visit.find.addressLabel | Address |
| visit.find.address | Bethaniendwarsstraat 17<br>1012 CB Amsterdam |
| visit.find.phoneLabel | Phone |
| visit.find.phone | 020 624 6033 |
| visit.find.emailLabel | Email |
| visit.find.email | info@samratrestaurant.nl |
| visit.find.whatsappLabel | WhatsApp |
| visit.find.whatsappLink | Message us |
| visit.find.mapTitle | Samrat on Google Maps |

### Reservation form

| key | English |
|---|---|
| reserve.title | Reserve a table |
| reserve.date | Date |
| reserve.time | Time |
| reserve.guests | Guests |
| reserve.phone | Phone |
| reserve.phonePlaceholder | +31 |
| reserve.name | Name |
| reserve.notes | Notes (optional) |
| reserve.notesPlaceholder | Terrace, allergies, occasion… |
| reserve.submit | Request booking |
| reserve.note | This opens an email to {email}. Prefer to talk? Call {phoneLink} or {whatsappLink}. |
| reserve.note.whatsappLink | WhatsApp us |
| reserve.doneTitle | Almost done. |
| reserve.doneBody | Your email app should now have a booking request ready — just press send. Nothing opened? Email {email} or call {phoneLink}. |
| reserve.guestsOptions | 1, 2, 3, 4, 5, 6, 7, 8, 9–12, 13+  *(numbers; unchanged)* |

### Reservation email (generated, sent to the restaurant)

The restaurant is in Amsterdam, so the Dutch site may send this email in Dutch.

| key | English |
|---|---|
| reserve.email.subject | Table reservation – {date} {time} – {guests} guests |
| reserve.email.name | Name: {name} |
| reserve.email.phone | Phone: {phone} |
| reserve.email.date | Date: {date} |
| reserve.email.time | Time: {time} |
| reserve.email.guests | Guests: {guests} |
| reserve.email.notes | Notes: {notes} |

---

## 9. FAQ — section "(06) — Questions"

| key | English |
|---|---|
| faq.label | (06) — Questions |
| faq.heading | Good to <em>know</em> |
| faq.aside | Can't find what you're looking for? Our team is happy to help with allergies, groups and special occasions. |
| faq.callLink | Call {phone} |

| # | Question | Answer |
|---|---|---|
| 1 | Where are you, and how do I get there? | Bethaniendwarsstraat 17 in the centre of Amsterdam — a short walk from Dam Square and Nieuwmarkt, and easy to reach from Amsterdam Centraal Station. |
| 2 | Do I need to reserve a table? | We are a cosy restaurant and evenings get busy, so we recommend reserving. Book online or call us on 020 624 6033. |
| 3 | Do you have vegetarian dishes? | Yes — plenty. Try Shahi Paneer, Dal Makhani, Mixed Vegetable Kurma or Vegetable Biryani. Every vegetarian curry can be ordered as a main course or as a side. |
| 4 | Can the food be made less spicy? | Of course. For guests who are not used to spicy herbs, we prepare the same authentic dishes on a milder basis. Just tell us when you order. |
| 5 | Is your meat halal? | Yes, we serve halal meat. Please ask our staff if you have any questions about specific dishes or allergies. |
| 6 | Do you offer takeaway and delivery? | Yes — order online for pickup or delivery, or give us a call. |
| 7 | Do you have a terrace? | Our terrace is open every day, and inside we are air-conditioned for your comfort. |
| 8 | What should I order on my first visit? | Chicken Tikka Masala, Lamb Rogan Josh, a Garlic Naan and Gulab Jamun to finish — or the Samrat Special set menu for two, which lets you taste a bit of everything. |

---

## 10. Footer

| key | English |
|---|---|
| footer.heading | Your table<br>is <em>waiting</em>. |
| footer.ctaReserve | Reserve a table |
| footer.ctaOrder | Order takeaway |
| footer.logoAlt | Samrat logo |
| footer.brandText | Samrat Indian Restaurant — authentic Indian food in the centre of Amsterdam. Open every day 13:00 – 23:00. |
| footer.col1.title | Visit |
| footer.col1.lines | Bethaniendwarsstraat 17 · 1012 CB Amsterdam · 020 624 6033 · info@samratrestaurant.nl *(all unchanged)* |
| footer.col2.title | Explore |
| footer.col2.menu | Menu |
| footer.col2.about | About |
| footer.col2.reviews | Reviews |
| footer.col2.faq | FAQ |
| footer.col2.order | Order online |
| footer.col3.title | Follow |
| footer.col3.links | Instagram · Facebook · Pinterest · Google Maps *(unchanged)* |
| footer.copyright | © {year} Samrat Indian Restaurant |
| footer.listings | Tripadvisor · TheFork · Yelp · EET.NU *(unchanged)* |

---

## Glossary (use consistently)

| English | Dutch |
|---|---|
| table reservation / reserve a table | tafel reserveren |
| takeaway | afhaal |
| delivery | bezorging |
| starters | voorgerechten |
| main course | hoofdgerecht |
| side dish | bijgerecht |
| desserts | nagerechten |
| set menu | menu / driegangenmenu → use "set menu" if no good fit: **Menu voor 2** |
| House special | Specialiteit van het huis |
| Veg | Vega |
| halal | halal |
| vegetarian | vegetarisch |
| spice level / mild / medium / hot | pittigheid / mild / medium / pittig |
| Very mild | Zeer mild |
| Medium-hot | Medium-pittig |
| Hot | Pittig |
| Extra hot | Extra pittig |
| rice and salad | rijst en salade |
| incl. VAT | incl. btw |
| terrace | terras |
| air-conditioned | airconditioning |
| opening hours | openingstijden |
| allergies | allergieën |
