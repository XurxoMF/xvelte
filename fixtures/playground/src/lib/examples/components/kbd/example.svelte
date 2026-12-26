<script lang="ts">
	import * as Kbd from "$xvelte/components/kbd/index.js";
</script>

<p>
	Save with
	<Kbd.Group aria-label="Control plus S">
		<Kbd.Key>Ctrl</Kbd.Key>
		<span aria-hidden="true">+</span>
		<Kbd.Key>S</Kbd.Key>
	</Kbd.Group>
	or <Kbd.Key aria-label="Enter">↵</Kbd.Key>.
</p>
