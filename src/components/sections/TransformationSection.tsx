import { PRODUCT_CONFIG } from '../../config/product';
import { EditorialImage } from '../ui/EditorialImage';

export function TransformationSection() {
  return (
    <section
      aria-labelledby="transformation-heading"
      className="bg-[#FAF9F5] py-20 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-x-12">
          {/* Dominant Vertical Editorial Photograph */}
          <div className="-mx-6 sm:mx-0 lg:col-span-5 lg:sticky lg:top-24">
            <EditorialImage
              mediaKey="grindingBeans"
              aspectClassName="aspect-[4/4.5] lg:aspect-[3/4]"
              className="w-full"
            />
            <p className="mt-3 px-6 text-[12px] text-[#5A5D55] sm:px-0">
              Granulometría, proporción y frescura: tres variables observables en cada preparación.
            </p>
          </div>

          {/* Structured Editorial Typography */}
          <div className="lg:col-span-6 lg:col-start-7">
            <h2
              id="transformation-heading"
              className="max-w-[16ch] text-[clamp(2.1rem,4.4vw,3.35rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#14251D]"
            >
              {PRODUCT_CONFIG.transformation.title}
            </h2>

            <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.65] text-[#464D47] md:text-[17px]">
              {PRODUCT_CONFIG.transformation.lead}
            </p>

            <ol className="mt-10 border-t border-[#14251D]/14 md:mt-12">
              {PRODUCT_CONFIG.transformation.points.map((point) => (
                <li
                  key={point.id}
                  className="grid grid-cols-12 gap-4 border-b border-[#14251D]/14 py-5 md:py-6"
                >
                  <span className="col-span-2 text-[13px] font-medium tabular-nums text-[#5A5D55] sm:col-span-1">
                    {point.number}
                  </span>
                  <div className="col-span-10 sm:col-span-11">
                    <h3 className="text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#14251D] md:text-[18px]">
                      {point.title}
                    </h3>
                    <p className="mt-1.5 max-w-[52ch] text-[15px] leading-[1.6] text-[#464D47]">
                      {point.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
