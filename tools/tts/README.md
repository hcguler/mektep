# tools/tts — yerel sesli anlatım

`docs/` uygulamalarının sesli anlatımı **yalnızca bu bilgisayarda**, yerel modellerle üretilir.
Bulut TTS, yapay zekâ API'si, başka bir makine, CI ya da bulut oturumu kullanılmaz; metin
bilgisayardan çıkmaz. Modeller bulunamazsa `seslendir.py` durur, başka bir yola geçilmez.

Bu bir stüdyo değildir: arayüz, sunucu, yayın işi yoktur. Yalnızca anlatım metninden MP3 üretir.

## Dosyalar

| Dosya | Görev |
| --- | --- |
| `neural_tts.py` | Motor (yazgi-tts-1). stdin'den `{"engine", "jobs"}` JSON'u okur, her iş için 24 kHz, 16 bit, mono WAV yazar. `.tts/yazgi-venv` Python'u ile, `HF_HUB_OFFLINE=1` çalışır. Bu depoya aittir; başka bir projenin dosyasına bağlı değildir. |
| `kur.sh` | Kurulum (her bilgisayarda bir kez): `.tts/yazgi-venv` ve `.tts/hf-yazgi` oluşturur. |
| `seslendir.py` | Sürücü (yalnızca standart kütüphane + `ffmpeg`). `tools/<ad>-anlatim.json` okur, motoru çağırır, cümleleri duraklamalarla birleştirir, ses seviyesini eşitler, MP3 yazar. |

## Profiller ve sesler

| Profil (`apps:tema`) | Ses (`apps:ses`) | Motor | Lisans |
| --- | --- | --- | --- |
| `yetiskin` | erkek | yazgi-tts-1, `male-01` (`yazgi-male-01`) | Apache-2.0, sentetik ses |
| `cocuk` | kadın | yazgi-tts-1, `female-01` (`yazgi-female-01`) | Apache-2.0, sentetik ses |

Model: [`erkamk/yazgi-tts-1`](https://huggingface.co/erkamk/yazgi-tts-1) (Apache-2.0), iki ses aynı
modeldedir. Depodaki mevcut kayıtlar 29.11.2026'dan önce eski motorlarla (yetişkin: Antalia-2 Mini,
çocuk: EMA Lightning) üretildi ve şimdilik olduğu gibi kalır (aşağıda "Motor değişikliği").

İçerik iki profilde aynıdır. Anlatım dosyasında bir durağın tema metni varsa (`cocuk/<dosya>`),
o profilde o metin okunur.

## Girdi ve çıktı

- Girdi: `tools/<ad>-anlatim.json` (`node tools/<ad>-anlatim.mjs` ile üretilir, elle düzenlenmez).
  - `tam`: bütün duraklar sırayla, tek kayıt (`tools/lib/tam-anlatim.mjs`).
  - `duraklar`: her durak ayrı kayıt (parçalı anlatım).
- Çıktı: `docs/<ad>/anlatim/<profil>/tam.mp3`, `docs/<ad>/anlatim/<profil>/<dosya>.mp3` ve
  `docs/<ad>/anlatim/<profil>/kayitlar.json` (başlık, süre, imza).
- Ses: mono, 24 kHz, MP3 32 kbps, `loudnorm` −18 LUFS. Baştan 0,3 sn, sondan 0,8 sn sessizlik;
  duraklamasız parçalar arasında 0,35 sn; tam anlatımda duraklar arasında en az 1,6 sn.
- Metni değişmeyen kayıt yeniden üretilmez (`imza`). Sentezlenen her cümle
  `.tts/onbellek/<motor>/` altında saklanır; tam anlatım duraklarla aynı cümle seslerinden kurulur.
- Uygulamada çalma: ortak oynatıcı `docs/anlatim.js` (`data-anlatim` yer tutucuları; bkz. `CLAUDE.md` 6.4).
- Tek dosyalık uygulamalar (`docs/<ad>.html`) desteklenmez. Namaz Yolculuğu'nun kayıtları
  (`docs/namaz-audio/`) olduğu gibi kalır.

## Kullanım

```bash
node tools/dualar-anlatim.mjs                       # önce metin
python3 tools/tts/seslendir.py dualar               # iki profil, tam + duraklar
python3 tools/tts/seslendir.py --hepsi              # anlatım dosyası olan her uygulama
python3 tools/tts/seslendir.py siyer --profil cocuk --kayit giris 01-dogum
python3 tools/tts/seslendir.py esma --yalniz duraklar --yeniden
```

Hız (i7-10750H, ekran kartı yok): yazgi gerçek zamanın ~0,65 katı sürede okur (RTF ~0,65;
10 sn ses ≈ 6,5 sn), üstüne motorun açılışı birkaç saniye. İki profil ayrı süreçte aynı anda
çalıştırılabilir (`OMP_NUM_THREADS=6` ile).

## Kurulum (her bilgisayarda bir kez)

```bash
bash tools/tts/kur.sh
```

Depo kökünde `.tts/` klasörünü kurar (git'e girmez):

| Klasör | İçerik |
| --- | --- |
| `.tts/yazgi-venv` | Python 3.12 ortamı: `yazgi-tts` (torch CPU), `soundfile`. `uv` varsa onunla, yoksa `python3 -m venv` + `pip`. |
| `.tts/hf-yazgi` | Model ağırlıkları (Hugging Face önbelleği, ~585 MB) |
| `.tts/onbellek` | Cümle sesleri önbelleği (`seslendir.py` doldurur; silinirse cümleler yeniden sentezlenir) |

İnternet yalnızca bu kurulumda gerekir (paketler ve model bir kez indirilir); sonra her şey
çevrimdışıdır. `ffmpeg` sistemde kurulu olmalıdır. Ayarlar: `TTS_PYTHON`, `TTS_HF_HOME`,
`TTS_ONBELLEK` (bkz. `seslendir.py` başı); verilmezse yukarıdaki `.tts/` yolları kullanılır.

## Motor değişikliği (29.11.2026: Antalia-2 Mini / EMA Lightning → yazgi-tts-1)

Kaydın `imza`sında motor adı da vardır. Motor değiştiği için depodaki bütün kayıtlar (`docs/**/anlatim/`
ve `../arapca-ses/`) bir sonraki `seslendir.py <ad>` çalıştırmasında eskimiş sayılır ve o uygulamanın
seçilen profilleri baştan, yeni sesle üretilir (`kayitlar.json` → `motor` da yenilenir). Bu doğru
davranıştır; ama yalnızca bir kaydı değiştirmek için çalıştırılan komut bile o uygulamanın bütün
kayıtlarını yeniden üretir (`--kayit` verilirse yalnızca o kayıtlar). Yeniden üretim kararı verilene
kadar mevcut MP3'ler olduğu gibi kalır.
