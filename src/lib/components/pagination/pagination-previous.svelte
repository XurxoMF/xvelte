<script lang="ts" module>
	import { Pagination as PaginationPrimitive } from "bits-ui";

	export type PreviousProps = PaginationPrimitive.PrevButtonProps;
</script>

<script lang="ts">
	import { PaginationPreviousIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";

	import * as Button from "../button/index.js";
	import { getLocalization } from "../../localization/context.js";

	const localization = getLocalization();
	const m = localization.messages;

	let { ref = $bindable(null), class: className, ...restProps }: PreviousProps = $props();
</script>

<PaginationPrimitive.PrevButton
	bind:ref
	data-slot="pagination-previous"
	aria-label={m.xvelte_urban_deer_previous()}
	class={cn(Button.rootVariants({ variant: "ghost", size: "icon" }), className)}
	{...restProps}
>
	<PaginationPreviousIcon />
	<span class="sr-only">{m.xvelte_warm_koala_previous()}</span>
</PaginationPrimitive.PrevButton>
