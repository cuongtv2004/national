# Changelog

Toàn bộ thay đổi đáng chú ý của dự án **Cờ Các Nước** được ghi lại tại đây.

Định dạng theo [Keep a Changelog](https://keepachangelog.com/vi/1.1.0/),
và dự án tuân theo [Semantic Versioning](https://semver.org/lang/vi/).

## [1.16.0] - 2026-12-30

### Đã thêm
- Góc **Tiếng Anh** 💬 với 50 từ theo 5 chủ đề (màu sắc, con vật, số đếm, đồ ăn, quanh bé) và 3 trò: **Học từ mới** 🎨 (xem thẻ, nghe đọc), **Nghe và chọn hình** 🎧 (6 màn), **Nghe và đếm** 🐥 ("three cats" là mấy con mèo?, 3 màn).
- 100 file giọng Google tiếng Anh trong `audio/en/`; `scripts/make_voice.py --en` để thêm câu.

### Thay đổi
- `data/voice.json` đổi tên thành `data/voice-vi.json`, thêm `data/voice-en.json`.

## [1.15.0] - 2026-12-30

### Thay đổi
- Các trò cho bé sắp vào lớp 1 đọc đề, gợi ý và lời khen bằng **giọng Google** tạo sẵn (272 file trong `audio/vi/`). Máy nào cũng có tiếng, không còn phụ thuộc giọng đọc của trình duyệt.
- `scripts/make_voice.py`: tạo file giọng khi thêm câu mới.

### Đã bỏ
- Trang thu âm chữ cái cho bố mẹ (`/thu-am`) và `data/letter-sounds.json`.

## [1.14.0] - 2026-12-30

### Đã thêm
- Góc **Chữ cái** 🔤 với 3 trò: **Tìm chữ giống nhau** 🔍 (có màn chữ dễ nhầm và chữ hoa – chữ thường), **Nghe và chọn chữ** 👂 (5 màn, đủ 29 chữ), **Chữ nào đứng đầu** 🖼️ (nhìn hình đoán chữ đầu của từ).
- Trang **Bố mẹ thu âm chữ cái** 🎙️ (`/thu-am`): thu, nghe thử, xóa từng chữ; tải file bản thu để nạp vào máy khác hoặc đưa vào `data/letter-sounds.json` cho mọi máy.
- Chữ cái trong trò chơi dùng phông Andika, chữ a và g có dáng gần với sách lớp 1.

## [1.13.0] - 2026-12-30

### Đã thêm
- Trang chủ mới chia theo **góc học** (Toán, Tư duy, Thế giới) cho bé sắp vào lớp 1.
- 3 trò mới, mỗi màn 8 câu và được thưởng sao: **Đếm hình** 🍎 (4 màn), **Kéo co với voi** 🐘 (cộng trừ trong phạm vi 10, 5 màn), **Tìm quy luật** 🚂 (4 màn).
- Tự đọc đề và gợi ý bằng tiếng Việt khi máy có giọng Việt; nếu không có thì nhắc bố mẹ đọc giúp. Chọn sai không bị trừ điểm, chỉ hiện gợi ý để thử lại.

### Thay đổi
- Trang chủ cũ về cờ chuyển sang mục **Thế giới** (`/the-gioi`); menu "Trò chơi" đổi tên thành "Trò chơi cờ".

## [1.12.0] - 2026-12-27

### Đã thêm
- Trò **Đi đường bộ** 🚗 (`/thu-thach/duong-bo`): đi từ nước này sang nước kia chỉ qua các nước láng giềng. Bản đồ tự phóng to theo hành trình và bấm được; có nút Lùi lại, Gợi ý, và so với đường ngắn nhất khi tới đích.
- 4 chặng: Dạo chơi, Đi xa, Xuyên lục địa, và Từ Việt Nam.

## [1.11.0] - 2026-12-27

### Đã thêm
- Trang chi tiết có thêm **Ngôn ngữ**, **Tiền tệ** (kèm ký hiệu như ₫, €, ¥) và **Nước láng giềng** 🧭: bấm vào lá cờ để "sang thăm" nước bên cạnh; nước không giáp biển có ghi chú riêng.
- `data/details-vi.json`: tên tiếng Việt của ngôn ngữ và tiền tệ, cùng các chỗ sửa dữ liệu gốc. Thêm 2 test.

### Đã sửa
- Dữ liệu gốc lỗi thời: Bulgaria dùng euro (từ 1/2026), Cuba bỏ peso chuyển đổi, Zimbabwe dùng ZiG, Sri Lanka không có láng giềng trên đất liền...
- Ảnh cờ lỗi ở một nước không còn làm nước xem sau đó cũng hiện emoji.

## [1.10.0] - 2026-12-27

### Đã thêm
- **Ôn câu hay sai** 🔁 cho trò Đoán cờ và Đoán thủ đô: site tự ghi nhớ câu bé trả lời sai (lưu trong máy), bé vào ôn lại lúc chọn khu vực. Trả lời đúng 2 lần thì câu đó được gỡ khỏi danh sách.
- Cuối mỗi lượt có mục "Cùng ghi nhớ nhé" liệt kê các câu vừa sai kèm đáp án; trang Trò chơi hiện số câu cần ôn.

## [1.9.0] - 2026-12-26

### Đã thêm
- Trò **Đoán thủ đô** 🏛️ (`/thu-thach/thu-do`), 2 kiểu chơi: xem nước chọn thủ đô, và xem thủ đô chọn nước. Chọn được theo châu lục; trả lời xong hiện đáp án đầy đủ để bé ghi nhớ.
- Trò này gồm 178 nước: bỏ các nước mà tên đã lộ đáp án (Singapore, Mexico...) và nơi thủ đô không chính thức hoặc còn tranh chấp.

## [1.8.1] - 2026-12-26

### Đã sửa
- Rà bằng mắt ảnh của toàn bộ 1384 từ khóa Du lịch / Ẩm thực / Văn hóa và thay các ảnh sai: bản đồ, lá cờ, logo hoặc nhầm hẳn chủ đề (vd "Lâu đài Mir" ra trạm vũ trụ Mir, "Đảo Margarita" ra ly cocktail, "Nhà đất" ra bảng chứng khoán).
- Bỏ các mục du lịch / món ăn bị lặp ở Libya, Botswana, Nam Sudan, Cộng hòa Congo, Gambia.
- Guinea: "Thác Soumba" đổi thành "Thác Kilissi (Kindia)"; Barbados: ảnh văn hóa đổi sang "Nhạc calypso" vì không có ảnh đúng.

### Đã đổi
- Ảnh đã duyệt lưu trong `data/images.json` và được dùng trước; việc tự tìm trên Wikipedia chỉ còn cho từ khóa mới. Ảnh tải ở cỡ 500px thay vì ảnh gốc nên trang chi tiết nhẹ hơn.
- Ảnh tải lỗi sẽ hiện emoji thay vì khung ảnh vỡ.

## [1.8.0] - 2026-12-26

### Đã thêm
- 8 quốc gia có đủ tên tiếng Việt và nội dung: **Antigua và Barbuda, Comoros, Dominica, Grenada, Saint Kitts và Nevis, Saint Lucia, São Tomé và Príncipe, Saint Vincent và Grenadines**. Các nước này nay có trong trò chơi và bộ sưu tập (190 → 198).
- Test kiểm tra mọi nước thành viên Liên Hợp Quốc đều có tên tiếng Việt và nội dung.

### Đã đổi
- Tên thủ đô hiển thị theo tiếng Việt khi có tên quen dùng (Hà Nội, Bắc Kinh, Luân Đôn, Moskva...).
- Tên khu vực hiển thị bằng tiếng Việt (Đông Nam Á, Tây Phi, Vùng Caribe...).

### Đã sửa
- Thủ đô chưa đúng hoặc chưa đủ: Sri Lanka, Eswatini, Bolivia, Nam Phi, Nauru, Hồng Kông; Guinea Xích Đạo cập nhật sang Ciudad de la Paz (đổi từ 1/2026).

## [1.7.3] - 2026-12-26

### Đã sửa
- Trò **Lật thẻ ghi nhớ**: lật nhanh thẻ thứ ba ngay sau khi ghép đúng một cặp làm thẻ đó bị kẹt, không thể hoàn thành ván. Bấm "Ván mới" khi đang xử lý cặp thẻ cũng không còn ảnh hưởng tới ván sau.
- Lá cờ hiển thị trọn vẹn ở mọi trang, không còn bị cắt rìa với các cờ khác tỉ lệ 3:2 (Nepal, Monaco, Thụy Sĩ, Qatar...).

## [1.7.2] - 2026-06-21

### Đã sửa
- Hoàn tất rà soát ảnh: audit toàn bộ 1332 từ khóa (Du lịch/Ẩm thực/Văn hóa, 190 nước). 6 từ khóa còn thiếu ảnh Wikipedia — **Dãy núi Sharr, Momo, Mì Lagman, Phô mai nâu, Đảo Sal, Bánh Quesillo** — nay đã có ảnh qua bảng `OVERRIDES` trỏ tới tên bài tin cậy.
- `Đảo Sal` đổi sang ảnh bãi biển (Santa Maria, Cape Verde) thay vì ảnh bản đồ.

### Đã thêm
- `wikiImage.js`: tầng dự phòng **Wikidata P18** (ảnh) — chỉ chạy khi tất cả các tầng Wikipedia đều trượt, nên không phát sinh request cho từ khóa đã có ảnh. Miễn phí, không cần khóa API, CORS sẵn; dựng URL ảnh qua Commons `Special:FilePath`. Tăng độ phủ cho các mục chưa có ảnh trên Wikipedia.
- Bước `summary('es')` trong chuỗi override — xử lý bài chỉ tồn tại trên Wikipedia tiếng Tây Ban Nha (vd món Quesillo của Nicaragua).

## [1.7.1] - 2026-06-20

### Đã thêm
- Bộ kiểm thử Python trong `tests/`: `test_data.py` (kiểm tra dữ liệu JSON, không cần cài gì) và `test_e2e.py` (Playwright mở từng trang, bắt lỗi Console). Hướng dẫn chạy trong README.

## [1.7.0] - 2026-06-20

### Đã thêm
- **Quả địa cầu 3D** 🌐 trong trang Bản đồ: nút chuyển giữa "Bản đồ phẳng" và "Quả địa cầu". Quả cầu tự quay nhẹ, kéo để xoay bằng tay, chạm vào một quốc gia để xem tên và mở chi tiết. Vẽ bằng canvas + d3-geo (orthographic), vẫn no-build.

## [1.6.0] - 2026-06-20

### Đã thêm
- **Ý nghĩa lá cờ**: trang chi tiết mỗi quốc gia có mục giải thích màu sắc/biểu tượng trên lá cờ (cho cả 190 nước), viết đơn giản cho trẻ.
- **Cờ song sinh** (`/co-song-sinh`): bộ sưu tập các cặp cờ trông giống nhau (Indonesia–Monaco, Tchad–Romania, Na Uy–Iceland...) kèm cách phân biệt; có lối vào từ trang chủ.

## [1.5.0] - 2026-06-20

### Đã thêm
- **Trang Trò chơi** (hub) gom các trò chơi học cờ.
- Trò **Tìm trên bản đồ**: hiện tên nước, bé bấm đúng vị trí trên bản đồ thế giới.
- Trò **Lật thẻ ghi nhớ**: ghép cặp lá cờ ↔ tên nước (memory match).
- **Sổ tay sưu tập** (`/bo-suu-tap`): theo dõi cờ đã xem/đoán đúng, hiển thị tiến độ theo từng châu lục + tổng thể; cờ chưa sưu tập hiện mờ.

### Đã đổi
- Mục "Thử thách" đổi tên thành **"Trò chơi"**; quiz đoán cờ chuyển sang `/thu-thach/doan-co`.

## [1.4.1] - 2026-06-20

### Đã sửa
- Bản đồ: các quốc gia vắt qua kinh tuyến 180° (Nga, Fiji...) bị vẽ thành vệt ngang dài. Chuyển sang dùng `d3-geo` (tự cắt ở kinh tuyến 180°) nên các nước này hiển thị đúng.
- Loại bỏ Nam Cực khỏi bản đồ (không phải châu lục để học, gây vệt ở mép dưới).
- Đã kiểm tra vị trí toàn bộ 176 quốc gia trên bản đồ bằng trình duyệt: không nước nào lệch vị trí, không còn vệt ngang, không lỗi console.

## [1.4.0] - 2026-06-20

### Đã thêm
- Màn hình **Bản đồ thế giới** 🗺️ (route `/ban-do`): bản đồ tô màu theo châu lục, có nhãn từng châu (Châu Á, Châu Âu...) giúp bé hình dung vị trí và phạm vi sẽ học.
- Chạm vào một quốc gia trên bản đồ để xem tên + châu lục và mở trang chi tiết.
- Bản đồ dựng từ dữ liệu world-atlas (TopoJSON) bundle sẵn; tô màu theo mã số ISO (ccn3) khớp với dữ liệu quốc gia.

### Đã sửa
- Phần Thử thách chỉ còn chọn các nước có tên tiếng Việt thật (190 nước); loại bỏ lãnh thổ phụ thuộc và "Châu Nam Cực" khỏi danh sách khu vực.

## [1.3.0] - 2026-06-20

### Đã thêm
- Phần **Thử thách** cho phép chọn **châu lục** trước khi chơi (hoặc "Cả thế giới"), giúp bé mới học luyện theo từng khu vực cho dễ nhớ.
- Câu hỏi và đáp án nhiễu đều nằm trong châu lục đang chơi; có nút "Đổi khu vực" và hiển thị tên khu vực trong lúc chơi.

## [1.2.2] - 2026-06-20

### Đã sửa
- Khắc phục nhiều ảnh không hiển thị ở mục Du lịch / Ẩm thực / Văn hóa (vd nước Anh: Big Ben, Stonehenge, London Eye, Fish and Chips...).
- `wikiImage.js` tìm ảnh theo nhiều tầng hơn: bỏ tiền tố mô tả mở rộng (Thủ đô, Thác nước, Món, Bánh, Súp...) và **fallback tìm trên Wikipedia tiếng Anh** khi tiếng Việt không có.
- Thay 24 từ khóa quá hiếm (không có ảnh) bằng từ tương đương nổi tiếng, chính xác cho từng nước.
- Đã rà soát toàn bộ 1341 từ khóa ảnh của 190 nước; độ phủ ảnh đạt ~100%.

## [1.2.1] - 2026-06-20

### Đã sửa
- Tối ưu hiển thị trên điện thoại: tên quốc gia dài và số liệu tự xuống dòng (`break-words`), cỡ chữ tiêu đề và số liệu nhỏ lại hợp lý ở màn hình hẹp.

## [1.2.0] - 2026-06-20

### Đã thêm
- Mở rộng nội dung chi tiết từ **29 → 190 quốc gia** (phủ 100% các nước có tên tiếng Việt).
- Mỗi quốc gia có đủ: địa danh du lịch, mô tả văn hóa, từ khóa ảnh văn hóa, món ăn đặc trưng và các sự thật thú vị.
- Nội dung được soạn riêng cho trẻ 6–12 tuổi, tập trung thiên nhiên, ẩm thực, kỳ quan; các nước nhạy cảm được xử lý tế nhị (chỉ nêu di sản, thiên nhiên, món ăn).

## [1.1.0] - 2026-06-20

### Đã thêm
- Hình ảnh minh họa cho các mục **Du lịch / Ẩm thực / Văn hóa** ở trang chi tiết quốc gia.
- Component `ImageCard`: hiện khung chờ (skeleton) khi tải, ảnh khi có, và emoji dự phòng khi không tìm thấy.
- Lấy ảnh tự động từ **Wikipedia tiếng Việt** theo tên (CORS sẵn, không cần khóa API).
- Bộ nhớ đệm ảnh (bộ nhớ + `sessionStorage`) để không tải lại nhiều lần.
- Trường `cultureImage` trong dữ liệu để chọn ảnh đại diện cho văn hóa từng nước.
- Ghi nguồn ảnh Wikipedia ở chân trang.

### Đã gỡ
- Component `Chips` cũ (thay bằng lưới ảnh).

## [1.0.0] - 2026-06-20

### Đã thêm
- Khởi tạo website **Cờ Các Nước** theo kiến trúc **no-build** (không cần Node.js/npm): React + htm + react-router qua CDN, Tailwind Play CDN.
- **Trang chủ**: hero với hiệu ứng "mưa cờ" trên canvas, lá cờ bí ẩn hàng ngày, lưới cờ nổi bật và lưới châu lục.
- **Khám phá**: gallery ~190 lá cờ, tìm kiếm không dấu, lọc theo châu lục, trạng thái rỗng thân thiện.
- **Chi tiết quốc gia**: cờ lớn, 3 dòng tên (Việt / Anh / tên người Anh) kèm nút 🔊 phát âm tiếng Anh, thông tin thủ đô – châu lục – diện tích.
- **Trò chơi đố cờ** với 3 chế độ: Cờ → tên tiếng Việt, Tên → chọn cờ, Cờ → tên tiếng Anh (có đọc to đáp án).
- Hệ thống **sao và huy hiệu** lưu trong `localStorage`.
- Dữ liệu quốc gia tĩnh từ bộ dữ liệu mở `mledoze/countries`; ảnh cờ từ `flagcdn.com` (kèm dự phòng emoji khi ảnh lỗi).
- Phát âm tiếng Anh bằng Web Speech API (tự bỏ qua nếu trình duyệt không hỗ trợ).
- Hỗ trợ truy cập: `alt` cho ảnh, điều hướng bàn phím, `prefers-reduced-motion`, vùng chạm ≥ 48px.
- Cấu hình sẵn cho **GitHub Pages**: `HashRouter` + `.nojekyll`.
- `README.md` hướng dẫn chạy local và triển khai.

[1.5.0]: https://github.com/cuongtv2004/national/releases/tag/v1.5.0
[1.4.1]: https://github.com/cuongtv2004/national/releases/tag/v1.4.1
[1.4.0]: https://github.com/cuongtv2004/national/releases/tag/v1.4.0
[1.3.0]: https://github.com/cuongtv2004/national/releases/tag/v1.3.0
[1.2.2]: https://github.com/cuongtv2004/national/releases/tag/v1.2.2
[1.2.1]: https://github.com/cuongtv2004/national/releases/tag/v1.2.1
[1.2.0]: https://github.com/cuongtv2004/national/releases/tag/v1.2.0
[1.1.0]: https://github.com/cuongtv2004/national/releases/tag/v1.1.0
[1.0.0]: https://github.com/cuongtv2004/national/releases/tag/v1.0.0
