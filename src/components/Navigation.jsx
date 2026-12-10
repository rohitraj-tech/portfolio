import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';

const Navigation = ({ activeSection, scrollToSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (sectionId) => {
    scrollToSection(sectionId);
    setIsMenuOpen(false);
  };

  return (
    <Motion.nav 
      className="navigation"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="nav-container">
        <Motion.div 
          className="logo"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>Portfolio</span>
        </Motion.div>

        {/* Desktop Navigation */}
        <ul className="nav-menu desktop-nav">
          {navItems.map((item) => (
            <li key={item.id} className="nav-item">
              <Motion.button
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {item.label}
                {activeSection === item.id && (
                  <Motion.div
                    className="nav-indicator"
                    layoutId="nav-indicator"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Motion.button>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <Motion.button
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          whileTap={{ scale: 0.95 }}
        >
          <Motion.span
            className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}
            animate={{ rotate: isMenuOpen ? 45 : 0, y: isMenuOpen ? 0 : -8 }}
          />
          <Motion.span
            className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}
            animate={{ opacity: isMenuOpen ? 0 : 1 }}
          />
          <Motion.span
            className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}
            animate={{ rotate: isMenuOpen ? -45 : 0, y: isMenuOpen ? 0 : 8 }}
          />
        </Motion.button>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <Motion.div
            className="mobile-nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Motion.ul
              className="mobile-nav-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {navItems.map((item, index) => (
                <Motion.li
                  key={item.id}
                  className="mobile-nav-item"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <button
                    className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
                    onClick={() => handleNavClick(item.id)}
                  >
                    {item.label}
                  </button>
                </Motion.li>
              ))}
            </Motion.ul>
          </Motion.div>
        )}
      </AnimatePresence>
    </Motion.nav>
  );
};

export default Navigation;

