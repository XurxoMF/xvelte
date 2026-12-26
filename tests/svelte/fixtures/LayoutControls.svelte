<script lang="ts">
	import * as Canvas from "../../../src/lib/components/canvas/index.js";
	import * as Carousel from "../../../src/lib/components/carousel/index.js";
	import * as Chart from "../../../src/lib/components/chart/index.js";
	import * as Resizable from "../../../src/lib/components/resizable/index.js";
	import * as Sortable from "../../../src/lib/components/sortable/index.js";
	import * as WidgetGrid from "../../../src/lib/components/widget-grid/index.js";

	const tasks = [
		{ id: "a", label: "Alpha" },
		{ id: "b", label: "Beta" },
		{ id: "c", label: "Gamma" }
	];
	let order = $state<Sortable.SortableOrder>(["b", "missing"]);
	const ordered = $derived(Sortable.orderItems(tasks, order, (task) => task.id));
	let api = $state<Carousel.CarouselAPI>();
	let layout = $state<number[]>([]);
	let paneGroup = $state<Resizable.PaneGroupProps["this"]>();
	let paneSnapshot = $state("");
	let paneVersion = $state(0);
	const savedPaneLayouts: Record<string, string> = {};
	const paneStorage = {
		getItem: (key: string) => savedPaneLayouts[key] ?? null,
		setItem: (key: string, value: string) => {
			savedPaneLayouts[key] = value;
		}
	};
	let nodeX = $state(10);
	let nodeY = $state(20);
	let canvasX = $state(0);
	let canvasY = $state(0);
	let zoom = $state(1);
	let widgetMove = $state("");
	let widgetResize = $state("");
	let provisionalMove = $state("");
	let provisionalResize = $state("");
	let gridDisabled = $state(false);
	let themeColor = $state("#123456");
</script>

<section id="canvas-test">
	<Canvas.Root bind:x={canvasX} bind:y={canvasY} bind:zoom snap={5} minZoom={0.5} maxZoom={1.2}>
		<Canvas.Node id="start" data-test-node="start" bind:x={nodeX} bind:y={nodeY} width={30} height={40}>Start</Canvas.Node>
		<Canvas.Node id="end" x={100} y={100} width={30} height={40}>End</Canvas.Node>
		<Canvas.Edge fromNode="start" toNode="end" type="straight" arrow />
		<Canvas.Controls />
		<Canvas.Minimap />
	</Canvas.Root>
	<output>{nodeX},{nodeY}:{zoom}</output>
	<span data-canvas-offset>{canvasX},{canvasY}</span>
</section>

<section id="carousel-test">
	<Carousel.Root orientation="vertical" opts={{ watchResize: false, watchSlides: false, watchDrag: false }} setApi={(value) => (api = value)}>
		<Carousel.Content>
			<Carousel.Item>Floor one</Carousel.Item>
			<Carousel.Item>Floor two</Carousel.Item>
		</Carousel.Content>
		<Carousel.Previous />
		<Carousel.Next />
	</Carousel.Root>
	<output>{api?.slideNodes().length ?? 0}</output>
</section>

<section id="chart-test">
	<Chart.Container id="results" config={{ score: { label: "Score", theme: { light: themeColor, dark: "#abcdef" } }, label: { label: "Label only" } }}>
		<svg aria-label="Score plot"></svg>
	</Chart.Container>
	<button id="change-chart" type="button" onclick={() => (themeColor = "#fedcba")}>Change chart color</button>
</section>

<section id="panes-test">
	{#key paneVersion}
		<Resizable.PaneGroup
			id="test-panes"
			bind:this={paneGroup}
			direction="horizontal"
			keyboardResizeBy={5}
			autoSaveId="pane-fixture"
			storage={paneStorage}
			onLayoutChange={(sizes) => {
				layout = sizes;
			}}
		>
			<Resizable.Pane id="left-pane" order={1} defaultSize={40} minSize={20}>Left pane</Resizable.Pane>
			<Resizable.Handle withHandle />
			<Resizable.Pane id="right-pane" order={2} defaultSize={60} minSize={20}>Right pane</Resizable.Pane>
		</Resizable.PaneGroup>
	{/key}
	<output>{layout.join(",")}</output>
	<button id="set-pane-layout" type="button" onclick={() => paneGroup?.setLayout([65, 35])}>Set layout</button>
	<button
		id="read-pane-layout"
		type="button"
		onclick={() => {
			if (paneGroup) paneSnapshot = `${paneGroup.getId()}:${paneGroup.getLayout().join(",")}`;
		}}
	>
		Read layout
	</button>
	<span data-pane-snapshot>{paneSnapshot}</span>
	<button id="remount-panes" type="button" onclick={() => paneVersion++}>Reopen panes</button>
</section>

<section id="sortable-test">
	<Sortable.Root bind:order>
		{#each ordered as task (task.id)}
			<Sortable.Item id={task.id}>
				<span data-task={task.id}>{task.label}</span>
				<Sortable.DragHandle aria-label={`Move ${task.label}`} />
			</Sortable.Item>
		{/each}
	</Sortable.Root>
	<output>{order.join(",")}</output>
</section>

<section id="widget-test">
	<WidgetGrid.Root
		columns={6}
		gap={8}
		disabled={gridDisabled}
		onMoving={(item) => (provisionalMove = `${item.x},${item.y}`)}
		onMoveEnd={(item) => (widgetMove = `${item.x},${item.y}`)}
		onResizing={(item) => (provisionalResize = `${item.width},${item.height}`)}
		onResizeEnd={(item) => (widgetResize = `${item.width},${item.height}`)}
	>
		<WidgetGrid.Item id="widget" x={0} y={0} width={2} height={1}>
			<WidgetGrid.DragHandle aria-label="Move widget" />
			<WidgetGrid.ResizeHandle aria-label="Resize widget" />
			<span>Widget content</span>
		</WidgetGrid.Item>
	</WidgetGrid.Root>
	<button id="disable-grid" type="button" onclick={() => (gridDisabled = true)}>Lock layout</button>
	<output>{widgetMove}</output>
	<span data-provisional-move>{provisionalMove}</span>
	<span data-provisional-resize>{provisionalResize}</span>
	<span data-resize-result>{widgetResize}</span>
</section>
