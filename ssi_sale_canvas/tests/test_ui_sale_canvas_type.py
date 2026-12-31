# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo.tests import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiSaleCanvasType(HttpSavepointCase):
    """Tour tests for the ``sale_canvas_type`` work instructions."""

    @classmethod
    def setUpClass(cls):
        """Grant the admin the groups that open the canvas type menu."""
        super().setUpClass()
        cls.env.ref("base.user_admin").write(
            {
                "groups_id": [
                    (4, cls.env.ref("sales_team.group_sale_manager").id),
                    (4, cls.env.ref("ssi_sale_canvas.sale_canvas_type_group").id),
                ]
            }
        )

    def test_sale_canvas_type_create(self):
        """Create a sales canvas type through the UI.

        IK: docs/sale_canvas_type/01-create.md
        """
        self.start_tour(
            "/web", "ssi_sale_canvas_sale_canvas_type_create", login="admin"
        )
