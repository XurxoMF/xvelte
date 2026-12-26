<script lang="ts">
	import * as IPv4 from "../../../src/lib/components/input-ipv4/index.js";
	import * as IPv6 from "../../../src/lib/components/input-ipv6/index.js";
	import * as OTP from "../../../src/lib/components/input-otp/index.js";

	let ipv4 = $state<string | null>("192.168.0.1");
	let ipv6 = $state<string | null>(null);
	let valid4 = $state(false);
	let valid6 = $state(false);
	let code = $state("");
	let completions = $state(0);
</script>

<form>
	<IPv4.Root bind:value={ipv4} bind:valid={valid4} separator="_" placeholder="10.0.0.1" name="ipv4" />
	<IPv6.Root bind:value={ipv6} bind:valid={valid6} name="ipv6" />
	<label for="test-code">Verification code</label>
	<OTP.Root inputId="test-code" maxlength={4} pattern="^[0-9]+$" name="code" bind:value={code} onComplete={() => completions++}>
		{#snippet children({ cells })}
			<OTP.Group>
				{#each cells as cell, index (index)}
					{#if index === 2}<OTP.Separator />{/if}
					<OTP.Slot {cell} />
				{/each}
			</OTP.Group>
		{/snippet}
	</OTP.Root>
</form>
<output data-value="ipv4">{ipv4}:{valid4}</output>
<output data-value="ipv6">{ipv6}:{valid6}</output>
<output data-value="code">{code}:{completions}</output>
