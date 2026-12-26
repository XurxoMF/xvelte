<script lang="ts" module>
	import type { WithoutChildren } from "bits-ui";

	import * as Button from "../button/index.js";

	export type PlayButtonProps = WithoutChildren<Button.RootProps>;
</script>

<script lang="ts">
	import { getAudioPlayerContext } from "./audio-player-context.svelte.js";

	import { PauseIcon, PlayIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";
	import { getLocalization } from "../../localization/context.js";

	let { class: className, "aria-label": ariaLabel, ...restProps }: PlayButtonProps = $props();
	const ctx = getAudioPlayerContext();
	const { messages } = getLocalization();
</script>

<Button.Root
	variant="secondary"
	size="icon"
	class={cn("size-12 rounded-full shadow-sm", className)}
	data-slot="audio-player-play-button"
	aria-label={ariaLabel ?? (ctx.isPlaying ? messages.xvelte_audio_pause() : messages.xvelte_audio_play())}
	onclick={ctx.togglePlay}
	{...restProps}
>
	{#if ctx.isPlaying}
		<PauseIcon class="h-5 w-5 fill-current" aria-hidden="true" />
	{:else}
		<PlayIcon class="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
	{/if}
</Button.Root>
