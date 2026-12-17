import { useEffect, useRef, useState } from 'react';
import { AudienceSection } from './components/sections/AudienceSection';
import { BenefitsSection } from './components/sections/BenefitsSection';
import { CurriculumSection } from './components/sections/CurriculumSection';
import { EditorialShowcaseSection } from './components/sections/EditorialShowcaseSection';
import { FaqSection } from './components/sections/FaqSection';
import { Footer } from './components/sections/Footer';
import { Header } from './components/sections/Header';
import { HeroSection } from './components/sections/HeroSection';
import { MethodExplorerSection } from './components/sections/MethodExplorerSection';
import { MobilePurchaseBar } from './components/sections/MobilePurchaseBar';
import { OfferSection } from './components/sections/OfferSection';
import { TransformationSection } from './components/sections/TransformationSection';
import { PRODUCT_CONFIG } from './config/product';
import { analytics } from './lib/analytics';

export default function App() {
  const heroRef = useRef<HTMLElement | null>(null);
  const offerRef = useRef<HTMLElement | null>(null);
  const [heroExited, setHeroExited] = useState(false);
  const [offerVisible, setOfferVisible] = useState(false);

  useEffect(() => {
    analytics.track('page_view', {
      section: 'landing',
      label: PRODUCT_CONFIG.productTitle,
    });
  }, []);

  useEffect(() => {
    const heroEl = heroRef.current;
    const offerEl = offerRef.current;
    if (!heroEl || !offerEl || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        setHeroExited(!entry.isIntersecting && entry.boundingClientRect.bottom < 80);
      },
      { threshold: 0.05 }
    );

    const offerObserver = new IntersectionObserver(
      ([entry]) => {
        setOfferVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    heroObserver.observe(heroEl);
    offerObserver.observe(offerEl);

    return () => {
      heroObserver.disconnect();
      offerObserver.disconnect();
    };
  }, []);

  const showMobileBar = heroExited && !offerVisible;

  return (
    <div className="min-h-screen bg-[#F3F0E7] text-[#14251D]">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[6px] focus:bg-[#20352B] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FAF9F5]"
      >
        Ir al contenido principal
      </a>

      <Header />

      <main id="contenido-principal">
        <HeroSection sentinelRef={heroRef} />
        <BenefitsSection />
        <TransformationSection />
        <CurriculumSection />
        <MethodExplorerSection />
        <EditorialShowcaseSection />
        <AudienceSection />
        <OfferSection sectionRef={offerRef} />
        <FaqSection />
      </main>

      <Footer />
      <MobilePurchaseBar visible={showMobileBar} />
    </div>
  );
}
