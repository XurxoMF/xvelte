import { error } from "@sveltejs/kit";
import { categories, examples } from "../../../lib/examples.js";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ params }) => {
	const category = categories.find(({ id }) => id === params.category);
	const matching = examples.filter((entry) => entry.category === params.category && entry.slug === params.slug);
	if (!category || !matching.length) error(404, "No examples found for this page.");

	const demos = await Promise.all(matching.map(async ({ name, load }) => ({ name, component: (await load()).default })));
	return { category, slug: params.slug, demos };
};
