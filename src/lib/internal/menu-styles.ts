/** Shared panel and row styles for the three Bits UI menu wrappers. */
export const menuPanel =
	"z-50 max-h-(--bits-floating-available-height) min-w-36 overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 animation-duration-100 outline-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:overflow-hidden data-closed:fade-out-0 data-closed:zoom-out-95";

export const menuHeading = "px-1.5 py-1 text-xs font-medium text-muted-foreground data-inset:ps-7";

export const menuRow =
	"relative flex cursor-default items-center gap-1.5 rounded-md py-1 ps-1.5 pe-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=danger]:focus:**:text-accent-foreground data-inset:ps-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

export const menuDanger =
	"data-[variant=danger]:text-danger data-[variant=danger]:focus:bg-danger/10 data-[variant=danger]:focus:text-danger dark:data-[variant=danger]:focus:bg-danger/20 data-[variant=danger]:*:[svg]:text-danger";

export const menuIndicator = "pointer-events-none absolute inset-e-2 flex size-4 items-center justify-center";

export const commandRow = "group/command-item data-selected:bg-accent data-selected:text-accent-foreground data-selected:**:text-accent-foreground";
