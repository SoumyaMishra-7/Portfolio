import { useEffect, useState } from 'react';
import './OpeningIntro.css';

const SESSION_KEY = 'portfolio-opening-intro-played';
const FALLBACK_DURATION = 3800;

function shouldPlayIntro() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;

  try {
    return window.sessionStorage.getItem(SESSION_KEY) !== 'true';
  } catch {
    return true;
  }
}

export default function OpeningIntro() {
  const [isVisible, setIsVisible] = useState(shouldPlayIntro);

  useEffect(() => {
    if (!isVisible) return undefined;

    const portfolio = document.getElementById('portfolio-content');
    document.documentElement.classList.add('portfolio-intro-active');
    if (portfolio) portfolio.inert = true;

    try {
      window.sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // Storage can be unavailable in privacy-restricted browsing contexts.
    }

    const fallback = window.setTimeout(() => setIsVisible(false), FALLBACK_DURATION);

    return () => {
      window.clearTimeout(fallback);
      document.documentElement.classList.remove('portfolio-intro-active');
      if (portfolio) portfolio.inert = false;
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      className="opening-intro"
      aria-hidden="true"
      onAnimationEnd={event => {
        if (event.target === event.currentTarget) setIsVisible(false);
      }}
    >
      <div className="opening-intro__orb" />
      <div className="opening-intro__landing-line" />

      <div className="opening-intro__words">
        <span className="opening-intro__mask opening-intro__mask--hi">
          <strong>Hi!</strong>
        </span>
        <span className="opening-intro__mask opening-intro__mask--im">
          <strong>I’m</strong>
        </span>
        <span className="opening-intro__mask opening-intro__mask--name">
          <strong>Soumya</strong>
        </span>
      </div>
    </div>
  );
}
