import { ArrowUpRight } from 'lucide-react';
import { useMemo } from 'react';
import { PRODUCT_CONFIG } from '../../config/product';
import { analytics } from '../../lib/analytics';
import { buildCheckoutUrl } from '../../lib/checkout';

interface PurchaseLinkProps {
  placement: string;
  label?: string;
  variant?: 'forest' | 'ivory' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  fullWidth?: boolean;
  onAction?: () => void;
}

export function PurchaseLink({
  placement,
  label = PRODUCT_CONFIG.checkout.ctaLabel,
  variant = 'forest',
  size = 'md',
  className = '',
  fullWidth = false,
  onAction,
}: PurchaseLinkProps) {
  const href = useMemo(() => {
    const search = typeof window !== 'undefined' ? window.location.search : '';
    return buildCheckoutUrl(PRODUCT_CONFIG.checkout.url, search, placement);
  }, [placement]);

  const variantClasses = {
    forest:
      'bg-[#20352B] text-[#FAF9F5] hover:bg-[#14251D] active:translate-y-[1px]',
    ivory:
      'bg-[#FAF9F5] text-[#14251D] hover:bg-[#F3F0E7] active:translate-y-[1px]',
    ghost:
      'border border-[#14251D]/20 bg-transparent text-[#14251D] hover:border-[#20352B] hover:bg-[#20352B] hover:text-[#FAF9F5]',
  }[variant];

  const sizeClasses = {
    sm: 'min-h-[40px] px-4 py-2 text-[13px] gap-1.5',
    md: 'min-h-[46px] px-6 py-3 text-[15px] gap-2',
    lg: 'min-h-[52px] px-7 py-3.5 text-[15px] gap-2',
  }[size];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        analytics.track('outbound_hotmart_click', {
          section: placement,
          label,
          destinationUrl: href,
        });
        onAction?.();
      }}
      className={`group inline-flex items-center justify-center rounded-[8px] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 transition-[background-color,color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${variantClasses} ${sizeClasses} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight
        className="h-4 w-4 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
        strokeWidth={1.85}
      />
    </a>
  );
}
