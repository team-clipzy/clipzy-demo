import { useEffect, useMemo, useRef, useState } from 'react';
import useT from '../../i18n/useT.js';
import { buildMatcher, segmentWords } from '../../utils/segmentWords.js';
import WordCard from '../WordCard/WordCard.jsx';
import styles from './SubtitlePanel.module.css';

const PAUSE_AFTER_USER_SCROLL_MS = 3000;

// 자막 문장 목록. 플레이어 옆/아래 패널 (영상 위 오버레이 금지)
// 줄 클릭(마우스)·▶ 버튼(키보드) = 그 시점 재생, 밑줄 표현 = 뜻 카드(F6)
export default function SubtitlePanel({
  subtitles,
  activeIndex,
  mode,
  onSelect,
  words = [],
  collectedIds = [],
  onToggleWord,
}) {
  const { t } = useT();
  const listRef = useRef(null);
  const pausedUntil = useRef(0);
  const matcher = useMemo(() => buildMatcher(words), [words]);
  // 열린 뜻 카드: { lineId, wordId }
  const [open, setOpen] = useState(null);
  const triggerRef = useRef(null);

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

  const toggleOpen = (lineId, wordId) => {
    setOpen((prev) => (prev && prev.lineId === lineId && prev.wordId === wordId ? null : { lineId, wordId }));
  };

  return (
    <ol ref={listRef} className={styles.list} aria-label={t('player.listLabel')}>
      {subtitles.map((line, i) => {
        const active = i === activeIndex;
        const openWord = open && open.lineId === line.id ? words.find((w) => w.id === open.wordId) : null;
        const cardId = `word-card-${line.id}`;
        return (
          <li key={line.id}>
            {/* 줄 클릭은 마우스 편의용. 키보드는 ▶ 버튼 */}
            <div
              className={active ? styles.lineActive : styles.line}
              aria-current={active ? 'true' : undefined}
              onClick={() => onSelect(line)}
            >
              <button
                type="button"
                className={styles.play}
                aria-label={`${t('player.playLine')}: ${line.en}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(line);
                }}
              >
                <span aria-hidden="true">▶</span>
              </button>
              <div className={styles.text}>
                {mode !== 'ko' && (
                  <span className={styles.en} lang="en">
                    {segmentWords(line.en, matcher).map((part, k) =>
                      part.word ? (
                        <button
                          key={k}
                          type="button"
                          className={collectedIds.includes(part.word.id) ? styles.wordCollected : styles.word}
                          aria-expanded={openWord?.id === part.word.id}
                          aria-controls={openWord?.id === part.word.id ? cardId : undefined}
                          onClick={(e) => {
                            e.stopPropagation();
                            triggerRef.current = e.currentTarget;
                            toggleOpen(line.id, part.word.id);
                          }}
                        >
                          {part.text}
                        </button>
                      ) : (
                        <span key={k}>{part.text}</span>
                      ),
                    )}
                  </span>
                )}
                {mode !== 'en' && <span className={styles.ko} lang="ko">{line.ko}</span>}
              </div>
            </div>
            {openWord && mode !== 'ko' && (
              <WordCard
                id={cardId}
                word={openWord}
                collected={collectedIds.includes(openWord.id)}
                onToggle={() => onToggleWord?.(openWord.id)}
                onClose={() => {
                  setOpen(null);
                  triggerRef.current?.focus();
                }}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
