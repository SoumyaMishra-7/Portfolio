import { useEffect, useRef } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import './GetInTouchSection.css';

const contactLinks = [
  {
    label: 'Location',
    value: 'India',
    href: null
  },
  {
    label: 'Github',
    value: 'https://github.com/SoumyaMishra-7',
    href: 'https://github.com/SoumyaMishra-7'
  },
  {
    label: 'Linkedin',
    value: 'https://www.linkedin.com/in/soumya-mishra-0828a529a/',
    href: 'https://www.linkedin.com/in/soumya-mishra-0828a529a/'
  }
];

export default function GetInTouchSection() {
  const formRef = useRef(null);
  const [state, handleSubmit] = useForm('xwvjpwyk');
  const isSubmitted = state.succeeded;

  useEffect(() => {
    if (state.succeeded) {
      formRef.current?.reset();
    }
  }, [state.succeeded]);

  return (
    <section className="get-in-touch-section bg-[#0B0F19] text-slate-200" aria-labelledby="get-in-touch-title" data-scroll-scene>
      <div className="get-in-touch-shell">
        <div className="get-in-touch-header" data-reveal>
          <p className="get-in-touch-kicker">Available for thoughtful builds</p>
          <h2 id="get-in-touch-title">Get in Touch</h2>
        </div>

        <div className="contact-bento-grid">
          <aside className="contact-detail-panel" data-reveal>
            <div>
              <span className="contact-panel-index">01</span>
              <h3>Let&apos;s build something precise.</h3>
              <p>
                Send a brief note about your idea, collaboration, or role. I will get back with clear next steps.
              </p>
            </div>

            <div className="contact-link-list" aria-label="Contact details">
              {contactLinks.map((link) => (
                link.href ? <a className="contact-link-row" href={link.href} target="_blank" rel="noopener noreferrer" key={link.label}>
                  <span>{link.label}</span>
                  <strong>{link.value}</strong>
                </a> : <div className="contact-link-row" key={link.label}>
                  <span>{link.label}</span>
                  <strong>{link.value}</strong>
                </div>
              ))}
            </div>
          </aside>

          <div className="contact-form-card border border-white/5 backdrop-blur-md" data-reveal style={{ '--reveal-delay': '90ms' }}>
            <div className={`contact-state contact-state-form ${isSubmitted ? 'is-hidden' : 'is-visible'}`}>
              <div className="contact-form-heading">
                <span className="contact-panel-index">02</span>
                <h3>Start the conversation</h3>
              </div>

              <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
                <input
                  className="contact-honeypot"
                  type="text"
                  name="_gotcha"
                  tabIndex="-1"
                  autoComplete="off"
                  aria-hidden="true"
                />
                <input type="hidden" name="_subject" value="New portfolio contact message" />

                <label>
                  <span>Name</span>
                  <input name="name" type="text" placeholder="Your name" required />
                </label>

                <label>
                  <span>Email</span>
                  <input name="email" type="email" placeholder="you@example.com" required />
                  <ValidationError className="contact-field-error" field="email" errors={state.errors} />
                </label>

                <label className="contact-field-wide">
                  <span>Message</span>
                  <textarea name="message" rows="6" placeholder="Tell me what you want to build..." required />
                  <ValidationError className="contact-field-error" field="message" errors={state.errors} />
                </label>

                <button className="contact-submit-button" type="submit" disabled={state.submitting}>
                  <span>{state.submitting ? 'Sending...' : 'Send Message'}</span>
                </button>

                {state.errors ? (
                  <p className="contact-error" role="alert">
                    Message could not be sent. Please try again or email me directly.
                  </p>
                ) : null}
              </form>
            </div>

            <div className={`contact-state contact-state-success ${isSubmitted ? 'is-visible' : 'is-hidden'}`}>
              <span className="success-orbit" aria-hidden="true" />
              <p className="success-kicker">Message received</p>
              <h3>Thank you for looking at my portfolio!</h3>
              <p>
                Your message has been received, and I will revert back to you very soon.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
