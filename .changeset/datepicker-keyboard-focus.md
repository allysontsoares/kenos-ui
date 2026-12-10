---
"@kenos-ui/react-datepicker": patch
---

Fix keyboard access to the calendar popover (aligned with Ark UI / zag-js).

- Keyboard focus on an Input segment (Tab / Shift+Tab) no longer opens the popover. It previously opened with focus left in the input, so arrow keys never reached the grid, and a following Enter on the Trigger toggled the popover closed. Pointer clicks on the Input still open it.
- Opening the popover now focuses the grid's active cell (instead of the first button, the previous-month control), so arrow keys, Home/End and PageUp/PageDown navigate days immediately without scrolling the page.
- Alt+ArrowDown in the Input opens the popover and moves focus to the active cell; it no longer also steps the segment value.
