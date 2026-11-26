import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { BreadcrumbEntry } from './SeoHead';

interface BreadcrumbsProps {
  items: BreadcrumbEntry[];
  light?: boolean;
}

export function Breadcrumbs({ items, light = false }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-sm ${light ? 'text-slate-300' : 'text-[#4A5565]'}`}>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.url} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className={`w-3.5 h-3.5 ${light ? 'text-[#F48221]' : 'text-[#0065B3]'} opacity-80`} aria-hidden="true" />}
              {isLast ? (
                <span aria-current="page" className={`font-semibold ${light ? 'text-white' : 'text-[#231F20]'}`}>
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.url}
                  className={`hover:underline transition-colors ${light ? 'hover:text-[#F48221]' : 'hover:text-[#0065B3]'}`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
