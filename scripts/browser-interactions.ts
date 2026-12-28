import assert from "node:assert/strict";
import type { Locator, Page } from "playwright-core";

/** Checks pointer movement, scrolling, focus and persisted UI state in Chromium. */
export async function verifyBrowserInteractions(page: Page, url: string) {
	await page.goto(`${url}/interactions`);
	await page.getByRole("heading", { name: "Browser interactions" }).waitFor();

	await page.getByRole("button", { name: "Choose a date" }).click();
	const calendar = page.locator('[data-slot="calendar"]');
	const monthTrigger = calendar.getByRole("combobox", { name: "Select a month" });
	await monthTrigger.click();
	await page.getByRole("listbox", { name: "Select a month" }).getByRole("option", { name: "Jul", exact: true }).click();
	assert.equal((await monthTrigger.textContent())?.trim(), "Jul");

	const yearTrigger = calendar.getByRole("combobox", { name: "Select a year" });
	await yearTrigger.press("Enter");
	const yearList = page.getByRole("listbox", { name: "Select a year" });
	await yearList.locator('[data-value="2026"][data-highlighted]').waitFor();
	await yearTrigger.press("ArrowDown");
	await yearTrigger.press("Enter");
	await yearList.waitFor({ state: "hidden" });
	assert.equal((await yearTrigger.textContent())?.trim(), "2027");
	assert(await yearTrigger.evaluate((trigger) => trigger === document.activeElement));
	await calendar.locator('[data-slot="calendar-day"][data-value="2027-07-10"]').waitFor();
	await page.keyboard.press("Escape");
	await calendar.waitFor({ state: "hidden" });

	const scrollArea = page.locator("#scroll-area-flow");
	const corner = scrollArea.locator('[data-slot="scroll-area-corner"]');
	await corner.waitFor();
	const cornerBox = await corner.boundingBox();
	const verticalBox = await scrollArea.locator('[data-orientation="vertical"]').boundingBox();
	const horizontalBox = await scrollArea.locator('[data-orientation="horizontal"]').boundingBox();
	assert(cornerBox && verticalBox && horizontalBox, "Both scrollbars and their corner must be visible");
	assert.equal(cornerBox.width, verticalBox.width);
	assert.equal(cornerBox.height, horizontalBox.height);
	assert.equal(verticalBox.y + verticalBox.height, cornerBox.y);
	assert.equal(horizontalBox.x + horizontalBox.width, cornerBox.x);
	assert.equal(await corner.evaluate((element) => getComputedStyle(element).backgroundColor), "rgba(0, 0, 0, 0)");

	const steps = await page.locator('#stepper-flow [data-slot="stepper-item"]').evaluateAll((items) =>
		items.map((item) => {
			const [indicator, title, description, separator] = ["indicator", "title", "description", "separator"].map((part) => {
				const element = item.querySelector(`[data-slot="stepper-${part}"]`);
				if (!element) throw new Error(`Missing Stepper ${part}`);
				return element.getBoundingClientRect();
			});
			return {
				centers: [indicator, title, description].map((box) => box.x + box.width / 2),
				separator: { left: separator.left, right: separator.right }
			};
		})
	);
	assert.equal(steps.length, 3);
	for (const [
		index,
		{
			centers: [indicator, title, description],
			separator
		}
	] of steps.entries()) {
		assert(Math.abs(indicator - title) < 1 && Math.abs(indicator - description) < 1, "The indicator should be centered over its labels");
		const next = steps[index + 1];
		if (next) {
			assert(Math.abs(separator.left - indicator) < 1 && Math.abs(separator.right - next.centers[0]) < 1, "The separator should join the indicators");
		}
	}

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

	const sortableZone = sortable.locator('[data-slot="sortable"][data-dragging="true"]');
	await sortable.getByRole("button", { name: "Move task c" }).press("Space");
	await sortableZone.waitFor();
	await page.keyboard.press("ArrowDown");
	await sortable.locator("output").filter({ hasText: "b,a,c" }).waitFor();
	await page.keyboard.press("Space");
	await sortableZone.waitFor({ state: "detached" });
	assert.deepEqual(await sortable.locator("[data-task]").allTextContents(), ["b", "a", "c"]);

	const widget = page.locator("#grid-flow");
	await widget.locator('.grid-stack-item[gs-w="2"]').waitFor();
	await drag(widget.getByRole("button", { name: "Move widget" }), 125, 0);
	await widget.locator("output").filter({ hasText: "2,0" }).waitFor();

	const canvas = page.locator("#canvas-flow");
	await drag(canvas.locator('[data-slot="canvas-node"]'), 70, 30);
	await canvas.locator("[data-node-position]").filter({ hasText: "80,40" }).waitFor();

	const panTarget = canvas.locator("[data-pan-target]");
	await panTarget.hover();
	for (const field of [page.getByRole("textbox", { name: "Palette JSON" }), canvas.getByRole("textbox", { name: "Canvas note" })]) {
		await field.fill("a");
		await field.press("Space");
		await field.press("b");
		assert.equal(await field.inputValue(), "a b");
	}

	const canvasPosition = canvas.locator("[data-canvas-position]");
	await page.evaluate(() => (document.activeElement as HTMLElement).blur());
	await panTarget.hover();
	await page.keyboard.down("Space");
	try {
		await drag(panTarget, 25, 16);
	} finally {
		await page.keyboard.up("Space");
	}
	await canvasPosition.filter({ hasText: "25,16" }).waitFor();
	await drag(panTarget, 15, 8);
	assert.equal(await canvasPosition.textContent(), "25,16");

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

	const point = page.locator("#point-flow");
	await drag(point.getByRole("application", { name: "Select coordinates" }), 42, -38);
	await point.locator("output").filter({ hasText: "30,70" }).waitFor();
	assert.equal(await point.locator('[data-slot="point-picker-value"]').textContent(), "30, 70");

	const comparison = page.locator("#compare-flow").getByRole("slider");
	await drag(comparison, 30, 40);
	assert.equal(await comparison.getAttribute("aria-valuenow"), "75");

	const address = page.locator("#ipv4-flow");
	const octets = address.getByRole("textbox");
	const firstOctet = octets.first();
	await firstOctet.selectText();
	await page.keyboard.press("2");
	assert.equal(await firstOctet.inputValue(), "2");
	assert(await firstOctet.evaluate((segment) => segment === document.activeElement));
	await page.keyboard.press("5");
	await page.keyboard.press("5");
	assert.equal(await address.locator("output").textContent(), "255.168.0.1");
	assert(await octets.nth(1).evaluate((segment) => segment === document.activeElement));

	const menuTrigger = page.getByRole("button", { name: "Browser actions" });
	await menuTrigger.press("ArrowDown");
	const menuItem = page.getByRole("menuitem", { name: "Open recent" });
	await menuItem.waitFor();
	const padding = await menuItem.evaluate((item) => {
		const panel = item.closest('[data-slot="dropdown-menu-content"]');
		if (!panel) throw new Error("Missing Dropdown Menu panel");
		const panelStyle = getComputedStyle(panel);
		const itemStyle = getComputedStyle(item);
		return [panelStyle.paddingInlineStart, itemStyle.paddingInlineStart, itemStyle.paddingBlockStart];
	});
	assert.deepEqual(padding, ["4px", "6px", "4px"]);
	await page.keyboard.press("Escape");
	await menuItem.waitFor({ state: "hidden" });
	await page.waitForFunction(() => document.activeElement?.textContent?.trim() === "Browser actions");

	await verifyBrowserState(page, url);
}

