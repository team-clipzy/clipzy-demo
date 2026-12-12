import useT from '../../i18n/useT.js';
import styles from './SubtitleModeToggle.module.css';

const SUBTITLE_MODES = ['both', 'en', 'ko'];

export default function SubtitleModeToggle({ mode, onChange }) {
  const { t } = useT();

  return (
    <div className={styles.toggle} role="group" aria-label={t('player.modeLabel')}>
      {SUBTITLE_MODES.map((m) => (
        <button
          key={m}
          type="button"
          className={m === mode ? styles.active : styles.option}
          aria-pressed={m === mode}
          onClick={() => onChange(m)}
        >
          {t(`player.mode.${m}`)}
        </button>
      ))}
    </div>
  );
}
