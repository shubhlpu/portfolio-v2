'use client';

import { useEffect, useRef } from 'react';

/**
 * Counts a figure up from zero when it scrolls into view: "−97%" runs 0 → 97.
 * Only figures with exactly one number animate; "9 of 10" and ranges stay still.
 * The server renders the final text, so it is correct without JavaScript.
 */
export function CountUp({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const numbers = text.match(/\d+(?:\.\d+)?/g);
    if (!el || numbers?.length !== 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const raw = numbers[0] ?? '';
    const target = Number.parseFloat(raw);
    const decimals = raw.split('.')[1]?.length ?? 0;
    const at = text.indexOf(raw);
    const before = text.slice(0, at);
    const after = text.slice(at + raw.length);
    const render = (value: number) => {
      el.textContent = `${before}${value.toFixed(decimals)}${after}`;
    };

    let frame = 0;
    render(0);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const duration = 1500;
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          render(target * (1 - Math.pow(1 - progress, 4)));
          if (progress < 1) frame = requestAnimationFrame(tick);
          else el.textContent = text;
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = text;
    };
  }, [text]);

  return <span ref={ref}>{text}</span>;
}
