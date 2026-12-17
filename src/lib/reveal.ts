import type { Action } from 'svelte/action';

let io: IntersectionObserver | undefined;

/** Fades an element up the first time it scrolls into view. Pair with the `.reveal` class. */
export const reveal: Action<HTMLElement> = (node) => {
	io ??= new IntersectionObserver(
		(entries) => {
			for (const e of entries) {
				if (e.isIntersecting) {
					e.target.classList.add('in');
					io!.unobserve(e.target);
				}
			}
		},
		{ threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
	);
	io.observe(node);
	return { destroy: () => io?.unobserve(node) };
};
