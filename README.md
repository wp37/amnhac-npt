# 🎵 AMNHAC-NPT — Hệ Thống Học Liệu Số & Phòng Lab Âm Nhạc THCS (6 – 7 – 8 – 9)

- **Đơn vị chuyên môn:** Trường THCS Nhuận Phú Tân — **Tổ GDTC – Âm nhạc – Nghệ thuật** *(Xã Nhuận Phú Tân, Tỉnh Vĩnh Long)*
- **Tên miền chính thức:** https://amnhac-npt.eztool4teach.com
- **Liên kết dự phòng (Vercel):** https://amnhac-npt.vercel.app
- **Kho mã nguồn (GitHub):** https://github.com/wp37/amnhac-npt
- **Chương trình áp dụng:** SGK **Âm nhạc 6, 7, 8, 9 — Bộ sách Kết nối tri thức với cuộc sống (KNTT)**, bám sát Kế hoạch giáo dục môn học (**Phụ lục 3 — 35 tiết/năm học**: Học kỳ I 18 tiết, Học kỳ II 17 tiết).

---

## 1. Tổng Quan Toàn Trình Chức Năng

### 1.1. Nhận diện & Điều hướng 4 Khối Lớp (6 – 7 – 8 – 9)
- **Academic Topbar:** Nhận diện Trường THCS Nhuận Phú Tân • Tổ GDTC – Âm nhạc – Nghệ thuật, kèm 2 lối tắt 1 chạm: **🎶 Đàn & Sáo Demo SGK** và **🎹 Phòng Lab (6-7-8-9)**.
- **Bộ chọn Khối lớp (Grade Switcher):**
  - Giao diện máy tính: *Floating Segmented Control* (`Lớp 6 | Lớp 7 | Lớp 8 | Lớp 9`).
  - Giao diện điện thoại / Zalo WebView (`<= 640px`): *Dropdown* gọn gàng, chống vỡ bố cục.
  - Bảng màu nhận diện riêng cho từng khối: Lớp 6 (Ngọc lục bảo), Lớp 7 (Xanh dương – Indigo), Lớp 8 (Hổ phách – Cam), Lớp 9 (Đỏ rượu vang – Hồng).
- **Chế độ Trình chiếu (`🖥️ Trình chiếu`):** Tăng cỡ chữ toàn trang phục vụ giáo viên trình chiếu trên TV/máy chiếu và bảng tương tác lớp học.
- **Hồ sơ học sinh & Gamification (`localStorage`):** Lưu họ tên, lớp (ví dụ `6/1`, `9/2`), đếm số ngày tự học liên tục (`🔥 Streak`), tích lũy điểm kinh nghiệm (`🏆 XP`), xếp hạng `1–3 Sao` và điểm `%` cho từng chủ đề.

---

### 1.2. Mở Khóa Trọn Bộ 32/32 Chủ Đề (4 Khối × 8 Chủ Đề · PL3)
Toàn bộ 32 chủ đề (Học kỳ I: Chủ đề 1–4, Tiết 1–17; Học kỳ II: Chủ đề 5–8, Tiết 19–34) đều ở trạng thái **Sẵn sàng**, mỗi chủ đề gồm **5 mục học tương tác chuẩn cấu trúc SGK KNTT**:
1. **🎤 Hát & Gõ đệm:** Thông tin bài hát, nhịp chuẩn SGK (`2/4`, `3/4`, `4/4`, `3/8`, `6/8`), tốc độ BPM gợi ý, tích hợp **Máy giữ nhịp, Sơ đồ đánh nhịp động & 4 pad gõ đệm** (*Trống nhỏ, Thanh phách, Vỗ đùi, Vỗ tay*).
2. **🎧 Nghe nhạc & Thường thức âm nhạc:** Tóm tắt tác phẩm nghe nhạc, nhạc sĩ, nhạc cụ dân tộc/phương Tây chuẩn SGK và **Nhật ký cảm thụ âm nhạc (3–5 câu)** tự động lưu trên trình duyệt.
3. **🎼 Lí thuyết âm nhạc & Đọc nhạc:** Kiến thức trọng tâm + **Khuông nhạc SVG tương tác** (bấm trực tiếp lên từng nốt để nghe cao độ và nhấn **▶ Nghe giai điệu mẫu** chạy sáng đồng bộ từng nốt).
4. **🎹 Nhạc cụ thực hành:** Tích hợp trực tiếp **Đàn Piano / Kèn phím Ảo** hoặc **Sáo Recorder 8 lỗ** tương ứng với nội dung chủ đề.
5. **📝 Trắc nghiệm Chủ đề:** Chấm điểm tức thì, hiển thị giải thích sư phạm chi tiết cho từng câu, trao `1–3 Sao`, lưu điểm `%` lên thẻ ngoài trang chủ và cộng `XP`.

