import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { UseFrecency, type FrecencyMap } from "../../src/lib/hooks/use-frecency.svelte.js";

const day = 86_400_000;
const now = Date.UTC(2026, 0, 10);
const key = "test-frecency";

beforeEach(() => {
	vi.useFakeTimers();
	vi.setSystemTime(now);
	localStorage.removeItem(key);
});

afterEach(() => {
	localStorage.removeItem(key);
	sessionStorage.removeItem(key);
	vi.restoreAllMocks();
	vi.useRealTimers();
});

it("decays the score with age, breaks ties by recency and limits the results", () => {
	const frecency = new UseFrecency(
		key,
		{
			stale: { uses: 6, lastUsage: now - 3 * day },
			yesterday: { uses: 4, lastUsage: now - day },
			today: { uses: 2, lastUsage: now }
		},
		{ maxItems: 2, syncTabs: false }
	);

	expect(frecency.items).toEqual(["today", "yesterday"]);
});

it("increments uses, refreshes the timestamp and restores the data in a new instance", () => {
	const frecency = new UseFrecency(key, {}, { syncTabs: false });
	const { use } = frecency;
	use("first");
	vi.setSystemTime(now + day);
	use("second");
	use("first");

	expect(JSON.parse(localStorage.getItem(key) ?? "{}")).toEqual({
		first: { uses: 2, lastUsage: now + day },
		second: { uses: 1, lastUsage: now + day }
	});
	expect(new UseFrecency(key, {}, { syncTabs: false }).items).toEqual(["first", "second"]);
});

it("clears the persisted data so new instances no longer rank old entries", () => {
	const frecency = new UseFrecency(key, {}, { syncTabs: false });
	frecency.use("first");

	frecency.clear();

	expect(frecency.items).toEqual([]);
	expect(new UseFrecency(key, {}, { syncTabs: false }).items).toEqual([]);
});

it.each([0, -1])("hides ranked results with a limit of %d while retaining the usage data", (maxItems) => {
	const frecency = new UseFrecency(key, {}, { maxItems, syncTabs: false });
	frecency.use("first");

	expect(frecency.items).toEqual([]);
	expect(new UseFrecency(key, {}, { syncTabs: false }).items).toEqual(["first"]);
});

it("keeps session usage isolated from local usage with the same storage key", () => {
	const local = new UseFrecency(key, {}, { syncTabs: false });
	const session = new UseFrecency(key, {}, { storage: "session" });
	local.use("local-choice");
	session.use("session-choice");

	expect(new UseFrecency(key, {}, { storage: "session" }).items).toEqual(["session-choice"]);
	expect(new UseFrecency(key, {}, { syncTabs: false }).items).toEqual(["local-choice"]);
	session.clear();
	expect(new UseFrecency(key, {}, { storage: "session" }).items).toEqual([]);
	expect(local.items).toEqual(["local-choice"]);
});

it("can record and clear in-memory usage without overwriting existing persisted data", () => {
	const saved = JSON.stringify({ saved: { uses: 3, lastUsage: now } });
	localStorage.setItem(key, saved);
	const frecency = new UseFrecency(key, {}, { connected: false });

	frecency.use("temporary");
	expect(frecency.items).toEqual(["saved", "temporary"]);
	frecency.clear();
	expect(frecency.items).toEqual([]);
	expect(localStorage.getItem(key)).toBe(saved);
});

it("treats a timestamp ahead of the current clock as recent without inflating its score", () => {
	const frecency = new UseFrecency(key, { future: { uses: 1, lastUsage: now + day }, frequent: { uses: 2, lastUsage: now } }, { syncTabs: false });

	expect(frecency.items).toEqual(["frequent", "future"]);
});

