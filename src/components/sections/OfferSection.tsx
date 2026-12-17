import type { RefObject } from 'react';
import { PRODUCT_CONFIG } from '../../config/product';
import { EditorialImage } from '../ui/EditorialImage';
import { GlassPanel } from '../ui/GlassPanel';
import { PurchaseLink } from '../ui/PurchaseLink';

interface OfferSectionProps {
  sectionRef: RefObject<HTMLElement | null>;
}

export function OfferSection({ sectionRef }: OfferSectionProps) {
  return (
    <section
      id="oferta"
      ref={sectionRef}
      aria-labelledby="offer-heading"
      className="bg-[#20352B] py-20 text-[#FAF9F5] md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Editorial Headline & Product Summary on Forest Green */}
          <div className="lg:col-span-5">
            <h2
              id="offer-heading"
              className="max-w-[12ch] text-[clamp(2.35rem,5.2vw,4rem)] font-bold leading-[1.0] tracking-[-0.04em] text-[#FAF9F5]"
            >
              {PRODUCT_CONFIG.offer.title}
            </h2>

            <div className="mt-8 border-t border-[#FAF9F5]/18 pt-6">
              <p className="text-[20px] font-semibold tracking-[-0.02em] text-[#FAF9F5]">
                {PRODUCT_CONFIG.offer.shortTitle}
              </p>
              <p className="mt-1 text-[15px] text-[#D8D1C4]">
                {PRODUCT_CONFIG.offer.subtitle}
              </p>

              <ul className="mt-6 space-y-2.5 text-[15px] text-[#FAF9F5]/88">
                {PRODUCT_CONFIG.offer.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-center gap-3 border-b border-[#FAF9F5]/12 pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className="h-[1px] w-3 bg-[#D8D1C4]/70 shrink-0"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Editorial Photograph + Purposeful Dark Glassmorphism Commercial Panel */}
          <div className="-mx-6 sm:mx-0 lg:col-span-7">
            <div className="relative">
              <EditorialImage
                mediaKey="methodMoka"
                aspectClassName="aspect-[4/4.6] sm:aspect-[4/3.1] lg:aspect-[16/11]"
                className="w-full"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14251D]/65 via-[#14251D]/20 to-transparent"
              />

              <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 lg:right-7 lg:bottom-7 lg:left-auto lg:w-[390px]">
                <GlassPanel variant="dark" className="p-6 sm:p-7">
                  <div className="flex flex-col gap-5">
                    <div className="flex items-end justify-between gap-4 border-b border-[#FAF9F5]/16 pb-4">
                      <div>
                        <p className="text-[13px] font-medium text-[#D8D1C4]">
                          {PRODUCT_CONFIG.offer.shortTitle}
                        </p>
                        <p className="mt-0.5 text-[12px] text-[#FAF9F5]/72">
                          {PRODUCT_CONFIG.price.demoNotice}
                        </p>
                      </div>
                      <p className="text-[28px] font-bold leading-none tabular-nums tracking-[-0.035em] text-[#FAF9F5] sm:text-[32px]">
                        {PRODUCT_CONFIG.price.formatted}
                      </p>
                    </div>

                    <PurchaseLink
                      placement="offer_commercial_block"
                      variant="ivory"
                      size="lg"
                      fullWidth
                    />

                    <p className="text-center text-[13px] text-[#D8D1C4]">
                      {PRODUCT_CONFIG.checkout.secondaryActionNote}
                    </p>
                  </div>
                </GlassPanel>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
