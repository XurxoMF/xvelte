#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

#[path = "../../../../native/tauri/file_system.rs"]
mod file_system;

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_fs::init())
        .invoke_handler(tauri::generate_handler![file_system::set_path_permissions])
        .run(tauri::generate_context!())
        .expect("error running xvelte consumer fixture");
}
