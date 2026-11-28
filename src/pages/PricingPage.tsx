import React from 'react';
import { ArrowRight, Calendar, MessageCircle } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import {
  buildWhatsAppUrl,
  getActiveTreatwellBookingUrl,
} from '../utils/siteLogic';
import { OfficialPriceListSection } from '../components/OfficialPriceListSection';
import {
  TreatwellBookLink,
  TreatwellFallbackNotice,
} from '../components/TreatwellBookLink';

export function PricingPage() {
  const { businessConfig } = useSite();

  const whatsAppUrl = buildWhatsAppUrl(
    businessConfig.whatsappDigits,
    businessConfig.whatsappPrefill
  );
  const treatwellBookingUrl = getActiveTreatwellBookingUrl(businessConfig);

  return (
    <div className="bg-[#F8F3EE]">
      <section className="bg-[#F2E8DF] border-b border-[#E8D5CA]">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 py-10 sm:py-14 text-center">
          <p className="text-[11px] sm:text-[12px] tracking-[0.22em] uppercase text-[#A58A78] font-medium">
            Beauty By Richaa · Official Treatment Menu
          </p>
          <h1 className="mt-2.5 font-serif text-[38px] sm:text-[50px] leading-[1.08] text-[#382D28]">
            Services &amp; Price List
          </h1>
          <div
            className="w-12 h-[1px] bg-[#C5A27E] mx-auto my-4"
            aria-hidden="true"
          />
          <p className="text-[14.5px] leading-relaxed text-[#5A4A42] max-w-2xl mx-auto">
            Transparent GBP (£) pricing across hair removal, bespoke facials,
            microneedling, lash artistry, brow styling and micropigmentation.
            Select any category below or book directly online via Treatwell.
          </p>
        </div>
      </section>

      <section className="max-w-[1100px] mx-auto px-4 sm:px-8 lg:px-10 py-10 sm:py-14 space-y-12">
        <OfficialPriceListSection mode="full" />

        {/* Direct Pricing Enquiry Callout */}
        <div className="bg-[#F2E8DF] border border-[#E8D5CA] rounded-[12px] p-8 sm:p-10 text-center space-y-4">
          <h2 className="font-serif text-[30px] sm:text-[34px] text-[#382D28]">
            Ready to Reserve Your Treatment?
          </h2>
          <p className="text-[14px] leading-relaxed text-[#5A4A42] max-w-xl mx-auto">
            Book your preferred date online via our official Treatwell portal or
            message Richaa directly on WhatsApp for personalised treatment
            advice.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
            <TreatwellBookLink
              bookingUrl={treatwellBookingUrl}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-[14px] font-medium text-white bg-[#C5A27E] hover:bg-[#B28E68] rounded-[4px] transition-all duration-300 shadow-[0_6px_18px_rgba(197,162,126,0.22)] hover:shadow-[0_10px_24px_rgba(178,142,104,0.3)] hover:-translate-y-0.5 cursor-pointer"
            >
              <Calendar className="w-4 h-4" strokeWidth={1.6} />
              <span>Book Now on Treatwell</span>
            </TreatwellBookLink>
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-[14px] font-medium text-[#382D28] bg-[#FFFFFF] border border-[#E8D5CA] hover:border-[#C5A27E] rounded-[4px] transition-colors"
            >
              <MessageCircle
                className="w-4 h-4 text-[#C5A27E]"
                strokeWidth={1.6}
              />
              <span>{businessConfig.whatsappCta}</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </a>
          </div>
          <TreatwellFallbackNotice
            bookingUrl={treatwellBookingUrl}
            className="pt-2"
          />
        </div>
      </section>
    </div>
  );
}

