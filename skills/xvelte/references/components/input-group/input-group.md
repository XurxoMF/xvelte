# Input Group

A compound field container that places text, metadata, buttons, and other supporting content around a native input or textarea while presenting one shared border and focus treatment. It supports inline prefixes and suffixes, full-width block add-ons, compact action buttons, controlled values, invalid and disabled states, and app-owned content.

Use Input Group when a field needs a unit, domain, result count, action, status, or short instruction inside the same visual container. Do not use it merely to place a label or error beside a field, or to hide a complex toolbar inside an input. Keep essential instructions and validation messages visible outside the group, and use dedicated components for selects, comboboxes, segmented controls, or other interaction patterns.

## Import

Import every public part through the component's `index.ts`:

```svelte
<script lang="ts">
	import * as InputGroup from "@xurxomf/xvelte/components/input-group";
</script>
```

The namespace exports `Root`, `Addon`, and `Text`, plus `RootProps`, `AddonProps`, and `TextProps`. Compose them with the standard Input, Textarea, and Button components.

## Anatomy

Root provides the shared border and state styling. Add one control and any supporting Addons:

```svelte
<script lang="ts">
	import * as Input from "@xurxomf/xvelte/components/input";
	import * as InputGroup from "@xurxomf/xvelte/components/input-group";
</script>

<InputGroup.Root>
	<InputGroup.Addon>
		<InputGroup.Text>https://</InputGroup.Text>
	</InputGroup.Addon>

	<Input.Root aria-label="Website domain" placeholder="example.com" />

	<InputGroup.Addon align="inline-end">
		<InputGroup.Text>.com</InputGroup.Text>
	</InputGroup.Addon>
</InputGroup.Root>
```

The usual composition is:

```text
Root
├── Addon (optional prefix, suffix, header, or footer)
│   ├── Text (optional)
│   └── Button (optional)
└── Input or Textarea
```

Root's selectors expect Input, Textarea, and Addon to be direct children. Addons use CSS order classes, so they can be declared before or after the control, but keeping DOM order aligned with the visual and reading order is easier to understand and more accessible.

Use one primary Input or Textarea per Root. Root has `role="group"`, but it does not label the control, combine values, manage form state, or provide component context.

## Basic usage

This example binds the field value while presenting a non-editable URL scheme:

```svelte
<script lang="ts">
	import * as Input from "@xurxomf/xvelte/components/input";
	import * as InputGroup from "@xurxomf/xvelte/components/input-group";

	let domain = $state("");
</script>

<div class="grid max-w-sm gap-1.5">
	<label for="website-domain" class="text-sm font-medium">Website</label>

	<InputGroup.Root>
		<InputGroup.Addon>
			<InputGroup.Text>https://</InputGroup.Text>
		</InputGroup.Addon>

		<Input.Root id="website-domain" name="domain" placeholder="example.com" bind:value={domain} />
	</InputGroup.Root>
</div>
```

Clicking an Addon outside a descendant `button` focuses the first `input` found in Addon's parent. Text is presentational and is not included in the submitted value, so this example submits only the contents of `domain`.

## Examples

### Inline action button

Button defaults to `type="button"`. Set `type="submit"` explicitly when it performs a form submission:

```svelte
<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Input from "@xurxomf/xvelte/components/input";
	import * as InputGroup from "@xurxomf/xvelte/components/input-group";

	let query = $state("");

	function search(event: SubmitEvent) {
		event.preventDefault();
		// Search with query.
	}
</script>

<form class="grid max-w-sm gap-1.5" onsubmit={search}>
	<label for="site-search" class="text-sm font-medium">Search documentation</label>

	<InputGroup.Root>
		<Input.Root id="site-search" name="query" type="search" bind:value={query} />
		<InputGroup.Addon align="inline-end">
			<Button.Root type="submit" variant="secondary" size="sm">Search</Button.Root>
		</InputGroup.Addon>
	</InputGroup.Root>
</form>
```

