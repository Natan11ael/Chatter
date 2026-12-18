//! Interface exclusiva para Android.

use eframe::egui;

use crate::{
    app::{ChattrApp, ChatFilter, Section},
    theme,
};

use super::components;

pub fn show(ctx: &egui::Context, app: &mut ChattrApp) {
    render_header(ctx, app);
    render_bottom_navigation(ctx, app);
    render_content(ctx, app);
}

fn render_header(ctx: &egui::Context, app: &mut ChattrApp) {
    egui::TopBottomPanel::top("mobile_header")
        .frame(
            egui::Frame::new()
                .fill(theme::BG_NAV)
                .inner_margin(egui::Margin {
                    left: 16,
                    right: 16,
                    top: 22,
                    bottom: 10,
                }),
        )
        .show(ctx, |ui| {
            ui.horizontal(|ui| {
                components::brand_lockup(
                    ui,
                    &app.brand,
                    egui::vec2(105.0, 28.0),
                );

                ui.with_layout(
                    egui::Layout::right_to_left(egui::Align::Center),
                    |ui| {
                        let selected =
                            app.state.active_section == Section::Settings;

                        let response = ui.add_sized(
                            [38.0, 38.0],
                            egui::Button::new(
                                egui::RichText::new("⚙")
                                    .size(19.0)
                                    .color(if selected {
                                        theme::CYAN
                                    } else {
                                        theme::MUTED
                                    }),
                            )
                            .fill(egui::Color32::TRANSPARENT)
                            .stroke(egui::Stroke::NONE),
                        );

                        if response.clicked() {
                            app.state.navigate(if selected {
                                Section::Conversations
                            } else {
                                Section::Settings
                            });
                        }
                    },
                );
            });
        });
}

fn render_bottom_navigation(ctx: &egui::Context, app: &mut ChattrApp) {
    egui::TopBottomPanel::bottom("mobile_bottom_navigation")
        .frame(
            egui::Frame::new()
                .fill(theme::BG_NAV)
                .inner_margin(egui::Margin::symmetric(5, 7)),
        )
        .show(ctx, |ui| {
            ui.columns(4, |columns| {
                for (index, section) in Section::ALL.into_iter().enumerate() {
                    columns[index].vertical_centered(|ui| {
                        let selected =
                            app.state.active_section == section;

                        if components::nav_button(
                            ui,
                            section,
                            selected,
                            true,
                        ) {
                            app.state.navigate(section);
                        }
                    });
                }
            });
        });
}

fn render_content(ctx: &egui::Context, app: &mut ChattrApp) {
    let section = app.state.active_section;

    egui::CentralPanel::default()
        .frame(
            egui::Frame::new()
                .fill(theme::BG)
                .inner_margin(egui::Margin::symmetric(16, 18)),
        )
        .show(ctx, |ui| {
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

                ui.add_space(12.0);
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

                ui.add_space(10.0);
            }

            components::divider(ui);

            let available = ui.available_size();

            ui.allocate_ui_with_layout(
                available,
                egui::Layout::centered_and_justified(
                    egui::Direction::TopDown,
                ),
                |ui| {
                    components::empty_state(ui, section, true);
                },
            );
        });
}