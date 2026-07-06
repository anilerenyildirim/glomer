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

   Note: image files carry a .png extension but are JPEG bytes —
   harmless (browsers sniff content).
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
    cover: "/images/kahramanmarasturkiyegesturk-1.png",
    images: [
      "/images/kahramanmarasturkiyegesturk-1.png",
      "/images/kahramanmarasturkiyegesturk-2.png",
      "/images/kahramanmarasturkiyegesturk-3.png",
      "/images/kahramanmarasturkiyegesturk-4.png",
      "/images/kahramanmarasturkiyegesturk-5.png",
    ],
  },
  {
    id: "ges-darende",
    title: "GES Darende",
    category: "enerji",
    location: "Malatya, Türkiye",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/malatyaturkiyegesdarende-1.png",
    images: [
      "/images/malatyaturkiyegesdarende-1.png",
      "/images/malatyaturkiyegesdarende-2.png",
    ],
  },
  {
    id: "ges-arapgir",
    title: "GES Arapgir",
    category: "enerji",
    location: "Malatya, Türkiye",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/malatyaturkiyegesarapgir-1.png",
    images: [
      "/images/malatyaturkiyegesarapgir-1.png",
      "/images/malatyaturkiyegesarapgir-2.png",
    ],
  },
  {
    id: "gemi-otel",
    title: "5 Yıldızlı Gemi Temalı Otel",
    category: "insaat",
    location: "Awaza, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/awazaturkmenistan5yildizligemitatilkoyu-1.png",
    images: [
      "/images/awazaturkmenistan5yildizligemitatilkoyu-1.png",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-2.png",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-3.png",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-4.png",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-5.png",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-6.png",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-7.png",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-8.png",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-9.png",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-10.png",
      "/images/awazaturkmenistan5yildizligemitatilkoyu-11.png",
    ],
  },
  {
    id: "kultur-turizm-seyilgahi",
    title: "Kültür ve Turizm Seyilgahı",
    category: "insaat",
    location: "Awaza, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/awazaturkmenistankulturveturizmseyilgahı-1.png",
    images: [
      "/images/awazaturkmenistankulturveturizmseyilgahı-1.png",
      "/images/awazaturkmenistankulturveturizmseyilgahı-2.png",
      "/images/awazaturkmenistankulturveturizmseyilgahı-3.png",
      "/images/awazaturkmenistankulturveturizmseyilgahı-4.png",
      "/images/awazaturkmenistankulturveturizmseyilgahı-5.png",
      "/images/awazaturkmenistankulturveturizmseyilgahı-6.png",
      "/images/awazaturkmenistankulturveturizmseyilgahı-7.png",
      "/images/awazaturkmenistankulturveturizmseyilgahı-8.png",
      "/images/awazaturkmenistankulturveturizmseyilgahı-9.png",
      "/images/awazaturkmenistankulturveturizmseyilgahı-10.png",
      "/images/awazaturkmenistankulturveturizmseyilgahı-11.png",
      "/images/awazaturkmenistankulturveturizmseyilgahı-12.png",
      "/images/awazaturkmenistankulturveturizmseyilgahı-13.png",
      "/images/awazaturkmenistankulturveturizmseyilgahı-14.png",
    ],
  },
  {
    id: "askabat-tatil-koyu",
    title: "Aşkabat Tatil Köyü",
    category: "insaat",
    location: "Awaza, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/awazaturkmenistanaskabattatilkoyu-1.png",
    images: [
      "/images/awazaturkmenistanaskabattatilkoyu-1.png",
      "/images/awazaturkmenistanaskabattatilkoyu-2.png",
      "/images/awazaturkmenistanaskabattatilkoyu-3.png",
      "/images/awazaturkmenistanaskabattatilkoyu-4.png",
      "/images/awazaturkmenistanaskabattatilkoyu-5.png",
      "/images/awazaturkmenistanaskabattatilkoyu-6.png",
      "/images/awazaturkmenistanaskabattatilkoyu-7.png",
      "/images/awazaturkmenistanaskabattatilkoyu-8.png",
      "/images/awazaturkmenistanaskabattatilkoyu-9.png",
      "/images/awazaturkmenistanaskabattatilkoyu-10.png",
    ],
  },
  {
    id: "otopark-266",
    title: "266 Araç Kapasiteli Çok Katlı Otopark",
    category: "insaat",
    location: "Awaza, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/awazaturkmenistan266arac-1.png",
    images: [
      "/images/awazaturkmenistan266arac-1.png",
      "/images/awazaturkmenistan266arac-2.png",
      "/images/awazaturkmenistan266arac-3.png",
      "/images/awazaturkmenistan266arac-4.png",
      "/images/awazaturkmenistan266arac-5.png",
      "/images/awazaturkmenistan266arac-6.png",
    ],
  },
  {
    id: "konut-5blok-180",
    title: "5 Blok 180 Daire 20 Mağaza Konut Sitesi",
    category: "insaat",
    location: "Aşkabat, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/askabatturkmenistan5blok180daire-1.png",
    images: [
      "/images/askabatturkmenistan5blok180daire-1.png",
      "/images/askabatturkmenistan5blok180daire-2.png",
      "/images/askabatturkmenistan5blok180daire-3.png",
      "/images/askabatturkmenistan5blok180daire-4.png",
      "/images/askabatturkmenistan5blok180daire-5.png",
      "/images/askabatturkmenistan5blok180daire-6.png",
    ],
  },
  {
    // Files are named "12kat120daire" but the confirmed count is 102.
    id: "rezidans-12kat-102",
    title: "12 Kat 102 Daire Rezidans",
    category: "insaat",
    location: "Aşkabat, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/askabatturkmenistan12kat120daire-1.png",
    images: [
      "/images/askabatturkmenistan12kat120daire-1.png",
      "/images/askabatturkmenistan12kat120daire-2.png",
      "/images/askabatturkmenistan12kat120daire-3.png",
      "/images/askabatturkmenistan12kat120daire-4.png",
    ],
  },
  {
    id: "rezidans-12kat-36",
    title: "12 Kat 36 Daire Rezidans",
    category: "insaat",
    location: "Aşkabat, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/askabatturkmenistan12kat36daire-1.png",
    images: [
      "/images/askabatturkmenistan12kat36daire-1.png",
      "/images/askabatturkmenistan12kat36daire-2.png",
      "/images/askabatturkmenistan12kat36daire-3.png",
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
    cover: "/images/askabatturkmenistan2blok72daire-1.png",
    images: [
      "/images/askabatturkmenistan2blok72daire-1.png",
      "/images/askabatturkmenistan2blok72daire-2.png",
      "/images/askabatturkmenistan2blok72daire-3.png",
      "/images/askabatturkmenistan2blok72daire-4.png",
    ],
  },
  {
    // The "2-" prefixed group = the separate "2 Blok Kat 72 Daire" project.
    id: "konut-2blok-72",
    title: "2 Blok Kat 72 Daire Konut",
    category: "insaat",
    location: "Aşkabat, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/2-askabatturkmenistan2blok72daire-1.png",
    images: [
      "/images/2-askabatturkmenistan2blok72daire-1.png",
      "/images/2-askabatturkmenistan2blok72daire-2.png",
      "/images/2-askabatturkmenistan2blok72daire-3.png",
    ],
  },
  {
    id: "konut-4kat-40",
    title: "4 Kat 40 Daire Konut",
    category: "insaat",
    location: "Aşkabat, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/askabatturkmenistan4kat40daire-1.png",
    images: [
      "/images/askabatturkmenistan4kat40daire-1.png",
      "/images/askabatturkmenistan4kat40daire-2.png",
      "/images/askabatturkmenistan4kat40daire-3.png",
      "/images/askabatturkmenistan4kat40daire-4.png",
    ],
  },
  {
    id: "konut-4kat-36",
    title: "4 Kat 36 Daire Konut",
    category: "insaat",
    location: "Aşkabat, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/askabatturkmenistan4kat36daire-1.png",
    images: [
      "/images/askabatturkmenistan4kat36daire-1.png",
      "/images/askabatturkmenistan4kat36daire-2.png",
    ],
  },
  {
    // Confirmed by Cali: "2 Blok 4 Kat 36 Daire Konut".
    id: "konut-2blok-4kat-36",
    title: "2 Blok 4 Kat 36 Daire Konut",
    category: "insaat",
    location: "Aşkabat, Türkmenistan",
    description: "TODO_DESCRIPTION", // TODO: kısa açıklama (Cali dolduracak)
    cover: "/images/askabatturkmenistan2blok-1.png",
    images: [
      "/images/askabatturkmenistan2blok-1.png",
      "/images/askabatturkmenistan2blok-2.png",
      "/images/askabatturkmenistan2blok-3.png",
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
