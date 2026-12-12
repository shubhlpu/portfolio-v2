import type { CSSProperties, ReactNode } from 'react';
import { approach } from '@/content/site';
import { SectionHead } from './SectionHead';
import s from './Approach.module.css';

// One line icon per principle, in the same order as the content.
const ICONS: ReactNode[] = [
  <path key="loop" d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.6L4 15.5M4 20v-4.5h4.5" />,
  <g key="compass">
    <circle cx="12" cy="12" r="8.5" />
    <path d="m15.5 8.5-2 5-5 2 2-5z" />
  </g>,
  <path key="pulse" d="M2.5 12h4l2.5-6 4 12 2.5-6h6" />,
  <path key="book" d="M12 6.5C10.4 5.2 8 4.6 4.5 4.8v13c3.5-.2 5.9.4 7.5 1.7m0-13c1.6-1.3 4-1.9 7.5-1.7v13c-3.5-.2-5.9.4-7.5 1.7m0-13v13" />,
];

export function Approach() {
  return (
    <section id="approach" className="section sectionRaised">
      <div className="container">
        <SectionHead title="How I work" />

        <ul className={s.list}>
          {approach.map((item, index) => (
            <li
              key={item.title}
              className={`card ${s.item}`}
              data-reveal
              data-spot
              style={{ '--i': index % 2 } as CSSProperties}
            >
              <svg className={s.icon} viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  {ICONS[index]}
                </g>
              </svg>
              <h3 className={s.title}>{item.title}</h3>
              <p className={s.text}>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
