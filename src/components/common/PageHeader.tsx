import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { Container } from "./Container";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageHeader({
  title,
  subtitle,
  badge,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <section className="relative bg-gradient-to-r from-[#0C1E2A] via-[#0F2537] to-[#0C1E2A] text-white py-12 sm:py-16 border-b border-slate-800 shadow-md">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#2DD4BF_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <Container className="relative z-10">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center space-x-2 text-xs text-slate-400">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#2DD4BF] transition-colors inline-flex items-center gap-1"
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Home</span>
                </Link>
              </li>
              {breadcrumbs.map((crumb, idx) => (
                <li key={idx} className="flex items-center space-x-2">
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-[#2DD4BF] transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#EAB308] font-bold">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {badge && (
          <div className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#2DD4BF]/10 text-[#2DD4BF] border border-[#2DD4BF]/30 shadow-xs">
            {badge}
          </div>
        )}

        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight uppercase">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-3 max-w-3xl text-sm sm:text-base text-[#2DD4BF] leading-relaxed font-semibold">
            {subtitle}
          </p>
        )}
      </Container>
    </section>
  );
}
