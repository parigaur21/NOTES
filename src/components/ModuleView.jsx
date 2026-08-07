import React, { useState, useEffect } from 'react';
import DiagramRenderer from './DiagramRenderer';

export default function ModuleView({
  module,
  searchQuery,
  prevModule,
  nextModule,
  setActiveId
}) {
  const [openAccordions, setOpenAccordions] = useState({});
  const [openQas, setOpenQas] = useState({});

  // Reset expanded states on sheet change
  useEffect(() => {
    setOpenAccordions({ 0: true });
    setOpenQas({ 0: true });
  }, [module.id]);

  const toggleAccordion = (index) => {
    setOpenAccordions((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleQa = (index) => {
    setOpenQas((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  // Helper to highlight terms (supports basic HTML markup in string data)
  const renderHighlightedHTML = (html, search) => {
    if (!search) return <div dangerouslySetInnerHTML={{ __html: html }} />;
    
    // Simplistic text highlighter that works for HTML-safe strings
    // We strip tags to search, or do a replacement in raw string if tags don't break
    const escapedSearch = search.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const regex = new RegExp(`(${escapedSearch})`, 'gi');
    const highlighted = html.replace(regex, '<span class="search-highlight">$1</span>');
    return <div dangerouslySetInnerHTML={{ __html: highlighted }} />;
  };

  const highlightText = (text, search) => {
    if (!search) return text;
    const escapedSearch = search.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const regex = new RegExp(`(${escapedSearch})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? <span key={i} className="search-highlight">{part}</span> : part
    );
  };

  const realCount = module.qa ? module.qa.filter((q) => q.real).length : 0;

  return (
    <div>
      <div className="mod-head">
        <div className="sheet">
          Sheet {module.num} — {module.isRoadmap ? 'Process' : 'Module'}
        </div>
        <h2>{highlightText(module.title, searchQuery)}</h2>
        <p className="tagline">{highlightText(module.tagline, searchQuery)}</p>
      </div>

      {/* OVERVIEW */}
      <section className="block" id="sec-overview">
        <div className="block-label">
          <div className="dash" />
          <h3>Overview</h3>
        </div>
        <div className="prose">
          {module.overview.map((p, i) => (
            <React.Fragment key={i}>
              {renderHighlightedHTML(p, searchQuery)}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* ARCHITECTURE / TIMELINE */}
      {(module.diagramType || module.steps) && (
        <section className="block" id="sec-arch">
          <div className="block-label">
            <div className="dash" />
            <h3>
              {module.isRoadmap ? 'Timeline — Stages chain together' : 'Architecture — How the pieces fit'}
            </h3>
          </div>
          {module.diagramType && (
            <div className="diagram-wrap">
              <DiagramRenderer type={module.diagramType} />
              {module.diagramCap && (
                <div className="diagram-cap">{highlightText(module.diagramCap, searchQuery)}</div>
              )}
            </div>
          )}
          {module.steps && (
            <div className="steps">
              {module.steps.map((step, i) => (
                <div className="step" key={i}>
                  <div className="stepnum" />
                  <div>
                    <div className="stitle">{highlightText(step.t, searchQuery)}</div>
                    <div className="sdesc">{highlightText(step.d, searchQuery)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* KEY CONCEPTS */}
      <section className="block" id="sec-concepts">
        <div className="block-label">
          <div className="dash" />
          <h3>{module.isRoadmap ? 'Key Terms' : 'Core Concepts'}</h3>
        </div>
        <div className="concept-grid">
          {module.concepts.map((concept, i) => (
            <div className="concept-card" key={i}>
              <div className="term">{highlightText(concept.t, searchQuery)}</div>
              <div className="def">{highlightText(concept.d, searchQuery)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* DEEP DIVE WITH CODE */}
      {module.deep && module.deep.length > 0 && (
        <section className="block" id="sec-deep">
          <div className="block-label">
            <div className="dash" />
            <h3>Deep Dive — with code</h3>
          </div>
          <div className="accordion">
            {module.deep.map((item, i) => {
              const isOpen = !!openAccordions[i];
              return (
                <div className={`acc-item ${isOpen ? 'open' : ''}`} key={i}>
                  <div className="acc-head" onClick={() => toggleAccordion(i)}>
                    <div className="htxt">
                      <span className="idx">{String(i + 1).padStart(2, '0')}</span>
                      <span className="title">{highlightText(item.t, searchQuery)}</span>
                    </div>
                    <div className="chev">▾</div>
                  </div>
                  {isOpen && (
                    <div className="acc-body" style={{ maxHeight: 'none' }}>
                      <div className="acc-inner">
                        <p>{highlightText(item.body, searchQuery)}</p>
                        <div className="codetag">Example</div>
                        <pre className="code">
                          <code>{item.code}</code>
                        </pre>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* INTERVIEW QUESTIONS */}
      {module.qa && module.qa.length > 0 && (
        <section className="block" id="sec-interview">
          <div className="block-label alt">
            <div className="dash" />
            <h3>Interview Questions — {module.short}</h3>
          </div>
          {realCount > 0 && (
            <div className="legend">
              <span>
                <i className="dot-real" />
                confirmed asked, Aug 2026 ({realCount})
              </span>
              <span>
                <i className="dot-gen" />
                commonly reported pattern ({module.qa.length - realCount})
              </span>
            </div>
          )}
          <div className="qa-list">
            {module.qa.map((item, i) => {
              const isOpen = !!openQas[i];
              return (
                <div className={`qa-item ${item.real ? 'real' : ''} ${isOpen ? 'open' : ''}`} key={i}>
                  <div className="qa-q" onClick={() => toggleQa(i)}>
                    <span className="qtag">Q{i + 1}</span>
                    <span className="qtext">{highlightText(item.q, searchQuery)}</span>
                    <span className="chev">▾</span>
                  </div>
                  {isOpen && (
                    <div className="qa-a" style={{ maxHeight: 'none' }}>
                      <div className="qa-a-inner">
                        <p>{highlightText(item.a, searchQuery)}</p>
                        {item.freq && (
                          <div className={`qa-freq ${item.real ? 'real' : ''}`}>
                            FREQUENCY — {highlightText(item.freq, searchQuery)}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {module.isRoadmap && (
            <div className="source-note">
              <b>On sources:</b> Reddit is blocked from direct fetching by this tool, but the two Aug 2026
              DN 5.0 interview threads you pasted in directly were read in full. Every green-tagged item above is
              paraphrased from that real, first-hand text; cyan-tagged items elsewhere in this blueprint are the general
              pattern from other sources, kept separate so you know which is which.
            </div>
          )}
        </section>
      )}

      {/* TAKEAWAYS */}
      <section className="block" id="sec-take">
        <div className="block-label">
          <div className="dash" />
          <h3>Key Takeaways</h3>
        </div>
        <div className="takeaways">
          <ul>
            {module.takeaways.map((t, i) => (
              <li key={i}>{highlightText(t, searchQuery)}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* BOTTOM NAVIGATION */}
      <div className="modnav-btns">
        <button disabled={!prevModule} onClick={() => prevModule && setActiveId(prevModule.id)}>
          ← {prevModule ? prevModule.short : 'Start'}
        </button>
        <button disabled={!nextModule} onClick={() => nextModule && setActiveId(nextModule.id)}>
          {nextModule ? nextModule.short : 'End'} →
        </button>
      </div>
    </div>
  );
}
