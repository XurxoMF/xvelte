export { default as LocalizationProvider } from "./localization-provider.svelte";
export type { LocalizationProviderProps } from "./localization-provider.svelte";
export { getLocalization, setLocalization } from "./context.js";
export type { Localization, LocalizationOptions, XvelteMessages } from "./context.js";
export * as defaultMessages from "./messages.js";
