<script lang="ts">
	import { LocalizationProvider } from "../../../src/lib/localization/index.js";
	import LocalizationProbe from "./LocalizationProbe.svelte";

	let locale = $state("gl");
</script>

<LocalizationProvider {locale} messages={locale === "gl" ? { xvelte_lucky_cedar_load: () => "Cargando" } : {}}>
	<LocalizationProbe />
</LocalizationProvider>

<LocalizationProbe />
<button type="button" onclick={() => (locale = "en")}>Switch locale</button>
