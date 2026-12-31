# Reject Sales Canvas

> **Module:** `ssi_sale_canvas`\
> **Model:** `sale_canvas`\
> **Menu:** Sales > Orders > Sales Canvas\
> **Actor:** pending approver\
> **State:** `confirm` → `reject`\
> **Requires:** `04-confirm`

## Pre-Condition

- **Record:** Status is **Waiting for Approval**.
- **Config:** An active `policy.template` for this model grants `reject_ok` for state
  `confirm` to the actor's group.
- **Access:** User is an approver of the pending approval level.

## Flow

1. Open the **Sales > Orders > Sales Canvas** menu.
2. Open the canvas to reject.
3. Click the **Reject** button.
4. Click **OK** on the confirmation dialog.

## Post-Condition

- Status changes to **Rejected**.
