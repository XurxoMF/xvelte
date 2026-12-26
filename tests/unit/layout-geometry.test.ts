import { describe, expect, it } from "vitest";
import { getGridPositions, getKeyboardValue, quantize } from "../../src/lib/components/point-picker/point-picker-utils.js";

describe("Point Picker geometry", () => {
	it("measures steps from the minimum and mirrors interior grid lines", () => {
		expect(quantize(0, -5, 3)).toBe(1);
		expect(quantize(0, -5, 0)).toBe(0);
		expect(getGridPositions(10, 30, 5, false)).toEqual([25, 50, 75]);
		expect(getGridPositions(10, 30, 5, true)).toEqual([75, 50, 25]);
		expect(getGridPositions(10, 30, 20, false)).toEqual([]);
		expect(getGridPositions(10, 10, 5, false)).toEqual([]);
		expect(getGridPositions(0, Infinity, 10, false)).toEqual([]);
	});

	it("applies arrow and page navigation in the visual direction of reversed axes", () => {
		const bounds = { minX: -100, maxX: 100, minY: 0, maxY: 200, stepX: 2, stepY: 5, origin: "bottom-right" } as const;
		const value = { x: 10, y: 50 };
		expect(getKeyboardValue("ArrowLeft", value, bounds)).toEqual({ x: 12, y: 50 });
		expect(getKeyboardValue("ArrowUp", value, bounds)).toEqual({ x: 10, y: 55 });
		expect(getKeyboardValue("PageDown", value, bounds)).toEqual({ x: 10, y: 0 });
		expect(getKeyboardValue("PageUp", value, bounds, true)).toEqual({ x: 30, y: 50 });
		expect(getKeyboardValue("PageDown", value, bounds, true)).toEqual({ x: -10, y: 50 });
		expect(getKeyboardValue("Home", value, bounds)).toEqual({ x: -100, y: 0 });
		expect(getKeyboardValue("Tab", value, bounds)).toBeUndefined();
	});
});
