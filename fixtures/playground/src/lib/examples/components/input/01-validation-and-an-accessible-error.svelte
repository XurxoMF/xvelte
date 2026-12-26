<script lang="ts">
	import * as Input from "$xvelte/components/input/index.js";

	let username = $state("");
	let touched = $state(false);
	let invalid = $derived(touched && username.length < 3);
</script>

<div class="grid max-w-sm gap-1.5">
	<label for="username" class="text-sm font-medium">Username</label>
	<Input.Root
		id="username"
		name="username"
		bind:value={username}
		minlength={3}
		required
		aria-invalid={invalid}
		aria-describedby={invalid ? "username-error" : undefined}
		onblur={() => (touched = true)}
	/>

	{#if invalid}
		<p id="username-error" class="text-sm text-danger">Enter at least three characters.</p>
	{/if}
</div>
