# Create Sales Canvas Type

> **Module:** `ssi_sale_canvas`\
> **Model:** `sale_canvas_type`\
> **Menu:** Sales > Configuration > Sales Canvas > Types\
> **Actor:** user in group _Sales Canvas Type_\
> **Inline Actions:** `action_generate_code` (Generate Code)

## Pre-Condition

- **Access:** User is in group _Sales Canvas Type_.

## Flow

1. Open the **Sales > Configuration > Sales Canvas > Types** menu.
2. Click the **New** button. **(14.0: "Create")**
3. Fill in the fields:
   - **Name** _(required)_: Name of the canvas type.
   - **Code** _(required)_: Short code of the canvas type.
   - **Sale Order Type** _(required)_: Type of the sales orders created from the canvas
     realization. Filled with the normal sales order type by default. Change if needed.
4. Optionally, on the **Product**, **Pricelist**, and **Inventory** tabs, restrict the
   products, pricelists, currencies, warehouses, locations, and routes that canvases of
   this type may use. The default allows all of them.
5. Optionally click the **Generate Code** button to take the code from the sequence
   configured for this model.
6. Click **Save**.

## Post-Condition

- A new active canvas type is available for selection on canvases.
