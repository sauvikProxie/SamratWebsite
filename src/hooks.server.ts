import type { Handle } from '@sveltejs/kit/hooks';

/** Set <html lang> per route so the Dutch page is served with lang="nl". */
export const handle: Handle = ({ event, resolve }) => {
	const nl = /\/nl\/?$/.test(event.url.pathname);
	return resolve(event, {
		transformPageChunk: ({ html }) =>
			nl ? html.replace('<html lang="en">', '<html lang="nl">') : html
	});
};
