import { useEffect } from 'react';
import { useAuraxPageEffects } from '../../shared/hooks/useAuraxPageEffects';
import { MainHeader } from '../../shared/components/MainHeader';
import { BottomBlurOverlay } from '../../shared/components/BottomBlurOverlay';
import { ScrollToTopButton } from '../../shared/components/ScrollToTopButton';
import { SwiperTestimonials } from '../../shared/components/SwiperTestimonials';
import { BRANDING_AGENCY_DATA } from './data';
import { FaqAccordion } from './components/FaqAccordion';
import {
  AgencyAboutSection,
  AwardsSection,
  BlogSection,
  BrandingAgencyFooter,
  CtaSection,
  HeroSection,
  PortfolioSection,
  ServiceBlocksSection,
  StatementSection,
  VideoSection,
} from './components/Sections';

export function BrandingAgencyPage() {
  useAuraxPageEffects('05-branding-agency');

  useEffect(() => {
    document.title = BRANDING_AGENCY_DATA.pageTitle;
  }, []);

  return (
    <>
      <MainHeader variant="horizontal" />

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <HeroSection />
            <VideoSection />
            <AgencyAboutSection />
            <ServiceBlocksSection />
            <PortfolioSection />
            <StatementSection />
            <AwardsSection />
            <SwiperTestimonials
              variant="light-grid"
              items={BRANDING_AGENCY_DATA.testimonials}
              headingLine1={BRANDING_AGENCY_DATA.testimonialsHeadingLine1}
              headingLine2={BRANDING_AGENCY_DATA.testimonialsHeadingLine2}
            />
            <FaqAccordion />
            <BlogSection />
            <CtaSection />
            <BrandingAgencyFooter />
          </main>
        </div>
      </div>

      <BottomBlurOverlay />
      <ScrollToTopButton />
    </>
  );
}
