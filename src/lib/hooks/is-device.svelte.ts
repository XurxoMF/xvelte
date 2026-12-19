import { MediaQuery } from "svelte/reactivity";

/** Matches viewport widths below Tailwind's sm breakpoint. */
export class IsSmallMobile extends MediaQuery {
	constructor() {
		super("(width < 40rem)");
	}
}

/** Matches viewport widths from Tailwind's sm breakpoint up to md. */
export class IsMobile extends MediaQuery {
	constructor() {
		super("(40rem <= width < 48rem)");
	}
}

/** Matches viewport widths from Tailwind's md breakpoint up to lg. */
export class IsTablet extends MediaQuery {
	constructor() {
		super("(48rem <= width < 64rem)");
	}
}

/** Matches viewport widths from Tailwind's lg breakpoint up to xl. */
export class IsLaptop extends MediaQuery {
	constructor() {
		super("(64rem <= width < 80rem)");
	}
}

/** Matches viewport widths from Tailwind's xl breakpoint up to 2xl. */
export class IsDesktop extends MediaQuery {
	constructor() {
		super("(80rem <= width < 96rem)");
	}
}

/** Matches viewport widths at or above Tailwind's 2xl breakpoint. */
export class IsWideDesktop extends MediaQuery {
	constructor() {
		super("(width >= 96rem)");
	}
}
