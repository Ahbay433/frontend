import { useState } from "react";
import { FaRedo, FaTrophy, FaBolt, FaClock } from "react-icons/fa";
import { fetchQuizQuestions, CATEGORIES, DIFFICULTIES } from "../../../services/quizService";
import useQuiz from "../../../hooks/useQuiz";
import "./Quiz.css";

/* ── Setup Screen ─────────────────────────────────── */
function QuizSetup({ onStart }) {
  const [amount, setAmount] = useState(10);
  const [category, setCategory] = useState("any");
  const [difficulty, setDifficulty] = useState("any");

  return (
    <div className="quiz-setup">
      <div className="setup-icon"><FaBolt /></div>
      <h2>Customize Your Quiz</h2>
      <p>Pick your settings and test your knowledge!</p>

      <div className="setup-fields">
        <div className="setup-field">
          <label>Number of Questions</label>
          <select value={amount} onChange={(e) => setAmount(Number(e.target.value))}>
            {[5, 10, 15, 20, 25].map((n) => (
              <option key={n} value={n}>{n} Questions</option>
            ))}
          </select>
        </div>

        <div className="setup-field">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>

        <div className="setup-field">
          <label>Difficulty</label>
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
            {DIFFICULTIES.map((d) => (
              <option key={d.value} value={d.value}>{d.label}</option>
            ))}
          </select>
        </div>
      </div>

      <button
        className="start-btn"
        onClick={() => onStart(amount, category, difficulty)}
      >
        Start Quiz
      </button>
    </div>
  );
}

/* ── Result Screen ────────────────────────────────── */
function QuizResult({ score, total, answers, onRestart, onNewQuiz }) {
  const pct = Math.round((score / total) * 100);
  const grade =
    pct >= 80 ? "Excellent! 🎉" :
    pct >= 60 ? "Good job! 👍" :
    pct >= 40 ? "Keep practicing! 💪" :
    "Better luck next time! 📚";

  return (
    <div className="quiz-result">
      <div className="result-trophy"><FaTrophy /></div>
      <h2>Quiz Complete!</h2>
      <div className="result-score-ring">
        <span className="result-pct">{pct}%</span>
        <span className="result-fraction">{score} / {total}</span>
      </div>
      <p className="result-grade">{grade}</p>

      <div className="result-review">
        <h3>Review</h3>
        {answers.map((a, i) => (
          <div key={i} className={`review-item ${a.correct ? "correct" : "wrong"}`}>
            <p className="review-q"><strong>Q{i + 1}.</strong> {a.question.question}</p>
            <p className="review-a">
              ✅ <strong>{a.question.answer}</strong>
              {!a.correct && a.picked && (
                <span className="review-picked"> — You picked: {a.picked}</span>
              )}
              {!a.picked && <span className="review-picked"> — Time ran out</span>}
            </p>
          </div>
        ))}
      </div>

      <div className="result-btns">
        <button className="restart-btn" onClick={onRestart}><FaRedo /> Play Again</button>
        <button className="new-quiz-btn" onClick={onNewQuiz}>New Quiz Settings</button>
      </div>
    </div>
  );
}

/* ── Main Quiz Component ──────────────────────────── */
function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [started, setStarted] = useState(false);

  const {
    current, score, selected, revealed,
    finished, timeLeft, timerMax,
    answers, handleAnswer, restart, total,
  } = useQuiz(questions);

  const startQuiz = async (amount, category, difficulty) => {
    setLoading(true);
    setError("");
    try {
      const qs = await fetchQuizQuestions(amount, category, difficulty);
      setQuestions(qs);
      setStarted(true);
    } catch (err) {
      setError(err.message || "Failed to load questions. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleRestart = () => {
    restart();
  };

  const handleNewQuiz = () => {
    setStarted(false);
    setQuestions([]);
    restart();
  };

  // ── Setup screen
  if (!started) {
    return (
      <div className="quiz-container">
        {loading ? (
          <div className="quiz-loading">
            <div className="loading-spinner" />
            <p>Loading questions…</p>
          </div>
        ) : error ? (
          <div className="quiz-error">
            <p>{error}</p>
            <button className="restart-btn" onClick={() => setError("")}>Try Again</button>
          </div>
        ) : (
          <QuizSetup onStart={startQuiz} />
        )}
      </div>
    );
  }

  // ── Result screen
  if (finished) {
    return (
      <div className="quiz-container">
        <QuizResult
          score={score}
          total={total}
          answers={answers}
          onRestart={handleRestart}
          onNewQuiz={handleNewQuiz}
        />
      </div>
    );
  }

  // ── Active question
  const q = questions[current];
  const timerPct = (timeLeft / timerMax) * 100;
  const timerClass =
    timeLeft <= 5 ? "danger" : timeLeft <= 10 ? "warning" : "safe";

  return (
    <div className="quiz-container">
      {/* Progress bar */}
      <div className="quiz-progress-bar">
        <div
          className="quiz-progress-fill"
          style={{ width: `${((current) / total) * 100}%` }}
        />
      </div>

      {/* Header */}
      <div className="quiz-header">
        <span className="quiz-counter">Q {current + 1} / {total}</span>
        <span className="quiz-score">Score: {score}</span>
      </div>

      {/* Timer */}
      <div className={`quiz-timer ${timerClass}`}>
        <FaClock />
        <span>{timeLeft}s</span>
        <div className="timer-track">
          <div
            className="timer-fill"
            style={{ width: `${timerPct}%` }}
          />
        </div>
      </div>

      {/* Category badge */}
      <div className="quiz-badge">{q.category} · {q.difficulty}</div>

      {/* Question */}
      <div className="question-box">
        <p className="question-text">{q.question}</p>
      </div>

      {/* Options */}
      <div className="options">
        {q.options.map((option) => {
          let cls = "option-btn";
          if (revealed) {
            if (option === q.answer) cls += " correct";
            else if (option === selected) cls += " wrong";
            else cls += " dimmed";
          }
          return (
            <button
              key={option}
              className={cls}
              onClick={() => handleAnswer(option)}
              disabled={revealed}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Quiz;