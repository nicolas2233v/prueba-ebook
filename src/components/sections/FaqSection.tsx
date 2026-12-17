import { useState } from 'react';
import { PRODUCT_CONFIG } from '../../config/product';
import { analytics } from '../../lib/analytics';
import { AccordionRow } from '../ui/AccordionRow';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(PRODUCT_CONFIG.faq.items[0]?.id ?? null);

  const handleToggle = (id: string, question: string) => {
    setOpenId((current) => {
      const next = current === id ? null : id;
      if (next) {
        analytics.track('section_interaction', {
          section: 'faq',
          label: `${id}:${question}`,
        });
      }
      return next;
    });
  };

  return (
    <section
      id="preguntas"
      aria-labelledby="faq-heading"
      className="bg-[#F3F0E7] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2
              id="faq-heading"
              className="text-[clamp(2.1rem,4.4vw,3.25rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#14251D]"
            >
              {PRODUCT_CONFIG.faq.title}
            </h2>
            <p className="mt-4 max-w-[34ch] text-[15px] leading-[1.6] text-[#464D47]">
              Información directa sobre el formato, el contenido y el acceso a la guía.
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            {PRODUCT_CONFIG.faq.items.map((item) => (
              <AccordionRow
                key={item.id}
                id={item.id}
                title={item.question}
                isOpen={openId === item.id}
                onToggle={() => handleToggle(item.id, item.question)}
              >
                <p className="max-w-[58ch] text-[#3B423C]">{item.answer}</p>
              </AccordionRow>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
