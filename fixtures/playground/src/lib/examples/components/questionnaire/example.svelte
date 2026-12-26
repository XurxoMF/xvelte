<script lang="ts">
	import * as Questionnaire from "$xvelte/components/questionnaire/index.js";

	const items = [
		{
			name: "topics",
			required: true,
			choices: [{ value: "design" }, { value: "engineering" }]
		},
		{ name: "notes" }
	] satisfies Questionnaire.ItemDefinition[];

	let answers = $state("");

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const data = new FormData(event.currentTarget as HTMLFormElement);
		answers = JSON.stringify([...data.entries()], null, 2);
	}
</script>

<Questionnaire.Root {items} onSubmit={handleSubmit}>
	<Questionnaire.Progress />
	<Questionnaire.Item name="topics" multiple required>
		<Questionnaire.Title>Which topics interest you?</Questionnaire.Title>
		<Questionnaire.Description>Choose at least one.</Questionnaire.Description>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="design">
				Design
				<Questionnaire.ChoiceDescription>Layout, typography and visual systems</Questionnaire.ChoiceDescription>
			</Questionnaire.Choice>
			<Questionnaire.Choice value="engineering">
				Engineering
				<Questionnaire.ChoiceDescription>Components, APIs and testing</Questionnaire.ChoiceDescription>
			</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>
	<Questionnaire.Item name="notes">
		<Questionnaire.Title>Anything to add?</Questionnaire.Title>
		<Questionnaire.Input aria-label="Additional notes" placeholder="Optional notes" />
		<Questionnaire.Error />
	</Questionnaire.Item>
	<Questionnaire.Actions>
		<Questionnaire.Previous />
		<Questionnaire.Skip />
		<Questionnaire.Next />
		<Questionnaire.Submit>Save answers</Questionnaire.Submit>
	</Questionnaire.Actions>
</Questionnaire.Root>

{#if answers}
	<pre class="mt-4 rounded-md bg-muted p-3" aria-live="polite">{answers}</pre>
{/if}
