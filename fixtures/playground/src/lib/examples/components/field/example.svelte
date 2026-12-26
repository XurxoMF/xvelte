<script lang="ts">
	import * as Field from "$xvelte/components/field/index.js";

	let email = $state("");
	let submitted = $state(false);
	let notifications = $state(true);

	const emailErrors = $derived(submitted && !email.includes("@") ? [{ message: "Enter a valid email address." }] : []);
</script>

<form
	class="max-w-lg"
	novalidate
	onsubmit={(event) => {
		event.preventDefault();
		submitted = true;
	}}
>
	<Field.Set>
		<Field.Legend>Contact preferences</Field.Legend>
		<Field.Group>
			<Field.Field data-invalid={emailErrors.length > 0}>
				<Field.Title>Delivery address</Field.Title>
				<Field.Label for="contact-email">Email address</Field.Label>
				<input
					id="contact-email"
					name="email"
					type="email"
					bind:value={email}
					class="rounded-md border px-3 py-2"
					aria-invalid={emailErrors.length > 0}
					aria-describedby="contact-email-description contact-email-error"
				/>
				<Field.Description id="contact-email-description">We will send the receipt to this address.</Field.Description>
				<Field.Error id="contact-email-error" errors={emailErrors} />
			</Field.Field>

			<Field.Separator decorative />

			<Field.Field orientation="horizontal">
				<Field.Content>
					<Field.Label for="account-notifications">Account notifications</Field.Label>
					<Field.Description id="account-notifications-description">Receive security and billing updates.</Field.Description>
				</Field.Content>
				<input id="account-notifications" type="checkbox" bind:checked={notifications} aria-describedby="account-notifications-description" />
			</Field.Field>
		</Field.Group>
	</Field.Set>
	<button type="submit" class="mt-4 rounded-md border px-3 py-2">Save preferences</button>
	{#if submitted && !emailErrors.length}<p class="mt-2 text-sm" aria-live="polite">Preferences saved.</p>{/if}
</form>
