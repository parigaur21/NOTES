import React, { useState, useEffect, useRef } from 'react';

export default function MockInterview({ modules }) {
  const [allQuestions, setAllQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [showAnswer, setShowAnswer] = useState(false);
  const [questionsCount, setQuestionsCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  
  const timerRef = useRef(null);

  // Flatten QA lists across all sheets
  useEffect(() => {
    const list = [];
    modules.forEach((mod) => {
      if (mod.qa) {
        mod.qa.forEach((qa, idx) => {
          list.push({
            ...qa,
            sheetNum: mod.num,
            sheetName: mod.short,
            index: idx + 1
          });
        });
      }
    });
    setAllQuestions(list);
    setQuestionsCount(list.length);
  }, [modules]);

  // Select a random question to start
  useEffect(() => {
    if (allQuestions.length > 0 && !currentQuestion) {
      selectRandomQuestion();
    }
  }, [allQuestions, currentQuestion]);

  // Handle timer countdown
  useEffect(() => {
    if (timeLeft > 0 && !showAnswer && currentQuestion) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setShowAnswer(true);
    }

    return () => clearInterval(timerRef.current);
  }, [timeLeft, showAnswer, currentQuestion]);

  const selectRandomQuestion = () => {
    clearInterval(timerRef.current);
    const randomIndex = Math.floor(Math.random() * allQuestions.length);
    setCurrentQuestion(allQuestions[randomIndex]);
    setTimeLeft(60);
    setShowAnswer(false);
  };

  const handleReveal = () => {
    setShowAnswer(true);
    clearInterval(timerRef.current);
  };

  const handleNext = () => {
    setAnsweredCount((prev) => prev + 1);
    selectRandomQuestion();
  };

  if (!currentQuestion) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <p>Preparing interview simulator...</p>
      </div>
    );
  }

  const isTimerLow = timeLeft <= 15;

  return (
    <div>
      <div className="mod-head">
        <div className="sheet">Simulation Suite</div>
        <h2>Timed Mock Interview Simulator</h2>
        <p className="tagline">
          Build verbal confidence under pressure. Read the question, formulate your response aloud before the timer runs out, and compare your answer with the panel's benchmark expectations.
        </p>
      </div>

      <section className="block">
        <div className="mock-interview-container">
          <div style={{
            fontFamily: 'var(--mono)',
            fontSize: '11px',
            color: 'var(--amber)',
            textTransform: 'uppercase',
            letterSpacing: '0.1em'
          }}>
            Topic: {currentQuestion.sheetName} (Sheet {currentQuestion.sheetNum})
          </div>

          <div className={`timer-circle ${isTimerLow ? 'low' : ''}`}>
            {timeLeft}s
          </div>

          <div className="mock-q">
            "{currentQuestion.q}"
          </div>

          {!showAnswer ? (
            <button
              className="flashcard-btn"
              onClick={handleReveal}
              style={{
                borderColor: 'var(--cyan)',
                color: 'var(--cyan)',
                padding: '10px 24px',
                fontWeight: '600'
              }}
            >
              Reveal Benchmark Answer
            </button>
          ) : (
            <div style={{
              textAlign: 'left',
              marginTop: '24px',
              paddingTop: '20px',
              borderTop: '1px solid var(--line)',
              animation: 'fadeIn 0.3s ease'
            }}>
              <div style={{
                fontFamily: 'var(--mono)',
                fontSize: '11px',
                color: currentQuestion.real ? 'var(--green)' : 'var(--cyan)',
                marginBottom: '8px',
                fontWeight: '600'
              }}>
                {currentQuestion.real ? '★ BENCHMARK ANSWER (CONFIRMED ASKED)' : '★ BENCHMARK ANSWER'}
              </div>
              <p className="prose" style={{ fontSize: '13.8px', color: 'var(--text)' }}>
                {currentQuestion.a}
              </p>
              {currentQuestion.freq && (
                <div style={{
                  fontFamily: 'var(--mono)',
                  fontSize: '11px',
                  color: 'var(--text-faint)',
                  marginTop: '12px'
                }}>
                  FREQUENCY: {currentQuestion.freq}
                </div>
              )}
            </div>
          )}

          <div className="mock-actions" style={{ marginTop: '30px' }}>
            <button className="flashcard-btn" onClick={handleNext}>
              Skip / Next Question
            </button>
          </div>

          <div style={{
            marginTop: '24px',
            fontFamily: 'var(--mono)',
            fontSize: '11px',
            color: 'var(--text-faint)'
          }}>
            Questions available: {questionsCount} | Answered: {answeredCount}
          </div>
        </div>
      </section>
    </div>
  );
}
