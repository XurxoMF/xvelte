import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

// Prefer Node for the Svelte declaration mapper when available, while supporting Bun-only development environments.
const buildArgs = Bun.which("node") ? ["run", "build"] : ["--bun", "run", "build"];
const build = Bun.spawnSync([process.execPath, ...buildArgs], { stdout: "inherit", stderr: "inherit" });
if (build.exitCode !== 0) process.exit(build.exitCode);
mkdirSync("build", { recursive: true });
const packed = Bun.spawnSync([process.execPath, "pm", "pack", "--destination", "build"], { stdout: "inherit", stderr: "inherit" });
if (packed.exitCode !== 0) process.exit(packed.exitCode);
const { name, version } = JSON.parse(readFileSync("package.json", "utf8"));
const archive = `build/${name.replace(/^@/, "").replace("/", "-")}-${version}.tgz`;
copyFileSync(archive, "build/xvelte.tgz");
