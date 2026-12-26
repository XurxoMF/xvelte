import { tick } from "svelte";
import { SOURCES, TRIGGERS } from "svelte-dnd-action";
import { beforeEach, expect, it, onTestFinished, vi } from "vitest";
import { edgePath, nodeBounds, snapTo } from "../../src/lib/components/canvas/index.js";
import { click, element, press, stubResizeObserver } from "./component-dom.js";
import LayoutControls from "./fixtures/LayoutControls.svelte";
import { mountFixture } from "./mount-fixture.js";

beforeEach(() => {
	stubResizeObserver();
	// Embla can register an observer in jsdom while these tests stay independent of viewport geometry.
	vi.stubGlobal(
		"IntersectionObserver",
		class {
			observe() {}
			unobserve() {}
			disconnect() {}
		}
	);
});

it("initializes the carousel API and exposes the configured orientation and navigation controls", async () => {
	const target = mountFixture(LayoutControls);
	const carousel = element(target, "#carousel-test");
	await vi.waitFor(() => expect(element(carousel, "output").textContent).toBe("2"));
	expect(element(carousel, '[data-slot="carousel"]').getAttribute("aria-roledescription")).toBe("carousel");
	expect([...carousel.querySelectorAll('[data-slot="carousel-item"]')].map((slide) => slide.textContent?.trim())).toEqual(["Floor one", "Floor two"]);
	expect(element<HTMLButtonElement>(carousel, '[data-slot="carousel-previous"]').disabled).toBe(true);
	expect(element(carousel, '[data-slot="carousel-next"]').textContent?.trim()).not.toBe("");
});

it("moves canvas nodes by their snap step, updates the connecting edge and clamps zoom", async () => {
	const target = mountFixture(LayoutControls);
	await tick();
	const canvas = element(target, "#canvas-test");
	const node = element(canvas, '[data-test-node="start"]');
	const path = element(canvas, '[data-slot="canvas-edge"] > path');
	const before = path.getAttribute("d");
	await press(node, "ArrowRight");
	expect(element(canvas, "output").textContent).toBe("15,20:1");
	expect(path.getAttribute("d")).not.toBe(before);
	await click(canvas, 'button[aria-label="Zoom in"]');
	await click(canvas, 'button[aria-label="Zoom in"]');
	expect(element(canvas, "output").textContent).toBe("15,20:1.2");
});

it("computes canvas geometry from supplied nodes and supports a straight edge", () => {
	expect(nodeBounds({})).toBeNull();
	expect(nodeBounds({ a: { x: -5, y: 1, width: 10, height: 5 }, b: { x: 8, y: -3, width: 2, height: 4 } })).toEqual({
		x: -5,
		y: -3,
		width: 15,
		height: 9
	});
	expect(snapTo(13, 5)).toBe(15);
	expect(edgePath({ x: 0, y: 0 }, { x: 10, y: 20 }, "straight")).toBe("M0 0 L10 20");
});

it("routes curves and stepped canvas edges to both endpoints", () => {
	const from = { x: 64, y: 40 };
	const to = { x: 4, y: 10 };
	expect(edgePath(from, to)).toBe("M64 40 C104 40, -36 10, 4 10");
	expect(edgePath(from, to, "smoothstep")).toBe("M64 40 L46 40 Q34 40 34 28 L34 22 Q34 10 22 10 L4 10");
	expect(edgePath(from, { x: 4, y: 40 }, "smoothstep")).toBe("M64 40 L4 40");
});

it("keeps the cursor point stable while zooming and restores the viewport on reset", async () => {
	const target = mountFixture(LayoutControls);
	const canvas = element(target, "#canvas-test");
	const viewport = element(canvas, '[data-slot="canvas"]');
	vi.spyOn(viewport, "getBoundingClientRect").mockReturnValue(new DOMRect(100, 50, 300, 240));
	const offset = element(canvas, "[data-canvas-offset]");
	await tick();

	const wheel = new WheelEvent("wheel", { clientX: 180, clientY: 110, deltaY: -1000, bubbles: true, cancelable: true });
	viewport.dispatchEvent(wheel);
	await tick();
	expect(wheel.defaultPrevented).toBe(true);
	expect(element(canvas, "output").textContent).toBe("10,20:1.2");
	expect(offset.textContent?.split(",").map(Number)).toEqual([-16, -12]);
	expect(element<HTMLButtonElement>(canvas, 'button[aria-label="Zoom in"]').disabled).toBe(true);

	await click(canvas, 'button[aria-label="Reset view"]');
	expect(element(canvas, "output").textContent).toBe("10,20:1");
	expect(offset.textContent).toBe("0,0");
});

it("emits separate light and dark chart variables and updates them with the series config", async () => {
	const target = mountFixture(LayoutControls);
	const chart = element(target, '[data-chart="chart-results"]');
	const style = element(chart, '[data-slot="chart-style"]');
	expect(style.textContent).toContain("--color-score: #123456;");
	expect(style.textContent).toContain(".dark [data-chart=chart-results]");
	expect(style.textContent).toContain("--color-score: #abcdef;");
	expect(style.textContent).not.toContain("--color-label");
	await click(target, "#change-chart");
	expect(style.textContent).toContain("--color-score: #fedcba;");
});

it("reports the initial pane layout and updates it with keyboard resizing", async () => {
	const target = mountFixture(LayoutControls);
	const panes = element(target, "#panes-test");
	await vi.waitFor(() => expect(element(panes, "output").textContent).toBe("40,60"));
	const handle = element(panes, '[data-slot="resizable-handle"]');
	expect(handle.getAttribute("role")).toBe("separator");
	handle.focus();
	await press(handle, "ArrowRight");
	expect(element(panes, "output").textContent).toBe("45,55");
});

