# Audio Player

A composable audio player built around the native HTML audio element. It provides shared playback state, play/pause control, a seek track, elapsed and total time, mute control, and a vertical volume panel while letting your app arrange the controls.

Use Audio Player for finite audio files that need a compact, custom interface. Do not use it when native browser controls are sufficient or when the product requires playlists, buffering/error states, captions or transcripts managed by the player, playback-rate controls, live-stream duration formatting, Media Session integration, or a fully accessible range-control API without extending the component.

## Import

Import the component from its public `index.ts` entry point:

```svelte
<script lang="ts">
	import * as AudioPlayer from "@xurxomf/xvelte/components/audio-player";
</script>
```

Audio Player's `index.ts` exports `Root`, `PlayButton`, `Slider`, `Time`, and `Volume`, together with the `RootProps`, `PlayButtonProps`, `SliderProps`, `TimeProps`, and `VolumeProps` types.

## Anatomy

Compose the controls as descendants of `Root` so they can read its audio-player context:

```svelte
<AudioPlayer.Root src="/audio/track.mp3">
	<!-- Media information supplied by your app -->
	<AudioPlayer.PlayButton aria-label="Play or pause audio" />
	<AudioPlayer.Slider />
	<AudioPlayer.Time />
	<AudioPlayer.Volume aria-label="Mute or unmute audio" />
</AudioPlayer.Root>
```

`Root` renders a native `<audio>` element without browser controls, followed by its `children`. The other parts must be placed beneath the same root; using them outside it throws because no context is available. Your app supplies the media information and arranges the controls.

## Basic usage

```svelte
<script lang="ts">
	import * as AudioPlayer from "@xurxomf/xvelte/components/audio-player";
</script>

<AudioPlayer.Root src="/audio/field-recording.mp3" role="group" aria-label="Audio player: Evening field recording" class="w-full max-w-xl p-4">
	<div class="flex items-center gap-4">
		<AudioPlayer.PlayButton aria-label="Play or pause audio" />

		<div class="grid min-w-0 flex-1 gap-2">
			<AudioPlayer.Slider />
			<AudioPlayer.Time aria-live="off" />
		</div>

		<AudioPlayer.Volume aria-label="Mute or unmute audio" />
	</div>
</AudioPlayer.Root>
```

The root supplies only its card surface; the example's flex and grid classes define the actual player layout. See [Accessibility](#accessibility) before using the current range controls in production.

## Examples

### Player with track information

Any content may be composed around the public controls:

```svelte
<script lang="ts">
	import * as AudioPlayer from "@xurxomf/xvelte/components/audio-player";
</script>

<AudioPlayer.Root src="/audio/northern-lights.mp3" role="group" aria-labelledby="track-title" class="max-w-lg p-4">
	<div class="mb-4 min-w-0">
		<p id="track-title" class="truncate font-medium">Northern Lights</p>
		<p class="truncate text-sm text-muted-foreground">The Observatory</p>
	</div>

	<div class="flex items-center gap-3">
		<AudioPlayer.PlayButton aria-label="Play or pause Northern Lights" />

		<div class="grid flex-1 gap-2">
			<AudioPlayer.Slider />
			<AudioPlayer.Time />
		</div>

		<AudioPlayer.Volume aria-label="Mute or unmute Northern Lights" />
	</div>
</AudioPlayer.Root>
```

### Styling the controls

`PlayButton` and `Volume` reuse the xvelte Button API. Their internal defaults can be changed with Button variant, size, and native button props:

```svelte
<AudioPlayer.Root src="/audio/preview.mp3" class="p-3">
	<div class="flex items-center gap-3">
		<AudioPlayer.PlayButton variant="default" size="icon-lg" aria-label="Play or pause preview" />
		<AudioPlayer.Slider class="h-2 rounded-full" />
		<AudioPlayer.Time class="min-w-max text-foreground" />
		<AudioPlayer.Volume variant="outline" aria-label="Mute or unmute preview" />
	</div>
</AudioPlayer.Root>
```

`Volume` composes caller-provided `onclick` and `onkeydown` callbacks after its internal mute and arrow-key behavior. `PlayButton` still owns its `onclick`; add a separate control or extend that component when an application callback is required.

### Multiple independent players

Each root owns a separate native audio element and context. Controls always use their nearest root:

```svelte
{#each episodes as episode (episode.src)}
	<AudioPlayer.Root src={episode.src} role="group" aria-label={`Audio player: ${episode.title}`} class="p-4">
		<p class="mb-3 font-medium">{episode.title}</p>

		<div class="flex items-center gap-3">
			<AudioPlayer.PlayButton aria-label={`Play or pause ${episode.title}`} />
			<AudioPlayer.Slider />
			<AudioPlayer.Time />
		</div>
	</AudioPlayer.Root>
{/each}
```

