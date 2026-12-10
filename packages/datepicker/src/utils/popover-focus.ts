const TABBABLE =
  'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

/** Tabbable elements inside `container`, in DOM order. */
export function getTabbables(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(TABBABLE)).filter(
    (el) => el.tabIndex >= 0,
  );
}

/**
 * Move focus into the open popover: the grid's active cell (day/month/year), falling
 * back to its first tabbable. Returns false when the popover is not in the DOM yet.
 */
export function focusPopoverActiveCell(contentId: string): boolean {
  const content = document.getElementById(contentId);
  if (!content) return false;
  const target =
    content.querySelector<HTMLElement>('[role="grid"] [tabindex="0"]') ?? getTabbables(content)[0];
  if (!target) return false;
  target.focus({ preventScroll: true });
  return true;
}
