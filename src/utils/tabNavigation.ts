import type { KeyboardEvent } from 'react';

/**
 * Supports standard ARIA tablist Left/Right/Home/End keyboard navigation.
 */
export function getNextTabIndex(
  event: KeyboardEvent<HTMLElement>,
  currentIndex: number,
  total: number
): number | null {
  if (total <= 0) return null;

  switch (event.key) {
    case 'ArrowRight':
      event.preventDefault();
      return (currentIndex + 1) % total;
    case 'ArrowLeft':
      event.preventDefault();
      return (currentIndex - 1 + total) % total;
    case 'Home':
      event.preventDefault();
      return 0;
    case 'End':
      event.preventDefault();
      return total - 1;
    default:
      return null;
  }
}
