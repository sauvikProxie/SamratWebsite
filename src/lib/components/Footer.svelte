<script lang="ts">
	import { asset } from '$app/paths';
	import { site } from '../data';
	import { useI18n } from '../i18n';

	const { t } = useI18n();
</script>

<footer class="footer">
	<div class="container">
		<div class="footer-cta">
			<h2 class="display">
				{t.footer.headingA}<br />{t.footer.headingB}<em>{t.footer.headingEm}</em>{t.footer.headingC}
			</h2>
			<div class="ctas">
				<a href="#reserve" class="btn btn-solid">{t.footer.reserve}</a>
				<a href={site.links.orderOnline} class="btn" target="_blank" rel="noopener">
					{t.footer.order}
				</a>
			</div>
		</div>

		<div class="footer-cols">
			<div class="footer-brand">
				<img src={asset('images/logo.png')} alt={t.footer.logoAlt} />
				<p>
					{site.fullName} — {t.footer.brand}
				</p>
			</div>
			<div>
				<span class="label">{t.footer.visit}</span>
				<ul>
					<li>{site.address.street}</li>
					<li>{site.address.city}</li>
					<li><a href={site.phone.href}>{site.phone.display}</a></li>
					<li><a href="mailto:{site.email}">{site.email}</a></li>
				</ul>
			</div>
			<div>
				<span class="label">{t.footer.explore}</span>
				<ul>
					<li><a href="#menu">{t.nav.menu}</a></li>
					<li><a href="#story">{t.nav.about}</a></li>
					<li><a href="#reviews">{t.nav.reviews}</a></li>
					<li><a href="#faq">{t.footer.faq}</a></li>
					<li>
						<a href={site.links.orderOnline} target="_blank" rel="noopener">
							{t.footer.orderOnline}
						</a>
					</li>
				</ul>
			</div>
			<div>
				<span class="label">{t.footer.follow}</span>
				<ul>
					{#each site.social as l (l.label)}
						<li><a href={l.href} target="_blank" rel="noopener">{l.label}</a></li>
					{/each}
					<li><a href={site.links.maps} target="_blank" rel="noopener">Google Maps</a></li>
				</ul>
			</div>
		</div>

		<div class="footer-bottom">
			<span class="label">© {new Date().getFullYear()} {site.fullName}</span>
			<span class="label listings">
				{#each site.listings as l, i (l.label)}{#if i}&nbsp;·&nbsp;{/if}<a
						href={l.href}
						target="_blank"
						rel="noopener"
					>
						{l.label}
					</a>{/each}
			</span>
		</div>
	</div>
</footer>

<style>
	.footer {
		border-top: 1px solid var(--line);
		padding-top: clamp(80px, 10vw, 140px);
		overflow: hidden;
		background:
			radial-gradient(80% 60% at 100% 0%, rgba(144, 40, 40, 0.22), transparent 70%), var(--bg);
	}
	.footer-cta {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		gap: 40px;
		flex-wrap: wrap;
	}
	h2 {
		font-size: clamp(56px, 9vw, 150px);
	}
	h2 em {
		color: var(--flame);
	}
	.ctas {
		display: flex;
		gap: 12px;
		flex-wrap: wrap;
	}
	.footer-cols {
		display: grid;
		grid-template-columns: 2fr repeat(3, 1fr);
		gap: 40px;
		margin-top: clamp(64px, 8vw, 120px);
		padding: 40px 0;
		border-top: 1px solid var(--line);
	}
	.footer-cols .label {
		display: block;
		margin-bottom: 14px;
	}
	ul {
		list-style: none;
		display: grid;
		gap: 8px;
		font-size: 15px;
		color: var(--ink-2);
	}
	ul a:hover {
		color: var(--salmon);
	}
	.footer-brand {
		display: flex;
		gap: 16px;
		align-items: flex-start;
	}
	.footer-brand img {
		width: 52px;
		height: 52px;
		border-radius: 50%;
		object-fit: cover;
		object-position: top;
		background: var(--ink);
		box-shadow: 0 0 0 2px var(--crimson);
	}
	.footer-brand p {
		font-size: 14px;
		color: var(--ink-2);
		max-width: 280px;
	}
	.listings a:hover {
		color: var(--salmon);
	}
	.footer-bottom {
		display: flex;
		justify-content: space-between;
		gap: 20px;
		padding: 22px 0 28px;
		border-top: 1px solid var(--line);
		flex-wrap: wrap;
	}

	@media (max-width: 1080px) {
		.footer-cols {
			grid-template-columns: 1fr 1fr;
		}
		.footer-brand {
			grid-column: 1 / -1;
		}
	}
</style>
