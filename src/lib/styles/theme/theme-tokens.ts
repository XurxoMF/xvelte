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
	const m = { ...defaults, ...messages };
	return [
		{ token: "background", name: m.xvelte_amber_badger_weave, description: m.xvelte_navy_duck_turn },
		{ token: "foreground", name: m.xvelte_brisk_cedar_rise, description: m.xvelte_nimble_beaver_nest },
		{ token: "card", name: m.xvelte_calm_ibis_leap, description: m.xvelte_olive_coral_bloom },
		{ token: "card-foreground", name: m.xvelte_dune_finch_roam, description: m.xvelte_pearl_hare_float },
		{ token: "popover", name: m.xvelte_eager_lynx_crest, description: m.xvelte_quiet_mango_rest },
		{ token: "popover-foreground", name: m.xvelte_frost_heron_fold, description: m.xvelte_rapid_gecko_skip },
		{ token: "primary", name: m.xvelte_harbor_bison_spark, description: m.xvelte_silver_birch_sway },
		{ token: "primary-foreground", name: m.xvelte_kind_falcon_sweep, description: m.xvelte_tidy_mouse_flow },
		{ token: "secondary", name: m.xvelte_lucky_willow_twist, description: m.xvelte_urban_tiger_weave },
		{ token: "secondary-foreground", name: m.xvelte_mellow_yak_dawn, description: m.xvelte_vivid_spruce_rise },
		{ token: "muted", name: m.xvelte_merry_robin_fall, description: m.xvelte_warm_cobra_leap },
		{ token: "muted-foreground", name: m.xvelte_navy_deer_wave, description: m.xvelte_young_acorn_roam },
		{ token: "accent", name: m.xvelte_nimble_pine_breeze, description: m.xvelte_zesty_lark_crest },
		{ token: "accent-foreground", name: m.xvelte_olive_koala_dance, description: m.xvelte_azure_shrew_fold },
		{ token: "danger", name: m.xvelte_pearl_duck_trace, description: m.xvelte_bright_fox_spark },
		{ token: "warning", name: m.xvelte_quiet_beaver_shift, description: m.xvelte_crisp_otter_sweep },
		{ token: "success", name: m.xvelte_rapid_coral_echo, description: m.xvelte_fresh_raven_twist },
		{ token: "info", name: m.xvelte_silver_hare_gaze, description: m.xvelte_gold_maple_dawn },
		{ token: "important", name: m.xvelte_tidy_mango_dash, description: m.xvelte_happy_panda_fall },
		{ token: "border", name: m.xvelte_urban_gecko_reel, description: m.xvelte_indigo_lime_wave },
		{ token: "input", name: m.xvelte_vivid_birch_whirl, description: m.xvelte_jade_wren_breeze },
		{ token: "ring", name: m.xvelte_warm_mouse_chime, description: m.xvelte_keen_badger_dance },
		{ token: "chart-1", name: m.xvelte_young_tiger_glide, description: m.xvelte_light_cedar_trace },
		{ token: "chart-2", name: m.xvelte_zesty_spruce_drift, description: m.xvelte_misty_ibis_shift },
		{ token: "chart-3", name: m.xvelte_azure_cobra_pause, description: m.xvelte_amber_finch_echo },
		{ token: "chart-4", name: m.xvelte_bright_acorn_shine, description: m.xvelte_brisk_lynx_gaze },
		{ token: "chart-5", name: m.xvelte_crisp_lark_seek, description: m.xvelte_calm_heron_dash },
		{ token: "sidebar", name: m.xvelte_fresh_shrew_turn, description: m.xvelte_dune_bison_reel },
		{ token: "sidebar-foreground", name: m.xvelte_gold_fox_nest, description: m.xvelte_eager_falcon_whirl },
		{ token: "sidebar-primary", name: m.xvelte_happy_otter_bloom, description: m.xvelte_frost_willow_chime },
		{ token: "sidebar-primary-foreground", name: m.xvelte_indigo_raven_float, description: m.xvelte_harbor_yak_glide },
		{ token: "sidebar-accent", name: m.xvelte_jade_maple_rest, description: m.xvelte_kind_robin_drift },
		{ token: "sidebar-accent-foreground", name: m.xvelte_keen_panda_skip, description: m.xvelte_lucky_deer_pause },
		{ token: "sidebar-border", name: m.xvelte_light_lime_sway, description: m.xvelte_mellow_pine_shine },
		{ token: "sidebar-ring", name: m.xvelte_misty_wren_flow, description: m.xvelte_merry_koala_seek }
	];
}

export const themeTokens = createThemeTokens();
