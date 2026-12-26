<script lang="ts">
	import { Root as Toaster, toast } from "$xvelte/components/sonner/index.js";

	function saveReport() {
		toast.promise(new Promise<string>((resolve) => setTimeout(() => resolve("Report saved"), 900)), {
			loading: "Saving report…",
			success: (message) => message,
			error: "Could not save report"
		});
	}
</script>

<Toaster richColors />
<div class="flex flex-wrap gap-2">
	<button type="button" class="rounded-md border px-3 py-2" onclick={() => toast.success("Changes saved")}>Success</button>
	<button type="button" class="rounded-md border px-3 py-2" onclick={() => toast.error("Connection lost")}>Error</button>
	<button type="button" class="rounded-md border px-3 py-2" onclick={saveReport}>Save report</button>
	<button type="button" class="rounded-md border px-3 py-2" onclick={() => toast.dismiss()}>Dismiss</button>
</div>