it("exposes the PaneGroup ID and layout API through bind:this", async () => {
	const target = mountFixture(LayoutControls);
	const panes = element(target, "#panes-test");
	const snapshot = element(panes, "[data-pane-snapshot]");
	await vi.waitFor(() => expect(element(panes, "output").textContent).toBe("40,60"));

	await click(panes, "#read-pane-layout");
	expect(snapshot.textContent).toBe("test-panes:40,60");
	await click(panes, "#set-pane-layout");
	await click(panes, "#read-pane-layout");
	expect(snapshot.textContent).toBe("test-panes:65,35");
	expect([...panes.querySelectorAll<HTMLElement>('[data-slot="resizable-pane"]')].map((pane) => Number(pane.style.flexGrow))).toEqual([65, 35]);
});

it("restores the latest saved pane layout when the pane group mounts again", async () => {
	vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
	onTestFinished(() => {
		vi.useRealTimers();
	});
	const target = mountFixture(LayoutControls);
	const panes = element(target, "#panes-test");
	const handle = element(panes, '[data-slot="resizable-handle"]');
	await tick();
	handle.focus();
	await press(handle, "ArrowRight");
	await press(handle, "ArrowRight");
	expect(element(panes, "output").textContent).toBe("50,50");
	await vi.runOnlyPendingTimersAsync();

	await click(panes, "#remount-panes");
	expect(element(panes, '[data-slot="resizable-handle"]')).not.toBe(handle);
	await click(panes, "#read-pane-layout");
	expect(element(panes, "[data-pane-snapshot]").textContent).toBe("test-panes:50,50");
});

it("restores saved sortable IDs and publishes provisional and committed drag orders", async () => {
	const target = mountFixture(LayoutControls);
	const sortable = element(target, "#sortable-test");
	const ids = () => [...sortable.querySelectorAll<HTMLElement>("[data-task]")].map((item) => item.dataset.task);
	await tick();
	expect(ids()).toEqual(["b", "a", "c"]);
	const root = element(sortable, '[data-slot="sortable"]');
	const items = [{ id: "c" }, { id: "a" }, { id: "b" }];
	root.dispatchEvent(new CustomEvent("consider", { detail: { items, info: { trigger: TRIGGERS.DRAG_STARTED, id: "c", source: SOURCES.POINTER } } }));
	await tick();
	expect(ids()).toEqual(["c", "a", "b"]);
	expect(root.getAttribute("data-dragging")).toBe("true");
	root.dispatchEvent(
		new CustomEvent("finalize", { detail: { items, info: { trigger: TRIGGERS.DROPPED_INTO_ZONE, id: "c", source: SOURCES.POINTER } } })
	);
	await tick();
	expect(element(sortable, 'button[aria-label="Move Gamma"]')).toBeTruthy();
	expect(element(sortable, "output").textContent).toBe("c,a,b");
	expect(root.hasAttribute("data-dragging")).toBe(false);
});

it("moves a widget by keyboard, announces the session and disables handles when locked", async () => {
	const target = mountFixture(LayoutControls);
	const widget = element(target, "#widget-test");
	const drag = element(widget, '[data-slot="widget-grid-drag-handle"]');
	await import("gridstack");
	await tick();
	expect(drag.getAttribute("aria-disabled")).toBe("false");
	await press(drag, "Enter");
	expect(drag.getAttribute("aria-pressed")).toBe("true");
	await press(drag, "ArrowRight");
	await press(drag, "Enter");
	expect(drag.getAttribute("aria-pressed")).toBe("false");
	expect(element(widget, "output").textContent).toBe("1,0");
	await click(widget, "#disable-grid");
	expect(drag.getAttribute("aria-disabled")).toBe("true");
	expect(element(widget, '[data-slot="widget-grid-resize-handle"]').getAttribute("aria-disabled")).toBe("true");
});

it("restores the previous widget position when a keyboard move is cancelled", async () => {
	const target = mountFixture(LayoutControls);
	const widget = element(target, "#widget-test");
	const handle = element(widget, '[data-slot="widget-grid-drag-handle"]');
	await import("gridstack");
	await tick();
	handle.focus();

	await press(handle, "Enter");
	await press(handle, "ArrowRight");
	expect(element(widget, "[data-provisional-move]").textContent).toBe("1,0");
	expect(element(widget, "output").textContent).toBe("");
	await press(handle, "Escape");

	expect(handle.getAttribute("aria-pressed")).toBe("false");
	expect(element(widget, "output").textContent).toBe("0,0");
	expect(document.activeElement).toBe(handle);
	expect(element(widget, '[aria-live="polite"]').textContent).toContain("Widget layout change cancelled.");
});

it("restores dimensions on Escape and commits a later keyboard resize when the handle loses focus", async () => {
	const target = mountFixture(LayoutControls);
	const widget = element(target, "#widget-test");
	const handle = element(widget, '[data-slot="widget-grid-resize-handle"]');
	await import("gridstack");
	await tick();
	handle.focus();

	await press(handle, "Enter");
	await press(handle, "ArrowRight");
	expect(element(widget, "[data-provisional-resize]").textContent).toBe("3,1");
	await press(handle, "Escape");
	expect(element(widget, "[data-resize-result]").textContent).toBe("2,1");

	await press(handle, "Enter");
	await press(handle, "ArrowDown");
	element(widget, '[data-slot="widget-grid-drag-handle"]').focus();
	await tick();
	expect(handle.getAttribute("aria-pressed")).toBe("false");
	expect(element(widget, "[data-resize-result]").textContent).toBe("2,2");
});
