# Kur'an'da Yiyecekler

Kur'an'da adı geçen on beş yiyecek: hangi surede geçtikleri, ayetin ne anlattığı, varsa ilgili sahih hadis ve
bıraktıkları ders; ayrıca sofra adabı üzerine ayet ve hadisler ile "Hangi surede?" oyunu.
Yayın adresi: https://hcguler.github.io/mektep/yiyecekler/
Plan: `planlar/kuran-yiyecekler.md` (kullanıcının 28.12.2026 cevapları bağlayıcıdır).

## Bölümler

- **Yiyecekler (`#/`):** Dört grupta on beş kart. Kartta yiyeceğin sayfasında okunan sure yazar; birçok yiyecek
  başka surelerde de geçer.
- **Yiyecek sayfası (`#/y/<id>`):** Çizim, ad, Arapça adı (ayetin Tanzil metninden), okunuş ve anlam, ayetler,
  "Ayet ne anlatıyor?", görüş farkı ve not, hadis, Akılda kalsın, kaynak. Kıssası olanlar Peygamberler Yolculuğu'na,
  sureler Sureler Atlası'na, bal Kur'an'da Hayvanlar'ın Arı sayfasına bağlanır.
- **Sofra adabı (`#/adab`):** Bakara 168, A'râf 31, Nahl 114 ve yedi hadis.
- **Oyun (`#/oyun`):** "Hangi surede?", on beş yiyecekten on soru.

## Yiyecekler

Hurma (Meryem 23-26) · Üzüm (Ra'd 4) · Zeytin (Mü'minûn 19-20, Nûr 35) · İncir (Tîn 1-4) · Nar (En'âm 99, 141) ·
Tahıl (Bakara 261, Yâsîn 33-35) · Süt (Nahl 66) · Bal (Nahl 68-69, Muhammed 15) · Balık (Nahl 14, Fâtır 12) ·
Kudret helvası ve bıldırcın (Bakara 57, Tâhâ 80-81) · Soğan, sarımsak, mercimek ve hıyar (Bakara 61) ·
Gökten inen sofra (Mâide 112-115) · Hardal tanesi (Lokmân 16, Enbiyâ 47) · Muz (Vâkıa 27-34) ·
Zencefil (İnsân 8-10, 17-18).

## Dosyalar

| Dosya | Görev |
| --- | --- |
| `index.html`, `yiyecekler.css`, `yiyecekler.js` | Uygulama. İskelet Kur'an'da Hayvanlar ile ortaktır. |
| `data.js` | Yiyecekler, açıklamalar, hadisler, Sofra adabı. Elle düzenlenir. |
| `cizimler.js` | Renkli düz SVG çizimler (`YIYECEK_CIZ(id)`). Çocuk temasında kendi paleti, yetişkin temasında tek renk (altın). |
| `ayetler.js`, `adlar.js` | Ayetler; Arapça adlar ve oyun için sure listesi. **Elle düzenlenmez**; `node tools/yiyecekler-uret.mjs` üretir. |
| `anlatim/` | Ses kayıtları. **Elle düzenlenmez**; `tools/tts/seslendir.py` üretir. |

İçerik değişince sırasıyla `node tools/yiyecekler-uret.mjs`, `node tools/yiyecekler-anlatim.mjs`,
`python3 tools/tts/seslendir.py yiyecekler`, `node tools/pwa-surum.mjs`.

## Kaynaklar ve doğrulama

- **Ayetler:** Tanzil (Simple) + Diyanet İşleri meali, `tools/lib/tanzil-ayetler.mjs` (26 ayet kaydı). Açıklamalarda
  tırnak içinde verilen alıntıların mealde aynen geçtiğini üretici denetler.
- **Hadisler:** Yalnızca Buhârî ve Müslim. Üretici 27 künyeyi fawazahmed0/hadith-api ile denetler (numara, kitap adı,
  ravi). Türkçe ifadeler eng-*, tur-* ve gerektiğinde ara-* metinleriyle karşılaştırıldı; anlam olarak, kısaltılarak aktarılır.
- **Açıklama ve görüş farkı:** Taberî, Kurtubî, İbn Kesîr ve et-Tefsîru'l-müyesser'in Arapça metinleri (spa5k/tafsir_api)
  28.12.2026'da okundu. TDV İslâm Ansiklopedisi otomatik erişimi engellediği için kullanılamadı.
- **Tîn 1:** Kurtubî, Taberî'nin "Şam ve Kudüs" görüşünü seçtiğini yazar; Taberî'nin kendi metni ise "yenen incir ve
  yağı çıkarılan zeytin" görüşünü doğru bulur. Sayfada Taberî'nin kendi metni esas alındı.
- **Yalnızca bir yerde geçenler:** İncir (Tîn 1) ve zencefil (İnsân 17) için "yalnızca bu ayette / surede geçer" bilgisi
  Tanzil metninde aranarak denetlendi.

### Doğrulanmadı / dikkat

- "Akılda kalsın", çocuk teması davranış cümleleri ve hadislerin altındaki "Bu hadisten" cümleleri yorumdur; bir
  tefsir ya da şerhle birebir karşılaştırılmadı.
- Tefsir alıntıları çevrimiçi metinden okundu; basılı nüshanın cilt ve sayfa numarası verilmedi.
- Muhammed 15'teki cennet içeceği için sayfada Sâffât 45-47'ye dayanan bir not vardır.
- Bal sayfasında sağlık notu vardır ("hastalıkta tedavi için doktora danışılır").

## Tema

Tema `apps:tema`, renk `theme` anahtarındadır. Uygulamanın kendi durumu (okunan yiyecekler, son yiyecek, metin
görünümü, yazı boyutu, oyunda en iyi sonuç) `yiyecekler:v1` anahtarında saklanır.

## Sesli anlatım

Metin: `tools/yiyecekler-anlatim.json` (`giris`, `01-hurma` … `15-zencefil`, `adab`, ayrıca `tam`). Ses bu bilgisayarda
yazgi-tts-1 ile üretilir (yetişkin: erkek, çocuk: kadın). Yer tutucular: ana ekranda `tam giris`, yiyecek sayfasında
`<sıra>-<id>`, Sofra adabı sayfasında `adab`. Ses dosyaları önbelleğe alınmaz.

28.12.2026: Kadın sesinde altı cümlede model 1,3–5,6 saniye duraksadı (sabit tohum 0). Bu cümleler aynı yerel modelle
başka tohumla (2 ya da 3) üretilip cümle önbelleğine kondu. Önbellek silinir ve kayıtlar baştan kurulursa duraksamalar
geri gelir: 02-uzum, 05-nar, 06-tahil, 12-sofra, 15-zencefil, adab (ve tam) yeniden dinlenmeli.

## Bilinen eksikler

- Peygamberler Yolculuğu, Sureler Atlası ve Kur'an'da Hayvanlar'dan bu uygulamaya geri bağlantı yok.
- Gerçek telefonda (kilit ekranı oynatıcısı dahil) deneme yapılmadı.
