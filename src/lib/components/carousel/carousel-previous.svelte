<script lang="ts" module>
	import type { WithoutChildren } from "bits-ui";

	import * as Button from "../button/index.js";

	/** Props for the previous-slide navigation button. */
	export type PreviousProps = WithoutChildren<Button.RootProps>;
</script>

<script lang="ts">
	import * as Carousel from "./index.js";

	import { CarouselPreviousIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";
	import { getLocalization } from "../../localization/context.js";

	const localization = getLocalization();
	const m = localization.messages;

	let { ref = $bindable(null), class: className, variant = "outline", size = "icon-sm", ...restProps }: PreviousProps = $props();

	const emblaCtx = Carousel.getEmblaContext("<Carousel.Previous/>");
</script>

<Button.Root
	data-slot="carousel-previous"
	{variant}
	{size}
	aria-disabled={!emblaCtx.canScrollPrev}
	disabled={!emblaCtx.canScrollPrev}
	class={cn(
		"absolute z-10 touch-manipulation rounded-full",
		emblaCtx.orientation === "horizontal" ? "inset-y-0 inset-s-2 my-auto" : "inset-x-0 top-2 mx-auto rotate-90",
		className
	)}
	onclick={emblaCtx.scrollPrev}
	onkeydown={emblaCtx.handleKeyDown}
	{...restProps}
	bind:ref
>
	<CarouselPreviousIcon />
	<span class="sr-only">{m.xvelte_bright_coral_back()}</span>
</Button.Root>
