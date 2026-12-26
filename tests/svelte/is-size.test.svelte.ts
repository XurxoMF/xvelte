import { flushSync } from "svelte";
import { afterEach, expect, it, onTestFinished, vi } from "vitest";
import { Is2xl, IsGreater, IsLg, IsMd, IsSm, IsSmaller, IsXl, IsXs } from "../../src/lib/hooks/is-size.svelte.js";

afterEach(() => {
	vi.restoreAllMocks();
	document.documentElement.style.removeProperty("--breakpoint-sm");
	document.documentElement.style.removeProperty("--breakpoint-md");
});

it.each([
	{ Size: IsXs, min: undefined, max: "sm", query: "(width < 40rem)" },
	{ Size: IsSm, min: "sm", max: "md", query: "(40rem <= width < 48rem)" },
	{ Size: IsMd, min: "md", max: "lg", query: "(48rem <= width < 64rem)" },
	{ Size: IsLg, min: "lg", max: "xl", query: "(64rem <= width < 80rem)" },
	{ Size: IsXl, min: "xl", max: "2xl", query: "(80rem <= width < 96rem)" },
	{ Size: Is2xl, min: "2xl", max: undefined, query: "(width >= 96rem)" }
])("$Size.name uses the documented inclusive lower and exclusive upper bounds", ({ Size, min, max, query }) => {
	const matchMedia = vi.spyOn(window, "matchMedia");
	new Size();

	expect([Size.min, Size.max]).toEqual([min, max]);
	expect(matchMedia).toHaveBeenCalledExactlyOnceWith(query);
});

it("uses the configured CSS breakpoint units and falls back when a token is blank", () => {
	const matchMedia = vi.spyOn(window, "matchMedia");
	document.documentElement.style.setProperty("--breakpoint-sm", " 700px ");
	document.documentElement.style.setProperty("--breakpoint-md", "52em");
	new IsSm();

	document.documentElement.style.setProperty("--breakpoint-md", " ");
	new IsSm();

	expect(matchMedia.mock.calls).toEqual([["(700px <= width < 52em)"], ["(700px <= width < 48rem)"]]);
});

it("includes the selected size in smaller and greater ranges and supports open bounds", () => {
	const matchMedia = vi.spyOn(window, "matchMedia");
	new IsSmaller(IsMd);
	new IsGreater(IsMd);
	new IsSmaller(Is2xl);
	new IsGreater(IsXs);

	expect(matchMedia.mock.calls).toEqual([["(width < 64rem)"], ["(width >= 48rem)"], ["all"], ["all"]]);
});

it("reacts to media-query changes and removes its subscription when the scope ends", async () => {
	// jsdom cannot resize its viewport, so deliver a change through the native EventTarget interface.
	const media = Object.assign(new EventTarget(), { matches: false });
	vi.spyOn(window, "matchMedia").mockReturnValue(media as MediaQueryList);
	const addListener = vi.spyOn(media, "addEventListener");
	const removeListener = vi.spyOn(media, "removeEventListener");
	const size = new IsMd();
	const observed: boolean[] = [];
	const stop = $effect.root(() => {
		$effect(() => {
			observed.push(size.current);
		});
	});
	onTestFinished(stop);
	flushSync();

	media.matches = true;
	media.dispatchEvent(new Event("change"));
	flushSync();
	expect(observed).toEqual([false, true]);

	stop();
	await vi.waitFor(() => expect(removeListener).toHaveBeenCalledOnce());
	expect(removeListener.mock.calls[0].slice(0, 2)).toEqual(addListener.mock.calls[0].slice(0, 2));
	expect(removeListener.mock.calls[0][0]).toBe("change");
	media.matches = false;
	media.dispatchEvent(new Event("change"));
	flushSync();
	expect(observed).toEqual([false, true]);
});
