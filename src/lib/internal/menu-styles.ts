/** Shared appearance and motion for floating menu and select panels. */
const menuSurface =
	"z-50 min-w-36 overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 animation-duration-100";

const menuMotion =
	"data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95";

export const menuPanel = [menuSurface, "max-h-(--bits-floating-available-height) p-1 outline-none data-closed:overflow-hidden", menuMotion];

export const selectPanel = [menuSurface, "relative isolate", menuMotion];

export const menuHeading = "px-1.5 py-1 text-xs font-medium text-muted-foreground data-inset:ps-7";

const menuRowLayout = "relative flex cursor-default items-center gap-1.5 rounded-md py-1";

const menuRowStates =
	"text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=danger]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

export const menuRow = [menuRowLayout, "ps-1.5 pe-1.5 data-inset:ps-7", menuRowStates];

export const selectRow = [
	menuRowLayout,
	"w-full pr-8 pl-1.5 data-highlighted:bg-accent data-highlighted:text-accent-foreground *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
	menuRowStates
];

export const menuSeparator = "-mx-1 my-1 h-px bg-border";

export const menuDanger =
	"data-[variant=danger]:text-danger data-[variant=danger]:focus:bg-danger/10 data-[variant=danger]:focus:text-danger dark:data-[variant=danger]:focus:bg-danger/20 data-[variant=danger]:*:[svg]:text-danger";

const indicatorPosition = "absolute inset-e-2 flex items-center justify-center";

export const menuIndicator = `pointer-events-none ${indicatorPosition} size-4`;

export const optionIndicator = `${indicatorPosition} size-3.5`;

export const commandRow = "group/command-item data-selected:bg-accent data-selected:text-accent-foreground data-selected:**:text-accent-foreground";
