"""Tạo file giọng đọc (giọng Google Dịch) cho các câu trong data/voice-vi.json và data/voice-en.json.

  python scripts/make_voice.py                    # tạo các file còn thiếu
  python scripts/make_voice.py "Câu mới" "Câu 2"  # thêm câu tiếng Việt
  python scripts/make_voice.py --en "three cats"  # thêm câu tiếng Anh

Site chỉ phát file đã tạo, không gọi Google khi bé chơi.
"""
import hashlib
import json
import os
import sys
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = "https://translate.google.com/translate_tts?"


def file_name(text):
    return hashlib.sha1(text.encode("utf-8")).hexdigest()[:12] + ".mp3"


def fetch(text, lang):
    query = urllib.parse.urlencode({"ie": "UTF-8", "client": "tw-ob", "tl": lang, "q": text})
    req = urllib.request.Request(URL + query, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=20) as res:
        data = res.read()
        if res.headers.get_content_type() != "audio/mpeg" or len(data) < 1000:
            raise RuntimeError(f"không nhận được âm thanh cho: {text}")
    return data


def main(lang, new_texts):
    manifest_path = os.path.join(ROOT, "data", f"voice-{lang}.json")
    out = os.path.join(ROOT, "audio", lang)
    manifest = {}
    if os.path.exists(manifest_path):
        with open(manifest_path, encoding="utf-8") as f:
            manifest = json.load(f)
    for text in new_texts:
        manifest[text] = file_name(text)
    os.makedirs(out, exist_ok=True)
    missing = [t for t, name in manifest.items() if not os.path.exists(os.path.join(out, name))]

    def make(text):
        data = fetch(text, lang)
        with open(os.path.join(out, manifest[text]), "wb") as f:
            f.write(data)

    with ThreadPoolExecutor(4) as pool:  # ít luồng để không gọi Google dồn dập
        list(pool.map(make, missing))
    with open(manifest_path, "w", encoding="utf-8", newline="\n") as f:
        json.dump(dict(sorted(manifest.items())), f, ensure_ascii=False, indent=1)
        f.write("\n")
    print(f"{lang}: {len(manifest)} câu, tạo mới {len(missing)} file")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")  # cửa sổ lệnh Windows
    if sys.argv[1:2] == ["--en"]:
        main("en", sys.argv[2:])
    else:
        main("vi", sys.argv[1:])
        if len(sys.argv) == 1:
            main("en", [])
