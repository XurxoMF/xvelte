<script lang="ts">
	import * as ButtonGroup from "$xvelte/components/button-group/index.js";
	import * as Button from "$xvelte/components/button/index.js";
</script>

<ButtonGroup.Root aria-label="Export actions">
	<ButtonGroup.Text>Report</ButtonGroup.Text>
	<Button.Root variant="outline">Export</Button.Root>
	<ButtonGroup.Separator />
	<Button.Root variant="outline">Export options</Button.Root>
</ButtonGroup.Root>
