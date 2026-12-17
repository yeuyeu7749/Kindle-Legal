import { useEffect, useState, FormEvent } from 'react';
import { AlertCircle, CheckCircle2, ChevronDown, Mail, MessageSquare, PhoneCall } from 'lucide-react';
import { FAQ_ITEMS, FIRM_CONTACT, LEGAL_SERVICES } from '../data/legalData';

interface FaqAndContactProps {
  selectedService: string;
  onClearSelectedService: () => void;
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  clientType: 'Foreign Investor / Company' | 'Expat / Private Individual';
  serviceArea: string;
  preferredChannel: 'WhatsApp' | 'Zalo' | 'Email';
  summary: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  summary?: string;
}

const SERVICE_OPTIONS = [
  ...LEGAL_SERVICES.map((s) => s.shortTitle),
  'Turnkey FDI Market Entry',
  'Monthly Corporate, Tax & HR Counsel',
  'General Legal Consultation',
];

export function FaqAndContact({ selectedService, onClearSelectedService }: FaqAndContactProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    clientType: 'Foreign Investor / Company',
    serviceArea: selectedService || LEGAL_SERVICES[0].shortTitle,
    preferredChannel: 'WhatsApp',
    summary: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({
        ...prev,
        serviceArea: SERVICE_OPTIONS.includes(selectedService)
          ? selectedService
          : 'General Legal Consultation',
      }));
      setSubmittedRef(null);
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid business or personal email address.';
    }
    const digitsOnly = values.phone.replace(/[^\d+]/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please provide a valid phone, WhatsApp, or Zalo number.';
    }
    if (!values.summary.trim() || values.summary.trim().length < 15) {
      nextErrors.summary = 'Please briefly describe your legal matter or timeline (min. 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const referenceCode = `KL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(referenceCode);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    onClearSelectedService();
    setValues({
      fullName: '',
      email: '',
      phone: '',
      clientType: 'Foreign Investor / Company',
      serviceArea: LEGAL_SERVICES[0].shortTitle,
      preferredChannel: 'WhatsApp',
      summary: '',
    });
  };

  const whatsappPrefillUrl = `${FIRM_CONTACT.whatsappUrl}?text=${encodeURIComponent(
    `Hello Kindle Legal, I would like to consult regarding: ${values.serviceArea}.`
  )}`;

  return (
    <>
      {/* Section 9: FAQ Accordion */}
      <section id="faq" className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-xs font-semibold tracking-wider text-[#B81622] uppercase mb-3">
              Common Legal Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#091832] leading-tight text-balance">
              Clarity Before You Commit Capital or Relocate to Vietnam.
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="w-full flex items-start justify-between gap-6 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#091832] rounded-sm"
                  >
                    <div>
                      <span className="block text-xs font-medium text-[#B81622] mb-1">
                        {item.topic}
                      </span>
                      <span className="text-base sm:text-lg font-semibold text-[#091832] group-hover:text-[#B81622] transition-colors">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-500 shrink-0 mt-1 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#B81622]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <p className="mt-3 pr-8 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 10: High-Converting Contact / Consultation Intake */}
      <section id="contact" className="py-16 lg:py-24 bg-[#F8F9FB]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Direct Channels & Confidentiality */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#B81622] uppercase mb-3">
                Private Consultation Desk
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#091832] leading-tight text-balance mb-4">
                Speak Directly with a Bilingual Counsel in Ho Chi Minh City.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed mb-8">
                Whether you are incorporating an FDI enterprise, resolving an urgent work permit issue, or
                protecting your family or commercial rights in court, our senior team responds within two
                business hours.
              </p>

              <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 mb-6">
                <a
                  href={FIRM_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors rounded-t-xl"
                >
                  <div className="flex items-center gap-3.5">
                    <PhoneCall className="h-5 w-5 text-[#B81622] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-slate-500">WhatsApp Direct Line</p>
                      <p className="text-sm font-semibold text-[#091832] tabular-nums">
                        {FIRM_CONTACT.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#B81622]">Chat Now</span>
                </a>

                <a
                  href={FIRM_CONTACT.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <MessageSquare className="h-5 w-5 text-[#091832] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-slate-500">Zalo Official Consultation</p>
                      <p className="text-sm font-semibold text-[#091832] tabular-nums">
                        {FIRM_CONTACT.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#091832]">Open Zalo</span>
                </a>

                <a
                  href={`mailto:${FIRM_CONTACT.email}`}
                  className="p-5 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors rounded-b-xl"
                >
                  <div className="flex items-center gap-3.5">
                    <Mail className="h-5 w-5 text-[#091832] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-slate-500">Partner Intake Email</p>
                      <p className="text-sm font-semibold text-[#091832]">{FIRM_CONTACT.email}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#091832]">Send Email</span>
                </a>
              </div>

              <div className="text-xs text-slate-500 space-y-1">
                <p className="font-medium text-[#091832]">{FIRM_CONTACT.district}</p>
                <p>{FIRM_CONTACT.hours}</p>
                <p>All initial inquiries are strictly covered by attorney-client confidentiality.</p>
              </div>
            </div>

            {/* Right Validated Consultation Form */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10">
              {submittedRef ? (
                <div className="py-6">
                  <div className="flex items-center gap-3 text-emerald-800 mb-4">
                    <CheckCircle2 className="h-6 w-6 text-emerald-700 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#091832]">
                      Consultation Request Recorded
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                    Thank you, <span className="font-semibold text-[#091832]">{values.fullName}</span>. Your
                    confidential intake dossier (<span className="font-mono font-medium text-[#091832]">{submittedRef}</span>)
                    regarding <span className="font-semibold text-[#091832]">{values.serviceArea}</span> has been
                    routed to our Ho Chi Minh City senior legal desk for review via{' '}
                    <span className="font-semibold text-[#091832]">{values.preferredChannel}</span>.
                  </p>

                  <div className="p-5 rounded-lg bg-[#F8F9FB] border border-slate-200 mb-6 text-xs sm:text-sm text-slate-600 space-y-1.5">
                    <p>
                      <span className="font-semibold text-[#091832]">Contact Email:</span> {values.email}
                    </p>
                    <p>
                      <span className="font-semibold text-[#091832]">Phone / Messaging:</span> {values.phone}
                    </p>
                    <p>
                      <span className="font-semibold text-[#091832]">Expected Response:</span> Under 2 business
                      hours (Mon–Fri, 08:30–18:00 ICT)
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={whatsappPrefillUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#B81622] hover:bg-[#99101B] rounded-md transition-colors whitespace-nowrap"
                    >
                      Fast-Track on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#091832] border border-slate-300 hover:border-[#091832] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="pb-4 border-b border-slate-100">
                    <h3 className="font-display text-2xl font-semibold text-[#091832]">
                      Request a Fixed-Fee Proposal or Case Review
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      Complete the brief below to receive statutory guidance and an itemized fee schedule.
                    </p>
                  </div>

                  {/* Client Classification Segmented Toggle */}
                  <div>
                    <span className="block text-xs font-semibold text-[#091832] mb-2">
                      I am inquiring as
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {(['Foreign Investor / Company', 'Expat / Private Individual'] as const).map(
                        (type) => {
                          const active = values.clientType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setValues((prev) => ({ ...prev, clientType: type }))}
                              className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-md border text-left transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#091832] text-white border-[#091832]'
                                  : 'bg-white text-slate-700 border-slate-300 hover:border-[#091832]'
                              }`}
                            >
                              {type}
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-semibold text-[#091832] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={values.fullName}
                        onChange={(e) => setValues((prev) => ({ ...prev, fullName: e.target.value }))}
                        placeholder="e.g. Henrik Lindqvist"
                        className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#091832] focus:ring-1 focus:ring-[#091832]"
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B81622]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-[#091832] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={values.email}
                        onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="name@company.com"
                        className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#091832] focus:ring-1 focus:ring-[#091832]"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B81622]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-[#091832] mb-1.5">
                        WhatsApp / Zalo / Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={values.phone}
                        onChange={(e) => setValues((prev) => ({ ...prev, phone: e.target.value }))}
                        placeholder="+84 / +65 / +1 ..."
                        className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#091832] focus:ring-1 focus:ring-[#091832]"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B81622]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="serviceArea" className="block text-xs font-semibold text-[#091832] mb-1.5">
                        Primary Practice Area
                      </label>
                      <select
                        id="serviceArea"
                        value={values.serviceArea}
                        onChange={(e) => setValues((prev) => ({ ...prev, serviceArea: e.target.value }))}
                        className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#091832] focus:ring-1 focus:ring-[#091832]"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#091832] mb-2">
                      Preferred Response Channel
                    </span>
                    <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200">
                      {(['WhatsApp', 'Zalo', 'Email'] as const).map((channel) => (
                        <button
                          key={channel}
                          type="button"
                          onClick={() => setValues((prev) => ({ ...prev, preferredChannel: channel }))}
                          className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                            values.preferredChannel === channel
                              ? 'bg-white text-[#091832] shadow-sm'
                              : 'text-slate-600 hover:text-[#091832]'
                          }`}
                        >
                          {channel}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="summary" className="block text-xs font-semibold text-[#091832] mb-1.5">
                      Matter Summary &amp; Target Timeline *
                    </label>
                    <textarea
                      id="summary"
                      rows={4}
                      value={values.summary}
                      onChange={(e) => setValues((prev) => ({ ...prev, summary: e.target.value }))}
                      placeholder="Briefly describe your business sector, visa status, family matter, or dispute timeline in Vietnam..."
                      className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#091832] focus:ring-1 focus:ring-[#091832]"
                    />
                    {errors.summary && (
                      <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B81622]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.summary}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-[#B81622] hover:bg-[#99101B] transition-colors rounded-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B81622]"
                  >
                    Submit Confidential Consultation Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
