import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const manifest = JSON.parse(readFileSync("package.json", "utf8"));
const entries = Object.keys(manifest.exports)
	.filter((key) => key.startsWith("./components/"))
	.sort();
const imports = entries.map((key, index) => `import * as C${index} from "${manifest.name}/${key.slice(2)}";`).join("\n\t");
const items = entries.map((key, index) => `{name: ${JSON.stringify(key.slice(13))}, exports: Object.keys(C${index}).length}`).join(",\n\t\t");
mkdirSync("fixtures/consumer/src/routes/catalog", { recursive: true });
writeFileSync(
	"fixtures/consumer/src/routes/catalog/+page.svelte",
	`<script lang="ts">\n\t${imports}\n\tconst catalog = [\n\t\t${items}\n\t];\n</script>\n\n<h1>Package catalog</h1>\n<ul>\n\t{#each catalog as entry (entry.name)}\n\t\t<li>{entry.name}: {entry.exports} runtime exports</li>\n\t{/each}\n</ul>\n`
);
