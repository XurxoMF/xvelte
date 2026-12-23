# Alert Dialog

An accessible modal confirmation dialog for important decisions that require an explicit response. It manages open state, portal rendering, overlay, focus trapping, scroll locking, accessible title and description relationships, confirmation and cancellation controls, two content sizes, and an optional media area.

Use an alert dialog when a consequential action must be confirmed or when proceeding without a response would be unsafe, such as deleting data or abandoning unsaved work. Do not use it for ordinary information, non-blocking feedback, complex multi-step forms, or actions that can be reversed easily; use Alert, Dialog, or a toast when interruption is unnecessary.

## Import

Import the component from its public `index.ts` entry point:

```svelte
<script lang="ts">
	import * as AlertDialog from "@xurxomf/xvelte/components/alert-dialog";
</script>
```

Alert Dialog's `index.ts` exports `Root`, `Trigger`, `Content`, `Header`, `Media`, `Title`, `Description`, `Footer`, `Cancel`, `Action`, `Portal`, and `Overlay`, together with a named props type for every part: `RootProps`, `TriggerProps`, `ContentProps`, `HeaderProps`, `MediaProps`, `TitleProps`, `DescriptionProps`, `FooterProps`, `CancelProps`, `ActionProps`, `PortalProps`, and `OverlayProps`.

## Anatomy

Compose the public parts in this order:

```svelte
<AlertDialog.Root>
	<AlertDialog.Trigger>Open confirmation</AlertDialog.Trigger>

	<AlertDialog.Content>
		<AlertDialog.Header>
			<!-- Optional AlertDialog.Media -->
			<AlertDialog.Title>Confirmation title</AlertDialog.Title>
			<AlertDialog.Description>Explain the consequence clearly.</AlertDialog.Description>
		</AlertDialog.Header>

		<AlertDialog.Footer>
			<AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
			<AlertDialog.Action>Continue</AlertDialog.Action>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>
```

Unlike the underlying Bits UI anatomy, xvelte's `Content` automatically renders `Portal` and `Overlay`. Do not wrap ordinary `Content` in another `AlertDialog.Portal` or add a sibling `AlertDialog.Overlay`; the standalone exports exist for lower-level composition and maintenance. `Header`, `Footer`, and `Media` are local layout parts rather than Bits UI primitives.

## Basic usage

```svelte
<script lang="ts">
	import { rootVariants as buttonVariants } from "@xurxomf/xvelte/components/button";
	import * as AlertDialog from "@xurxomf/xvelte/components/alert-dialog";
</script>

<AlertDialog.Root>
	<AlertDialog.Trigger class={buttonVariants({ variant: "outline" })}>Delete project</AlertDialog.Trigger>

	<AlertDialog.Content>
		<AlertDialog.Header>
			<AlertDialog.Title>Delete this project?</AlertDialog.Title>
			<AlertDialog.Description>This permanently removes the project and its deployment history.</AlertDialog.Description>
		</AlertDialog.Header>

		<AlertDialog.Footer>
			<AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
			<AlertDialog.Action variant="danger">Delete project</AlertDialog.Action>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>
```

`Trigger` is an unstyled Bits UI trigger, so apply button classes or compose it with another accessible control. `Cancel` closes without confirming. `Action` communicates the affirmative choice but does not close automatically; your app must perform the work and update `open` when appropriate.

## Examples

### Controlled state and asynchronous action

Bind `open` when application code must open or close the dialog or wait for asynchronous work before dismissing it.

```svelte
<script lang="ts">
	import { rootVariants as buttonVariants } from "@xurxomf/xvelte/components/button";
	import * as AlertDialog from "@xurxomf/xvelte/components/alert-dialog";

	let open = $state(false);
	let deleting = $state(false);

	async function deleteAccount() {
		deleting = true;

		try {
			await removeAccount();
			open = false;
		} finally {
			deleting = false;
		}
	}
</script>

<AlertDialog.Root bind:open>
	<AlertDialog.Trigger class={buttonVariants({ variant: "danger" })}>Delete account</AlertDialog.Trigger>

	<AlertDialog.Content>
		<AlertDialog.Header>
			<AlertDialog.Title>Delete your account?</AlertDialog.Title>
			<AlertDialog.Description>This action cannot be undone.</AlertDialog.Description>
		</AlertDialog.Header>

		<AlertDialog.Footer>
			<AlertDialog.Cancel disabled={deleting}>Cancel</AlertDialog.Cancel>
			<AlertDialog.Action variant="danger" disabled={deleting} onclick={deleteAccount}>
				{deleting ? "Deleting…" : "Delete account"}
			</AlertDialog.Action>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>
```

