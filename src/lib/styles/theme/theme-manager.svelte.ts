import { mode as watchedMode, setMode, setTheme, theme, userPrefersMode } from "mode-watcher";

import type { ThemeToken, ThemeTokenKey } from "./theme-tokens.js";
import type { XvelteMessages } from "../../localization/context.js";

import { themePresets } from "./theme-presets.js";
import { createThemeTokens } from "./theme-tokens.js";

/** The user's preferred mode, including their operating system preference. */
export type ThemeMode = "light" | "dark" | "system";

/** A resolved light or dark color palette. */
export type ResolvedThemeMode = Exclude<ThemeMode, "system">;

/** A collection of semantic CSS color values. */
export type ThemePalette = Partial<Record<ThemeTokenKey, string>>;

/** Independent custom overrides for light and dark mode. */
export type CustomThemePalettes = Record<ResolvedThemeMode, ThemePalette>;

/** Selects the mode and color token whose custom overrides should be cleared. */
export type ThemeResetOptions = {
	mode?: ResolvedThemeMode | undefined;
	token?: ThemeTokenKey | undefined;
};

/** Application-defined preset metadata. Its ID matches a CSS data-theme selector. */
export type ThemePreset = {
	id: string;
	name: string | (() => string);
	color?: string | undefined;
};

/** Configuration for one root-level theme manager. */
export type ThemeManagerOptions = {
	presets?: readonly ThemePreset[] | undefined;
	defaultTheme?: string | undefined;
	defaultMode?: ThemeMode | undefined;
	tokens?: readonly ThemeToken[] | undefined;
	storageKey?: string | undefined;
	nonce?: string | undefined;
	/** Optional translated message functions for theme metadata. */
	messages?: Partial<XvelteMessages> | undefined;
};

type CustomThemeConfig = {
	storageKey: string;
	tokens: readonly ThemeTokenKey[];
	nonce: string;
};

/**
 * Restore or apply custom overrides using mode-specific stylesheet rules.
 * This function is also serialized into the initial head script, so it is self-contained.
 * @param config - Storage key, permitted color tokens and optional CSP nonce.
 * @param palettes - Overrides to apply, or undefined to restore them from storage.
 * @returns Sanitized light and dark overrides.
 */
function applyCustomPalettes(config: CustomThemeConfig, palettes?: CustomThemePalettes | undefined): CustomThemePalettes {
	let source = palettes;
	if (!source) {
		try {
			source = JSON.parse(localStorage.getItem(config.storageKey) ?? "null");
		} catch {
			// A blocked storage API or malformed saved palette should fall back to CSS.
		}
	}

	const result: CustomThemePalettes = { light: {}, dark: {} };
	const styleId = "xvelte-custom-theme";
	let style = document.getElementById(styleId);
	if (!(style instanceof HTMLStyleElement)) {
		style = document.createElement("style");
		style.id = styleId;
		if (config.nonce) style.setAttribute("nonce", config.nonce);
		document.head.append(style);
	}

	const rules: string[] = [];
	for (const mode of ["light", "dark"] as const) {
		const declarations = document.createElement("span").style;
		for (const token of config.tokens) {
			const color = source?.[mode]?.[token];
			if (typeof color !== "string" || !CSS.supports("color", color)) continue;
			declarations.setProperty(`--${token}`, color);
			result[mode][token] = color;
		}
		const selector = mode === "dark" ? ':root[data-theme="custom"].dark' : ':root[data-theme="custom"]:not(.dark)';
		rules.push(`${selector} { ${declarations.cssText} }`);
	}
	style.textContent = rules.join("\n");
	return result;
}

/**
 * Checks that imported JSON contains an object rather than a primitive or array.
 * @param value - Untrusted imported data.
 */
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Manages the application's preset selection, mode and independently editable custom palettes. */
export class ThemeManager {
	readonly presets: readonly ThemePreset[];
	readonly tokens: readonly ThemeToken[];
	readonly defaultTheme: string;
	readonly defaultMode: ThemeMode;
	readonly nonce: string;
	#config: CustomThemeConfig;
	#palette = $state<ThemePalette>({});
	#custom = $state<CustomThemePalettes>({ light: {}, dark: {} });

