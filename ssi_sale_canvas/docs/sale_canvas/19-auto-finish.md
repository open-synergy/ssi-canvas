# Finish Sales Canvas Automatically

> **Module:** `ssi_sale_canvas`\
> **Model:** `sale_canvas`\
> **Menu:** Sales > Orders > Sales Canvas\
> **Actor:** system (automated action)\
> **State:** `open` → `done`\
> **Requires:** `05-approve`

## Pre-Condition

- **Record:** Status is **On Progress**.

## Flow

1. Open the **Sales > Orders > Sales Canvas** menu and open the canvas.
2. Complete the sales and returns. When the sold quantity plus the received quantity
   equals the canvas quantity, the automated action finishes the canvas. No button is
   clicked.

## Post-Condition

- Status changes to **Done**.
