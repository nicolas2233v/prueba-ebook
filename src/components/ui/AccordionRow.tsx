import { Minus, Plus } from 'lucide-react';
import type { ReactNode } from 'react';

interface AccordionRowProps {
  id: string;
  indexLabel?: string;
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
}

export function AccordionRow({
  id,
  indexLabel,
  title,
  isOpen,
  onToggle,
  children,
}: AccordionRowProps) {
  const panelId = `${id}-panel`;
  const buttonId = `${id}-trigger`;

  return (
    <div className="border-t border-[#14251D]/14 last:border-b">
      <button
        id={buttonId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors duration-180 hover:text-[#20352B] md:py-6"
      >
        <div className="flex items-baseline gap-4 md:gap-7">
          {indexLabel && (
            <span className="w-7 shrink-0 text-[13px] font-medium tabular-nums text-[#5A5D55]">
              {indexLabel}
            </span>
          )}
          <span className="text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#14251D] transition-colors group-hover:text-[#20352B] md:text-[19px]">
            {title}
          </span>
        </div>

        <span
          className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-[#14251D]/70 transition-colors group-hover:text-[#14251D]"
          aria-hidden="true"
        >
          {isOpen ? (
            <Minus className="h-4 w-4" strokeWidth={1.75} />
          ) : (
            <Plus className="h-4 w-4" strokeWidth={1.75} />
          )}
        </span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!isOpen}
        data-open={isOpen}
        className="editorial-accordion-grid"
      >
        <div className="editorial-accordion-inner">
          <div className={`${indexLabel ? 'pl-11 md:pl-14' : ''} pr-8 pb-6 text-[15px] leading-[1.65] text-[#464D47]`}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
