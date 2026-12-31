# Create Sales Canvas

> **Module:** `ssi_sale_canvas_operating_unit`\
> **Extends:** ssi_sale_canvas — model `sale_canvas`, action `01-create`

## Additional Pre-Condition

- **Access:** User is in group _Multiple Operating Unit_
  (`operating_unit.group_multi_operating_unit`). Without this group the Operating Unit
  field described below is not shown on the form, without any error message.
- **Module:** `ssi_sale_canvas_operating_unit` is installed.

## Additional Fields

When this module is installed, the create form gains one field in the header:

- **Operating Unit**: Operating unit the canvas belongs to. Filled with the default
  operating unit of the user. Change if needed.

## Modified — Record Visibility

- The Sales Canvas list is filtered by operating unit (record rule). The rule applies to
  users in the **Operating Unit** data ownership group of Sales Canvas, who see the
  canvases whose operating unit is one of the operating units assigned to them. This is
  not a Flow step.
