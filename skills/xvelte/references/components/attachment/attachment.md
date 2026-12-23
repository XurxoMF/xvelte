# Attachment

A composable file and image card with metadata, upload states, sizes, orientations, independent actions, a full-card trigger, and scrollable groups. Use Attachment to present selected files, uploads, generated documents, or message attachments; it does not select, upload, download, preview, or delete files by itself.

## Import

Import every part through the component's public `index.ts`:

```svelte
<script lang="ts">
	import * as Attachment from "@xurxomf/xvelte/components/attachment";
</script>
```

The entry point exports `Root`, `Group`, `Media`, `Content`, `Title`, `Description`, `Actions`, `Action`, and `Trigger`. It also exports each part's props type, `RootSizes`, `RootOrientations`, `AttachmentState`, `MediaVariants`, `rootVariants`, and `mediaVariants`.

---

## Anatomy

Compose a single attachment in this order:

```svelte
<Attachment.Root>
	<Attachment.Media />

	<Attachment.Content>
		<Attachment.Title />
		<Attachment.Description />
	</Attachment.Content>

	<Attachment.Actions>
		<Attachment.Action />
	</Attachment.Actions>

	<Attachment.Trigger />
</Attachment.Root>
```

Only `Root` is required. `Media`, `Description`, `Actions`, and `Trigger` are optional. Put several roots inside `Group` for a horizontally scrollable, snapping row:

```svelte
<Attachment.Group>
	<Attachment.Root />
	<Attachment.Root />
</Attachment.Group>
```

---

## Basic usage

```svelte
<script lang="ts">
	import { CloseIcon, FileIcon } from "@xurxomf/xvelte/icons";

	import * as Attachment from "@xurxomf/xvelte/components/attachment";

	function removeFile() {
		// Remove the file from application state.
	}
</script>

<Attachment.Root>
	<Attachment.Media>
		<FileIcon />
	</Attachment.Media>

	<Attachment.Content>
		<Attachment.Title>sales-dashboard.pdf</Attachment.Title>
		<Attachment.Description>PDF · 2.4 MB</Attachment.Description>
	</Attachment.Content>

	<Attachment.Actions>
		<Attachment.Action aria-label="Remove sales-dashboard.pdf" onclick={removeFile}>
			<CloseIcon />
		</Attachment.Action>
	</Attachment.Actions>
</Attachment.Root>
```

Attachment renders presentation and controls but owns no file state. The app performs the action and updates `state`, metadata, or the rendered list.

---

## Examples

### Image preview and full-card link

Set `variant="image"` on `Media` and render an image with meaningful alternative text. `Trigger` can delegate its rendering to a link through `child`:

```svelte
<Attachment.Root orientation="vertical">
	<Attachment.Media variant="image">
		<img src={image.url} alt={image.alt} />
	</Attachment.Media>

	<Attachment.Content>
		<Attachment.Title>{image.name}</Attachment.Title>
		<Attachment.Description>{image.type} · {image.size}</Attachment.Description>
	</Attachment.Content>

	<Attachment.Trigger>
		{#snippet child({ props })}
			<a href={image.url} target="_blank" rel="noreferrer" aria-label={`Open ${image.name}`} {...props}></a>
		{/snippet}
	</Attachment.Trigger>
</Attachment.Root>
```

The trigger fills the card at `z-10`. `Actions` uses `z-20`, so its controls remain independently clickable.

### Upload states

Use `state` to expose the current lifecycle and provide visible status text in `Description`:

```svelte
<script lang="ts">
	import { FileIcon } from "@xurxomf/xvelte/icons";

	import * as Attachment from "@xurxomf/xvelte/components/attachment";
	import * as Spinner from "@xurxomf/xvelte/components/spinner";
</script>

<Attachment.Root state="uploading" class="w-full">
	<Attachment.Media>
		<Spinner.Root />
	</Attachment.Media>

	<Attachment.Content>
		<Attachment.Title>design-system.zip</Attachment.Title>
		<Attachment.Description>Uploading · 64%</Attachment.Description>
	</Attachment.Content>
</Attachment.Root>

<Attachment.Root state="error" class="w-full">
	<Attachment.Media>
		<FileIcon />
	</Attachment.Media>

	<Attachment.Content>
		<Attachment.Title>financial-model.xlsx</Attachment.Title>
		<Attachment.Description>Upload failed. Try again.</Attachment.Description>
	</Attachment.Content>
</Attachment.Root>
```

`uploading` and `processing` animate the title with the shared shimmer utility. `error` changes the border, media, and description to the `danger` semantic color. `idle` uses a dashed border, while `done` uses the normal presentation.

### Sizes

The three sizes adjust spacing, type, media size, and border radius:

