import { tick } from "svelte";
import { beforeEach, expect, it, vi } from "vitest";
import { edit, element, press, stubResizeObserver } from "./component-dom.js";
import StructuredInputs from "./fixtures/StructuredInputs.svelte";
import { mountFixture } from "./mount-fixture.js";

beforeEach(stubResizeObserver);

async function paste(target: HTMLElement, value: string) {
	const event = new Event("paste", { bubbles: true, cancelable: true });
	Object.defineProperty(event, "clipboardData", { value: { getData: () => value } });
	target.dispatchEvent(event);
	await tick();
	return event;
}

it("normalizes pasted IPv4 segments, keeps the configured separator and updates the form", async () => {
	const target = mountFixture(StructuredInputs);
	const inputs = [...target.querySelectorAll<HTMLInputElement>('[data-slot="ipv4-input-segment"]')];
	await tick();
	expect(inputs.map((input) => input.value)).toEqual(["192", "168", "0", "1"]);
	expect(inputs.map((input) => input.placeholder)).toEqual(["10", "0", "0", "1"]);
	expect((await paste(inputs[0], " 010.020 030_040 ")).defaultPrevented).toBe(true);
	expect(inputs.map((input) => input.value)).toEqual(["10", "20", "30", "40"]);
	expect(element(target, '[data-value="ipv4"]').textContent).toBe("10_20_30_40:true");
	expect(new FormData(element<HTMLFormElement>(target, "form")).get("ipv4")).toBe("10_20_30_40");
	await edit(inputs[2], "");
	expect(element(target, '[data-value="ipv4"]').textContent).toBe("10_20__40:false");
});

it("moves between IPv4 segments and prevents keys outside the octet range", async () => {
	const target = mountFixture(StructuredInputs);
	const [first, second, third] = target.querySelectorAll<HTMLInputElement>('[data-slot="ipv4-input-segment"]');
	await tick();
	first.focus();
	expect((await press(first, ".")).defaultPrevented).toBe(true);
	expect(document.activeElement).toBe(second);
	expect((await press(second, "9")).defaultPrevented).toBe(true);
	expect(document.activeElement).toBe(third);
	expect((await press(third, "x")).defaultPrevented).toBe(true);
	expect((await press(third, "c", { ctrlKey: true })).defaultPrevented).toBe(false);
});

it("replaces a selected IPv4 octet and advances only after the new octet is complete", async () => {
	const target = mountFixture(StructuredInputs);
	const [first, second] = target.querySelectorAll<HTMLInputElement>('[data-slot="ipv4-input-segment"]');
	await tick();
	first.focus();
	first.select();
	expect((await press(first, "2")).defaultPrevented).toBe(false);
	await edit(first, "2");
	expect(document.activeElement).toBe(first);
	expect(element(target, '[data-value="ipv4"]').textContent).toBe("2_168_0_1:true");

	await edit(first, "25");
	first.setSelectionRange(2, 2);
	expect((await press(first, "5")).defaultPrevented).toBe(false);
	await edit(first, "255");
	expect(document.activeElement).toBe(second);
	expect(new FormData(element<HTMLFormElement>(target, "form")).get("ipv4")).toBe("255_168_0_1");
});

it("validates partial replacements in an IPv4 octet without advancing the focus", async () => {
	const target = mountFixture(StructuredInputs);
	const first = element<HTMLInputElement>(target, '[data-slot="ipv4-input-segment"]');
	await tick();
	first.focus();
	first.setSelectionRange(2, 3);
	expect((await press(first, "7")).defaultPrevented).toBe(false);
	await edit(first, "197");
	expect(document.activeElement).toBe(first);

	first.setSelectionRange(0, 1);
	expect((await press(first, "9")).defaultPrevented).toBe(true);
	expect(first.value).toBe("197");
	expect(document.activeElement).toBe(first);
});

it("expands a pasted IPv6 address and updates validity when a hextet is cleared", async () => {
	const target = mountFixture(StructuredInputs);
	const inputs = [...target.querySelectorAll<HTMLInputElement>('[data-slot="ipv6-input-segment"]')];
	expect((await paste(inputs[0], "2001:DB8::1")).defaultPrevented).toBe(true);
	expect(inputs.map((input) => input.value)).toEqual(["2001", "db8", "0", "0", "0", "0", "0", "1"]);
	expect(element(target, '[data-value="ipv6"]').textContent).toBe("2001:db8:0:0:0:0:0:1:true");
	expect(new FormData(element<HTMLFormElement>(target, "form")).get("ipv6")).toBe("2001:db8:0:0:0:0:0:1");
	await edit(inputs[7], "");
	expect(element(target, '[data-value="ipv6"]').textContent).toBe("2001:db8:0:0:0:0:0::false");
});

it("advances after a full IPv6 hextet and returns to the previous one on Backspace from an empty segment", async () => {
	const target = mountFixture(StructuredInputs);
	const [first, second] = target.querySelectorAll<HTMLInputElement>('[data-slot="ipv6-input-segment"]');
	await tick();
	first.focus();
	await edit(first, "abc");
	first.setSelectionRange(3, 3);
	expect((await press(first, "D")).defaultPrevented).toBe(false);
	await edit(first, "abcD");
	expect(document.activeElement).toBe(second);
	expect(first.value).toBe("abcd");

	await press(second, "Backspace");
	await vi.waitFor(() => expect(document.activeElement).toBe(first));
	expect((await press(first, "G")).defaultPrevented).toBe(true);
});

it("keeps a partially pasted address invalid until the missing octet is filled", async () => {
	const target = mountFixture(StructuredInputs);
	const [first, second] = target.querySelectorAll<HTMLInputElement>('[data-slot="ipv4-input-segment"]');
	await paste(first, "10.999.2.3");
	expect(second.value).toBe("");
	expect(element(target, '[data-slot="ipv4-input"]').getAttribute("aria-invalid")).toBe("true");
	await edit(second, "0");

	expect(element(target, '[data-value="ipv4"]').textContent).toBe("10_0_2_3:true");
	expect(new FormData(element<HTMLFormElement>(target, "form")).get("ipv4")).toBe("10_0_2_3");
});

it("commits an accepted OTP to its slots and form and reports completion", async () => {
	const target = mountFixture(StructuredInputs);
	const input = element<HTMLInputElement>(target, "#test-code");
	await tick();
	input.focus();
	await edit(input, "12x");
	expect(element(target, '[data-value="code"]').textContent).toBe(":0");
	await edit(input, "1234");
	expect(element(target, '[data-value="code"]').textContent).toBe("1234:1");
	expect([...target.querySelectorAll('[data-slot="input-otp-slot"]')].map((slot) => slot.textContent?.trim())).toEqual(["1", "2", "3", "4"]);
	expect(new FormData(element<HTMLFormElement>(target, "form")).get("code")).toBe("1234");
});
