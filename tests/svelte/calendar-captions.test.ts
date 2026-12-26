import { tick } from "svelte";
import { expect, it } from "vitest";
import { element } from "./component-dom.js";
import CalendarCaptions from "./fixtures/CalendarCaptions.svelte";
import { mountFixture } from "./mount-fixture.js";

async function selectValue(select: HTMLSelectElement, value: string) {
	select.value = value;
	select.dispatchEvent(new Event("change", { bubbles: true }));
	await tick();
}

it("formats calendar month and year captions and changes the visible month via the native select", async () => {
	const target = mountFixture(CalendarCaptions);
	const calendar = element(target, "#month-caption");
	const months = element<HTMLSelectElement>(calendar, '[data-slot="calendar-month-select"] select');
	expect(months.selectedOptions[0].textContent?.trim()).toBe("Month 3");
	expect(calendar.textContent).toContain("Year 2026");

	await selectValue(months, "7");
	expect(element(calendar, "output").textContent).toBe("2026-07-10");
	expect(element(calendar, '[data-slot="calendar-day"][data-value="2026-07-10"]')).toBeTruthy();
});

it("exposes the configured year options and switches the visible range calendar year", async () => {
	const target = mountFixture(CalendarCaptions);
	const calendar = element(target, "#range-caption");
	const years = element<HTMLSelectElement>(calendar, '[data-slot="calendar-range-year-select"] select');
	expect(Array.from(years.options, (option) => option.textContent?.trim())).toEqual(["Year 2025", "Year 2026", "Year 2027"]);

	await selectValue(years, "2027");
	expect(element(calendar, "output").textContent).toBe("2027-12-10");
	expect(element(calendar, '[data-slot="calendar-range-day"][data-value="2027-12-10"]')).toBeTruthy();
});