```svelte
<div class="flex flex-col items-start gap-3">
	<Attachment.Root size="default">Default attachment</Attachment.Root>
	<Attachment.Root size="sm">Small attachment</Attachment.Root>
	<Attachment.Root size="xs">Extra-small attachment</Attachment.Root>
</div>
```

### Scrollable group

```svelte
<Attachment.Group role="region" aria-label="Selected files" tabindex={0} class="w-full">
	{#each files as file (file.id)}
		<Attachment.Root class="w-64">
			<Attachment.Content>
				<Attachment.Title>{file.name}</Attachment.Title>
				<Attachment.Description>{file.type} · {file.size}</Attachment.Description>
			</Attachment.Content>
		</Attachment.Root>
	{/each}
</Attachment.Group>
```

The group hides its scrollbar, contains horizontal overscroll, and snaps each direct Attachment root to the start. In browsers with CSS scroll-driven animation support, the mask fades only the edges that have more content; other browsers keep the content fully visible.

---

## Public API

Attachment uses native elements except for `Action`, which wraps xvelte's Button component. Native attributes are forwarded by every part, and every rendered element exposes a bindable `ref`. The component's `index.ts` and exported types are the source of truth.

### `Attachment.Root`

Type: `RootProps`, extending native `div` attributes.

| Prop          | Type                                                         | Default        | Behavior                                                                 |
| ------------- | ------------------------------------------------------------ | -------------- | ------------------------------------------------------------------------ |
| `state`       | `"idle" \| "uploading" \| "processing" \| "error" \| "done"` | `"done"`       | Sets `data-state` and activates lifecycle styling.                       |
| `size`        | `"default" \| "sm" \| "xs"`                                  | `"default"`    | Controls the root spacing, text size, radius, and descendant media size. |
| `orientation` | `"horizontal" \| "vertical"`                                 | `"horizontal"` | Places media beside the content or stacks the parts vertically.          |
| `ref`         | `HTMLDivElement \| null`                                     | `null`         | Bindable reference to the root element.                                  |
| `children`    | `Snippet`                                                    | `undefined`    | Renders the attachment parts.                                            |
| `class`       | `string`                                                     | `undefined`    | Merged after the classes returned by `rootVariants`.                     |

`RootSizes`, `RootOrientations`, and `AttachmentState` expose the xvelte-owned option types. `rootVariants` is exported for wrappers that need the same variant classes.

### `Attachment.Media`

Type: `MediaProps`, extending native `div` attributes.

| Prop       | Type                     | Default     | Behavior                                                     |
| ---------- | ------------------------ | ----------- | ------------------------------------------------------------ |
| `variant`  | `"icon" \| "image"`      | `"icon"`    | Selects icon sizing or full-cover image styling.             |
| `ref`      | `HTMLDivElement \| null` | `null`      | Bindable reference to the media element.                     |
| `children` | `Snippet`                | `undefined` | Renders an icon, Spinner, image, or other app-owned preview. |
| `class`    | `string`                 | `undefined` | Merged after the classes returned by `mediaVariants`.        |

`MediaVariants` and `mediaVariants` are exported. The component does not generate an image, infer a file type, or supply alternative text.

### `Attachment.Content`

Type: `ContentProps`, extending native `div` attributes. It renders the flexible, truncation-safe wrapper for `Title` and `Description`. `ref`, `children`, `class`, and remaining native attributes are forwarded.

### `Attachment.Title`

Type: `TitleProps`, extending native `span` attributes. It renders a single truncated line and shimmers when the nearest Root is `uploading` or `processing`. `ref`, `children`, `class`, and remaining native attributes are forwarded.

### `Attachment.Description`

Type: `DescriptionProps`, extending native `span` attributes. It renders one truncated secondary line and adopts the `danger` tone in the `error` state. `ref`, `children`, `class`, and remaining native attributes are forwarded.

### `Attachment.Actions`

Type: `ActionsProps`, extending native `div` attributes. It keeps actions above `Trigger`; in vertical orientation it is positioned at the top-right corner. `ref`, `children`, `class`, and remaining native attributes are forwarded.

### `Attachment.Action`

Type: `ActionProps`, an alias of `Button.RootProps`.

| Prop      | Type                        | Default     | Behavior                                 |
| --------- | --------------------------- | ----------- | ---------------------------------------- |
| `variant` | `Button.RootVariants`       | `"ghost"`   | Uses any variant supported by Button.    |
| `size`    | `Button.RootSizes`          | `"icon-xs"` | Uses any size supported by Button.       |
| `ref`     | `HTMLButtonElement \| null` | `null`      | Bindable Button reference.               |
| `class`   | `string`                    | `undefined` | Forwarded through Button's class merger. |

All remaining Button props, native button attributes, event callbacks, and `children` are forwarded. Action does not provide a default icon, label, handler, disabled state, or confirmation flow.

