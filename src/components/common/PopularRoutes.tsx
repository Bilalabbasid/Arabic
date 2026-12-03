import React from 'react';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { getCountryData } from '@/data/countries';
import { POPULAR_ROUTES } from '@/data/popular-routes';

function durationText(km: number, minutes?: number): string {
  const total = minutes && minutes > 0 ? minutes : Math.round(((km / 90) * 60) / 5) * 5;
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (!h) return `${m} د`;
  return m ? `${h} س و${m} د` : `${h} س`;
}

/** "Most searched routes": links to the route pages searchers find most, with distance and drive time. */
export default function PopularRoutes({ title = 'أكثر المسافات بين المدن بحثاً', limit = 16 }: { title?: string; limit?: number }) {
  const items = POPULAR_ROUTES.slice(0, limit)
    .map(({ country, id }) => {
      const route = getCountryData(country)?.routes?.find((r) => r.id === id);
      return route ? { country, route } : null;
    })
    .filter((x): x is NonNullable<typeof x> => !!x);
  if (items.length === 0) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
        <MapPin className="w-5 h-5 text-emerald-600" />
        <span>{title}</span>
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {items.map(({ country, route }) => (
          <Link prefetch={false}
            key={`${country}-${route.id}`}
            href={`/${country}/trip-cost/${route.id}`}
            className="bg-white rounded-xl p-3 border border-slate-200/80 hover:border-emerald-400 hover:shadow-sm transition-all"
          >
            <div className="font-bold text-sm text-slate-900">
              المسافة بين {route.fromCityAr} و{route.toCityAr}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {route.distanceKm} كم • {durationText(route.distanceKm, route.durationMinutes)} بالسيارة
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
