# File Drop Zone

A compound file picker for choosing files through the native file dialog, drag and drop, or document-level clipboard paste. It validates file count, byte size, extensions, and MIME types before passing accepted `File` objects to an asynchronous upload callback. An optional page-wide overlay makes file drags visible across the app.

Use File Drop Zone when an app needs immediate client-side file handling or uploads with a reusable visual target. Do not use it as a complete upload service: the component does not transfer files, render progress, retry failures, store server state, or submit retained files through a native form by itself.

## Import

Import every public part from the component's `index.ts`:

```svelte
<script lang="ts">
	import * as FileDropZone from "@xurxomf/xvelte/components/file-drop-zone";
</script>
```

`index.ts` exports `Root`, `Trigger`, and `DragOverlay`. It also exports `RootProps`, `TriggerProps`, `DragOverlayProps`, `FileRejectedReason`, the `BYTE`, `KILOBYTE`, `MEGABYTE`, and `GIGABYTE` decimal-size constants, the `ACCEPT_IMAGE`, `ACCEPT_VIDEO`, and `ACCEPT_AUDIO` accept patterns, and `displaySize`.

## Anatomy

Place every interactive part inside one Root:

```svelte
<FileDropZone.Root onUpload={uploadFiles}>
	<FileDropZone.Trigger />
	<FileDropZone.DragOverlay />
</FileDropZone.Root>
```

Root renders the hidden native file input and provides validation/upload state to its descendants. Trigger is a label connected to that input and doubles as a drop target. DragOverlay listens for file drags across the window and, while active, renders a full-page drop target through a Bits UI Portal.

Trigger and DragOverlay require a parent Root. Root can contain either or both parts, and ordinary app content may be placed alongside them.

## Basic usage

Keep `fileCount` synchronized with files already accepted by the app when using `maxFiles`. The Root does not retain that count itself:

```svelte
<script lang="ts">
	import * as FileDropZone from "@xurxomf/xvelte/components/file-drop-zone";

	let files = $state<File[]>([]);
	let inputRef = $state<HTMLInputElement | null>(null);
	let error = $state("");

	async function receiveFiles(nextFiles: File[]) {
		error = "";
		files = [...files, ...nextFiles];
	}

	function openPickerFromKeyboard(event: KeyboardEvent) {
		if (event.key !== "Enter" && event.key !== " ") return;

		event.preventDefault();
		inputRef?.click();
	}
</script>

<FileDropZone.Root
	bind:ref={inputRef}
	onUpload={receiveFiles}
	maxFiles={5}
	fileCount={files.length}
	maxFileSize={10 * FileDropZone.MEGABYTE}
	accept={[FileDropZone.ACCEPT_IMAGE, "application/pdf"].join(",")}
	onFileRejected={({ file, reason }) => (error = file.name + ": " + reason)}
>
	<FileDropZone.Trigger role="button" tabindex="0" onkeydown={openPickerFromKeyboard} />
</FileDropZone.Root>

{#if error}
	<p role="alert">{error}</p>
{/if}

<ul>
	{#each files as file (file.name + file.lastModified)}
		<li>{file.name} — {FileDropZone.displaySize(file.size)}</li>
	{/each}
</ul>
```

`onUpload` is awaited and receives all files that passed validation in one array. While it is pending, the native input and every drop/paste path using the same Root are disabled. The component restores its internal state in a `finally` block, but upload errors are not caught; handle expected failures inside `onUpload`.

## Examples

### Custom trigger

Providing children replaces Trigger's complete default interface while preserving its label behavior, drop handlers, and connection to Root's hidden input:

```svelte
<FileDropZone.Root onUpload={receiveFiles} accept={FileDropZone.ACCEPT_IMAGE}>
	<FileDropZone.Trigger
		role="button"
		tabindex="0"
		onkeydown={(event) => {
			if (event.key !== "Enter" && event.key !== " ") return;

			event.preventDefault();
			inputRef?.click();
		}}
		class="block rounded-lg border border-dashed p-8 text-center"
	>
		<p class="font-medium">Add product images</p>
		<p class="text-sm text-muted-foreground">Choose files or drop them here.</p>
	</FileDropZone.Trigger>
</FileDropZone.Root>
```

Do not place a button, link, or other interactive control inside Trigger: it renders a `label`, and nested interactive content creates confusing activation behavior.

### Capture clipboard files across the document

`capturePaste` installs a document-level paste listener for the lifetime of Root:

