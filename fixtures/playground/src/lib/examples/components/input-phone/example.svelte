<script lang="ts">
	import type { CountryCode, InputPhoneDetails } from "$xvelte/components/input-phone/index.js";

	import * as InputGroup from "$xvelte/components/input-group/index.js";
	import * as InputPhone from "$xvelte/components/input-phone/index.js";

	let country = $state<CountryCode | null>("PT");
	let details = $state<InputPhoneDetails | null>(null);
</script>

<InputPhone.Root bind:country bind:details>
	<InputGroup.Root>
		<InputGroup.Addon>
			<InputPhone.CountrySelector size="sm" class="border-0 dark:bg-transparent" />
		</InputGroup.Addon>
		<InputPhone.Input aria-label="International phone number" />
	</InputGroup.Root>
</InputPhone.Root>

{#if details}
	<p>{details.formatInternational ?? details.raw}</p>
{/if}
