import { FIRM_CONTACT, LEGAL_SERVICES } from '../data/legalData';

interface FooterProps {
  onSelectServiceForConsult: (serviceName: string) => void;
}

export function Footer({ onSelectServiceForConsult }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#061022] text-slate-300 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Firm Identity */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/aistudio/avatar1_4bc02770.jpg"
                alt="Kindle Legal Law Firm logo"
                referrerPolicy="no-referrer"
                className="h-10 w-10 rounded-full object-cover bg-white p-0.5"
              />
              <div>
                <p className="font-display text-xl font-bold text-white tracking-tight">
                  {FIRM_CONTACT.brandName}
                </p>
                <p className="text-xs text-slate-400">Law Firm &amp; Consultancy</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-5 max-w-sm">
              Bilingual corporate, immigration, tax, family, and litigation counsel in Ho Chi Minh City serving
              foreign investors, international enterprises, and expatriate families across Vietnam.
            </p>
            <div className="text-xs text-slate-400 space-y-1">
              <p className="text-slate-200 font-medium">{FIRM_CONTACT.district}</p>
              <p>
                WhatsApp / Zalo:{' '}
                <a
                  href={FIRM_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#D4B475] transition-colors tabular-nums"
                >
                  {FIRM_CONTACT.phoneDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href={`mailto:${FIRM_CONTACT.email}`}
                  className="text-white hover:text-[#D4B475] transition-colors"
                >
                  {FIRM_CONTACT.email}
                </a>
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">Firm</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Practice Areas
                </a>
              </li>
              <li>
                <a href="#mandates" className="hover:text-white transition-colors">
                  Case Mandates
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">
                  How We Work
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">
                  Fee Structure
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Legal FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Practice Areas */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Practice Areas
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {LEGAL_SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectServiceForConsult(service.shortTitle)}
                    className="text-left hover:text-white transition-colors cursor-pointer"
                  >
                    {service.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={FIRM_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp Counsel
                </a>
              </li>
              <li>
                <a
                  href={FIRM_CONTACT.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Zalo Official Desk
                </a>
              </li>
              <li>
                <a href={`mailto:${FIRM_CONTACT.email}`} className="hover:text-white transition-colors">
                  Email Support
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#D4B475] hover:text-white transition-colors font-medium">
                  Book Consultation
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Quiet Legal Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {currentYear} {FIRM_CONTACT.legalEntity}. All rights reserved.
          </p>
          <p className="max-w-xl sm:text-right">
            Information on this website is provided for general legal orientation in Vietnam and does not
            constitute formal attorney-client representation until a written engagement letter is executed.
          </p>
        </div>
      </div>
    </footer>
  );
}
