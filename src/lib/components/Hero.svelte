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
		<img src={asset('images/feast-hands.jpg')} alt={t.hero.imageAlt} />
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
	.hero-media {
		position: absolute;
		inset: 0;
	}
	.hero-media img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 50% 40%;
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
		font-size: 14px;
		color: var(--ink-2);
	}
	.hero-meta .label {
		display: block;
		margin-bottom: 4px;
		color: var(--ink-2);
		opacity: 0.7;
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
		font-weight: 300;
		font-size: clamp(96px, 28vw, 520px);
		line-height: 0.78;
		letter-spacing: -0.035em;
		margin-left: -0.04em;
		overflow: hidden;
		padding-bottom: 0.06em;
	}
	.hero-title span {
		display: inline-block;
		transform: translateY(100%);
		animation: rise 1.4s 0.25s var(--ease) forwards;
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
		font-family: var(--display);
		font-size: clamp(22px, 2.2vw, 32px);
		font-weight: 300;
		line-height: 1.2;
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
