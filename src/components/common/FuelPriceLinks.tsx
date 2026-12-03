import React from 'react';
import Link from 'next/link';
import { Fuel } from 'lucide-react';
import { COUNTRIES } from '@/data/countries';
import { getFuelPriceSeo } from '@/lib/seo/fuel-price-seo';
import { isIndexable } from '@/lib/seo/gating';

/**
 * Home-page links to each country's fuel price page, labelled with today's regular-grade price
 * (the same freshness-guarded wording as the page title, so a stale price never shows here).
 */
export default function FuelPriceLinks() {
  const items = COUNTRIES.map((c) => c.countryCode.toLowerCase())
    .filter((cc) => isIndexable({ countryCode: cc, calculatorSlug: 'fuel-cost' }))
    .map((cc) => ({ cc, seo: getFuelPriceSeo('fuel-cost', cc) }))
    .filter((x): x is { cc: string; seo: NonNullable<ReturnType<typeof getFuelPriceSeo>> } => !!x.seo);
  if (items.length === 0) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
        <Fuel className="w-5 h-5 text-emerald-600" />
        <span>أسعار البنزين اليوم في الدول العربية</span>
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {items.map(({ cc, seo }) => (
          <Link prefetch={false}
            key={cc}
            href={`/${cc}/fuel-cost`}
            className="bg-white rounded-xl p-3 border border-slate-200/80 hover:border-emerald-400 hover:shadow-sm transition-all text-sm font-bold text-slate-800"
          >
            {seo.title}
          </Link>
        ))}
      </div>
    </section>
  );
}
