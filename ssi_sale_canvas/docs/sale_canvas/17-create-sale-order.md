# Create Sales Order from Realization

> **Module:** `ssi_sale_canvas`\
> **Model:** `sale_canvas`\
> **Menu:** Sales > Orders > Sales Canvas\
> **Actor:** user in group _Sales Canvas — User_\
> **Requires:** `16-create-realization-detail`

## Pre-Condition

- **Record:** Status is **On Progress**.
- **Record:** The realization matrix holds the sold quantities.
- **Access:** User is in group _Sales Canvas — User_.

## Flow

1. Open the **Sales > Orders > Sales Canvas** menu.
2. Open the canvas in progress.
3. Open the **Realization** tab.
4. Click the **Create Sale Order** button.

## Post-Condition

- Each realization row has a sales order of the sales order type of the canvas type,
  with one line per sold product.
