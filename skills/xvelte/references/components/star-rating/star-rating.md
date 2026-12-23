# Star Rating

An accessible rating input that renders full, half, and empty semantic star icons on top of Bits UI Rating Group. It supports bindable numeric values, half steps, read-only and disabled states, hover previews, forms, orientation-aware keyboard navigation, and customizable star count.

Use Star Rating when people assign or review a bounded preference score. Use Slider for a continuous numeric scale, Radio Group when every labelled choice must remain explicit, and a plain text value when the rating is display-only and stars would add no meaning.

## Import

```svelte
<script lang="ts">
	import * as StarRating from "@xurxomf/xvelte/components/star-rating";
</script>
```

`index.ts` exports `Root`, `Star`, `RootProps`, and `StarProps`.

## Anatomy

Root provides an `items` array to its child snippet. Render one Star for each item and pass both values unchanged:

```svelte
<StarRating.Root>
	{#snippet children({ items })}
		{#each items as { index, state } (index)}
			<StarRating.Star {index} {state} />
		{/each}
	{/snippet}
</StarRating.Root>
```

`state` is `active`, `partial`, or `inactive`. Passing the Root-provided state keeps the local icon fill synchronized with Bits UI's value and hover preview.

## Basic usage

```svelte
<script lang="ts">
	import * as StarRating from "@xurxomf/xvelte/components/star-rating";

	let rating = $state(3);
</script>

<div>
	<p id="rating-label">Your rating: {rating} out of 5</p>

	<StarRating.Root bind:value={rating} aria-labelledby="rating-label">
		{#snippet children({ items })}
			{#each items as { index, state } (index)}
				<StarRating.Star {index} {state} />
			{/each}
		{/snippet}
	</StarRating.Root>
</div>
```

The default maximum is five and the default value is zero.

## Examples

### Half-star ratings

```svelte
<StarRating.Root bind:value={rating} allowHalf aria-label="Product rating">
	{#snippet children({ items })}
		{#each items as { index, state } (index)}
			<StarRating.Star {index} {state} />
		{/each}
	{/snippet}
</StarRating.Root>

<p>{rating.toFixed(1)} out of 5</p>
```

Partial fill mirrors correctly in LTR and RTL layouts. Bits UI determines half steps from pointer position and keyboard behavior.

### Read-only display

```svelte
<div class="flex items-center gap-2">
	<StarRating.Root value={4.5} allowHalf readonly aria-label="Average rating: 4.5 out of 5">
		{#snippet children({ items })}
			{#each items as { index, state } (index)}
				<StarRating.Star {index} {state} />
			{/each}
		{/snippet}
	</StarRating.Root>

	<span>4.5 from 128 reviews</span>
</div>
```

Keep a numeric value visible when precision matters. `readonly` preserves a rating display without allowing changes.

### Custom maximum and size

```svelte
<StarRating.Root bind:value={difficulty} max={10} aria-label="Difficulty">
	{#snippet children({ items })}
		{#each items as { index, state } (index)}
			<StarRating.Star {index} {state} class="size-4" />
		{/each}
	{/snippet}
</StarRating.Root>
```

Root creates `max` item descriptors; do not hard-code a different number of Star components.

### Form submission and localized value text

```svelte
<form method="POST">
	<StarRating.Root
		bind:value={serviceRating}
		name="serviceRating"
		required
		aria-label="Service rating"
		aria-valuetext={(value, max) => `${value} de ${max} estrelas`}
	>
		{#snippet children({ items })}
			{#each items as { index, state } (index)}
				<StarRating.Star {index} {state} />
			{/each}
		{/snippet}
	</StarRating.Root>

	<button type="submit">Send review</button>
</form>
```

Bits UI renders the hidden input only when `name` is provided.

## Public API

