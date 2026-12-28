# xvelte package development

- Reusable library source lives under `src/lib`, with components directly under `components/<slug>`. Preserve entry point namespaces, public types, bindable refs, slots, accessibility and existing documented behavior.
- Use runes, native component context, semantic CSS tokens and semantic icon imports from `xvelte:icons` within library components. Default icon mappings live in `src/lib/icons.ts`.
- Localizable library messages use the `xvelte_` prefix and the context-provided message functions. Keep the integrated English catalog and exported JSON synchronized.
- Keep the package independent of the consuming application's aliases, routes, generated Paraglide files and native shell.
- Every public component and standalone unit has an AI-facing reference under `skills/xvelte/references`; keep the catalog and examples consistent with public exports. Maintain application-specific changes in the consuming project.
- Run `bun run check`, `bun run build`, and `bun run lint`. Validate package changes using the packed tarball in `fixtures/consumer`. Do not publish without explicit authorization.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the local workflow.
