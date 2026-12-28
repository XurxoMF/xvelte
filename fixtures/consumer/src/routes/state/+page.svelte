<script lang="ts">
	import { onMount } from "svelte";
	import * as Sidebar from "@xurxomf/xvelte/components/sidebar";
	import * as Tooltip from "@xurxomf/xvelte/components/tooltip";
	import * as Walkthrough from "@xurxomf/xvelte/components/walkthrough";

	const steps: Walkthrough.Step[] = [
		{ target: "library-target", title: "Your library", description: "Find your saved items.", position: "right" },
		{ target: "settings-target", title: "Your settings", description: "Update your preferences." }
	];
	let sidebarOpen = $state(true);
	let tourOpen = $state(false);
	let completions = $state(0);

	onMount(() => {
		const saved = document.cookie.split("; ").find((cookie) => cookie.startsWith(`${Sidebar.SIDEBAR_COOKIE_NAME}=`));
		if (saved) sidebarOpen = saved.split("=")[1] === "true";
	});
</script>

<main class="mx-auto max-w-xl space-y-8 p-6">
	<h1>Browser state</h1>
	<div class="flex flex-wrap gap-6">
		<button id="start-tour" type="button" onclick={() => (tourOpen = true)}>Start tour</button>
		<button id="library-target" type="button">Library</button>
		<button id="settings-target" type="button">Settings</button>
	</div>
	<Walkthrough.Root {steps} bind:open={tourOpen} onComplete={() => completions++} />
	<output id="tour-completions">{completions}</output>

	<Tooltip.Provider>
		<Sidebar.Provider bind:open={sidebarOpen}>
			<Sidebar.Trigger id="toggle-sidebar" />
			<Sidebar.Root><p>Saved navigation</p></Sidebar.Root>
		</Sidebar.Provider>
	</Tooltip.Provider>
</main>
