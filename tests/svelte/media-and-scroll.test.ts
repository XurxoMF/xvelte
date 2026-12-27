import { tick } from "svelte";
import { beforeEach, expect, it, onTestFinished, vi } from "vitest";
import { click, edit, element, press, stubResizeObserver } from "./component-dom.js";
import MediaAndScroll from "./fixtures/MediaAndScroll.svelte";
import { mountFixture } from "./mount-fixture.js";

beforeEach(stubResizeObserver);

it("names the audio controls, updates the play action and preserves caller-provided names", async () => {
	const target = mountFixture(MediaAndScroll);
	await tick();
	const audio = element<HTMLAudioElement>(target, "audio");
	const play = element(target, "#audio-play");
	const seek = element(target, '[data-slot="audio-player-slider"] input');
	const mute = element(target, "#audio-volume");
	const volume = element(target, '[data-slot="audio-player-volume-control"] [role="slider"]');

	expect(play.getAttribute("aria-label")).toBe("Play audio");
	expect(seek.getAttribute("aria-label")).toBe("Audio playback position");
	expect(mute.getAttribute("aria-label")).toBe("Mute audio");
	expect(volume.getAttribute("aria-label")).toBe("Audio volume");

	Object.defineProperty(audio, "paused", { value: false, configurable: true });
	audio.dispatchEvent(new Event("play"));
	await tick();
	expect(play.getAttribute("aria-label")).toBe("Pause audio");
	await click(target, "#audio-volume");
	expect(mute.getAttribute("aria-pressed")).toBe("true");
	expect(mute.getAttribute("aria-label")).toBe("Mute audio");

	await click(target, "#custom-audio-labels");
	expect(play.getAttribute("aria-label")).toBe("Toggle recording playback");
	expect(seek.getAttribute("aria-label")).toBe("Recording position");
	expect(seek.getAttribute("aria-labelledby")).toBe("recording-heading");
	expect(mute.getAttribute("aria-label")).toBe("Mute recording");
});

it("names all video controls and updates playback and fullscreen names from native events", async () => {
	vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
	onTestFinished(() => {
		vi.useRealTimers();
	});
	const target = mountFixture(MediaAndScroll);
	await tick();
	const player = element(target, '[data-slot="video-player"]');
	const video = element<HTMLVideoElement>(player, "video");
	const seek = element(player, 'input[type="range"]');
	const mute = element(player, 'button[aria-label="Mute video"]');
	const volume = element(player, '[data-slot="slider-thumb"]');
	const fullscreen = element(player, 'button[aria-label="Enter fullscreen"]');

	video.dispatchEvent(new Event("canplay"));
	await tick();
	expect(player.querySelectorAll('button[aria-label="Play video"]')).toHaveLength(2);
	expect(seek.getAttribute("aria-label")).toBe("Video playback position");
	expect(volume.getAttribute("aria-label")).toBe("Video volume");
	await click(player, 'button[aria-label="Mute video"]');
	expect(mute.getAttribute("aria-pressed")).toBe("true");
	expect(mute.getAttribute("aria-label")).toBe("Mute video");

	video.dispatchEvent(new Event("play"));
	await tick();
	expect(player.querySelector('button[aria-label="Play video"]')).toBeNull();
	expect(element(player, 'button[aria-label="Pause video"]')).toBeTruthy();
	video.dispatchEvent(new Event("pause"));
	await tick();
	expect(player.querySelectorAll('button[aria-label="Play video"]')).toHaveLength(2);

	const previous = Object.getOwnPropertyDescriptor(document, "fullscreenElement");
	let fullscreenElement: Element | null = player;
	Object.defineProperty(document, "fullscreenElement", { configurable: true, get: () => fullscreenElement });
	onTestFinished(() => {
		if (previous) Object.defineProperty(document, "fullscreenElement", previous);
		else Reflect.deleteProperty(document, "fullscreenElement");
	});
	document.dispatchEvent(new Event("fullscreenchange"));
	await tick();
	expect(fullscreen.getAttribute("aria-label")).toBe("Exit fullscreen");
	fullscreenElement = null;
	document.dispatchEvent(new Event("fullscreenchange"));
	await tick();
	expect(fullscreen.getAttribute("aria-label")).toBe("Enter fullscreen");
});

it("offers video playback before canplay and clears the buffering overlay after a media error", async () => {
	const target = mountFixture(MediaAndScroll);
	await tick();
	const player = element(target, '[data-slot="video-player"]');
	const video = element<HTMLVideoElement>(player, "video");
	const play = vi.spyOn(video, "play").mockResolvedValue(undefined);
	const playButton = 'button[aria-label="Play video"]';

	expect(player.querySelectorAll(playButton)).toHaveLength(2);
	await click(player, playButton);
	expect(play).toHaveBeenCalledOnce();

	Object.defineProperty(video, "paused", { value: false, configurable: true });
	video.dispatchEvent(new Event("waiting"));
	await tick();
	expect(player.querySelector(".animate-spin")).toBeTruthy();

	video.dispatchEvent(new Event("error"));
	await tick();
	expect(player.querySelector(".animate-spin")).toBeNull();
	expect(player.querySelectorAll(playButton)).toHaveLength(2);
});

