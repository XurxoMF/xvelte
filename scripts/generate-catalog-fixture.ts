/** Generates the consumer route that imports every component namespace through the installed package. */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Each component directory with an index.ts supplies a public slug. Sort them for stable output in CI.
const manifest = JSON.parse(readFileSync("package.json", "utf8"));
const slugs = [...new Bun.Glob("*/index.ts").scanSync("src/lib/components")].map((path) => dirname(path)).sort();

// Emit static imports for Vite to resolve and use their runtime exports to populate the route.
const imports = slugs.map((slug, index) => `import * as C${index} from "${manifest.name}/components/${slug}";`).join("\n\t");
const items = slugs.map((slug, index) => `{ name: ${JSON.stringify(slug)}, exports: Object.keys(C${index}).length }`).join(",\n\t\t");

// Write the generated Svelte route that CI checks against the committed copy.
mkdirSync("fixtures/consumer/src/routes/catalog", { recursive: true });
writeFileSync(
	"fixtures/consumer/src/routes/catalog/+page.svelte",
	`<script lang="ts">\n\t${imports}\n\tconst catalog = [\n\t\t${items}\n\t];\n</script>\n\n<h1>Package catalog</h1>\n<ul>\n\t{#each catalog as entry (entry.name)}\n\t\t<li>{entry.name}: {entry.exports} runtime exports</li>\n\t{/each}\n</ul>\n`
);
