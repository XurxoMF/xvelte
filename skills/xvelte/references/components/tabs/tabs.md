# Tabs

An accessible compound component for switching between related content panels. It supports bindable selection, horizontal and vertical orientation, automatic or manual activation, disabled tabs, keyboard navigation, and local filled or line-style tab lists through Bits UI.

Use Tabs when several peer panels share one context and only one should be visible at a time. Do not hide content that people must compare simultaneously, preserve across panels while editing, or discover through normal document scrolling.

## Import

```svelte
<script lang="ts">
	import * as Tabs from "@xurxomf/xvelte/components/tabs";
</script>
```

`index.ts` exports `Root`, `List`, `Trigger`, `Content`, `RootProps`, `ListProps`, `ListVariants`, `TriggerProps`, `ContentProps`, and the `listVariants` styling helper.

## Anatomy

```svelte
<Tabs.Root value="first">
	<Tabs.List>
		<Tabs.Trigger value="first">First</Tabs.Trigger>
		<Tabs.Trigger value="second">Second</Tabs.Trigger>
	</Tabs.List>
	<Tabs.Content value="first">First panel</Tabs.Content>
	<Tabs.Content value="second">Second panel</Tabs.Content>
</Tabs.Root>
```

Every Trigger value must match one Content value. List contains only tab triggers; panels are siblings of List inside Root.

## Basic usage

```svelte
<script lang="ts">
	import * as Tabs from "@xurxomf/xvelte/components/tabs";

	let value = $state("overview");
</script>

<Tabs.Root bind:value>
	<Tabs.List aria-label="Project sections">
		<Tabs.Trigger value="overview">Overview</Tabs.Trigger>
		<Tabs.Trigger value="activity">Activity</Tabs.Trigger>
	</Tabs.List>

	<Tabs.Content value="overview" class="pt-4">Project summary and status.</Tabs.Content>
	<Tabs.Content value="activity" class="pt-4">Recent project events.</Tabs.Content>
</Tabs.Root>
```

The local Root defaults to an empty value, so provide or bind an initial value when one panel should start selected.

## Examples

### Line variant

```svelte
<Tabs.Root value="details">
	<Tabs.List variant="line" aria-label="Record sections">
		<Tabs.Trigger value="details">Details</Tabs.Trigger>
		<Tabs.Trigger value="history">History</Tabs.Trigger>
	</Tabs.List>
	<Tabs.Content value="details" class="pt-4">Record details.</Tabs.Content>
	<Tabs.Content value="history" class="pt-4">Change history.</Tabs.Content>
</Tabs.Root>
```

The line variant removes the filled list background and adds an active indicator after each Trigger.

### Vertical tabs

```svelte
<Tabs.Root value="profile" orientation="vertical" class="min-h-48">
	<Tabs.List aria-label="Settings sections">
		<Tabs.Trigger value="profile">Profile</Tabs.Trigger>
		<Tabs.Trigger value="security">Security</Tabs.Trigger>
		<Tabs.Trigger value="billing">Billing</Tabs.Trigger>
	</Tabs.List>

	<Tabs.Content value="profile" class="pl-4">Profile settings.</Tabs.Content>
	<Tabs.Content value="security" class="pl-4">Security settings.</Tabs.Content>
	<Tabs.Content value="billing" class="pl-4">Billing settings.</Tabs.Content>
</Tabs.Root>
```

Vertical orientation changes Root layout, List direction, Trigger alignment, active indicator, and arrow-key axis.

### Manual activation and disabled tab

```svelte
<Tabs.Root value="preview" activationMode="manual" loop>
	<Tabs.List aria-label="Document modes">
		<Tabs.Trigger value="preview">Preview</Tabs.Trigger>
		<Tabs.Trigger value="source">Source</Tabs.Trigger>
		<Tabs.Trigger value="history" disabled>History</Tabs.Trigger>
	</Tabs.List>
	<Tabs.Content value="preview">Rendered document.</Tabs.Content>
	<Tabs.Content value="source">Source document.</Tabs.Content>
	<Tabs.Content value="history">Unavailable history.</Tabs.Content>
</Tabs.Root>
```

