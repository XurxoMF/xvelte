<script lang="ts">
	import * as Bubble from "$xvelte/components/bubble/index.js";
</script>

<Bubble.Root variant="muted">
	<Bubble.Content>The preview is ready.</Bubble.Content>
	<Bubble.Reactions side="bottom" align="end" role="img" aria-label="Reactions: thumbs up and fire">
		<span>👍</span>
		<span>🔥</span>
	</Bubble.Reactions>
</Bubble.Root>
