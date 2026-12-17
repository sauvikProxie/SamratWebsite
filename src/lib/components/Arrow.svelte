<script lang="ts">
	let { dir = 'right' }: { dir?: 'left' | 'right' } = $props();
</script>

<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
	{#if dir === 'right'}
		<path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" stroke-width="1.2" />
	{:else}
		<path d="M13 7H1M6 2L1 7l5 5" stroke="currentColor" stroke-width="1.2" />
	{/if}
</svg>
