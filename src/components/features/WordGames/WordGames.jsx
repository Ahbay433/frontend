import { useState, useEffect, useCallback } from "react";
import { FaArrowLeft, FaRedo, FaLightbulb } from "react-icons/fa";
import { fetchGameWords } from "../../../services/gameService";
import "./WordGames.css";

/* ── Helpers ── */
const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

const shuffleStr = (str) => {
  if (!str) return "";
  const a = str.split("");
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  const result = a.join("");
  return result === str ? shuffleStr(str) : result;
};

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const MAX_WRONG = 6;

/* ── Hangman SVG ── */
function HangmanSVG({ wrong }) {
  return (
    <svg viewBox="0 0 200 210" className="hangman-svg">
      <line x1="20" y1="200" x2="180" y2="200" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <line x1="60" y1="200" x2="60" y2="15" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <line x1="60" y1="15" x2="130" y2="15" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <line x1="130" y1="15" x2="130" y2="40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      {wrong >= 1 && <circle cx="130" cy="55" r="14" stroke="currentColor" strokeWidth="3" fill="none" />}
      {wrong >= 2 && <line x1="130" y1="69" x2="130" y2="125" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />}
      {wrong >= 3 && <line x1="130" y1="85" x2="108" y2="108" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />}
      {wrong >= 4 && <line x1="130" y1="85" x2="152" y2="108" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />}
      {wrong >= 5 && <line x1="130" y1="125" x2="108" y2="155" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />}
      {wrong >= 6 && <line x1="130" y1="125" x2="152" y2="155" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />}
    </svg>
  );
}

