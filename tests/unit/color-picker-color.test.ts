import { describe, expect, it } from "vitest";
import { formatOutput, parseColor } from "../../src/lib/components/color-picker/color-picker-color.js";
import type { ColorFormat } from "../../src/lib/components/color-picker/index.js";

describe("color syntax", () => {
	it.each([
		[" #0F08 ", "#00FF0088"],
		["#F00", "#FF0000"],
		["#11223300", "#11223300"],
		["RGB(0% 100% 0% / 50%)", "#00FF0080"],
		["rgba(256, -2, 0, 0.25)", "#FF000040"],
		["hsl(0.5turn 100% 50% / 25%)", "#00FFFF40"],
		["hsl(-120deg 100% 50%)", "#0000FF"],
		["hsl(200grad 100% 50%)", "#00FFFF"],
		["hsl(0rad 100% 50%)", "#FF0000"],
		["hsl(120deg 100% 0%)", "#000000"],
		["oklch(0% 0 none / 30%)", "#0000004D"],
		["rgb(none none 100% / 125%)", "#0000FF"]
	])("converts %s to %s", (source, expected) => {
		const parsed = parseColor(source);
		expect(parsed).not.toBeNull();
		expect(formatOutput(parsed!.h, parsed!.s, parsed!.v, parsed!.a, "hex")).toBe(expected);
	});

	it.each(["#12", "#00X", "rgb(0, 0)", "rgb(0, 0, 0 / 1)", "rgb(0 0 0 / 1 / 1)", "hsl(nope 100% 50%)", "oklch(1, 0, 0)", "oklch(0.5 0 nope)"])(
		"rejects incomplete or invalid syntax %s",
		(source) => {
			expect(parseColor(source)).toBeNull();
		}
	);

	it.each<ColorFormat>(["rgb", "hsl", "oklch"])("round-trips an in-gamut color and its alpha through %s", (format) => {
		const canonical = parseColor("#33996680")!;
		const formatted = formatOutput(canonical.h, canonical.s, canonical.v, canonical.a, format);
		const reparsed = parseColor(formatted);

		expect(reparsed).not.toBeNull();
		expect(reparsed!.h).toBeCloseTo(canonical.h, 0);
		expect(reparsed!.s).toBeCloseTo(canonical.s, 0);
		expect(reparsed!.v).toBeCloseTo(canonical.v, 0);
		expect(reparsed!.a).toBeCloseTo(canonical.a, 2);
	});
});
