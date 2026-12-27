import { tick } from "svelte";
import { beforeEach, expect, it, onTestFinished, vi } from "vitest";
import { click, element, press, stubResizeObserver } from "./component-dom.js";
import SecondaryNavigation from "./fixtures/SecondaryNavigation.svelte";
import { mountFixture } from "./mount-fixture.js";

beforeEach(() => {
	stubResizeObserver();
	// Complete visual transitions promptly so walkthrough assertions can focus on the step state.
	const descriptor = Object.getOwnPropertyDescriptor(Element.prototype, "animate");
	Object.defineProperty(Element.prototype, "animate", {
		configurable: true,
		value: () => {
			const animation = { onfinish: () => {}, cancel: () => {}, effect: null, currentTime: 0 };
			queueMicrotask(() => animation.onfinish());
			return animation;
		}
	});
	onTestFinished(() => {
		if (descriptor) Object.defineProperty(Element.prototype, "animate", descriptor);
		else Reflect.deleteProperty(Element.prototype, "animate");
	});
});

it("renders an active navigation link, a nested TOC and a configured floating group", () => {
	const target = mountFixture(SecondaryNavigation);
	expect(element(target, '[data-slot="navigation-menu-link"]').getAttribute("href")).toBe("/docs");
	expect(element(target, '[data-slot="navigation-menu-link"]').hasAttribute("data-active")).toBe(true);
	const toc = element(target, 'nav[aria-label="Contents"]');
	expect(element(toc, 'a[href="#tour-first"]').textContent?.trim()).toBe("Overview");
	expect(toc.querySelectorAll("ul")).toHaveLength(2);
	expect(toc.querySelectorAll("a")).toHaveLength(1);
	expect(toc.textContent).toContain("Without anchor");
	expect(element(target, '[data-slot="floating-menu-root"]').dataset).toMatchObject({ position: "top-right", orientation: "vertical" });
});

it("toggles the bound sidebar and records the preference", async () => {
	const target = mountFixture(SecondaryNavigation);
	onTestFinished(() => {
		document.cookie = "sidebar_state=; path=/; max-age=0";
	});

	await click(target, "#toggle-sidebar");
	expect(element(target, '[data-value="sidebar"]').textContent).toBe("false");
	expect(document.cookie).toContain("sidebar_state=false");
	await press(window.document.body, "b", { ctrlKey: true });
	expect(element(target, '[data-value="sidebar"]').textContent).toBe("true");
});

it("opens a context menu on the context event and dispatches its selected action", async () => {
	const target = mountFixture(SecondaryNavigation);
	const trigger = element(target, "#context-trigger");
	const event = new MouseEvent("contextmenu", { bubbles: true, cancelable: true, button: 2, clientX: 20, clientY: 10 });
	trigger.dispatchEvent(event);
	await tick();
	await vi.waitFor(() => expect(document.getElementById("context-rename")).not.toBeNull());
	await press(element(document.body, "#context-rename"), "Enter");
	expect(event.defaultPrevented).toBe(true);
	expect(element(target, '[data-value="menu"]').textContent).toBe("context");
});

it("opens a menubar item from the keyboard and selects an action", async () => {
	const target = mountFixture(SecondaryNavigation);
	await press(element(target, "#menubar-file"), "ArrowDown");
	await vi.waitFor(() => expect(document.getElementById("menubar-save")).not.toBeNull());
	expect(element(target, '[data-value="active-menu"]').textContent).toBe("file");
	await press(element(document.body, "#menubar-save"), "Enter");
	expect(element(target, '[data-value="menu"]').textContent).toBe("menubar");
});

it("opens a context submenu by keyboard and activates its nested item", async () => {
	const target = mountFixture(SecondaryNavigation);
	element(target, "#context-trigger").dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, button: 2 }));
	await vi.waitFor(() => expect(document.getElementById("context-export")).not.toBeNull());
	const trigger = element(document.body, "#context-export");
	expect(trigger.tagName).toBe("BUTTON");
	trigger.focus();
	await press(trigger, "ArrowRight");
	await vi.waitFor(() => expect(document.getElementById("context-export-text")).not.toBeNull());
	await press(element(document.body, "#context-export-text"), "Enter");
	expect(element(target, '[data-value="menu"]').textContent).toBe("text");
});

