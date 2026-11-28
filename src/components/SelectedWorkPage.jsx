import './SelectedWorkPage.css';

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
          <p className="selected-work-kicker">Systems, interfaces, and deployment work</p>
          <h2 id="selected-work-title">✦ SELECTED WORK</h2>
        </div>

        <div className="selected-work-stack">
          {projects.map((project, index) => (
            <article key={project.number} className="selected-work-item" data-reveal style={{ '--reveal-delay': `${index * 80}ms` }}>
              <ProjectCard project={project} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
