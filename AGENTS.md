# Mektep — yapay zekâ ajanları için notlar (AGENTS.md)

Statik GitHub Pages sitesi; `docs/` klasöründen yayınlanır (`https://hcguler.github.io/mektep/`).
Uygulama standartlarının tamamı (yapı, kaynak kesinliği, içerik kalıbı, tema, erişilebilirlik,
sesli anlatım, PWA, çalışma biçimi): `CLAUDE.md`. Yeni uygulama eklemeden ya da var olanı
değiştirmeden önce o dosya okunur.

## Sesli anlatım: yalnızca bu bilgisayarda (kesin kural)

- Text-to-speech (TTS) **yalnızca bu bilgisayarda**, yerel modellerle `tools/tts/seslendir.py` ile
  üretilir (yazgi-tts-1; yetişkin profili: erkek sesi `yazgi-male-01`; çocuk profili: kadın sesi
  `yazgi-female-01`). Ortam depo kökündeki `.tts/` klasöründedir (git'e girmez), kurulum
  `bash tools/tts/kur.sh`.
- Bulut TTS servisi, yapay zekâ ses API'si, tarayıcı `speechSynthesis`, başka bir makine, CI
  (GitHub Actions) ya da bulut/uzak ajan oturumu ile ses **üretilmez**; anlatım metni hiçbir dış
  servise gönderilmez.
- `.tts/` içindeki yerel model yoksa ses üretilmez ve başka bir yol denenmez: yalnızca
  anlatım metni hazırlanır, durum kullanıcıya bildirilir.
- Ayrıntı: `CLAUDE.md` 6. bölüm, `tools/tts/README.md`.

## Ses oynatıcıları: kilit ekranı ve sıralı çalma

- Ses çalan her oynatıcı ekran kilitliyken bildirim panelinde müzik çalar gibi görünür ve sıradaki
  kayda geçer. Bu yalnızca ortak `docs/medya.js` (`AppsMedya.ayarla` / `birak`) ile yapılır;
  `navigator.mediaSession` doğrudan kullanılmaz. Ayrıntı ve kesin kurallar: `CLAUDE.md` 6.5.
