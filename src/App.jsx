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
