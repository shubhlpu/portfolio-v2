import type { CSSProperties } from 'react';
import { stack } from '@/content/site';
import { SectionHead } from './SectionHead';
import s from './Stack.module.css';

export function Stack() {
  return (
    <section id="stack" className="section sectionRaised">
      <div className="container">
        <SectionHead title="Stack" intro="What I have shipped production work with." />

        <ul className={s.grid}>
          {stack.map((group, index) => (
            <li
              key={group.area}
              className={`card ${s.group}`}
              data-reveal
              data-spot
              style={{ '--i': index % 3 } as CSSProperties}
            >
              <h3 className={s.area}>{group.area}</h3>
              <ul className={s.items}>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
