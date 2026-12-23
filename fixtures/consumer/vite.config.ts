import { defineConfig } from "vite";
import { sveltekit } from "@sveltejs/kit/vite";
import staticAdapter from "@sveltejs/adapter-static";
import nodeAdapter from "@sveltejs/adapter-node";
import bunAdapter from "@sveltejs/adapter-bun";
import tailwindcss from "@tailwindcss/vite";
import { xvelte } from "@xurxomf/xvelte/vite";

export default defineConfig(({ mode }) => {
	const spa = mode === "spa";
	const output = `build/${mode}`;
	const adapter =
		mode === "ssr-node"
			? nodeAdapter({ out: output })
			: mode === "ssr-bun"
				? bunAdapter({ out: output })
				: staticAdapter({ pages: output, assets: output, fallback: spa ? "200.html" : undefined });
	return {
		plugins: [
			xvelte({
				icons:
					process.env.XVELTE_CUSTOM_ICONS === "lucide"
						? "./src/lib/lucide-icons.ts"
						: process.env.XVELTE_CUSTOM_ICONS === "1"
							? "./src/lib/icons.ts"
							: undefined
			}),
			tailwindcss(),
			sveltekit({ paths: { relative: false }, adapter })
		],
		server: { port: 5173, strictPort: true }
	};
});
