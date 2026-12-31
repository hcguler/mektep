# Ayet Ayet Arapça

Kur'an'ı mushaf sırasıyla, sayfa sayfa okurken Arapça öğreten uygulama. Her sayfada o sayfada ilk kez
geçen kelimeler, ekler, kalıplar, deyimler ve dil bilgisi konuları öğretilir; ardından aralıklı tekrar.
Yayın adresi: https://hcguler.github.io/mektep/arapca/ · Plan: `docs/planlar/ayet-ayet-arapca.md`

Yayında: başlangıç dersi, **1. cüz** (21 sayfa, Fâtiha ve Bakara 1–141) **2. cüz** (20 sayfa, Bakara 142–252) **3. cüz** (21 sayfa, Bakara 253 – Âl-i İmrân 100; 62. sayfa 3:92 ile başladığı için tamamı bu cüzdedir), **4. cüz** (19 sayfa, Âl-i İmrân 101 – Nisâ 23), **5. cüz** (20 sayfa, Nisâ 24–147) **6. cüz** (20 sayfa, Nisâ 148 – Mâide 83; 121. sayfa 5:78 ile başladığı için 5:82–83 de bu cüzdedir), **7. cüz** (20 sayfa, Mâide 84 – En'âm 110), **8. cüz** (20 sayfa, En'âm 111 – A'râf 87), **9. cüz** (20 sayfa, A‘râf 88 – Enfâl 40), **10. cüz** (20 sayfa, Enfâl 41 – Tevbe 93), **11. cüz** (20 sayfa, Tevbe 94 – Hûd 5), **12. cüz** (20 sayfa, Hûd 6 – Yûsuf 52), **13. cüz** (20 sayfa, Yûsuf 53 – İbrâhîm 52), **14. cüz** (20 sayfa, Hicr 1 – Nahl 128), **15. cüz** (20 sayfa, İsrâ 1 – Kehf 74), **16. cüz** (20 sayfa, Kehf 75 – Tâhâ 135), **17. cüz** (20 sayfa, Enbiyâ 1 – Hac 78), **18. cüz** (20 sayfa, Mü’minûn 1 – Furkān 20), **19. cüz** (20 sayfa, Furkān 21 – Neml 55), **20. cüz** (20 sayfa, Neml 56 – Ankebût 45), **21. cüz** (20 sayfa, Ankebût 46 – Ahzâb 30), **22. cüz** (20 sayfa, Ahzâb 31 – Yâsîn 27), **23. cüz** (20 sayfa, Yâsîn 28 – Zümer 31), **24. cüz** (20 sayfa, Zümer 32 – Fussılet 46), **25. cüz** (21 sayfa, Fussılet 47 – Ahkāf 5), **26. cüz** (19 sayfa, Ahkāf 6 – Zâriyât 30), **27. cüz** (20 sayfa, Zâriyât 31 – Hadîd 29), **28. cüz** (20 sayfa, Mücâdele 1 – Tahrîm 12), **29. cüz** (20 sayfa, Mülk 1 – Mürselât 50), **30. cüz** (23 sayfa, Nebe’ 1 – Nâs 6). Hatim tamamlandı: 30 cüz, 604 sayfa.

## Dosyalar

| Dosya | Görev |
| --- | --- |
| `index.html`, `arapca.css`, `arapca.js` | Uygulama (ekranlar, kıraat oynatıcısı, aralıklı tekrar, alıştırmalar). Derleme adımı yoktur. |
| `simgeler.js` | Somut kelimeler için elle çizilmiş çizgi simgeler. |
| `veri/indeks.json` | Bütün mushafın dizini: 604 sayfa → ilk/son ayet ve cüz, 30 cüz, sure adları. **Üretilir.** |
| `veri/c01.json` … `veri/c30.json` | Cüz başına ders paketi: sayfalar, ayetler (metin, okunuş, meal, kelimeler, kelime zamanlaması), sözlük, ögeler. **Üretilir.** Açılışta yalnızca gereken cüze kadar olanlar yüklenir (kelimenin anlamı ilk öğretildiği cüzün paketindedir), kalanlar açıldıkça iner. Cihazda yalnızca açılan cüzler saklanır (`sw.js`, `apps-arapca-` önbelleği; kullanıcı kararı, 31.12.2026). |

Depo kökündeki `tools/` klasöründe:

| Dosya | Görev |
| --- | --- |
| `tools/arapca-uret.mjs` | Kaynakları indirir (`tools/arapca/.onbellek/`, depoya alınmaz), birleştirir, `veri/` dosyalarını yazar. Elle içerik eksikse durur (`--taslak` ile eksik listesini yazar). |
| `tools/arapca/ogeler.json` | Elle: edat, ek, kalıp, deyim ve dil bilgisi ögeleri (açıklama, Akılda kalsın, örnek ayet). |
| `tools/arapca/sozluk.json` | Elle: öğretilen kelimelerin Türkçe anlamı, Türkçedeki akrabaları, simgesi. |
| `tools/arapca/duzeltmeler.json` | Elle: QUL kelime mealinin düzeltmeleri (İngilizce kalanlar, komşu kelimeye kaymış anlamlar). |
| `tools/arapca/morfoloji-duzeltme.json` | Elle: Quranic Arabic Corpus çözümlemesinde ayetin anlamıyla açıkça çelişen etiketlerin düzeltmesi. |
| `tools/arapca/meal-yedek.json` | Elle: Diyanet metninin kusurlu olduğu, mealin Elmalılı'dan alındığı ayetler ve nedenleri. |
| `tools/arapca/sayfalar.json` | Elle: sayfa özeti ve "Akılda kalsın" (Diyanet mealine dayanır). |
| `tools/arapca-anlatim.mjs` → `tools/arapca-anlatim.json` | Sesli anlatım metni (sayfa başına bir kayıt, ayetler bölüm). |

Veri değişince: `node tools/arapca-uret.mjs`, ardından `node tools/arapca-anlatim.mjs` ve ses.

## Kaynaklar

- Kur'an metni: Tanzil Quran Text (Simple), değiştirilmeden.
- Meal: Diyanet İşleri Başkanlığı (Tanzil, tr.diyanet). Birleşik meal grupları (2:26–27 gibi) bir kez gösterilir.
  Bu metnin eksik, başka ayete kaymış ya da hatalı olduğu ayetlerde (`tools/arapca/meal-yedek.json`, her birinin nedeni yazılı)
  kullanıcı kararıyla Elmalılı M. Hamdi Yazır meali (Tanzil, tr.yazir; sadeleştirilmiş metin) kullanılır; ayetin altında ve
  anlatımda belirtilir. Yeni bir kusur bulunursa ayet bu listeye eklenir.
- Kelime çözümlemesi (kök, lemma, tür, ekler, i'râb): Quranic Arabic Corpus v0.4 (GNU GPL), furqan.co
  düzeltmeleriyle (github.com/mustafa0x/quran-morphology).
- Sayfa, satır, transliterasyon ve Türkçe kelime meali: quran.com API / Quranic Universal Library
  (QUL kaynak 99). Kelime mealinin 1. cüzdeki 2.522 kelimesinden 656'sı bu uygulamada düzeltildi
  (`tools/arapca/duzeltmeler.json`); düzeltilen kelime, kelime panelinde belirtilir.
- Kıraat ve kelime zamanlaması: Suûd eş-Şüreym, quran.com tilavet 10 (QUL kaynak 107). Ses dosyaları
  `verses.quran.com` adresinden çalınır, önbelleğe alınmaz. 1. cüzün 148 ayetinin hepsinde, 2. cüzün 111 ayetinin 110, 3. cüzün 134 ayetinin 132, 4. cüzün 123 ayetinin 122, 5. cüzün 124 ayetinin 123, 6. cüzün 112 ayetinin 112, 7. cüzün 147 ayetinin 146, 8. cüzün 142 ayetinin 141, 9. cüzün 159 ayetinin 158, 10. cüzün 128 ayetinin 127, 11. cüzün 150 ayetinin 146, 12. cüzün 170 ayetinin 168, 13. cüzün 154 ayetinin 149, 14. cüzün 227 ayetinin 226, 15. cüzün 185 ayetinin 182, 16. cüzün 269 ayetinin 269, 17. cüzün 190 ayetinin 188, 18. cüzün 202 ayetinin 195, 19. cüzün 339 ayetinin 338, 20. cüzün 171 ayetinin 169, 21. cüzün 178 ayetinin 175, 22. cüzün 169 ayetinin 166, 23. cüzün 357 ayetinin 355, 24. cüzün 175 ayetinin 172, 25. cüzün 251 ayetinin 248, 26. cüzün 190 ayetinin 189, 27. cüzün 399 ayetinin 399, 28. cüzün 137 ayetinin 136, 29. cüzün 431 ayetinin 430, 30. cüzün 564 ayetinin 561 tanesinde zamanlama var.
- Okunuş: transliterasyondan kural tabanlı Türkçe harflere çevrilir; yaklaşıktır.
- Kelime anlamları: Râgıb el-İsfahânî, el-Müfredât; E. W. Lane, An Arabic-English Lexicon (anlam
  ayetteki Diyanet mealiyle karşılaştırılır).
- Dil bilgisi: Birgivî, el-Avâmil ve İzhâr; İbn Hişâm, Katru'n-nedâ; W. Wright, A Grammar of the Arabic
  Language. Ayetteki çözümleme Corpus etiketleriyle denetlenir.

## Sesli anlatım

- Yalnızca yetişkin profili (erkek sesi): 1–8. cüz kayıtları Antalia-2 Mini, 9. cüzden itibaren yazgi-tts-1
  (`yazgi-male-01`) ile üretildi; çocuk teması yalnızca görünümdür
  (`<html data-anlatim-profil="yetiskin">`). Yeni cüzde yalnızca yeni kayıtlar üretilir
  (`--kayit c09/s162 …`); seçeneksiz çalıştırma eski cüzleri de yeni sesle baştan üretir.
- Ses bu bilgisayarda `python3 tools/tts/seslendir.py arapca` ile üretilir ve **ayrı depoya** yazılır:
  `github.com/hcguler/arapca-ses` → `https://hcguler.github.io/arapca-ses/` (`data-anlatim-kok`).
  Ana depo bir git worktree'sinde açıksa: `ANLATIM_CIKIS=<arapca-ses klasörü> python3 tools/tts/seslendir.py arapca`.
- Her sayfa bir kayıttır (`c01/s002`); ayet kartı, kaydın o ayete ait bölümünü çalar (`c01/s002#2:2`).
- Arapça metin ve okunuş anlatıma girmez; Arapçanın sesi yalnızca kâri kaydından gelir.
- Ses hacmi için: yeni kelime iki cümleyle anlatılır, sayfa özeti seslendirilmez (yalnızca "Akılda kalsın"),
  kayıtlar 24 kbps'tir (`ayarlar.kbps`).

## Durum ve görünüm

- `localStorage` anahtarı `arapca:v1`: tamamlanan sayfalar, tekrar kutuları (Leitner 1, 3, 7, 16, 35 gün),
  gösterim ayarları. Yedek dosyası indirilip geri yüklenebilir.
- Tema (`apps:tema`) ve renk (`theme`) diğer uygulamalarla ortaktır.

## Bilinen eksikler

- 2:240, 2:270, 2:286, 3:124, 4:37, 6:57, 6:145, 8:29, 8:61, 10:30, 10:41, 10:49, 10:59, 11:54, 11:62, 12:53, 12:56, 12:76, 14:10, 14:11, 15:54, 17:88, 17:95, 17:100, 22:35, 22:48, 23:84, 23:95, 24:14, 24:35, 24:45, 24:64, 25:12, 26:161, 28:46, 29:38, 30:29, 32:3, 33:28, 34:25, 34:30, 34:44, 36:37, 37:130, 39:44, 40:54, 41:44, 42:46, 45:21, 45:34, 46:26, 59:7, 70:31, 78:40, 91:14 ve 96:7 ayetlerinde kelime zamanlaması yok (kaynakta eksik ya da kelime sayısı tutmuyor); o ayette kelime vurgusu ve kelime sesi gösterilmez.
- Okunuş kural tabanlıdır; ses uyumu ve hemze yer yer eksiktir.
- Kelime mealinin düzeltilmeyen kısmı QUL verisidir; yazarı ve telif bilgisi kaynakta belirtilmemiştir.
- Gramer ve sözlük açıklamaları anılan klasik kaynakların yerleşik bilgisine dayanılarak yazıldı; satır
  satır karşılaştırması yapılmadı.
