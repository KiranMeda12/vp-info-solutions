"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  Calendar,
  MapPin,
  Clock,
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ClipboardCheck,
  ExternalLink,
} from "lucide-react";

export interface EventPhoto {
  id: string;
  src: string;
  caption: string;
  alt: string;
}

export interface CorporateEvent {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  registrationUrl?: string;
  venueUrl?: string;
  photos: EventPhoto[];
}

// Add more events and event photos here anytime
export const EVENTS_DATA: CorporateEvent[] = [
  {
    id: "tax-awareness-2026",
    title: "TAX AWARENESS - 2026",
    subtitle:
      "Startup & Tax Awareness Workshop & Foreign Assets of Small Taxpayers Disclosure Scheme - 2026",
    badge: "Flagship Workshop • Bengaluru",
    date: "Thursday, December 17, 2026",
    time: "10:00 AM – 5:00 PM",
    venue: "Tally Hall, FKCCI, Kempegowda Road, Bengaluru",
    description:
      "A one-day free awareness workshop conducted with Income Tax & Commercial Taxes Officials and Finance Experts covering GST Laws, Income Tax Act, Accounting Procedures, Software Updates, and the Foreign Assets of Small Taxpayers Disclosure Scheme - 2026 for CAs, Entrepreneurs, Auditors, Tax Consultants, Accountants & Job Aspirants.",
    registrationUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSdU5oho1W6P6hjJshvft6TD0vWUA8mJ-6nk-AeXauh9TKzd-Q/viewform",
    venueUrl:
      "https://www.google.com/search?q=FKCCI+Building,+Kempegowda+Rd,+Anchepet,+Chickpet,+Bengaluru,+Karnataka+560009&shem=epsd1,esd2e,rimspwouoe,sdpie&shndl=40&source=sh/x/loc/geo/m1/1&kgs=abe0e44855cb76c6&utm_source=epsd1,esd2e,rimspwouoe,sdpie,sh/x/loc/geo/m1/1",
    photos: [
      {
        id: "tax-awareness-2026-poster-1",
        src: "/workshop-invitation.jpg",
        caption: "Startup & Tax Awareness Workshop — Official Invitation",
        alt: "TAX AWARENESS - 2026 Startup & Tax Awareness Workshop Invitation",
      },
      {
        id: "tax-awareness-2026-lamp-lighting",
        src: "/events/tax-awareness-2026/lamp-lighting.jpg",
        caption: "Inaugural Lamp Lighting Ceremony",
        alt: "Inaugural lamp lighting ceremony at TAX AWARENESS - 2026",
      },
      {
        id: "tax-awareness-2026-audience",
        src: "/events/tax-awareness-2026/audience-tally-hall.jpg",
        caption: "Participants & Attendees at Tally Hall, FKCCI",
        alt: "Workshop participants seated at Tally Hall, FKCCI Bengaluru",
      },
      {
        id: "tax-awareness-2026-speakers",
        src: "/events/tax-awareness-2026/speakers-group.jpg",
        caption: "Dignitaries & Speakers Group Photo",
        alt: "Dignitaries and speakers at TAX AWARENESS - 2026",
      },
      {
        id: "tax-awareness-2026-felicitation",
        src: "/events/tax-awareness-2026/felicitation.jpg",
        caption: "Felicitation & Memento Presentation",
        alt: "Felicitation and memento presentation at TAX AWARENESS - 2026",
      },
      {
        id: "tax-awareness-2026-irs-guests",
        src: "/events/tax-awareness-2026/irs-officers-guests.jpg",
        caption: "With IRS Officers & Distinguished Guests",
        alt: "H.R. Prabhakar and Vinoda Prabhakar with IRS officers and guests at TAX AWARENESS - 2026",
      },
    ],
  },
];

