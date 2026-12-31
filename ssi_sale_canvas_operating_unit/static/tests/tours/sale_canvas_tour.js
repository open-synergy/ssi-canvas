/* Copyright 2026 OpenSynergy Indonesia
 * Copyright 2026 PT. Simetri Sinergi Indonesia
 * License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl). */
odoo.define("ssi_sale_canvas_operating_unit.sale_canvas_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    // IK: docs/sale_canvas/01-create.md
    tour.register(
        "ssi_sale_canvas_operating_unit_sale_canvas_field_ou",
        {
            test: true,
            url: "/web",
        },
        [
            tour.stepUtils.showAppsMenuItem(),
            {
                content: "Open the Sales app",
                trigger: '.o_app[data-menu-xmlid="sale.sale_menu_root"]',
            },
            {
                content: "Open the menu section",
                trigger: '.o_menu_sections [data-menu-xmlid="sale.sale_order_menu"]',
            },
            {
                content: "Open the menu entry",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_sale_canvas.sale_canvas_menu"]',
            },
            {
                content: "The list is loaded",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(Sales Canvas)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },
            {
                content: "Click Create",
                trigger: ".o_list_button_add",
                extra_trigger: ".o_list_view",
            },
            {
                content: "The Operating Unit field is displayed",
                trigger: ".o_field_many2one[name='operating_unit_id']",
                extra_trigger: ".o_form_view.o_form_editable",
                run: function () {
                    // Assertion only.
                },
            },
            {
                content: "Type the Operating Unit",
                trigger: ".o_field_many2one[name='operating_unit_id'] input",
                run: "text TOUR SCVOU Unit",
            },
            {
                content: "Pick the Operating Unit",
                trigger:
                    ".ui-autocomplete .ui-menu-item a:contains(TOUR SCVOU Unit):not(:contains(Create))",
                in_modal: false,
            },
            {
                content: "The Operating Unit is filled in",
                trigger:
                    ".o_field_many2one[name='operating_unit_id'] input:propValueContains(TOUR SCVOU Unit)",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );
});
