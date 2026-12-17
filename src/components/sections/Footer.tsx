import { ArrowUpRight } from 'lucide-react';
import { useMemo } from 'react';
import { PRODUCT_CONFIG } from '../../config/product';
import { analytics } from '../../lib/analytics';
import { buildCheckoutUrl } from '../../lib/checkout';

export function Footer() {
  const hotmartHref = useMemo(() => {
    const search = typeof window !== 'undefined' ? window.location.search : '';
    return buildCheckoutUrl(PRODUCT_CONFIG.checkout.url, search, 'footer_link');
  }, []);

  return (
    <footer className="border-t border-[#14251D]/14 bg-[#F3F0E7] pt-14 pb-28 md:pt-16 md:pb-16">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          {/* Wordmark & Product Title */}
          <div className="md:col-span-5">
            <a
              href="#inicio"
              className="text-[24px] font-extrabold leading-none tracking-[-0.045em] text-[#14251D]"
            >
              {PRODUCT_CONFIG.wordmark}
            </a>
            <p className="mt-3 text-[15px] font-medium text-[#20352B]">
              {PRODUCT_CONFIG.productTitle}
            </p>
            <p className="mt-1.5 max-w-[44ch] text-[13px] leading-[1.6] text-[#5A5D55]">
              {PRODUCT_CONFIG.footer.originalReference}
            </p>
          </div>

          {/* Direct Reference Link to Hotmart */}
          <div className="md:col-span-3 md:col-start-6">
            <p className="text-[12px] font-medium text-[#5A5D55]">Ficha comercial</p>
            <a
              href={hotmartHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                analytics.track('outbound_hotmart_click', {
                  section: 'footer_link',
                  label: 'Ver en Hotmart',
                  destinationUrl: hotmartHref,
                })
              }
              className="mt-2 inline-flex items-center gap-1.5 text-[15px] font-medium text-[#14251D] transition-colors hover:text-[#20352B]"
            >
              <span className="editorial-link">Ver producto en Hotmart</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>

          {/* Discreet Independent Conceptual Demonstration Note */}
          <div className="md:col-span-4">
            <p className="text-[12px] font-medium text-[#5A5D55]">Nota editorial</p>
            <p className="mt-2 text-[13px] leading-[1.6] text-[#5A5D55]">
              {PRODUCT_CONFIG.footer.demoDisclosure}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
