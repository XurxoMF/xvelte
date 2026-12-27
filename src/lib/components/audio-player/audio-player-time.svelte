<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type TimeProps = WithElementRef<HTMLAttributes<HTMLSpanElement>>;
</script>

<script lang="ts">
	import { getAudioPlayerContext } from "./audio-player-context.svelte.js";

	import { cn } from "../../utils.js";
	import { formatMediaTime } from "../../internal/media.js";

	let { ref = $bindable(null), class: className, ...restProps }: TimeProps = $props();
	const ctx = getAudioPlayerContext();
</script>

<span bind:this={ref} class={cn("text-xs font-medium text-muted-foreground tabular-nums", className)} data-slot="audio-player-time" {...restProps}>
	{formatMediaTime(ctx.currentTime)} / {formatMediaTime(ctx.duration)}
</span>
