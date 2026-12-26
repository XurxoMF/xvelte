import { tick } from "svelte";
import { expect, it } from "vitest";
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
