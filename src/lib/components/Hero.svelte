<script lang="ts">
	import { asset } from '$app/paths';
	import { site } from '../data';
	import { openStatus } from '../hours';
	import { useI18n, fmt } from '../i18n';

	const { t, home } = useI18n();

	// Computed in the browser so the prerendered page never shows a stale status.
	let status = $state<{ open: boolean; text: string } | null>(null);
	$effect(() => {
		status = openStatus(t);
	});
</script>

<section class="hero">
	<div class="hero-media">
		<picture>
			<source
				media="(max-width: 680px) and (orientation: portrait)"
				srcset={asset('images/hero-table-portrait.webp')}
			/>
			<img
				src={asset('images/hero-table-2400.webp')}
				srcset="{asset('images/hero-table-1280.webp')} 1280w, {asset(
					'images/hero-table-2400.webp'
				)} 2400w"
				sizes="100vw"
				alt={t.hero.imageAlt}
				fetchpriority="high"
			/>
		</picture>
	</div>
	<div class="hero-content">
		<div class="hero-tagline">
			<p>
				{t.hero.taglineA}<em>{t.hero.taglineEm}</em>{t.hero.taglineB}
			</p>
			<div class="hero-ctas">
				<a href="#reserve" class="btn btn-solid">{t.hero.ctaReserve}</a>
				<a href="#menu" class="btn">{t.hero.ctaMenu}</a>
			</div>
		</div>
		<h1 class="hero-title"><span>{site.name}</span></h1>
		<div class="hero-meta">
			<div>
				<span class="label">{t.hero.today}</span>
				<strong>
					<i class="status-dot" class:closed={status && !status.open}></i>{status?.text ??
						t.hoursSummary}
				</strong>
			</div>
			<div>
				<span class="label">{t.hero.address}</span><strong>{t.hero.addressValue}</strong>
			</div>
			<div>
				<span class="label">{t.hero.rated}</span><strong>
					{fmt(t.hero.ratedValue, { score: site.rating.score, source: site.rating.source })}
				</strong>
			</div>
			<div>
				<span class="label">{t.hero.order}</span><strong>
					<a href={site.links.orderOnline} target="_blank" rel="noopener">
						{t.hero.orderValue}
					</a>
				</strong>
			</div>
		</div>
	</div>
</section>

<style>
	.hero {
		position: relative;
		height: 100svh;
		min-height: 640px;
		overflow: hidden;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
	}
	.hero-media,
	.hero-media picture {
		position: absolute;
		inset: 0;
	}
	@media (max-width: 680px) and (orientation: portrait) {
		.hero-media img {
			object-position: 50% 35%;
		}
	}
	.hero-media img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		/* keep the plate and karahi clear of the title band at the bottom */
		object-position: 50% 62%;
		transform: scale(1.08);
		animation: heroZoom 2.4s var(--ease) forwards;
	}
	@keyframes heroZoom {
		to {
			transform: scale(1);
		}
	}
	.hero-media::after {
		content: '';
		position: absolute;
		inset: 0;
		background:
			radial-gradient(120% 80% at 80% 100%, rgba(144, 40, 40, 0.35), transparent 60%),
			linear-gradient(
				180deg,
				rgba(var(--bg-rgb), 0.55) 0%,
				rgba(var(--bg-rgb), 0.05) 30%,
				rgba(var(--bg-rgb), 0.25) 55%,
				rgba(var(--bg-rgb), 0.92) 100%
			);
	}
	.hero-content {
		position: relative;
		z-index: 2;
		padding: 0 var(--gutter) 28px;
	}
	.hero-meta {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 24px;
		padding: 18px 0;
		border-top: 1px solid var(--line-2);
		font-size: 16px;
		color: var(--ink-2);
	}
	.hero-meta .label {
		display: block;
		margin-bottom: 2px;
		font-size: 15px;
	}
	.hero-meta strong {
		font-weight: 400;
		color: var(--ink);
	}
	.status-dot {
		display: inline-block;
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: #7fbf7f;
		margin-right: 8px;
		vertical-align: 1px;
	}
	.status-dot.closed {
		background: var(--flame);
	}
	.hero-title {
		font-family: var(--display);
		font-weight: 400;
		font-size: clamp(88px, 21vw, 380px);
		line-height: 0.86;
		letter-spacing: -0.02em;
		margin-left: -0.03em;
		overflow: hidden;
		padding-bottom: 0.06em;
	}
	.hero-title span {
		display: inline-block;
		transform: translateY(100%);
		animation: rise 1.1s 0.2s var(--ease) forwards;
	}
	@keyframes rise {
		to {
			transform: none;
		}
	}
	.hero-tagline {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		gap: 32px;
		margin-bottom: 28px;
	}
	.hero-tagline p {
		font-family: var(--serif);
		font-size: clamp(22px, 2.1vw, 30px);
		line-height: 1.25;
		max-width: 520px;
	}
	.hero-tagline em {
		font-style: italic;
		color: var(--salmon);
	}
	.hero-ctas {
		display: flex;
		gap: 12px;
		flex-shrink: 0;
	}

	@media (max-width: 1080px) {
		.hero-meta {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (max-width: 680px) {
		.hero-tagline {
			flex-direction: column;
			align-items: flex-start;
		}
		.hero-meta {
			gap: 16px;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.hero-title span,
		.hero-media img {
			transform: none;
		}
	}
</style>