```svelte
<FileDropZone.Root onUpload={receiveFiles} capturePaste>
	<FileDropZone.Trigger />
</FileDropZone.Root>
```

Use this only when pasting anywhere on the page should add attachments. Text pasted into fields continues normally; clipboard files are additionally validated and uploaded by Root.

### Page-wide drag overlay

DragOverlay appears only while files are being dragged over the window. Its default Portal target is `document.body`:

```svelte
<FileDropZone.Root onUpload={receiveFiles} maxFiles={5} fileCount={files.length}>
	<FileDropZone.Trigger />
	<FileDropZone.DragOverlay />
</FileDropZone.Root>
```

Provide children to replace the default icon and message, or configure the Bits UI Portal through `portalProps`:

```svelte
<div id="upload-overlay"></div>

<FileDropZone.Root onUpload={receiveFiles}>
	<FileDropZone.Trigger />

	<FileDropZone.DragOverlay portalProps={{ to: "#upload-overlay" }} class="bg-background/95">
		<div class="rounded-xl border border-dashed p-10 text-center">
			<p class="text-lg font-medium">Drop attachments anywhere</p>
			<p class="text-sm text-muted-foreground">Release to validate and add the files.</p>
		</div>
	</FileDropZone.DragOverlay>
</FileDropZone.Root>
```

