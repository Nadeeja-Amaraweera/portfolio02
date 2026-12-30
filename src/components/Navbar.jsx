import React, { useEffect, useState } from 'react';
import { Shine } from '@animate-ui/react/primitives/effects/shine';
import { Magnetic } from '@animate-ui/react/primitives/effects/magnetic';

export function CallToAction() {
  return (
    <Magnetic strength={0.4} range={160}>
      <button>Come closer</button>
    </Magnetic>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', menuOpen);
    return () => document.body.classList.remove('no-scroll');
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
      <div className="nav-logo">
        ND <span>.DEV</span>
      </div>
      <ul className={`nav-links${menuOpen ? ' active' : ''}`} id="navLinks">
        <li>
          <a href="#hero" onClick={closeMenu}>Home</a>
        </li>
        <li>
          <a href="#about" onClick={closeMenu}>Who This</a>
        </li>
        <li>
          <a href="#services" onClick={closeMenu}>Services</a>
        </li>
        <li>
          <a href="#experience" onClick={closeMenu}>Experience</a>
        </li>
        <li>
          <a href="#contact" onClick={closeMenu}>Hire Me</a>
        </li>
      </ul>
      <a href="#contact">
        <Magnetic strength={0.4} range={160}>
      <Shine asChild enableOnHover loopDelay={500}>
      <button className="btn-outline">Let&apos;s Talk</button>
    </Shine>
    </Magnetic>
        
        
      </a>
      <button
        className={`nav-burger${menuOpen ? ' active' : ''}`}
        id="navBurger"
        aria-label="Toggle Menu"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}
