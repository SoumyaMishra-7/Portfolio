import { selectedProjects } from './projectData';
import ProjectPreview, { ProjectLinks } from './ProjectPreview';
import './SelectedWorkPage.css';

export default function SelectedWorkPage() {
  return (
    <section className="selected-work-section" id="selected-work" aria-labelledby="selected-work-title" data-scroll-scene>
      <div className="selected-work-shell">
        <header className="selected-work-intro" data-reveal>
          <h2 id="selected-work-title">✦ SELECTED WORK</h2>
          <p>Four projects that reflect how I build, from engineering workflows to real customer experiences.</p>
        </header>
        <div className="selected-work-stack">
          {selectedProjects.map((project, index) => (
            <article key={project.id} className="selected-work-item" data-reveal style={{ '--project-accent': project.accent }}>
              <div className="selected-work-card-meta">
                <div className="selected-work-type"><span>{String(index + 1).padStart(2, '0')}</span> {project.type}</div>
                <h3>{project.title}</h3>
                <p className="selected-work-tagline">{project.tagline}</p>
                <p className="selected-work-description">{project.description}</p>
                <p className="selected-work-details">{project.details}</p>
                <div className="selected-work-tags" aria-label={`${project.title} technologies`}>{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
                <ProjectLinks project={project} />
              </div>
              <ProjectPreview project={project} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
