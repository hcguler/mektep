"""Türkçe yerel seslendirme motoru: yazgi-tts-1 (erkamk/yazgi-tts-1, Apache-2.0), yalnızca bu bilgisayarda.

Sesler: yazgi-female-01 (kadın, çocuk profili), yazgi-male-01 (erkek, yetişkin profili).
tools/tts/seslendir.py tarafından .tts/yazgi-venv Python'u ile, çevrimdışı (HF_HUB_OFFLINE=1)
başlatılır: model HF_HOME (.tts/hf-yazgi) içinde önceden bulunmalıdır (kurulum: tools/tts/kur.sh);
çalışırken hiçbir şey indirilmez, metin bilgisayardan çıkmaz. stdin'den tek bir JSON nesnesi okur,

    {"engine": "yazgi-female-01" | "yazgi-male-01", "jobs": [{"text": "...", "output_file": "..."}]}

ve her iş için bir 24 kHz, 16 bit, mono WAV yazar. Sabit tohum, aynı metnin hep aynı okunmasını sağlar.
"""

import json
import sys
import warnings

MOTORLAR = ("yazgi-female-01", "yazgi-male-01")


class Yazgi:
    """yazgi-tts-1, tek bir sesle (female-01 ya da male-01)."""

    def __init__(self, voice: str):
        from yazgi_tts import RATE, YazgiTTS

        self.voice, self.rate, self.tts = voice, RATE, YazgiTTS()

    def say(self, text: str, path: str, seed: int = 0) -> None:
        import soundfile

        soundfile.write(path, self.tts.say(text, voice=self.voice, seed=seed), self.rate,
                        subtype="PCM_16", format="WAV")


def load(engine: str):
    if engine in MOTORLAR:
        return Yazgi(engine.removeprefix("yazgi-"))
    raise ValueError(f"unknown engine: {engine}")


def main() -> None:
    warnings.filterwarnings("ignore")
    request = json.load(sys.stdin)
    tts = load(request["engine"])
    for job in request["jobs"]:
        tts.say(job["text"], path=job["output_file"], seed=0)


if __name__ == "__main__":
    try:
        main()
    except Exception as error:  # seslendir.py hata iletisi için tek satır
        print(f"{type(error).__name__}: {error}", file=sys.stderr)
        sys.exit(1)