Clicks originating inside a descendant `button` do not trigger Addon's input-focus helper. Button behavior, loading state, pressed state, confirmation, and asynchronous errors remain app responsibilities.

### Textarea with block add-ons

Use `block-start` or `block-end` when supporting content should span the container width:

```svelte
<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Textarea from "@xurxomf/xvelte/components/textarea";
	import * as InputGroup from "@xurxomf/xvelte/components/input-group";

	const limit = 500;
	let message = $state("");
</script>

<div class="grid max-w-lg gap-1.5">
	<label for="support-message" class="text-sm font-medium">Message</label>

	<InputGroup.Root>
		<InputGroup.Addon align="block-start" class="border-b">
			<InputGroup.Text>Support request</InputGroup.Text>
		</InputGroup.Addon>

		<Textarea.Root id="support-message" name="message" maxlength={limit} bind:value={message} class="min-h-32" />

		<InputGroup.Addon align="block-end" class="border-t">
			<InputGroup.Text>{limit - message.length} characters remaining</InputGroup.Text>
			<Button.Root class="ms-auto" type="button" variant="ghost" size="xs" onclick={() => (message = "")}>Clear</Button.Root>
		</InputGroup.Addon>
	</InputGroup.Root>
</div>
```

Addon clicking does not focus Textarea because the local handler searches only for an `input`. The label remains the reliable focus target. Add a dedicated focus button or bind Textarea's `ref` if another keyboard-accessible focus action is required.

### Invalid state and error description

Place `aria-invalid` on the actual control. Root detects it and moves the danger border and ring to the shared container:

```svelte
<script lang="ts">
	import * as Input from "@xurxomf/xvelte/components/input";
	import * as InputGroup from "@xurxomf/xvelte/components/input-group";

	let amount = $state<number | undefined>();
	let invalid = $derived(amount !== undefined && amount < 0);
</script>

<div class="grid max-w-sm gap-1.5">
	<label for="invoice-amount">Invoice amount</label>

	<InputGroup.Root>
		<InputGroup.Addon>
			<InputGroup.Text>$</InputGroup.Text>
		</InputGroup.Addon>
		<Input.Root
			id="invoice-amount"
			name="amount"
			type="number"
			min={0}
			step="0.01"
			bind:value={amount}
			aria-invalid={invalid}
			aria-describedby={invalid ? "amount-error" : undefined}
		/>
	</InputGroup.Root>

	{#if invalid}
		<p id="amount-error" class="text-sm text-danger">Amount cannot be negative.</p>
	{/if}
</div>
```

Setting `aria-invalid` only on Root does not activate its descendant-based invalid selector. The semantic state belongs on Input or Textarea so assistive technology receives it as well.

### Disabled field

A disabled descendant automatically gives Root a tinted background and reduced opacity:

```svelte
<script lang="ts">
	import * as Input from "@xurxomf/xvelte/components/input";
	import * as InputGroup from "@xurxomf/xvelte/components/input-group";
</script>

<InputGroup.Root>
	<InputGroup.Addon>
		<InputGroup.Text>Account</InputGroup.Text>
	</InputGroup.Addon>
	<Input.Root value="Archived" disabled />
	<InputGroup.Addon align="inline-end">
		<InputGroup.Text>Unavailable</InputGroup.Text>
	</InputGroup.Addon>
</InputGroup.Root>
```

The native disabled state affects only the control. Root and Addon are generic `div` elements, and Button remains enabled unless it also receives `disabled`. Disable every action that must be unavailable and communicate why when the reason is not apparent.

### Addon click behavior

The built-in convenience handler is intentionally narrow:

- It focuses the first descendant `input` of Addon's immediate parent.
- It does nothing when the click target is inside a `button`.
- It does not search for a `textarea`.
- Links and other interactive descendants are not excluded and may cause the input to receive focus after activation.
- Passing `onclick` to Addon replaces the internal handler because native props are forwarded afterward.

Keep non-button interactive elements outside Addon. If supplying `onclick`, reproduce any desired focus behavior explicitly.

