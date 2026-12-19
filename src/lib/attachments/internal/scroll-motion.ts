import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { Attachment } from "svelte/attachments";

/** Elements supported by the tween attachments. */
export type MotionElement = HTMLElement | SVGElement;

/** Animatable GSAP properties. Timing and playback belong to the attachment. */
export type MotionVars = gsap.TweenVars & {
	paused?: never | undefined;
	scrollTrigger?: never | undefined;
	keyframes?: never | undefined;
	stagger?: never | undefined;
	delay?: never | undefined;
	duration?: never | undefined;
	ease?: never | undefined;
	repeat?: never | undefined;
	yoyo?: never | undefined;
	startAt?: never | undefined;
	runBackwards?: never | undefined;
};

let refreshFrame = 0;

/**
 * Refreshes positions once after a batch of attachments mounts or unmounts.
 */
function scheduleRefresh() {
	if (refreshFrame) return;
	refreshFrame = requestAnimationFrame(() => {
		refreshFrame = 0;
		ScrollTrigger.refresh();
	});
}

/**
 * Finds the nearest vertically scrollable ancestor, falling back to the document.
 * @param node - Attached element.
 * @returns The scroll container, or undefined for the viewport.
 */
function findScroller(node: Element): HTMLElement | undefined {
	for (let parent = node.parentElement; parent && parent !== document.body; parent = parent.parentElement) {
		const overflow = getComputedStyle(parent).overflowY;
		if (overflow === "scroll" || (/^(auto|overlay)$/.test(overflow) && parent.scrollHeight > parent.clientHeight)) return parent;
	}
	return undefined;
}

/**
 * Creates an attachment with client-only registration, reduced-motion handling and scoped cleanup.
 * @param setup - Creates GSAP resources inside a matching media context.
 * @returns An attachment that reverts its own resources on detachment.
 */
export function scrollMotion<T extends MotionElement>(setup: (node: T, scroller: HTMLElement | undefined) => void | (() => void)): Attachment<T> {
	return (node) => {
		gsap.registerPlugin(ScrollTrigger);
		const media = gsap.matchMedia();
		media.add(
			"(prefers-reduced-motion: no-preference)",
			() => {
				const cleanup = setup(node, findScroller(node));
				scheduleRefresh();
				return () => {
					cleanup?.();
					scheduleRefresh();
				};
			},
			node
		);
		return () => {
			// Svelte can remove the node before attachment teardown. Pin reversion
			// may move that node out of a spacer and back into the live DOM.
			const detached = node.parentNode === null;
			media.revert();
			if (detached) node.remove();
		};
	};
}

export { gsap, ScrollTrigger };
