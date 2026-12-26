import { tick } from "svelte";
import { beforeEach, expect, it } from "vitest";
import { click, edit, element, press, stubResizeObserver } from "./component-dom.js";
import FormControls from "./fixtures/FormControls.svelte";
import { mountFixture } from "./mount-fixture.js";

beforeEach(stubResizeObserver);

it("binds text, forwards native input attributes and exposes the input ref", async () => {
	const target = mountFixture(FormControls);
	const title = element<HTMLInputElement>(target, "#test-title");
	const notes = element<HTMLTextAreaElement>(target, "#notes");
	const form = element<HTMLFormElement>(target, "form");
	await tick();

	expect(element<HTMLLabelElement>(target, 'label[for="test-title"]').control).toBe(title);
	expect(element<HTMLInputElement>(target, "#upload")).toMatchObject({ type: "file", multiple: true, accept: "image/png" });
	await edit(title, "Edited title");
	await edit(notes, "First line\nSecond line");
	expect(element(target, '[data-value="title"]').textContent).toBe("Edited title");
	expect(element(target, '[data-value="notes"]').textContent).toBe("First line\nSecond line");
	expect(new FormData(form).get("title")).toBe("Edited title");
	expect(new FormData(form).get("notes")).toBe("First line\nSecond line");

	await click(target, "#set-title");
	expect(title.value).toBe("From parent");
	await click(target, "#focus-title");
	expect(document.activeElement).toBe(title);
});

it("focuses an input from its add-on while leaving an add-on button independent", async () => {
	const target = mountFixture(FormControls);
	const button = element(target, "#addon-action");
	button.focus();
	await click(target, "#addon-action");
	expect(document.activeElement).toBe(button);

	await click(target, '[data-slot="input-group-addon"]');
	expect(document.activeElement).toBe(element(target, "#test-title"));
});

it("renders only meaningful field errors with an alert and removes it when cleared", async () => {
	const target = mountFixture(FormControls);
	expect(target.querySelector('[role="alert"]')).toBeNull();
	await click(target, "#set-errors");
	const alert = element(target, '[role="alert"]');
	expect(alert.id).toBe("test-errors");
	expect([...alert.querySelectorAll("li")].map((item) => item.textContent)).toEqual(["Required", "Too short"]);
	await click(target, "#clear-errors");
	expect(target.querySelector('[role="alert"]')).toBeNull();
});

it("publishes checkbox, switch and toggle state through ARIA, bindings and form data", async () => {
	const target = mountFixture(FormControls);
	expect(element(target, "#accept").getAttribute("aria-checked")).toBe("mixed");
	await click(target, "#accept");
	await click(target, "#enabled");
	await click(target, "#pressed");
	await click(target, "#locked-check");

	expect(element(target, "#accept").getAttribute("aria-checked")).toBe("true");
	expect(element(target, "#locked-check").getAttribute("aria-checked")).toBe("false");
	expect(element(target, "#enabled").getAttribute("aria-checked")).toBe("true");
	expect(element(target, "#pressed").getAttribute("aria-pressed")).toBe("true");
	expect(element(target, '[data-value="buttons"]').textContent).toBe("true:false:true:true");
	const data = new FormData(element<HTMLFormElement>(target, "form"));
	expect(data.get("accept")).toBe("yes");
	expect(data.get("enabled")).toBe("yes");
});

it("moves radio selection by arrow key, skipping disabled items and updating the form value", async () => {
	const target = mountFixture(FormControls);
	const first = element(target, "#radio-first");
	const last = element(target, "#radio-last");
	await tick();
	first.focus();
	await press(first, "ArrowDown");

	expect(document.activeElement).toBe(last);
	expect(last.getAttribute("aria-checked")).toBe("true");
	expect(first.getAttribute("aria-checked")).toBe("false");
	expect(element(target, '[data-value="radio"]').textContent).toBe("last");
	expect(new FormData(element<HTMLFormElement>(target, "form")).get("scope")).toBe("last");
});

it("toggles multiple items independently and forwards group settings to its items", async () => {
	const target = mountFixture(FormControls);
	const first = element(target, "#toggle-a");
	const second = element(target, "#toggle-b");
	expect(first.dataset).toMatchObject({ variant: "outline", size: "sm", spacing: "2" });
	await click(target, "#toggle-b");
	expect(element(target, '[data-value="toggles"]').textContent).toBe("a,b");
	await click(target, "#toggle-a");
	expect(element(target, '[data-value="toggles"]').textContent).toBe("b");
	expect(first.getAttribute("aria-pressed")).toBe("false");
	expect(second.getAttribute("aria-pressed")).toBe("true");
});

it("updates the slider value by keyboard and clamps the buffer on the configured scale", async () => {
	const target = mountFixture(FormControls);
	const thumb = element(target, '[role="slider"]');
	const buffer = element(target, '[data-slot="slider-buffer"]');
	expect(buffer.style.width).toBe("50%");
	await tick();
	thumb.focus();
	await press(thumb, "ArrowRight");
	expect(thumb.getAttribute("aria-valuenow")).toBe("25");
	expect(element(target, '[data-value="amount"]').textContent).toBe("25");
	await click(target, "#excess-buffer");
	expect(buffer.style.width).toBe("100%");
});

it("defaults to a non-submitting button and suppresses disabled actions", async () => {
	const target = mountFixture(FormControls);
	expect(element<HTMLButtonElement>(target, "#set-title").type).toBe("button");
	expect(element<HTMLButtonElement>(target, "#disabled-button").disabled).toBe(true);
	await click(target, "#disabled-button");
	expect(element(target, '[data-value="title"]').textContent).toBe("Initial");
});
