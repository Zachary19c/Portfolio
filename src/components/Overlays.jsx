import { useEffect, useRef, useState } from 'react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

const SPINE_ITEMS = [
  { id: 'deck', code: '00', label: 'Deck' },
  { id: 'timeline', code: '01', label: 'Work' },
  { id: 'stack', code: '02', label: 'Stack' },
  { id: 'education', code: '03', label: 'Edu' },
  { id: 'contact', code: '04', label: 'Contact' },
];

export function EdgeSpine({ activeSection, scrollPct, onJump, onOpenCommand }) {
  return (
    <>
      <aside className="edge-spine" aria-label="Section index">
        <a
          href="#deck"
          onClick={(e) => {
            e.preventDefault();
            onJump('#deck');
          }}
          className="spine-brand mono"
        >
          KZC // DEV
        </a>

        <nav className="spine-ticks" aria-label="Chapters">
          {SPINE_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onJump(`#${item.id}`);
              }}
              className={`spine-tick mono ${activeSection === item.id ? 'is-active' : ''}`}
              title={item.label}
            >
              {item.code}
            </a>
          ))}
        </nav>

        <div className="spine-footer">
          <button
            type="button"
            onClick={onOpenCommand}
            className="spine-cmd-btn mono"
            title="Quick Command Palette (⌘K)"
            aria-label="Open Quick Command Palette"
          >
            ⌘K
          </button>
          <span className="spine-pct mono">{String(scrollPct).padStart(2, '0')}%</span>
        </div>
      </aside>

      {/* Compact Mobile Bottom Dock (< 960px) */}
      <nav className="mobile-dock mono" aria-label="Quick navigation">
        {SPINE_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => {
              e.preventDefault();
              onJump(`#${item.id}`);
            }}
            className={activeSection === item.id ? 'is-active' : ''}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </>
  );
}

export function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="overlay-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <div className="modal-top">
          <span className="mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)', letterSpacing: '0.1em' }}>
            {project.branch} // {project.category.toUpperCase()}
          </span>
          <button type="button" onClick={onClose} className="bezel-btn mono" aria-label="Close dossier">
            ESC ✕
          </button>
        </div>

        <h3 id="case-modal-title" className="project-name" style={{ marginBottom: 4 }}>
          {project.title}
        </h3>
        <p className="mono" style={{ fontSize: 12, color: 'var(--ink-muted)', margin: '0 0 16px' }}>
          {project.role} · {project.period}
        </p>

        {project.image && (
          <div className="modal-shot-wrap">
            <img src={project.image} alt={project.imageAlt} className="modal-shot" />
          </div>
        )}

        <ul className="modal-bullets">
          {project.bullets.map((b) => (
            <li key={b}>
              <span className="modal-bullet-mark mono">//</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="tag-row" style={{ marginBottom: 22 }}>
          {project.stack.map((t) => (
            <span key={t} className="tech-chip mono">
              {t}
            </span>
          ))}
        </div>

        <div className="project-actions" style={{ justifyContent: 'space-between' }}>
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mono">
            <span>OPEN LIVE DEMO</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </a>
          <span className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
            VERIFIED DEPLOYMENT
          </span>
        </div>
      </div>
    </div>
  );
}

export function CommandPalette({ open, onClose, onJump, onInspect, onCopyEmail }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const commands = [
    ...PROJECTS.map((p) => ({
      label: `Inspect ${p.title} Specs`,
      hint: p.stack.slice(0, 2).join(' · '),
      run: () => onInspect(p),
    })),
    { label: 'Jump to TemPad Launch Deck', hint: '00', run: () => onJump('#deck') },
    { label: 'Jump to Branching Project Timeline', hint: '01', run: () => onJump('#timeline') },
    { label: 'Jump to Technical Stack', hint: '02', run: () => onJump('#stack') },
    { label: 'Jump to Education Records', hint: '03', run: () => onJump('#education') },
    { label: 'Copy Email Address', hint: PROFILE.email, run: onCopyEmail },
    {
      label: 'Download Resume PDF',
      hint: 'PDF ↓',
      run: () => {
        const a = document.createElement('a');
        a.href = PROFILE.resumePath;
        a.download = 'Kuznets_Calleja_Resume.pdf';
        a.click();
      },
    },
    {
      label: 'Open GitHub Profile',
      hint: 'github.com/Zachary19c',
      run: () => window.open(PROFILE.github, '_blank', 'noopener,noreferrer'),
    },
  ];

  const q = query.trim().toLowerCase();
  const filtered = commands.filter(
    (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
  );

  return (
    <div
      className="overlay-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cmd-dialog">
        <div className="cmd-input-row">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--ink-muted)', flexShrink: 0 }} aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to project, copy email, download resume..."
          />
          <span className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
            ESC
          </span>
        </div>

        <div className="cmd-list">
          {filtered.length > 0 ? (
            filtered.map((cmd) => (
              <button
                key={cmd.label}
                type="button"
                className="cmd-item"
                onClick={() => {
                  onClose();
                  cmd.run();
                }}
              >
                <span>{cmd.label}</span>
                <span className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                  {cmd.hint}
                </span>
              </button>
            ))
          ) : (
            <div className="mono" style={{ padding: '20px 12px', textAlign: 'center', fontSize: 12, color: 'var(--ink-muted)' }}>
              No matching commands
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
