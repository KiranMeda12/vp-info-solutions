"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import {
  X,
  ClipboardCheck,
  MapPin,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const DEFAULT_REGISTRATION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdU5oho1W6P6hjJshvft6TD0vWUA8mJ-6nk-AeXauh9TKzd-Q/viewform";

const DEFAULT_VENUE_LOCATION_URL =
  "https://www.google.com/search?q=FKCCI+Building,+Kempegowda+Rd,+Anchepet,+Chickpet,+Bengaluru,+Karnataka+560009&shem=epsd1,esd2e,rimspwouoe,sdpie&shndl=40&source=sh/x/loc/geo/m1/1&kgs=abe0e44855cb76c6&utm_source=epsd1,esd2e,rimspwouoe,sdpie,sh/x/loc/geo/m1/1";

export interface WorkshopSlide {
  id: string;
  src: string;
  alt: string;
  registrationUrl?: string;
  venueUrl?: string;
}

// Add more invitation posters here in the future
const WORKSHOP_SLIDES: WorkshopSlide[] = [
  {
    id: "startup-tax-workshop",
    src: "/workshop-invitation.jpg",
    alt: "VP Info Solutions Pvt. Ltd. — Startup & Tax Awareness Workshop Invitation (December 17, 2026 at Tally Hall, FKCCI, Bengaluru)",
  },
  {
    id: "foreign-assets-disclosure-2026",
    src: "/workshop-foreign-assets.jpg",
    alt: "VP Info Solutions Pvt. Ltd. — Foreign Assets of Small Taxpayers Disclosure Scheme - 2026 Workshop with Soumya V, IRS & Stalin, IRS (December 17, 2026 at Tally Hall, FKCCI, Bengaluru)",
  },
];

export function WorkshopPopup() {
  const [isOpen, setIsOpen] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const totalSlides = WORKSHOP_SLIDES.length;

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, showPrev, showNext]);

  // Auto-slide every 5.5s when multiple slides exist and user isn't hovering/interacting
  useEffect(() => {
    if (!isOpen || isPaused || totalSlides <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, 5500);
    return () => clearInterval(timer);
  }, [isOpen, isPaused, totalSlides]);

  if (!isOpen) return null;

  const currentSlide = WORKSHOP_SLIDES[activeIndex];
  const registrationUrl = currentSlide.registrationUrl || DEFAULT_REGISTRATION_URL;
  const venueUrl = currentSlide.venueUrl || DEFAULT_VENUE_LOCATION_URL;

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) showNext();
        else showPrev();
      }
      touchStartX.current = null;
    }
    setIsPaused(false);
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={() => setIsOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Workshop Invitations"
    >
      <div
        className="relative w-full max-w-md sm:max-w-lg bg-[#0C1E2A] border border-[#EAB308]/50 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[94vh]"
        onClick={(e) => e.stopPropagation()}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close invitation popup"
          className="absolute top-2.5 right-2.5 z-30 p-2 rounded-full bg-black/75 hover:bg-black text-white border border-white/30 shadow-lg transition cursor-pointer"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Slide Counter Badge */}
        {totalSlides > 1 && (
          <div className="absolute top-3 left-3 z-30 px-2.5 py-1 rounded-full bg-black/70 text-white text-[11px] font-bold border border-white/20 shadow">
            {activeIndex + 1} / {totalSlides}
          </div>
        )}

        {/* Poster Slider */}
        <div
          className="relative overflow-hidden flex-1 bg-[#061224] flex items-center justify-center"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex w-full transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {WORKSHOP_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                className="w-full shrink-0 flex items-center justify-center"
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  width={768}
                  height={1024}
                  className="w-full h-auto max-h-[64vh] sm:max-h-[70vh] object-contain"
                  priority={idx === 0}
                />
              </div>
            ))}
          </div>

          {/* Prev / Next Arrows */}
          {totalSlides > 1 && (
            <>
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous invitation"
                className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-1.5 sm:p-2 rounded-full bg-black/65 hover:bg-black/90 text-white border border-white/25 shadow-lg transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next invitation"
                className="absolute right-2 top-1/2 -translate-y-1/2 z-20 p-1.5 sm:p-2 rounded-full bg-black/65 hover:bg-black/90 text-white border border-white/25 shadow-lg transition cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </>
          )}
        </div>

        {/* Dots Indicator */}
        {totalSlides > 1 && (
          <div className="flex items-center justify-center gap-2 py-2 bg-[#081621] border-t border-slate-800/80 shrink-0">
            {WORKSHOP_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View invitation ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? "w-6 bg-[#EAB308]"
                    : "w-2 bg-slate-500 hover:bg-slate-300"
                }`}
              />
            ))}
          </div>
        )}

        {/* Action Links Below Poster (Responsive for Mobile & Desktop) */}
        <div className="p-3 sm:p-4 bg-[#0C1E2A] border-t border-slate-700/80 shrink-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
            <a
              href={registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-xs sm:text-sm font-black uppercase tracking-wide px-4 py-3 rounded-xl shadow-md hover:shadow-lg transition-all"
            >
              <ClipboardCheck className="w-4 h-4 shrink-0" />
              <span>Register Now</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" />
            </a>

            <a
              href={venueUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0d766e] hover:bg-[#0f8a80] text-white text-xs sm:text-sm font-bold uppercase tracking-wide px-4 py-3 rounded-xl border border-[#2DD4BF]/40 shadow-md hover:shadow-lg transition-all"
            >
              <MapPin className="w-4 h-4 shrink-0 text-[#2DD4BF]" />
              <span>Venue Location</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
