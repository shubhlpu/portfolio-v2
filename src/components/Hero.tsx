import type { CSSProperties } from 'react';
import { asset, profile } from '@/content/site';
import { Guilloche } from './Guilloche';
import s from './Hero.module.css';

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export function DownloadIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path
        d="M8 2v8.5M4.5 7 8 10.5 11.5 7M3 13.5h10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="top" className={s.hero} data-parallax>
      <div className={s.aurora} data-depth="26" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className={s.rosetteWrap}>
        <div className={s.rosette} data-depth="-20">
          <Guilloche id="hero" animated />
        </div>
      </div>
      <div className={s.grain} aria-hidden="true" />

      <div className={`container ${s.inner}`}>
        <div className={s.intro}>
          <a className={`${s.pill} ${s.rise}`} style={delay(100)} href="#recognition">
            <span className={s.pillTag}>New</span>
            {profile.announcement}
          </a>

          <h1 className={s.name}>
            <span className={s.line}>
              <span className={s.slide}>
                <span className={s.ink}>{profile.firstName}</span>
              </span>
            </span>{' '}
            <span className={s.line}>
              <span className={s.slide}>
                <span className={s.ink}>{profile.lastName}</span>
              </span>
            </span>
          </h1>

          <p className={`${s.tagline} ${s.rise}`} style={delay(650)}>
            {profile.tagline}
          </p>
          <p className={`${s.statement} ${s.rise}`} style={delay(760)}>
            {profile.statement}
          </p>

          <ul className={`${s.actions} ${s.rise}`} style={delay(900)}>
            <li>
              <a className="btn btnPrimary" href={`mailto:${profile.email}`}>
                Email me
              </a>
            </li>
            {profile.resumePath ? (
              <li>
                <a className="btn" href={asset(profile.resumePath)} download>
                  <DownloadIcon />
                  Download résumé
                </a>
              </li>
            ) : null}
            <li>
              <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <dl className={`${s.facts} ${s.rise}`} style={delay(1100)}>
          {profile.facts.map((fact) => (
            <div key={fact.label} className={s.fact}>
              <dt className="narrow">{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