`removeAccount` represents application code. Keep the dialog open when the operation fails, present an accessible error, and let the user retry or cancel.

### Compact content with media

`size="sm"` keeps the narrow width and changes `Footer` to a two-column grid at every viewport. `Media` provides a fixed visual container inside `Header`.

```svelte
<script lang="ts">
	import { AlertWarningIcon } from "@xurxomf/xvelte/icons";
	import * as AlertDialog from "@xurxomf/xvelte/components/alert-dialog";
</script>

<AlertDialog.Root>
	<AlertDialog.Trigger>Discard changes</AlertDialog.Trigger>

	<AlertDialog.Content size="sm">
		<AlertDialog.Header>
			<AlertDialog.Media>
				<AlertWarningIcon aria-hidden="true" />
			</AlertDialog.Media>

			<AlertDialog.Title>Discard changes?</AlertDialog.Title>
			<AlertDialog.Description>Your unsaved edits will be lost.</AlertDialog.Description>
		</AlertDialog.Header>

		<AlertDialog.Footer>
			<AlertDialog.Cancel>Keep editing</AlertDialog.Cancel>
			<AlertDialog.Action variant="danger">Discard</AlertDialog.Action>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>
```

You provide any icons. `Media` sizes an SVG to `1.5rem` unless the SVG already has a class containing `size-`.

### Content inside a form

`Content` portals to `document.body` by default. Disable its internal portal when the content must remain a descendant of a form, for example so an `Action` with `type="submit"` submits that form.

```svelte
<form method="POST" action="?/delete-project">
	<AlertDialog.Root>
		<AlertDialog.Trigger type="button">Delete project</AlertDialog.Trigger>

		<AlertDialog.Content portalProps={{ disabled: true }}>
			<AlertDialog.Header>
				<AlertDialog.Title>Delete this project?</AlertDialog.Title>
				<AlertDialog.Description>This action cannot be undone.</AlertDialog.Description>
			</AlertDialog.Header>

			<AlertDialog.Footer>
				<AlertDialog.Cancel type="button">Cancel</AlertDialog.Cancel>
				<AlertDialog.Action type="submit" variant="danger">Delete project</AlertDialog.Action>
			</AlertDialog.Footer>
		</AlertDialog.Content>
	</AlertDialog.Root>
</form>
```

Disabling the portal also changes stacking and clipping behavior. Ensure the form's ancestors do not clip or obscure the fixed overlay and content.

## Public API

