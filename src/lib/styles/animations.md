# Animations

Composable Tailwind CSS utilities for entrance, exit, scroll-triggered, scroll-driven, loop, disclosure, and caret animations, with configurable opacity, blur, scale, rotation, translation, timing, repetition, direction, and fill behavior. Reveal animations play when an element crosses a viewport threshold; scrub animations follow an element's live position in its nearest scroll container or a shared named timeline. Ordinary time-based animations reduce to one `1ms` iteration for people who prefer reduced motion, and scroll-triggered and scroll-driven effects are omitted.

<!-- xvelte-example: overview -->

## Contents

- [Import](#import)
- [Basic usage](#basic-usage)
- [Examples](#examples)
- [Public API](#public-api)
- [Styling and browser behavior](#styling-and-browser-behavior)
- [Accessibility](#accessibility)
- [Localization](#localization)
- [Dependencies](#dependencies)
- [Credits](#credits)
- [File organization](#file-organization)

---

## Import

Import the stylesheet after Tailwind in the global stylesheet of an app that needs the utilities:

```css
@import "tailwindcss";
@import "../lib/styles/animations.css";
```

The import registers Tailwind theme values, keyframes, and utilities; it does not add a JavaScript export.

---

## Basic usage

Combine one base animation with any number of matching effect utilities:

```svelte
<div class="animate-in animation-duration-300 animation-ease-out fade-in-0 zoom-in-95 slide-in-from-bottom-4">New content</div>
```

`animate-in` runs from the configured entrance values to the element's ordinary styles. `animate-out` runs from the ordinary styles to the configured exit values. Effects remain independent, so opacity, blur, scale, rotation, and translation can be combined on one element.

Use `animate-reveal-in`, `animate-reveal-out`, or `animate-reveal` for reversible time-based animations when an element crosses a viewport threshold. Use `animate-scrub-in`, `animate-scrub-out`, or `animate-scrub` to link an effect to scroll progress. For content that should remain fixed within a section while scrolling, use CSS sticky positioning.

---

## Examples

### State-driven entrance and exit

Keep both effect groups on the element and use a state variant to select the animation:

```svelte
<div
	data-state={open ? "open" : "closed"}
	class="animation-duration-200 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
>
	Panel content
</div>
```

The controlling component must keep the element mounted long enough for an exit animation to finish. A class cannot postpone an `{#if}` removal by itself; use a primitive with presence management or a Svelte `out:` transition when removal timing belongs to Svelte.

### Scroll-triggered animations

<!-- xvelte-example: reveal -->

Reveals play for a specified duration after an element crosses a position in the nearest scroll container. Each animation reverses if scrolling back across its threshold.

```svelte
<article class="animate-reveal-in animation-duration-400 fade-in-0 reveal-from-top-85 zoom-in-80 slide-in-from-bottom-12">Project summary</article>

<article class="animate-reveal-out animation-duration-400 fade-out-0 reveal-to-bottom-25 slide-out-to-top-8">Project details</article>

<article
	class="animate-reveal animation-duration-400 fade-in-0 fade-out-0 reveal-from-top-85 reveal-to-bottom-25 slide-in-from-left-8 slide-out-to-right-8"
>
	Featured project
</article>
```

By default, the entrance starts when the element's top crosses 85% of the scrollport, and the exit starts when its bottom crosses 15%. The entrance remains complete when the element scrolls past the top. With both effects, the element returns to its ordinary appearance between the entrance and exit thresholds. The animations are time-based, so they continue playing when scrolling stops.

Use the horizontal axis for an overflowing row, including a horizontal Scroll Area viewport:

<!-- xvelte-example: reveal-horizontal -->

```svelte
<div class="animate-reveal fade-in-0 fade-out-0 reveal-from-left-85 reveal-to-right-25 zoom-in-80 zoom-out-80 reveal-axis-x">Featured project</div>
```

Set `animation-duration-*`, `animation-ease-*`, and `animation-delay-*` to configure the playback. For example, in a three-column grid, use `sm:nth-[3n+2]:animation-delay-75` and `sm:nth-[3n+3]:animation-delay-150` on each card for responsive row delays. These delays follow the specified CSS selector and apply to both playback directions. The browser automatically tracks current element and scroll container positions as the layout changes.

Reveal utilities require the native `timeline-trigger`, `animation-trigger`, `trigger-scope`, `view-timeline`, `timeline-scope`, and the named `scroll` timeline range. The animations are enabled through a CSS feature query and only when reduced motion is disabled. Browsers without these features display the content in its ordinary authored appearance.

### Scroll-driven animations

<!-- xvelte-example: scrub -->

Reuse entrance and exit effects with native CSS view progress timelines. The animation travels forward and backward as the element moves through the scroll container.

```svelte
<article class="animate-scrub-in fade-in-0 scrub-from-top-80 scrub-to-top-50 zoom-in-80">Project summary</article>

<article class="animate-scrub-out fade-out-0 scrub-from-bottom-40 scrub-to-bottom-10">Project details</article>

<article
	class="animate-scrub fade-in-0 fade-out-0 scrub-from-top-90 scrub-middle-top-50 scrub-to-bottom-10 slide-in-from-left-8 slide-out-to-right-8"
>
	Featured project
</article>
```

In the first example, the top edge of the article reaches 80% of the scrollport height before the animation advances. At 50% the animation is complete. These coordinates refer to the scrollport and remain independent of the height of the animated article. The entrance values apply before the start and the final values persist after the end. The exit-only animation starts from ordinary styles, and the combined animation reaches those styles at its middle threshold before progressing toward the exit values.

Use the horizontal axis for an overflowing row, including a horizontal Scroll Area viewport:

<!-- xvelte-example: scrub-horizontal -->

```svelte
<script lang="ts">
	import * as ScrollArea from "#lib/components/ui/scroll-area/index.ts";
</script>

<ScrollArea.Root class="w-96">
	<ScrollArea.Viewport>
		<div class="flex w-max gap-4 px-72 py-6">
			{#each ["Overview", "Activity", "Analytics"] as section}
				<div class="w-48 shrink-0 animate-scrub-in fade-in-0 scrub-from-left-80 scrub-to-left-50 scrub-axis-x slide-in-from-right-8">
					{section}
				</div>
			{/each}
		</div>
	</ScrollArea.Viewport>
	<ScrollArea.ScrollbarHorizontal />
</ScrollArea.Root>
```

The browser uses the nearest scroll container and recalculates the timeline as elements move or the layout changes. The default axis is vertical. For physical left/right coordinates, use a left-to-right horizontal scroll container; view timeline start and end follow the scroll container's writing direction.

The effect is linear by default; `animation-ease-*` can change interpolation. Scroll progress determines playback, so omit time-based duration, delay, repeat, direction, and fill controls.

### Coordinated scroll timelines

<!-- xvelte-example: scrub-timeline -->

Create a named view timeline on the element whose position should control the sequence. Descendants connect to the same name and choose their own effects and ranges:

```svelte
<article class="scrub-from-top-85 scrub-to-bottom-60 scrub-timeline-[--release]">
	<h3 class="animate-scrub-in scrub-on-[--release] fade-in-0 scrub-range-[0%_35%] slide-in-from-right-12">Release 2.1</h3>
	<p class="animate-scrub-in scrub-on-[--release] fade-in-0 scrub-range-[35%_80%]">Animation system ready</p>
	<span class="animate-scrub-in scrub-on-[--release] fade-in-0 scrub-range-[80%_100%] slide-in-from-bottom-2">Complete</span>
</article>
```

CSS timeline names start with `--` and must match between `scrub-timeline-[--release]` and `scrub-on-[--release]`. The source element defines the scroll axis and viewport insets. Its top (left on the horizontal axis) crossing the start coordinate is 0% of the timeline, and its bottom (right on the horizontal axis) crossing the end coordinate is 100%. The default coordinates are 100% and 0%. Each descendant can choose an independent interval, so sequences can overlap or leave gaps. Use distinct names for sources in the same scope when they need independent timelines.

Without an explicit range, `animate-scrub-in` and `animate-scrub-out` on a named timeline use its entire progress, and `animate-scrub` divides it into 0–50% and 50–100%. To leave the element at its ordinary appearance between entrance and exit, give the two animations separate ranges:

```svelte
<div class="animate-scrub scrub-on-[--release] fade-in-0 fade-out-0 scrub-range-[0%_35%,65%_100%]">Release details</div>
```

The element must be within the scope of the named timeline. Nest animated elements inside its source to share progress without additional scope configuration.

### Custom ranges on individual animations

The range utility also works with anonymous view timelines:

```svelte
<article class="animate-scrub-in fade-in-0 scrub-from-top-90 scrub-to-bottom-10 scrub-range-[20%_80%]">Project summary</article>
```

Percentages in `scrub-range-*` refer to the CSS view timeline's full cover range with the configured viewport insets. The utility replaces the default edge-crossing attachment range. For example, 20–80% covers the central part of the timeline between the leading edge crossing 90% and the trailing edge crossing 10%. Use the ordinary `scrub-from-*` and `scrub-to-*` controls for a range defined by two precise edge crossings. The range utility also accepts CSS named ranges, such as `scrub-range-[entry_0%_entry_100%]`. For `animate-scrub`, supply two comma-separated ranges, one for each of its two animations.

### Timing, repetition, and arbitrary values

```svelte
<span class="animate-in animation-delay-150 animation-duration-[450ms] animation-ease-out animation-fill-both fade-in-0 blur-in-[6px]">
	Connected
</span>

<span class="animate-in animation-duration-1000 animation-repeat-infinite animation-direction-alternate spin-in-1/2">Working</span>
```

Use the `animation-*` controls when only an animation property should change. Tailwind's built-in `duration-*` and `ease-*` utilities remain fallback inputs for existing component classes, but they can also affect CSS transitions on the same element and are not the preferred API for new animation code.

### Loops

`animate-loop` repeats indefinitely by default. Loop effects reach their configured value halfway through each iteration and return to the element's ordinary style at the end, so one iteration is one complete cycle:

```svelte
<div class="animate-loop animation-duration-2000 fade-loop-80 slide-loop-to-top-2 zoom-loop-105">Synchronizing</div>
```

Add an integer suffix to limit the number of complete cycles. This example runs five times and then stops:

```svelte
<div class="animate-loop-5 animation-duration-700 spin-loop-6">Attention requested</div>
```

`animation-repeat-*` can also override the iteration count. Prefer `animate-loop-<count>` when the count belongs to the loop declaration itself.

### Logical slide directions

```svelte
<div class="animate-in slide-in-from-start-6">Appears from the inline start edge</div>
<div class="animate-out slide-out-to-end-6">Leaves through the inline end edge</div>
```

The `start` and `end` forms follow the element's text direction. Use `left` and `right` when the movement must remain physical.

### Disclosure and caret animations

```svelte
<div class="animate-accordion-down overflow-hidden">Accordion content</div>
<span class="animate-caret-blink" aria-hidden="true">|</span>
```

Accordion and collapsible animations read the height variables provided by their supported primitives. Keep `overflow-hidden` on disclosure content when content should not paint outside the animated height.

---

## Public API

`animations.css` is the source of truth for the generated classes and accepted Tailwind values.

### Base and ready-to-use animations

| Utility                                              | Effect                                                                        |
| ---------------------------------------------------- | ----------------------------------------------------------------------------- |
| `animate-in`                                         | Animate from the configured entrance values to the element's ordinary styles. |
| `animate-out`                                        | Animate from the element's ordinary styles to the configured exit values.     |
| `animate-loop`                                       | Run a complete ordinary → configured → ordinary cycle indefinitely.           |
| `animate-loop-<count>`                               | Run the loop for an integer number of complete cycles.                        |
| `animate-accordion-down`, `animate-accordion-up`     | Animate supported accordion content between zero and its measured height.     |
| `animate-collapsible-down`, `animate-collapsible-up` | Animate supported collapsible content between zero and its measured height.   |
| `animate-caret-blink`                                | Run the built-in repeating caret blink.                                       |

Scroll-driven base animations:

| Utility             | Effect                                                                          |
| ------------------- | ------------------------------------------------------------------------------- |
| `animate-scrub-in`  | Scroll from entrance values to ordinary styles (top 100% to top 50%).           |
| `animate-scrub-out` | Scroll from ordinary styles to exit values (bottom 50% to bottom 0%).           |
| `animate-scrub`     | Scroll from entrance to ordinary to exit values (top 100%, top 50%, bottom 0%). |

Scroll-triggered base animations:

| Utility              | Effect                                                                     |
| -------------------- | -------------------------------------------------------------------------- |
| `animate-reveal-in`  | Play the entrance at the start threshold; reverse on crossing back.        |
| `animate-reveal-out` | Play the exit at the end threshold; reverse on crossing back.              |
| `animate-reveal`     | Play independent entrance and exit effects at their respective thresholds. |

### Effect utilities

| Utility family                                                             | Effect                                                                               |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `fade-in`, `fade-in-<percentage>`                                          | Start an entrance at zero opacity or a specified opacity.                            |
| `fade-out`, `fade-out-<percentage>`                                        | End an exit at zero opacity or a specified opacity.                                  |
| `blur-in`, `blur-in-<size>`                                                | Start an entrance blurred; the unsuffixed value is `20px`.                           |
| `blur-out`, `blur-out-<size>`                                              | End an exit blurred; the unsuffixed value is `20px`.                                 |
| `zoom-in`, `zoom-in-<scale>`, `-zoom-in-<scale>`                           | Set the entrance scale, including negative values.                                   |
| `zoom-out`, `zoom-out-<scale>`, `-zoom-out-<scale>`                        | Set the exit scale, including negative values.                                       |
| `spin-in`, `spin-in-<rotation>`, `-spin-in`, `-spin-in-<rotation>`         | Set the entrance rotation; the unsuffixed magnitude is `30deg`.                      |
| `spin-out`, `spin-out-<rotation>`, `-spin-out`, `-spin-out-<rotation>`     | Set the exit rotation; the unsuffixed magnitude is `30deg`.                          |
| `slide-in-from-<direction>`, `slide-in-from-<direction>-<distance>`        | Set entrance translation from `top`, `bottom`, `left`, `right`, `start`, or `end`.   |
| `slide-out-to-<direction>`, `slide-out-to-<direction>-<distance>`          | Set exit translation toward `top`, `bottom`, `left`, `right`, `start`, or `end`.     |
| `fade-loop`, `fade-loop-<percentage>`                                      | Set opacity at the midpoint of a loop.                                               |
| `blur-loop`, `blur-loop-<size>`                                            | Set blur at the midpoint of a loop.                                                  |
| `zoom-loop`, `zoom-loop-<scale>`, `-zoom-loop-<scale>`                     | Set scale at the midpoint of a loop, including negative values.                      |
| `spin-loop`, `spin-loop-<rotation>`, `-spin-loop`, `-spin-loop-<rotation>` | Set rotation at the midpoint of a loop.                                              |
| `slide-loop-to-<direction>`, `slide-loop-to-<direction>-<distance>`        | Set midpoint translation toward `top`, `bottom`, `left`, `right`, `start`, or `end`. |

Percentage, scale, rotation, blur, and distance families accept their documented Tailwind theme values and arbitrary values. Slide distances also accept spacing integers, fractions, lengths, percentages, and `full` where Tailwind resolves them.

### Animation controls

| Utility                                                                                                                               | Effect                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `animation-duration-<milliseconds>`                                                                                                   | Set only the animation duration; duration theme values and arbitrary durations are also accepted. |
| `animation-delay-<milliseconds>`                                                                                                      | Set the animation delay from built-in values, a number, or an arbitrary duration.                 |
| `animation-ease-<easing>`                                                                                                             | Set animation timing from Tailwind's easing theme or an arbitrary value.                          |
| `animation-repeat-0`, `animation-repeat-1`, `animation-repeat-infinite`, `animation-repeat-<count>`                                   | Set the iteration count.                                                                          |
| `animation-direction-normal`, `animation-direction-reverse`, `animation-direction-alternate`, `animation-direction-alternate-reverse` | Set the animation direction.                                                                      |
| `animation-fill-none`, `animation-fill-forwards`, `animation-fill-backwards`, `animation-fill-both`                                   | Set how keyframe styles apply before and after playback.                                          |
| `animation-running`, `animation-paused`, `animation-play-state-<value>`                                                               | Set the animation play state.                                                                     |

The control families accept arbitrary values where their CSS property permits one, such as `animation-delay-[1.2s]`, `animation-ease-[cubic-bezier(0.2,0.8,0.2,1)]`, or `animation-play-state-[paused]`.

### Scroll-triggered controls

| Utility                           | Effect                                                   |
| --------------------------------- | -------------------------------------------------------- |
| `reveal-axis-y`, `reveal-axis-x`  | Select vertical (default) or horizontal scroll progress. |
| `reveal-from-<edge>-<percentage>` | Set the entrance threshold (top 85% by default).         |
| `reveal-to-<edge>-<percentage>`   | Set the exit threshold (bottom 15% by default).          |

Use `top` and `bottom` with vertical scrolling, or `left` and `right` with horizontal scrolling. The suffix is a percentage measured from the start of the scrollport, and arbitrary percentages such as `reveal-from-top-[82.5%]` are accepted. For both effects, arrange the thresholds so the entrance is reached before the exit. In a right-to-left horizontal scroll container, the leading and trailing edges follow the scroll container's direction.

The default playback is 400ms, ease-out, zero delay, and one iteration. Entrance animations retain their endpoints, and exit animations retain their final values. Both effects use the same timing controls. Leave the direction, repetition, and fill controls at their defaults to preserve the reversible entry and exit behavior.

### Scroll-driven controls

| Utility                            | Effect                                                                                                                    |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `scrub-axis-y`, `scrub-axis-x`     | Select vertical (default) or horizontal scroll progress.                                                                  |
| `scrub-from-<edge>-<percentage>`   | Set the element edge and scrollport coordinate at the beginning of the animation.                                         |
| `scrub-to-<edge>-<percentage>`     | Set the element edge and scrollport coordinate at the end of the animation.                                               |
| `scrub-middle-<edge>-<percentage>` | Set the shared end of the entrance and start of the exit for `animate-scrub`.                                             |
| `scrub-timeline-[--name]`          | Define a named view timeline on the source element, using its axis and viewport insets.                                   |
| `scrub-on-[--name]`                | Link a scrub animation to a named timeline.                                                                               |
| `scrub-range-[<start>_<end>]`      | Set the animation attachment range on a named or anonymous timeline, accepting CSS percentages, lengths and named ranges. |

Use `top` and `bottom` with the vertical axis or `left` and `right` with the horizontal axis. A numeric suffix is a percentage of the scrollport measured from its start edge (0 to 100), and arbitrary percentages such as `scrub-from-top-[82.5%]` are also accepted. Arrange the coordinates in descending order for a forward-moving animation, with the middle between the start and end when using both effects. The chosen edges must cross those coordinates in the same order. At the ends of the scrollable content, a threshold may be unreachable without additional space in the layout.

On a named timeline source, set the leading edge with `scrub-from-top-*` or `scrub-from-left-*` and the trailing edge with `scrub-to-bottom-*` or `scrub-to-right-*`. All linked animations share the source's axis and insets. Use `scrub-range-*` on the animated elements to select portions of the timeline. For a combined animation, the comma-separated ranges correspond to the entrance and exit, respectively.

### CSS custom properties

The utilities set non-inheriting `--xv-animation-*`, `--xv-enter-*`, `--xv-exit-*`, `--xv-loop-*`, `--xv-reveal-*`, and `--xv-scrub-*` properties. `--xv-reduced-animation-duration`, `--xv-reduced-animation-delay`, and `--xv-reduced-animation-iteration-count` inherit from the root only while reduced motion is requested. These properties are stable xvelte implementation hooks, but the public classes remain the preferred composition API.

---

## Styling and browser behavior

Entrance effects share `xv-enter`, exit effects share `xv-exit`, and loop effects share `xv-loop`, so opacity, blur, scale, rotation, and both translation axes compose on the same element. Entrance and exit animations default to `150ms`, `ease`, one iteration, normal direction, and no fill mode. Loops default to `1s ease-in-out` and infinite complete cycles. Accordion and collapsible animations default to `200ms ease-out`.

The transform keyframes own the complete `transform` property and the blur effect owns the complete `filter` property while the animation runs. Existing transforms or filters on the same element can therefore be replaced during playback; animate a wrapper when those properties must remain independent. Another utility that assigns the complete `animation` property can likewise replace these animations.

Logical `start` and `end` slides follow `dir`. Custom properties are registered at stylesheet level with `inherits: false`, so nested animations have independent effects, timing, and scrub ranges. Keep these registrations at stylesheet level when copying the styles.

Scrub animations use native `view()` timelines and named `view-timeline` sources. Their default individual attachment ranges use `entry-crossing` and `exit-crossing`, and explicit range utilities use the native `animation-range` syntax. The browser ignores animated transforms when measuring timeline progress. When the browser does not support these features, the element retains its ordinary styles. See [CSS scroll-driven timelines](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations/Timelines) for browser support and further composition.

Reveal animations use `timeline-trigger` ranges with the named `scroll` end range, `animation-trigger` playback actions, and locally scoped view timelines and triggers to keep each element independent. An internal scroll-driven animation updates only `--xv-reveal-progress` on the same view timeline, keeping Chromium's timeline active during layout-only changes as well as scrolling. The feature query covers the necessary properties and the named scroll range, and the declarations are ignored entirely when unsupported. See [CSS animation triggers](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Animation_triggers) for the native API and [browser compatibility](https://caniuse.com/mdn-css_properties_animation-trigger) for support.

---

## Accessibility

Under `prefers-reduced-motion: reduce`, ordinary time-based animations in this stylesheet use a `1ms` duration, zero delay, and one iteration. The animation still starts and ends, preserving `animationend` for primitives that coordinate presence or delayed DOM removal. The `animation-duration-*`, `animation-delay-*`, `animation-repeat-*`, and finite-loop utilities repeat those reduced-motion overrides with `!important` so their longhand declarations cannot restore motion accidentally. Scroll-triggered and scroll-driven animations are disabled and leave the element's ordinary appearance visible.

Use reveal effects on decorative or supplementary content. Opacity and transforms leave elements in the focus order and accessibility tree, so keep interactive controls visible when focused and preserve the ordinary appearance as the accessible fallback.

Do not use animation as the only indication of a state change. Preserve focus, announcements, labels, and visibility independently of the visual effect. Avoid indefinite movement except for concise progress feedback, and make decorative blinking content hidden from assistive technology.

---

## Localization

Animations contains no human-readable copy and requires no localization messages. Logical slide directions respond to the document or element direction; physical left and right directions intentionally do not.

---

## Dependencies

Animations requires Tailwind CSS 4. Install it as a development dependency when the app does not already provide it:

```sh
# Bun
bun add -D tailwindcss

# npm
npm install -D tailwindcss

# pnpm
pnpm add -D tailwindcss
```

Copy `animations.css` and `animations.md` into `src/lib/styles`, then add the import shown in [Import](#import). No animation package is required. The style uses Tailwind's spacing, duration, easing, rotation, blur, and translation values; `--tw-duration` and `--tw-ease` remain compatibility fallbacks for existing Tailwind classes. It requires no xvelte semantic color, icon, JavaScript helper, component, hook, attachment, context module, localization message, or additional shared style.

Accordion and collapsible presets require a component or primitive that provides one of the supported measured-height variables. Copy the relevant xvelte component and follow its own guide instead of assuming that a height variable exists globally.

The horizontal example uses the optional Scroll Area component. Copy `src/lib/components/ui/scroll-area` and follow its `scroll-area.md` guide if you want to use that example.

---

## Credits

The entrance, exit, disclosure, and caret foundations are adapted from [tw-animate-css 1.4.0](https://github.com/Wombosvideo/tw-animate-css/tree/v1.4.0), originally created by Luca Bosin/Wombosvideo and distributed under the MIT License. Xvelte adds its own namespaced internals, animation-only controls, complete-cycle loop API, and automatic reduced-motion behavior; the repository-level `LICENSE` retains the upstream copyright notice.

---

## File organization

| File             | Responsibility                                                                                              |
| ---------------- | ----------------------------------------------------------------------------------------------------------- |
| `animations.css` | Registered properties, theme values, keyframes, ready-to-use animations, and composable Tailwind utilities. |
| `animations.md`  | Installation, complete utility families, behavior, limitations, dependencies, and examples.                 |

`animations.css` is the source of truth for the available classes, keyframes, and custom properties.
