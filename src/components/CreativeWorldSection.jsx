import { useEffect, useRef, useState } from 'react';
import './CreativeWorldSection.css';

function FloatingIcon({ type, className }) {
  if (type === 'music') {
    return (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 18V5l10-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="16" cy="16" r="3" />
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3a9 9 0 0 0 0 18h1.2a2 2 0 0 0 1.6-3.2 1.7 1.7 0 0 1 1.35-2.75H18a3 3 0 0 0 3-3C21 7.08 16.97 3 12 3Z" />
      <circle cx="7.5" cy="10" r="1" />
      <circle cx="10.5" cy="7" r="1" />
      <circle cx="14.5" cy="7.5" r="1" />
      <circle cx="16.5" cy="11" r="1" />
    </svg>
  );
}

export default function CreativeWorldSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '-12% 0px -18% 0px', threshold: 0.22 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  function handlePointerMove(event) {
    const section = sectionRef.current;
    if (!section || !window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = section.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3);
    const y = ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3);

    section.style.setProperty('--pointer-x', x);
    section.style.setProperty('--pointer-y', y);
  }

  return (
    <section
      ref={sectionRef}
      className={`creative-world-section ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="creative-world-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        sectionRef.current?.style.setProperty('--pointer-x', '0');
        sectionRef.current?.style.setProperty('--pointer-y', '0');
      }}
      data-scroll-scene
    >
      <div className="creative-world-shell">
        <div className="creative-copy">
          <h2 id="creative-world-heading">A Peek Into My World</h2>

          <div className="creative-story-card">
           <p>
  I&apos;m a curious developer ✨ who loves experimenting with different tech
  stacks, AI tools, and innovative ideas to build applications that solve
  real-world problems 🚀. From full-stack development to intelligent AI
  integrations, I enjoy turning creativity into impactful products.
  <br />
  <br />
  Beyond coding, I love writing blogs ✍️, exploring the latest advancements
  in technology 🤖, and constantly learning new things. I&apos;m also an artist
  🎨 who enjoys diving into the world of colors and creativity, which inspires
  the way I design and build experiences.
  <br />
  <br />
  And when I&apos;m away from the screen, you&apos;ll probably find me close to
  nature 🌿 — recharging, observing, and finding inspiration in the little
  things around me.
</p>
            <p>
              I love learning, experimenting, and creating things that feel{' '}
              <span>meaningful, personal, and a little magical ✨</span>
            </p>
          </div>
        </div>

        <div className="creative-visual">
          <div className="creative-glow" aria-hidden="true" />

          <div className="creative-image-frame">
            {!imageFailed && (
              <img
                src="/creative-world.jpg"
                alt="Soumya's creative side"
                className={imageLoaded ? 'is-loaded' : ''}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageFailed(true)}
              />
            )}

            {imageFailed && (
              <div className="creative-image-fallback" role="img" aria-label="Abstract creative portrait">
                <span className="fallback-sun" />
                <span className="fallback-brush" />
                <span className="fallback-note" />
                <strong>Soumya</strong>
              </div>
            )}
          </div>

          <FloatingIcon type="music" className="floating-icon floating-icon-music" />
          <FloatingIcon type="palette" className="floating-icon floating-icon-palette" />
        </div>
      </div>
    </section>
  );
}
