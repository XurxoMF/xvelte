import { expect, it, onTestFinished, vi } from "vitest";
import { shortcut } from "../../src/lib/attachments/shortcut.js";

it("matches the key case-insensitively with the exact modifiers and prevents the default event", () => {
	const action = vi.fn();
	const detach = shortcut({ key: "k", ctrl: true, action })(window);
	onTestFinished(() => detach?.());

	window.dispatchEvent(new KeyboardEvent("keydown", { key: "k" }));
	window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true, shiftKey: true }));
	expect(action).not.toHaveBeenCalled();

	const event = new KeyboardEvent("keydown", { key: "K", ctrlKey: true, cancelable: true });
	window.dispatchEvent(event);

	expect(action).toHaveBeenCalledExactlyOnceWith(event);
	expect(event.defaultPrevented).toBe(true);
});

it("uses the first eligible shortcut for the configured event and honors the default-action option", () => {
	const action = vi.fn();
	const skipped = vi.fn();
	const later = vi.fn();
	const when = vi.fn(() => false);
	const detach = shortcut([
		{ key: "p", event: "keyup", action: skipped, when },
		{ key: "p", event: "keyup", action, preventDefault: false },
		{ key: "p", event: "keyup", action: later }
	])(window);
	onTestFinished(() => detach?.());

	window.dispatchEvent(new KeyboardEvent("keydown", { key: "p" }));
	expect(action).not.toHaveBeenCalled();

	const event = new KeyboardEvent("keyup", { key: "p", cancelable: true });
	window.dispatchEvent(event);

	expect(when).toHaveBeenCalledExactlyOnceWith(event);
	expect(skipped).not.toHaveBeenCalled();
	expect(action).toHaveBeenCalledExactlyOnceWith(event);
	expect(later).not.toHaveBeenCalled();
	expect(event.defaultPrevented).toBe(false);
});

it("stops propagation when configured and removes every listener on detach", () => {
	const action = vi.fn();
	const detach = shortcut([
		{ key: "k", action, stopPropagation: true },
		{ key: "k", event: "keyup", action }
	])(window);
	onTestFinished(() => detach?.());

	const event = new KeyboardEvent("keydown", { key: "k", bubbles: true });
	const stop = vi.spyOn(event, "stopPropagation");
	window.dispatchEvent(event);
	window.dispatchEvent(new KeyboardEvent("keyup", { key: "k" }));
	expect(stop).toHaveBeenCalledOnce();
	expect(action).toHaveBeenCalledTimes(2);

	detach?.();
	window.dispatchEvent(new KeyboardEvent("keydown", { key: "k" }));
	window.dispatchEvent(new KeyboardEvent("keyup", { key: "k" }));
	expect(action).toHaveBeenCalledTimes(2);
});

it("handles an exact Alt, Meta and Shift keypress and ignores unrelated events", () => {
	const action = vi.fn();
	const detach = shortcut({ key: "k", event: "keypress", alt: true, meta: true, shift: true, action })(window);
	onTestFinished(() => detach?.());

	const chord = { key: "K", altKey: true, metaKey: true, shiftKey: true };
	window.dispatchEvent(new Event("keypress"));
	window.dispatchEvent(new KeyboardEvent("keypress", { ...chord, key: "x" }));
	window.dispatchEvent(new KeyboardEvent("keypress", { ...chord, altKey: false }));
	window.dispatchEvent(new KeyboardEvent("keypress", { ...chord, metaKey: false }));
	window.dispatchEvent(new KeyboardEvent("keypress", { ...chord, shiftKey: false }));
	window.dispatchEvent(new KeyboardEvent("keydown", chord));
	expect(action).not.toHaveBeenCalled();

	const event = new KeyboardEvent("keypress", chord);
	window.dispatchEvent(event);
	expect(action).toHaveBeenCalledExactlyOnceWith(event);
});
