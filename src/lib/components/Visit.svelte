<script lang="ts">
	import { hours, site } from '../data';
	import { reveal } from '../reveal';
	import { useI18n, fmt } from '../i18n';

	const { t } = useI18n();

	let today = $state<number | null>(null);
	let minDate = $state('');
	let sent = $state(false);

	$effect(() => {
		const now = new Date();
		today = now.getDay();
		minDate = now.toISOString().split('T')[0];
	});

	// Opening hours are 13:00–23:00; offer slots up to 22:00
	const times = Array.from({ length: 19 }, (_, i) => {
		const m = 13 * 60 + i * 30;
		return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
	});
	const guests = ['1', '2', '3', '4', '5', '6', '7', '8', '9–12', '13+'];

	let form = $state({ date: '', time: '19:00', guests: '2', name: '', phone: '', notes: '' });

	// No booking backend yet: compose an email to the restaurant with the request.
	function submit(e: SubmitEvent) {
		e.preventDefault();
		const body = [
			`${t.reserve.email.name}: ${form.name}`,
			`${t.reserve.email.phone}: ${form.phone}`,
			`${t.reserve.email.date}: ${form.date}`,
			`${t.reserve.email.time}: ${form.time}`,
			`${t.reserve.email.guests}: ${form.guests}`,
			form.notes && `${t.reserve.email.notes}: ${form.notes}`
		]
			.filter(Boolean)
			.join('\n');
		const subject = fmt(t.reserve.email.subject, form);
		window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
		sent = true;
	}
</script>

