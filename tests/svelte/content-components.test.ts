import { beforeEach, expect, it, onTestFinished, vi } from "vitest";
import { click, element, stubResizeObserver } from "./component-dom.js";
import ContentComponents from "./fixtures/ContentComponents.svelte";
import { mountFixture } from "./mount-fixture.js";

beforeEach(stubResizeObserver);

function installClipboard(writeText: (value: string) => Promise<void>) {
	const previous = Object.getOwnPropertyDescriptor(navigator, "clipboard");
	Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
	onTestFinished(() => {
		if (previous) Object.defineProperty(navigator, "clipboard", previous);
		else Reflect.deleteProperty(navigator, "clipboard");
	});
}

it("renders Markdown headings, lists, alerts and footnotes with safe markup", () => {
	const target = mountFixture(ContentComponents);
	const markdown = element(target, "#markdown-test");
	expect(element(markdown, "h1#guide").textContent?.trim()).toBe("Guide");
	expect(element(markdown, "a[href='/docs']").textContent?.trim()).toBe("docs");
	expect(element(markdown, '[data-slot="markdown-unsafe-link"]').textContent?.trim()).toBe("unsafe");
	expect(element(markdown, 'ol[start="3"]').querySelectorAll("li")).toHaveLength(2);
	expect(markdown.querySelector("script, [onclick], a[href^='javascript:']")).toBeNull();
	expect(element(markdown, "b").textContent).toBe("Allowed bold");
	expect(element(markdown, '[role="alert"]').textContent).toContain("Keep going.");
	expect(markdown.textContent).toContain("Footnote text.");
	const reference = element<HTMLAnchorElement>(markdown, '[data-slot="footnote-reference-link"]');
	const backReference = element<HTMLAnchorElement>(markdown, '[data-slot="footnote-back-reference"]');
	expect(element(markdown, reference.hash).textContent).toContain("Footnote text.");
	expect(backReference.hash).toBe(`#${reference.id}`);
});

it("resolves Markdown references and renders GFM tasks, aligned tables and repeated footnotes", () => {
	const target = mountFixture(ContentComponents);
	const markdown = element(target, "#markdown-references");
	expect(element(markdown, 'a[href="/handbook"]').textContent).toBe("the handbook");
	expect(element(markdown, 'img[src="/map.png"]').getAttribute("alt")).toBe("Map");
	const references = [
		...element(markdown, 'p:has([data-slot="footnote-reference-link"])').querySelectorAll<HTMLAnchorElement>('[data-slot="footnote-reference-link"]')
	];
	expect(references).toHaveLength(2);
	expect(new Set(references.map((reference) => reference.id)).size).toBe(2);
	for (const reference of references) expect(element(markdown, reference.hash).textContent).toContain("Shared note.");
	const sharedNote = element(markdown, references[0].hash);
	const backReferences = [...sharedNote.querySelectorAll<HTMLAnchorElement>('[data-slot="footnote-back-reference"]')];
	expect(backReferences.map((reference) => reference.hash)).toEqual(references.map((reference) => `#${reference.id}`));

	const prepared = element<HTMLButtonElement>(markdown, '[role="checkbox"][aria-label="Prepared"]');
	const reviewed = element<HTMLButtonElement>(markdown, '[role="checkbox"][aria-label="Reviewed"]');
	expect(prepared.getAttribute("aria-checked")).toBe("true");
	expect(reviewed.getAttribute("aria-checked")).toBe("false");
	expect(prepared.disabled && reviewed.disabled).toBe(true);
	const total = element(markdown, "tbody td:last-child");
	expect(total.textContent?.trim()).toBe("3");
	expect(total.style.textAlign).toBe("right");
});

