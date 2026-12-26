<script lang="ts">
	import * as Questionnaire from "../../../src/lib/components/questionnaire/index.js";

	const items = [
		{ name: "approach", required: true, choices: [{ value: "incremental" }, { value: "complete" }] },
		{ name: "timing", required: true, choices: [{ value: "now" }, { value: "later" }] }
	];
	let submitted = $state("");

	function submit(event: SubmitEvent) {
		event.preventDefault();
		const data = new FormData(event.currentTarget as HTMLFormElement);
		submitted = `${data.get("approach")}:${data.get("timing")}`;
	}
</script>

<Questionnaire.Root {items} onSubmit={submit}>
	<Questionnaire.Progress />
	<Questionnaire.Item name="approach" required>
		<Questionnaire.Title>Approach</Questionnaire.Title>
		<Questionnaire.Choices>
			<Questionnaire.Choice id="incremental" value="incremental">Incremental</Questionnaire.Choice>
			<Questionnaire.Choice id="complete" value="complete">Complete</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>
	<Questionnaire.Item name="timing" required>
		<Questionnaire.Title>Timing</Questionnaire.Title>
		<Questionnaire.Choices>
			<Questionnaire.Choice id="now" value="now">Now</Questionnaire.Choice>
			<Questionnaire.Choice id="later" value="later">Later</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>
	<Questionnaire.Actions>
		<Questionnaire.Previous id="previous" />
		<Questionnaire.Next id="next" />
		<Questionnaire.Submit id="submit-answers">Save answers</Questionnaire.Submit>
	</Questionnaire.Actions>
</Questionnaire.Root>
<output>{submitted}</output>
