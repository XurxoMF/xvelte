/** Verifies server-rendered HTML and browser interactions in the production Bun consumer fixture. */
import { chromium } from "playwright-core";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import { verifyBrowserInteractions } from "./browser-interactions.js";

// Prefer a configured or system browser, then let Playwright use its installed Chromium.
const root = resolve("fixtures/consumer");
const systemChrome = process.platform === "win32" ? "C:/Program Files/Google/Chrome/Application/chrome.exe" : "/usr/bin/chromium";
const chrome = process.env.CHROME_PATH ?? (existsSync(systemChrome) ? systemChrome : undefined);
if (chrome) assert(existsSync(chrome), "Set CHROME_PATH to an installed Chromium browser");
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
	// Poll for a successful response while the production server starts.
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

	// Before hydration, the HTML should already contain the locale and icon overrides and render the full catalog route.
	const html = await (await fetch(url)).text();
	assert(html.includes("Cargando"), "SSR localization is missing");
	assert(html.includes(">Azul</option>"), "SSR preset localization is missing");
	assert(html.includes(">Primaria</span>"), "SSR token localization is missing");
	assert(html.includes("data-xvelte-custom-check"), "SSR icon override is missing");
	const catalogResponse = await fetch(`${url}/catalog`);
	assert.equal(catalogResponse.status, 200);
	assert((await catalogResponse.text()).includes("Package catalog"));

	// Capture browser errors and hydration mismatches from navigation through the last interaction.
	browser = await chromium.launch({ executablePath: chrome, headless: true });
	const page = await browser.newPage();
	const errors: string[] = [];
	page.on("pageerror", (error) => errors.push(error.message));
	page.on("console", (message) => {
		const resource = message.location().url;
		if (resource.endsWith("/favicon.ico")) return;
		if (message.type() === "error" || message.text().includes("hydration_mismatch")) errors.push(`${message.text()} (${resource})`);
	});

	// Select light mode and read the primary token on a real element to exercise the consumer's CSS cascade.
	await page.goto(url);
	await page.getByRole("button", { name: "Light mode" }).click();
	await page.waitForFunction(() => !document.documentElement.classList.contains("dark"));
	const waitForPrimary = (expected: string) =>
		page.waitForFunction((color) => {
			const node = document.createElement("span");
			node.style.color = "var(--primary)";
			document.body.append(node);
			const actual = getComputedStyle(node).color;
			node.remove();
			return actual === color;
		}, expected);
	await waitForPrimary("oklch(0.65 0.2 240)");
	const family = await page.locator("html").evaluate((el) => getComputedStyle(el).fontFamily);
	assert(family.includes("Georgia"), `Font override missing: ${family}`);
	const defaults = await page.locator("html").evaluate((el) => {
		const styles = getComputedStyle(el);
		return { radius: styles.getPropertyValue("--radius").trim(), fontSize: styles.fontSize };
	});

	const preset = page.getByRole("combobox", { name: "Theme preset" });
	await preset.selectOption({ label: "Azul" });
	await waitForPrimary("oklch(0.52 0.19 255)");
	await page.getByRole("button", { name: "Dark mode" }).click();
	await waitForPrimary("oklch(0.73 0.14 255)");
	const toggleLocale = page.getByRole("button", { name: "Toggle locale" });
	await toggleLocale.click();
	await preset.getByRole("option", { name: "Blue", exact: true }).waitFor({ state: "attached" });
	await page.locator("[data-primary-token]").getByText("Primary", { exact: true }).waitFor();
	assert.equal(await preset.inputValue(), "blue");
	assert.equal(await preset.getByRole("option", { name: "Green", exact: true }).count(), 1);
	await toggleLocale.click();
	await page.getByRole("button", { name: "Light mode" }).click();

	// Apply the consumer's preset, then save a custom palette and check that it survives a reload.
	await page.getByRole("button", { name: "Ocean preset" }).click();
	await page.waitForFunction(() => document.documentElement.dataset.theme === "ocean");
	await waitForPrimary("oklch(0.6 0.15 180)");
	await page.getByRole("button", { name: "Custom palette" }).click();
	await page.waitForFunction(() => document.documentElement.dataset.theme === "custom");
	await waitForPrimary("oklch(0.5 0.1 30)");
	const waitForSharedSettings = (radius: string, fontSize: string) =>
		page.waitForFunction(
			({ radius, fontSize }) => {
				const styles = getComputedStyle(document.documentElement);
				return styles.getPropertyValue("--radius").trim() === radius && styles.fontSize === fontSize;
			},
			{ radius, fontSize }
		);
	await page.getByRole("slider", { name: "Border radius" }).fill("0.75");
	await page.getByRole("slider", { name: "Interface size" }).fill("125");
	await waitForSharedSettings("0.75rem", "20px");
	await page.reload();
	await page.waitForFunction(() => document.documentElement.dataset.theme === "custom");
	await waitForPrimary("oklch(0.5 0.1 30)");
	await waitForSharedSettings("0.75rem", "20px");

	// Reset the custom token, then switch to dark mode to check the default token for each mode.
	await page.getByRole("button", { name: "Reset primary" }).click();
	await waitForPrimary("oklch(0.65 0.2 240)");
	await page.getByRole("button", { name: "Dark mode" }).click();
	await page.waitForFunction(() => document.documentElement.classList.contains("dark"));
	await waitForPrimary("oklch(0.75 0.2 240)");
	await waitForSharedSettings("0.75rem", "20px");

	// Import distinct palettes through the installed package and check both modes after a full reload.
	const imported = { light: { primary: "oklch(0.55 0.1 30)" }, dark: { primary: "oklch(0.7 0.1 250)" } };
	await page.getByRole("button", { name: "Default preset" }).click();
	await page.waitForFunction(() => document.documentElement.dataset.theme === "default");
	await waitForSharedSettings(defaults.radius, defaults.fontSize);
	await page.getByRole("textbox", { name: "Palette JSON" }).fill(JSON.stringify(imported));
	await page.getByRole("button", { name: "Import palette" }).click();
	await page.waitForFunction(() => document.documentElement.dataset.theme === "custom");
	await waitForPrimary(imported.dark.primary);
	await waitForSharedSettings("0.75rem", "20px");
	await page.getByRole("textbox", { name: "Palette JSON" }).fill(JSON.stringify({ ...imported, settings: { radius: 0.6, interfaceScale: 150 } }));
	await page.getByRole("button", { name: "Import palette" }).click();
	await waitForSharedSettings("0.6rem", "24px");
	await page.getByRole("button", { name: "Reset radius and size" }).click();
	await waitForSharedSettings(defaults.radius, defaults.fontSize);
	await waitForPrimary(imported.dark.primary);

	await page.reload();
	await waitForPrimary(imported.dark.primary);
	await page.getByRole("button", { name: "Light mode" }).click();
	await waitForPrimary(imported.light.primary);

	// Reset only the light primary token and reload again to verify that the dark override survives.
	await page.getByRole("button", { name: "Reset primary" }).click();
	await waitForPrimary("oklch(0.65 0.2 240)");
	await page.reload();
	await waitForPrimary("oklch(0.65 0.2 240)");
	await page.getByRole("button", { name: "Dark mode" }).click();
	await waitForPrimary(imported.dark.primary);

	// Switch locale to check the English fallback, then verify the dialog can be dismissed with Escape.
	await page.getByRole("button", { name: "Toggle locale" }).click();
	await page.getByRole("status", { name: "Loading" }).waitFor();
	await page.getByRole("button", { name: "Open dialog" }).click();
	await page.getByRole("dialog").waitFor();
	await page.keyboard.press("Escape");
	await page.getByRole("dialog").waitFor({ state: "hidden" });

	// Commit a valid color with Enter and confirm the picker hides format controls when only one format is enabled.
	const input = page.getByRole("textbox", { name: "Color value" });
	const previousColor = await page.locator("output").textContent();
	await input.fill("oklch(0.6 0.1 180)");
	await input.press("Enter");
	assert((await page.locator("output").textContent())?.startsWith("oklch("));
	assert.notEqual(await page.locator("output").textContent(), previousColor);
	assert((await input.inputValue()).startsWith("oklch("));
	assert.equal(await page.getByLabel("Color format").count(), 0);

	// An incomplete edit stays in the input until blur restores the last valid value.
	await input.fill("oklch(0.6");
	assert.equal(await input.inputValue(), "oklch(0.6");
	assert.equal(await page.locator("output").textContent(), "oklch(0.6 0.1 180)");
	await input.blur();
	assert.equal(await input.inputValue(), "oklch(0.6 0.1 180)");

	// Update the color from the parent, then exercise the opacity and hue controls on the bound value.
	await page.getByRole("button", { name: "Set external color" }).click();
	await page.waitForFunction(() => document.querySelector("output")?.textContent === "oklch(0.7 0.15 180 / 0.5)");
	const opacity = page.getByRole("spinbutton", { name: "Color opacity" });
	assert.equal(await opacity.inputValue(), "50");
	assert.equal(await opacity.evaluate((element) => getComputedStyle(element).appearance), "textfield");
	await opacity.press("ArrowUp");
	assert.equal(await opacity.inputValue(), "51");
	await opacity.press("ArrowDown");
	assert.equal(await opacity.inputValue(), "50");
	await opacity.fill("75");
	await page.waitForFunction(() => document.querySelector("output")?.textContent?.includes("/ 0.75"));
	await page.getByRole("slider", { name: "Hue" }).press("ArrowRight");
	assert((await page.locator("output").textContent())?.startsWith("oklch("));

	// Enable the format selector, choose HEX and check the value after hiding the selector again.
	await page.getByRole("button", { name: "Toggle color formats" }).click();
	await page.getByLabel("Color format").click();
	const hexOption = page.getByRole("option", { name: "HEX" });
	const insets = await hexOption.evaluate((option) => {
		const panel = option.closest('[data-slot="select-content"]');
		if (!panel) throw new Error("Missing Select panel");
		const bounds = panel.getBoundingClientRect();
		const item = option.getBoundingClientRect();
		return [item.left - bounds.left, bounds.right - item.right];
	});
	assert(
		insets.every((inset) => Math.abs(inset - 4) < 0.5),
		"Ungrouped options should have a 4px inset on both sides"
	);
	await hexOption.click();
	await page.waitForFunction(() => document.querySelector("output")?.textContent?.startsWith("#"));
	await page.getByRole("button", { name: "Toggle color formats" }).click();
	await page.waitForFunction(() => document.querySelector("output")?.textContent?.startsWith("oklch("));

	// The custom icon should still render after hydration and the browser log should be clear of errors.
	assert.equal(await page.locator("[data-xvelte-custom-check]").count(), 1);
	await verifyBrowserInteractions(page, url);
	assert.deepEqual(errors, []);
	console.log(
		"SSR response, hydration, custom icons, localized fallback, theme and font CSS overrides, palette import, persistence/reset, dialog and modular color picker verified."
	);
	console.log("Pointer drag, carousel navigation and transcript anchoring verified.");
	console.log("Point picker and vertical comparison gestures verified.");
	console.log("IPv4 octet replacement and keyboard focus verified.");
	console.log("Walkthrough completion, focus restoration and desktop/mobile sidebar state verified.");
} finally {
	// Close Chromium and release the test port even if a check fails.
	await browser?.close();
	server.kill();
}
