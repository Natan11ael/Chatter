//! Logos locais incorporados ao executável. Não dependem de rede ou arquivos externos.

use eframe::egui;

const WORDMARK_PNG: &[u8] = include_bytes!("../assets/chattr_wordmark.png");
const MARK_PNG: &[u8] = include_bytes!("../assets/chattr_mark.png");

pub struct BrandAssets {
    pub wordmark: egui::TextureHandle,
    pub mark: egui::TextureHandle,
}

impl BrandAssets {
    pub fn load(ctx: &egui::Context) -> Self {
        Self {
            wordmark: load_png(ctx, "chattr-wordmark", WORDMARK_PNG),
            mark: load_png(ctx, "chattr-mark", MARK_PNG),
        }
    }
}

fn load_png(ctx: &egui::Context, name: &'static str, bytes: &[u8]) -> egui::TextureHandle {
    let decoded = image::load_from_memory(bytes)
        .expect("Asset PNG do Chattr inválido")
        .to_rgba8();

    let size = [decoded.width() as usize, decoded.height() as usize];
    let image = egui::ColorImage::from_rgba_unmultiplied(size, decoded.as_raw());
    ctx.load_texture(name, image, egui::TextureOptions::LINEAR)
}
