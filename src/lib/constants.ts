export const SHOW_CHANNEL_LOGOS = true;

export const BLOCK_MOBILE = true;

export const NAVBAR_HEIGHT_PX = 82;

export const SECTION_IDS = {
  home: "home",
  challenges: "challenges",
  solutions: "solutions",
  technology: "technology",
  howItWorks: "how-it-works",
  whyStarlight: "why-starlight",
  properties: "properties",
  platform: "platform",
  partnershipTerms: "partnership-terms",
  enquiry: "enquiry",
  faq: "faq",
} as const;

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS];

export interface NavLink {
  label: string;
  href: `#${SectionId}`;
  id: SectionId;
  number: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Solutions", href: `#${SECTION_IDS.solutions}`, id: SECTION_IDS.solutions, number: "01" },
  { label: "How It Works", href: `#${SECTION_IDS.howItWorks}`, id: SECTION_IDS.howItWorks, number: "02" },
  { label: "Technology", href: `#${SECTION_IDS.technology}`, id: SECTION_IDS.technology, number: "03" },
  { label: "Why Starlight", href: `#${SECTION_IDS.whyStarlight}`, id: SECTION_IDS.whyStarlight, number: "04" },
  { label: "FAQ", href: `#${SECTION_IDS.faq}`, id: SECTION_IDS.faq, number: "05" },
];

export interface ExternalLinkItem {
  label: string;
  href: string;
}

export interface ContactPhoneItem {
  name: string;
  display: string;
  href: string;
}

/**
 * Supply real URLs and contact details below to display them in the Footer.
 * Empty values are automatically omitted so no dead links or placeholders appear.
 */
export const SITE_LINKS = {
  contact: {
    websiteLabel: "starlighthotels.in",
    websiteHref: "https://starlighthotels.in",
    email: "info@starlighthotels.in",
    phones: [
      {
        name: "MARAN VAZHUTHY",
        display: "+91 96881 67474",
        href: "tel:+919688167474",
      },
      {
        name: "ILAVARASAN T",
        display: "+91 99944 75443",
        href: "tel:+919994475443",
      },
    ] satisfies ContactPhoneItem[],
    phone: "",
    address: "",
  },
  socials: [
    { label: "LinkedIn", href: "" },
    { label: "Instagram", href: "" },
    { label: "Facebook", href: "" },
    { label: "X", href: "" },
  ] satisfies ExternalLinkItem[],
  platform: [
    { label: "Official Website", href: "https://starlighthotels.in" },
    { label: "Mobile Application", href: "" },
    { label: "Booking Platform", href: "" },
  ] satisfies ExternalLinkItem[],
  legal: [
    { label: "Privacy Policy", href: "" },
    { label: "Terms and Conditions", href: "" },
    { label: "Partnership Terms", href: "" },
  ] satisfies ExternalLinkItem[],
};
