import { useLayoutEffect, useRef, useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';

const SEGMENTS = [
  { id: 'all', label: 'All Stack' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & Tools' },
];

export default function DiagnosticsStack({ filter, onFilterChange }) {
  const btnRefs = useRef({});
  const [thumbStyle, setThumbStyle] = useState({ width: 0, left: 0 });

  useLayoutEffect(() => {
    const updateThumb = () => {
      const btn = btnRefs.current[filter];
      if (!btn) return;
      setThumbStyle({
        width: btn.offsetWidth,
        left: btn.offsetLeft - 4,
      });
    };
    updateThumb();
    window.addEventListener('resize', updateThumb);
    return () => window.removeEventListener('resize', updateThumb);
  }, [filter]);

  const visibleGroups =
    filter === 'all' ? SKILL_GROUPS : SKILL_GROUPS.filter((g) => g.category === filter);

  return (
    <section id="stack" data-section="stack" className="content-section">
      <div className="container">
        <div className="section-head" data-reveal>
          <div>
            <p className="section-kicker mono">02 // System Diagnostics</p>
            <h2 className="section-title">Full-stack web engineering.</h2>
          </div>

          <div className="seg-control" role="tablist" aria-label="Filter technical skills">
            <span
              className="seg-thumb"
              style={{
                width: `${thumbStyle.width}px`,
                transform: `translateX(${thumbStyle.left}px)`,
              }}
              aria-hidden="true"
            />
            {SEGMENTS.map((seg) => (
              <button
                key={seg.id}
                ref={(el) => {
                  btnRefs.current[seg.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={filter === seg.id}
                onClick={() => onFilterChange(seg.id)}
                className={`seg-btn mono ${filter === seg.id ? 'is-active' : ''}`}
              >
                {seg.label}
              </button>
            ))}
          </div>
        </div>

        <div className="stack-grid">
          {visibleGroups.map((group) => (
            <div key={group.id} data-reveal className="stack-card">
              <div className="stack-card-label mono">{group.code}</div>
              <div className="tag-row">
                {group.items.map((item) => (
                  <span key={item} className="tech-chip mono">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