<section class="visit container" id="visit">
	<div class="visit-head">
		<div>
			<span class="label">{t.visit.label}</span>
			<h2 class="display reveal" use:reveal>{t.visit.headingA}<em>{t.visit.headingEm}</em></h2>
		</div>
		<p class="reveal" use:reveal>
			{t.visit.intro}
		</p>
	</div>

	<div class="visit-grid">
		<div class="visit-col">
			<h3>{t.visit.hoursTitle}</h3>
			<ul class="hours-list">
				{#each hours as h (h.day)}
					<li class:today={today === h.day}>
						<span>
							{t.days.long[h.day]}{#if today === h.day}<em class="badge">
									{t.visit.todayBadge}
								</em>{/if}
						</span><span>{h.label}</span>
					</li>
				{/each}
			</ul>
			<p class="hours-note">{t.visit.hoursNote}</p>
		</div>

		<div class="visit-col">
			<h3>{t.visit.findTitle}</h3>
			<div class="contact-block">
				<span class="label">{t.visit.address}</span>
				<p>{site.address.street}<br />{site.address.city}</p>
			</div>
			<div class="contact-block">
				<span class="label">{t.visit.phone}</span><a href={site.phone.href}>{site.phone.display}</a>
			</div>
			<div class="contact-block">
				<span class="label">{t.visit.email}</span><a href="mailto:{site.email}">{site.email}</a>
			</div>
			<div class="contact-block">
				<span class="label">WhatsApp</span><a href={site.whatsapp} target="_blank" rel="noopener">
					{t.visit.whatsappLink}
				</a>
			</div>
			<div class="map">
				<iframe
					title={t.visit.mapTitle}
					loading="lazy"
					referrerpolicy="no-referrer-when-downgrade"
					src={site.links.mapEmbed}
				></iframe>
			</div>
		</div>

		<div class="visit-col" id="reserve">
			<h3>{t.reserve.title}</h3>
			{#if !sent}
				<form class="reserve-form" onsubmit={submit}>
					<div class="field">
						<label for="r-date">{t.reserve.date}</label><input
							id="r-date"
							type="date"
							min={minDate}
							bind:value={form.date}
							required
						/>
					</div>
					<div class="field">
						<label for="r-time">{t.reserve.time}</label>
						<select id="r-time" bind:value={form.time} required>
							{#each times as t (t)}<option>{t}</option>{/each}
						</select>
					</div>
					<div class="field">
						<label for="r-guests">{t.reserve.guests}</label>
						<select id="r-guests" bind:value={form.guests}>
							{#each guests as g (g)}<option>{g}</option>{/each}
						</select>
					</div>
					<div class="field">
						<label for="r-phone">{t.reserve.phone}</label><input
							id="r-phone"
							type="tel"
							placeholder="+31"
							autocomplete="tel"
							bind:value={form.phone}
							required
						/>
					</div>
					<div class="field full">
						<label for="r-name">{t.reserve.name}</label><input
							id="r-name"
							type="text"
							autocomplete="name"
							bind:value={form.name}
							required
						/>
					</div>
					<div class="field full">
						<label for="r-notes">{t.reserve.notes}</label><input
							id="r-notes"
							type="text"
							placeholder={t.reserve.notesPlaceholder}
							bind:value={form.notes}
						/>
					</div>
					<button type="submit" class="btn btn-solid">{t.reserve.submit}</button>
					<p class="form-note">
						{t.reserve.noteA}{site.email}{t.reserve.noteB}<a href={site.phone.href}>
							{site.phone.display}
						</a>{t.reserve.noteC}<a href={site.whatsapp} target="_blank" rel="noopener">
							{t.reserve.noteLink}
						</a>{t.reserve.noteD}
					</p>
				</form>
			{:else}
				<div class="form-done">
					<h4>{t.reserve.doneTitle}</h4>
					<p>
						{t.reserve.doneA}<a href="mailto:{site.email}">{site.email}</a>{t.reserve.doneB}<a
							href={site.phone.href}
						>
							{site.phone.display}
						</a>{t.reserve.doneC}
					</p>
				</div>
			{/if}
		</div>
	</div>
</section>

<style>
	.visit {
		padding-block: clamp(100px, 12vw, 180px);
	}
	.visit-head {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 40px;
		align-items: end;
		margin-bottom: 64px;
	}
	.visit-head h2 {
		font-size: clamp(56px, 8vw, 128px);
	}
	.visit-head p {
		color: var(--ink-2);
		max-width: 420px;
		justify-self: end;
	}
	.visit-grid {
		display: grid;
		grid-template-columns: 1fr 1fr 1.1fr;
		border-top: 1px solid var(--line);
	}
	.visit-col {
		padding: 36px 36px 36px 0;
	}
	.visit-col + .visit-col {
		padding-left: 36px;
		border-left: 1px solid var(--line);
	}
	h3 {
		font-family: var(--display);
		font-weight: 400;
		font-size: 30px;
		margin-bottom: 24px;
	}
	.hours-list {
		list-style: none;
	}
	.hours-list li {
		display: flex;
		justify-content: space-between;
		gap: 16px;
		padding: 11px 0;
		border-bottom: 1px solid var(--line);
		font-size: 15px;
		color: var(--ink-2);
	}
	.hours-list li span:last-child {
		font-family: var(--mono);
		font-size: 13px;
	}
	.hours-list li.today {
		color: var(--ink);
	}
	.badge {
		font-style: normal;
		font-family: var(--mono);
		font-size: 10px;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--ink);
		background: var(--crimson);
		padding: 2px 6px;
		margin-left: 10px;
		border-radius: 2px;
		vertical-align: 2px;
	}
	.hours-note {
		font-size: 13px;
		color: var(--mute);
		margin-top: 16px;
	}
	.contact-block {
		margin-bottom: 28px;
	}
	.contact-block .label {
		display: block;
		margin-bottom: 6px;
	}
	.contact-block a,
	.contact-block p {
		font-size: 17px;
	}
	.contact-block a {
		border-bottom: 1px solid var(--line-2);
		transition: border-color 0.3s;
	}
	.contact-block a:hover {
		border-color: var(--flame);
	}
	.map {
		margin-top: 8px;
		aspect-ratio: 4/3;
		overflow: hidden;
		border: 1px solid var(--line);
		position: relative;
	}
	.map::after {
		/* warm maroon wash so the map sits in the palette */
		content: '';
		position: absolute;
		inset: 0;
		background: var(--maroon);
		mix-blend-mode: color;
		opacity: 0.35;
		pointer-events: none;
	}
	.map iframe {
		width: 100%;
		height: 100%;
		border: 0;
		filter: grayscale(1) invert(0.9) contrast(0.85) brightness(0.95);
	}

	.reserve-form {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 16px;
	}
	.field {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.field.full {
		grid-column: 1 / -1;
	}
	.field label {
		font-family: var(--mono);
		font-size: 11px;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--mute);
	}
	.field input,
	.field select {
		height: 48px;
		padding: 0 14px;
		background: transparent;
		color: var(--ink);
		border: 1px solid var(--line-2);
		border-radius: 2px;
		font: inherit;
		font-size: 15px;
		transition: border-color 0.25s;
		color-scheme: dark;
	}
	.field input:focus,
	.field select:focus {
		outline: none;
		border-color: var(--flame);
	}
	.field select option {
		background: var(--bg-2);
	}
	.reserve-form .btn {
		grid-column: 1 / -1;
		height: 52px;
		margin-top: 8px;
	}
	.form-note a,
	.form-done a {
		color: var(--ink);
		border-bottom: 1px solid var(--line-2);
	}
	.form-note {
		grid-column: 1 / -1;
		font-size: 13px;
		color: var(--mute);
	}
	.form-done {
		padding: 28px;
		border: 1px solid var(--crimson);
	}
	.form-done h4 {
		font-family: var(--display);
		font-weight: 400;
		font-size: 30px;
		margin-bottom: 8px;
	}
	.form-done p {
		color: var(--ink-2);
		font-size: 15px;
	}

	@media (max-width: 1080px) {
		.visit-head {
			grid-template-columns: 1fr;
		}
		.visit-head p {
			justify-self: start;
		}
		.visit-grid {
			grid-template-columns: 1fr 1fr;
		}
		.visit-col:nth-child(3) {
			grid-column: 1 / -1;
			padding-left: 0;
			border-left: 0;
			border-top: 1px solid var(--line);
		}
	}
	@media (max-width: 680px) {
		.visit-grid {
			grid-template-columns: 1fr;
		}
		.visit-col,
		.visit-col + .visit-col {
			padding: 32px 0;
			border-left: 0;
		}
		.visit-col + .visit-col {
			border-top: 1px solid var(--line);
		}
		.reserve-form {
			grid-template-columns: 1fr;
		}
	}
</style>
