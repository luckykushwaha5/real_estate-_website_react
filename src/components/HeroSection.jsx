import React, { useRef } from 'react';
import { ASSETS, SECTIONS, interpolate } from '../utils/constants';

const HeroSection = ({ scrollY }) => {
  const heroRef = useRef(null);

  const vh = typeof window !== 'undefined' ? window.innerHeight : 1000;

  // Scroll Limit: 2.5 screens
  const scrollLimit = vh * 2.5;

  // -------------------------------
  // FIX: Clamp scroll progress ONLY when hero is visible
  // -------------------------------
  let heroProgress = scrollY;

  if (heroRef.current) {
    const rect = heroRef.current.getBoundingClientRect();
    const heroHeight = rect.height;

    // If hero is completely above OR completely below viewport → freeze safely
    if (rect.bottom < 0 || rect.top > vh) {
      heroProgress = 0;
    }
  }

  const progress = Math.min(Math.max(heroProgress / scrollLimit, 0), 1);

  // PHASE 1: "AURA" ZOOM
  const phase1Progress = Math.min(progress / 0.4, 1);
  const scale = 1 + Math.pow(phase1Progress * 15, 2);
  const auraOpacity = interpolate(progress, 0.3, 0.4, 1, 0);
  const subOpacity = interpolate(progress, 0.0, 0.15, 1, 0);
  const subY = interpolate(progress, 0.0, 0.15, 0, 50);

  // PHASE 2: NEW TEXT APPEARS
  const text2Opacity =
    progress < 0.7
      ? interpolate(progress, 0.3, 0.45, 0, 1)
      : interpolate(progress, 0.85, 0.95, 1, 0);

  const text2Scale = interpolate(progress, 0.3, 0.95, 0.8, 2.5);

  return (
    <div ref={heroRef} id={SECTIONS.HERO} className="hero-scroll-wrapper">
      <div className="hero-sticky">
        <div className="video-bg-container">
          <video autoPlay loop muted playsInline className="video-bg">
            <source src={ASSETS.heroVideo} type="video/mp4" />
          </video>
          <div className="hero-overlay"></div>
        </div>

        <div className="hero-content-container">
          {/* PHASE 1 */}
          <div
            style={{
              position: 'absolute',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: '100%',
              pointerEvents: 'none',
            }}
          >
            <h1
              className="zoom-title"
              style={{
                transform: `scale(${scale})`,
                opacity: auraOpacity,
                filter: `blur(${phase1Progress * 15}px)`,
              }}
            >
              AURA
            </h1>

            <div
              className="zoom-subtitle"
              style={{
                opacity: subOpacity,
                transform: `translateY(${subY}px)`,
              }}
            >
              DEFINING THE IMPOSSIBLE
            </div>
          </div>

          {/* PHASE 2 */}
          <div
            className="hero-phase2-text"
            style={{
              opacity: text2Opacity,
              transform: `translate(-50%, -50%) scale(${text2Scale})`,
            }}
          >
            <h2 className="phase2-title">
              WHERE VISION <br /> MEETS REALITY
            </h2>
            <div className="phase2-subtitle">20 YEARS OF EXCELLENCE</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
