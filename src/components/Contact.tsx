import { asset, profile } from '@/content/site';
import { CopyEmail } from './CopyEmail';
import { Guilloche } from './Guilloche';
import s from './Contact.module.css';

export function Contact() {
  return (
    <footer id="contact" className={s.contact}>
      <Guilloche id="contact" reuse="hero" className={s.rosette} />

      <div className={`container ${s.inner}`}>
        <h2 className={s.title}>Get in touch</h2>
        <p className={s.lead}>
          Email is the quickest way to reach me. I am based in Bengaluru.
        </p>

        <a className={s.email} href={`mailto:${profile.email}`}>
          {profile.email}
        </a>

        <ul className={s.actions}>
          <li>
            <CopyEmail email={profile.email} className={s.button} />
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

        <div className={s.colophon}>
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>
            Built with Next.js and TypeScript. The line-work is a guilloché, the pattern engraved on cheques and
            banknotes, generated as SVG at build time.{' '}
            <a href={profile.repo} target="_blank" rel="noopener noreferrer">
              Source on GitHub
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
