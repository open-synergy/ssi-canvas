/* Copyright 2026 OpenSynergy Indonesia
 * Copyright 2026 PT. Simetri Sinergi Indonesia
 * License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl). */
odoo.define("ssi_sale_canvas.sale_canvas_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    var openCanvasList = function () {
        return [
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
        ];
    };

    // IK: docs/sale_canvas/01-create.md
    tour.register(
        "ssi_sale_canvas_sale_canvas_create",
        {
            test: true,
            url: "/web",
        },
        [].concat(openCanvasList(), [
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
                content: "Type the Type",
                trigger: ".o_field_many2one[name='type_id'] input",
                run: "text TOUR SCV Type Create",
            },
            {
                content: "Pick the Type",
                trigger:
                    ".ui-autocomplete .ui-menu-item a:contains(TOUR SCV Type Create)",
                in_modal: false,
            },
            {
                content: "Type the Currency",
                trigger: ".o_field_many2one[name='currency_id'] input",
                run: "text USD",
            },
            {
                content: "Pick the Currency",
                trigger:
                    ".ui-autocomplete .ui-menu-item a:contains(USD):not(:contains(Create))",
                in_modal: false,
            },
            {
                content: "Type the Pricelist",
                trigger: ".o_field_many2one[name='pricelist_id'] input",
                run: "text TOUR SCV Pricelist",
            },
            {
                content: "Pick the Pricelist",
                trigger:
                    ".ui-autocomplete .ui-menu-item a:contains(TOUR SCV Pricelist)",
                in_modal: false,
            },
            {
                content: "Type the Salesperson",
                trigger: ".o_field_many2one[name='salesperson_id'] input",
                run: "text TOUR SCV Salesperson",
            },
            {
                content: "Pick the Salesperson",
                trigger:
                    ".ui-autocomplete .ui-menu-item a:contains(TOUR SCV Salesperson)",
                in_modal: false,
            },
            {
                content: "Open the Details tab",
                trigger: ".o_notebook .nav-link:contains(Details)",
            },
            {
                content: "Add a line",
                trigger:
                    ".o_field_x2many[name='line_ids'] .o_field_x2many_list_row_add a",
            },
            {
                content: "The line dialog is open",
                trigger: ".o_form_view",
                extra_trigger: ".modal-dialog",
                run: function () {
                    // Assertion only.
                },
            },
            {
                content: "Type the Product",
                trigger: ".o_field_many2one[name='product_id'] input",
                run: "text TOUR SCV Product",
            },
            {
                content: "Pick the Product",
                trigger: ".ui-autocomplete .ui-menu-item a:contains(TOUR SCV Product)",
                in_modal: false,
            },
            {
                content: "Fill the Description",
                trigger: "[name='name']",
                run: "text TOUR SCV Line",
            },
            {
                content: "Fill the Quantity",
                trigger: "input[name='uom_quantity']",
                run: "text 5",
            },
            {
                content: "Type the UoM",
                trigger: ".o_field_many2one[name='uom_id'] input",
                run: "text Units",
            },
            {
                content: "Pick the UoM",
                trigger: ".ui-autocomplete .ui-menu-item a:contains(Units)",
                in_modal: false,
            },
            {
                content: "Save and close the line",
                trigger: ".modal-footer button.btn-primary",
            },
            {
                content: "The dialog is closed",
                trigger: "body:not(:has(.modal))",
                run: function () {
                    // Assertion only.
                },
            },
            {
                content: "Open the Procurement tab",
                trigger: ".o_notebook .nav-link:contains(Procurement)",
            },
            {
                content: "Type the outbound Warehouse",
                trigger:
                    ".tab-pane.active .o_field_many2one[name='outbound_warehouse_id'] input",
                run: "text TOUR SCV Warehouse",
            },
            {
                content: "Pick the outbound Warehouse",
                trigger:
                    ".ui-autocomplete .ui-menu-item a:contains(TOUR SCV Warehouse)",
                in_modal: false,
            },
            {
                content: "Type the outbound Location",
                trigger:
                    ".tab-pane.active .o_field_many2one[name='outbound_location_id'] input",
                run: "text TSCV/Stock",
            },
            {
                content: "Pick the outbound Location",
                trigger: ".ui-autocomplete .ui-menu-item a:contains(TSCV/Stock)",
                in_modal: false,
            },
            {
                content: "Type the outbound Route",
                trigger:
                    ".tab-pane.active .o_field_many2one[name='outbound_route_id'] input",
                run: "text TOUR SCV Out Route",
            },
            {
                content: "Pick the outbound Route",
                trigger:
                    ".ui-autocomplete .ui-menu-item a:contains(TOUR SCV Out Route)",
                in_modal: false,
            },
            {
                content: "Type the Sales Route",
                trigger: ".tab-pane.active .o_field_many2one[name='route_id'] input",
                run: "text TOUR SCV Sales Route",
            },
            {
                content: "Pick the Sales Route",
                trigger:
                    ".ui-autocomplete .ui-menu-item a:contains(TOUR SCV Sales Route)",
                in_modal: false,
            },
            {
                content: "Type the inbound Warehouse",
                trigger:
                    ".tab-pane.active .o_field_many2one[name='inbound_warehouse_id'] input",
                run: "text TOUR SCV Warehouse",
            },
            {
                content: "Pick the inbound Warehouse",
                trigger:
                    ".ui-autocomplete .ui-menu-item a:contains(TOUR SCV Warehouse)",
                in_modal: false,
            },
            {
                content: "Type the inbound Location",
                trigger:
                    ".tab-pane.active .o_field_many2one[name='inbound_location_id'] input",
                run: "text TSCV/Stock",
            },
            {
                content: "Pick the inbound Location",
                trigger: ".ui-autocomplete .ui-menu-item a:contains(TSCV/Stock)",
                in_modal: false,
            },
            {
                content: "Type the inbound Route",
                trigger:
                    ".tab-pane.active .o_field_many2one[name='inbound_route_id'] input",
                run: "text TOUR SCV In Route",
            },
            {
                content: "Pick the inbound Route",
                trigger: ".ui-autocomplete .ui-menu-item a:contains(TOUR SCV In Route)",
                in_modal: false,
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
            {
                content: "Status is draft",
                trigger:
                    ".o_statusbar_status .o_arrow_button[data-value='draft'].btn-primary",
                run: function () {
                    // Assertion only.
                },
            },
        ])
    );

    // IK: docs/sale_canvas/04-confirm.md
    tour.register(
        "ssi_sale_canvas_sale_canvas_confirm",
        {
            test: true,
            url: "/web",
        },
        [].concat(openCanvasList(), [
            {
                content: "Open the canvas",
                trigger:
                    ".o_data_row:contains(TOUR SCV Type Confirm) .o_data_cell:first",
                extra_trigger: ".o_list_view",
            },
            {
                content: "The canvas is open",
                trigger: ".o_form_view",
                run: function () {
                    // Assertion only.
                },
            },
            {
                content: "Click Confirm",
                trigger: ".o_statusbar_buttons button:enabled:contains('Confirm')",
                extra_trigger: ".o_form_view",
            },
            {
                content: "Confirm the dialog",
                trigger: ".modal-footer button.btn-primary",
            },
            {
                content: "The dialog is closed",
                trigger: "body:not(:has(.modal))",
                run: function () {
                    // Assertion only.
                },
            },
            {
                content: "Status is confirm",
                trigger:
                    ".o_statusbar_status .o_arrow_button[data-value='confirm'].btn-primary",
                run: function () {
                    // Assertion only.
                },
            },
        ])
    );

    // IK: docs/sale_canvas/05-approve.md
    tour.register(
        "ssi_sale_canvas_sale_canvas_approve",
        {
            test: true,
            url: "/web",
        },
        [].concat(openCanvasList(), [
            {
                content: "Open the canvas",
                trigger:
                    ".o_data_row:contains(TOUR SCV Type Approve) .o_data_cell:first",
                extra_trigger: ".o_list_view",
            },
            {
                content: "The canvas is open",
                trigger: ".o_form_view",
                run: function () {
                    // Assertion only.
                },
            },
            {
                content: "Click Approve",
                trigger: ".o_statusbar_buttons button:enabled:contains('Approve')",
                extra_trigger: ".o_form_view",
            },
            {
                content: "Confirm the dialog",
                trigger: ".modal-footer button.btn-primary",
            },
            {
                content: "The dialog is closed",
                trigger: "body:not(:has(.modal))",
                run: function () {
                    // Assertion only.
                },
            },
            {
                content: "Status is open",
                trigger:
                    ".o_statusbar_status .o_arrow_button[data-value='open'].btn-primary",
                run: function () {
                    // Assertion only.
                },
            },
        ])
    );

    // IK: docs/sale_canvas/10-cancel.md
    tour.register(
        "ssi_sale_canvas_sale_canvas_cancel",
        {
            test: true,
            url: "/web",
        },
        [].concat(openCanvasList(), [
            {
                content: "Open the canvas",
                trigger:
                    ".o_data_row:contains(TOUR SCV Type Cancel) .o_data_cell:first",
                extra_trigger: ".o_list_view",
            },
            {
                content: "The canvas is open",
                trigger: ".o_form_view",
                run: function () {
                    // Assertion only.
                },
            },
            {
                content: "Click Cancel",
                trigger: ".o_statusbar_buttons button:enabled:contains('Cancel')",
                extra_trigger: ".o_form_view",
            },
            {
                content: "Select the Reason",
                trigger:
                    ".o_field_widget[name='cancel_reason_id'] .o_radio_item label:contains(TOUR SCV Cancel Reason)",
            },
            {
                content: "Confirm the wizard",
                trigger: ".modal-footer button[name='action_confirm']",
            },
            {
                content: "Confirm the dialog",
                trigger: ".modal-footer button.btn-primary",
            },
            {
                content: "The dialog is closed",
                trigger: "body:not(:has(.modal))",
                run: function () {
                    // Assertion only.
                },
            },
            {
                content: "Status is cancel",
                trigger:
                    ".o_statusbar_status .o_arrow_button[data-value='cancel'].btn-primary",
                run: function () {
                    // Assertion only.
                },
            },
        ])
    );
});
