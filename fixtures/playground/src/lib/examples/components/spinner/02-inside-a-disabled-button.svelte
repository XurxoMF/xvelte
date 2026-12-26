<script lang="ts">
	import * as Spinner from "$xvelte/components/spinner/index.js";
</script>

<button type="button" disabled class="inline-flex items-center gap-2" aria-busy="true">
	<Spinner.Root aria-hidden="true" />
	Saving changes…
</button>
