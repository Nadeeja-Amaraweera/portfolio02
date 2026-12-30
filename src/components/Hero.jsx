import React, { useEffect, useRef } from 'react';
import { SwappingText } from '@animate-ui/react/primitives/texts/swapping';

export default function Hero() {
  const glowRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    // ── PARALLAX HERO GLOW ──
    const handleMouseMove = (e) => {
      const glow = glowRef.current;
      if (!glow) return;
      const xOffset = (e.clientX / window.innerWidth - 0.5) * 60;
      const yOffset = (e.clientY / window.innerHeight - 0.5) * 30;
      glow.style.transform = `translateX(calc(-50% + ${xOffset}px)) translateY(${yOffset}px)`;
    };

    // ── HERO IMAGE ZOOM SCROLL / SCALING ──
    const updateHeroImageScale = () => {
      const img = imgRef.current;
      if (!img) return;
      const ratio = window.devicePixelRatio || 1;
      let scale = 1;
      if (ratio < 1) {
        scale = 1 / ratio;
      }
      const width = window.innerWidth;
      if (width > 1200) {
        const widthScale = 1 + (width - 1200) * 0.0003;
        scale *= widthScale;
      }
      scale = Math.max(1, Math.min(scale, 2.2));
      img.style.setProperty('--img-scale', scale.toFixed(3));
    };

    updateHeroImageScale();
    document.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', updateHeroImageScale);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', updateHeroImageScale);
    };
  }, []);

  return (
    <section id="hero">
      <div className="hero-bg-grid"></div>
      <div className="hero-glow" ref={glowRef}></div>

      <div className="hero-headline">
        <div className="hero-sub"><SwappingText text={['Mobile development', 'Dextop application', 'Web development']} />
        </div>
        <div className="hero-big">
          NADEEJ<span className="outline">A</span>
          <br />
          AMARAW<span className="outline">EERA</span>
        </div>
      </div>

      <div className="hero-person">
        <div className="person-placeholder">
          <img
            ref={imgRef}
            src="/assets/a273ae02-f1c3-4ff0-a9eb-60e239e45dbb.png"
            alt=""
          />
        </div>
      </div>

      <div className="hero-bottom">
        <div className="hero-intro">
          <h2>Welcome to My Portfolio</h2>
          <p>
            Explore my work, skills and experience as a software engineer
            dedicated to building digital solutions.
          </p>
        </div>
        <div className="hero-btns">
          <a
            href="/assets/cv/Minimalist Modern Professional CV Resume.pdf"
            download=""
          >
            <button className="btn-orange">Download CV</button>
          </a>
          <a href="https://github.com/Nadeeja-Amaraweera">
            <button className="btn-outline">GitHub Profile</button>
          </a>
        </div>
      </div>
    </section>
  );
}