Manual mode moves focus with arrow keys without changing the panel until activation. Disabled triggers are skipped.

## Public API

Tabs wraps the installed stable `bits-ui@2.18.1` primitive. The tables describe local additions and important inherited behavior; see the complete [Bits UI Tabs API](https://bits-ui.com/docs/components/tabs#api-reference). The component's `index.ts`, exported types/helper, and source are the source of truth.

### `Tabs.Root`

| Prop                 | Type                         | Default        | Behavior                                               |
| -------------------- | ---------------------------- | -------------- | ------------------------------------------------------ |
| `value`              | `string`                     | `""` locally   | Bindable selected tab value.                           |
| `onValueChange`      | `(value: string) => void`    | —              | Runs when selection changes.                           |
| `orientation`        | `"horizontal" \| "vertical"` | `"horizontal"` | Controls layout and keyboard axis.                     |
| `activationMode`     | `"automatic" \| "manual"`    | `"automatic"`  | Selects on focus or only on activation.                |
| `loop`               | `boolean`                    | `false`        | Wraps keyboard navigation.                             |
| `disabled`           | `boolean`                    | `false`        | Disables all triggers.                                 |
| `children` / `child` | Bits UI snippets             | —              | Renders List and panels or delegates the root element. |
| `ref`                | `HTMLDivElement \| null`     | `null`         | Bindable root element.                                 |

Root forwards native div attributes and merges class after local flex/orientation classes.

### List, Trigger, and Content

| Part and type              | Required/local props                               | Inherited behavior                                                                                             |
| -------------------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `List` — `ListProps`       | `variant?: "default" \| "line"`, default `default` | Bits UI tablist children/child, native div attributes, bindable ref; variant becomes `data-variant`.           |
| `Trigger` — `TriggerProps` | Required `value`; optional `disabled`              | Bits UI tab semantics, children/child, native button attributes, bindable ref, focus/active/disabled styling.  |
| `Content` — `ContentProps` | Required `value`                                   | Bits UI panel semantics, children/child, native div attributes, bindable ref, local flexible small-text class. |

### `listVariants`

`listVariants({ variant })` returns the same local List classes. `ListVariants` exposes its option type for wrappers. Callers normally use the `variant` prop rather than invoking the helper directly.

## Styling and DOM contract

| Part    | Stable hook                                                | State                                                                                       |
| ------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Root    | `data-slot="tabs"`, `group/tabs`                           | Bits UI `data-orientation`.                                                                 |
| List    | `data-slot="tabs-list"`, `group/tabs-list`, `data-variant` | Filled muted or transparent line presentation.                                              |
| Trigger | `data-slot="tabs-trigger"`                                 | Bits UI active and disabled attributes; local focus, dark, icon, and line indicator styles. |
| Content | `data-slot="tabs-content"`                                 | Bits UI panel visibility and relationships; rounded `ring` focus treatment when focusable.  |

Styled parts merge class with `cn()`. Trigger and focusable Content receive the shared three-pixel, 50%-opacity semantic `ring` halo from the required global `*:focus-visible` rule. The Trigger's active underline is an internal pseudo-element rather than a separate DOM node.

## Accessibility

Bits UI supplies tablist, tab, and tabpanel roles; IDs and relationships; roving focus; disabled state; and orientation-aware keyboard navigation. List needs an accessible label when surrounding context does not name the tab set.

Keep Trigger labels concise and unique. In automatic mode, panel changes must be fast enough not to delay focus navigation. Do not put unrelated interactive controls inside List, and avoid nesting tab sets without clear labels.

## Localization

Tabs contains no built-in copy and requires no localization messages. The app supplies and translates tab labels, panel content, accessible labels, empty states, and disabled explanations. Values are stable implementation identifiers and should not be translated.

## Credits

The local component structure and variants are adapted from [shadcn-svelte Tabs](https://www.shadcn-svelte.com/docs/components/tabs). The repeated Table of Contents URL supplied with this task does not match the local Tabs implementation.
