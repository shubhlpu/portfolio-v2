import s from './Marquee.module.css';

const ITEMS = [
  'React',
  'Next.js',
  'TypeScript',
  'NestJS',
  'Node.js',
  'Java',
  'Spring Boot',
  'Apache Kafka',
  'PostgreSQL',
  'AWS',
  'GraphQL',
  'Redux',
  'Argo CD',
  'Sentry',
];

function Track({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className={s.track} aria-hidden={hidden || undefined}>
      {ITEMS.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** A slow ticker of the core stack. The second track is a visual duplicate for the loop. */
export function Marquee() {
  return (
    <div className={s.marquee} role="group" aria-label="Core stack">
      <Track />
      <Track hidden />
    </div>
  );
}
