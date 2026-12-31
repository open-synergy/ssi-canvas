# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo_yaml_test import YamlTransactionCase

from odoo.tests import tagged


@tagged("post_install", "-at_install")
class TestSsiSaleCanvasOperatingUnit(YamlTransactionCase):
    """Scenario tests for ``sale_canvas`` with operating unit support."""

    def test_ssi_sale_canvas_operating_unit(self):
        """Run the operating unit scenario for ``sale_canvas``."""
        self.run_yaml_scenario("test_data_ssi_sale_canvas_operating_unit.yaml")
