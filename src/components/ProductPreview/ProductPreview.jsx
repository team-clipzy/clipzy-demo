import useT from '../../i18n/useT.js';
import lines from '../../data/preview-lines.json';
import styles from './ProductPreview.module.css';

// 실제 플레이어(T4) 전까지 쓰는 정적 미리보기. 유튜브 영상은 넣지 않는다.
export default function ProductPreview() {
  const { t } = useT();

  return (
    <section className={styles.section} aria-labelledby="preview-title">
      <h2 id="preview-title" className={styles.heading}>{t('landing.preview.title')}</h2>
      <p className={styles.caption}>{t('landing.preview.caption')}</p>
      <figure className={styles.mock} aria-label={t('landing.preview.label')}>
        <div className={styles.video}>
          <span className={styles.play} aria-hidden="true">▶</span>
          <span className={styles.srOnly}>{t('landing.preview.video')}</span>
        </div>
        <div className={styles.panel}>
          <span className={styles.panelTitle}>{t('landing.preview.panel')}</span>
          <ol className={styles.lines}>
            {lines.map((line) => (
              <li key={line.en} className={line.active ? styles.lineActive : styles.line}>
                <span className={styles.en} lang="en">{line.en}</span>
                <span className={styles.ko} lang="ko">{line.ko}</span>
              </li>
            ))}
          </ol>
        </div>
      </figure>
    </section>
  );
}
