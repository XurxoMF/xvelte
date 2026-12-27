# Command

A composable command menu for searching, filtering, navigating, and selecting actions or destinations. It supports grouped results, disabled items, links, keyboard shortcuts, loading and empty states, custom filtering, controlled selection, an imperative navigation API, and an optional modal presentation.

Use Command for command palettes, searchable action lists, launchers, and other interfaces where selecting a result performs an action. Use Combobox when the result represents a persistent form value, and do not use Command as ordinary site navigation when visible links would be clearer and easier to discover.

## Import

Import all parts from the component's public `index.ts` entry point:

```svelte
<script lang="ts">
	import * as Command from "@xurxomf/xvelte/components/command";
</script>
```

Command's `index.ts` exports `Root`, `Dialog`, `Input`, `List`, `Group`, `GroupHeading`, `Item`, `LinkItem`, `Empty`, `Loading`, `Separator`, and `Shortcut`. It also exports `RootApi` and the props type for every public part.

## Anatomy

Compose a search input and result list beneath one root:

```svelte
<Command.Root label="Application commands">
	<Command.Input placeholder="Search commands..." />

	<Command.List aria-label="Available commands">
		<Command.Empty>No commands found.</Command.Empty>

		<Command.Group value="suggestions">
			{#snippet heading()}
				<Command.GroupHeading>Suggestions</Command.GroupHeading>
			{/snippet}
			<Command.Item value="open-settings">Open settings</Command.Item>
		</Command.Group>

		<Command.Separator />

		<Command.Group value="help">
			{#snippet heading()}
				<Command.GroupHeading>Help</Command.GroupHeading>
			{/snippet}
			<Command.LinkItem value="open-help" href="/help">Help center</Command.LinkItem>
		</Command.Group>
	</Command.List>
</Command.Root>
```

`Root` owns the search, filtered results, and current item state. `Input` changes the search query. `List` contains `Empty`, `Loading`, groups, items, links, and separators. `Group` renders its own optional heading around its items. `Shortcut` is a presentational suffix inside an Item. `Dialog` replaces `Root` when the complete menu should be modal.

`List` creates the internal viewport for sorting and connects it to `Input`. `Group` renders its items inside the internal group container. Place `GroupHeading` in the named `heading` snippet to label those items.

## Basic usage

```svelte
<script lang="ts">
	import * as Command from "@xurxomf/xvelte/components/command";

	function runCommand(command: string) {
		console.info("Run command", command);
	}
</script>

<Command.Root label="Workspace commands" class="max-w-md border shadow-md">
	<Command.Input placeholder="Search workspace commands..." />

	<Command.List aria-label="Workspace commands">
		<Command.Empty>No commands found.</Command.Empty>

		<Command.Group value="workspace">
			{#snippet heading()}
				<Command.GroupHeading>Workspace</Command.GroupHeading>
			{/snippet}
			<Command.Item value="create-project" onSelect={() => runCommand("create-project")}>Create project</Command.Item>
			<Command.Item value="open-project" onSelect={() => runCommand("open-project")}>Open project</Command.Item>
			<Command.Item value="archive-project" disabled>Archive project</Command.Item>
		</Command.Group>
	</Command.List>
</Command.Root>
```

Give every item a stable, unique `value`. That value drives filtering, ranking, selection, and `Root.value`; `onSelect` is the appropriate place to run the associated action.

## Examples

### Command palette dialog

`Dialog` combines the local Dialog and Command roots. The keyboard shortcut remains application behavior and must be registered by the app:

```svelte
<script lang="ts">
	import * as Command from "@xurxomf/xvelte/components/command";

	let open = $state(false);

	function handleKeydown(event: KeyboardEvent) {
		if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
			event.preventDefault();
			open = !open;
		}
	}
</script>

<svelte:document onkeydown={handleKeydown} />

<button type="button" onclick={() => (open = true)}>Open command palette</button>

<Command.Dialog bind:open label="Command palette commands" title="Command palette" description="Search for an action to run">
	<Command.Input placeholder="Search actions..." autofocus />

	<Command.List aria-label="Actions">
		<Command.Empty>No actions found.</Command.Empty>

		<Command.Group value="navigation">
			{#snippet heading()}
				<Command.GroupHeading>Navigation</Command.GroupHeading>
			{/snippet}
			<Command.LinkItem value="open-dashboard" href="/dashboard">Dashboard</Command.LinkItem>
			<Command.LinkItem value="open-settings" href="/settings">Settings</Command.LinkItem>
		</Command.Group>
	</Command.List>
</Command.Dialog>
```

