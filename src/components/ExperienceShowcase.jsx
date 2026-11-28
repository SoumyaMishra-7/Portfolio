import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import './ExperienceShowcase.css';

const experiences = [
  
{
  role: 'Software Development Engineer Intern',
  context: 'Altius Soft - Enterprise AI Platform',
  timeline: 'Jul 2026 - Oct 2026',
  title: 'Engineering Enterprise AI Systems for 2,000+ Users',
  paragraphs: [
    'During my 4-month internship at Altius Soft, I contributed to the development of an enterprise-grade AI platform designed for 2,000+ internal users. Working across Python, FastAPI, React, and TypeScript, I helped build backend services, integrate REST APIs, and develop responsive application interfaces. My contributions focused on turning complex AI capabilities into reliable, maintainable features within a production-oriented engineering environment.',

    'I worked with asynchronous processing architectures using Celery and Redis, PostgreSQL-backed data workflows, and Docker-based development environments. My engineering exposure included AI-powered meeting intelligence, transcription workflows, background job orchestration, and LLM integrations. I also contributed to debugging, API reliability, and end-to-end validation, with a 14/14 passing test suite demonstrating integration stability. These experiences strengthened my understanding of distributed workloads, backend scalability, and performance-conscious system design.',

    'Beyond implementation, this internship transformed how I approach software engineering. I gained hands-on experience navigating enterprise codebases, collaborating on technical decisions, diagnosing integration issues, and delivering maintainable solutions. Combining real-world backend development with strong fundamentals in DSA, OOP, DBMS, and system design, I developed the technical depth and ownership mindset needed to contribute effectively as a Software Development Engineer.'
  ]
},
  {
  role: 'Project Admin',
  context: 'Open Source Connect Global 2026 - WalletWise',
  timeline: 'Jan 2026-Apr 2026',
  title: 'Leading WalletWise from idea to a scalable finance platform',
  paragraphs: [
    'As Project Admin of WalletWise, I led the development of an AI-powered student finance platform, driving the project from initial architecture to deployment. My responsibilities extended beyond writing code—I coordinated contributors, reviewed pull requests, defined technical direction, and ensured that frontend, backend, and database systems evolved as a cohesive product.',

    'Building WalletWise taught me how to balance product vision with engineering execution. I worked across React, Express, MongoDB, and deployment pipelines, solving challenges ranging from authentication flows and API design to state management and production reliability. Managing an open-source project with multiple contributors strengthened my ability to make technical decisions that were scalable, maintainable, and easy for others to build upon.',

    'The experience reinforced the importance of end-to-end ownership. From defining requirements and designing system architecture to debugging deployment issues and refining user experience, I learned how successful products are built through continuous iteration, collaboration, and attention to both technical quality and user impact.'
  ]
},
  {
  role: 'Project Admin',
  context: 'Girlscript Summer of Code 2026 - ForgeCLI',
  timeline: 'Present',
  title: 'Building cloud-native automation that simplifies deployment and infrastructure management',
  paragraphs: [
    'My work on ForgeCLI has focused on simplifying modern DevOps workflows through a developer-first command-line experience. The project aims to reduce the complexity of deployments, monitoring, scaling, and infrastructure management by transforming multi-step cloud operations into intuitive terminal commands that help developers move from code to production faster.',

    'Building ForgeCLI required a deep understanding of deployment pipelines, containerized applications, Kubernetes orchestration, monitoring systems, and infrastructure automation. I learned how to design command workflows that remain simple for developers while managing the complexity of backend services, distributed systems, logging, and real-time infrastructure operations behind the scenes.',

    'The experience strengthened my ability to think beyond application development and focus on platform engineering principles. I contributed to creating reliable automation paths, scalable architecture patterns, and developer-friendly workflows that improve productivity while exposing users to the core concepts of modern cloud-native infrastructure and operational excellence.'
  ]
}
];

export default function ExperienceShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeExperience = experiences[activeIndex];

  return (
    <section className="experience-showcase bg-[#0B0F19] text-slate-300 mt-24 rounded-[28px] border border-slate-800/80 px-5 py-10 sm:px-8 md:px-10 md:py-14 overflow-hidden" data-reveal>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-24">
            <p className="text-2xl md:text-3xl tracking-[0.2em] uppercase text-slate-500 font-semibold">
              &#10022; Experience
            </p>

            <div className="mt-8 flex gap-3 overflow-x-auto pb-3 md:mt-10 md:block md:space-y-2 md:overflow-visible md:pb-0">
              {experiences.map((experience, index) => {
                const isActive = activeIndex === index;

                return (
                  <button
                    className={`relative min-w-[240px] rounded-2xl px-5 py-4 text-left transition-colors md:min-w-0 md:w-full ${
                      isActive ? 'text-white' : 'text-slate-500 hover:text-slate-300'
                    }`}
                    key={experience.context}
                    onClick={() => setActiveIndex(index)}
                    type="button"
                    aria-pressed={isActive}
                  >
                    {isActive && (
                      <motion.span
                        className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full bg-cyan-400"
                        layoutId="experience-active-indicator"
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      />
                    )}
                    {isActive && (
                      <motion.span
                        className="absolute inset-0 rounded-2xl bg-slate-900/70"
                        layoutId="experience-active-surface"
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      />
                    )}
                    <span className="relative z-10 block text-sm font-medium md:text-base">
                      {experience.role}
                    </span>
                    <span className="relative z-10 mt-1 block text-xs uppercase tracking-widest text-slate-600">
                      {experience.context}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="md:col-span-8">
          <div className="min-h-[420px] rounded-[24px] border border-slate-800/80 bg-slate-950/60 p-6 shadow-2xl shadow-black/30 sm:p-8 md:p-10">
            <AnimatePresence mode="wait">
              <motion.article
                animate={{ opacity: 1, y: 0 }}
                className="h-full"
                exit={{ opacity: 0, y: -10 }}
                initial={{ opacity: 0, y: 10 }}
                key={activeExperience.context}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
              >
                <p className="text-xs uppercase tracking-widest text-cyan-400">
                  {activeExperience.timeline}
                </p>
                <h3 className="mt-4 max-w-3xl text-2xl font-bold tracking-tight text-white md:text-3xl">
                  {activeExperience.title}
                </h3>

                <div className="mt-8 space-y-4 text-base leading-relaxed text-slate-300">
                  {activeExperience.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
