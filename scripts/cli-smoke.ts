import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const installed = resolve("fixtures/consumer/node_modules/@xurxomf/xvelte");
const cli = join(installed, "bin/xvelte.js");
const directory = mkdtempSync(join(tmpdir(), "xvelte-cli-"));

function run(...args: string[]) {
	return Bun.spawnSync([process.execPath, cli, ...args], { cwd: directory, stdout: "pipe", stderr: "pipe" });
}

try {
	const locales = readFileSync(join(installed, "dist/src/localization/en.json"), "utf8");
	const icons = readFileSync(join(installed, "dist/src/icons.js"), "utf8");
	assert.equal(run("generate-locales").exitCode, 0);
	assert.equal(readFileSync(join(directory, "xvelte-locales.json"), "utf8"), locales);
	assert.equal(run("generate-icons").exitCode, 0);
	assert.equal(readFileSync(join(directory, "icons.ts"), "utf8"), icons);
	assert.equal(run("generate-locales", "--output", "messages/xvelte/en.json").exitCode, 0);
	assert.equal(readFileSync(join(directory, "messages/xvelte/en.json"), "utf8"), locales);
	assert.equal(run("generate-icons", "--output", "src/lib/icons.ts").exitCode, 0);
	assert.equal(readFileSync(join(directory, "src/lib/icons.ts"), "utf8"), icons);
	for (const [command, filename, content] of [
		["generate-locales", "xvelte-locales.json", locales],
		["generate-icons", "icons.ts", icons]
	]) {
		const file = join(directory, filename);
		writeFileSync(file, "Application customizations");
		assert.notEqual(run(command).exitCode, 0);
		assert.equal(readFileSync(file, "utf8"), "Application customizations");
		assert.equal(run(command, "--force").exitCode, 0);
		assert.equal(readFileSync(file, "utf8"), content);
	}
	assert.notEqual(run("generate-locales", "--output").exitCode, 0);
	assert.notEqual(run("generate-icons", "--unknown").exitCode, 0);
	console.log("Installed CLI generates both complete catalogs and preserves existing customizations.");
} finally {
	rmSync(directory, { recursive: true, force: true });
}
