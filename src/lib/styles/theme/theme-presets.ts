import type { ThemePreset } from "./theme-manager.svelte.js";

import * as m from "../../localization/messages.js";

/** A named collection of presets that can also be spread into an array. */
export type ThemePresetCollection<T extends Record<string, Omit<ThemePreset, "id">>> = {
	readonly [K in keyof T & (string | number)]: Omit<T[K], "id"> & { readonly id: `${K}` };
} & Iterable<ThemePreset>;

/**
 * Assigns each preset its own collection key as an ID and makes the collection iterable.
 * @param definitions - Preset names and optional swatches keyed by their CSS theme IDs.
 * @returns Named presets that can be selected individually or spread in definition order.
 */
export function definePresets<const T extends Record<string, Omit<ThemePreset, "id">>>(definitions: T): ThemePresetCollection<T>;
export function definePresets(definitions: Record<string, Omit<ThemePreset, "id">>): Iterable<ThemePreset> {
	const presets = Object.entries(definitions).map(([id, definition]) => ({ ...definition, id }));
	const collection = Object.fromEntries(presets.map((preset) => [preset.id, preset]));

	// The named entries and iterator share the same preset objects.
	return Object.assign(collection, {
		*[Symbol.iterator]() {
			yield* presets;
		}
	});
}

const presetMessageKeys = {
	default: "xvelte_ancient_marten_bloom",
	blue: "xvelte_breezy_fox_dawn",
	green: "xvelte_gentle_lark_sweep",
	red: "xvelte_russet_owl_glint",
	orange: "xvelte_maple_badger_breeze",
	yellow: "xvelte_lucid_sparrow_turn",
	teal: "xvelte_silver_falcon_roam",
	violet: "xvelte_quiet_elm_twist",
	slate: "xvelte_misty_birch_crest"
} as const;

/** Ready-to-use presets with localized names and representative swatches. */
export const themePresets = definePresets({
	default: { name: m[presetMessageKeys.default], color: "oklch(0.57 0.21 354.308)" },
	blue: { name: m[presetMessageKeys.blue], color: "oklch(0.52 0.19 255)" },
	green: { name: m[presetMessageKeys.green], color: "oklch(0.49 0.13 154)" },
	red: { name: m[presetMessageKeys.red], color: "oklch(0.54 0.21 27)" },
	orange: { name: m[presetMessageKeys.orange], color: "oklch(0.52 0.16 50)" },
	yellow: { name: m[presetMessageKeys.yellow], color: "oklch(0.51 0.105 90)" },
	teal: { name: m[presetMessageKeys.teal], color: "oklch(0.49 0.09 183)" },
	violet: { name: m[presetMessageKeys.violet], color: "oklch(0.51 0.21 292)" },
	slate: { name: m[presetMessageKeys.slate], color: "oklch(0.5 0.04 257)" }
});

/** Keeps custom names and resolves built-in names from the active message catalog. */
export function localizeThemePreset(preset: ThemePreset, messages: () => typeof m): ThemePreset {
	const key = Object.hasOwn(presetMessageKeys, preset.id) ? presetMessageKeys[preset.id as keyof typeof presetMessageKeys] : undefined;
	return key && preset.name === m[key] ? { ...preset, name: () => messages()[key]() } : preset;
}
