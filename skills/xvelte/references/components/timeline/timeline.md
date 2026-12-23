# Timeline

A presentational compound component for arranging dated events along a vertical line. It provides item spacing, a customizable marker, semantic title typography, date and description text, and native attribute forwarding while leaving timeline data and interaction to the app.

Use Timeline for chronological histories, activity feeds, release notes, or process milestones. Use Stepper for an interactive multi-stage workflow and a normal list when chronology does not need a visual axis.

## Import

```svelte
<script lang="ts">
	import * as Timeline from "@xurxomf/xvelte/components/timeline";
</script>
```

`index.ts` exports `Root`, `Item`, `Separator`, `Content`, `Title`, `Date`, and `Description`, together with a matching props type for each part.

## Anatomy

```svelte
<Timeline.Root>
	<Timeline.Item>
		<Timeline.Separator />
		<Timeline.Content>
			<Timeline.Date>Date</Timeline.Date>
			<Timeline.Title>Event title</Timeline.Title>
			<Timeline.Description>Event details</Timeline.Description>
		</Timeline.Content>
	</Timeline.Item>
</Timeline.Root>
```

Root draws the continuous line. Separator sits over it and renders a small primary dot unless custom children are supplied.

## Basic usage

```svelte
<script lang="ts">
	import * as Timeline from "@xurxomf/xvelte/components/timeline";

	const events = [
		{ date: "12 August 2026", title: "Order placed", description: "We received your order." },
		{ date: "13 August 2026", title: "Order shipped", description: "The parcel left the warehouse." }
	];
</script>

<Timeline.Root role="list" aria-label="Order history">
	{#each events as event (event.title)}
		<Timeline.Item role="listitem">
			<Timeline.Separator aria-hidden="true" />
			<Timeline.Content>
				<Timeline.Date>{event.date}</Timeline.Date>
				<Timeline.Title>{event.title}</Timeline.Title>
				<Timeline.Description>{event.description}</Timeline.Description>
			</Timeline.Content>
		</Timeline.Item>
	{/each}
</Timeline.Root>
```

Root and Item are divs, so add list roles when the events should be exposed as a list.

## Examples

### Semantic date element

Date renders a paragraph. Place a native `<time>` inside it when a machine-readable date is available:

```svelte
<Timeline.Date>
	<time datetime="2026-08-13">13 August 2026</time>
</Timeline.Date>
```

### Custom marker

```svelte
<Timeline.Separator class="border-primary bg-primary text-primary-foreground">
	<span aria-hidden="true">✓</span>
</Timeline.Separator>
```

Custom children completely replace the default inner dot. Keep decorative markers hidden or provide equivalent text in Content.

### Current event

```svelte
<Timeline.Item aria-current="step">
	<Timeline.Separator class="ring-4 ring-primary/20" aria-hidden="true" />
	<Timeline.Content>
		<Timeline.Date>Today</Timeline.Date>
		<Timeline.Title>In transit</Timeline.Title>
		<Timeline.Description>Your parcel is moving through the network.</Timeline.Description>
	</Timeline.Content>
</Timeline.Item>
```

State is app-owned; Timeline adds no active or completed props.

## Public API

Timeline is local native markup. Each props type accepts the corresponding native attributes, `children`, a mergeable `class`, and bindable `ref`. The component's `index.ts`, exported types, and source are the source of truth.

| Part and type                      | Element | Local behavior                                                                                 |
| ---------------------------------- | ------- | ---------------------------------------------------------------------------------------------- |
| `Root` — `RootProps`               | `div`   | Relative vertical flex container plus an absolute one-pixel line at 11.5 pixels from the left. |
| `Item` — `ItemProps`               | `div`   | Relative flex row, 2rem bottom padding except for the final item, and `group` class.           |
| `Separator` — `SeparatorProps`     | `div`   | 1.5rem circular bordered marker over the line; renders children or a default primary dot.      |
| `Content` — `ContentProps`         | `div`   | Flexible vertical content with left margin, small gap, and top alignment.                      |
| `Date` — `DateProps`               | `p`     | Muted extra-small date line.                                                                   |
| `Title` — `TitleProps`             | `h3`    | Small semibold heading.                                                                        |
| `Description` — `DescriptionProps` | `p`     | Muted small supporting text.                                                                   |

All remaining native attributes and handlers are forwarded. Classes merge after local defaults with `cn()`.

## Styling and DOM contract

Stable hooks are `data-slot="timeline"`, `timeline-item`, `timeline-separator`, `timeline-content`, `timeline-date`, `timeline-title`, and `timeline-description`.

The continuous line and default inner dot have no separate slots. The line uses `border`, while the marker uses `background`, `border`, `primary`, and shadow styling. Root is fixed to a left-aligned vertical layout; alternate axes require app CSS or a future component API.

## Accessibility

The local composition is visual and does not add list semantics automatically. Use `role="list"` and `role="listitem"`, or wrap events in native list markup outside the component when the collection should be announced as a list. Title is always an `h3`, so ensure it fits the page heading hierarchy.

Use native `<time datetime>` for machine-readable dates. Decorative separators and icons should be hidden from assistive technology, and state such as current/completed must also be expressed in text or ARIA rather than color alone.

## Localization

Timeline contains no built-in copy and requires no localization messages. The app supplies and translates titles, descriptions, relative-date wording, accessible labels, and date/time formatting.

## Credits

The component structure and presentation are adapted from [more-shadcn-svelte Timeline](https://more-shadcn.noair.fun/docs/components/timeline).
