import { useEffect, useRef } from 'react';
import useT from '../../i18n/useT.js';
import styles from './SubtitlePanel.module.css';

const PAUSE_AFTER_USER_SCROLL_MS = 3000;

// 자막 문장 목록. 플레이어 옆/아래 패널 (영상 위 오버레이 금지)
export default function SubtitlePanel({ subtitles, activeIndex, mode, onSelect }) {
  const { t } = useT();
  const listRef = useRef(null);
  const pausedUntil = useRef(0);

  // 사용자가 직접 스크롤하면 3초간 자동 스크롤 멈춤
  useEffect(() => {
    const el = listRef.current;
    if (!el) return undefined;
    const pause = () => {
      pausedUntil.current = Date.now() + PAUSE_AFTER_USER_SCROLL_MS;
    };
    el.addEventListener('wheel', pause, { passive: true });
    el.addEventListener('touchmove', pause, { passive: true });
    el.addEventListener('keydown', pause);
    return () => {
      el.removeEventListener('wheel', pause);
      el.removeEventListener('touchmove', pause);
      el.removeEventListener('keydown', pause);
    };
  }, []);

  // 활성 문장을 패널 안에서만 스크롤 (페이지는 안 움직임)
  useEffect(() => {
    const list = listRef.current;
    if (!list || activeIndex < 0 || Date.now() < pausedUntil.current) return;
    const item = list.children[activeIndex];
    if (!item) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.scrollTo({
      top: item.offsetTop - list.clientHeight / 3,
      behavior: reduce ? 'auto' : 'smooth',
    });
  }, [activeIndex]);

  return (
    <ol ref={listRef} className={styles.list} aria-label={t('player.listLabel')}>
      {subtitles.map((line, i) => {
        const active = i === activeIndex;
        return (
          <li key={line.id}>
            <button
              type="button"
              className={active ? styles.lineActive : styles.line}
              aria-current={active ? 'true' : undefined}
              onClick={() => onSelect(line)}
            >
              {mode !== 'ko' && <span className={styles.en} lang="en">{line.en}</span>}
              {mode !== 'en' && <span className={styles.ko} lang="ko">{line.ko}</span>}
            </button>
          </li>
        );
      })}
    </ol>
  );
}
