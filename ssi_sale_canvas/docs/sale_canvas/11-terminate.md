# Terminate Sales Canvas

> **Module:** `ssi_sale_canvas`\
> **Model:** `sale_canvas`\
> **Menu:** Sales > Orders > Sales Canvas\
> **Actor:** user in group _Sales Canvas — Validator_\
> **State:** `open` → `terminate`\
> **Requires:** `05-approve`

## Pre-Condition

- **Record:** Status is **On Progress**.
- **Config:** An active `policy.template` for this model grants `terminate_ok` for that
  state to the actor's group.
- **Data:** A terminate reason is available for this model.
- **Access:** User is in group _Sales Canvas — Validator_.

## Flow

1. Open the **Sales > Orders > Sales Canvas** menu.
2. Open the canvas to terminate.
3. Click the **Terminate** button.
4. Select the **Reason** in the wizard.
5. Click **Confirm**.
6. Click **OK** on the confirmation dialog.

## Post-Condition

- Status changes to **Terminated**.
- Quotation sales orders of the realizations and unfinished pickings are cancelled.
