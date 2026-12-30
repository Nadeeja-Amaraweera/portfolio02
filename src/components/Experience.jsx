import React, { useEffect, useRef, useState } from 'react';
import { Effect } from '@animate-ui/react/primitives/effects/effect';

const EXPERIENCES = [
  {
    num: '01',
    role: 'Student',
    title: 'Software Engineering at IJSE',
    years: '2025 – present',
    description:
      'Currently pursuing a Diploma in Software Engineering at IJSE Computer Science, deepening my expertise in software architecture, full-stack development, and scalable engineering practices.',
  },
  {
    num: '02',
    role: 'Software Engineer',
    title: 'Software Engineer at CodeIndoor',
    years: '2026 – present',
    description:
      'Working at CodeIndoor Solutions as a Software Engineer, contributing to innovative software products, collaborating on production systems, and delivering user-focused digital solutions.',
  },
  {
    num: '03',
    role: 'Software Developer',
    title: 'Software Developer at VTA (NVQ Level 4)',
    years: '2023 – 2024',
    description:
      'Completed NVQ Level 4 in Software Development in 2024, building a strong foundation in programming, database design, problem-solving, and real-world application development.',
  },
  {
    num: '04',
    role: 'Education',
    title: '2023 GCE A/L (ICT — S Pass)',
    years: '2023',
    description:
      'Completed the 2023 GCE Advanced Level examination with an S Pass in Information & Communication Technology (ICT), establishing my core academic foundation in computing.',
  },
];

// Smooth S-curve winding road in a 200 x 800 SVG viewBox
const ROAD_PATH =
  'M 100 0 C 165 100, 165 160, 100 240 C 35 320, 35 380, 100 460 C 165 540, 165 600, 100 680 C 65 730, 85 770, 100 800';

export default function Experience() {
  const timelineRef = useRef(null);
  const progressPathRef = useRef(null);
  const itemRefs = useRef([]);

  // Milestone 01 (index 0) is active initially
  const [maxActiveIndex, setMaxActiveIndex] = useState(0);
  const [roadProgress, setRoadProgress] = useState(0.14);

  useEffect(() => {
    const pathEl = progressPathRef.current;
    const totalLength = pathEl ? pathEl.getTotalLength() : 0;

    if (pathEl && totalLength) {
      pathEl.style.strokeDasharray = `${totalLength}`;
    }

    let rafId = null;

    const updateOnScroll = () => {
      rafId = null;
      const timeline = timelineRef.current;
      if (!timeline) return;

      const rect = timeline.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;

      // Progress from when top hits 75% of viewport down to when bottom hits 65%
      const start = vh * 0.75;
      const totalTravel = rect.height + vh * 0.1;
      const raw = (start - rect.top) / Math.max(totalTravel, 1);
      // Keep at least initial 14% lit for milestone 01
      const clamped = Math.max(0.14, Math.min(1, raw));
      setRoadProgress(clamped);

      if (pathEl && totalLength) {
        pathEl.style.strokeDashoffset = `${totalLength * (1 - clamped)}`;
      }

      // Highlight each milestone node as it enters the trigger zone
      const triggerY = vh * 0.68;
      let highest = 0;
      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const itemRect = el.getBoundingClientRect();
        if (itemRect.top <= triggerY) {
          highest = Math.max(highest, idx);
        }
      });
      setMaxActiveIndex((prev) => Math.max(prev, highest));
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateOnScroll);
    };

    const scrollContainer = timelineRef.current?.closest(
      '[data-slot="scroll-fade"]'
    );

    updateOnScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    scrollContainer?.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      scrollContainer?.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="experience" className="experience-road-section">
      <div className="experience-inner">
        <Effect inView inViewOnce fade blur slide zoom>
          <div className="experience-header">
            <div className="section-label">Journey</div>
            <h2 className="experience-title">
              My Professional <span className="italic">Journey</span> &amp;
              Experience
            </h2>
            <p className="experience-subtitle">
              A winding path through my education, training, and software
              engineering milestones.
            </p>
          </div>
        </Effect>

        <div className="road-timeline" ref={timelineRef}>
          {/* Center SVG winding road (desktop) */}
          <div className="road-svg-wrap" aria-hidden="true">
            <svg
              className="road-svg"
              viewBox="0 0 200 800"
              preserveAspectRatio="none"
            >
              {/* Asphalt road base */}
              <path className="road-asphalt" d={ROAD_PATH} />
              {/* Subtle dashed center lane */}
              <path className="road-center-dash" d={ROAD_PATH} />
              {/* Animated burnt orange progress path */}
              <path
                ref={progressPathRef}
                className="road-progress-path"
                d={ROAD_PATH}
              />
            </svg>
          </div>

          {/* Mobile vertical road track */}
          <div className="road-mobile-track" aria-hidden="true">
            <div
              className="road-mobile-fill"
              style={{ height: `${Math.round(roadProgress * 100)}%` }}
            />
          </div>

          <div className="road-milestones">
            {EXPERIENCES.map((exp, idx) => {
              const isActive = idx <= maxActiveIndex;
              const isCurrent = idx === maxActiveIndex;
              const side = idx % 2 === 0 ? 'left' : 'right';

              return (
                <div
                  key={exp.num}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  className={`road-milestone ${side}${isActive ? ' active' : ''}${
                    isCurrent ? ' current' : ''
                  }`}
                >
                  <div className="road-card-slot">
                    <Effect inView inViewOnce fade blur slide zoom delay={idx * 100}>
                      <article className="road-card">
                        <div className="road-card-top">
                          <span className="road-card-role">{exp.role}</span>
                          <span className="road-card-years">{exp.years}</span>
                        </div>
                        <h3 className="road-card-title">{exp.title}</h3>
                        <p className="road-card-desc">{exp.description}</p>
                      </article>
                    </Effect>
                  </div>

                  <div className="road-node-wrap">
                    <span className="road-connector" aria-hidden="true" />
                    <div className="road-node">
                      <span>{exp.num}</span>
                    </div>
                  </div>

                  <div className="road-spacer" aria-hidden="true" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
