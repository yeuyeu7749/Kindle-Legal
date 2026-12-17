import { useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { FIRM_CONTACT, HERO_METRICS } from '../data/legalData';

interface HeroSectionProps {
  onBookConsultation: (preselectedService?: string) => void;
}

export function HeroSection({ onBookConsultation }: HeroSectionProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-slate-500 mb-5">
              Ho Chi Minh City <span aria-hidden="true">·</span> Cross-Border Law Firm &amp; Corporate Consultancy
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.3vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-[#091832] text-balance mb-6">
              Commanding Legal Counsel for Foreign Investors &amp; Expats in Vietnam.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-slate-600 max-w-2xl mb-8">
              Kindle Legal guides international founders, multinational enterprises, and expatriate families through
              Vietnam’s regulatory landscape—unifying FDI company setup, immigration, tax accounting, labour law,
              family custody, and High Court litigation under one bilingual District 1 practice.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
              <button
                type="button"
                onClick={() => onBookConsultation()}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#B81622] hover:bg-[#99101B] transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B81622]"
              >
                <span>Schedule a Legal Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-[#091832] border border-slate-300 hover:border-[#091832] hover:bg-slate-50 transition-colors duration-150 rounded-md whitespace-nowrap shrink-0"
              >
                Explore 8 Practice Areas
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 pt-2 border-t border-slate-100">
              <span className="font-medium text-[#091832]">Direct Senior Desk</span>
              <span aria-hidden="true">·</span>
              <a
                href={FIRM_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#B81622] transition-colors tabular-nums"
              >
                WhatsApp / Zalo: {FIRM_CONTACT.phoneDisplay}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${FIRM_CONTACT.email}`}
                className="hover:text-[#B81622] transition-colors"
              >
                {FIRM_CONTACT.email}
              </a>
            </div>
          </div>

          {/* Right Executive Architectural Emblem Composition */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full h-full min-h-[360px] rounded-xl bg-[#091832] text-white p-8 sm:p-10 flex flex-col justify-between overflow-hidden border border-[#11274d]">
              {/* Subtle Architectural Linework SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 400"
                className="absolute inset-0 w-full h-full opacity-15 pointer-events-none"
                fill="none"
              >
                <line x1="0" y1="90" x2="400" y2="90" stroke="#B6914C" strokeWidth="0.75" />
                <line x1="0" y1="310" x2="400" y2="310" stroke="#B6914C" strokeWidth="0.75" />
                <line x1="90" y1="0" x2="90" y2="400" stroke="#94A3B8" strokeWidth="0.5" />
                <line x1="310" y1="0" x2="310" y2="400" stroke="#94A3B8" strokeWidth="0.5" />
                <circle cx="200" cy="185" r="118" stroke="#B6914C" strokeWidth="0.8" />
                <circle cx="200" cy="185" r="142" stroke="#64748B" strokeWidth="0.5" strokeDasharray="3 5" />
                <path d="M40 360 L120 260 L185 300 L260 190 L360 360" stroke="#B81622" strokeWidth="1" opacity="0.6" />
              </svg>

              <div className="relative z-10 flex items-center justify-between text-xs text-slate-300 tracking-wide">
                <span>Ho Chi Minh City Practice</span>
                <span className="text-[#D4B475]">Est. District 1</span>
              </div>

              {/* Centered Kindle Legal Crest Frame */}
              <div className="relative z-10 my-8 flex flex-col items-center text-center">
                <div className="p-2 rounded-full bg-white shadow-lg border border-[#B6914C]/40 mb-5">
                  {!logoError ? (
                    <img
                      src="/assets/aistudio/avatar1_4bc02770.jpg"
                      alt="Kindle Legal Law Firm Crest"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoError(true)}
                      className="h-32 w-32 sm:h-36 sm:w-36 rounded-full object-cover"
                    />
                  ) : (
                    <div className="h-32 w-32 sm:h-36 sm:w-36 rounded-full bg-[#091832] flex flex-col items-center justify-center border border-[#B6914C]">
                      <ShieldCheck className="h-10 w-10 text-[#B6914C] mb-1" />
                      <span className="font-display text-lg font-bold tracking-wider text-white">KL</span>
                    </div>
                  )}
                </div>
                <p className="font-display text-2xl font-semibold tracking-wide text-white">
                  Kindle Legal Law Firm
                </p>
                <p className="text-xs text-slate-300 tracking-wider mt-1">
                  Licensed Vietnamese Bar Counsel &amp; Tax Advisory
                </p>
              </div>

              {/* Bottom Authority Strip */}
              <div className="relative z-10 pt-5 border-t border-white/15 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-slate-400">Regulatory Authorities</p>
                  <p className="text-white font-medium mt-0.5">DPI · DOLISA · HCMC Tax</p>
                </div>
                <div className="text-right">
                  <p className="text-slate-400">Dispute Venues</p>
                  <p className="text-white font-medium mt-0.5">People’s Courts · VIAC</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Credibility Strip Below Hero Split */}
        <div className="mt-12 pt-10 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="font-display text-3xl sm:text-4xl font-bold text-[#091832] tabular-nums tracking-tight">
                {metric.value}
              </span>
              <span className="text-sm font-semibold text-slate-800 mt-1.5">{metric.label}</span>
              <span className="text-xs text-slate-500 mt-0.5">{metric.context}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
