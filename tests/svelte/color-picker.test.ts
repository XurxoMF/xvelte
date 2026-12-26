import { tick } from "svelte";
import { expect, it } from "vitest";
import { click, edit, element, press } from "./component-dom.js";
import ColorPickerHarness from "./fixtures/ColorPickerHarness.svelte";
import { mountFixture } from "./mount-fixture.js";

it("keeps incomplete drafts local, restores the accepted color on blur and publishes valid input", async () => {
	const target = mountFixture(ColorPickerHarness);
	const sibling = mountFixture(ColorPickerHarness);
	const input = target.querySelector<HTMLInputElement>("input")!;
	const value = target.querySelector("[data-color]");
	await tick();

	input.value = "#12";
	input.dispatchEvent(new Event("input", { bubbles: true }));
	await tick();
	expect(input.value).toBe("#12");
	expect(value?.textContent).toBe("#ff0000");

	input.dispatchEvent(new FocusEvent("blur"));
	await tick();
	expect(input.value).toBe("#ff0000");

	input.value = "#00ff00";
	input.dispatchEvent(new Event("input", { bubbles: true }));
	await tick();
	expect(value?.textContent).toBe("#00ff00");
	expect(sibling.querySelector("[data-color]")?.textContent).toBe("#ff0000");
});

it("keeps controls in sync with a parent color change and forces opaque output when required", async () => {
	const target = mountFixture(ColorPickerHarness);
	const input = target.querySelector("input");
	const opacity = target.querySelector("[data-opacity]");
	const value = target.querySelector("[data-color]");

	target.querySelector<HTMLButtonElement>('[data-action="set-blue"]')?.click();
	await tick();
	expect(input?.value).toBe("#0000ff80");
	expect(opacity?.textContent).toBe("50");

	target.querySelector<HTMLButtonElement>('[data-action="set-opacity"]')?.click();
	await tick();
	expect(value?.textContent?.toLowerCase()).toBe("#0000ff00");
	expect(opacity?.textContent).toBe("0");

	target.querySelector<HTMLButtonElement>('[data-action="disable-opacity"]')?.click();
	await tick();
	expect(value?.textContent?.toLowerCase()).toBe("#0000ff");
	expect(opacity?.textContent).toBe("100");
});

it("reformats and publishes the color when the current format is removed from the allowed list", async () => {
	const target = mountFixture(ColorPickerHarness);

	target.querySelector<HTMLButtonElement>('[data-action="use-rgb"]')?.click();
	await tick();

	expect(target.querySelector("[data-format]")?.textContent).toBe("rgb");
	expect(target.querySelector("[data-color]")?.textContent).toBe("rgb(255, 0, 0)");
	expect(target.querySelector("input")?.value).toBe("rgb(255, 0, 0)");
});

it("updates hue, opacity and the preview through the composed controls", async () => {
	const target = mountFixture(ColorPickerHarness);
	const hue = element<HTMLInputElement>(target, '[data-slot="color-picker-color-slider"]');
	const opacity = element<HTMLInputElement>(target, '[data-slot="color-picker-opacity-slider"]');
	const value = element(target, "[data-color]");
	const input = element<HTMLInputElement>(target, "#color-value");

	await edit(hue, "120");
	expect(value.textContent?.toLowerCase()).toBe("#00ff00");
	await edit(opacity, "25");
	expect(value.textContent?.toLowerCase()).toBe("#00ff0040");
	expect(input.value.toLowerCase()).toBe("#00ff0040");
	expect(element(target, '[data-slot="color-picker-preview"] > div').style.backgroundColor).toMatch(/^rgba\(0, 255, 0, 0\.25\d*\)$/);

	await click(target, '[data-action="disable-opacity"]');
	expect(target.querySelector('[data-slot="color-picker-opacity-slider"]')).toBeNull();
	expect(value.textContent?.toLowerCase()).toBe("#00ff00");
});

it("edits saturation and brightness with arrows and reports the result through ARIA", async () => {
	const target = mountFixture(ColorPickerHarness);
	const gradient = element(target, '[data-slot="color-picker-gradient"]');
	expect(gradient.getAttribute("aria-valuetext")).toBe("100%, 100%");
	expect((await press(gradient, "ArrowLeft")).defaultPrevented).toBe(true);
	expect((await press(gradient, "ArrowDown", { shiftKey: true })).defaultPrevented).toBe(true);
	expect(gradient.getAttribute("aria-valuetext")).toBe("99%, 90%");
	expect((await press(gradient, "Tab")).defaultPrevented).toBe(false);
	expect(element(target, "[data-color]").textContent?.toLowerCase()).not.toBe("#ff0000");
});
