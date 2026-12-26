import { afterEach, describe, expect, it, onTestFinished } from "vitest";
import { ThemeManager } from "../../src/lib/styles/theme/index.js";
import type { CustomThemePalettes, ThemeResetOptions } from "../../src/lib/styles/theme/index.js";

const storageKey = "test-xvelte-custom-theme";
const palettes: CustomThemePalettes = {
	light: { primary: "oklch(0.55 0.1 30)", accent: "#345678" },
	dark: { primary: "oklch(0.7 0.1 250)", accent: "#abcdef" }
};

function storedPalettes(): unknown {
	return JSON.parse(localStorage.getItem(storageKey) ?? "null");
}

afterEach(() => {
	localStorage.removeItem(storageKey);
	localStorage.removeItem("mode-watcher-theme");
	document.getElementById("xvelte-custom-theme")?.remove();
});

describe("ThemeManager", () => {
	it("starts with empty custom palettes for both modes", () => {
		const manager = new ThemeManager();

		expect(JSON.parse(manager.exportCustomPalettes())).toEqual({ light: {}, dark: {} });
	});

	it.each(["{", "[]", '{"light":{}}'])("rejects malformed or incomplete palette data (%s)", (input) => {
		const manager = new ThemeManager();
		const before = manager.exportCustomPalettes();

		expect(manager.importCustomPalettes(input)).toBe(false);
		expect(manager.exportCustomPalettes()).toBe(before);
	});

	it.each([
		{ format: "object", input: palettes },
		{ format: "JSON", input: JSON.stringify(palettes) }
	])("replaces both palettes from $format, selects Custom and exports the imported colors", ({ input }) => {
		const manager = new ThemeManager({ storageKey });
		expect(manager.setColor("secondary", "#123456", "light")).toBe(true);
		manager.setTheme("default");

		expect(manager.importCustomPalettes(input)).toBe(true);
		expect(manager.current).toBe("custom");
		expect(manager.customPalettes).toEqual(palettes);
		expect(JSON.parse(manager.exportCustomPalettes())).toEqual(palettes);
		expect(storedPalettes()).toEqual(palettes);
	});

	it("leaves existing colors and storage intact when a known token has an invalid color", () => {
		const manager = new ThemeManager({ storageKey });
		expect(manager.importCustomPalettes(palettes)).toBe(true);
		const before = document.getElementById("xvelte-custom-theme")?.textContent;
		expect(before).toContain("--primary: oklch(0.55 0.1 30)");

		expect(manager.importCustomPalettes({ light: { primary: "#123456" }, dark: { primary: "invalid-color" } })).toBe(false);
		expect(manager.customPalettes).toEqual(palettes);
		expect(storedPalettes()).toEqual(palettes);
		expect(document.getElementById("xvelte-custom-theme")?.textContent).toBe(before);
	});

	it("restores both palettes and recreates the stylesheet when a new manager connects", () => {
		localStorage.setItem(storageKey, JSON.stringify(palettes));
		const manager = new ThemeManager({ storageKey });

		onTestFinished(manager.connect());

		expect(manager.customPalettes).toEqual(palettes);
		const css = document.getElementById("xvelte-custom-theme")?.textContent;
		expect(css).toContain(':root[data-theme="custom"]:not(.dark) { --primary: oklch(0.55 0.1 30)');
		expect(css).toContain(':root[data-theme="custom"].dark { --primary: oklch(0.7 0.1 250)');
	});

	it.each<{ scope: string; options?: ThemeResetOptions; expected: CustomThemePalettes }>([
		{ scope: "one token in one mode", options: { mode: "light", token: "primary" }, expected: { light: { accent: "#345678" }, dark: palettes.dark } },
		{ scope: "one mode", options: { mode: "dark" }, expected: { light: palettes.light, dark: {} } },
		{ scope: "one token in both modes", options: { token: "primary" }, expected: { light: { accent: "#345678" }, dark: { accent: "#abcdef" } } },
		{ scope: "both modes", expected: { light: {}, dark: {} } }
	])("resets $scope and persists exactly the remaining overrides", ({ options, expected }) => {
		const manager = new ThemeManager({ storageKey });
		expect(manager.importCustomPalettes(palettes)).toBe(true);

		manager.reset(options);

		expect(manager.customPalettes).toEqual(expected);
		expect(storedPalettes()).toEqual(expected);
	});
});
