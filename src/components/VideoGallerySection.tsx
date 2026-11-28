import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import type { GalleryVideoItem } from '../types/site';
import { getUniqueGalleryVideos } from '../utils/siteLogic';

interface VideoGallerySectionProps {
  videos: GalleryVideoItem[];
}

function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '';
  const mins = Math.floor(seconds / 60);
  const secs = Math.round(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

interface GalleryVideoCardProps {
  video: GalleryVideoItem;
  isActive: boolean;
  onActivate: (id: string) => void;
}

function GalleryVideoCard({
  video,
  isActive,
  onActivate,
}: GalleryVideoCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [durationLabel, setDurationLabel] = useState<string>('');
  const [isHoverPreviewing, setIsHoverPreviewing] = useState(false);

  // When another video becomes active, pause and re-mute this one cleanly
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (!isActive) {
      el.pause();
      el.muted = true;
      setIsHoverPreviewing(false);
    }
  }, [isActive]);

  const handlePlayClick = () => {
    const el = videoRef.current;
    onActivate(video.id);
    if (!el) return;
    setIsHoverPreviewing(false);
    el.muted = false;
    el.volume = 1;
    if (el.currentTime < 0.25 || el.ended) {
      el.currentTime = 0;
    }
    void el.play().catch(() => {
      // Fallback for strict autoplay policies: keep controls visible so user can tap Play directly
      el.muted = true;
      void el.play().catch(() => undefined);
    });
  };

  const handleMouseEnter = () => {
    if (isActive) return;
    const el = videoRef.current;
    if (!el) return;
    // Muted hover preview only — never autoplay with sound
    el.muted = true;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setIsHoverPreviewing(true);
        })
        .catch(() => {
          setIsHoverPreviewing(false);
        });
    }
  };

  const handleMouseLeave = () => {
    if (isActive) return;
    const el = videoRef.current;
    if (!el) return;
    el.pause();
    el.muted = true;
    setIsHoverPreviewing(false);
  };

  return (
    <article
      data-testid={`video-gallery-card-${video.id}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group flex flex-col bg-[#FFFFFF] border border-[#E8D5CA] rounded-[12px] overflow-hidden text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A27E] hover:shadow-[0_16px_36px_rgba(56,45,40,0.09)]"
    >
      <div className="relative h-[360px] sm:h-[400px] w-full bg-[#F2E8DF]/75 p-3 flex items-center justify-center border-b border-[#E8D5CA]/60">
        <video
          ref={videoRef}
          src={`${video.videoUrl}#t=0.1`}
          preload="metadata"
          playsInline
          controls={isActive}
          muted={!isActive}
          loop={!isActive}
          aria-label={video.title}
          onLoadedMetadata={(e) => {
            const dur = e.currentTarget.duration;
            if (Number.isFinite(dur) && dur > 0) {
              setDurationLabel(formatDuration(dur));
            }
          }}
          className="w-full h-full object-contain object-center rounded-[8px] transition-transform duration-500"
        />

        {!isActive && (
          <button
            type="button"
            onClick={handlePlayClick}
            aria-label={video.ariaLabel}
            data-testid={`video-play-btn-${video.id}`}
            className="absolute inset-0 flex flex-col items-center justify-center bg-transparent transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A27E]"
          >
            <span className="w-14 h-14 rounded-full bg-[#382D28]/85 group-hover:bg-[#C5A27E] text-[#F8F3EE] border-2 border-[#F8F3EE]/90 flex items-center justify-center shadow-[0_10px_28px_rgba(56,45,40,0.32)] transition-all duration-300 group-hover:scale-105">
              <Play className="w-6 h-6 ml-0.5 fill-current" strokeWidth={1.6} />
            </span>
            <span className="mt-3 px-3 py-1 rounded-[4px] bg-[#382D28]/82 text-[#F8F3EE] text-[11px] tracking-[0.16em] uppercase font-medium shadow-xs">
              {isHoverPreviewing ? 'Click for Controls & Sound' : 'Play Video'}
            </span>

            {durationLabel && (
              <span className="absolute bottom-3.5 right-3.5 px-2 py-0.5 rounded-[4px] bg-[#382D28]/80 text-[#F8F3EE] text-[11px] font-medium tracking-wide">
                {durationLabel}
              </span>
            )}
          </button>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <p className="text-[11px] tracking-[0.16em] uppercase text-[#A58A78]">
          {video.category}
          {video.isBeforeAfter ? ' · Before & After' : ''}
        </p>
        <h3 className="mt-1 font-serif text-[23px] text-[#382D28] leading-snug">
          {video.title}
        </h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-[#5A4A42]">
          {video.caption}
        </p>
      </div>
    </article>
  );
}

export function VideoGallerySection({ videos }: VideoGallerySectionProps) {
  const uniqueVideos = useMemo(() => getUniqueGalleryVideos(videos), [videos]);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  if (uniqueVideos.length === 0) {
    return null;
  }

  return (
    <section
      id="video-gallery"
      aria-labelledby="video-gallery-heading"
      data-testid="video-gallery-section"
      className="border-t border-[#E8D5CA] bg-[#F2E8DF]/45 scroll-mt-24"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 py-14 sm:py-20">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] sm:text-[12px] tracking-[0.22em] uppercase text-[#A58A78] font-medium">
            In-Studio Transformations
          </p>
          <h2
            id="video-gallery-heading"
            className="mt-2 font-serif text-[34px] sm:text-[42px] leading-[1.12] text-[#382D28]"
          >
            Video Gallery
          </h2>
          <div
            className="w-12 h-[1px] bg-[#C5A27E] mx-auto my-4"
            aria-hidden="true"
          />
          <p className="text-[15px] leading-relaxed text-[#5A4A42]">
            Watch genuine Beauty By Richaa treatment reels and studio reveals at
            full original quality. Select any clip to play with full playback,
            volume and fullscreen controls.
          </p>
        </div>

        <div
          data-testid="video-gallery-grid"
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {uniqueVideos.map((video) => (
            <GalleryVideoCard
              key={video.id}
              video={video}
              isActive={activeVideoId === video.id}
              onActivate={(id) => setActiveVideoId(id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
