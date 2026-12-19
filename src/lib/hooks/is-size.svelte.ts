import { MediaQuery } from "svelte/reactivity";
import defaultTheme from "tailwindcss/defaultTheme";

/** A named Tailwind viewport breakpoint. */
export type SizeBreakpoint = keyof typeof defaultTheme.screens;

/** A size hook constructor with its inclusive lower and exclusive upper breakpoint names. */
export type SizeClass = {
	new (): MediaQuery;
	readonly min: SizeBreakpoint | undefined;
	readonly max: SizeBreakpoint | undefined;
};

/**
 * Reads the configured breakpoint from the root theme, falling back to Tailwind's default.
 * @param breakpoint - Name of the viewport breakpoint.
 * @returns The CSS length used by the media query.
 */
function getBreakpoint(breakpoint: SizeBreakpoint): string {
	if (typeof document === "undefined") return defaultTheme.screens[breakpoint];

	return getComputedStyle(document.documentElement).getPropertyValue(`--breakpoint-${breakpoint}`).trim() || defaultTheme.screens[breakpoint];
}

/**
 * Builds a media query with an inclusive lower bound and an exclusive upper bound.
 * @param min - Lower breakpoint, or undefined for an open lower bound.
 * @param max - Upper breakpoint, or undefined for an open upper bound.
 * @returns A media query covering the requested viewport range.
 */
function sizeQuery(min: SizeBreakpoint | undefined, max: SizeBreakpoint | undefined): string {
	if (min && max) return `(${getBreakpoint(min)} <= width < ${getBreakpoint(max)})`;
	if (min) return `(width >= ${getBreakpoint(min)})`;
	if (max) return `(width < ${getBreakpoint(max)})`;
	return "all";
}

/** Matches viewport widths below Tailwind's sm breakpoint. */
export class IsXs extends MediaQuery {
	static readonly min = undefined;
	static readonly max = "sm";

	/** Creates a reactive query for the xs range. */
	constructor() {
		super(sizeQuery(IsXs.min, IsXs.max));
	}
}

/** Matches viewport widths from Tailwind's sm breakpoint up to md. */
export class IsSm extends MediaQuery {
	static readonly min = "sm";
	static readonly max = "md";

	/** Creates a reactive query for the sm range. */
	constructor() {
		super(sizeQuery(IsSm.min, IsSm.max));
	}
}

/** Matches viewport widths from Tailwind's md breakpoint up to lg. */
export class IsMd extends MediaQuery {
	static readonly min = "md";
	static readonly max = "lg";

	/** Creates a reactive query for the md range. */
	constructor() {
		super(sizeQuery(IsMd.min, IsMd.max));
	}
}

/** Matches viewport widths from Tailwind's lg breakpoint up to xl. */
export class IsLg extends MediaQuery {
	static readonly min = "lg";
	static readonly max = "xl";

	/** Creates a reactive query for the lg range. */
	constructor() {
		super(sizeQuery(IsLg.min, IsLg.max));
	}
}

/** Matches viewport widths from Tailwind's xl breakpoint up to 2xl. */
export class IsXl extends MediaQuery {
	static readonly min = "xl";
	static readonly max = "2xl";

	/** Creates a reactive query for the xl range. */
	constructor() {
		super(sizeQuery(IsXl.min, IsXl.max));
	}
}

/** Matches viewport widths at or above Tailwind's 2xl breakpoint. */
export class Is2xl extends MediaQuery {
	static readonly min = "2xl";
	static readonly max = undefined;

	/** Creates a reactive query for the 2xl range. */
	constructor() {
		super(sizeQuery(Is2xl.min, Is2xl.max));
	}
}

/** Matches the given size range and every smaller viewport range. */
export class IsSmaller extends MediaQuery {
	/** @param size - Size hook class whose upper bound defines the query. */
	constructor(size: SizeClass) {
		super(sizeQuery(undefined, size.max));
	}
}

/** Matches the given size range and every greater viewport range. */
export class IsGreater extends MediaQuery {
	/** @param size - Size hook class whose lower bound defines the query. */
	constructor(size: SizeClass) {
		super(sizeQuery(size.min, undefined));
	}
}
