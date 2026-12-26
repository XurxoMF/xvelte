<script lang="ts">
	import * as Sortable from "$xvelte/components/sortable/index.js";

	type Task = { id: number; label: string };

	const tasks: Task[] = [
		{ id: 1, label: "Confirm venue" },
		{ id: 2, label: "Send invitations" },
		{ id: 3, label: "Order supplies" }
	];

	let order = $state<(string | number)[]>(tasks.map(({ id }) => id));
	const orderedTasks = $derived(Sortable.orderItems(tasks, order, (task) => task.id));
</script>

<Sortable.Root class="space-y-2" bind:order>
	{#each orderedTasks as task (task.id)}
		<Sortable.Item id={task.id} class="flex items-center gap-3 rounded-md border p-3 data-[dragging=true]:opacity-60">
			<span class="flex-1">{task.label}</span>

			<Sortable.DragHandle aria-label={`Move ${task.label}`} />
		</Sortable.Item>
	{/each}
</Sortable.Root>

<p class="mt-3 text-sm text-muted-foreground">Order: {order.join(", ")}</p>
