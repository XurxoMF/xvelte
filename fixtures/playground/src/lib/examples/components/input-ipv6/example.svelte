<script lang="ts">
	import * as InputIPv6 from "$xvelte/components/input-ipv6/index.js";

	let address = $state<string | null>(null);
	let valid = $state(false);
</script>

<span id="server-address-label">Server IPv6 address</span>
<InputIPv6.Root aria-labelledby="server-address-label" name="serverAddress" bind:value={address} bind:valid />

<p>{valid ? `Address: ${address}` : "Enter a complete IPv6 address."}</p>
