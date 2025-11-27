import React from 'react';
import { Menu, X } from 'lucide-react';

const Header = ({ toggleMenu, isOpen, isVisible }) => {
  return (
    <nav className={`nav-bar ${isVisible || isOpen ? 'visible' : ''}`}>
      <div className="logo">AURA.</div>

      <button
        className="menu-trigger"
        onClick={toggleMenu}
        aria-label="Toggle navigation menu"
        aria-expanded={isOpen}
        style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>
    </nav>
  );
};

export default Header;