### `Attachment.Trigger`

Type: `TriggerProps`, extending native button attributes with a render-delegation snippet.

| Prop       | Type                                            | Default     | Behavior                                                                             |
| ---------- | ----------------------------------------------- | ----------- | ------------------------------------------------------------------------------------ |
| `type`     | Native button type                              | `"button"`  | Prevents accidental form submission by default.                                      |
| `child`    | `Snippet<[{ props: Record<string, unknown> }]>` | `undefined` | Replaces the button with an app-owned element that must spread the supplied `props`. |
| `ref`      | `HTMLButtonElement \| null`                     | `null`      | Bindable only when Trigger renders its native button.                                |
| `children` | `Snippet`                                       | `undefined` | Renders inside the native full-card button; normally no visible content is needed.   |
| `class`    | `string`                                        | `undefined` | Merged with the absolute full-card positioning.                                      |

When using `child`, the app owns the rendered element and its reference. Spread `props` last enough to preserve the trigger's `class` and `data-slot`, then add a meaningful accessible name.

### `Attachment.Group`

Type: `GroupProps`, extending native `div` attributes. It renders a flex row with horizontal overflow, mandatory start snapping, contained overscroll, hidden scrollbars, and an edge fade. `ref`, `children`, `class`, and remaining native attributes are forwarded.

---

## Styling and DOM contract

All colors use xvelte's semantic `card`, `card-foreground`, `muted`, `muted-foreground`, `foreground`, `border`, `ring`, and `danger` tokens. Caller classes are merged with `cn`, so later conflicting Tailwind utilities can replace local utilities.

Stable xvelte hooks:

| Part          | Element                       | Stable attributes                                                       |
| ------------- | ----------------------------- | ----------------------------------------------------------------------- |
| `Root`        | `div`                         | `data-slot="attachment"`, `data-state`, `data-size`, `data-orientation` |
| `Media`       | `div`                         | `data-slot="attachment-media"`, `data-variant`                          |
| `Content`     | `div`                         | `data-slot="attachment-content"`                                        |
| `Title`       | `span`                        | `data-slot="attachment-title"`                                          |
| `Description` | `span`                        | `data-slot="attachment-description"`                                    |
| `Actions`     | `div`                         | `data-slot="attachment-actions"`                                        |
| `Action`      | Button `button`               | `data-slot="attachment-action"`                                         |
| `Trigger`     | `button` or app-owned element | `data-slot="attachment-trigger"`                                        |
| `Group`       | `div`                         | `data-slot="attachment-group"`                                          |

`Root` is the named Tailwind group `group/attachment`. Descendants respond to its state, size, and orientation attributes. `Trigger` covers Root at `z-10`; `Actions` is at `z-20`. Keep Root positioned and preserve that stacking relationship when extending the component.

The shared `shimmer` utility uses a text-clipped gradient, reverses in right-to-left documents, and disables its animation under `prefers-reduced-motion: reduce`. The `scroll-fade-x` utility uses a direction-aware mask, scroll-driven animations where supported, and a static fade fallback. Group also uses the shared `no-scrollbar` utility.

---

## Accessibility

Attachment has no implicit document, list, progress, or status semantics. Choose semantics and announcements based on the surrounding feature.

- Give every icon-only `Action` an `aria-label` that identifies both the operation and file.
- Give `Trigger` an accessible name describing its result, such as “Preview report.pdf” or “Open photo.jpg”.
- When `child` renders an anchor, provide a valid `href`; when it renders another control, preserve native keyboard behavior.
- Do not put another interactive element below the full-card Trigger. Put independent controls inside `Actions`, whose higher stacking level keeps them reachable.
- Describe failures in visible text. The `error` color alone is not sufficient.
- Announce asynchronous upload changes with an app-owned live region when users need immediate feedback. `state` is visual and does not create one.
- Supply meaningful `alt` text for informative images and `alt=""` for decorative previews.
- A presentational `Group` containing no focusable descendants should normally receive `tabindex={0}`, a suitable role, and an accessible name so keyboard users can reach and scroll it.
- Preserve the repository's global focus-visible styling and verify that the absolute Trigger focus ring remains visible around the card.

---

## Localization

Attachment has no built-in human-readable copy and imports no localization messages. The app supplies and translates filenames when appropriate, file metadata, upload and processing status, failure reasons, action labels, trigger labels, group labels, and live announcements. Technical values in `data-state`, `data-size`, `data-orientation`, and `data-variant` are not translated.

---

## Credits

Attachment is adapted from the [shadcn-svelte Attachment](https://www.shadcn-svelte.com/docs/components/attachment). Its files, type names, semantic danger color, Tailwind utilities, import structure, and edge-fade behavior have been adapted to xvelte's local conventions.

---