> **Điểm nhấn chuyên sâu Lớp 6 (Chủ đề 1 & Chủ đề 2):** Tích hợp thêm sơ đồ cấu tạo đàn *Pianoforte* (sắc thái `p – mf – f`), Phòng thí nghiệm 4 thuộc tính âm thanh có **Dao động kí sóng âm (`<canvas>` Oscilloscope)**, Gam Đô trưởng & Trục gam, chủ đề Valse *The Blue Danube (3/4)* và bảng quy đổi chữ cái Latin `C–D–E–F–G–A–B`.

---

### 1.3. Thẻ Chuyên Biệt: 🎶 Kho Đàn – Sáo – Nhịp Demo Theo Bài SGK (16 Bài · 6–7–8–9)
- Truy cập trực tiếp từ Topbar, Grade Hero hoặc thẻ nổi bật đầu mỗi khối (`?grade=6&mode=demos`).
- **Đồng bộ thời gian thực 3 lớp trực quan:**
  1. **Khuông nhạc SVG** tự highlight từng nốt đang phát (có cả tên nốt tiếng Việt và kí hiệu Latin `C–B`).
  2. **Chuyển đổi tức thì 2 nhạc cụ:**
     - **🎹 Kèn phím / Piano:** Bàn phím trực quan `C4–D5` tự sáng phím kèm **số ngón tay phải 1–5** chuẩn SGK.
     - **🪈 Sáo Recorder Soprano (8 lỗ chuẩn Baroque):** Tự đổi thế bấm lỗ tay trái (Lỗ 0–3) & tay phải (Lỗ 4–7) cho đủ 9 nốt từ `Đô₁ (C4)` đến `Rê₂ (D5)`.
  3. **🥁 Bật/tắt gõ nhịp phách mạnh–nhẹ** và **thanh trượt tốc độ BPM (`56–144`)** để học sinh tập chậm rồi tăng dần tốc độ.

| Khối | Các bài Demo Đàn – Sáo – Nhịp đã tích hợp |
|---|---|
| **Lớp 6 (6 bài)** | Gam Đô trưởng 2/4 (CĐ1) · Recorder số 1 `Si–La–Son` & Kèn phím 5 ngón (CĐ2) · *The Blue Danube* 3/4 (CĐ2) · *Ode to Joy* & Recorder `Đô₂` (CĐ4) · Recorder số 3 `Rê₂` (CĐ6) · Điệp khúc *Như có Bác trong ngày đại thắng* (CĐ8) |
| **Lớp 7 (4 bài)** | Nhịp lấy đà 2/4 (CĐ1) · Recorder `Đô₂–Rê₂` & Kèn phím C Major (CĐ2) · Ngũ cung *Lí kéo chài* 2/4 (CĐ4) · *Santa Lucia* 3/4 (CĐ6) |
| **Lớp 8 (3 bài)** | Recorder `Mi₁–Rê₁` — *Xòe hoa* dân ca Thái (CĐ2) · Gam La thứ & *Trở về Surriento* 3/4 (CĐ6) · Đảo phách & Recorder `Pha₁` (CĐ7) |
| **Lớp 9 (3 bài)** | Quãng 3–5 & *Nối vòng tay lớn* 2/4 (CĐ1) · *Tháng năm học trò* 4/4 (CĐ3) · Vòng hợp âm `C–Am–F–G` & nét nhạc *Donna* (CĐ5 & 7) |

---

### 1.4. 🃏 Flashcard 3D Có Âm Thanh & 📝 Quiz Tổng Hợp (6 – 7 – 8 – 9)
- **Flashcard 3D (`24 thẻ` — 6 thẻ trọng tâm/khối):** Hiệu ứng lật thẻ 3D mượt mà (`perspective` + `rotateY`), mặt trước hiển thị thuật ngữ & kí hiệu, mặt sau hiển thị giải thích + ví dụ SGK, tích hợp nút **🔊 Nghe âm thanh mẫu** (nốt nhạc/hợp âm minh họa) và cộng `+10 XP` khi lật ôn.
- **Quiz Trắc nghiệm tổng hợp theo khối (`20 câu` — 5 câu/khối):** Bám sát trọng tâm kiểm tra giữa kỳ/cuối kỳ SGK KNTT từng khối, chấm điểm tức thì, giải thích bản chất từng câu, cộng XP & trao sao.

---

