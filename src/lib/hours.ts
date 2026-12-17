import { hours } from './data';
import { fmt } from './i18n';
import type { Dict } from './i18n';

const fmtTime = (h: number) =>
	String(Math.floor(h)).padStart(2, '0') + ':' + String(Math.round((h % 1) * 60)).padStart(2, '0');
const slotsFor = (day: number) => hours.find((h) => h.day === day)?.slots ?? [];

/** Live open/closed status text for a given moment. */
export function openStatus(t: Dict, now = new Date()): { open: boolean; text: string } {
	const day = now.getDay();
	const tm = now.getHours() + now.getMinutes() / 60;
	const today = slotsFor(day);

	const current = today.find(([a, b]) => tm >= a && tm < b);
	if (current) return { open: true, text: fmt(t.status.openNow, { time: fmtTime(current[1]) }) };

	const later = today.find(([a]) => a > tm);
	if (later) return { open: false, text: fmt(t.status.opensToday, { time: fmtTime(later[0]) }) };

	for (let i = 1; i <= 7; i++) {
		const d = (day + i) % 7;
		const s = slotsFor(d);
		if (s.length)
			return {
				open: false,
				text:
					i === 1
						? fmt(t.status.opensTomorrow, { time: fmtTime(s[0][0]) })
						: fmt(t.status.opensDay, { day: t.days.short[d], time: fmtTime(s[0][0]) })
			};
	}
	return { open: false, text: t.status.closed };
}
