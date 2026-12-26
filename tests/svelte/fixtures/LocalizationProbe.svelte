<script lang="ts">
	import { getLocalization } from "../../../src/lib/localization/index.js";

	const localization = getLocalization();
</script>

<output>{localization.locale}: {localization.messages.xvelte_lucky_cedar_load()}</output>
