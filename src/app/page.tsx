import { Approach } from '@/components/Approach';
import { Contact } from '@/components/Contact';
import { Experience } from '@/components/Experience';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { Motion } from '@/components/Motion';
import { Recognition } from '@/components/Recognition';
import { Results } from '@/components/Results';
import { Stack } from '@/components/Stack';
import { Work } from '@/components/Work';

export default function HomePage() {
  return (
    <>
      <a className="skipLink" href="#results">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Results />
        <Work />
        <Experience />
        <Stack />
        <Recognition />
        <Approach />
      </main>
      <Contact />
      <Motion />
    </>
  );
}
