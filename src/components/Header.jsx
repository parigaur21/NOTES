import React from 'react';

export default function Header({
  activeModule,
  searchQuery,
  setSearchQuery,
  activeTab,
  setActiveTab
}) {
  const showNavLinks = activeTab === 'content';

  return (
    <div className="topbar">
      <div className="path">
        {activeTab === 'content' ? (
          <>
            Sheet <b>{activeModule.num}</b> / {activeModule.title}
          </>
        ) : (
          <>
            App / <b>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Mode</b>
          </>
        )}
      </div>

      <div className="onpage">
        {showNavLinks && (
          <>
            <a href="#sec-overview">Overview</a>
            {(activeModule.diagramType || activeModule.steps) && (
              <a href="#sec-arch">
                {activeModule.isRoadmap ? 'Timeline' : 'Architecture'}
              </a>
            )}
            <a href="#sec-concepts">
              {activeModule.isRoadmap ? 'Terms' : 'Concepts'}
            </a>
            {activeModule.deep && activeModule.deep.length > 0 && (
              <a href="#sec-deep">Deep Dive</a>
            )}
            {activeModule.qa && activeModule.qa.length > 0 && (
              <a href="#sec-interview">Interview Q&amp;A</a>
            )}
            <a href="#sec-take">Takeaways</a>
          </>
        )}
      </div>

      <div className="search-container">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--text-faint)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input
          type="text"
          placeholder="Search topics (e.g., volatile)..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-faint)',
              cursor: 'pointer',
              fontSize: '11px',
              fontFamily: 'var(--mono)'
            }}
          >
            clear
          </button>
        )}
      </div>
    </div>
  );
}
