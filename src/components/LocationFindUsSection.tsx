import React from 'react';
import {
  Compass,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Sparkles,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';

export const OFFICIAL_BUSINESS_NAME = 'Beauty By Richaa';

export const OFFICIAL_ADDRESS_LINES = [
  '150 Watford Road,',
  'Croxley Green,',
  'Rickmansworth,',
  'WD3 3BZ,',
  'England, United Kingdom.',
] as const;

export const OFFICIAL_ADDRESS_SINGLE_LINE =
  '150 Watford Road, Croxley Green, Rickmansworth, WD3 3BZ, England, United Kingdom';

export const OFFICIAL_GOOGLE_MAPS_QUERY =
  '150 Watford Road, Croxley Green, Rickmansworth, WD3 3BZ, UK';

export const OFFICIAL_GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=150+Watford+Road%2C+Croxley+Green%2C+Rickmansworth%2C+WD3+3BZ%2C+UK';

export const OFFICIAL_GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps?q=150%20Watford%20Road%2C%20Croxley%20Green%2C%20Rickmansworth%2C%20WD3%203BZ%2C%20UK&output=embed';

/**
 * Returns the validated Google Maps Embed iframe URL for Beauty By Richaa
 * without any unsupported parameters (such as solution_id) or exposed API keys.
 */
export function buildGoogleMapsEmbedUrl(): string {
  return OFFICIAL_GOOGLE_MAPS_EMBED_URL;
}

interface LocationFindUsSectionProps {
  compactTopPadding?: boolean;
}

export const LocationFindUsSection: React.FC<LocationFindUsSectionProps> = ({
  compactTopPadding = false,
}) => {
  const { businessConfig } = useSite();
  const embedSrc = buildGoogleMapsEmbedUrl();

  return (
    <section
      id="location-find-us"
      aria-labelledby="location-find-us-heading"
      className={`${
        compactTopPadding ? 'py-14 sm:py-18' : 'py-16 sm:py-20 lg:py-24'
      } bg-[#F2E8DF]/75 border-t border-[#E8D5CA] relative overflow-hidden`}
    >
      {/* Subtle luxury warm ambient accents */}
      <div
        className="pointer-events-none absolute -top-28 -left-28 w-96 h-96 rounded-full bg-[#C5A27E]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -right-28 w-96 h-96 rounded-full bg-[#E8D5CA]/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 animate-luxury-fade">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#F8F3EE] border border-[#E8D5CA] rounded-full text-[#C5A27E] text-[11px] uppercase tracking-[0.22em] font-semibold mb-3.5">
            <Compass className="w-3.5 h-3.5" />
            <span>Location &amp; Find Us</span>
          </div>
          <h2
            id="location-find-us-heading"
            className="font-serif text-[34px] sm:text-[44px] leading-[1.12] text-[#382D28]"
          >
            Visit {OFFICIAL_BUSINESS_NAME}
          </h2>
          <div
            className="w-12 h-[1px] bg-[#C5A27E] mx-auto my-5"
            aria-hidden="true"
          />
          <p className="text-[15px] leading-relaxed text-[#5A4A42]">
            Welcoming clients to our tranquil beauty and aesthetics studio in
            Croxley Green, Rickmansworth. Plan your route effortlessly with
            interactive Google Maps directions below.
          </p>
        </div>

        {/* Main Responsive Grid: Custom Location Card Beside Interactive Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Custom Location Card */}
          <div className="lg:col-span-5 flex">
            <div className="w-full bg-[#FFFFFF] border border-[#E8D5CA] hover:border-[#C5A27E] rounded-[16px] p-7 sm:p-9 shadow-[0_14px_38px_rgba(56,45,40,0.06)] transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-6">
                {/* Card Header Badge */}
                <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#E8D5CA]/80">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#C5A27E] font-semibold flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Official Salon Studio</span>
                    </p>
                    <h3 className="mt-1.5 font-serif text-[28px] sm:text-[32px] leading-tight text-[#382D28]">
                      {OFFICIAL_BUSINESS_NAME}
                    </h3>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-[#F8F3EE] border border-[#E8D5CA] flex items-center justify-center text-[#C5A27E] shrink-0">
                    <MapPin className="w-5 h-5" strokeWidth={1.6} />
                  </div>
                </div>

                {/* Official Multi-Line Address Block */}
                <div className="bg-[#F8F3EE] border border-[#E8D5CA] rounded-[12px] p-5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#A58A78] font-semibold mb-2">
                    Official Business Address
                  </p>
                  <address className="not-italic font-serif text-[19px] sm:text-[20px] leading-[1.55] text-[#382D28] space-y-0.5">
                    {OFFICIAL_ADDRESS_LINES.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>

                {/* Direct Contact Quick Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <a
                    href={businessConfig.phoneHref}
                    className="flex items-center gap-3 p-3.5 rounded-[10px] bg-[#F8F3EE]/70 border border-[#E8D5CA]/80 hover:border-[#C5A27E] transition-colors"
                  >
                    <Phone
                      className="w-4 h-4 text-[#C5A27E] shrink-0"
                      strokeWidth={1.6}
                    />
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#A58A78]">
                        Telephone
                      </p>
                      <p className="text-[13px] font-medium text-[#382D28] tabular-nums truncate">
                        {businessConfig.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${businessConfig.email}`}
                    className="flex items-center gap-3 p-3.5 rounded-[10px] bg-[#F8F3EE]/70 border border-[#E8D5CA]/80 hover:border-[#C5A27E] transition-colors"
                  >
                    <Mail
                      className="w-4 h-4 text-[#C5A27E] shrink-0"
                      strokeWidth={1.6}
                    />
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#A58A78]">
                        Email
                      </p>
                      <p className="text-[13px] font-medium text-[#382D28] truncate">
                        {businessConfig.email}
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Prominent Get Directions CTA */}
              <div className="mt-7 pt-6 border-t border-[#E8D5CA]/80 space-y-3">
                <a
                  href={OFFICIAL_GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get Directions to Beauty By Richaa at 150 Watford Road, Croxley Green, Rickmansworth, WD3 3BZ on Google Maps"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 text-[14px] font-medium tracking-[0.06em] uppercase text-white bg-[#C5A27E] hover:bg-[#B28E68] rounded-[8px] shadow-sm hover:shadow-md transition-all duration-300 group"
                >
                  <Navigation
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.8}
                  />
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-85" />
                </a>

                <p className="text-[11px] text-center text-[#A58A78] leading-relaxed">
                  Opens Google Maps navigation for{' '}
                  <span className="text-[#5A4A42] font-medium">
                    150 Watford Road, Croxley Green, WD3 3BZ
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Google Map Iframe Column */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="w-full h-full bg-[#FFFFFF] border border-[#E8D5CA] hover:border-[#C5A27E] rounded-[16px] p-2.5 sm:p-3 shadow-[0_18px_48px_rgba(56,45,40,0.08)] transition-all duration-500 flex flex-col">
              <div className="relative w-full h-[360px] sm:h-[420px] lg:h-[450px] rounded-[12px] overflow-hidden bg-[#F2E8DF] border border-[#E8D5CA]/60">
                <iframe
                  title="Google Map showing Beauty By Richaa at 150 Watford Road, Croxley Green, Rickmansworth, WD3 3BZ, United Kingdom"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  src={embedSrc}
                  className="w-full h-full rounded-[12px]"
                />
              </div>

              {/* Subtle Caption Bar Under Map */}
              <div className="px-3 pt-3 pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] text-[#5A4A42]">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full bg-[#C5A27E] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-medium text-[#382D28]">
                    {OFFICIAL_BUSINESS_NAME}
                  </span>
                  <span className="hidden sm:inline text-[#A58A78]">·</span>
                  <span className="text-[#5A4A42]">
                    150 Watford Road, Croxley Green, Rickmansworth, WD3 3BZ
                  </span>
                </div>

                <a
                  href={OFFICIAL_GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#C5A27E] hover:text-[#382D28] font-medium transition-colors shrink-0"
                >
                  <span>Open Larger Map</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
