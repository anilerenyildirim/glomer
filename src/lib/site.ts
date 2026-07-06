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

/* ============================================================
   Projects (#projeler)
   Built from the real assets in public/images/. Titles matched to
   the known project pool; where a filename didn't give a clear
   signal, title is "TODO_TITLE" (NOT invented). Descriptions are
   "TODO_DESCRIPTION" placeholders for Cali to fill.

   Note: project photos are WebP (converted via scripts/convert-images.mjs).
   Company logos remain PNG (see companyLogos).
   ============================================================ */

export type ProjectCategory = "insaat" | "enerji";

export type Project = {
  id: string;
  title: string; // "TODO_TITLE" when the source filename was ambiguous
  category: ProjectCategory;
  location: string;
  description: string; // "TODO_DESCRIPTION" placeholder for now
  cover: string; // grid cover — first image of the group
  images: string[]; // full slider set, natural order
};

export const PROJECTS: Project[] = [
  {
    id: "ges-turk",
    title: "GES Türk",
    category: "enerji",
    location: "Kahramanmaraş, Türkiye",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/kahramanmarasturkiyegesturk-1.webp",
    images: [
      "/images/kahramanmarasturkiyegesturk-1.webp",
      "/images/kahramanmarasturkiyegesturk-2.webp",
      "/images/kahramanmarasturkiyegesturk-3.webp",
      "/images/kahramanmarasturkiyegesturk-4.webp",
      "/images/kahramanmarasturkiyegesturk-5.webp",
    ],
  },
  {
    id: "ges-darende",
    title: "GES Darende",
    category: "enerji",
    location: "Malatya, Türkiye",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/malatyaturkiyegesdarende-1.webp",
    images: [
      "/images/malatyaturkiyegesdarende-1.webp",
      "/images/malatyaturkiyegesdarende-2.webp",
    ],
  },
  {
    id: "ges-arapgir",
    title: "GES Arapgir",
    category: "enerji",
    location: "Malatya, Türkiye",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/malatyaturkiyegesarapgir-1.webp",
    images: [
      "/images/malatyaturkiyegesarapgir-1.webp",
      "/images/malatyaturkiyegesarapgir-2.webp",
    ],
  },
  {
    id: "gemi-otel",
    title: "5 Yıldızlı Gemi Temalı Otel",
    category: "insaat",
    location: "Awaza, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/awazaturkmenistan5yildizligemitatilkoyu-1.webp",
    images: [
      "/images/awazaturkmenistan5yildizligemitatilkoyu-1.webp",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-2.webp",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-3.webp",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-4.webp",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-5.webp",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-6.webp",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-7.webp",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-8.webp",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-9.webp",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-10.webp",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-11.webp",
    ],
  },
  {
    id: "kultur-turizm-seyilgahi",
    title: "Kültür ve Turizm Seyilgahı",
    category: "insaat",
    location: "Awaza, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/awazaturkmenistankulturveturizmseyilgahı-1.webp",
    images: [
      "/images/awazaturkmenistankulturveturizmseyilgahı-1.webp",
      "/images/awazaturkmenistankulturveturizmseyilgahı-2.webp",
      "/images/awazaturkmenistankulturveturizmseyilgahı-3.webp",
      "/images/awazaturkmenistankulturveturizmseyilgahı-4.webp",
      "/images/awazaturkmenistankulturveturizmseyilgahı-5.webp",
      "/images/awazaturkmenistankulturveturizmseyilgahı-6.webp",
      "/images/awazaturkmenistankulturveturizmseyilgahı-7.webp",
      "/images/awazaturkmenistankulturveturizmseyilgahı-8.webp",
      "/images/awazaturkmenistankulturveturizmseyilgahı-9.webp",
      "/images/awazaturkmenistankulturveturizmseyilgahı-10.webp",
      "/images/awazaturkmenistankulturveturizmseyilgahı-11.webp",
      "/images/awazaturkmenistankulturveturizmseyilgahı-12.webp",
      "/images/awazaturkmenistankulturveturizmseyilgahı-13.webp",
      "/images/awazaturkmenistankulturveturizmseyilgahı-14.webp",
    ],
  },
  {
    id: "askabat-tatil-koyu",
    title: "Aşkabat Tatil Köyü",
    category: "insaat",
    location: "Awaza, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/awazaturkmenistanaskabattatilkoyu-1.webp",
    images: [
      "/images/awazaturkmenistanaskabattatilkoyu-1.webp",
      "/images/awazaturkmenistanaskabattatilkoyu-2.webp",
      "/images/awazaturkmenistanaskabattatilkoyu-3.webp",
      "/images/awazaturkmenistanaskabattatilkoyu-4.webp",
      "/images/awazaturkmenistanaskabattatilkoyu-5.webp",
      "/images/awazaturkmenistanaskabattatilkoyu-6.webp",
      "/images/awazaturkmenistanaskabattatilkoyu-7.webp",
      "/images/awazaturkmenistanaskabattatilkoyu-8.webp",
      "/images/awazaturkmenistanaskabattatilkoyu-9.webp",
      "/images/awazaturkmenistanaskabattatilkoyu-10.webp",
    ],
  },
  {
    id: "otopark-266",
    title: "266 Araç Kapasiteli Çok Katlı Otopark",
    category: "insaat",
    location: "Awaza, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/awazaturkmenistan266arac-1.webp",
    images: [
      "/images/awazaturkmenistan266arac-1.webp",
      "/images/awazaturkmenistan266arac-2.webp",
      "/images/awazaturkmenistan266arac-3.webp",
      "/images/awazaturkmenistan266arac-4.webp",
      "/images/awazaturkmenistan266arac-5.webp",
      "/images/awazaturkmenistan266arac-6.webp",
    ],
  },
  {
    id: "konut-5blok-180",
    title: "5 Blok 180 Daire 20 Mağaza Konut Sitesi",
    category: "insaat",
    location: "Aşkabat, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/askabatturkmenistan5blok180daire-1.webp",
    images: [
      "/images/askabatturkmenistan5blok180daire-1.webp",
      "/images/askabatturkmenistan5blok180daire-2.webp",
      "/images/askabatturkmenistan5blok180daire-3.webp",
      "/images/askabatturkmenistan5blok180daire-4.webp",
      "/images/askabatturkmenistan5blok180daire-5.webp",
      "/images/askabatturkmenistan5blok180daire-6.webp",
    ],
  },
  {
    // Files are named "12kat120daire" but the confirmed count is 102.
    id: "rezidans-12kat-102",
    title: "12 Kat 102 Daire Rezidans",
    category: "insaat",
    location: "Aşkabat, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/askabatturkmenistan12kat120daire-1.webp",
    images: [
      "/images/askabatturkmenistan12kat120daire-1.webp",
      "/images/askabatturkmenistan12kat120daire-2.webp",
      "/images/askabatturkmenistan12kat120daire-3.webp",
      "/images/askabatturkmenistan12kat120daire-4.webp",
    ],
  },
  {
    id: "rezidans-12kat-36",
    title: "12 Kat 36 Daire Rezidans",
    category: "insaat",
    location: "Aşkabat, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/askabatturkmenistan12kat36daire-1.webp",
    images: [
      "/images/askabatturkmenistan12kat36daire-1.webp",
      "/images/askabatturkmenistan12kat36daire-2.webp",
      "/images/askabatturkmenistan12kat36daire-3.webp",
    ],
  },
  {
    // Two DISTINCT projects share the "72daire" name; the "2-" prefix is a
    // deliberate second project (confirmed). Base group = "Kat 72 Daire".
    id: "konut-kat72",
    title: "Kat 72 Daire Konut",
    category: "insaat",
    location: "Aşkabat, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/askabatturkmenistan2blok72daire-1.webp",
    images: [
      "/images/askabatturkmenistan2blok72daire-1.webp",
      "/images/askabatturkmenistan2blok72daire-2.webp",
      "/images/askabatturkmenistan2blok72daire-3.webp",
      "/images/askabatturkmenistan2blok72daire-4.webp",
    ],
  },
  {
    // The "2-" prefixed group = the separate "2 Blok Kat 72 Daire" project.
    id: "konut-2blok-72",
    title: "2 Blok Kat 72 Daire Konut",
    category: "insaat",
    location: "Aşkabat, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/2-askabatturkmenistan2blok72daire-1.webp",
    images: [
      "/images/2-askabatturkmenistan2blok72daire-1.webp",
      "/images/2-askabatturkmenistan2blok72daire-2.webp",
      "/images/2-askabatturkmenistan2blok72daire-3.webp",
    ],
  },
  {
    id: "konut-4kat-40",
    title: "4 Kat 40 Daire Konut",
    category: "insaat",
    location: "Aşkabat, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/askabatturkmenistan4kat40daire-1.webp",
    images: [
      "/images/askabatturkmenistan4kat40daire-1.webp",
      "/images/askabatturkmenistan4kat40daire-2.webp",
      "/images/askabatturkmenistan4kat40daire-3.webp",
      "/images/askabatturkmenistan4kat40daire-4.webp",
    ],
  },
  {
    id: "konut-4kat-36",
    title: "4 Kat 36 Daire Konut",
    category: "insaat",
    location: "Aşkabat, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/askabatturkmenistan4kat36daire-1.webp",
    images: [
      "/images/askabatturkmenistan4kat36daire-1.webp",
      "/images/askabatturkmenistan4kat36daire-2.webp",
    ],
  },
  {
    // Confirmed by Cali: "2 Blok 4 Kat 36 Daire Konut".
    id: "konut-2blok-4kat-36",
    title: "2 Blok 4 Kat 36 Daire Konut",
    category: "insaat",
    location: "Aşkabat, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/askabatturkmenistan2blok-1.webp",
    images: [
      "/images/askabatturkmenistan2blok-1.webp",
      "/images/askabatturkmenistan2blok-2.webp",
      "/images/askabatturkmenistan2blok-3.webp",
    ],
  },
];

