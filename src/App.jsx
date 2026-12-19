import { useCallback, useEffect, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { EDUCATION, PROFILE, RIBBON_ITEMS } from './data/portfolioData';
import LoadingScreen from './components/LoadingScreen';
import TemPadDeck from './components/TemPadDeck';
import BranchTimeline from './components/BranchTimeline';
import DiagnosticsStack from './components/DiagnosticsStack';
import { CaseStudyModal, CommandPalette, EdgeSpine } from './components/Overlays';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('deck');
  const [scrollPct, setScrollPct] = useState(0);
  const [stackFilter, setStackFilter] = useState('all');
  const [modalProject, setModalProject] = useState(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const deckRef = useRef(null);
  const timelineRef = useRef(null);
  const timelineFillRef = useRef(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2200);
  }, []);

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    showToast(`COPIED // ${PROFILE.email}`);
  }, [showToast]);

  const handleJump = useCallback((selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }, []);

  // Lock page scrolling while entry loading screen is active
  useEffect(() => {
    document.body.classList.toggle('loader-active', isLoading);
    return () => {
      document.body.classList.remove('loader-active');
    };
  }, [isLoading]);

  // Global ⌘K / Ctrl+K shortcut
  useEffect(() => {
    const onKey = (e) => {
      if (isLoading) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isLoading]);

  // Scroll-triggered reveal animations
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-reveal]'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [stackFilter]);

  // 60fps requestAnimationFrame scroll choreography
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY || window.pageYOffset;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, y / maxScroll));
      setScrollPct(Math.round(pct * 100));

      // 1. Subtle TemPad launch deck scroll recede
      if (!reduced && deckRef.current) {
        const lift = Math.min(1, y / 560);
        const scale = 1 - lift * 0.032;
        deckRef.current.style.transform = `translate3d(0, ${(lift * 16).toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      }

      // 2. Subtle parallax drift on interactive project preview windows
      if (!reduced) {
        const vh = window.innerHeight;
        document.querySelectorAll('[data-parallax]').forEach((el) => {
          const rect = el.getBoundingClientRect();
          const norm = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
          const clamped = Math.max(-1, Math.min(1, norm));
          const strength = Number(el.getAttribute('data-parallax') || 14);
          el.style.transform = `translate3d(0, ${(clamped * strength).toFixed(1)}px, 0)`;
        });
      }

      // 4. Scroll-drawn branching timeline line
      if (timelineRef.current && timelineFillRef.current) {
        const rect = timelineRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        const fill = Math.max(0, Math.min(1, (vh * 0.65 - rect.top) / Math.max(1, rect.height)));
        timelineFillRef.current.style.transform = `scaleY(${fill.toFixed(3)})`;
      }

      // 5. Sync vertical edge spine active chapter
      const anchor = window.innerHeight * 0.38;
      let current = 'deck';
      document.querySelectorAll('[data-section]').forEach((sec) => {
        if (sec.getBoundingClientRect().top <= anchor) {
          current = sec.getAttribute('data-section') || 'deck';
        }
      });
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <div className={`app-shell ${isLoading ? 'app-shell--loading' : ''}`}>
      <EdgeSpine
        activeSection={activeSection}
        scrollPct={scrollPct}
        onJump={handleJump}
        onOpenCommand={() => setCmdOpen(true)}
      />

      <main className="main-stage">
        {/* STAGE 00: HEADERLESS ANODIZED IVORY TEMPAD DECK */}
        <TemPadDeck
          deckRef={deckRef}
          onJump={handleJump}
          onCopyEmail={handleCopyEmail}
          onFilterStack={setStackFilter}
          onOpenCommand={() => setCmdOpen(true)}
        />

        {/* CONTINUOUS SEAMLESS STACK MARQUEE */}
        <div className="ribbon-wrap" aria-hidden="true">
          <div className="ribbon-track mono">
            {[0, 1].map((dup) => (
              <div key={dup} className="ribbon-group">
                {RIBBON_ITEMS.map((item) => (
                  <span key={`${dup}-${item}`} className="ribbon-item">
                    {item}
                    <span className="ribbon-sep">·</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* STAGE 01: BRANCHING TIMELINE — PROJECTS */}
        <BranchTimeline
          timelineRef={timelineRef}
          fillRef={timelineFillRef}
          onInspect={setModalProject}
        />

        {/* STAGE 02: SYSTEM DIAGNOSTICS — TECHNICAL STACK */}
        <DiagnosticsStack filter={stackFilter} onFilterChange={setStackFilter} />

        {/* STAGE 03: PERSONNEL RECORDS — EDUCATION */}
        <section id="education" data-section="education" className="content-section">
          <div className="container">
            <div className="edu-layout">
              <div data-reveal>
                <p className="section-kicker mono">03 // Personnel Records</p>
                <h2 className="section-title" style={{ marginBottom: 14 }}>
                  Education
                </h2>
                <p className="section-lead">
                  Focused on full-stack web engineering, responsive UI architecture, and reliable backend systems.
                </p>
              </div>

              <div className="edu-list">
                {EDUCATION.map((edu) => (
                  <div key={edu.school} className="edu-card" data-reveal>
                    <div>
                      <h3 className="edu-school">{edu.school}</h3>
                      <p className="edu-degree">{edu.program}</p>
                    </div>
                    <span className={`edu-dates mono ${edu.current ? '' : 'edu-dates--muted'}`}>
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* STAGE 04: OPEN TRANSMISSION — CONTACT */}
        <section id="contact" data-section="contact" className="content-section">
          <div className="container">
            <div className="contact-console" data-reveal>
              <div className="contact-grid">
                <div>
                  <p className="section-kicker mono">04 // Open Transmission</p>
                  <h2 className="section-title" style={{ marginBottom: 14 }}>
                    Ready to build your next web system.
                  </h2>
                  <p className="section-lead">
                    Open to full-stack internships, junior developer roles, and select freelance engineering projects.
                  </p>
                </div>

                <div className="contact-actions">
                  <button
                    id="contact-copy-email"
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-primary mono"
                    style={{ justifyContent: 'center' }}
                  >
                    <span>COPY: {PROFILE.email}</span>
                  </button>

                  <a
                    id="contact-download-resume"
                    href={PROFILE.resumePath}
                    download="Kuznets_Calleja_Resume.pdf"
                    className="btn-outline mono"
                    style={{ justifyContent: 'center' }}
                  >
                    <span>DOWNLOAD RESUME PDF ↓</span>
                  </a>

                  <div className="contact-links-row">
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline mono"
                      style={{ justifyContent: 'center' }}
                    >
                      GITHUB ↗
                    </a>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline mono"
                      style={{ justifyContent: 'center' }}
                    >
                      LINKEDIN ↗
                    </a>
                  </div>
                </div>
              </div>

              <div className="contact-footer mono">
                <span>
                  {PROFILE.name.toUpperCase()} · {PROFILE.location.toUpperCase()}
                </span>
                <span>{PROFILE.phone}</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <CaseStudyModal project={modalProject} onClose={() => setModalProject(null)} />
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onJump={handleJump}
        onInspect={setModalProject}
        onCopyEmail={handleCopyEmail}
      />

      <div className={`toast mono ${toastMsg ? 'is-shown' : ''}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
      </div>
      <Analytics />
    </>
  );
}
