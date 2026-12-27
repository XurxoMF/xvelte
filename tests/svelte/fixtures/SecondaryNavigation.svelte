<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as ContextMenu from "../../../src/lib/components/context-menu/index.js";
	import * as Drawer from "../../../src/lib/components/drawer/index.js";
	import * as FloatingMenu from "../../../src/lib/components/floating-menu/index.js";
	import * as HoverCard from "../../../src/lib/components/hover-card/index.js";
	import * as Menubar from "../../../src/lib/components/menubar/index.js";
	import * as NavigationMenu from "../../../src/lib/components/navigation-menu/index.js";
	import * as Sidebar from "../../../src/lib/components/sidebar/index.js";
	import * as Sonner from "../../../src/lib/components/sonner/index.js";
	import * as Toc from "../../../src/lib/components/table-of-contents/index.js";
	import * as Tooltip from "../../../src/lib/components/tooltip/index.js";
	import * as Walkthrough from "../../../src/lib/components/walkthrough/index.js";
	import type { Heading } from "../../../src/lib/hooks/use-toc.svelte.js";

	const headings: Heading[] = [
		{
			index: 0,
			ref: document.createElement("h1"),
			kind: "h1",
			id: "tour-first",
			label: "Overview",
			level: 1,
			active: true,
			children: [{ index: 1, ref: document.createElement("h2"), kind: "h2", label: "Without anchor", level: 2, active: false, children: [] }]
		}
	];
	const steps = [
		{ target: "tour-first", title: "First stop", description: "Overview" },
		{ target: "tour-second", title: "Second stop", description: "Details" }
	];
	let sidebar = $state(true);
	let tour = $state(false);
	let completed = $state(0);
	let menu = $state("");
	let menuMode = $state("compact");
	let activeMenu = $state("");
	let contextOptions = $state(["first"]);
	let menubarOptions = $state(["first"]);
	let hover = $state(false);
	let tip = $state(false);
	let drawer = $state(false);
</script>

<Tooltip.Provider>
	<Sidebar.Provider bind:open={sidebar}>
		<Sidebar.Trigger id="toggle-sidebar" />
		<Sidebar.Root collapsible="icon"><Sidebar.Content>Sidebar content</Sidebar.Content></Sidebar.Root>
	</Sidebar.Provider>
</Tooltip.Provider>
<output data-value="sidebar">{sidebar}</output>

<nav aria-label="Contents"><Toc.Root toc={headings} /></nav>
<NavigationMenu.Root viewport={false}>
	<NavigationMenu.List>
		<NavigationMenu.Item><NavigationMenu.Link href="/docs" active>Docs</NavigationMenu.Link></NavigationMenu.Item>
	</NavigationMenu.List>
</NavigationMenu.Root>
<FloatingMenu.Root position="top-right" orientation="vertical">
	<FloatingMenu.Group><button type="button">Tools</button></FloatingMenu.Group>
</FloatingMenu.Root>

