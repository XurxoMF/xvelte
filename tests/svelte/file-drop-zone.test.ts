import { tick } from "svelte";
import { expect, it, vi } from "vitest";
import { FileDropZoneContext } from "../../src/lib/components/file-drop-zone/file-drop-zone-context.svelte.js";
import { displaySize } from "../../src/lib/components/file-drop-zone/file-drop-zone-utils.js";
import { click, element } from "./component-dom.js";
import FileDropZoneHarness from "./fixtures/FileDropZoneHarness.svelte";
import { mountFixture } from "./mount-fixture.js";

async function transfer(target: EventTarget, name: string, files: File[] = [], types = ["Files"]) {
	const event = new Event(name, { bubbles: true, cancelable: true });
	Object.defineProperty(event, name === "paste" ? "clipboardData" : "dataTransfer", { value: { files, types } });
	target.dispatchEvent(event);
	await tick();
	return event;
}

it("clears the native file input after an asynchronous upload so the same file can be selected again", async () => {
	const target = mountFixture(FileDropZoneHarness);
	const input = element<HTMLInputElement>(target, "#test-files");
	await tick();
	const file = new File(["note"], "note.txt", { type: "text/plain" });
	Object.defineProperty(input, "files", { value: [file] });
	const setValue = vi.spyOn(input, "value", "set");

	const event = new Event("change", { bubbles: true });
	input.dispatchEvent(event);
	await tick();
	expect(event.currentTarget).toBeNull();
	expect(input.disabled).toBe(true);
	expect(element(target, "output").textContent).toBe("note.txt");
	expect(setValue).not.toHaveBeenCalled();

	await click(target, "#finish-upload");
	await vi.waitFor(() => expect(setValue).toHaveBeenCalledExactlyOnceWith(""));
	expect(input.disabled).toBe(false);

	input.dispatchEvent(new Event("change", { bubbles: true }));
	await tick();
	expect(element(target, "output").textContent).toBe("note.txt,note.txt");
	await click(target, "#finish-upload");
	await vi.waitFor(() => expect(setValue).toHaveBeenCalledTimes(2));
});

it("keeps the overlay open through nested file drags and resets it when a drag ends", async () => {
	const target = mountFixture(FileDropZoneHarness);
	const overlay = () => target.querySelector('[data-slot="file-drop-zone-drag-overlay"]');
	await tick();

	await transfer(window, "dragenter", [], ["text/plain"]);
	expect(overlay()).toBeNull();
	await transfer(window, "dragenter");
	await transfer(window, "dragenter");
	await transfer(window, "dragleave");
	expect(overlay()).not.toBeNull();
	expect((await transfer(window, "dragover")).defaultPrevented).toBe(true);
	await transfer(window, "dragend");
	expect(overlay()).toBeNull();
	expect((await transfer(window, "dragover")).defaultPrevented).toBe(false);
});

it("accepts files from a nested overlay drop once and exposes the pending upload as disabled", async () => {
	const target = mountFixture(FileDropZoneHarness);
	const trigger = element(target, '[data-slot="file-drop-zone-trigger"]');
	const input = element<HTMLInputElement>(target, "#test-files");
	await transfer(window, "dragenter");
	const overlay = element(target, '[data-slot="file-drop-zone-drag-overlay"]');
	const list = [new File(["x"], "capture.png", { type: "image/png" }), new File(["y"], "REPORT.PDF")];
	expect((await transfer(overlay, "drop", list)).defaultPrevented).toBe(true);

	expect(element(target, "output").textContent).toBe("capture.png,REPORT.PDF");
	expect(input.disabled).toBe(true);
	expect(trigger.getAttribute("aria-disabled")).toBe("true");
	expect(target.contains(overlay)).toBe(false);
	await transfer(trigger, "drop", list);
	expect(element(target, "output").textContent).toBe("capture.png,REPORT.PDF");

	await click(target, "#finish-upload");
	await vi.waitFor(() => expect(input.disabled).toBe(false));
	expect(trigger.getAttribute("aria-disabled")).toBe("false");
});

it("captures clipboard files only while enabled and respects the remaining capacity", async () => {
	const target = mountFixture(FileDropZoneHarness);
	const input = element<HTMLInputElement>(target, "#test-files");
	const note = new File(["note"], "note.txt", { type: "text/plain" });
	await tick();
	expect(input.multiple).toBe(true);
	await transfer(document, "paste", [note]);
	expect(element(target, "output").textContent).toBe("");

	await click(target, "#paste-mode");
	await click(target, "#toggle-upload");
	await transfer(document, "paste", [note]);
	expect(element(target, "output").textContent).toBe("");
	await click(target, "#toggle-upload");
	await click(target, "#add-count");
	expect(input.multiple).toBe(false);
	await transfer(document, "paste", [], ["text/plain"]);
	expect(element(target, "output").textContent).toBe("");
	await transfer(document, "paste", [note]);
	expect(element(target, "output").textContent).toBe("note.txt");

	await click(target, "#finish-upload");
	await click(target, "#add-count");
	expect(input.disabled).toBe(true);
	await transfer(document, "paste", [note]);
	expect(element(target, "output").textContent).toBe("note.txt");
});

it("restores upload availability when the upload callback rejects", async () => {
	const onUpload = vi.fn().mockRejectedValueOnce(new Error("Upload failed")).mockResolvedValueOnce(undefined);
	const zone = new FileDropZoneContext({
		id: "test-files",
		disabled: false,
		onUpload,
		maxFiles: undefined,
		fileCount: undefined,
		maxFileSize: undefined,
		onFileRejected: undefined,
		accept: undefined
	});
	const file = new File(["note"], "note.txt");
	const pending = zone.upload([file]);
	expect(zone.uploading).toBe(true);
	await expect(pending).rejects.toThrow("Upload failed");
	expect(zone.canUploadFiles).toBe(true);
	await expect(zone.upload([file])).resolves.toBeUndefined();
	expect(onUpload).toHaveBeenLastCalledWith([file]);
});

it.each([
	[999, "999 B"],
	[1000, "1 KB"],
	[1700, "2 KB"],
	[1_000_000, "1 MB"],
	[1_000_000_000, "1 GB"]
])("formats %d bytes using decimal units", (bytes, label) => {
	expect(displaySize(bytes)).toBe(label);
});
