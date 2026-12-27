/** Handles timeline arrow keys independently of the range input's pointer step. */
export function handleMediaSeekKeydown(event: KeyboardEvent, currentTime: number, duration: number, seek: (time: number) => void) {
	if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;

	const forward = event.key === "ArrowRight" || event.key === "ArrowUp";
	if (!forward && event.key !== "ArrowLeft" && event.key !== "ArrowDown") return;

	event.preventDefault();
	if (!Number.isFinite(duration) || duration <= 0) return;

	const seconds = event.shiftKey ? 10 : 1;
	const time = currentTime + (forward ? seconds : -seconds);
	seek(Math.max(0, Math.min(duration, time)));
}
