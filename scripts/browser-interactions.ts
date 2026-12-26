import assert from "node:assert/strict";
import type { Locator, Page } from "playwright-core";

/** Checks pointer movement and scrolling against the installed package in Chromium. */
export async function verifyBrowserInteractions(page: Page, url: string) {
	await page.goto(`${url}/interactions`);
	await page.getByRole("heading", { name: "Browser interactions" }).waitFor();

	async function drag(from: Locator, deltaX: number, deltaY: number, beforeRelease?: () => Promise<unknown>) {
		await from.scrollIntoViewIfNeeded();
		const box = await from.boundingBox();
		assert(box, "Drag source must have a visible box");
		const x = box.x + box.width / 2;
		const y = box.y + box.height / 2;
		await page.mouse.move(x, y);
		await page.mouse.down();
		try {
			await page.mouse.move(x + deltaX, y + deltaY, { steps: 15 });
			await beforeRelease?.();
		} finally {
			await page.mouse.up();
		}
	}

	const sortable = page.locator("#sortable-flow");
	const firstTask = sortable.getByRole("button", { name: "Move task a" });
	await drag(firstTask, 0, 100, async () => {
		try {
			await sortable.locator("output").filter({ hasText: "b,c,a" }).waitFor({ timeout: 5000 });
		} catch (error) {
			throw new Error(`Sortable order during drag: ${await sortable.locator("output").textContent()}`, { cause: error });
		}
	});
	await sortable.locator('[data-slot="sortable-item"][data-dragging]').waitFor({ state: "detached" });
	assert.equal(await sortable.locator("output").textContent(), "b,c,a");
	assert.deepEqual(await sortable.locator("[data-task]").allTextContents(), ["b", "c", "a"]);

	const widget = page.locator("#grid-flow");
	await widget.locator('.grid-stack-item[gs-w="2"]').waitFor();
	await drag(widget.getByRole("button", { name: "Move widget" }), 125, 0);
	await widget.locator("output").filter({ hasText: "2,0" }).waitFor();

	const canvas = page.locator("#canvas-flow");
	await drag(canvas.locator('[data-slot="canvas-node"]'), 70, 30);
	await canvas.locator("output").filter({ hasText: "80,40" }).waitFor();

	const carousel = page.locator("#carousel-flow");
	const next = carousel.locator('[data-slot="carousel-next"]');
	const previous = carousel.locator('[data-slot="carousel-previous"]');
	assert(await previous.isDisabled());
	await next.click();
	await page.waitForFunction(() => {
		const carousel = document.querySelector("#carousel-flow");
		const viewport = carousel?.querySelector('[data-slot="carousel-content"]')?.getBoundingClientRect();
		const second = carousel?.querySelectorAll('[data-slot="carousel-item"]')[1]?.getBoundingClientRect();
		return !!viewport && !!second && Math.abs(second.left - viewport.left) < 2;
	});
	assert(await previous.isEnabled());

	const viewport = page.locator('[data-slot="message-scroller-viewport"]');
	const row = viewport.locator('[data-row="14"]');
	await viewport.hover();
	await page.mouse.wheel(0, 170);
	await page.waitForFunction(() => document.querySelector('[data-slot="message-scroller-viewport"]')?.scrollTop === 170);
	const position = () =>
		row.evaluate((el) => el.getBoundingClientRect().top - el.closest('[data-slot="message-scroller-viewport"]')!.getBoundingClientRect().top);
	const before = await position();
	await page.getByRole("button", { name: "Load earlier messages" }).click();
	await viewport.locator('[data-row="7"]').waitFor();
	await page.waitForFunction((expected) => {
		const container = document.querySelector('[data-slot="message-scroller-viewport"]');
		const anchor = container?.querySelector('[data-row="14"]');
		return !!container && !!anchor && Math.abs(anchor.getBoundingClientRect().top - container.getBoundingClientRect().top - expected) < 2;
	}, before);

	const menuTrigger = page.getByRole("button", { name: "Browser actions" });
	await menuTrigger.press("ArrowDown");
	const menuItem = page.getByRole("menuitem", { name: "Open recent" });
	await menuItem.waitFor();
	await page.keyboard.press("Escape");
	await menuItem.waitFor({ state: "hidden" });
	await page.waitForFunction(() => document.activeElement?.textContent?.trim() === "Browser actions");
}
