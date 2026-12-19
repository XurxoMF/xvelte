import type { Attachment } from "svelte/attachments";

import { ScrollTrigger, scrollMotion } from "./internal/scroll-motion";

/** Options for pinning an element during a scroll range. */
export type PinOptions = {
	/** Start of the pinning range. @default "top top" */
	start?: string | number | undefined;
	/** Required end of the pinning range, e.g. "+=400". */
	end: string | number;
	/** Reserve space for the pinned interval in the surrounding layout. @default true */
	pinSpacing?: boolean | undefined;
};

/**
 * Pins an HTML element during the specified scroll range.
 * @param options - Pinning range and spacing behavior.
 * @returns An attachment that restores the element's layout on detachment.
 */
export function pin({ start = "top top", end, pinSpacing = true }: PinOptions): Attachment<HTMLElement> {
	return scrollMotion((node, scroller) => {
		ScrollTrigger.create({ trigger: node, scroller, start, end, pin: true, pinSpacing });
	});
}
