import { useEffect } from 'react';
import { useAuraxPageEffects } from '../../shared/hooks/useAuraxPageEffects';
import { MainHeader } from '../../shared/components/MainHeader';
import { ScrollToTopButton } from '../../shared/components/ScrollToTopButton';
import { SwiperTestimonials } from '../../shared/components/SwiperTestimonials';
import { ABOUT_US_DATA } from './data';
import {
  AboutFooter,
  AgencyAboutSection,
  BlogSection,
  EditorialImageSection,
  PageHeaderSection,
  ScaleUpImageSection,
  SponsorMarqueeSection,
  TeamSection,
} from './components/Sections';

export function AboutUsPage() {
  useAuraxPageEffects('03-about-us');

  useEffect(() => {
    document.title = ABOUT_US_DATA.pageTitle;
  }, []);

  return (
    <>
      <MainHeader variant="horizontal" />

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <PageHeaderSection />
            <EditorialImageSection />
            <AgencyAboutSection />
            <TeamSection />
            <ScaleUpImageSection />
            <SwiperTestimonials
              variant="light-rotate"
              items={ABOUT_US_DATA.testimonials}
              headingLine1={ABOUT_US_DATA.testimonialsHeadingLine1}
              headingLine2={ABOUT_US_DATA.testimonialsHeadingLine2}
            />
            <SponsorMarqueeSection />
            <BlogSection />
            <AboutFooter />
          </main>
        </div>
      </div>

      <ScrollToTopButton />
    </>
  );
}
