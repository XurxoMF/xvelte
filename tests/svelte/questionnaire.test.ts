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
	expect(element(target, '[data-slot="questionnaire-error"]').textContent?.trim()).not.toBe("");

	await click(target, "#incremental");
	await click(target, "#next");
	expect(element(target, "#now").textContent?.trim()).toBe("Now");
	await click(target, "#previous");
	expect(element<HTMLInputElement>(target, "#incremental input").checked).toBe(true);
});

it("submits both answers via the real form when all required steps are complete", async () => {
	const target = mountFixture(QuestionnaireHarness);
	await tick();
	await click(target, "#incremental");
	await click(target, "#next");
	await click(target, "#later");
	await click(target, "#submit-answers");
	expect(element(target, "output").textContent).toBe("incremental:later");
});
