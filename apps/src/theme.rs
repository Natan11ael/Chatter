//! Tema minimalista do Chattr.

use eframe::egui;

pub const BG: egui::Color32 = egui::Color32::from_rgb(9, 14, 27);
pub const BG_NAV: egui::Color32 = egui::Color32::from_rgb(11, 17, 31);
pub const BG_PANEL: egui::Color32 = egui::Color32::from_rgb(14, 21, 37);
pub const BG_CARD: egui::Color32 = egui::Color32::from_rgb(19, 28, 46);
pub const BG_INPUT: egui::Color32 = egui::Color32::from_rgb(20, 29, 47);
pub const BG_HOVER: egui::Color32 = egui::Color32::from_rgb(27, 40, 61);

pub const CYAN: egui::Color32 = egui::Color32::from_rgb(65, 205, 225);
pub const BLUE: egui::Color32 = egui::Color32::from_rgb(55, 130, 225);
pub const PURPLE: egui::Color32 = egui::Color32::from_rgb(125, 100, 220);
pub const MAGENTA: egui::Color32 = egui::Color32::from_rgb(190, 100, 210);

pub const TEXT: egui::Color32 = egui::Color32::from_rgb(235, 241, 250);
pub const MUTED: egui::Color32 = egui::Color32::from_rgb(139, 153, 177);
pub const DIVIDER: egui::Color32 = egui::Color32::from_rgb(35, 47, 67);

pub fn apply(ctx: &egui::Context) {
    let mut style = (*ctx.style()).clone();

    style.visuals = egui::Visuals::dark();
    style.visuals.panel_fill = BG;
    style.visuals.window_fill = BG_PANEL;
    style.visuals.extreme_bg_color = BG_INPUT;
    style.visuals.faint_bg_color = BG_CARD;
    style.visuals.override_text_color = Some(TEXT);
    style.visuals.hyperlink_color = CYAN;

    style.visuals.selection.bg_fill = egui::Color32::from_rgb(35, 91, 115);
    style.visuals.selection.stroke = egui::Stroke::new(1.0, CYAN);

    style.visuals.widgets.noninteractive.bg_fill = BG;
    style.visuals.widgets.noninteractive.fg_stroke.color = TEXT;
    style.visuals.widgets.noninteractive.bg_stroke =
        egui::Stroke::new(0.0, egui::Color32::TRANSPARENT);

    style.visuals.widgets.inactive.bg_fill = BG_INPUT;
    style.visuals.widgets.inactive.fg_stroke.color = TEXT;
    style.visuals.widgets.inactive.bg_stroke =
        egui::Stroke::new(0.0, egui::Color32::TRANSPARENT);

    style.visuals.widgets.hovered.bg_fill = BG_HOVER;
    style.visuals.widgets.hovered.fg_stroke.color = TEXT;
    style.visuals.widgets.hovered.bg_stroke =
        egui::Stroke::new(1.0, DIVIDER);

    style.visuals.widgets.active.bg_fill = BG_HOVER;
    style.visuals.widgets.active.fg_stroke.color = CYAN;
    style.visuals.widgets.active.bg_stroke =
        egui::Stroke::new(1.0, CYAN);

    style.visuals.widgets.noninteractive.corner_radius =
        egui::CornerRadius::same(8);
    style.visuals.widgets.inactive.corner_radius =
        egui::CornerRadius::same(8);
    style.visuals.widgets.hovered.corner_radius =
        egui::CornerRadius::same(8);
    style.visuals.widgets.active.corner_radius =
        egui::CornerRadius::same(8);

    style.spacing.item_spacing = egui::vec2(8.0, 8.0);
    style.spacing.button_padding = egui::vec2(10.0, 7.0);
    style.spacing.text_edit_width = 220.0;
    style.animation_time = 0.12;

    ctx.set_style(style);
}