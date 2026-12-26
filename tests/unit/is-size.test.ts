import { expect, it } from "vitest";
import { Is2xl, IsGreater, IsLg, IsMd, IsSm, IsSmaller, IsXl, IsXs } from "../../src/lib/hooks/is-size.svelte.js";

it("reports no matching viewport sizes during server rendering", () => {
	const queries = [new IsXs(), new IsSm(), new IsMd(), new IsLg(), new IsXl(), new Is2xl(), new IsSmaller(Is2xl), new IsGreater(IsXs)];

	expect(queries.map((query) => query.current)).toEqual(Array<boolean>(8).fill(false));
});
