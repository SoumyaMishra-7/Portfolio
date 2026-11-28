import ScrollVelocity from './components/ScrollVelocity';
import AssistSection from './components/AssistSection';
import SkillsSection from './components/SkillsSection';
import CreativeWorldSection from './components/CreativeWorldSection';
import SelectedWorkPage from './components/SelectedWorkPage';
import ProjectsArchivePage from './components/ProjectsArchivePage';
import GetInTouchSection from './components/GetInTouchSection';
import SiteMotion from './components/SiteMotion';
import IntroMotionSection from './components/IntroMotionSection';

function App() {
  return (
    <>
      <main id="portfolio-content">
      <SiteMotion />
      <IntroMotionSection />
      <AssistSection />

      <section className="connect-page" aria-labelledby="connect-quote" data-scroll-scene>
        <span className="debug-watermark" aria-hidden="true">Debug</span>

        <div className="connect-content" data-reveal>
          <p id="connect-quote" className="connect-quote">
            Building elegant, high-performance experiences—tailored for scalability, usability, and real-world speed.
          </p>

          <nav className="connect-actions" aria-label="Profile links">
            <a className="connect-button" href="#" aria-label="Open resume">
              Resume
            </a>
            <a className="connect-button" href="#" aria-label="Open GitHub profile">
              <svg className="connect-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.34 9.34 0 0 1 12 7.02c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.95.68 1.92 0 1.38-.01 2.5-.01 2.84 0 .27.18.59.69.49A10.16 10.16 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
              </svg>
              Github
            </a>
            <a className="connect-button" href="#" aria-label="Open Linkedin profile">
              <svg className="connect-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5.38 8.88H2.34v12.17h3.04V8.88ZM3.86 3.02C2.81 3.02 2 3.8 2 4.82c0 .99.79 1.79 1.82 1.79h.02c1.07 0 1.86-.8 1.86-1.79-.02-1.02-.79-1.8-1.84-1.8Zm16.08 6.9c-.64-.79-1.6-1.3-3.01-1.3-1.75 0-2.83.96-3.34 1.85h.02V8.88h-3.04c.04 1.14 0 12.17 0 12.17h3.04v-6.8c0-.36.03-.73.13-.99.29-.73.94-1.49 2.04-1.49 1.44 0 2.02 1.1 2.02 2.72v6.56h3.04v-6.91c0-2.24-.41-3.48-.9-4.22Z" />
              </svg>
              Linkedin
            </a>
          </nav>

          <ScrollVelocity
            texts={['Code ⚡ Debug 🧩 Repeat 🔁']}
            velocity={42}
            numCopies={8}
            className="velocity-text"
            parallaxClassName="velocity-strip"
            scrollerClassName="velocity-scroller"
          />
        </div>
      </section>

      <SkillsSection />
      <CreativeWorldSection />
      <SelectedWorkPage />
      <ProjectsArchivePage />
      <GetInTouchSection />
      </main>
    </>
  );
}

export default App;
