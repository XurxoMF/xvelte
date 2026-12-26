import { mount, unmount } from "svelte";
import type { Component } from "svelte";
import { onTestFinished } from "vitest";

/** Mounts a fixture in the document so its controls can receive focus, then cleans it up after the test. */
export function mountFixture(component: Component) {
	const target = document.createElement("div");
	const app = mount(component, { target });
	document.body.append(target);

	onTestFinished(async () => {
		try {
			await unmount(app);
		} finally {
			target.remove();
		}
	});

	return target;
}
