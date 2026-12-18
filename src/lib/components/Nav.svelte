<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { site } from '../data';
	import { useI18n } from '../i18n';

	const { t, lang, home, other } = useI18n();
	const navLinks = [
		{ href: '#menu', label: t.nav.menu },
		{ href: '#story', label: t.nav.about },
		{ href: '#reviews', label: t.nav.reviews },
		{ href: '#visit', label: t.nav.visit }
	];

	let scrollY = $state(0);
	let open = $state(false);

	$effect(() => {
		document.body.classList.toggle('menu-open', open);
	});
</script>

<svelte:window bind:scrollY />

<header class="nav" class:scrolled={scrollY > 40}>
	<nav class="nav-links" aria-label={t.nav.primary}>
		{#each navLinks as l (l.href)}<a href={l.href}>{l.label}</a>{/each}
	</nav>
	<a href="#top" class="wordmark" aria-label={t.nav.homeAria}>
		<img src={asset('images/logo.png')} alt="" width="36" height="36" />
		<span>{site.name}</span>
	</a>
	<div class="nav-right">
		<span class="lang" aria-label={t.nav.langAria}>
			{#if lang === 'en'}<b>EN</b>{:else}<a href={resolve('/')} hreflang="en">EN</a>{/if}
			/
			{#if lang === 'nl'}<b>NL</b>{:else}<a href={resolve('/nl')} hreflang="nl">NL</a>{/if}
		</span>
		<a href="#reserve" class="btn">{t.nav.reserve}</a>
		<button
			class="menu-toggle"
			class:open
			aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
			aria-expanded={open}
			onclick={() => (open = !open)}
		>
			<span></span>
		</button>
	</div>
</header>

<div class="mobile-menu" class:open aria-hidden={!open} inert={!open}>
	{#each [...navLinks, { href: '#reserve', label: t.nav.reserveShort }] as l (l.href)}
		<a href={l.href} onclick={() => (open = false)}>{l.label}</a>
	{/each}
	<span class="label">{site.address.street}, Amsterdam · {site.phone.display}</span>
	<span class="label lang-m">
		<a href={other.href} hreflang={other.lang}>{other.lang.toUpperCase()}</a>
	</span>
</div>

<style>
	.nav {
		position: fixed;
		inset: 0 0 auto;
		z-index: 50;
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		height: 76px;
		padding-inline: var(--gutter);
		transition:
			background 0.4s var(--ease),
			border-color 0.4s,
			height 0.4s var(--ease);
		border-bottom: 1px solid transparent;
		font-family: var(--nav);
		font-weight: 600;
	}
	.nav.scrolled {
		background: rgba(var(--bg-rgb), 0.82);
		backdrop-filter: blur(14px);
		-webkit-backdrop-filter: blur(14px);
		border-color: var(--line);
		height: 64px;
	}
	.nav-links {
		display: flex;
		gap: 30px;
		font-size: 16px;
		letter-spacing: 0.02em;
		color: var(--ink-2);
	}
	.nav-links a {
		transition: color 0.25s;
	}
	.nav-links a:hover {
		color: var(--ink);
	}
	.wordmark {
		display: flex;
		align-items: center;
		gap: 10px;
		font-family: var(--display);
		font-size: 30px;
		font-weight: 400;
		letter-spacing: 0.02em;
		line-height: 1;
	}
	.wordmark img {
		width: 36px;
		height: 36px;
		border-radius: 50%;
		object-fit: cover;
		object-position: top;
		background: var(--ink);
		box-shadow: 0 0 0 1px var(--crimson);
	}
	.nav-right {
		display: flex;
		justify-content: flex-end;
		align-items: center;
		gap: 24px;
	}
	.lang {
		font-size: 15px;
		color: var(--mute);
	}
	.lang a:hover {
		color: var(--ink);
	}
	.mobile-menu .lang-m a {
		font-size: 18px;
		color: var(--salmon);
	}
	.lang b {
		color: var(--ink);
		font-weight: 500;
	}
	.nav .btn {
		height: 40px;
		padding: 0 18px;
	}
	.menu-toggle {
		display: none;
		width: 40px;
		height: 40px;
		place-items: center;
		position: relative;
		z-index: 51;
	}
	.menu-toggle span {
		display: block;
		width: 22px;
		height: 1px;
		background: var(--ink);
		position: relative;
	}
	.menu-toggle span::before,
	.menu-toggle span::after {
		content: '';
		position: absolute;
		left: 0;
		width: 22px;
		height: 1px;
		background: var(--ink);
		transition: transform 0.3s;
	}
	.menu-toggle span::before {
		top: -7px;
	}
	.menu-toggle span::after {
		top: 7px;
	}
	.menu-toggle.open span {
		background: transparent;
	}
	.menu-toggle.open span::before {
		transform: translateY(7px) rotate(45deg);
	}
	.menu-toggle.open span::after {
		transform: translateY(-7px) rotate(-45deg);
	}

	.mobile-menu {
		position: fixed;
		inset: 0;
		z-index: 45;
		background: var(--bg);
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 8px;
		padding: var(--gutter);
		opacity: 0;
		pointer-events: none;
		transition: opacity 0.4s var(--ease);
	}
	.mobile-menu.open {
		opacity: 1;
		pointer-events: auto;
	}
	.mobile-menu a {
		font-family: var(--nav);
		font-size: 40px;
		font-weight: 600;
		line-height: 1.15;
	}
	.mobile-menu a:hover {
		color: var(--salmon);
	}
	.mobile-menu .label {
		margin-top: 32px;
	}

	@media (max-width: 1080px) {
		.nav-links,
		.lang {
			display: none;
		}
		.nav {
			grid-template-columns: auto 1fr auto;
		}
		.nav-right {
			gap: 12px;
		}
		.menu-toggle {
			display: grid;
		}
	}
	@media (max-width: 680px) {
		.nav .btn {
			display: none;
		}
	}
</style>
