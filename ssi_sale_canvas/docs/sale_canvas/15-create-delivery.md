# Create Canvas Out

> **Module:** `ssi_sale_canvas`\
> **Model:** `sale_canvas`\
> **Menu:** Sales > Orders > Sales Canvas\
> **Actor:** user in group _Sales Canvas — User_\
> **Requires:** `05-approve`

## Pre-Condition

- **Record:** Status is **On Progress**.
- **Record:** A quantity remains to be delivered.
- **Access:** User is in group _Sales Canvas — User_.

## Flow

1. Open the **Sales > Orders > Sales Canvas** menu.
2. Open the canvas in progress.
3. Open the **Procurement** tab.
4. Click the **Create Canvas Out** button.

## Post-Condition

- Deliveries are procured for the quantity still to deliver.
