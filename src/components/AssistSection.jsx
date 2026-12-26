import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import './CardSwap.css';

const SERVICES = [
  {
    title: 'Full-Stack Development',
    line: 'I build complete, production-minded applications — connecting responsive interfaces to reliable backend services, structured data and maintainable business logic.',
    skills: ['React & TypeScript', 'FastAPI', 'Node.js & Express', 'PostgreSQL'],
    position: 46, range: [0.12, 0.28],
  },
  {
    title: 'API Integration & Data Flow',
    line: 'I connect systems through validated APIs and predictable data flows. I work with real-time updates, external integrations, retries and resilient communication between services.',
    skills: ['REST APIs', 'WebSockets', 'Validation', 'Retries & idempotency'],
    position: 56.5, range: [0.29, 0.45],
  },
  {
    title: 'Debugging & Optimization',
    line: 'I investigate bottlenecks, backend failures and inconsistent application behaviour, then improve reliability using systematic debugging, targeted optimization and regression testing.',
    skills: ['Performance analysis', 'Logs & tracing', 'API testing', 'Async processing'],
    position: 67, range: [0.46, 0.62],
  },
  {
    title: 'Clean UI & User Experience',
    line: 'I translate complex functionality into interfaces that feel intuitive, responsive and intentional. I care about hierarchy, interaction design and smooth, purposeful motion.',
    skills: ['Responsive interfaces', 'React components', 'Accessible interactions', 'Motion design'],
    position: 77.5, range: [0.63, 0.79],
  },
  {
    title: 'Project Architecture',
    line: 'I structure applications around maintainable boundaries, scalable data workflows and dependable deployment practices — from asynchronous jobs to service integrations.',
    skills: ['Modular services', 'Celery & Redis', 'Docker', 'CI/CD'],
    position: 88, range: [0.80, 0.96],
  },
];

function ExpertisePanel({ service, index, progress, reduced, mobile }) {
  const [start, end] = service.range;
  // The reveal starts at the exact point on the panel's upper edge under the ball.
  const origin = mobile ? (service.position - 8) / 87 * 100 : (service.position - 40) / 54 * 100;
  const radius = useTransform(progress, [start, start + 0.046, end - 0.036, end], [0, 145, 145, 0]);
  const clipPath = useTransform(radius, r => `circle(${r}% at ${origin}% 0%)`);
  const opacity = useTransform(progress, [start, start + 0.012, end - 0.008, end], [0, 1, 1, 0]);
  const copyOpacity = useTransform(progress, [start + 0.013, start + 0.049, end - 0.04, end - 0.014], [0, 1, 1, 0]);
  const copyY = useTransform(progress, [start + 0.013, start + 0.049, end - 0.04, end - 0.014], [16, 0, 0, -8]);
  const contentStyle = reduced ? undefined : { opacity: copyOpacity, y: copyY };
  return <motion.article className="assist-milestone" style={reduced ? undefined : { opacity }}>
    <motion.div className="assist-milestone__panel" style={reduced ? undefined : { clipPath }}>
      <motion.div className="assist-milestone__meta" style={contentStyle}><span>{String(index + 1).padStart(2,'0')} / {String(SERVICES.length).padStart(2,'0')}</span><i aria-hidden="true"/><span>Expertise</span></motion.div>
      <motion.h3 style={contentStyle}>{service.title}</motion.h3>
      <motion.p style={contentStyle}>{service.line}</motion.p>
      <motion.div className="assist-milestone__skills" style={contentStyle} aria-label="Technologies and capabilities">
        {service.skills.map(skill => <span key={skill}>{skill}</span>)}
      </motion.div>
    </motion.div>
  </motion.article>;
}

export default function AssistSection() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 760px)');
    const change = () => setMobile(query.matches);
    query.addEventListener('change', change);
    return () => query.removeEventListener('change', change);
  }, []);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 32, mass: .28 });
  // Strictly increasing x positions, with a pause at each milestone while its panel opens.
  const ballPosition = useTransform(progress,
    [0, .12, .263, .29, .433, .46, .603, .63, .773, .80, .943, .99, 1],
    [7, 46, 46, 56.5, 56.5, 67, 67, 77.5, 77.5, 88, 88, 93, 93]);
  const ballLeft = useTransform(ballPosition, value => value + '%');
  const routeProgress = useTransform(ballPosition, value => Math.max(0, Math.min(1, (value - 7) / 86)));
  const ballScale = useTransform(progress, [0, .12, .96, 1], [.65, 1, 1, 1]);

  return <section ref={sectionRef} className={`assist-page assist-page--milestones ${reduced ? 'assist-page--reduced' : ''}`} aria-labelledby="assist-heading">
    <div className="assist-stage">
      <header className="assist-copy">
        <p className="assist-kicker">What I Do</p>
        <h2 id="assist-heading">What can I help you with?</h2>
      </header>

      {!reduced && <div className="assist-route" aria-hidden="true">
        <motion.i className="assist-route__fill" style={{ scaleX: routeProgress }} />
        {SERVICES.map(service => <i key={service.title} className="assist-route__point" style={{left: ((service.position - 7) / 86 * 100) + '%'}} />)}
      </div>}

      <div className="assist-services">
        {SERVICES.map((service, index) => <ExpertisePanel key={service.title} service={service} index={index} progress={progress} reduced={reduced} mobile={mobile} />)}
      </div>
      {!reduced && <motion.i className="assist-ball" style={{ left: ballLeft, scale: ballScale }} aria-hidden="true" />}
    </div>
  </section>;
}
