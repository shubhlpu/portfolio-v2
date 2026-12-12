import type { CSSProperties } from 'react';
import { results, type ResultRow } from '@/content/site';
import { CountUp } from './CountUp';
import { SectionHead } from './SectionHead';
import s from './Results.module.css';

function Change({ row }: { row: ResultRow }) {
  if (row.from && row.to) {
    return (
      <p className={s.change} data-pair>
        <span className={s.from}>{row.from}</span>
        <span className={s.arrow} aria-hidden="true">
          →
        </span>
        <span className="visuallyHidden"> to </span>
        <span>{row.to}</span>
      </p>
    );
  }
  return (
    <p className={s.change}>
      <CountUp text={row.change ?? ''} />
    </p>
  );
}

export function Results() {
  return (
    <section id="results" className="section">
      <div className="container">
        <SectionHead
          title="Results"
          intro="What changed because of work I led or shipped. Where the result belongs to a team, the row says so."
        />

        <div className={s.grid}>
          {results.map((group, index) => (
            <section
              key={group.group}
              className={`card ${s.panel}`}
              data-reveal
              data-spot
              style={{ '--i': index } as CSSProperties}
            >
              <h3 className={s.group}>{group.group}</h3>
              <ul>
                {group.rows.map((row) => (
                  <li key={row.outcome} className={s.row}>
                    <span className={s.where}>{row.where}</span>
                    <Change row={row} />
                    <p className={s.outcome}>{row.outcome}</p>
                    {row.note ? <p className={s.note}>{row.note}</p> : null}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
