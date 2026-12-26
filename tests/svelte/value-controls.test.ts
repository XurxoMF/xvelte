import { tick } from "svelte";
import { beforeEach, expect, it, onTestFinished, vi } from "vitest";
import { click, edit, element, press, stubResizeObserver } from "./component-dom.js";
import ValueControls from "./fixtures/ValueControls.svelte";
import { mountFixture } from "./mount-fixture.js";

beforeEach(stubResizeObserver);

it("selects available calendar days and keeps the selected day when paging", async () => {
	const target = mountFixture(ValueControls);
	const calendar = element(target, "#date");
	const day = (date: string) => element(calendar, `[data-slot="calendar-day"][data-value="${date}"]`);
	expect(element<HTMLButtonElement>(calendar, '[data-slot="calendar-prev-button"]').disabled).toBe(true);
	expect(day("2026-03-13").getAttribute("aria-disabled")).toBe("true");
	await click(calendar, '[data-slot="calendar-day"][data-value="2026-03-12"]');
	expect(element(calendar, "output").textContent).toBe("2026-03-12");
	await click(calendar, '[data-slot="calendar-next-button"]');
	expect(element<HTMLButtonElement>(calendar, '[data-slot="calendar-next-button"]').disabled).toBe(true);
	expect(day("2026-04-16").getAttribute("aria-disabled")).toBe("true");
	await click(calendar, '[data-slot="calendar-day"][data-value="2026-04-16"]');
	expect(element(calendar, "output").textContent).toBe("2026-03-12");
	await click(calendar, '[data-slot="calendar-day"][data-value="2026-04-15"]');
	expect(element(calendar, "output").textContent).toBe("2026-04-15");
});

it("publishes both endpoints of a calendar range chosen through the day controls", async () => {
	const target = mountFixture(ValueControls);
	const range = element(target, "#range");
	await click(range, '[data-slot="calendar-range-day"][data-value="2026-03-16"]');
	await click(range, '[data-slot="calendar-range-day"][data-value="2026-03-19"]');
	expect(element(range, "output").textContent).toBe("2026-03-16:2026-03-19");
});

it("keeps the start date when selecting a range that crosses into the next month", async () => {
	const target = mountFixture(ValueControls);
	const range = element(target, "#range");
	await click(range, '[data-slot="calendar-range-day"][data-value="2026-03-27"]');
	await click(range, '[data-slot="calendar-range-next-button"]');
	await click(range, '[data-slot="calendar-range-day"][data-value="2026-04-03"]');
	expect(element(range, "output").textContent).toBe("2026-03-27:2026-04-03");
});

it("pages the date strip without changing the existing selection", async () => {
	vi.useFakeTimers({ toFake: ["Date"] });
	onTestFinished(() => {
		vi.useRealTimers();
	});
	vi.setSystemTime(new Date(2026, 2, 10, 12));
	const target = mountFixture(ValueControls);
	const strip = element(target, "#date-strip");
	const items = [...strip.querySelectorAll<HTMLButtonElement>('[data-slot="date-strip-item"]')];
	expect(items).toHaveLength(3);
	expect(items[2].disabled).toBe(true);
	items[1].click();
	await tick();
	expect(element(strip, "output").textContent).toBe("2026-03-10");
	const buttons = strip.querySelectorAll("button");
	buttons[buttons.length - 1].click();
	await tick();
	expect(element(strip, '[data-slot="date-strip-item"]').textContent).toContain("12");
	expect(element(strip, "output").textContent).toBe("2026-03-10");
});

it("binds normalized phone values and reports incomplete numbers", async () => {
	const target = mountFixture(ValueControls);
	const input = element<HTMLInputElement>(target, "#phone-input");
	await edit(input, "612345678");
	expect(element(target, "#phone output").textContent).toBe("+34612345678:true");
	await edit(input, "61");
	expect(element(target, "#phone output").textContent).toBe("+3461:false");
});

