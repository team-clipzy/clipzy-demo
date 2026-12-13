import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import useT from '../../i18n/useT.js';
import videos from '../../data/videos.json';
import Hero from '../../components/Hero/Hero.jsx';
import TrustBadges from '../../components/TrustBadges/TrustBadges.jsx';
import ProductPreview from '../../components/ProductPreview/ProductPreview.jsx';
import FeatureCards from '../../components/FeatureCards/FeatureCards.jsx';
import ProofLine from '../../components/ProofLine/ProofLine.jsx';
import CreatorsSection from '../../components/CreatorsSection/CreatorsSection.jsx';
import Faq from '../../components/Faq/Faq.jsx';
import styles from './LandingPage.module.css';

// F1 서비스 소개 페이지 (SPEC 5장). 헤더·푸터는 LanguageLayout
export default function LandingPage() {
  const { lang } = useT();
  const { hash } = useLocation();
  const firstVideo = videos[0];
  const demoPath = firstVideo ? `/${lang}/demo/${firstVideo.key}` : null;

  // /ko#creators 처럼 들어오면 해당 섹션으로 스크롤
  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    // 백그라운드 탭에서는 부드러운 스크롤이 멈출 수 있어 바로 이동
    const instant = document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: instant ? 'auto' : 'smooth', block: 'start' });
  }, [hash, lang]);

  return (
    <div className={styles.page}>
      <Hero demoPath={demoPath} />
      <TrustBadges />
      <ProductPreview />
      <FeatureCards />
      <ProofLine />
      <CreatorsSection />
      <Faq />
    </div>
  );
}