/* ── Hangman Game ── */
function HangmanGame({ wordBank }) {
  const init = () => {
    const entry = getRandom(wordBank);
    return { entry, guessed: new Set(), hint: false };
  };
  const [state, setState] = useState(init);
  const { entry, guessed, hint } = state;

  if (!entry) return null;

  const wrong = [...guessed].filter((l) => !entry.word.includes(l)).length;
  const won = entry.word.split("").every((l) => guessed.has(l));
  const lost = wrong >= MAX_WRONG;
  const over = won || lost;

  const guess = (letter) => {
    if (over || guessed.has(letter)) return;
    setState((s) => ({ ...s, guessed: new Set([...s.guessed, letter]) }));
  };

  const restart = () => setState(init());

  return (
    <div className="game-area">
      <div className="hangman-layout">
        <div className="hangman-figure">
          <HangmanSVG wrong={wrong} />
          <p className="wrong-count">{wrong} / {MAX_WRONG} wrong</p>
        </div>
        <div className="hangman-right">
          <div className="word-blanks">
            {entry.word.split("").map((l, i) => (
              <span key={i} className={`blank ${guessed.has(l) || lost ? "revealed" : ""}`}>
                {guessed.has(l) || lost ? l : "_"}
              </span>
            ))}
          </div>
          <button className="hint-btn" onClick={() => setState((s) => ({ ...s, hint: true }))}>
            <FaLightbulb /> {hint ? entry.definition : "Show Hint"}
          </button>
          {over && (
            <div className={`game-result ${won ? "win" : "lose"}`}>
              {won ? "🎉 You got it!" : `💀 The word was "${entry.word}"`}
            </div>
          )}
          {!over && (
            <div className="keyboard">
              {ALPHABET.map((l) => {
                const used = guessed.has(l);
                const correct = used && entry.word.includes(l);
                const wrong2 = used && !entry.word.includes(l);
                return (
                  <button
                    key={l}
                    className={`key-btn ${correct ? "key-correct" : wrong2 ? "key-wrong" : ""}`}
                    onClick={() => guess(l)}
                    disabled={used}
                  >
                    {l}
                  </button>
                );
              })}
            </div>
          )}
          {over && (
            <button className="restart-btn" onClick={restart}><FaRedo /> Play Again</button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Scramble Game ── */
function ScrambleGame({ wordBank }) {
  const TIMER = 45;
  const init = () => {
    const entry = getRandom(wordBank);
    return { entry, scrambled: shuffleStr(entry.word), input: "", status: "playing", hint: false, timeLeft: TIMER };
  };
  const [state, setState] = useState(init);
  const { entry, scrambled, input, status, hint, timeLeft } = state;

  useEffect(() => {
    if (status !== "playing") return;
    if (timeLeft <= 0) { setState((s) => ({ ...s, status: "lose" })); return; }
    const t = setTimeout(() => setState((s) => ({ ...s, timeLeft: s.timeLeft - 1 })), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, status]);

  if (!entry) return null;

  const submit = () => {
    if (input.trim().toUpperCase() === entry.word) {
      setState((s) => ({ ...s, status: "win" }));
    } else {
      setState((s) => ({ ...s, input: "" }));
    }
  };

  const timerClass = timeLeft <= 10 ? "danger" : timeLeft <= 20 ? "warning" : "safe";

  return (
    <div className="game-area">
      <div className="scramble-timer-bar">
        <span className={`timer-label ${timerClass}`}>{timeLeft}s</span>
        <div className="timer-track">
          <div className="timer-fill" style={{ width: `${(timeLeft / TIMER) * 100}%` }} />
        </div>
      </div>
      <p className="scramble-label">Unscramble this word:</p>
      <div className="scrambled-word">
        {scrambled.split("").map((l, i) => (
          <span key={i} className="scramble-tile">{l}</span>
        ))}
      </div>
      <button className="hint-btn" onClick={() => setState((s) => ({ ...s, hint: true }))}>
        <FaLightbulb /> {hint ? entry.definition : "Show Hint"}
      </button>
      {status === "playing" && (
        <div className="scramble-input-row">
          <input
            className="scramble-input"
            placeholder="Type your answer…"
            value={input}
            onChange={(e) => setState((s) => ({ ...s, input: e.target.value.toUpperCase() }))}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            autoFocus
          />
          <button className="submit-btn" onClick={submit}>Submit</button>
        </div>
      )}
      {status !== "playing" && (
        <>
          <div className={`game-result ${status === "win" ? "win" : "lose"}`}>
            {status === "win" ? `🎉 Correct! The word is "${entry.word}"` : `⏰ Time's up! It was "${entry.word}"`}
          </div>
          <button className="restart-btn" onClick={() => setState(init())}><FaRedo /> Next Word</button>
        </>
      )}
    </div>
  );
}

/* ── Guess The Word Game ── */
function GuessWordGame({ wordBank }) {
  const ROUNDS = 8;
  const buildRound = useCallback((usedWords) => {
    const pool = wordBank.filter((w) => !usedWords.includes(w.word));
    const entry = getRandom(pool.length ? pool : wordBank);
    const others = wordBank.filter((w) => w.word !== entry.word).sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [entry.word, ...others.map((o) => o.word)].sort(() => Math.random() - 0.5);
    return { entry, options };
  }, [wordBank]);

  const [state, setState] = useState(() => {
    const r = buildRound([]);
    return { ...r, score: 0, round: 1, picked: null, usedWords: [r.entry?.word] };
  });

  const { entry, options, score, round, picked, usedWords } = state;

  if (!entry) return null;

  const pick = (word) => {
    if (picked) return;
    const correct = word === entry.word;
    setState((s) => ({ ...s, picked: word, score: correct ? s.score + 1 : s.score }));
    setTimeout(() => {
      if (round >= ROUNDS) {
        setState((s) => ({ ...s, round: s.round + 1 }));
      } else {
        const next = buildRound([...usedWords]);
        setState((s) => ({ ...s, ...next, round: s.round + 1, picked: null, usedWords: [...s.usedWords, next.entry.word] }));
      }
    }, 1100);
  };

  if (round > ROUNDS) {
    return (
      <div className="game-area">
        <div className="guess-result-screen">
          <div className="result-trophy">🏆</div>
          <h3>Game Over!</h3>
          <p className="final-score">{score} / {ROUNDS} correct</p>
          <button className="restart-btn" onClick={() => setState({ ...buildRound([]), score: 0, round: 1, picked: null, usedWords: [] })}><FaRedo /> Play Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="game-area">
      <div className="guess-header">
        <span className="quiz-counter">Round {round} / {ROUNDS}</span>
        <span className="quiz-score-badge">Score: {score}</span>
      </div>
      <p className="guess-label">Which word matches this definition?</p>
      <div className="guess-definition">"{entry.definition}"</div>
      <div className="options">
        {options.map((opt) => {
          let cls = "option-btn";
          if (picked) {
            if (opt === entry.word) cls += " correct";
            else if (opt === picked) cls += " wrong";
            else cls += " dimmed";
          }
          return (
            <button key={opt} className={cls} onClick={() => pick(opt)} disabled={!!picked}>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ── Synonym Challenge ── */
function SynonymGame({ wordBank }) {
  const ROUNDS = 8;
  const buildRound = useCallback((usedWords) => {
    const pool = wordBank.filter((w) => !usedWords.includes(w.word));
    const entry = getRandom(pool.length ? pool : wordBank);
    const options = [entry.synonym, ...entry.distractors].sort(() => Math.random() - 0.5);
    return { entry, options };
  }, [wordBank]);

  const [state, setState] = useState(() => {
    const r = buildRound([]);
    return { ...r, score: 0, round: 1, picked: null, usedWords: [r.entry?.word] };
  });

  const { entry, options, score, round, picked, usedWords } = state;

  if (!entry) return null;

  const pick = (opt) => {
    if (picked) return;
    const correct = opt === entry.synonym;
    setState((s) => ({ ...s, picked: opt, score: correct ? s.score + 1 : s.score }));
    setTimeout(() => {
      if (round >= ROUNDS) {
        setState((s) => ({ ...s, round: s.round + 1 }));
      } else {
        const next = buildRound([...usedWords]);
        setState((s) => ({ ...s, ...next, round: s.round + 1, picked: null, usedWords: [...s.usedWords, next.entry.word] }));
      }
    }, 1100);
  };

  if (round > ROUNDS) {
    return (
      <div className="game-area">
        <div className="guess-result-screen">
          <div className="result-trophy">🏆</div>
          <h3>Game Over!</h3>
          <p className="final-score">{score} / {ROUNDS} correct</p>
          <button className="restart-btn" onClick={() => setState({ ...buildRound([]), score: 0, round: 1, picked: null, usedWords: [] })}><FaRedo /> Play Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="game-area">
      <div className="guess-header">
        <span className="quiz-counter">Round {round} / {ROUNDS}</span>
        <span className="quiz-score-badge">Score: {score}</span>
      </div>
      <p className="guess-label">Find the synonym for:</p>
      <div className="synonym-word">{entry.word}</div>
      <div className="options">
        {options.map((opt) => {
          let cls = "option-btn";
          if (picked) {
            if (opt === entry.synonym) cls += " correct";
            else if (opt === picked) cls += " wrong";
            else cls += " dimmed";
          }
          return (
            <button key={opt} className={cls} onClick={() => pick(opt)} disabled={!!picked}>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const GAMES = [
  { id: "hangman",  title: "Hangman",          emoji: "🎯", description: "Guess the hidden word letter by letter.", component: HangmanGame },
  { id: "scramble", title: "Word Scramble",    emoji: "🔀", description: "Unscramble the jumbled letters.", component: ScrambleGame },
  { id: "guess",    title: "Guess The Word",   emoji: "🧠", description: "Match the word to its definition.", component: GuessWordGame },
  { id: "synonym",  title: "Synonym Challenge",emoji: "⚡", description: "Find the correct synonym.", component: SynonymGame },
];

function WordGames() {
  const [activeGame, setActiveGame] = useState(null);
  const [wordBank, setWordBank] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadWords = async () => {
      setLoading(true);
      const data = await fetchGameWords();
      if (data && data.length > 0) setWordBank(data);
      setLoading(false);
    };
    loadWords();
  }, []);

  const game = GAMES.find((g) => g.id === activeGame);
  const GameComponent = game?.component;

  if (loading) return <div className="loading-state">Loading words...</div>;
  if (wordBank.length === 0) return <div className="error-state">No words available. Please add some words to your database first!</div>;

  return (
    <div className="games-container">
      {activeGame && GameComponent ? (
        <div className="game-wrapper">
          <div className="game-topbar">
            <button className="back-btn" onClick={() => setActiveGame(null)}>
              <FaArrowLeft /> Back
            </button>
            <h2>{game.emoji} {game.title}</h2>
          </div>
          <GameComponent wordBank={wordBank} />
        </div>
      ) : (
        <div className="games-grid">
          {GAMES.map((g) => (
            <div key={g.id} className="game-card glass-morphic">
              <div className="game-emoji">{g.emoji}</div>
              <h3>{g.title}</h3>
              <p>{g.description}</p>
              <button onClick={() => setActiveGame(g.id)}>Play Now</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default WordGames;