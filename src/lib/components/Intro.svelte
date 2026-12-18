<script lang="ts">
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
			{t.intro.b}
			<span class="muted">{t.intro.muted}</span>
			{t.intro.c}
		</p>
		<span></span>
		<p class="hand ps reveal" use:reveal>{t.intro.ps}</p>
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
		font-family: var(--serif);
		font-size: clamp(30px, 3.7vw, 56px);
		line-height: 1.2;
		letter-spacing: -0.015em;
		max-width: 19em;
	}
	.intro-text::first-letter {
		font-family: var(--display);
		color: var(--salmon);
	}
	.muted {
		font-style: italic;
		color: var(--mute);
	}
	.ps {
		margin-top: -8px;
		font-size: clamp(20px, 1.8vw, 26px);
		transform: rotate(-1.5deg);
		transform-origin: left;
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
		font-size: 17px;
		color: var(--ink-2);
		max-width: 300px;
	}
	.intro-foot b {
		display: block;
		font-family: var(--display);
		font-weight: 400;
		font-size: 26px;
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
