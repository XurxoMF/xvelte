<script lang="ts" module>
	import * as Button from "../button/index.js";

	export type TriggerProps = Button.RootProps & {
		onclick?: ((e: MouseEvent) => void) | undefined;
	};
</script>

<script lang="ts">
	import * as Sidebar from "./index.js";

	import { SidebarToggleIcon } from "xvelte:icons";

	import * as Tooltip from "../tooltip/index.js";
	import { getLocalization } from "../../localization/context.js";

	const localization = getLocalization();
	const m = localization.messages;

	let { ref = $bindable(null), class: className, onclick, ...restProps }: TriggerProps = $props();

	const sidebar = Sidebar.getSidebarContext();
</script>

<Tooltip.Root>
	<Tooltip.Trigger>
		{#snippet child({ props })}
			<Button.Root
				{...props}
				bind:ref
				data-sidebar="trigger"
				data-slot="sidebar-trigger"
				variant="ghost"
				size="icon-sm"
				class={className}
				type="button"
				onclick={(e) => {
					onclick?.(e);
					sidebar.toggle();
				}}
				{...restProps}
			>
				<SidebarToggleIcon />
				<span class="sr-only">{m.xvelte_brisk_otter_turn()}</span>
			</Button.Root>
		{/snippet}
	</Tooltip.Trigger>

	<Tooltip.Content>
		<p>{m.xvelte_brisk_otter_turn()}</p>
	</Tooltip.Content>
</Tooltip.Root>
