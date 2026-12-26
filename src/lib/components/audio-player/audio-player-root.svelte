<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type RootProps = WithElementRef<HTMLAttributes<HTMLDivElement>> & { src: string };
</script>

<script lang="ts">
	import { AudioPlayerState, setAudioPlayerContext } from "./audio-player-context.svelte.js";

	import { cn } from "../../utils.js";

	let { ref = $bindable(null), src, class: className, children, ...restProps }: RootProps = $props();

	const player = setAudioPlayerContext(new AudioPlayerState());
</script>

<div
	bind:this={ref}
	class={cn("relative rounded-xl border bg-card text-card-foreground shadow-sm", className)}
	data-slot="audio-player"
	{...restProps}
>
	<audio
		bind:this={player.audio}
		{src}
		bind:paused={player.paused}
		bind:currentTime={player.currentTime}
		bind:duration={null, (duration) => (player.duration = Number.isFinite(duration) ? duration : 0)}
		bind:volume={player.volume}
		bind:muted={player.muted}
	></audio>

	{@render children?.()}
</div>
