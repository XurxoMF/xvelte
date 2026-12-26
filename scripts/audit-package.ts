/** Checks dependencies, built export targets and public references before the tarball is tested. */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

// Consumers get production dependencies and peers, so imports from src/lib must be covered by those declarations.
const manifest = JSON.parse(readFileSync("package.json", "utf8"));
const declared = new Set([...Object.keys(manifest.dependencies), ...Object.keys(manifest.peerDependencies)]);

// Walk the library recursively because components can import dependencies from any source file.
function files(dir: string): string[] {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() ? files(join(dir, entry.name)) : [join(dir, entry.name)]));
}

// Collect each undeclared package with every source file that references it for a single audit report.
const missing = new Map<string, Set<string>>();
for (const file of files("src/lib").filter((file) => /\.(ts|svelte)$/.test(file))) {
	const text = readFileSync(file, "utf8");
	for (const match of text.matchAll(/(?:\bfrom\s+|\bimport\s*\(\s*|\bimport\s+)["']([^"']+)["']/g)) {
		const specifier = match[1];
		// Relative files, Node built-ins and the virtual icon module resolve without a package dependency.
		if (specifier.startsWith(".") || specifier.startsWith("node:") || specifier === "xvelte:icons") continue;
		// Keep the scope and name of scoped packages while dropping any imported subpath.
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

// Count all missing targets and references so one run reports every issue.
let invalidExports = 0;
function verifyFile(path: string, message: string) {
	if (!existsSync(path)) {
		console.log(message);
		invalidExports++;
	}
}

// Expand these export patterns from source entries so the audit can catch files missing from the build.
const publicEntrySuffixes = new Map([
	["./attachments/*", ".ts"],
	["./components/*", "/index.ts"],
	["./hooks/*", ".svelte.ts"]
]);

for (const [key, value] of Object.entries<string | Record<string, string> | null>(manifest.exports)) {
	// Null targets mark private subpaths. Conditional exports can have separate runtime and type targets.
	if (value === null) continue;
	const paths = typeof value === "string" ? [value] : Object.values(value);
	const suffix = publicEntrySuffixes.get(key);
	if (suffix) {
		const section = key.slice(2, -2);
		// Each source entry must have all the targets declared for its namespace and a matching skill reference.
		for (const source of new Bun.Glob(`*${suffix}`).scanSync(`src/lib/${section}`)) {
			if (source.endsWith(".d.ts")) continue;
			const slug = source.slice(0, -suffix.length);
			const entry = `./${section}/${slug}`;
			for (const pattern of paths) {
				const path = pattern.replace("*", slug);
				verifyFile(path, `Missing export ${entry}: ${path}`);
			}
			const reference = section === "components" ? `${slug}/${slug}.md` : `${slug}.md`;
			verifyFile(`skills/xvelte/references/${section}/${reference}`, `Missing reference for ${entry}`);
		}
		continue;
	}

	// Check the literal targets. The other patterns expose whole asset or reference directories.
	for (const path of paths) {
		if (!path.includes("*")) verifyFile(path, `Missing export ${key}: ${path}`);
	}
}

// Return a failing status after both checks have reported their findings.
if (missing.size || invalidExports) process.exitCode = 1;
else console.log("Runtime dependencies, package exports and component references verified.");
