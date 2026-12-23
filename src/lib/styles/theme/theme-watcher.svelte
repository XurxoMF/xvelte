<script lang="ts" module>
	import type { ThemeManager } from "./theme-manager.svelte.js";

	/** Root-level watcher configuration. */
	export type ThemeWatcherProps = {
		manager: ThemeManager;
	};
</script>

<script lang="ts">
	import { onMount } from "svelte";
	import { ModeWatcher } from "mode-watcher";

	let { manager }: ThemeWatcherProps = $props();

	onMount(() => manager.connect());

	// Only the trusted initializer and escaped configuration are inserted into the head.
	const initialScript = $derived(
		`<script${manager.nonce ? ` nonce="${manager.nonce.replace(/[^a-zA-Z0-9+/_=-]/g, "")}"` : ""}>${manager.initialExpression()}</scr${"ipt"}>`
	);
</script>

<ModeWatcher defaultMode={manager.defaultMode} defaultTheme={manager.defaultTheme} nonce={manager.nonce} />

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html initialScript}
</svelte:head>
