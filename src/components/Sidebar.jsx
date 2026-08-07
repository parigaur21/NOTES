import React from 'react';

export default function Sidebar({
  modules,
  activeId,
  setActiveId,
  checklist,
  toggleChecklist
}) {
  const completedCount = Object.values(checklist).filter(Boolean).length;
  const progressPercent = modules.length > 0 ? Math.round((completedCount / modules.length) * 100) : 0;

  return (
    <nav className="sidebar">
      <div className="brand">
        <div className="kicker">Digital Nurture 5.0 Prep</div>
        <h1>Complete Interview Blueprint</h1>
        <p>
          Process map, then every subject a real Aug 2026 DN 5.0 panel actually asked, each with full notes + Q&amp;A.
        </p>
      </div>

      <div className="navlabel">Progress</div>
      <div style={{ padding: '0 8px 12px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '11px',
          fontFamily: 'var(--mono)',
          color: 'var(--text-dim)',
          marginBottom: '6px'
        }}>
          <span>Completed</span>
          <span>{progressPercent}% ({completedCount}/{modules.length})</span>
        </div>
        <div style={{
          height: '6px',
          background: 'var(--line-soft)',
          borderRadius: '3px',
          overflow: 'hidden'
        }}>
          <div style={{
            height: '100%',
            width: `${progressPercent}%`,
            background: 'var(--amber)',
            transition: 'width 0.3s ease'
          }} />
        </div>
      </div>

      <div className="navlabel">Sheets</div>
      <ul className="navlist">
        {modules.map((m) => {
          const isActive = m.id === activeId;
          const isDone = !!checklist[m.id];
          return (
            <li
              key={m.id}
              className={`navitem ${isActive ? 'active' : ''}`}
              onClick={() => setActiveId(m.id)}
            >
              <div className="navnum">{m.num}</div>
              <div className="navtext">
                <div className="navtitle" title={m.title}>{m.short}</div>
                <div className="navsub">Sheet {m.num}</div>
              </div>
              <div
                className={`navcheck ${isDone ? 'done' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleChecklist(m.id);
                }}
              >
                {isDone ? '✓' : ''}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="sidebar-foot" style={{ marginTop: 'auto' }}>
        <span style={{ color: 'var(--green)' }}>●</span> green-tagged Q&amp;A = confirmed asked, Aug 2026<br />
        <span style={{ color: 'var(--cyan)' }}>●</span> cyan-tagged Q&amp;A = commonly reported pattern
      </div>
    </nav>
  );
}
