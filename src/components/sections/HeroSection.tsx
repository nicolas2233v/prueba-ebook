import type { RefObject } from 'react';
import { PRODUCT_CONFIG } from '../../config/product';
import { EditorialImage } from '../ui/EditorialImage';
import { GlassPanel } from '../ui/GlassPanel';
import { PurchaseLink } from '../ui/PurchaseLink';

interface HeroSectionProps {
  sentinelRef: RefObject<HTMLElement | null>;
}

export function HeroSection({ sentinelRef }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      ref={sentinelRef}
      className="relative overflow-x-clip bg-[#F3F0E7] pt-6 pb-10 md:pt-10 md:pb-16 lg:pt-12 lg:pb-16"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-end lg:gap-x-10">
          {/* Asymmetric Editorial Typography Column */}
          <div className="lg:col-span-5 lg:pb-10">
            <h1 className="max-w-[11ch] text-[clamp(3.15rem,12vw,5.65rem)] font-bold leading-[0.95] tracking-[-0.045em] text-[#14251D]">
              {PRODUCT_CONFIG.hero.headline}
            </h1>

            <p className="mt-4 max-w-[34ch] text-[18px] leading-[1.5] tracking-[-0.01em] text-[#414942] md:mt-6 md:text-[20px]">
              {PRODUCT_CONFIG.hero.description}
            </p>

            {/* Desktop Editorial Quiet Meta Anchor */}
            <div className="mt-9 hidden border-t border-[#14251D]/14 pt-5 lg:block">
              <p className="text-[13px] font-medium text-[#5A5D55]">
                {PRODUCT_CONFIG.productTitle}
                <span aria-hidden="true"> · </span>
                {PRODUCT_CONFIG.language}
              </p>
            </div>
          </div>

          {/* Dominant Editorial Photograph + Integrated Glassmorphism Purchase Panel */}
          <div className="-mx-6 sm:mx-0 lg:col-span-7">
            <div className="relative">
              <EditorialImage
                mediaKey="heroOpenGuide"
                priority
                aspectClassName="aspect-[4/4.2] sm:aspect-[4/3] lg:aspect-[16/10.8]"
                className="w-full"
                objectPosition="object-[66%_52%] sm:object-[55%_55%]"
              />

              {/* Subtle bottom scrim only for optical legibility beneath glass */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#14251D]/28 via-[#14251D]/8 to-transparent"
              />

              {/* Overlaid Translucent Purchase Panel */}
              <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 lg:right-auto lg:bottom-7 lg:-left-10 lg:w-[376px]">
                <GlassPanel variant="light" className="p-5 sm:p-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-baseline justify-between gap-4 border-b border-[#14251D]/12 pb-3.5">
                      <p className="text-[13px] font-medium tracking-[-0.01em] text-[#20352B]">
                        {PRODUCT_CONFIG.formatLabel}
                        <span aria-hidden="true"> · </span>
                        <span className="tabular-nums">
                          {PRODUCT_CONFIG.pagesCount} páginas
                        </span>
                      </p>
                      <p className="text-[22px] font-bold leading-none tabular-nums tracking-[-0.03em] text-[#14251D] sm:text-[24px]">
                        {PRODUCT_CONFIG.price.formatted}
                      </p>
                    </div>

                    <PurchaseLink
                      placement="hero_glass_panel"
                      variant="forest"
                      size="md"
                      fullWidth
                    />

                    <p className="text-[12px] leading-none text-[#464D47]">
                      {PRODUCT_CONFIG.price.demoNotice}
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
