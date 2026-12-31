# Approve Sales Canvas

> **Module:** `ssi_sale_canvas`\
> **Model:** `sale_canvas`\
> **Menu:** Sales > Orders > Sales Canvas\
> **Actor:** pending approver\
> **State:** `confirm` → `open`\
> **Requires:** `04-confirm`

## Pre-Condition

- **Record:** Status is **Waiting for Approval**.
- **Config:** An active `policy.template` for this model grants `approve_ok` for state
  `confirm` to the actor's group.
- **Config:** An active `sequence.template` exists for this model.
- **Access:** User is an approver of the pending approval level.

## Flow

1. Open the **Sales > Orders > Sales Canvas** menu.
2. Open the canvas to approve.
3. Click the **Approve** button.
4. Click **OK** on the confirmation dialog.

## Post-Condition

- After the last approval level, status changes to **On Progress**, the document
  receives its number, a procurement group is created, and the canvas out deliveries are
  procured.
