import { beforeEach, expect, it, onTestFinished, vi } from "vitest";
import { click, element } from "./component-dom.js";
import ButtonHoldHarness from "./fixtures/ButtonHoldHarness.svelte";
import { mountFixture } from "./mount-fixture.js";

beforeEach(() => {
	vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
	onTestFinished(() => {
		vi.useRealTimers();
	});
});

function touch(button: HTMLElement, type: "touchstart" | "touchend" | "touchcancel") {
	return button.dispatchEvent(new TouchEvent(type, { bubbles: true, cancelable: true }));
}

it("cancels the timer on touchcancel, forwards the handler and lets the next hold complete", async () => {
	const target = mountFixture(ButtonHoldHarness);
	const button = element(target, "#hold");
	touch(button, "touchstart");
	await vi.advanceTimersByTimeAsync(60);
	touch(button, "touchcancel");
	await vi.advanceTimersByTimeAsync(100);
	expect(element(target, "[data-cancels]").textContent).toBe("1");
	expect(element(target, "[data-completions]").textContent).toBe("0");

	touch(button, "touchstart");
	await vi.advanceTimersByTimeAsync(100);
	touch(button, "touchend");
	expect(element(target, "[data-completions]").textContent).toBe("1");
});

it("clears an incomplete hold on unmount and lets a replacement button start fresh", async () => {
	const target = mountFixture(ButtonHoldHarness);
	element(target, "#hold").dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
	await vi.advanceTimersByTimeAsync(60);
	await click(target, "#toggle-hold");
	expect(target.querySelector("#hold")).toBeNull();
	expect(vi.getTimerCount()).toBe(0);
	await vi.advanceTimersByTimeAsync(100);
	expect(element(target, "[data-completions]").textContent).toBe("0");

	await click(target, "#toggle-hold");
	element(target, "#hold").dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
	await vi.advanceTimersByTimeAsync(100);
	expect(element(target, "[data-completions]").textContent).toBe("1");
});

it("clears the reset timer on unmount during the completed state", async () => {
	const target = mountFixture(ButtonHoldHarness);
	touch(element(target, "#hold"), "touchstart");
	await vi.advanceTimersByTimeAsync(100);
	expect(element(target, "[data-completions]").textContent).toBe("1");
	expect(vi.getTimerCount()).toBe(1);

	await click(target, "#toggle-hold");
	expect(vi.getTimerCount()).toBe(0);
});

it("does not leave an earlier timer behind when a repeated start is cancelled", async () => {
	const target = mountFixture(ButtonHoldHarness);
	const button = element(target, "#hold");
	button.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
	await vi.advanceTimersByTimeAsync(10);
	button.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
	await vi.advanceTimersByTimeAsync(10);
	button.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));

	button.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
	await vi.advanceTimersByTimeAsync(99);
	expect(element(target, "[data-completions]").textContent).toBe("0");
	await vi.advanceTimersByTimeAsync(1);
	expect(element(target, "[data-completions]").textContent).toBe("1");
});
