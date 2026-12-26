<script lang="ts">
	import * as QrCode from "$xvelte/components/qr-code/index.js";

	let value = $state("Order 1042");
</script>

<label class="grid max-w-sm gap-1">
	<span>QR content</span>
	<input bind:value />
</label>

<QrCode.Root {value} size={180} />
