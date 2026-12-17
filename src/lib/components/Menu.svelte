<script lang="ts">
	import { asset } from '$app/paths';
	import { menu, setMenu, site, type Heat } from '../data';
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
	const pad = (n: number) => String(n).padStart(2, '0');

	// Cursor-follow dish preview
	let preview = $state<string | null>(null);
	let el: HTMLDivElement;
	let tx = 0,
		ty = 0;

	$effect(() => {
		let cx = 0,
			cy = 0,
			raf = 0;
		const move = (e: MouseEvent) => {
			tx = e.clientX + 170;
			ty = e.clientY;
		};
		const follow = () => {
			cx += (tx - cx) * 0.14;
			cy += (ty - cy) * 0.14;
			el.style.left = cx + 'px';
			el.style.top = cy + 'px';
			raf = requestAnimationFrame(follow);
		};
		window.addEventListener('mousemove', move, { passive: true });
		raf = requestAnimationFrame(follow);
		return () => {
			window.removeEventListener('mousemove', move);
			cancelAnimationFrame(raf);
		};
	});
</script>

<section class="menu" id="menu">
	<div class="container">
		<div class="section-head">
			<div>
				<span class="label">{t.menuSection.label}</span>
				<h2 class="display reveal" use:reveal>
					{t.menuSection.headingA}<em>{t.menuSection.headingEm}</em>
				</h2>
			</div>
			<p class="reveal" use:reveal>
				{t.menuSection.intro}
			</p>
		</div>

		<aside class="set-menu reveal" use:reveal>
			<div>
				<span class="label">
					{fmt(t.menuSection.setMenuLabel, { serves: t.menuSection.setMenuServes })}
				</span>
				<h3>{t.menuSection.setMenuName}</h3>
			</div>
			<ol>
				{#each t.menuSection.setMenuCourses as c (c)}<li>{c}</li>{/each}
			</ol>
			<span class="price">{setMenu.price}</span>
		</aside>

		<div class="tabs" role="tablist">
			{#each menu as cat (cat.id)}
				<button
					class="tab"
					class:active={active === cat.id}
					role="tab"
					aria-selected={active === cat.id}
					onclick={() => (active = cat.id)}
				>
					{t.menu?.[cat.id]?.label ?? cat.label}<sup>{pad(cat.dishes.length)}</sup>
				</button>
			{/each}
		</div>

		<div class="menu-list">
			{#each menu as cat (cat.id)}
				{#if active === cat.id}
					{@const ctr = t.menu?.[cat.id]}
					<div class="menu-panel" role="tabpanel">
						{#if ctr?.note ?? cat.note}<p class="cat-note label">{ctr?.note ?? cat.note}</p>{/if}
						{#each cat.dishes as d, di (d.name)}
							<article
								class="dish"
								onmouseenter={() =>
									(preview = asset((d.img ?? cat.img).slice(1) as Parameters<typeof asset>[0]))}
								onmouseleave={() => (preview = null)}
							>
								<span class="no">{pad(di + 1)}</span>
								<h3>
									{ctr?.dishes[di]?.name ?? d.name}{#if d.house}<small class="house">
											{t.menuSection.house}
										</small>{/if}{#if d.veg}<small>{t.menuSection.veg}</small>{/if}
								</h3>
								<p>
									{#if d.heat}<span
											class="heat"
											title={fmt(t.menuSection.spice, { level: t.heat[d.heat] })}
										>
											<i style="--lvl:{heatLevel[d.heat]}"></i>{t.heat[d.heat]}
										</span>{/if}{ctr?.dishes[di]?.desc ?? d.desc ?? ''}
								</p>
								<span class="price">
									{d.price}{#if d.sidePrice}<small>
											{fmt(t.menuSection.side, { price: d.sidePrice })}
										</small>{/if}
								</span>
							</article>
						{/each}
					</div>
				{/if}
			{/each}
		</div>

		<div class="menu-foot">
			<span class="label">
				{t.menuSection.foot}
			</span>
			<a href={site.links.orderOnline} class="arrow-link" target="_blank" rel="noopener">
				{t.menuSection.order}
				<Arrow />
			</a>
		</div>
	</div>
</section>

<div class="cursor-img" class:show={preview} aria-hidden="true" bind:this={el}>
	{#if preview}<img src={preview} alt="" />{/if}
</div>

<style>
	.menu {
		padding: clamp(80px, 10vw, 140px) 0;
		background: var(--bg-2);
		border-block: 1px solid var(--line);
	}
	.section-head {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		gap: 32px;
		margin-bottom: 56px;
	}
	.section-head h2 {
		font-size: clamp(56px, 8vw, 128px);
	}
	.section-head p {
		max-width: 360px;
		color: var(--ink-2);
		font-size: 15px;
	}

	.set-menu {
		display: grid;
		grid-template-columns: 1fr 2fr auto;
		gap: 32px;
		align-items: center;
		padding: 28px 32px;
		margin-bottom: 48px;
		border: 1px solid rgba(196, 52, 63, 0.45);
		background: linear-gradient(100deg, rgba(144, 40, 40, 0.28), transparent 70%);
	}
	.set-menu h3 {
		font-family: var(--display);
		font-weight: 400;
		font-size: clamp(32px, 3.2vw, 44px);
		line-height: 1.05;
		margin-top: 6px;
	}
	.set-menu ol {
		list-style: none;
		display: flex;
		flex-wrap: wrap;
		gap: 6px 18px;
		font-size: 14px;
		color: var(--ink-2);
	}
	.set-menu li::before {
		content: '·';
		color: var(--salmon);
		margin-right: 8px;
	}
	.set-menu .price {
		font-size: 22px;
		color: var(--ink);
	}
	.cat-note {
		padding: 18px 0 6px;
		text-transform: none;
		letter-spacing: 0.01em;
		color: var(--ink-2);
	}
	.heat {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		margin-right: 12px;
		font-family: var(--mono);
		font-size: 11px;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--salmon);
	}
	.heat i {
		/* five-pip chilli meter, filled to --lvl */
		width: 34px;
		height: 6px;
		background:
			linear-gradient(90deg, var(--flame) calc(var(--lvl) * 20%), transparent 0),
			repeating-linear-gradient(90deg, var(--line-2) 0 6px, transparent 6px 7px);
		-webkit-mask: repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 7px);
		mask: repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 7px);
	}
	.price small {
		display: block;
		font-size: 11px;
		color: var(--mute);
		margin-top: 2px;
	}
	.dish h3 small.house {
		color: var(--ink);
		background: var(--crimson);
		padding: 2px 6px;
		border-radius: 2px;
	}
	.tabs {
		display: flex;
		gap: 4px;
		border-bottom: 1px solid var(--line);
		margin-bottom: 8px;
		overflow-x: auto;
		scrollbar-width: none;
	}
	.tabs::-webkit-scrollbar {
		display: none;
	}
	.tab {
		position: relative;
		padding: 14px 18px 16px;
		font-size: 14px;
		color: var(--mute);
		white-space: nowrap;
		transition: color 0.25s;
	}
	.tab sup {
		font-family: var(--mono);
		font-size: 10px;
		margin-left: 4px;
	}
	.tab::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: -1px;
		height: 2px;
		background: var(--crimson);
		transform: scaleX(0);
		transition: transform 0.45s var(--ease);
	}
	.tab:hover {
		color: var(--ink-2);
	}
	.tab.active {
		color: var(--ink);
	}
	.tab.active sup {
		color: var(--salmon);
	}
	.tab.active::after {
		transform: scaleX(1);
	}

	.menu-panel {
		animation: fadeUp 0.6s var(--ease);
	}
	@keyframes fadeUp {
		from {
			opacity: 0;
			transform: translateY(12px);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}
	.dish {
		display: grid;
		grid-template-columns: 64px 1.1fr 1.4fr 120px;
		gap: 24px;
		align-items: baseline;
		padding: 28px 0;
		border-bottom: 1px solid var(--line);
		transition:
			padding 0.45s var(--ease),
			color 0.3s;
	}
	.no {
		font-family: var(--mono);
		font-size: 12px;
		color: var(--mute);
	}
	.dish h3 {
		font-family: var(--display);
		font-weight: 400;
		font-size: clamp(28px, 2.8vw, 40px);
		line-height: 1.05;
		letter-spacing: -0.01em;
	}
	.dish h3 small {
		font-family: var(--mono);
		font-size: 11px;
		letter-spacing: 0.06em;
		color: var(--salmon);
		margin-left: 10px;
		vertical-align: middle;
		text-transform: uppercase;
	}
	.dish p {
		font-size: 15px;
		color: var(--ink-2);
		max-width: 440px;
	}
	.price {
		font-family: var(--mono);
		font-size: 14px;
		text-align: right;
	}
	.menu-list:hover .dish,
	.menu-list:hover .dish p {
		color: var(--mute);
	}
	.menu-list .dish:hover {
		color: var(--ink);
		padding-left: 12px;
		box-shadow: inset 2px 0 0 var(--crimson);
	}
	.menu-list .dish:hover p {
		color: var(--ink-2);
	}
	.menu-list .dish:hover .no {
		color: var(--salmon);
	}
	.menu-foot {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 24px;
		margin-top: 40px;
		flex-wrap: wrap;
	}
	.menu-foot .label {
		max-width: 520px;
		line-height: 1.7;
		text-transform: none;
		letter-spacing: 0.01em;
	}

	.cursor-img {
		position: fixed;
		top: 0;
		left: 0;
		z-index: 40;
		pointer-events: none;
		width: 280px;
		height: 340px;
		overflow: hidden;
		border-radius: 2px;
		opacity: 0;
		transform: translate(-50%, -50%) scale(0.85);
		transition:
			opacity 0.35s var(--ease),
			transform 0.35s var(--ease);
	}
	.cursor-img.show {
		opacity: 1;
		transform: translate(-50%, -50%) scale(1);
	}
	.cursor-img img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	@media (max-width: 1080px) {
		.dish {
			grid-template-columns: 40px 1fr 90px;
		}
		.dish p {
			grid-column: 2 / 3;
			grid-row: 2;
		}
		.cursor-img {
			display: none;
		}
	}
	@media (max-width: 680px) {
		.set-menu {
			grid-template-columns: 1fr auto;
			padding: 22px;
			gap: 16px;
		}
		.set-menu ol {
			grid-column: 1 / -1;
			grid-row: 2;
		}
		.section-head {
			flex-direction: column;
			align-items: flex-start;
		}
		.dish {
			grid-template-columns: 1fr auto;
			gap: 8px 16px;
			padding: 22px 0;
		}
		.no {
			display: none;
		}
		.dish p {
			grid-column: 1 / -1;
			grid-row: auto;
		}
		.price {
			grid-column: 2;
			grid-row: 1;
		}
	}
</style>
