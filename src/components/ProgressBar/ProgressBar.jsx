import useT from '../../i18n/useT.js';
import styles from './ProgressBar.module.css';

export default function ProgressBar({ current, total }) {
  const { t } = useT();
  const percent = total ? Math.round((current / total) * 100) : 0;

  return (
    <div className={styles.wrap}>
      <div
        className={styles.track}
        role="progressbar"
        aria-label={t('quiz.progressLabel')}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={current}
      >
        <div className={styles.fill} style={{ width: `${percent}%` }} />
      </div>
      <span className={styles.count}>{current} / {total}</span>
    </div>
  );
}
