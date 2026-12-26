import { ThemeManager, definePresets, themePresets } from "$xvelte/styles/theme/index.js";

const presets = definePresets({ ocean: { name: "Ocean", color: "oklch(0.6 0.15 180)" } });

export const theme = new ThemeManager({ presets: [themePresets.default, ...presets], storageKey: "xvelte-playground-theme" });
