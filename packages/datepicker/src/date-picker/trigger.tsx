import type React from "react";
import { useDatePickerContext } from "./context";
import { focusPopoverActiveCell } from "../utils/popover-focus";

export type TriggerProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "aria-haspopup" | "aria-expanded" | "aria-controls"
>;

export function Trigger({ children, onClick, onKeyDown, disabled, ...props }: TriggerProps) {
  const { state, dispatch, ids, config } = useDatePickerContext();

  const isDisabled = disabled ?? config.disabled === true;
  const isReadOnly = config.readOnly;

  return (
    <button
      type="button"
      id={ids.trigger}
      aria-haspopup="dialog"
      aria-expanded={state.open}
      aria-controls={state.open ? ids.content : undefined}
      aria-label={children ? undefined : "Open date picker"}
      disabled={isDisabled || isReadOnly}
      data-kenos="date-picker-trigger"
      data-disabled={isDisabled || isReadOnly ? "true" : undefined}
      onClick={(e) => {
        if (isDisabled || isReadOnly) return;
        dispatch({ type: "TOGGLE", source: "trigger" });
        onClick?.(e);
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented || !state.open) return;
        // The popover is portaled, so the natural Tab order skips it. While it is open,
        // Tab / ArrowDown on the trigger move focus into it (like Ark/Radix popovers).
        if ((e.key === "Tab" && !e.shiftKey) || e.key === "ArrowDown") {
          if (focusPopoverActiveCell(ids.content)) e.preventDefault();
        }
      }}
      {...props}
    >
      {children}
    </button>
  );
}
