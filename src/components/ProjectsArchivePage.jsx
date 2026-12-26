import ExperienceShowcase from './ExperienceShowcase';
import CertificationsShowcase from './CertificationsShowcase';
import { archiveProjects } from './projectData';
import ProjectPreview, { ProjectLinks } from './ProjectPreview';
import './ProjectsArchivePage.css';

export default function ProjectsArchivePage() {
  return (
    <section className="projects-archive-page" id="projects" aria-labelledby="projects-archive-title" data-scroll-scene>
      <div className="projects-archive-shell">
        <header className="projects-archive-heading" data-reveal>
          <h2 id="projects-archive-title">Projects</h2>
          <a className="archive-github" href="https://github.com/SoumyaMishra-7?tab=repositories" target="_blank" rel="noopener noreferrer">All repositories ↗</a>
        </header>
        <div className="featured-projects-grid">
          {archiveProjects.map(project => (
            <article className="featured-project-card" key={project.id} data-reveal style={{ '--project-accent': project.accent }}>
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
