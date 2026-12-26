<script lang="ts">
	import * as Audio from "../../../src/lib/components/audio-player/index.js";
	import * as HorizontalScroll from "../../../src/lib/components/horizontal-scroll/index.js";
	import * as MessageScroller from "../../../src/lib/components/message-scroller/index.js";
	import * as ScrollArea from "../../../src/lib/components/scroll-area/index.js";
	import * as Video from "../../../src/lib/components/video-player/index.js";

	let autoplay = $state(false);
</script>

<Audio.Root src="/fixture.mp3">
	<Audio.PlayButton id="audio-play" aria-label="Toggle audio playback" />
	<Audio.Slider />
	<Audio.Time />
	<Audio.Volume id="audio-volume" aria-label="Mute audio" />
</Audio.Root>

<Video.Root src="/fixture.mp4" captions="/fixture.vtt" poster="/fixture.png" loop />
<button id="autoplay-video" type="button" onclick={() => (autoplay = true)}>Load autoplaying video</button>
{#if autoplay}
	<section id="autoplay-player"><Video.Root src="/autoplay.mp4" captions="/fixture.vtt" {autoplay} /></section>
{/if}

<HorizontalScroll.Root id="horizontal" sensitivity={2} damping={1}><span>Horizontal content</span></HorizontalScroll.Root>

<ScrollArea.Root id="scroll-area" type="always">
	<ScrollArea.Viewport><section id="scroll-child">Scrollable content</section></ScrollArea.Viewport>
	<ScrollArea.ScrollbarVertical />
	<ScrollArea.ScrollbarHorizontal />
</ScrollArea.Root>

<MessageScroller.Provider autoScroll={false}>
	<MessageScroller.Root>
		<MessageScroller.Viewport>
			<MessageScroller.Content aria-label="Transcript">
				<MessageScroller.Item messageId="first" scrollAnchor>First message</MessageScroller.Item>
				<MessageScroller.Item messageId="second">Second message</MessageScroller.Item>
			</MessageScroller.Content>
		</MessageScroller.Viewport>
		<MessageScroller.Button />
	</MessageScroller.Root>
</MessageScroller.Provider>
