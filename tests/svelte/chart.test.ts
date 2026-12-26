import { beforeEach, expect, it, onTestFinished, vi } from "vitest";
import { click, element, stubResizeObserver } from "./component-dom.js";
import ChartTooltip from "./fixtures/ChartTooltip.svelte";
import { mountFixture } from "./mount-fixture.js";

beforeEach(() => {
	stubResizeObserver();
	// jsdom has no Web Animations API. The tooltip renders its content independently of the fade.
	Object.defineProperty(Element.prototype, "animate", {
		configurable: true,
		value: vi.fn(() => ({ cancel: vi.fn() }))
	});
	onTestFinished(() => {
		Reflect.deleteProperty(Element.prototype, "animate");
	});
});

it("renders the chart label and value using the provided locale and skips missing series", async () => {
	const target = mountFixture(ChartTooltip);
	expect(document.querySelector("#default-tooltip")).toBeNull();
	await click(target, "#show-tooltip");

	const tooltip = element(document, "#default-tooltip");
	const format = new Intl.NumberFormat("de-DE");
	expect(tooltip.textContent).toContain(format.format(2026));
	expect(tooltip.textContent).toContain("Total requests");
	expect(tooltip.textContent).toContain(format.format(12345));
	expect(tooltip.textContent).not.toContain("Missing series");
});

it("uses the configured label and passes the visible series to custom formatters", async () => {
	const target = mountFixture(ChartTooltip);
	await click(target, "#show-tooltip");

	const tooltip = element(document, "#custom-tooltip");
	expect(tooltip.textContent).toContain("Total requests (1)");
	expect(element(tooltip, '[data-series="requests"]').textContent?.trim()).toBe("Requests: 12345 (1/1)");
	expect(tooltip.querySelector('[data-series="missing"]')).toBeNull();
});
