import { useEffect, useMemo, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

function formatManilaClock() {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Manila',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(now);
    return `${parts.replace(',', ' //')} PHT`;
  } catch {
    return 'MANILA // UTC+8';
  }
}

export default function TemPadDeck({
  deckRef,
  onJump,
  onCopyEmail,
  onFilterStack,
  onOpenCommand,
}) {
  const [activeMod, setActiveMod] = useState('projects');
  const [showGrid, setShowGrid] = useState(true);
  const [clock, setClock] = useState(formatManilaClock);

  useEffect(() => {
    const timer = setInterval(() => setClock(formatManilaClock()), 1000);
    return () => clearInterval(timer);
  }, []);

  const modules = useMemo(
    () => ({
      projects: {
        code: 'MOD.01',
        lead: 'S',
        subtitleRest: 'ELECT PROGRAM — DEPLOYED WORK',
        desc: 'Full-stack web applications built with Next.js, Laravel, Supabase, and MySQL — each shipped with a live deployment.',
        actions: [
          { label: '1. DIAGNOSECURE+ // LIMS', meta: 'NEXT.JS', run: () => onJump('#p-diagnosecure') },
          { label: '2. UMATTER // GEMINI AI', meta: 'LARAVEL', run: () => onJump('#p-umatter') },
          { label: '3. MAKATI HERITAGE // ARCHIVE', meta: '23 BRGY', run: () => onJump('#p-makati') },
          { label: '4. ENTER BRANCHING TIMELINE', meta: 'SCROLL ↓', run: () => onJump('#timeline') },
        ],
      },
      identity: {
        code: 'MOD.02',
        lead: 'P',
        subtitleRest: 'ERSONNEL FILE — KUZNETS Z. CALLEJA',
        desc: PROFILE.summary,
        actions: [
          { label: '1. VIEW EDUCATION RECORDS', meta: 'UMAK BSIT', run: () => onJump('#education') },
          { label: '2. OPEN GITHUB PROFILE', meta: 'ZACHARY19C', run: () => window.open(PROFILE.github, '_blank', 'noopener,noreferrer') },
          { label: '3. OPEN LINKEDIN PROFILE', meta: 'EXTERNAL ↗', run: () => window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer') },
          { label: '4. COPY DIRECT EMAIL', meta: 'CLIPBOARD', run: onCopyEmail },
        ],
      },
      systems: {
        code: 'MOD.03',
        lead: 'D',
        subtitleRest: 'IAGNOSTICS — FULL-STACK WEB',
        desc: 'End-to-end full-stack web capabilities spanning React, Next.js, TypeScript, Laravel, PHP, MySQL, Supabase, and REST APIs.',
        actions: [
          { label: '1. VIEW FULL TECH MATRIX', meta: 'ALL STACK', run: () => { onFilterStack('all'); onJump('#stack'); } },
          { label: '2. FILTER: FRONTEND STACK', meta: 'REACT/NEXT', run: () => { onFilterStack('frontend'); onJump('#stack'); } },
          { label: '3. FILTER: BACKEND & TOOLS', meta: 'LARAVEL/DB', run: () => { onFilterStack('backend'); onJump('#stack'); } },
          { label: '4. INSPECT UMATTER RBAC', meta: 'LIVE VIEW', run: () => onJump('#p-umatter') },
        ],
      },
      dossier: {
        code: 'MOD.04',
        lead: 'D',
        subtitleRest: 'IRECTORY — RESUME & CONTACT',
        desc: 'Recruiter shortcuts for full-stack internships, junior developer positions, and freelance engineering projects in Metro Manila or remote.',
        actions: [
          {
            label: '1. DOWNLOAD RESUME PDF',
            meta: 'PDF ↓',
            run: () => {
              const a = document.createElement('a');
              a.href = PROFILE.resumePath;
              a.download = 'Kuznets_Calleja_Resume.pdf';
              a.click();
            },
          },
          { label: '2. COPY EMAIL ADDRESS', meta: 'GMAIL', run: onCopyEmail },
          { label: '3. JUMP TO CONTACT CONSOLE', meta: PROFILE.phone, run: () => onJump('#contact') },
          { label: '4. OPEN QUICK PALETTE', meta: '⌘K', run: onOpenCommand },
        ],
      },
    }),
    [onCopyEmail, onFilterStack, onJump, onOpenCommand]
  );

  // Allow keyboard keys 1-4 to execute active Action List commands
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const num = Number(e.key);
      if (num >= 1 && num <= 4) {
        const act = modules[activeMod]?.actions[num - 1];
        if (act) act.run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeMod, modules]);

  const current = modules[activeMod];

  return (
    <section id="deck" data-section="deck" className="deck-section container">
      {/* Subtle Hardware Bezel Controls (No Traditional Header!) */}
      <div className="deck-top-strip boot-reveal">
        <div className="deck-identity-line mono">
          <strong>UNIT KZC-02</strong>
          <span>//</span>
          <span>ANODIZED IVORY</span>
        </div>

        <div className="deck-bezel-controls">
          <button
            id="toggle-matrix-grid"
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            className={`bezel-btn mono ${showGrid ? 'is-active' : ''}`}
            aria-pressed={showGrid}
          >
            <span>MATRIX {showGrid ? 'ON' : 'OFF'}</span>
          </button>

          <button
            id="deck-open-cmd"
            type="button"
            onClick={onOpenCommand}
            className="bezel-btn mono"
            aria-label="Open command palette"
          >
            <span>JUMP</span>
            <span>⌘K</span>
          </button>

          <a
            id="deck-download-resume"
            href={PROFILE.resumePath}
            download="Kuznets_Calleja_Resume.pdf"
            className="bezel-btn bezel-btn--solid mono"
          >
            <span>RESUME PDF</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" x2="12" y1="15" y2="3" />
            </svg>
          </a>
        </div>
      </div>

      {/* Main TemPad Hardware Console */}
      <div ref={deckRef} className="tempad-chassis boot-reveal">
        <span className="chassis-rivet chassis-rivet--tl" aria-hidden="true" />
        <span className="chassis-rivet chassis-rivet--tr" aria-hidden="true" />
        <span className="chassis-rivet chassis-rivet--bl" aria-hidden="true" />
        <span className="chassis-rivet chassis-rivet--br" aria-hidden="true" />

        <div className={`tempad-screen ${showGrid ? 'has-grid' : ''}`}>
          <div className="tempad-grid">
            {/* Far-Left Vertical Micro-Glyph Rail */}
            <div className="glyph-strip" role="toolbar" aria-label="Module quick switches">
              <button
                type="button"
                className={`glyph-btn ${activeMod === 'projects' ? 'is-active' : ''}`}
                onClick={() => setActiveMod('projects')}
                title="Portal // Work"
                aria-label="Select Work module"
              >
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M2 5V2h3M11 2h3v3M14 11v3h-3M5 14H2v-3" />
                </svg>
              </button>
              <button
                type="button"
                className={`glyph-btn ${activeMod === 'identity' ? 'is-active' : ''}`}
                onClick={() => setActiveMod('identity')}
                title="Kuznets // Bio"
                aria-label="Select Bio module"
              >
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="2.5" y="2.5" width="11" height="11" />
                  <circle cx="8" cy="8" r="2.4" />
                </svg>
              </button>
              <button
                type="button"
                className={`glyph-btn ${activeMod === 'systems' ? 'is-active' : ''}`}
                onClick={() => setActiveMod('systems')}
                title="Systems // Stack"
                aria-label="Select Systems module"
              >
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M2.5 2.5h11v11h-11zM2.5 13.5 13.5 2.5" />
                </svg>
              </button>
              <button
                type="button"
                className={`glyph-btn ${activeMod === 'dossier' ? 'is-active' : ''}`}
                onClick={() => setActiveMod('dossier')}
                title="Directory // CV"
                aria-label="Select Directory module"
              >
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M3 3h4v4H3zM9 9h4v4H9zM9 3h4v4H9zM3 9h4v4H3z" />
                </svg>
              </button>
              <button
                type="button"
                className="glyph-btn"
                onClick={onCopyEmail}
                title="Copy Email"
                aria-label="Copy Email Address"
              >
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M2.5 4h11v8h-11zM2.5 4.5 8 8.8l5.5-4.3" />
                </svg>
              </button>
            </div>

            {/* 2x2 Wireframe Program Modules */}
            <div className="module-grid">
              <button
                id="mod-projects"
                type="button"
                onClick={() => setActiveMod('projects')}
                className={`tp-module ${activeMod === 'projects' ? 'is-selected' : ''}`}
              >
                <svg className="tp-module-icon" viewBox="0 0 88 88" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <rect x="20" y="14" width="38" height="54" />
                  <rect x="30" y="20" width="38" height="54" strokeOpacity="0.52" />
                  <line x1="20" y1="14" x2="30" y2="20" />
                  <line x1="58" y1="14" x2="68" y2="20" />
                  <line x1="20" y1="68" x2="30" y2="74" />
                  <line x1="58" y1="68" x2="68" y2="74" />
                </svg>
                <span className="tp-module-title mono">PORTAL // WORK</span>
                <span className="tp-module-sub mono">03 LIVE DEPLOYMENTS</span>
              </button>

              <button
                id="mod-identity"
                type="button"
                onClick={() => setActiveMod('identity')}
                className={`tp-module ${activeMod === 'identity' ? 'is-selected' : ''}`}
              >
                <span className="tp-module-icon tp-avatar-morph">
                  <img
                    src="/kuznets-photo.jpg"
                    alt="Kuznets Zachary Calleja"
                    className="tp-avatar-photo"
                  />
                  <svg
                    className="tp-avatar-wire"
                    viewBox="0 0 100 100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {/* Wolf-cut hair silhouette & curtain bangs traced from portrait */}
                    <path d="M31 15.5 C23 13 16.5 18.5 14.5 28.5 C13 37 13.5 49.5 15.5 59.5 C17.5 64.5 22.5 70 29 74.5" />
                    <path d="M30 14.5 C35 6.8 47 5.5 58 9.8 C67 13.8 73.5 22 77 32 C79 37.5 79.5 42.5 78.5 46.8 C81 49.2 82.8 51.2 83.2 52.8 C81.2 53.6 79.6 54 78.5 54.4 C81.5 57.4 83.5 59.8 83.8 61.8 C81.4 62.6 79.6 62.8 78.2 63 C80.8 66 82.4 68.2 82.5 69.8 C80.2 70.6 78 70.8 76 70.8" />
                    <path d="M31 15.5 C27.2 23 24.5 32.5 25 44 C25.4 50 26.8 54.2 28.5 57.5" />
                    <path d="M31 15.5 C42 15 56 21.5 66 33.5 C70 38.5 72.2 43.5 72.8 48" />
                    <path d="M25.5 21 C21.2 28 19.5 36.5 20.4 45.5" strokeWidth="1.4" strokeOpacity="0.6" />
                    <path d="M51 12.8 C59.5 17.5 67 25 71.8 35" strokeWidth="1.4" strokeOpacity="0.6" />
                    <path d="M73.2 44.5 C75.6 45.5 75.8 50.2 73.2 53.6" strokeWidth="1.65" />

                    {/* Tilted jawline & facial features */}
                    <path d="M28 53 C30.5 63.5 37.2 72.5 48 76.5 C58 78.5 67.8 73 72.4 63 C74.4 58 74.6 52 72.5 44.5" />
                    <path d="M28.5 43.4 C32.5 41 37.5 40.5 42.2 41.4" strokeWidth="2.5" />
                    <path d="M48.5 36.8 C52.8 33.2 57.8 31.8 63 32.5" strokeWidth="2.5" />
                    <path d="M31 49.2 C34 46.5 38.5 46 41.4 47.4" strokeWidth="2" />
                    <path d="M32.2 49.8 C35 50.6 38.4 49.8 40.6 48.3" strokeWidth="1.35" />
                    <circle cx="36.2" cy="48.4" r="1.75" fill="currentColor" stroke="none" />
                    <path d="M51.5 42.5 C54.5 39.2 59.5 38 62.8 39.2" strokeWidth="2" />
                    <path d="M52.6 42.8 C55.8 43 59.4 41.8 61.8 40.2" strokeWidth="1.35" />
                    <circle cx="56.5" cy="40.8" r="1.75" fill="currentColor" stroke="none" />
                    <path d="M45 45.2 C45.2 49.5 45 52.2 44.6 54.4 C44.4 56.2 46.2 57.4 49.2 56.8 C52.2 56.2 54.8 54.6 55.2 52.8" strokeWidth="1.65" />
                    <circle cx="47.2" cy="55.6" r="0.8" fill="currentColor" stroke="none" />
                    <circle cx="52.6" cy="53.9" r="0.8" fill="currentColor" stroke="none" />
                    <path d="M44.5 64.6 C46.2 62.2 48.2 60.8 50.6 60.2" strokeWidth="1.35" strokeOpacity="0.85" />
                    <path d="M53.4 59.4 C56.2 58.6 59.4 58.8 62.2 59.6" strokeWidth="1.35" strokeOpacity="0.85" />
                    <path d="M46 67 C51.2 64.9 57 62.8 62.4 61.5" strokeWidth="1.85" />
                    <path d="M49.6 68.7 C53.5 68.4 57.4 66.9 60.4 64.8" strokeWidth="1.45" />

                    {/* Neck & folded polo collar */}
                    <path d="M13 89.5 C18.5 82.8 25 78.8 32 76.5" />
                    <path d="M75.5 72.5 C82.5 72.5 89.5 74.2 95 77.8" />
                    <path d="M32 76.5 L42.5 91.5 L53 89.5 L37.5 74.8" strokeWidth="1.9" />
                    <path d="M72.5 68.5 C73.5 73.5 74.2 79 74.5 84.5" strokeWidth="1.75" />
                    <path d="M75.5 72.5 L78.5 91.5 L67 93 L72.8 72.2" strokeWidth="1.9" />
                    <path d="M53 89.5 L67 93" strokeWidth="1.7" />
                  </svg>
                  <span className="tp-avatar-scan" aria-hidden="true" />
                </span>
                <span className="tp-module-title mono">KUZNETS // BIO</span>
                <span className="tp-module-sub mono">FULL-STACK · UMAK</span>
              </button>

              <button
                id="mod-systems"
                type="button"
                onClick={() => setActiveMod('systems')}
                className={`tp-module ${activeMod === 'systems' ? 'is-selected' : ''}`}
              >
                <svg className="tp-module-icon" viewBox="0 0 88 88" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" aria-hidden="true">
                  <path
                    d="M38 14h12l2.5 8.5a23 23 0 0 1 6.2 2.6l7.8-4.2 8.5 8.5-4.2 7.8a23 23 0 0 1 2.6 6.2L82 46v12l-8.6 2.5a23 23 0 0 1-2.6 6.2l4.2 7.8-8.5 8.5-7.8-4.2a23 23 0 0 1-6.2 2.6L50 82H38l-2.5-8.6a23 23 0 0 1-6.2-2.6l-7.8 4.2-8.5-8.5 4.2-7.8a23 23 0 0 1-2.6-6.2L6 58V46l8.6-2.5a23 23 0 0 1 2.6-6.2L13 29.5l8.5-8.5 7.8 4.2a23 23 0 0 1 6.2-2.6L38 14z"
                    transform="scale(0.82) translate(8,3)"
                  />
                  <polygon points="44,32 54.4,38 54.4,50 44,56 33.6,50 33.6,38" />
                </svg>
                <span className="tp-module-title mono">SYSTEMS // STACK</span>
                <span className="tp-module-sub mono">FULL-STACK WEB</span>
              </button>

              <button
                id="mod-dossier"
                type="button"
                onClick={() => setActiveMod('dossier')}
                className={`tp-module ${activeMod === 'dossier' ? 'is-selected' : ''}`}
              >
                <svg className="tp-module-icon" viewBox="0 0 88 88" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 26h20l6 8h34v36H14z" />
                  <path d="M14 38h60" strokeOpacity="0.52" />
                  <path d="M24 50h18M24 58h28" strokeOpacity="0.72" />
                </svg>
                <span className="tp-module-title mono">DIRECTORY // CV</span>
                <span className="tp-module-sub mono">RESUME &amp; LINKS</span>
              </button>
            </div>

            {/* Dynamic Action List Panel */}
            <div className="action-panel">
              <div>
                <div className="action-header-row">
                  <h2 className="action-heading mono">
                    ACTION LIST<span className="action-slashes">////</span>
                  </h2>
                  <span className="mod-chip mono">{current.code}</span>
                </div>

                <div className="action-subtitle mono">
                  <span className="action-subtitle-lead">{current.lead}</span>
                  {current.subtitleRest}
                </div>

                <p className="action-desc">{current.desc}</p>

                <div className="action-list" role="list">
                  {current.actions.map((act) => (
                    <button
                      key={act.label}
                      type="button"
                      className="action-item mono"
                      onClick={act.run}
                    >
                      <span>{act.label}</span>
                      <span className="action-item-meta">{act.meta}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="action-panel-footer mono">
                <span>PRESS [1–4] TO LAUNCH</span>
                <button type="button" onClick={onCopyEmail} className="inline-link-btn mono">
                  COPY EMAIL ↗
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Telemetry Bar */}
          <div className="tempad-telemetry">
            <div className="telemetry-left mono">
              <span>{clock}</span>
              <span className="telemetry-dim">{PROFILE.coordinates}</span>
              <span className="telemetry-dim">PATEROS · MANILA PH</span>
            </div>

            <div className="telemetry-right">
              <span className="telemetry-owner mono">{PROFILE.name.toUpperCase()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Page H1 + Scroll Cue */}
      <div className="deck-foot-bar boot-reveal">
        <h1 className="hero-h1">
          {PROFILE.name} <span>— {PROFILE.role}</span>
        </h1>
        <a
          href="#timeline"
          onClick={(e) => {
            e.preventDefault();
            onJump('#timeline');
          }}
          className="scroll-cue mono"
        >
          <span>SCROLL TO ENTER PROJECT TIMELINE</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M12 5v14" />
            <path d="m19 12-7 7-7-7" />
          </svg>
        </a>
      </div>
    </section>
  );
}
