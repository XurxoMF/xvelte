<script lang="ts">
	import { SearchIcon } from "$xvelte/icons.js";

	import * as Trace from "$xvelte/components/trace/index.js";
</script>

<Trace.Root>
	<Trace.Collapsible>
		<Trace.CollapsibleTrigger>
			<Trace.Line>
				<Trace.Icon><SearchIcon /></Trace.Icon>
				<Trace.Title>Inspected the component directory</Trace.Title>
				<Trace.Description>12 files</Trace.Description>
			</Trace.Line>
		</Trace.CollapsibleTrigger>

		<Trace.CollapsibleContent>
			<p>Found reusable primitives, guides, and preview examples.</p>
		</Trace.CollapsibleContent>
	</Trace.Collapsible>
</Trace.Root>
