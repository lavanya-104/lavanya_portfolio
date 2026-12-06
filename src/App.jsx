import { motion, useScroll, useTransform } from 'framer-motion';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import AboutJourney from './components/AboutJourney/AboutJourney';
import Experience from './components/Experience/Experience';
import CurrentlyBuilding from './components/CurrentlyBuilding/CurrentlyBuilding';
import Projects from './components/Projects/Projects';
import Certifications from './components/Certifications/Certifications';
import Skills from './components/Skills/Skills';
import GlowOverlay from './components/GlowOverlay/GlowOverlay';
import './index.css';

const Contact = () => (
    <motion.section 
        id="contact" 
        style={{ padding: '150px 60px', textAlign: 'center' }}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
        <h2 style={{ fontSize: '4rem', fontWeight: 800, marginBottom: '20px', letterSpacing: '-0.03em' }}>Let's talk about the future.</h2>
        <p style={{ opacity: 0.5, fontSize: '1.2rem', marginBottom: '40px' }}>Open for collaborations and interesting projects.</p>
        <div style={{ display: 'flex', gap: '40px', justifyContent: 'center', marginTop: '40px' }}>
            {['LinkedIn', 'GitHub', 'Email'].map((label, i) => (
                <motion.a 
                    key={label}
                    href="#" 
                    style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '1.1rem', fontWeight: 500 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + (i * 0.1), duration: 0.8 }}
                    whileHover={{ scale: 1.1, color: '#008cff' }}
                >
                    {label}
                </motion.a>
            ))}
        </div>
    </motion.section>
);

function App() {
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <div className="app-container">
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}>
        <GlowOverlay />
      </div>
      <Navbar />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <AboutJourney />
        <Experience />
        <CurrentlyBuilding />
        <Projects />
        <Certifications />
        <Skills />
        <Contact />
      </main>
      <footer style={{ padding: '40px 60px', fontSize: '0.8rem', opacity: 0.3, textAlign: 'center' }}>
        &copy; 2026 Lavanya Jain. Built with React & Motion.
      </footer>
    </div>
  );
}

export default App;
