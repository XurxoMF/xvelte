# Textarea

A styled native multiline text field with bindable value, content-based field sizing, validation states, disabled styling, a configurable local slot name, and complete native textarea attribute forwarding.

Use Textarea for free-form text that may span multiple lines. Use Input for short single-line values, a rich-text editor for structured formatting, and Code or a code editor for source input that needs syntax-aware behavior.

## Import

```svelte
<script lang="ts">
	import * as Textarea from "@xurxomf/xvelte/components/textarea";
</script>
```

`index.ts` exports `Root` and `RootProps`.

## Anatomy

Textarea renders one native element and accepts no child content:

```svelte
<Textarea.Root />
```

Use `value` or `bind:value` for content; text placed between component tags is unsupported.

## Basic usage

```svelte
<script lang="ts">
	import * as Textarea from "@xurxomf/xvelte/components/textarea";

	let message = $state("");
</script>

<label for="message">Message</label>
<Textarea.Root id="message" name="message" bind:value={message} placeholder="Write your message" />
```

## Examples

### Description and character limit

```svelte
<label for="bio">Biography</label>
<p id="bio-help" class="text-sm text-muted-foreground">Maximum 240 characters.</p>
<Textarea.Root id="bio" bind:value={bio} maxlength={240} aria-describedby="bio-help" />
<p class="text-sm">{bio.length}/240</p>
```

### Invalid state

```svelte
<label for="feedback">Feedback</label>
<Textarea.Root
	id="feedback"
	bind:value={feedback}
	aria-invalid={error ? "true" : undefined}
	aria-describedby={error ? "feedback-error" : undefined}
/>
{#if error}
	<p id="feedback-error" class="text-sm text-danger">{error}</p>
{/if}
```

The local component styles `aria-invalid`; validation logic and translated error copy remain app-owned.

### Fixed height and manual resize

```svelte
<Textarea.Root class="field-sizing-fixed h-40 resize-y" placeholder="Meeting notes" />
```

The default `field-sizing-content` allows the control to grow with content where supported, with a minimum height of 4rem. Override it when the layout needs fixed sizing.

### Custom slot for a wrapper component

```svelte
<Textarea.Root data-slot="comment-input" />
```

Most applications should keep the default slot; wrapper components may use a role-specific value.

## Public API

`RootProps` is Svelte's `HTMLTextareaAttributes` with children removed and a bindable element `ref`. The component's `index.ts` and exported type are the source of truth.

| Prop        | Type                          | Default      | Behavior                                                                     |
| ----------- | ----------------------------- | ------------ | ---------------------------------------------------------------------------- |
| `value`     | Native textarea value         | —            | Bindable text content.                                                       |
| `ref`       | `HTMLTextAreaElement \| null` | `null`       | Bindable native element.                                                     |
| `data-slot` | `string`                      | `"textarea"` | Replaces the local stable hook.                                              |
| `class`     | `string`                      | —            | Merges after local dimensions, colors, focus, disabled, and invalid classes. |

All remaining native attributes and handlers—including `name`, `rows`, `cols`, `required`, `readonly`, `disabled`, `minlength`, `maxlength`, `autocomplete`, `placeholder`, `oninput`, and form attributes—are forwarded.

## Styling and DOM contract

- Default stable hook: `data-slot="textarea"`; callers may override it.
- Minimum height: 4rem; full width; content-based field sizing.
- Semantic tokens: `input`, `muted-foreground`, `ring`, and `danger`.
- States: native `disabled`, `focus-visible`, placeholder, `aria-invalid`, and dark theme classes.
- Root `class` uses `cn()`, so later Tailwind utilities replace conflicting defaults.

There are no internal elements or dependency-owned state attributes.

## Accessibility

Textarea is a native control and preserves browser keyboard, selection, form, resize, validation, and assistive behavior. Every field needs a visible associated label or an equivalent accessible name. Connect descriptions and errors with `aria-describedby`, and set `aria-invalid` only when invalid.

Do not use placeholder text as the only label. Ensure content expansion does not push essential controls out of reach, and preserve a usable manual resize option when users may need more space.

## Localization

Textarea contains no built-in copy and requires no localization messages. The app supplies and translates labels, placeholders, descriptions, counters, validation messages, and entered defaults.

## Credits

The component styling is adapted from [shadcn-svelte Textarea](https://www.shadcn-svelte.com/docs/components/textarea).