## Public API

Input Group is built from native elements plus the local Button, Input, and Textarea components. Its `index.ts` and local source are the source of truth.

### `InputGroup.Root`

Type: `RootProps`, based on native `HTMLAttributes<HTMLDivElement>` with a bindable element reference.

| Prop       | Type                  | Default     | Behavior                                                                                        |
| ---------- | --------------------- | ----------- | ----------------------------------------------------------------------------------------------- |
| `ref`      | `HTMLElement \| null` | `null`      | Bindable rendered Root reference.                                                               |
| `children` | `Snippet`             | `undefined` | Renders the control and Addons.                                                                 |
| `class`    | `string`              | `undefined` | Merged after Root's complete layout, border, focus, invalid, disabled, and composition classes. |

Remaining native `div` attributes are forwarded after `role="group"` and `data-slot="input-group"`. Do not pass conflicting `role` or `data-slot` values: the final spread can replace them and break semantics or the selectors used by other xvelte components.

Root has no value prop, disabled prop, invalid prop, orientation prop, context, or callback. It derives its visual state from descendants and direct-child attributes.

### `InputGroup.Addon`

Type: `AddonProps`, based on native `HTMLAttributes<HTMLDivElement>` with a bindable reference and local alignment.

| Prop       | Type                                                             | Default          | Behavior                                                                                      |
| ---------- | ---------------------------------------------------------------- | ---------------- | --------------------------------------------------------------------------------------------- |
| `align`    | `"inline-start" \| "inline-end" \| "block-start" \| "block-end"` | `"inline-start"` | Chooses logical placement, order, padding, width, and alignment.                              |
| `ref`      | `HTMLElement \| null`                                            | `null`           | Bindable rendered Addon reference.                                                            |
| `children` | `Snippet`                                                        | `undefined`      | Renders Text, Button, icons, keyboard hints, or other concise supporting content.             |
| `class`    | `string`                                                         | `undefined`      | Merged after classes from the internal Addon Tailwind Variants function.                      |
| `onclick`  | Native handler                                                   | Internal focus   | A supplied handler replaces, rather than composes with, Addon's built-in input-focus handler. |

Addon renders a `div` with `role="group"`, `data-slot="input-group-addon"`, and `data-align`. Forwarded native props are applied last and can replace those values. Root layout depends on the documented `data-align`, so preserve them.

Alignment behavior:

| Alignment      | Local result                                                                           |
| -------------- | -------------------------------------------------------------------------------------- |
| `inline-start` | First visual order, start padding, with a tighter inset for a button or keyboard hint. |
| `inline-end`   | Last visual order, end padding, with a tighter inset for a button or keyboard hint.    |
| `block-start`  | First visual order, full width, start justification, and top-oriented block padding.   |
| `block-end`    | Last visual order, full width, start justification, and bottom-oriented block padding. |

### Controls and actions

Use [Input](../input/input.md) or [Textarea](../textarea/textarea.md) as a direct child, with their native props and bindings. The shared field styles also apply to components that render a direct native input, such as `InputPhone.Input`. Textareas use the container's auto-height layout and disable manual resize.

Put [Button](../button/button.md) in an Addon. Use its standard `xs`, `sm`, or compact icon sizes to fit the default group height. The inline Addon caps the button's height to the available space. The button keeps its own keyboard focus indicator. Set `variant="ghost"` for a low-emphasis action.

### `InputGroup.Text`

Type: `TextProps`, based on native `HTMLAttributes<HTMLSpanElement>` with a bindable reference.

| Prop       | Type                  | Default     | Behavior                                                                                    |
| ---------- | --------------------- | ----------- | ------------------------------------------------------------------------------------------- |
| `ref`      | `HTMLElement \| null` | `null`      | Bindable rendered span reference.                                                           |
| `children` | `Snippet`             | `undefined` | Renders a unit, scheme, count, status, shortcut, icon, or other concise supporting content. |
| `class`    | `string`              | `undefined` | Merged after flex, gap, text size/color, and descendant SVG classes.                        |

