'use client';

import { useEffect } from 'react';

/**
 * The small amount of script the home page needs:
 *  - fades each section in as it enters the screen (only once JavaScript is running, so nothing is hidden without it),
 *  - draws a line under the nav once the page has scrolled,
 *  - sets --p (0 to 1) on the exploded drawing from how far it has scrolled, which pulls the parts apart,
 *  - before an anchor link (#team and so on) scrolls, or as soon as a key is pressed or something takes focus, switches
 *    the sections below the first screen to normal rendering. They are otherwise laid out only when about to be seen, which makes their heights approximate,
 *    and the link would land in the wrong place.
 */
export default function ScrollEffects() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.ins');
    if (!root) return;
    root.classList.add('ins-js');

    const nav = root.querySelector('nav');
    const exploded = root.querySelector<HTMLElement>('.ex');

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.15 },
    );
    root.querySelectorAll('.rv').forEach((el) => observer.observe(el));

    const update = () => {
      nav?.classList.toggle('stuck', window.scrollY > 10);
      if (exploded) {
        const rect = exploded.getBoundingClientRect();
        const progress = (window.innerHeight * 0.85 - rect.top) / (rect.height * 0.8);
        exploded.style.setProperty('--p', Math.max(0, Math.min(1, progress)).toFixed(3));
      }
    };
    const renderAll = () => root.classList.add('ins-all-visible');
    const onClick = (event: MouseEvent) => {
      if ((event.target as Element | null)?.closest('a[href^="#"]')) renderAll();
    };
    document.addEventListener('click', onClick, true);
    // Keyboard and screen reader users move focus into sections that have not been laid out yet, so the first key press
    // or focus change renders everything and focus then scrolls to the true position.
    window.addEventListener('keydown', renderAll, { once: true, capture: true });
    document.addEventListener('focusin', renderAll, { once: true });
    window.addEventListener('hashchange', renderAll);
    if (window.location.hash) {
      // The page was opened on an anchor: the browser has already scrolled using approximate heights, so scroll again.
      renderAll();
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      requestAnimationFrame(() => target?.scrollIntoView());
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('keydown', renderAll, true);
      document.removeEventListener('focusin', renderAll);
      window.removeEventListener('hashchange', renderAll);
      observer.disconnect();
      root.classList.remove('ins-js', 'ins-all-visible');
    };
  }, []);

  return null;
}
