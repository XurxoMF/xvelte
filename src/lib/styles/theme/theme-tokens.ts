import * as defaults from "../../localization/messages.js";
import type { XvelteMessages } from "../../localization/context.js";

/** Semantic color token identifiers used by xvelte's global stylesheet. */
export type ThemeTokenKey =
	| "background"
	| "foreground"
	| "card"
	| "card-foreground"
	| "popover"
	| "popover-foreground"
	| "primary"
	| "primary-foreground"
	| "secondary"
	| "secondary-foreground"
	| "muted"
	| "muted-foreground"
	| "accent"
	| "accent-foreground"
	| "danger"
	| "warning"
	| "success"
	| "info"
	| "important"
	| "border"
	| "input"
	| "ring"
	| "chart-1"
	| "chart-2"
	| "chart-3"
	| "chart-4"
	| "chart-5"
	| "sidebar"
	| "sidebar-foreground"
	| "sidebar-primary"
	| "sidebar-primary-foreground"
	| "sidebar-accent"
	| "sidebar-accent-foreground"
	| "sidebar-border"
	| "sidebar-ring";

/** Localizable information for an editable semantic color. */
export type ThemeToken = {
	token: ThemeTokenKey;
	name: () => string;
	description: () => string;
};

/** Default token catalog. Message functions resolve names and descriptions in the active locale. */
export function createThemeTokens(messages: Partial<XvelteMessages> = {}): readonly ThemeToken[] {
	const catalog = { ...defaults, ...messages };
	return createThemeTokenCatalog(() => catalog);
}

type ThemeMessageKey = {
	[K in keyof XvelteMessages]: XvelteMessages[K] extends () => string ? K : never;
}[keyof XvelteMessages];

/** Resolves token metadata when read, including changes to the active catalog. */
export function createThemeTokenCatalog(messages: () => XvelteMessages): readonly ThemeToken[] {
	const token = (key: ThemeTokenKey, name: ThemeMessageKey, description: ThemeMessageKey): ThemeToken => ({
		token: key,
		name: () => messages()[name](),
		description: () => messages()[description]()
	});

	return [
		token("background", "xvelte_amber_badger_weave", "xvelte_navy_duck_turn"),
		token("foreground", "xvelte_brisk_cedar_rise", "xvelte_nimble_beaver_nest"),
		token("card", "xvelte_calm_ibis_leap", "xvelte_olive_coral_bloom"),
		token("card-foreground", "xvelte_dune_finch_roam", "xvelte_pearl_hare_float"),
		token("popover", "xvelte_eager_lynx_crest", "xvelte_quiet_mango_rest"),
		token("popover-foreground", "xvelte_frost_heron_fold", "xvelte_rapid_gecko_skip"),
		token("primary", "xvelte_harbor_bison_spark", "xvelte_silver_birch_sway"),
		token("primary-foreground", "xvelte_kind_falcon_sweep", "xvelte_tidy_mouse_flow"),
		token("secondary", "xvelte_lucky_willow_twist", "xvelte_urban_tiger_weave"),
		token("secondary-foreground", "xvelte_mellow_yak_dawn", "xvelte_vivid_spruce_rise"),
		token("muted", "xvelte_merry_robin_fall", "xvelte_warm_cobra_leap"),
		token("muted-foreground", "xvelte_navy_deer_wave", "xvelte_young_acorn_roam"),
		token("accent", "xvelte_nimble_pine_breeze", "xvelte_zesty_lark_crest"),
		token("accent-foreground", "xvelte_olive_koala_dance", "xvelte_azure_shrew_fold"),
		token("danger", "xvelte_pearl_duck_trace", "xvelte_bright_fox_spark"),
		token("warning", "xvelte_quiet_beaver_shift", "xvelte_crisp_otter_sweep"),
		token("success", "xvelte_rapid_coral_echo", "xvelte_fresh_raven_twist"),
		token("info", "xvelte_silver_hare_gaze", "xvelte_gold_maple_dawn"),
		token("important", "xvelte_tidy_mango_dash", "xvelte_happy_panda_fall"),
		token("border", "xvelte_urban_gecko_reel", "xvelte_indigo_lime_wave"),
		token("input", "xvelte_vivid_birch_whirl", "xvelte_jade_wren_breeze"),
		token("ring", "xvelte_warm_mouse_chime", "xvelte_keen_badger_dance"),
		token("chart-1", "xvelte_young_tiger_glide", "xvelte_light_cedar_trace"),
		token("chart-2", "xvelte_zesty_spruce_drift", "xvelte_misty_ibis_shift"),
		token("chart-3", "xvelte_azure_cobra_pause", "xvelte_amber_finch_echo"),
		token("chart-4", "xvelte_bright_acorn_shine", "xvelte_brisk_lynx_gaze"),
		token("chart-5", "xvelte_crisp_lark_seek", "xvelte_calm_heron_dash"),
		token("sidebar", "xvelte_fresh_shrew_turn", "xvelte_dune_bison_reel"),
		token("sidebar-foreground", "xvelte_gold_fox_nest", "xvelte_eager_falcon_whirl"),
		token("sidebar-primary", "xvelte_happy_otter_bloom", "xvelte_frost_willow_chime"),
		token("sidebar-primary-foreground", "xvelte_indigo_raven_float", "xvelte_harbor_yak_glide"),
		token("sidebar-accent", "xvelte_jade_maple_rest", "xvelte_kind_robin_drift"),
		token("sidebar-accent-foreground", "xvelte_keen_panda_skip", "xvelte_lucky_deer_pause"),
		token("sidebar-border", "xvelte_light_lime_sway", "xvelte_mellow_pine_shine"),
		token("sidebar-ring", "xvelte_misty_wren_flow", "xvelte_merry_koala_seek")
	];
}

export const themeTokens = createThemeTokens();
