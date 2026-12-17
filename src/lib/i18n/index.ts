import { resolve } from '$app/paths';
import { getContext, setContext } from 'svelte';
import { en, type Dict } from './en';
import { nl } from './nl';

export type Lang = 'en' | 'nl';
export const dicts: Record<Lang, Dict> = { en, nl };
export type { Dict };

const KEY = Symbol('i18n');
export type I18n = { lang: Lang; t: Dict; home: string; other: { lang: Lang; href: string } };

export function provideI18n(lang: Lang) {
	const ctx: I18n = {
		lang,
		t: dicts[lang],
		home: resolve(lang === 'nl' ? '/nl' : '/'),
		other: lang === 'nl' ? { lang: 'en', href: resolve('/') } : { lang: 'nl', href: resolve('/nl') }
	};
	setContext(KEY, ctx);
	return ctx;
}
export const useI18n = () => getContext<I18n>(KEY);

/** Replace {placeholders} in a template string. */
export const fmt = (s: string, vars: Record<string, string | number>) =>
	s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
