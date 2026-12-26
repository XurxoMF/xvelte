/** Starts a built consumer in the selected runtime and checks its SSR responses over HTTP. */
import assert from "node:assert/strict";
import { resolve } from "node:path";

// The harness runs under Bun. Start the production adapter with the runtime it was built for.
const adapter = Bun.argv[2];
assert(adapter === "node" || adapter === "bun", "Use node or bun");
const root = resolve("fixtures/consumer");
const port = 5190;
const executable = adapter === "bun" ? process.execPath : "node";
const server = Bun.spawn([executable, `build/ssr-${adapter}/index.js`], {
	cwd: root,
	env: { ...process.env, HOST: "127.0.0.1", PORT: String(port) },
	stdout: "inherit",
	stderr: "inherit"
});

try {
	// Allow time for the adapter to start listening before asserting on its response.
	const url = `http://127.0.0.1:${port}`;
	let response: Response | undefined;
	for (let attempts = 0; attempts < 40; attempts++) {
		try {
			response = await fetch(url);
			if (response.ok) break;
		} catch {
			/* Wait for the production adapter. */
		}
		await Bun.sleep(250);
	}

	// Check rendered HTML for both the demo and the route that imports the full component catalog.
	assert(response?.ok, `${adapter} SSR server failed to respond`);
	assert((await response.text()).includes("Xvelte consumer fixture"));
	const catalog = await fetch(`${url}/catalog`);
	assert.equal(catalog.status, 200);
	assert((await catalog.text()).includes("Package catalog"));
	console.log(`${adapter} SSR adapter served the app and public component catalog.`);
} finally {
	// Release the shared test port even if a request or assertion fails.
	server.kill();
}
