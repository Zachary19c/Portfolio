import { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';

function DiagnoPreview({ project }) {
  const [filter, setFilter] = useState('all');
  const rows =
    filter === 'all'
      ? project.queueItems
      : project.queueItems.filter((item) => item.status === filter);

  return (
    <div className="preview-window" data-parallax="14">
      <div className="preview-bar mono">
        <span>WORKFLOW // LIMS</span>
        <div className="preview-tabs">
          {[
            { id: 'all', label: 'ALL' },
            { id: 'paid', label: 'PAID' },
            { id: 'lab', label: 'IN LAB' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`preview-tab mono ${filter === tab.id ? 'is-active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="preview-body">
        {rows.map((item) => (
          <div key={item.title} className="preview-row">
            <div>
              <div style={{ fontWeight: 600 }}>{item.title}</div>
              <div className="preview-row-sub mono">{item.meta}</div>
            </div>
            <span
              className={`status-badge mono ${
                item.status === 'paid' ? 'status-badge--ok' : 'status-badge--accent'
              }`}
            >
              {item.badge}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function UMatterPreview({ project }) {
  const [role, setRole] = useState('student');
  const scope = project.rbacScopes[role];

  return (
    <div className="preview-window" data-parallax="16">
      <div className="preview-bar mono">
        <span>RBAC ROUTER // GEMINI 1.5</span>
        <div className="preview-tabs">
          {['student', 'counselor', 'admin'].map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setRole(key)}
              className={`preview-tab mono ${role === key ? 'is-active' : ''}`}
            >
              {key.slice(0, 3).toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="preview-body">
        <div className="preview-row">
          <div style={{ fontWeight: 600 }}>{scope.headline}</div>
          <span className="status-badge status-badge--accent mono">{scope.tag}</span>
        </div>
        <div className="preview-note">{scope.detail}</div>
      </div>
    </div>
  );
}

function MakatiPreview({ project }) {
  return (
    <div className="preview-window" data-parallax="14">
      <div className="preview-bar mono">
        <span>HERITAGE ARCHIVE // MAKATI</span>
        <span style={{ color: 'var(--accent)', fontWeight: 600 }}>23 BARANGAYS</span>
      </div>

      <div className="preview-body">
        <div className="heritage-mini-grid">
          {project.barangays.map((b) => (
            <div key={b.name} className="heritage-tile">
              <div className="heritage-tile-label mono">{b.name}</div>
              <div style={{ fontWeight: 600 }}>{b.landmark}</div>
              <div className="preview-row-sub mono">{b.era}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function BranchTimeline({ timelineRef, fillRef, onInspect }) {
  return (
    <section id="timeline" data-section="timeline" className="content-section content-section--no-border">
      <div className="container">
        <div className="section-head" data-reveal>
          <div>
            <p className="section-kicker mono">01 // Branching Timeline</p>
            <h2 className="section-title">Three shipped web systems.</h2>
          </div>
          <p className="section-lead">
            Scroll down each timeline branch to explore live workflows, role-based routing, and production demos.
          </p>
        </div>

        <div ref={timelineRef} className="branch-timeline">
          <div className="branch-rail" aria-hidden="true">
            <div ref={fillRef} className="branch-rail-fill" />
          </div>

          <div className="branch-list">
            {PROJECTS.map((project) => (
              <article key={project.id} id={`p-${project.id}`} className="branch-entry" data-reveal>
                <span className="branch-node" aria-hidden="true" />
                <span className="branch-arm" aria-hidden="true" />

                <div className="project-card">
                  <div className="project-grid">
                    <div className="project-copy">
                      <div>
                        <div className="project-meta-row mono">
                          <span className="project-branch-tag">
                            {project.branch} // {project.period.toUpperCase()}
                          </span>
                          <span className="project-role-tag">{project.role.toUpperCase()}</span>
                        </div>

                        <h3 className="project-name">{project.title}</h3>
                        <p className="project-summary">{project.summary}</p>

                        <div className="tag-row">
                          {project.stack.map((tech) => (
                            <span key={tech} className="tech-chip mono">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="project-actions">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary mono"
                        >
                          <span>LAUNCH LIVE DEMO</span>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                            <path d="M7 17 17 7" />
                            <path d="M7 7h10v10" />
                          </svg>
                        </a>

                        <button
                          type="button"
                          onClick={() => onInspect(project)}
                          className="btn-outline mono"
                        >
                          INSPECT SPECS
                        </button>
                      </div>
                    </div>

                    <div className="project-preview">
                      {project.id === 'diagnosecure' && <DiagnoPreview project={project} />}
                      {project.id === 'umatter' && <UMatterPreview project={project} />}
                      {project.id === 'makati' && <MakatiPreview project={project} />}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