it.each(['{"secret":"unfinished', "", "null", "[]", '{"broken":null}', '{"broken":{"uses":1}}'])(
	"falls back to the initial ranking for invalid stored data %j and warns once",
	(stored) => {
		const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
		const error = vi.spyOn(console, "error").mockImplementation(() => {});
		localStorage.setItem(key, stored);
		const frecency = new UseFrecency(key, { initial: { uses: 2, lastUsage: now } });

		expect(frecency.items).toEqual(["initial"]);
		expect(frecency.items).toEqual(["initial"]);
		expect(localStorage.getItem(key)).toBe(stored);
		expect(warn).toHaveBeenCalledExactlyOnceWith(`[xvelte/use-frecency] Invalid saved data for "${key}". Using initial values.`);
		expect(error).not.toHaveBeenCalled();
	}
);

it("repairs malformed data on use and warns again if it is corrupted after a successful read", () => {
	const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
	const initial = { home: { uses: 2, lastUsage: now - day } };
	localStorage.setItem(key, "{bad");
	const frecency = new UseFrecency(key, initial);

	frecency.use("home");
	expect(JSON.parse(localStorage.getItem(key) ?? "{}")).toEqual({ home: { uses: 3, lastUsage: now } });
	expect(initial).toEqual({ home: { uses: 2, lastUsage: now - day } });
	expect(frecency.items).toEqual(["home"]);
	expect(new UseFrecency(key).items).toEqual(["home"]);
	expect(warn).toHaveBeenCalledOnce();

	localStorage.setItem(key, "{bad again");
	expect(frecency.items).toEqual(["home"]);
	expect(warn).toHaveBeenCalledTimes(2);
	frecency.clear();
	expect(frecency.items).toEqual([]);
	expect(warn).toHaveBeenCalledTimes(2);
});

it("keeps a failed repair visible and can retry when storage becomes writable", () => {
	const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
	const error = vi.spyOn(console, "error").mockImplementation(() => {});
	localStorage.setItem(key, "{bad");
	const frecency = new UseFrecency(key, { initial: { uses: 2, lastUsage: now } });
	const failure = new DOMException("Storage full", "QuotaExceededError");
	const write = vi.spyOn(Storage.prototype, "setItem").mockImplementationOnce(() => {
		throw failure;
	});

	frecency.use("new");
	expect(localStorage.getItem(key)).toBe("{bad");
	expect(frecency.items).toEqual(["initial"]);
	expect(warn).toHaveBeenCalledOnce();
	expect(error).toHaveBeenCalledExactlyOnceWith(expect.stringContaining(key), failure);

	write.mockRestore();
	frecency.use("new");
	expect(frecency.items).toEqual(["initial", "new"]);
	expect(new UseFrecency(key).items).toEqual(["initial", "new"]);
	expect(warn).toHaveBeenCalledOnce();
});

it("recovers from custom decoding failures and writes in the consumer's format", () => {
	const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
	const error = vi.spyOn(console, "error").mockImplementation(() => {});
	const serializer = {
		prefix: "history:",
		serialize(value: FrecencyMap) {
			return this.prefix + JSON.stringify(value);
		},
		deserialize(stored: string) {
			return stored.startsWith(this.prefix) ? JSON.parse(stored.slice(this.prefix.length)) : undefined;
		}
	};
	sessionStorage.setItem(key, "old format");
	const frecency = new UseFrecency(key, {}, { storage: "session", serializer });
	expect(frecency.items).toEqual([]);
	sessionStorage.setItem(key, "history:{bad");
	expect(frecency.items).toEqual([]);
	expect(warn).toHaveBeenCalledOnce();
	expect(error).not.toHaveBeenCalled();

	frecency.use("new");
	expect(sessionStorage.getItem(key)).toBe(`history:{"new":{"uses":1,"lastUsage":${now}}}`);
	expect(new UseFrecency(key, {}, { storage: "session", serializer }).items).toEqual(["new"]);
});

it("records usage in memory when there is no browser window", () => {
	const initial = { initial: { uses: 1, lastUsage: now } };
	const frecency = new UseFrecency(key, initial, { window: undefined });
	frecency.use("new");

	expect(frecency.items).toEqual(["initial", "new"]);
	expect(Object.keys(initial)).toEqual(["initial"]);
	expect(localStorage.getItem(key)).toBeNull();
});
