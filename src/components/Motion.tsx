'use client';

import { useEffect } from 'react';

/**
 * Page-wide motion, set up once:
 *  - reveal on scroll for [data-reveal]
 *  - a pointer spotlight for [data-spot]
 *  - a 3D tilt for [data-tilt]
 *  - parallax for [data-depth] layers inside [data-parallax]
 * One observer and one pointer listener serve every element.
 */
export function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Reveal on scroll */
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.in = '';
          io.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
    );

    const watch = (scope: ParentNode) =>
      scope.querySelectorAll<HTMLElement>('[data-reveal]:not([data-in])').forEach((el) => io.observe(el));

    watch(document);

    // Lists re-render (the work filter), so pick up elements added later.
    const mo = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches('[data-reveal]:not([data-in])')) io.observe(node);
          watch(node);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    /* Pointer effects, for mouse and trackpad only */
    const fine = window.matchMedia('(pointer: fine)').matches;
    let frame = 0;
    let last: PointerEvent | null = null;
    const parallaxLayers = new WeakMap<HTMLElement, HTMLElement[]>();

    const apply = () => {
      frame = 0;
      const event = last;
      const target = event?.target;
      if (!event || !(target instanceof Element)) return;

      const spot = target.closest<HTMLElement>('[data-spot]');
      if (spot) {
        const box = spot.getBoundingClientRect();
        spot.style.setProperty('--mx', `${event.clientX - box.left}px`);
        spot.style.setProperty('--my', `${event.clientY - box.top}px`);
      }

      if (reduced) return;

      const tilt = target.closest<HTMLElement>('[data-tilt]');
      if (tilt) {
        const box = tilt.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        tilt.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`);
        tilt.style.setProperty('--rx', `${(-y * 12).toFixed(2)}deg`);
      }

      // Parallax moves only the background layers ([data-depth], in pixels).
      // The offset is written on those layers directly, so nothing else in the
      // section is restyled while the pointer moves.
      const parallax = target.closest<HTMLElement>('[data-parallax]');
      if (parallax) {
        const box = parallax.getBoundingClientRect();
        const x = ((event.clientX - box.left) / box.width) * 2 - 1;
        const y = ((event.clientY - box.top) / box.height) * 2 - 1;
        let layers = parallaxLayers.get(parallax);
        if (!layers) {
          layers = Array.from(parallax.querySelectorAll<HTMLElement>('[data-depth]'));
          parallaxLayers.set(parallax, layers);
        }
        for (const layer of layers) {
          const depth = Number(layer.dataset.depth) || 0;
          layer.style.translate = `${(x * depth).toFixed(1)}px ${(y * depth).toFixed(1)}px`;
        }
      }
    };

    const onMove = (event: PointerEvent) => {
      last = event;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    // Level the tilt again when the pointer leaves.
    const onOut = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;
      const tilt = event.target.closest<HTMLElement>('[data-tilt]');
      if (tilt && !(event.relatedTarget instanceof Node && tilt.contains(event.relatedTarget))) {
        tilt.style.removeProperty('--rx');
        tilt.style.removeProperty('--ry');
      }
    };

    if (fine) {
      document.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerout', onOut, { passive: true });
    }

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerout', onOut);
    };
  }, []);

  return null;
}
