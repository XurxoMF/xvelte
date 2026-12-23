<script lang="ts" module>
	import type { HTMLFieldsetAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type FieldSetProps = WithElementRef<HTMLFieldsetAttributes>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: FieldSetProps = $props();
</script>

<fieldset
	bind:this={ref}
	data-slot="field-set"
	class={cn("flex flex-col gap-4 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3", className)}
	{...restProps}
>
	{@render children?.()}
</fieldset>
