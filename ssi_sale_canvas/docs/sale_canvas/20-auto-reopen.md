# Reopen Sales Canvas Automatically

> **Module:** `ssi_sale_canvas`\
> **Model:** `sale_canvas`\
> **Menu:** Sales > Orders > Sales Canvas\
> **Actor:** system (automated action)\
> **State:** `done` → `open`\
> **Requires:** `19-auto-finish`

## Pre-Condition

- **Record:** Status is **Done**.

## Flow

1. Open the **Sales > Orders > Sales Canvas** menu and open the canvas.
2. When the sold plus received quantity no longer equals the canvas quantity, for
   example after a sales order is cancelled, the automated action reopens the canvas. No
   button is clicked.

## Post-Condition

- Status returns to **On Progress**.
