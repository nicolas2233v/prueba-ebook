import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PRODUCT_CONFIG } from '../../config/product';
import { PurchaseLink } from '../ui/PurchaseLink';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-[background-color,border-color,backdrop-filter] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isScrolled || mobileMenuOpen
          ? 'glass-nav'
          : 'border-b border-transparent bg-[#F3F0E7]/95'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 md:h-[72px] lg:px-12">
        {/* Zone 1: Editorial Wordmark */}
        <a
          href="#inicio"
          className="text-[22px] font-extrabold leading-none tracking-[-0.045em] text-[#14251D] whitespace-nowrap shrink-0 md:text-[24px]"
        >
          {PRODUCT_CONFIG.wordmark}
        </a>

        {/* Zone 2: Desktop Single-Line Editorial Navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 md:flex"
        >
          {PRODUCT_CONFIG.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="editorial-link text-[14px] font-medium tracking-normal text-[#20352B]/85 transition-colors hover:text-[#14251D] whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Desktop Discrete Primary Action */}
        <div className="hidden shrink-0 md:flex">
          <PurchaseLink placement="header_desktop" variant="forest" size="sm" />
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-panel"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] text-[#14251D] transition-colors hover:bg-[#14251D]/6 md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-nav-panel"
        data-open={mobileMenuOpen}
        aria-hidden={!mobileMenuOpen}
        className={`editorial-accordion-grid border-t border-[#14251D]/10 md:hidden ${
          mobileMenuOpen ? '' : 'pointer-events-none'
        }`}
      >
        <div className="editorial-accordion-inner">
          <nav
            aria-label="Navegación móvil"
            className="flex flex-col px-6 pt-3 pb-6"
          >
            {PRODUCT_CONFIG.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-[#14251D]/10 py-3.5 text-[16px] font-medium tracking-[-0.015em] text-[#14251D] transition-colors hover:text-[#20352B]"
              >
                {item.label}
              </a>
            ))}

            <div className="mt-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-[12px] text-[#5A5D55]">
                  {PRODUCT_CONFIG.formatLabel} · {PRODUCT_CONFIG.pagesCount} páginas
                </p>
                <p className="text-[17px] font-bold tabular-nums tracking-[-0.02em] text-[#14251D]">
                  {PRODUCT_CONFIG.price.formatted}
                </p>
              </div>
              <PurchaseLink
                placement="header_mobile_menu"
                variant="forest"
                size="sm"
                onAction={() => setMobileMenuOpen(false)}
              />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
