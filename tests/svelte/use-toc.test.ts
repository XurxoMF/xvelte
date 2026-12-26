import { afterEach, beforeEach, expect, it, onTestFinished, vi } from "vitest";
import { INDEX_ATTRIBUTE, TOC_IGNORE_ATTRIBUTE, UseToc } from "../../src/lib/hooks/use-toc.svelte.js";

type VisibilityUpdate = Pick<IntersectionObserverEntry, "target" | "intersectionRatio">;

const observers: TestIntersectionObserver[] = [];

// jsdom delivers real DOM mutations but has no layout or intersection observer.
class TestIntersectionObserver {
	readonly observe = vi.fn<(target: Element) => void>();
	readonly disconnect = vi.fn();

	constructor(readonly deliver: (entries: VisibilityUpdate[]) => void) {
		observers.push(this);
	}
}

function heading(tag: "h1" | "h2" | "h3" | "h4", text: string, id?: string): HTMLHeadingElement {
	const element = document.createElement(tag);
	element.textContent = text;
	if (id) element.id = id;
	// The fixture text is simple and visible, so textContent also gives its rendered label.
	Object.defineProperty(element, "innerText", { get: () => element.textContent });
	return element;
}

beforeEach(() => {
	observers.length = 0;
	vi.stubGlobal("IntersectionObserver", TestIntersectionObserver);
});

afterEach(() => {
	vi.unstubAllGlobals();
	vi.restoreAllMocks();
});

it("builds the heading tree in document order and excludes ignored headings and subtrees", () => {
	const article = document.createElement("article");
	const introduction = heading("h1", "Introduction", "intro");
	const example = heading("h3", "Example");
	const details = heading("h4", "Details");
	const configuration = heading("h2", "Configuration");
	const ignored = heading("h2", "Ignored heading");
	ignored.setAttribute(TOC_IGNORE_ATTRIBUTE, "");
	const aside = document.createElement("aside");
	aside.setAttribute(TOC_IGNORE_ATTRIBUTE, "");
	const hidden = heading("h3", "Ignored subtree");
	aside.append(hidden);
	const conclusion = heading("h1", "Conclusion");
	article.append(introduction, example, details, configuration, ignored, aside, conclusion);
	const toc = new UseToc();
	onTestFinished(() => toc.destroy());

	toc.ref = article;

	expect(toc.current).toMatchObject([
		{
			label: "Introduction",
			id: "intro",
			kind: "h1",
			level: 1,
			index: 0,
			children: [
				{ label: "Example", id: undefined, index: 1, children: [{ label: "Details", index: 2, children: [] }] },
				{ label: "Configuration", index: 3, children: [] }
			]
		},
		{ label: "Conclusion", index: 4, children: [] }
	]);
	const included = [introduction, example, details, configuration, conclusion];
	expect(observers[0].observe.mock.calls.map(([element]) => element)).toEqual(included);
	expect(included.map((element) => element.getAttribute(INDEX_ATTRIBUTE))).toEqual(["0", "1", "2", "3", "4"]);
	expect(ignored.hasAttribute(INDEX_ATTRIBUTE)).toBe(false);
	expect(hidden.hasAttribute(INDEX_ATTRIBUTE)).toBe(false);
});

it("keeps visibility between observer callbacks and selects the visible heading closest to the top", () => {
	const article = document.createElement("article");
	const parent = heading("h1", "Parent");
	const child = heading("h2", "Child");
	article.append(parent, child);
	vi.spyOn(parent, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 10));
	vi.spyOn(child, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 40));
	const toc = new UseToc();
	onTestFinished(() => toc.destroy());
	toc.ref = article;
	const [observer] = observers;
	const active = () => [toc.current[0].active, toc.current[0].children[0].active];

	observer.deliver([{ target: parent, intersectionRatio: 0.1 }]);
	expect(active()).toEqual([true, false]);
	observer.deliver([{ target: child, intersectionRatio: 1 }]);
	expect(active()).toEqual([true, false]);
	observer.deliver([{ target: parent, intersectionRatio: 0 }]);
	expect(active()).toEqual([false, true]);
	observer.deliver([{ target: child, intersectionRatio: 0 }]);
	expect(active()).toEqual([false, true]);
});

it("rebuilds after text and child-list mutations and observes the replacement headings", async () => {
	const article = document.createElement("article");
	const original = heading("h1", "Original");
	const removed = heading("h2", "Remove me");
	article.append(original, removed);
	const toc = new UseToc();
	onTestFinished(() => toc.destroy());
	toc.ref = article;
	const [observer] = observers;
	observer.observe.mockClear();
	observer.disconnect.mockClear();

	original.firstChild!.nodeValue = "Updated";
	await vi.waitFor(() => expect(toc.current[0].label).toBe("Updated"));
	expect(observer.disconnect).toHaveBeenCalledOnce();

	observer.observe.mockClear();
	const added = heading("h3", "Replacement");
	removed.replaceWith(added);
	await vi.waitFor(() => expect(toc.current[0].children[0]?.ref).toBe(added));
	expect(observer.observe.mock.calls.map(([element]) => element)).toEqual([original, added]);
	expect(added.getAttribute(INDEX_ATTRIBUTE)).toBe("1");
});

it("disconnects observers when the container changes and clears retained references on teardown", async () => {
	const first = document.createElement("article");
	first.append(heading("h1", "First"));
	const second = document.createElement("article");
	second.append(heading("h1", "Second"));
	const toc = new UseToc();
	onTestFinished(() => toc.destroy());
	toc.ref = first;
	observers[0].disconnect.mockClear();
	observers[0].observe.mockClear();

	toc.ref = second;
	expect(observers[0].disconnect).toHaveBeenCalledOnce();
	first.append(heading("h2", "Old container"));
	await Promise.resolve();
	expect(observers[0].observe).not.toHaveBeenCalled();
	expect(toc.current[0].label).toBe("Second");

	observers[1].disconnect.mockClear();
	toc.ref = undefined;
	expect(observers[1].disconnect).toHaveBeenCalledOnce();
	expect(toc.current).toEqual([]);

	toc.ref = second;
	observers[2].disconnect.mockClear();
	toc.destroy();
	expect(observers[2].disconnect).toHaveBeenCalledOnce();
	expect(toc.ref).toBeUndefined();
	expect(toc.current).toEqual([]);
});
