export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://vp-info-solutions-theta.vercel.app";

export const COMPANY_INFO = {
  name: "VINODA PRABHAKAR INFO SOLUTIONS PVT. LTD.",
  shortName: "VP Info Solutions",
  founders: "Mr. HR Prabhakar & Mrs. Vinoda Prabhakar",
  experience: "28+ Years of Industry Leadership",
  subServicesTagline: "Tally Prime Services • GST & Income Tax • VP Law Firm • HR & Staffing Services • Media House",
  phone: "+91 98452 28316",
  email: "hrmanager@vpinfosolutions.com",
  careerEmail: "careeratvpinfo@vpinfosolutions.com",
  hrEmail: "hrmanager@vpinfosolutions.com",
  careersEmail: "careeratvpinfo@vpinfosolutions.com",
  registeredOffice: "238, Vaibhav Sadan, 12th Main, NRI Layout, Kalkere Extn, Horamavu Post, Bengaluru – 560043",
  branch1: "209, 9th A Main Rd, HRBR Layout 1st Block, HRBR Layout, Kalyan Nagar, Bengaluru, Karnataka – 560043",
  address: "238, Vaibhav Sadan, 12th Main, NRI Layout, Kalkere Extn, Horamavu Post, Bengaluru – 560043",
  workingHours: "Monday – Saturday: 9:30 AM – 5:30 PM",
  sundayStatus: "Closed",
  whatsappNumber: "+919845228316",
  whatsappMessage: "Hello, I would like to enquire about your corporate services.",
  socials: {
    facebookCorporate: "https://www.facebook.com/share/18qyHmcjwW/?mibextid=wwXIfr",
    instagramCorporate: "https://www.instagram.com/vpinfosolutions",
    instagramMedia: "https://www.instagram.com/sakkat_suddi",
    youtubeMedia: "https://youtube.com/@sakkatsuddi?si=rPtevYoq-bfhoQSt",
  },
};

