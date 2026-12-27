<script lang="ts">
	import * as Select from "../components/select/index.js";

	let {
		items: dateItems,
		value,
		label,
		valueLabel,
		disabled,
		slotName,
		onchange
	}: {
		items: { value: number; label: string }[];
		value: number;
		label: string;
		valueLabel: string;
		disabled: boolean;
		slotName: string;
		onchange: (value: number) => void;
	} = $props();

	const items = $derived(dateItems.map(({ value, label }) => ({ value: String(value), label })));
</script>

<Select.Root type="single" value={String(value)} {items} disabled={disabled || items.length === 0} onValueChange={(value) => onchange(Number(value))}>
	<Select.Trigger data-slot={slotName} aria-label={label} size="sm" class="data-[size=sm]:h-(--cell-size)">
		{items.find((item) => item.value === String(value))?.label ?? valueLabel}
	</Select.Trigger>
	<Select.Content aria-label={label} class="max-h-60">
		{#each items as item (item.value)}
			<Select.Item {...item} />
		{/each}
	</Select.Content>
</Select.Root>
