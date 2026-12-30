# 🌍 Cờ Các Nước

Trang web vừa học vừa chơi cho các bạn nhỏ: bé **sắp vào lớp 1** làm quen với đếm số, cộng trừ và quy luật; bé lớn hơn **khám phá cờ các quốc gia** trên thế giới và luyện tiếng Anh.

## ✨ Tính năng

- 🏠 **Trang chủ**: chọn trò theo góc học (Toán, Chữ cái, Tiếng Anh, Tư duy, Thế giới), đếm tổng số sao của bé.
- 🎒 **Trò cho bé sắp vào lớp 1** (tự đọc đề bằng tiếng Việt, sai thì gợi ý chứ không trừ điểm):
  - 🍎 **Đếm hình** — đếm đến 5, đến 10, đếm đúng loại, so sánh nhiều hơn/ít hơn.
  - 🐘 **Kéo co với voi** — cộng trừ trong phạm vi 10, mỗi câu đúng kéo voi gần vũng nước hơn.
  - 🔍 **Tìm chữ giống nhau** — nhận mặt chữ, phân biệt chữ dễ nhầm, ghép chữ hoa với chữ thường.
  - 👂 **Nghe và chọn chữ** — nghe âm rồi chọn chữ, đủ 29 chữ cái.
  - 🖼️ **Chữ nào đứng đầu** — nhìn hình, tìm chữ đầu của từ.
  - 🎨 **Học từ mới** — 50 từ tiếng Anh theo 5 chủ đề, xem hình và nghe đọc.
  - 🎧 **Nghe và chọn hình** — nghe từ tiếng Anh rồi chọn đúng hình.
  - 🐥 **Nghe và đếm** — nghe "three cats" rồi chọn hình có 3 con mèo.
  - 🚂 **Tìm quy luật** — đoán toa tàu tiếp theo chở hình hay số gì.
- 🌍 **Thế giới**: hiệu ứng "mưa cờ", lá cờ bí ẩn mỗi ngày, cờ nổi bật, lưới châu lục.
- 🗺️ **Bản đồ thế giới**: tô màu theo châu lục, chạm xem tên nước. Có nút chuyển sang **🌐 Quả địa cầu 3D** xoay được bằng tay (kéo để xoay, chạm để chọn nước).
- 🔍 **Khám phá**: xem 250 lá cờ, tìm kiếm (gõ không dấu vẫn ra), lọc theo châu lục.
- 📄 **Chi tiết quốc gia**: cờ lớn, tên Việt / Anh / tên người (Vietnamese) kèm nút 🔊 **phát âm tiếng Anh**; thủ đô – châu lục – diện tích – ngôn ngữ – tiền tệ; **🧭 Nước láng giềng** (bấm để sang thăm); **🎨 Ý nghĩa lá cờ**; và các mục **Du lịch / Văn hóa / Ẩm thực / Bạn có biết không?** (kèm ảnh minh họa).
- 🎮 **Trò chơi** (trang tổng hợp):
  - 🚩 **Đoán cờ** — 3 kiểu: cờ→tên Việt, tên→cờ, cờ→tên **tiếng Anh** (đọc to đáp án); chọn được **theo châu lục**.
  - 🏛️ **Đoán thủ đô** — 2 kiểu: nước→thủ đô, thủ đô→nước; chọn được theo châu lục.
  - 🗺️ **Tìm trên bản đồ** — hiện tên nước, bé bấm đúng vị trí trên bản đồ.
  - 🚗 **Đi đường bộ** — đi từ nước này sang nước kia chỉ qua các nước láng giềng, tìm đường ngắn nhất; có bản đồ, gợi ý và chặng khởi hành từ Việt Nam.
  - 🃏 **Lật thẻ ghi nhớ** — ghép cặp lá cờ ↔ tên nước.
- 🔁 **Ôn câu hay sai**: Đoán cờ và Đoán thủ đô tự ghi nhớ câu bé trả lời sai để ôn lại; đúng 2 lần thì coi như đã thuộc.
- 📔 **Bộ sưu tập**: cờ đã xem/đoán đúng được "đóng tem", theo dõi tiến độ theo từng châu lục.
- 👀 **Cờ song sinh**: các cặp cờ trông giống nhau và cách phân biệt.
- ⭐ **Sao & huy hiệu** lưu trong máy (localStorage).

## 🛠️ Công nghệ — Không cần cài đặt gì (no-build)

Toàn bộ chạy bằng **ES Modules + CDN** ngay trong trình duyệt, **không cần Node.js, không npm, không build**:

| Phần | Nguồn |
|---|---|
| React + ReactDOM | esm.sh |
| Routing | react-router-dom (HashRouter) |
| Giao diện | Tailwind Play CDN |
| JSX không cần build | thư viện `htm` |
| Bản đồ & quả cầu | `d3-geo` + `topojson-client` (esm.sh), dữ liệu `data/countries-110m.json` (world-atlas) |
| Dữ liệu quốc gia | `data/countries.json` (bộ dữ liệu mở mledoze/countries) |
| Ảnh cờ | flagcdn.com |
| Ảnh du lịch/ẩm thực/văn hóa | Wikipedia tiếng Việt (tự tìm theo tên) |
| Phát âm tên nước | Web Speech API (có sẵn trong trình duyệt) |
| Giọng đọc trong các trò cho bé | file mp3 giọng Google trong `audio/` |

## ▶️ Chạy thử trên máy

Cần một máy chủ tĩnh đơn giản (KHÔNG mở trực tiếp `index.html` bằng `file://` vì ES modules + fetch sẽ bị chặn). Dùng Python có sẵn:

```bash
cd national
python3 -m http.server 8000
```

Rồi mở trình duyệt: **http://localhost:8000**

## 🚀 Đưa lên GitHub Pages (không cần build)

1. Đẩy code lên GitHub (nhánh `main`):
   ```bash
   git add .
   git commit -m "Cờ Các Nước"
   git push
   ```
2. Vào repo trên GitHub → **Settings → Pages**.
3. Mục **Source** chọn **Deploy from a branch** → branch `main`, thư mục `/ (root)` → **Save**.
4. Đợi ~30 giây, web sẽ chạy tại `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

> Vì dùng `HashRouter`, các đường dẫn có dạng `.../#/kham-pha` nên không bị lỗi 404 khi tải lại trang.
> Những lần sau chỉ cần `git push` là trang tự cập nhật — không cần build, không cần cài gì.

## 📁 Cấu trúc

```
national/
├── index.html          # nạp CDN + import maps
├── styles.css          # màu sắc & hiệu ứng
├── data/
│   ├── countries.json          # dữ liệu quốc gia (mledoze)
│   ├── countries-vi.json       # tên tiếng Việt
│   ├── countries-extra.json    # du lịch/văn hóa/ẩm thực/sự thật/ý nghĩa cờ
│   ├── images.json             # ảnh đã duyệt cho từng từ khóa du lịch/ẩm thực/văn hóa
│   ├── details-vi.json         # tên tiếng Việt của ngôn ngữ, tiền tệ + chỗ sửa dữ liệu gốc
│   ├── continents-vi.json      # châu lục (tên, màu, emoji)
│   ├── voice-vi.json, voice-en.json  # câu đọc -> tên file trong audio/vi/, audio/en/
│   ├── twin-flags.json         # các cặp cờ song sinh
│   └── countries-110m.json     # bản đồ thế giới (TopoJSON)
├── audio/              # file giọng đọc: vi/ và en/
├── src/
│   ├── main.js         # gốc app + định tuyến
│   ├── data.js         # nạp & ghép dữ liệu
│   ├── context.js      # cung cấp dữ liệu cho toàn app
│   ├── components/     # Navbar, FlagCard, HeroSection, Globe, ImageCard, ...
│   ├── pages/          # Home, LearnGame, World, Map, Gallery, CountryDetail, GamesHub,
│   │                   #   Quiz, MapQuiz, Memory, Collection, TwinFlags
│   └── utils/          # tìm kiếm không dấu, phát âm, điểm, sưu tập, bản đồ, ảnh wiki
└── tests/              # test_data.py + test_e2e.py
```

## 🧪 Kiểm thử (tests)

Thư mục `tests/` có sẵn bộ kiểm thử bằng Python:

```bash
# Kiểm thử dữ liệu (chỉ cần Python, không cần cài gì)
python3 -m unittest tests.test_data

# Kiểm thử đầu-cuối các trang (cần Playwright; tự bỏ qua nếu chưa cài)
pip install playwright && python3 -m playwright install chromium
python3 -m unittest tests.test_e2e

# Chạy tất cả
python3 -m unittest discover tests
```

- `test_data.py` — kiểm tra các file JSON: đúng schema, mã quốc gia hợp lệ, mọi nước có ý nghĩa lá cờ, cặp cờ song sinh hợp lệ, id bản đồ khớp ccn3.
- `test_e2e.py` — tự bật server tĩnh, mở từng trang bằng trình duyệt và đảm bảo **không có lỗi Console**.

## 📝 Lịch sử thay đổi

Xem [CHANGELOG.md](CHANGELOG.md) để biết các phiên bản và thay đổi.

## ➕ Thêm trò hoặc màn cho bé sắp vào lớp 1

Sửa `src/utils/learnGames.js`: mỗi trò là một mục trong `LEARN_GAMES`, mỗi màn có tên và hàm `make()` ra câu hỏi. Trang chủ tự hiện trò mới. Kiểu câu hỏi mới thì thêm cách vẽ vào `src/components/LearnScenes.js`.

Từ và hình của trò Chữ nào đứng đầu nằm trong `src/utils/letters.js`, từ tiếng Anh nằm trong `src/utils/english.js`.

## 🔊 Giọng đọc

Site phát các file có sẵn trong `audio/`, tạo từ giọng Google Dịch. Thêm hoặc sửa câu đọc thì chạy (cần mạng):

```bash
python scripts/make_voice.py "Câu mới cần đọc"
python scripts/make_voice.py --en "three cats"
```

Câu nào chưa có file sẽ hiện cảnh báo `Chưa có file giọng đọc` trong Console và tạm dùng giọng máy nếu có.

## ➕ Thêm nội dung cho một quốc gia

- Tên tiếng Việt: thêm vào `data/countries-vi.json` (`"mã ISO": "Tên"`).
- Du lịch/văn hóa/ẩm thực/sự thật: thêm vào `data/countries-extra.json`.

- Ảnh: thêm từ khóa mới vào `data/images.json` (`"từ khóa": "URL ảnh trên wikimedia.org"`) sau khi xem ảnh có đúng không. Nếu chưa thêm, site sẽ tự tìm trên Wikipedia và có thể ra ảnh sai.
- Tên thủ đô tiếng Việt: thêm trường `"capital"` cho nước đó trong `data/countries-extra.json` (chỉ cần khi khác tên trong `countries.json`).

Hiện đã có tên tiếng Việt và nội dung chi tiết cho 198 quốc gia và vùng lãnh thổ, gồm đủ các nước thành viên Liên Hợp Quốc.
