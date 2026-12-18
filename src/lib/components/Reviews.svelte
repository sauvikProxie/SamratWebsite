<script lang="ts">
	import { reviews, site } from '../data';
	import Arrow from './Arrow.svelte';
	import { useI18n, fmt } from '../i18n';

	const { t } = useI18n();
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

		<div class="quotes">
			{#each reviews as r, i (r.who)}
				<figure class="quote" class:lead={i === 0}>
					<blockquote>{t.reviewTr?.[i]?.quote ?? r.quote}</blockquote>
					<figcaption>
						<span class="hand who">{r.who}</span>
						<span class="meta">{t.reviewTr?.[i]?.meta ?? r.meta}</span>
					</figcaption>
				</figure>
			{/each}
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
		font-weight: 400;
		font-size: 110px;
		line-height: 1;
		letter-spacing: -0.03em;
		margin: 12px 0 28px;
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
	.quotes {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 48px clamp(32px, 4vw, 64px);
	}
	.quote {
		position: relative;
		padding-top: 20px;
		border-top: 1px solid var(--line);
	}
	.quote::before {
		content: '“';
		position: absolute;
		top: 2px;
		left: -4px;
		font-family: var(--display);
		font-size: 72px;
		line-height: 1;
		color: var(--crimson);
		opacity: 0.55;
	}
	blockquote {
		position: relative;
		font-size: 19px;
		line-height: 1.5;
		color: var(--ink);
		padding-top: 22px;
	}
	.quote.lead {
		grid-column: 1 / -1;
		border-top: 0;
		padding-top: 0;
	}
	.quote.lead::before {
		top: -30px;
		font-size: 130px;
	}
	.quote.lead blockquote {
		font-size: clamp(28px, 3vw, 42px);
		line-height: 1.22;
		letter-spacing: -0.01em;
		padding-top: 28px;
	}
	figcaption {
		display: flex;
		align-items: baseline;
		flex-wrap: wrap;
		gap: 4px 12px;
		margin-top: 14px;
	}
	.who {
		font-size: 20px;
	}
	.meta {
		font-size: 14px;
		font-style: italic;
		color: var(--mute);
	}

	@media (max-width: 1080px) {
		.reviews-grid {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 680px) {
		.quotes {
			grid-template-columns: 1fr;
		}
	}
</style>
