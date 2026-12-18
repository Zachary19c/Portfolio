import { useEffect, useRef, useState } from 'react';

const STATUS_STAGES = [
  { threshold: 0, label: 'INITIALIZING TEMPAD' },
  { threshold: 25, label: 'VERIFYING IDENTITY' },
  { threshold: 55, label: 'LOADING TIMELINE BRANCHES' },
  { threshold: 85, label: 'SYNCING INTERFACE' },
  { threshold: 100, label: 'ACCESS GRANTED' },
];

function TerminalIcons({ progress }) {
  const activeCount = Math.min(5, Math.floor(progress / 20) + (progress > 0 ? 1 : 0));

  return (
    <div className="loader__icons" aria-hidden="true">
      {/* 1: Corner brackets / crosshair */}
      <svg
        className={`loader__icon ${activeCount >= 1 ? 'loader__icon--active' : ''}`}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M2 2h7v3H5v4H2V2zm13 0h7v7h-3V5h-4V2zM2 15h3v4h4v3H2v-7zm17 4v-4h3v7h-7v-3h4zM10 10h4v4h-4v-4z" />
      </svg>

      {/* 2: Framed aperture */}
      <svg
        className={`loader__icon ${activeCount >= 2 ? 'loader__icon--active' : ''}`}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M3 3h18v18H3V3zm3 3v12h12V6H6zm4 4h4v4h-4v-4z" />
      </svg>

      {/* 3: Diagonal split block */}
      <svg
        className={`loader__icon ${activeCount >= 3 ? 'loader__icon--active' : ''}`}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M3 3h18v18H3V3zm2.5 2.5v11.2L16.7 5.5H5.5zm13 13V7.3L7.3 18.5h11.2z" />
      </svg>

      {/* 4: 5-point matrix cross */}
      <svg
        className={`loader__icon ${activeCount >= 4 ? 'loader__icon--active' : ''}`}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <rect x="3" y="3" width="6" height="6" />
        <rect x="15" y="3" width="6" height="6" />
        <rect x="9" y="9" width="6" height="6" />
        <rect x="3" y="15" width="6" height="6" />
        <rect x="15" y="15" width="6" height="6" />
      </svg>

      {/* 5: Nested corner signal */}
      <svg
        className={`loader__icon ${activeCount >= 5 ? 'loader__icon--active' : ''}`}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M3 3h18v3H6v15H3V3zm6 6h12v3h-9v9H9V9zm6 6h6v6h-6v-6z" />
      </svg>
    </div>
  );
}

function MonogramBadge() {
  return (
    <svg
      className="loader__badge"
      viewBox="0 0 96 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Bold angular geometric KZC monogram */}
      <path d="M4 4H14V15L24 4H35L23 17.5L36 32H24.5L14 19.8V32H4V4Z" fill="currentColor" />
      <path d="M38 4H64V11.5L49.5 24.5H64V32H37V24.5L51.5 11.5H38V4Z" fill="currentColor" />
      <path d="M68 4H92V11.5H77.5V24.5H92V32H68V4Z" fill="currentColor" />
    </svg>
  );
}

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const finishLoading = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setProgress(100);
    setExiting(true);
    window.setTimeout(() => {
      onCompleteRef.current();
    }, 500);
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const totalDuration = prefersReducedMotion ? 900 : 2550;
    const startTime = performance.now();
    let frameId;
    let holdTimer;

    const triggerFinish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      setProgress(100);
      setExiting(true);
      window.setTimeout(() => {
        onCompleteRef.current();
      }, 500);
    };

    const easeTerminal = (t) => {
      if (t < 0.35) {
        return (t / 0.35) * 0.42;
      }
      if (t < 0.52) {
        return 0.42 + ((t - 0.35) / 0.17) * 0.12;
      }
      if (t < 0.85) {
        return 0.54 + ((t - 0.52) / 0.33) * 0.36;
      }
      const tail = (t - 0.85) / 0.15;
      return 0.9 + (1 - Math.pow(1 - tail, 2)) * 0.1;
    };

    const tick = (now) => {
      if (completedRef.current) return;
      const elapsed = now - startTime;
      const raw = Math.min(1, elapsed / totalDuration);
      const nextProgress = Math.round(easeTerminal(raw) * 100);
      setProgress(nextProgress);

      if (raw < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        holdTimer = window.setTimeout(triggerFinish, prefersReducedMotion ? 120 : 320);
      }
    };

    frameId = requestAnimationFrame(tick);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerFinish();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(frameId);
      if (holdTimer) clearTimeout(holdTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const currentStatus =
    [...STATUS_STAGES].reverse().find((stage) => progress >= stage.threshold)?.label ??
    STATUS_STAGES[0].label;

  return (
    <div
      className={`loader ${exiting ? 'loader--exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio of Kuznets Zachary Calleja, ${progress}%`}
      onClick={finishLoading}
    >
      <div className="loader__screen">
        <div className="loader__scanlines" aria-hidden="true" />
        <div className="loader__vignette" aria-hidden="true" />
        <div className="loader__top-tick" aria-hidden="true" />

        <div className="loader__center">
          <div className="loader__identity">
            <h1 className="loader__name">
              <span className="loader__name-line">KUZNETS ZACHARY</span>
              <span className="loader__name-line loader__name-line--accent">CALLEJA</span>
            </h1>
          </div>

          <div className="loader__status-row mono">
            <span className="loader__status-text">{currentStatus}</span>
            <span className="loader__percent">{String(progress).padStart(2, '0')}%</span>
          </div>

          <div
            className="loader__bar"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="loader__bar-fill" style={{ width: `${progress}%` }}>
              <span className="loader__bar-glow" aria-hidden="true" />
            </div>
          </div>
        </div>

        <TerminalIcons progress={progress} />

        <div className="loader__footer">
          <div className="loader__meta mono">
            <span className="loader__meta-index">1</span>
            <span className="loader__meta-label">KUZNETS ZACHARY CALLEJA</span>
          </div>
          <MonogramBadge />
        </div>
      </div>
    </div>
  );
}
