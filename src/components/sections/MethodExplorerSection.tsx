import { useState } from 'react';
import { PRODUCT_CONFIG, type BrewMethod } from '../../config/product';
import { analytics } from '../../lib/analytics';
import { EditorialImage } from '../ui/EditorialImage';

export function MethodExplorerSection() {
  const [activeId, setActiveId] = useState<BrewMethod['id']>('v60');
  const methods = PRODUCT_CONFIG.methods.items;
  const activeMethod = methods.find((m) => m.id === activeId) ?? methods[0];

  const handleSelect = (method: BrewMethod) => {
    if (method.id === activeId) return;
    setActiveId(method.id);
    analytics.track('section_interaction', {
      section: 'methods',
      label: method.id,
      metadata: { methodName: method.name },
    });
  };

  return (
    <section
      id="metodos"
      aria-labelledby="methods-heading"
      className="bg-[#FAF9F5] py-20 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Section Heading */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2
              id="methods-heading"
              className="max-w-[15ch] text-[clamp(2.1rem,4.6vw,3.4rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#14251D]"
            >
              {PRODUCT_CONFIG.methods.title}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="max-w-[44ch] text-[16px] leading-[1.6] text-[#464D47] md:text-[17px]">
              {PRODUCT_CONFIG.methods.lead}
            </p>
          </div>
        </div>

        {/* Typographic Horizontal Tab Selector */}
        <div
          role="tablist"
          aria-label="Métodos de preparación"
          className="mt-10 flex items-center gap-6 overflow-x-auto border-b border-[#14251D]/14 sm:gap-10 md:mt-14"
        >
          {methods.map((method) => {
            const isSelected = method.id === activeMethod.id;
            return (
              <button
                key={method.id}
                role="tab"
                id={`tab-${method.id}`}
                type="button"
                aria-selected={isSelected}
                aria-controls={`panel-${method.id}`}
                onClick={() => handleSelect(method)}
                className={`relative min-h-[46px] pb-3.5 text-[16px] tracking-[-0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 md:text-[18px] ${
                  isSelected
                    ? 'font-semibold text-[#14251D]'
                    : 'font-medium text-[#5A5D55] hover:text-[#14251D]'
                }`}
              >
                {method.shortLabel}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#20352B] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] origin-left ${
                    isSelected ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Active Method Editorial Panel */}
        <div
          id={`panel-${activeMethod.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeMethod.id}`}
          className="mt-8 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12 lg:items-stretch lg:gap-12"
        >
          {/* Dominant Photograph */}
          <div className="-mx-6 sm:mx-0 lg:col-span-7">
            <div key={activeMethod.id} className="method-photo-enter h-full">
              <EditorialImage
                mediaKey={activeMethod.mediaKey}
                aspectClassName="aspect-[4/3] lg:aspect-[16/11]"
                className="h-full w-full"
              />
            </div>
          </div>

          {/* Editorial Description & Tasting Profile */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:py-2">
            <div>
              <h3 className="text-[28px] font-bold leading-[1.1] tracking-[-0.03em] text-[#14251D] md:text-[34px]">
                {activeMethod.name}
              </h3>

              <p className="mt-5 max-w-[44ch] text-[16px] leading-[1.65] text-[#3B423C] md:text-[17px]">
                {activeMethod.description}
              </p>

              <dl className="mt-8 border-t border-[#14251D]/14">
                <div className="border-b border-[#14251D]/14 py-4">
                  <dt className="text-[12px] font-medium text-[#5A5D55]">Molienda orientativa</dt>
                  <dd className="mt-1 text-[15px] font-medium text-[#14251D]">
                    {activeMethod.grindProfile}
                  </dd>
                </div>
                <div className="border-b border-[#14251D]/14 py-4">
                  <dt className="text-[12px] font-medium text-[#5A5D55]">Perfil en taza</dt>
                  <dd className="mt-1 text-[15px] font-medium text-[#14251D]">
                    {activeMethod.cupCharacter}
                  </dd>
                </div>
              </dl>
            </div>

            <p className="mt-7 text-[14px] leading-[1.6] text-[#5A5D55]">
              {activeMethod.referenceNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
