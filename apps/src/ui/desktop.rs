//! Interface exclusiva para Windows, Linux e macOS.

use eframe::egui;

use crate::{
    app::{ChattrApp, ChatFilter, Section},
    theme,
};

use super::components;

const NAV_WIDTH: f32 = 68.0;
const LIST_WIDTH: f32 = 310.0;

pub fn show(ctx: &egui::Context, app: &mut ChattrApp) {
    render_navigation(ctx, app);
    render_list_panel(ctx, app);
    render_workspace(ctx, app);
}

fn render_navigation(ctx: &egui::Context, app: &mut ChattrApp) {
    egui::SidePanel::left("desktop_navigation")
        .exact_width(NAV_WIDTH)
        .resizable(false)
        .frame(
            egui::Frame::new()
                .fill(theme::BG_NAV)
                .inner_margin(egui::Margin::symmetric(8, 14)),
        )
        .show(ctx, |ui| {
            ui.vertical_centered(|ui| {
                ui.add(
                    egui::Image::new((
                        app.brand.mark.id(),
                        egui::vec2(38.0, 38.0),
                    ))
                    .fit_to_exact_size(egui::vec2(38.0, 38.0)),
                );

                ui.add_space(25.0);

                for section in Section::ALL {
                    let selected = app.state.active_section == section;

                    if components::nav_button(
                        ui,
                        section,
                        selected,
                        false,
                    ) {
                        app.state.navigate(section);
                    }

                    ui.add_space(5.0);
                }
            });

            ui.with_layout(
                egui::Layout::bottom_up(egui::Align::Center),
                |ui| {
                    let selected =
                        app.state.active_section == Section::Settings;

                    if components::nav_button(
                        ui,
                        Section::Settings,
                        selected,
                        false,
                    ) {
                        app.state.navigate(Section::Settings);
                    }
                },
            );
        });
}

fn render_list_panel(ctx: &egui::Context, app: &mut ChattrApp) {
    let section = app.state.active_section;

    egui::SidePanel::left("desktop_content_list")
        .exact_width(LIST_WIDTH)
        .resizable(false)
        .frame(
            egui::Frame::new()
                .fill(theme::BG_PANEL)
                .inner_margin(egui::Margin {
                    left: 19,
                    right: 19,
                    top: 21,
                    bottom: 15,
                }),
        )
        .show(ctx, |ui| {
            components::brand_lockup(
                ui,
                &app.brand,
                egui::vec2(112.0, 26.0),
            );

            ui.add_space(25.0);

            components::section_heading(
                ui,
                section.title(),
                None,
            );

            ui.add_space(17.0);

            if section != Section::Settings {
                components::search_box(
                    ui,
                    &mut app.state.search_query,
                    section.search_hint(),
                );

                ui.add_space(14.0);
            }

            if section == Section::Conversations {
                ui.horizontal_wrapped(|ui| {
                    for filter in ChatFilter::ALL {
                        let selected =
                            app.state.active_filter == filter;

                        if components::filter_chip(
                            ui,
                            filter.title(),
                            selected,
                        ) {
                            app.state.active_filter = filter;
                        }
                    }
                });

                ui.add_space(12.0);
            }

            components::divider(ui);

            ui.add_space(15.0);

            ui.vertical_centered(|ui| {
                ui.add_space(55.0);

                ui.label(
                    egui::RichText::new("—")
                        .size(24.0)
                        .color(theme::MUTED),
                );

                ui.add_space(8.0);

                ui.label(
                    egui::RichText::new("Nada por aqui ainda")
                        .size(13.0)
                        .strong()
                        .color(theme::TEXT),
                );

                ui.add_space(5.0);

                ui.label(
                    egui::RichText::new(list_empty_description(section))
                        .size(11.0)
                        .color(theme::MUTED),
                );
            });
        });
}

fn render_workspace(ctx: &egui::Context, app: &mut ChattrApp) {
    let section = app.state.active_section;

    egui::CentralPanel::default()
        .frame(
            egui::Frame::new()
                .fill(theme::BG)
                .inner_margin(egui::Margin::symmetric(32, 25)),
        )
        .show(ctx, |ui| {
            ui.horizontal(|ui| {
                ui.label(
                    egui::RichText::new(section.title())
                        .size(13.0)
                        .color(theme::MUTED),
                );

                ui.with_layout(
                    egui::Layout::right_to_left(egui::Align::Center),
                    |ui| {
                        ui.label(
                            egui::RichText::new("CHATTR")
                                .size(10.0)
                                .strong()
                                .color(theme::MUTED),
                        );
                    },
                );
            });

            components::divider(ui);

            let available = ui.available_size();

            ui.allocate_ui_with_layout(
                available,
                egui::Layout::centered_and_justified(
                    egui::Direction::TopDown,
                ),
                |ui| {
                    components::empty_state(ui, section, false);
                },
            );
        });
}

fn list_empty_description(section: Section) -> &'static str {
    match section {
        Section::Conversations => "Suas conversas aparecerão aqui.",
        Section::Updates => "Nenhuma atualização disponível.",
        Section::Communities => "Nenhuma comunidade disponível.",
        Section::Calls => "Nenhuma ligação recente.",
        Section::Settings => "As opções aparecerão aqui.",
    }
}