`title` and `description` are rendered in a screen-reader-only Dialog header. The default dialog has no visible close button; set `showCloseButton` when a pointer-accessible close control is wanted. Escape and outside interaction are handled by Dialog according to its configured behavior.

### Selection and search bindings

The Root binding and Input binding represent different state:

```svelte
<script lang="ts">
	import * as Command from "@xurxomf/xvelte/components/command";

	let selectedValue = $state("");
	let search = $state("");
</script>

<Command.Root bind:value={selectedValue} label="Documentation commands" loop>
	<Command.Input bind:value={search} placeholder="Search documentation..." />

	<Command.List aria-label="Documentation commands">
		<Command.Empty>No documentation found.</Command.Empty>
		<Command.Item value="open-api-reference">API reference</Command.Item>
		<Command.Item value="open-examples">Examples</Command.Item>
	</Command.List>
</Command.Root>

<p>Search query: {search}</p>
<p>Current command item: {selectedValue}</p>
```

`Input.value` is the query. `Root.value` is the current command item, which can change through keyboard or pointer navigation before the item is activated. Do not treat `Root.value` alone as proof that an action was executed; use each item's `onSelect` for that.

### Keywords and custom filtering

Add alternate search terms through `keywords`, or replace the default score function on Root:

```svelte
<script lang="ts">
	function strictFilter(value: string, search: string, keywords: string[] = []) {
		const query = search.trim().toLocaleLowerCase();
		if (!query) return 1;

		return [value, ...keywords].some((candidate) => candidate.toLocaleLowerCase().includes(query)) ? 1 : 0;
	}
</script>

<Command.Root label="Editor commands" filter={strictFilter}>
	<Command.Input placeholder="Search editor commands..." />

	<Command.List aria-label="Editor commands">
		<Command.Item value="toggle-command-palette" keywords={["launcher", "quick actions"]}>Command palette</Command.Item>
		<Command.Item value="format-document" keywords={["prettier", "indent"]}>Format document</Command.Item>
	</Command.List>
</Command.Root>
```

A custom filter returns a score from `0` to `1`; `0` hides an item. Set `shouldFilter={false}` when results are already filtered or fetched externally, then conditionally render only the desired items yourself.

### Links and shortcuts

Use `LinkItem` for navigation so normal link behavior, preloading, and modifier-click behavior remain available:

```svelte
<Command.Group value="account">
	{#snippet heading()}
		<Command.GroupHeading>Account</Command.GroupHeading>
	{/snippet}
	<Command.LinkItem value="open-profile" href="/account/profile">
		Profile
		<Command.Shortcut>⌘P</Command.Shortcut>
	</Command.LinkItem>

	<Command.Item value="sign-out" onSelect={signOut}>
		Sign out
		<Command.Shortcut>⇧⌘Q</Command.Shortcut>
	</Command.Item>
</Command.Group>
```

`Shortcut` displays a key hint at the inline end of either an `Item` or `LinkItem`. Register the actual shortcut separately. The currently active row receives the same highlight style in both cases.

### Loading results

```svelte
<Command.List aria-label="Remote commands" aria-busy={loading}>
	{#if loading}
		<Command.Loading {progress}>Loading commands…</Command.Loading>
	{:else}
		<Command.Empty>No remote commands found.</Command.Empty>
		<!-- Render loaded groups and items -->
	{/if}
</Command.List>
```

`Loading.progress` is a number from `0` to `100`. Command does not fetch data, announce application-specific loading copy, or manage request errors.

### Imperative navigation

Bind the local `api` prop when custom navigation needs the installed Bits UI methods:

```svelte
<script lang="ts">
	import * as Command from "@xurxomf/xvelte/components/command";

	let api = $state<Command.RootApi | null>(null);

	function selectLastItem() {
		const items = api?.getValidItems() ?? [];
		if (items.length > 0) api?.updateSelectedToIndex(items.length - 1);
	}
</script>

<button type="button" onclick={selectLastItem}>Select last available command</button>

<Command.Root bind:api label="Commands">
	<!-- Input and list -->
</Command.Root>
```

