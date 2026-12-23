<script lang="ts" module>
	import type { Snippet } from "svelte";
	import type { Command as CommandPrimitive, Dialog as DialogPrimitive } from "bits-ui";
	import type { WithoutChildrenOrChild } from "../../utils.js";

	export type DialogProps = WithoutChildrenOrChild<DialogPrimitive.RootProps> &
		WithoutChildrenOrChild<CommandPrimitive.RootProps> & {
			portalProps?: DialogPrimitive.PortalProps | undefined;
			children: Snippet | undefined;
			title?: string | undefined;
			description?: string | undefined;
			showCloseButton?: boolean | undefined;
			class?: string | undefined;
		};
</script>

<script lang="ts">
	import * as Command from "./index.js";

	import { cn } from "../../utils.js";

	import * as Dialog from "../dialog/index.js";
	import { getLocalization } from "../../localization/context.js";

	const localization = getLocalization();
	const m = localization.messages;

	let {
		open = $bindable(false),
		ref = $bindable(null),
		value = $bindable(""),
		title: titleProp,
		description: descriptionProp,
		showCloseButton = false,
		portalProps,
		children,
		class: className,
		...restProps
	}: DialogProps = $props();

	const title = $derived(titleProp ?? m.xvelte_eager_panda_seek());
	const description = $derived(descriptionProp ?? m.xvelte_frost_lime_drift());
</script>

<Dialog.Root bind:open {...restProps}>
	<Dialog.Header class="sr-only">
		<Dialog.Title>{title}</Dialog.Title>
		<Dialog.Description>{description}</Dialog.Description>
	</Dialog.Header>
	<Dialog.Content class={cn("top-1/3 translate-y-0 overflow-hidden rounded-xl! p-0", className)} {showCloseButton} {portalProps}>
		<Command.Root {...restProps} bind:value bind:ref {children} />
	</Dialog.Content>
</Dialog.Root>