it("preserves the menubar radio selection when reopening the menu", async () => {
	const target = mountFixture(SecondaryNavigation);
	const trigger = element(target, "#menubar-file");
	await press(trigger, "ArrowDown");
	await vi.waitFor(() => expect(document.getElementById("menubar-wide")).not.toBeNull());
	await press(element(document.body, "#menubar-wide"), "Enter");
	expect(element(target, '[data-value="menu-mode"]').textContent).toBe("wide");
	await vi.waitFor(() => expect(document.getElementById("menubar-wide")).toBeNull());
	await press(trigger, "ArrowDown");
	await vi.waitFor(() => expect(element(document.body, "#menubar-wide").getAttribute("aria-checked")).toBe("true"));
	expect(element(document.body, "#menubar-compact").getAttribute("aria-checked")).toBe("false");
});

it.each(["context", "menubar"])("binds the %s checkbox group to its selected values", async (menu) => {
	const target = mountFixture(SecondaryNavigation);
	if (menu === "context") {
		element(target, "#context-trigger").dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, button: 2 }));
	} else {
		await press(element(target, "#menubar-file"), "ArrowDown");
	}

	const first = await vi.waitFor(() => element(document.body, `#${menu}-first-option`));
	const second = element(document.body, `#${menu}-second-option`);
	const result = element(target, `[data-value="${menu}-options"]`);
	const group = first.closest('[role="group"]');
	const headingId = group?.getAttribute("aria-labelledby");
	expect(headingId && document.getElementById(headingId)?.textContent?.trim()).toBe(menu === "context" ? "Context options" : "Menubar options");
	expect(first.getAttribute("aria-checked")).toBe("true");
	expect(second.getAttribute("aria-checked")).toBe("false");

	await press(second, "Enter");
	expect(result.textContent).toBe("first,second");
	expect(second.getAttribute("aria-checked")).toBe("true");
	await press(first, "Enter");
	expect(result.textContent).toBe("second");
	expect(first.getAttribute("aria-checked")).toBe("false");
});

it("renders the context menu's mixed checkbox without indenting its label", async () => {
	const target = mountFixture(SecondaryNavigation);
	element(target, "#context-trigger").dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, button: 2 }));
	const item = await vi.waitFor(() => element(document.body, "#context-mixed"));
	expect(item.getAttribute("aria-checked")).toBe("mixed");
	expect(item.hasAttribute("data-inset")).toBe(false);
	expect(element(item, '[data-slot="context-menu-checkbox-item-indicator"]').firstElementChild).not.toBeNull();
});

it("renders the drawer title and description and dismisses it through Close", async () => {
	const target = mountFixture(SecondaryNavigation);
	await tick();
	await click(target, "#open-drawer");
	await vi.waitFor(() => expect(element(target, '[data-value="drawer"]').textContent).toBe("true"));
	const drawer = element(document.body, "[data-vaul-drawer]");
	expect(drawer.getAttribute("role")).toBe("dialog");
	expect(drawer.textContent).toContain("Preview drawer");
	expect(drawer.textContent).toContain("Information");
	await click(drawer, "#close-drawer");
	await vi.waitFor(() => expect(element(target, '[data-value="drawer"]').textContent).toBe("false"));
});

it("shows controlled tooltip and hover-card content and removes each on close", async () => {
	const target = mountFixture(SecondaryNavigation);
	await click(target, "#show-tip");
	await vi.waitFor(() => expect(element(document.body, '[data-slot="tooltip-content"]').textContent).toContain("Keyboard hint"));
	await click(target, "#show-tip");
	await vi.waitFor(() => expect(document.querySelector('[data-slot="tooltip-content"]')).toBeNull());

	await click(target, "#show-hover");
	await vi.waitFor(() => expect(element(document.body, '[data-slot="hover-card-content"]').textContent).toContain("Profile preview"));
	await click(target, "#show-hover");
	await vi.waitFor(() => expect(document.querySelector('[data-slot="hover-card-content"]')).toBeNull());
});

it("moves through walkthrough steps and completes after finishing", async () => {
	const target = mountFixture(SecondaryNavigation);
	await click(target, "#start-tour");
	await vi.waitFor(() => expect(element(document.body, '[data-slot="walkthrough-content"]').textContent).toContain("First stop"));
	await click(document.body, "#tour-next");
	expect(element(document.body, "#tour-next").textContent?.trim()).toBe("Finish");
	await click(document.body, "#tour-back");
	expect(element(document.body, "#tour-next").textContent?.trim()).toBe("Next");
	await click(document.body, "#tour-next");
	await click(document.body, "#tour-next");
	await vi.waitFor(() => expect(element(target, '[data-value="tour"]').textContent).toBe("false:1"));
});

it("renders a successful notification in the configured toaster", async () => {
	const target = mountFixture(SecondaryNavigation);
	await click(target, "#show-toast");
	await vi.waitFor(() => expect(element(target, '[data-sonner-toast][data-type="success"]').textContent).toContain("Changes saved"));
});
