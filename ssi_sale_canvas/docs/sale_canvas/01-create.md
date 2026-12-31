# Create Sales Canvas

> **Module:** `ssi_sale_canvas`\
> **Model:** `sale_canvas`\
> **Menu:** Sales > Orders > Sales Canvas\
> **Actor:** user in group _Sales Canvas — User_\
> **State:** `—` → `draft`

## Pre-Condition

- **Data:** A Sales Canvas Type, the warehouses, locations, and routes, a pricelist, and
  the salesperson exist.
- **Data:** The partner of the salesperson has a canvas location.
- **Config:** An active `policy.template` for this model exists.
- **Access:** User is in group _Sales Canvas — User_.

## Flow

1. Open the **Sales > Orders > Sales Canvas** menu.
2. Click the **New** button. **(14.0: "Create")**
3. Fill in the header:
   - **Date**: Filled with today. Change if needed.
   - **Type** _(required)_: Sales canvas type.
   - **Currency** _(required)_: Currency of the canvas.
   - **Pricelist** _(required)_: Pricelist in that currency.
   - **Sale Team**: Optional.
   - **Salesperson** _(required)_: Person who carries the goods.
4. On the **Details** tab, add the products taken out. Repeat as needed:
   - Click **Add a line** and fill in the line:
     - **Product** _(required)_: Product carried on the canvas.
     - **Description** _(required)_: Filled from **Product**. Change if needed.
     - **Quantity** _(required)_: Quantity carried.
     - **UoM** _(required)_: Unit of measure of the quantity.
   - Click **Save & Close**.
5. On the **Procurement** tab, fill in the Outbound group:
   - **Warehouse** _(required)_: Warehouse the goods leave.
   - **Location** _(required)_: Source location of the warehouse.
   - **Route** _(required)_: Route of the canvas out.
   - **Sales Route** _(required)_: Route of the sales order lines.
6. In the Inbound group of the same tab, fill in:
   - **Warehouse** _(required)_: Warehouse that receives the returns.
   - **Location** _(required)_: Destination location of the returns.
   - **Route** _(required)_: Route of the canvas in.
7. Click **Save**.

## Post-Condition

- A canvas is created in **Draft** status with number **/**.
