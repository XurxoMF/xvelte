<script lang="ts" module>
	import { tv } from "tailwind-variants";

	import type { HTMLAttributes } from "svelte/elements";
	import type { VariantProps } from "tailwind-variants";
	import type { WithElementRef } from "../../utils.js";

	export const addonVariants = tv({
		base: "text-muted-foreground h-auto gap-2 py-1.5 text-sm font-medium group-data-disabled/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4 flex cursor-text items-center justify-center select-none",
		variants: {
			align: {
				"inline-start":
					"ps-2 has-[>kbd]:ms-[-0.15rem] has-[>button]:h-full has-[>button]:py-0 has-[>button]:ps-0.5 [&>button]:max-h-full order-first",
				"inline-end": "pe-2 has-[>kbd]:me-[-0.15rem] has-[>button]:h-full has-[>button]:py-0 has-[>button]:pe-0.5 [&>button]:max-h-full order-last",
				"block-start": "px-2.5 pt-2 group-has-[>input]/input-group:pt-2 [.border-b]:pb-2 order-first w-full justify-start",
				"block-end": "px-2.5 pb-2 group-has-[>input]/input-group:pb-2 [.border-t]:pt-2 order-last w-full justify-start"
			}
		},
		defaultVariants: {
			align: "inline-start"
		}
	});

	export type AddonAligns = VariantProps<typeof addonVariants>["align"];

	export type AddonProps = WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		align?: AddonAligns | undefined;
	};
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, align = "inline-start", ...restProps }: AddonProps = $props();
</script>

<div
	bind:this={ref}
	role="group"
	data-slot="input-group-addon"
	data-align={align}
	class={cn(addonVariants({ align }), className)}
	onclick={(e) => {
		if ((e.target as HTMLElement).closest("button")) {
			return;
		}
		e.currentTarget.parentElement?.querySelector("input")?.focus();
	}}
	{...restProps}
>
	{@render children?.()}
</div>
