<script lang="ts" module>
	import { Command as CommandPrimitive } from "bits-ui";

	export type SeparatorProps = CommandPrimitive.SeparatorProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, ...restProps }: SeparatorProps = $props();
</script>

<CommandPrimitive.Separator bind:ref data-slot="command-separator" class={cn("-mx-1 my-1 h-px bg-border", className)} {...restProps} />
