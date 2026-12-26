<script lang="ts">
	import { getComboboxContext } from "../../../src/lib/components/combobox/index.js";

	const combobox = getComboboxContext();
</script>

<output>{combobox.value}</output>
<button type="button" onclick={() => combobox.selectItem("pear")}>Select pear</button>
