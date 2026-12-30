import React from 'react';

export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><a href="#hero">Home</a></li>
            <li><a href="#about">About Me</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Software Engineer</h4>
          <ul className="footer-links">
            <li><a href="#">Software Development</a></li>
            <li><a href="#">Database Management</a></li>
            <li><a href="#">Testing &amp; Debugging</a></li>
            <li><a href="#">Backend Development</a></li>
            <li><a href="#">Full Stack Solutions</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Email Address</h4>
          <ul className="footer-links">
            <li><a href="#">nadeejaamaraweera@gmail.com</a></li>
          </ul>
          <div className="social-links" style={{ marginTop: '20px' }}>
            <a href="https://www.linkedin.com/in/nadeeja-amaraweera/">in</a>
            <a href="https://github.com/Nadeeja-Amaraweera">gh</a>
          </div>
          <a href="#contact">
            <button
              className="btn-orange"
              style={{ marginTop: '20px', fontSize: '11px' }}
            >
              Hire Me
            </button>
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Nadeeja Amaraweera. All rights reserved.</p>
      </div>
    </footer>
  );
}
