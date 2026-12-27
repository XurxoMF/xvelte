import { tick } from "svelte";
import { beforeEach, expect, it, onTestFinished, vi } from "vitest";
import { click, edit, element, press, stubResizeObserver } from "./component-dom.js";
import PopupControls from "./fixtures/PopupControls.svelte";
import { mountFixture } from "./mount-fixture.js";

beforeEach(() => {
	stubResizeObserver();
	// Bits UI scrolls the highlighted item into view. These cases assert selection rather than layout.
	const descriptor = Object.getOwnPropertyDescriptor(Element.prototype, "scrollIntoView");
	Object.defineProperty(Element.prototype, "scrollIntoView", { configurable: true, value: () => {} });
	onTestFinished(() => {
		if (descriptor) Object.defineProperty(Element.prototype, "scrollIntoView", descriptor);
		else Reflect.deleteProperty(Element.prototype, "scrollIntoView");
	});
});

async function open(target: HTMLElement, trigger: string, popup: string) {
	await click(target, trigger);
	await vi.waitFor(() => expect(document.body.querySelector(popup)).not.toBeNull());
	return element(document.body, popup);
}

async function chooseOption(option: HTMLElement) {
	option.dispatchEvent(new PointerEvent("pointerdown", { pointerType: "mouse", bubbles: true, cancelable: true }));
	option.dispatchEvent(new PointerEvent("pointerup", { pointerType: "mouse", bubbles: true, cancelable: true }));
	await tick();
}

it("labels a portal dialog and dismisses it with Escape", async () => {
	const target = mountFixture(PopupControls);
	const dialog = await open(target, "#open-dialog", '[data-slot="dialog-content"]');
	expect(target.contains(dialog)).toBe(false);
	expect(dialog.getAttribute("role")).toBe("dialog");
	expect(document.getElementById(dialog.getAttribute("aria-labelledby") ?? "")?.textContent?.trim()).toBe("Dialog title");
	expect(document.getElementById(dialog.getAttribute("aria-describedby") ?? "")?.textContent?.trim()).toBe("Dialog description");
	await press(element(dialog, "#close-dialog"), "Escape");
	await vi.waitFor(() => expect(document.body.querySelector('[data-slot="dialog-content"]')).toBeNull());
	expect(element(target, "#open-dialog").getAttribute("aria-expanded")).toBe("false");
});

it("runs the confirmation action only when the alert dialog is confirmed", async () => {
	const target = mountFixture(PopupControls);
	const dialog = await open(target, "#open-alert", '[role="alertdialog"]');
	await click(dialog, "#cancel-alert");
	await vi.waitFor(() => expect(document.body.querySelector('[role="alertdialog"]')).toBeNull());
	expect(element(target, '[data-value="confirm"]').textContent).toBe("0");

	const reopened = await open(target, "#open-alert", '[role="alertdialog"]');
	await click(reopened, "#confirm-alert");
	expect(element(target, '[data-value="confirm"]').textContent).toBe("1");
});

it("supports a custom sheet close control and a popover close control", async () => {
	const target = mountFixture(PopupControls);
	const sheet = await open(target, "#open-sheet", '[data-slot="sheet-content"]');
	expect(sheet.getAttribute("role")).toBe("dialog");
	expect(sheet.querySelector('[data-slot="sheet-close"]:not(#close-sheet)')).toBeNull();
	await click(sheet, "#close-sheet");
	await vi.waitFor(() => expect(document.body.querySelector('[data-slot="sheet-content"]')).toBeNull());

	const popover = await open(target, "#open-popover", '[data-slot="popover-content"]');
	expect(popover.textContent).toContain("Additional settings");
	await click(popover, "#close-popover");
	await vi.waitFor(() => expect(document.body.querySelector('[data-slot="popover-content"]')).toBeNull());
});

