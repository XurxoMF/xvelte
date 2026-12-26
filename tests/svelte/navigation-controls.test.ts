import { tick } from "svelte";
import { expect, it } from "vitest";
import { click, element, press } from "./component-dom.js";
import NavigationControls from "./fixtures/NavigationControls.svelte";
import { mountFixture } from "./mount-fixture.js";

it("marks the current breadcrumb and keeps preceding locations navigable", () => {
	const target = mountFixture(NavigationControls);
	const nav = element(target, '[data-slot="breadcrumb"]');
	expect(element(nav, "a").getAttribute("href")).toBe("/docs");
	expect(element(nav, '[aria-current="page"]').textContent?.trim()).toBe("Navigation");
	expect(element(nav, '[data-slot="breadcrumb-separator"]').getAttribute("aria-hidden")).toBe("true");
});

it("moves focus across enabled tabs without selecting in manual mode, then activates with Enter", async () => {
	const target = mountFixture(NavigationControls);
	await tick();
	const overview = element(target, "#tab-overview");
	const details = element(target, "#tab-details");
	overview.focus();
	await press(overview, "ArrowRight");
	expect(document.activeElement).toBe(details);
	expect(overview.getAttribute("aria-selected")).toBe("true");
	expect(details.getAttribute("aria-selected")).toBe("false");

	await press(details, "Enter");
	expect(details.getAttribute("aria-selected")).toBe("true");
	expect(element(target, '[data-value="tab"]').textContent).toBe("details");
	const panel = element(target, `[id="${details.getAttribute("aria-controls")}"]`);
	expect(panel.getAttribute("aria-labelledby")).toBe(details.id);
	expect(panel.textContent?.trim()).toBe("Details panel");
});

it("updates the accordion binding and closes the previous section in single mode", async () => {
	const target = mountFixture(NavigationControls);
	expect(element(target, "#accordion-first").getAttribute("aria-expanded")).toBe("true");
	await click(target, "#accordion-second");
	expect(element(target, "#accordion-first").getAttribute("aria-expanded")).toBe("false");
	expect(element(target, "#accordion-second").getAttribute("aria-expanded")).toBe("true");
	expect(element(target, '[data-value="accordion"]').textContent).toBe("second");
});

it("updates disclosure and tree state and invokes a nested file action", async () => {
	const target = mountFixture(NavigationControls);
	const disclosure = element(target, "#disclosure");
	expect(disclosure.getAttribute("aria-expanded")).toBe("false");
	await click(target, "#disclosure");
	expect(disclosure.getAttribute("aria-expanded")).toBe("true");
	expect(element(target, '[data-value="open"]').textContent).toBe("true");

	const folder = element(target, '[data-slot="tree-view-folder"]');
	expect(folder.getAttribute("aria-expanded")).toBe("true");
	await click(target, '[data-slot="tree-view-file"]');
	expect(element(target, '[data-value="file"]').textContent).toBe("readme");
	await click(target, '[data-slot="tree-view-folder"]');
	expect(folder.getAttribute("aria-expanded")).toBe("false");
	expect(element(folder, "[data-folder-icon]").textContent).toBe("closed");
});

it("binds the current page and disables navigation at the pagination boundaries", async () => {
	const target = mountFixture(NavigationControls);
	const nav = element(target, '[data-slot="pagination"]');
	const previous = element<HTMLButtonElement>(nav, '[data-slot="pagination-previous"]');
	const next = element<HTMLButtonElement>(nav, '[data-slot="pagination-next"]');
	const activePage = () => element(nav, '[aria-current="page"]').textContent?.trim();
	expect(previous.disabled).toBe(true);
	expect(activePage()).toBe("1");
	expect(nav.querySelector('[data-slot="pagination-ellipsis"]')).not.toBeNull();

	await click(nav, '[data-slot="pagination-next"]');
	expect(activePage()).toBe("2");
	expect(element(target, '[data-value="page"]').textContent).toBe("2");
	await click(target, "#last-page");
	expect(activePage()).toBe("10");
	expect(next.disabled).toBe(true);
});