<ContextMenu.Root>
	<ContextMenu.Trigger id="context-trigger">Context target</ContextMenu.Trigger>
	<ContextMenu.Content>
		<ContextMenu.Item id="context-rename" onSelect={() => (menu = "context")}>Rename</ContextMenu.Item>
		<ContextMenu.CheckboxGroup bind:value={contextOptions}>
			<ContextMenu.GroupHeading>Context options</ContextMenu.GroupHeading>
			<ContextMenu.CheckboxItem id="context-first-option" value="first" closeOnSelect={false}>First option</ContextMenu.CheckboxItem>
			<ContextMenu.CheckboxItem id="context-second-option" value="second" closeOnSelect={false}>Second option</ContextMenu.CheckboxItem>
		</ContextMenu.CheckboxGroup>
		<ContextMenu.CheckboxItem id="context-mixed" indeterminate inset={false}>Mixed option</ContextMenu.CheckboxItem>
		<ContextMenu.Sub>
			<ContextMenu.SubTrigger id="context-export">
				{#snippet child({ props })}
					<button type="button" {...props}>Export</button>
				{/snippet}
			</ContextMenu.SubTrigger>
			<ContextMenu.SubContent>
				<ContextMenu.Item id="context-export-text" onSelect={() => (menu = "text")}>Text file</ContextMenu.Item>
			</ContextMenu.SubContent>
		</ContextMenu.Sub>
	</ContextMenu.Content>
</ContextMenu.Root>
<Menubar.Root bind:value={activeMenu}>
	<Menubar.Menu value="file">
		<Menubar.Trigger id="menubar-file">File</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.Item id="menubar-save" onSelect={() => (menu = "menubar")}>Save</Menubar.Item>
			<Menubar.CheckboxGroup bind:value={menubarOptions}>
				<Menubar.GroupHeading>Menubar options</Menubar.GroupHeading>
				<Menubar.CheckboxItem id="menubar-first-option" value="first" closeOnSelect={false}>First option</Menubar.CheckboxItem>
				<Menubar.CheckboxItem id="menubar-second-option" value="second" closeOnSelect={false}>Second option</Menubar.CheckboxItem>
			</Menubar.CheckboxGroup>
			<Menubar.RadioGroup bind:value={menuMode}>
				<Menubar.RadioItem id="menubar-compact" value="compact">Compact</Menubar.RadioItem>
				<Menubar.RadioItem id="menubar-wide" value="wide">Wide</Menubar.RadioItem>
			</Menubar.RadioGroup>
		</Menubar.Content>
	</Menubar.Menu>
</Menubar.Root>
<output data-value="menu">{menu}</output>
<output data-value="menu-mode">{menuMode}</output>
<output data-value="active-menu">{activeMenu}</output>
<output data-value="context-options">{contextOptions.join(",")}</output>
<output data-value="menubar-options">{menubarOptions.join(",")}</output>

<Drawer.Root shouldScaleBackground={false} bind:open={drawer}>
	<Drawer.Trigger id="open-drawer">Open drawer</Drawer.Trigger>
	<Drawer.Content>
		<Drawer.Title>Preview drawer</Drawer.Title>
		<Drawer.Description>Information</Drawer.Description>
		<Drawer.Close id="close-drawer">Close drawer</Drawer.Close>
	</Drawer.Content>
</Drawer.Root>
<output data-value="drawer">{drawer}</output>
<Tooltip.Provider>
	<Tooltip.Root bind:open={tip}>
		<Tooltip.Trigger id="tip-trigger">Hint</Tooltip.Trigger>
		<Tooltip.Content>Keyboard hint</Tooltip.Content>
	</Tooltip.Root>
</Tooltip.Provider>
<HoverCard.Root bind:open={hover}>
	<HoverCard.Trigger id="hover-trigger" href="/profile">Profile</HoverCard.Trigger>
	<HoverCard.Content>Profile preview</HoverCard.Content>
</HoverCard.Root>
<button id="show-tip" type="button" onclick={() => (tip = !tip)}>Toggle hint</button>
<button id="show-hover" type="button" onclick={() => (hover = !hover)}>Toggle preview</button>

<section id="tour-first">First target</section>
<section id="tour-second">Second target</section>
<button id="start-tour" type="button" onclick={() => (tour = true)}>Start tour</button>
<Walkthrough.Root {steps} bind:open={tour} showOverlay={false} onComplete={() => completed++}>
	{#snippet children(context)}
		<h2>{context.currentStep?.title}</h2>
		<button id="tour-back" type="button" onclick={context.prev}>Back</button>
		<button id="tour-next" type="button" onclick={context.next}>{context.isLastStep ? "Finish" : "Next"}</button>
	{/snippet}
</Walkthrough.Root>
<output data-value="tour">{tour}:{completed}</output>

<Sonner.Root />
<button id="show-toast" type="button" onclick={() => toast.success("Changes saved")}>Show toast</button>
