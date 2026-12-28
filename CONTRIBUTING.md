# Contributing to Xvelte

## Local setup

From the repository root, install the locked dependencies and start the SvelteKit playground.

```sh
bun install --frozen-lockfile
bun run dev
```

See the [playground guide](fixtures/playground/README.md) for adding examples and [AGENTS.md](AGENTS.md) for repository conventions.

## Checks

```sh
bun run check
bun run lint
bun run test
```

## Package validation

```sh
bun run pack
bun run audit
```

Install `build/xvelte.tgz` in the [consumer fixture](fixtures/consumer/README.md) to exercise the public exports and build the SvelteKit SSR, SSG and SPA modes. The fixture guide also covers the Chromium smoke test. Run `bun run test:cli` to verify the packaged CLI and skill installation.
