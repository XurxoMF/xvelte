# Select

An accessible custom select menu for choosing one or several values from a list. It supports controlled value and open state, keyboard navigation and typeahead, grouped and disabled options, forms, long scrollable lists, portals, collision-aware positioning, and custom item rendering through Bits UI.

Use Select when the option list needs custom styling or richer composition. Use radio controls when a short list should remain visible, Combobox when people need to filter many options, and a native select when native mobile behavior or minimal JavaScript is the priority.

## Import

```svelte
<script lang="ts">
	import * as Select from "@xurxomf/xvelte/components/select";
</script>
```

`index.ts` exports `Root`, `Trigger`, `Content`, `Item`, `Group`, `GroupHeading`, `Label`, `Separator`, `ScrollUpButton`, `ScrollDownButton`, and `Portal`, together with a matching props type for every part.

The local component does not export a `Value` part. The app renders placeholder or selected text inside Trigger.

## Anatomy

```svelte
<Select.Root type="single">
	<Select.Trigger>Selected value or placeholder</Select.Trigger>
	<Select.Content>
		<Select.Group>
			<Select.GroupHeading>Group name</Select.GroupHeading>
			<Select.Item value="one" label="One">One</Select.Item>
		</Select.Group>
	</Select.Content>
</Select.Root>
```

Content creates Portal, the positioned primitive content, both scroll buttons, and Viewport internally. Item creates its selection indicator and text wrapper. Use `GroupHeading` for a heading tied to Bits UI group semantics; `Label` is a plain styled `<div>` for visual labels only.

## Basic usage

```svelte
<script lang="ts">
	import * as Select from "@xurxomf/xvelte/components/select";

	const themes = [
		{ value: "light", label: "Light" },
		{ value: "dark", label: "Dark" },
		{ value: "system", label: "System" }
	];

	let value = $state("");
	const triggerText = $derived(themes.find((theme) => theme.value === value)?.label ?? "Select a theme");
</script>

<Select.Root type="single" bind:value items={themes}>
	<Select.Trigger class="w-48" aria-label="Theme">{triggerText}</Select.Trigger>
	<Select.Content>
		{#each themes as theme (theme.value)}
			<Select.Item value={theme.value} label={theme.label}>{theme.label}</Select.Item>
		{/each}
	</Select.Content>
</Select.Root>
```

Passing the same `items` array to Root enables closed-trigger typeahead and form autofill for single selection. It does not render options; Item components are still required.

## Examples

### Grouped and disabled options

```svelte
<Select.Root type="single" bind:value={timezone}>
	<Select.Trigger class="w-72" aria-label="Time zone">{timezone || "Select a time zone"}</Select.Trigger>
	<Select.Content class="max-h-72">
		<Select.Group>
			<Select.GroupHeading>Europe</Select.GroupHeading>
			<Select.Item value="Europe/Madrid" label="Madrid">Madrid</Select.Item>
			<Select.Item value="Europe/London" label="London">London</Select.Item>
		</Select.Group>

		<Select.Separator />

		<Select.Group>
			<Select.GroupHeading>Americas</Select.GroupHeading>
			<Select.Item value="America/New_York" label="New York">New York</Select.Item>
			<Select.Item value="America/Los_Angeles" label="Los Angeles" disabled>Los Angeles — unavailable</Select.Item>
		</Select.Group>
	</Select.Content>
</Select.Root>
```

Long content scrolls inside the internal Viewport; the up and down controls appear according to Bits UI state.

### Multiple selection

```svelte
<script lang="ts">
	import * as Select from "@xurxomf/xvelte/components/select";

	let permissions = $state<string[]>([]);
	const summary = $derived(permissions.length ? `${permissions.length} selected` : "Select permissions");
</script>

<Select.Root type="multiple" bind:value={permissions}>
	<Select.Trigger class="w-56" aria-label="Permissions">{summary}</Select.Trigger>
	<Select.Content>
		<Select.Item value="read" label="Read">Read</Select.Item>
		<Select.Item value="comment" label="Comment">Comment</Select.Item>
		<Select.Item value="edit" label="Edit">Edit</Select.Item>
	</Select.Content>
</Select.Root>
```

Multiple mode keeps the menu open according to Bits UI behavior and uses a string array. Root's `items` typeahead option is only effective for single selection.

### Form field

```svelte
<form method="POST" class="space-y-2">
	<label id="language-label">Preferred language</label>

	<Select.Root type="single" name="language" bind:value={language} required>
		<Select.Trigger class="w-full" aria-labelledby="language-label">{language || "Select a language"}</Select.Trigger>
		<Select.Content>
			<Select.Item value="gl" label="Galego">Galego</Select.Item>
			<Select.Item value="en" label="English">English</Select.Item>
		</Select.Content>
	</Select.Root>

	<button type="submit">Save</button>
</form>
```

