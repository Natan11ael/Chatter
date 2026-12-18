//! Componentes visuais compartilhados.

use eframe::egui;

use crate::{app::Section, theme};

pub fn brand_lockup(
    ui: &mut egui::Ui,
    brand: &crate::assets::BrandAssets,
    size: egui::Vec2,
) {
    ui.horizontal(|ui| {
        ui.add(
            egui::Image::new((brand.mark.id(), egui::vec2(size.y, size.y)))
                .fit_to_exact_size(egui::vec2(size.y, size.y)),
        );

        ui.add_space(7.0);

        ui.add(
            egui::Image::new((brand.wordmark.id(), size))
                .fit_to_exact_size(size),
        );
    });
}

pub fn nav_button(
    ui: &mut egui::Ui,
    section: Section,
    selected: bool,
    mobile: bool,
) -> bool {
    let color = if selected { theme::CYAN } else { theme::MUTED };

    if mobile {
        let response = ui.add_sized(
            [66.0, 39.0],
            egui::Button::new(
                egui::RichText::new(section.icon())
                    .size(21.0)
                    .color(color),
            )
            .fill(if selected {
                theme::BG_HOVER
            } else {
                egui::Color32::TRANSPARENT
            })
            .stroke(egui::Stroke::NONE),
        );

        let clicked = response.clicked();

        ui.label(
            egui::RichText::new(section.title())
                .size(9.0)
                .color(color),
        );

        clicked
    } else {
        let response = ui.add_sized(
            [52.0, 48.0],
            egui::Button::new(
                egui::RichText::new(section.icon())
                    .size(21.0)
                    .color(color),
            )
            .fill(if selected {
                theme::BG_HOVER
            } else {
                egui::Color32::TRANSPARENT
            })
            .stroke(egui::Stroke::NONE),
        );

        response.on_hover_text(section.title()).clicked()
    }
}

pub fn search_box(
    ui: &mut egui::Ui,
    query: &mut String,
    hint: &str,
) {
    egui::Frame::new()
        .fill(theme::BG_INPUT)
        .corner_radius(egui::CornerRadius::same(8))
        .inner_margin(egui::Margin::symmetric(11, 9))
        .show(ui, |ui| {
            ui.horizontal(|ui| {
                ui.label(
                    egui::RichText::new("⌕")
                        .size(18.0)
                        .color(theme::MUTED),
                );

                ui.add(
                    egui::TextEdit::singleline(query)
                        .hint_text(hint)
                        .frame(false)
                        .desired_width(ui.available_width()),
                );
            });
        });
}

pub fn empty_state(
    ui: &mut egui::Ui,
    section: Section,
    compact: bool,
) {
    ui.vertical_centered(|ui| {
        ui.label(
            egui::RichText::new(section.icon())
                .size(if compact { 29.0 } else { 38.0 })
                .color(theme::MUTED),
        );

        ui.add_space(12.0);

        ui.label(
            egui::RichText::new(section.empty_title())
                .size(if compact { 16.0 } else { 20.0 })
                .strong()
                .color(theme::TEXT),
        );

        ui.add_space(5.0);

        ui.label(
            egui::RichText::new(section.empty_description())
                .size(if compact { 11.0 } else { 13.0 })
                .color(theme::MUTED),
        );
    });
}

pub fn filter_chip(
    ui: &mut egui::Ui,
    label: &str,
    selected: bool,
) -> bool {
    let color = if selected {
        theme::CYAN
    } else {
        theme::MUTED
    };

    ui.add(
        egui::Button::new(
            egui::RichText::new(label)
                .size(11.5)
                .color(color),
        )
        .fill(if selected {
            theme::BG_HOVER
        } else {
            egui::Color32::TRANSPARENT
        })
        .stroke(egui::Stroke::NONE)
        .corner_radius(egui::CornerRadius::same(7)),
    )
    .clicked()
}

pub fn section_heading(
    ui: &mut egui::Ui,
    title: &str,
    subtitle: Option<&str>,
) {
    ui.vertical(|ui| {
        ui.label(
            egui::RichText::new(title)
                .size(22.0)
                .strong()
                .color(theme::TEXT),
        );

        if let Some(subtitle) = subtitle {
            ui.label(
                egui::RichText::new(subtitle)
                    .size(12.0)
                    .color(theme::MUTED),
            );
        }
    });
}

pub fn divider(ui: &mut egui::Ui) {
    ui.add_space(3.0);
    ui.separator();
    ui.add_space(3.0);
}