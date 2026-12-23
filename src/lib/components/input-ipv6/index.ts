import type { RootProps } from "./input-ipv6-root.svelte";
import type { IPv6Segments } from "./input-ipv6-utils.js";

import Root from "./input-ipv6-root.svelte";
import { isValidIPv6, safeParseIPv6 } from "./input-ipv6-utils.js";

export {
	Root,
	//
	type RootProps,
	type IPv6Segments,
	//
	isValidIPv6,
	safeParseIPv6
};
