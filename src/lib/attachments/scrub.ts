import type { Attachment } from "svelte/attachments";
import type { MotionElement, MotionVars } from "./internal/scroll-motion";

import { gsap, ScrollTrigger, scrollMotion } from "./internal/scroll-motion";

/** Options for a tween linked to scroll progress. */
export type ScrubOptions = {
	/** Initial properties. @default { y: 24, opacity: 0.5 } */
	from?: MotionVars | undefined;
	/** Final properties. Defaults to the element's authored state. */
	to?: MotionVars | undefined;
	/** Start of the scroll range. @default "top bottom" */
	start?: string | number | undefined;
	/** End of the scroll range. @default "top center" */
	end?: string | number | undefined;
	/** Catch-up time in seconds. Zero tracks the scroll position directly. @default 0 */
	smooth?: number | undefined;
};

/**
 * Links a single linear tween to a scroll range in both directions.
 * @param options - Tween properties, scroll range and smoothing.
 * @returns An attachment for an HTML or SVG element.
 */
export function scrub({
	from = { y: 24, opacity: 0.5 },
	to,
	start = "top bottom",
	end = "top center",
	smooth = 0
}: ScrubOptions = {}): Attachment<MotionElement> {
	return scrollMotion((node, scroller) => {
		const timing = { duration: 1, ease: "none", paused: true, immediateRender: true, lazy: false };
		const animation = to ? gsap.fromTo(node, from, { ...to, ...timing }) : gsap.from(node, { ...from, ...timing });
		ScrollTrigger.create({ trigger: node, scroller, start, end, animation, scrub: smooth > 0 ? smooth : true });
	});
}
