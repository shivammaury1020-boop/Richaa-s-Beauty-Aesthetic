import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Loader2, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import {
  OFFICIAL_TREATWELL_BOOKING_URL,
  getActiveTreatwellBookingUrl,
  normalizeTreatwellBookingUrl,
} from '../utils/siteLogic';

export const TREATWELL_BOOKING_EVENT = 'beauty-by-richaa:treatwell-opened';

interface TreatwellEventDetail {
  url: string;
}

export interface TreatwellBookLinkProps
  extends Omit<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    'href' | 'target' | 'rel'
  > {
  /** Optional explicit booking URL; defaults to the active official Treatwell URL. */
  bookingUrl?: string;
  /** Label shown briefly while the new browser tab opens. */
  loadingLabel?: string;
  /** Set to false for compact text links where swapping label would shift layout. */
  showLoadingState?: boolean;
  children: React.ReactNode;
}

/**
 * Native external anchor link for the official Treatwell booking portal.
 * Opens directly in a new browser tab (never inside an iframe, never via window.open)
 * and surfaces a brief loading indicator plus a direct-link fallback notice.
 */
export function TreatwellBookLink({
  bookingUrl,
  loadingLabel = 'Opening Treatwell...',
  showLoadingState = true,
  onClick,
  children,
  className = '',
  ...rest
}: TreatwellBookLinkProps) {
  const { businessConfig } = useSite();
  const [isOpening, setIsOpening] = useState(false);
  const timerRef = useRef<number | null>(null);

  const resolvedUrl = bookingUrl?.trim()
    ? normalizeTreatwellBookingUrl(bookingUrl)
    : getActiveTreatwellBookingUrl(businessConfig) ||
      OFFICIAL_TREATWELL_BOOKING_URL;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (showLoadingState) {
      setIsOpening(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setIsOpening(false);
        timerRef.current = null;
      }, 1800);
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent<TreatwellEventDetail>(TREATWELL_BOOKING_EVENT, {
          detail: { url: resolvedUrl },
        })
      );
    }
  };

  return (
    <a
      href={resolvedUrl}
      target="_blank"
      rel="noopener"
      referrerPolicy="strict-origin-when-cross-origin"
      onClick={handleClick}
      aria-busy={isOpening || undefined}
      className={className}
      {...rest}
    >
      {isOpening && showLoadingState ? (
        <>
          <Loader2
            className="w-3.5 h-3.5 animate-spin shrink-0"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <span>{loadingLabel}</span>
        </>
      ) : (
        children
      )}
    </a>
  );
}

interface TreatwellFallbackNoticeProps {
  bookingUrl?: string;
  className?: string;
  align?: 'center' | 'left';
}

export function TreatwellFallbackNotice({
  bookingUrl,
  className = '',
  align = 'center',
}: TreatwellFallbackNoticeProps) {
  const { businessConfig } = useSite();
  const resolvedUrl = bookingUrl?.trim()
    ? normalizeTreatwellBookingUrl(bookingUrl)
    : getActiveTreatwellBookingUrl(businessConfig) ||
      OFFICIAL_TREATWELL_BOOKING_URL;

  return (
    <p
      className={`text-[12.5px] leading-relaxed text-[#6B5A50] ${
        align === 'center' ? 'text-center' : 'text-left'
      } ${className}`}
    >
      If the booking page does not load,{' '}
      <a
        href={resolvedUrl}
        target="_blank"
        rel="noopener"
        referrerPolicy="strict-origin-when-cross-origin"
        className="font-medium text-[#382D28] underline underline-offset-4 hover:text-[#B28E68] transition-colors"
      >
        click here to book directly on Treatwell.
      </a>
    </p>
  );
}

export function TreatwellFallbackBanner() {
  const { businessConfig } = useSite();
  const [visible, setVisible] = useState(false);
  const [opening, setOpening] = useState(false);
  const [activeUrl, setActiveUrl] = useState<string>(
    getActiveTreatwellBookingUrl(businessConfig) || OFFICIAL_TREATWELL_BOOKING_URL
  );
  const openingTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleOpened = (event: Event) => {
      const customEvent = event as CustomEvent<TreatwellEventDetail>;
      const url = customEvent.detail?.url
        ? normalizeTreatwellBookingUrl(customEvent.detail.url)
        : getActiveTreatwellBookingUrl(businessConfig) ||
          OFFICIAL_TREATWELL_BOOKING_URL;
      setActiveUrl(url);
      setVisible(true);
      setOpening(true);

      if (openingTimerRef.current !== null) {
        window.clearTimeout(openingTimerRef.current);
      }
      openingTimerRef.current = window.setTimeout(() => {
        setOpening(false);
        openingTimerRef.current = null;
      }, 1800);
    };

    window.addEventListener(TREATWELL_BOOKING_EVENT, handleOpened);
    return () => {
      window.removeEventListener(TREATWELL_BOOKING_EVENT, handleOpened);
      if (openingTimerRef.current !== null) {
        window.clearTimeout(openingTimerRef.current);
      }
    };
  }, [businessConfig]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="treatwell-fallback-banner"
      className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-[420px] z-50 bg-[#FFFFFF] border border-[#C5A27E]/80 rounded-[10px] shadow-[0_14px_38px_rgba(56,45,40,0.16)] p-4 animate-luxury-fade"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1.5 min-w-0">
          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#A58A78]">
            {opening ? (
              <>
                <Loader2
                  className="w-3.5 h-3.5 text-[#C5A27E] animate-spin shrink-0"
                  aria-hidden="true"
                />
                <span>Opening Treatwell in a new tab...</span>
              </>
            ) : (
              <>
                <ExternalLink
                  className="w-3.5 h-3.5 text-[#C5A27E] shrink-0"
                  aria-hidden="true"
                />
                <span>Treatwell Online Booking</span>
              </>
            )}
          </div>
          <p className="text-[13px] leading-relaxed text-[#5A4A42]">
            If the booking page does not load,{' '}
            <a
              href={activeUrl}
              target="_blank"
              rel="noopener"
              referrerPolicy="strict-origin-when-cross-origin"
              className="font-medium text-[#382D28] underline underline-offset-4 hover:text-[#B28E68] transition-colors"
            >
              click here to book directly on Treatwell.
            </a>
          </p>
        </div>

        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss booking notice"
          className="w-7 h-7 rounded-full border border-[#E8D5CA] flex items-center justify-center text-[#5A4A42] hover:bg-[#F8F3EE] hover:text-[#382D28] transition-colors shrink-0 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" strokeWidth={1.7} />
        </button>
      </div>
    </div>
  );
}
