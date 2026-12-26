<script lang="ts">
	import * as Textarea from "$xvelte/components/textarea/index.js";

	let bio = $state("");
</script>

<label for="bio">Biography</label>
<p id="bio-help" class="text-sm text-muted-foreground">Maximum 240 characters.</p>
<Textarea.Root id="bio" bind:value={bio} maxlength={240} aria-describedby="bio-help" />
<p class="text-sm">{bio.length}/240</p>
