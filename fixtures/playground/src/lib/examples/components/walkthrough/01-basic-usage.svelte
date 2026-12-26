<script lang="ts">
	import * as Walkthrough from "$xvelte/components/walkthrough/index.js";
	import type { Step } from "$xvelte/components/walkthrough/index.js";

	let open = $state(false);

	const steps: Step[] = [
		{
			target: "project-navigation",
			title: "Project navigation",
			description: "Move between your project's main sections.",
			position: "right"
		},
		{
			target: "profile-settings",
			title: "Profile settings",
			description: "Update your name, language, and notification preferences.",
			position: "bottom"
		}
	];
</script>

<button type="button" class="mb-3 rounded-md border px-3 py-2" onclick={() => (open = true)}>Start tour</button>

<p id="project-navigation" class="rounded-md bg-muted p-3">Projects · Activity · Reports</p>
<p id="profile-settings" class="rounded-md bg-muted p-3">Profile settings</p>

<Walkthrough.Root {steps} bind:open />