/* ============================================================
   Company logos (#sirketler — used in a LATER prompt, not rendered now).
   Kept separate from PROJECTS. Confirmed ordered list of 10 (Cali).
   `name` display labels finalize in the #sirketler step. Files carry a .png
   ext but are JPEG bytes (harmless).
   ============================================================ */
export type CompanyLogo = { key: string; name: string; logo: string };

export const companyLogos: CompanyLogo[] = [
  { key: "ekol", name: "EKOL", logo: "/images/ekolmuhendislik.png" },
  { key: "3cenerji", name: "3C Enerji", logo: "/images/3cenerji.png" },
  { key: "derinyapienerji", name: "Derin Yapı Enerji", logo: "/images/derinyapienerji.png" },
  { key: "fatges", name: "fatGES", logo: "/images/fatGES.png" },
  { key: "ariges", name: "arıGES", logo: "/images/ariGES.png" },
  { key: "singes", name: "sinGES", logo: "/images/sinGES.png" },
  { key: "nezges", name: "nezGES", logo: "/images/nezGES.png" },
  { key: "cemges", name: "cemGES", logo: "/images/cemGES.png" },
  { key: "cenges", name: "cenGES", logo: "/images/cenGES.png" },
  { key: "cerges", name: "cerGES", logo: "/images/cerGES.png" },
];
