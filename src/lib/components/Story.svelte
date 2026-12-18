<script lang="ts">
	import { asset } from '$app/paths';
	import { reveal } from '../reveal';
	import { useI18n } from '../i18n';

	const { t } = useI18n();
	const chapters = t.story.chapters;
</script>

<section class="story container" id="story">
	<div class="story-grid">
		<div class="story-media reveal" use:reveal>
			<figure>
				<div class="frame">
					<img
						src={asset('images/kitchen-tikka-skewers.webp')}
						alt={t.story.imageAlt}
						loading="lazy"
					/>
				</div>
				<figcaption>
					<span class="label">{t.story.caption}</span><span class="label">
						Bethaniendwarsstraat 17
					</span>
				</figcaption>
			</figure>
		</div>
		<div class="story-copy">
			<span class="label">{t.story.label}</span>
			<h2 class="display reveal" use:reveal>
				{t.story.headingA}<em>{t.story.headingEm}</em>{t.story.headingB}
			</h2>

			{#each chapters as c (c.title)}
				<div class="chapter reveal" use:reveal>
					<span class="label">{c.when}</span>
					<div>
						<h3>{c.title}</h3>
						<p>{c.body}</p>
					</div>
				</div>
			{/each}

			<div class="signature reveal" use:reveal>
				<img src={asset('images/logo.png')} alt="" />
				<p>{t.story.quote}<span>Samrat Indian Restaurant</span></p>
			</div>
		</div>
	</div>
</section>

<style>
	.story {
		padding-block: clamp(100px, 12vw, 180px);
	}
	.story-grid {
		display: grid;
		grid-template-columns: 5fr 6fr;
		gap: clamp(40px, 7vw, 120px);
		align-items: start;
	}
	.story-media {
		position: sticky;
		top: 96px;
	}
	.frame {
		aspect-ratio: 4/5;
		overflow: hidden;
	}
	.frame img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	figcaption {
		display: flex;
		justify-content: space-between;
		margin-top: 14px;
	}
	h2 {
		font-size: clamp(48px, 6vw, 96px);
		margin: 18px 0 48px;
	}
	.chapter {
		display: grid;
		grid-template-columns: 80px 1fr;
		gap: 20px;
		padding: 36px 0;
		border-top: 1px solid var(--line);
	}
	.chapter:last-of-type {
		border-bottom: 1px solid var(--line);
	}
	.chapter > .label {
		color: var(--salmon);
	}
	.chapter h3 {
		font-family: var(--display);
		font-weight: 400;
		font-size: 32px;
		line-height: 1.1;
		margin-bottom: 12px;
	}
	.chapter p {
		color: var(--ink-2);
		font-size: 16px;
		max-width: 520px;
	}
	.signature {
		margin-top: 48px;
		display: flex;
		align-items: center;
		gap: 20px;
	}
	.signature img {
		width: 56px;
		height: 56px;
		border-radius: 50%;
		object-fit: cover;
		object-position: top;
		background: var(--ink);
		box-shadow: 0 0 0 2px var(--crimson);
	}
	.signature p {
		font-family: var(--display);
		font-style: italic;
		font-size: 22px;
		line-height: 1.2;
	}
	.signature span {
		display: block;
		font-family: var(--sans);
		font-style: normal;
		font-size: 13px;
		color: var(--mute);
		margin-top: 4px;
	}

	@media (max-width: 1080px) {
		.story-grid {
			grid-template-columns: 1fr;
		}
		.story-media {
			position: relative;
			top: 0;
		}
	}
</style>
