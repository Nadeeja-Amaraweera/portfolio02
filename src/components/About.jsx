import React, { useEffect, useRef } from 'react';
import { Effect, Effects } from '@animate-ui/react/primitives/effects/effect';

const SERVICES = [
  {
    num: '01',
    title: 'Software Development',
    description: 'Robust, scalable applications with clean architecture.',
  },
  {
    num: '02',
    title: 'Database Management',
    description: 'Optimized schemas, performance, and data integrity.',
  },
  {
    num: '03',
    title: 'Testing & Debugging',
    description: 'Rigorous testing, debugging, and quality assurance.',
  },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const timers = [];
    const counters = sectionRef.current?.querySelectorAll('.counter') || [];

    const counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target;
            const target = +el.dataset.target;
            let current = 0;
            const step = Math.ceil(target / 60);
            const timer = setInterval(() => {
              current = Math.min(current + step, target);
              el.textContent = current;
              if (current >= target) clearInterval(timer);
            }, 28);
            timers.push(timer);
            counterObs.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((el) => counterObs.observe(el));

    return () => {
      counterObs.disconnect();
      timers.forEach((t) => clearInterval(t));
    };
  }, []);

  return (
    <section id="about" ref={sectionRef}>
      <div className="about-grid">
        <div className="about-left">
          <Effect inView inViewOnce fade blur slide zoom>
            <div className="section-label">About Me</div>
            <h2 className="about-title">
              Discover My <span className="italic">Story</span>
            </h2>
            <div className="about-img-container">
              <img
                src="/assets/aboutme copy.png"
                alt="About Me"
                className="about-img"
              />
            </div>
          </Effect>
        </div>
        <div className="about-right">
          <Effect inView inViewOnce fade blur slide zoom delay={100}>
            <p>
              A software engineer, the modern-day architect of digital realms,
              navigates the ethereal landscapes of code, sculpting intangible
              structures that shape our technological world. With fingers poised
              over keyboards like virtuoso pianists, they compose symphonies of
              logic, their minds a labyrinth of algorithms and solutions. Their
              canvas is a screen, a vast expanse where lines of code dance in
              intricate patterns, weaving the fabric of programs and
              applications.{' '}
            </p>
            <p>
              I continue to develop my skills through various projects and
              experiences that challenge both my technical and creative
              abilities.
            </p>

            {/* Stats inline */}
            <div className="about-stats">
              <div className="about-stat-item">
                <div className="stat-num">
                  <span className="counter" data-target="15">0</span>
                  <span>+</span>
                </div>
                <div className="stat-label">Projects Completed</div>
              </div>
              <div className="about-stat-item">
                <div className="stat-num">
                  <span className="counter" data-target="3">0</span>
                  <span>+</span>
                </div>
                <div className="stat-label">Years of Experience</div>
              </div>
            </div>
          </Effect>

          {/* Compact Services cards inside About Me (no images) */}
          <div id="services" className="about-services-compact">
            <Effects holdDelay={100} inView inViewOnce fade blur slide zoom>
              {SERVICES.map((service) => (
                <div className="about-service-mini" key={service.title}>
                  <span className="about-service-mini-num">{service.num}</span>
                  <div className="about-service-mini-body">
                    <h4>{service.title}</h4>
                    <p>{service.description}</p>
                  </div>
                </div>
              ))}
            </Effects>
          </div>

          {/* Action links */}
          <Effect inView inViewOnce fade blur slide zoom delay={150}>
            <div className="about-actions">
              <a href="#contact" className="about-action-primary">
                Get in Touch <span aria-hidden="true">→</span>
              </a>
              <a href="#projects" className="about-action-secondary">
                View All Works <span aria-hidden="true">→</span>
              </a>
            </div>
          </Effect>
        </div>
      </div>
    </section>
  );
}
