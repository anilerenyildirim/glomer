/**
 * Central site data — nav structure, section ids, and company facts.
 *
 * Section content is intentionally NOT filled here yet (that is the next
 * prompt). Only structural data the layout/nav need lives here now.
 * Anything marked TODO is unverified and must NOT be invented.
 */

export const SITE = {
  name: "Glomer",
  legalName: "Glomer Şirketler Grubu",
  tagline: "Doğaya Saygı, Geleceğe Yatırım",
  foundedYear: 1988,
  // Contact — confirmed real values.
  address: "Yalı, Şimşek Sokak No:13/2, Maltepe 34844, İstanbul, Türkiye",
  phone: "+90 216 352 68 31",
  phoneHref: "tel:+902163526831",
  email: "info@glomer.com.tr",
  emailHref: "mailto:info@glomer.com.tr",
  fax: "+90 216 352 68 32",
  faxHref: "tel:+902163526832",
} as const;

/** Pixels of clearance the sticky nav needs when scrolling to an anchor. */
export const NAV_OFFSET = -84;

/** In-page section ids. Order matters — this is the on-page section order. */
export const SECTION_IDS = {
  hero: "hero",
  about: "hakkimizda",
  projects: "projeler",
  companies: "sirketler",
  contact: "iletisim",
} as const;

/** Legal sections on /kurumsal (KVKK). Shared by the page and the footer. */
export const KURUMSAL_SECTIONS = [
  { id: "aydinlatma", title: "Aydınlatma Metni" },
  { id: "saklama-imha", title: "Kişisel Veri Saklama ve İmha Politikası" },
  { id: "basvuru", title: "Veri Sorumlusuna Başvuru Formu" },
] as const;

export type NavLink = {
  label: string;
  /** For in-page anchors: the section id (without '#'). */
  sectionId?: keyof typeof SECTION_IDS;
  /** For a real route change (not an anchor). */
  href?: string;
};

/** Primary nav. Anchors smooth-scroll to home sections; Kurumsal is a route. */
export const NAV_LINKS: NavLink[] = [
  { label: "Hakkımızda", sectionId: "about" },
  { label: "Projeler", sectionId: "projects" },
  { label: "Şirketler", sectionId: "companies" },
  { label: "İletişim", sectionId: "contact" },
  { label: "Kurumsal", href: "/kurumsal" },
];

/** Anchor href for a section, always rooted at home so it works cross-page. */
export function sectionHref(sectionId: keyof typeof SECTION_IDS): string {
  return `/#${SECTION_IDS[sectionId]}`;
}
