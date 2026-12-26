import { describe, expect, it } from "vitest";
import { isValidIPv4, safeParseIPv4 } from "../../src/lib/components/input-ipv4/input-ipv4-utils.js";
import { isHexDigit, isValidIPv6, safeParseIPv6 } from "../../src/lib/components/input-ipv6/input-ipv6-utils.js";

describe("IPv4 input", () => {
	it.each(["0.0.0.0", "255.255.255.255", "192_168 001.255"])("accepts %s", (value) => {
		expect(isValidIPv4(value)).toBe(true);
	});

	it.each(["", "1.2.3", "1.2.3.4.5", "1.2..4", "256.0.0.1", "1.2.-1.4", "1.2.foo.4"])("rejects %j", (value) => {
		expect(isValidIPv4(value)).toBe(false);
	});

	it("normalizes the separators and preserves empty or invalid positions during editing", () => {
		expect(safeParseIPv4(" 192_168 001.255 ")).toEqual(["192", "168", "1", "255"]);
		expect(safeParseIPv4("10..256")).toEqual(["10", null, null, null]);
		expect(safeParseIPv4(undefined)).toBeUndefined();
	});
});

describe("IPv6 input", () => {
	it.each([
		["::", ["0", "0", "0", "0", "0", "0", "0", "0"]],
		["2001:DB8::1", ["2001", "db8", "0", "0", "0", "0", "0", "1"]],
		["::FFFF:192.0.2.128", ["0", "0", "0", "0", "0", "ffff", "c000", "280"]],
		["2001_DB8 0:0001:2:3:4:FFFF", ["2001", "db8", "0", "0001", "2", "3", "4", "ffff"]]
	])("accepts and normalizes %s", (value, segments) => {
		expect(isValidIPv6(value)).toBe(true);
		expect(safeParseIPv6(value)).toEqual(segments);
	});

	it.each(["", "2001:db8", "2001::db8::1", "1:2:3:4:5:6:7:8::", "12345::1", "abcd::g", "::ffff:192.0.2.256", "192.0.2.128"])(
		"rejects %j",
		(value) => {
			expect(isValidIPv6(value)).toBe(false);
		}
	);

	it("keeps the usable hextets and leaves invalid or missing positions empty during editing", () => {
		expect(safeParseIPv6("2001_DB8 g:AB")).toEqual(["2001", "db8", null, "ab", null, null, null, null]);
		expect(safeParseIPv6(undefined)).toBeUndefined();
		expect(isHexDigit("F")).toBe(true);
		expect(isHexDigit("ff")).toBe(false);
		expect(isHexDigit("g")).toBe(false);
	});
});
