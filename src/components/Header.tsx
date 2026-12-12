'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { nav, profile } from '@/content/site';
import { ThemeToggle } from './ThemeToggle';
import s from './Header.module.css';

function subscribeToScroll(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true });
  return () => window.removeEventListener('scroll', onChange);
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  // Clear over the hero, glass once the page has moved.
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 24,
    () => false,
  );

  // Mark the section currently in view.
  useEffect(() => {
    const linked = new Set<string>(nav.map((item) => item.id));
    const sections = Array.from(document.querySelectorAll<HTMLElement>('section[id], footer[id]'));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          // The hero and sections without a nav link clear the highlight.
          setActive(linked.has(entry.target.id) ? entry.target.id : null);
        }
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={s.header} data-scrolled={scrolled} data-open={open}>
      <div className={`container ${s.bar}`}>
        <a href="#top" className={s.brand} onClick={() => setOpen(false)}>
          {profile.name}
        </a>

        <nav id="site-nav" aria-label="Sections" className={s.nav} data-open={open}>
          <ul>
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ThemeToggle />

        <button
          type="button"
          className={s.menu}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {/* Reading progress, driven by scroll position in CSS. */}
      <div className={s.progress} aria-hidden="true" />
    </header>
  );
}