Bits UI creates the hidden form input when `name` is provided. Keep a real visible label or an equivalent accessible name on Trigger.

### Controlled open state and deselection

```svelte
<Select.Root type="single" bind:open bind:value allowDeselect onOpenChangeComplete={(open) => console.info("Animation complete", open)}>
	<Select.Trigger aria-label="Assignee">{assigneeLabel}</Select.Trigger>
	<Select.Content>
		<Select.Item value="ana" label="Ana">Ana</Select.Item>
		<Select.Item value="xoan" label="Xoán">Xoán</Select.Item>
	</Select.Content>
</Select.Root>
```

With `allowDeselect`, choosing the current item again clears a single value.

### Custom item content

```svelte
<Select.Item value="production" label="Production">
	{#snippet children({ selected })}
		<span class="flex items-center gap-2">
			<span class="size-2 rounded-full bg-primary" aria-hidden="true"></span>
			Production{selected ? " — selected" : ""}
		</span>
	{/snippet}
</Select.Item>
```

The local Item keeps its own check indicator and text wrapper. Its snippet receives `selected` and `highlighted` from Bits UI.

## Public API

Select wraps the installed stable `bits-ui@2.18.1` primitive. The tables document every local part and adaptation while summarizing inherited behavior; see the complete [Bits UI Select API](https://bits-ui.com/docs/components/select#api-reference). The component's `index.ts`, exported types, and source are the source of truth.

### `Select.Root`

Type: `RootProps`, equal to Bits UI `Select.RootProps`.

| Prop                   | Type                            | Default     | Behavior                                                       |
| ---------------------- | ------------------------------- | ----------- | -------------------------------------------------------------- |
| `type`                 | `"single" \| "multiple"`        | Required    | Selects `string` or `string[]` value behavior.                 |
| `value`                | `string \| string[]`            | Empty       | Bindable selection matching `type`.                            |
| `open`                 | `boolean`                       | `false`     | Bindable menu visibility.                                      |
| `onValueChange`        | `(value) => void`               | —           | Runs when the selection changes.                               |
| `onOpenChange`         | `(open: boolean) => void`       | —           | Runs as visibility changes.                                    |
| `onOpenChangeComplete` | `(open: boolean) => void`       | —           | Runs after the open/close animation completes.                 |
| `disabled`             | `boolean`                       | `false`     | Disables Trigger and Items.                                    |
| `required`             | `boolean`                       | `false`     | Enables hidden-input form validation.                          |
| `name`                 | `string`                        | —           | Creates a hidden form input.                                   |
| `autocomplete`         | HTML autocomplete value         | —           | Forwarded to the hidden input.                                 |
| `loop`                 | `boolean`                       | `false`     | Loops keyboard navigation.                                     |
| `scrollAlignment`      | `"nearest" \| "center"`         | `"nearest"` | Controls how highlighted items scroll into view.               |
| `items`                | `{ value; label; disabled? }[]` | —           | Enables closed-trigger typeahead and autofill for single mode. |
| `allowDeselect`        | `boolean`                       | `false`     | Allows a selected single item to clear itself.                 |
| `children`             | `Snippet`                       | —           | Renders Trigger and Content under shared state.                |

### `Select.Trigger`

Type: `TriggerProps`, based on Bits UI `TriggerProps` with `child` removed, plus local `size`.

| Prop       | Type                        | Default     | Behavior                                                                         |
| ---------- | --------------------------- | ----------- | -------------------------------------------------------------------------------- |
| `size`     | `"sm" \| "default"`         | `"default"` | Selects 28 or 32-pixel trigger height and local radius.                          |
| `children` | `Snippet`                   | —           | App-owned selected text or placeholder, rendered before the fixed selector icon. |
| `ref`      | `HTMLButtonElement \| null` | `null`      | Bindable trigger button.                                                         |

Native button attributes and ARIA attributes are forwarded. The trigger sets `data-size` and owns `SelectorIcon`.

### `Select.Content`

Type: `ContentProps`, based on Bits UI `ContentProps` with `child` removed, plus `portalProps`.

| Prop            | Type                           | Default | Behavior                                                                                  |
| --------------- | ------------------------------ | ------- | ----------------------------------------------------------------------------------------- |
| `portalProps`   | `PortalProps` without snippets | —       | Configures or disables/re-targets the generated Portal according to Bits UI's portal API. |
| `sideOffset`    | `number`                       | `4`     | Distance from Trigger in pixels.                                                          |
| `preventScroll` | `boolean`                      | `true`  | Locks outside document scrolling while open.                                              |
| `children`      | `Snippet`                      | —       | Groups, headings, separators, and Items rendered in the internal Viewport.                |
| `ref`           | `HTMLDivElement \| null`       | `null`  | Bindable positioned content.                                                              |

Content also inherits Bits UI floating-position options such as `side`, `align`, collision handling, sticky behavior, and escape/outside interaction callbacks. It always creates ScrollUpButton, Viewport, and ScrollDownButton. Viewport applies one `p-1` inset to grouped and ungrouped items. Horizontal separators span the Viewport and leave 4 px above and below.

### Item and grouping parts

| Part and type                        | Local/inherited API                                                                                                                                                                                        |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Item` — `ItemProps`                 | Requires `value`; accepts `label`, `disabled`, `onHighlight`, `onUnhighlight`, `ref`, native div attributes, and a `children({ selected, highlighted })` snippet. `child` is removed. Falls back to `label |     | value`and owns`CheckIcon`. |
| `Group` — `GroupProps`               | Bits UI group with `children`, `child`, `ref`, and native div attributes; adds a scroll margin and slot.                                                                                                   |
| `GroupHeading` — `GroupHeadingProps` | Bits UI semantic group heading with `children`, `child`, `ref`, and native div attributes.                                                                                                                 |
| `Label` — `LabelProps`               | Local plain `<div>` with native attributes, `children`, and bindable `ref`; visual only and not wired to group semantics.                                                                                  |
| `Separator` — `SeparatorProps`       | Reuses the xvelte Separator with its inherited orientation/decorative/native API and overrides the slot to `select-separator`.                                                                             |

### Portal and scroll parts

| Part and type                                | Local/inherited API                                                                                                                    |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `Portal` — `PortalProps`                     | Forwards the complete Bits UI Portal API, including target and disabled behavior. Content normally creates it through `portalProps`.   |
| `ScrollUpButton` — `ScrollUpButtonProps`     | Bits UI scroll control with `delay(tick)`, `ref`, and native div attributes; custom snippets are removed and `ChevronUpIcon` is fixed. |
| `ScrollDownButton` — `ScrollDownButtonProps` | Same API and adaptation, with fixed `ChevronDownIcon`.                                                                                 |

## Styling and DOM contract

| Part           | Stable `data-slot`                                     | Noteworthy local hooks                                                    |
| -------------- | ------------------------------------------------------ | ------------------------------------------------------------------------- |
| Trigger        | `select-trigger`                                       | `data-size`, focus/invalid states, placeholder text, fixed selector icon. |
| Content        | `select-content`                                       | Floating side attributes, open/closed animation, popover tokens.          |
| Group          | `select-group`                                         | Scroll margin.                                                            |
| GroupHeading   | `select-group-heading`                                 | Muted 12-pixel heading.                                                   |
| Label          | `select-label`                                         | Muted plain visual label.                                                 |
| Item           | `select-item`                                          | Highlighted, disabled, and selected primitive state.                      |
| Separator      | `select-separator`                                     | Reused component boundary.                                                |
| Scroll buttons | `select-scroll-up-button`, `select-scroll-down-button` | Popover background and fixed chevrons.                                    |

Bits UI's internal Viewport has no local slot but receives anchor-derived `--bits-select-anchor-height` and `--bits-select-anchor-width` sizing. Content uses dependency-owned positioning variables and `data-side`; Portal renders outside the source DOM by default.

Every styled part merges `class` with `cn()`. Root and Portal have no visual class. Do not target private Viewport markup when a public Content or Item hook is sufficient.

## Accessibility

Bits UI supplies trigger/listbox semantics, active descendant handling, selection state, typeahead, keyboard navigation, escape/outside dismissal, and focus restoration. Trigger needs an accessible name even when visible placeholder text is present. `GroupHeading` should identify grouped options; `Label` is only presentational.

Do not place interactive controls inside Item. Keep every value stable and unique, provide an accurate `label` for typeahead when rendered content contains extra markup, and ensure disabled state is apparent in text when its reason matters. Test single and multiple selection with keyboard and assistive technology.

## Localization

Select contains no built-in human-readable copy and requires no localization messages. The app supplies and translates Trigger placeholder/summary text, option labels, group headings, disabled explanations, and validation messages.

The `value` strings submitted to forms are implementation values and normally remain untranslated; `label` and visible children are user-facing.

## Credits

The component structure and styling are adapted from [shadcn-svelte Select](https://www.shadcn-svelte.com/docs/components/select).
