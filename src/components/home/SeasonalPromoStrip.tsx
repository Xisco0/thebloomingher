import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import { isHolidaySeasonActive } from '@/lib/utils/holiday';

/**
 * Modular, temporary Christmas & New Year promotional strip.
 * Automatically renders only during the active holiday window (Nov 20 – Jan 7)
 * via `isHolidaySeasonActive()`, and can be removed cleanly without affecting layout.
 */
export function SeasonalPromoStrip() {
  if (!isHolidaySeasonActive()) {
    return null;
  }

  return (
    <section
      aria-label="Seasonal Holiday Promotion"
      className="w-[94%] sm:w-[90%] md:w-[85%] max-w-[85%] mx-auto mt-6 sm:mt-8"
    >
      <div className="relative overflow-hidden rounded-2xl border border-amber-200/70 bg-gradient-to-r from-[#FDF8F5] via-[#FFFDFB] to-[#F9F1EE] px-5 py-4 sm:px-8 sm:py-5 shadow-xs">
        {/* Subtle decorative corner glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber-200/20 blur-2xl"
        />

        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-6">
          <div className="flex items-start sm:items-center gap-3">
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-amber-100/80 text-amber-700 border border-amber-200/60">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-800">
                Christmas &amp; New Year Edition
              </p>
              <p className="text-xs sm:text-sm text-text-main font-medium mt-0.5">
                Gift comfort &amp; everyday wellness this season — enjoy{' '}
                <span className="font-semibold text-brand">free Lagos delivery on orders above ₦50,000</span>.
              </p>
            </div>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-1.5 self-start sm:self-center whitespace-nowrap rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:bg-brand/90 hover:gap-2"
          >
            <span>Shop Holiday Care</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
