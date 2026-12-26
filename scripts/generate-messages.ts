/** Generates the library's English fallback functions from the same JSON catalog exported to consumers. */
import { readFileSync, writeFileSync } from "node:fs";

const messages: Record<string, unknown> = JSON.parse(readFileSync("src/lib/localization/en.json", "utf8"));
const output: string[] = ["// Generated from en.json by scripts/generate-messages.ts.", ""];

for (const [id, value] of Object.entries(messages)) {
	// The catalog schema is metadata. Message IDs become TypeScript function names and must use the library prefix.
	if (id === "$schema") continue;
	if (!/^xvelte_[a-z0-9_]+$/.test(id) || typeof value !== "string") throw new Error(`Unsupported message: ${id}`);

	// Collect each placeholder once so a parameter can be reused within the same message.
	const params = [...new Set([...value.matchAll(/\{(\w+)\}/g)].map((match) => match[1]))];
	if (params.length === 0) {
		output.push(`export function ${id}() {\n\treturn ${JSON.stringify(value)};\n}`, "");
		continue;
	}

	// Escape literal text as JS strings and turn placeholders into stringified parameter reads.
	const parts = value
		.split(/(\{\w+\})/)
		.filter(Boolean)
		.map((part) => {
			const match = /^\{(\w+)\}$/.exec(part);
			return match ? `String(params.${match[1]})` : JSON.stringify(part);
		});
	output.push(
		`export function ${id}(params: { ${params.map((name) => `${name}: string | number`).join("; ")} }) {\n\treturn ${parts.join(" + ")};\n}`,
		""
	);
}

// Write the complete module once every catalog entry has been processed.
writeFileSync("src/lib/localization/messages.ts", output.join("\n"));
