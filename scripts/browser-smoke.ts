import { chromium } from "playwright-core";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";

const root = resolve("fixtures/consumer");
const chrome =
	process.env.CHROME_PATH ?? (process.platform === "win32" ? "C:/Program Files/Google/Chrome/Application/chrome.exe" : "/usr/bin/chromium");
assert(existsSync(chrome), "Set CHROME_PATH to an installed Chromium browser");
const port = 5189;
const url = `http://127.0.0.1:${port}`;
const server = Bun.spawn([process.execPath, "build/ssr-bun/index.js"], {
	cwd: root,
	env: { ...process.env, HOST: "127.0.0.1", PORT: String(port) },
	stdout: "pipe",
	stderr: "pipe"
});
let browser;
try {
	for (let attempts = 0; attempts < 40; attempts++) {
		try {
			const response = await fetch(url);
			if (response.ok) break;
		} catch {
			/* Wait for the production SSR server. */
		}
		if (attempts === 39) throw new Error("SSR server failed to start");
		await Bun.sleep(250);
	}
	const html = await (await fetch(url)).text();
	assert(html.includes("Cargando"), "SSR localization is missing");
	assert(html.includes("data-xvelte-custom-check"), "SSR icon override is missing");
	const catalogResponse = await fetch(`${url}/catalog`);
	assert.equal(catalogResponse.status, 200);
	assert((await catalogResponse.text()).includes("Package catalog"));
	browser = await chromium.launch({ executablePath: chrome, headless: true });
	const page = await browser.newPage();
	const errors: string[] = [];
	page.on("pageerror", (error) => errors.push(error.message));
	page.on("console", (message) => {
		const resource = message.location().url;
		if (resource.endsWith("/favicon.ico")) return;
		if (message.type() === "error" || message.text().includes("hydration_mismatch")) errors.push(`${message.text()} (${resource})`);
	});
	await page.goto(url);
	await page.getByRole("button", { name: "Light mode" }).click();
	await page.waitForFunction(() => !document.documentElement.classList.contains("dark"));
	const primary = () =>
		page.evaluate(() => {
			const node = document.createElement("span");
			node.style.color = "var(--primary)";
			document.body.append(node);
			const color = getComputedStyle(node).color;
			node.remove();
			return color;
		});
	assert.equal(await primary(), "oklch(0.65 0.2 240)");
	const family = await page.locator("html").evaluate((el) => getComputedStyle(el).fontFamily);
	assert(family.includes("Georgia"), `Font override missing: ${family}`);
	await page.getByRole("button", { name: "Ocean preset" }).click();
	await page.waitForFunction(() => document.documentElement.dataset.theme === "ocean");
	assert.equal(await primary(), "oklch(0.6 0.15 180)");
	await page.getByRole("button", { name: "Custom palette" }).click();
	await page.waitForFunction(() => document.documentElement.dataset.theme === "custom");
	assert.equal(await primary(), "oklch(0.5 0.1 30)");
	await page.reload();
	await page.waitForFunction(() => document.documentElement.dataset.theme === "custom");
	assert.equal(await primary(), "oklch(0.5 0.1 30)");
	await page.getByRole("button", { name: "Reset primary" }).click();
	await page.waitForFunction(() => {
		const node = document.createElement("span");
		node.style.color = "var(--primary)";
		document.body.append(node);
		const color = getComputedStyle(node).color;
		node.remove();
		return color === "oklch(0.65 0.2 240)";
	});
	await page.getByRole("button", { name: "Dark mode" }).click();
	await page.waitForFunction(() => document.documentElement.classList.contains("dark"));
	assert.equal(await primary(), "oklch(0.75 0.2 240)");
	await page.getByRole("button", { name: "Toggle locale" }).click();
	await page.getByRole("status", { name: "Loading" }).waitFor();
	await page.getByRole("button", { name: "Open dialog" }).click();
	await page.getByRole("dialog").waitFor();
	await page.keyboard.press("Escape");
	await page.getByRole("dialog").waitFor({ state: "hidden" });
	const input = page.getByRole("textbox", { name: "Color value" });
	const previousColor = await page.locator("output").textContent();
	await input.fill("oklch(0.6 0.1 180)");
	await input.press("Enter");
	assert((await page.locator("output").textContent())?.startsWith("oklch("));
	assert.notEqual(await page.locator("output").textContent(), previousColor);
	assert((await input.inputValue()).startsWith("oklch("));
	assert.equal(await page.getByLabel("Color format").count(), 0);
	await input.fill("oklch(0.6");
	assert.equal(await input.inputValue(), "oklch(0.6");
	assert.equal(await page.locator("output").textContent(), "oklch(0.6 0.1 180)");
	await input.blur();
	assert.equal(await input.inputValue(), "oklch(0.6 0.1 180)");
	await page.getByRole("button", { name: "Set external color" }).click();
	await page.waitForFunction(() => document.querySelector("output")?.textContent === "oklch(0.7 0.15 180 / 0.5)");
	assert.equal(await page.getByLabel("Color opacity").inputValue(), "50");
	await page.getByLabel("Color opacity").fill("75");
	await page.waitForFunction(() => document.querySelector("output")?.textContent?.includes("/ 0.75"));
	await page.getByRole("slider", { name: "Hue" }).press("ArrowRight");
	assert((await page.locator("output").textContent())?.startsWith("oklch("));
	await page.getByRole("button", { name: "Toggle color formats" }).click();
	await page.getByLabel("Color format").click();
	await page.getByRole("option", { name: "HEX" }).click();
	await page.waitForFunction(() => document.querySelector("output")?.textContent?.startsWith("#"));
	await page.getByRole("button", { name: "Toggle color formats" }).click();
	await page.waitForFunction(() => document.querySelector("output")?.textContent?.startsWith("oklch("));
	assert.equal(await page.locator("[data-xvelte-custom-check]").count(), 1);
	assert.deepEqual(errors, []);
	console.log(
		"SSR response, hydration, custom icons, localized fallback, theme and font CSS overrides, persistence/reset, dialog and modular color picker verified."
	);
} finally {
	await browser?.close();
	server.kill();
}
