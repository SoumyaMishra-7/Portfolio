import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CreativeWorldSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function CreativeWorldSection() {
  const section = useRef(null);
  useLayoutEffect(() => {
    const root = section.current;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const title = root.querySelector('h2');
      gsap.from(title.querySelectorAll('b'), {
        yPercent: 110, stagger: .09, duration: .8, ease: 'power3.out',
        scrollTrigger: { trigger: root, start: 'top 86%', toggleActions: 'play none none reverse' }
      });
      gsap.fromTo(root.querySelector('.world-stroke'), {strokeDashoffset: 1}, {
        strokeDashoffset: 0, ease: 'none',
        scrollTrigger: {trigger: root, start: 'top 68%', end: 'bottom 82%', scrub: .45}
      });
      root.querySelectorAll('p').forEach(paragraph => {
        gsap.fromTo(paragraph, {y: 42, opacity: 0}, {
          y: 0, opacity: 1, ease: 'power2.out',
          scrollTrigger: {trigger: paragraph.parentElement, start: 'top 98%', end: 'top 69%', scrub: .32}
        });
      });
    }, root);
    return () => media.revert();
  }, []);

  return (
    <section className="world-essay" ref={section} aria-labelledby="creative-world-heading">
      <div className="world-layout">
        <h2 id="creative-world-heading" aria-label="A Peek Into My World">
          <span><b>A peek</b></span>
          <span><b>into my</b></span>
          <span><b>world</b></span>
          <svg viewBox="0 0 420 50" aria-hidden="true">
            <path className="world-stroke" pathLength="1" strokeDasharray="1" d="M5 36 Q144 -1 396 9 Q425 10 380 14 Q196 27 106 44" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          </svg>
        </h2>
        <div className="world-story">
          <div><p>
  I&apos;m a <em>curious developer</em> ✨ who loves experimenting with different tech
  stacks, AI tools, and innovative ideas to build applications that solve
  real-world problems 🚀. From full-stack development to intelligent AI
  integrations, I enjoy turning creativity into impactful products.
</p></div>
          <div><p>
  Beyond coding, I love <em>writing blogs</em> ✍️, exploring the latest advancements
  in technology 🤖, and constantly learning new things. I&apos;m also an <em>artist</em> 🎨 who enjoys diving into the world of colors and creativity, which inspires
  the way I design and build experiences.
</p></div>
          <div><p>
  And when I&apos;m away from the screen, you&apos;ll probably find me close to <em>nature</em> 🌿 — recharging, observing, and finding inspiration in the little
  things around me.
</p></div>
          <div><p>I love learning, experimenting, and creating things that feel <em>meaningful, personal, and a little magical ✨</em></p></div>
        </div>
      </div>
    </section>
  );
}
