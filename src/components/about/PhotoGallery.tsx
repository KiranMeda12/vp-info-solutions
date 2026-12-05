"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Camera, X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  role: string;
  alt: string;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "d-roopa-ips",
    src: "/gallery/d-roopa-ips.jpg",
    title: "D. Roopa Divakar Moudgil, IPS",
    role: "IPS Officer",
    alt: "H.R. Prabhakar interviewing IPS Officer D. Roopa Divakar Moudgil",
  },
  {
    id: "business-leader",
    src: "/gallery/business-leader.jpg",
    title: "Successful Business Leader",
    role: "Entrepreneur & Business Leader",
    alt: "H.R. Prabhakar interviewing a successful business leader for DD News",
  },
  {
    id: "br-shetty-dubai",
    src: "/gallery/br-shetty-dubai.jpg",
    title: "Dr. B. R. Shetty",
    role: "Businessman, Dubai",
    alt: "H.R. Prabhakar with Dr. B. R. Shetty, Businessman from Dubai",
  },
  {
    id: "nitesh-patil-ias",
    src: "/gallery/nitesh-patil-ias.jpg",
    title: "Nitesh Patil, IAS",
    role: "IAS Officer",
    alt: "With IAS Officer Nitesh Patil at his office",
  },
  {
    id: "br-balakrishnan-irs",
    src: "/gallery/br-balakrishnan-irs.jpg",
    title: "B. R. Balakrishnan, IRS",
    role: "IRS Officer • Income Tax Department",
    alt: "H.R. Prabhakar with IRS Officer B. R. Balakrishnan at the Income Tax Department",
  },
  {
    id: "chief-guest",
    src: "/gallery/chief-guest.jpg",
    title: "Chief Guest",
    role: "Sri H.R. Prabhakar • Public Event",
    alt: "Sri H.R. Prabhakar seated on stage as Chief Guest",
  },
  {
    id: "irs-officers-felicitation",
    src: "/gallery/irs-officers-felicitation.jpg",
    title: "With IRS Officers",
    role: "Income Tax Department Felicitation",
    alt: "H.R. Prabhakar with IRS officers on stage during felicitation",
  },
  {
    id: "income-tax-outreach-speaker",
    src: "/gallery/income-tax-outreach-speaker.jpg",
    title: "Key Speaker — Income Tax Outreach Program",
    role: "Dept. of Income Tax & NIMHANS",
    alt: "H.R. Prabhakar delivering keynote address at Income Tax Department Public Awareness Programme",
  },
  {
    id: "british-parliament-london",
    src: "/gallery/british-parliament-london.jpg",
    title: "At British Parliament, London",
    role: "International Delegation • UK",
    alt: "H.R. Prabhakar and Vinoda Prabhakar at the British Parliament in London",
  },
  {
    id: "dd-channel",
    src: "/gallery/dd-channel.jpg",
    title: "Doordarshan (DD) Channel",
    role: "National Television Appearance",
    alt: "H.R. Prabhakar at Doordarshan (DD) Channel studio",
  },
  {
    id: "zee-news-resource-person",
    src: "/gallery/zee-news-resource-person.jpg",
    title: "At Zee News as Resource Person",
    role: "Zee Kannada News • Resource Person",
    alt: "H.R. Prabhakar at Zee Kannada News as Resource Person",
  },
  {
    id: "irs-officers-dd-kendra",
    src: "/gallery/irs-officers-dd-kendra.jpg",
    title: "With IRS Officers",
    role: "Doordarshan Kendra, Bengaluru",
    alt: "H.R. Prabhakar with IRS Officers at Doordarshan Kendra, Bengaluru",
  },
  {
    id: "irs-officers-group",
    src: "/gallery/irs-officers-group.jpg",
    title: "With IRS Officers",
    role: "Income Tax Department Event",
    alt: "H.R. Prabhakar and Vinoda Prabhakar with IRS Officers",
  },
  {
    id: "commissioner-income-tax",
    src: "/gallery/commissioner-income-tax.jpg",
    title: "With Commissioner of Income Tax",
    role: "Income Tax Department",
    alt: "Advocate Vinoda Prabhakar with the Commissioner of Income Tax",
  },
  {
    id: "income-tax-dept-shoot",
    src: "/gallery/income-tax-dept-shoot.jpg",
    title: "Shoot Time at Income Tax Dept.",
    role: "Media Interview • Income Tax Department",
    alt: "Shoot time and interview at the Income Tax Department",
  },
];

export function PhotoGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeModal = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, closeModal, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  return (
    <div
      id="photo-gallery"
      className="bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-6 sm:p-9 shadow-sm"
    >
      <div className="border-l-4 border-[#0d766e] pl-4 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="text-[11px] font-black text-[#0d766e] uppercase tracking-wider flex items-center gap-1.5">
            <Camera className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Distinguished Interactions &amp; Moments</span>
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-navy-950 font-heading uppercase tracking-tight">
            Photo Gallery
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 font-medium">
          Click any photo to view full size
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {GALLERY_PHOTOS.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(index)}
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
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-3">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 text-navy-950 text-[11px] font-bold shadow-sm">
                  <Maximize2 className="w-3 h-3 text-[#0d766e]" />
                  View
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-2">
              <span className="inline-block w-fit px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-[#0d766e] text-[11px] font-black uppercase tracking-wider">
                {photo.role}
              </span>
              <h3 className="text-base sm:text-lg font-black text-navy-950 font-heading leading-snug">
                {photo.title}
              </h3>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <div
            className="relative w-full max-w-4xl bg-[#0C1E2A] border border-slate-700 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close photo"
              className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full h-[58vh] sm:h-[68vh] bg-black">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/20 transition cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/20 transition cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#0C1E2A] border-t border-slate-800">
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-[#2DD4BF] block">
                  {activePhoto.role}
                </span>
                <h4 className="text-base sm:text-lg font-black text-white font-heading">
                  {activePhoto.title}
                </h4>
              </div>
              <span className="text-xs font-bold text-slate-400">
                {activeIndex + 1} / {GALLERY_PHOTOS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
