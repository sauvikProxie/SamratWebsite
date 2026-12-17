import type { Handle } from '@sveltejs/kit/hooks';

/** Set <html lang> per route so the Dutch page is served with lang="nl". */
export const handle: Handle = ({ event, resolve }) => {
	const nl = event.url.pathname === '/nl' || event.url.pathname.startsWith('/nl/');
	return resolve(event, {
		transformPageChunk: ({ html }) =>
			nl ? html.replace('<html lang="en">', '<html lang="nl">') : html
	});
};
