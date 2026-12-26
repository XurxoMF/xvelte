import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vitest/config";
import { xvelte } from "./src/lib/vite.js";

export default defineConfig({
	test: {
		projects: [
			{
				test: {
					name: "unit",
					environment: "node",
					include: ["tests/unit/**/*.test.ts"]
				}
			},
			{
				plugins: [xvelte({ icons: "./src/lib/icons.ts" }), svelte()],
				// Svelte's browser entry point provides mount and the client rune runtime.
				resolve: { conditions: ["browser"] },
				test: {
					name: "svelte",
					environment: "jsdom",
					include: ["tests/svelte/**/*.test.ts", "tests/svelte/**/*.test.svelte.ts"]
				}
			}
		],
		coverage: {
			provider: "v8",
			include: ["src/lib/**/*.{ts,svelte}"],
			exclude: ["**/*.d.ts"],
			reporter: ["text-summary", "html"]
		}
	}
});
