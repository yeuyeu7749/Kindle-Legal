import { useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { LEGAL_SERVICES, LegalService, ServiceCategory } from '../data/legalData';

interface ServicesSectionProps {
  onSelectServiceForConsult: (serviceName: string) => void;
}

const FILTER_OPTIONS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All 8 Practices' },
  { id: 'corporate', label: 'Investors & Businesses' },
  { id: 'individual', label: 'Expats & Families' },
];

export function ServicesSection({ onSelectServiceForConsult }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');
  const [inspectedService, setInspectedService] = useState<LegalService | null>(null);

  const visibleServices =
    activeFilter === 'all'
      ? LEGAL_SERVICES
      : LEGAL_SERVICES.filter((item) => item.category === activeFilter);

  return (
    <section id="services" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Segmented Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#B81622] uppercase mb-3">
              Practice Areas
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#091832] leading-tight text-balance">
              Eight Integrated Practices for Doing Business &amp; Living in Vietnam.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter legal practice areas"
            className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200 self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#091832] shadow-sm'
                      : 'text-slate-600 hover:text-[#091832]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {visibleServices.map((service) => {
            const isMarquee = activeFilter === 'all' && service.featured;
            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between rounded-xl border p-6 sm:p-7 transition-colors duration-200 ${
                  isMarquee
                    ? 'lg:col-span-3 bg-[#F8F9FB] border-slate-300 hover:border-[#091832]'
                    : 'lg:col-span-2 bg-white border-slate-200 hover:border-[#091832]'
                }`}
              >
                <div>
                  {/* Quiet Editorial Index & Unboxed Metadata */}
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500 mb-4">
                    <span className="font-mono font-medium text-[#B81622] tabular-nums">
                      {service.index}.
                    </span>
                    <span className="truncate">
                      {service.audience} <span aria-hidden="true">·</span> {service.timeline}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-[#091832] leading-snug mb-3">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {service.summary}
                  </p>

                  <p className="text-xs sm:text-sm font-medium text-[#091832] pt-3 border-t border-slate-200/80 mb-5">
                    Outcome: <span className="font-normal text-slate-600">{service.outcome}</span>
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setInspectedService(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#091832] hover:text-[#B81622] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Scope &amp; Deliverables</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectServiceForConsult(service.shortTitle)}
                    className="text-xs font-semibold text-[#B81622] hover:text-[#99101B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Request Advice
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Service Brief Modal / Drawer */}
      {inspectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-drawer-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#061022]/60 backdrop-blur-xs"
          onClick={() => setInspectedService(null)}
        >
          <div
            className="w-full max-w-xl bg-white rounded-xl border border-slate-200 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <p className="text-xs font-mono font-medium text-[#B81622] mb-1">
                  Practice {inspectedService.index} · {inspectedService.timeline}
                </p>
                <h3
                  id="service-drawer-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#091832]"
                >
                  {inspectedService.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close service brief"
                onClick={() => setInspectedService(null)}
                className="p-2 text-slate-500 hover:text-[#091832] hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="py-5 space-y-5">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {inspectedService.summary}
              </p>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                  Key Deliverables &amp; Filings
                </h4>
                <ul className="space-y-2.5">
                  {inspectedService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="h-4 w-4 text-[#B81622] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-lg bg-[#F8F9FB] border border-slate-200 text-xs text-slate-600">
                <span className="font-semibold text-[#091832]">Governing Framework: </span>
                {inspectedService.statutoryContext}
              </div>
            </div>

            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setInspectedService(null)}
                className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#091832] rounded-md transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const targetName = inspectedService.shortTitle;
                  setInspectedService(null);
                  onSelectServiceForConsult(targetName);
                }}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-[#B81622] hover:bg-[#99101B] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Consult on {inspectedService.shortTitle}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
