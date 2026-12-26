import { mount, tick, unmount } from "svelte";
import { expect, it, onTestFinished } from "vitest";
import LocalizationHarness from "./fixtures/LocalizationHarness.svelte";

it("updates the localized subtree and leaves its sibling on the English fallback", async () => {
	const target = document.createElement("div");
	const app = mount(LocalizationHarness, { target });
	onTestFinished(() => unmount(app));

	const outputs = [...target.querySelectorAll("output")];
	expect(outputs.map((output) => output.textContent)).toEqual(["gl: Cargando", "en: Loading"]);

	target.querySelector("button")?.click();
	await tick();

	expect(outputs.map((output) => output.textContent)).toEqual(["en: Loading", "en: Loading"]);
});
