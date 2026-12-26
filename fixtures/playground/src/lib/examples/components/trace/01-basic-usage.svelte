<script lang="ts">
	import { IconCheck as CheckIcon, IconLoader2 as LoaderIcon } from "@tabler/icons-svelte";

	import * as Trace from "$xvelte/components/trace/index.js";
</script>

<Trace.Root>
	<Trace.Line>
		<Trace.Icon><CheckIcon /></Trace.Icon>
		<Trace.Title>Loaded project context</Trace.Title>
		<Trace.Description>0.2s</Trace.Description>
	</Trace.Line>

	<Trace.Line status="running">
		<Trace.Icon><LoaderIcon class="animate-spin" /></Trace.Icon>
		<Trace.Title>Checking the implementation</Trace.Title>
	</Trace.Line>
</Trace.Root>