it("binds the selected option and closes the select after choosing it", async () => {
	const target = mountFixture(PopupControls);
	const select = await open(target, "#open-select", '[data-slot="select-content"]');
	expect(element(select, "#select-apple").getAttribute("aria-selected")).toBe("true");
	expect(element(select, "#select-peach").getAttribute("aria-disabled")).toBe("true");
	await chooseOption(element(select, "#select-pear"));
	expect(element(target, "#open-select").textContent?.trim()).toBe("pear");
	await vi.waitFor(() => expect(document.body.querySelector('[role="listbox"][data-slot="select-content"]')).toBeNull());
});

it("updates multiple selected options independently and leaves a disabled option unchanged", async () => {
	const target = mountFixture(PopupControls);
	const select = await open(target, "#open-multi-select", '[data-slot="select-content"]');
	const trigger = element(target, "#open-multi-select");
	await chooseOption(element(select, "#multi-peach"));
	expect(trigger.textContent?.trim()).toBe("apple");
	await chooseOption(element(select, "#multi-pear"));
	expect(trigger.textContent?.trim()).toBe("apple,pear");
	expect(element(select, "#multi-pear").getAttribute("aria-selected")).toBe("true");
	await chooseOption(element(select, "#multi-apple"));
	expect(trigger.textContent?.trim()).toBe("pear");
});

it("skips disabled dropdown items, toggles checkbox choices and dismisses on Escape", async () => {
	const target = mountFixture(PopupControls);
	const menu = await open(target, "#open-menu", '[data-slot="dropdown-menu-content"]');
	const pinned = element(menu, "#menu-pinned");
	const read = element(menu, "#menu-read");
	pinned.focus();
	await press(pinned, "ArrowDown");
	expect(document.activeElement).toBe(read);
	await press(read, "Enter");
	await press(pinned, "Enter");
	expect(element(target, '[data-value="checked-actions"]').textContent).toBe("read,pinned");
	expect(read.getAttribute("aria-checked")).toBe("true");
	expect(element(menu, "#menu-archived").getAttribute("aria-checked")).toBe("false");
	await press(read, "Escape");
	await vi.waitFor(() => expect(document.body.querySelector('[data-slot="dropdown-menu-content"]')).toBeNull());
});

it("dispatches a dropdown action and closes the menu", async () => {
	const target = mountFixture(PopupControls);
	const menu = await open(target, "#open-menu", '[data-slot="dropdown-menu-content"]');
	const rename = element(menu, "#menu-rename");
	expect(rename.getAttribute("role")).toBe("menuitem");
	await press(rename, "Enter");
	expect(element(target, '[data-value="menu"]').textContent).toBe("rename");
	await vi.waitFor(() => expect(document.body.querySelector('[data-slot="dropdown-menu-content"]')).toBeNull());
});

it("filters commands, activates the visible item and exposes the empty state", async () => {
	const target = mountFixture(PopupControls);
	const search = element<HTMLInputElement>(target, "#command-search");
	await tick();
	await edit(search, "build");
	await vi.waitFor(() => expect(target.querySelector("#command-test")).toBeNull());
	await click(target, "#command-build");
	expect(element(target, '[data-value="command"]').textContent).toBe("build");
	await edit(search, "unmatchable");
	await vi.waitFor(() => expect(element(target, '[data-slot="command-empty"]').textContent?.trim()).toBe("Nothing found"));
});

it("labels command groups and reorders them inside the search viewport", async () => {
	const target = mountFixture(PopupControls);
	const search = element<HTMLInputElement>(target, "#command-search");
	await tick();
	const viewport = element(target, '[data-slot="command-viewport"]');
	const group = element(viewport, '[role="group"]');
	const headingId = group.getAttribute("aria-labelledby");
	expect(search.getAttribute("aria-controls")).toBe(viewport.id);
	expect(document.getElementById(headingId ?? "")?.textContent?.trim()).toBe("Tasks");
	expect(group.contains(document.getElementById(headingId ?? ""))).toBe(false);

	await edit(search, "terminal");
	await vi.waitFor(() => expect(element(target, '[data-slot="command-group-heading"]').textContent?.trim()).toBe("Tools"));
	await edit(search, "");
	await vi.waitFor(() => expect(element(target, '[data-slot="command-group-heading"]').textContent?.trim()).toBe("Tasks"));
});
