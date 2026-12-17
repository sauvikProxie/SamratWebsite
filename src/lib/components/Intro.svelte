<script lang="ts">
	import { asset } from '$app/paths';
	import { reveal } from '../reveal';
	import { useI18n } from '../i18n';

	const { t } = useI18n();
	const points = t.intro.points;
</script>

<section class="intro container">
	<div class="intro-grid">
		<span class="label reveal" use:reveal>{t.intro.label}</span>
		<p class="intro-text reveal" use:reveal>
			{t.intro.a}
			<span class="pill-img" style="background-image:url({asset('images/samosa.jpg')})"></span>
			{t.intro.b}
			<span class="pill-img" style="background-image:url({asset('images/tandoor-bread.jpg')})"
			></span>
			<span class="muted">{t.intro.muted}</span>
			<span class="pill-img" style="background-image:url({asset('images/spice-market.jpg')})"
			></span>
			{t.intro.c}
		</p>
	</div>
	<div class="intro-foot">
		<span></span>
		{#each points as p (p.title)}
			<div class="reveal" use:reveal><b>{p.title}</b>{p.body}</div>
		{/each}
	</div>
</section>

<style>
	.intro {
		padding-block: clamp(100px, 14vw, 200px) clamp(80px, 10vw, 140px);
	}
	.intro-grid {
		display: grid;
		grid-template-columns: 200px 1fr;
		gap: 40px;
	}
	.intro-text {
		font-family: var(--display);
		font-weight: 300;
		font-size: clamp(34px, 4.6vw, 72px);
		line-height: 1.08;
		letter-spacing: -0.015em;
		max-width: 18em;
	}
	.muted {
		color: var(--mute);
	}
	.pill-img {
		display: inline-block;
		width: 1.7em;
		height: 0.82em;
		border-radius: 999px;
		vertical-align: -0.04em;
		background-size: cover;
		background-position: center;
		margin: 0 0.06em;
		box-shadow: 0 0 0 1px rgba(196, 52, 63, 0.5);
	}
	.intro-foot {
		display: grid;
		grid-template-columns: 200px repeat(3, 1fr);
		gap: 40px;
		margin-top: clamp(64px, 8vw, 110px);
		padding-top: 28px;
		border-top: 1px solid var(--line);
	}
	.intro-foot div {
		font-size: 15px;
		color: var(--ink-2);
		max-width: 300px;
	}
	.intro-foot b {
		display: block;
		font-family: var(--display);
		font-weight: 400;
		font-size: 28px;
		color: var(--ink);
		margin-bottom: 6px;
		line-height: 1.1;
	}

	@media (max-width: 1080px) {
		.intro-grid,
		.intro-foot {
			grid-template-columns: 1fr;
		}
		.intro-foot {
			gap: 28px;
		}
	}
</style>
