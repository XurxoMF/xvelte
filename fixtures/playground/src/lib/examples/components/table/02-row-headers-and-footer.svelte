<script lang="ts">
	import * as Table from "$xvelte/components/table/index.js";
</script>

<Table.Root>
	<Table.Caption>Quarterly revenue in euros</Table.Caption>
	<Table.Header>
		<Table.Row>
			<Table.Head scope="col">Quarter</Table.Head>
			<Table.Head scope="col" class="text-right">Revenue</Table.Head>
		</Table.Row>
	</Table.Header>
	<Table.Body>
		<Table.Row>
			<Table.Head scope="row">Q1</Table.Head>
			<Table.Cell class="text-right">€42,000</Table.Cell>
		</Table.Row>
	</Table.Body>
	<Table.Footer>
		<Table.Row>
			<Table.Cell>Total</Table.Cell>
			<Table.Cell class="text-right">€42,000</Table.Cell>
		</Table.Row>
	</Table.Footer>
</Table.Root>
