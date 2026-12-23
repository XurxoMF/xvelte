<script lang="ts" module>
	import type { Snippet } from "svelte";
	import type { LocalizationOptions } from "./context.js";
	export type LocalizationProviderProps = LocalizationOptions & { children?: Snippet };
</script>

<script lang="ts">
	import { setLocalization } from "./context.js";
	let { locale, messages, children }: LocalizationProviderProps = $props();
	setLocalization({
		get locale() {
			return locale;
		},
		get messages() {
			return messages;
		}
	});
</script>

{@render children?.()}
