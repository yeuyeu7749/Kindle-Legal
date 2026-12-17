import { CASE_MANDATES, TESTIMONIALS, WHY_CHOOSE_POINTS } from '../data/legalData';

interface WhyChooseAndProofProps {
  onBookConsultation: (preselectedService?: string) => void;
}

const CLIENT_SECTORS = [
  'Cross-Border SaaS & IT',
  'Industrial Manufacturing',
  'Maritime & Logistics',
  'Boutique Hospitality & F&B',
  'International Executive Families',
  'Venture-Backed FDI Startups',
];

export function WhyChooseAndProof({ onBookConsultation }: WhyChooseAndProofProps) {
  return (
    <>
      {/* Section 4: Why Choose Us */}
      <section className="py-16 lg:py-24 bg-[#F8F9FB] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wider text-[#B81622] uppercase mb-3">
              Why Choose Kindle Legal
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#091832] leading-tight text-balance mb-4">
              Licensed Law Firm Authority—Not a Fragmented Paperwork Agency.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Many market entrants turn to unlicensed visa brokers or generalist translators, only to face rejected
              dossiers, tax penalties, or unenforceable contracts. Kindle Legal delivers accountable partner-level
              execution from incorporation through litigation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHY_CHOOSE_POINTS.map((point) => (
              <div
                key={point.index}
                className="bg-white border border-slate-200 rounded-xl p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#B81622] tabular-nums">
                    {point.index}.
                  </span>
                  <h3 className="text-xl font-semibold text-[#091832] mt-2 mb-3">{point.title}</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                    {point.description}
                  </p>
                </div>
                <p className="text-xs font-medium text-slate-500 pt-4 border-t border-slate-100">
                  Standard: <span className="text-[#091832]">{point.evidence}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 & 6: Representative Mandates (Portfolio / Case Showcase) & Client Proof */}
      <section id="mandates" className="py-16 lg:py-24 bg-[#091832] text-white border-b border-[#11274d]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#D4B475] uppercase mb-3">
                Representative Mandates &amp; Outcomes
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight text-balance">
                Proven Results Across Ho Chi Minh City Regulatory &amp; Court Venues.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onBookConsultation()}
              className="self-start lg:self-auto px-5 py-2.5 text-sm font-semibold text-white bg-[#B81622] hover:bg-[#99101B] transition-colors rounded-md whitespace-nowrap shrink-0 cursor-pointer"
            >
              Discuss a Similar Matter
            </button>
          </div>

          {/* 4 Case Mandate Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {CASE_MANDATES.map((mandate) => (
              <article
                key={mandate.id}
                className="rounded-xl bg-[#0F2447] border border-white/15 p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-300 mb-4">
                    <span className="text-[#D4B475] font-medium">{mandate.practiceArea}</span>
                    <span className="tabular-nums text-slate-400">{mandate.timeframe}</span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-white leading-snug mb-2">
                    {mandate.headline}
                  </h3>
                  <p className="text-xs text-slate-300 mb-5">Client Profile: {mandate.clientProfile}</p>

                  <div className="space-y-3 text-sm text-slate-200 leading-relaxed mb-6">
                    <p>
                      <span className="font-semibold text-white">Challenge: </span>
                      {mandate.challenge}
                    </p>
                    <p>
                      <span className="font-semibold text-white">Execution: </span>
                      {mandate.resolution}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/15 flex items-center justify-between">
                  <span className="text-xs text-slate-400">Verified Outcome</span>
                  <span className="font-mono text-sm font-semibold text-white tabular-nums">
                    {mandate.metric}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Client Sectors Strip */}
          <div className="py-6 border-y border-white/15 mb-14">
            <p className="text-xs text-slate-400 mb-3">Representative Client Sectors Advised in Vietnam</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs sm:text-sm font-medium text-slate-200">
              {CLIENT_SECTORS.map((sector) => (
                <div key={sector} className="py-1">
                  {sector}
                </div>
              ))}
            </div>
          </div>

          {/* Attributable Client Testimonials */}
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#D4B475] uppercase mb-6">
              Client Perspectives
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="rounded-xl bg-[#0B1B38] border border-white/12 p-6 sm:p-7 flex flex-col justify-between"
                >
                  <p className="text-sm text-slate-200 leading-relaxed mb-6">
                    “{item.quote}”
                  </p>
                  <footer className="pt-4 border-t border-white/10">
                    <p className="text-sm font-semibold text-white">{item.author}</p>
                    <p className="text-xs text-slate-300 mt-0.5">
                      {item.role} · {item.organization}
                    </p>
                    <p className="text-xs text-[#D4B475] mt-1">{item.mandateType}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
