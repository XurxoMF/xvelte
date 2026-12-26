<script lang="ts">
	import * as Breadcrumb from "$xvelte/components/breadcrumb/index.js";
</script>

<Breadcrumb.Root>
	<Breadcrumb.List>
		<Breadcrumb.Item>
			<Breadcrumb.Link href="/">Documentation</Breadcrumb.Link>
		</Breadcrumb.Item>

		<Breadcrumb.Separator>/</Breadcrumb.Separator>

		<Breadcrumb.Item>
			<Breadcrumb.Page>Installation</Breadcrumb.Page>
		</Breadcrumb.Item>
	</Breadcrumb.List>
</Breadcrumb.Root>
