<script lang="ts">
	import { parseDate } from "@internationalized/date";
	import * as Calendar from "@xurxomf/xvelte/components/calendar";
	import * as Canvas from "@xurxomf/xvelte/components/canvas";
	import * as Carousel from "@xurxomf/xvelte/components/carousel";
	import * as Compare from "@xurxomf/xvelte/components/compare-slider";
	import * as Dropdown from "@xurxomf/xvelte/components/dropdown-menu";
	import * as IPv4 from "@xurxomf/xvelte/components/input-ipv4";
	import * as MessageScroller from "@xurxomf/xvelte/components/message-scroller";
	import * as PointPicker from "@xurxomf/xvelte/components/point-picker";
	import * as Popover from "@xurxomf/xvelte/components/popover";
	import * as ScrollArea from "@xurxomf/xvelte/components/scroll-area";
	import * as Sortable from "@xurxomf/xvelte/components/sortable";
	import * as Stepper from "@xurxomf/xvelte/components/stepper";
	import * as WidgetGrid from "@xurxomf/xvelte/components/widget-grid";

	const tasks = [{ id: "a" }, { id: "b" }, { id: "c" }];
	const steps = [
		{ title: "Account", description: "Your details" },
		{ title: "Plan", description: "Choose access" },
		{ title: "Review", description: "Confirm your choices" }
	];
	let order = $state<Sortable.SortableOrder>(["a", "b", "c"]);
	const ordered = $derived(Sortable.orderItems(tasks, order, (task) => task.id));
	let widgetMove = $state("");
	let x = $state(10);
	let y = $state(10);
	let canvasX = $state(0);
	let canvasY = $state(0);
	let rows = $state(Array.from({ length: 12 }, (_, index) => index + 10));
	let committedPoint = $state("");
	let comparison = $state(50);
	let address = $state<string | null>("192.168.0.1");
	let calendarMonth = $state(parseDate("2026-03-10"));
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
		<WidgetGrid.Root columns={6} gap={0} class="w-90" onMoveEnd={(item) => (widgetMove = `${item.x},${item.y}`)}>
			<WidgetGrid.Item id="movable" x={0} y={0} width={2} height={1}>
				<WidgetGrid.DragHandle aria-label="Move widget" />
			</WidgetGrid.Item>
		</WidgetGrid.Root>
		<output>{widgetMove}</output>
	</section>

	<section id="canvas-flow">
		<Canvas.Root bind:x={canvasX} bind:y={canvasY} snap={10} class="h-40 w-90 border">
			<Canvas.Node id="drag-node" bind:x bind:y width={60} height={36} class="border">Node</Canvas.Node>
			<div data-pan-target class="pointer-events-auto absolute top-24 left-28 h-8 w-20 border">Pan target</div>
			<input aria-label="Canvas note" class="pointer-events-auto absolute top-4 left-48 w-36 border" />
		</Canvas.Root>
		<output data-node-position>{x},{y}</output>
		<output data-canvas-position>{canvasX},{canvasY}</output>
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

	<section id="scroll-area-flow">
		<ScrollArea.Root type="always" class="size-40 border">
			<ScrollArea.Viewport><div class="size-80">Two-dimensional content</div></ScrollArea.Viewport>
			<ScrollArea.ScrollbarVertical class="w-3" />
			<ScrollArea.ScrollbarHorizontal class="h-4" />
		</ScrollArea.Root>
	</section>

	<section id="stepper-flow">
		<Stepper.Root>
			<Stepper.Nav aria-label="Account setup">
				{#each steps as step, index (step.title)}
					<Stepper.Item>
						<Stepper.Trigger>
							<Stepper.Indicator>{index + 1}</Stepper.Indicator>
							<Stepper.Title>{step.title}</Stepper.Title>
							<Stepper.Description>{step.description}</Stepper.Description>
						</Stepper.Trigger>
						<Stepper.Separator aria-hidden="true" />
					</Stepper.Item>
				{/each}
			</Stepper.Nav>
		</Stepper.Root>
	</section>

	<section id="calendar-flow">
		<Popover.Root>
			<Popover.Trigger>Choose a date</Popover.Trigger>
			<Popover.Content>
				<Calendar.Root type="single" captionLayout="dropdown" bind:placeholder={calendarMonth} years={[2025, 2026, 2027]} locale="en-US">
					{#snippet children({ months, caption })}
						{#each months as month, monthIndex (monthIndex)}
							<Calendar.Month>
								<Calendar.Header>{@render caption(month.value, monthIndex)}</Calendar.Header>
								<Calendar.Grid>
									<Calendar.GridBody>
										{#each month.weeks as week (week)}
											<Calendar.GridRow>
												{#each week as date (date)}
													<Calendar.Cell {date} month={month.value}><Calendar.Day /></Calendar.Cell>
												{/each}
											</Calendar.GridRow>
										{/each}
									</Calendar.GridBody>
								</Calendar.Grid>
							</Calendar.Month>
						{/each}
					{/snippet}
				</Calendar.Root>
			</Popover.Content>
		</Popover.Root>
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

	<section id="point-flow">
		<PointPicker.Root
			label="Select coordinates"
			origin="bottom-right"
			stepX={10}
			stepY={10}
			class="w-50 border"
			showValue
			onValueCommit={({ x, y }) => (committedPoint = `${x},${y}`)}
		/>
		<output>{committedPoint}</output>
	</section>

	<section id="compare-flow">
		<Compare.Root orientation="vertical" bind:value={comparison} class="h-40 w-50">
			<Compare.Item target="first">Original</Compare.Item>
			<Compare.Item target="second">Updated</Compare.Item>
			<Compare.Handle />
		</Compare.Root>
	</section>

	<section id="ipv4-flow">
		<IPv4.Root bind:value={address} aria-label="IPv4 address" class="w-64" />
		<output>{address}</output>
	</section>
</main>
