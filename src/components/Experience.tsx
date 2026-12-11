import { education, experience } from '@/content/site';
import s from './Experience.module.css';

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <header className="sectionHead">
          <h2 className="sectionTitle">Experience</h2>
          <p className="sectionIntro">
            Four companies since 2019, in banking, insurance and edtech. The headline projects are under Selected
            work; this is the rest of the job.
          </p>
        </header>

        <ol className={s.list}>
          {experience.map((job) => (
            <li key={job.company} className={s.job}>
              <p className={s.years}>{job.years}</p>
              <div>
                <h3 className={s.company}>
                  {job.company}
                  <span className={s.location}>{job.location}</span>
                </h3>
                <ul className={s.roles}>
                  {job.roles.map((role) => (
                    <li key={role.title}>
                      <span className={s.role}>{role.title}</span>
                      <span className={s.period}>{role.period}</span>
                    </li>
                  ))}
                </ul>
                <p className={s.summary}>{job.summary}</p>
                <ul className={s.points}>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}

          <li className={s.job}>
            <p className={s.years}>{education.years}</p>
            <div>
              <h3 className={s.company}>
                {education.school}
                <span className={s.location}>{education.location}</span>
              </h3>
              <ul className={s.roles}>
                <li>
                  <span className={s.role}>{education.degree}</span>
                  <span className={s.period}>{education.detail}</span>
                </li>
              </ul>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
