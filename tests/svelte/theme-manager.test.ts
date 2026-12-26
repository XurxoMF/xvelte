import { describe, expect, it } from "vitest";
import { ThemeManager } from "../../src/lib/styles/theme/index.js";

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
});
