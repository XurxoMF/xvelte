import { tick } from "svelte";
import { expect, it } from "vitest";
import { click, element } from "./component-dom.js";
import QuestionnaireHarness from "./fixtures/QuestionnaireHarness.svelte";
import { mountFixture } from "./mount-fixture.js";

it("blocks a required unanswered step and retains the selected answer when moving back", async () => {
	const target = mountFixture(QuestionnaireHarness);
	await tick();
	await click(target, "#next");
	expect(element(target, "#now").closest("fieldset")?.hidden).toBe(true);
	expect(element(target, '[data-slot="questionnaire-error"]').getAttribute("role")).toBe("alert");

	await click(target, "#incremental");
	await click(target, "#next");
	await click(target, "#skip-note");
	expect(element(target, "#now").textContent?.trim()).toBe("Now");
	await click(target, "#previous");
	await click(target, "#previous");
	expect(element<HTMLInputElement>(target, "#incremental input").checked).toBe(true);
});

it("skips an optional step and submits the completed required answers", async () => {
	const target = mountFixture(QuestionnaireHarness);
	await tick();
	await click(target, "#incremental");
	await click(target, "#next");
	await click(target, "#skip-note");
	await click(target, "#later");
	await click(target, "#submit-answers");
	expect(element(target, "output").textContent).toBe("incremental:later:skipped");
});

it("resets the active step and clears answers across the form", async () => {
	const target = mountFixture(QuestionnaireHarness);
	await tick();
	await click(target, "#incremental");
	await click(target, "#next");
	await click(target, "#summary");
	await click(target, "#next");
	await click(target, "#later");
	await click(target, "#reset-answers");

	expect(element<HTMLFieldSetElement>(target, "fieldset:has(#incremental)").hidden).toBe(false);
	for (const id of ["incremental", "summary", "later"]) {
		expect(element<HTMLInputElement>(target, `#${id} input`).checked).toBe(false);
	}
});

it("blocks submitting the last required step, focuses the missing answer and preserves earlier choices", async () => {
	const target = mountFixture(QuestionnaireHarness);
	await tick();
	await click(target, "#incremental");
	await click(target, "#next");
	await click(target, "#summary");
	await click(target, "#next");
	await click(target, "#submit-answers");

	const firstTimingChoice = element<HTMLInputElement>(target, "#now input");
	const timing = element(target, "fieldset:has(#now)");
	expect(element(target, "output").textContent).toBe("");
	expect(element(timing, '[data-slot="questionnaire-error"]').getAttribute("role")).toBe("alert");
	expect(document.activeElement).toBe(firstTimingChoice);
	expect(element<HTMLInputElement>(target, "#incremental input").checked).toBe(true);
	expect(element<HTMLInputElement>(target, "#summary input").checked).toBe(true);

	await click(target, "#later");
	await click(target, "#submit-answers");
	expect(element(target, "output").textContent).toBe("incremental:later:summary");
});

it("clears validation errors on reset and blocks a new unanswered attempt", async () => {
	const target = mountFixture(QuestionnaireHarness);
	const approach = element<HTMLFieldSetElement>(target, "fieldset:has(#incremental)");
	const error = element(approach, '[data-slot="questionnaire-error"]');
	await tick();
	await click(target, "#next");
	expect(error.getAttribute("role")).toBe("alert");
	await click(target, "#reset-answers");
	expect(error.hidden).toBe(true);
	expect(error.hasAttribute("role")).toBe(false);
	await click(target, "#next");
	expect(error.getAttribute("role")).toBe("alert");
	expect(approach.hidden).toBe(false);
});
