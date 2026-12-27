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

/** Formats a media position in seconds for the player's elapsed and total time displays. */
export function formatMediaTime(seconds: number) {
	const minutes = Math.floor(seconds / 60);
	const remainingSeconds = Math.floor(seconds % 60);
	return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

/** Adjusts the audible level by one percentage point when the mute button has focus. */
export function handleMediaVolumeKeydown(event: KeyboardEvent, effectiveVolume: number, setVolumePercent: (value: number) => void) {
	if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;

	event.preventDefault();
	setVolumePercent(Math.round(effectiveVolume * 100) + (event.key === "ArrowUp" ? 1 : -1));
}

/** Clamps the new level and remembers the last audible level for unmuting. */
export function getMediaVolumeState(value: number, lastVolume: number) {
	const volume = Math.max(0, Math.min(1, value));
	return { volume, muted: volume === 0, lastVolume: volume > 0 ? volume : lastVolume };
}

/** Restores the last audible level on unmute, or saves the current level before muting. */
export function toggleMediaMute(volume: number, muted: boolean, lastVolume: number) {
	if (muted || volume === 0) return { volume: lastVolume > 0 ? lastVolume : 1, muted: false, lastVolume };
	return { volume, muted: true, lastVolume: volume };
}
