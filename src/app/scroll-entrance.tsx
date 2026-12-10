'use client';

import { useEffect } from 'react';

const targets = [
  '.section > h2',
  '.timeline > article',
  '.experience-grid > aside',
  '.project-grid > article',
  '.photo-group',
  '.document-row',
].join(', ');

export default function ScrollEntrance() {
  useEffect(() => {
    const entranceObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (
          entry.isIntersecting &&
          !entry.target.hasAttribute('data-scroll-enter')
        ) {
          const fromTop =
            entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0);
          entry.target.setAttribute(
            'data-scroll-enter',
            fromTop ? 'top' : 'bottom',
          );
        }
      }
    });

    // Rearm outside the viewport so the animated offset can't reset its own entrance.
    const exitObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            entry.target.removeAttribute('data-scroll-enter');
          }
        }
      },
      { rootMargin: '56px 0px' },
    );

    document.querySelectorAll(targets).forEach((target) => {
      entranceObserver.observe(target);
      exitObserver.observe(target);
    });

    return () => {
      entranceObserver.disconnect();
      exitObserver.disconnect();
    };
  }, []);

  return null;
}
