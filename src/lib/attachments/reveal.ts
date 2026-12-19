import type { Attachment } from "svelte/attachments";
import type { MotionElement, MotionVars } from "./internal/scroll-motion";

import { gsap, ScrollTrigger, scrollMotion } from "./internal/scroll-motion";

/** Options for a reversible viewport entrance. Times are in seconds. */
export type RevealOptions = {
	/** Initial animatable properties. @default { y: 24, opacity: 0 } */
	from?: MotionVars | undefined;
	/** Final properties. Defaults to the element's authored state. */
	to?: MotionVars | undefined;
	/** ScrollTrigger start position. @default "top 85%" */
	start?: string | number | undefined;
	/** Tween duration. @default 0.4 */
	duration?: number | undefined;
	/** GSAP easing. @default "power2.out" */
	ease?: gsap.TweenVars["ease"] | undefined;
	/** Base entrance delay. @default 0 */
	delay?: number | undefined;
	/** Delay between revealed siblings in the same row, in seconds. @default 0 */
	stagger?: number | undefined;
	/** Order of staggered exits within the same row. @default "simultaneous" */
	staggerExit?: "simultaneous" | "forward" | "reverse" | undefined;
};

const reveals = new WeakMap<Element, gsap.core.Tween>();

/**
 * Measures the visual row with all participating siblings in their final states.
 * @param node - Element crossing the viewport threshold.
 * @param reverse - Counts following siblings for reverse-order exits.
 * @returns The number of aligned revealed siblings before the element in the chosen order.
 */
function rowIndex(node: MotionElement, reverse: boolean): number {
	const siblings = Array.from(node.parentElement?.children ?? []).filter((child) => reveals.has(child));
	const measurements = siblings.map((child) => {
		const tween = reveals.get(child)!;
		const progress = tween.progress();
		tween.progress(1, true);
		return { tween, progress };
	});
	const top = node.getBoundingClientRect().top;
	const position = siblings.indexOf(node);
	const orderedSiblings = reverse ? siblings.slice(position + 1) : siblings.slice(0, position);
	const index = orderedSiblings.filter((child) => Math.abs(child.getBoundingClientRect().top - top) <= 1).length;
	for (const { tween, progress } of measurements) tween.progress(progress, true);
	return index;
}

/**
 * Plays a single entrance tween at a scroll threshold and reverses when scrolling back past it.
 * @param options - Entrance properties, threshold, timing and optional row staggering.
 * @returns An attachment for an HTML or SVG element.
 */
export function reveal({
	from = { y: 24, opacity: 0 },
	to,
	start = "top 85%",
	duration = 0.4,
	ease = "power2.out",
	delay = 0,
	stagger = 0,
	staggerExit = "simultaneous"
}: RevealOptions = {}): Attachment<MotionElement> {
	return scrollMotion((node, scroller) => {
		const timing = { duration, ease, paused: true, immediateRender: true, lazy: false };
		const tween = to ? gsap.fromTo(node, from, { ...to, ...timing }) : gsap.from(node, { ...from, ...timing });
		reveals.set(node, tween);
		let entered = false;
		let pending: number | undefined;
		let measurementProgress = 0;

		/**
		 * Synchronizes playback with the same threshold in both scroll directions.
		 * @param trigger - This element's ScrollTrigger.
		 */
		function update(trigger: ScrollTrigger) {
			const visible = trigger.scroll() > trigger.start;
			if (visible === entered) return;
			entered = visible;
			window.clearTimeout(pending);
			pending = undefined;

			// Only delay playback from an endpoint. Reversing an active tween stays immediate.
			let wait = 0;
			if (tween.progress() === (visible ? 0 : 1)) {
				const staggered = stagger > 0 && (visible || staggerExit !== "simultaneous");
				wait = (visible ? delay : 0) + (staggered ? stagger * rowIndex(node, !visible && staggerExit === "reverse") : 0);
			}

			/** Starts playback in the direction of the latest threshold crossing. */
			function play() {
				pending = undefined;
				tween.reversed(!visible).resume();
			}

			if (wait > 0) pending = window.setTimeout(play, wait * 1000);
			else play();
		}

		ScrollTrigger.create({
			trigger: node,
			scroller,
			// ScrollTrigger parses start against the real final bounding box, including
			// transforms, layout offsets and parent padding. Restore before parsing end.
			start: () => {
				measurementProgress = tween.progress();
				tween.progress(1, true);
				return start;
			},
			end: () => {
				tween.progress(measurementProgress, true);
				return "max";
			},
			onUpdate: update,
			onRefresh: update
		});

		return () => {
			window.clearTimeout(pending);
			reveals.delete(node);
		};
	});
}
