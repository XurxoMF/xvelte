<script lang="ts">
	import * as Tooltip from "$xvelte/components/tooltip/index.js";
	import * as Sidebar from "$xvelte/components/sidebar/index.js";

	let selected = $state("Dashboard");
	let search = $state("");

	const links = [
		{ label: "Dashboard", icon: "D" },
		{ label: "Projects", icon: "P" },
		{ label: "Settings", icon: "S" }
	];
</script>

<Tooltip.Provider delayDuration={500}>
	<Sidebar.Provider class="h-96 min-h-0 overflow-hidden rounded-lg border">
		<Sidebar.Root collapsible="icon">
			<Sidebar.Header>
				<strong class="px-2">Workspace</strong>
				<Sidebar.Input placeholder="Filter navigation" aria-label="Filter navigation" bind:value={search} />
			</Sidebar.Header>

			<Sidebar.Content>
				<Sidebar.Group>
					<Sidebar.GroupLabel>Navigation</Sidebar.GroupLabel>
					<Sidebar.GroupAction aria-label="Add project" onclick={() => (selected = "Add project")}>+</Sidebar.GroupAction>
					<Sidebar.GroupContent>
						<Sidebar.Menu>
							{#each links.filter(({ label }) => label.toLowerCase().includes(search.toLowerCase())) as link (link.label)}
								<Sidebar.MenuItem>
									<Sidebar.MenuButton tooltipContent={link.label} isActive={selected === link.label} onclick={() => (selected = link.label)}>
										<span aria-hidden="true">{link.icon}</span>
										<span>{link.label}</span>
									</Sidebar.MenuButton>
									{#if link.label === "Projects"}
										<Sidebar.MenuBadge class="mr-6">2</Sidebar.MenuBadge>
										<Sidebar.MenuAction aria-label="Add another project" onclick={() => (selected = "Add project")}>+</Sidebar.MenuAction>
										<Sidebar.MenuSub>
											<Sidebar.MenuSubItem>
												<Sidebar.MenuSubButton href="#sidebar-selection" onclick={() => (selected = "Atlas")}>Atlas</Sidebar.MenuSubButton>
											</Sidebar.MenuSubItem>
											<Sidebar.MenuSubItem>
												<Sidebar.MenuSubButton href="#sidebar-selection" onclick={() => (selected = "Harbor")}>Harbor</Sidebar.MenuSubButton>
											</Sidebar.MenuSubItem>
										</Sidebar.MenuSub>
									{/if}
								</Sidebar.MenuItem>
							{/each}
						</Sidebar.Menu>
					</Sidebar.GroupContent>
				</Sidebar.Group>
			</Sidebar.Content>

			<Sidebar.Separator />
			<Sidebar.Footer>Signed in</Sidebar.Footer>
			<Sidebar.Rail />
		</Sidebar.Root>

		<Sidebar.Inset>
			<header class="flex h-12 items-center gap-2 border-b px-4">
				<Sidebar.Trigger />
				<h2>Workspace preview</h2>
			</header>

			<p id="sidebar-selection" class="min-h-0 flex-1 p-4" aria-live="polite">{selected}</p>
		</Sidebar.Inset>
	</Sidebar.Provider>
</Tooltip.Provider>
