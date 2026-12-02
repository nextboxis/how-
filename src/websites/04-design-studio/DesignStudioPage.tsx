import { useEffect } from 'react';
import { useAuraxPageEffects } from '../../shared/hooks/useAuraxPageEffects';
import { MainHeader } from '../../shared/components/MainHeader';
import { BottomBlurOverlay } from '../../shared/components/BottomBlurOverlay';
import { ScrollToTopButton } from '../../shared/components/ScrollToTopButton';
import { SwiperTestimonials } from '../../shared/components/SwiperTestimonials';
import { DESIGN_STUDIO_DATA } from './data';
import {
  AboutSection,
  AwardsSection,
  BannerImageSection,
  BlogSection,
  CtaSection,
  DesignStudioFooter,
  HeroSection,
  ProjectMarqueeSection,
  ServicesSection,
  SponsorMarqueeSection,
  TeamSection,
  ZoomSection,
} from './components/Sections';

export function DesignStudioPage() {
  useAuraxPageEffects('04-design-studio');

  useEffect(() => {
    document.title = DESIGN_STUDIO_DATA.pageTitle;
  }, []);

  return (
    <>
      <MainHeader variant="drawer" />

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <HeroSection />
            <AboutSection />
            <BannerImageSection />
            <ServicesSection />
            <ProjectMarqueeSection />
            <ZoomSection />
            <TeamSection />
            <AwardsSection />
            <SwiperTestimonials
              variant="light-rotate"
              items={DESIGN_STUDIO_DATA.testimonials}
              headingLine1={DESIGN_STUDIO_DATA.testimonialsHeadingLine1}
              headingLine2={DESIGN_STUDIO_DATA.testimonialsHeadingLine2}
            />
            <SponsorMarqueeSection />
            <BlogSection />
            <CtaSection />
            <DesignStudioFooter />
          </main>
        </div>
      </div>

      <BottomBlurOverlay />
      <ScrollToTopButton />
    </>
  );
}
