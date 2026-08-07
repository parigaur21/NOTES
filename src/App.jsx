import React, { useState, useEffect } from 'react';
import { modulesData } from './data/modulesData';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ModuleView from './components/ModuleView';
import Flashcards from './components/Flashcards';
import CodePlayground from './components/CodePlayground';
import MockInterview from './components/MockInterview';

export default function App() {
  const [activeId, setActiveId] = useState('roadmap');
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'content', 'flashcards', 'playground', 'simulator'
  const [searchQuery, setSearchQuery] = useState('');
  const [checklist, setChecklist] = useState({});
  const [filteredModules, setFilteredModules] = useState(modulesData);

  // Load checklist from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('dn_checklist');
    if (saved) {
      try {
        setChecklist(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const toggleChecklist = (id) => {
    const updated = { ...checklist, [id]: !checklist[id] };
    setChecklist(updated);
    localStorage.setItem('dn_checklist', JSON.stringify(updated));
  };

  // Perform basic filter over module title, tagline, overview, concepts, and QAs
  useEffect(() => {
    if (!searchQuery) {
      setFilteredModules(modulesData);
      return;
    }

    const lowerQuery = searchQuery.toLowerCase();
    const matches = modulesData.filter((mod) => {
      const matchTitle = mod.title.toLowerCase().includes(lowerQuery);
      const matchTagline = mod.tagline.toLowerCase().includes(lowerQuery);
      const matchOverview = mod.overview.some((p) => p.toLowerCase().includes(lowerQuery));
      const matchConcepts = mod.concepts.some(
        (c) => c.t.toLowerCase().includes(lowerQuery) || c.d.toLowerCase().includes(lowerQuery)
      );
      const matchQa = mod.qa && mod.qa.some(
        (q) => q.q.toLowerCase().includes(lowerQuery) || q.a.toLowerCase().includes(lowerQuery)
      );
      
      return matchTitle || matchTagline || matchOverview || matchConcepts || matchQa;
    });

    setFilteredModules(matches);
  }, [searchQuery]);

  const activeModule = modulesData.find((m) => m.id === activeId) || modulesData[0];
  const activeIdx = modulesData.findIndex((m) => m.id === activeId);
  const prevModule = activeIdx > 0 ? modulesData[activeIdx - 1] : null;
  const nextModule = activeIdx < modulesData.length - 1 ? modulesData[activeIdx + 1] : null;

  // Calculate global statistics
  const completedCount = Object.values(checklist).filter(Boolean).length;
  const totalSheets = modulesData.length;
  const progressPercent = Math.round((completedCount / totalSheets) * 100);

  // Load flashcard count from localstorage to show on dashboard
  const [flashcardMastery, setFlashcardMastery] = useState({ mastered: 0, review: 0 });
  useEffect(() => {
    const saved = localStorage.getItem('flashcard_mastered');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const vals = Object.values(parsed);
        const mastered = vals.filter((v) => v === 'mastered').length;
        const review = vals.filter((v) => v === 'review').length;
        setFlashcardMastery({ mastered, review });
      } catch (e) {
        console.error(e);
      }
    }
  }, [activeTab]);

  return (
    <div className="shell">
      <Sidebar
        modules={modulesData}
        activeId={activeId}
        setActiveId={(id) => {
          setActiveId(id);
          setActiveTab('content');
        }}
        checklist={checklist}
        toggleChecklist={toggleChecklist}
      />

      <main className="main">
        <Header
          activeModule={activeModule}
          searchQuery={searchQuery}
          setSearchQuery={(q) => {
            setSearchQuery(q);
            if (q && activeTab === 'dashboard') {
              setActiveTab('content');
            }
          }}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <div className="content">
          {/* Dashboard Mode Selection */}
          <div className="app-tabs">
            <button
              className={`app-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              Dashboard
            </button>
            <button
              className={`app-tab ${activeTab === 'content' ? 'active' : ''}`}
              onClick={() => setActiveTab('content')}
            >
              Blueprint Sheets
            </button>
            <button
              className={`app-tab ${activeTab === 'flashcards' ? 'active' : ''}`}
              onClick={() => setActiveTab('flashcards')}
            >
              Flashcard Study
            </button>
            <button
              className={`app-tab ${activeTab === 'playground' ? 'active' : ''}`}
              onClick={() => setActiveTab('playground')}
            >
              Code Playground
            </button>
            <button
              className={`app-tab ${activeTab === 'simulator' ? 'active' : ''}`}
              onClick={() => setActiveTab('simulator')}
            >
              Mock Panel Timer
            </button>
          </div>

          {/* Render Active View */}
          {activeTab === 'dashboard' && (
            <div>
              <div className="mod-head">
                <div className="sheet">Control Center</div>
                <h2>Study Dashboard — Digital Nurture 5.0</h2>
                <p className="tagline">
                  Track your skilling metrics, checklist milestones, active-recall achievements, and live practice records here.
                </p>
              </div>

              <div className="dashboard-grid">
                <div className="dashboard-card">
                  <div className="dashboard-num">{progressPercent}%</div>
                  <div className="dashboard-label">Checklist Milestone</div>
                </div>
                <div className="dashboard-card">
                  <div className="dashboard-num" style={{ color: 'var(--green)' }}>
                    {flashcardMastery.mastered}
                  </div>
                  <div className="dashboard-label">Flashcards Mastered</div>
                </div>
                <div className="dashboard-card">
                  <div className="dashboard-num" style={{ color: 'var(--amber)' }}>
                    {completedCount} / {totalSheets}
                  </div>
                  <div className="dashboard-label">Sheets Completed</div>
                </div>
              </div>

              <section className="block">
                <div className="block-label">
                  <div className="dash" />
                  <h3>Preparation Shortcuts</h3>
                </div>
                <div className="concept-grid">
                  <div
                    className="concept-card"
                    style={{ cursor: 'pointer' }}
                    onClick={() => setActiveTab('content')}
                  >
                    <div className="term" style={{ color: 'var(--cyan)' }}>
                      1. Read Core blueprint
                    </div>
                    <div className="def">
                      Browse all 14 structured sheets detailing OOP pillars, thread lifecycles, SQL commands, testing mechanisms, and Spring services.
                    </div>
                  </div>
                  <div
                    className="concept-card"
                    style={{ cursor: 'pointer' }}
                    onClick={() => setActiveTab('flashcards')}
                  >
                    <div className="term" style={{ color: 'var(--amber)' }}>
                      2. Flip Study Cards
                    </div>
                    <div className="def">
                      Test active recall using cards preloaded from real interview Q&amp;As. Move cards to "Mastered" to track progress.
                    </div>
                  </div>
                  <div
                    className="concept-card"
                    style={{ cursor: 'pointer' }}
                    onClick={() => setActiveTab('playground')}
                  >
                    <div className="term" style={{ color: 'var(--green)' }}>
                      3. Code Algorithms Live
                    </div>
                    <div className="def">
                      Write and run Java logic for Palindromes, Fibonacci, and Prime numbers inside a simulated compiler.
                    </div>
                  </div>
                  <div
                    className="concept-card"
                    style={{ cursor: 'pointer' }}
                    onClick={() => setActiveTab('simulator')}
                  >
                    <div className="term" style={{ color: 'var(--cyan)' }}>
                      4. Simulated Panel Quiz
                    </div>
                    <div className="def">
                      Face timed questions under pressure, formulate your spoken answers, and compare them with panel benchmarks.
                    </div>
                  </div>
                </div>
              </section>

              <section className="block">
                <div className="block-label">
                  <div className="dash" />
                  <h3>Recent Sheet Activity</h3>
                </div>
                <p className="prose">
                  Currently focused on: <strong>Sheet {activeModule.num} — {activeModule.title}</strong>.<br />
                  Click "Blueprint Sheets" in the menu above or click any list item in the sidebar to jump back in.
                </p>
              </section>
            </div>
          )}

          {activeTab === 'content' && (
            <ModuleView
              module={activeModule}
              searchQuery={searchQuery}
              prevModule={prevModule}
              nextModule={nextModule}
              setActiveId={setActiveId}
            />
          )}

          {activeTab === 'flashcards' && <Flashcards modules={modulesData} />}

          {activeTab === 'playground' && <CodePlayground />}

          {activeTab === 'simulator' && <MockInterview modules={modulesData} />}
        </div>
      </main>
    </div>
  );
}
