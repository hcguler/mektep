#!/usr/bin/env bash
# Yerel seslendirme ortamını kurar (her bilgisayarda bir kez): depo kökünde .tts/ (git'e girmez).
# İnternet yalnızca kurulumda gerekir (paketler + model ağırlıkları); sonra ses çevrimdışı üretilir
# (HF_HUB_OFFLINE=1, metin bilgisayardan çıkmaz; bkz. CLAUDE.md 6.1).
#   .tts/yazgi-venv   Python ortamı: yazgi-tts-1 (erkamk/yazgi-tts-1, Apache-2.0), torch CPU
#   .tts/hf-yazgi     model ağırlıkları (Hugging Face önbelleği)
#   .tts/onbellek     cümle sesleri önbelleği (seslendir.py doldurur)
# Kullanım: bash tools/tts/kur.sh
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
TTS_DIR="${TTS_DIR:-$ROOT/.tts}"
PY="${PYTHON:-python3.12}"
command -v "$PY" >/dev/null 2>&1 || PY=python3
mkdir -p "$TTS_DIR"

venv_python() { # <venv klasörü> -> Python'u (Windows: Scripts/python.exe)
  if [ -x "$1/bin/python" ]; then echo "$1/bin/python"; else echo "$1/Scripts/python.exe"; fi
}

make_venv() { # <venv klasörü> <pip argümanları...>
  local dir="$1"; shift
  if command -v uv >/dev/null 2>&1; then
    [ -d "$dir" ] || uv venv -q --python 3.12 "$dir"
    uv pip install -q --python "$(venv_python "$dir")" "$@"
  else
    [ -d "$dir" ] || "$PY" -m venv "$dir"
    "$(venv_python "$dir")" -m pip install -q "$@"
  fi
}

make_venv "$TTS_DIR/yazgi-venv" --extra-index-url https://download.pytorch.org/whl/cpu \
  "yazgi-tts[hub] @ https://huggingface.co/erkamk/yazgi-tts-1/resolve/main/dist/yazgi_tts-0.1.0-py3-none-any.whl" soundfile
# Modeli bir kez indirir (zaten varsa dokunmaz).
HF_HOME="$TTS_DIR/hf-yazgi" HF_HUB_OFFLINE=0 "$(venv_python "$TTS_DIR/yazgi-venv")" -c \
  "from yazgi_tts import YazgiTTS; YazgiTTS()"
command -v ffmpeg >/dev/null 2>&1 || echo "Uyarı: ffmpeg yok; seslendir.py için gerekli." >&2
echo "Türkçe ses hazır: yazgi-tts-1 ($TTS_DIR/yazgi-venv, $TTS_DIR/hf-yazgi)"
