// Executável nativo: Windows, Linux e macOS.
#![cfg_attr(target_os = "windows", windows_subsystem = "windows")]

use std::sync::Arc;

use Chattr::MyApp;
use eframe::egui;

fn main() -> eframe::Result {
    let decoded = image::load_from_memory(
        include_bytes!("../assets/chattr_mark.png"),
    )
    .expect("Não foi possível carregar o ícone do Chattr")
    .to_rgba8();

    let icon = egui::IconData {
        rgba: decoded.as_raw().clone(),
        width: decoded.width(),
        height: decoded.height(),
    };

    let options = eframe::NativeOptions {
        viewport: egui::ViewportBuilder::default()
            .with_title("Chattr")
            .with_icon(Arc::new(icon))
            .with_inner_size([1440.0, 900.0])
            .with_min_inner_size([1120.0, 720.0])
            .with_resizable(true),
        renderer: eframe::Renderer::Glow,
        ..Default::default()
    };

    eframe::run_native(
        "Chattr",
        options,
        Box::new(|cc| Ok(Box::new(MyApp::new(cc)))),
    )
}