Use `bind:ref` instead when the app needs the rendered root `div`. `Command.Dialog` exposes the Command root's `ref` and `value`, but its public type does not expose `api`.

## Public API

Every primitive-based part forwards the remaining compatible Bits UI and native element props unless a local adaptation below says otherwise. The tables summarize local behavior and the inherited options most important in normal use; see the exact [Bits UI Command API reference](https://www.bits-ui.com/docs/components/command#api-reference) for the complete primitive API.

### `Command.Root`

Type: `RootProps`, based on Bits UI `Command.RootProps` with one local imperative binding.

| Prop                      | Type                                                             | Default      | xvelte behavior                                                                                                     |
| ------------------------- | ---------------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------- |
| `api`                     | `RootApi \| null`                                                | `null`       | Bindable Bits UI component API; distinct from the DOM ref.                                                          |
| `value`                   | `string`                                                         | `""`         | Bindable current item value.                                                                                        |
| `onValueChange`           | `(value: string) => void`                                        | `undefined`  | Runs when Bits UI changes the current item value.                                                                   |
| `label`                   | `string`                                                         | `""`         | Screen-reader label for the command menu. Supply a meaningful non-empty value.                                      |
| `filter`                  | `(value: string, search: string, keywords?: string[]) => number` | Bits default | Scores each result from `0` to `1`.                                                                                 |
| `shouldFilter`            | `boolean`                                                        | `true`       | Enables built-in filtering and score-based sorting.                                                                 |
| `loop`                    | `boolean`                                                        | `false`      | Wraps keyboard item navigation at the first and last valid items.                                                   |
| `vimBindings`             | `boolean`                                                        | `true`       | Enables `Ctrl+N/J/P/K` navigation.                                                                                  |
| `disablePointerSelection` | `boolean`                                                        | `false`      | Stops pointer movement from changing the current item.                                                              |
| `disableInitialScroll`    | `boolean`                                                        | `false`      | Prevents the initial selected item from being scrolled into view; later selection still scrolls.                    |
| `columns`                 | `number \| null`                                                 | `null`       | Configures grid navigation columns.                                                                                 |
| `onStateChange`           | `(state: Readonly<CommandState>) => void`                        | `undefined`  | Receives batched snapshots of query, selected value, visible items, and groups. `CommandState` is dependency-owned. |
| `ref`                     | `HTMLDivElement \| null`                                         | `null`       | Bindable reference to the rendered root element.                                                                    |
| `class`                   | `string`                                                         | `undefined`  | Merged after local layout, clipping, popover surface, and radius styles.                                            |
| `children` / `child`      | Bits UI snippets                                                 | `undefined`  | Render normal descendants or delegate the root element while retaining supplied primitive props.                    |

Remaining compatible `div` attributes are forwarded. The final spread can override `data-slot="command"`; doing so breaks the documented styling hook and is not recommended.

### `RootApi`

`RootApi` is the installed Bits UI Root component API exposed through `bind:api`:

| Method                          | Result                                                                       |
| ------------------------------- | ---------------------------------------------------------------------------- |
| `getValidItems()`               | Returns visible, non-disabled item elements in navigation order.             |
| `updateSelectedToIndex(index)`  | Selects a valid item by zero-based index; invalid indexes do nothing.        |
| `updateSelectedByItem(change)`  | Moves relative to the current item; use `1` for next and `-1` for previous.  |
| `updateSelectedByGroup(change)` | Moves to the next or previous group's first valid item; accepts `1` or `-1`. |

The exact API follows the installed stable Bits UI version. Check the exported `RootApi` type before depending on additional methods.

### `Command.Dialog`

Type: `DialogProps`, combining Bits UI Dialog Root and Command Root props after removing their child snippets.

| Prop              | Type                        | Default                            | xvelte behavior                                                                                                       |
| ----------------- | --------------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `open`            | `boolean`                   | `false`                            | Bindable Dialog open state.                                                                                           |
| `value`           | `string`                    | `""`                               | Bindable current Command item value.                                                                                  |
| `ref`             | `HTMLDivElement \| null`    | `null`                             | Bindable reference to the inner Command root, not the Dialog content.                                                 |
| `title`           | `string`                    | `"Command Palette"`                | Screen-reader-only Dialog title.                                                                                      |
| `description`     | `string`                    | `"Search for a command to run..."` | Screen-reader-only Dialog description.                                                                                |
| `showCloseButton` | `boolean`                   | `false`                            | Shows the local Dialog content's close icon button.                                                                   |
| `portalProps`     | Bits UI Dialog Portal props | `undefined`                        | Passed to the local Dialog content's portal.                                                                          |
| `class`           | `string`                    | `undefined`                        | Styles Dialog Content; merged after its top-third position, zero vertical translation, clipping, radius, and padding. |
| `children`        | `Snippet \| undefined`      | `undefined`                        | Renders Command parts inside the inner root.                                                                          |

Inherited Command options such as `filter`, `shouldFilter`, `loop`, `label`, and `onStateChange`, and Dialog options such as modal and open-change behavior, are accepted by the combined type. The local implementation forwards the same remaining props object to both roots, so test advanced root-specific options against the installed versions. `Dialog` does not expose `api`, Dialog Content positioning props, or a visible header. See the [Bits UI Dialog API](https://www.bits-ui.com/docs/components/dialog#api-reference) for inherited modal behavior.

### `Command.Input`

Type: `InputProps`, matching Bits UI Command Input props.

| Prop                 | Type                       | Default     | xvelte behavior                                                                                                    |
| -------------------- | -------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------ |
| `value`              | `string`                   | `""`        | Bindable search query.                                                                                             |
| `ref`                | `HTMLInputElement \| null` | `null`      | Bindable reference to the actual input.                                                                            |
| `class`              | `string`                   | `undefined` | Merged on the input after local width, typography, outline, and disabled styles; not applied to the outer wrapper. |
| `children` / `child` | Bits UI snippets           | `undefined` | Inherited render delegation for the primitive input.                                                               |

Native input attributes are forwarded. The local part adds a fixed outer `command-input-wrapper`, an Input Group surface, and a Search icon. Bits UI connects the input to Root's hidden label through `aria-labelledby`, so supply a meaningful `Root.label`; a placeholder alone is not a durable label.

### `Command.List`

Type: `ListProps`, based on Bits UI Command List props.

`List` forwards its `children`, render delegation, bindable `ref`, `class`, ARIA attributes, and compatible native `div` attributes. It adds a maximum height of `18rem`, vertical scrolling, hidden scrollbars, scroll padding, a `p-1` inset, and `data-slot="command-list"`. Bits UI supplies `"Suggestions..."` as its fallback accessible label. Pass a localized `aria-label` for the results. When using the delegated `child({ props, viewport })` snippet, spread `props` on your list element and render `viewport()` inside it. Pass a content snippet to `viewport(content)` to provide the results there.

### `Command.Group`

Type: `GroupProps`, matching Bits UI Command Group props plus a local `heading` snippet.

| Prop         | Type                     | Default     | xvelte behavior                                             |
| ------------ | ------------------------ | ----------- | ----------------------------------------------------------- |
| `heading`    | `Snippet`                | `undefined` | Renders `Command.GroupHeading` above the results.           |
| `value`      | `string`                 | generated   | Stable group identifier independent of the visible heading. |
| `forceMount` | `boolean`                | `false`     | Keeps the group mounted regardless of filtering.            |
| `children`   | `Snippet`                | `undefined` | Rendered through an internal Bits UI Group Items part.      |
| `ref`        | `HTMLDivElement \| null` | `null`      | Bindable group container reference.                         |
| `class`      | `string`                 | `undefined` | Merged after the local foreground style.                    |

List provides the same inset for grouped and ungrouped commands. Remaining native `div`, child delegation, and primitive props are forwarded. The default renderer places `heading` before the internal Group Items. A delegated group supplies its own markup.

### `Command.GroupHeading`

Type: `GroupHeadingProps`, based on the Bits UI heading props with an optional `inset`. Render it in the parent Group's `heading` snippet so the group receives an accessible name. It forwards native attributes, a bindable `ref`, and `children` or `child` snippets.

### `Command.Item`

Type: `ItemProps`, matching Bits UI Command Item props.

| Prop                 | Type                     | Default      | xvelte behavior                                                                                        |
| -------------------- | ------------------------ | ------------ | ------------------------------------------------------------------------------------------------------ |
| `value`              | `string`                 | text-derived | Stable unique filtering and selection value. Dynamic text requires an explicit value.                  |
| `keywords`           | `string[]`               | `[]`         | Additional terms considered by filtering.                                                              |
| `disabled`           | `boolean`                | `false`      | Removes the item from valid selection and applies disabled styling.                                    |
| `forceMount`         | `boolean`                | `false`      | Keeps the item mounted regardless of filtering.                                                        |
| `onSelect`           | `() => void`             | `undefined`  | Runs when the item is activated by pointer or keyboard.                                                |
| `ref`                | `HTMLDivElement \| null` | `null`       | Bindable default item reference.                                                                       |
| `class`              | `string`                 | `undefined`  | Merged after local item, selected, disabled, and descendant icon styles.                               |
| `children` / `child` | Bits UI snippets         | `undefined`  | Render content or delegate the primitive while spreading its supplied semantics and interaction props. |

Compatible native `div` attributes are forwarded. Bits UI marks the active result with `data-selected` and the input points to it with `aria-activedescendant`. Item values must be unique even when visible labels are duplicated.

### `Command.LinkItem`

Type: `LinkItemProps`, matching Bits UI Command Link Item props.

LinkItem supports the Item options above plus compatible native anchor attributes such as required navigation `href`, target, rel, and SvelteKit link options. It renders an anchor and uses the same `data-selected` styling as Item. Use `onSelect` only for supplemental behavior; preserve normal navigation semantics.

### `Command.Empty`

Type: `EmptyProps`, matching Bits UI Command Empty props.

Empty forwards optional children, child delegation, bindable `ref`, `class`, `forceMount`, and native `div` attributes. It appears when no filtered items remain, unless `forceMount` keeps it present. The local wrapper adds centered text, vertical padding, and `data-slot="command-empty"`; the app supplies all visible copy.

### `Command.Loading`

Type: `LoadingProps`, matching Bits UI Command Loading props.

Loading forwards `progress` (`0`–`100`), optional children, child delegation, bindable `ref`, `class`, and compatible native `div` attributes directly to Bits UI. It adds `data-slot="command-loading"` but no local styles. Bits UI renders `role="progressbar"`, the value range, and a fixed `aria-label="Loading..."`; supply visible loading copy and expose request failure separately.

### `Command.Separator`

Type: `SeparatorProps`, matching Bits UI Command Separator props.

Separator forwards optional children, child delegation, bindable `ref`, `class`, `forceMount`, and compatible native `div` attributes. It adds a one-pixel `border`-token line with `my-1` above and below. Its `-mx-1` extends the divider across the List padding, including inside groups. Bits UI hides or shows it with filtering unless `forceMount` is true.

### `Command.Shortcut`

Type: `ShortcutProps`, based on native `span` attributes with a bindable reference.

| Prop       | Type                      | Default     | xvelte behavior                                                                                              |
| ---------- | ------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------ |
| `children` | `Snippet`                 | `undefined` | Renders shortcut text.                                                                                       |
| `ref`      | `HTMLSpanElement \| null` | `null`      | Bindable span reference.                                                                                     |
| `class`    | `string`                  | `undefined` | Merged after automatic end alignment, compact tracked text, muted color, and selected-item foreground color. |

Remaining native `span` attributes are forwarded. Shortcut has no keyboard registration or primitive behavior; use it only to describe a shortcut implemented elsewhere.

## Styling and DOM contract

Command uses Tailwind utilities, semantic theme tokens, local slots, Bits UI state attributes, and required Dialog and Input Group styles. It exposes no xvelte-specific CSS variables.

| Part           | Stable xvelte hook or class                                                                                        |
| -------------- | ------------------------------------------------------------------------------------------------------------------ |
| `Root`         | `data-slot="command"`                                                                                              |
| `Dialog`       | Dialog's `dialog-overlay`, `dialog-content`, header, title, description, and optional close hooks; inner `command` |
| `Input`        | `data-slot="command-input-wrapper"`, `command-input`, plus Input Group and addon hooks                             |
| `List`         | `data-slot="command-list"`, with an internal `command-viewport`                                                    |
| `Group`        | `data-slot="command-group"`                                                                                        |
| `GroupHeading` | `data-slot="command-group-heading"`                                                                                |
| `Item`         | `data-slot="command-item"`                                                                                         |
| `LinkItem`     | `data-slot="command-item"`                                                                                         |
| `Empty`        | `data-slot="command-empty"`                                                                                        |
| `Loading`      | `data-slot="command-loading"`                                                                                      |
| `Separator`    | `data-slot="command-separator"`                                                                                    |
| `Shortcut`     | `data-slot="command-shortcut"`                                                                                     |

Bits UI supplies dependency-owned attributes including `data-command-root`, `data-command-input`, `data-selected`, `data-disabled`, filtering wrappers, generated IDs, roles, and ARIA relationships. Dialog additionally supplies open/closed state attributes. Use the [Bits UI Command documentation](https://www.bits-ui.com/docs/components/command) for their semantics.

`class` is merged with `cn` for every styled local wrapper. Primitive rest props are usually spread last and may override local slot attributes; preserve documented slot names because local descendant selectors and app integrations rely on them. The `no-scrollbar` global utility hides the visual scrollbar without disabling scrolling.

When Command Input receives keyboard focus, its Input Group wrapper uses the same `ring` border and three-pixel, 50%-opacity halo as the standalone Input component.

## Accessibility

Bits UI provides the command menu's roles, active-descendant relationships, item state, filtering visibility, arrow-key navigation, Home/End behavior, selection, optional looping, and VIM-style bindings. Disabled items are skipped. `Dialog` adds modal focus management, Escape handling, scroll locking, outside interaction behavior, an overlay, and screen-reader title and description through the required Dialog component.

Apps remain responsible for:

- Supplying a meaningful `Root.label`, which Bits UI associates with Input through `aria-labelledby`; placeholder text is not a substitute for that name.
- Passing a localized `List aria-label` instead of relying on the dependency's English fallback.
- Supplying meaningful Empty and Loading copy.
- Keeping item values unique and stable, especially when labels are duplicated or dynamic.
- Putting actions in `Item` and destinations in `LinkItem` rather than nesting buttons or links inside selectable Item content.
- Registering every shortcut shown through `Shortcut`, avoiding conflicts with browser and assistive-technology commands, and supporting Windows/Linux as well as macOS conventions.
- Closing `Command.Dialog` after an action when navigation or application state does not unmount it automatically.
- Testing custom filters, grids, delegated elements, and asynchronous result updates with keyboard and screen-reader workflows.

The selected row styling and ARIA state identify the item that will activate when the user presses Enter. Prefer the dedicated Combobox component when the interface represents persistent selection.

## Localization

The standard non-dialog parts contain no built-in app-facing copy. Apps provide and translate Root labels, Input placeholders and labels, List labels, group headings, items, empty/loading states, and shortcut descriptions.

`Command.Dialog` and its required Dialog component use these Paraglide messages. Keep them in `messages/en.json` and translate them in every supported locale:

| Message ID                | English value                    | Used by                                                |
| ------------------------- | -------------------------------- | ------------------------------------------------------ |
| `xvelte_eager_panda_seek` | `Command Palette`                | Default screen-reader-only Dialog title.               |
| `xvelte_frost_lime_drift` | `Search for a command to run...` | Default screen-reader-only Dialog description.         |
| `xvelte_amber_fox_glide`  | `Close`                          | Dialog close icon accessible name and optional button. |

Override the first two with `Dialog.title` and `Dialog.description`. The close message has no Command-level override. Bits UI currently supplies `Suggestions...` as List's fallback accessible label and `Loading...` as Loading's fixed accessible label. Pass a translated `aria-label` to List instead of relying on its fallback; the current Loading wrapper does not provide a reliable localization override for the dependency-owned label.

## Credits

Command is adapted from [shadcn-svelte's Command component](https://www.shadcn-svelte.com/docs/components/command). Local xvelte styling, exports, localization, dependencies, and behavior documented here take precedence.
