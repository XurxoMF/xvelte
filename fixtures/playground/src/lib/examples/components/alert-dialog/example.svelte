<script lang="ts">
	import { AlertWarningIcon } from "$xvelte/icons.js";
	import * as AlertDialog from "$xvelte/components/alert-dialog/index.js";
</script>

<AlertDialog.Root>
	<AlertDialog.Trigger>Discard changes</AlertDialog.Trigger>

	<AlertDialog.Content size="sm">
		<AlertDialog.Header>
			<AlertDialog.Media>
				<AlertWarningIcon aria-hidden="true" />
			</AlertDialog.Media>

			<AlertDialog.Title>Discard changes?</AlertDialog.Title>
			<AlertDialog.Description>Your unsaved edits will be lost.</AlertDialog.Description>
		</AlertDialog.Header>

		<AlertDialog.Footer>
			<AlertDialog.Cancel>Keep editing</AlertDialog.Cancel>
			<AlertDialog.Action variant="danger">Discard</AlertDialog.Action>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>
