import { tick } from "svelte";
import { expect, it, onTestFinished, vi } from "vitest";
import { useHighlightedCode } from "../../src/lib/hooks/use-highlighted-code.svelte.js";
import type { HighlightedLine } from "../../src/lib/hooks/use-highlighted-code.svelte.js";

function highlight(source: string, language: string) {
	const input = $state({ source, language });
	let result!: ReturnType<typeof useHighlightedCode>;
	const stop = $effect.root(() => {
		result = useHighlightedCode(
			() => input.source,
			() => input.language
		);
	});
	onTestFinished(stop);
	return { input, result };
}

function lineText(line: HighlightedLine) {
	return typeof line === "string" ? line : line.map((token) => token.content).join("");
}

it("keeps source readable while the grammar loads, then tokenizes a normalized language alias", async () => {
	const source = "const answer: number = 42;";
	const { result } = highlight(source, " Ts ");

	expect(result.current).toEqual([source]);
	await vi.waitFor(() => expect(result.current[0]).toEqual(expect.any(Array)));

	const [line] = result.current;
	expect(lineText(line)).toBe(source);
	expect(line).toEqual(
		expect.arrayContaining([
			expect.objectContaining({
				content: "const",
				style: expect.stringMatching(/--shiki-light:.*--shiki-dark:/)
			})
		])
	);
});

it.each(["", "plaintext", "text", "txt", "plain", "not-a-shiki-language"])("keeps %j as plain text with blank lines preserved", async (language) => {
	const { input, result } = highlight("one\n\ntwo\n", language);
	await tick();

	expect(result.current).toEqual(["one", "", "two"]);
	input.source = "";
	expect(result.current).toEqual([""]);
});

it("switches from highlighted source to plain text and loads a different grammar on demand", async () => {
	const { input, result } = highlight("const ready = true;", "javascript");
	await vi.waitFor(() => expect(result.current[0]).toEqual(expect.any(Array)));

	input.language = "not-a-shiki-language";
	expect(result.current).toEqual(["const ready = true;"]);
	input.source = "def greet():\n    return 'hello'";
	expect(result.current).toEqual(["def greet():", "    return 'hello'"]);

	input.language = "python";
	await vi.waitFor(() => expect(result.current[0]).toEqual(expect.any(Array)));
	expect(result.current.map(lineText)).toEqual(["def greet():", "    return 'hello'"]);
});

it("retains completed tokens during streaming and keeps multiline grammar state consistent", async () => {
	const { input, result } = highlight("/* opening comment\ncontinuation", "javascript");
	await vi.waitFor(() => expect(result.current[0]).toEqual(expect.any(Array)));
	const firstLine = result.current[0];

	input.source = "/* opening comment\ncontinuation */\nconst ready = true;";
	const fresh = highlight(input.source, "javascript");
	await vi.waitFor(() => expect(fresh.result.current[0]).toEqual(expect.any(Array)));

	expect(result.current[0]).toBe(firstLine);
	expect(result.current.map(lineText)).toEqual(["/* opening comment", "continuation */", "const ready = true;"]);
	expect(result.current).toEqual(fresh.result.current);

	input.source = "let replacement = 3;";
	expect(result.current.map(lineText)).toEqual(["let replacement = 3;"]);
	expect(result.current[0]).not.toBe(firstLine);
});

it("turns ANSI color sequences into styled tokens while keeping independent line text", async () => {
	const { result } = highlight("\u001b[31mred\u001b[0m\nplain", "ansi");
	await vi.waitFor(() => expect(result.current[0]).toEqual(expect.any(Array)));

	expect(result.current.map(lineText)).toEqual(["red", "plain"]);
	expect(result.current[0]).toEqual(
		expect.arrayContaining([expect.objectContaining({ content: "red", style: expect.stringContaining("--shiki-") })])
	);
});
