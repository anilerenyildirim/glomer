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

## Bekleyen slot'lar

| Dosya         | Durum                                                  |
| ------------- | ------------------------------------------------------ |
| `about.webp`  | Hazır (WebP). #hakkimizda şu an ImageSlot placeholder. |
| `hero.jpg`    | Yok. #hero WebGL/aurora Prompt #3'te gelecek.          |

## Not — bağlanmamış (stray) dosya
`awazaturkmenistan266arac-6kaliteli.webp` — 266 Araç Otopark projesinin
"kaliteli" 6. görseli gibi görünüyor ama veri modelinde referansı yok.
Wire etmek (266arac-6 yerine) ya da silmek Cali'nin kararı.
