import { useState, useEffect, useRef, useCallback } from "react";

const TIMER_SECONDS = 20;

function useQuiz(questions) {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);   // option user picked
  const [revealed, setRevealed] = useState(false);  // show correct/wrong colors
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [answers, setAnswers] = useState([]);        // history for review

  const timerRef = useRef(null);

  const clearTimer = () => clearInterval(timerRef.current);

  const advance = useCallback(() => {
    clearTimer();
    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
      setSelected(null);
      setRevealed(false);
      setTimeLeft(TIMER_SECONDS);
    } else {
      setFinished(true);
    }
  }, [current, questions.length]);

  // Countdown timer
  useEffect(() => {
    if (!questions.length || finished || revealed) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearTimer();
          // Time's up — auto-reveal with no selection
          setRevealed(true);
          setAnswers((prev) => [
            ...prev,
            { question: questions[current], picked: null, correct: false },
          ]);
          setTimeout(advance, 1500);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return clearTimer;
  }, [current, finished, revealed, advance, questions]);

  const handleAnswer = (option) => {
    if (revealed) return;
    clearTimer();

    const isCorrect = option === questions[current].answer;
    if (isCorrect) setScore((s) => s + 1);

    setSelected(option);
    setRevealed(true);
    setAnswers((prev) => [
      ...prev,
      { question: questions[current], picked: option, correct: isCorrect },
    ]);

    setTimeout(advance, 1400);
  };

  const restart = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setRevealed(false);
    setFinished(false);
    setTimeLeft(TIMER_SECONDS);
    setAnswers([]);
  };

  return {
    current,
    score,
    selected,
    revealed,
    finished,
    timeLeft,
    timerMax: TIMER_SECONDS,
    answers,
    handleAnswer,
    restart,
    total: questions.length,
  };
}

export default useQuiz;