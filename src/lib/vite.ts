import { isAbsolute, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";

export type XvelteOptions = { icons?: string };

/** Resolves the library's semantic icon imports in the client and SSR builds. */
export function xvelte(options: XvelteOptions = {}): Plugin {
	return {
		name: "xvelte:icons",
		config(config) {
			const root = config.root ?? process.cwd();
			const icons = options.icons;
			const replacement = icons ? (isAbsolute(icons) ? icons : resolve(root, icons)) : fileURLToPath(new URL("./icons.js", import.meta.url));
			return {
				resolve: { alias: [{ find: "xvelte:icons", replacement }] },
				ssr: { noExternal: ["@xurxomf/xvelte"] },
				optimizeDeps: { include: ["@xurxomf/xvelte > mdast-util-from-markdown"], exclude: ["@xurxomf/xvelte"] }
			};
		}
	};
}
