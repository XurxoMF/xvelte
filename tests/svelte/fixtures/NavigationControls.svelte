<script lang="ts">
	import * as Accordion from "../../../src/lib/components/accordion/index.js";
	import * as Breadcrumb from "../../../src/lib/components/breadcrumb/index.js";
	import * as Collapsible from "../../../src/lib/components/collapsible/index.js";
	import * as Pagination from "../../../src/lib/components/pagination/index.js";
	import * as Tabs from "../../../src/lib/components/tabs/index.js";
	import * as TreeView from "../../../src/lib/components/tree-view/index.js";

	let accordion = $state("first");
	let tab = $state("overview");
	let page = $state(1);
	let open = $state(false);
	let folderOpen = $state(true);
	let file = $state("");
</script>

<Breadcrumb.Root>
	<Breadcrumb.List>
		<Breadcrumb.Item><Breadcrumb.Link href="/docs">Docs</Breadcrumb.Link></Breadcrumb.Item>
		<Breadcrumb.Separator />
		<Breadcrumb.Item><Breadcrumb.Page>Navigation</Breadcrumb.Page></Breadcrumb.Item>
	</Breadcrumb.List>
</Breadcrumb.Root>

<Tabs.Root bind:value={tab} activationMode="manual">
	<Tabs.List variant="line">
		<Tabs.Trigger id="tab-overview" value="overview">Overview</Tabs.Trigger>
		<Tabs.Trigger value="disabled" disabled>Disabled</Tabs.Trigger>
		<Tabs.Trigger id="tab-details" value="details">Details</Tabs.Trigger>
	</Tabs.List>
	<Tabs.Content value="overview">Overview panel</Tabs.Content>
	<Tabs.Content value="details">Details panel</Tabs.Content>
</Tabs.Root>

<Accordion.Root type="single" bind:value={accordion}>
	<Accordion.Item value="first">
		<Accordion.Trigger id="accordion-first">First</Accordion.Trigger>
		<Accordion.Content>First panel</Accordion.Content>
	</Accordion.Item>
	<Accordion.Item value="second">
		<Accordion.Trigger id="accordion-second">Second</Accordion.Trigger>
		<Accordion.Content>Second panel</Accordion.Content>
	</Accordion.Item>
</Accordion.Root>

<Collapsible.Root bind:open>
	<Collapsible.Trigger id="disclosure">Notes</Collapsible.Trigger>
	<Collapsible.Content>Disclosed notes</Collapsible.Content>
</Collapsible.Root>

<TreeView.Root aria-label="Files">
	<TreeView.Folder name="Documents" bind:open={folderOpen}>
		{#snippet icon({ open: expanded })}<span data-folder-icon>{expanded ? "open" : "closed"}</span>{/snippet}
		<TreeView.File name="Readme" onclick={() => (file = "readme")} />
	</TreeView.Folder>
</TreeView.Root>

<Pagination.Root count={100} perPage={10} bind:page>
	{#snippet children({ pages, currentPage })}
		<Pagination.Content>
			<Pagination.Item><Pagination.Previous /></Pagination.Item>
			{#each pages as item (item.key)}
				<Pagination.Item>
					{#if item.type === "ellipsis"}
						<Pagination.Ellipsis />
					{:else}
						<Pagination.Link page={item} isActive={currentPage === item.value} />
					{/if}
				</Pagination.Item>
			{/each}
			<Pagination.Item><Pagination.Next /></Pagination.Item>
		</Pagination.Content>
	{/snippet}
</Pagination.Root>

<button id="last-page" type="button" onclick={() => (page = 10)}>Last page</button>
<output data-value="accordion">{accordion}</output>
<output data-value="tab">{tab}</output>
<output data-value="page">{page}</output>
<output data-value="open">{open}</output>
<output data-value="file">{file}</output>
