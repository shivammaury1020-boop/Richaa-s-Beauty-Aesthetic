import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Car,
  Clock,
  Search,
  X,
} from 'lucide-react';
import {
  MultiMethodPriceItem,
  OFFICIAL_PARKING_INFO,
  OFFICIAL_PRICE_CATEGORIES,
  OFFICIAL_TREATWELL_URL,
  OfficialPriceCategory,
  OfficialPriceCategoryId,
  countCategoryItems,
  filterOfficialPriceCategories,
} from '../data/officialPriceList';
import { useSite } from '../context/SiteContext';
import { getActiveTreatwellBookingUrl } from '../utils/siteLogic';
import { TreatwellBookLink } from './TreatwellBookLink';

interface OfficialPriceListSectionProps {
  /** 'full' displays all categories, search, and Parking Information (Pricing Page).
   *  'preview' displays a clean single-category tabbed preview (Home Page). */
  mode?: 'full' | 'preview';
}

function HairRemovalMatrixView({
  items,
  bookingUrl,
}: {
  items: MultiMethodPriceItem[];
  bookingUrl: string;
}) {
  const faceItems = items.filter((item) => item.group === 'Face');
  const bodyItems = items.filter((item) => item.group === 'Body & Intimate');

  const groups: Array<{ label: string; rows: MultiMethodPriceItem[] }> = [];
  if (faceItems.length > 0) {
    groups.push({ label: 'Facial Waxing & Threading', rows: faceItems });
  }
  if (bodyItems.length > 0) {
    groups.push({ label: 'Body & Intimate Waxing', rows: bodyItems });
  }

  return (
    <div className="divide-y divide-[#E8D5CA]">
      {groups.map((group) => (
        <div key={group.label}>
          {/* Sub-section title bar */}
          <div className="px-6 sm:px-8 py-3.5 bg-[#F8F3EE] border-b border-[#E8D5CA]/80 flex items-center justify-between">
            <h3 className="text-[12px] tracking-[0.18em] uppercase font-medium text-[#A58A78]">
              {group.label}
            </h3>
            <span className="text-[12px] text-[#A58A78] tabular-nums">
              {group.rows.length}{' '}
              {group.rows.length === 1 ? 'treatment' : 'treatments'}
            </span>
          </div>

          {/* Desktop & Tablet 3-Column Price Table */}
          <div className="hidden md:block">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E8D5CA]/80 bg-[#FFFFFF] text-[11px] tracking-[0.18em] uppercase text-[#A58A78]">
                  <th scope="col" className="py-3.5 pl-8 pr-4 font-medium">
                    Treatment
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 px-4 font-medium text-right w-32"
                  >
                    Strip Wax
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 px-4 font-medium text-right w-32"
                  >
                    Hot Wax
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 pl-4 pr-8 font-medium text-right w-32"
                  >
                    Threading
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8D5CA]/60">
                {group.rows.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-[#F8F3EE]/70 transition-colors duration-150"
                  >
                    <td className="py-4 pl-8 pr-4">
                      <p className="font-serif text-[20px] leading-snug text-[#382D28]">
                        {row.name}
                      </p>
                      {row.subtitle && (
                        <p className="mt-0.5 text-[12px] leading-relaxed text-[#7A685E]">
                          {row.subtitle}
                        </p>
                      )}
                    </td>
                    <td className="py-4 px-4 text-right tabular-nums text-[15px] font-medium text-[#382D28]">
                      {row.stripWax ? (
                        row.stripWax
                      ) : (
                        <span
                          className="text-[#C5B3A6] font-normal"
                          aria-label="Not applicable"
                        >
                          —
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-right tabular-nums text-[15px] font-medium text-[#382D28]">
                      {row.hotWax ? (
                        row.hotWax
                      ) : (
                        <span
                          className="text-[#C5B3A6] font-normal"
                          aria-label="Not applicable"
                        >
                          —
                        </span>
                      )}
                    </td>
                    <td className="py-4 pl-4 pr-8 text-right tabular-nums text-[15px] font-medium text-[#382D28]">
                      {row.threading ? (
                        row.threading
                      ) : (
                        <span
                          className="text-[#C5B3A6] font-normal"
                          aria-label="Not applicable"
                        >
                          —
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Responsive Cards (Zero Horizontal Overflow) */}
          <div className="md:hidden divide-y divide-[#E8D5CA]/70">
            {group.rows.map((row) => {
              const methods = [
                row.stripWax
                  ? { label: 'Strip Wax', price: row.stripWax }
                  : null,
                row.hotWax ? { label: 'Hot Wax', price: row.hotWax } : null,
                row.threading
                  ? { label: 'Threading', price: row.threading }
                  : null,
              ].filter(
                (m): m is { label: string; price: string } => m !== null
              );

              return (
                <div key={row.id} className="px-5 py-4 space-y-2.5">
                  <div>
                    <p className="font-serif text-[20px] leading-snug text-[#382D28]">
                      {row.name}
                    </p>
                    {row.subtitle && (
                      <p className="mt-0.5 text-[12px] leading-relaxed text-[#7A685E]">
                        {row.subtitle}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
                      {methods.map((method) => (
                        <div
                          key={method.label}
                          className="flex items-baseline gap-1.5"
                        >
                          <span className="text-[11px] uppercase tracking-[0.12em] text-[#A58A78]">
                            {method.label}
                          </span>
                          <span className="text-[15px] font-semibold text-[#382D28] tabular-nums">
                            {method.price}
                          </span>
                        </div>
                      ))}
                    </div>
                    <TreatwellBookLink
                      bookingUrl={bookingUrl}
                      showLoadingState={false}
                      aria-label={`Book ${row.name} on Treatwell`}
                      className="text-[12px] font-medium text-[#A58A78] hover:text-[#382D28] underline underline-offset-4 transition-colors"
                    >
                      Book
                    </TreatwellBookLink>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function StandardCategoryCards({
  category,
  bookingUrl,
}: {
  category: OfficialPriceCategory;
  bookingUrl: string;
}) {
  const items = category.items ?? [];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 bg-[#FFFFFF]">
      {items.map((item, index) => {
        const isLastOdd =
          items.length % 2 === 1 && index === items.length - 1;
        return (
          <article
            key={item.id}
            className={`bg-[#FFFFFF] p-6 sm:px-8 sm:py-6 flex flex-col justify-between gap-4 hover:bg-[#FCF9F6] transition-colors duration-200 group border-b border-[#E8D5CA]/70 last:border-b-0 ${
              isLastOdd
                ? 'md:col-span-2 md:border-b-0'
                : 'md:odd:border-r md:border-[#E8D5CA]/70'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="font-serif text-[22px] sm:text-[23px] leading-snug text-[#382D28] group-hover:text-[#A58A78] transition-colors">
                  {item.name}
                </h3>
                {item.note && (
                  <p className="mt-0.5 text-[11px] tracking-[0.14em] uppercase text-[#C5A27E] font-medium">
                    {item.note}
                  </p>
                )}
                {item.description && (
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5A4A42]">
                    {item.description}
                  </p>
                )}
              </div>

              <div className="shrink-0 text-right pl-2">
                <span className="font-serif text-[24px] sm:text-[26px] font-medium text-[#382D28] tabular-nums whitespace-nowrap">
                  {item.price}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E8D5CA]/60 flex items-center justify-between gap-3">
              <span className="text-[11px] tracking-[0.14em] uppercase text-[#A58A78]">
                {category.shortTitle}
              </span>
              <TreatwellBookLink
                bookingUrl={bookingUrl}
                loadingLabel="Opening..."
                aria-label={`Book ${item.name} on Treatwell`}
                className="inline-flex items-center gap-1 text-[12px] font-medium text-[#382D28] hover:text-[#C5A27E] transition-colors whitespace-nowrap"
              >
                <span>Book Now</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.7} />
              </TreatwellBookLink>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function ParkingInformationCard() {
  return (
    <section
      aria-labelledby="parking-information-heading"
      className="bg-[#FFFFFF] border border-[#E8D5CA] rounded-[12px] overflow-hidden shadow-[0_8px_28px_rgba(56,45,40,0.04)]"
    >
      <div className="px-6 sm:px-8 py-5 bg-[#F2E8DF]/75 border-b border-[#E8D5CA] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <Car
            className="w-5 h-5 text-[#C5A27E] shrink-0"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#A58A78] font-medium">
              Visiting Beauty By Richaa
            </p>
            <h2
              id="parking-information-heading"
              className="font-serif text-[26px] sm:text-[30px] leading-tight text-[#382D28]"
            >
              Parking Information
            </h2>
          </div>
        </div>
        <p className="text-[12px] text-[#7A685E]">
          150 Watford Road, Croxley Green, WD3 3BZ
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E8D5CA]/80">
        {OFFICIAL_PARKING_INFO.map((entry, idx) => (
          <div key={entry.id} className="p-6 sm:p-8 flex items-start gap-4">
            <div className="w-9 h-9 rounded-full bg-[#F8F3EE] border border-[#E8D5CA] flex items-center justify-center text-[#C5A27E] shrink-0 mt-0.5">
              {idx === 0 ? (
                <Clock className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Car className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              )}
            </div>
            <div>
              <h3 className="font-serif text-[21px] text-[#382D28]">
                {entry.label}
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#5A4A42]">
                {entry.details}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function OfficialPriceListSection({
  mode = 'full',
}: OfficialPriceListSectionProps) {
  const { businessConfig, navigate } = useSite();
  const treatwellBookingUrl =
    getActiveTreatwellBookingUrl(businessConfig) || OFFICIAL_TREATWELL_URL;

  const [selectedCategory, setSelectedCategory] = useState<
    OfficialPriceCategoryId | 'all'
  >(mode === 'preview' ? 'facial-skin-treatments' : 'all');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleCategories = useMemo(
    () =>
      filterOfficialPriceCategories(
        selectedCategory,
        mode === 'full' ? searchQuery : ''
      ),
    [selectedCategory, searchQuery, mode]
  );

  return (
    <div className="space-y-8">
      {/* Category Filter Tabs & Optional Search */}
      <div className="space-y-4">
        <div
          className="flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Service price categories"
        >
          {mode === 'full' && (
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2.5 text-[13px] rounded-[4px] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#382D28] text-[#F8F3EE] border-[#382D28]'
                  : 'bg-[#FFFFFF] text-[#5A4A42] border-[#E8D5CA] hover:border-[#C5A27E] hover:text-[#382D28]'
              }`}
            >
              All Categories
            </button>
          )}

          {OFFICIAL_PRICE_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2.5 text-[13px] rounded-[4px] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#C5A27E] text-white border-[#C5A27E]'
                    : 'bg-[#FFFFFF] text-[#5A4A42] border-[#E8D5CA] hover:border-[#C5A27E] hover:text-[#382D28]'
                }`}
              >
                {category.shortTitle}
              </button>
            );
          })}
        </div>

        {mode === 'full' && (
          <div className="max-w-md mx-auto relative">
            <label htmlFor="price-list-search" className="sr-only">
              Search treatments and prices
            </label>
            <Search
              className="w-4 h-4 text-[#A58A78] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="price-list-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search treatments (e.g. Korean Facial, Hollywood, Brow Lamination)..."
              className="w-full pl-10 pr-9 py-2.5 text-[13.5px] bg-[#FFFFFF] border border-[#E8D5CA] focus:border-[#C5A27E] rounded-[4px] text-[#382D28] placeholder:text-[#A58A78] focus:outline-none focus:ring-2 focus:ring-[#C5A27E]/25"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#A58A78] hover:text-[#382D28] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Category Cards / Matrix List */}
      {visibleCategories.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#E8D5CA] rounded-[12px] p-10 text-center space-y-3">
          <p className="font-serif text-[26px] text-[#382D28]">
            No matching treatments found
          </p>
          <p className="text-[14px] text-[#5A4A42]">
            Try clearing your search or selecting another service category above.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="mt-2 inline-flex items-center px-5 py-2.5 text-[13px] font-medium text-white bg-[#C5A27E] hover:bg-[#B28E68] rounded-[4px] transition-colors cursor-pointer"
          >
            Show Full Price List
          </button>
        </div>
      ) : (
        <div className="space-y-9">
          {visibleCategories.map((category) => {
            const count = countCategoryItems(category);
            return (
              <section
                key={category.id}
                id={`pricing-${category.id}`}
                aria-labelledby={`heading-${category.id}`}
                className="bg-[#FFFFFF] border border-[#E8D5CA] rounded-[12px] overflow-hidden shadow-[0_8px_28px_rgba(56,45,40,0.04)]"
              >
                {/* Category Header with Prominent Book Now Button */}
                <div className="px-6 sm:px-8 py-6 bg-[#F2E8DF]/70 border-b border-[#E8D5CA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#A58A78] font-medium">
                      <span>{category.eyebrow}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {count} {count === 1 ? 'Service' : 'Services'}
                      </span>
                    </div>
                    <h2
                      id={`heading-${category.id}`}
                      className="font-serif text-[28px] sm:text-[34px] leading-tight text-[#382D28]"
                    >
                      {category.title}
                    </h2>
                    <p className="text-[13.5px] leading-relaxed text-[#5A4A42] max-w-2xl">
                      {category.description}
                    </p>
                  </div>

                  <TreatwellBookLink
                    bookingUrl={treatwellBookingUrl}
                    loadingLabel="Opening..."
                    aria-label={`Book ${category.title} on Treatwell`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.1em] text-white bg-[#C5A27E] hover:bg-[#B28E68] rounded-[4px] transition-all duration-200 shadow-[0_4px_12px_rgba(197,162,126,0.22)] hover:shadow-[0_6px_16px_rgba(178,142,104,0.3)] hover:-translate-y-0.5 whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" strokeWidth={1.7} />
                    <span>Book Now</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.7} />
                  </TreatwellBookLink>
                </div>

                {/* Category Content */}
                {category.layout === 'matrix' && category.matrixItems ? (
                  <HairRemovalMatrixView
                    items={category.matrixItems}
                    bookingUrl={treatwellBookingUrl}
                  />
                ) : (
                  <StandardCategoryCards
                    category={category}
                    bookingUrl={treatwellBookingUrl}
                  />
                )}
              </section>
            );
          })}
        </div>
      )}

      {/* Parking Information Text Section */}
      {mode === 'full' && <ParkingInformationCard />}

      {/* Compact Parking Note & Full Menu CTA for Homepage Preview Mode */}
      {mode === 'preview' && (
        <div className="bg-[#FFFFFF] border border-[#E8D5CA] rounded-[12px] px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Car
              className="w-5 h-5 text-[#C5A27E] shrink-0 mt-0.5"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <div className="text-[13px] leading-relaxed text-[#5A4A42]">
              <span className="font-medium text-[#382D28]">
                Parking Information:
              </span>{' '}
              Free street parking on the road outside (except weekdays 12:00 PM
              – 1:00 PM) and free parking on weekends.
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'pricing' })}
            className="text-[13px] font-medium text-[#382D28] hover:text-[#C5A27E] underline underline-offset-4 whitespace-nowrap shrink-0 self-start md:self-center cursor-pointer"
          >
            Full Services &amp; Price List →
          </button>
        </div>
      )}
    </div>
  );
}
