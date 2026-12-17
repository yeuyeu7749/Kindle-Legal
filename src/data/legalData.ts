export type ServiceCategory = 'all' | 'corporate' | 'individual';

export interface LegalService {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: Exclude<ServiceCategory, 'all'>;
  audience: string;
  timeline: string;
  summary: string;
  outcome: string;
  deliverables: string[];
  statutoryContext: string;
  featured?: boolean;
}

export interface WhyChoosePoint {
  index: string;
  title: string;
  description: string;
  evidence: string;
}

export interface CaseMandate {
  id: string;
  practiceArea: string;
  clientProfile: string;
  headline: string;
  challenge: string;
  resolution: string;
  metric: string;
  timeframe: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  mandateType: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export interface PricingTier {
  id: string;
  name: string;
  audience: string;
  usdPrice: string;
  vndPrice: string;
  billingCycle: string;
  description: string;
  included: string[];
  ctaLabel: string;
  highlighted?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  topic: string;
}

export const FIRM_CONTACT = {
  brandName: 'Kindle Legal',
  legalEntity: 'Kindle Legal Law Firm & Consultancy',
  phoneRaw: '+84765429917',
  phoneDisplay: '+84 765 429 917',
  email: 'support@kindlelegal.com',
  whatsappUrl: 'https://wa.me/84765429917',
  zaloUrl: 'https://zalo.me/84765429917',
  city: 'Ho Chi Minh City, Vietnam',
  district: 'District 1 Financial & Legal Corridor, Ho Chi Minh City',
  hours: 'Mon – Fri, 08:30 – 18:00 ICT (Urgent counsel by appointment)',
};

export const HERO_METRICS = [
  {
    value: '18–25 Days',
    label: 'Average FDI Company Licensing',
    context: 'IRC & ERC Issuance in HCMC',
  },
  {
    value: '98.4%',
    label: 'Work Permit & TRC Approval Rate',
    context: 'Across 42+ Nationalities',
  },
  {
    value: '100% Bilingual',
    label: 'Vietnamese & English Counsel',
    context: 'Direct Partner Accountability',
  },
  {
    value: '< 2 Hours',
    label: 'Initial Matter Response',
    context: 'WhatsApp, Zalo & Email Desk',
  },
];

export const LEGAL_SERVICES: LegalService[] = [
  {
    id: 'fdi-company',
    index: '01',
    title: 'FDI Company Formation & Licensing',
    shortTitle: 'Set up FDI Company',
    category: 'corporate',
    audience: 'Foreign Investors & Multinationals',
    timeline: '18–25 Working Days',
    summary:
      'End-to-end market entry structuring in Vietnam: Investment Registration Certificate (IRC), Enterprise Registration Certificate (ERC), capital account opening, and sector sub-licenses.',
    outcome: 'Launch a compliant 100% foreign-owned LLC or Joint Stock Company without regulatory bottlenecks.',
    deliverables: [
      'WTO / CPTPP market-access & VSIC business line structuring',
      'IRC & ERC dossiers drafted in compliant bilingual Vietnamese-English format',
      'Direct Investment Capital Account (DICA) and corporate tax code activation',
      'Post-licensing seal engraving, e-invoice registration, and sub-license advisory',
    ],
    statutoryContext: 'Law on Investment 2020 & Law on Enterprises 2020',
    featured: true,
  },
  {
    id: 'immigration',
    index: '02',
    title: 'Vietnam Immigration, Work Permits & TRC',
    shortTitle: 'Immigration',
    category: 'individual',
    audience: 'Executives, Investors & Expats',
    timeline: '10–20 Working Days',
    summary:
      'Strategic immigration representation for foreign founders, senior specialists, and families relocating to Vietnam—covering Work Permits, Investor Visas (DT), and Temporary Residence Cards.',
    outcome: 'Uninterrupted legal residency and work authorization tailored to your visa eligibility.',
    deliverables: [
      'Foreign labour demand justification with DOLISA Ho Chi Minh City',
      'Work Permit issuance, exemption certificates, and 2-year TRC filings',
      'DT1–DT4 Investor Visas & TT family sponsorship dossiers',
      'Consular legalization, criminal record coordination, and visa compliance audits',
    ],
    statutoryContext: 'Decree 70/2023/ND-CP & Law on Entry, Exit, Transit and Residence',
    featured: true,
  },
  {
    id: 'tax-accounting',
    index: '03',
    title: 'FDI Tax Advisory & Monthly Accounting',
    shortTitle: 'Tax & Accounting',
    category: 'corporate',
    audience: 'Foreign-Owned Subsidiaries & SMEs',
    timeline: 'Monthly / Quarterly Cycle',
    summary:
      'Chief accountant oversight, VAS-compliant bookkeeping, quarterly CIT/VAT declarations, Personal Income Tax (PIT) finalization for expats, and tax audit defense.',
    outcome: 'Eliminate tax penalty exposure while optimizing cross-border profit repatriation.',
    deliverables: [
      'Monthly VAT, CIT, and Foreign Contractor Tax (FCT) filings',
      'Expat global income PIT structuring & Double Taxation Agreement (DTA) relief',
      'Annual audited financial statement coordination & year-end tax finalization',
      'Direct representation during Ho Chi Minh City Tax Department inspections',
    ],
    statutoryContext: 'Vietnamese Accounting Standards (VAS) & Law on Tax Administration',
  },
  {
    id: 'litigation',
    index: '04',
    title: 'Commercial Litigation & Arbitration',
    shortTitle: 'Litigation',
    category: 'corporate',
    audience: 'Enterprises & Cross-Border Creditors',
    timeline: 'Matter-Specific Mandate',
    summary:
      'Decisive courtroom and arbitral advocacy before Vietnamese People’s Courts and VIAC for shareholder deadlocks, unpaid commercial contracts, IP infringement, and asset recovery.',
    outcome: 'Enforceable commercial protection and disciplined dispute resolution in Vietnam.',
    deliverables: [
      'Pre-litigation demand notices, asset tracing, and preservation injunctions',
      'Representation at Ho Chi Minh City People’s Courts and VIAC arbitration',
      'Recognition and enforcement of foreign arbitral awards in Vietnam',
      'Negotiated settlement agreements structured for immediate enforceability',
    ],
    statutoryContext: 'Civil Procedure Code 2015 & Law on Commercial Arbitration',
  },
  {
    id: 'labour-dispute',
    index: '05',
    title: 'Labour Disputes & Employment Law',
    shortTitle: 'Labour Dispute',
    category: 'corporate',
    audience: 'Employers & Foreign Executives',
    timeline: '5–15 Days Mediation / Filing',
    summary:
      'Preventative employment compliance and strategic dispute resolution for wrongful termination claims, executive severances, non-compete breaches, and Internal Labour Regulations.',
    outcome: 'Resolve workplace disputes cleanly while shielding management from statutory penalties.',
    deliverables: [
      'Bilingual executive employment contracts & confidentiality agreements',
      'Internal Labour Regulations (ILR) registration with provincial authorities',
      'Mutual termination agreements & disciplinary hearing compliance',
      'Court and labour inspectorate representation for disputed dismissals',
    ],
    statutoryContext: 'Vietnam Labour Code 2019 & Decree 145/2020/ND-CP',
  },
  {
    id: 'marriage-divorce',
    index: '06',
    title: 'Cross-Border Marriage, Divorce & Child Custody',
    shortTitle: 'Marriage, Divorce & Custody',
    category: 'individual',
    audience: 'Expatriates & Binational Families',
    timeline: '30–90 Days (Jurisdiction Dependent)',
    summary:
      'Discreet, compassionate family law counsel for mixed-nationality marriages, contested and uncontested divorces, child custody rights, and real property division in Vietnam.',
    outcome: 'Protect parental custody rights and high-value marital assets under Vietnamese jurisdiction.',
    deliverables: [
      'Foreign-involved marriage registration & prenuptial property agreements',
      'Uncontested and contested cross-border divorce filings in HCMC People’s Court',
      'Child custody, visitation schedules, and cross-border relocation decrees',
      'Marital real estate, corporate equity, and bank asset division settlements',
    ],
    statutoryContext: 'Law on Marriage and Family 2014 & Private International Law Rules',
  },
  {
    id: 'hr-service',
    index: '07',
    title: 'HR Governance, Payroll & EOR Compliance',
    shortTitle: 'HR Service',
    category: 'corporate',
    audience: 'Scaling Foreign Teams in Vietnam',
    timeline: 'Ongoing Monthly Retainer',
    summary:
      'Full-cycle payroll calculation, Compulsory Social/Health/Unemployment Insurance (SHUI) filings, expat onboarding, and statutory HR administration for lean Vietnam teams.',
    outcome: 'Operate a compliant local workforce from Day One without building an internal HR department.',
    deliverables: [
      'Monthly gross-to-net payroll calculation & statutory SHUI declarations',
      'Trade union fee administration and annual labour usage reporting',
      'Expat housing, schooling, and allowance tax-efficient structuring',
      'Employee handbook localization & statutory leave/overtime tracking',
    ],
    statutoryContext: 'Law on Social Insurance & Vietnam Labour Code',
  },
  {
    id: 'virtual-office',
    index: '08',
    title: 'District 1 Virtual Office & Registered Address',
    shortTitle: 'Virtual Office',
    category: 'corporate',
    audience: 'New FDI Entrants & Rep Offices',
    timeline: 'Same-Day Activation',
    summary:
      'Prestigious, legally verifiable business address in District 1, Ho Chi Minh City engineered specifically to pass DPI and Tax Department physical site inspections for ERC/IRC licensing.',
    outcome: 'Establish your Vietnam legal headquarters immediately at a fraction of a physical lease.',
    deliverables: [
      'Compliant commercial lease dossier accepted by HCMC DPI & Tax Authorities',
      'Company signboard display & dedicated mail/courier receipt notifications',
      'On-demand District 1 boardroom access for client or tax inspector meetings',
      'Instant digital forwarding of official government and banking correspondence',
    ],
    statutoryContext: 'Law on Enterprises Registered Head Office Requirements',
  },
];

export const WHY_CHOOSE_POINTS: WhyChoosePoint[] = [
  {
    index: '01',
    title: 'Single-Point Legal, Tax & Immigration Accountability',
    description:
      'Foreign investors rarely face isolated legal questions. An FDI incorporation immediately triggers tax registration, work permits, labour contracts, and registered office compliance. Kindle Legal unifies all eight disciplines under one senior partner team so nothing falls between separate vendors.',
    evidence: '8 integrated corporate & personal legal practices under one engagement.',
  },
  {
    index: '02',
    title: 'Ho Chi Minh City Regulatory Fluency, Delivered in Clear English',
    description:
      'Vietnamese statutory law and municipal practice evolve rapidly across District 1 licensing desks, DOLISA, and tax offices. We translate complex decrees into direct commercial options—never burying clients in untranslated legalese.',
    evidence: '100% bilingual Vietnamese-English filings and executive memos.',
  },
  {
    index: '03',
    title: 'Fixed-Fee Clarity Before Any Dossier Is Filed',
    description:
      'Unexpected hourly billing surprises erode trust. Every standard formation, immigration filing, divorce petition, or retainer is scoped upfront with an itemized government fee and professional fee schedule.',
    evidence: 'Written scope, milestones, and fixed-fee schedule prior to onboarding.',
  },
  {
    index: '04',
    title: 'Courtroom-Tested Advocacy When Stakes Escalate',
    description:
      'Unlike non-lawyer incorporation brokers, Kindle Legal is a licensed Vietnamese law firm. When a commercial partner defaults, an employee files a labour claim, or a custody dispute turns contested, the same firm defends your rights in court.',
    evidence: 'Licensed Bar counsel authorized across People’s Courts & VIAC.',
  },
];

export const CASE_MANDATES: CaseMandate[] = [
  {
    id: 'mandate-fdi',
    practiceArea: 'FDI Company Setup & Virtual Office',
    clientProfile: 'Singaporean B2B SaaS & Engineering Group',
    headline: '100% Foreign-Owned Tech Subsidiary Licensed in 19 Working Days',
    challenge:
      'A Singapore software parent needed to hire 14 engineers in Ho Chi Minh City urgently while avoiding an expensive multi-year Grade-A office lease before market validation.',
    resolution:
      'Structured conditional IT & consulting business lines, provisioned a tax-inspection-ready District 1 Virtual Office address, secured IRC/ERC approvals, and opened DICA banking.',
    metric: '19 Working Days',
    timeframe: 'Q2 2025 · District 1, HCMC',
  },
  {
    id: 'mandate-immigration',
    practiceArea: 'Immigration & Labour Compliance',
    clientProfile: 'European Manufacturing Director & Family',
    headline: 'Urgent Executive Work Permit & 2-Year TRC Rescue Under Decree 70',
    challenge:
      'An incoming General Director faced imminent visa expiry after a previous broker submitted mismatched degree legalization and failed the mandatory 15-day labour posting rule.',
    resolution:
      'Rebuilt the DOLISA explanatory dossier, fast-tracked consular authentication, secured Work Permit approval, and converted the executive and two dependents onto 2-year TRCs.',
    metric: 'Zero Overstay',
    timeframe: 'Q1 2025 · Ho Chi Minh City',
  },
  {
    id: 'mandate-family',
    practiceArea: 'Marriage, Divorce & Child Custody',
    clientProfile: 'Australian National in Binational Marriage',
    headline: 'Primary Custody & District 2 Property Settlement Secured Out of Trial',
    challenge:
      'A foreign father faced unilateral relocation threats involving a dual-citizen child alongside disputed equity in a jointly acquired Ho Chi Minh City residence.',
    resolution:
      'Filed protective custody documentation, established primary caregiver evidentiary records in Vietnamese court, and negotiated a court-ratified custody and asset division decree.',
    metric: '62 Days to Decree',
    timeframe: '2024 · HCMC People’s Court',
  },
  {
    id: 'mandate-litigation',
    practiceArea: 'Commercial Litigation & Debt Recovery',
    clientProfile: 'Japanese Industrial Equipment Distributor',
    headline: 'Full Recovery of USD 340,000 Unpaid Supply Contract Balance',
    challenge:
      'A local distributor defaulted on milestone equipment invoices totaling USD 340,000 and attempted to transfer warehouse inventory prior to formal proceedings.',
    resolution:
      'Obtained pre-judgment asset preservation measures, initiated commercial litigation in Ho Chi Minh City, and secured full principal plus statutory interest via court-enforced settlement.',
    metric: '100% Principal Recovered',
    timeframe: '2024 · Commercial Court, HCMC',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    quote:
      'Before engaging Kindle Legal, two separate agencies gave us conflicting timelines on our 100% foreign-owned entity and expat work permits. Kindle Legal unified our District 1 registered office, IRC/ERC licensing, and tax onboarding into one clear schedule—we were legally operational in under four weeks.',
    author: 'Henrik Lindqvist',
    role: 'Managing Director, APAC',
    organization: 'Nordic Marine Systems Pte. Ltd.',
    mandateType: 'FDI Company Formation & Tax Retainer',
  },
  {
    id: 't-2',
    quote:
      'Navigating a contested cross-border divorce and child custody matter in Vietnam felt overwhelming due to language barriers and unfamiliar court procedures. Their senior counsel explained every filing in plain English, protected my parental rights, and achieved a dignified settlement without prolonged conflict.',
    author: 'David Gallagher',
    role: 'Regional Infrastructure Consultant',
    organization: 'Private Client · Ho Chi Minh City',
    mandateType: 'Cross-Border Family Law & Custody',
  },
  {
    id: 't-3',
    quote:
      'Having both corporate labour lawyers and monthly payroll/tax specialists in the same firm saved us during a sensitive executive termination dispute. Their documentation held up completely under DOLISA scrutiny and prevented costly litigation.',
    author: 'Claire Moreau',
    role: 'Head of Southeast Asia Operations',
    organization: 'Atelier Lumière Sourcing Vietnam',
    mandateType: 'Labour Law & Monthly HR/Tax Compliance',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Confidential Legal Assessment',
    duration: 'Within 24 Hours',
    description:
      'Share your commercial goal, visa status, or dispute details via WhatsApp, Zalo, or our encrypted intake form. A senior bilingual lawyer reviews jurisdiction, statutory eligibility, and immediate risks.',
    deliverable: 'Initial feasibility review & document checklist',
  },
  {
    step: '02',
    title: 'Fixed-Fee Engagement & Strategy',
    duration: '1–2 Business Days',
    description:
      'Receive a structured legal roadmap outlining exact Vietnamese government authorities involved, realistic statutory timelines, and a transparent fixed-fee proposal with zero hidden charges.',
    deliverable: 'Signed Legal Service Agreement & timeline schedule',
  },
  {
    step: '03',
    title: 'Dossier Drafting & Authority Representation',
    duration: 'Execution Phase',
    description:
      'Our lawyers prepare bilingual Vietnamese-English filings, coordinate notarization or consular legalization, submit directly to DPI, DOLISA, Tax, or People’s Courts, and manage every official query.',
    deliverable: 'Weekly milestone updates & filed statutory dossiers',
  },
  {
    step: '04',
    title: 'Licensing Delivery & Ongoing Counsel',
    duration: 'Post-Completion',
    description:
      'We deliver your original certificates, court decrees, or residence cards and transition seamlessly into monthly tax, HR, virtual office, or corporate secretarial protection if required.',
    deliverable: 'Original legal instruments & compliance calendar',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'tier-immigration',
    name: 'Expat Immigration & Visa Desk',
    audience: 'Individual Expats, Founders & Families',
    usdPrice: '$650',
    vndPrice: '16,500,000 VND',
    billingCycle: 'Starting per single-matter dossier',
    description:
      'Structured fixed-fee representation for Work Permits, Investor Visas (DT), 2-Year Temporary Residence Cards, or family sponsorship.',
    included: [
      'Eligibility & Decree 70 compliance audit',
      'DOLISA labour demand & work permit filing',
      '2-Year TRC & sponsor letter preparation',
      'Direct officer follow-up in Ho Chi Minh City',
    ],
    ctaLabel: 'Select Immigration Scope',
  },
  {
    id: 'tier-fdi-launch',
    name: 'Turnkey FDI Market Entry',
    audience: 'Foreign Investors Launching in Vietnam',
    usdPrice: '$2,400',
    vndPrice: '60,000,000 VND',
    billingCycle: 'Complete incorporation package',
    description:
      'Everything required to incorporate a 100% foreign-owned LLC in Ho Chi Minh City, activate banking, and begin lawful commercial operations.',
    included: [
      'IRC & ERC government registration & stamps',
      '12-month District 1 Virtual Office address included',
      'DICA & current corporate bank account coordination',
      'Initial tax registration, e-invoice & Founder TRC setup',
    ],
    ctaLabel: 'Select FDI Launch Package',
    highlighted: true,
  },
  {
    id: 'tier-corporate-retainer',
    name: 'Monthly Corporate, Tax & HR Counsel',
    audience: 'Operating Foreign Subsidiaries & SMEs',
    usdPrice: '$490',
    vndPrice: '12,400,000 VND',
    billingCycle: 'Per month (scales by headcount & invoices)',
    description:
      'Ongoing Chief Accountant oversight, VAS tax filings, SHUI payroll administration, and general corporate legal advice under one predictable retainer.',
    included: [
      'Monthly VAT, PIT & quarterly CIT declarations',
      'Up to 10 employees payroll & SHUI filings',
      'Bilingual contract review & labour compliance',
      'Dedicated WhatsApp/Zalo partner advisory line',
    ],
    ctaLabel: 'Select Monthly Retainer',
  },
  {
    id: 'tier-dispute',
    name: 'Litigation & Cross-Border Family',
    audience: 'Disputes, Labour Claims & Custody Matters',
    usdPrice: '$1,500',
    vndPrice: '38,000,000 VND',
    billingCycle: 'Initial case filing & representation',
    description:
      'Bespoke legal strategy and courtroom advocacy for commercial debt recovery, contested labour matters, or cross-border divorce and child custody.',
    included: [
      'Full evidentiary audit & litigation risk memo',
      'Formal demand notice or court petition drafting',
      'Mediation & People’s Court / VIAC representation',
      'Enforceable settlement or judgment execution plan',
    ],
    ctaLabel: 'Request Case Evaluation',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    topic: 'FDI & Ownership',
    question: 'Can a foreign investor own 100% of a company in Vietnam without a local partner?',
    answer:
      'Yes—for the majority of sectors including software, consulting, manufacturing, trading, and e-commerce, foreign investors may hold 100% equity under Vietnam’s WTO and FTA commitments. Certain conditional sectors (such as logistics, advertising, or specialized education) require joint-venture ratios or sub-licenses. We map your exact VSIC codes before filing so there are zero ownership surprises.',
  },
  {
    id: 'faq-2',
    topic: 'Virtual Office',
    question: 'Does the Ho Chi Minh City Department of Planning & Investment accept a Virtual Office for FDI setup?',
    answer:
      'Yes, provided the building has legitimate commercial office zoning and a verifiable physical lease dossier—not a residential apartment. Kindle Legal’s District 1 Virtual Office includes full landlord authorization, company signage placement, and on-site tax inspector verification support so your ERC, IRC, and VAT e-invoice activation pass smoothly.',
  },
  {
    id: 'faq-3',
    topic: 'Immigration',
    question: 'What is the difference between an Investor Visa (DT) and a Work Permit + TRC?',
    answer:
      'If you contribute capital directly to a Vietnamese company, you may qualify for a DT Investor Visa (and corresponding TRC valid up to 2–10 years depending on capital tier) while also applying for Work Permit exemption if your contributed capital meets the statutory threshold of VND 3 billion. Foreign executives without qualifying capital require a Work Permit and a 2-year LD Temporary Residence Card.',
  },
  {
    id: 'faq-4',
    topic: 'Family Law',
    question: 'Can an expatriate file for divorce or child custody in Ho Chi Minh City if married abroad?',
    answer:
      'Yes. Under the Law on Marriage and Family 2014, if one spouse is a Vietnamese citizen or both foreign spouses reside and work in Vietnam, the Ho Chi Minh City People’s Court holds jurisdiction. Foreign marriage certificates must undergo consular legalization and certified Vietnamese translation—our family law team handles the entire authentication and court advocacy process.',
  },
  {
    id: 'faq-5',
    topic: 'Tax & Accounting',
    question: 'Do newly formed FDI companies need monthly tax filings even with zero revenue?',
    answer:
      'Yes. Immediately upon Enterprise Registration Certificate issuance, Vietnamese law mandates quarterly VAT/CIT reporting, annual business license tax, and year-end audited financial statements—even when no invoices have been issued. Late or missing nil-filings trigger automatic administrative fines and tax code suspension.',
  },
  {
    id: 'faq-6',
    topic: 'Fees & Timeline',
    question: 'How are legal fees structured and are government stamp duties included?',
    answer:
      'Every engagement is preceded by an itemized written quotation separating Kindle Legal’s fixed professional fee from official state administrative fees. Once your engagement agreement is signed, there are no surprise hourly increments for routine authority queries or progress updates.',
  },
];
