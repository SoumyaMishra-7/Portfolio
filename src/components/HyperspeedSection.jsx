import { useEffect, useRef } from 'react';
import './HyperspeedSection.css';

const GitHubIcon = () => <svg viewBox="0 0 24 24"><path d="M12 2.4a9.8 9.8 0 0 0-3.1 19.1c.5.1.7-.2.7-.5v-1.9c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 0 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.4-1.1.7-1.3-2.2-.3-4.6-1.1-4.6-4.9 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.8-2.3 4.7-4.6 4.9.4.3.7 1 .7 1.9V21c0 .3.2.6.7.5A9.8 9.8 0 0 0 12 2.4Z" /></svg>;

function CodeCard() {
  return <div className="hero-float hero-code-card" data-depth="1" aria-hidden="true"><div className="window-dots"><i/><i/><i/></div><div className="code-lines">{Array.from({length:6},(_,i)=><i key={i}/>)}</div></div>;
}

function TerminalCard() {
  return <div className="hero-float hero-terminal" data-depth=".7" aria-hidden="true"><div className="window-dots"><i/><i/><i/></div>{Array.from({length:3},(_,i)=><div className="terminal-row" key={i}><b>›</b><i/></div>)}</div>;
}

function IconTile({ type, className, depth = '.8' }) {
  return <div className={`hero-float hero-icon-tile ${className}`} data-depth={depth} aria-hidden="true">{type === 'code' ? <svg viewBox="0 0 48 48"><path d="m17 13-11 11 11 11M31 13l11 11-11 11M28 8l-8 32"/></svg> : <GitHubIcon/>}</div>;
}

function Orbit() {
  return <svg className="hero-orbit" viewBox="0 0 1000 430" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="orbit-gradient"><stop stopColor="#667cff"/><stop offset=".5" stopColor="#c449ff"/><stop offset="1" stopColor="#ff6ec7"/></linearGradient></defs><path id="orbit-path" d="M75 288C195 77 739 45 907 183C1084 329 598 410 264 357C89 329 22 239 158 151"/><circle className="orbit-dot" r="7"><animateMotion dur="12s" repeatCount="indefinite"><mpath href="#orbit-path"/></animateMotion></circle><circle className="orbit-dot second" r="4"><animateMotion dur="16s" begin="-7s" repeatCount="indefinite"><mpath href="#orbit-path"/></animateMotion></circle></svg>;
}

function ScrollIndicator() {
  return <div className="hero-scroll" aria-hidden="true"><span className="hero-mouse"><i/></span><svg viewBox="0 0 24 24"><path d="m6 7 6 6 6-6M6 13l6 6 6-6"/></svg></div>;
}

export default function HyperspeedSection() {
  const heroRef = useRef(null);
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const connect = document.querySelector('.connect-page');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
    const updateScroll = () => {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      const travel = Math.max(innerHeight * .9, 1);
      const raw = clamp(-rect.top / travel);
      const progress = clamp((raw - .12) / .88);
      const eased = progress * progress * (3 - 2 * progress);
      hero.style.setProperty('--scroll', eased.toFixed(4));
      hero.style.setProperty('--quick-scroll', clamp(raw / .08).toFixed(4));
      if (connect) {
        const connectRect = connect.getBoundingClientRect();
        const entrance = clamp((innerHeight * 1.08 - connectRect.top) / (innerHeight * .58));
        connect.style.setProperty('--connect-enter', (entrance * entrance * (3 - 2 * entrance)).toFixed(4));
      }
    };
    const requestUpdate = () => { if (!frame) frame = requestAnimationFrame(updateScroll); };
    addEventListener('scroll', requestUpdate, { passive: true });
    addEventListener('resize', requestUpdate, { passive: true });
    updateScroll();
    if (reducedMotion) return () => {
      removeEventListener('scroll', requestUpdate);
      removeEventListener('resize', requestUpdate);
      if (frame) cancelAnimationFrame(frame);
    };
    if (matchMedia('(pointer: coarse)').matches) return () => {
      removeEventListener('scroll', requestUpdate);
      removeEventListener('resize', requestUpdate);
      if (frame) cancelAnimationFrame(frame);
    };
    const move = ({clientX,clientY}) => { hero.style.setProperty('--px', ((clientX/innerWidth-.5)*2).toFixed(3)); hero.style.setProperty('--py', ((clientY/innerHeight-.5)*2).toFixed(3)); };
    addEventListener('pointermove', move, {passive:true});
    return () => {
      removeEventListener('pointermove', move);
      removeEventListener('scroll', requestUpdate);
      removeEventListener('resize', requestUpdate);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <section ref={heroRef} className="hyperspeed-section" aria-labelledby="hyperspeed-title">
    <div className="hero-scene">
      <div className="hero-aurora" aria-hidden="true"/><div className="hero-grid" aria-hidden="true"/><div className="hero-darkening" aria-hidden="true"/>
      <div className="hero-particles" aria-hidden="true">{Array.from({length:14},(_,i)=><i key={i}/>)}</div>
      <Orbit/>
      <IconTile type="code" className="hero-code-icon"/><IconTile type="github" className="hero-github-icon" depth="1"/>
      <div className="hyperspeed-section__content"><h1 id="hyperspeed-title"><span className="hero-line-mask"><span className="hero-greeting">Hi, I’m</span></span><span className="hero-line-mask"><span className="hero-name">Soumya.<i className="hero-cursor" aria-hidden="true"/></span></span></h1></div>
      <ScrollIndicator/><div className="hero-transition" aria-hidden="true"/>
    </div>
  </section>;
}
