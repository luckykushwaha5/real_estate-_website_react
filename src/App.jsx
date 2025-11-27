import React, { useState, useEffect, useRef } from 'react';
import './styles/global.css';
import { SECTIONS } from './utils/constants';

import Header from './components/Header';
import FullScreenMenu from './components/FullScreenMenu';
import HeroSection from './components/HeroSection';
import ScrollZoomCarousel from "./components/ScrollZoomCarousel";

import {
  AboutSection,
  ServicesSection,
  ProjectsSection,
  ContactSection,
} from './components/Sections';
import Footer from './components/Footer';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState({});
  const observerRefs = useRef({});

  // Track scroll position for Hero
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY || window.pageYOffset || 0);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.classList.toggle('menu-open', isMenuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [isMenuOpen]);

  // IntersectionObserver: toggles visibility on enter & leave
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const updates = {};
        entries.forEach((entry) => {
          const id = entry.target?.id;
          if (!id) return;
          updates[id] = entry.isIntersecting; // true on enter, false on leave
        });
        if (Object.keys(updates).length) {
          setVisibleSections((prev) => ({ ...prev, ...updates }));
        }
      },
      {
        root: null,
        threshold: 0.2,
        rootMargin: '-10% 0px -10% 0px',
      }
    );

    Object.values(observerRefs.current).forEach((el) => {
      if (el) io.observe(el);
    });

    return () => {
      Object.values(observerRefs.current).forEach((el) => {
        if (el) io.unobserve(el);
      });
      io.disconnect();
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const isNavVisible = scrollY > 50;

  return (
    <>
      <Header
        toggleMenu={() => setIsMenuOpen((v) => !v)}
        isOpen={isMenuOpen}
        isVisible={isNavVisible}
      />

      <FullScreenMenu
        isOpen={isMenuOpen}
        toggleMenu={() => setIsMenuOpen((v) => !v)}
        scrollTo={scrollToSection}
      />

      <main>
        <HeroSection scrollY={scrollY} />

        <ScrollZoomCarousel />

        <AboutSection
          ref={(el) => (observerRefs.current[SECTIONS.ABOUT] = el)}
          isVisible={!!visibleSections[SECTIONS.ABOUT]}
        />
        <ServicesSection
          ref={(el) => (observerRefs.current[SECTIONS.SERVICES] = el)}
          isVisible={!!visibleSections[SECTIONS.SERVICES]}
        />
        <ProjectsSection
          ref={(el) => (observerRefs.current[SECTIONS.PROJECTS] = el)}
          isVisible={!!visibleSections[SECTIONS.PROJECTS]}
        />
        <ContactSection
          ref={(el) => (observerRefs.current[SECTIONS.CONTACT] = el)}
          isVisible={!!visibleSections[SECTIONS.CONTACT]}
        />
        <Footer
          ref={(el) => (observerRefs.current[SECTIONS.FOOTER] = el)}
          isVisible={!!visibleSections[SECTIONS.FOOTER]}
        />
      </main>
    </>
  );
};

export default App;
