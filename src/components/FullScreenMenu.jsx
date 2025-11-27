// src/components/FullScreenMenu.jsx
import React, { useEffect, useRef } from 'react';
import { SECTIONS } from '../utils/constants';

const FullScreenMenu = ({ isOpen, toggleMenu, scrollTo }) => {
  const wrapperRef = useRef(null);
  const firstItemRef = useRef(null);

  // skip HERO from menu
  const navSections = Object.values(SECTIONS).filter((s) => s !== SECTIONS.HERO);

  const handleNav = (id) => {
    scrollTo(id);
    toggleMenu();
  };

  // focus first item when opening
  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => firstItemRef.current?.focus(), 0);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      toggleMenu();
    }
  };

  const onBackdropClick = (e) => {
    if (e.target === wrapperRef.current) toggleMenu();
  };

  return (
    <div
      ref={wrapperRef}
      className={`fullscreen-menu ${isOpen ? 'open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-label="Site navigation"
      onKeyDown={onKeyDown}
      onClick={onBackdropClick}
    >
      {navSections.map((section, idx) => {
        const label = section.charAt(0).toUpperCase() + section.slice(1);
        return (
          <button
            key={section}
            className="menu-item"
            onClick={() => handleNav(section)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleNav(section);
              }
            }}
            ref={idx === 0 ? firstItemRef : null}
            aria-label={`Go to ${label}`}
            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
};

export default FullScreenMenu;
