import { flushSync } from 'react-dom';

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Runs a state update inside a view transition, so elements with a
 * view-transition-name animate between their old and new positions.
 * Falls back to a plain update where unsupported or when motion is reduced.
 */
export function withViewTransition(update: () => void) {
  if (prefersReducedMotion() || typeof document.startViewTransition !== 'function') {
    update();
    return;
  }
  document.startViewTransition(() => flushSync(update));
}
