/** Exercises catalog generation through the CLI installed from the consumer tarball. */
import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

// A temporary working directory stands in for a consumer app and contains all generated files.
const installed = resolve("fixtures/consumer/node_modules/@xurxomf/xvelte");
const cli = join(installed, "bin/xvelte.js");
const directory = mkdtempSync(join(tmpdir(), "xvelte-cli-"));

function run(...args: string[]) {
	return Bun.spawnSync([process.execPath, cli, ...args], { cwd: directory, stdout: "pipe", stderr: "pipe" });
}

try {
	// Use the installed catalogs as the expected contents for the default output paths.
	const locales = readFileSync(join(installed, "dist/src/localization/en.json"), "utf8");
	const icons = readFileSync(join(installed, "dist/src/icons.js"), "utf8");
	assert.equal(run("generate-locales").exitCode, 0);
	assert.equal(readFileSync(join(directory, "xvelte-locales.json"), "utf8"), locales);
	assert.equal(run("generate-icons").exitCode, 0);
	assert.equal(readFileSync(join(directory, "icons.ts"), "utf8"), icons);

	// A custom output path can include parent directories that the CLI has to create.
	assert.equal(run("generate-locales", "--output", "messages/xvelte/en.json").exitCode, 0);
	assert.equal(readFileSync(join(directory, "messages/xvelte/en.json"), "utf8"), locales);
	assert.equal(run("generate-icons", "--output", "src/lib/icons.ts").exitCode, 0);
	assert.equal(readFileSync(join(directory, "src/lib/icons.ts"), "utf8"), icons);

	// Existing edits survive the default command. --force restores the packaged catalog.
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

	// Both a missing option value and an unknown option should fail.
	assert.notEqual(run("generate-locales", "--output").exitCode, 0);
	assert.notEqual(run("generate-icons", "--unknown").exitCode, 0);

	// Link the packed installation into the temporary app and verify its generated skill references.
	const packageParent = join(directory, "node_modules", "@xurxomf");
	const agentsSkill = join(directory, ".agents", "skills", "xvelte", "SKILL.md");
	const claudeSkill = join(directory, ".claude", "skills", "xvelte", "SKILL.md");
	const expectedLink = "../../../node_modules/@xurxomf/xvelte/skills/xvelte/SKILL.md";
	assert.notEqual(run("skill", "install").exitCode, 0);
	mkdirSync(packageParent, { recursive: true });
	symlinkSync(installed, join(packageParent, "xvelte"), "junction");

	assert.equal(run("skill", "install", "codex").exitCode, 0);
	const reference = readFileSync(agentsSkill, "utf8");
	assert(reference.includes(`(${expectedLink})`));
	assert(!existsSync(claudeSkill));

	writeFileSync(agentsSkill, "# Existing custom skill\n");
	assert.notEqual(run("skill", "install", "both").exitCode, 0);
	assert.equal(readFileSync(agentsSkill, "utf8"), "# Existing custom skill\n");
	assert.equal(readFileSync(claudeSkill, "utf8"), reference);
	assert.notEqual(run("skill", "install", "unknown").exitCode, 0);

	console.log("Installed CLI generates catalogs and skill references and preserves custom files.");
} finally {
	// Remove the generated outputs even when an assertion fails.
	rmSync(directory, { recursive: true, force: true });
}