/** Covers state restoration and focus with native cookies and a real viewport. */
async function verifyBrowserState(page: Page, url: string) {
	const response = await page.goto(`${url}/state`);
	assert.equal(response?.status(), 200);
	const start = page.getByRole("button", { name: "Start tour" });
	const completions = page.locator("#tour-completions");
	await start.click();
	const first = page.getByRole("dialog", { name: "Your library" });
	const nextAction = first.getByRole("button", { name: "Next" });
	await nextAction.waitFor();
	const cardBox = await first.boundingBox();
	const nextBox = await nextAction.boundingBox();
	const stepBox = await first.getByText("Step 1", { exact: true }).boundingBox();
	assert(cardBox && nextBox && stepBox, "Walkthrough card and navigation must be visible");
	assert(nextBox.x + nextBox.width <= cardBox.x + cardBox.width - 16, "Walkthrough action needs right padding");
	assert(nextBox.y + nextBox.height <= cardBox.y + cardBox.height - 16, "Walkthrough action needs bottom padding");
	assert(stepBox.x >= cardBox.x + 16, "Walkthrough step label needs left padding");
	await nextAction.click();
	const second = page.getByRole("dialog", { name: "Your settings" });
	await second.getByRole("button", { name: "Back" }).click();
	await first.getByRole("button", { name: "Next" }).click();
	await page.keyboard.press("Escape");
	await second.waitFor({ state: "hidden" });
	await page.locator("#start-tour:focus").waitFor();
	assert.equal(await completions.textContent(), "0");

	await start.click();
	await second.getByRole("button", { name: "Finish" }).click();
	await completions.filter({ hasText: "1" }).waitFor();
	await start.click();
	await first.getByRole("button", { name: "Close walkthrough" }).click();
	await first.waitFor({ state: "hidden" });
	assert.equal(await completions.textContent(), "1");

	const desktop = page.viewportSize();
	assert(desktop);
	try {
		const target = page.locator("#library-target");
		await target.evaluate((element) => {
			Object.assign(element.style, { position: "fixed", left: "50%", top: "32px", width: "40px", transform: "translateX(-50%)" });
		});
		await page.setViewportSize({ width: 900, height: desktop.height });
		await start.click();
		await first.waitFor();
		const waitForPlacement = (side: "right" | "left" | "bottom" | "inside") =>
			page.waitForFunction((side) => {
				const card = document.querySelector('[data-slot="walkthrough-content"]')?.getBoundingClientRect();
				const target = document.querySelector("#library-target")?.getBoundingClientRect();
				if (!card || !target || card.left < 9 || card.right > innerWidth - 9 || card.top < 9 || card.bottom > innerHeight - 9) {
					return false;
				}
				if (side === "right") return card.left >= target.right;
				if (side === "left") return card.right <= target.left;
				if (side === "bottom") return card.top >= target.bottom;
				return true;
			}, side);

		await waitForPlacement("right");
		await target.evaluate((element) => (element.style.left = "75%"));
		await page.setViewportSize({ width: 850, height: desktop.height });
		await waitForPlacement("left");
		await target.evaluate((element) => (element.style.left = "50%"));
		await page.setViewportSize({ width: 640, height: desktop.height });
		await waitForPlacement("bottom");
		await page.setViewportSize({ width: 300, height: 150 });
		await waitForPlacement("inside");
		await first.getByRole("button", { name: "Next" }).click();
		await second.getByRole("button", { name: "Finish" }).click();
		await completions.filter({ hasText: "2" }).waitFor();
	} finally {
		await page.setViewportSize(desktop);
	}

	const toggleSidebar = page.getByRole("button", { name: "Toggle Sidebar" });
	const savedCookie = () =>
		page
			.context()
			.cookies(url)
			.then((cookies) => cookies.find(({ name }) => name === "sidebar_state")?.value);
	const collapsed = page.locator('[data-slot="sidebar"][data-state="collapsed"]');
	await toggleSidebar.press("Control+b");
	await collapsed.waitFor();
	assert.equal(await savedCookie(), "false");
	await page.reload();
	await collapsed.waitFor();

	try {
		await page.setViewportSize({ width: 500, height: desktop.height });
		await collapsed.waitFor({ state: "detached" });
		await toggleSidebar.click();
		const mobile = page.getByRole("dialog", { name: "Sidebar" });
		await mobile.getByText("Saved navigation").waitFor();
		await page.keyboard.press("Escape");
		await mobile.waitFor({ state: "hidden" });
		assert.equal(await savedCookie(), "false");
	} finally {
		await page.setViewportSize(desktop);
	}
	await collapsed.waitFor();
}
