import type { CSSProperties } from 'react';
import Image from 'next/image';
import awardPhoto from '@/assets/critical-response-award.jpg';
import { awardCitation, awards } from '@/content/site';
import { SectionHead } from './SectionHead';
import s from './Recognition.module.css';

function Medal() {
  return (
    <svg className={s.medal} viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        <circle cx="12" cy="9" r="5.5" />
        <path d="m8.6 13.6-1.6 7 5-2.6 5 2.6-1.6-7" />
        <path d="m12 6.4.9 1.7 1.9.3-1.4 1.3.3 1.9-1.7-.9-1.7.9.3-1.9-1.4-1.3 1.9-.3z" />
      </g>
    </svg>
  );
}

export function Recognition() {
  return (
    <section id="recognition" className="section">
      <div className="container">
        <SectionHead title="Recognition" />

        <div className={s.grid}>
          <figure className={s.photo} data-reveal>
            <div className={s.frame} data-tilt>
              <Image
                src={awardPhoto}
                alt="Certificate of Security Excellence from slice, naming Shubham Gupta for the Critical Response Award, standing on a desk beside a gift box."
                sizes="(max-width: 54rem) 100vw, 34rem"
                placeholder="blur"
              />
            </div>
            <figcaption>
              <blockquote className={s.quote}>“{awardCitation.quote}”</blockquote>
              <p className={s.source}>{awardCitation.source}</p>
            </figcaption>
          </figure>

          <ul className={s.awards}>
            {awards.map((award, index) => (
              <li
                key={award.title}
                className={`card ${s.award}`}
                data-reveal
                data-spot
                data-latest={index === 0 || undefined}
                style={{ '--i': index } as CSSProperties}
              >
                <Medal />
                <p className={s.title}>{award.title}</p>
                <p className={s.from}>{award.from}</p>
                <p className={s.detail}>{award.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
