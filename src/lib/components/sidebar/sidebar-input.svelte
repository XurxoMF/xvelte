<script lang="ts" module>
	import * as Input from "../input/index.js";

	export type InputProps = Input.RootProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), value = $bindable(""), class: className, ...restProps }: InputProps = $props();
</script>

<Input.Root
	bind:ref
	bind:value
	data-slot="sidebar-input"
	data-sidebar="input"
	class={cn("h-8 w-full bg-background shadow-none", className)}
	{...restProps}
/>
