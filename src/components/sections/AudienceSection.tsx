import { PRODUCT_CONFIG } from '../../config/product';
import { EditorialImage } from '../ui/EditorialImage';

export function AudienceSection() {
  return (
    <section
      aria-labelledby="audience-heading"
      className="bg-[#FAF9F5] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Editorial Text Column */}
          <div className="lg:col-span-6">
            <h2
              id="audience-heading"
              className="max-w-[16ch] text-[clamp(2.05rem,4.4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.035em] text-[#14251D]"
            >
              {PRODUCT_CONFIG.audience.title}
            </h2>

            <p className="mt-6 max-w-[48ch] text-[18px] font-medium leading-[1.5] tracking-[-0.015em] text-[#20352B]">
              {PRODUCT_CONFIG.audience.lead}
            </p>

            <div className="mt-6 space-y-4">
              {PRODUCT_CONFIG.audience.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="max-w-[54ch] text-[15px] leading-[1.7] text-[#464D47] md:text-[16px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <p className="mt-8 border-t border-[#14251D]/14 pt-5 text-[13px] font-medium text-[#5A5D55]">
              {PRODUCT_CONFIG.audience.closingNote}
            </p>
          </div>

          {/* Quiet Supporting Everyday Coffee Scene */}
          <div className="lg:col-span-5 lg:col-start-8">
            <EditorialImage
              mediaKey="methodFrenchPress"
              aspectClassName="aspect-[4/3.4]"
              className="w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
