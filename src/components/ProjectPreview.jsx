import { useEffect, useRef, useState } from 'react';
import './ProjectPreview.css';

export default function ProjectPreview({ project }) {
  const frame = useRef(null);
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);
  const [manual, setManual] = useState(null);
  const [visible, setVisible] = useState(false);
  const base = `/projects/${project.id}`;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .25 });
    if (frame.current) observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (!visible) setHasFrame(false);
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      const shouldPlay = visible && (manual ?? !preference.matches) && !document.hidden;
      if (shouldPlay) element.play().catch(() => setPlaying(false));
      else element.pause();
    };
    sync();
    preference.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      preference.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      element.pause();
    };
  }, [visible, manual]);

  return (
    <figure ref={frame} className="project-preview" style={{ '--matte': project.matte, '--project-accent': project.accent, '--preview-ratio': project.previewRatio }}>
      <div className="project-preview-matte" style={{ backgroundImage: `url(${base}.jpg)` }} aria-hidden="true" />
      <div className="project-preview-screen">
        <video ref={video} muted loop playsInline preload="none" poster={`${base}.jpg`} src={visible ? `${base}.mp4` : undefined}
          onPlaying={() => { setPlaying(true); setHasFrame(true); }} onPause={() => setPlaying(false)} onError={() => { setPlaying(false); setHasFrame(false); }} aria-label={`${project.title} silent project preview`} />
        <img className={`project-preview-cover ${hasFrame ? 'is-playing' : ''}`} src={`${base}.jpg`} alt={project.imageAlt} loading="lazy" decoding="async" />
      </div>
      <figcaption className="project-preview-caption">
        <span>{project.title} <span className="project-preview-divider">/</span> Product preview</span>
        <button type="button" onClick={() => setManual(!playing)} aria-label={`${playing ? 'Pause' : 'Play'} ${project.title} preview`}>
          <span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>
        </button>
      </figcaption>
    </figure>
  );
}

export function ProjectLinks({ project }) {
  return <div className="project-links">
    <a className="project-link project-link--primary" href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live project`}>Live project <span aria-hidden="true">↗</span></a>
    {project.walkthrough && <a className="project-link" href={`/projects/${project.id}.mp4`} target="_blank" rel="noopener noreferrer">Full walkthrough <span aria-hidden="true">↗</span></a>}
    {project.source && <a className="project-link" href={project.source} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} source code`}>Source code <span aria-hidden="true">↗</span></a>}
  </div>;
}
