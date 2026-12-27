<script lang="ts">
	import type { CountryCode, InputPhoneDetails } from "$xvelte/components/input-phone/index.js";

	import * as InputPhone from "$xvelte/components/input-phone/index.js";

	let country = $state<CountryCode | null>("PT");
	let details = $state<InputPhoneDetails | null>(null);
</script>

<InputPhone.Root bind:country bind:details class="flex items-center gap-2">
	<InputPhone.CountrySelector />
	<InputPhone.Input aria-label="International phone number" />
</InputPhone.Root>

{#if details}
	<p>{details.formatInternational ?? details.raw}</p>
{/if}
