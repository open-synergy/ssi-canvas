# Cancel Sales Canvas

> **Module:** `ssi_sale_canvas`\
> **Model:** `sale_canvas`\
> **Menu:** Sales > Orders > Sales Canvas\
> **Actor:** user in group _Sales Canvas — Validator_\
> **State:** `draft` | `open` | `done` | `terminate` → `cancel`\
> **Requires:** `01-create`

## Pre-Condition

- **Record:** Status is **Draft**, **On Progress**, **Done**, or **Terminated**, and no
  quantity is delivered, to sell, sold, or received.
- **Config:** An active `policy.template` for this model grants `cancel_ok` for that
  state to the actor's group.
- **Data:** A cancel reason is available for this model.
- **Access:** User is in group _Sales Canvas — Validator_.

## Flow

1. Open the **Sales > Orders > Sales Canvas** menu.
2. Open the canvas to cancel.
3. Click the **Cancel** button.
4. Select the **Reason** in the wizard.
5. Click **Confirm**.
6. Click **OK** on the confirmation dialog.

## Post-Condition

- Status changes to **Cancelled**.
