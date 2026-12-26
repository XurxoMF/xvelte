<script lang="ts">
	import * as Card from "$xvelte/components/card/index.js";
	import * as WidgetGrid from "$xvelte/components/widget-grid/index.js";
</script>

<WidgetGrid.Root columns={12}>
	<WidgetGrid.Item id="sales" width={4} height={3} class="size-full">
		{#snippet child({ props })}
			<Card.Root {...props}>
				<WidgetGrid.DragHandle>
					{#snippet child({ props: handleProps })}
						<Card.Header {...handleProps}>
							<Card.Title>Sales</Card.Title>
						</Card.Header>
					{/snippet}
				</WidgetGrid.DragHandle>

				<Card.Content>€24,800 this month</Card.Content>
				<WidgetGrid.ResizeHandle>
					{#snippet child({ props: resizeProps })}
						<span {...resizeProps} class="rounded-full bg-primary ring-2 ring-background"></span>
					{/snippet}
				</WidgetGrid.ResizeHandle>
			</Card.Root>
		{/snippet}
	</WidgetGrid.Item>
</WidgetGrid.Root>
