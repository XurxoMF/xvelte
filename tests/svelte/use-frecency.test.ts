import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { UseFrecency } from "../../src/lib/hooks/use-frecency.svelte.js";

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
