import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import './CertificationsShowcase.css';

const certifications = [
  {
    title: 'Postman API Fundamentals Student Expert',
    badgeSrc: ''
  },
  {
    title: 'Oracle Cloud Infrastructure Certified Foundations',
    badgeSrc: ''
  },
  {
    title: 'Advanced Full-Stack Architecture Credentials',
    badgeSrc: ''
  }
];

const slideVariants = {
  enter: { opacity: 0, x: 52 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -52 }
};

export default function CertificationsShowcase({
  profileImageSrc,
  profileName
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % certifications.length);
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, []);

  const activeCertification = certifications[activeIndex];

  return (
    <section className="certifications-section bg-[#0B0F19] text-slate-300 mt-24 rounded-[28px] border border-slate-800/80 px-5 py-10 sm:px-8 md:px-10 md:py-14 overflow-hidden" aria-labelledby="certifications-title" data-reveal>
      <div className="mx-auto flex max-w-5xl flex-col items-center">
        <div className="selected-work-intro w-full text-center">
          <p className="selected-work-kicker">Validated technical foundations and platform mastery</p>
          <h2 id="certifications-title">✦ CERTIFICATIONS</h2>
        </div>

        <div className="mt-12 flex flex-col items-center text-center">
          <div className="h-28 w-28 overflow-hidden rounded-full border border-slate-700 bg-slate-900 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] sm:h-32 sm:w-32 md:h-36 md:w-36">
            {profileImageSrc ? (
              <img
                src={profileImageSrc}
                alt={profileName || 'Profile headshot'}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-black text-2xl font-semibold tracking-[0.2em] text-white sm:text-3xl">
                {(profileName || '')
                  .split(' ')
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((part) => part[0])
                  .join('')
                  .toUpperCase()}
              </div>
            )}
          </div>

          {profileName ? (
            <p className="mt-5 inline-flex rounded-full bg-white/90 px-5 py-2 text-lg font-bold tracking-tight text-slate-900 shadow-sm sm:text-xl md:text-2xl">
              {profileName}
            </p>
          ) : null}
        </div>

        <div className="mt-16 flex w-full justify-center">
          <div className="flex min-h-[280px] w-full max-w-4xl items-center justify-center rounded-[24px] border border-slate-800/80 bg-slate-950/55 px-6 py-14 sm:min-h-[320px] sm:px-10 sm:py-16 md:min-h-[360px] md:px-14 md:py-20">
            <div className="flex min-h-[180px] w-full items-center justify-center overflow-hidden text-center sm:min-h-[220px] md:min-h-[240px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.article
                  key={activeCertification.title}
                  className="certification-card mx-auto w-full max-w-4xl"
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                >
                  <div className="certification-badge-frame">
                    {activeCertification.badgeSrc ? (
                      <img
                        src={activeCertification.badgeSrc}
                        alt={`${activeCertification.title} badge`}
                        className="certification-badge-img"
                      />
                    ) : null}
                  </div>

                  <h3 className="certification-title mx-auto px-2 text-5xl font-bold tracking-tight text-white text-balance leading-[0.95] sm:text-6xl md:text-7xl lg:text-8xl">
                    {activeCertification.title}
                  </h3>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
