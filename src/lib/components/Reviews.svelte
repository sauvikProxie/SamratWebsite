<script lang="ts">
	import { reviews, site } from '../data';
	import Arrow from './Arrow.svelte';
	import { useI18n, fmt } from '../i18n';

	const { t } = useI18n();

	const DURATION = 7000;
	let qi = $state(0);
	const pad = (n: number) => String(n).padStart(2, '0');
	const go = (n: number) => (qi = (n + reviews.length) % reviews.length);

	// Auto-advance; restarts whenever the index changes (including manual navigation)
	$effect(() => {
		const i = qi;
		const t = setTimeout(() => go(i + 1), DURATION);
		return () => clearTimeout(t);
	});
</script>

<section class="reviews" id="reviews">
	<div class="container reviews-grid">
		<aside class="reviews-aside">
			<span class="label">{t.reviews.label}</span>
			<div class="rating-big">{site.rating.score}<small> / 5</small></div>
			<div
				class="stars"
				role="img"
				aria-label={fmt(t.reviews.ratingAria, { score: site.rating.score })}
			>
				{#each Array(5) as _, i (i)}
					<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
						<path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7.3L12 17.8 5.7 21.5l1.7-7.3L2 9.5l7.1-.6z" />
					</svg>
				{/each}
			</div>
			<p>{fmt(t.reviews.source, { source: site.rating.source })}</p>
			<ul class="other-ratings">
				{#each site.otherRatings as r (r.label)}<li>
						<span>{r.label}</span><span>{r.score}</span>
					</li>{/each}
			</ul>
			<a href={site.links.googleReviews} class="arrow-link" target="_blank" rel="noopener">
				{t.reviews.readAll}
				<Arrow />
			</a>
		</aside>

		<div>
			<div class="quote-stage" aria-live="polite">
				{#each reviews as r, i (r.who)}
					<figure class="quote" class:active={i === qi} aria-hidden={i !== qi}>
						<blockquote>“{t.reviewTr?.[i]?.quote ?? r.quote}”</blockquote>
						<footer>
							<span class="who">{r.who}</span><span class="label">
								{t.reviewTr?.[i]?.meta ?? r.meta}
							</span>
						</footer>
					</figure>
				{/each}
			</div>
			<div class="quote-controls">
				<button aria-label={t.reviews.prev} onclick={() => go(qi - 1)}>
					<Arrow dir="left" />
				</button>
				<button aria-label={t.reviews.next} onclick={() => go(qi + 1)}><Arrow /></button>
				<div class="quote-progress">
					{#key qi}<i style="animation-duration:{DURATION}ms"></i>{/key}
				</div>
				<span class="quote-count">{pad(qi + 1)} / {pad(reviews.length)}</span>
			</div>
		</div>
	</div>
</section>

<style>
	.reviews {
		padding: clamp(100px, 12vw, 160px) 0;
		background: var(--bg-2);
		border-block: 1px solid var(--line);
	}
	.reviews-grid {
		display: grid;
		grid-template-columns: 280px 1fr;
		gap: clamp(40px, 6vw, 100px);
	}
	.rating-big {
		font-family: var(--display);
		font-weight: 300;
		font-size: 120px;
		line-height: 0.85;
		letter-spacing: -0.03em;
		margin: 20px 0 14px;
	}
	.rating-big small {
		font-size: 0.32em;
		color: var(--mute);
		letter-spacing: 0;
	}
	.stars {
		display: flex;
		gap: 4px;
		color: var(--flame);
		margin-bottom: 12px;
	}
	.reviews-aside p {
		font-size: 14px;
		color: var(--ink-2);
	}
	.other-ratings {
		list-style: none;
		margin-top: 20px;
		max-width: 220px;
		font-size: 14px;
		color: var(--ink-2);
	}
	.other-ratings li {
		display: flex;
		justify-content: space-between;
		padding: 8px 0;
		border-bottom: 1px solid var(--line);
	}
	.other-ratings li span:last-child {
		font-family: var(--mono);
		font-size: 13px;
		color: var(--ink);
	}
	.reviews-aside .arrow-link {
		margin-top: 28px;
	}
	.quote-stage {
		position: relative;
		min-height: 240px;
	}
	.quote {
		position: absolute;
		inset: 0;
		opacity: 0;
		transform: translateY(16px);
		transition:
			opacity 0.7s var(--ease),
			transform 0.7s var(--ease);
		pointer-events: none;
	}
	.quote.active {
		opacity: 1;
		transform: none;
		pointer-events: auto;
		position: relative;
	}
	blockquote {
		font-family: var(--display);
		font-weight: 300;
		font-size: clamp(30px, 3.6vw, 54px);
		line-height: 1.15;
		letter-spacing: -0.01em;
	}
	.quote footer {
		display: flex;
		align-items: center;
		gap: 16px;
		margin-top: 36px;
		font-size: 15px;
	}
	.who {
		color: var(--ink);
	}
	.quote footer .label {
		text-transform: none;
		letter-spacing: 0.01em;
	}
	.quote-controls {
		display: flex;
		align-items: center;
		gap: 20px;
		margin-top: 48px;
		padding-top: 24px;
		border-top: 1px solid var(--line);
	}
	.quote-controls button {
		width: 48px;
		height: 48px;
		border: 1px solid var(--line-2);
		border-radius: 50%;
		display: grid;
		place-items: center;
		transition:
			background 0.3s,
			color 0.3s,
			border-color 0.3s;
	}
	.quote-controls button:hover {
		background: var(--crimson);
		border-color: var(--crimson);
		color: var(--ink);
	}
	.quote-progress {
		flex: 1;
		height: 1px;
		background: var(--line);
		position: relative;
		overflow: hidden;
	}
	.quote-progress i {
		position: absolute;
		inset: 0;
		background: var(--flame);
		transform-origin: left;
		transform: scaleX(0);
		animation: progress linear forwards;
	}
	@keyframes progress {
		to {
			transform: scaleX(1);
		}
	}
	.quote-count {
		font-family: var(--mono);
		font-size: 12px;
		color: var(--mute);
		min-width: 56px;
		text-align: right;
	}

	@media (max-width: 1080px) {
		.reviews-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
