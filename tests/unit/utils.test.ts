import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanForPath, cn, formatTime, sleep, someInSet } from "../../src/lib/utils.js";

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
