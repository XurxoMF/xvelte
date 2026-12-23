#!/usr/bin/env node
import { mkdirSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

function help() {
	console.log(`Usage: xvelte <command>

  generate-locales [--output <path>] [--force]
  generate-icons [--output <path>] [--force]
  skill install [codex|claude|both]
`);
}

/** Copies the installed package's catalog without overwriting application customizations by default. */
function generate(args, source, defaultOutput) {
	let output = defaultOutput;
	let force = false;
	for (let index = 0; index < args.length; index++) {
		const arg = args[index];
		if (arg === "--force") force = true;
		else if (arg === "--output") {
			const path = args[++index];
			if (!path || path.startsWith("--")) throw new Error("--output requires a file path.");
			output = path;
		} else throw new Error(`Unknown option: ${arg}`);
	}
	const target = resolve(process.cwd(), output);
	const content = readFileSync(new URL(source, import.meta.url), "utf8");
	mkdirSync(dirname(target), { recursive: true });
	try {
		writeFileSync(target, content, { flag: force ? "w" : "wx" });
	} catch (error) {
		if (error.code === "EEXIST")
			throw new Error(`File already exists: ${target}. Use --output to choose another file or --force to replace it.`, { cause: error });
		throw error;
	}
	console.log(`Generated ${target}`);
}

function installSkill(agent = "both") {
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
}

const [command, ...args] = process.argv.slice(2);
try {
	if (!command || command === "--help" || command === "-h" || args.includes("--help")) help();
	else if (command === "generate-locales") generate(args, "../dist/src/localization/en.json", "xvelte-locales.json");
	else if (command === "generate-icons") generate(args, "../dist/src/icons.js", "icons.ts");
	else if (command === "skill" && args[0] === "install" && args.length <= 2) installSkill(args[1]);
	else {
		help();
		process.exitCode = 1;
	}
} catch (error) {
	console.error(error instanceof Error ? error.message : String(error));
	process.exitCode = 1;
}
