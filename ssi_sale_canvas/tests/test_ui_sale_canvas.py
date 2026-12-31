# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo.tests import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiSaleCanvas(HttpSavepointCase):
    """Tour tests for the ``sale_canvas`` work instructions."""

    @classmethod
    def setUpClass(cls):
        """Create the master data and canvases each tour needs.

        Every canvas has its own canvas type so a tour can find its record
        by the type name in the list.
        """
        super().setUpClass()
        cls.admin = cls.env.ref("base.user_admin")
        cls.admin.write(
            {
                "groups_id": [
                    (4, cls.env.ref("sales_team.group_sale_manager").id),
                    (4, cls.env.ref("product.group_product_pricelist").id),
                    (4, cls.env.ref("ssi_sale_canvas.sale_canvas_user_group").id),
                    (4, cls.env.ref("ssi_sale_canvas.sale_canvas_validator_group").id),
                ]
            }
        )
        cls.warehouse = cls.env["stock.warehouse"].create(
            {"name": "TOUR SCV Warehouse", "code": "TSCV"}
        )
        cls.route_out = cls._create_route("TOUR SCV Out Route")
        cls.route_sales = cls._create_route("TOUR SCV Sales Route")
        cls.route_in = cls._create_route("TOUR SCV In Route")
        cls.salesperson = cls.env["res.users"].create(
            {
                "name": "TOUR SCV Salesperson",
                "login": "tour_scv_salesperson",
                "groups_id": [(6, 0, [cls.env.ref("base.group_user").id])],
            }
        )
        cls.salesperson.partner_id.canvas_location_id = cls.warehouse.lot_stock_id
        cls.pricelist = cls.env["product.pricelist"].create(
            {
                "name": "TOUR SCV Pricelist",
                "currency_id": cls.env.ref("base.USD").id,
            }
        )
        cls.product = cls.env["product.product"].create(
            {"name": "TOUR SCV Product", "type": "service"}
        )
        cls._create_type("TOUR SCV Type Create", "TSCVC1")
        cls.canvas_confirm = cls._create_canvas("TOUR SCV Type Confirm", "TSCVC2")
        cls.canvas_approve = cls._create_canvas("TOUR SCV Type Approve", "TSCVC3")
        cls.canvas_approve.with_user(cls.admin).action_confirm()
        cls._create_canvas("TOUR SCV Type Cancel", "TSCVC4")
        cls.env["base.cancel_reason"].create(
            {"name": "TOUR SCV Cancel Reason", "code": "/", "global_use": True}
        )

    @classmethod
    def _create_route(cls, name):
        """Create a route that applies to the tour warehouse.

        :param name: name of the route
        :return: ``stock.location.route`` record
        """
        return cls.env["stock.location.route"].create(
            {"name": name, "warehouse_ids": [(6, 0, cls.warehouse.ids)]}
        )

    @classmethod
    def _create_type(cls, name, code):
        """Create a canvas type limited to the tour records.

        The default selection allows records of every company, which the
        record rules then hide from the ``admin`` tour session.

        :param name: name of the type
        :param code: code of the type
        :return: ``sale_canvas_type`` record
        """
        allowed = {
            "inbound_warehouse": cls.warehouse,
            "outbound_warehouse": cls.warehouse,
            "inbound_location": cls.warehouse.lot_stock_id,
            "outbound_location": cls.warehouse.lot_stock_id,
            "inbound_route": cls.route_in,
            "outbound_route": cls.route_out,
            "route": cls.route_sales,
        }
        values = {"name": name, "code": code}
        for key, records in allowed.items():
            values[key + "_selection_method"] = "manual"
            values[key + "_ids"] = [(6, 0, records.ids)]
        return cls.env["sale_canvas_type"].create(values)

    @classmethod
    def _create_canvas(cls, type_name, code):
        """Create a draft canvas with its own type.

        :param type_name: name of the canvas type
        :param code: code of the canvas type
        :return: ``sale_canvas`` record
        """
        uom = cls.env.ref("uom.product_uom_unit")
        location = cls.warehouse.lot_stock_id
        return cls.env["sale_canvas"].create(
            {
                "user_id": cls.admin.id,
                "type_id": cls._create_type(type_name, code).id,
                "currency_id": cls.env.ref("base.USD").id,
                "pricelist_id": cls.pricelist.id,
                "salesperson_id": cls.salesperson.id,
                "outbound_warehouse_id": cls.warehouse.id,
                "outbound_location_id": location.id,
                "outbound_route_id": cls.route_out.id,
                "route_id": cls.route_sales.id,
                "inbound_warehouse_id": cls.warehouse.id,
                "inbound_location_id": location.id,
                "inbound_route_id": cls.route_in.id,
                "line_ids": [
                    (
                        0,
                        0,
                        {
                            "product_id": cls.product.id,
                            "name": "TOUR SCV Line",
                            "uom_id": uom.id,
                            "uom_quantity": 5.0,
                        },
                    )
                ],
            }
        )

    def test_sale_canvas_create(self):
        """Create a canvas through the UI.

        IK: docs/sale_canvas/01-create.md
        """
        self.start_tour("/web", "ssi_sale_canvas_sale_canvas_create", login="admin")

    def test_sale_canvas_confirm(self):
        """Confirm a draft canvas through the UI.

        IK: docs/sale_canvas/04-confirm.md
        """
        self.start_tour("/web", "ssi_sale_canvas_sale_canvas_confirm", login="admin")

    def test_sale_canvas_approve(self):
        """Approve a canvas waiting for approval through the UI.

        IK: docs/sale_canvas/05-approve.md
        """
        self.start_tour("/web", "ssi_sale_canvas_sale_canvas_approve", login="admin")

    def test_sale_canvas_cancel(self):
        """Cancel a draft canvas through the UI.

        IK: docs/sale_canvas/10-cancel.md
        """
        self.start_tour("/web", "ssi_sale_canvas_sale_canvas_cancel", login="admin")
