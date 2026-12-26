<script lang="ts">
	import * as InputOTP from "$xvelte/components/input-otp/index.js";
</script>

<InputOTP.Root maxlength={8} pattern="^[A-Z0-9]+$" inputmode="text">
	{#snippet children({ cells })}
		<InputOTP.Group>
			{#each cells.slice(0, 4) as cell (cell)}
				<InputOTP.Slot {cell} />
			{/each}
		</InputOTP.Group>

		<InputOTP.Separator aria-hidden="true">
			<span class="px-1">/</span>
		</InputOTP.Separator>

		<InputOTP.Group>
			{#each cells.slice(4) as cell (cell)}
				<InputOTP.Slot {cell} />
			{/each}
		</InputOTP.Group>
	{/snippet}
</InputOTP.Root>