	/**
	 * Creates a manager for the application root. The reserved custom theme falls back to the base CSS.
	 * @param options - Presets, defaults, token metadata and persistence configuration.
	 */
	constructor(options: ThemeManagerOptions = {}) {
		this.presets = options.presets ?? [{ ...themePresets.default, name: () => options.messages?.xvelte_ancient_marten_bloom?.() ?? "Rose" }];
		this.tokens = options.tokens ?? createThemeTokens(options.messages);
		this.defaultTheme = options.defaultTheme ?? "default";
		this.defaultMode = options.defaultMode ?? "system";
		this.nonce = options.nonce ?? "";
		this.#config = {
			storageKey: options.storageKey ?? "xvelte-custom-theme",
			tokens: this.tokens.map(({ token }) => token),
			nonce: this.nonce
		};
	}

	/** The selected preset ID or the reserved custom ID. */
	get current(): string {
		const selected = theme.current;
		return selected && this.#isTheme(selected) ? selected : this.defaultTheme;
	}

	/** The user's light, dark or system preference. */
	get mode(): ThemeMode {
		return userPrefersMode.current;
	}

	/** The actual mode, possibly undefined before client initialization. */
	get resolvedMode(): ResolvedThemeMode | undefined {
		return watchedMode.current;
	}

	/** Current computed CSS values, refreshed when the root mode or palette changes. */
	get palette(): Readonly<ThemePalette> {
		return this.#palette;
	}

	/** A detached copy of the stored custom overrides, suitable for JSON export. */
	get customPalettes(): CustomThemePalettes {
		return { light: { ...this.#custom.light }, dark: { ...this.#custom.dark } };
	}

	/**
	 * Selects a registered preset or custom theme.
	 * @param id - CSS theme identifier.
	 * @returns Whether the ID is valid.
	 */
	setTheme(id: string): boolean {
		if (!this.#isTheme(id)) return false;
		setTheme(id);
		return true;
	}

	/**
	 * Selects the preferred mode independently of the theme.
	 * @param mode - Light, dark or system.
	 */
	setMode(mode: ThemeMode): void {
		setMode(mode);
	}

	/**
	 * Reads selected color tokens from the current effective palette.
	 * @param tokens - Tokens to extract, defaulting to the entire configured catalog.
	 * @returns A detached map of computed CSS values.
	 */
	getPalette(tokens: readonly ThemeTokenKey[] = this.#config.tokens): ThemePalette {
		const palette: ThemePalette = {};
		for (const token of tokens) palette[token] = this.#palette[token];
		return palette;
	}

	/**
	 * Sets a custom color in the effective mode by default and selects Custom.
	 * @param token - Semantic color token.
	 * @param color - CSS color value.
	 * @param mode - Light or dark mode to edit.
	 * @returns Whether the color was accepted.
	 */
	setColor(token: ThemeTokenKey, color: string, mode = this.resolvedMode ?? "light"): boolean {
		return this.setPalette({ [token]: color }, mode);
	}

	/**
	 * Merges custom colors into one mode and selects Custom.
	 * @param palette - Colors to update; all must be accepted before any are changed.
	 * @param mode - Light or dark mode to edit.
	 * @returns Whether the palette was accepted.
	 */
	setPalette(palette: ThemePalette, mode = this.resolvedMode ?? "light"): boolean {
		if (typeof document === "undefined") return false;
		for (const [token, color] of Object.entries(palette)) {
			if (!this.#config.tokens.some((key) => key === token) || typeof color !== "string" || !CSS.supports("color", color)) return false;
		}
		const next = this.customPalettes;
		next[mode] = { ...next[mode], ...palette };
		this.#save(next);
		this.setTheme("custom");
		return true;
	}

	/**
	 * Exports both custom override maps as formatted JSON.
	 * @returns JSON suitable for a file or clipboard.
	 */
	exportCustomPalettes(): string {
		return JSON.stringify(this.customPalettes, null, 2);
	}

	/**
	 * Replaces both custom palettes after validating their structure and known colors.
	 * @param palettes - A JSON string or object containing light and dark custom overrides.
	 * @returns Whether the import succeeded. Invalid input leaves existing colors intact.
	 */
	importCustomPalettes(palettes: unknown): boolean {
		if (typeof document === "undefined") return false;
		let source = palettes;
		if (typeof source === "string") {
			try {
				source = JSON.parse(source);
			} catch {
				return false;
			}
		}
		if (!isRecord(source)) return false;

		const validated: CustomThemePalettes = { light: {}, dark: {} };
		for (const mode of ["light", "dark"] as const) {
			const palette = source[mode];
			if (!isRecord(palette)) return false;
			for (const token of this.#config.tokens) {
				if (!Object.hasOwn(palette, token)) continue;
				const color = palette[token];
				if (typeof color !== "string" || !CSS.supports("color", color)) return false;
				validated[mode][token] = color;
			}
		}
		this.#save(validated);
		this.setTheme("custom");
		return true;
	}

	/**
	 * Clears custom overrides and restores the base CSS for the requested mode or both modes.
	 * @param options - Mode and token to reset. An omitted option applies to all modes or tokens.
	 */
	reset({ mode, token }: ThemeResetOptions = {}): void {
		if (typeof document === "undefined") return;
		const next = this.customPalettes;
		for (const targetMode of mode ? [mode] : (["light", "dark"] as const)) {
			if (token) delete next[targetMode][token];
			else next[targetMode] = {};
		}
		this.#save(next);
	}

	/**
	 * Produces the browser initialization script for restoring custom colors before hydration.
	 * @returns A script expression containing only escaped configuration and trusted library code.
	 */
	initialExpression(): string {
		return `(${applyCustomPalettes.toString()})(${JSON.stringify(this.#config).replace(/</g, "\\u003c")});`;
	}

	/**
	 * Connects to the document, restores colors, and observes Mode Watcher's DOM changes.
	 * @returns A cleanup function for ThemeWatcher's lifecycle.
	 */
	connect(): () => void {
		this.#custom = applyCustomPalettes(this.#config);
		const root = document.documentElement;
		const refresh = () => {
			const selected = root.getAttribute("data-theme");
			if (selected && !this.#isTheme(selected)) this.setTheme(this.defaultTheme);
			this.#refresh();
		};
		const observer = new MutationObserver(refresh);
		observer.observe(root, { attributes: true, attributeFilter: ["class", "data-theme"] });
		const onStorage = (event: StorageEvent) => {
			if (event.key === this.#config.storageKey || event.key === null) {
				this.#custom = applyCustomPalettes(this.#config);
				this.#refresh();
			}
		};
		window.addEventListener("storage", onStorage);
		refresh();
		return () => {
			observer.disconnect();
			window.removeEventListener("storage", onStorage);
		};
	}

	/** Checks whether a preset ID is available. @param id - Theme identifier. */
	#isTheme(id: string): boolean {
		return id === "custom" || id === this.defaultTheme || this.presets.some((preset) => preset.id === id);
	}

	/** Writes validated palettes to CSS and local storage. @param palettes - Custom overrides. */
	#save(palettes: CustomThemePalettes): void {
		this.#custom = applyCustomPalettes(this.#config, palettes);
		try {
			localStorage.setItem(this.#config.storageKey, JSON.stringify(this.#custom));
		} catch {
			// Custom colors remain usable for the current session when persistence is unavailable.
		}
		this.#refresh();
	}

	/** Reads the current resolved token values, including CSS variable references. */
	#refresh(): void {
		const styles = getComputedStyle(document.documentElement);
		const palette: ThemePalette = {};
		for (const token of this.#config.tokens) palette[token] = styles.getPropertyValue(`--${token}`).trim();
		this.#palette = palette;
	}
}