Set `portalProps={{ disabled: true }}` to render the overlay at its declaration point. See the [Bits UI Portal API](https://bits-ui.com/docs/utilities/portal) for its complete `to` and `disabled` behavior.

### Rejection feedback and accepted patterns

`accept` uses the native comma-separated syntax. The local validator supports exact MIME types, wildcard MIME families, and filename extensions:

```svelte
<script lang="ts">
	import * as FileDropZone from "@xurxomf/xvelte/components/file-drop-zone";

	let rejections = $state<string[]>([]);
</script>

<FileDropZone.Root
	onUpload={receiveFiles}
	accept="image/*,.pdf,text/plain"
	maxFileSize={5 * FileDropZone.MEGABYTE}
	onFileRejected={({ file, reason }) => {
		rejections = [...rejections, file.name + ": " + reason];
	}}
>
	<FileDropZone.Trigger />
</FileDropZone.Root>
```

Validation stops at the first failing rule for each file: maximum byte size, then maximum count, then `accept`. `onFileRejected` runs once per rejected file. `onUpload` runs only when at least one file survives.

When a browser supplies an empty MIME type, the validator compares the filename directly with each pattern. Include explicit extensions such as `.pdf` when those files must remain acceptable even without MIME metadata; a wildcard such as `image/*` cannot match an empty type by itself.

## Public API

File Drop Zone owns its validation and event behavior. Bits UI is used only for snippet helper types and DragOverlay's Portal; see the [Bits UI Portal API](https://bits-ui.com/docs/utilities/portal) for the complete inherited Portal options. The component's `index.ts`, exported types, and local source are the source of truth.

### `FileDropZone.Root`

Type: `RootProps`, combining xvelte-owned options with native input attributes except `multiple`, `files`, `id`, and `class`.

| Prop             | Type                               | Default     | Behavior                                                                                             |
| ---------------- | ---------------------------------- | ----------- | ---------------------------------------------------------------------------------------------------- |
| `onUpload`       | `(files: File[]) => Promise<void>` | Required    | Receives accepted files as one batch and is awaited.                                                 |
| `ref`            | `HTMLInputElement \| null`         | `null`      | Bindable hidden file input. Use `ref?.click()` for a separate keyboard-accessible control.           |
| `id`             | `string`                           | generated   | Connects Trigger's `for` attribute to the hidden input. Keep it unique when overriding.              |
| `maxFiles`       | `number`                           | `undefined` | Rejects candidates whose one-based position after `fileCount` exceeds the limit.                     |
| `fileCount`      | `number`                           | `undefined` | Number of files the app already holds. Required for a persistent maximum across multiple selections. |
| `maxFileSize`    | `number`                           | `undefined` | Rejects a file when `file.size` is greater than this byte count.                                     |
| `onFileRejected` | `({ reason, file }) => void`       | `undefined` | Runs synchronously for every rejected candidate.                                                     |
| `accept`         | `string`                           | `undefined` | Native accept hint and local validation patterns separated by commas.                                |
| `capturePaste`   | `boolean`                          | `false`     | Uploads clipboard files from paste events anywhere in the document.                                  |
| `disabled`       | `boolean \| null`                  | `false`     | Disables the hidden input and prevents drop/paste uploads.                                           |
| `children`       | `Snippet`                          | `undefined` | Renders Trigger, DragOverlay, and app content after the hidden input.                                |

When `maxFiles` is supplied without `fileCount`, the component logs a console warning. It can still limit candidates within an individual batch, but it cannot know how many files earlier uploads left in app state. Candidate positions use the original batch index, so an earlier rejected candidate still counts when evaluating a later candidate's maximum-file position.

`maxFiles`, `fileCount`, and `maxFileSize` are used as supplied rather than rounded or clamped; pass non-negative values with counts expressed as whole numbers. The default Trigger displays its constraint summary only for truthy limits, so a zero value still affects validation but is not printed in the default prompt.

The generated input sets `type="file"`, `multiple` according to remaining capacity, `accept`, `disabled`, and its internal `onchange` handler. Remaining native input attributes are forwarded last. Do not override `type` or `onchange`: doing so replaces required behavior even though the current TypeScript surface permits those native attributes.

After a successful `onUpload` resolution—or a batch containing no accepted files—the input value is cleared so choosing the same file again emits another event. If `onUpload` rejects, that reset is skipped even though the internal uploading state recovers. The hidden input is not intended to retain a `FileList` for later native form submission; store or upload the callback's `File[]` yourself.

### `FileDropZone.Trigger`

Type: `TriggerProps`, based on native label attributes with `for` owned by Root.

| Prop         | Type                       | Default     | Behavior                                                               |
| ------------ | -------------------------- | ----------- | ---------------------------------------------------------------------- |
| `ref`        | `HTMLLabelElement \| null` | `null`      | Bindable rendered label.                                               |
| `children`   | `Snippet`                  | `undefined` | Replaces the complete default upload prompt.                           |
| `class`      | `string`                   | `undefined` | Merged onto the label after its local group class.                     |
| `ondragover` | native handler             | `undefined` | Runs after the component prevents the browser's default drag behavior. |
| `ondrop`     | native handler             | `undefined` | Runs after the component begins validation/upload handling.            |

Trigger always writes `for` from Root's current `id` and `aria-disabled` from shared upload availability. Without children it renders the localized icon, prompt, and optional `maxFiles`/`maxFileSize` summary.

Remaining native label attributes are forwarded. The local Trigger does not add `role`, `tabindex`, or keyboard handlers; see [Accessibility](#accessibility).

### `FileDropZone.DragOverlay`

Type: `DragOverlayProps`, combining xvelte-owned options, a children snippet, and native `div` attributes.

| Prop          | Type                                | Default     | Behavior                                                                                                |
| ------------- | ----------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------- |
| `ref`         | `HTMLDivElement \| null`            | `null`      | Bindable overlay element; it is `null` while no overlay is rendered.                                    |
| `disabled`    | `boolean`                           | `false`     | Prevents this overlay from appearing or accepting a drop. Root's disabled/uploading state also applies. |
| `portalProps` | Portal props without child snippets | `undefined` | Passed to Bits UI Portal. It supports a target through `to` and local rendering through `disabled`.     |
| `children`    | `Snippet`                           | `undefined` | Replaces the default icon and localized drop message.                                                   |
| `class`       | `string`                            | `undefined` | Merged after the full-screen overlay classes.                                                           |
| `ondragover`  | native handler                      | `undefined` | Runs after internal drag-over handling.                                                                 |
| `ondrop`      | native handler                      | `undefined` | Runs after internal depth reset and upload handling begins.                                             |

The component listens to window `dragenter`, `dragleave`, `dragover`, `dragend`, and `drop`. It tracks nested enter/leave depth and ignores drags whose `DataTransfer.types` does not contain `"Files"`. The default overlay is fixed across the viewport at `z-index: 50`.

Remaining compatible native `div` attributes are forwarded to the overlay.

### Rejection type

`FileRejectedReason` is exactly:

```ts
type FileRejectedReason = "Maximum file size exceeded" | "File type not allowed" | "Maximum files uploaded";
```

These strings are programmatic reason identifiers, not built-in visible copy. Translate the app's message when presenting a reason to people.

### Constants and `displaySize`

| Export         | Value           | Use                      |
| -------------- | --------------- | ------------------------ |
| `BYTE`         | `1`             | Base byte multiplier.    |
| `KILOBYTE`     | `1000`          | Decimal kilobyte.        |
| `MEGABYTE`     | `1_000_000`     | Decimal megabyte.        |
| `GIGABYTE`     | `1_000_000_000` | Decimal gigabyte.        |
| `ACCEPT_IMAGE` | `"image/*"`     | All image MIME subtypes. |
| `ACCEPT_VIDEO` | `"video/*"`     | All video MIME subtypes. |
| `ACCEPT_AUDIO` | `"audio/*"`     | All audio MIME subtypes. |

`displaySize(bytes)` chooses the largest supported decimal unit, rounds to zero fractional digits with `toFixed(0)`, and returns a label in B, KB, MB, or GB. It does not use binary KiB/MiB units or locale-aware number formatting.

## Styling and DOM contract

Stable xvelte hooks:

| Part              | Stable hook or attribute                                                                           |
| ----------------- | -------------------------------------------------------------------------------------------------- |
| Hidden Root input | `data-slot="file-drop-zone"` and `class="hidden"`                                                  |
| Trigger label     | `data-slot="file-drop-zone-trigger"`, `group/file-drop-zone-trigger`, and reactive `aria-disabled` |
| DragOverlay       | `data-slot="file-drop-zone-drag-overlay"`                                                          |

Trigger's `class` is merged with `cn`. Its default child interface is rendered only when no children are provided, so custom children own all visible styling. The default surface uses a dashed border, semantic muted text, accent hover background, and reduced opacity while unavailable.

DragOverlay's `class` is also merged with `cn`. The default uses a fixed full-viewport layout, translucent background, optional backdrop blur, `animate-in`, and `fade-in-0`. It is conditionally mounted rather than hidden with a persistent state attribute.

Root does not accept a `class` prop because its input must remain hidden. The component defines no CSS variable, keyframe, attachment, or shared component stylesheet.

## Accessibility

Root uses a native file input and Trigger uses a connected label, so pointer activation opens the browser's file chooser and the browser applies its normal file-selection semantics. Drag and paste are enhancements; always provide a file-dialog path because they are unavailable to some keyboard, touch, and assistive-technology users.

The local input uses `display: none` and Trigger's label is not focusable by default. For keyboard access, either:

- give Trigger `role="button"`, `tabindex="0"`, and Enter/Space handling that calls a bound Root `ref`, as shown in Basic usage; or
- provide a separate native button that calls `inputRef?.click()`.

When Root is disabled or uploading, its native input is disabled and Trigger receives `aria-disabled="true"`. If adding custom keyboard handling, avoid opening the input in your own app-disabled state. Do not place nested buttons or links inside Trigger.

Disabled drop targets ignore files, but the shared drop handler returns before calling `preventDefault()`. Applications that keep a disabled drop surface visible may add their own `ondrop` handler to prevent browser navigation or file opening.

DragOverlay is a visual drop target, not a modal dialog: it does not trap focus, announce itself, or block the underlying page semantically. Keep a persistent, labeled file-selection control available outside it.

The component does not announce accepted files, rejected files, upload progress, or upload failure. Render an `aria-live` status or `role="alert"` in the app when that feedback is important. Do not expose the raw English `FileRejectedReason` identifiers directly in a localized interface.

## Localization

The default Trigger and DragOverlay use these Paraglide messages:

| Message ID                  | English value                                        | Purpose                                              |
| --------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `xvelte_fresh_mango_drop`   | `Drop files here to upload`                          | Default DragOverlay instruction.                     |
| `xvelte_gold_gecko_choose`  | `Drag 'n' drop files here, or click to select files` | Default Trigger instruction.                         |
| `xvelte_happy_birch_count`  | `You can upload {count} files`                       | Trigger maximum-count summary.                       |
| `xvelte_indigo_mouse_limit` | `(up to {size} each)`                                | Trigger size suffix when count and size are present. |
| `xvelte_jade_tiger_maximum` | `Maximum size {size}`                                | Trigger summary when only size is present.           |

`count` comes from `maxFiles`. `size` comes from `displaySize(maxFileSize)` and therefore uses the fixed B/KB/MB/GB abbreviations.

Providing Trigger or DragOverlay children replaces their built-in visible copy. The app supplies and translates upload progress, accepted-file lists, rejection feedback, errors, custom prompts, and keyboard-control labels. `FileRejectedReason` values remain technical identifiers.

## Credits

Adapted from [shadcn-svelte-extras' File Drop Zone](https://shadcn-svelte-extras.com/docs/components/file-drop-zone). The local xvelte API, validation, paste capture, DragOverlay, localization, styling, and behavior documented here are the source of truth.
