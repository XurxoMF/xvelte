<script lang="ts" module>
	import { ContextMenu as ContextMenuPrimitive } from "bits-ui";

	export type CheckboxGroupProps = ContextMenuPrimitive.CheckboxGroupProps;
</script>

<script lang="ts">
	let { ref = $bindable(null), value = $bindable([]), ...restProps }: CheckboxGroupProps = $props();
</script>

<ContextMenuPrimitive.CheckboxGroup bind:ref bind:value data-slot="context-menu-checkbox-group" {...restProps} />
