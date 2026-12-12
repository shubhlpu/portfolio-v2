'use client';

import { useState, type CSSProperties } from 'react';
import { moreWork, work, workAreas, type WorkArea } from '@/content/site';
import { withViewTransition } from '@/lib/motion';
import { SduiDemo } from './SduiDemo';
import { SectionHead } from './SectionHead';
import s from './Work.module.css';

type Filter = 'All' | WorkArea;

const filters: Filter[] = ['All', ...workAreas];

const countFor = (filter: Filter) =>
  filter === 'All' ? work.length : work.filter((item) => item.areas.includes(filter)).length;

export function Work() {
  const [filter, setFilter] = useState<Filter>('All');
  const visible = filter === 'All' ? work : work.filter((item) => item.areas.includes(filter));

  return (
    <section id="work" className="section sectionRaised">
      <div className="container">
        <SectionHead
          title="Selected work"
          intro="Nine pieces of work from slice and Acko. Filter by the kind of work you are hiring for."
        />

        <div className={s.filters} role="group" aria-label="Filter work by area" data-reveal>
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              className={s.filter}
              aria-pressed={filter === name}
              onClick={() => withViewTransition(() => setFilter(name))}
            >
              {name}
              <span className={s.count}>{countFor(name)}</span>
            </button>
          ))}
        </div>
        <p className="visuallyHidden" role="status">
          Showing {visible.length} of {work.length} pieces of work.
        </p>

        <ul className={s.list}>
          {visible.map((item) => (
            <li
              key={item.id}
              className={`card ${s.entry}`}
              data-reveal
              data-spot
              style={{ viewTransitionName: `work-${item.id}` } as CSSProperties}
            >
              <article id={item.id} className={s.item}>
                <div className={s.aside}>
                  <p className={s.figure}>{item.figure}</p>
                  <p className={s.figureLabel}>{item.figureLabel}</p>
                </div>

                <div className={s.body}>
                  <p className={s.meta}>
                    <span className={s.company}>
                      {item.company}
                      {item.period ? `, ${item.period}` : ''}
                    </span>
                    <span>{item.areas.join(', ')}</span>
                  </p>
                  <h3 className={s.title}>{item.title}</h3>
                  <p className={s.summary}>{item.summary}</p>
                  <ul className={s.points}>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <ul className={s.stack} aria-label="Built with">
                    {item.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              </article>

              {item.demo === 'sdui' ? <SduiDemo /> : null}
            </li>
          ))}
        </ul>

        <div className={s.more} data-reveal>
          <h3 className={s.moreTitle}>Also shipped</h3>
          <ul className={s.moreList}>
            {moreWork.map((item) => (
              <li key={item.title} className={`card ${s.moreItem}`} data-spot>
                <p className={s.moreName}>
                  {item.title}
                  <span>{item.company}</span>
                </p>
                <p className={s.moreText}>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
