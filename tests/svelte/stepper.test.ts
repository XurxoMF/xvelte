import { tick } from "svelte";
import { expect, it } from "vitest";
import StepperHarness from "./fixtures/StepperHarness.svelte";
import { mountFixture } from "./mount-fixture.js";

it("navigates with the arrows for its orientation and skips disabled triggers", async () => {
	const target = mountFixture(StepperHarness);
	const first = target.querySelector<HTMLButtonElement>('[data-item="first"]');
	const last = target.querySelector<HTMLButtonElement>('[data-item="last"]');
	await tick();

	first?.focus();
	first?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
	await tick();
	expect(document.activeElement).toBe(last);
	expect(last?.getAttribute("aria-current")).toBe("step");
	expect(first?.dataset.state).toBe("completed");
	expect(target.querySelector("output")?.textContent).toBe("3");

	target.querySelector<HTMLButtonElement>('[data-action="set-vertical"]')?.click();
	await tick();
	last?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }));
	await tick();
	expect(document.activeElement).toBe(last);

	last?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
	await tick();
	expect(document.activeElement).toBe(first);
	expect(first?.getAttribute("aria-current")).toBe("step");
	expect(last?.dataset.state).toBe("inactive");
});

it("keeps the active item when a preceding item unmounts and clamps when the last item unmounts", async () => {
	const target = mountFixture(StepperHarness);
	const sibling = mountFixture(StepperHarness);
	const output = target.querySelector("output");
	const activeItem = () => target.querySelector<HTMLElement>('[aria-current="step"]')?.dataset.item;

	target.querySelector<HTMLButtonElement>('[data-action="set-last"]')?.click();
	await tick();
	expect(output?.textContent).toBe("3");
	expect(activeItem()).toBe("last");

	target.querySelector<HTMLButtonElement>('[data-action="remove-first"]')?.click();
	await tick();
	expect(output?.textContent).toBe("2");
	expect(activeItem()).toBe("last");

	target.querySelector<HTMLButtonElement>('[data-action="remove-last"]')?.click();
	await tick();
	expect(output?.textContent).toBe("1");
	expect(activeItem()).toBe("middle");
	expect(sibling.querySelector<HTMLElement>('[aria-current="step"]')?.dataset.item).toBe("first");
});

it("updates the bound step with the next and previous controls and disables them at the boundaries", async () => {
	const target = mountFixture(StepperHarness);
	const next = target.querySelector<HTMLButtonElement>('[data-action="next"]');
	const previous = target.querySelector<HTMLButtonElement>('[data-action="previous"]');
	const output = target.querySelector("output");
	await tick();

	expect(previous?.disabled).toBe(true);
	next?.click();
	await tick();
	expect(output?.textContent).toBe("2");

	next?.click();
	await tick();
	expect(output?.textContent).toBe("3");
	expect(next?.disabled).toBe(true);

	previous?.click();
	await tick();
	expect(output?.textContent).toBe("2");
});
