import videos from './videos.json';

// src/data/*.json 정적 import (빌드에 포함, fetch 없음)
const files = import.meta.glob('./*.json', { eager: true, import: 'default' });

// key로 영상 + 자막 + 퀴즈 + 단어장 표현을 찾는다. 없으면 null
export function getVideoData(key) {
  const video = videos.find((v) => v.key === key);
  if (!video) return null;
  return {
    video,
    subtitles: files[`./${video.subtitles}`] ?? [],
    quizzes: files[`./${video.quizzes}`] ?? [],
    words: (video.words && files[`./${video.words}`]) || [],
  };
}

export { videos };