Star Rating wraps the installed stable `bits-ui@2.18.1` Rating Group. The tables describe the local parts and important inherited behavior; see the complete [Bits UI Rating Group API](https://bits-ui.com/docs/components/rating-group#api-reference). The component's `index.ts`, exported types, and source are the source of truth.

### `StarRating.Root`

Type: `RootProps`, equal to Bits UI `RatingGroupRootProps`.

| Prop                 | Type                                 | Default                      | Behavior                                                                                |
| -------------------- | ------------------------------------ | ---------------------------- | --------------------------------------------------------------------------------------- |
| `value`              | `number`                             | `0`                          | Bindable current rating.                                                                |
| `onValueChange`      | `(value: number) => void`            | —                            | Runs when the rating changes.                                                           |
| `min`                | `number`                             | `0`                          | Minimum allowed rating.                                                                 |
| `max`                | `number`                             | `5`                          | Maximum value and number of generated item descriptors.                                 |
| `allowHalf`          | `boolean`                            | `false`                      | Enables half-step values and partial states.                                            |
| `hoverPreview`       | `boolean`                            | `true`                       | Temporarily previews pointer-hover values; touch is ignored.                            |
| `readonly`           | `boolean`                            | `false`                      | Prevents changes while preserving display semantics.                                    |
| `disabled`           | `boolean`                            | `false`                      | Disables the complete group and fades local stars.                                      |
| `orientation`        | `"horizontal" \| "vertical"`         | `"horizontal"`               | Controls keyboard direction. Local Root remains a flex row unless its class is changed. |
| `name`               | `string`                             | —                            | Creates a hidden form input.                                                            |
| `required`           | `boolean`                            | `false`                      | Adds form validation; supply `name` as well.                                            |
| `aria-valuetext`     | `string \| ((value, max) => string)` | English `"value out of max"` | Describes the numeric rating to assistive technology.                                   |
| `children` / `child` | `Snippet<[{ items, value, max }]>`   | —                            | Renders Star items from the primitive-generated state.                                  |
| `ref`                | `HTMLDivElement \| null`             | `null`                       | Bindable group element inherited and forwarded through rest props.                      |

Root forwards native `<div>` attributes. Its local defaults explicitly set `value=0`, `max=5`, and `orientation="horizontal"` before forwarding them.

### `StarRating.Star`

Type: `StarProps`, based on Bits UI `RatingGroupItemProps` with required local visual state.

| Prop       | Type                                  | Default  | Behavior                                                                               |
| ---------- | ------------------------------------- | -------- | -------------------------------------------------------------------------------------- |
| `index`    | `number`                              | Required | Zero-based primitive item index. Pass it from Root's `items`.                          |
| `state`    | `"active" \| "partial" \| "inactive"` | Required | Controls full, split, or empty local icon fill. Pass it from the same item descriptor. |
| `disabled` | `boolean \| null`                     | `false`  | Disables this rating item.                                                             |
| `ref`      | `HTMLDivElement \| null`              | `null`   | Bindable primitive item element.                                                       |
| `class`    | `string`                              | —        | Merges after local size, color, and focus classes.                                     |

Star forwards native `<div>` attributes and Bits UI's `child`/`children` options through rest props, but the local component already renders its icon content as the primitive's normal children. Treat custom primitive snippets as advanced and test that they do not replace the required star visuals.

## Styling and DOM contract

| Part | Stable hook                    | Local styling                                                                       |
| ---- | ------------------------------ | ----------------------------------------------------------------------------------- |
| Root | `data-slot="star-rating"`      | `group`, row flex, 0.25rem gap, rounded outline container.                          |
| Star | `data-slot="star-rating-star"` | 1.25rem square and semantic primary color; the global focus rule supplies its halo. |

Each Star renders one full outline icon. `active` fills that icon; `partial` overlays a stroke-free copy clipped to the direction-appropriate half, avoiding a visible center seam. Bits UI supplies dependency-owned `data-state` and disabled/ARIA state.

Root and Star classes pass through `cn()`. Internal SVG layers have no public slot; customize their inherited color and the Star container rather than targeting vendor path markup.

## Accessibility

Bits UI supplies rating-group semantics, numeric value attributes, item focus and selection, orientation-aware arrow navigation, read-only and disabled behavior, and form integration. Give Root an accessible name with visible text, `aria-label`, or `aria-labelledby`.

Translate `aria-valuetext`: the dependency's default sentence is English. Do not use stars without a numeric or textual explanation when the score must be interpreted precisely. Keep focus rings visible and do not pass mismatched `index` or `state` values to Star.

## Localization

The local components contain no Paraglide messages. Bits UI's default `aria-valuetext` is equivalent to `"{value} out of {max}"`; pass a translated string-producing function for non-English interfaces.

The app also supplies and translates visible labels, review counts, scale explanations, validation errors, and submit actions.

## Credits

The component structure and star presentation are adapted from [shadcn-svelte-extras Star Rating](https://shadcn-svelte-extras.com/docs/components/star-rating).