### 1.5. 🎹 Cổng Phòng Lab Nhạc Cụ Chung (6 – 7 – 8 – 9)
Gồm 4 công cụ thực hành trực tiếp không cần cài đặt phần mềm:
1. **Đàn Piano Ảo 1 Quãng Tám (`C4 – C5`):** Đa âm (chơi hợp âm cùng lúc), hỗ trợ chuột, màn hình cảm ứng và bàn phím máy tính (`A S D F G H J K` phím trắng; `W E T Y U` phím đen), có nút nghe sẵn Gam Đô trưởng, Hợp âm Đô trưởng (`C–E–G`), Hợp âm La thứ (`A–C–E`), đổi 4 âm sắc (*Piano, Dịu nhẹ Sine, Sáo Recorder, Kèn phím*) và chọn sắc thái `p – mf – f`.
2. **Máy Giữ Nhịp & Sơ Đồ Đánh Nhịp (`2/4 – 3/4 – 4/4`):** Sơ đồ đánh nhịp SVG phát sáng theo từng phách đồng bộ âm thanh trống/thanh phách + 4 pad gõ đệm tương tác.
3. **Dao Động Kí Âm Thanh (`<canvas>` Oscilloscope):** Trực quan hóa sóng âm theo thời gian thực cho 4 thuộc tính *Cao độ, Trường độ, Cường độ, Âm sắc*.
4. **Sáo Recorder Soprano:** Tra cứu nhanh thế bấm và nghe mẫu âm sắc.

---

### 1.6. 📲 Hệ Thống Chia Sẻ Zalo 1 Chạm (Thẻ Bài Học & Mã QR)
- Mỗi chủ đề đều có nút **📲 QR** mở **Thẻ Bài Học & Mã QR** (nền Navy `#091326`, viền vàng Gold) kèm 2 nút sao chép nhanh: **Sao chép Link** và **Sao chép tin nhắn gửi Zalo**.
- **Hệ thống đường dẫn 1 chạm (Deep-Link URL):**
  - Vào thẳng 1 chủ đề: `https://amnhac-npt.eztool4teach.com/?grade=6&unit=g6-c01` *(từ `g6-c01` đến `g9-c08`)*
  - Vào thẳng Kho Đàn & Sáo Demo: `https://amnhac-npt.eztool4teach.com/?grade=8&mode=demos`
  - Vào thẳng Flashcard 3D: `https://amnhac-npt.eztool4teach.com/?grade=7&mode=flashcard`
  - Vào thẳng Quiz theo khối: `https://amnhac-npt.eztool4teach.com/?grade=9&mode=quiz`
  - Vào thẳng Phòng Lab: `https://amnhac-npt.eztool4teach.com/?lab=piano` *(hoặc `metronome`, `osc`, `recorder`)*

---

## 2. Kiến Trúc Kỹ Thuật & Cấu Trúc Thư Mục

- **Công nghệ:** Thuần **HTML5 + Vanilla CSS3 + JavaScript ES6 + Web Audio API** (không cần bước build, không phụ thuộc CDN âm thanh ngoài, dung lượng rất nhẹ, tải tức thì 0ms trên điện thoại và Zalo WebView).

```text
amnhac-npt/
├── index.html          # Khung giao diện chuẩn hệ sinh thái THCS Nhuận Phú Tân & các Modal
├── vercel.json         # Cấu hình Clean URLs cho Vercel Edge Network
├── css/
│   └── styles.css      # Thiết kế Bento Card Light, 4 bảng màu khối 6-7-8-9, Dark Studio, 3D Flashcard, Responsive Zalo WebView
└── js/
    ├── audio.js        # Bộ tổng hợp âm thanh Web Audio API đa âm sắc (Piano, Sine, Recorder, Melodica, Strings, Percussion)
    ├── notation.js     # Bộ vẽ SVG: Khuông nhạc tương tác, Sáo Recorder 8 lỗ Baroque, Kèn phím 1–5 ngón, Đánh nhịp 2/4–3/4–4/4
    ├── curriculum.js   # Khung 32 Chủ đề (6-7-8-9 KNTT bám PL3), dữ liệu chuyên sâu CĐ 1–2 Lớp 6, 24 Flashcard 3D & 20 câu Quiz khối
    ├── units-all.js    # Học liệu tương tác đầy đủ (Hát, Nghe, Lí thuyết, Nhạc cụ, Trắc nghiệm) cho 30 chủ đề còn lại
    ├── studio.js       # Cổng Phòng Lab Nhạc Cụ (Piano C4–C5, Metronome, Oscilloscope, Recorder)
    ├── demos.js        # Kho 16 bài Đàn – Sáo – Nhịp Demo đồng bộ theo SGK 6-7-8-9
    └── app.js          # Bộ điều phối SPA, Deep-link URL, LocalStorage (XP/Streak/Sao/Nhật ký) & Zalo QR Poster
```

---

## 3. Hướng Dẫn Chạy Thử Local & Xuất Bản

### Chạy thử trên máy tính
```bash
git clone https://github.com/wp37/amnhac-npt.git
cd amnhac-npt
python -m http.server 8000
```
Mở trình duyệt tại `http://localhost:8000`.

### Kiểm tra cú pháp & Triển khai cập nhật
```bash
# Kiểm tra nhanh cú pháp toàn bộ module JS
node --check js/audio.js && node --check js/notation.js && node --check js/curriculum.js && node --check js/units-all.js && node --check js/studio.js && node --check js/demos.js && node --check js/app.js

# Đồng bộ GitHub & Deploy Production lên Vercel
git add -A
git commit -m "Update amnhac-npt"
git push origin main
npx vercel --prod --yes
```
