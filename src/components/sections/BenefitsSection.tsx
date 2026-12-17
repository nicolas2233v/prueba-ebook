import { PRODUCT_CONFIG } from '../../config/product';
import { EditorialImage } from '../ui/EditorialImage';

export function BenefitsSection() {
  const [first, second, third, fourth] = PRODUCT_CONFIG.benefits.items;

  return (
    <section
      aria-labelledby="benefits-heading"
      className="border-t border-[#14251D]/12 bg-[#F3F0E7] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Asymmetric Section Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2
              id="benefits-heading"
              className="text-[clamp(2.15rem,5vw,3.5rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#14251D]"
            >
              {PRODUCT_CONFIG.benefits.title}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="max-w-[44ch] text-[16px] leading-[1.6] text-[#464D47] md:text-[17px]">
              {PRODUCT_CONFIG.benefits.lead}
            </p>
          </div>
        </div>

        {/* Mobile 2-Column Editorial Photo Grid / Desktop Asymmetric Bento Composition */}
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:mt-16 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-14">
          {/* Item 1 — Wide Landscape Anchor on Desktop */}
          <article className="col-span-1 flex flex-col lg:col-span-5">
            <EditorialImage
              mediaKey={first.mediaKey}
              aspectClassName="aspect-[3/4] lg:aspect-[4/4.6]"
              className="w-full"
            />
            <div className="mt-3.5 border-t border-[#14251D]/12 pt-3 md:mt-4 md:pt-3.5">
              <div className="flex items-baseline gap-2.5">
                <span className="text-[12px] font-medium tabular-nums text-[#5A5D55]">
                  {first.number}
                </span>
                <h3 className="text-[16px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#14251D] md:text-[19px]">
                  {first.title}
                </h3>
              </div>
              <p className="mt-1.5 text-[13px] leading-[1.55] text-[#464D47] sm:text-[14px] md:text-[15px]">
                {first.summary}
              </p>
            </div>
          </article>

          {/* Item 2 — Sweeping Horizontal Feature on Desktop */}
          <article className="col-span-1 flex flex-col lg:col-span-7 lg:justify-between">
            <EditorialImage
              mediaKey={second.mediaKey}
              aspectClassName="aspect-[3/4] lg:aspect-[16/10]"
              className="w-full"
            />
            <div className="mt-3.5 border-t border-[#14251D]/12 pt-3 md:mt-4 md:pt-3.5 lg:max-w-[52ch]">
              <div className="flex items-baseline gap-2.5">
                <span className="text-[12px] font-medium tabular-nums text-[#5A5D55]">
                  {second.number}
                </span>
                <h3 className="text-[16px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#14251D] md:text-[19px]">
                  {second.title}
                </h3>
              </div>
              <p className="mt-1.5 text-[13px] leading-[1.55] text-[#464D47] sm:text-[14px] md:text-[15px]">
                {second.summary}
              </p>
            </div>
          </article>

          {/* Item 3 — Offset Wide Feature on Desktop */}
          <article className="col-span-1 flex flex-col lg:col-span-7">
            <EditorialImage
              mediaKey={third.mediaKey}
              aspectClassName="aspect-[4/4.5] lg:aspect-[16/10]"
              className="w-full"
            />
            <div className="mt-3.5 border-t border-[#14251D]/12 pt-3 md:mt-4 md:pt-3.5 lg:max-w-[52ch]">
              <div className="flex items-baseline gap-2.5">
                <span className="text-[12px] font-medium tabular-nums text-[#5A5D55]">
                  {third.number}
                </span>
                <h3 className="text-[16px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#14251D] md:text-[19px]">
                  {third.title}
                </h3>
              </div>
              <p className="mt-1.5 text-[13px] leading-[1.55] text-[#464D47] sm:text-[14px] md:text-[15px]">
                {third.summary}
              </p>
            </div>
          </article>

          {/* Item 4 — Compact Vertical Editorial Counterpoint */}
          <article className="col-span-1 flex flex-col lg:col-span-5">
            <EditorialImage
              mediaKey={fourth.mediaKey}
              aspectClassName="aspect-[4/4.5] lg:aspect-[4/3.6]"
              className="w-full"
            />
            <div className="mt-3.5 border-t border-[#14251D]/12 pt-3 md:mt-4 md:pt-3.5">
              <div className="flex items-baseline gap-2.5">
                <span className="text-[12px] font-medium tabular-nums text-[#5A5D55]">
                  {fourth.number}
                </span>
                <h3 className="text-[16px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#14251D] md:text-[19px]">
                  {fourth.title}
                </h3>
              </div>
              <p className="mt-1.5 text-[13px] leading-[1.55] text-[#464D47] sm:text-[14px] md:text-[15px]">
                {fourth.summary}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
