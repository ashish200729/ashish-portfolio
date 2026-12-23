import { flushSync } from 'react-dom';

/** The name shared by a home card's image and the matching project page's media, so one becomes the other. */
export const PROJECT_MEDIA = 'project-media';

/** Applies a state change inside a view transition where the browser supports it, and plainly where it doesn't. */
export function withTransition(update: () => void) {
  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update();
    return;
  }
  const transition = document.startViewTransition(() => flushSync(update));
  // A skipped transition still applies the update; only the animation is lost.
  transition.ready.catch(() => {});
}
