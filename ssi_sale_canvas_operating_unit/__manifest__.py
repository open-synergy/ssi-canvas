# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).
{
    "name": "Sale Canvas + Operating Unit",
    "version": "14.0.1.0.1",
    "website": "https://simetri-sinergi.id",
    "author": "PT. Simetri Sinergi Indonesia, OpenSynergy Indonesia",
    "contributors": [
        "Andhitia Rama <andhitia.r@gmail.com>",
    ],
    "license": "AGPL-3",
    "installable": True,
    "depends": [
        "web_tour",
        "ssi_sale_canvas",
        "ssi_operating_unit_mixin",
    ],
    "data": [
        "security/res_group/sale_canvas.xml",
        "security/ir_rule/sale_canvas.xml",
        "views/assets.xml",
        "views/sale_canvas.xml",
    ],
}
