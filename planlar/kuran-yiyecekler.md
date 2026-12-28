# Plan: Kur'an'da Yiyecekler (`docs/yiyecekler/`, `apps.js` kimliği `yiyecekler`)

Bu dosya uygulama yapılmadan önce okunacak çalışma talimatıdır. Önce `planlar/README.md`
(ortak yöntem) ve `CLAUDE.md` okunur; buradaki kurallar onlara eklenir. Yapı örneği: `docs/hayvanlar/`.

## Amaç

Kur'an'da adı geçen yiyecekleri, geçtikleri ayetle tanıtmak: hangi surede, hangi bağlamda (nimet, kıssa,
örnek, cennet) geçtiği, ayetin ne anlattığı ve bıraktığı ders.

## Kapsam

**1. sürüm (öneri, 15 öge):**

| Yiyecek | Ayet (üreticiyle denetlenir) | Bağlam |
| --- | --- | --- |
| Hurma | Meryem 23-26 | Hz. Meryem'e taze hurma |
| Üzüm | Ra'd 4 | Aynı suyla sulanan, tadı farklı ürünler |
| Zeytin | Mü'minûn 19-20, Nûr 35 | Yağ ve katık veren ağaç; ışık örneği |
| İncir | Tîn 1-4 | "İncir ve zeytine and olsun" |
| Nar | En'âm 99, 141 | Ürününden yiyin, hakkını verin, israf etmeyin |
| Tahıl (tane, başak) | Bakara 261, Yâsîn 33-35 | Yedi başak örneği; ölü toprağın dirilmesi |
| Süt | Nahl 66 | Hayvanlardaki ibret |
| Bal | Nahl 68-69, Muhammed 15 | Bal arısı; cennetteki bal ırmakları |
| Balık (deniz eti) | Nahl 14, Fâtır 12 | Denizden taze et |
| Kudret helvası ve bıldırcın | Bakara 57, Tâhâ 80-81 | Hz. Mûsâ'nın kavmine ikram |
| Sebze, hıyar, sarımsak, mercimek, soğan | Bakara 61 | Aynı kavmin isteği |
| Gökten inen sofra | Mâide 112-115 | Hz. Îsâ ve havariler |
| Hardal tanesi | Lokmân 16, Enbiyâ 47 | En küçük iş bile ortaya konur |
| Muz | Vâkıa 27-34 | Cennet nimeti |
| Zencefil | İnsân 8-10, 17-18 | Yemek yedirenler ve cennet nimeti |

**Kapsam dışı:** haram kılınan yiyecekler ve içkiyle ilgili hükümler, zakkum, kâfur ve sedir; yiyeceklerin
sağlığa etkisi ve bilimsel "mucize" iddiaları; kaynağı zayıf yiyecek rivayetleri.

## Dikkat edilecek yerler

- Diyanet mealinde birleşik ayetler aralık olarak yazılır (ör. 16:68-69, 19:24-25, 23:19-20, 56:27-34).
- Müfessirlerin ayrıldığı kelimeler "Görüş farkı" notuyla verilir: `talh` (56:29), `fûm` (2:61),
  `tîn` ve `zeytûn` (95:1). Notun kaynağı bulunamazsa öge kullanıcıya sorulur.
- Sâffât 146'daki bitkiyi meal "geniş yapraklı bir bitki" diye çevirir; kabak ögesi yazılmaz.
- Mâide 112-115 sofrada ne olduğunu bildirmez; yazılmaz.
- Hurma, üzüm, zeytin ve nar birçok surede geçer. Oyunda yanlış seçenekler, yiyeceğin geçtiği **bütün** sureler
  çıkarılarak kurulur (üretici Tanzil metninden bulur); sayfada "geçtiği yerlerden" denir.

## Kaynaklar

1. **Kur'an:** Tanzil metni + Diyanet meali, `tools/lib/tanzil-ayetler.mjs`.
2. **Tefsir bağlamı:** Taberî, Kurtubî, İbn Kesîr ve et-Tefsîru'l-müyesser (Arapça metinler, spa5k/tafsir_api). TDV İslâm
   Ansiklopedisi 28.12.2026'da otomatik erişimi engellediği için kullanılamadı.
3. **Hadis:** yalnızca Buhârî ve Müslim; künyeler hadith-api ile denetlenir.

## Kullanıcıya sorulacaklar

1. 15 ögelik liste uygun mu?
2. Görseller: Hayvanlar gibi renkli düz SVG çizim mi?
3. Yanına ne eklensin: "Hangi surede?" oyunu, "Sofra adabı" sayfası (helal, temiz, israfsız: ayet + hadis)?
4. Ses şimdi üretilsin mi, yalnızca metin mi hazırlansın?

**Kullanıcının cevapları (28.12.2026):**

1. On beş ögenin hepsi 1. sürüme girer.
2. Görseller renkli düz (flat) SVG çizimdir; yetişkin temada tek renge iner.
3. "Sofra adabı" sayfası ve "Hangi surede?" oyunu 1. sürümdedir.
4. Anlatım metni ve ses (iki profil) şimdi üretilir; yayından önce kullanıcıya dinletilir.
5. Bal sayfasında Muhammed 15 kalır (bal kelimesi, "asel", yalnızca bu ayette geçer); cennet içeceği notuyla birlikte.

## Durum

1. sürüm hazırlandı (28.12.2026): `docs/yiyecekler/`, `tools/yiyecekler-uret.mjs`, `tools/yiyecekler-anlatim.mjs`.
Ayrıntı ve doğrulanamayanlar: `docs/yiyecekler/README.md`.
