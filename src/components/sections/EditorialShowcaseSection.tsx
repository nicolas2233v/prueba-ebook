import { PRODUCT_CONFIG } from '../../config/product';

export function EditorialShowcaseSection() {
  return (
    <section
      id="la-guia"
      aria-labelledby="showcase-heading"
      className="border-t border-[#14251D]/12 bg-[#F3F0E7] py-20 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Heading + Factual Editorial Metrics */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2
              id="showcase-heading"
              className="max-w-[15ch] text-[clamp(2.1rem,4.6vw,3.4rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#14251D]"
            >
              {PRODUCT_CONFIG.showcase.title}
            </h2>
            <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.6] text-[#464D47] md:text-[17px]">
              {PRODUCT_CONFIG.showcase.lead}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-[#14251D]/14 pt-6 lg:col-span-5 lg:col-start-8">
            {PRODUCT_CONFIG.showcase.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-[30px] font-bold leading-none tabular-nums tracking-[-0.035em] text-[#20352B] md:text-[38px]">
                  {stat.value}
                </p>
                <p className="mt-2 text-[13px] leading-[1.4] text-[#464D47]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Conceptual Editorial Publication Specimens (Flat Architectural Print & Digital Views) */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* Specimen 1: Conceptual Editorial Cover */}
          <figure className="flex flex-col justify-between bg-[#E6E0D3] p-6 sm:p-10 lg:col-span-5">
            <div className="mx-auto flex aspect-[3/4] w-full max-w-[330px] flex-col justify-between border border-[#FAF9F5]/12 bg-[#20352B] p-7 text-[#FAF9F5] shadow-[0_24px_44px_-24px_rgba(20,37,29,0.45)] sm:p-9">
              <div className="flex items-baseline justify-between border-b border-[#FAF9F5]/18 pb-4">
                <span className="text-[19px] font-extrabold tracking-[-0.04em] text-[#FAF9F5]">
                  {PRODUCT_CONFIG.wordmark}
                </span>
                <span className="text-[11px] font-medium tabular-nums text-[#D8D1C4]">
                  106 pp.
                </span>
              </div>

              <div className="my-auto py-8">
                <p className="text-[28px] font-bold leading-[1.04] tracking-[-0.035em] text-[#FAF9F5] sm:text-[32px]">
                  Barista en Casa
                </p>
                <p className="mt-3 text-[14px] leading-[1.5] text-[#D8D1C4]">
                  Café de especialidad
                </p>
              </div>

              <div className="flex items-end justify-between border-t border-[#FAF9F5]/18 pt-4 text-[11px] text-[#D8D1C4]">
                <span>Edición digital en español</span>
                <span>{PRODUCT_CONFIG.originalBrand}</span>
              </div>
            </div>

            <figcaption className="mt-6 flex items-baseline justify-between border-t border-[#14251D]/12 pt-3.5 text-[12px] text-[#5A5D55]">
              <span>Portada conceptual</span>
              <span>Formato digital</span>
            </figcaption>
          </figure>

          {/* Specimen 2: Conceptual Open Interior Spread + Digital Reader Detail */}
          <figure className="flex flex-col justify-between bg-[#E6E0D3] p-6 sm:p-10 lg:col-span-7">
            <div className="my-auto grid grid-cols-1 gap-px bg-[#D8D1C4] shadow-[0_20px_40px_-24px_rgba(20,37,29,0.28)] sm:grid-cols-2">
              {/* Left Interior Page */}
              <div className="flex min-h-[300px] flex-col justify-between bg-[#FAF9F5] p-6 sm:min-h-[360px] sm:p-8">
                <div className="flex items-center justify-between text-[11px] text-[#5A5D55]">
                  <span>Módulo 05</span>
                  <span className="tabular-nums">46</span>
                </div>

                <div className="my-6">
                  <p className="text-[22px] font-bold leading-[1.1] tracking-[-0.03em] text-[#14251D]">
                    Molienda y extracción
                  </p>
                  <p className="mt-3.5 text-[13px] leading-[1.65] text-[#464D47]">
                    Ajustar la granulometría modifica la resistencia que ofrece el café al paso del agua. Un ajuste fino prolonga el contacto; uno grueso acelera el flujo y aligera el cuerpo.
                  </p>
                </div>

                <div className="border-t border-[#14251D]/12 pt-3 text-[11px] font-medium text-[#20352B]">
                  Proporción base de referencia · 1:16
                </div>
              </div>

              {/* Right Interior Page — Clean Extraction Reference Diagram */}
              <div className="flex min-h-[300px] flex-col justify-between bg-[#FAF9F5] p-6 sm:min-h-[360px] sm:p-8">
                <div className="flex items-center justify-between text-[11px] text-[#5A5D55]">
                  <span>Referencia visual</span>
                  <span className="tabular-nums">47</span>
                </div>

                <div className="my-6 space-y-5">
                  <p className="text-[13px] font-semibold tracking-[-0.01em] text-[#14251D]">
                    Escala orientativa de molienda
                  </p>

                  {/* Minimal Editorial Grain Scale SVG */}
                  <div className="space-y-3.5" aria-hidden="true">
                    {[
                      { label: 'Moka italiana', widthClass: 'w-[36%]' },
                      { label: 'V60 / Filtrado', widthClass: 'w-[58%]' },
                      { label: 'AeroPress', widthClass: 'w-[50%]' },
                      { label: 'Prensa francesa', widthClass: 'w-[88%]' },
                    ].map((row) => (
                      <div key={row.label}>
                        <div className="flex justify-between text-[11px] text-[#5A5D55]">
                          <span>{row.label}</span>
                        </div>
                        <div className="mt-1.5 h-[3px] w-full bg-[#E6E0D3]">
                          <div className={`h-full bg-[#20352B] ${row.widthClass}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#14251D]/12 pt-3 text-[11px] text-[#5A5D55]">
                  <span>Fina</span>
                  <span>Media</span>
                  <span>Gruesa</span>
                </div>
              </div>
            </div>

            <figcaption className="mt-6 flex flex-wrap items-baseline justify-between gap-2 border-t border-[#14251D]/12 pt-3.5 text-[12px] text-[#5A5D55]">
              <span>Páginas interiores y lectura en pantalla</span>
              <span>{PRODUCT_CONFIG.showcase.illustrativeNotice}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
