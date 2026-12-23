# Bubble

Conversational content surfaces with seven semantic variants, logical alignment, grouping, reactions, and polymorphic links or buttons. Use Bubble for a framed message surface or short conversational choice; use Message when avatars, sender metadata, status, or message-level actions are also required.

## Import

```svelte
<script lang="ts">
	import * as Bubble from "@xurxomf/xvelte/components/bubble";
</script>
```

The component's `index.ts` exports `Root`, `Group`, `Content`, `Reactions`, their named props and variant types, `rootVariants`, and `reactionsVariants`.

---

## Anatomy

```svelte
<Bubble.Group>
	<Bubble.Root>
		<Bubble.Content />
		<Bubble.Reactions />
	</Bubble.Root>
</Bubble.Group>
```

`Group` is optional. Place `Reactions` inside the corresponding `Root` because its position is anchored to that root.

---

## Basic usage

```svelte
<Bubble.Root variant="muted">
	<Bubble.Content>I checked the project and found three affected files.</Bubble.Content>
</Bubble.Root>
```

---

## Examples

### Alignment and grouping

```svelte
<Bubble.Group>
	<Bubble.Root align="end">
		<Bubble.Content>Run the checks.</Bubble.Content>
	</Bubble.Root>
	<Bubble.Root align="end" variant="tinted">
		<Bubble.Content>The checks passed.</Bubble.Content>
	</Bubble.Root>
</Bubble.Group>
```

`align` is logical: `end` follows the document direction. A root inside `Message.Root align="end"` also aligns to the end automatically.

### Reactions

```svelte
<Bubble.Root variant="muted">
	<Bubble.Content>The preview is ready.</Bubble.Content>
	<Bubble.Reactions side="bottom" align="end" role="img" aria-label="Reactions: thumbs up and fire">
		<span>👍</span>
		<span>🔥</span>
	</Bubble.Reactions>
</Bubble.Root>
```

Reactions overlap the root edge. Leave enough vertical space between adjacent conversation rows.

### Link or button content

```svelte
<Bubble.Root variant="outline" align="end">
	<Bubble.Content>
		{#snippet child({ props })}
			<a href="/account/recovery" {...props}>I forgot my password</a>
		{/snippet}
	</Bubble.Content>
</Bubble.Root>
```

The `child` snippet receives the complete content props. Spread them onto exactly one native or component-owned element.

---

## Public API

The component's `index.ts` and exported types are the source of truth.

### Root

`RootProps` extends native `div` attributes and exposes a bindable `ref`.

| Prop       | Type                                                                                  | Default     | Description                                                                                        |
| ---------- | ------------------------------------------------------------------------------------- | ----------- | -------------------------------------------------------------------------------------------------- |
| `variant`  | `"default" \| "secondary" \| "muted" \| "tinted" \| "outline" \| "ghost" \| "danger"` | `"default"` | Semantic visual treatment. `danger` is xvelte's local name for the upstream destructive treatment. |
| `align`    | `"start" \| "end"`                                                                    | `"start"`   | Logical inline alignment.                                                                          |
| `ref`      | `HTMLDivElement \| null`                                                              | `null`      | Bindable root element.                                                                             |
| `children` | `Snippet`                                                                             | —           | Root contents.                                                                                     |
| `class`    | `string`                                                                              | —           | Classes merged after the generated variant classes.                                                |

`rootVariants`, `RootVariants`, and `RootAlignments` are exported for typed composition.

### Content

`ContentProps` extends native `div` attributes. Without `child`, Content renders a `div` and binds `ref`. With `child`, the caller renders the element and must spread the received `props`; `ref` cannot bind to that caller-owned element.

| Prop       | Type                     | Default | Description                                              |
| ---------- | ------------------------ | ------- | -------------------------------------------------------- |
| `child`    | `Snippet<[{ props }]>`   | —       | Delegates rendering to a link, button, or other element. |
| `ref`      | `HTMLDivElement \| null` | `null`  | Bindable only for the default `div`.                     |
| `children` | `Snippet`                | —       | Content rendered by the default element.                 |
| `class`    | `string`                 | —       | Additional content classes.                              |

### Reactions

`ReactionsProps` extends native `div` attributes and forwards `role`, `aria-label`, handlers, and remaining attributes.

| Prop       | Type                     | Default    | Description                               |
| ---------- | ------------------------ | ---------- | ----------------------------------------- |
| `side`     | `"top" \| "bottom"`      | `"bottom"` | Vertical edge used as the anchor.         |
| `align`    | `"start" \| "end"`       | `"end"`    | Logical position along that edge.         |
| `ref`      | `HTMLDivElement \| null` | `null`     | Bindable reaction container.              |
| `children` | `Snippet`                | —          | Emoji, counters, or controls.             |
| `class`    | `string`                 | —          | Classes merged after `reactionsVariants`. |

`reactionsVariants`, `ReactionsSides`, and `ReactionsAlignments` are exported.

### Group

`GroupProps` extends native `div` attributes. It renders a vertical stack, forwards all attributes, and exposes bindable `ref`, `children`, and `class` props.

---

## Styling and DOM contract

| Part        | Element                       | Stable hooks                                                       |
| ----------- | ----------------------------- | ------------------------------------------------------------------ |
| `Root`      | `div`                         | `data-slot="bubble"`, `data-variant`, `data-align`, `group/bubble` |
| `Content`   | `div` or caller-owned element | `data-slot="bubble-content"`                                       |
| `Reactions` | `div`                         | `data-slot="bubble-reactions"`, `data-side`, `data-align`          |
| `Group`     | `div`                         | `data-slot="bubble-group"`                                         |

Roots size to their content up to 80% of the row; `ghost` removes that maximum and the frame. Root variants style the direct Content child. `class` values are merged with `cn()`, so later conflicting Tailwind utilities win. The semantic tokens are `primary`, `primary-foreground`, `secondary`, `secondary-foreground`, `foreground`, `background`, `muted`, `border`, `input`, `card`, and `danger`.

---

## Accessibility

Bubble is a presentational surface and adds no conversation, list, article, or live-region semantics. Put those semantics on the surrounding feature.

- Give a static emoji reaction row `role="img"` and an `aria-label` describing the complete reaction summary. This prevents each glyph and counters such as `+2` from being read without context.
- Render interactive reactions as real buttons and label icon-only controls.
- Use `child` to render clickable content as a real `button` or `a`; do not attach click behavior to the default `div`.
- Pair tone variants—especially `danger`—with explicit text or an icon so color is not the only signal.
- The shared global `*:focus-visible` rule provides the focus treatment for delegated links and buttons.

---

## Localization

Bubble contains no built-in human-readable copy and imports no localization messages. The app supplies and translates message text, choices, reaction labels, counters, and action labels. `align` and reaction alignment use logical directions and follow the document's `dir` value.

---

## Credits

Bubble is adapted from the [shadcn-svelte Bubble component](https://www.shadcn-svelte.com/docs/components/bubble). Its filenames, exported type names, semantic `danger` variant, logical reaction placement, focus handling, and inline style integration follow xvelte's local conventions.

---
