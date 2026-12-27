import { tick } from "svelte";
import { beforeEach, expect, it, onTestFinished, vi } from "vitest";
import { element, stubResizeObserver } from "./component-dom.js";
import CalendarCaptions from "./fixtures/CalendarCaptions.svelte";
import { mountFixture } from "./mount-fixture.js";

beforeEach(() => {
	stubResizeObserver();
	const descriptor = Object.getOwnPropertyDescriptor(Element.prototype, "scrollIntoView");
	Object.defineProperty(Element.prototype, "scrollIntoView", { configurable: true, value: () => {} });
	onTestFinished(() => {
		if (descriptor) Object.defineProperty(Element.prototype, "scrollIntoView", descriptor);
		else Reflect.deleteProperty(Element.prototype, "scrollIntoView");
	});
});

async function openSelect(trigger: HTMLElement) {
	trigger.click();
	await tick();
	const label = trigger.getAttribute("aria-label");
	const selector = `[role="listbox"][aria-label="${label}"]`;
	return vi.waitFor(() => element(document.body, selector));
}

async function selectValue(listbox: HTMLElement, value: string) {
	const option = element(listbox, `[role="option"][data-value="${value}"]`);
	option.dispatchEvent(new PointerEvent("pointerdown", { pointerType: "mouse", bubbles: true, cancelable: true }));
	option.dispatchEvent(new PointerEvent("pointerup", { pointerType: "mouse", bubbles: true, cancelable: true }));
	await tick();
	await vi.waitFor(() => expect(document.body.contains(listbox)).toBe(false));
}

it("formats calendar month and year captions and changes the visible month via xvelte Select", async () => {
	const target = mountFixture(CalendarCaptions);
	const calendar = element(target, "#month-caption");
	const months = element(calendar, '[data-slot="calendar-month-select"]');
	expect(months.getAttribute("role")).toBe("combobox");
	expect(months.textContent?.trim()).toBe("Month 3");
	expect(calendar.textContent).toContain("Year 2026");
	expect(calendar.querySelector("select")).toBeNull();

	await selectValue(await openSelect(months), "7");
	expect(element(calendar, "output").textContent).toBe("2026-07-10");
	expect(element(calendar, '[data-slot="calendar-day"][data-value="2026-07-10"]')).toBeTruthy();
	expect(element(calendar, '[data-slot="calendar-month-select"]')).toBe(months);
});

it("switches the year and month independently with the combined calendar dropdowns", async () => {
	const target = mountFixture(CalendarCaptions);
	const calendar = element(target, "#dropdown");
	const months = element(calendar, '[data-slot="calendar-month-select"]');
	const years = element(calendar, '[data-slot="calendar-year-select"]');

	expect(years.textContent?.trim()).toBe("Year 2026");
	await selectValue(await openSelect(months), "7");
	await selectValue(await openSelect(years), "2027");

	expect(months.textContent?.trim()).toBe("Month 7");
	expect(years.textContent?.trim()).toBe("Year 2027");
	expect(element(calendar, "output").textContent).toBe("2027-07-10");
	expect(element(calendar, '[data-slot="calendar-day"][data-value="2027-07-10"]')).toBeTruthy();
});

it("renders a text month caption and switches the visible year with dropdown-years", async () => {
	const target = mountFixture(CalendarCaptions);
	const calendar = element(target, "#dropdown-years");
	const years = element(calendar, '[data-slot="calendar-year-select"]');
	const listbox = await openSelect(years);
	expect(Array.from(listbox.querySelectorAll('[role="option"]'), (option) => option.textContent?.trim())).toEqual([
		"Year 2025",
		"Year 2026",
		"Year 2027"
	]);
	expect(calendar.querySelector('[data-slot="calendar-month-select"]')).toBeNull();
	expect(calendar.textContent).toContain("Month 3");

	await selectValue(listbox, "2025");
	expect(years.textContent?.trim()).toBe("Year 2025");
	expect(element(calendar, "output").textContent).toBe("2025-03-10");
	expect(element(calendar, '[data-slot="calendar-day"][data-value="2025-03-10"]')).toBeTruthy();
});

it("exposes the configured year options and switches the visible range calendar year", async () => {
	const target = mountFixture(CalendarCaptions);
	const calendar = element(target, "#range-caption");
	const years = element(calendar, '[data-slot="calendar-range-year-select"]');
	const listbox = await openSelect(years);
	expect(Array.from(listbox.querySelectorAll('[role="option"]'), (option) => option.textContent?.trim())).toEqual([
		"Year 2025",
		"Year 2026",
		"Year 2027"
	]);

	await selectValue(listbox, "2027");
	expect(element(calendar, "output").textContent).toBe("2027-12-10");
	expect(element(calendar, '[data-slot="calendar-range-day"][data-value="2027-12-10"]')).toBeTruthy();
});

it("edits the second visible caption across a year boundary without changing its position", async () => {
	const target = mountFixture(CalendarCaptions);
	const calendar = element(target, "#two-months");
	const [first, second] = calendar.querySelectorAll<HTMLElement>('[data-slot="calendar-year-select"]');
	expect(first.textContent?.trim()).toBe("2026");
	expect(second.textContent?.trim()).toBe("2027");

	await selectValue(await openSelect(second), "2028");
	expect(first.textContent?.trim()).toBe("2027");
	expect(second.textContent?.trim()).toBe("2028");
	expect(element(calendar, "output").textContent).toBe("2027-12-10");
});
