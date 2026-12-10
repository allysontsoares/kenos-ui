---
"@kenos-ui/react-datepicker": patch
---

Keyboard path into a portaled (non-modal) calendar popover, and no focus loss on select.

- While the popover is open, Tab or ArrowDown on the Trigger moves focus to the grid's active cell. Without a Trigger, Tab off the last Input segment does the same. Previously the portaled popover was outside the Tab order, so after opening it from the Input there was no keyboard way in and arrow keys scrolled the page.
- Inside a non-modal popover, Shift+Tab off the first control returns to the Trigger (or Input), and Tab off the last control closes it and continues to the next element after the date picker.
- Picking a date (closeOnSelect) while focus is in the popover returns focus to the Input instead of dropping it on `<body>`. Escape / click-outside restore to an Input segment rather than the non-tabbable group.
