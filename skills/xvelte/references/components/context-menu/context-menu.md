# Context Menu

A contextual action menu opened at a pointer location with right-click or long press. It supports regular and dangerous actions, disabled states, nested submenus, grouped content, checkbox and radio choices, shortcut hints, controlled open state, portals, collision-aware positioning, and complete Bits UI keyboard navigation.

Use Context Menu for optional actions that apply to a specific surface or item. Keep important and frequently used actions visible elsewhere, because context menus are less discoverable and may be difficult to invoke with some input methods.

## Import

Import all parts from the component's public `index.ts` entry point:

```svelte
<script lang="ts">
	import * as ContextMenu from "@xurxomf/xvelte/components/context-menu";
</script>
```

Context Menu's `index.ts` exports `Root`, `Trigger`, `Portal`, `Content`, `Item`, `CheckboxGroup`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Group`, `GroupHeading`, `Label`, `Separator`, `Shortcut`, `Sub`, `SubTrigger`, and `SubContent`, together with a named props type for every part.

## Anatomy

Compose a trigger and content beneath one root:

```svelte
<ContextMenu.Root>
	<ContextMenu.Trigger>Right-click this area</ContextMenu.Trigger>

	<ContextMenu.Content>
		<ContextMenu.Item>Open</ContextMenu.Item>
		<ContextMenu.Separator />

		<ContextMenu.Sub>
			<ContextMenu.SubTrigger>More actions</ContextMenu.SubTrigger>
			<ContextMenu.SubContent>
				<ContextMenu.Item>Duplicate</ContextMenu.Item>
			</ContextMenu.SubContent>
		</ContextMenu.Sub>
	</ContextMenu.Content>
</ContextMenu.Root>
```

`Root` owns open state and direction. `Trigger` defines the surface that receives context-menu and long-press interaction. `Content` is automatically rendered through the local `Portal` and contains items, groups, selection controls, separators, labels, and submenus. Each `Sub` coordinates one `SubTrigger` with one `SubContent`.

Use `GroupHeading` within `Group` when a heading should label that group semantically. `Label` is a standalone visual heading and does not create the same menu-group relationship.

## Basic usage

```svelte
<script lang="ts">
	import * as ContextMenu from "@xurxomf/xvelte/components/context-menu";

	function renameFile() {
		console.info("Rename file");
	}

	function deleteFile() {
		console.info("Delete file");
	}
</script>

<ContextMenu.Root>
	<ContextMenu.Trigger class="flex h-40 w-72 items-center justify-center rounded-lg border border-dashed text-sm">
		Right-click the selected file
	</ContextMenu.Trigger>

	<ContextMenu.Content class="w-52">
		<ContextMenu.Item onSelect={renameFile}>
			Rename
			<ContextMenu.Shortcut>F2</ContextMenu.Shortcut>
		</ContextMenu.Item>

		<ContextMenu.Item disabled>Share</ContextMenu.Item>
		<ContextMenu.Separator />
		<ContextMenu.Item variant="danger" onSelect={deleteFile}>Delete</ContextMenu.Item>
	</ContextMenu.Content>
</ContextMenu.Root>
```

`onSelect` receives the selection event. Danger styling does not add confirmation or undo behavior; implement those safeguards in the app.

## Examples

### Checkbox and radio choices

```svelte
<script lang="ts">
	import * as ContextMenu from "@xurxomf/xvelte/components/context-menu";

	let showHiddenFiles = $state(false);
	let sortOrder = $state("name");
</script>

<ContextMenu.Root>
	<ContextMenu.Trigger class="min-h-32 rounded-lg border border-dashed p-6">Right-click for view options</ContextMenu.Trigger>

	<ContextMenu.Content class="w-56">
		<ContextMenu.CheckboxItem bind:checked={showHiddenFiles} closeOnSelect={false}>Show hidden files</ContextMenu.CheckboxItem>

		<ContextMenu.Separator />

		<ContextMenu.RadioGroup bind:value={sortOrder}>
			<ContextMenu.GroupHeading>Sort by</ContextMenu.GroupHeading>
			<ContextMenu.RadioItem value="name">Name</ContextMenu.RadioItem>
			<ContextMenu.RadioItem value="modified">Last modified</ContextMenu.RadioItem>
			<ContextMenu.RadioItem value="size">Size</ContextMenu.RadioItem>
		</ContextMenu.RadioGroup>
	</ContextMenu.Content>
</ContextMenu.Root>
```

