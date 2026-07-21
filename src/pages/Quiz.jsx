import { useState } from "react";
import { Check, X, RotateCcw, Award } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";

export default function Quiz() {
  const { t } = useApp();
  const questions = t.quiz;

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [started, setStarted] = useState(false);

  const q = questions[index];

  function choose(optIdx) {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === q.answer) setScore((s) => s + 1);
  }

  function next() {
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setStarted(true);
  }

  if (!started) {
    return (
      <div className="ty-page">
        <section className="ty-page-header">
          <h1>{t.quizPage.title}</h1>
          <p>{t.quizPage.subtitle}</p>
        </section>
        <div className="ty-quiz-intro">
          <button className="ty-btn-primary" onClick={() => setStarted(true)}>
            {t.common.start}
          </button>
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="ty-page">
        <section className="ty-page-header">
          <h1>{t.quizPage.finishTitle}</h1>
          <p>{t.quizPage.finishDesc}</p>
        </section>
        <div className="ty-quiz-result">
          <Award size={40} className="ty-quiz-award" />
          <div className="ty-quiz-score">
            {score} / {questions.length}
          </div>
          <div className="ty-quiz-score-label">{t.common.score}</div>
          <button className="ty-btn-secondary" onClick={restart}>
            <RotateCcw size={15} /> {t.common.restart}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="ty-page">
      <section className="ty-page-header">
        <h1>{t.quizPage.title}</h1>
        <p>
          {t.common.question} {index + 1} {t.common.of} {questions.length}
        </p>
      </section>

      <div className="ty-quiz-progress">
        <div className="ty-quiz-progress-bar" style={{ width: `${((index + (selected !== null ? 1 : 0)) / questions.length) * 100}%` }} />
      </div>

      <div className="ty-quiz-card">
        <h2 className="ty-quiz-question">{q.q}</h2>
        <div className="ty-quiz-options">
          {q.options.map((opt, i) => {
            let cls = "ty-quiz-option";
            if (selected !== null) {
              if (i === q.answer) cls += " correct";
              else if (i === selected) cls += " incorrect";
            }
            return (
              <button key={i} className={cls} onClick={() => choose(i)} disabled={selected !== null}>
                <span>{opt}</span>
                {selected !== null && i === q.answer && <Check size={16} />}
                {selected !== null && i === selected && i !== q.answer && <X size={16} />}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div className={"ty-quiz-feedback" + (selected === q.answer ? " correct" : " incorrect")}>
            <strong>{selected === q.answer ? t.common.correct : t.common.incorrect}</strong>
            <p>{q.explain}</p>
            <button className="ty-btn-primary" onClick={next}>
              {t.common.next}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
