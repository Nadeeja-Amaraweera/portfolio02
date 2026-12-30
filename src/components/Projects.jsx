import React, { useEffect, useRef, useState } from 'react';
import { AutoHeight } from '@animate-ui/react/primitives/effects/auto-height';
import { Effect, Effects } from '@animate-ui/react/primitives/effects/effect';

const PROJECT_FILTERS = [
  'All',
  'Websites',
  'Desktop Applications',
  'Mobile Apps',
];

const PROJECTS = [
  {
    title: 'Ceylon Tea Pay',
    category: 'Websites',
    img: '/assets/works/ceylonteapay.png',
    description:
      'Secure digital payment platform for Sri Lankan tea exporters and buyers.',
    longDescription:
      'A secure and efficient digital payment solution designed for Sri Lankan tea exporters and buyers. The system streamlines transactions, ensures transparency, and supports fast, reliable settlements, helping businesses manage payments with ease and confidence.',
    tags: ['Java', 'Spring Boot', 'MySQL'],
    link: 'https://github.com/Nadeeja-Amaraweera/CeyloanTeaPay.git',
  },
  {
    title: 'Dady Restaurant',
    category: 'Websites',
    img: '/assets/works/dady.png',
    description:
      'Modern restaurant web app with interactive menu layout and table reservations.',
    longDescription:
      'A modern, user-friendly restaurant website featuring an elegant menu layout, online table reservations, and smooth navigation. Built to highlight the restaurant’s unique identity, it offers customers a seamless browsing experience across all devices.',
    tags: ['PHP', 'JavaScript', 'MySQL'],
    link: 'https://github.com/Nadeeja-Amaraweera/Daddy-Restaurant-PHP.git',
  },
  {
    title: 'Computer-Shop',
    category: 'Websites',
    img: '/assets/works/chama_shop.png',
    description:
      'Responsive e-commerce storefront with product catalog, cart, and checkout flow.',
    longDescription:
      'A fully responsive e-commerce platform with product listings, cart management, order tracking, and secure checkout features. Designed for flexibility and scalability, it provides both businesses and customers with a smooth and intuitive online shopping experience.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/Nadeeja-Amaraweera/Chama-Computers-Basic-js.git',
  },
  {
    title: 'Login System',
    category: 'Desktop Applications',
    img: '/assets/works/loginsystem.png',
    description:
      'Role-based authentication system with strong validation and session control.',
    longDescription:
      'A secure and efficient authentication system built with strong validation, role-based access control, and error-free login flow. Designed for reliability, the system protects user accounts while ensuring a smooth and user-friendly sign-in experience.',
    tags: ['Java', 'Swing', 'MySQL'],
    link: 'https://github.com/Nadeeja-Amaraweera/Netbeans-Login-System.git',
  },
  {
    title: 'POS System',
    category: 'Desktop Applications',
    img: '/assets/works/pos.png',
    description:
      'Full-featured Point of Sale system with billing, stock tracking, and reports.',
    longDescription:
      'A complete Point of Sale solution equipped with product management, billing automation, stock tracking, and detailed sales reporting. Developed for retail or restaurant environments, it ensures fast transactions, accurate inventory updates, and improved business efficiency.',
    tags: ['Java', 'JavaFX', 'MySQL'],
    link: 'https://github.com/Nadeeja-Amaraweera/Netbeans-Full-Sale-System.git',
  },
  {
    title: 'E-Shop',
    category: 'Websites',
    img: '/assets/works/eshop.png',
    description:
      'Full-stack online shopping platform with product search and order management.',
    longDescription:
      'A modern, full-stack online shopping platform built with product search, user account management, shopping cart workflows, and streamlined order processing for both buyers and store administrators.',
    tags: ['PHP', 'Bootstrap', 'MySQL'],
    link: 'https://github.com/Nadeeja-Amaraweera/ESHOP.git',
  },
];

function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="work-item">
      <div className="work-item-image">
        <img src={project.img} alt={project.title} />
      </div>
      <div className="work-item-body">
        <h3 className="work-item-title">{project.title}</h3>

        <AutoHeight deps={[expanded]}>
          {expanded ? (
            <p className="work-item-desc">{project.longDescription}</p>
          ) : (
            <p className="work-item-desc">{project.description}</p>
          )}
        </AutoHeight>

        <div className="work-item-tags">
          {project.tags.map((tag) => (
            <span className="work-item-tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>

        <div className="work-item-actions">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="work-item-link"
          >
            View Project <span aria-hidden="true">→</span>
          </a>
          <button
            type="button"
            className="work-item-toggle"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const containerRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [hasInteracted, setHasInteracted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const handleFilterChange = (tab) => {
    setHasInteracted(true);
    setActiveFilter(tab);
  };

  useEffect(() => {
    setActiveIndex(0);
    const container = containerRef.current;
    if (!container) return;

    container.scrollTo({ left: 0 });
    const cards = container.querySelectorAll('.work-item');

    const updateActiveStates = () => {
      if (cards.length === 0) return;
      const cardWidth = cards[0].clientWidth + 16;
      const index = Math.min(
        Math.round(container.scrollLeft / cardWidth),
        cards.length - 1
      );
      setActiveIndex(index);
    };

    container.addEventListener('scroll', updateActiveStates);
    updateActiveStates();

    return () => container.removeEventListener('scroll', updateActiveStates);
  }, [activeFilter, filteredProjects.length]);

  const scrollToCard = (index) => {
    const container = containerRef.current;
    if (!container) return;
    const cards = container.querySelectorAll('.work-item');
    if (cards[index]) {
      container.scrollTo({
        left: cards[index].offsetLeft - container.offsetLeft - 24,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="projects" className="projects-light-section">
      <div className="projects-inner">
        <Effect inView inViewOnce fade blur slide zoom>
          <div className="projects-header">
            <div className="section-label">Portfolio</div>
            <h2 className="projects-title">
              Selected <span className="italic">Projects</span>
            </h2>
            <p className="projects-subtitle">
              A curated selection of projects that reflect my experience and
              growth as a software engineer. Each project highlights practical
              problem-solving and technical skills.
            </p>
          </div>
        </Effect>

        <div
          className="projects-filter-bar"
          role="tablist"
          aria-label="Project categories"
        >
          {PROJECT_FILTERS.map((tab) => {
            const isActive = activeFilter === tab;
            const count =
              tab === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === tab).length;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`projects-filter-pill${isActive ? ' active' : ''}`}
                onClick={() => handleFilterChange(tab)}
              >
                <span>{tab}</span>
                <span className="projects-filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        {filteredProjects.length > 0 ? (
          <>
            <div className="project-container" ref={containerRef}>
              {hasInteracted ? (
                filteredProjects.map((project) => (
                  <ProjectCard key={project.title} project={project} />
                ))
              ) : (
                <Effects holdDelay={100} inView inViewOnce fade blur slide zoom>
                  {filteredProjects.map((project) => (
                    <ProjectCard key={project.title} project={project} />
                  ))}
                </Effects>
              )}
            </div>

            {filteredProjects.length > 1 && (
              <div className="projects-dots">
                {filteredProjects.map((project, i) => (
                  <span
                    key={project.title}
                    className={`dot${i === activeIndex ? ' active' : ''}`}
                    onClick={() => scrollToCard(i)}
                  ></span>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="projects-empty">
            <p>
              Mobile app projects are currently in progress and will be added
              here soon.
            </p>
            <a
              href="https://github.com/Nadeeja-Amaraweera"
              target="_blank"
              rel="noopener noreferrer"
              className="work-item-link"
            >
              Explore GitHub <span aria-hidden="true">→</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
