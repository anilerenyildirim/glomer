# public/images

## Projeler (#projeler) — GERÇEK varlıklar (WebP)

Proje fotoğrafları **WebP**'ye çevrildi (`scripts/convert-images.mjs`,
quality 80, max genişlik 2000px). Kaynak PNG'ler kaldırıldı. `lib/site.ts` →
`PROJECTS` bunlara referans verir. Kapak = grubun `-1` görseli, kalanlar popup
slider'ına girer.

Şirket logoları **PNG kalır** (küçük + şeffaflık) — `lib/site.ts` →
`companyLogos` map'inde AYRI: ekol, 3cenerji, derinyapienerji, fatGES, ariGES,
sinGES, nezGES, cemGES, cenGES, cerGES. #sirketler bunları sonraki adımda
kullanacak.

## Hero (#hero) — imleçle inşaat↔enerji split

- Enerji (taban katman): `kahramanmarasturkiyegesturk-1.webp`
- İnşaat (üst/clip katman): `awazaturkmenistan266arac-6kaliteli.webp`
  (önceki "stray" dosya — artık hero'da kullanılıyor).

## Hakkımızda (#hakkimizda)

- `about.webp` — gerçek görsel olarak yerleşti (4:3, object-cover).
