//! Seleção da interface por plataforma.

pub mod components;

#[cfg(target_os = "android")]
pub mod mobile;

#[cfg(not(target_os = "android"))]
pub mod desktop;

use eframe::egui;

use crate::app::ChattrApp;

pub fn show(ctx: &egui::Context, app: &mut ChattrApp) {
    #[cfg(target_os = "android")]
    mobile::show(ctx, app);

    #[cfg(not(target_os = "android"))]
    desktop::show(ctx, app);
}