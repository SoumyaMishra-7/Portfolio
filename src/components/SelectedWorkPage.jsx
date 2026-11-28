import { useEffect, useRef, useState } from 'react';
import './SelectedWorkPage.css';
import './WalletWiseShowcase.css';

const projects = [
  {
    number: '01',
    title: 'WalletWise - Student Expense Tracker',
    stack: ['Node', 'Express', 'React', 'Redis', 'MongoDB'],
    context:
      'Students and first-time budgeters often struggle with tracking expenses consistently, understanding spending habits, and building financial discipline due to the lack of simple and beginner-friendly finance tools.',

    execution:
      'Built WalletWise with a scalable full-stack architecture featuring smart expense categorization, real-time budget monitoring, optimized API handling, and responsive dashboards tailored for intuitive money management.',

    impact:
      'Simplified personal finance tracking for students, encouraged better spending habits, and created a flexible platform ready for future AI-driven insights and personalized financial recommendations.'
  },
  {
    number: '02',
    year: '2024',
    title: 'FusionHub: A Project and Portfolio Management Platform',
    subtitle: 'Spring Boot / ReactJS / Full Stack Development',
    stack: ['Java', 'Spring Boot', 'ReactJs', 'SQL', 'REST API', 'JWT', 'Microservices'],
    visualPlaceholder: true,
    context:
      'Project teams need a structured place to manage work, portfolio visibility, authentication, and service-level responsibilities without losing clarity across modules.',
    execution:
      'Built a full-stack management platform using Spring Boot and ReactJS with REST APIs, JWT-based access control, SQL-backed persistence, and service boundaries prepared for microservice expansion.',
    impact:
      'Created a scalable project operations foundation that can support portfolio tracking, collaboration workflows, and secure enterprise-style project management.'
  },
  {
    number: '03',
    year: '2024',
    title: 'DevCLI',
    subtitle: 'CLI / Automation / NPM Package / MERN Stack Development',
    stack: ['Javascript', 'NPM', 'NodeJS', 'ReactJs'],
    visualPlaceholder: true,
    context:
      'MERN project setup is repetitive, with developers often spending time recreating folder structures, package wiring, and starter conventions.',
    execution:
      'Created a JavaScript and NodeJS command-line automation tool distributed as an NPM package to generate React and MERN-oriented project scaffolds quickly.',
    impact:
      'Reduced setup time for new projects and made development starts more consistent, repeatable, and easier to maintain.'
  },
  
];

function WalletWiseShowcase() {
  const videoRef = useRef(null);
  const manualPause = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden && !manualPause.current && !reduced.matches) {
        video.play().catch(() => setPlaying(false));
      } else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.3 });
    observer.observe(video);
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      reduced.removeEventListener('change', sync);
      video.pause();
    };
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      manualPause.current = false;
      video.play().catch(() => setPlaying(false));
    } else {
      manualPause.current = true;
      video.pause();
    }
  }

  function replay() {
    const video = videoRef.current;
    if (!video) return;
    manualPause.current = false;
    video.currentTime = 0;
    video.play().catch(() => setPlaying(false));
  }

  return (
    <article className="ww-showcase" aria-labelledby="ww-project-name">
      <div className="ww-info">
        <div className="ww-number" aria-hidden="true">01.</div>
        <p className="ww-category">Full-stack engineering / Fintech</p>
        <h3 id="ww-project-name">WalletWise</h3>
        <p className="ww-desc">A smarter way for students to track spending, build budgets and make informed financial decisions.</p>
        <div className="ww-tags" aria-label="Technology stack">
          {['React', 'Node.js', 'Express', 'MongoDB', 'Redis'].map(tag => <span key={tag}>{tag}</span>)}
        </div>
        <div className="ww-links">
          <a href="https://github.com/SoumyaMishra-7/WalletWise" target="_blank" rel="noopener noreferrer">Source code <span aria-hidden="true">↗</span></a>
          <button type="button" onClick={replay} disabled={failed}>Replay demo <span aria-hidden="true">↻</span></button>
        </div>
      </div>
      <div className="ww-scene">
        <div className="ww-scene-top"><span>WalletWise / Product in motion</span><span>Work / 01</span></div>
        <div className="ww-device">
          <span className="ww-camera" aria-hidden="true" />
          <div className="ww-screen">
            <video ref={videoRef} src="/showcase/walletwise-demo.mp4" poster="/showcase/walletwise-poster.jpg" muted loop playsInline preload="none" aria-label="Recorded WalletWise product walkthrough" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onTimeUpdate={event => { const v = event.currentTarget; if (Number.isFinite(v.duration) && v.duration > 0) setProgress(v.currentTime / v.duration); }} onError={() => { setFailed(true); setPlaying(false); }} />
            {failed && <p className="ww-video-error">Demo unavailable. Explore the source code instead.</p>}
            <span className="ww-track" style={{ transform: 'scaleX(' + progress + ')' }} aria-hidden="true" />
          </div>
          <span className="ww-chin" aria-hidden="true" />
        </div>
        <div className="ww-scene-bottom">
          <span className="ww-playing"><i className={playing ? 'is-playing' : ''} aria-hidden="true" />Recorded walkthrough / 00:20</span>
          <button type="button" className="ww-control" onClick={togglePlayback} disabled={failed} aria-label={playing ? 'Pause walkthrough' : 'Play walkthrough'}>
            <svg viewBox="0 0 16 16" aria-hidden="true">{playing ? <path d="M4 2h3v12H4zm5 0h3v12H9z" /> : <path d="M4 2l10 6-10 6z" />}</svg>
          </button>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project }) {
  return (
    <div className="selected-work-card-grid">
      <aside className="selected-work-card-meta">
        <div className="selected-work-card-badges">
          <span className="selected-work-number">{project.number}</span>
          {project.year && <span className="selected-work-year">{project.year}</span>}
        </div>
        <h3>{project.title}</h3>
        {project.subtitle && <p className="selected-work-subtitle">{project.subtitle}</p>}
        <div className="selected-work-tags" aria-label={`${project.title} technology stack`}>
          {project.stack.map(tag => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </aside>

      <div className="selected-work-story">
        {project.visualPlaceholder && (
          <div className="selected-work-image-placeholder" aria-label={`${project.title} image placeholder`} />
        )}

        <section>
          <p className="selected-work-label">Context / Challenge</p>
          <p>{project.context}</p>
        </section>
        <section>
          <p className="selected-work-label">System Execution</p>
          <p>{project.execution}</p>
        </section>
        <section>
          <p className="selected-work-label">Key Impact</p>
          <p>{project.impact}</p>
        </section>
      </div>
    </div>
  );
}

export default function SelectedWorkPage() {
  return (
    <section className="selected-work-section" aria-labelledby="selected-work-title" data-scroll-scene>
      <div className="selected-work-shell">
        <div className="selected-work-intro" data-reveal>
          <p className="selected-work-kicker"><span className="ww-heading-dot" aria-hidden="true" /> Portfolio / Project exhibition</p>
          <h2 id="selected-work-title">Selected work<span className="ww-heading-accent">.</span></h2>
        </div>

        <WalletWiseShowcase />
        <div className="selected-work-stack">
          {projects.slice(1).map((project, index) => (
            <article key={project.number} className="selected-work-item" data-reveal style={{ '--reveal-delay': `${index * 80}ms` }}>
              <ProjectCard project={project} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
