import { useState } from 'react';
import type { TriviaQuestion } from '../../content/trivia';
import styles from './Trivia.module.css';

export function TriviaCard({ trivia }: { trivia: TriviaQuestion }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const answered = selected !== null || revealed;

  return (
    <div className={styles.card}>
      <span className={`label ${styles.cardLabel}`}>
        {trivia.type === 'reveal' ? 'Unknown signal' : 'Signal detected'}
      </span>
      <p className={styles.question}>{trivia.question}</p>

      {trivia.type !== 'reveal' && trivia.answers && (
        <div className={styles.answers} role="group" aria-label={trivia.question}>
          {trivia.answers.map((answer, i) => {
            const isCorrect = i === trivia.correctAnswer;
            const showState = selected !== null;
            const cls = [
              styles.answer,
              showState && isCorrect ? styles.correct : '',
              showState && selected === i && !isCorrect ? styles.incorrect : '',
            ]
              .filter(Boolean)
              .join(' ');
            return (
              <button
                key={answer}
                type="button"
                className={cls}
                onClick={() => setSelected(i)}
                aria-pressed={selected === i}
              >
                {answer}
              </button>
            );
          })}
        </div>
      )}

      {trivia.type === 'reveal' && !revealed && (
        <button type="button" className={styles.revealButton} onClick={() => setRevealed(true)}>
          Reveal
        </button>
      )}

      {answered && (
        <div className={styles.explanation}>
          <p>{trivia.explanation}</p>
          <span className={styles.updated}>Ship log updated</span>
        </div>
      )}
    </div>
  );
}
