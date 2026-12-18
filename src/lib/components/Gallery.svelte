<script lang="ts">
	import { asset } from '$app/paths';
	import { reveal } from '../reveal';
	import { useI18n } from '../i18n';

	const { t } = useI18n();
	const base = [
		{ cls: 'g1', src: asset('images/gallery-table-for-two.webp'), pos: '50% 60%' },
		{ cls: 'g2', src: asset('images/gallery-tandoor.webp'), pos: '55% 70%' },
		{ cls: 'g3', src: asset('images/gallery-marinade.webp'), pos: '50% 45%' },
		{ cls: 'g4', src: asset('images/gallery-bar.webp'), pos: '50% 55%' }
	];
	const items = base.map((b, i) => ({ ...b, ...t.gallery.items[i] }));
</script>

<section class="gallery container" aria-label={t.gallery.aria}>
	<div class="gallery-grid">
		{#each items as g (g.src)}
			<figure class="{g.cls} reveal" use:reveal>
				<img src={g.src} alt={g.alt} loading="lazy" style:object-position={g.pos} />
				<figcaption class="label">{g.cap}</figcaption>
			</figure>
		{/each}
	</div>
</section>

<style>
	.gallery {
		padding-bottom: clamp(100px, 12vw, 180px);
	}
	.gallery-grid {
		display: grid;
		grid-template-columns: repeat(12, 1fr);
		gap: 16px;
	}
	figure {
		overflow: hidden;
		position: relative;
	}
	figure::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(180deg, transparent 55%, rgba(var(--bg-rgb), 0.7));
		pointer-events: none;
	}
	img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 1.4s var(--ease);
	}
	figure:hover img {
		transform: scale(1.04);
	}
	figcaption {
		z-index: 1;
		position: absolute;
		left: 16px;
		bottom: 12px;
		font-family: var(--hand);
		font-style: normal;
		font-size: 20px;
		color: var(--ink);
	}
	.g1 {
		grid-column: 1 / 8;
		aspect-ratio: 16/11;
	}
	.g2 {
		grid-column: 8 / 13;
	}
	.g3 {
		grid-column: 1 / 5;
		aspect-ratio: 4/5;
	}
	.g4 {
		grid-column: 5 / 13;
	}

	@media (max-width: 680px) {
		.gallery-grid {
			grid-template-columns: 1fr 1fr;
			gap: 10px;
		}
		.g1,
		.g4 {
			grid-column: 1 / -1;
			aspect-ratio: 16/11;
		}
		.g2,
		.g3 {
			grid-column: auto;
			aspect-ratio: 3/4;
		}
	}
</style>
