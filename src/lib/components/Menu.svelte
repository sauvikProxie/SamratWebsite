<script lang="ts">
	import { asset } from '$app/paths';
	import type { AssetPath } from '$app/types';
	import { menu, setMenu, site, type Heat } from '../data';
	import { dishImages } from '../dish-images';
	import { reveal } from '../reveal';
	import Arrow from './Arrow.svelte';
	import { useI18n, fmt } from '../i18n';

	const { t } = useI18n();
	let active = $state(menu[0].id);

	const heatLevel: Record<Heat, number> = {
		'Very mild': 0,
		Mild: 1,
		Medium: 2,
		'Medium-hot': 3,
		Hot: 4,
		'Extra hot': 5
	};

	// Category index: horizontal scroll on narrow screens, arrow-key navigation
	let rail: HTMLDivElement;
	const tabEls: HTMLButtonElement[] = $state([]);
	let atStart = $state(true);
	let atEnd = $state(false);

	const updateEdges = () => {
		if (!rail) return;
		atStart = rail.scrollLeft < 4;
		atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
	};
	const select = (i: number, focus = false) => {
		active = menu[i].id;
		show = false;
		const b = tabEls[i];
		if (!b) return;
		if (focus) b.focus();
		rail.scrollTo({
			left: b.offsetLeft - (rail.clientWidth - b.offsetWidth) / 2,
			behavior: 'smooth'
		});
	};
	const onKey = (e: KeyboardEvent, i: number) => {
		const n = menu.length;
		const next =
			e.key === 'ArrowRight'
				? (i + 1) % n
				: e.key === 'ArrowLeft'
					? (i - 1 + n) % n
					: e.key === 'Home'
						? 0
						: e.key === 'End'
							? n - 1
							: -1;
		if (next < 0) return;
		e.preventDefault();
		select(next, true);
	};

	$effect(() => {
		const ro = new ResizeObserver(updateEdges);
		ro.observe(rail);
		return () => ro.disconnect();
	});

	const imgFor = (name: string) => {
		const f = dishImages[name];
		return f ? asset(`images/dishes/${f}` as AssetPath) : null;
	};

	// Cursor-follow dish preview: a small photo print trails the pointer while hovering a dish.
	let preview = $state<{ src: string; name: string } | null>(null);
	let show = $state(false);
	let card: HTMLDivElement;

	$effect(() => {
		const fine = matchMedia('(hover: hover) and (pointer: fine)');
		if (!fine.matches) return;
		const W = 260 / 2 + 24;
		let tx = 0,
			ty = 0,
			cx = 0,
			cy = 0,
			rot = 0,
			raf = 0,
			started = false;
		const move = (e: MouseEvent) => {
			// sit to the right of the cursor, or to the left near the right edge
			const right = e.clientX + 170 + W < innerWidth;
			tx = e.clientX + (right ? 170 : -170);
			ty = Math.min(Math.max(e.clientY, 190), innerHeight - 190);
			if (!started) {
				cx = tx;
				cy = ty;
				started = true;
			}
		};
		const follow = () => {
			const dx = (tx - cx) * 0.14;
			cx += dx;
			cy += (ty - cy) * 0.14;
			// lean slightly into the direction of travel
			rot += (Math.max(-8, Math.min(8, dx * 0.35)) - rot) * 0.12;
			card.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) rotate(${rot - 1.5}deg)`;
			raf = requestAnimationFrame(follow);
		};
		window.addEventListener('mousemove', move, { passive: true });
		raf = requestAnimationFrame(follow);
		return () => {
			window.removeEventListener('mousemove', move);
			cancelAnimationFrame(raf);
		};
	});

	// Warm the cache for the open category so the preview never pops in blank.
	$effect(() => {
		const cat = menu.find((c) => c.id === active);
		if (!cat || !matchMedia('(hover: hover)').matches) return;
		const id = setTimeout(() => {
			for (const d of cat.dishes) {
				const src = imgFor(d.name);
				if (src) new Image().src = src;
			}
		}, 300);
		return () => clearTimeout(id);
	});

	// A few slightly different hand-drawn strokes, so the underline never looks stamped.
	const strokes = [
		'M3 9 C 22 4, 48 11, 70 6 S 96 5, 98 7',
		'M2 7 C 18 10, 40 3, 62 8 S 90 10, 97 5',
		'M4 8 C 26 5, 50 9, 74 5 S 94 9, 98 6'
	];
</script>

<section class="menu" id="menu">
	<div class="container">
		<header class="section-head">
			<span class="label">{t.menuSection.label}</span>
			<h2 class="display reveal" use:reveal>
				{t.menuSection.headingA}<em>{t.menuSection.headingEm}</em>
			</h2>
			<p class="reveal" use:reveal>{t.menuSection.intro}</p>
		</header>

		<aside class="set-menu reveal" use:reveal>
			<span class="hand set-note">
				{fmt(t.menuSection.setMenuLabel, { serves: t.menuSection.setMenuServes })}
			</span>
			<h3>{t.menuSection.setMenuName}</h3>
			<ol>
				{#each t.menuSection.setMenuCourses as c (c)}<li>{c}</li>{/each}
			</ol>
			<span class="set-price">{setMenu.price}</span>
		</aside>

		<nav class="cats" aria-label={t.menuSection.label}>
			<div
				class="cats-rail"
				class:fade-l={!atStart}
				class:fade-r={!atEnd}
				role="tablist"
				bind:this={rail}
				onscroll={updateEdges}
			>
				{#each menu as cat, ci (cat.id)}
					<button
						class="cat"
						class:active={active === cat.id}
						role="tab"
						tabindex={active === cat.id ? 0 : -1}
						aria-selected={active === cat.id}
						bind:this={tabEls[ci]}
						onclick={() => select(ci)}
						onkeydown={(e) => onKey(e, ci)}
					>
						{t.menu?.[cat.id]?.label ?? cat.label}
						<svg
							class="scribble"
							viewBox="0 0 100 12"
							preserveAspectRatio="none"
							aria-hidden="true"
						>
							<path d={strokes[ci % strokes.length]} />
						</svg>
					</button>
				{/each}
			</div>
		</nav>

		<div class="menu-list">
			{#each menu as cat (cat.id)}
				{#if active === cat.id}
					{@const ctr = t.menu?.[cat.id]}
					<div class="menu-panel" role="tabpanel">
						{#if ctr?.note ?? cat.note}<p class="cat-note">{ctr?.note ?? cat.note}</p>{/if}
						<div class="dishes">
							{#each cat.dishes as d, di (d.name)}
								{@const lvl = d.heat ? heatLevel[d.heat] : 0}
								{@const name = ctr?.dishes[di]?.name ?? d.name}
								{@const img = imgFor(d.name)}
								<article
									class="dish"
									class:has-img={img}
									onmouseenter={() => {
										if (img) {
											preview = { src: img, name };
											show = true;
										}
									}}
									onmouseleave={() => (show = false)}
								>
									{#if img}<img class="thumb" src={img} alt="" loading="lazy" />{/if}
									<div class="dish-body">
										<div class="dish-line">
											<h3>
												{name}{#if d.veg}<abbr class="veg" title={t.menuSection.veg}> v </abbr>{/if}
											</h3>
											<span class="leader" aria-hidden="true"></span>
											<span class="price">{d.price}</span>
										</div>
										{#if d.house}<span class="hand house">{t.menuSection.house}</span>{/if}
										{#if ctr?.dishes[di]?.desc ?? d.desc}
											<p class="desc">{ctr?.dishes[di]?.desc ?? d.desc}</p>
										{/if}
										{#if d.heat || d.sidePrice}
											<p class="extras">
												{#if d.heat}<span
														class="heat"
														title={fmt(t.menuSection.spice, { level: t.heat[d.heat] })}
													>
														{#each Array(lvl) as _, k (k)}<svg
																viewBox="0 0 16 16"
																aria-hidden="true"
															>
																<path
																	d="M11.5 1.5c-.6.8-.7 1.6-.4 2.4C8 4.3 6.5 6.8 5.4 9.4 4.4 11.6 3 13 1 13.6c2.6 1.4 6.6 1 9.2-1.6 2.3-2.3 3.1-5 2.6-7.4.7-.4 1.1-1.1 1-1.9-.6.5-1.3.6-1.9.4-.1-.6.1-1.2.6-1.6z"
																/>
															</svg>{/each}{t.heat[d.heat]}
													</span>{/if}
												{#if d.sidePrice}<span class="side">
														{fmt(t.menuSection.side, { price: d.sidePrice })}
													</span>{/if}
											</p>
										{/if}
									</div>
								</article>
							{/each}
						</div>
					</div>
				{/if}
			{/each}
		</div>

		<div class="menu-foot">
			<p>{t.menuSection.foot}</p>
			<a href={site.links.orderOnline} class="arrow-link" target="_blank" rel="noopener">
				{t.menuSection.order}
				<Arrow />
			</a>
		</div>
	</div>
</section>

<div class="cursor-img" class:show aria-hidden="true" bind:this={card}>
	{#if preview}
		<div class="print">
			<div class="frame">
				{#key preview.src}<img src={preview.src} alt="" />{/key}
			</div>
			<span class="hand">{preview.name}</span>
		</div>
	{/if}
</div>

<style>
	.menu {
		padding: clamp(80px, 10vw, 140px) 0;
		background: var(--bg-2);
	}
	.section-head {
		text-align: center;
		max-width: 760px;
		margin: 0 auto 56px;
	}
	.section-head h2 {
		font-size: clamp(56px, 7.5vw, 112px);
		margin: 4px 0 18px;
	}
	.section-head p {
		color: var(--ink-2);
		font-size: 18px;
		max-width: 560px;
		margin-inline: auto;
	}

	/* ── Set menu: an insert card, like the one clipped inside a real menu ── */
	.set-menu {
		position: relative;
		max-width: 760px;
		margin: 0 auto 72px;
		padding: 40px 40px 34px;
		text-align: center;
		border: 3px double rgba(240, 138, 128, 0.45);
		background: var(--bg-3);
	}
	.set-note {
		position: absolute;
		top: -16px;
		left: 50%;
		transform: translateX(-50%) rotate(-2deg);
		padding: 0 14px;
		background: var(--bg-2);
		font-size: 19px;
		white-space: nowrap;
	}
	.set-menu h3 {
		font-family: var(--display);
		font-weight: 400;
		font-size: clamp(34px, 3.6vw, 48px);
		line-height: 1.05;
	}
	.set-menu ol {
		list-style: none;
		margin: 16px auto 20px;
		max-width: 520px;
		font-style: italic;
		color: var(--ink-2);
		line-height: 1.75;
	}
	.set-price {
		font-family: var(--display);
		font-size: 30px;
		color: var(--salmon);
	}

	/* ── Category index ───────────────────────────── */
	.cats {
		position: sticky;
		top: 63px;
		z-index: 20;
		margin-bottom: 8px;
		background: var(--bg-2);
		border-block: 3px double var(--line-2);
	}
	.cats-rail {
		display: flex;
		justify-content: center;
		overflow-x: auto;
		scrollbar-width: none;
		--fl: 0px;
		--fr: 0px;
		-webkit-mask: linear-gradient(
			90deg,
			transparent,
			#000 var(--fl),
			#000 calc(100% - var(--fr)),
			transparent
		);
		mask: linear-gradient(
			90deg,
			transparent,
			#000 var(--fl),
			#000 calc(100% - var(--fr)),
			transparent
		);
	}
	.cats-rail.fade-l {
		--fl: 40px;
	}
	.cats-rail.fade-r {
		--fr: 40px;
	}
	.cats-rail::-webkit-scrollbar {
		display: none;
	}
	.cat {
		position: relative;
		flex: none;
		padding: 16px 18px 18px;
		font-size: 19px;
		font-style: italic;
		color: var(--ink-2);
		white-space: nowrap;
		transition: color 0.2s;
	}
	/* small diamond between entries, as on a printed menu */
	.cat + .cat::before {
		content: '◆';
		position: absolute;
		left: -4px;
		top: 50%;
		transform: translateY(-55%);
		font-size: 7px;
		font-style: normal;
		color: var(--mute);
	}
	.cat:hover {
		color: var(--ink);
	}
	.cat.active {
		color: var(--ink);
		font-style: normal;
		font-weight: 500;
	}
	.scribble {
		position: absolute;
		left: 12px;
		right: 12px;
		bottom: 8px;
		width: calc(100% - 24px);
		height: 10px;
		overflow: visible;
		/* "drawn" left to right when the category becomes active */
		opacity: 0;
		clip-path: inset(-4px 100% -4px -4px);
		transition: clip-path 0.45s ease-out;
	}
	.scribble path {
		fill: none;
		stroke: var(--flame);
		stroke-width: 2.4;
		stroke-linecap: round;
		vector-effect: non-scaling-stroke;
	}
	.cat.active .scribble {
		opacity: 1;
		clip-path: inset(-4px -4px -4px -4px);
	}
	.cat:focus-visible {
		outline-offset: -4px;
	}

	/* ── Dishes ───────────────────────────── */
	.menu-panel {
		animation: fade 0.4s ease-out;
	}
	@keyframes fade {
		from {
			opacity: 0;
		}
	}
	.cat-note {
		text-align: center;
		font-style: italic;
		color: var(--ink-2);
		padding: 28px 0 0;
	}
	.dishes {
		display: grid;
		grid-template-columns: 1fr 1fr;
		column-gap: clamp(48px, 6vw, 96px);
		padding-top: 24px;
	}
	.dish {
		position: relative;
		padding: 20px 0;
		break-inside: avoid;
		transition: opacity 0.35s var(--ease);
	}
	.dish-body {
		transition: transform 0.35s var(--ease);
	}
	.thumb {
		display: none;
	}
	/* Hovering a dish quietly dims the rest of the page and nudges the one you're reading */
	@media (hover: hover) and (pointer: fine) {
		.dishes:hover .dish {
			opacity: 0.45;
		}
		.dishes .dish:hover {
			opacity: 1;
		}
		.dish.has-img:hover .dish-body {
			transform: translateX(8px);
		}
		.dish.has-img:hover h3 {
			color: var(--salmon);
		}
		.dish h3 {
			transition: color 0.25s;
		}
	}
	/* Touch screens have no hover, so each dish carries a small print of its photo instead */
	@media (hover: none), (pointer: coarse) {
		.dish.has-img {
			display: grid;
			grid-template-columns: 64px 1fr;
			gap: 16px;
			align-items: start;
		}
		.thumb {
			display: block;
			width: 64px;
			aspect-ratio: 4 / 5;
			object-fit: cover;
			margin-top: 4px;
			border: 3px solid var(--ink);
			transform: rotate(-2deg);
			box-shadow: 0 6px 14px -6px rgba(0, 0, 0, 0.6);
		}
		.dish:nth-child(even) .thumb {
			transform: rotate(1.5deg);
		}
	}
	.dish-line {
		display: flex;
		align-items: baseline;
		gap: 10px;
	}
	.dish h3 {
		font-family: var(--serif);
		font-weight: 500;
		font-size: 22px;
		line-height: 1.25;
	}
	.veg {
		display: inline-grid;
		place-items: center;
		width: 18px;
		height: 18px;
		margin-left: 8px;
		border: 1px solid #8fb57a;
		border-radius: 50%;
		font-size: 12px;
		font-style: italic;
		line-height: 1;
		color: #a9cc93;
		text-decoration: none;
		vertical-align: 3px;
		cursor: help;
	}
	.leader {
		flex: 1;
		min-width: 24px;
		border-bottom: 2px dotted var(--line-2);
		transform: translateY(-5px);
	}
	.price {
		font-size: 19px;
		white-space: nowrap;
		font-variant-numeric: lining-nums tabular-nums;
	}
	.house {
		position: absolute;
		top: 2px;
		right: 0;
		font-size: 16px;
		transform: rotate(-3deg);
	}
	.desc {
		margin-top: 4px;
		max-width: 46ch;
		font-style: italic;
		color: var(--ink-2);
		font-size: 16px;
	}
	.extras {
		display: flex;
		flex-wrap: wrap;
		gap: 4px 18px;
		margin-top: 6px;
		font-size: 14px;
		color: var(--mute);
	}
	.heat {
		display: inline-flex;
		align-items: center;
		gap: 2px;
		color: var(--salmon);
	}
	.heat svg {
		width: 13px;
		height: 13px;
		fill: var(--flame);
	}
	.heat svg:last-of-type {
		margin-right: 6px;
	}
	.side {
		font-style: italic;
	}

	/* ── Cursor-follow preview: a photo print with a pencilled caption ── */
	.cursor-img {
		position: fixed;
		top: 0;
		left: 0;
		z-index: 40;
		pointer-events: none;
		will-change: transform;
	}
	.print {
		width: 260px;
		padding: 8px 8px 0;
		background: var(--ink);
		box-shadow: 0 24px 48px -16px rgba(0, 0, 0, 0.7);
		opacity: 0;
		transform: scale(0.85);
		transition:
			opacity 0.35s var(--ease),
			transform 0.35s var(--ease);
	}
	.cursor-img.show .print {
		opacity: 1;
		transform: scale(1);
	}
	.frame {
		position: relative;
		aspect-ratio: 4 / 5;
		overflow: hidden;
		background: var(--bg);
	}
	.frame img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		animation: develop 0.45s var(--ease);
	}
	@keyframes develop {
		from {
			opacity: 0;
			transform: scale(1.08);
		}
	}
	.print span {
		display: block;
		padding: 5px 2px 7px;
		font-size: 18px;
		line-height: 1.2;
		color: var(--bg);
		text-align: right;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	@media (hover: none), (pointer: coarse) {
		.cursor-img {
			display: none;
		}
	}

	.menu-foot {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 24px;
		margin-top: 48px;
		padding-top: 28px;
		border-top: 1px solid var(--line);
		flex-wrap: wrap;
	}
	.menu-foot p {
		max-width: 560px;
		font-size: 15px;
		font-style: italic;
		color: var(--mute);
	}

	@media (max-width: 1080px) {
		.cats-rail {
			justify-content: flex-start;
		}
		.dishes {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 680px) {
		.cats {
			top: 63px;
			margin-inline: calc(var(--gutter) * -1);
		}
		.cat {
			font-size: 17px;
			padding-inline: 14px;
		}
		.set-menu {
			padding: 36px 20px 28px;
		}
		.dish h3 {
			font-size: 20px;
		}
		.house {
			position: static;
			display: inline-block;
			margin-top: 2px;
		}
	}
</style>
