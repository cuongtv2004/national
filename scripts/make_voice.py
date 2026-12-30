"""Tạo file giọng đọc tiếng Việt (giọng Google Dịch) cho các câu trong data/voice.json.

  python scripts/make_voice.py                    # tạo các file còn thiếu
  python scripts/make_voice.py "Câu mới" "Câu 2"  # thêm câu mới rồi tạo file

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
MANIFEST = os.path.join(ROOT, "data", "voice.json")
OUT = os.path.join(ROOT, "audio", "vi")
URL = "https://translate.google.com/translate_tts?"


def file_name(text):
    return hashlib.sha1(text.encode("utf-8")).hexdigest()[:12] + ".mp3"


def fetch(text):
    query = urllib.parse.urlencode({"ie": "UTF-8", "client": "tw-ob", "tl": "vi", "q": text})
    req = urllib.request.Request(URL + query, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=20) as res:
        data = res.read()
        if res.headers.get_content_type() != "audio/mpeg" or len(data) < 1000:
            raise RuntimeError(f"không nhận được âm thanh cho: {text}")
    return data


def main(new_texts):
    manifest = {}
    if os.path.exists(MANIFEST):
        with open(MANIFEST, encoding="utf-8") as f:
            manifest = json.load(f)
    for text in new_texts:
        manifest[text] = file_name(text)
    os.makedirs(OUT, exist_ok=True)
    missing = [t for t, name in manifest.items() if not os.path.exists(os.path.join(OUT, name))]

    def make(text):
        data = fetch(text)
        with open(os.path.join(OUT, manifest[text]), "wb") as f:
            f.write(data)

    with ThreadPoolExecutor(4) as pool:  # ít luồng để không gọi Google dồn dập
        list(pool.map(make, missing))
    with open(MANIFEST, "w", encoding="utf-8", newline="\n") as f:
        json.dump(dict(sorted(manifest.items())), f, ensure_ascii=False, indent=1)
        f.write("\n")
    print(f"{len(manifest)} câu, tạo mới {len(missing)} file")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")  # cửa sổ lệnh Windows
    main(sys.argv[1:])
