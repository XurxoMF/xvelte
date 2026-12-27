<script lang="ts" module>
	import { Menubar as MenubarPrimitive } from "bits-ui";

	export type CheckboxGroupProps = MenubarPrimitive.CheckboxGroupProps;
</script>

<script lang="ts">
	let { ref = $bindable(null), value = $bindable([]), ...restProps }: CheckboxGroupProps = $props();
</script>

<MenubarPrimitive.CheckboxGroup bind:ref bind:value data-slot="menubar-checkbox-group" {...restProps} />
