import { afterEach, describe, expect, it, onTestFinished, vi } from "vitest";
import { ThemeManager, themePresets } from "../../src/lib/styles/theme/index.js";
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
	it("starts with the base theme and no selectable presets when the list is omitted or empty", () => {
		for (const manager of [new ThemeManager(), new ThemeManager({ presets: [] })]) {
			expect(manager.presets).toEqual([]);
			expect(manager.current).toBe("default");
			expect(manager.setTheme("blue")).toBe(false);
		}
	});

	it("offers explicitly registered built-in presets in English before a watcher supplies translations", () => {
		const manager = new ThemeManager({ presets: [...themePresets] });

		expect(manager.defaultTheme).toBe("default");
		expect(manager.presets.map(({ id }) => id)).toEqual(["default", "blue", "green", "red", "orange", "yellow", "teal", "violet", "slate"]);
		expect(manager.presets.map(({ name }) => (typeof name === "function" ? name() : name))).toEqual([
			"Rose",
			"Blue",
			"Green",
			"Red",
			"Orange",
			"Yellow",
			"Teal",
			"Violet",
			"Slate"
		]);
	});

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

	it("falls back to the base theme when the stored JSON is malformed", () => {
		localStorage.setItem(storageKey, "{broken");
		const manager = new ThemeManager({ storageKey });
		onTestFinished(manager.connect());

		expect(manager.customPalettes).toEqual({ light: {}, dark: {} });
		expect(document.getElementById("xvelte-custom-theme")?.textContent).not.toContain("--primary:");
		expect(manager.setColor("primary", "#345678", "light")).toBe(true);
		expect(storedPalettes()).toEqual({ light: { primary: "#345678" }, dark: {} });
	});

	it("persists shared settings, rejects invalid updates and restores individual defaults", () => {
		const manager = new ThemeManager({ storageKey });
		expect(manager.importCustomPalettes(palettes)).toBe(true);
		expect(manager.setCustomSettings({ radius: 0, interfaceScale: 50 })).toBe(true);
		expect(manager.setCustomSettings({ interfaceScale: 200 })).toBe(true);
		expect(manager.setCustomSettings({ radius: 0.5, interfaceScale: 201 })).toBe(false);
		expect(manager.setCustomSettings({ radius: -1 })).toBe(false);
		expect(storedPalettes()).toEqual({ ...palettes, settings: { radius: 0, interfaceScale: 200 } });

		const restored = new ThemeManager({ storageKey });
		onTestFinished(restored.connect());
		expect(restored.customSettings).toEqual({ radius: 0, interfaceScale: 200 });
		expect(document.getElementById("xvelte-custom-theme")?.textContent).toContain(':root[data-theme="custom"] { --radius: 0rem; font-size: 200%; }');
		expect(restored.setCustomSettings({ radius: undefined })).toBe(true);
		expect(restored.customSettings).toEqual({ interfaceScale: 200 });
		restored.resetCustomSettings();
		expect(storedPalettes()).toEqual(palettes);
	});

	it("round-trips shared settings and keeps them when importing an older palette export", () => {
		const manager = new ThemeManager({ storageKey });
		expect(manager.importCustomPalettes({ ...palettes, settings: { radius: 0, interfaceScale: 150 } })).toBe(true);
		const exported = manager.exportCustomPalettes();
		expect(JSON.parse(exported)).toEqual({ ...palettes, settings: { radius: 0, interfaceScale: 150 } });

		manager.resetCustomSettings();
		expect(manager.importCustomPalettes(exported)).toBe(true);
		expect(manager.customSettings).toEqual({ radius: 0, interfaceScale: 150 });
		expect(manager.importCustomPalettes(palettes)).toBe(true);
		expect(manager.importCustomPalettes({ light: {}, dark: {}, settings: { interfaceScale: 201 } })).toBe(false);
		expect(manager.exportCustomPalettes()).toBe(exported);
		expect(manager.importCustomPalettes({ ...palettes, settings: {} })).toBe(true);
		expect(manager.customSettings).toEqual({});
	});

	it("restores valid saved colors alongside stale tokens and invalid values", () => {
		localStorage.setItem(
			storageKey,
			JSON.stringify({ light: { accent: "#345678", primary: "invalid-color", obsolete: "#000000" }, dark: { primary: 4, accent: "#abcdef" } })
		);
		const manager = new ThemeManager({ storageKey, nonce: "theme-nonce" });
		onTestFinished(manager.connect());

		expect(manager.customPalettes).toEqual({ light: { accent: "#345678" }, dark: { accent: "#abcdef" } });
		const style = document.querySelector<HTMLStyleElement>("#xvelte-custom-theme");
		expect(style?.nonce).toBe("theme-nonce");
		expect(style?.textContent).toContain("--accent: #345678");
		expect(style?.textContent).not.toMatch(/--primary:|--obsolete:/);
	});

	it("keeps editing and resetting usable when custom palette storage is blocked", () => {
		const getItem = Storage.prototype.getItem;
		const setItem = Storage.prototype.setItem;
		const restoreRead = vi.spyOn(Storage.prototype, "getItem").mockImplementation(function (this: Storage, key) {
			if (key === storageKey) throw new DOMException("Storage blocked", "SecurityError");
			return getItem.call(this, key);
		});
		const restoreWrite = vi.spyOn(Storage.prototype, "setItem").mockImplementation(function (this: Storage, key, value) {
			if (key === storageKey) throw new DOMException("Storage full", "QuotaExceededError");
			setItem.call(this, key, value);
		});
		onTestFinished(() => {
			restoreRead.mockRestore();
			restoreWrite.mockRestore();
		});
		const manager = new ThemeManager({ storageKey });
		onTestFinished(manager.connect());

		expect(manager.customPalettes).toEqual({ light: {}, dark: {} });
		expect(manager.importCustomPalettes(palettes)).toBe(true);
		expect(manager.customPalettes).toEqual(palettes);
		expect(document.getElementById("xvelte-custom-theme")?.textContent).toContain("--accent: #abcdef");
		manager.reset({ mode: "light" });
		expect(manager.customPalettes).toEqual({ light: {}, dark: palettes.dark });
		expect(getItem.call(localStorage, storageKey)).toBeNull();
	});

	it("syncs palette changes from other tabs and stops observing on disconnect", () => {
		const manager = new ThemeManager({ storageKey });
		const disconnect = manager.connect();
		onTestFinished(disconnect);
		const notify = (key: string | null) => window.dispatchEvent(new StorageEvent("storage", { key, storageArea: localStorage }));

		localStorage.setItem(storageKey, JSON.stringify(palettes));
		notify("unrelated");
		expect(manager.customPalettes).toEqual({ light: {}, dark: {} });
		notify(storageKey);
		expect(manager.customPalettes).toEqual(palettes);

		localStorage.removeItem(storageKey);
		notify(null);
		expect(manager.customPalettes).toEqual({ light: {}, dark: {} });

		disconnect();
		localStorage.setItem(storageKey, JSON.stringify(palettes));
		notify(storageKey);
		expect(manager.customPalettes).toEqual({ light: {}, dark: {} });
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
