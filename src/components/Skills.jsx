import React, { useState } from 'react';
import { Effect, Effects } from '@animate-ui/react/primitives/effects/effect';
import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiRust,
  SiKotlin,
  SiReact,
  SiNextdotjs,
  SiExpo,
  SiVite,
  SiSvelte,
  SiTailwindcss,
  SiGreensock,
  SiNodedotjs,
  SiSpringboot,
  SiExpress,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiFirebase,
  SiSupabase,
  SiPrisma,
  SiElectron,
  SiTauri,
  SiDocker,
  SiLinux,
  SiGit,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';
import {
  TbApi,
  TbCode,
  TbStack2,
  TbDatabase,
  TbCpu,
  TbSparkles,
  TbCoffee,
} from 'react-icons/tb';

const FILTER_TABS = [
  'All Skills',
  'Languages',
  'Web & Mobile',
  'Backend & Databases',
  'Desktop, Systems & AI',
];

const SKILL_CATEGORIES = [
  {
    id: 'Languages',
    title: 'Languages',
    Icon: TbCode,
    subtitle: 'Core programming languages for systems, web, and mobile',
    items: [
      { name: 'TypeScript', projects: 7, Icon: SiTypescript },
      { name: 'JavaScript', projects: 2, Icon: SiJavascript },
      { name: 'Java', projects: 4, Icon: FaJava },
      { name: 'Python', projects: 4, Icon: SiPython },
    ],
  },
  {
    id: 'Web & Mobile',
    title: 'Web & Mobile',
    Icon: TbStack2,
    subtitle: 'Modern frontend frameworks, styling systems, and native apps',
    items: [
      { name: 'React', projects: 5, Icon: SiReact },
      { name: 'Next.js', projects: 1, Icon: SiNextdotjs },
      { name: 'React Native', projects: 2, Icon: SiReact },
      { name: 'Expo', projects: 2, Icon: SiExpo },
      { name: 'Vite', projects: 3, Icon: SiVite },
      { name: 'Tailwind CSS', projects: 2, Icon: SiTailwindcss },

    ],
  },
  {
    id: 'Backend & Databases',
    title: 'Backend & Databases',
    Icon: TbDatabase,
    subtitle: 'Server architectures, APIs, and relational/document stores',
    items: [
      { name: 'Node.js', projects: 5, Icon: SiNodedotjs },
      { name: 'Spring Boot', projects: 3, Icon: SiSpringboot },
      { name: 'Express', projects: 3, Icon: SiExpress },
      { name: 'PostgreSQL', projects: 4, Icon: SiPostgresql },
      { name: 'MySQL', projects: 5, Icon: SiMysql },
      { name: 'MongoDB', projects: 2, Icon: SiMongodb },
      { name: 'Firebase', projects: 2, Icon: SiFirebase },
      { name: 'Supabase', projects: 2, Icon: SiSupabase },
      { name: 'REST APIs', projects: 6, Icon: TbApi },
    ],
  },
  {
    id: 'Desktop, Systems & AI',
    title: 'Desktop, Systems & AI',
    Icon: TbCpu,
    subtitle: 'Desktop runtimes, developer tooling, containers, and AI workflows',
    items: [
      { name: 'Electron', projects: 2, Icon: SiElectron },
      { name: 'JavaFX', projects: 3, Icon: TbCoffee },
      { name: 'Docker', projects: 2, Icon: SiDocker },
      { name: 'Linux', projects: 4, Icon: SiLinux },
      { name: 'Git', projects: 8, Icon: SiGit },
      { name: 'AI / LLM APIs', projects: 3, Icon: TbSparkles },
    ],
  },
];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('All Skills');
  const [hasInteracted, setHasInteracted] = useState(false);

  const visibleCategories =
    activeFilter === 'All Skills'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  const isFiltered = activeFilter !== 'All Skills';

  const handleFilterChange = (tab) => {
    setHasInteracted(true);
    setActiveFilter(tab);
  };

  return (
    <section id="portfolio" className="skills-stack-section">
      <div className="skills-stack-inner">
        <div className="skills-stack-header">
          <div className="section-label">Technical Toolkit</div>
          <Effect inView inViewOnce fade blur slide zoom>
            <h2 className="skills-stack-title">
              Skills &amp; <span className="italic">Engineering</span> Stack
            </h2>
          </Effect>
          <p className="skills-stack-subtitle">
            Languages, frameworks, databases, and systems tooling grouped by
            discipline and linked directly to project contributions.
          </p>
        </div>

        <div className="skills-filter-bar" role="tablist" aria-label="Skill categories">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`skills-filter-pill${isActive ? ' active' : ''}`}
                onClick={() => handleFilterChange(tab)}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div
          className={`skills-categories-grid${isFiltered ? ' single-view' : ''}`}
        >
          {visibleCategories.map((category) => {
            const CategoryIcon = category.Icon;
            return (
              <div className="skills-category-panel" key={category.id}>
                <div className="skills-category-head">
                  <div className="skills-category-icon-ring">
                    <CategoryIcon size={19} aria-hidden="true" />
                  </div>
                  <div className="skills-category-meta">
                    <div className="skills-category-title-row">
                      <h3 className="skills-category-title">{category.title}</h3>
                      <span className="skills-category-badge">
                        {category.items.length} technologies
                      </span>
                    </div>
                    <p className="skills-category-desc">{category.subtitle}</p>
                  </div>
                </div>

                <div
                  className={`skills-cards-grid${isFiltered ? ' expanded' : ''}`}
                >
                  {hasInteracted ? (
                    category.items.map((skill) => {
                      const SkillIcon = skill.Icon;
                      return (
                        <div className="stack-skill-card" key={skill.name}>
                          <div className="stack-skill-icon-ring">
                            <SkillIcon size={16} aria-hidden="true" />
                          </div>
                          <div className="stack-skill-info">
                            <span className="stack-skill-name">{skill.name}</span>
                            <span className="stack-skill-count">
                              {skill.projects}{' '}
                              {skill.projects === 1 ? 'project' : 'projects'}
                            </span>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <Effects holdDelay={100} inView inViewOnce fade blur slide zoom>
                      {category.items.map((skill) => {
                        const SkillIcon = skill.Icon;
                        return (
                          <div className="stack-skill-card" key={skill.name}>
                            <div className="stack-skill-icon-ring">
                              <SkillIcon size={16} aria-hidden="true" />
                            </div>
                            <div className="stack-skill-info">
                              <span className="stack-skill-name">{skill.name}</span>
                              <span className="stack-skill-count">
                                {skill.projects}{' '}
                                {skill.projects === 1 ? 'project' : 'projects'}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </Effects>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
