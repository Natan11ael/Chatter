//! Núcleo compartilhado do Chattr.
//!
//! A lógica e a identidade visual são únicas. A interface é escolhida em tempo
//! de compilação: Android recebe a composição mobile; Windows e outros sistemas
//! desktop recebem a composição desktop.
#![allow(non_snake_case)]

mod app;
mod assets;
mod theme;
mod ui;

pub use app::MyApp;

// Entrada nativa do Android. Este símbolo é carregado pelo Activity do APK.
#[cfg(target_os = "android")]
#[unsafe(no_mangle)]
fn android_main(app: winit::platform::android::activity::AndroidApp) {
    let options = eframe::NativeOptions {
        android_app: Some(app),
        renderer: eframe::Renderer::Glow,
        ..Default::default()
    };

    if let Err(error) = eframe::run_native(
        "Chattr",
        options,
        Box::new(|cc| Ok(Box::new(MyApp::new(cc)))),
    ) {
        eprintln!("Falha ao iniciar o Chattr no Android: {error}");
    }
}