The roots do not coordinate playback. Starting one player does not pause another.

## Public API

Audio Player's public API consists only of the five components and their props types exported by `index.ts`. The state class and context helpers are internal details and are not exported.

### `AudioPlayer.Root`

Type: `RootProps`, based on native `div` attributes with a required audio source and bindable outer reference.

| Prop       | Type                     | Default     | xvelte behavior                                                                        |
| ---------- | ------------------------ | ----------- | -------------------------------------------------------------------------------------- |
| `src`      | `string`                 | Required    | Passed to the internal native `<audio>` element.                                       |
| `children` | `Snippet`                | `undefined` | Renders after the native audio element and receives no snippet parameters.             |
| `ref`      | `HTMLDivElement \| null` | `null`      | Bindable reference to the outer player `div`; the native audio element is not exposed. |
| `class`    | `string`                 | `undefined` | Merged with the local card surface, border, radius, shadow, and text color.            |

Native `div` attributes are forwarded to the outer element. The internal `<audio>` receives only `src` plus internal bindings for `paused`, `currentTime`, `duration`, `volume`, and `muted`; props for `preload`, `crossorigin`, `loop`, autoplay, `<source>`, `<track>`, media events, or a native-audio ref are not part of the current public API.

Changing `src` updates the native source. Playback, load, and decode failures are not exposed through public state or callbacks.

### `AudioPlayer.PlayButton`

Type: `PlayButtonProps`, the xvelte Button root props without `children`.

| Prop      | Type                        | Default       | xvelte behavior                                                                           |
| --------- | --------------------------- | ------------- | ----------------------------------------------------------------------------------------- |
| `variant` | `Button.RootVariants`       | `"secondary"` | Selects any public Button variant.                                                        |
| `size`    | `Button.RootSizes`          | `"icon"`      | Selects any public Button size; local classes still set the control to `3rem` by default. |
| `ref`     | `HTMLButtonElement \| null` | `null`        | Forwarded bindable reference to the Button root.                                          |
| `class`   | `string`                    | `undefined`   | Merged with the local circular size and shadow classes.                                   |

The component renders its own play or pause icon according to native playback state and therefore accepts no `children`. It forwards remaining Button and native button props. It owns the `onclick` behavior; overriding `onclick` or `data-slot` through forwarded props can break the public control or its stable DOM hook.

No accessible name is built in. You must provide an `aria-label`; because the playback state is not public, the current API cannot expose a state-specific “Play” versus “Pause” label without modifying the component.

### `AudioPlayer.Slider`

Type: `SliderProps`, based on native outer-`div` attributes with a bindable reference.

| Prop    | Type                     | Default     | xvelte behavior                                                                             |
| ------- | ------------------------ | ----------- | ------------------------------------------------------------------------------------------- |
| `ref`   | `HTMLDivElement \| null` | `null`      | Bindable reference to the visual track wrapper, not the internal range input.               |
| `class` | `string`                 | `undefined` | Merged with the local track height, width, overflow, positioning, and secondary background. |

`Slider` displays current progress as a primary-colored inner bar and overlays an invisible `input type="range"`. Its range is `0` to the native duration, with a `0.01`-second step; input seeks immediately. Native outer-`div` attributes are forwarded, but children are not rendered and there are no public props or refs for the range input, progress bar, min, max, step, accessible name, or seek callback.

### `AudioPlayer.Time`

Type: `TimeProps`, based on native `span` attributes with a bindable reference.

| Prop    | Type                      | Default     | xvelte behavior                                                       |
| ------- | ------------------------- | ----------- | --------------------------------------------------------------------- |
| `ref`   | `HTMLSpanElement \| null` | `null`      | Bindable reference to the rendered time `span`.                       |
| `class` | `string`                  | `undefined` | Merged with small, medium-weight, muted, tabular-number text styling. |

`Time` renders `current / duration` as zero-padded `m:ss`, beginning at `0:00 / 0:00`. It does not render custom children and has no modes for elapsed-only, remaining time, hours, localized formatting, or live-stream durations.

### `AudioPlayer.Volume`

Type: `VolumeProps`, the xvelte Button root props without `children`.

| Prop      | Type                        | Default     | xvelte behavior                                                                     |
| --------- | --------------------------- | ----------- | ----------------------------------------------------------------------------------- |
| `variant` | `Button.RootVariants`       | `"ghost"`   | Selects any public Button variant.                                                  |
| `size`    | `Button.RootSizes`          | `"icon"`    | Selects any public Button size; local classes set the control to `2rem` by default. |
| `ref`     | `HTMLButtonElement \| null` | `null`      | Forwarded bindable reference to the internal Button root.                           |
| `class`   | `string`                    | `undefined` | Merged with the local size, muted foreground, and foreground hover styles.          |

