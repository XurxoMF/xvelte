export * from "@xurxomf/xvelte/icons";
export { default as SelectionIndicatorIcon } from "./custom-check.svelte";

import type { IconCatalog } from "@xurxomf/xvelte/icons";
type Assert<T extends true> = T;
export type CompleteTablerCatalog = Assert<typeof import("@xurxomf/xvelte/icons") extends IconCatalog ? true : false>;
export type CompleteCustomCatalog = Assert<typeof import("./icons.js") extends IconCatalog ? true : false>;
