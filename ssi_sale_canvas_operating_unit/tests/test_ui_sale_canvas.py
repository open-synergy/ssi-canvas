# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo.tests import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiSaleCanvas(HttpSavepointCase):
    """Tour tests for the ``sale_canvas`` operating unit extension."""

    @classmethod
    def setUpClass(cls):
        """Grant the tour groups and create an operating unit to pick."""
        super().setUpClass()
        cls.env.ref("base.user_admin").write(
            {
                "groups_id": [
                    (4, cls.env.ref("sales_team.group_sale_manager").id),
                    (4, cls.env.ref("ssi_sale_canvas.sale_canvas_user_group").id),
                    (4, cls.env.ref("operating_unit.group_multi_operating_unit").id),
                ]
            }
        )
        cls.env["operating.unit"].create(
            {
                "name": "TOUR SCVOU Unit",
                "code": "TSCVOU",
                "partner_id": cls.env.ref("base.main_partner").id,
            }
        )

    def test_sale_canvas_field_ou(self):
        """Fill the Operating Unit field on the canvas create form.

        IK: docs/sale_canvas/01-create.md
        """
        self.start_tour(
            "/web",
            "ssi_sale_canvas_operating_unit_sale_canvas_field_ou",
            login="admin",
        )