The primitive-backed parts forward the applicable Bits UI props and native attributes. The tables below document the xvelte-owned surface and adaptations; use the [Bits UI Alert Dialog API reference](https://www.bits-ui.com/docs/components/alert-dialog#api-reference) for the complete inherited API.

### `AlertDialog.Root`

Type: `RootProps`, an alias of `AlertDialogPrimitive.RootProps`.

| Prop                   | Type                      | Default     | xvelte behavior                                                 |
| ---------------------- | ------------------------- | ----------- | --------------------------------------------------------------- |
| `open`                 | `boolean`                 | `false`     | Bindable open state.                                            |
| `onOpenChange`         | `(open: boolean) => void` | `undefined` | Called when the state changes.                                  |
| `onOpenChangeComplete` | `(open: boolean) => void` | `undefined` | Called after the opening or closing animation completes.        |
| `children`             | `Snippet`                 | `undefined` | Renders the trigger and content within the shared dialog state. |

`Root` renders no DOM element.

### `AlertDialog.Trigger`

Type: `TriggerProps`, an alias of the Bits UI trigger props.

| Prop       | Type                        | Default     | xvelte behavior                                             |
| ---------- | --------------------------- | ----------- | ----------------------------------------------------------- |
| `children` | `Snippet`                   | `undefined` | Renders the trigger label or content.                       |
| `child`    | `Snippet<{ props: ... }>`   | `undefined` | Delegates rendering while preserving primitive behavior.    |
| `ref`      | `HTMLButtonElement \| null` | `null`      | Bindable reference to the default trigger button.           |
| `class`    | `string`                    | `undefined` | Forwarded without local visual styles; style it explicitly. |

The wrapper adds `data-slot="alert-dialog-trigger"` and forwards native button attributes.

### `AlertDialog.Content`

Type: `ContentProps`, the Bits UI content props without the primitive `child` render-delegation prop, plus local `size` and `portalProps`.

| Prop          | Type                                       | Default     | xvelte behavior                                                                                 |
| ------------- | ------------------------------------------ | ----------- | ----------------------------------------------------------------------------------------------- |
| `size`        | `"default" \| "sm"`                        | `"default"` | Sets `data-size` and controls the responsive content, header, title, media, and footer layouts. |
| `portalProps` | `Omit<PortalProps, "children" \| "child">` | `undefined` | Passed to the automatically rendered `Portal`; supports `to` and `disabled`.                    |
| `children`    | `Snippet`                                  | `undefined` | Renders the dialog body.                                                                        |
| `ref`         | `HTMLDivElement \| null`                   | `null`      | Bindable reference to the content element.                                                      |
| `class`       | `string`                                   | `undefined` | Merged with local positioning, surface, responsive size, and open/closed animation styles.      |

`Content` automatically renders `Portal` and `Overlay`, and its own primitive `child` prop is intentionally unavailable. Important inherited props include `onOpenAutoFocus`, `onCloseAutoFocus`, `trapFocus`, `preventScroll`, `forceMount`, `onEscapeKeydown`, `escapeKeydownBehavior`, `onInteractOutside`, and `interactOutsideBehavior`.

### `AlertDialog.Header`

Type: `HeaderProps`, based on native `div` attributes with a bindable element reference.

| Prop       | Type                     | Default     | xvelte behavior                                                                      |
| ---------- | ------------------------ | ----------- | ------------------------------------------------------------------------------------ |
| `children` | `Snippet`                | `undefined` | Renders optional media followed by title and description.                            |
| `ref`      | `HTMLDivElement \| null` | `null`      | Bindable reference to the header wrapper.                                            |
| `class`    | `string`                 | `undefined` | Merged with size-aware grid, alignment, media-detection, and responsive text styles. |

`Header` is a visual grouping `div`; accessible naming comes from `Title` and `Description`.

### `AlertDialog.Media`

Type: `MediaProps`, based on native `div` attributes with a bindable element reference.

| Prop       | Type                     | Default     | xvelte behavior                                                              |
| ---------- | ------------------------ | ----------- | ---------------------------------------------------------------------------- |
| `children` | `Snippet`                | `undefined` | Renders an icon or other compact visual supplied by your app.                |
| `ref`      | `HTMLDivElement \| null` | `null`      | Bindable reference to the media wrapper.                                     |
| `class`    | `string`                 | `undefined` | Merged with fixed size, muted background, icon sizing, and grid-span styles. |

`Media` is optional and does not provide an icon or accessible name.

### `AlertDialog.Title`

Type: `TitleProps`, an alias of the Bits UI title props.

| Prop       | Type                         | Default     | xvelte behavior                                             |
| ---------- | ---------------------------- | ----------- | ----------------------------------------------------------- |
| `level`    | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `3`         | Sets the accessible heading level through Bits UI.          |
| `children` | `Snippet`                    | `undefined` | Renders the accessible title.                               |
| `ref`      | `HTMLDivElement \| null`     | `null`      | Bindable reference to the title element.                    |
| `class`    | `string`                     | `undefined` | Merged with typography and size/media-aware grid placement. |

Keep exactly one meaningful title in normal use so the content receives an accessible name.

### `AlertDialog.Description`

Type: `DescriptionProps`, an alias of the Bits UI description props.

| Prop       | Type                     | Default     | xvelte behavior                                                        |
| ---------- | ------------------------ | ----------- | ---------------------------------------------------------------------- |
| `children` | `Snippet`                | `undefined` | Renders the accessible explanation of the choice and its consequences. |
| `ref`      | `HTMLDivElement \| null` | `null`      | Bindable reference to the description element.                         |
| `class`    | `string`                 | `undefined` | Merged with muted text, responsive wrapping, and direct-link styles.   |

### `AlertDialog.Footer`

Type: `FooterProps`, based on native `div` attributes with a bindable element reference.

| Prop       | Type                     | Default     | xvelte behavior                                                            |
| ---------- | ------------------------ | ----------- | -------------------------------------------------------------------------- |
| `children` | `Snippet`                | `undefined` | Usually renders `Cancel` followed by `Action`.                             |
| `ref`      | `HTMLDivElement \| null` | `null`      | Bindable reference to the footer wrapper.                                  |
| `class`    | `string`                 | `undefined` | Merged with inset surface styling and size-aware responsive button layout. |

The default mobile column uses `flex-col-reverse`, so writing `Cancel` before `Action` keeps the affirmative action visually prominent while desktop layout preserves source order.

### `AlertDialog.Cancel`

Type: `CancelProps`, which extends the Bits UI cancel props with xvelte Button variants and sizes.

| Prop      | Type                        | Default     | xvelte behavior                           |
| --------- | --------------------------- | ----------- | ----------------------------------------- |
| `variant` | `Button.RootVariants`       | `"outline"` | Applies any public Button visual variant. |
| `size`    | `Button.RootSizes`          | `"default"` | Applies any public Button size.           |
| `ref`     | `HTMLButtonElement \| null` | `null`      | Bindable reference to the default button. |
| `class`   | `string`                    | `undefined` | Merged after Button classes.              |

`Cancel` closes the dialog without confirming. It also forwards `children`, `child`, `disabled`, event handlers, and native button attributes.

### `AlertDialog.Action`

Type: `ActionProps`, which extends the Bits UI action props with xvelte Button variants and sizes.

| Prop      | Type                        | Default     | xvelte behavior                           |
| --------- | --------------------------- | ----------- | ----------------------------------------- |
| `variant` | `Button.RootVariants`       | `"default"` | Applies any public Button visual variant. |
| `size`    | `Button.RootSizes`          | `"default"` | Applies any public Button size.           |
| `ref`     | `HTMLButtonElement \| null` | `null`      | Bindable reference to the default button. |
| `class`   | `string`                    | `undefined` | Merged after Button classes.              |

`Action` does not close the dialog automatically. It forwards `children`, `child`, `disabled`, `type`, event handlers, and other native button attributes so your app can run synchronous, asynchronous, or form actions and then update `open`.

### `AlertDialog.Portal`

Type: `PortalProps`, an alias of the Bits UI portal props.

| Prop       | Type                | Default         | xvelte behavior                                       |
| ---------- | ------------------- | --------------- | ----------------------------------------------------- |
| `to`       | `Element \| string` | `document.body` | Selects the portal target.                            |
| `disabled` | `boolean`           | `false`         | Renders children in place instead of portalling them. |
| `children` | `Snippet`           | `undefined`     | Renders portal content.                               |

Ordinary composition configures this internal part through `Content.portalProps` instead of rendering it directly.

### `AlertDialog.Overlay`

Type: `OverlayProps`, an alias of the Bits UI overlay props.

| Prop         | Type                      | Default     | xvelte behavior                                                             |
| ------------ | ------------------------- | ----------- | --------------------------------------------------------------------------- |
| `forceMount` | `boolean`                 | `false`     | Keeps the overlay mounted for custom presence handling.                     |
| `children`   | `Snippet`                 | `undefined` | Forwards optional overlay content.                                          |
| `child`      | `Snippet<{ props: ... }>` | `undefined` | Delegates rendering while retaining the primitive behavior.                 |
| `ref`        | `HTMLDivElement \| null`  | `null`      | Bindable reference to the overlay element.                                  |
| `class`      | `string`                  | `undefined` | Merged with fixed coverage, backdrop, stacking, and state animation styles. |

Ordinary composition receives the default internal overlay from `Content`.

Use `index.ts` and the exported props types as the source of truth for the local API. The installed Bits UI types define all inherited options, while Button's `index.ts` defines valid action and cancel variants and sizes.

## Styling and DOM contract

Alert Dialog uses semantic Tailwind tokens, the shared Animations style, Bits UI state attributes, and parent group/data selectors. `Content` and `Overlay` fade in and out; `Content` also scales between 95% and 100%.

Stable xvelte hooks:

| Part          | `data-slot`                | Additional stable contract                                                   |
| ------------- | -------------------------- | ---------------------------------------------------------------------------- |
| `Trigger`     | `alert-dialog-trigger`     | Unstyled by xvelte.                                                          |
| `Overlay`     | `alert-dialog-overlay`     | Fixed at `z-50`; rendered automatically by `Content`.                        |
| `Content`     | `alert-dialog-content`     | `data-size` is `default` or `sm`; group name `alert-dialog-content`; `z-50`. |
| `Header`      | `alert-dialog-header`      | Detects `Media` and responds to the content size.                            |
| `Media`       | `alert-dialog-media`       | Controls the media-aware header grid and default SVG size.                   |
| `Title`       | `alert-dialog-title`       | Responds to the content size and presence of media.                          |
| `Description` | `alert-dialog-description` | Styles direct links and semantic supporting text.                            |
| `Footer`      | `alert-dialog-footer`      | Responds to `data-size` on `Content`.                                        |
| `Cancel`      | `alert-dialog-cancel`      | Uses Button variants.                                                        |
| `Action`      | `alert-dialog-action`      | Uses Button variants.                                                        |

Bits UI also supplies `data-state`, `data-open`/`data-closed`-compatible state, nested-dialog attributes, ARIA relationships, and `--bits-dialog-depth`/`--bits-dialog-nested-count`. Treat the state and nesting details as dependency-owned; use the exact [Bits UI Alert Dialog documentation](https://www.bits-ui.com/docs/components/alert-dialog) before relying on advanced nesting behavior.

Classes passed to styled parts are merged after local classes with `cn`, so conflicting Tailwind utilities favor classes from your app. Preserve `data-slot` and `data-size`: local cross-part selectors depend on them.

## Accessibility

Bits UI provides modal dialog semantics, the accessible title and description relationships, focus trapping, initial focus, focus restoration, Escape handling, outside-interaction behavior, and body scroll locking.

- Always provide a concise `Title` and a `Description` that states the consequence in concrete language. Do not rely on an icon or button labels alone.
- Choose a `Title.level` that fits the surrounding heading hierarchy; the primitive default is `3`.
- Use specific action labels such as “Delete project” instead of vague labels such as “Yes” or “Continue”. Make the safer escape clear with `Cancel`.
- Keep `Cancel` available unless the user truly cannot leave the decision. By default, Escape also closes the dialog and outside interaction is ignored.
- `Action` does not close automatically. Keep the dialog open during failed or pending work, prevent duplicate submissions, announce errors, and close only after the operation reaches the intended state.
- Decorative media icons should use `aria-hidden="true"`. Meaningful media needs an accessible name, but the title and description must still make the decision understandable without it.
- Avoid disabling `trapFocus`, `preventScroll`, Escape handling, or focus restoration unless the alternative behavior has been tested with keyboard and assistive technology.
- When using render delegation through `Trigger`, `Action`, `Cancel`, or `Overlay`, apply every primitive-provided prop to the rendered element so semantics and event handling are preserved.

## Localization

Alert Dialog has no built-in user-facing copy or localization messages. Your app provides and translates trigger text, title, description, cancel and action labels, pending/error feedback, and accessible media names. Keep action labels explicit after translation and parameterize dynamic object names inside your app's messages.

The `default`, `sm`, Button variant/size names, state values, and `data-slot` identifiers are implementation values and must not be translated.

## Credits

Alert Dialog is adapted from the [shadcn-svelte Alert Dialog](https://www.shadcn-svelte.com/docs/components/alert-dialog). Its implementation has been modified to follow xvelte's local composition, content sizing, media, Button, portal, styling, utility, and import conventions.