it("numbers nested footnotes after the main references and isolates fragment IDs between renderers", () => {
	const target = mountFixture(ContentComponents);
	const markdown = element(target, "#markdown-references");
	const trusted = element(target, "#markdown-trusted");
	const notesIn = (section: HTMLElement) => [...section.querySelectorAll<HTMLElement>('[data-slot="footnote-item"]')];
	const notes = notesIn(markdown);
	expect(notes).toHaveLength(3);
	expect(notes.map((note) => element(note, '[data-slot="markdown-footnote-content"]').textContent?.trim())).toEqual([
		expect.stringContaining("Shared note."),
		"Direct note text.",
		"Nested note."
	]);
	const nested = element<HTMLAnchorElement>(notes[0], '[data-slot="footnote-reference-link"]');
	expect(nested.hash).toBe(`#${notes[2].id}`);
	expect(element<HTMLAnchorElement>(notes[2], '[data-slot="footnote-back-reference"]').hash).toBe(`#${nested.id}`);
	expect(markdown.textContent).not.toContain("Unused note text.");
	expect(new Set([...notes, ...notesIn(trusted)].map(({ id }) => id)).size).toBe(6);
});

it("keeps contact links, renders fallback text for unsupported image URLs and hides code copying on request", () => {
	const target = mountFixture(ContentComponents);
	const markdown = element(target, "#markdown-code");
	expect(element(markdown, "del").textContent?.trim()).toBe("Previous command");
	expect(element(markdown, 'a[href="tel:+34612345678"]').textContent?.trim()).toBe("Call");
	expect(element(markdown, 'a[href="mailto:hello@example.test"]').textContent?.trim()).toBe("write");
	expect(markdown.querySelector("img")).toBeNull();
	expect(markdown.textContent).toContain("Unavailable map");
	expect(markdown.querySelector('[data-slot="code-block-copy-button"]')).toBeNull();
	const lines = [...markdown.querySelectorAll('[data-slot="code-block-line-content"]')].map((line) => line.textContent?.trim());
	expect(lines).toEqual(["first line", "", "last line"]);
});

it("preserves custom HTML attributes only in trusted mode", () => {
	const target = mountFixture(ContentComponents);
	expect(element(target, "#markdown-references").querySelector("[data-example]")).toBeNull();
	expect(element(target, '#markdown-trusted [data-example="enabled"]').textContent).toBe("Example markup");
});

it("exposes progress, loading, status and placeholder semantics", () => {
	const target = mountFixture(ContentComponents);
	const determinate = element(target, '[aria-label="Upload"]');
	expect(determinate.getAttribute("role")).toBe("progressbar");
	expect(determinate.getAttribute("aria-valuenow")).toBe("15");
	expect(determinate.getAttribute("aria-valuemax")).toBe("60");
	expect(element(determinate, '[data-slot="progress-indicator"]').style.transform).toBe("translateX(-75%)");
	expect(element(target, '[aria-label="Pending upload"]').getAttribute("aria-valuenow")).toBeNull();
	expect(element(target, "#localized-spinner").getAttribute("aria-label")).toBe("Cargando");
	expect(element(target, "#decorative-spinner").getAttribute("role")).toBe("presentation");
	expect(element(target, "#live-dot").querySelectorAll("span")).toHaveLength(2);
	expect(element(target, "#placeholder").getAttribute("aria-hidden")).toBe("true");
});

it("preserves table, list, keyboard and separator semantics", () => {
	const target = mountFixture(ContentComponents);
	expect(element(target, "table > caption").textContent?.trim()).toBe("Open work");
	expect(element(target, "thead th").getAttribute("scope")).toBe("col");
	expect(element(target, "tbody td").textContent?.trim()).toBe("Build");
	expect(element(target, "tfoot td").textContent?.trim()).toBe("1 total");
	expect(element<HTMLOListElement>(target, "ol#ordered")).toMatchObject({ start: 4, reversed: true, type: "A" });
	expect(element(target, "ul#unordered").hasAttribute("start")).toBe(false);
	expect(element(target, '[role="separator"]').getAttribute("aria-orientation")).toBe("vertical");
	expect([...target.querySelectorAll("kbd > kbd")].map((key) => key.textContent?.trim())).toEqual(["Ctrl", "K"]);
});

