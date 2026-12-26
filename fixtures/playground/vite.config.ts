import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { defineConfig, searchForWorkspaceRoot } from "vite";
import { xvelte } from "../../src/lib/vite.js";

const repository = fileURLToPath(new URL("../../", import.meta.url));

export default defineConfig({
	cacheDir: ".svelte-kit/vite",
	// Scan lazy examples up front to avoid re-optimizing dependencies as pages are opened.
	optimizeDeps: { entries: ["src/routes/**/*.{svelte,ts}", "src/lib/examples/**/*.svelte"] },
	plugins: [xvelte({ icons: fileURLToPath(new URL("../../src/lib/icons.ts", import.meta.url)) }), tailwindcss(), sveltekit()],
	resolve: { alias: { $xvelte: fileURLToPath(new URL("../../src/lib", import.meta.url)) } },
	server: {
		fs: { allow: [searchForWorkspaceRoot(repository), repository] }
	}
});
