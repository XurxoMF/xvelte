/** Shared field styles for the segmented IP inputs. */
export const ipInput =
	"flex h-9 w-full place-items-center rounded-md border border-input bg-background px-3 font-(family-name:--xvelte-font-mono) font-light transition-colors selection:bg-primary focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 dark:bg-input/30";

export const ipSegment = "h-full min-w-0 flex-1 border-0 bg-transparent text-center placeholder:text-muted-foreground focus-visible:ring-0";

/** Handles keys that bypass address validation or move between segments. */
export function handleIpNavigation(
	event: KeyboardEvent,
	inputs: HTMLInputElement[],
	index: number,
	segment: number | string | null,
	addressSeparator: "." | ":"
): boolean {
	if (event.ctrlKey || event.metaKey || event.key === "Tab" || event.key === "Delete") return true;

	if (event.key === "Backspace") {
		if (segment === null || segment === "") setTimeout(() => inputs[index - 1]?.focus(), 2);
		return true;
	}

	const target = event.currentTarget as HTMLInputElement;
	const { key } = event;
	if (key === addressSeparator || key === " " || key === "_" || key === "ArrowRight") {
		if (key !== "ArrowRight" || target.selectionStart === target.value.length) {
			event.preventDefault();
			inputs[index + 1]?.focus();
		}
		return true;
	}
	if (key === "ArrowLeft") {
		if (target.selectionStart === 0) {
			event.preventDefault();
			inputs[index - 1]?.focus();
		}
		return true;
	}

	return false;
}

/** Predicts the edited segment before the browser applies the key to the selection. */
export function replaceIpSelection(target: HTMLInputElement, key: string) {
	const { value } = target;
	const start = target.selectionStart ?? value.length;
	const end = target.selectionEnd ?? start;
	return { nextValue: value.slice(0, start) + key + value.slice(end), atEnd: start === value.length };
}
