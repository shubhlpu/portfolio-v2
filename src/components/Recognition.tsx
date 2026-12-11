import Image from 'next/image';
import awardPhoto from '@/assets/critical-response-award.jpg';
import { awardCitation, awards } from '@/content/site';
import s from './Recognition.module.css';

export function Recognition() {
  return (
    <section id="recognition" className="section">
      <div className="container">
        <header className="sectionHead">
          <h2 className="sectionTitle">Recognition</h2>
        </header>

        <div className={s.grid}>
          <figure className={s.photo}>
            <Image
              src={awardPhoto}
              alt="Certificate of Security Excellence from slice, naming Shubham Gupta for the Critical Response Award, standing on a desk beside a gift box."
              sizes="(max-width: 52rem) 100vw, 34rem"
              placeholder="blur"
            />
            <figcaption>
              <blockquote className={s.quote}>“{awardCitation.quote}”</blockquote>
              <p className={s.source}>{awardCitation.source}</p>
            </figcaption>
          </figure>

          <ul className={s.stamps}>
            {awards.map((award) => (
              <li key={award.title} className={s.stamp}>
                <span className={s.title}>{award.title}</span>
                <span className={s.from}>{award.from}</span>
                <span className={s.detail}>{award.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