Clicking toggles the native muted state without discarding the selected volume. The icon represents muted/zero, low, or high volume. Hover or `focus-within` reveals a local panel containing the xvelte Slider in a vertical `0` to `100` scale with a step of `1`. Changing the Slider to a positive value unmutes playback.

While the mute button has focus, `ArrowUp` raises volume and `ArrowDown` lowers it by one percentage point. Raising volume from mute starts at 1%; lowering it to zero mutes playback. The button exposes `aria-pressed` for the current mute state and composes caller-provided `onclick` and `onkeydown` callbacks after its internal behavior.

The component accepts no `children`, built-in accessible label, panel props, Slider props, or Slider ref beyond the forwarded Button attributes. Its stable button slot and internal event behavior take precedence over forwarded props.

Use `index.ts` and the exported props types as the source of truth for the public API. Button's exported types define the inherited control props.

## Styling and DOM contract

Audio Player uses semantic Tailwind tokens, the xvelte Button and Slider styles, and native audio state. It exposes no public CSS variables or variants of its own.

Stable xvelte hooks:

| Part         | `data-slot`                   | Notable DOM behavior                                                               |
| ------------ | ----------------------------- | ---------------------------------------------------------------------------------- |
| `Root`       | `audio-player`                | Outer card `div`; keeps overflow visible for the local volume panel.               |
| `PlayButton` | `audio-player-play-button`    | xvelte Button with an internal play or pause SVG.                                  |
| `Slider`     | `audio-player-slider`         | Visual track `div` containing progress and an invisible horizontal range input.    |
| `Time`       | `audio-player-time`           | Generated `span` with tabular elapsed and duration text.                           |
| `Volume`     | `audio-player-volume`         | xvelte Button that toggles mute and controls a locally positioned vertical Slider. |
| Volume wrap  | `audio-player-volume-control` | Hover/focus-within wrapper that keeps the volume panel visible during interaction. |

The internal progress bar, native audio element, and seek input do not have xvelte `data-slot` hooks. Volume additionally renders Slider's stable track, range, and thumb hooks.

The seek track mirrors keyboard focus from its transparent native input with the shared semantic ring. The volume button receives the normal Button focus treatment, and Slider owns the volume thumb's standard focus-visible ring.

Classes passed to the component parts are merged after their local classes with `cn`, so conflicting Tailwind utilities favor classes from your app. The play and volume Button props are forwarded after local defaults; preserve their internal events and stable slots.

## Accessibility

The native audio element is not exposed with browser controls, so the custom controls are responsible for the complete interaction.

- Give `Root` an appropriate group or region label that identifies the track, podcast, or recording.
- `PlayButton` and `Volume` are icon-only buttons without built-in accessible names. Always provide `aria-label`. The current public state does not let your app switch the play button label between “Play” and “Pause”, so a combined label such as “Play or pause [track]” is the available fallback without changing the component.
- The seek range input currently has no accessible name, and its props are not public. An `aria-label` placed on the public `AudioPlayer.Slider` labels only its outer `div`, not the input. This cannot be corrected through the current API.
- The volume Slider is in the normal tab sequence and the local panel remains open while focus moves from the mute button to its thumb. The current Slider wrapper does not expose thumb props, so the thumb cannot yet receive its own accessible name through `Volume`.
- The focused mute button also supports `ArrowUp` and `ArrowDown`, and its `aria-pressed` state communicates whether mute is active.
- Because the seek control remains unnamed, extend it or use native `<audio controls>` before treating this player as WCAG-complete in production.
- `Time` updates frequently. Avoid `aria-live` on it unless announcements are intentionally throttled; continuous elapsed-time announcements are disruptive.
- Provide a transcript for spoken content and captions or an equivalent synchronized alternative when the audio accompanies visual media. The current `Root` cannot render `<track>` inside its internal audio element.
- Do not communicate playing, muted, or progress state only through color. The icons change visually, but accessible state text is not currently exposed.

## Localization

Audio Player has no built-in translatable strings or localization messages. Your app supplies the player label, track metadata, button labels, transcript links, error messages, and other accessible text.

`Time` always uses the locale-independent `m:ss / m:ss` format with ASCII digits and a slash separator; it has no locale or formatter prop. Icon names, `data-slot` values, and media-state identifiers are implementation details and must not be translated.

## Credits

Audio Player is adapted from the [more-shadcn-svelte Audio component](https://more-shadcn.noair.fun/docs/components/audio). Its state, composition, icons, styling, types, and imports have been modified to follow xvelte conventions.
