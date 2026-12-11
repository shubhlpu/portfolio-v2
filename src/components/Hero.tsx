import { asset, profile } from '@/content/site';
import { Guilloche } from './Guilloche';
import s from './Hero.module.css';

export function Hero() {
  return (
    <section id="top" className={s.hero}>
      <Guilloche id="hero" className={s.rosette} animated />

      <div className={`container ${s.inner}`}>
        <div className={s.intro}>
          <h1 className={s.name}>
            <span>{profile.firstName}</span> <span>{profile.lastName}</span>
          </h1>
          <p className={s.tagline}>{profile.tagline}</p>
          <p className={s.statement}>{profile.statement}</p>

          <ul className={s.actions}>
            <li>
              <a className={`${s.button} ${s.primary}`} href={`mailto:${profile.email}`}>
                Email me
              </a>
            </li>
            <li>
              <a className={s.button} href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a className={s.button} href={profile.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            {profile.resumePath ? (
              <li>
                <a className={s.button} href={asset(profile.resumePath)} download>
                  Download résumé
                </a>
              </li>
            ) : null}
          </ul>
        </div>

        <dl className={s.facts}>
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
