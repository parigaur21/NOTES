import React, { useState, useEffect } from 'react';

export default function Flashcards({ modules }) {
  const [selectedModuleId, setSelectedModuleId] = useState(modules[0].id);
  const [cards, setCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredList, setMasteredList] = useState({});

  // Filter modules that have QA items
  const modulesWithQa = modules.filter((m) => m.qa && m.qa.length > 0);

  // Load cards when module changes
  useEffect(() => {
    const mod = modules.find((m) => m.id === selectedModuleId);
    if (mod && mod.qa) {
      setCards(mod.qa);
      setCurrentIndex(0);
      setIsFlipped(false);
    }
  }, [selectedModuleId, modules]);

  // Load mastered state from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('flashcard_mastered');
    if (saved) {
      try {
        setMasteredList(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const saveMastered = (newMastered) => {
    setMasteredList(newMastered);
    localStorage.setItem('flashcard_mastered', JSON.stringify(newMastered));
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleMarkMastered = (cardIndex, status) => {
    const key = `${selectedModuleId}_${cardIndex}`;
    const updated = { ...masteredList, [key]: status };
    saveMastered(updated);
    handleNext();
  };

  const currentCardKey = `${selectedModuleId}_${currentIndex}`;
  const isCardMastered = masteredList[currentCardKey] === 'mastered';
  const isCardReview = masteredList[currentCardKey] === 'review';

  const masteredCount = cards.reduce((acc, _, idx) => {
    const key = `${selectedModuleId}_${idx}`;
    return acc + (masteredList[key] === 'mastered' ? 1 : 0);
  }, 0);

  const reviewCount = cards.reduce((acc, _, idx) => {
    const key = `${selectedModuleId}_${idx}`;
    return acc + (masteredList[key] === 'review' ? 1 : 0);
  }, 0);

  if (cards.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <p>No study cards available in this section.</p>
      </div>
    );
  }

  const currentCard = cards[currentIndex];

  return (
    <div className="flashcard-container">
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap' }}>
        <label
          htmlFor="module-select"
          style={{
            fontFamily: 'var(--mono)',
            fontSize: '12px',
            color: 'var(--text-dim)'
          }}
        >
          Select Deck:
        </label>
        <select
          id="module-select"
          value={selectedModuleId}
          onChange={(e) => setSelectedModuleId(e.target.value)}
          style={{
            background: 'var(--bg-elevated)',
            border: '1px solid var(--line)',
            color: 'var(--text)',
            padding: '6px 12px',
            borderRadius: '6px',
            fontFamily: 'var(--sans)',
            outline: 'none'
          }}
        >
          {modulesWithQa.map((m) => (
            <option key={m.id} value={m.id}>
              Sheet {m.num} — {m.short}
            </option>
          ))}
        </select>
      </div>

      <div style={{
        display: 'flex',
        gap: '24px',
        fontFamily: 'var(--mono)',
        fontSize: '11px',
        color: 'var(--text-dim)',
        marginBottom: '12px'
      }}>
        <span>Deck Size: {cards.length} cards</span>
        <span style={{ color: 'var(--green)' }}>Mastered: {masteredCount}</span>
        <span style={{ color: 'var(--red)' }}>Review: {reviewCount}</span>
      </div>

      <div className={`flashcard ${isFlipped ? 'flipped' : ''}`} onClick={handleFlip}>
        <div className="flashcard-inner">
          <div className="flashcard-front">
            <span className="flashcard-subtitle">QUESTION {currentIndex + 1} OF {cards.length}</span>
            <div className="flashcard-text" style={{ fontWeight: '600' }}>
              {currentCard.q}
            </div>
            <div style={{
              marginTop: '40px',
              fontFamily: 'var(--mono)',
              fontSize: '10px',
              color: 'var(--cyan)'
            }}>
              CLICK TO FLIP &amp; REVEAL ANSWER
            </div>
          </div>
          <div className="flashcard-back">
            <span className="flashcard-subtitle">ANSWER {currentIndex + 1} OF {cards.length}</span>
            <div className="flashcard-text" style={{ textAlign: 'left' }}>
              {currentCard.a}
            </div>
            {currentCard.freq && (
              <div style={{
                marginTop: '16px',
                fontFamily: 'var(--mono)',
                fontSize: '10.5px',
                color: currentCard.real ? 'var(--green)' : 'var(--cyan-dim)',
                textAlign: 'left'
              }}>
                FREQUENCY: {currentCard.freq}
              </div>
            )}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', marginTop: '10px' }}>
        <div className="flashcard-actions">
          <button
            className="flashcard-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleMarkMastered(currentIndex, 'review');
            }}
            style={{
              borderColor: isCardReview ? 'var(--red)' : 'var(--line)',
              background: isCardReview ? 'rgba(232, 139, 139, 0.1)' : 'var(--bg-card)'
            }}
          >
            Needs Review
          </button>
          <button
            className="flashcard-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleMarkMastered(currentIndex, 'mastered');
            }}
            style={{
              borderColor: isCardMastered ? 'var(--green)' : 'var(--line)',
              background: isCardMastered ? 'rgba(143, 214, 160, 0.1)' : 'var(--bg-card)'
            }}
          >
            Got It!
          </button>
        </div>

        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <button
            className="flashcard-btn"
            onClick={handlePrev}
            disabled={currentIndex === 0}
            style={{ opacity: currentIndex === 0 ? 0.4 : 1 }}
          >
            ← Prev
          </button>
          <span className="flashcard-stats">
            {currentIndex + 1} / {cards.length}
          </span>
          <button
            className="flashcard-btn"
            onClick={handleNext}
            disabled={currentIndex === cards.length - 1}
            style={{ opacity: currentIndex === cards.length - 1 ? 0.4 : 1 }}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
