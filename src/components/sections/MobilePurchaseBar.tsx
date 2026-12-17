import { PRODUCT_CONFIG } from '../../config/product';
import { PurchaseLink } from '../ui/PurchaseLink';

interface MobilePurchaseBarProps {
  visible: boolean;
}

export function MobilePurchaseBar({ visible }: MobilePurchaseBarProps) {
  return (
    <div
      aria-label="Acceso rápido de compra"
      aria-hidden={!visible}
      data-testid="mobile-purchase-bar"
      data-visible={visible}
      className={`glass-mobile-bar fixed inset-x-0 bottom-0 z-40 px-5 pt-3 transition-[transform,opacity] duration-260 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-full opacity-0'
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-[11px] font-medium text-[#5A5D55]">
            {PRODUCT_CONFIG.price.demoNotice}
          </p>
          <p className="text-[19px] font-bold leading-tight tabular-nums tracking-[-0.03em] text-[#14251D]">
            {PRODUCT_CONFIG.price.formatted}
          </p>
        </div>

        <PurchaseLink
          placement="mobile_sticky_bar"
          variant="forest"
          size="sm"
          className="px-5 py-2.5 text-[14px]"
        />
      </div>
    </div>
  );
}
