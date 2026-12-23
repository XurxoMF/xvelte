#!/usr/bin/env node
import { mkdirSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const args = process.argv.slice(2);
if (args[0] !== "skill" || args[1] !== "install") {
	console.log("Usage: xvelte skill install [codex|claude|both]");
	process.exit(args.length ? 1 : 0);
}
const agent = args[2] ?? "both";
if (!["codex", "claude", "both"].includes(agent)) throw new Error("Choose codex, claude or both.");
const root = process.cwd();
const packageSkill = resolve(root, "node_modules/@xurxomf/xvelte/skills/xvelte/SKILL.md");
if (!existsSync(packageSkill)) throw new Error("Install @xurxomf/xvelte in the application before activating its skill.");
const marker = "<!-- xvelte-npm-skill-reference -->";
const folders = agent === "both" ? [".agents", ".claude"] : [agent === "codex" ? ".agents" : ".claude"];
for (const folder of folders) {
	const directory = join(root, folder, "skills", "xvelte");
	const target = join(directory, "SKILL.md");
	if (existsSync(target) && !readFileSync(target, "utf8").includes(marker)) {
		console.error(`Existing skill at ${target}; move it out of the way before activating the npm reference.`);
		process.exitCode = 1;
		continue;
	}
	mkdirSync(directory, { recursive: true });
	const link = relative(directory, packageSkill).replaceAll("\\", "/");
	writeFileSync(
		target,
		`---\nname: xvelte\ndescription: Build SvelteKit interfaces with the installed xvelte npm package.\n---\n\n${marker}\n\nRead [the installed xvelte skill](${link}) and follow its instructions. Resolve its references relative to the installed skill directory. It always tracks the installed package version.\n`
	);
	console.log(`Activated xvelte skill at ${target}`);
}
