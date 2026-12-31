/* Copyright 2026 OpenSynergy Indonesia
 * Copyright 2026 PT. Simetri Sinergi Indonesia
 * License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl). */
odoo.define("ssi_sale_canvas.sale_canvas_type_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    var openTypeList = function () {
        return [
            tour.stepUtils.showAppsMenuItem(),
            {
                content: "Open the Sales app",
                trigger: '.o_app[data-menu-xmlid="sale.sale_menu_root"]',
            },
            {
                content: "Open the menu section",
                trigger: '.o_menu_sections [data-menu-xmlid="sale.menu_sale_config"]',
            },
            {
                content: "Open the menu entry",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_sale_canvas.sale_canvas_type_menu"]',
            },
            {
                content: "The list is loaded",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(Sales Canvas Types)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },
        ];
    };

    // IK: docs/sale_canvas_type/01-create.md
    tour.register(
        "ssi_sale_canvas_sale_canvas_type_create",
        {
            test: true,
            url: "/web",
        },
        [].concat(openTypeList(), [
            {
                content: "Click Create",
                trigger: ".o_list_button_add",
                extra_trigger: ".o_list_view",
            },
            {
                content: "The form is editable",
                trigger: ".o_form_view.o_form_editable",
                run: function () {
                    // Assertion only.
                },
            },
            {
                content: "Fill the Name",
                trigger: "input[name='name']",
                run: "text TOUR SCV Type New",
            },
            {
                content: "Fill the Code",
                trigger: "input[name='code']",
                run: "text TSCVNEW",
            },
            {
                content: "Click Save",
                trigger: ".o_form_button_save",
            },
            {
                content: "The record is saved",
                trigger: ".o_form_view.o_form_readonly",
                run: function () {
                    // Assertion only.
                },
            },
        ])
    );
});
