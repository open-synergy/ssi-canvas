# Restart Approval Process of Sales Canvas

> **Module:** `ssi_sale_canvas`\
> **Model:** `sale_canvas`\
> **Menu:** Sales > Orders > Sales Canvas\
> **Actor:** user in group _Sales Canvas — Validator_\
> **Requires:** `04-confirm`

## Pre-Condition

- **Record:** Status is **Waiting for Approval** and no approval template is set on the
  canvas.
- **Config:** An active `policy.template` for this model grants `restart_approval_ok`
  for state `confirm` to the actor's group.
- **Config:** An active `approval.template` for this model now matches the record.
- **Access:** User is in group _Sales Canvas — Validator_.

## Flow

1. Open the **Sales > Orders > Sales Canvas** menu.
2. Open the canvas that waits without an approver.
3. Click the **Restart Approval Process** button.
4. Click **OK** on the confirmation dialog.

## Post-Condition

- The approval template is assigned and the approval records are created.
