import useT from '../../i18n/useT.js';
import styles from './ProofLine.module.css';

// 근거: presentk0/CLIP README (웹스토어 등록 완료, 실사용자 48명)
export default function ProofLine() {
  const { t } = useT();
  return <p className={styles.proof}>{t('landing.proof.text')}</p>;
}
