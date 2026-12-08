import { MotionConfig } from 'framer-motion';
import { MindFocusProvider } from './context/MindFocusContext';
import GlobeIntro from './components/GlobeIntro/GlobeIntro';
import EditorialBackdrop from './components/Layout/EditorialBackdrop';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import AboutJourney from './components/AboutJourney/AboutJourney';
import Experience from './components/Experience/Experience';
import CurrentlyBuilding from './components/CurrentlyBuilding/CurrentlyBuilding';
import Projects from './components/Projects/Projects';
import Certifications from './components/Certifications/Certifications';
import Skills from './components/Skills/Skills';
import ContactFooter from './components/Layout/ContactFooter';
import './index.css';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <MindFocusProvider>
        <div className="app-container">
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <GlobeIntro />
          <EditorialBackdrop />
          <Navbar />
          <main id="main-content" style={{ position: 'relative', zIndex: 1 }}>
            <Hero />
            <AboutJourney />
            <Experience />
            <CurrentlyBuilding />
            <Projects />
            <Certifications />
            <Skills />
          </main>
          <ContactFooter />
        </div>
      </MindFocusProvider>
    </MotionConfig>
  );
}

export default App;