export function getWhatsAppUrl(message?: string): string {
  const cleanNumber = COMPANY_INFO.whatsappNumber.replace(/[^0-9]/g, "");
  const text = message && message.trim() ? message.trim() : COMPANY_INFO.whatsappMessage;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

export const SOCIAL_CHANNELS = [
  {
    platform: "Facebook",
    title: "VP Info Solutions",
    handle: "VP Info Solutions",
    url: "https://www.facebook.com/share/18qyHmcjwW/?mibextid=wwXIfr",
    category: "Corporate",
  },
  {
    platform: "Instagram",
    title: "VP Info Solutions",
    handle: "@vpinfosolutions",
    url: "https://www.instagram.com/vpinfosolutions",
    category: "Corporate",
  },
  {
    platform: "Instagram",
    title: "Sakkat Suddi",
    handle: "@sakkat_suddi",
    url: "https://www.instagram.com/sakkat_suddi",
    category: "Media House",
  },
  {
    platform: "YouTube",
    title: "Sakkat Suddi",
    handle: "@sakkatsuddi",
    url: "https://youtube.com/@sakkatsuddi?si=rPtevYoq-bfhoQSt",
    category: "Media Production Channel",
  },
];

export const CORE_VERTICALS = [
  {
    id: "tally-prime",
    title: "1. Tally Prime Services",
    name: "Tally Prime Services",
    shortTitle: "Tally Prime",
    href: "/services/tally-prime",
    tagline: "Licensing, custom TDL solutions, cloud hosting, GST integration, data migration, and technical support.",
    features: [
      "New Tally licenses & TSS renewals",
      "Tally setup, configuration & implementation",
      "Company creation & structured data management",
      "Custom TDL modules & user support",
      "Data migration & financial year-end closing",
      "Tally Cloud remote access & server hosting",
    ],
    icon: "ReceiptText",
  },
  {
    id: "audit-accounting",
    title: "2. GST & Income Tax",
    name: "GST & Income Tax",
    shortTitle: "GST & Income Tax",
    href: "/services/audit-accounting",
    tagline: "Statutory audits, tax filing, bank reconciliation, financial statements, and monthly MIS reporting.",
    features: [
      "Books of accounts maintenance & ledger reviews",
      "Audit and tax audit support (Income Tax & GST)",
      "Bank reconciliation & monthly MIS generation",
      "Accounts finalization, P&L & Balance Sheet prep",
    ],
    icon: "Calculator",
  },
  {
    id: "vp-law-firm",
    title: "3. VP Law Firm",
    name: "VP Law Firm",
    shortTitle: "Law Firm",
    href: "/services/law-firm",
    tagline: "High Court litigation, GST & Tax Tribunals, civil disputes, property registration, and corporate counsel.",
    features: [
      "Civil litigation & commercial contract disputes",
      "GST Tribunal & Income Tax Tribunal matters",
      "High Court litigation & writ petitions",
      "Legal advice, property registrations & documentation",
    ],
    icon: "Scale",
  },
  {
    id: "hr-services",
    title: "4. HR & Staffing Services",
    name: "HR & Staffing Services",
    shortTitle: "HR & Staffing",
    href: "/services/hr-services",
    tagline: "End-to-end recruitment, staffing, payroll processing, statutory labour compliance, and workforce management.",
    features: [
      "Talent acquisition, recruitment & executive staffing",
      "Payroll processing & complex salary structuring",
      "Employee onboarding, documentation & HR policies",
      "Statutory labour compliance (PF, ESIC, PT)",
      "Corporate Payroll & Talent Management",
    ],
    icon: "Users",
  },
  {
    id: "media-house",
    title: "5. Media House",
    name: "Media House",
    shortTitle: "Media & Production",
    href: "/services/media-house",
    tagline: "Commercial ad production, digital documentaries, podcasts, TV & print campaigns, FM radio jingles.",
    features: [
      "Advertisement creation & TV commercial shoots",
      "Digital documentaries & podcast production",
      "Corporate profile video creation",
      "TV channel, newspaper & FM radio jingles",
      "Branding & digital/social media promotion",
    ],
    icon: "Megaphone",
  },
];

// Preserving legacy alias for components that import DIVISIONS
export const DIVISIONS = CORE_VERTICALS;

export const ENQUIRY_SERVICES = [
  "GST & Income Tax",
  "GST Appeals",
  "GST Registration",
  "GST Returns Filing",
  "HR & Staffing Services",
  "Income Tax Appeals",
  "Income Tax Filing",
  "Media House",
  "Tally Prime Services",
  "VP Law Firm",
];

export const NAV_LINKS = [
  { label: "HOME", href: "/" },
  {
    label: "SERVICES",
    href: "/services",
    submenu: CORE_VERTICALS.map((v) => ({
      label: v.name,
      href: v.href,
      summary: v.tagline,
    })),
  },
  { label: "OUR CLIENTS", href: "/our-clients" },
  { label: "ABOUT US", href: "/about-us" },
  { label: "EVENTS", href: "/events" },
  { label: "CAREERS", href: "/careers" },
  { label: "CONTACT US", href: "/contact-us" },
];

export const ESTEEMED_CLIENTS = [
  {
    name: "Reserve Bank of India",
    category: "Central Banking Institution",
    type: "Regulatory",
    logo: "/clients/rbi-logo.jpg",
  },
  {
    name: "Income Tax Department",
    category: "Revenue & Direct Tax Body",
    type: "Government Department",
    logo: "/clients/income-tax-logo.png",
  },
  {
    name: "Public Works Dept (PWD)",
    category: "Government of Karnataka",
    type: "State Department",
    logo: "/clients/pwd-karnataka-logo.jpg",
  },
  {
    name: "Dept of Social Welfare",
    category: "Government of Karnataka",
    type: "State Department",
    logo: "/clients/social-welfare-karnataka-logo.jpg",
  },
  {
    name: "Edu Tel Advance Campus",
    category: "Educational Infrastructure",
    type: "Corporate",
    logo: "/clients/edutel-logo.jpg",
  },
  {
    name: "Central Board of Indirect Taxes",
    category: "CBIC Tax Governance",
    type: "Government Department",
    logo: "/clients/cbic-logo.webp",
  },
  {
    name: "Commercial Tax Officers Assoc.",
    category: "Karnataka Officer Association",
    type: "Officer Association",
    logo: "/clients/commercial-tax-officers-assoc-logo.jpg",
  },
  {
    name: "Commercial Tax Department",
    category: "Government of Karnataka",
    type: "State Department",
    logo: "/clients/commercial-dept-karnataka-logo.jpg",
  },
  {
    name: "SDLG Hong Kong",
    category: "Multinational Enterprise",
    type: "Multinational Corporate",
    logo: "/clients/sdlg-hong-kong.png",
  },
];

export const CAREER_OPENINGS = [
  {
    title: "Tally & Cloud Specialist – Sales, Implementation, Support & Customization",
    department: "Tally Prime & Cloud Services",
    qualifications: "BE / B.Com / Any Degree",
  },
  {
    title: "Audit Associate (Statutory & Tax)",
    department: "GST & Income Tax",
    qualifications: "B.Com / CA Inter, MIS & Finalization skill",
  },
  {
    title: "Legal Associate (Court & Tribunal)",
    department: "VP Law Firm",
    qualifications: "LL.B / LL.M, Drafting & Case Filing",
  },
  {
    title: "HR & Staffing Executive",
    department: "HR & Staffing Services",
    qualifications: "MBA (HR) / Any Degree, Recruitment & Staffing",
  },
  {
    title: "Media Content Creator / Video Editor",
    department: "Media House",
    qualifications: "Portfolio in Ad Shoots & Podcasts",
  },
];

export const FOOTER_QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Clients", href: "/our-clients" },
  { label: "About Us", href: "/about-us" },
  { label: "Events", href: "/events" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
];
