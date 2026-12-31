# Confirm Sales Canvas

> **Module:** `ssi_sale_canvas`\
> **Model:** `sale_canvas`\
> **Menu:** Sales > Orders > Sales Canvas\
> **Actor:** user in group _Sales Canvas — User_\
> **State:** `draft` → `confirm`\
> **Requires:** `01-create`

## Pre-Condition

- **Record:** Status is **Draft**.
- **Config:** An active `policy.template` for this model grants `confirm_ok` for state
  `draft` to the actor's group.
- **Config:** An active `approval.template` for this model matches the record.
- **Access:** User is in group _Sales Canvas — User_.

## Flow

1. Open the **Sales > Orders > Sales Canvas** menu.
2. Open the canvas to confirm.
3. Click the **Confirm** button.
4. Click **OK** on the confirmation dialog.

## Post-Condition

- Status changes to **Waiting for Approval**.