Checkbox and radio items close the menu after selection by default. Set `closeOnSelect={false}` when people should change several settings in one visit. Checkbox supports bindable `checked` and `indeterminate`; the indicator displays a check or a minus at the inline end.

### Nested submenu

```svelte
<script lang="ts">
	import * as ContextMenu from "@xurxomf/xvelte/components/context-menu";

	function moveTo(folder: string) {
		console.info("Move to", folder);
	}
</script>

<ContextMenu.Root>
	<ContextMenu.Trigger class="min-h-32 rounded-lg border border-dashed p-6">Right-click the selected file</ContextMenu.Trigger>

	<ContextMenu.Content>
		<ContextMenu.Sub>
			<ContextMenu.SubTrigger inset>Move to folder</ContextMenu.SubTrigger>

			<ContextMenu.SubContent class="w-48">
				<ContextMenu.Item onSelect={() => moveTo("archive")}>Archive</ContextMenu.Item>
				<ContextMenu.Item onSelect={() => moveTo("shared")}>Shared</ContextMenu.Item>
			</ContextMenu.SubContent>
		</ContextMenu.Sub>
	</ContextMenu.Content>
</ContextMenu.Root>
```

`SubTrigger` appends the local right-chevron icon. Pointer intent, opening delay, directional arrow keys, focus transfer, and collision-aware positioning come from Bits UI. Use `openDelay={0}` on SubTrigger only when immediate pointer opening is intentional.

### Controlled open state

```svelte
<script lang="ts">
	import * as ContextMenu from "@xurxomf/xvelte/components/context-menu";

	let open = $state(false);
</script>

<ContextMenu.Root
	bind:open
	onOpenChange={(nextOpen) => {
		console.info("Context menu open", nextOpen);
	}}
>
	<ContextMenu.Trigger class="min-h-32 rounded-lg border border-dashed p-6">Right-click for actions</ContextMenu.Trigger>
	<ContextMenu.Content><!-- Items --></ContextMenu.Content>
</ContextMenu.Root>
```

The bound state can close the menu from application logic. Opening at an arbitrary coordinate is not part of the Root API; Bits UI derives the anchor point from the triggering context-menu or long-press event.

### Semantic trigger delegation

Trigger renders a `div` by default. Delegate it when another non-conflicting semantic element should own the trigger props:

```svelte
<ContextMenu.Root>
	<ContextMenu.Trigger>
		{#snippet child({ props })}
			<article {...props} tabindex="0" aria-label="Project card actions">
				<h2>Migration plan</h2>
				<p>Right-click or use the platform context-menu command for actions.</p>
			</article>
		{/snippet}
	</ContextMenu.Trigger>

	<ContextMenu.Content>
		<ContextMenu.Item>Open project</ContextMenu.Item>
	</ContextMenu.Content>
</ContextMenu.Root>
```

Spread every supplied prop so pointer, long-press, state, ref, and positioning behavior remain connected. A focusable trigger improves keyboard reachability, but platform handling of the Context Menu key and Shift+F10 should still be tested in supported browsers.

### Custom portal target

`Content` already uses a Portal. Pass portal configuration through `portalProps` rather than wrapping Content in another Portal:

```svelte
<ContextMenu.Root>
	<ContextMenu.Trigger>Right-click for details</ContextMenu.Trigger>
	<ContextMenu.Content portalProps={{ to: "#overlay-root" }}>
		<ContextMenu.Item>Inspect details</ContextMenu.Item>
	</ContextMenu.Content>
</ContextMenu.Root>
```

The standalone `Portal` export is available for custom compositions built from compatible Bits UI parts; it is unnecessary in the standard xvelte composition.

