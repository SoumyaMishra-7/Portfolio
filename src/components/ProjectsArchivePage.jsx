import { useState } from 'react';
import ExperienceShowcase from './ExperienceShowcase';
import CertificationsShowcase from './CertificationsShowcase';
import { archiveProjects } from './projectData';
import ProjectPreview, { ProjectLinks } from './ProjectPreview';
import './ProjectsArchivePage.css';

const filters = [
  { id: 'all', label: 'All projects' },
  { id: 'application', label: 'Applications' },
  { id: 'client', label: 'Client work' },
  { id: 'concept', label: 'Website concepts' },
];

export default function ProjectsArchivePage() {
  const [filter, setFilter] = useState('all');
  const projects = archiveProjects.filter(project => filter === 'all' || project.group === filter);
  return (
    <section className="projects-archive-page" id="projects" aria-labelledby="projects-archive-title" data-scroll-scene>
      <div className="projects-archive-shell">
        <header className="projects-archive-heading" data-reveal>
          <h2 id="projects-archive-title">Projects</h2>
          <a className="archive-github" href="https://github.com/SoumyaMishra-7?tab=repositories" target="_blank" rel="noopener noreferrer">All repositories ↗</a>
        </header>
        <div className="archive-filters" aria-label="Filter projects">
          {filters.map(item => <button key={item.id} onClick={() => setFilter(item.id)} aria-pressed={filter === item.id} type="button">{item.label}</button>)}
          <span className="archive-count" aria-live="polite">{projects.length} {projects.length === 1 ? 'project' : 'projects'}</span>
        </div>
        <div className="featured-projects-grid">
          {projects.map(project => (
            <article className="featured-project-card" key={project.id} style={{ '--project-accent': project.accent }}>
              <ProjectPreview project={project} />
              <div className="featured-project-meta">{project.type}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="archive-stack">{project.stack.join(' · ')}</div>
              <ProjectLinks project={project} />
            </article>
          ))}
        </div>
        <div className="archive-experience">
          <ExperienceShowcase />
          <CertificationsShowcase />
        </div>
      </div>
    </section>
  );
}
