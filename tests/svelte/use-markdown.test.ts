import { expect, it } from "vitest";
import { parseMarkdown, UseMarkdown } from "../../src/lib/hooks/use-markdown.svelte.js";

it("assigns unique heading IDs using the visible text of inline formatting", () => {
	const markdown = "## Hello *world*\n\n### Hello world\n\n## Hello `world`";

	expect(parseMarkdown(markdown).children).toMatchObject([
		{ type: "heading", depth: 2, data: { headingId: "hello-world" } },
		{ type: "heading", depth: 3, data: { headingId: "hello-world-1" } },
		{ type: "heading", depth: 2, data: { headingId: "hello-world-2" } }
	]);
});

it("stores GitHub alert kinds as metadata and keeps the alert body", () => {
	const markdown = "> [!TiP]\n> Keep the **body**.\n\n> [!NOTE]\n>\n> Separate paragraph.";

	expect(parseMarkdown(markdown).children).toMatchObject([
		{
			type: "blockquote",
			data: { alert: "tip" },
			children: [{ type: "paragraph", children: [{ value: "Keep the " }, { type: "strong" }, { value: "." }] }]
		},
		{
			type: "blockquote",
			data: { alert: "note" },
			children: [{ type: "paragraph", children: [{ value: "Separate paragraph." }] }]
		}
	]);
});

it("keeps unrecognized markers as text and parses GFM structures", () => {
	const markdown = "> [!CUSTOM]\n\n- [x] Done\n\n| Name |\n| --- |\n| Value |";

	expect(parseMarkdown(markdown).children).toMatchObject([
		{ type: "blockquote", children: [{ children: [{ value: "[!CUSTOM]" }] }] },
		{ type: "list", children: [{ checked: true }] },
		{ type: "table" }
	]);
});

it("returns an empty root for blank input and reparses when the source changes", () => {
	const markdown = new UseMarkdown("## Old\n\n## Old");
	expect(markdown.current.children[1]).toMatchObject({ data: { headingId: "old-1" } });

	markdown.source = "## Old";
	expect(markdown.current.children).toMatchObject([{ data: { headingId: "old" } }]);

	markdown.source = " \n";
	expect(markdown.current).toMatchObject({ type: "root", children: [] });
});
