import { experience } from '@/content/site';
import { SectionHead } from './SectionHead';
import s from './Experience.module.css';

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHead
          title="Experience"
          intro="Four companies since 2019, in banking, insurance and edtech. The headline projects are under Selected work; this is the rest of the job."
        />

        <div className={s.timeline}>
          {/* The rail fills as the section scrolls past (CSS scroll timeline). */}
          <div className={s.rail} aria-hidden="true">
            <span className={s.fill} />
          </div>

          <ol>
            {experience.map((job) => (
              <li key={job.company} className={s.job} data-reveal>
                <p className={s.years}>{job.years}</p>
                <span className={s.dot} aria-hidden="true" />
                <div className={`card ${s.card}`} data-spot>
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
          </ol>
        </div>
      </div>
    </section>
  );
}
