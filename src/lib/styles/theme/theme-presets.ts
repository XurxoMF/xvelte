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

/** Ready-to-use presets with localized names and representative swatches. */
export const themePresets = definePresets({
	default: { name: m.xvelte_ancient_marten_bloom, color: "oklch(0.57 0.21 354.308)" }
});