export function EventsGallery() {
  const [selectedEventId, setSelectedEventId] = useState<string>("all");
  const [lightboxState, setLightboxState] = useState<{
    photos: EventPhoto[];
    index: number;
    eventTitle: string;
  } | null>(null);

  const closeModal = useCallback(() => setLightboxState(null), []);

  const showPrev = useCallback(() => {
    setLightboxState((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        index: (prev.index - 1 + prev.photos.length) % prev.photos.length,
      };
    });
  }, []);

  const showNext = useCallback(() => {
    setLightboxState((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        index: (prev.index + 1) % prev.photos.length,
      };
    });
  }, []);

  useEffect(() => {
    if (!lightboxState) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxState, closeModal, showPrev, showNext]);

  const visibleEvents =
    selectedEventId === "all"
      ? EVENTS_DATA
      : EVENTS_DATA.filter((ev) => ev.id === selectedEventId);

  const activePhoto =
    lightboxState !== null ? lightboxState.photos[lightboxState.index] : null;

  return (
    <div className="space-y-8">
      {/* Event Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2.5 bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-3 sm:p-4 shadow-sm">
        <button
          type="button"
          onClick={() => setSelectedEventId("all")}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition cursor-pointer ${
            selectedEventId === "all"
              ? "bg-[#0d766e] text-white shadow-sm"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          All Events ({EVENTS_DATA.length})
        </button>
        {EVENTS_DATA.map((ev) => (
          <button
            key={ev.id}
            type="button"
            onClick={() => setSelectedEventId(ev.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition cursor-pointer ${
              selectedEventId === ev.id
                ? "bg-[#0d766e] text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {ev.title}
          </button>
        ))}
      </div>

      {/* Events List */}
      <div className="space-y-10">
        {visibleEvents.map((event) => (
          <section
            key={event.id}
            id={event.id}
            className="bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-5 sm:p-8 lg:p-10 shadow-sm space-y-6"
          >
            {/* Event Header */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 pb-6 border-b border-slate-200">
              <div className="space-y-3 max-w-3xl">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 font-heading uppercase tracking-tight">
                  {event.title}
                </h2>
                <p className="text-sm sm:text-base font-bold text-[#0d766e]">
                  {event.subtitle}
                </p>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {event.description}
                </p>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs sm:text-sm font-semibold text-slate-700">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#0d766e] shrink-0" />
                    {event.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#0d766e] shrink-0" />
                    {event.time}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#d4af37] shrink-0" />
                    {event.venue}
                  </span>
                </div>
              </div>

              {/* Event Quick Action Buttons */}
              {(event.registrationUrl || event.venueUrl) && (
                <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
                  {event.registrationUrl && (
                    <a
                      href={event.registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-xs sm:text-sm font-black uppercase tracking-wider px-5 py-3 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                      <ClipboardCheck className="w-4 h-4 shrink-0" />
                      <span>Register Now</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  )}
                  {event.venueUrl && (
                    <a
                      href={event.venueUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#0d766e] hover:bg-[#0f8a80] text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-5 py-3 rounded-xl shadow-sm hover:shadow-md transition-all"
                    >
                      <MapPin className="w-4 h-4 shrink-0 text-[#2DD4BF]" />
                      <span>Venue Location</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Event Photos Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 border-l-4 border-[#0d766e] pl-3">
                  <Camera className="w-4 h-4 text-[#0d766e]" />
                  <h3 className="text-base sm:text-lg font-black text-navy-950 font-heading uppercase tracking-tight">
                    Event Photos ({event.photos.length})
                  </h3>
                </div>
                <span className="text-xs text-slate-500 font-medium">
                  Click any photo to enlarge
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {event.photos.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() =>
                      setLightboxState({
                        photos: event.photos,
                        index: idx,
                        eventTitle: event.title,
                      })
                    }
                    className="text-left group bg-slate-50/90 border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:border-[#0d766e] hover:shadow-md transition-all flex flex-col cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0d766e]"
                  >
                    <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-200">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-3">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-navy-950 text-[11px] font-bold shadow-sm">
                          <Maximize2 className="w-3 h-3 text-[#0d766e]" />
                          View
                        </span>
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex items-center">
                      <p className="text-sm font-bold text-navy-950 leading-snug">
                        {photo.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxState !== null && (
        <div
          className="fixed inset-0 z-[110] bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
        >
          <div
            className="relative w-full max-w-4xl bg-[#0C1E2A] border border-slate-700 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close photo"
              className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/65 hover:bg-black/90 text-white border border-white/20 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full h-[60vh] sm:h-[70vh] bg-black">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />

              {lightboxState.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/65 hover:bg-black/90 text-white border border-white/20 transition cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/65 hover:bg-black/90 text-white border border-white/20 transition cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#0C1E2A] border-t border-slate-800">
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-[#2DD4BF] block">
                  {lightboxState.eventTitle}
                </span>
                <h4 className="text-base sm:text-lg font-black text-white font-heading">
                  {activePhoto.caption}
                </h4>
              </div>
              <span className="text-xs font-bold text-slate-400">
                {lightboxState.index + 1} / {lightboxState.photos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