it("detects the country of an international number and responds to a bound country change", async () => {
	const target = mountFixture(ValueControls);
	const phone = element(target, "#phone");
	const input = element<HTMLInputElement>(phone, "#phone-input");
	await edit(input, "+44 20 7946 0018");
	expect(element(phone, "output").textContent).toBe("+442079460018:true");
	expect(element(phone, "[data-country]").textContent).toBe("GB");
	expect(element(phone, "[data-input-phone-country-selector]").textContent).toContain("+44");

	await edit(input, "");
	await click(phone, "#use-spain");
	expect(element(phone, "[data-input-phone-country-selector]").textContent).toContain("+34");
	await edit(input, "612345678");
	expect(element(phone, "output").textContent).toBe("+34612345678:true");
});

it("revalidates empty or disallowed phone numbers and exposes the normalized URI after a valid edit", async () => {
	const target = mountFixture(ValueControls);
	const phone = element(target, "#phone");
	const input = element<HTMLInputElement>(phone, "#phone-input");
	await tick();
	expect(element(phone, "output").textContent).toBe(":true");
	await click(phone, "#require-phone");
	expect(input.required).toBe(true);
	expect(input.getAttribute("aria-invalid")).toBe("true");

	await edit(input, "+1 202 555 0123");
	expect(element(phone, "[data-phone-error]").textContent).toBe("COUNTRY_NOT_ALLOWED");
	expect(element(phone, "[data-country]").textContent).toBe("ES");
	expect(element(phone, "output").textContent).toBe("+12025550123:false");

	await edit(input, "612345678");
	input.dispatchEvent(new FocusEvent("blur"));
	await tick();
	expect(input.value).toBe("612 34 56 78");
	expect(input.getAttribute("aria-invalid")).toBe("false");
	expect(element(phone, "[data-phone-uri]").textContent).toBe("tel:+34612345678");
});

it("disables the phone input and its country selector together", async () => {
	const target = mountFixture(ValueControls);
	const phone = element(target, "#phone");
	await click(phone, "#disable-phone");
	expect(element<HTMLInputElement>(phone, "#phone-input").disabled).toBe(true);
	expect(element<HTMLButtonElement>(phone, "#phone-country").disabled).toBe(true);
});

it("moves the knob and point picker by their configured steps and clamps keyboard boundaries", async () => {
	const target = mountFixture(ValueControls);
	const knob = element(target, '#knob [role="slider"]');
	await press(knob, "ArrowUp");
	expect(knob.getAttribute("aria-valuenow")).toBe("25");
	await press(knob, "End");
	expect(element(target, "#knob output").textContent).toBe("40");

	const point = element(target, '#point [role="application"]');
	await press(point, "ArrowRight");
	expect(element(target, "#point output").textContent).toBe("6,6");
	await press(point, "End");
	await press(point, "ArrowDown");
	expect(element(target, "#point output").textContent).toBe("10,10");
});

it("removes the mouse listeners when a knob unmounts mid-drag", async () => {
	const target = mountFixture(ValueControls);
	const section = element(target, "#knob");
	const knob = element(section, '[role="slider"]');
	const changes = element(section, "[data-knob-changes]");
	await tick();
	const add = vi.spyOn(window, "addEventListener");
	const remove = vi.spyOn(window, "removeEventListener");
	onTestFinished(() => {
		window.dispatchEvent(new MouseEvent("mouseup"));
		add.mockRestore();
		remove.mockRestore();
	});

	knob.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, clientY: 100 }));
	window.dispatchEvent(new MouseEvent("mousemove", { clientY: 80 }));
	await tick();
	expect(element(section, "output").textContent).toBe("25");
	expect(changes.textContent).toBe("1");
	const mouseMove = add.mock.calls.find(([type]) => type === "mousemove")?.[1];
	const mouseUp = add.mock.calls.find(([type]) => type === "mouseup")?.[1];
	expect(mouseMove).toBeTypeOf("function");
	expect(mouseUp).toBeTypeOf("function");

	await click(section, "#remove-knob");
	expect(knob.isConnected).toBe(false);
	window.dispatchEvent(new MouseEvent("mousemove", { clientY: 40 }));
	await tick();
	expect(element(section, "output").textContent).toBe("25");
	expect(changes.textContent).toBe("1");
	expect(remove).toHaveBeenCalledWith("mousemove", mouseMove);
	expect(remove).toHaveBeenCalledWith("mouseup", mouseUp);
});

