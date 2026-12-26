import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { useRamp } from "../../src/lib/hooks/use-ramp.svelte.js";

beforeEach(() => {
	vi.useFakeTimers();
	vi.setSystemTime(0);
});

afterEach(() => {
	vi.useRealTimers();
});

it("waits for the initial delay and accelerates at subsequent increments", () => {
	const times: number[] = [];
	const ramp = useRamp({
		increment: () => times.push(Date.now()),
		canRamp: () => true,
		startDelay: 50,
		maxFrequency: 100,
		minFrequency: 20,
		rampUpTime: 200
	});

	ramp.start();
	vi.advanceTimersByTime(49);
	expect(ramp.active).toBe(true);
	expect(ramp.ramping).toBe(false);
	expect(times).toEqual([]);

	vi.advanceTimersByTime(161);
	expect(ramp.ramping).toBe(true);
	expect(times).toEqual([50, 150, 210]);
	ramp.reset();
});

it("restarts the initial delay and cancels pending repeats when reset", () => {
	const increment = vi.fn();
	const ramp = useRamp({ increment, canRamp: () => true, startDelay: 50 });

	ramp.start();
	vi.advanceTimersByTime(25);
	ramp.start();
	vi.advanceTimersByTime(49);
	expect(increment).not.toHaveBeenCalled();

	vi.advanceTimersByTime(1);
	expect(increment).toHaveBeenCalledOnce();
	ramp.reset();
	vi.advanceTimersByTime(1_000);
	expect(increment).toHaveBeenCalledOnce();
	expect(ramp.active).toBe(false);
	expect(ramp.ramping).toBe(false);
});

it("stops rescheduling when the continuation condition becomes false", () => {
	const increment = vi.fn();
	const canRamp = vi.fn().mockReturnValueOnce(true).mockReturnValue(false);
	const ramp = useRamp({ increment, canRamp, startDelay: 10, maxFrequency: 20, minFrequency: 20 });

	ramp.start();
	vi.advanceTimersByTime(100);

	expect(increment).toHaveBeenCalledOnce();
	expect(canRamp).toHaveBeenCalledTimes(2);
	expect(ramp.active).toBe(false);
	expect(vi.getTimerCount()).toBe(0);
});

it("starts immediately with the faster interval when there is no ramp-up window", () => {
	const times: number[] = [];
	const ramp = useRamp({
		increment: () => times.push(Date.now()),
		canRamp: () => true,
		startDelay: -10,
		maxFrequency: 20,
		minFrequency: 100,
		rampUpTime: 0
	});

	ramp.start();
	vi.advanceTimersByTime(40);
	expect(times).toEqual([0, 20, 40]);
	ramp.reset();
});
