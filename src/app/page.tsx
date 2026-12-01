import { BuildSection } from './components/home/BuildSection';
import { CinemaHero } from './components/home/CinemaHero';
import { Faq } from './components/home/Faq';
import { FeaturedWork } from './components/home/FeaturedWork';
import { IntroGate } from './components/home/IntroGate';
import { StickyProcess } from './components/home/StickyProcess';

export default function Home() {
  return (
    <main>
      <IntroGate>
        <CinemaHero />
        <BuildSection />
        <StickyProcess />
        <FeaturedWork />
        <Faq />
      </IntroGate>
    </main>
  );
}
