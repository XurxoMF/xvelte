<script lang="ts" module>
	import * as Button from "../button/index.js";

	/** Props for an Attachment action button. */
	export type ActionProps = Button.RootProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, variant = "ghost", size = "icon-xs", ...restProps }: ActionProps = $props();
</script>

<Button.Root bind:ref data-slot="attachment-action" {variant} {size} class={cn(className)} {...restProps} />
