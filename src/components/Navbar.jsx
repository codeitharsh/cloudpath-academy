import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS } from '../data/content';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const scrollTo = (href) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <button className="nav-logo" onClick={() => scrollTo('#hero')}>
          <span className="logo-cloud gradient-text">☁</span>
          <span className="logo-text">
            <span className="logo-accent">CloudPath</span> Academy
          </span>
        </button>

        <div className="nav-links">
          {NAV_LINKS.map((l) => (
            <button key={l.href} className="nav-link" onClick={() => scrollTo(l.href)}>
              {l.label}
            </button>
          ))}
        </div>

        <div className="nav-right">
          <button className="btn btn-primary nav-cta" onClick={() => scrollTo('#contact')}>
            Enroll Now →
          </button>
          <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
          >
            {NAV_LINKS.map((l) => (
              <button key={l.href} className="mobile-link" onClick={() => scrollTo(l.href)}>
                {l.label}
              </button>
            ))}
            <button
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}
              onClick={() => scrollTo('#contact')}
            >
              Enroll Now →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}