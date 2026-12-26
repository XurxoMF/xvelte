<script lang="ts">
	import * as Canvas from "@xurxomf/xvelte/components/canvas";
	import * as Carousel from "@xurxomf/xvelte/components/carousel";
	import * as Dropdown from "@xurxomf/xvelte/components/dropdown-menu";
	import * as MessageScroller from "@xurxomf/xvelte/components/message-scroller";
	import * as Sortable from "@xurxomf/xvelte/components/sortable";
	import * as WidgetGrid from "@xurxomf/xvelte/components/widget-grid";

	const tasks = [{ id: "a" }, { id: "b" }, { id: "c" }];
	let order = $state<Sortable.SortableOrder>(["a", "b", "c"]);
	const ordered = $derived(Sortable.orderItems(tasks, order, (task) => task.id));
	let widgetMove = $state("");
	let x = $state(10);
	let y = $state(10);
	let rows = $state(Array.from({ length: 12 }, (_, index) => index + 10));
</script>

<main class="mx-auto max-w-xl space-y-8 p-6">
	<h1>Browser interactions</h1>
	<Dropdown.Root>
		<Dropdown.Trigger>Browser actions</Dropdown.Trigger>
		<Dropdown.Content><Dropdown.Item>Open recent</Dropdown.Item></Dropdown.Content>
	</Dropdown.Root>
	<section id="sortable-flow">
		<Sortable.Root bind:order flipDuration={0} class="w-64">
			{#each ordered as task (task.id)}
				<Sortable.Item id={task.id} class="flex h-12 items-center gap-2 border p-2">
					<Sortable.DragHandle aria-label={`Move task ${task.id}`}>Move</Sortable.DragHandle>
					<span data-task={task.id}>{task.id}</span>
				</Sortable.Item>
			{/each}
		</Sortable.Root>
		<output>{order.join(",")}</output>
	</section>

	<section id="grid-flow">
		<WidgetGrid.Root columns={6} gap={0} class="w-[360px]" onMoveEnd={(item) => (widgetMove = `${item.x},${item.y}`)}>
			<WidgetGrid.Item id="movable" x={0} y={0} width={2} height={1}>
				<WidgetGrid.DragHandle aria-label="Move widget" />
			</WidgetGrid.Item>
		</WidgetGrid.Root>
		<output>{widgetMove}</output>
	</section>

	<section id="canvas-flow">
		<Canvas.Root snap={10} class="h-40 w-[360px] border">
			<Canvas.Node id="drag-node" bind:x bind:y width={60} height={36} class="border">Node</Canvas.Node>
		</Canvas.Root>
		<output>{x},{y}</output>
	</section>

	<section id="carousel-flow" class="w-[320px]">
		<Carousel.Root>
			<Carousel.Content>
				{#each ["One", "Two", "Three"] as title (title)}
					<Carousel.Item><div class="h-16 border">{title}</div></Carousel.Item>
				{/each}
			</Carousel.Content>
			<Carousel.Previous class="static" />
			<Carousel.Next class="static" />
		</Carousel.Root>
	</section>

	<section id="history-flow">
		<button type="button" onclick={() => (rows = [7, 8, 9, ...rows])}>Load earlier messages</button>
		<div class="h-40">
			<MessageScroller.Provider autoScroll={false} defaultScrollPosition="start">
				<MessageScroller.Root class="h-full">
					<MessageScroller.Viewport style="overflow-anchor: none">
						<MessageScroller.Content>
							{#each rows as row (row)}
								<MessageScroller.Item messageId={String(row)} data-row={row} class="h-10 shrink-0">Message {row}</MessageScroller.Item>
							{/each}
						</MessageScroller.Content>
					</MessageScroller.Viewport>
				</MessageScroller.Root>
			</MessageScroller.Provider>
		</div>
	</section>
</main>
