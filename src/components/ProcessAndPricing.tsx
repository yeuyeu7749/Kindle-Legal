import { useState } from 'react';
import { Check } from 'lucide-react';
import { PRICING_TIERS, PROCESS_STEPS } from '../data/legalData';

interface ProcessAndPricingProps {
  onSelectPricingTier: (tierName: string) => void;
}

export function ProcessAndPricing({ onSelectPricingTier }: ProcessAndPricingProps) {
  const [currency, setCurrency] = useState<'USD' | 'VND'>('USD');

  return (
    <>
      {/* Section 7: Step-by-Step Engagement Process */}
      <section id="process" className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wider text-[#B81622] uppercase mb-3">
              How We Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#091832] leading-tight text-balance">
              A Disciplined Four-Stage Protocol from Inquiry to Approval.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="rounded-xl border border-slate-200 bg-[#F8F9FB] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-4">
                    <span className="font-mono font-semibold text-[#B81622] tabular-nums">
                      Step {step.step}
                    </span>
                    <span className="text-slate-500">{step.duration}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#091832] mb-2.5">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{step.description}</p>
                </div>
                <p className="text-xs text-slate-500 pt-3 border-t border-slate-200">
                  Deliverable: <span className="font-medium text-[#091832]">{step.deliverable}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Transparent Legal Fee & Retainer Models */}
      <section id="pricing" className="py-16 lg:py-24 bg-[#F8F9FB] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#B81622] uppercase mb-3">
                Fee Transparency
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#091832] leading-tight text-balance mb-3">
                Predictable Fixed-Fee Scopes &amp; Corporate Retainers.
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Indicative starting professional fees in Ho Chi Minh City. Final quotations itemize government
                receipts separately before any engagement begins.
              </p>
            </div>

            {/* Currency Toggle */}
            <div
              role="group"
              aria-label="Display currency"
              className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg border border-slate-200 self-start lg:self-auto"
            >
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currency === 'USD'
                    ? 'bg-white text-[#091832] shadow-sm'
                    : 'text-slate-600 hover:text-[#091832]'
                }`}
              >
                USD
              </button>
              <button
                type="button"
                onClick={() => setCurrency('VND')}
                className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currency === 'VND'
                    ? 'bg-white text-[#091832] shadow-sm'
                    : 'text-slate-600 hover:text-[#091832]'
                }`}
              >
                VND
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-xl p-6 sm:p-7 flex flex-col justify-between border ${
                  tier.highlighted
                    ? 'bg-[#091832] text-white border-[#091832]'
                    : 'bg-white text-[#0F172A] border-slate-200'
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-medium mb-2 ${
                      tier.highlighted ? 'text-[#D4B475]' : 'text-slate-500'
                    }`}
                  >
                    {tier.audience}
                  </p>
                  <h3
                    className={`text-lg font-semibold mb-4 ${
                      tier.highlighted ? 'text-white' : 'text-[#091832]'
                    }`}
                  >
                    {tier.name}
                  </h3>

                  <div className="mb-4 pb-4 border-b border-current/15">
                    <span className="font-display text-3xl font-bold tabular-nums">
                      {currency === 'USD' ? tier.usdPrice : tier.vndPrice}
                    </span>
                    <p
                      className={`text-xs mt-1 ${
                        tier.highlighted ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {tier.billingCycle}
                    </p>
                  </div>

                  <p
                    className={`text-sm leading-relaxed mb-5 ${
                      tier.highlighted ? 'text-slate-200' : 'text-slate-600'
                    }`}
                  >
                    {tier.description}
                  </p>

                  <ul className="space-y-2.5 mb-7">
                    {tier.included.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <Check
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            tier.highlighted ? 'text-[#D4B475]' : 'text-[#B81622]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={tier.highlighted ? 'text-slate-100' : 'text-slate-700'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPricingTier(tier.name)}
                  className={`w-full py-2.5 px-4 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    tier.highlighted
                      ? 'bg-[#B81622] hover:bg-[#99101B] text-white'
                      : 'bg-[#091832] hover:bg-[#11274d] text-white'
                  }`}
                >
                  {tier.ctaLabel}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
