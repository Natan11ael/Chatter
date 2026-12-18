//! Inicialização e gerenciamento do aplicativo.

pub mod state;

use eframe::egui;

use crate::{assets::BrandAssets, theme, ui};

pub use state::{AppState, ChatFilter, Section};

pub struct ChattrApp {
    pub(crate) state: AppState,
    pub(crate) brand: BrandAssets,
}

pub type MyApp = ChattrApp;

impl ChattrApp {
    pub fn new(cc: &eframe::CreationContext<'_>) -> Self {
        theme::apply(&cc.egui_ctx);

        Self {
            state: AppState::default(),
            brand: BrandAssets::load(&cc.egui_ctx),
        }
    }
}

impl eframe::App for ChattrApp {
    fn update(
        &mut self,
        ctx: &egui::Context,
        _frame: &mut eframe::Frame,
    ) {
        ui::show(ctx, self);
    }
}