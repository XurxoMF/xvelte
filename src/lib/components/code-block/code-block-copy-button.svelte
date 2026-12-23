<script lang="ts" module>
	import * as Button from "../button/index.js";

	/** Props accepted by the Code Block copy action. */
	export type CopyButtonProps = Omit<Button.RootProps, "onclick"> & {
		value: string;
		onclick?: ((event: MouseEvent) => void) | undefined;
	};
</script>

<script lang="ts">
	import { onDestroy } from "svelte";

	import { CopySuccessIcon, CopyIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";
	import { getLocalization } from "../../localization/context.js";

	const localization = getLocalization();
	const m = localization.messages;

	let {
		ref = $bindable(null),
		class: className,
		value,
		variant = "ghost",
		size = "icon-xs",
		onclick,
		"aria-label": ariaLabel,
		...restProps
	}: CopyButtonProps = $props();

	let copied = $state(false);
	let timeout: ReturnType<typeof setTimeout> | undefined;

	/** Copies the supplied value and exposes a two-second success state. */
	function copy() {
		void navigator.clipboard
			.writeText(value)
			.then(() => {
				copied = true;
				clearTimeout(timeout);
				timeout = setTimeout(() => (copied = false), 2000);
			})
			.catch(() => undefined);
	}

	onDestroy(() => clearTimeout(timeout));
</script>

<Button.Root
	bind:ref
	data-slot="code-block-copy-button"
	data-copied={copied || undefined}
	{variant}
	{size}
	aria-label={ariaLabel ?? (copied ? m.xvelte_calm_heron_copied() : m.xvelte_early_swan_copy())}
	class={cn(className)}
	onclick={(event) => {
		onclick?.(event);
		copy();
	}}
	{...restProps}
>
	{#if copied}
		<CopySuccessIcon />
	{:else}
		<CopyIcon />
	{/if}
</Button.Root>

<span aria-live="polite" class="sr-only">{copied ? m.xvelte_calm_heron_copied() : ""}</span>
