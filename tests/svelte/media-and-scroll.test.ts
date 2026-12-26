import { tick } from "svelte";
import { beforeEach, expect, it, onTestFinished, vi } from "vitest";
import { click, edit, element, stubResizeObserver } from "./component-dom.js";
import MediaAndScroll from "./fixtures/MediaAndScroll.svelte";
import { mountFixture } from "./mount-fixture.js";

beforeEach(stubResizeObserver);

it("delegates audio playback to the native element and reflects time and mute", async () => {
	const target = mountFixture(MediaAndScroll);
	await tick();
	const audio = element<HTMLAudioElement>(target, "audio");
	const play = vi.spyOn(audio, "play").mockResolvedValue(undefined);
	const pause = vi.spyOn(audio, "pause").mockImplementation(() => {});
	await click(target, "#audio-play");
	expect(play).toHaveBeenCalledOnce();
	Object.defineProperty(audio, "paused", { value: false });
	await click(target, "#audio-play");
	expect(pause).toHaveBeenCalledOnce();

	Object.defineProperty(audio, "duration", { value: 125 });
	audio.currentTime = 65;
	audio.dispatchEvent(new Event("durationchange"));
	audio.dispatchEvent(new Event("timeupdate"));
	await tick();
	expect(element(target, '[data-slot="audio-player-time"]').textContent?.trim()).toBe("1:05 / 2:05");

	await click(target, "#audio-volume");
	expect(audio.muted).toBe(true);
	expect(element(target, "#audio-volume").getAttribute("aria-pressed")).toBe("true");
	await click(target, "#audio-volume");
	expect(audio.muted).toBe(false);
});

it("renders native video source and captions and seeks through the timeline control", async () => {
	const target = mountFixture(MediaAndScroll);
	await tick();
	const player = element(target, '[data-slot="video-player"]');
	const video = element<HTMLVideoElement>(player, "video");
	expect(video.getAttribute("src")).toBe("/fixture.mp4");
	expect(video.getAttribute("poster")).toBe("/fixture.png");
	expect(video.loop).toBe(true);
	expect(element(player, 'track[kind="captions"]').getAttribute("src")).toBe("/fixture.vtt");

	Object.defineProperty(video, "duration", { value: 125 });
	video.dispatchEvent(new Event("durationchange"));
	await tick();
	const seek = element<HTMLInputElement>(player, 'input[type="range"]');
	expect(seek.max).toBe("125");
	await edit(seek, "65");
	expect(video.currentTime).toBe(65);
	expect(player.textContent).toContain("1:05 / 2:05");
	await click(player, 'button[aria-pressed="false"]');
	expect(video.muted).toBe(true);
});

it("maps wheel movement to horizontal scroll and clamps it to the overflow range", async () => {
	vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame"] });
	onTestFinished(() => {
		vi.useRealTimers();
	});
	const target = mountFixture(MediaAndScroll);
	const scroller = element(target, "#horizontal");
	await tick();
	Object.defineProperties(scroller, { scrollWidth: { value: 200 }, clientWidth: { value: 100 } });
	const wheel = new WheelEvent("wheel", { deltaY: 70, bubbles: true, cancelable: true });
	scroller.dispatchEvent(wheel);
	vi.advanceTimersByTime(40);
	expect(scroller.scrollLeft).toBe(100);

	scroller.dispatchEvent(new WheelEvent("wheel", { deltaY: -30, bubbles: true, cancelable: true }));
	vi.advanceTimersByTime(40);
	expect(scroller.scrollLeft).toBe(40);
});

it("keeps the scroll-area child in its viewport and announces transcript rows in order", async () => {
	const target = mountFixture(MediaAndScroll);
	await tick();
	const scroll = element(target, '[data-slot="scroll-area"]');
	expect(element(scroll, '[data-slot="scroll-area-viewport"] #scroll-child').textContent).toBe("Scrollable content");
	const log = element(target, '[data-slot="message-scroller-content"]');
	expect(log.getAttribute("role")).toBe("log");
	expect(log.getAttribute("aria-label")).toBe("Transcript");
	expect([...log.querySelectorAll('[data-slot="message-scroller-item"]')].map((row) => row.textContent?.trim())).toEqual([
		"First message",
		"Second message"
	]);
});
