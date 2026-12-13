import { useCallback, useEffect, useRef, useState } from 'react';

// window.YT 접근은 이 파일에서만 (CLAUDE.md). 컴포넌트는 반환값만 쓴다.
// 공식 IFrame Player API로 재생만 한다. 자막·영상 데이터는 가져오지 않는다.

const API_SRC = 'https://www.youtube.com/iframe_api';
const POLL_MS = 250;

export const PLAYER_STATE = {
  UNSTARTED: -1,
  ENDED: 0,
  PLAYING: 1,
  PAUSED: 2,
  BUFFERING: 3,
  CUED: 5,
};

let apiPromise = null;

function loadApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve(window.YT);
    };
    const script = document.createElement('script');
    script.src = API_SRC;
    script.async = true;
    script.onerror = () => {
      apiPromise = null;
      reject(new Error('YouTube IFrame API load failed'));
    };
    document.head.appendChild(script);
  });
  return apiPromise;
}

export default function useYouTubePlayer(videoId, { startSeconds = 0 } = {}) {
  const containerRef = useRef(null);
  const playerRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [state, setState] = useState(PLAYER_STATE.UNSTARTED);
  const [currentTime, setCurrentTime] = useState(startSeconds);

  // 플레이어 생성·정리
  useEffect(() => {
    if (!videoId || !containerRef.current) return undefined;
    let cancelled = false;
    const mount = document.createElement('div');
    containerRef.current.appendChild(mount);

    loadApi()
      .then((YT) => {
        if (cancelled) return;
        playerRef.current = new YT.Player(mount, {
          videoId,
          host: 'https://www.youtube-nocookie.com',
          width: '100%',
          height: '100%',
          playerVars: {
            playsinline: 1,
            rel: 0,
            cc_load_policy: 0, // 유튜브 자체 자막은 끔. 자막은 옆 패널
            start: Math.floor(startSeconds),
          },
          events: {
            onReady: () => !cancelled && setReady(true),
            onStateChange: (e) => !cancelled && setState(e.data),
            onError: () => !cancelled && setError(true),
          },
        });
      })
      .catch(() => !cancelled && setError(true));

    return () => {
      cancelled = true;
      playerRef.current?.destroy?.();
      playerRef.current = null;
      mount.remove();
      setReady(false);
      setState(PLAYER_STATE.UNSTARTED);
    };
    // startSeconds는 처음 생성할 때만 쓴다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoId]);

  // 재생 중 250ms마다 현재 시간 읽기
  useEffect(() => {
    if (state !== PLAYER_STATE.PLAYING) return undefined;
    const id = setInterval(() => {
      const t = playerRef.current?.getCurrentTime?.();
      if (typeof t === 'number') setCurrentTime(t);
    }, POLL_MS);
    return () => clearInterval(id);
  }, [state]);

  const seekTo = useCallback((seconds, play = true) => {
    const player = playerRef.current;
    if (!player?.seekTo) return;
    player.seekTo(seconds, true);
    setCurrentTime(seconds);
    if (play) player.playVideo();
  }, []);

  return { containerRef, ready, error, state, currentTime, seekTo };
}
