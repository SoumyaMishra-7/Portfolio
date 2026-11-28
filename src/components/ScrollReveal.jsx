import { useEffect, useRef, useState } from 'react';

export default function ScrollReveal({
  children,
  baseOpacity = 0,
  enableBlur = false,
  baseRotation = 0,
  blurStrength = 0,
  className = ''
}) {
  const revealRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = revealRef.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.28 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={revealRef}
      className={`scroll-reveal ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      style={{
        '--base-opacity': baseOpacity,
        '--base-rotation': `${baseRotation}deg`,
        '--blur-strength': enableBlur ? `${blurStrength}px` : '0px'
      }}
    >
      {children}
    </div>
  );
}
