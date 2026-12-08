import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import './ContactFooter.css';

const ContactFooter = () => {
  const { contact, siteMeta, navigation } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const channels = [
    { label: 'LinkedIn', href: contact.linkedin, external: true },
    { label: 'GitHub', href: contact.github, external: true },
    { label: contact.email, href: contact.mailto, external: false, primary: true },
  ];

  return (
    <>
      <section id="contact" className="colophon-section">
        <motion.div
          className="colophon-inner"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="ed-eyebrow colophon-eyebrow">08 // COLOPHON &amp; CONTACT</span>
          <h2 className="colophon-heading">
            Let&apos;s build something{' '}
            <span className="ed-serif-italic colophon-accent">thoughtful.</span>
          </h2>
          <p className="colophon-subcopy">{contact.subcopy}</p>

          <div className="colophon-links">
            {channels.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className={`colophon-pill ${item.primary ? 'is-primary' : ''}`}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))}
          </div>
        </motion.div>
      </section>

      <footer className="ed-footer">
        <div className="ed-footer-inner">
          <div className="ed-footer-left">
            <span className="ed-mono-meta">
              &copy; {siteMeta.year} {siteMeta.name} · {siteMeta.edition}
            </span>
            <a href={contact.mailto} className="ed-footer-mail">
              {contact.email}
            </a>
          </div>

          <nav className="ed-footer-index" aria-label="Footer chapter index">
            {navigation.slice(0, 7).map((item) => (
              <a key={item.id} href={`#${item.id}`} className="ed-footer-link">
                {item.number} {item.label}
              </a>
            ))}
          </nav>

          <a href="#home" className="ed-back-top" aria-label="Back to top">
            <span>Cover</span>
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
};

export default ContactFooter;
