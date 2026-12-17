<script lang="ts">
	import { site } from '../data';
	import { reveal } from '../reveal';
	import Arrow from './Arrow.svelte';
	import { useI18n, fmt } from '../i18n';

	const { t } = useI18n();
	const faqs = t.faq.items;
</script>

<section class="faq container" id="faq">
	<div class="faq-grid">
		<div class="faq-aside">
			<span class="label">{t.faq.label}</span>
			<h2 class="display reveal" use:reveal>{t.faq.headingA}<em>{t.faq.headingEm}</em></h2>
			<p>
				{t.faq.aside}
			</p>
			<a href={site.phone.href} class="arrow-link">
				{fmt(t.faq.call, { phone: site.phone.display })}
				<Arrow />
			</a>
		</div>
		<div>
			{#each faqs as f, i (f.q)}
				<details>
					<summary>
						<span class="label">{String(i + 1).padStart(2, '0')}</span>{f.q}<span class="plus"
						></span>
					</summary>
					<p class="answer">{f.a}</p>
				</details>
			{/each}
		</div>
	</div>
</section>

<style>
	.faq {
		padding-bottom: clamp(100px, 12vw, 180px);
	}
	.faq-grid {
		display: grid;
		grid-template-columns: 1fr 1.6fr;
		gap: clamp(40px, 6vw, 100px);
		padding-top: clamp(80px, 9vw, 120px);
		border-top: 1px solid var(--line);
	}
	h2 {
		font-size: clamp(48px, 6vw, 88px);
		margin: 18px 0 24px;
	}
	.faq-aside p {
		color: var(--ink-2);
		font-size: 15px;
		max-width: 340px;
		margin-bottom: 28px;
	}
	details {
		border-bottom: 1px solid var(--line);
	}
	details:first-child {
		border-top: 1px solid var(--line);
	}
	summary {
		list-style: none;
		cursor: pointer;
		display: grid;
		grid-template-columns: 48px 1fr 24px;
		gap: 12px;
		align-items: center;
		padding: 26px 0;
		font-family: var(--display);
		font-weight: 400;
		font-size: clamp(22px, 2vw, 28px);
		line-height: 1.2;
		transition: color 0.25s;
	}
	summary:hover {
		color: var(--salmon);
	}
	summary::-webkit-details-marker {
		display: none;
	}
	summary .label {
		font-size: 11px;
	}
	details[open] summary .label {
		color: var(--salmon);
	}
	.plus {
		position: relative;
		width: 14px;
		height: 14px;
		justify-self: end;
	}
	.plus::before,
	.plus::after {
		content: '';
		position: absolute;
		left: 0;
		top: 50%;
		width: 14px;
		height: 1px;
		background: currentColor;
		transition: transform 0.35s var(--ease);
	}
	.plus::after {
		transform: rotate(90deg);
	}
	details[open] .plus::after {
		transform: rotate(0);
	}
	.answer {
		padding: 0 36px 28px 60px;
		color: var(--ink-2);
		font-size: 16px;
		max-width: 640px;
	}

	@media (max-width: 1080px) {
		.faq-grid {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 680px) {
		summary {
			grid-template-columns: 1fr 24px;
		}
		summary .label {
			display: none;
		}
		.answer {
			padding: 0 24px 24px 0;
		}
	}
</style>
