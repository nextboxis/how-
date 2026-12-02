import { useState } from 'react';
import { assetUrl } from '../../../shared/utils/media';
import { BRANDING_AGENCY_DATA } from '../data';

export function FaqAccordion() {
  const { faq } = BRANDING_AGENCY_DATA;
  const [openId, setOpenId] = useState<string | null>(faq.items[0].id);

  return (
    <section className="faq-section">
      <div
        className="bg-glow left"
        style={{ backgroundImage: `url("${assetUrl(faq.glowLeft)}")` }}
      ></div>
      <div
        className="bg-glow right"
        style={{ backgroundImage: `url("${assetUrl(faq.glowRight)}")` }}
      ></div>
      <div className="container">
        <div className="section-heading text-center mb-40">
          <h2
            className="text-anim-effect"
            data-split="line"
            data-effect="blur-effect"
            data-duration="1.5"
          >
            Frequently asked <br />
            questions!
          </h2>
        </div>
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            <div className="accordion" id="accordionExample" data-animate="" data-delay="0.2">
              {faq.items.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div className="accordion-item" key={item.id}>
                    <h2 className="accordion-header" id={`heading${item.id}`}>
                      <button
                        className={`accordion-button${isOpen ? '' : ' collapsed'}`}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`collapse${item.id}`}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                      >
                        {item.question}
                      </button>
                    </h2>
                    <div
                      id={`collapse${item.id}`}
                      className={`accordion-collapse collapse${isOpen ? ' show' : ''}`}
                      aria-labelledby={`heading${item.id}`}
                    >
                      <div className="accordion-body">{item.answer}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
