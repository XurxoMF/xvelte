<script lang="ts" module>
	import * as ResizablePrimitive from "paneforge";

	export type PaneGroupProps = ResizablePrimitive.PaneGroupProps & {
		this?: ResizablePrimitive.PaneGroup | undefined;
	};
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), this: paneGroup = $bindable(), class: className, ...restProps }: PaneGroupProps = $props();

	// Svelte's bind:this exposes the wrapper's exports on the mounted instance.
	export function getId(): string {
		return paneGroup!.getId();
	}

	export function getLayout(): number[] {
		return paneGroup!.getLayout();
	}

	export function setLayout(layout: number[]): void {
		paneGroup!.setLayout(layout);
	}
</script>

<ResizablePrimitive.PaneGroup
	bind:ref
	bind:this={paneGroup}
	data-slot="resizable-pane-group"
	class={cn("flex h-full w-full data-[direction=vertical]:flex-col", className)}
	{...restProps}
/>
