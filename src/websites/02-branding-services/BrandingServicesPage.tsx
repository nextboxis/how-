import { useEffect } from 'react';
import { useAuraxPageEffects } from '../../shared/hooks/useAuraxPageEffects';
import { MainHeader } from '../../shared/components/MainHeader';
import { ScrollToTopButton } from '../../shared/components/ScrollToTopButton';
import { SwiperTestimonials } from '../../shared/components/SwiperTestimonials';
import { BRANDING_SERVICES_DATA } from './data';
import {
  BlogSection,
  PageHeaderSection,
  ServiceBlocksSection,
  ServicesFooter,
} from './components/Sections';

export function BrandingServicesPage() {
  useAuraxPageEffects('02-branding-services');

  useEffect(() => {
    document.title = BRANDING_SERVICES_DATA.pageTitle;
  }, []);

  return (
    <>
      <MainHeader variant="horizontal" />

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <PageHeaderSection />
            <ServiceBlocksSection />
            <SwiperTestimonials
              variant="light-grid"
              items={BRANDING_SERVICES_DATA.testimonials}
              headingLine1={BRANDING_SERVICES_DATA.testimonialsHeadingLine1}
              headingLine2={BRANDING_SERVICES_DATA.testimonialsHeadingLine2}
            />
            <BlogSection />
            <ServicesFooter />
          </main>
        </div>
      </div>

      <ScrollToTopButton />
    </>
  );
}
