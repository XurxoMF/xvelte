import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanForPath, cn, formatTime, padCenter, padSides, sleep, someInSet } from "../../src/lib/utils.js";

afterEach(() => {
	vi.useRealTimers();
});

describe("shared utilities", () => {
	it("resolves conflicting Tailwind classes while keeping conditional classes", () => {
		expect(cn("px-2", ["rounded", false], { "px-4": true, hidden: false })).toBe("rounded px-4");
	});

	it("normalizes whitespace and reserved characters in path segments", () => {
		expect(cleanForPath('  report: "spring/summer"  ')).toBe("report-spring-summer");
	});

	it("formats milliseconds in the requested unit", () => {
		expect(formatTime(90_000, { to: "minutes", decimals: 2 })).toBe("1.50");
	});

	it("pads on either side or between strings and leaves overlong content intact", () => {
		expect(padSides("x", 3)).toBe("x  ");
		expect(padSides("7", 3, { padChar: "0", position: "left" })).toBe("007");
		expect(padSides("wide", 2)).toBe("wide");
		expect(padCenter("a", "z", 5, { padChar: "." })).toBe("a...z");
		expect(padCenter("long", "end", 2)).toBe("longend");
	});

	it("formats default seconds, fractional hours and fractional days", () => {
		expect(formatTime(1_500)).toBe("2");
		expect(formatTime(1_500, { to: "seconds", decimals: 1 })).toBe("1.5");
		expect(formatTime(5_400_000, { to: "hours", decimals: 1 })).toBe("1.5");
		expect(formatTime(129_600_000, { to: "days", decimals: 1 })).toBe("1.5");
	});

	it("returns an empty path for reserved characters and handles an empty set", () => {
		expect(cleanForPath(" ?* / ")).toBe("");
		const predicate = vi.fn();
		expect(someInSet(new Set<number>(), predicate)).toBe(false);
		expect(predicate).not.toHaveBeenCalled();
	});

	it("stops checking a set as soon as its predicate matches", () => {
		const predicate = vi.fn((value: number) => value === 2);

		expect(someInSet(new Set([1, 2, 3]), predicate)).toBe(true);
		expect(predicate.mock.calls).toEqual([[1], [2]]);
	});

	it("waits for the requested delay", async () => {
		vi.useFakeTimers();
		const complete = vi.fn();
		const pending = sleep(250).then(complete);

		await vi.advanceTimersByTimeAsync(249);
		expect(complete).not.toHaveBeenCalled();

		await vi.advanceTimersByTimeAsync(1);
		await pending;
		expect(complete).toHaveBeenCalledOnce();
	});
});
