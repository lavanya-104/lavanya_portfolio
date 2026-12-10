import { SmoothScrollProvider } from './context/SmoothScrollContext';
import { MindFocusProvider } from './context/MindFocusContext';
import EditorialBackdrop from './components/Layout/EditorialBackdrop';
import SectionWave from './components/Layout/SectionWave';
import Hero from './components/Hero/Hero';
import AboutJourney from './components/AboutJourney/AboutJourney';
import Experience from './components/Experience/Experience';
import Projects from './components/Projects/Projects';
import Certifications from './components/Certifications/Certifications';
import Achievements from './components/Achievements/Achievements';
import Skills from './components/Skills/Skills';
import ContactFooter from './components/Layout/ContactFooter';
import './index.css';

function App() {
  return (
    <SmoothScrollProvider>
      <MindFocusProvider>
        <div className="app-container">
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <EditorialBackdrop />
          <main id="main-content" style={{ position: 'relative', zIndex: 1 }}>
            <Hero />
            <SectionWave
              variant="tide"
              direction="up"
              fill="var(--pr-powder)"
              stroke="none"
              overlap="top"
            />
            <AboutJourney />
            <SectionWave
              variant="crest"
              direction="up"
              fill="#123F43"
              stroke="none"
              overlap="top"
            />
            <Experience />
            <SectionWave
              variant="drift"
              direction="down"
              fill="#123F43"
              stroke="none"
              overlap="bottom"
            />
            <Projects />
            <div className="skills-wave-envelope">
              <SectionWave
                variant="meander"
                direction="up"
                fillTarget="top"
                fill="var(--pr-ivory)"
                stroke="none"
                overlap="bottom"
              />
              <Skills />
              <SectionWave
                variant="cascade"
                direction="down"
                fillTarget="bottom"
                fill="var(--pr-blush)"
                stroke="none"
                overlap="top"
              />
            </div>
            <Certifications />
            <SectionWave
              variant="petal"
              direction="up"
              fill="var(--pr-sage)"
              backdropFill="var(--pr-blush)"
              stroke="none"
            />
            <Achievements />
          </main>
          <div className="contact-wave-envelope">
            <SectionWave
              variant="horizon"
              direction="down"
              fill="var(--pr-sage)"
              stroke="none"
              overlap="bottom"
            />
            <ContactFooter />
          </div>
        </div>
      </MindFocusProvider>
    </SmoothScrollProvider>
  );
}

export default App;