Text renders a plain `span`, forwards native attributes, and adds `data-slot="input-group-text"` without adding a role or accessible relationship. It prevents pointer events on descendant SVGs and supplies a default size when they do not already have a `size-*` class.

## Styling and DOM contract

Stable local hooks and elements:

| Part  | Stable hook or attribute                                       | Element       |
| ----- | -------------------------------------------------------------- | ------------- |
| Root  | `data-slot="input-group"`, `role="group"`, `group/input-group` | Native `div`  |
| Addon | `data-slot="input-group-addon"`, `data-align`, `role="group"`  | Native `div`  |
| Text  | `data-slot="input-group-text"`                                 | Native `span` |

Root is a relative, full-width, minimum-width-zero flex container with a default height of `2rem`, semantic input border, large radius, and no direct background in light mode. It becomes column-oriented and auto-height for block Addons, and auto-height for a direct Textarea.

Descendant-driven state:

- Keyboard focus on a direct input or textarea draws the shared focus border and ring on Root. Addon buttons retain their own focus indicator.
- A direct input or textarea with `aria-invalid="true"` gives Root the danger border and ring.
- Any disabled descendant gives Root an input-tinted background and 50% opacity.
- Addon has a separate opacity selector for an ancestor carrying the exact attribute `data-disabled="true"`; Root does not set this attribute or disable descendants automatically.
- Inline Addons reduce the direct Input's corresponding padding; block Addons adjust Root direction and direct Input vertical padding.

Input and Textarea remove their own borders, radius, background, shadow, and rings so those visuals are not duplicated. Addon alignment is expressed with logical `inline-*`/`block-*` names, but flex `order-first` and `order-last` control the visual order.

All public parts that accept `class` merge through `cn`, directly or through their required component. Later conflicting Tailwind utilities normally replace ordinary defaults. Descendant, `:has()`, group, dark, and high-specificity selectors may require an equally specific override.

Input Group defines no CSS variable, animation, keyframe, context, or shared stylesheet. Radius calculations read the global `--radius` token.

## Accessibility

Root and Addon are generic grouped containers. Input, Textarea, and Button retain their native semantics, but the component does not create labels, descriptions, errors, or relationships automatically.

- Associate the actual Input or Textarea with a persistent label using `for` and `id`. Root's `role="group"` is not a field label.
- Do not use Addon text or a placeholder as the only accessible name. A scheme, currency symbol, unit, or suffix may be useful context but does not replace the field label.
- Connect external instructions and errors to the control with `aria-describedby`; place `aria-invalid` on the control.
- Keep the control and its actions in a logical DOM and tab order. CSS ordering changes visual position without changing reading or focus order.
- Give every icon-only Button an accessible name. Button defaults to `type="button"`; opt into submit/reset behavior deliberately.
- Ensure Addon actions are distinct from editing the field. Do not place an interactive element inside another interactive element.
- A click on non-button Addon content focuses Input, but this is only pointer convenience and supplies no label semantics. Textarea receives no equivalent behavior.
- When a field is disabled, separately disable any related Button that must be unavailable. Root's opacity does not disable descendants.
- Keep status, loading, success, and error information perceivable without relying only on color or icons. Use an appropriate live region for asynchronous updates when necessary.

Avoid excessive controls inside one group. Use a toolbar, menu, or adjacent action area when several buttons would make the field difficult to understand or navigate.

## Localization

Input Group has no built-in user-facing copy and imports no localization messages. The app supplies and translates field labels, placeholders, Addon text, Button labels, units, counts, statuses, instructions, errors, and accessible names.

Allow enough width for translated prefixes, suffixes, buttons, and block Addons. Do not translate technical alignment values, size/variant names, form attribute values, `data-slot`, or `data-align`.

## Credits

Adapted from [shadcn-svelte's Input Group](https://www.shadcn-svelte.com/docs/components/input-group). The local exports, alignments, focus helper, direct-child selectors, theme values, and source are the source of truth.
