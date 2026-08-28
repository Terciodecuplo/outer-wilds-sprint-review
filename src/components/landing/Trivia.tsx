import { trivia } from '../../content/trivia';
import { TriviaCard } from './TriviaCard';
import styles from './Trivia.module.css';

export function Trivia() {
  return (
    <section className={styles.section} aria-label="Trivia">
      <h2 className={styles.heading}>Signals Detected</h2>
      {trivia.map((q) => (
        <TriviaCard key={q.id} trivia={q} />
      ))}
    </section>
  );
}
