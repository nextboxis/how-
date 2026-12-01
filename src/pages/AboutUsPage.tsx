import { useEffect } from 'react';
import { assetUrl } from '../data/media';
import { TESTIMONIALS_STANDARD } from '../data/siteContent';
import { useAuraxPageEffects } from '../hooks/useAuraxPageEffects';
import { MainHeader } from '../components/shell/MainHeader';
import { ScrollToTopButton } from '../components/shell/ScrollToTopButton';
import { MarketingAgencyFooter } from '../components/shell/Footers';
import {
  BlogSection,
  DigitalAgencyAbout,
  SponsorMarquee,
  TeamGridSection,
  TestimonialSection,
} from '../components/sections/SharedSections';

export function AboutUsPage() {
  useAuraxPageEffects('about-us');

  useEffect(() => {
    document.title = 'Aurax - About';
  }, []);

  return (
    <>
      <MainHeader variant="horizontal" />

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <section className="page-header preloader-animation">
              <div className="container">
                <div className="row">
                  <div className="col-lg-8 offset-lg-2">
                    <div className="page-header-info preloader-inner-el">
                      <div className="page-header-content">
                        <h4>About us</h4>
                        <h2>
                          Provide brilliant idea to <br />
                          grow the startup
                        </h2>
                      </div>
                    </div>
                  </div>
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

            <div className="container">
              <div className="row">
                <div className="col-lg-8 offset-lg-4">
                  <div className="about-us-thumb">
                    <img src={assetUrl('assets/img/img01.webp')} alt="img" data-speed="0.6" />
                  </div>
                </div>
              </div>
            </div>

            <DigitalAgencyAbout elasticCta />

            <TeamGridSection variant="light" />

            <div className="section-image scale-up-img">
              <img
                className="scale-up"
                src={assetUrl('assets/img/img02.webp')}
                alt="img"
                data-speed="0.6"
                data-lag="0"
              />
            </div>

            <TestimonialSection
              variant="light-rotate"
              items={TESTIMONIALS_STANDARD}
              headingLine1="Real stories from our"
              headingLine2="happy clients!"
            />

            <SponsorMarquee />

            <BlogSection paddingClass="padding" headerVariant="three-col" useSizedCards />

            <MarketingAgencyFooter />
          </main>
        </div>
      </div>

      <ScrollToTopButton />
    </>
  );
}
