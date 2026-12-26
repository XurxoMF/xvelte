<script lang="ts">
	import * as QrCode from "$xvelte/components/qr-code/index.js";
</script>

{#snippet logo()}
	<span aria-hidden="true" class="grid size-full place-items-center rounded-full bg-background text-xs font-bold">AC</span>
{/snippet}

<QrCode.Root value="https://example.com/acme" size={200} errorCorrection="H" {logo} logoSize={0.22} />