## Public API

All primitive wrappers forward their remaining compatible Bits UI and native element props unless a local adaptation below states otherwise. The tables summarize local behavior and important inherited options; use the exact [Bits UI Context Menu API reference](https://www.bits-ui.com/docs/components/context-menu#api-reference) for the complete primitive API.

### `ContextMenu.Root`

Type: `RootProps`, matching Bits UI Context Menu Root props.

| Prop                   | Type                      | Default     | xvelte behavior                                                 |
| ---------------------- | ------------------------- | ----------- | --------------------------------------------------------------- |
| `open`                 | `boolean`                 | `false`     | Bindable menu open state.                                       |
| `onOpenChange`         | `(open: boolean) => void` | `undefined` | Runs when open state changes.                                   |
| `onOpenChangeComplete` | `(open: boolean) => void` | `undefined` | Runs after the opening or closing transition completes.         |
| `dir`                  | `"ltr" \| "rtl"`          | `"ltr"`     | Controls directional keyboard behavior and submenu positioning. |
| `children`             | `Snippet`                 | `undefined` | Renders Trigger and Content.                                    |

Root renders no DOM element and adds no local styling or behavior beyond the bindable default. It has no programmatic coordinate prop.

### `ContextMenu.Trigger`

Type: `TriggerProps`, matching Bits UI Context Menu Trigger props.

| Prop                 | Type                     | Default     | xvelte behavior                                                                            |
| -------------------- | ------------------------ | ----------- | ------------------------------------------------------------------------------------------ |
| `disabled`           | `boolean`                | `false`     | Prevents context-menu and long-press opening; writes dependency-owned disabled state.      |
| `ref`                | `HTMLDivElement \| null` | `null`      | Bindable reference to the default trigger element.                                         |
| `class`              | `string`                 | `undefined` | Merged after the local `select-none` class.                                                |
| `children` / `child` | Bits UI snippets         | `undefined` | Render default content or delegate the element while spreading the supplied trigger props. |

Remaining compatible native `div` attributes are forwarded. Bits UI supplies `tabindex="-1"` by default but preserves an explicit `tabindex` passed by the app. The local wrapper adds `data-slot="context-menu-trigger"`. On touch or pen input, a stationary 700ms press opens the menu; pointer movement, release, cancellation, disabling, or component destruction clears the timer.

### `ContextMenu.Content`

Type: `ContentProps`, matching Bits UI Content props plus local portal configuration.

| Prop                 | Type                                | Default     | xvelte behavior                                                                                                            |
| -------------------- | ----------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------- |
| `portalProps`        | Portal props without child snippets | `undefined` | Passed to the local Portal that always wraps Content.                                                                      |
| `loop`               | `boolean`                           | `false`     | Wraps keyboard focus from the last item to the first and back.                                                             |
| `ref`                | `HTMLDivElement \| null`            | `null`      | Bindable menu-content reference.                                                                                           |
| `class`              | `string`                            | `undefined` | Merged after minimum width, scrolling, popover surface, radius, padding, ring, shadow, outline, and state/side animations. |
| `children` / `child` | Bits UI floating snippets           | `undefined` | Render menu content or delegate the floating content element with positioning props.                                       |

Content forwards Bits UI positioning, collision, focus, escape, outside-interaction, scroll-lock, direction, transition, and native `div` options. It adds `data-slot="context-menu-content"` and automatically portals. See the upstream API rather than assuming Dropdown Menu Content defaults are identical.

### `ContextMenu.Item`

Type: `ItemProps`, matching Bits UI Item props plus two local presentation options.

| Prop                 | Type                     | Default     | xvelte behavior                                                                        |
| -------------------- | ------------------------ | ----------- | -------------------------------------------------------------------------------------- |
| `inset`              | `boolean`                | `undefined` | Writes `data-inset` and aligns content with indicator-bearing items.                   |
| `variant`            | `"default" \| "danger"`  | `"default"` | Writes `data-variant` and applies danger foreground and focus surface when selected.   |
| `disabled`           | `boolean`                | `false`     | Prevents interaction and applies dependency-owned disabled state styling.              |
| `textValue`          | `string`                 | `undefined` | Supplies typeahead text when rendered content is complex.                              |
| `onSelect`           | `(event: Event) => void` | `undefined` | Runs on selection. Call `event.preventDefault()` to prevent normal selection behavior. |
| `closeOnSelect`      | `boolean`                | `true`      | Controls whether selecting the item closes the menu.                                   |
| `ref`                | `HTMLDivElement \| null` | `null`      | Bindable default item reference.                                                       |
| `class`              | `string`                 | `undefined` | Merged after local item, focus, disabled, inset, danger, and descendant icon styles.   |
| `children` / `child` | Bits UI snippets         | `undefined` | Render content or delegate the item while preserving menu semantics and interaction.   |

Remaining compatible `div` attributes are forwarded. Danger is visual intent only and has no confirmation behavior.

### `ContextMenu.CheckboxGroup`

Type: `CheckboxGroupProps`, matching Bits UI Checkbox Group props. Bind `value` to an array of selected item values, which defaults to `[]`. Give each enclosed `CheckboxItem` a distinct `value`. The group forwards `onValueChange`, bindable `ref`, `children`, `child`, and native attributes. Set `closeOnSelect={false}` on the items to let users toggle several options in one visit.

### `ContextMenu.CheckboxItem`

Type: `CheckboxItemProps`, based on Bits UI Checkbox Item after replacing its child API.

| Prop                    | Type                         | Default     | xvelte behavior                                                                            |
| ----------------------- | ---------------------------- | ----------- | ------------------------------------------------------------------------------------------ |
| `checked`               | `boolean`                    | `false`     | Bindable checked state.                                                                    |
| `indeterminate`         | `boolean`                    | `false`     | Bindable mixed state, represented by a minus indicator.                                    |
| `onCheckedChange`       | `(checked: boolean) => void` | `undefined` | Runs when checked state changes.                                                           |
| `onIndeterminateChange` | `(mixed: boolean) => void`   | `undefined` | Runs when indeterminate state changes.                                                     |
| `value`                 | `string`                     | `undefined` | Value used by a containing CheckboxGroup.                                                  |
| `inset`                 | `boolean`                    | `undefined` | Aligns content with inset items.                                                           |
| `children`              | `Snippet`                    | `undefined` | Renders app content without exposing the primitive's checked/indeterminate snippet values. |

CheckboxItem also forwards Item options such as `disabled`, `textValue`, `onSelect`, `closeOnSelect`, bindable `ref`, `class`, and compatible native attributes. It does not expose render delegation. The trailing indicator shows a minus when indeterminate or a check when selected.

### `ContextMenu.RadioGroup`

Type: `RadioGroupProps`, matching Bits UI Radio Group props.

| Prop                 | Type                      | Default     | xvelte behavior                             |
| -------------------- | ------------------------- | ----------- | ------------------------------------------- |
| `value`              | `string`                  | `undefined` | Bindable value of the selected RadioItem.   |
| `onValueChange`      | `(value: string) => void` | `undefined` | Runs when the selected radio value changes. |
| `ref`                | `HTMLDivElement \| null`  | `null`      | Bindable group reference.                   |
| `children` / `child` | Bits UI snippets          | `undefined` | Render or delegate radio-group content.     |

Remaining compatible native `div` attributes are forwarded, with `data-slot="context-menu-radio-group"` added locally.

### `ContextMenu.RadioItem`

Type: `RadioItemProps`, based on Bits UI Radio Item with render delegation removed.

| Prop            | Type                              | Default     | xvelte behavior                                                  |
| --------------- | --------------------------------- | ----------- | ---------------------------------------------------------------- |
| `value`         | `string`                          | required    | Value selected in the containing RadioGroup.                     |
| `inset`         | `boolean`                         | `undefined` | Aligns content with inset items.                                 |
| `children`      | `Snippet<[{ checked: boolean }]>` | `undefined` | Renders content and exposes whether this radio item is selected. |
| `closeOnSelect` | `boolean`                         | `true`      | Controls whether selection closes the menu.                      |

RadioItem also forwards `disabled`, `textValue`, `onSelect`, bindable `ref`, `class`, and compatible native `div` attributes. It cannot delegate its rendered element. The local trailing Check icon is shown when checked.

### Groups and headings

| Part           | Type                | Local behavior                                                                                                                    |
| -------------- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `Group`        | `GroupProps`        | Forwards children, child delegation, bindable `ref`, and native `div` attributes; adds `data-slot="context-menu-group"`.          |
| `GroupHeading` | `GroupHeadingProps` | Forwards primitive heading props and adds `inset`, semantic menu-group association, heading styles, and its named data slot.      |
| `Label`        | `LabelProps`        | Native `div` with optional children, bindable `ref`, native attributes, `inset`, muted label styles, and no menu-group semantics. |

Prefer GroupHeading inside Group. Use Label for a purely visual section caption that should not label a primitive group.

### Submenus

#### `ContextMenu.Sub`

Type: `SubProps`, matching Bits UI Sub props. It supports bindable `open`, `onOpenChange`, `onOpenChangeComplete`, and children. It renders no DOM element.

#### `ContextMenu.SubTrigger`

Type: `SubTriggerProps`, matching Bits UI SubTrigger props plus the local `inset` option. It forwards `disabled`, `textValue`, `onSelect`, `openDelay` (default `100`ms), children, child delegation, bindable `ref`, class, and compatible native `div` attributes. Local `inset` aligns content, open/focus state controls the accent surface, `data-slot="context-menu-sub-trigger"` is added, and the default rendering includes a direction-aware chevron.

#### `ContextMenu.SubContent`

Type: `SubContentProps`, matching Bits UI SubContent props. It forwards loop, floating positioning/collision, transition, focus, bindable `ref`, class, render delegation, and compatible native `div` attributes. It adds `data-slot="context-menu-sub-content"`, a ringed popover surface with an `8rem` minimum width, and state/side animations. It is not wrapped in another local Portal.

### `ContextMenu.Separator`

Type: `SeparatorProps`, matching Bits UI Separator props. It forwards optional children, child delegation, bindable `ref`, class, and compatible native `div` attributes. Locally it adds `data-slot="context-menu-separator"`, vertical spacing, negative horizontal margin, and a one-pixel `border`-token line.

### `ContextMenu.Shortcut`

Type: `ShortcutProps`, based on native `span` attributes with a bindable reference.

| Prop       | Type                      | Default     | xvelte behavior                                                                                   |
| ---------- | ------------------------- | ----------- | ------------------------------------------------------------------------------------------------- |
| `children` | `Snippet`                 | `undefined` | Renders the shortcut hint.                                                                        |
| `ref`      | `HTMLSpanElement \| null` | `null`      | Bindable span reference.                                                                          |
| `class`    | `string`                  | `undefined` | Merged after automatic end alignment, compact tracking, muted color, and parent-item focus color. |

Remaining native `span` attributes are forwarded. Shortcut is presentational: it does not register or execute the displayed key combination.

### `ContextMenu.Portal`

Type: `PortalProps`, matching Bits UI Portal props. It forwards the portal destination, disabled state, children, and other supported portal configuration without local DOM or styling. Standard Content already uses it through `portalProps`.

The component's `index.ts`, exported types, and local source are the source of truth for the public API.

Place `GroupHeading` directly inside `Group`, `CheckboxGroup`, or `RadioGroup` to give that group its accessible name. `Label` provides visible context for the overall menu. Both use the same compact, muted typography. The main panel and submenus scroll when space is limited, with minimum widths of `9rem` and `8rem` respectively.

## Styling and DOM contract

Context Menu uses Tailwind utilities, semantic theme tokens, local `data-slot` hooks, locally owned presentation attributes, and dependency-owned Bits UI state/positioning attributes. It exposes no component-specific CSS variables.

| Part            | Stable xvelte hook or class                                   |
| --------------- | ------------------------------------------------------------- |
| `Root`, `Sub`   | No DOM and no local hook                                      |
| `Trigger`       | `data-slot="context-menu-trigger"`                            |
| `Content`       | `data-slot="context-menu-content"`                            |
| `Item`          | `data-slot="context-menu-item"`, `data-inset`, `data-variant` |
| `CheckboxGroup` | `data-slot="context-menu-checkbox-group"`                     |
| `CheckboxItem`  | `data-slot="context-menu-checkbox-item"`, `data-inset`        |
| `RadioGroup`    | `data-slot="context-menu-radio-group"`                        |
| `RadioItem`     | `data-slot="context-menu-radio-item"`, `data-inset`           |
| `Group`         | `data-slot="context-menu-group"`                              |
| `GroupHeading`  | `data-slot="context-menu-group-heading"`, `data-inset`        |
| `Label`         | `data-slot="context-menu-label"`, `data-inset`                |
| `Separator`     | `data-slot="context-menu-separator"`                          |
| `Shortcut`      | `data-slot="context-menu-shortcut"`                           |
| `SubTrigger`    | `data-slot="context-menu-sub-trigger"`, `data-inset`          |
| `SubContent`    | `data-slot="context-menu-sub-content"`                        |
| `Portal`        | No rendered wrapper                                           |

Bits UI additionally supplies dependency-owned `data-state`, `data-open`, `data-closed`, `data-disabled`, `data-highlighted`, `data-side`, `data-align`, transition, and positioning attributes; roles; IDs; and ARIA relationships. Preserve the xvelte slot values because component styles and app integrations may target them.

`class` is merged with `cn` on styled local parts. Primitive rest props are generally spread last and can override local `data-slot`, `data-inset`, or `data-variant`; doing so can break styling and is not recommended. `Content` and `SubContent` use Bits UI's floating-position variables internally but expose no xvelte-specific variable.

## Accessibility

Bits UI supplies menu roles, menu-item roles, checkbox/radio states, roving focus, disabled behavior, typeahead, arrow-key navigation, Home/End navigation, submenu direction, Escape handling, outside interaction, focus management, and pointer intent. Content is portaled so it is not clipped by the trigger's ancestors.

Trigger opens from right-click and from a stationary 700ms touch or pen press. Its default element is a `div` with `tabindex="-1"`, so it is not part of normal Tab navigation. Delegate Trigger to an appropriate focusable element or pass `tabindex="0"` when keyboard access is required, then test the platform Context Menu key and Shift+F10 behavior. Do not make a disabled default `div` appear operable; delegated native controls provide clearer disabled semantics.

App responsibilities:

- Keep essential actions visible outside the context menu.
- Give the trigger clear instructions when right-click interaction would not be obvious.
- Use Item for actions, CheckboxItem for independent settings, and RadioGroup/RadioItem for one-of-many choices.
- Use `GroupHeading` rather than visual Label when a heading must label a group for assistive technology.
- Implement every shortcut shown by Shortcut and avoid conflicts with browser or assistive-technology commands.
- Add confirmation or undo for dangerous actions; `variant="danger"` changes presentation only.
- Supply `textValue` for items whose complex rendered content does not produce useful typeahead text.
- Test long press without blocking scrolling or other expected touch gestures on the chosen trigger surface.

CheckboxItem uses a minus indicator for mixed state and a check for checked state.

## Localization

Context Menu contains no built-in human-readable copy and does not use Paraglide messages. Apps supply and translate trigger instructions, item labels, group headings, visual labels, checkbox/radio copy, submenu labels, shortcut descriptions, danger confirmations, and any supporting help text.

The right-chevron is an icon rather than text, and Bits UI derives direction behavior from `Root.dir`. Shortcut symbols such as `⌘` are platform-specific presentation, not translated interaction; render the appropriate localized or platform-specific hint and implement the matching command in the app.

## Credits

Context Menu is adapted from [shadcn-svelte's Context Menu component](https://www.shadcn-svelte.com/docs/components/context-menu). Local xvelte styling, exports, dependencies, behavior, and limitations documented here take precedence.