it("updates media names from the localization provider and retains English fallback messages", async () => {
	const target = mountFixture(MediaAndScroll);
	await click(target, "#localize-media");
	expect(element(target, "#audio-play").getAttribute("aria-label")).toBe("Reproducir audio");
	expect(element(target, '[data-slot="audio-player-slider"] input').getAttribute("aria-label")).toBe("Posición do audio");
	expect(element(target, '[data-slot="video-player"] button[aria-pressed]').getAttribute("aria-label")).toBe("Silenciar vídeo");
	expect(element(target, 'button[aria-label="Abrir a pantalla completa"]')).toBeTruthy();
	expect(element(target, '[data-slot="video-player"] input[type="range"]').getAttribute("aria-label")).toBe("Video playback position");
});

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

it("keeps the audio time and seek range valid until the duration is known", async () => {
	const target = mountFixture(MediaAndScroll);
	await tick();
	const audio = element<HTMLAudioElement>(target, "audio");
	const time = element(target, '[data-slot="audio-player-time"]');
	const seek = element<HTMLInputElement>(target, '[data-slot="audio-player-slider"] input');

	Object.defineProperty(audio, "duration", { value: NaN, configurable: true });
	audio.dispatchEvent(new Event("durationchange"));
	await tick();
	expect(time.textContent?.trim()).toBe("0:00 / 0:00");
	expect(seek.max).toBe("0");

	Object.defineProperty(audio, "duration", { value: 5, configurable: true });
	audio.dispatchEvent(new Event("durationchange"));
	await tick();
	expect(time.textContent?.trim()).toBe("0:00 / 0:05");
	expect(seek.max).toBe("5");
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

it("seeks native audio and restores the last audible level after keyboard muting", async () => {
	const target = mountFixture(MediaAndScroll);
	await tick();
	const audio = element<HTMLAudioElement>(target, "audio");
	const volume = element(target, "#audio-volume");
	Object.defineProperty(audio, "duration", { value: 100 });
	audio.dispatchEvent(new Event("durationchange"));
	await tick();

	await edit(element<HTMLInputElement>(target, '[data-slot="audio-player-slider"] input'), "25.5");
	expect(audio.currentTime).toBe(25.5);
	await press(volume, "ArrowDown");
	expect(audio.volume).toBeCloseTo(0.99);
	await click(target, "#audio-volume");
	expect(audio.muted).toBe(true);
	await click(target, "#audio-volume");
	expect(audio.muted).toBe(false);
	expect(audio.volume).toBeCloseTo(0.99);
});

it.each([
	{ media: "audio", slider: '[data-slot="audio-player-slider"] input' },
	{ media: "video", slider: '[data-slot="video-player"] input[type="range"]' }
])("seeks $media by one second or ten with Shift and stops at the ends", async ({ media, slider }) => {
	const target = mountFixture(MediaAndScroll);
	await tick();
	const playback = element<HTMLMediaElement>(target, media);
	const timeline = element(target, slider);
	Object.defineProperty(playback, "duration", { value: 20.5 });
	playback.dispatchEvent(new Event("durationchange"));
	await tick();

	expect((await press(timeline, "ArrowRight")).defaultPrevented).toBe(true);
	expect(playback.currentTime).toBe(1);
	await press(timeline, "ArrowUp", { shiftKey: true });
	expect(playback.currentTime).toBe(11);
	await press(timeline, "ArrowLeft");
	expect(playback.currentTime).toBe(10);
	await press(timeline, "ArrowRight", { shiftKey: true });
	expect(playback.currentTime).toBe(20);
	await press(timeline, "ArrowRight");
	expect(playback.currentTime).toBe(20.5);
	await press(timeline, "ArrowDown", { shiftKey: true });
	expect(playback.currentTime).toBe(10.5);
	await press(timeline, "ArrowLeft", { shiftKey: true });
	await press(timeline, "ArrowLeft");
	expect(playback.currentTime).toBe(0);
	expect((await press(timeline, "Home")).defaultPrevented).toBe(false);
});

it("retries rejected autoplay with the native video muted", async () => {
	const mutedAtAttempt: boolean[] = [];
	const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(function (this: HTMLMediaElement) {
		mutedAtAttempt.push(this.muted);
		return mutedAtAttempt.length === 1 ? Promise.reject(new DOMException("Autoplay denied", "NotAllowedError")) : Promise.resolve();
	});
	onTestFinished(() => {
		play.mockRestore();
	});
	const target = mountFixture(MediaAndScroll);
	await click(target, "#autoplay-video");
	await vi.waitFor(() => expect(mutedAtAttempt).toEqual([false, true]));
	const player = element(target, "#autoplay-player");
	expect(element<HTMLVideoElement>(player, "video").muted).toBe(true);
	expect(element(player, "button[aria-pressed]").getAttribute("aria-pressed")).toBe("true");
});

it("changes video volume by keyboard and restores the last volume when unmuted", async () => {
	const target = mountFixture(MediaAndScroll);
	await tick();
	const player = element(target, '[data-slot="video-player"]');
	const video = element<HTMLVideoElement>(player, "video");
	const mute = element(player, "button[aria-pressed]");

	expect((await press(mute, "ArrowDown")).defaultPrevented).toBe(true);
	expect(video.volume).toBeCloseTo(0.99);
	expect((await press(mute, "Tab")).defaultPrevented).toBe(false);
	mute.click();
	await tick();
	expect(video.muted).toBe(true);
	mute.click();
	await tick();
	expect(video.muted).toBe(false);
	expect(video.volume).toBeCloseTo(0.99);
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
