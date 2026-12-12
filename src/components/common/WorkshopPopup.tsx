"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { X, ClipboardCheck, MapPin, ExternalLink } from "lucide-react";

const REGISTRATION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdU5oho1W6P6hjJshvft6TD0vWUA8mJ-6nk-AeXauh9TKzd-Q/viewform";

const VENUE_LOCATION_URL =
  "https://www.google.com/search?q=FKCCI+Building,+Kempegowda+Rd,+Anchepet,+Chickpet,+Bengaluru,+Karnataka+560009&shem=epsd1,esd2e,rimspwouoe,sdpie&shndl=40&source=sh/x/loc/geo/m1/1&kgs=abe0e44855cb76c6&utm_source=epsd1,esd2e,rimspwouoe,sdpie,sh/x/loc/geo/m1/1";

export function WorkshopPopup() {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={() => setIsOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Startup & Tax Awareness Workshop Invitation"
    >
      <div
        className="relative w-full max-w-md sm:max-w-lg bg-[#0C1E2A] border border-[#EAB308]/50 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[94vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close invitation popup"
          className="absolute top-2.5 right-2.5 z-20 p-2 rounded-full bg-black/75 hover:bg-black text-white border border-white/30 shadow-lg transition cursor-pointer"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Poster Image */}
        <div className="overflow-y-auto flex-1 bg-[#061224] flex items-center justify-center">
          <Image
            src="/workshop-invitation.jpg"
            alt="VP Info Solutions Pvt. Ltd. — Startup & Tax Awareness Workshop Invitation (December 17, 2026 at Tally Hall, FKCCI, Bengaluru)"
            width={768}
            height={1024}
            className="w-full h-auto max-h-[68vh] sm:max-h-[72vh] object-contain"
            priority
          />
        </div>

        {/* Action Links Below Poster (Responsive for Mobile & Desktop) */}
        <div className="p-3 sm:p-4 bg-[#0C1E2A] border-t border-slate-700/80 shrink-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
            <a
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-xs sm:text-sm font-black uppercase tracking-wide px-4 py-3 rounded-xl shadow-md hover:shadow-lg transition-all"
            >
              <ClipboardCheck className="w-4 h-4 shrink-0" />
              <span>Register Now</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" />
            </a>

            <a
              href={VENUE_LOCATION_URL}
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
