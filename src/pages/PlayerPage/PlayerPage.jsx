import { Link, useParams } from 'react-router-dom';
import useT from '../../i18n/useT.js';
import videos from '../../data/videos.json';
import styles from './PlayerPage.module.css';

// T4에서 이중 자막 플레이어(F2)로 채운다.
export default function PlayerPage() {
  const { t, pick, lang } = useT();
  const { videoKey } = useParams();
  const video = videos.find((v) => v.key === videoKey);

  if (!video) {
    return (
      <section className={styles.page}>
        <p>{t('common.notFound')}</p>
        <Link to={`/${lang}`}>{t('common.backHome')}</Link>
      </section>
    );
  }

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>{pick(video.title)}</h1>
      <p className={styles.note}>{t('player.placeholder')}</p>
    </section>
  );
}
