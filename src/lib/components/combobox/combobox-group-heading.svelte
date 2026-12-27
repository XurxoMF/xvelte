<script lang="ts" module>
	import * as Command from "../command/index.js";

	export type GroupHeadingProps = Command.GroupHeadingProps;
</script>

<script lang="ts">
	let { ref = $bindable(null), ...restProps }: GroupHeadingProps = $props();
</script>

<Command.GroupHeading bind:ref data-slot="combobox-group-heading" {...restProps} />
