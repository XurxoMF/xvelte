<script lang="ts" module>
	import type { WithoutChildren } from "bits-ui";

	import * as Button from "../button/index.js";

	export type PlayButtonProps = WithoutChildren<Button.RootProps>;
</script>

<script lang="ts">
	import { getAudioPlayerContext } from "./audio-player-context.svelte.js";

	import { PauseIcon, PlayIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";

	let { class: className, ...restProps }: PlayButtonProps = $props();
	const ctx = getAudioPlayerContext();
</script>

<Button.Root
	variant="secondary"
	size="icon"
	class={cn("size-12 rounded-full shadow-sm", className)}
	data-slot="audio-player-play-button"
	onclick={ctx.togglePlay}
	{...restProps}
>
	{#if ctx.isPlaying}
		<PauseIcon class="h-5 w-5 fill-current" />
	{:else}
		<PlayIcon class="ml-0.5 h-5 w-5 fill-current" />
	{/if}
</Button.Root>
