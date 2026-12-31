# Create Realization Detail

> **Module:** `ssi_sale_canvas`\
> **Model:** `sale_canvas`\
> **Menu:** Sales > Orders > Sales Canvas\
> **Actor:** user in group _Sales Canvas — User_\
> **Requires:** `05-approve`

## Pre-Condition

- **Record:** Status is **On Progress**.
- **Data:** The partners to be realized exist.
- **Access:** User is in group _Sales Canvas — User_.

## Flow

1. Open the **Sales > Orders > Sales Canvas** menu.
2. Open the canvas in progress.
3. Click **Edit** and open the **Realization** tab.
4. Add one row per partner:
   - Click **Add a line** and fill in the row:
     - **Partner** _(required)_: Partner who receives the goods. A partner appears only
       once per canvas.
5. Click **Save**.
6. Click the **Create Realization Detail** button.

## Post-Condition

- The realization matrix lists one row per canvas product and one column per partner
  with quantity zero. Previous details are replaced.