it("updates the comparison boundary and rating from the keyboard", async () => {
	const target = mountFixture(ValueControls);
	const compare = element(target, '#compare [role="slider"]');
	await press(compare, "ArrowLeft", { shiftKey: true });
	expect(compare.getAttribute("aria-valuenow")).toBe("40");
	await press(compare, "End");
	expect(element(target, "#compare output").textContent).toBe("100");

	const rating = element(target, '[data-slot="star-rating"]');
	expect(rating.querySelectorAll('[data-slot="star-rating-star"]')).toHaveLength(4);
	await press(rating, "ArrowRight");
	expect(element(target, "#rating output").textContent).toBe("3");
});

it.each(["pointercancel", "lostpointercapture"])("ends the comparison drag on %s and accepts the next gesture", async (endEvent) => {
	const target = mountFixture(ValueControls);
	await tick();
	const compare = element(target, '#compare [role="slider"]');
	const item = element(compare, '[data-slot="compare-slider-item"]');
	const captured = new Set<number>();
	const release = vi.fn((id: number) => {
		captured.delete(id);
	});

	vi.spyOn(compare, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 100, 100));
	// jsdom can dispatch pointer events but does not implement pointer capture.
	Object.defineProperties(compare, {
		setPointerCapture: { value: (id: number) => captured.add(id) },
		hasPointerCapture: { value: (id: number) => captured.has(id) },
		releasePointerCapture: { value: release }
	});

	const send = async (type: string, pointerId: number, clientX: number, source = compare) => {
		source.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerType: "touch", pointerId, clientX }));
		await tick();
	};
	const value = () => element(target, "#compare output").textContent;

	await send("pointerdown", 1, 25, item);
	await send("pointermove", 1, 40);
	expect(value()).toBe("40");
	await send("pointerdown", 2, 95);
	await send("pointermove", 2, 95);
	expect(value()).toBe("40");

	if (endEvent === "lostpointercapture") captured.delete(1);
	await send(endEvent, 1, 90);
	await send("pointermove", 1, 90);
	expect(value()).toBe("40");
	expect(captured.size).toBe(0);
	expect(release).toHaveBeenCalledTimes(endEvent === "pointercancel" ? 1 : 0);

	await send("pointerdown", 2, 70);
	await send("pointerup", 2, 70);
	await send("pointermove", 2, 20);
	expect(value()).toBe("70");
	expect(captured.size).toBe(0);
});

it("cancels a released hold and fires once when the full hold duration elapses", async () => {
	vi.useFakeTimers();
	onTestFinished(() => {
		vi.useRealTimers();
	});
	const target = mountFixture(ValueControls);
	const button = element(target, "#hold-control");
	const output = element(target, "#hold output");
	button.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
	await vi.advanceTimersByTimeAsync(99);
	button.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
	await vi.advanceTimersByTimeAsync(200);
	expect(output.textContent).toBe("0");
	button.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
	await vi.advanceTimersByTimeAsync(100);
	expect(output.textContent).toBe("1");
	await vi.advanceTimersByTimeAsync(200);
	expect(output.textContent).toBe("1");
});

it("uploads only valid dropped files and reports distinct rejection reasons", async () => {
	const target = mountFixture(ValueControls);
	const trigger = element<HTMLLabelElement>(target, '[data-slot="file-drop-zone-trigger"]');
	expect(trigger.control).toBe(element(target, "#drop-file"));
	const drop = new Event("drop", { bubbles: true, cancelable: true });
	Object.defineProperty(drop, "dataTransfer", {
		value: {
			files: [
				new File(["1"], "photo.png", { type: "image/png" }),
				new File(["12345"], "large.pdf"),
				new File(["1"], "notes.txt", { type: "text/plain" }),
				new File(["1"], "extra.pdf")
			]
		}
	});
	trigger.dispatchEvent(drop);
	await tick();
	expect(drop.defaultPrevented).toBe(true);
	expect(element(target, '[data-value="uploads"]').textContent).toBe("photo.png");
	expect(element(target, '[data-value="rejections"]').textContent).toBe(
		"large.pdf: Maximum file size exceeded;notes.txt: File type not allowed;extra.pdf: Maximum files uploaded"
	);
});
