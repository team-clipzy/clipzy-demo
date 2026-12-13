import useT from '../../i18n/useT.js';
import styles from './ProofLine.module.css';

// 근거: presentk0/CLIP README (웹스토어 출시). 사용자 수는 팀 확정 후 추가 (SPEC 10장)
export default function ProofLine() {
  const { t } = useT();
  return <p className={styles.proof}>{t('landing.proof.text')}</p>;
}
