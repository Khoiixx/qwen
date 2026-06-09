import { Navigation } from './components/Navigation';
import { LenisProvider } from './hooks/useLenis';
import {
  HeroSection,
  AboutSection,
  InterestsSection,
  PhilosophySection,
  QuoteSection,
  ContactFooter,
} from './sections';

function App() {
  return (
    <LenisProvider>
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <InterestsSection />
        <PhilosophySection />
        <QuoteSection />
        <ContactFooter />
      </main>
    </LenisProvider>
  );
}

export default App;
