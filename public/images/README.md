# public/images

## Projeler (#projeler) — GERÇEK varlıklar (Prompt #2'de bağlandı)

Proje fotoğrafları `lib/site.ts` → `PROJECTS` içinde gruplanmış durumda.
Dosyalar `.png` uzantılı ama içerik JPEG (tarayıcı sorunsuz açar). Gruplama
ortak ön-eke göre; kapak = grubun `-1` görseli, kalanlar popup slider'ına girer.

Şirket logoları `lib/site.ts` → `companyLogos` map'inde AYRI tutulur
(ekol, 3cenerji, fatGES, ariGES, sinGES, nezGES, cemGES, cenGES, cerGES,
+ derinyapienerji[belirsiz]). #sirketler bunları sonraki adımda kullanacak.
**Eksik:** `denizyatirim` logosu henüz yok.

## Diğer bölümler için bekleyen slot'lar (ImageSlot yer tutucuları)

Bunlar hâlâ placeholder; ilgili prompt'larda gerçek görsel gelecek:

| Dosya         | Oran | Nerede                          |
| ------------- | ---- | ------------------------------- |
| `hero.jpg`    | 16:9 | #hero arka plan (WebGL yuvası)  |
| `about.jpg`   | 4:3  | #hakkimizda görseli             |
