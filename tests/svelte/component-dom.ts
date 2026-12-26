import { tick } from "svelte";
import { onTestFinished, vi } from "vitest";

export function element<T extends Element = HTMLElement>(root: ParentNode, selector: string): T {
	const result = root.querySelector<T>(selector);
	if (!result) throw new Error(`Fixture element missing: ${selector}`);
	return result;
}

export async function click(root: ParentNode, selector: string) {
	element<HTMLElement>(root, selector).click();
	await tick();
}

export async function press(target: Element, key: string, options: KeyboardEventInit = {}) {
	const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...options });
	target.dispatchEvent(event);
	await tick();
	return event;
}

export async function edit(target: HTMLInputElement | HTMLTextAreaElement, value: string) {
	target.value = value;
	target.dispatchEvent(new Event("input", { bubbles: true }));
	await tick();
}

/** Allows components to subscribe to sizes in jsdom when the test only exercises non-geometric behavior. */
export function stubResizeObserver() {
	vi.stubGlobal(
		"ResizeObserver",
		class {
			observe() {}
			unobserve() {}
			disconnect() {}
		}
	);
	onTestFinished(() => {
		vi.unstubAllGlobals();
	});
}
