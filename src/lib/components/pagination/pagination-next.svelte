<script lang="ts" module>
	import { Pagination as PaginationPrimitive } from "bits-ui";

	export type NextProps = PaginationPrimitive.NextButtonProps;
</script>

<script lang="ts">
	import { PaginationNextIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";

	import * as Button from "../button/index.js";
	import { getLocalization } from "../../localization/context.js";

	const localization = getLocalization();
	const m = localization.messages;

	let { ref = $bindable(null), class: className, ...restProps }: NextProps = $props();
</script>

<PaginationPrimitive.NextButton
	bind:ref
	data-slot="pagination-next"
	aria-label={m.xvelte_vivid_pine_next()}
	class={cn(Button.rootVariants({ variant: "ghost", size: "icon" }), className)}
	{...restProps}
>
	<span class="sr-only">{m.xvelte_young_elm_next()}</span>
	<PaginationNextIcon />
</PaginationPrimitive.NextButton>
