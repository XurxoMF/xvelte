<script lang="ts">
	import { Chart as LayerChart } from "layerchart";
	import * as Chart from "../../../src/lib/components/chart/index.js";
	import { LocalizationProvider } from "../../../src/lib/localization/index.js";

	const datum = { period: 2026, requests: 12345, missing: undefined };
	const config = { requests: { label: "Total requests", color: "#123456" } } satisfies Chart.ChartConfig;
	const series = [
		{ key: "requests", label: "Requests" },
		{ key: "missing", label: "Missing series" }
	];
</script>

<LocalizationProvider locale="de-DE">
	<Chart.Container {config}>
		<LayerChart data={[datum]} x="period" y="requests" width={320} height={180} {series} tooltipContext>
			{#snippet children({ context })}
				<button type="button" id="show-tooltip" onclick={() => context.tooltip.show({ data: datum })}>Show tooltip</button>
				<Chart.Tooltip id="default-tooltip" />
				<Chart.Tooltip id="custom-tooltip" labelKey="requests" labelFormatter={(label, payload) => `${label} (${payload.length})`}>
					{#snippet formatter({ value, name, item, index, payload })}
						<span data-series={item.key}>{name}: {String(value)} ({index + 1}/{payload.length})</span>
					{/snippet}
				</Chart.Tooltip>
			{/snippet}
		</LayerChart>
	</Chart.Container>
</LocalizationProvider>
