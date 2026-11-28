import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import './IntroMotionSection.css';

const INTRO_DURATION = 4750;
const HANDOFF_START = 4080;
const INTRO_SECTION_DURATION = 1900;

function IntroWords() {
  return <div className="opening-system__word-track" aria-hidden="true">
    <strong className="opening-system__word opening-system__word--hi">HI!</strong>
    <strong className="opening-system__word opening-system__word--im">I&apos;M</strong>
    <strong className="opening-system__word opening-system__word--name">SOUMYA</strong>
  </div>;
}

export default function IntroMotionSection() {
  const sectionRef = useRef(null);
  const [handoffStarted, setHandoffStarted] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 85, damping: 28, mass: 0.35 });

  useEffect(() => {
    if (reduced) {
      setHandoffStarted(true);
      setIntroComplete(true);
      setUnlocked(true);
      return undefined;
    }

    const handoffTimer = window.setTimeout(() => setHandoffStarted(true), HANDOFF_START);
    const introTimer = window.setTimeout(() => setIntroComplete(true), INTRO_DURATION);
    const unlockTimer = window.setTimeout(
      () => setUnlocked(true),
      HANDOFF_START + INTRO_SECTION_DURATION,
    );
    document.documentElement.classList.add('opening-sequence-active');
    return () => {
      window.clearTimeout(handoffTimer);
      window.clearTimeout(introTimer);
      window.clearTimeout(unlockTimer);
      document.documentElement.classList.remove('opening-sequence-active');
    };
  }, [reduced]);

  useEffect(() => {
    if (unlocked) document.documentElement.classList.remove('opening-sequence-active');
  }, [unlocked]);

  const pageIntroOpacity = useTransform(progress, [0, 0.22, 0.74], [1, 1, 0]);
  const pageIntroY = useTransform(progress, [0, 0.74], [0, -45]);
  const handoffBallX = useTransform(progress, [0, 0.2, 0.48, 0.72, 1], ['0vw', '0vw', '-3vw', '2vw', '0vw']);
  const handoffBallY = useTransform(progress, [0, 0.2, 0.48, 0.72, 1], ['0vh', '0vh', '17vh', '43vh', '67vh']);
  const handoffBallScale = useTransform(progress, [0, 0.12, 0.24], [1, 1, 2]);
  const handoffBallOpacity = useTransform(progress, [0, 0.08, 0.16, 0.88, 1], [0, 0, 1, 1, 0]);

  return <section ref={sectionRef} className={`opening-system ${reduced ? 'opening-system--reduced' : ''}`} aria-label="Soumya introduction">
    <div className="opening-system__stage">
      {!introComplete && !reduced && <div className="opening-system__intro-sequence" aria-hidden="true">
        <div className="opening-system__intro-light">
          <IntroWords />
          <div className="opening-system__preloader" aria-hidden="true">
            <div className="opening-system__preloader-orbit">
              <i className="opening-system__preloader-ripple" />
              <i className="opening-system__preloader-ring" />
              <i className="opening-system__preloader-ball" />
            </div>
            <div className="opening-system__preloader-progress"><i /></div>
            <p>Initializing experience</p>
          </div>
        </div>
        <div className="opening-system__intro-circle">
          <IntroWords />
        </div>
      </div>}
      <motion.div
        className={`opening-system__page-intro ${handoffStarted ? 'opening-system__page-intro--visible' : ''}`}
        style={unlocked && !reduced ? { opacity: pageIntroOpacity, y: pageIntroY } : undefined}
      >
        <div className="opening-system__entry-line" aria-hidden="true" />
        <div className="opening-system__entry-marker" aria-hidden="true">
          <i />
        </div>
        <p className="opening-system__intro">
          <span><b>I build thoughtful digital products where</b></span>
          <span><b>clean design meets reliable engineering —</b></span>
          <span><b>creating intuitive, scalable experiences made for</b></span>
          <span><b>real-world use.</b></span>
        </p>
      </motion.div>
      {unlocked && !reduced && <motion.i
        className="opening-system__handoff-ball"
        style={{ x: handoffBallX, y: handoffBallY, scale: handoffBallScale, opacity: handoffBallOpacity }}
        aria-hidden="true"
      />}
    </div>
  </section>;
}
