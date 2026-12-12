export function SectionHead({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="sectionHead" data-reveal>
      <h2 className="sectionTitle">{title}</h2>
      {intro ? <p className="sectionIntro">{intro}</p> : null}
    </header>
  );
}