it("renders call-site content and keeps nested actions interactive", async () => {
	const target = mountFixture(ContentComponents);
	expect(element(target, '#card a[href="/project"]').textContent?.trim()).toBe("Open project");
	expect(element(target, '[data-slot="badge"]').textContent?.trim()).toBe("Draft");
	expect(element(target, "#empty").textContent).toContain("No records");
	expect(element(target, '[data-slot="item-title"]').textContent?.trim()).toBe("Work item");
	expect(element(target, '[data-slot="button-group"]').getAttribute("data-orientation")).toBe("vertical");
	expect(element(target, 'a[data-slot="marker"]').getAttribute("href")).toBe("#preview");
	for (const selector of ["#alert-action", "#empty-action", "#item-action", "#attachment-action"]) await click(target, selector);
	expect(element(target, "output").textContent).toBe("4");
});

it("renders messages, attachment state, timeline details and collapsible traces", async () => {
	const target = mountFixture(ContentComponents);
	expect(element(target, '[data-slot="message"]').textContent).toContain("Delivered");
	expect(element(target, '[data-slot="avatar-fallback"]').textContent?.trim()).toBe("JD");
	expect(element(target, '[data-slot="bubble"]').getAttribute("data-align")).toBe("end");
	expect(element(target, '[data-slot="attachment"]').getAttribute("data-state")).toBe("uploading");
	expect(element(target, '[data-slot="timeline-date"]').textContent?.trim()).toBe("Monday");
	await click(target, "#trace-trigger");
	expect(element(target, "#trace-trigger").getAttribute("aria-expanded")).toBe("true");
	expect(element(target, '[data-slot="trace-line"]').textContent).toContain("Failed step");
});

it("renders the aspect-ratio wrapper and deterministic QR modules with a logo", () => {
	const target = mountFixture(ContentComponents);
	expect(element(target, "#preview").textContent?.trim()).toBe("Preview");
	const qr = element(target, '[data-slot="qr-code"]');
	expect(qr.style.width).toBe("128px");
	expect(element(qr, "svg").getAttribute("viewBox")).toMatch(/^0 0 (\d+) \1$/);
	expect(qr.querySelectorAll('rect[fill="#123456"]').length).toBeGreaterThan(50);
	expect(element(qr, "img").getAttribute("alt")).toBe("QR Logo");
});

it("copies code, announces success and resets the status after the timeout", async () => {
	vi.useFakeTimers();
	onTestFinished(() => {
		vi.useRealTimers();
	});
	const writeText = vi.fn().mockResolvedValue(undefined);
	installClipboard(writeText);
	const target = mountFixture(ContentComponents);
	const copy = element(target, "#copy-code");
	expect(copy.getAttribute("aria-label")).toBe("Copy code");
	await click(target, "#copy-code");
	expect(writeText).toHaveBeenCalledExactlyOnceWith("const n = 1;");
	expect(copy.getAttribute("data-copied")).toBe("true");
	expect(element(target, '[data-slot="code-block"] [aria-live]').textContent?.trim()).toBe("Code copied");
	await vi.advanceTimersByTimeAsync(2000);
	expect(copy.hasAttribute("data-copied")).toBe(false);
});

it("keeps the copy button available after a clipboard failure and announces a successful retry", async () => {
	const writeText = vi.fn().mockRejectedValueOnce(new DOMException("Clipboard denied", "NotAllowedError")).mockResolvedValueOnce(undefined);
	installClipboard(writeText);
	const target = mountFixture(ContentComponents);
	const copy = element(target, "#copy-code");
	const status = element(target, '[data-slot="code-block"] [aria-live]');

	await click(target, "#copy-code");
	expect(writeText).toHaveBeenCalledOnce();
	expect(copy.hasAttribute("data-copied")).toBe(false);
	expect(status.textContent?.trim()).toBe("");

	await click(target, "#copy-code");
	expect(writeText).toHaveBeenCalledTimes(2);
	expect(copy.hasAttribute("data-copied")).toBe(true);
	expect(status.textContent?.trim()).toBe("Code copied");
});
