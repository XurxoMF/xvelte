# Input IPv6

A responsive segmented IPv6 address input with eight equal-width hexadecimal hextets, automatic focus movement, full-address paste handling, bindable validation state, and native form submission support. Use it for guided IPv6 entry; use a normal text input when users must freely edit compressed notation without expansion.

## Import

```svelte
<script lang="ts">
	import * as InputIPv6 from "@xurxomf/xvelte/components/input-ipv6";
</script>
```

The component's `index.ts` exports `Root`, the `RootProps` and `IPv6Segments` types, and the `isValidIPv6` and `safeParseIPv6` helpers. Individual segments are internal implementation details and are not exported.

## Anatomy

`Root` renders eight internal text inputs, seven visible separators, and a visually hidden input that carries the joined value for native form submission.

```svelte
<InputIPv6.Root name="serverAddress" />
```

`Root` owns and coordinates every segment automatically. Each hextet receives an equal share of the available editable width, so the component follows the width supplied by its parent or `class`.

## Basic usage

```svelte
<script lang="ts">
	import * as InputIPv6 from "@xurxomf/xvelte/components/input-ipv6";

	let address = $state<string | null>(null);
	let valid = $state(false);
</script>

<label id="server-address-label">Server IPv6 address</label>
<InputIPv6.Root aria-labelledby="server-address-label" name="serverAddress" bind:value={address} bind:valid />

<p>{valid ? `Address: ${address}` : "Enter a complete IPv6 address."}</p>
```

## Examples

### Paste compressed or IPv4-mapped input

```svelte
<InputIPv6.Root aria-label="Gateway IPv6 address" placeholder="2001:db8::1" />
```

Pasting a valid compressed address expands it to eight hextets. A valid dotted IPv4 tail is converted into its final two hexadecimal hextets. Direct editing remains an eight-segment experience and the bound value uses the configured separator.

### Parse and validate outside the component

```svelte
<script lang="ts">
	import { isValidIPv6, safeParseIPv6 } from "@xurxomf/xvelte/components/input-ipv6";

	const segments = safeParseIPv6("2001:db8::1");
	const valid = isValidIPv6("2001:db8::1");
</script>
```

`safeParseIPv6` expands complete compressed input and preserves positions for partial expanded input. Use `isValidIPv6` when a complete address is required.

## Public API

The component's `index.ts` and exported types are the source of truth.

### `InputIPv6.Root`

Type: `RootProps`, based on native `div` attributes.

| Prop          | Type                     | Default     | Behavior                                                                           |
| ------------- | ------------------------ | ----------- | ---------------------------------------------------------------------------------- |
| `value`       | `string \| null`         | `null`      | Bindable joined address. Partial input is preserved using the selected separator.  |
| `valid`       | `boolean`                | `false`     | Bindable result of `isValidIPv6(value)`; also controls `aria-invalid` on the root. |
| `separator`   | `":" \| " " \| "_"`      | `":"`       | Character shown between hextets and used in `value`.                               |
| `placeholder` | `string`                 | `undefined` | Address parsed into per-segment placeholders.                                      |
| `name`        | `string`                 | `undefined` | Name of the hidden form input containing `value`.                                  |
| `ref`         | `HTMLDivElement \| null` | `null`      | Bindable root element reference.                                                   |
| `class`       | `string`                 | `undefined` | Merged after the component's root classes.                                         |

Remaining native `div` attributes are forwarded to the visible root. `name` and `value` belong to the separate hidden input.

### Helpers and types

| Export          | Signature                                                   | Purpose                                                                       |
| --------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `IPv6Segments`  | Eight-element tuple of `string \| null`                     | Normalized hextet representation.                                             |
| `safeParseIPv6` | `(value: string \| undefined) => IPv6Segments \| undefined` | Parses partial, expanded, compressed, and IPv4-mapped input without throwing. |
| `isValidIPv6`   | `(value: string \| null \| undefined) => boolean`           | Validates a complete expanded, compressed, or IPv4-mapped address.            |

## Styling and DOM contract

| Element           | Stable `data-slot`   |
| ----------------- | -------------------- |
| Visible root      | `ipv6-input`         |
| Editable hextet   | `ipv6-input-segment` |
| Hidden form value | `ipv6-input-value`   |

The historical slot names remain stable even though the component folder is named `input-ipv6`. The root exposes `aria-invalid`, uses semantic theme colors, and applies the Input component's `focus-within` treatment: a `ring` border and three-pixel, 50%-opacity halo without a contrasting ring offset. It fills its available width. Its eight internal segments use `flex: 1 1 0%` with `min-width: 0`, so each receives one eighth of the editable width after the fixed separators and padding. The public `class` prop styles the root; segment classes are internal.

## Accessibility

- Give the root an accessible name with `aria-label` or `aria-labelledby`; the component does not render a label.
- The first segment participates in normal tab order. Arrow keys, separators, completed hextets, and Backspace move focus between segments.
- `aria-invalid` is set on the visible root from the bindable `valid` state.
- Do not remove visible focus styles or replace the coordinated keyboard handlers when using `Root`.
- Associate additional validation guidance through `aria-describedby` when needed.

## Localization

Input IPv6 has no built-in user-facing copy. Your app supplies and translates its label, placeholder, instructions, and validation messages. Hexadecimal digits, separators, and `data-slot` values are technical values and are not translated.
