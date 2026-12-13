import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import useT from '../../i18n/useT.js';
import { getVideoData } from '../../data/videoData.js';
import useYouTubePlayer, { PLAYER_STATE } from '../../hooks/useYouTubePlayer.js';
import SubtitlePanel from '../../components/SubtitlePanel/SubtitlePanel.jsx';
import SubtitleModeToggle from '../../components/SubtitleModeToggle/SubtitleModeToggle.jsx';
import WordList from '../../components/WordList/WordList.jsx';
import useCollectedWords from '../../hooks/useCollectedWords.js';
import { buildMatcher, segmentWords } from '../../utils/segmentWords.js';
import styles from './PlayerPage.module.css';

// start <= t < end 인 문장 위치. 없으면 -1
function findActiveIndex(subtitles, t) {
  let lo = 0;
  let hi = subtitles.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const s = subtitles[mid];
    if (t < s.start) hi = mid - 1;
    else if (t >= s.end) lo = mid + 1;
    else return mid;
  }
  return -1;
}

// F2 이중 자막 플레이어
export default function PlayerPage() {
  const { t, pick, lang } = useT();
  const { videoKey } = useParams();
  const [searchParams] = useSearchParams();
  const data = useMemo(() => getVideoData(videoKey), [videoKey]);
  const startSeconds = Math.max(0, Number(searchParams.get('t')) || 0);
  const [mode, setMode] = useState('both');
  const [tab, setTab] = useState('subtitles');
  const { ids: collectedIds, toggle: toggleWord, remove: removeWord } = useCollectedWords(videoKey);
  const words = useMemo(() => data?.words ?? [], [data]);
  const matcher = useMemo(() => buildMatcher(words), [words]);

  const { containerRef, error, state, currentTime, seekTo } = useYouTubePlayer(
    data?.video.youtubeId,
    { startSeconds },
  );

  if (!data) {
    return (
      <section className={styles.empty}>
        <p>{t('common.notFound')}</p>
        <Link to={`/${lang}`} className={styles.backLink}>{t('common.backHome')}</Link>
      </section>
    );
  }

  const { video, subtitles } = data;
  const collectedWords = collectedIds.map((id) => words.find((w) => w.id === id)).filter(Boolean);
  // 단어가 처음 나오는 문장
  const findLine = (word) =>
    subtitles.find((line) => segmentWords(line.en, matcher).some((part) => part.word?.id === word.id));
  const playLine = (line) => seekTo(line.start, true);
  const activeIndex = findActiveIndex(subtitles, currentTime);
  const ended = state === PLAYER_STATE.ENDED;

  return (
    <section className={styles.page} aria-labelledby="player-title">
      <div className={styles.titleRow}>
        <h1 id="player-title" className={styles.title}>{pick(video.title)}</h1>
        <p className={styles.channel}>{video.channel}</p>
      </div>

      <div className={styles.layout}>
        <div className={styles.videoBox}>
          <div ref={containerRef} className={styles.video} aria-label={t('player.videoLabel')} />
          {error && <p className={styles.error} role="alert">{t('player.loadError')}</p>}
          {video.credit && (
            <p className={styles.credit}>
              {pick(video.credit)}
              {video.sourceUrl && (
                <>
                  {' · '}
                  <a href={video.sourceUrl} target="_blank" rel="noopener noreferrer" title={t('common.newTab')}>
                    {t('player.source')}
                  </a>
                </>
              )}
            </p>
          )}
        </div>

        <div className={styles.panelBox}>
          <div className={styles.panelInner}>
            <div className={styles.tabs} role="tablist" aria-label={t('player.tabs.label')}>
              {['subtitles', 'words'].map((name) => (
                <button
                  key={name}
                  id={`tab-${name}`}
                  type="button"
                  role="tab"
                  className={tab === name ? styles.tabActive : styles.tab}
                  aria-selected={tab === name}
                  aria-controls={`tabpanel-${name}`}
                  onClick={() => setTab(name)}
                >
                  {t(`player.tabs.${name}`)}
                  {name === 'words' && <span className={styles.count}>{collectedWords.length}</span>}
                </button>
              ))}
            </div>

            {tab === 'subtitles' ? (
              <div id="tabpanel-subtitles" role="tabpanel" aria-labelledby="tab-subtitles" className={styles.tabPanel}>
                <div className={styles.panelHead}>
                  <SubtitleModeToggle mode={mode} onChange={setMode} />
                  <p className={styles.hint}>{t('player.hint')}</p>
                  {lang === 'en' && <p className={styles.learnerNote}>{t('player.learnerNote')}</p>}
                </div>
                <div className={styles.panelBody}>
                  <SubtitlePanel
                    subtitles={subtitles}
                    activeIndex={activeIndex}
                    mode={mode}
                    onSelect={playLine}
                    words={words}
                    collectedIds={collectedIds}
                    onToggleWord={toggleWord}
                  />
                </div>
              </div>
            ) : (
              <div id="tabpanel-words" role="tabpanel" aria-labelledby="tab-words" className={styles.tabPanel}>
                <div className={styles.panelBody}>
                  <WordList
                    words={collectedWords}
                    findLine={findLine}
                    onScene={playLine}
                    onRemove={removeWord}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={ended ? styles.quizBarEnded : styles.quizBar}>
        {ended && <p className={styles.quizReady} role="status">{t('player.quizReady')}</p>}
        <Link to={`/${lang}/demo/${video.key}/quiz`} className={styles.quizButton}>
          {t('player.toQuiz')}
        </Link>
      </div>
    </section>
  );
}
