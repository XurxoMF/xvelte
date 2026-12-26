<script lang="ts">
	import * as Footnote from "$xvelte/components/footnote/index.js";
</script>

<article>
	<p>
		The bundle is smaller than the previous release<Footnote.Reference id="bundle-reference" href="#bundle-note" number={1} />.
	</p>

	<Footnote.Root>
		<Footnote.List>
			<Footnote.Item id="bundle-note">
				The comparison excludes source maps and development-only code.
				<Footnote.BackReference href="#bundle-reference" number={1} />
			</Footnote.Item>
		</Footnote.List>
	</Footnote.Root>
</article>
