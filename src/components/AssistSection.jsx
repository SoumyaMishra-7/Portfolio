import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef } from 'react';
import './CardSwap.css';

const SERVICES = [
  {
    title: 'Full-Stack Development',
    line: 'I can help you design and build complete web applications, from intuitive frontend interfaces to scalable backend systems.',
    visual: 'application',
    range: [0.07, 0.2],
  },
  {
    title: 'API Integration & Data Flow',
    line: 'I can help you integrate external APIs and manage data flow across your application.',
    visual: 'api',
    range: [0.26, 0.39],
  },
  {
    title: 'Debugging & Optimization',
    line: 'I can help identify bugs and improve performance in your applications.',
    visual: 'debug',
    range: [0.45, 0.58],
  },
  {
    title: 'Clean UI & User Experience',
    line: 'I can help create responsive and user-friendly interfaces.',
    visual: 'interface',
    range: [0.64, 0.77],
  },
  {
    title: 'Project Architecture',
    line: 'I can help structure your projects in a scalable and maintainable way.',
    visual: 'architecture',
    range: [0.83, 0.96],
  },
];

function ServiceVisual({ type }) {
  if (type === 'api') {
    return <svg viewBox="0 0 800 500" role="img" aria-label="API data flow diagram">
      <rect x="70" y="125" width="180" height="250" rx="6" />
      <rect x="550" y="125" width="180" height="250" rx="6" />
      <circle cx="400" cy="250" r="62" />
      <path d="M250 205H338M462 205h88M250 295h88M462 295h88" />
      <path d="m322 190 16 15-16 15M478 190l-16 15 16 15M322 280l16 15-16 15M478 280l-16 15 16 15" />
      <line x1="105" y1="175" x2="215" y2="175" /><line x1="105" y1="215" x2="190" y2="215" />
      <line x1="585" y1="175" x2="695" y2="175" /><line x1="585" y1="215" x2="670" y2="215" />
      <circle className="service-visual__fill" cx="400" cy="250" r="9" />
    </svg>;
  }

  if (type === 'debug') {
    return <svg viewBox="0 0 800 500" role="img" aria-label="Code debugging interface">
      <rect x="72" y="70" width="656" height="360" rx="8" />
      <line x1="72" y1="128" x2="728" y2="128" />
      <circle className="service-visual__fill" cx="112" cy="99" r="7" />
      <circle cx="140" cy="99" r="7" /><circle cx="168" cy="99" r="7" />
      <path d="M132 178h182M132 218h310M172 258h228M172 298h330M132 338h250" />
      <rect className="service-visual__focus" x="474" y="166" width="190" height="196" rx="4" />
      <path d="m526 222 34 28-34 28M584 278h34" />
    </svg>;
  }

  if (type === 'interface') {
    return <svg viewBox="0 0 800 500" role="img" aria-label="Responsive interface layouts">
      <rect x="70" y="86" width="440" height="310" rx="8" />
      <line x1="70" y1="138" x2="510" y2="138" />
      <rect x="112" y="180" width="148" height="168" rx="4" />
      <path d="M292 190h160M292 228h128M292 286h160M292 324h92" />
      <rect className="service-visual__focus" x="552" y="146" width="174" height="286" rx="18" />
      <line x1="580" y1="206" x2="698" y2="206" />
      <rect x="580" y="242" width="118" height="92" rx="4" />
      <line x1="580" y1="370" x2="670" y2="370" />
    </svg>;
  }

  if (type === 'architecture') {
    return <svg viewBox="0 0 800 500" role="img" aria-label="Project architecture blocks">
      <rect x="288" y="48" width="224" height="92" rx="5" />
      <rect x="76" y="222" width="186" height="102" rx="5" />
      <rect x="307" y="222" width="186" height="102" rx="5" />
      <rect x="538" y="222" width="186" height="102" rx="5" />
      <rect x="307" y="380" width="186" height="74" rx="5" />
      <path d="M400 140v42M169 182h462M169 182v40M400 182v40M631 182v40M400 324v56" />
      <circle className="service-visual__fill" cx="400" cy="182" r="8" />
    </svg>;
  }

  return <svg viewBox="0 0 800 500" role="img" aria-label="Full-stack web application interface">
    <rect x="62" y="64" width="676" height="372" rx="8" />
    <line x1="62" y1="124" x2="738" y2="124" />
    <circle className="service-visual__fill" cx="104" cy="94" r="7" />
    <circle cx="132" cy="94" r="7" /><circle cx="160" cy="94" r="7" />
    <rect x="104" y="168" width="190" height="224" rx="4" />
    <path d="M338 178h310M338 222h240M338 294h310M338 338h174" />
    <rect className="service-visual__focus" x="550" y="322" width="98" height="46" rx="23" />
  </svg>;
}

