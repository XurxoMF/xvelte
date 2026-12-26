import type { Component } from "svelte";

export const categories = [
	{ id: "components", label: "Components" },
	{ id: "attachments", label: "Attachments" },
	{ id: "hooks", label: "Hooks" },
	{ id: "styles", label: "Styles" },
	{ id: "utilities", label: "Utilities" }
];

const modules = import.meta.glob<{ default: Component }>("./examples/*/*/*.svelte");

export const examples = Object.entries(modules)
	.map(([path, load]) => {
		const [, , category, slug, filename] = path.split("/");
		const name = filename.replace(/\.svelte$/, "");
		return { category, slug, name, load };
	})
	.sort((a, b) => a.slug.localeCompare(b.slug) || a.name.localeCompare(b.name));

export const pages = Array.from(new Map(examples.map(({ category, slug }) => [`${category}/${slug}`, { category, slug }])).values());
