"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  ReceiptText,
  Calculator,
  Scale,
  Users,
  Megaphone,
  ArrowRight,
} from "lucide-react";
import { COMPANY_INFO, CORE_VERTICALS, NAV_LINKS } from "@/lib/constants";
import { Container } from "@/components/common/Container";
import { cn } from "@/lib/utils";

const verticalIcons: Record<string, React.ReactNode> = {
  "tally-prime": <ReceiptText className="w-4 h-4 text-emerald-300" />,
  "audit-accounting": <Calculator className="w-4 h-4 text-cyan-300" />,
  "audit-bookkeeping": <Calculator className="w-4 h-4 text-cyan-300" />,
  "vp-law-firm": <Scale className="w-4 h-4 text-amber-300" />,
  "hr-services": <Users className="w-4 h-4 text-purple-300" />,
  "media-house": <Megaphone className="w-4 h-4 text-rose-300" />,
};

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [pathname]);

  return (
    <header className="w-full sticky top-0 z-[100] shadow-2xl overflow-visible">
      {/* Top Corporate Branding Bar in Rich Royal Navy Blue Gradient */}
      <div className="w-full bg-gradient-to-r from-[#0a3258] via-[#124b80] to-[#0a3258] border-b border-blue-900/80 py-2 sm:py-3.5 transition-colors overflow-visible shadow-md">
        <Container className="overflow-visible">
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            {/* Company Branding Title */}
            <Link href="/" className="group flex items-center gap-2 sm:gap-3 min-w-0 pr-1 sm:pr-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-[#08294a] border-2 border-[#2DD4BF] flex items-center justify-center text-white shrink-0 shadow-md shadow-[#2DD4BF]/20 group-hover:scale-105 transition-transform">
                <span className="font-heading font-black text-xs sm:text-base text-[#2DD4BF] tracking-tight">VP</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-heading font-black text-[11px] xs:text-[12.5px] sm:text-lg md:text-2xl tracking-wider text-white group-hover:text-[#2DD4BF] transition leading-tight line-clamp-2 sm:line-clamp-none drop-shadow-xs">
                  {COMPANY_INFO.name}
                </span>
                <span className="text-[9px] xs:text-[10px] sm:text-[12px] md:text-[12.5px] font-bold text-[#5EEAD4] tracking-wide mt-0.5 truncate drop-shadow-xs">
                  <span className="sm:hidden">{COMPANY_INFO.experience}</span>
                  <span className="hidden sm:inline">{COMPANY_INFO.subServicesTagline}</span>
                </span>
              </div>
            </Link>

            {/* Book Consultation Button in Warm Golden-Marigold Gradient */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <Link
                href="/contact-us"
                className="hidden sm:inline-flex items-center justify-center bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0a2745] text-xs sm:text-sm font-black uppercase tracking-wider px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5"
              >
                BOOK CONSULTATION
              </Link>

              {/* Mobile Menu Button with touch target */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="lg:hidden p-2 rounded-lg text-white hover:bg-white/15 border border-blue-400/30 transition flex items-center justify-center shrink-0"
                aria-label="Toggle Navigation"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-[#EAB308]" /> : <Menu className="w-5 h-5 text-white" />}
              </button>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Navigation Strip with Deep Sapphire Navy Background */}
      <div className="w-full bg-[#082b4c]/95 backdrop-blur-md hidden lg:block border-b border-blue-900/80 shadow-inner overflow-visible">
        <Container className="overflow-visible">
          <nav className="flex items-center space-x-1.5 py-1 overflow-visible">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href ||
                    (link.href === "/about-us" && pathname === "/about") ||
                    (link.href === "/contact-us" && pathname === "/contact");

              if (link.submenu) {
                const isServicesActive = pathname.startsWith("/services");
                return (
                  <div
                    key={link.label}
                    className="group relative overflow-visible"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    {/* Clicking SERVICES opens the /services page directly */}
                    <Link
                      href="/services"
                      onClick={() => setServicesDropdownOpen(false)}
                      className={cn(
                        "px-3.5 py-2 text-xs font-extrabold tracking-wider uppercase transition-all inline-flex items-center gap-1 rounded-t cursor-pointer border-b-2",
                        isServicesActive
                          ? "border-[#EAB308] text-[#FDE047] font-black bg-white/10 shadow-xs"
                          : "border-transparent text-slate-100 hover:text-white hover:bg-white/10 hover:border-blue-300/40"
                      )}
                      aria-expanded={servicesDropdownOpen}
                      aria-haspopup="true"
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={cn(
                          "w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180",
                          servicesDropdownOpen && "rotate-180"
                        )}
                      />
                    </Link>

                    {/* Smooth Dropdown Slide Bar: Distinct Solid Royal Navy Background */}
                    <div
                      className={cn(
                        "absolute top-full left-0 pt-2 w-88 sm:w-[420px] z-[9999] transition-all duration-200 ease-out",
                        servicesDropdownOpen
                          ? "opacity-100 translate-y-0 visible pointer-events-auto"
                          : "opacity-0 translate-y-1 invisible pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:visible group-hover:pointer-events-auto"
                      )}
                    >
                      {/* Invisible hover bridge connecting button directly to dropdown panel */}
                      <div className="absolute -top-3 left-0 right-0 h-3" />

                      {/* Solid Distinct Background Container with Golden Accent Border */}
                      <div className="bg-[#092e50] rounded-2xl shadow-[0_25px_60px_-10px_rgba(0,0,0,0.85)] border-2 border-[#EAB308] ring-4 ring-[#EAB308]/20 overflow-hidden">
                        {/* Distinct Slide Bar Top Banner */}
                        <div className="bg-gradient-to-r from-[#0e3b63] via-[#164f82] to-[#0e3b63] px-4 py-2.5 border-b border-blue-800/80 flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#EAB308] animate-pulse" />
                            <span className="text-[11px] font-black text-[#FDE047] uppercase tracking-wider">
                              {CORE_VERTICALS.length} Core Verticals
                            </span>
                          </div>
                          <Link
                            href="/services"
                            onClick={() => setServicesDropdownOpen(false)}
                            className="text-xs font-extrabold text-white hover:text-[#5EEAD4] hover:underline flex items-center gap-1 transition-colors"
                          >
                            <span>Explore All Services</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#EAB308]" />
                          </Link>
                        </div>

                        {/* Distinct Solid Item Cards */}
                        <div className="p-2 space-y-1.5 bg-[#092e50]">
                          {CORE_VERTICALS.map((vertical) => (
                            <Link
                              key={vertical.id}
                              href={vertical.href}
                              onClick={() => setServicesDropdownOpen(false)}
                              className="flex items-start gap-3 p-2.5 rounded-xl bg-[#0c355b] hover:bg-[#134b7f] border border-blue-900/80 hover:border-[#2DD4BF] transition-all group/item shadow-xs"
                            >
                              <div className="p-2 rounded-lg bg-[#072540] border border-blue-900 shrink-0 group-hover/item:border-[#2DD4BF] group-hover/item:bg-[#0a3154] transition-colors">
                                {verticalIcons[vertical.id]}
                              </div>
                              <div className="min-w-0">
                                <div className="text-xs sm:text-[13px] font-bold text-white group-hover/item:text-[#5EEAD4] transition-colors leading-snug">
                                  {vertical.title}
                                </div>
                                <div className="text-[11px] text-slate-200 group-hover/item:text-white line-clamp-1 mt-0.5 leading-tight">
                                  {vertical.tagline}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>

                        {/* Slide Bar Bottom Quick Action Bar */}
                        <div className="px-4 py-2 bg-[#072440] border-t border-blue-900/80 flex items-center justify-between text-[11px]">
                          <span className="text-slate-300 font-medium">Need multi-department execution?</span>
                          <Link
                            href="/contact-us"
                            onClick={() => setServicesDropdownOpen(false)}
                            className="text-[#EAB308] hover:text-[#FDE047] font-black uppercase tracking-wider hover:underline"
                          >
                            Book Consultation →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "px-3.5 py-2 text-xs font-extrabold tracking-wider uppercase transition-all rounded-t border-b-2",
                    isActive
                      ? "border-[#EAB308] text-[#FDE047] font-black bg-white/10 shadow-xs"
                      : "border-transparent text-slate-100 hover:text-white hover:bg-white/10 hover:border-blue-300/40"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </Container>
      </div>

      {/* Mobile Drawer Menu in Rich Royal Navy */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#092e50] border-b border-blue-900/90 shadow-2xl max-h-[85vh] overflow-y-auto animate-in slide-in-from-top-2 duration-200">
          <Container className="py-3.5 space-y-1.5">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href ||
                    (link.href === "/about-us" && pathname === "/about") ||
                    (link.href === "/contact-us" && pathname === "/contact");

              if (link.submenu) {
                return (
                  <div key={link.label} className="space-y-1">
                    <button
                      type="button"
                      onClick={() => setServicesDropdownOpen((prev) => !prev)}
                      className={cn(
                        "w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-black tracking-wider uppercase rounded-lg transition",
                        pathname.startsWith("/services")
                          ? "border border-[#EAB308]/60 text-[#FDE047] bg-[#EAB308]/15 font-black shadow-xs"
                          : "text-slate-100 hover:bg-white/10 hover:text-white"
                      )}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform",
                          servicesDropdownOpen && "rotate-180"
                        )}
                      />
                    </button>
                    {servicesDropdownOpen && (
                      <div className="bg-[#072440] border border-[#EAB308]/60 rounded-xl p-2.5 my-2 space-y-1.5 shadow-lg">
                        <Link
                          href="/services"
                          className="flex items-center justify-between px-3 py-2 text-xs font-black text-[#FDE047] bg-[#0c355b] rounded-lg border border-blue-800/80 hover:border-[#2DD4BF]"
                        >
                          <span>Explore All {CORE_VERTICALS.length} Verticals</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#EAB308]" />
                        </Link>
                        {CORE_VERTICALS.map((vertical) => (
                          <Link
                            key={vertical.id}
                            href={vertical.href}
                            className="block px-3 py-2 text-[11px] font-bold text-slate-100 hover:text-[#5EEAD4] bg-[#0c355b]/80 hover:bg-[#134b7f] rounded-lg border border-blue-900/60 transition"
                          >
                            {vertical.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "block px-3.5 py-2.5 text-xs font-black tracking-wider uppercase rounded-lg transition",
                    isActive
                      ? "border border-[#EAB308]/60 text-[#FDE047] bg-[#EAB308]/15 font-black shadow-xs"
                      : "text-slate-100 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-2.5 border-t border-blue-900/80">
              <Link
                href="/contact-us"
                className="w-full inline-flex items-center justify-center bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0a2745] text-xs font-black uppercase tracking-wider py-3 rounded-lg shadow-md"
              >
                BOOK CONSULTATION
              </Link>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
