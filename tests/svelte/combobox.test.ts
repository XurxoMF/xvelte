import { tick } from "svelte";
import { expect, it, vi } from "vitest";
import { ComboboxState } from "../../src/lib/components/combobox/combobox-context.svelte.js";
import ComboboxHarness from "./fixtures/ComboboxHarness.svelte";
import { mountFixture } from "./mount-fixture.js";

it("closes on a single selection and respects the deselect option", async () => {
	const onOpenChange = vi.fn();
	const state = new ComboboxState({
		type: "single",
		value: "apple",
		open: true,
		disabled: false,
		allowDeselect: false,
		closeOnSelect: true,
		onOpenChange
	});

	state.selectItem("pear");
	expect(state.value).toBe("pear");
	expect(state.open).toBe(false);
	await tick();
	expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);

	state.selectItem("pear");
	state.clear();
	expect(state.value).toBe("pear");
});

it("toggles items in multiple mode and allows clearing the selection", () => {
	const state = new ComboboxState({
		type: "multiple",
		value: ["apple"],
		open: true,
		disabled: false,
		allowDeselect: false,
		closeOnSelect: false
	});

	state.selectItem("pear");
	expect(state.value).toEqual(["apple", "pear"]);
	state.selectItem("apple");
	expect(state.value).toEqual(["pear"]);
	expect(state.isSelected("apple")).toBe(false);
	expect(state.open).toBe(true);

	state.clear();
	expect(state.value).toEqual([]);
});

it("blocks opening and selection changes when disabled", () => {
	const state = new ComboboxState({
		type: "single",
		value: "apple",
		open: false,
		disabled: true,
		allowDeselect: true,
		closeOnSelect: false
	});

	state.openPopup();
	state.toggle();
	state.selectItem("pear");
	state.clear();

	expect(state.open).toBe(false);
	expect(state.value).toBe("apple");
});

it("shares selection with the bound parent in both directions and isolates sibling roots", async () => {
	const target = mountFixture(ComboboxHarness);
	const first = target.querySelector('[data-combobox="first"] output');
	const second = target.querySelector('[data-combobox="second"] output');
	const bound = target.querySelector("[data-bound-value]");

	target.querySelector<HTMLButtonElement>('[data-combobox="first"] button')?.click();
	await tick();
	expect(first?.textContent).toBe("pear");
	expect(bound?.textContent).toBe("pear");
	expect(second?.textContent).toBe("plum");

	target.querySelector<HTMLButtonElement>('[data-combobox="first"] button')?.click();
	await tick();
	expect(bound?.textContent).toBe("");

	target.querySelector<HTMLButtonElement>('[data-action="set-value"]')?.click();
	await tick();
	expect(first?.textContent).toBe("peach");
	expect(second?.textContent).toBe("plum");
});
