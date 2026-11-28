import React, { useMemo, useState } from 'react';
import { Expand, Film, Image as ImageIcon } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import type { GalleryCategory } from '../types/site';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { LuxuryImage } from '../components/LuxuryImage';
import { TreatwellBookLink } from '../components/TreatwellBookLink';
import { VideoGallerySection } from '../components/VideoGallerySection';
import { CLIENT_GALLERY_VIDEOS } from '../data/initialData';
import {
  GALLERY_FILTER_CATEGORIES,
  filterGalleryByCategory,
  getActiveTreatwellBookingUrl,
  getUniqueGalleryVideos,
} from '../utils/siteLogic';

export function GalleryPage() {
  const { gallery, websiteContent, businessConfig } = useSite();
  const treatwellBookingUrl = getActiveTreatwellBookingUrl(businessConfig);
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(
    () => filterGalleryByCategory(gallery, selectedCategory, true),
    [gallery, selectedCategory]
  );

  const totalVisiblePhotos = useMemo(
    () => gallery.filter((item) => item.visible).length,
    [gallery]
  );

  const uniqueVideos = useMemo(
    () => getUniqueGalleryVideos(CLIENT_GALLERY_VIDEOS),
    []
  );

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#F8F3EE]">
      <section className="bg-[#F2E8DF] border-b border-[#E8D5CA]">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 py-14 sm:py-20 text-center">
          <p className="text-[11px] sm:text-[12px] tracking-[0.22em] uppercase text-[#A58A78] font-medium">
            Portfolio &amp; Client Results
          </p>
          <h1 className="mt-3 font-serif text-[42px] sm:text-[54px] leading-[1.08] text-[#382D28]">
            {websiteContent.galleryHeading}
          </h1>
          <div className="w-12 h-[1px] bg-[#C5A27E] mx-auto my-5" aria-hidden="true" />
          <p className="text-[15px] leading-relaxed text-[#5A4A42] max-w-2xl mx-auto">
            Explore genuine Beauty By Richaa treatment transformations across
            facial treatments, skin rejuvenation, eyelash lifts, brow artistry
            and our tranquil Croxley Green studio. Browse our curated Photo
            Gallery and studio Video Gallery below.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('photo-gallery')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium text-[#382D28] bg-[#FFFFFF] border border-[#E8D5CA] hover:border-[#C5A27E] rounded-[4px] transition-colors cursor-pointer"
            >
              <ImageIcon className="w-4 h-4 text-[#C5A27E]" strokeWidth={1.7} />
              Photo Gallery ({totalVisiblePhotos})
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('video-gallery')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium text-[#F8F3EE] bg-[#382D28] hover:bg-[#4A3B35] border border-[#382D28] rounded-[4px] transition-colors cursor-pointer"
            >
              <Film className="w-4 h-4 text-[#C5A27E]" strokeWidth={1.7} />
              Video Gallery ({uniqueVideos.length})
            </button>
          </div>
        </div>
      </section>

      <section
        id="photo-gallery"
        aria-labelledby="photo-gallery-heading"
        data-testid="photo-gallery-section"
        className="max-w-[1280px] mx-auto px-6 sm:px-10 py-14 sm:py-20 scroll-mt-24"
      >
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-[11px] sm:text-[12px] tracking-[0.22em] uppercase text-[#A58A78] font-medium">
            Curated Treatment Photography
          </p>
          <h2
            id="photo-gallery-heading"
            className="mt-2 font-serif text-[34px] sm:text-[42px] leading-[1.12] text-[#382D28]"
          >
            Photo Gallery
          </h2>
          <div className="w-12 h-[1px] bg-[#C5A27E] mx-auto my-4" aria-hidden="true" />
          <p className="text-[14px] leading-relaxed text-[#5A4A42]">
            Click any photograph to inspect the complete full-resolution result
            in our lightbox viewer.
          </p>
        </div>

        <div
          className="flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filter gallery by category"
        >
          {GALLERY_FILTER_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 text-[13px] rounded-[4px] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#382D28] text-[#F8F3EE] border-[#382D28]'
                    : 'bg-[#FFFFFF] text-[#5A4A42] border-[#E8D5CA] hover:border-[#C5A27E]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Inspect ${item.title} in lightbox`}
              data-testid={`gallery-card-${item.id}`}
              className="group flex flex-col bg-[#FFFFFF] border border-[#E8D5CA] rounded-[12px] overflow-hidden text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A27E] hover:shadow-[0_16px_36px_rgba(56,45,40,0.09)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A27E]"
            >
              <div className="relative h-[320px] sm:h-[340px] w-full bg-[#F2E8DF]/75 p-3 flex items-center justify-center border-b border-[#E8D5CA]/60">
                {item.itemType === 'before_after' && item.beforeImage ? (
                  <div className="grid grid-cols-2 gap-1.5 w-full h-full">
                    <div className="relative flex items-center justify-center bg-[#F8F3EE] rounded-[8px] p-1">
                      <LuxuryImage
                        src={item.beforeImage}
                        alt={`Before — ${item.title}`}
                        containerClassName="w-full h-full flex items-center justify-center bg-transparent"
                        className="max-w-full max-h-full w-auto h-auto object-contain object-center rounded-[6px]"
                        noOverflowHidden
                      />
                      <span className="absolute bottom-2 left-2 bg-[#382D28]/80 text-white text-[10px] tracking-[0.14em] uppercase px-2 py-0.5 rounded-[2px]">
                        Before
                      </span>
                    </div>
                    <div className="relative flex items-center justify-center bg-[#F8F3EE] rounded-[8px] p-1">
                      <LuxuryImage
                        src={item.image}
                        alt={`After — ${item.title}`}
                        containerClassName="w-full h-full flex items-center justify-center bg-transparent"
                        className="max-w-full max-h-full w-auto h-auto object-contain object-center rounded-[6px]"
                        noOverflowHidden
                      />
                      <span className="absolute bottom-2 right-2 bg-[#C5A27E] text-white text-[10px] tracking-[0.14em] uppercase px-2 py-0.5 rounded-[2px]">
                        After
                      </span>
                    </div>
                  </div>
                ) : (
                  <LuxuryImage
                    src={item.image}
                    alt={item.imageAlt}
                    containerClassName="w-full h-full flex items-center justify-center bg-transparent"
                    className="max-w-full max-h-full w-auto h-auto object-contain object-center rounded-[8px] transition-transform duration-500 group-hover:scale-[1.03]"
                    noOverflowHidden
                  />
                )}
                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#FFFFFF]/90 text-[#382D28] border border-[#E8D5CA]/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-xs">
                  <Expand className="w-4 h-4" strokeWidth={1.6} />
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#A58A78]">
                  {item.category}
                  {item.itemType === 'before_after' ? ' · Before & After' : ''}
                  {item.isPlaceholder ? ' · Editorial Preview' : ''}
                </p>
                <h3 className="mt-1 font-serif text-[23px] text-[#382D28] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#5A4A42]">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <VideoGallerySection videos={uniqueVideos} />

      <section className="max-w-[1280px] mx-auto px-6 sm:px-10 py-14 text-center border-t border-[#E8D5CA]/70">
        <TreatwellBookLink
          bookingUrl={treatwellBookingUrl}
          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-[14px] font-medium text-white bg-[#C5A27E] hover:bg-[#B28E68] rounded-[4px] transition-all duration-300 shadow-[0_6px_18px_rgba(197,162,126,0.22)] hover:shadow-[0_10px_24px_rgba(178,142,104,0.3)] hover:-translate-y-0.5 cursor-pointer"
        >
          Book Your Next Treatment
        </TreatwellBookLink>
      </section>

      <GalleryLightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
