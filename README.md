# Glomer — Kurumsal Landing (Demo)

Glomer Şirketler Grubu için pitch amaçlı tek sayfa demo landing page.
1988 köklü holding; ana faaliyetler **inşaat** (Türkmenistan) ve
**yenilenebilir enerji / GES** (Türkiye). Slogan: _"Doğaya Saygı, Geleceğe
Yatırım"._

> Durum: **iskele + tasarım sistemi + boş section'lar** kuruldu. İçerik
> doldurma ve ağır animasyonlar (hero WebGL, sayaçlar) sonraki adımlarda.

## Stack

| Katman         | Seçim                                             |
| -------------- | ------------------------------------------------- |
| Framework      | Next.js 16 (App Router) + TypeScript              |
| Stil           | Tailwind CSS v4 (`@theme` token'ları)             |
| UI tabanı      | shadcn/ui (`base-nova` style, Base UI) + lucide   |
| Component CDN  | React Bits & Skiper UI (shadcn CLI ile çekilecek) |
| Animasyon      | Motion (framer-motion) — seçici                   |
| Smooth scroll  | Lenis (`lenis/react`)                             |
| Deploy         | Cloudflare Pages — static export (`output: export`) |

## Komutlar

```bash
npm run dev     # geliştirme (http://localhost:3000)
npm run build   # static export → out/ klasörü
npm run lint    # eslint
```

`next build` doğrudan `out/` üretir (`next.config.ts` → `output: "export"`,
`images.unoptimized`, `trailingSlash`).

### Ortam değişkeni (iletişim formu)

İletişim formu Web3Forms kullanır. `.env.example`'ı `.env.local` olarak
kopyalayıp anahtarı girin:

```bash
cp .env.example .env.local
# NEXT_PUBLIC_WEB3FORMS_KEY=<web3forms.com'dan alınan key>
```

Anahtar tanımlı değilse form güvenli şekilde hata mesajı gösterir (çökme yok).
Deploy'da bu değişken **Cloudflare Pages → Settings → Environment variables**
altına da eklenmelidir (Production + Preview).

## Yapı

```
src/
  app/
    layout.tsx            # fontlar (Fraunces + Figtree), MotionConfig, Nav+Footer shell
    page.tsx              # tek sayfa — 5 section'ı dizer
    globals.css           # tasarım token'ları (renk/tip/spacing/motion) + shadcn temaları
    kurumsal/page.tsx     # AYRI route, noindex — 3 hukuki blok (KVKK), Lorem placeholder
  components/
    layout/
      SiteNav.tsx         # sticky nav: hero'da transparan → scroll'da solid/blur
      SiteFooter.tsx      # tüm sayfalarda footer (koyu zemin)
      SmoothScroll.tsx    # Lenis provider + cross-page hash scroll
    sections/
      Hero.tsx            # #hero        (koyu, tam ekran; WebGL yuvası TODO)
      Hakkimizda.tsx      # #hakkimizda  (metin + istatistik sayaçları)
      Projeler.tsx        # #projeler    (filtrelenebilir galeri: Tümü/İnşaat/Enerji)
      Sirketler.tsx       # #sirketler   (şirket kartları + GES ailesi grubu)
      Iletisim.tsx        # #iletisim    (Web3Forms formu + adres/tel/faks/email)
    ui/
      ImageSlot.tsx       # isimli görsel yer tutucu (dosya adı + oran etiketi)
      Reveal.tsx          # scroll-reveal sarmalayıcı (bir kez, reduced-motion güvenli)
      SectionLink.tsx     # içerik içi anchor (Lenis smooth-scroll)
  lib/
    site.ts               # nav yapısı, section id'leri, şirket verileri, sabitler
    utils.ts              # cn()
public/
  images/README.md        # tüm görsel yuvalarının listesi (dosya + oran)
```

### Tasarım sistemi

Tüm token'lar `src/app/globals.css` içinde CSS custom property olarak durur ve
Tailwind v4 `@theme` ile utility'lere bağlanır. Hibrit palet: koyu hero →
açık içerik → koyu footer. Motion token'ları (`--dur-*`, `--ease-out`) ve
`prefers-reduced-motion` guard'ı baştan kurulu. Fontlar: başlık **Fraunces**
(değişken serif), gövde **Figtree** (sans) — ikisi de `latin-ext` ile Türkçe
karakter destekli.

### React Bits / Skiper UI component çekme

shadcn CLI kurulu ve doğrulandı (test component çekilip silindi). Section
bazında karar verildikçe:

```bash
# React Bits  (variant: <Name>-TS-TW)
npx shadcn@latest add "https://reactbits.dev/r/SplitText-TS-TW"

# Skiper UI   (kayıt URL'ini component sayfasından alın)
npx shadcn@latest add "https://skiper-ui.com/registry/<component>.json"
```

## Deploy — Cloudflare Pages

Static export olduğu için özel bir adapter gerekmez; `out/` klasörünü
serve etmek yeterli. Cloudflare her push'ta otomatik `*.pages.dev` URL'i +
geçerli SSL verir.

**A) Dashboard (Git bağlı, önerilen — Cali bağlayacak):**

1. Repo'yu GitHub/GitLab'a push edin (aşağıya bakın).
2. Cloudflare Pages → **Create application → Connect to Git** → bu repo.
3. Build ayarları:
   - Framework preset: **Next.js (Static HTML Export)** _(veya None)_
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. **Environment variables** → `NEXT_PUBLIC_WEB3FORMS_KEY` ekleyin (form için).
5. Save & Deploy. Sonraki her push otomatik deploy olur.

Repo lokalde `git init` + ilk commit ile hazır. Remote yoksa push için:

```bash
# GitHub'da boş bir repo oluşturduktan sonra:
git remote add origin git@github.com:<kullanici>/<repo>.git   # veya https://...
git branch -M main
git push -u origin main
```

**B) CLI (Wrangler, hızlı tek seferlik):**

```bash
npm run build
npx wrangler pages deploy out --project-name glomer
```

> Not: 404 sayfası `out/404.html` olarak üretilir; Cloudflare Pages bunu
> otomatik kullanır. `trailingSlash: true` olduğu için rotalar `/kurumsal/`
> biçiminde çalışır.

## Bilinçli olarak eksik bırakılanlar (stub / TODO)

- **İçerik**: tüm section metinleri placeholder (`[... sonraki adımda]`).
- **Görseller**: `ImageSlot` yer tutucuları — gerçek dosyalar `public/images/`.
- **Hero efekti**: `[data-hero-canvas]` yuvası boş (Three.js sonraki adım).
- **Sayaçlar**: istatistik sayıları statik (count-up animasyonu sonra).
- **EKOL sektörü** ve şirket açıklamaları: `lib/site.ts` içinde TODO.
- **Hukuki metinler**: `/kurumsal` blokları Lorem — gerçek KVKK metinleri sonra.

**Bu adımda tamamlananlar:** iletişim formu (Web3Forms, loading/success/error
durumları + honeypot); gerçek iletişim bilgileri (adres/telefon/faks/e-posta,
tıklanabilir) hem `#iletisim` hem footer'da; `.gitignore` + ilk git commit.

> Prod notu: form ileride **Resend + Cloudflare Pages Function**'a taşınacak
> (domain doğrulaması gerektiğinde). Şimdilik Web3Forms.
