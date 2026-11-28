import { useEffect, useRef, useState } from 'react';
import './skills.css';

const capabilities = [
  {
    title: 'End-to-End Product Engineering',
    summary: "I bridge the gap between complex logic and human interaction. I don't just write code; I architect fluid systems where high-performance backends meet intuitive, state-driven frontends.",
    details: ['Interactive React Ecosystems', 'Robust Node.js & Express Architecture', 'Relational Data Modeling (SQL)']
  },
  {
    title: 'High-Fidelity UI Architect',
    summary: 'I craft interfaces that feel alive. By prioritizing performance and micro-interactions, I ensure every pixel serves a purpose and every user journey is friction-free.',
    details: ['Modern CSS & Layout Mastery', 'Design System Component Thinking', 'Dynamic User-State Management']
  },
  {
    title: 'Resilient Service Design',
    summary: 'Behind every great UI is a silent, powerful engine. I design secure, optimized API layers and data pipelines that handle the heavy lifting while maintaining sub-second latency.',
    details: ['RESTful & Scalable API Design', 'High-Concurrency Python/FastAPI', 'Secure Third-Party Integrations']
  },
  {
    title: 'Automated Deployment Logic',
    summary: "Code is only as good as its delivery. I implement modern CI/CD workflows and containerized environments to ensure that moving from 'local' to 'global' is a non-event.",
    details: ['Version Control & GitHub Actions', 'Dockerized Microservices', 'Continuous Delivery Pipelines']
  },
  {
    title: 'Algorithmic Strategy',
    summary: "I thrive on bottlenecks. Whether it's refactoring legacy technical debt or optimizing a search algorithm, I break down complex business problems into clean, maintainable logic.",
    details: ['Optimized Data Structures', 'Complexity Analysis & Debugging', 'System Design & Lean Planning']
  }
];

function CapabilityIcon({ index }) {
  const icons = [
    <path d="M4 7.5 12 3l8 4.5-8 4.5L4 7.5Zm0 5L12 17l8-4.5M4 17.5 12 22l8-4.5" />,
    <path d="M5 5h14v10H5zM8 19h8M10 15v4M14 15v4" />,
    <path d="M7 7h10v10H7zM3 9h4M3 15h4M17 9h4M17 15h4M9 3v4M15 3v4M9 17v4M15 17v4" />,
    <path d="M12 3v4M12 17v4M4.2 7.5l3.5 2M16.3 14l3.5 2M19.8 7.5l-3.5 2M7.7 14l-3.5 2M8 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0Z" />,
    <path d="M12 3a9 9 0 1 0 9 9h-5M12 7v5l3 2" />
  ];

  return (
    <svg className="capability-icon" viewBox="0 0 24 24" aria-hidden="true">
      {icons[index]}
    </svg>
  );
}

export default function SkillsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const rowRefs = useRef([]);

  useEffect(() => {
    const rows = rowRefs.current.filter(Boolean);
    if (!rows.length) return undefined;

    const observer = new IntersectionObserver(
      entries => {
        const visibleRows = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleRows[0]) {
          setActiveIndex(Number(visibleRows[0].target.dataset.index));
        }
      },
      {
        root: null,
        rootMargin: '-32% 0px -42% 0px',
        threshold: [0.2, 0.45, 0.7]
      }
    );

    rows.forEach(row => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="skills-section" aria-labelledby="skills-heading" data-scroll-scene>
      <div className="skills-shell">
        <h2 id="skills-heading" className="visually-hidden">Skills and capabilities</h2>

        <div className="skills-terminal-title" aria-hidden="true" data-reveal>
          <span className="status-dot" />
          <span>Technical Arsenal</span>
        </div>

        <div className="capabilities-list">
          {capabilities.map((capability, index) => {
            const isActive = activeIndex === index;
            const number = String(index + 1).padStart(2, '0');

            return (
              <article
                ref={element => {
                  rowRefs.current[index] = element;
                }}
                key={capability.title}
                className={`capability-row ${isActive ? 'is-active' : ''}`}
                data-index={index}
                style={{ '--row-delay': `${index * 85}ms` }}
                onMouseEnter={() => setActiveIndex(index)}
              >
                <button
                  className="capability-trigger"
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => setActiveIndex(current => current === index ? -1 : index)}
                >
                  <span className="capability-number">({number})</span>
                  <span className="capability-title">{capability.title}</span>
                  <CapabilityIcon index={index} />
                </button>

                <div className="capability-panel" aria-hidden={!isActive}>
                  <p>{capability.summary}</p>

                  <div className="capability-details">
                    {capability.details.map((detail, detailIndex) => (
                      <span key={detail}>
                        <strong>{String(detailIndex + 1).padStart(2, '0')}</strong>
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
