import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const manifest = JSON.parse(readFileSync("package.json", "utf8"));
const declared = new Set([...Object.keys(manifest.dependencies), ...Object.keys(manifest.peerDependencies)]);
function files(dir: string): string[] {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() ? files(join(dir, entry.name)) : [join(dir, entry.name)]));
}
const missing = new Map<string, Set<string>>();
for (const file of files("src/lib").filter((file) => /\.(ts|svelte)$/.test(file))) {
	const text = readFileSync(file, "utf8");
	for (const match of text.matchAll(/(?:\bfrom\s+|\bimport\s*\(\s*|\bimport\s+)["']([^"']+)["']/g)) {
		const specifier = match[1];
		if (specifier.startsWith(".") || specifier.startsWith("node:") || specifier === "xvelte:icons") continue;
		const name = specifier
			.split("/")
			.slice(0, specifier.startsWith("@") ? 2 : 1)
			.join("/");
		if (declared.has(name) || declared.has(`@types/${name}`)) continue;
		if (!missing.has(name)) missing.set(name, new Set());
		missing.get(name)!.add(file);
	}
}
for (const [name, paths] of missing) console.log(`${name}: ${[...paths].join(", ")}`);
let invalidExports = 0;
for (const [key, value] of Object.entries(manifest.exports)) {
	const paths = typeof value === "string" ? [value] : Object.values(value as Record<string, string>);
	for (const path of paths) {
		if (path.includes("*") || existsSync(path)) continue;
		console.log(`Missing export ${key}: ${path}`);
		invalidExports++;
	}
	if (key.startsWith("./components/")) {
		const slug = key.slice("./components/".length);
		if (!existsSync(`skills/xvelte/references/components/${slug}/${slug}.md`)) {
			console.log(`Missing reference for ${key}`);
			invalidExports++;
		}
	}
}
if (missing.size || invalidExports) process.exitCode = 1;
else console.log("Runtime dependencies, package exports and component references verified.");
