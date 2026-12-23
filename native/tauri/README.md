# Tauri integration

The front-end classes are shipped in xvelte; Tauri configuration and Rust commands belong to the native application. Install the optional JS packages `@tauri-apps/api` and `@tauri-apps/plugin-fs` in your app. Install Tauri's CLI and initialize a Tauri 2 application if needed.

Add the Rust dependency `tauri-plugin-fs = "2"` to `src-tauri/Cargo.toml`. Copy the supplied `file_system.rs` into `src-tauri/src/modules/` and expose it with `pub mod file_system;` in `modules/mod.rs`. Register the plugin and command alongside your existing commands:

```rust
mod modules;

tauri::Builder::default()
    .plugin(tauri_plugin_fs::init())
    .invoke_handler(tauri::generate_handler![modules::file_system::set_path_permissions])
```

The command validates absolute paths, rejects parent components, validates the requested mode, and checks the filesystem plugin scope. On Unix it modifies permissions; on other platforms it preserves the portable no-op behavior after validation. The app must configure filesystem capabilities for allowed resources. Use only permissions and scopes needed by its feature set. Example for access to app data:

```json
{
	"identifier": "default",
	"description": "App filesystem access",
	"windows": ["main"],
	"permissions": ["core:default", "fs:default", "fs:allow-app-write-recursive"]
}
```

Set `frontendDist` to `../build/tauri`, `devUrl` to the Vite dev server, and the `beforeDevCommand`/`beforeBuildCommand` to the matching package-manager scripts. Build the static frontend with `index.html` fallback and relative asset paths. Do not copy app identifiers or CSP settings from other projects. Run native builds on the target operating system.
