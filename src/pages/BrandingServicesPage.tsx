import { useEffect } from 'react';
import { assetUrl } from '../data/media';
import { TESTIMONIALS_STANDARD } from '../data/siteContent';
import { useAuraxPageEffects } from '../hooks/useAuraxPageEffects';
import { MainHeader } from '../components/shell/MainHeader';
import { ScrollToTopButton } from '../components/shell/ScrollToTopButton';
import { MarketingAgencyFooter } from '../components/shell/Footers';
import {
  BlogSection,
  BrandingServiceBlocks,
  TestimonialSection,
} from '../components/sections/SharedSections';

export function BrandingServicesPage() {
  useAuraxPageEffects('branding-services');

  useEffect(() => {
    document.title = 'Aurax - Services';
  }, []);

  return (
    <>
      <MainHeader variant="horizontal" />

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <section className="page-header preloader-animation">
              <div className="container">
                <div className="page-header-info preloader-inner-el">
                  <div className="page-header-content">
                    <h4>Branding services</h4>
                    <h2>
                      We provide smart <br />
                      data solutions.
                    </h2>
                  </div>
                  <div className="page-header-content">
                    <p>
                      Our versatile team is built of designers, <br />
                      developers and digital marketers who all <br />
                      bring unique experience.
                    </p>
                  </div>
                  <img
                    className="page-header-arrow d-none d-lg-block"
                    src={assetUrl('assets/img/arrow-dark.svg')}
                    alt="arrow"
                  />
                </div>
              </div>
              <div className="animated-dots">
                <span className="dot dot-left-right"></span>
                <span className="dot dot-up-down"></span>
                <span className="dot dot-up-down"></span>
                <span className="dot dot-rotate-center"></span>
                <span className="dot dot-left-right"></span>
                <span className="dot dot-rotate-center"></span>
              </div>
            </section>

            <BrandingServiceBlocks />

            <TestimonialSection
              variant="light-grid"
              items={TESTIMONIALS_STANDARD}
              headingLine1="Trusted by 14,000+"
              headingLine2="customers"
            />

            <BlogSection paddingClass="padding-bottom" headerVariant="three-col" useSizedCards />

            <MarketingAgencyFooter />
          </main>
        </div>
      </div>

      <ScrollToTopButton />
    </>
  );
}
