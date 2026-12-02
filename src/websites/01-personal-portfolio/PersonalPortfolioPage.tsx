import { useEffect } from 'react';
import { useAuraxPageEffects } from '../../shared/hooks/useAuraxPageEffects';
import { MainHeader } from '../../shared/components/MainHeader';
import { BottomBlurOverlay } from '../../shared/components/BottomBlurOverlay';
import { ScrollToTopButton } from '../../shared/components/ScrollToTopButton';
import { SwiperTestimonials } from '../../shared/components/SwiperTestimonials';
import { PERSONAL_PORTFOLIO_DATA } from './data';
import { PhysicsCapsules } from './components/PhysicsCapsules';
import {
  AboutSection,
  AwardsSection,
  ContactSection,
  HeroSection,
  PortfolioFooter,
  SelectedWorksSection,
  ServicesSection,
  VideoSection,
  ZoomSection,
} from './components/Sections';

export function PersonalPortfolioPage() {
  useAuraxPageEffects('01-personal-portfolio');

  useEffect(() => {
    document.title = PERSONAL_PORTFOLIO_DATA.pageTitle;
  }, []);

  return (
    <>
      <MainHeader variant="drawer" />

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <HeroSection />
            <AboutSection />
            <PhysicsCapsules />
            <ServicesSection />
            <VideoSection />
            <ZoomSection />
            <SelectedWorksSection />
            <SwiperTestimonials
              variant="dark-3d"
              items={PERSONAL_PORTFOLIO_DATA.testimonials}
              headingLine1={PERSONAL_PORTFOLIO_DATA.testimonialsHeadingLine1}
              headingLine2={PERSONAL_PORTFOLIO_DATA.testimonialsHeadingLine2}
              subtitle={PERSONAL_PORTFOLIO_DATA.testimonialsSubtitle}
            />
            <AwardsSection />
            <ContactSection />
            <PortfolioFooter />
          </main>
        </div>
      </div>

      <BottomBlurOverlay />
      <ScrollToTopButton />
    </>
  );
}
