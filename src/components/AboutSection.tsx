import { FIRM_CONTACT } from '../data/legalData';

const FIRM_PILLARS = [
  {
    index: '01',
    title: 'Built for Cross-Border Clarity',
    detail:
      'Foreign investors and expatriates should never have to decode conflicting translations of Vietnamese decrees. Every memorandum, contract, and court filing is delivered with crystal-clear English strategic guidance.',
  },
  {
    index: '02',
    title: 'Integrated Corporate & Personal Protection',
    detail:
      'A founder relocating to Ho Chi Minh City often needs an FDI license, a District 1 registered office, a 2-year TRC, and bilingual employment contracts simultaneously. We execute all disciplines as one cohesive team.',
  },
  {
    index: '03',
    title: 'Ho Chi Minh City Institutional Reach',
    detail:
      'Operating from Vietnam’s commercial capital, our attorneys liaise directly with the Department of Planning and Investment (DPI), DOLISA, Tax Departments, Immigration Office, and People’s Courts.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-[#F8F9FB] border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Firm Story */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#B81622] uppercase mb-3">
              About Kindle Legal
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#091832] leading-tight text-balance mb-5">
              Precision Legal Architecture for Entering &amp; Operating in Vietnam.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-4">
              Entering the Vietnamese market—or navigating high-stakes personal and employment matters as a foreign
              national—demands more than template paperwork. Misaligned VSIC business codes, improper capital accounts,
              or non-compliant labour terminations routinely freeze operations for months.
            </p>
            <p className="text-base text-slate-600 leading-relaxed mb-6">
              Headquartered in {FIRM_CONTACT.city}, Kindle Legal bridges international commercial expectations with
              on-the-ground Vietnamese statutory execution. Our partners combine licensed Bar litigation credentials
              with corporate licensing, tax accounting, and immigration mastery.
            </p>

            <div className="pt-5 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span>Jurisdiction: Socialist Republic of Vietnam</span>
              <span aria-hidden="true">·</span>
              <span>Languages: English &amp; Vietnamese</span>
            </div>
          </div>

          {/* Right Structural Pillars */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            {FIRM_PILLARS.map((pillar) => (
              <div key={pillar.index} className="p-6 sm:p-8 flex flex-col sm:flex-row gap-4 sm:gap-6">
                <span className="font-mono text-sm font-medium text-[#B81622] tabular-nums shrink-0 pt-0.5">
                  {pillar.index}.
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-[#091832] mb-2">{pillar.title}</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{pillar.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
