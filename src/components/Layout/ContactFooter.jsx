import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useScrollReveal, revealUp } from '../../utils/scrollReveal';
import './ContactFooter.css';

const CONTACT_AVATAR_URL = '/assets/Avatar_contact-transparent.webm';

const ContactFooter = () => {
  const { contact } = portfolioData;
  const headingWords = contact.heading.split(' ');
  const headingAccent = headingWords.pop();
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const videoEl = videoRef.current;
    if (!sectionEl || !videoEl) return undefined;

    let isVisibleInViewport = false;

    const startPlayback = () => {
      if (!isVisibleInViewport || videoEl.readyState < 2) return;

      try {
        videoEl.currentTime = 0;
      } catch {
        // The media may not be seekable until playback data is ready.
      }

      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    };

    const handleLoadedData = () => {
      if (isVisibleInViewport) startPlayback();
    };

    videoEl.addEventListener('loadeddata', handleLoadedData);

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      const frameId = window.requestAnimationFrame(() => {
        isVisibleInViewport = true;
        setShouldLoadVideo(true);
        startPlayback();
      });

      return () => {
        window.cancelAnimationFrame(frameId);
        videoEl.removeEventListener('loadeddata', handleLoadedData);
        videoEl.pause();
      };
    }

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadVideo(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: '360px 0px' }
    );
    preloadObserver.observe(sectionEl);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
          if (!isVisibleInViewport) {
            isVisibleInViewport = true;
            startPlayback();
          }
          return;
        }

        if (!entry.isIntersecting || entry.intersectionRatio < 0.08) {
          isVisibleInViewport = false;
          videoEl.pause();
          try {
            videoEl.currentTime = 0;
          } catch {
            // Ignore reset before the media is seekable.
          }
        }
      },
      { threshold: [0, 0.08, 0.3, 0.6], rootMargin: '0px' }
    );

    observer.observe(sectionEl);

    return () => {
      preloadObserver.disconnect();
      observer.disconnect();
      videoEl.removeEventListener('loadeddata', handleLoadedData);
      videoEl.pause();
    };
  }, []);

  useScrollReveal(sectionRef, (_gsap, _ST, scope) => {
    revealUp(scope.querySelector('.contact-content'), { y: 18, duration: 0.65 });
  });

  return (
    <div className="closing-stage">
      <section ref={sectionRef} id="contact" className="contact-section">
        <div className="contact-layout">
          <div className="contact-avatar-stage" aria-hidden="true">
            <div className="contact-avatar-frame">
              <video
                ref={videoRef}
                className="contact-avatar-video"
                src={shouldLoadVideo ? CONTACT_AVATAR_URL : undefined}
                muted
                loop
                playsInline
                preload={shouldLoadVideo ? 'auto' : 'none'}
                disablePictureInPicture
                controlsList="nodownload noplaybackrate noremoteplayback"
              />
            </div>
          </div>

          <div className="contact-inner contact-content">
            <div className="contact-copy">
              <span className="ed-label">{contact.eyebrow}</span>
              <h2 className="ed-section-title contact-heading">
                {headingWords.join(' ')} <em>{headingAccent}</em>
              </h2>
              <p className="contact-subcopy">{contact.subcopy}</p>

              <div className="contact-availability">
                <span className="ed-label">{contact.availabilityLabel}</span>
                <p className="contact-availability-line">{contact.availabilityLine}</p>
              </div>

              <div className="contact-actions">
                <a href={contact.mailto} className="contact-primary-btn">
                  <Mail size={16} aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>

                <div className="contact-socials">
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-pill"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-pill"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>

      <footer className="ed-footer">
        <div className="ed-footer-inner">
          <div className="footer-signoff">
            <p className="footer-signoff-quote">{contact.closingQuote}</p>
            <p className="footer-signoff-thanks">{contact.closingThanks}</p>
          </div>

          <a href="#home" className="footer-top-button" aria-label="Back to top" title="Back to top">
            <ArrowUp size={18} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
};

export default ContactFooter;
