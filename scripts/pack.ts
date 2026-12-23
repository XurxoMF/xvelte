import { mkdirSync } from "node:fs";

const build = Bun.spawnSync([process.execPath, "--bun", "run", "build"], { stdout: "inherit", stderr: "inherit" });
if (build.exitCode !== 0) process.exit(build.exitCode);
mkdirSync("build", { recursive: true });
const packed = Bun.spawnSync([process.execPath, "pm", "pack", "--destination", "build"], { stdout: "inherit", stderr: "inherit" });
process.exit(packed.exitCode);
