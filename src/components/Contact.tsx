import { asset, profile } from '@/content/site';
import { CopyEmail } from './CopyEmail';
import { Guilloche } from './Guilloche';
import { DownloadIcon } from './Hero';
import s from './Contact.module.css';

export function Contact() {
  return (
    <footer id="contact" className={s.contact}>
      <div className={s.glow} aria-hidden="true" />
      <div className={s.rosetteWrap}>
        <Guilloche id="contact" reuse="hero" />
      </div>

      <div className={`container ${s.inner}`}>
        <div data-reveal>
          <h2 className={s.title}>Get in touch</h2>
          <p className={s.lead}>Email is the quickest way to reach me. I am based in Bengaluru.</p>

          <a className={s.email} href={`mailto:${profile.email}`}>
            {profile.email}
          </a>

          <ul className={s.actions}>
            <li>
              <CopyEmail email={profile.email} className="btn" />
            </li>
            {profile.resumePath ? (
              <li>
                <a className="btn btnPrimary" href={asset(profile.resumePath)} download>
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
      </div>
    </footer>
  );
}
