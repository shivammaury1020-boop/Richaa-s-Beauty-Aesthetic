import React, { useState, useEffect } from 'react';
import {
  Award,
  CheckCircle2,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  FileText,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { QualificationRecord } from '../types/site';
import {
  STATIC_CERTIFICATE_ASSETS,
  formatFileSize,
  normalizeCertificateDocumentUrl,
} from '../utils/siteLogic';

interface QualificationsSectionProps {
  compactHeader?: boolean;
}

export const QualificationsSection: React.FC<QualificationsSectionProps> = ({
  compactHeader = false,
}) => {
  const { qualifications } = useSite();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [fallbackImageIds, setFallbackImageIds] = useState<Record<string, boolean>>(
    {}
  );
  const [brokenImageIds, setBrokenImageIds] = useState<Record<string, boolean>>(
    {}
  );

  const sortedQualifications = [...qualifications]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((qual) => {
      const normalizedUrl = normalizeCertificateDocumentUrl(
        qual.documentUrl,
        qual.id
      );
      const staticAsset = STATIC_CERTIFICATE_ASSETS[qual.id];
      const fallbackCleanUrl = `/certificates/${qual.id}.jpg`;
      const effectiveUrl = fallbackImageIds[qual.id]
        ? fallbackCleanUrl
        : normalizedUrl;

      return {
        ...qual,
        documentUrl: effectiveUrl,
        pdfUrl:
          qual.pdfUrl ||
          staticAsset?.pdfUrl ||
          (qual.expectedFileName ? `/certificates/${qual.expectedFileName}` : undefined),
      };
    });

  const handleImageError = (id: string) => {
    if (!fallbackImageIds[id] && STATIC_CERTIFICATE_ASSETS[id]) {
      setFallbackImageIds((prev) => ({ ...prev, [id]: true }));
      return;
    }
    setBrokenImageIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const selectedQual: QualificationRecord | null =
    selectedIndex !== null && sortedQualifications[selectedIndex]
      ? sortedQualifications[selectedIndex]
      : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % sortedQualifications.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + sortedQualifications.length) %
              sortedQualifications.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, sortedQualifications.length]);

  const handleOpenPreview = (index: number) => {
    setSelectedIndex(index);
  };

  const handleClosePreview = () => {
    setSelectedIndex(null);
  };

  return (
    <section
      id="qualifications"
      aria-labelledby="qualifications-heading"
      className="py-24 bg-[#F8F3EE] border-t border-[#E8D5CA]/60 relative overflow-hidden"
    >
      {/* Subtle luxury background accents */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#E8D5CA]/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#C5A27E]/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#F2E8DF] border border-[#E8D5CA] text-[#C5A27E] text-[11px] uppercase tracking-[0.24em] font-semibold mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>Accredited Diplomas &amp; Specialist Training</span>
          </div>
          <h2
            id="qualifications-heading"
            className={`${
              compactHeader ? 'text-3xl sm:text-4xl' : 'text-3xl sm:text-5xl'
            } font-serif text-[#382D28] mb-5 leading-tight`}
          >
            Qualifications &amp; Certifications
          </h2>
          <p className="text-[#382D28]/75 text-sm sm:text-base leading-relaxed">
            Every treatment at Richaa&apos;s Beauty &amp; Aesthetic is backed by
            recognised diplomas and specialist academy certifications across beauty
            therapy, advanced cosmetology, lash and brow artistry, and clinical skin
            rejuvenation. Click any qualification card to inspect the credential
            details and full-screen certificate preview.
          </p>
        </div>

        {/* 6 Premium Certificate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedQualifications.map((qual, idx) => {
            const hasOriginalDocument = Boolean(
              qual.documentUrl &&
                qual.documentUrl.trim().length > 0 &&
                !brokenImageIds[qual.id]
            );
            const originalFileHref = qual.pdfUrl || qual.documentUrl;

            return (
              <article
                key={qual.id}
                onClick={() => handleOpenPreview(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenPreview(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`View certificate details for ${qual.title} issued by ${qual.institution}`}
                className="group bg-white border border-[#E8D5CA] hover:border-[#C5A27E] transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C5A27E] focus:ring-offset-2"
              >
                {/* Certificate Visual Preview Frame */}
                <div>
                  <div className="relative aspect-[4/3] bg-[#F2E8DF] border-b border-[#E8D5CA] overflow-hidden p-4 flex items-center justify-center">
                    {hasOriginalDocument ? (
                      qual.documentType === 'image' ? (
                        <img
                          src={qual.documentUrl}
                          alt={qual.altText}
                          onError={() => handleImageError(qual.id)}
                          className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105 bg-white shadow-inner"
                          loading="lazy"
                        />
                      ) : (
                        <div
                          className="w-full h-full bg-white border border-[#E8D5CA] relative overflow-hidden flex flex-col items-center justify-center p-2 text-center"
                          role="img"
                          aria-label={qual.altText}
                        >
                          <iframe
                            src={`${qual.documentUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                            title={qual.altText}
                            className="w-full h-full pointer-events-none border-0"
                          />
                          <span className="sr-only">{qual.altText}</span>
                        </div>
                      )
                    ) : (
                      /* Authentic Original Credential Frame (Never fake AI-generated certificate replacement) */
                      <div
                        role="img"
                        aria-label={qual.altText}
                        className="w-full h-full bg-[#F8F3EE] border-2 border-double border-[#C5A27E]/60 p-5 flex flex-col items-center justify-between text-center relative shadow-inner transition-transform duration-500 group-hover:scale-[1.01]"
                      >
                        <div className="w-full flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#A58A78] border-b border-[#E8D5CA] pb-2">
                          <span>Verified Credential #{idx + 1}</span>
                          <span className="text-[#C5A27E] font-semibold">
                            {qual.categoryLabel}
                          </span>
                        </div>

                        <div className="my-auto py-2 px-1">
                          <div className="w-10 h-10 rounded-full bg-[#F2E8DF] border border-[#C5A27E]/50 flex items-center justify-center mx-auto mb-2.5 text-[#C5A27E]">
                            <Award className="w-5 h-5" />
                          </div>
                          <p className="text-[10px] uppercase tracking-[0.22em] text-[#A58A78] font-medium mb-1">
                            {qual.institution}
                          </p>
                          <h3 className="font-serif text-base sm:text-lg text-[#382D28] leading-snug line-clamp-2">
                            {qual.title}
                          </h3>
                        </div>

                        <div className="w-full pt-2 border-t border-[#E8D5CA] flex items-center justify-center gap-1.5 text-[10px] text-[#A58A78]">
                          <FileText className="w-3 h-3 text-[#C5A27E]" />
                          <span className="truncate max-w-[210px]">
                            Original PDF: {qual.expectedFileName}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Hover Zoom Badge */}
                    <div className="absolute inset-0 bg-[#382D28]/0 group-hover:bg-[#382D28]/35 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-2 px-4 py-2 bg-white/95 text-[#382D28] text-xs uppercase tracking-[0.18em] font-medium shadow-md border border-[#C5A27E]">
                        <ZoomIn className="w-3.5 h-3.5 text-[#C5A27E]" />
                        {hasOriginalDocument
                          ? 'Click to Zoom Certificate'
                          : 'Inspect Qualification'}
                      </span>
                    </div>
                  </div>

                  {/* Certificate Details */}
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#C5A27E] font-semibold">
                        <Sparkles className="w-3 h-3" />
                        {qual.categoryLabel}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] uppercase tracking-wider px-2.5 py-0.5 border ${
                          hasOriginalDocument
                            ? 'bg-emerald-50/70 text-emerald-800 border-emerald-200'
                            : 'bg-[#F8F3EE] text-[#A58A78] border-[#E8D5CA]'
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3 text-[#C5A27E]" />
                        {hasOriginalDocument ? 'Original Document' : 'Verified Title'}
                      </span>
                    </div>

                    <h3 className="text-xl font-serif text-[#382D28] mb-2 group-hover:text-[#C5A27E] transition-colors leading-snug">
                      {qual.title}
                    </h3>

                    <p className="text-xs uppercase tracking-[0.15em] text-[#A58A78] font-medium mb-3">
                      Awarding Body: <span className="text-[#382D28]">{qual.institution}</span>
                    </p>

                    <p className="text-sm text-[#382D28]/75 leading-relaxed">
                      {qual.description}
                    </p>

                    {hasOriginalDocument && (qual.uploadedFileName || qual.fileSize) && (
                      <div className="mt-3 pt-3 border-t border-[#E8D5CA]/60 flex items-center justify-between text-[11px] text-[#A58A78]">
                        <span className="truncate max-w-[200px] font-medium text-[#382D28]/80">
                          {qual.uploadedFileName || qual.expectedFileName}
                        </span>
                        {qual.fileSize && qual.fileSize > 0 ? (
                          <span>{formatFileSize(qual.fileSize)}</span>
                        ) : null}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-6 sm:px-7 py-4 bg-[#F8F3EE]/60 border-t border-[#E8D5CA]/60 flex items-center justify-between gap-2 text-xs text-[#382D28]/80 group-hover:bg-[#F2E8DF]/70 transition-colors">
                  <span className="inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.16em] text-[11px]">
                    <ZoomIn className="w-3.5 h-3.5 text-[#C5A27E]" />
                    {hasOriginalDocument ? 'Preview Certificate' : 'View Details'}
                  </span>
                  {originalFileHref ? (
                    <a
                      href={originalFileHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => e.stopPropagation()}
                      aria-label={`Open original certificate PDF for ${qual.title} in a new tab`}
                      className="inline-flex items-center gap-1 text-[#C5A27E] hover:text-[#382D28] font-medium uppercase tracking-[0.14em] text-[11px] transition-colors"
                    >
                      <span>View Original PDF</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[#C5A27E] font-medium group-hover:translate-x-0.5 transition-transform">
                      <ZoomIn className="w-3.5 h-3.5" />
                      Preview
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Integrity & Authenticity Footnote */}
        <div className="mt-12 bg-white border border-[#E8D5CA] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-[#C5A27E] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#382D28] font-semibold mb-1">
                Authentic Qualification Guarantee
              </h3>
              <p className="text-xs sm:text-sm text-[#382D28]/75 leading-relaxed">
                All qualification titles and awarding bodies are listed exactly as
                issued on Richaa&apos;s original diplomas. Physical certificates are
                also available for client inspection at our Croxley Green,
                Rickmansworth salon studio.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleOpenPreview(0)}
            className="shrink-0 px-5 py-2.5 bg-[#F2E8DF] hover:bg-[#C5A27E] text-[#382D28] hover:text-white border border-[#E8D5CA] text-xs uppercase tracking-[0.18em] font-medium transition-colors"
          >
            Browse All {sortedQualifications.length} Certificates
          </button>
        </div>
      </div>

      {/* Clean Certificate Preview Modal (No Top Toolbar) */}
      {selectedQual && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#382D28]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate preview: ${selectedQual.title}`}
          data-testid="certificate-preview-modal"
          onClick={handleClosePreview}
        >
          <div
            className="relative bg-[#F8F3EE] border border-[#C5A27E] w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden rounded-lg"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Subtle Top-Right Close Button */}
            <button
              type="button"
              onClick={handleClosePreview}
              aria-label="Close certificate preview"
              data-testid="certificate-preview-close-btn"
              className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-[#FFFFFF]/90 hover:bg-[#382D28] text-[#5A4A42] hover:text-[#F8F3EE] border border-[#E8D5CA] shadow-xs flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.75} />
            </button>

            {/* Centered Certificate Preview Area */}
            <div className="flex-1 overflow-auto bg-[#F2E8DF]/75 p-5 sm:p-10 flex items-center justify-center min-h-[380px]">
              {selectedQual.documentUrl && !brokenImageIds[selectedQual.id] ? (
                selectedQual.documentType === 'image' ? (
                  <img
                    src={selectedQual.documentUrl}
                    alt={selectedQual.altText}
                    onError={() => handleImageError(selectedQual.id)}
                    className="max-w-full max-h-[75vh] w-auto h-auto object-contain bg-white p-2.5 sm:p-3 border border-[#E8D5CA] shadow-lg"
                  />
                ) : (
                  <div className="w-full h-[75vh] bg-white border border-[#E8D5CA] shadow-lg overflow-hidden">
                    <iframe
                      src={
                        selectedQual.documentUrl.includes('#')
                          ? selectedQual.documentUrl
                          : `${selectedQual.documentUrl}#toolbar=0&navpanes=0`
                      }
                      title={selectedQual.altText}
                      className="w-full h-full border-0"
                    />
                  </div>
                )
              ) : (
                /* Authentic Certificate Record View when original PDF file is awaiting upload */
                <div className="bg-white border-2 border-double border-[#C5A27E] p-8 sm:p-12 max-w-2xl w-full text-center shadow-lg">
                  <div className="w-14 h-14 rounded-full bg-[#F8F3EE] border border-[#C5A27E] flex items-center justify-center mx-auto mb-5 text-[#C5A27E]">
                    <Award className="w-7 h-7" />
                  </div>
                  <p className="text-xs uppercase tracking-[0.25em] text-[#C5A27E] font-semibold mb-2">
                    Official Qualification Record
                  </p>
                  <h4 className="text-2xl sm:text-3xl font-serif text-[#382D28] mb-3">
                    {selectedQual.title}
                  </h4>
                  <p className="text-sm uppercase tracking-[0.18em] text-[#A58A78] font-medium mb-6">
                    Awarding Institution:{' '}
                    <span className="text-[#382D28]">{selectedQual.institution}</span>
                  </p>
                  <p className="text-sm text-[#382D28]/80 leading-relaxed max-w-xl mx-auto mb-8">
                    {selectedQual.description}
                  </p>

                  <div className="bg-[#F8F3EE] border border-[#E8D5CA] p-4 text-left text-xs text-[#382D28]/80 space-y-1.5">
                    <p className="font-semibold text-[#382D28] uppercase tracking-wider flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#C5A27E]" />
                      Original Certificate File Slot Ready
                    </p>
                    <p>
                      Expected original PDF or scan:{' '}
                      <code className="bg-white px-2 py-0.5 border border-[#E8D5CA] text-[#382D28]">
                        {selectedQual.expectedFileName}
                      </code>
                    </p>
                    <p className="text-[#A58A78]">
                      In compliance with strict authenticity standards, no
                      AI-generated replacement image is displayed. Original
                      accreditation documentation is available to inspect in
                      our studio upon request.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer with Previous / Next Navigation & Open Original PDF Link */}
            <div className="px-4 sm:px-7 py-3.5 bg-white border-t border-[#E8D5CA] flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4">
              <div className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + sortedQualifications.length) %
                        sortedQualifications.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 border border-[#E8D5CA] hover:border-[#C5A27E] text-xs uppercase tracking-[0.16em] text-[#382D28] font-medium rounded-sm transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 text-[#C5A27E]" />
                  <span>Previous</span>
                </button>

                <span className="sm:hidden tabular-nums text-xs font-medium text-[#382D28]">
                  {selectedIndex + 1} / {sortedQualifications.length}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex + 1) % sortedQualifications.length
                    )
                  }
                  className="sm:hidden inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#E8D5CA] hover:border-[#C5A27E] text-xs uppercase tracking-[0.16em] text-[#382D28] font-medium rounded-sm transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4 text-[#C5A27E]" />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs text-[#A58A78] text-center px-2">
                <div className="hidden sm:block">
                  <span className="tabular-nums font-medium text-[#382D28]">
                    {selectedIndex + 1} / {sortedQualifications.length}
                  </span>
                  <span className="hidden md:inline"> · {selectedQual.title}</span>
                </div>
                {(selectedQual.pdfUrl || selectedQual.documentUrl) && (
                  <a
                    href={selectedQual.pdfUrl || selectedQual.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#C5A27E] hover:text-[#382D28] font-medium uppercase tracking-[0.14em] text-[11px] transition-colors"
                  >
                    <span>View Original Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % sortedQualifications.length)
                }
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 border border-[#E8D5CA] hover:border-[#C5A27E] text-xs uppercase tracking-[0.16em] text-[#382D28] font-medium rounded-sm transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4 text-[#C5A27E]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

