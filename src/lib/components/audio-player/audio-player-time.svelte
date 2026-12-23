<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type TimeProps = WithElementRef<HTMLAttributes<HTMLSpanElement>>;
</script>

<script lang="ts">
	import { getAudioPlayerContext } from "./audio-player-context.svelte.js";

	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, ...restProps }: TimeProps = $props();
	const ctx = getAudioPlayerContext();

	/** @param seconds - Duration to format as zero-padded minutes and seconds. */
	function formatTime(seconds: number) {
		const mins = Math.floor(seconds / 60);
		const secs = Math.floor(seconds % 60);
		return `${mins}:${secs.toString().padStart(2, "0")}`;
	}
</script>

<span bind:this={ref} class={cn("text-xs font-medium text-muted-foreground tabular-nums", className)} data-slot="audio-player-time" {...restProps}>
	{formatTime(ctx.currentTime)} / {formatTime(ctx.duration)}
</span>
