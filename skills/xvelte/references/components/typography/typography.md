# Typography

A custom collection of styled native text elements for consistent headings, paragraphs, leading copy, links, block quotations, and inline code, plus a simple Prose container for document rhythm. Every part preserves its native semantics, accepts native attributes, merges classes, and exposes a bindable element reference.

Use Typography to apply the xvelte text scale to authored content without repeating utility classes. Keep heading levels in document order, use Link only for real navigation, and use Code Block for full syntax-highlighted blocks rather than InlineCode.

## Import

```svelte
<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
</script>
```

`index.ts` exports `Prose`, `H1`, `H2`, `H3`, `H4`, `H5`, `H6`, `P`, `Leading`, `Link`, `Blockquote`, and `InlineCode`, together with a matching props type for every part.

## Anatomy

Typography text parts remain independent native elements. Wrap document-like content in Prose when it should share a consistent vertical rhythm:

```svelte
<Typography.Prose>
	<Typography.H1>Page title</Typography.H1>
	<Typography.Leading>Short introduction.</Typography.Leading>
	<Typography.P>Body paragraph.</Typography.P>
</Typography.Prose>
```

Prose is optional and renders a neutral `div`; choose every text part for its HTML meaning first and its visual size second.

## Basic usage

```svelte
<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
</script>

<Typography.Prose>
	<Typography.H1>Designing resilient interfaces</Typography.H1>
	<Typography.Leading>A practical guide to predictable application layouts.</Typography.Leading>
	<Typography.P>
		Start with semantic content, then add presentation. Read the
		<Typography.Link href="/guide">complete guide</Typography.Link>
		for examples.
	</Typography.P>
</Typography.Prose>
```

## Examples

### Heading hierarchy

```svelte
<Typography.H1>Documentation</Typography.H1>
<Typography.H2>Installation</Typography.H2>
<Typography.H3>Package manager</Typography.H3>
```

Do not choose H4 because its size looks preferable when the document requires H2. Override classes without changing semantics.

### Inline code

```svelte
<Typography.P>
	Run <Typography.InlineCode>bun run check</Typography.InlineCode> before committing component changes.
</Typography.P>
```

InlineCode renders only a native `<code>` element. It does not highlight syntax, copy text, or wrap a `<pre>`.

### Quotation

```svelte
<Typography.Blockquote cite="https://example.com/source">Interfaces should make the next action clear.</Typography.Blockquote>
```

Add a visible citation in surrounding content when attribution matters; the `cite` attribute is not normally displayed.

### External link

```svelte
<Typography.Link href="https://example.com" target="_blank" rel="noreferrer">External documentation</Typography.Link>
```

Tell users when a link opens a new context if that behavior would be unexpected.

## Public API

Typography is original xvelte code built from native HTML. Every part accepts the corresponding Svelte element attributes, a `children` snippet, `class`, and bindable `ref`. The component's `index.ts`, exported types, and source are the source of truth.

| Part and type                    | Element      | Default classes                                                                     |
| -------------------------------- | ------------ | ----------------------------------------------------------------------------------- |
| `Prose` — `ProseProps`           | `div`        | Vertical flex layout, general one-rem gap, and extra spacing before later headings. |
| `H1` — `H1Props`                 | `h1`         | Scroll margin, semibold, tight tracking, 2.25rem text and 3rem on large screens.    |
| `H2` — `H2Props`                 | `h2`         | Scroll margin, 1.875rem semibold text, tight tracking, color transition.            |
| `H3` — `H3Props`                 | `h3`         | Scroll margin, 1.5rem semibold text, tight tracking.                                |
| `H4` — `H4Props`                 | `h4`         | Scroll margin, 1.25rem semibold text, tight tracking.                               |
| `H5` — `H5Props`                 | `h5`         | Scroll margin, 1.125rem semibold text, tight tracking.                              |
| `H6` — `H6Props`                 | `h6`         | Scroll margin, 1rem semibold text, tight tracking.                                  |
| `P` — `PProps`                   | `p`          | 1.75 line height.                                                                   |
| `Leading` — `LeadingProps`       | `p`          | 1.25rem muted introductory text.                                                    |
| `Link` — `LinkProps`             | `a`          | Medium primary text, underline, and underline offset.                               |
| `Blockquote` — `BlockquoteProps` | `blockquote` | Logical start border, start padding, and italic text.                               |
| `InlineCode` — `InlineCodeProps` | `code`       | Relative rounded muted background, compact padding, monospace, small semibold text. |

All native attributes and handlers are forwarded. Classes merge through `cn()` after defaults. Prose uses `HTMLAttributes<HTMLDivElement>`; heading props use the common `HTMLAttributes<HTMLHeadingElement>` type, and each rendered tag remains fixed by its component.

## Styling and DOM contract

Every part adds a stable slot matching its exported role: `typography-prose`, `typography-h1` through `typography-h6`, `typography-p`, `typography-leading`, `typography-link`, `typography-blockquote`, and `typography-inline-code`. Typography adds no state attributes or stable custom classes; the slot and rendered native tag are the public styling boundaries.

Prose uses `flex flex-col gap-4` as its general rhythm. A direct heading child whose slot starts with `typography-h` receives `mt-4` unless it is the first child; no other child type has a special spacing rule. This also spaces non-Typography blocks such as Code Block, List, Table, and Separator without coupling Prose to them. Typography parts used outside Prose add no surrounding vertical rhythm.

Semantic tokens are `primary`, `muted`, `muted-foreground`, and `border`. Class merging lets callers replace type size, weight, color, spacing, or decoration.

## Accessibility

Native semantics are preserved. Keep exactly one appropriate page-level H1 in ordinary documents, do not skip heading levels solely for appearance, use P and Leading for paragraphs, and use Blockquote only for quoted material.

Link must have an `href` and descriptive content. InlineCode is for short code fragments; wrap longer code in a semantic `<pre>` or the xvelte Code Block component. Color and typography do not replace semantic structure.

## Localization

Typography contains no built-in copy and requires no localization messages. All rendered text, link labels, quotation attribution, and code fragments are supplied by the app and translated when appropriate.
