import { useState } from 'react';
import { PRODUCT_CONFIG } from '../../config/product';
import { analytics } from '../../lib/analytics';
import { AccordionRow } from '../ui/AccordionRow';
import { PurchaseLink } from '../ui/PurchaseLink';

export function CurriculumSection() {
  const [openId, setOpenId] = useState<string | null>('mod-05');

  const handleToggle = (id: string, title: string) => {
    setOpenId((current) => {
      const next = current === id ? null : id;
      if (next) {
        analytics.track('section_interaction', {
          section: 'curriculum',
          label: `${id}:${title}`,
        });
      }
      return next;
    });
  };

  return (
    <section
      id="contenido"
      aria-labelledby="curriculum-heading"
      className="border-t border-[#14251D]/12 bg-[#F3F0E7] py-20 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-12">
          {/* Left Sticky Editorial Index Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <h2
              id="curriculum-heading"
              className="max-w-[13ch] text-[clamp(2.1rem,4.4vw,3.35rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#14251D]"
            >
              {PRODUCT_CONFIG.curriculum.title}
            </h2>

            <p className="mt-5 max-w-[36ch] text-[15px] leading-[1.6] text-[#464D47]">
              {PRODUCT_CONFIG.curriculum.conceptualNote}
            </p>

            {/* Bonus Module & Complementary Material Editorial Note */}
            <div className="mt-8 border-t border-[#14251D]/14 pt-6">
              <p className="text-[13px] font-semibold tracking-[-0.01em] text-[#20352B]">
                {PRODUCT_CONFIG.curriculum.bonusTitle}
              </p>
              <p className="mt-2 max-w-[38ch] text-[14px] leading-[1.6] text-[#464D47]">
                {PRODUCT_CONFIG.curriculum.bonusDescription}
              </p>
            </div>

            <div className="mt-8 hidden lg:block">
              <PurchaseLink placement="curriculum_sidebar" variant="ghost" size="sm" />
            </div>
          </div>

          {/* Right Editorial Table of Contents Accordions */}
          <div className="lg:col-span-7 lg:col-start-6">
            <div>
              {PRODUCT_CONFIG.curriculum.modules.map((mod) => (
                <AccordionRow
                  key={mod.id}
                  id={mod.id}
                  indexLabel={mod.number}
                  title={mod.title}
                  isOpen={openId === mod.id}
                  onToggle={() => handleToggle(mod.id, mod.title)}
                >
                  <p className="max-w-[56ch] text-[#3B423C]">{mod.summary}</p>
                  <p className="mt-3 text-[13px] font-medium text-[#5A5D55]">
                    {mod.focus.join(' · ')}
                  </p>
                </AccordionRow>
              ))}
            </div>

            {/* Additional Module Summary Strip */}
            <div className="mt-8 flex flex-col justify-between gap-4 bg-[#E9E4D8] px-6 py-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-[14px] font-semibold tracking-[-0.01em] text-[#14251D]">
                  + {PRODUCT_CONFIG.curriculum.bonusTitle}
                </p>
                <p className="mt-1 text-[13px] text-[#464D47]">
                  Incluidos en la edición digital de {PRODUCT_CONFIG.pagesCount} páginas en español.
                </p>
              </div>
              <PurchaseLink
                placement="curriculum_bottom"
                variant="forest"
                size="sm"
                className="self-start sm:self-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
