import { useEffect, useRef } from 'react';
import AssistSection from './components/AssistSection';
import SkillsSection from './components/SkillsSection';
import CreativeWorldSection from './components/CreativeWorldSection';
import SelectedWorkPage from './components/SelectedWorkPage';
import ProjectsArchivePage from './components/ProjectsArchivePage';
import GetInTouchSection from './components/GetInTouchSection';
import SiteMotion from './components/SiteMotion';
import IntroMotionSection from './components/IntroMotionSection';


// Bridge the existing service ball to the actual skills status dot.
// All positions are measured in viewport coordinates so the handoff adapts
// to the sticky stage, different viewport heights and mobile layouts.
function ArsenalBallHandoff() {
  const bridgeRef = useRef(null);

  useEffect(() => {
    const bridge = bridgeRef.current;
    const section = document.querySelector('.assist-page');
    const stage = section?.querySelector('.assist-stage');
    const dot = document.querySelector('.skills-terminal-title .status-dot');
    if (!bridge || !section || !stage || !dot) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let sourceBall = null;
    const reset = () => {
      bridge.style.visibility = 'hidden';
      sourceBall?.style.removeProperty('visibility');
      dot.style.removeProperty('visibility');
    };
    const clamp = value => Math.max(0, Math.min(1, value));

    const update = () => {
      frame = 0;
      sourceBall = section.querySelector('.assist-ball');
      if (reduced.matches || !sourceBall) {
        reset();
        return;
      }
      const sectionBottom = section.getBoundingClientRect().bottom;
      const stageHeight = stage.getBoundingClientRect().height;
      const target = dot.getBoundingClientRect();
      const targetX = target.left + target.width / 2;
      const targetY = target.top + target.height / 2;
      const landingY = window.innerHeight * 0.55;
      const travel = Math.max(1, stageHeight + targetY - sectionBottom - landingY);
      const phase = clamp((stageHeight - sectionBottom) / travel);

      if (phase <= 0 || phase >= 1) {
        reset();
        return;
      }

      const source = sourceBall.getBoundingClientRect();
      const eased = phase * phase * (3 - 2 * phase);
      const mix = (a, b) => a + (b - a) * eased;
      const x = mix(source.left + source.width / 2, targetX);
      const y = mix(source.top + source.height / 2, targetY);
      const size = mix(source.width, dot.offsetWidth);
      const rgb = [244, 242, 236].map((channel, i) =>
        Math.round(mix(channel, [52, 211, 153][i]))
      );

      bridge.style.width = size + 'px';
      bridge.style.height = size + 'px';
      bridge.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-50%)';
      bridge.style.backgroundColor = 'rgb(' + rgb.join(',') + ')';
      bridge.style.boxShadow = '0 0 ' + mix(3, 12) + 'px rgba(52,211,153,' + eased * 0.9 + ')';
      sourceBall.style.visibility = 'hidden';
      dot.style.visibility = 'hidden';
      bridge.style.visibility = 'visible';
    };

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    reduced.addEventListener('change', requestUpdate);
    // Account for late fonts, dynamic layout and mobile viewport resizing.
    const observer = new ResizeObserver(requestUpdate);
    observer.observe(stage);
    observer.observe(section);
    observer.observe(dot);
    requestUpdate();
    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      reduced.removeEventListener('change', requestUpdate);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      reset();
    };
  }, []);

  return <i ref={bridgeRef} aria-hidden="true" style={{
    position: 'fixed', top: 0, left: 0, width: 15, height: 15,
    zIndex: 100, borderRadius: '50%', pointerEvents: 'none',
    visibility: 'hidden', willChange: 'transform',
  }} />;
}

function App() {
  return (
    <>
      <main id="portfolio-content">
      <SiteMotion />
      <IntroMotionSection />
      <AssistSection />

      <SkillsSection />
      <CreativeWorldSection />
      <SelectedWorkPage />
      <ProjectsArchivePage />
      <GetInTouchSection />
      </main>
      <ArsenalBallHandoff />
    </>
  );
}

export default App;
