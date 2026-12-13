import { useCallback, useEffect, useState } from 'react';

// F6 모은 단어 id 목록. 같은 브라우저 탭 동안만 유지(sessionStorage, 영상별 키). 서버 저장 없음.
const keyFor = (videoKey) => `clipzy:words:${videoKey}`;

function load(videoKey) {
  try {
    const raw = window.sessionStorage.getItem(keyFor(videoKey));
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export default function useCollectedWords(videoKey) {
  const [state, setState] = useState(() => ({ key: videoKey, ids: load(videoKey) }));
  // 다른 영상으로 바뀌면 그 영상의 목록을 다시 읽는다 (렌더 중 조정 패턴)
  if (state.key !== videoKey) setState({ key: videoKey, ids: load(videoKey) });
  const { ids } = state;
  const setIds = useCallback((fn) => setState((prev) => ({ ...prev, ids: fn(prev.ids) })), []);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(keyFor(videoKey), JSON.stringify(ids));
    } catch {
      // 저장 못 해도 화면 동작은 그대로
    }
  }, [videoKey, ids]);

  const toggle = useCallback((id) => {
    setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, [setIds]);

  const remove = useCallback((id) => {
    setIds((prev) => prev.filter((x) => x !== id));
  }, [setIds]);

  return { ids, toggle, remove };
}
