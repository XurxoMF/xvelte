import { readFileSync, writeFileSync } from "node:fs";

const messages: Record<string, unknown> = JSON.parse(readFileSync("src/lib/localization/en.json", "utf8"));
const output: string[] = ["// Generated from en.json by scripts/generate-messages.ts.", ""];

for (const [id, value] of Object.entries(messages)) {
	if (id === "$schema") continue;
	if (!/^xvelte_[a-z0-9_]+$/.test(id) || typeof value !== "string") throw new Error(`Unsupported message: ${id}`);
	const params = [...new Set([...value.matchAll(/\{(\w+)\}/g)].map((match) => match[1]))];
	if (params.length === 0) {
		output.push(`export function ${id}() {\n\treturn ${JSON.stringify(value)};\n}`, "");
		continue;
	}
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
writeFileSync("src/lib/localization/messages.ts", output.join("\n"));
