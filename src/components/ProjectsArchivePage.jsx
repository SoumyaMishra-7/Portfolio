import projectsWallpaper from '../assets/projects-wallpaper.png';
import ExperienceShowcase from './ExperienceShowcase';
import CertificationsShowcase from './CertificationsShowcase';
import './ProjectsArchivePage.css';

export default function ProjectsArchivePage() {
  return (
    <section className="projects-archive-page" aria-labelledby="projects-archive-title" data-scroll-scene>
      <div className="projects-archive-shell">
        <div className="projects-archive-heading" data-reveal>
          <p className="projects-archive-kicker">Complete engineering workshop</p>
          <h2 id="projects-archive-title">Projects</h2>
        </div>

        <figure className="projects-wallpaper-frame" data-reveal>
          <img
            src={projectsWallpaper}
            alt="Creative portfolio wallpaper showing layered project panels, dashboard cards, and technical interface elements."
          />
        </figure>

        <div className="projects-showcase" aria-labelledby="projects-showcase-title">
         
          <div className="projects-showcase-canvas" aria-label="Layered portfolio project interface showcase">
            <div className="project-panel project-panel-side project-panel-left" aria-hidden="true">
              <div className="project-panel-topbar">
                <span />
                <span />
                <span />
              </div>
              <div className="tablet-layout">
                <div className="tablet-nav" />
                <div className="tablet-card tablet-card-tall" />
                <div className="tablet-card" />
                <div className="tablet-chart">
                  <span style={{ height: '46%' }} />
                  <span style={{ height: '72%' }} />
                  <span style={{ height: '58%' }} />
                  <span style={{ height: '88%' }} />
                  <span style={{ height: '64%' }} />
                </div>
              </div>
            </div>

            <div className="project-panel project-panel-side project-panel-right" aria-hidden="true">
              <div className="project-panel-topbar">
                <span />
                <span />
                <span />
              </div>
              <div className="tablet-layout tablet-layout-right">
                <div className="tablet-stat" />
                <div className="tablet-stat" />
                <div className="tablet-rows">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <div className="tablet-map">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>

            <div className="project-panel project-panel-main">
              <div className="project-panel-topbar">
                <span />
                <span />
                <span />
              </div>
              <div className="dashboard-grid">
                <aside className="dashboard-sidebar">
                  <strong>Orbit</strong>
                  <span />
                  <span />
                  <span />
                  <span />
                </aside>
                <div className="dashboard-content">
                  <div className="dashboard-metrics">
                    <div>
                      <span>Revenue</span>
                      <strong>$84.2K</strong>
                    </div>
                    <div>
                      <span>Latency</span>
                      <strong>42ms</strong>
                    </div>
                    <div>
                      <span>Deploys</span>
                      <strong>128</strong>
                    </div>
                  </div>
                  <div className="dashboard-table">
                    {['API Gateway', 'WalletWise', 'NexCred', 'CampusBloom', 'Pipeline'].map((name, index) => (
                      <div className="dashboard-row" key={name}>
                        <span>{name}</span>
                        <i style={{ width: `${78 - index * 9}%` }} />
                        <strong>{96 - index * 7}%</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="phone-mockup" aria-hidden="true">
              <div className="phone-speaker" />
              <div className="phone-feed">
                <span />
                <div />
                <div />
                <div />
              </div>
            </div>
          </div>
        </div>

        <section className="featured-projects-section" aria-labelledby="featured-projects-title">
        

          <div className="featured-projects-grid">
            <article className="featured-project-card featured-project-card--wide" data-reveal>
              <div className="featured-project-image" aria-hidden="true" />
              <div className="featured-project-meta">
                <span className="featured-project-pill">2024</span>
                <span className="featured-project-pill">Javascript &bull; NPM &bull; NodeJS &bull; ReactJs</span>
              </div>
              <h3>MERN PROJECT CLI [NPM PACKAGE] (DEVCLI)</h3>
              <p>CLI &bull; Automation &bull; NPM Package &bull; MERN Stack Development</p>
            </article>

            <article className="featured-project-card featured-project-card--tall" data-reveal>
              <div className="featured-project-image" aria-hidden="true" />
              <div className="featured-project-meta">
                <span className="featured-project-pill">2024</span>
                <span className="featured-project-pill">ReactJs &bull; MongoDB &bull; NodeJS &bull; ExpressJS &bull; REST API &bull; Firebase</span>
              </div>
              <h3>SAMAA (A MUSIC STREAMING APP)</h3>
              <p>API &bull; Full Stack Development &bull; SDP 2</p>
            </article>

            <article className="featured-project-card featured-project-card--tall" data-reveal>
              <div className="featured-project-image" aria-hidden="true" />
              <div className="featured-project-meta">
                <span className="featured-project-pill">2024</span>
                <span className="featured-project-pill">ReactJs &bull; NodeJS &bull; UI Design</span>
              </div>
              <h3>PROJECT THREE</h3>
              <p>Placeholder &bull; Full Stack Development &bull; Case Study</p>
            </article>

            <article className="featured-project-card featured-project-card--wide" data-reveal>
              <div className="featured-project-image" aria-hidden="true" />
              <div className="featured-project-meta">
                <span className="featured-project-pill">2024</span>
                <span className="featured-project-pill">Javascript &bull; ReactJs &bull; REST API</span>
              </div>
              <h3>PROJECT FOUR</h3>
              <p>Placeholder &bull; Web Application &bull; Product Build</p>
            </article>
          </div>

          <div className="featured-projects-action">
            <a className="featured-projects-more" href="/projects">
              View More <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </section>

        <ExperienceShowcase />
        <CertificationsShowcase />
      </div>
    </section>
  );
}