function ServiceFrame({ service, index, progress, reduced }) {
  const [start, end] = service.range;
  const direction = index % 2 === 0 ? 1 : -1;
  const panelOrigin = index % 2 === 0 ? '9% 50%' : '58% 50%';
  const opacity = useTransform(progress, [start, start + 0.022, end - 0.018, end], [0, 1, 1, 0]);
  const x = useTransform(progress, [start, start + 0.032, end - 0.03, end], [direction * 24, 0, 0, direction * -24]);
  const panelClip = useTransform(
    progress,
    [start, start + 0.032, end - 0.03, end],
    [
      `ellipse(8px 8px at ${panelOrigin})`,
      `ellipse(125vmax 94vmax at ${panelOrigin})`,
      `ellipse(125vmax 94vmax at ${panelOrigin})`,
      `ellipse(8px 8px at ${panelOrigin})`,
    ],
  );
  const visualClip = useTransform(progress, [start - 0.01, start + 0.055], ['inset(0 100% 0 0)', 'inset(0 0% 0 0)']);
  const lineScale = useTransform(progress, [start + 0.015, start + 0.065], [0, 1]);
  const metaY = useTransform(progress, [start + 0.035, start + 0.08], [32, 0]);
  const metaOpacity = useTransform(progress, [start + 0.035, start + 0.08], [0, 1]);

  return <motion.article
    className={`assist-service ${index % 2 ? 'assist-service--reverse' : ''}`}
    style={reduced ? undefined : { opacity, x }}
    aria-hidden={!reduced && undefined}
  >
    <motion.div className="assist-service__panel" style={reduced ? undefined : { clipPath: panelClip }}>
      <motion.div className="assist-service__visual" style={reduced ? undefined : { clipPath: visualClip }}>
        <ServiceVisual type={service.visual} />
      </motion.div>
      <motion.div className="assist-service__copy" style={reduced ? undefined : { y: metaY, opacity: metaOpacity }}>
        <div className="assist-service__label">
          <span>{String(index + 1).padStart(2, '0')}</span>
          <h3>{service.title}</h3>
        </div>
        <motion.i className="assist-service__rule" style={reduced ? undefined : { scaleX: lineScale }} aria-hidden="true" />
        <p>{service.line}</p>
      </motion.div>
    </motion.div>
  </motion.article>;
}

export default function AssistSection() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 92, damping: 27, mass: 0.32 });
  const titleOpacity = useTransform(progress, [0, 0.035, 0.19, 0.3], [0, 1, 1, 0]);
  const titleY = useTransform(progress, [0, 0.08, 0.3], [48, 0, -60]);
  const ballStops = [0, 0.07, 0.2, 0.26, 0.39, 0.45, 0.58, 0.64, 0.77, 0.83, 0.96, 1];
  const ballX = useTransform(progress, ballStops, ['-43vw', '-43vw', '-43vw', '18vw', '18vw', '-43vw', '-43vw', '18vw', '18vw', '-43vw', '-43vw', '18vw']);
  const ballY = useTransform(progress, [0, 1], ['50vh', '50vh']);
  const ballScale = useTransform(progress, [0, 0.08, 0.13], [0.7, 0.9, 1]);

  return <section ref={sectionRef} className={`assist-page ${reduced ? 'assist-page--reduced' : ''}`} aria-labelledby="assist-heading">
    <div className="assist-stage">
      <motion.header className="assist-copy" style={reduced ? undefined : { opacity: titleOpacity, y: titleY }}>
        <p className="assist-kicker">What I Do</p>
        <h2 id="assist-heading">What can I help you with?</h2>
      </motion.header>

      <div className="assist-services">
        {SERVICES.map((service, index) => <ServiceFrame
          key={service.title}
          service={service}
          index={index}
          progress={progress}
          reduced={reduced}
        />)}
      </div>

      {!reduced && <motion.i className="assist-ball" style={{ x: ballX, y: ballY, scale: ballScale }} aria-hidden="true" />}
    </div>
  </section>;
}
