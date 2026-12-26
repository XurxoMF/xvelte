<script lang="ts">
	import * as Combobox from "../../../src/lib/components/combobox/index.js";
	import ComboboxProbe from "./ComboboxProbe.svelte";

	let value = $state("apple");
</script>

<section data-combobox="first">
	<Combobox.Root type="single" bind:value>
		<ComboboxProbe />
	</Combobox.Root>
</section>

<section data-combobox="second">
	<Combobox.Root type="single" value="plum">
		<ComboboxProbe />
	</Combobox.Root>
</section>

<output data-bound-value>{value}</output>
<button type="button" data-action="set-value" onclick={() => (value = "peach")}>Set parent value</button>
