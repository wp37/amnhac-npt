/**
 * Học Liệu Tương Tác Trọn Bộ 30 Chủ Đề Còn Lại (Lớp 6 CĐ 3–8 & Lớp 7, 8, 9 CĐ 1–8)
 * Bám sát SGK Âm nhạc 6–7–8–9 (Kết nối tri thức với cuộc sống) & Phụ lục 3 (35 tiết/năm)
 * Đơn vị: Tổ GDTC – Âm nhạc – Nghệ thuật • Trường THCS Nhuận Phú Tân
 */
window.AllUnitModules = {
  // ========================== LỚP 6 (CĐ 3 – 8) ==========================
  'g6-c03': {
    meter: '4/4', bpm: 88, instrument: 'piano',
    songInfo: 'Bài hát "Thầy cô là tất cả" (nhịp 4/4, sắc thái tha thiết, biết ơn). Thực hành hát nối tiếp, hòa giọng kết hợp gõ đệm phách mạnh – nhẹ – mạnh vừa – nhẹ.',
    listenTitle: 'Nghe nhạc: Nhớ ơn thầy cô & Giới thiệu hình thức hát bè',
    listenDesc: 'Cảm nhận tình cảm tri ân thầy cô và phân biệt hát bè hòa âm (2 bè đi song song quãng 3/6) với hát bè phức điệu.',
    theoryTitle: 'Nhịp 4/4 (C) & Bài đọc nhạc số 2 (Suliko)',
    theoryDesc: 'Nhịp 4/4 gồm 4 phách trong mỗi ô nhịp, mỗi phách bằng 1 nốt đen: Phách 1 Mạnh (↓), Phách 2 Nhẹ (←), Phách 3 Mạnh vừa (→), Phách 4 Nhẹ (↑).',
    melody: [{ note: 'E4', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true }, { note: 'F4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'D4', beats: 2 }],
    quiz: [
      { q: 'Nhịp 4/4 (kí hiệu C) có thứ tự trọng âm các phách như thế nào?', opts: ['Mạnh – Nhẹ – Mạnh vừa – Nhẹ', 'Mạnh – Nhẹ – Nhẹ – Nhẹ', 'Mạnh – Mạnh – Nhẹ – Nhẹ', 'Nhẹ – Mạnh – Nhẹ – Mạnh'], ans: 0, exp: 'Nhịp 4/4 gồm 4 phách đen: Phách 1 mạnh, phách 2 nhẹ, phách 3 mạnh vừa, phách 4 nhẹ.' },
      { q: 'Hình thức hát bè giúp bản nhạc có hiệu quả nghệ thuật gì?', opts: ['Làm giai điệu đầy đặn, giàu màu sắc hòa âm', 'Chỉ hát nhanh hơn', 'Không cần giữ nhịp', 'Chỉ dùng cho đơn ca'], ans: 0, exp: 'Hát bè tạo chiều sâu hòa âm, làm ca khúc trở nên phong phú và biểu cảm hơn.' },
      { q: 'Khi đánh nhịp 4/4, tay di chuyển theo thứ tự nào?', opts: ['Xuống – Trái – Phải – Lên', 'Lên – Xuống – Trái – Phải', 'Xuống – Lên', 'Xuống – Phải – Lên'], ans: 0, exp: 'Sơ đồ đánh nhịp 4/4 chuẩn: Phách 1 xuống, phách 2 sang trái, phách 3 sang phải, phách 4 đi lên.' }
    ]
  },
  'g6-c04': {
    meter: '4/4', bpm: 98, instrument: 'recorder',
    songInfo: 'Bài hát "Những ước mơ" viết với giai điệu tươi sáng, bay bổng, thể hiện khát vọng hòa bình của tuổi thơ.',
    listenTitle: 'Giao hưởng số 9 (Beethoven) & Nhạc sĩ Văn Ký (Bài ca hy vọng)',
    listenDesc: 'Nghe trích đoạn Chương IV "Hướng tới niềm vui" (Ode to Joy) của thiên tài L.v. Beethoven và tìm hiểu nhạc sĩ Văn Ký với ca khúc bất hủ "Bài ca hy vọng".',
    theoryTitle: 'Nhạc cụ Sáo Recorder (Nốt Đô₂ – C5) & Kèn phím luồn ngón',
    theoryDesc: 'Trên Sáo Recorder, bấm nốt Đô₂ (C5) bằng cách bịt lỗ 0 (ngón cái) và lỗ 2 (ngón giữa tay trái). Trên Kèn phím, tập luồn ngón cái (1) dưới ngón giữa (3) từ Mi sang Pha.',
    melody: [{ note: 'E4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'F4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true }, { note: 'G4', beats: 1 }, { note: 'F4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'D4', beats: 1 }],
    quiz: [
      { q: 'Đoạn trích "Hướng tới niềm vui" (Ode to Joy) thuộc tác phẩm nổi tiếng nào?', opts: ['Giao hưởng số 5', 'Giao hưởng số 9 của Beethoven', 'The Blue Danube', 'Lullaby của Brahms'], ans: 1, exp: 'Ode to Joy nằm ở Chương IV bản Giao hưởng số 9 của Ludwig van Beethoven.' },
      { q: 'Tác giả ca khúc "Bài ca hy vọng" (Thưởng thức âm nhạc CĐ 4) là nhạc sĩ nào?', opts: ['Trịnh Công Sơn', 'Văn Ký', 'Phạm Tuyên', 'Hoàng Việt'], ans: 1, exp: 'Nhạc sĩ Văn Ký sáng tác "Bài ca hy vọng" năm 1958 với tinh thần lạc quan, tràn đầy niềm tin.' },
      { q: 'Để thổi nốt Đô₂ (C5) trên Sáo Recorder Soprano, ta bịt những lỗ nào?', opts: ['Lỗ 0 và Lỗ 2', 'Lỗ 0 và Lỗ 1', 'Lỗ 0, 1, 2, 3', 'Mở tất cả các lỗ'], ans: 0, exp: 'Thế bấm nốt Đô₂ (C5): ngón cái bịt lỗ 0 phía sau và ngón giữa tay trái bịt lỗ 2.' }
    ]
  },
  'g6-c05': {
    meter: '2/4', bpm: 96, instrument: 'recorder',
    songInfo: 'Bài hát "Mưa rơi" — Dân ca Khơ Mú (Tây Bắc), nhịp 2/4, giai điệu hồn nhiên, giàu âm hưởng núi rừng.',
    listenTitle: 'Hòa tấu "Mừng hội hoa bông" & Giới thiệu Khèn, Sáo trúc',
    listenDesc: 'Tìm hiểu Khèn (nhạc cụ hơi đa âm đặc sắc của đồng bào vùng cao) và Sáo trúc (nhạc cụ hơi truyền thống làm bằng ống trúc/nứa có 6 lỗ bấm).',
    theoryTitle: 'Bài đọc nhạc số 3 (Âm hưởng dân ca, nhịp 2/4)',
    theoryDesc: 'Luyện đọc chính xác các quãng đặc trưng của dân ca (Đô – Rê – Mi – Son – La) kết hợp gõ đệm phách mạnh – nhẹ.',
    melody: [{ note: 'G4', beats: 1 }, { note: 'A4', beats: 1, barAfter: true }, { note: 'G4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true }, { note: 'D4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true }, { note: 'G4', beats: 2 }],
    quiz: [
      { q: 'Bài hát "Mưa rơi" trong Chủ đề 5 thuộc dân ca dân tộc nào?', opts: ['Dân ca Khơ Mú', 'Dân ca Quan họ', 'Dân ca Nam Bộ', 'Dân ca Chăm'], ans: 0, exp: '"Mưa rơi" là bài dân ca Khơ Mú với giai điệu tươi vui, trong trẻo.' },
      { q: 'Hai nhạc cụ hơi dân tộc được giới thiệu ở Chủ đề 5 là gì?', opts: ['Đàn bầu và Đàn tranh', 'Khèn và Sáo trúc', 'Đàn nguyệt và Đàn tính', 'Trống cơm và Chiêng'], ans: 1, exp: 'SGK Âm nhạc 6 CĐ 5 giới thiệu Khèn và Sáo trúc.' },
      { q: 'Sáo trúc truyền thống thường được chế tác từ chất liệu nào?', opts: ['Ống trúc hoặc nứa già', 'Kim loại đồng', 'Gỗ thông', 'Nhựa tổng hợp'], ans: 0, exp: 'Sáo trúc được làm từ ống trúc/nứa già phơi khô, tạo âm sắc mượt mà, sâu lắng.' }
    ]
  },
  'g6-c06': {
    meter: '3/4', bpm: 84, instrument: 'piano', pickupBeats: 1,
    songInfo: 'Bài hát "Chỉ có một trên đời" (Trương Quang Lục), giai điệu tha thiết, dạt dào tình mẫu tử.',
    listenTitle: 'Nhạc sĩ Johannes Brahms & Khúc hát ru (Lullaby)',
    listenDesc: 'Thưởng thức bản "Lullaby" (Wiegenlied) êm dịu ở nhịp 3/4 của nhà soạn nhạc người Đức Johannes Brahms.',
    theoryTitle: 'Cung và Nửa cung · Bài đọc nhạc số 4 · Recorder Rê₂ (D5)',
    theoryDesc: 'Cung (1 cung) và nửa cung (1/2 cung) là đơn vị đo khoảng cách cao độ. Giữa Mi–Pha (E–F) và Si–Đô (B–C) là nửa cung tự nhiên; các bậc liền kề còn lại cách nhau 1 cung.',
    melody: [{ note: 'E4', beats: 0.5 }, { note: 'E4', beats: 0.5, barAfter: true }, { note: 'G4', beats: 1.5 }, { note: 'E4', beats: 0.5 }, { note: 'E4', beats: 1, barAfter: true }, { note: 'G4', beats: 2 }, { note: 'E4', beats: 0.5 }, { note: 'G4', beats: 0.5, barAfter: true }, { note: 'C5', beats: 1 }, { note: 'B4', beats: 1.5 }, { note: 'A4', beats: 0.5, barAfter: true }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 1 }],
    quiz: [
      { q: 'Hai cặp bậc âm tự nhiên nào cách nhau nửa cung (1/2 cung)?', opts: ['Đô–Rê và Mi–Pha', 'Mi–Pha và Si–Đô', 'Pha–Son và La–Si', 'Rê–Mi và Son–La'], ans: 1, exp: 'Mi–Pha (E–F) và Si–Đô (B–C) không có phím đen ở giữa nên cách nhau 1/2 cung.' },
      { q: 'Tác phẩm "Lullaby" (Khúc hát ru) nổi tiếng là của nhạc sĩ nào?', opts: ['W.A. Mozart', 'L.v. Beethoven', 'Johannes Brahms', 'Johann Strauss II'], ans: 2, exp: 'Johannes Brahms (Đức) sáng tác bản Lullaby ở nhịp 3/4 vô cùng dịu dàng.' },
      { q: 'Trên Sáo Recorder, để thổi nốt Rê₂ (D5) ta bấm thế nào?', opts: ['Mở lỗ 0, chỉ bịt lỗ 2', 'Bịt lỗ 0 và lỗ 1', 'Bịt lỗ 0, 1, 2, 3', 'Bịt tất cả 8 lỗ'], ans: 0, exp: 'Nốt Rê₂ (D5) mở hoàn toàn lỗ 0 phía sau và chỉ bịt lỗ 2 bằng ngón giữa tay trái.' }
    ]
  },
  'g6-c07': {
    meter: '4/4', bpm: 92, instrument: 'piano',
    songInfo: 'Bài hát "Hãy để mặt trời luôn chiếu sáng" (Nhạc Nga), nhịp điệu khỏe khoắn, vang sáng ngợi ca hòa bình và tuổi thơ.',
    listenTitle: 'Nghe nhạc: Auld Lang Syne (Dân ca Scotland)',
    listenDesc: 'Cảm nhận giai điệu ngũ cung ấm áp của bài hát truyền thống nổi tiếng toàn cầu thường vang lên trong dịp đón năm mới và chia tay.',
    theoryTitle: 'Các bậc chuyển hóa & Dấu hóa (♯ Thăng, ♭ Giáng, ♮ Bình)',
    theoryDesc: 'Dấu thăng (♯) nâng cao nốt lên 1/2 cung; Dấu giáng (♭) hạ thấp nốt xuống 1/2 cung; Dấu bình (♮) hủy bỏ hiệu lực của dấu thăng/giáng trước đó.',
    melody: [{ note: 'G4', beats: 1 }, { note: 'F#4', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'A4', beats: 1, barAfter: true }, { note: 'G4', beats: 1 }, { note: 'F4', accidental: 'n', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'D4', beats: 1, barAfter: true }, { note: 'C4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'Bb4', beats: 1 }, { note: 'A4', beats: 1, barAfter: true }, { note: 'G4', beats: 2 }, { note: 'C5', beats: 2 }],
    quiz: [
      { q: 'Dấu hóa nào có tác dụng hạ thấp cao độ của nốt nhạc xuống nửa cung?', opts: ['Dấu thăng (♯)', 'Dấu giáng (♭)', 'Dấu bình (♮)', 'Dấu chấm dôi (.)'], ans: 1, exp: 'Dấu giáng (♭) hạ thấp cao độ xuống 1/2 cung; dấu thăng (♯) nâng cao 1/2 cung.' },
      { q: 'Tác dụng của dấu bình (♮) là gì?', opts: ['Nâng cao 1 cung', 'Hủy bỏ hiệu lực dấu thăng/giáng, đưa nốt về cao độ tự nhiên', 'Kéo dài nốt nhạc', 'Báo hiệu kết bài'], ans: 1, exp: 'Dấu bình (♮) trả nốt nhạc về cao độ gốc ban đầu.' },
      { q: 'Ca khúc "Auld Lang Syne" có nguồn gốc từ đâu?', opts: ['Dân ca Scotland', 'Dân ca Ý', 'Dân ca Nhật Bản', 'Dân ca Pháp'], ans: 0, exp: 'Auld Lang Syne là bài dân ca truyền thống nổi tiếng của Scotland.' }
    ]
  },
  'g6-c08': {
    meter: '2/4', bpm: 108, instrument: 'piano',
    songInfo: 'Bài hát "Bác Hồ – Người cho em tất cả" (Hoàng Long – Hoàng Lân), nhịp điệu rộn ràng, tươi vui, thể hiện tình cảm kính yêu Bác Hồ.',
    listenTitle: 'Việt Nam quê hương tôi & Như có Bác trong ngày đại thắng (NS Phạm Tuyên)',
    listenDesc: 'Tìm hiểu hoàn cảnh ra đời đặc biệt đêm 28/4/1975 của ca khúc "Như có Bác trong ngày đại thắng" do nhạc sĩ Phạm Tuyên sáng tác chỉ trong 2 giờ.',
    theoryTitle: 'Ôn tập cuối năm & Thực hành nhạc cụ tổng hợp (Trang 64)',
    theoryDesc: 'Tổng hợp toàn bộ kiến thức lớp 6: 4 thuộc tính âm thanh, nhịp 2/4–3/4–4/4, chữ cái Latin, cung–nửa cung, dấu hóa và thổi/đàn điệp khúc chào mừng.',
    melody: [{ note: 'G4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true }, { note: 'C5', beats: 1 }, { note: 'B4', beats: 1, barAfter: true }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 1 }],
    quiz: [
      { q: 'Nhạc sĩ nào sáng tác ca khúc "Như có Bác trong ngày đại thắng"?', opts: ['Phạm Tuyên', 'Văn Cao', 'Hoàng Vân', 'Trịnh Công Sơn'], ans: 0, exp: 'Nhạc sĩ Phạm Tuyên sáng tác bài hát này đêm 28/4/1975 mừng ngày đất nước thống nhất.' },
      { q: 'Bài hát "Bác Hồ – Người cho em tất cả" do hai nhạc sĩ nào sáng tác?', opts: ['Hoàng Long – Hoàng Lân', 'Phạm Tuyên – Phong Nhã', 'Văn Ký – Phan Huỳnh Điểu', 'Nguyễn Văn Hiên – Trương Quang Lục'], ans: 0, exp: 'Hai anh em nhạc sĩ sinh đôi Hoàng Long – Hoàng Lân sáng tác bài hát quen thuộc này.' },
      { q: 'Hệ thống 7 chữ cái Latin ghi nốt nhạc gồm những chữ cái nào?', opts: ['A, B, C, D, E, F, G', 'C, D, E, F, G, H, I', 'A, C, D, E, G, H, K', 'Đ, R, M, P, S, L, X'], ans: 0, exp: '7 bậc âm cơ bản được kí hiệu quốc tế bằng 7 chữ cái Latin đầu tiên: A, B, C, D, E, F, G.' }
    ]
  },

  // ========================== LỚP 7 (CĐ 1 – 8) ==========================
  'g7-c01': {
    meter: '2/4', bpm: 96, instrument: 'piano', pickupBeats: 1,
    songInfo: 'Bài hát "Khai trường" (Quỳnh Hợp), nhịp 2/4, giai điệu rộn rã, hân hoan chào đón năm học mới.',
    listenTitle: 'Nhạc sĩ Trịnh Công Sơn & ca khúc "Tuổi đời mênh mông"',
    listenDesc: 'Tìm hiểu cuộc đời, phong cách âm nhạc giàu chất thơ của nhạc sĩ Trịnh Công Sơn và cảm thụ vẻ đẹp trong sáng của ca khúc "Tuổi đời mênh mông".',
    theoryTitle: 'Lí thuyết: Nhịp lấy đà & Bài đọc nhạc số 1',
    theoryDesc: 'Nhịp lấy đà là ô nhịp mở đầu bản nhạc chưa đủ số phách quy định, thường rơi vào phách nhẹ để tạo đà vào phách mạnh ô nhịp kế tiếp (ô cuối bù phần phách còn thiếu).',
    melody: [{ note: 'G4', beats: 1, barAfter: true }, { note: 'C5', beats: 1 }, { note: 'B4', beats: 1, barAfter: true }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true }, { note: 'A4', beats: 1 }, { note: 'B4', beats: 1, barAfter: true }, { note: 'C5', beats: 1 }],
    quiz: [
      { q: 'Nhịp lấy đà là gì?', opts: ['Ô nhịp đầu tiên thiếu phách so với số chỉ nhịp', 'Ô nhịp có tốc độ rất nhanh', 'Ô nhịp cuối cùng không có nốt', 'Ô nhịp chỉ có dấu lặng'], ans: 0, exp: 'Nhịp lấy đà là ô nhịp đầu không đủ số phách, thường nằm ở phách nhẹ.' },
      { q: 'Ai là tác giả ca khúc "Tuổi đời mênh mông"?', opts: ['Trịnh Công Sơn', 'Hoàng Việt', 'Quỳnh Hợp', 'Văn Ký'], ans: 0, exp: 'Ca khúc "Tuổi đời mênh mông" do nhạc sĩ Trịnh Công Sơn sáng tác.' },
      { q: 'Nốt mở đầu ở nhịp lấy đà thường rơi vào phách nào?', opts: ['Phách nhẹ', 'Phách mạnh', 'Không thuộc phách nào', 'Phách kết'], ans: 0, exp: 'Nhịp lấy đà rơi vào phách nhẹ để dẫn lực vào phách mạnh ở ô nhịp tiếp theo.' }
    ]
  },
  'g7-c02': {
    meter: '4/4', bpm: 94, instrument: 'recorder',
    songInfo: 'Bài hát "Vì cuộc sống tươi đẹp", giai điệu trong sáng gửi gắm thông điệp bảo vệ môi trường xanh.',
    listenTitle: 'Thường thức âm nhạc: Nhạc sĩ Hoàng Việt',
    listenDesc: 'Tìm hiểu nhạc sĩ Hoàng Việt — tác giả những bản tình ca và giao hưởng hào hùng như "Tình ca", "Nhạc rừng", giao hưởng "Quê hương".',
    theoryTitle: 'Thực hành Nhạc cụ: Sáo Recorder (Đô₂, Rê₂) & Kèn phím',
    theoryDesc: 'Ôn tập kết hợp các nốt Son – La – Si – Đô₂ – Rê₂ trên Sáo Recorder và luyện chạy ngón gam Đô trưởng trên Kèn phím.',
    melody: [{ note: 'B4', beats: 1 }, { note: 'C5', beats: 1 }, { note: 'D5', beats: 1 }, { note: 'C5', beats: 1, barAfter: true }, { note: 'B4', beats: 1 }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 2 }],
    quiz: [
      { q: 'Nhạc sĩ Hoàng Việt nổi tiếng với những tác phẩm tiêu biểu nào?', opts: ['Tình ca, Nhạc rừng, Giao hưởng Quê hương', 'Tiến quân ca, Làng tôi', 'Chiếc đèn ông sao, Như có Bác', 'Lullaby, The Blue Danube'], ans: 0, exp: 'Nhạc sĩ Hoàng Việt là tác giả của Tình ca, Nhạc rừng, Lên ngàn và bản giao hưởng Quê hương.' },
      { q: 'Chủ đề 2 Âm nhạc 7 KNTT hướng tới thông điệp gì?', opts: ['Bảo vệ môi trường xanh và yêu thiên nhiên', 'Lễ hội mùa đông', 'Âm nhạc cổ điển châu Âu', 'Nghề nghiệp tương lai'], ans: 0, exp: 'Chủ đề 2 "Môi trường xanh" gắn với bài hát "Vì cuộc sống tươi đẹp".' },
      { q: 'Khi thổi Sáo Recorder, âm thanh đẹp và tròn tiếng nhất khi nào?', opts: ['Thổi nhẹ đều hơi với khẩu hình âm "tu"', 'Thổi thật mạnh hết sức', 'Mở hở nửa lỗ bấm', 'Nín thở hoàn toàn'], ans: 0, exp: 'Kiểm soát luồng hơi nhẹ, đều và bịt kín lỗ bằng phần thịt ngón tay giúp tiếng sáo trong trẻo.' }
    ]
  },
  'g7-c03': {
    meter: '3/4', bpm: 90, instrument: 'piano', repeatEnd: true,
    songInfo: 'Bài hát "Nhớ ơn thầy cô" (Nguyễn Ngọc Thiện), nhịp điệu vui tươi, tình cảm chân thành tri ân thầy cô.',
    listenTitle: 'Thường thức âm nhạc: Một số thể loại ca khúc',
    listenDesc: 'Phân biệt các thể loại ca khúc quen thuộc: ca khúc thiếu nhi, ca khúc trữ tình, ca khúc hành khúc, ca khúc lao động – sinh hoạt.',
    theoryTitle: 'Dấu nhắc lại (:||), Dấu quay lại (D.C./D.S.), Khung thay đổi [1.][2.]',
    theoryDesc: 'Các kí hiệu rút gọn bản nhạc giúp tiết kiệm trang giấy mà vẫn giữ đúng cấu trúc lặp lại và đổi câu kết ở lần hát thứ hai.',
    melody: [{ note: 'C4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true }, { note: 'D4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'C4', beats: 1 }],
    quiz: [
      { q: 'Khi gặp khung thay đổi [1.] và [2.] kèm dấu nhắc lại, ta thực hiện như thế nào?', opts: ['Lần 1 hát khung [1.], quay lại rồi lần 2 bỏ [1.] nhảy sang [2.]', 'Hát luôn cả hai khung liên tiếp', 'Bỏ qua khung [1.]', 'Dừng lại ngay trước khung [1.]'], ans: 0, exp: 'Khung thay đổi [1.] dành cho lần hát đầu, lần lặp thứ 2 chuyển thẳng sang khung [2.].' },
      { q: 'Dấu nhắc lại trong bản nhạc được kí hiệu như thế nào?', opts: ['Vạch nhịp kép có hai chấm (:||)', 'Chữ f đậm', 'Dấu thăng ♯', 'Khóa Sol'], ans: 0, exp: 'Dấu nhắc lại gồm vạch nhịp kép và 2 dấu chấm ở khe 2 và khe 3.' },
      { q: 'Thể loại ca khúc có nhịp điệu khỏe khoắn, dứt khoát (thường nhịp 2/4 hoặc 4/4) gọi là gì?', opts: ['Hành khúc', 'Hát ru', 'Valse', 'Dân ca quan họ'], ans: 0, exp: 'Ca khúc hành khúc có tiết tấu rõ ràng, mạnh mẽ phù hợp bước đi đều.' }
    ]
  },
  'g7-c04': {
    meter: '2/4', bpm: 104, instrument: 'recorder',
    songInfo: 'Bài hát "Lí kéo chài" — Dân ca Nam Bộ, nhịp 2/4, không khí lao động hăng say, lạc quan của ngư dân.',
    listenTitle: 'Thường thức âm nhạc: Dân ca một số vùng miền Việt Nam',
    listenDesc: 'Khám phá nét đặc sắc dân ca Bắc Bộ (Quan họ, Trống cơm), Trung Bộ (Ví Giặm, Hò mái nhì), Tây Nguyên và Nam Bộ (Lí, Hò).',
    theoryTitle: 'Bài đọc nhạc số 3 & Thang âm ngũ cung dân ca',
    theoryDesc: 'Thực hành bài đọc nhạc mang âm hưởng dân ca mượt mà, chú ý các nốt luyến láy và đảo phách nhẹ.',
    melody: [{ note: 'G4', beats: 1 }, { note: 'A4', beats: 0.5 }, { note: 'G4', beats: 0.5, barAfter: true }, { note: 'E4', beats: 1 }, { note: 'D4', beats: 1, barAfter: true }, { note: 'E4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 1 }],
    quiz: [
      { q: '"Lí kéo chài" là làn điệu dân ca của vùng miền nào?', opts: ['Nam Bộ', 'Bắc Bộ', 'Tây Bắc', 'Tây Nguyên'], ans: 0, exp: 'Lí kéo chài thuộc kho tàng dân ca Nam Bộ với tiết tấu sôi nổi, vui tươi.' },
      { q: 'Dân ca Ví Giặm là di sản đặc trưng của vùng nào?', opts: ['Nghệ An – Hà Tĩnh (Bắc Trung Bộ)', 'Đồng bằng sông Cửu Long', 'Tây Nguyên', 'Đồng bằng sông Hồng'], ans: 0, exp: 'Dân ca Ví Giặm Nghệ Tĩnh là di sản văn hóa phi vật thể đại diện của nhân loại.' },
      { q: 'Thang âm phổ biến trong nhiều làn điệu dân ca Việt Nam gồm mấy âm chính?', opts: ['5 âm (Ngũ cung)', '2 âm', '12 âm', '3 âm'], ans: 0, exp: 'Thang âm ngũ cung (5 âm) tạo nên màu sắc đậm đà bản sắc dân tộc.' }
    ]
  },
  'g7-c05': {
    meter: '2/4', bpm: 108, instrument: 'piano',
    songInfo: 'Bài hát "Mùa xuân ơi" (Nguyễn Ngọc Thiện), nhịp điệu rộn ràng, tươi vui chào đón mùa xuân.',
    listenTitle: 'Nghe nhạc "Sông Đakrông mùa xuân về" & Giới thiệu Cồng chiêng Tây Nguyên',
    listenDesc: 'Tìm hiểu Không gian văn hóa Cồng chiêng Tây Nguyên — di sản văn hóa phi vật thể của nhân loại được UNESCO vinh danh năm 2005.',
    theoryTitle: 'Các kí hiệu tăng trường độ (Dấu chấm dôi, Dấu nối, Dấu miễn nhịp)',
    theoryDesc: 'Dấu chấm dôi (.) tăng thêm 1/2 trường độ nốt trước nó; Dấu nối cộng trường độ 2 nốt cùng cao độ; Dấu miễn nhịp (fermata) ngân tự do.',
    melody: [{ note: 'C4', beats: 1.5 }, { note: 'D4', beats: 0.5, barAfter: true }, { note: 'E4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true }, { note: 'A4', beats: 1.5 }, { note: 'G4', beats: 0.5, barAfter: true }, { note: 'C5', beats: 2 }],
    quiz: [
      { q: 'Một nốt trắng chấm dôi có trường độ bằng bao nhiêu phách đen?', opts: ['2 phách', '3 phách', '4 phách', '1,5 phách'], ans: 1, exp: 'Nốt trắng (2 phách) + dấu chấm dôi (1/2 của 2 = 1 phách) = 3 phách đen.' },
      { q: 'Dấu nối dùng để nối hai nốt nhạc có đặc điểm gì?', opts: ['Cùng cao độ', 'Khác cao độ', 'Khác ô nhịp và khác khóa', 'Luôn cách nhau 1 quãng tám'], ans: 0, exp: 'Dấu nối cộng trường độ của hai hay nhiều nốt cùng cao độ đứng liền nhau.' },
      { q: 'Cồng chiêng là nhạc cụ truyền thống tiêu biểu của vùng văn hóa nào?', opts: ['Tây Nguyên', 'Đồng bằng Bắc Bộ', 'Nam Bộ', 'Duyên hải Bắc Bộ'], ans: 0, exp: 'Không gian văn hóa Cồng chiêng Tây Nguyên là di sản quý báu của Việt Nam.' }
    ]
  },
  'g7-c06': {
    meter: '3/4', bpm: 96, instrument: 'piano',
    songInfo: 'Bài hát "Santa Lucia" — Dân ca Ý, nhịp 3/4 mềm mại, uyển chuyển ca ngợi cảnh đẹp vịnh biển Naples.',
    listenTitle: 'Thường thức âm nhạc: Giới thiệu đàn Cello và Contrabass',
    listenDesc: 'Hai nhạc cụ cỡ lớn thuộc bộ dây kéo (Strings) trong dàn nhạc giao hưởng, tạo nền bè trầm ấm áp và uy nghi.',
    theoryTitle: 'Thuật ngữ về nhịp độ (Allegro, Moderato, Andante) & Sắc thái (p, mf, f, cresc.)',
    theoryDesc: 'Allegro (nhanh vui), Moderato (vừa phải), Andante (thong thả); p (nhẹ), mf (mạnh vừa), f (mạnh), cresc. (mạnh dần), dim. (nhẹ dần).',
    melody: [{ note: 'G4', beats: 1 }, { note: 'G4', beats: 1.5 }, { note: 'C5', beats: 0.5, barAfter: true }, { note: 'C5', beats: 1 }, { note: 'B4', beats: 2, barAfter: true }, { note: 'F4', beats: 1 }, { note: 'F4', beats: 1.5 }, { note: 'A4', beats: 0.5, barAfter: true }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 2 }],
    quiz: [
      { q: 'Bài dân ca "Santa Lucia" có xuất xứ từ quốc gia nào?', opts: ['Ý (Italia)', 'Nga', 'Anh', 'Tây Ban Nha'], ans: 0, exp: 'Santa Lucia là bài dân ca nổi tiếng của vùng Naples, nước Ý.' },
      { q: 'Kí hiệu "cresc." (crescendo) trong bản nhạc yêu cầu người biểu diễn làm gì?', opts: ['Hát/đàn mạnh dần lên', 'Hát nhỏ dần', 'Dừng đột ngột', 'Tăng gấp đôi tốc độ'], ans: 0, exp: 'Crescendo nghĩa là tăng dần cường độ (mạnh dần lên).' },
      { q: 'Trong dàn nhạc giao hưởng, nhạc cụ nào có kích thước lớn nhất và âm thanh trầm nhất bộ dây?', opts: ['Violin', 'Viola', 'Cello', 'Contrabass'], ans: 3, exp: 'Contrabass (đại hồ cầm) lớn nhất và có âm vực trầm nhất trong họ đàn dây.' }
    ]
  },
  'g7-c07': {
    meter: '2/4', bpm: 98, instrument: 'piano',
    songInfo: 'Bài hát "Đời cho em những nốt nhạc vui", sắc thái lạc quan, trong sáng, yêu đời.',
    listenTitle: 'Nhạc sĩ P.I. Tchaikovsky & Khúc nhạc "Chèo thuyền" (Tháng Sáu)',
    listenDesc: 'Thưởng thức trích đoạn "Chèo thuyền" (Barcarolle) trong tổ khúc "Các mùa" của nhà soạn nhạc vĩ đại người Nga Pyotr Ilyich Tchaikovsky.',
    theoryTitle: 'Bài đọc nhạc số 5 & Ôn tập kĩ năng đọc nhạc lớp 7',
    theoryDesc: 'Kết hợp đọc đúng cao độ, dấu chấm dôi, nhịp độ và sắc thái cường độ trên khuông nhạc.',
    melody: [{ note: 'E4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true }, { note: 'C5', beats: 1 }, { note: 'B4', beats: 1, barAfter: true }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true }, { note: 'E4', beats: 2 }],
    quiz: [
      { q: 'Nhạc sĩ Pyotr Ilyich Tchaikovsky là nhà soạn nhạc vĩ đại của nước nào?', opts: ['Nga', 'Áo', 'Đức', 'Pháp'], ans: 0, exp: 'P.I. Tchaikovsky (1840–1893) là nhà soạn nhạc lãng mạn kiệt xuất của nước Nga.' },
      { q: 'Khúc nhạc "Chèo thuyền" (Barcarolle) nằm trong tác phẩm nổi tiếng nào của Tchaikovsky?', opts: ['Tổ khúc "Các mùa" (The Seasons)', 'Hồ Thiên Nga', 'Giao hưởng số 9', 'Dòng sông Đa-nuýp xanh'], ans: 0, exp: '"Chèo thuyền" (Tháng Sáu) thuộc tổ khúc piano nổi tiếng "Các mùa".' },
      { q: 'Thuật ngữ "Andante" chỉ tốc độ như thế nào?', opts: ['Thong thả, khoan thai như bước đi', 'Rất nhanh', 'Mạnh hết sức', 'Ngắt tiếng'], ans: 0, exp: 'Andante mang nghĩa thong thả, vừa phải, mềm mại.' }
    ]
  },
  'g7-c08': {
    meter: '2/4', bpm: 106, instrument: 'piano',
    songInfo: 'Bài hát "Mùa hè", nhịp điệu tươi vui, rộn rã khép lại năm học lớp 7 đầy kỉ niệm.',
    listenTitle: 'Nghe nhạc: "Hè về" & Tổng kết học liệu âm nhạc lớp 7',
    listenDesc: 'Ôn tập tổng hợp các bài hát, tác phẩm nghe nhạc và giải thích thuật ngữ âm nhạc đã học trong năm lớp 7.',
    theoryTitle: 'Tổng ôn tập Lí thuyết & Thực hành Nhạc cụ cuối năm lớp 7',
    theoryDesc: 'Hệ thống hóa nhịp lấy đà, dấu nhắc lại, kí hiệu tăng trường độ, thuật ngữ nhịp độ – sắc thái và trình diễn nhạc cụ.',
    melody: [{ note: 'C4', beats: 1 }, { note: 'D4', beats: 1, barAfter: true }, { note: 'E4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true }, { note: 'C5', beats: 2 }],
    quiz: [
      { q: 'Trong chương trình Âm nhạc 7 KNTT, kiến thức nào dùng để tăng trường độ nốt nhạc?', opts: ['Dấu chấm dôi, dấu nối, dấu miễn nhịp', 'Dấu thăng, dấu giáng', 'Khóa Sol', 'Số chỉ nhịp'], ans: 0, exp: 'Ba kí hiệu tăng trường độ trọng tâm lớp 7 là dấu chấm dôi, dấu nối và dấu miễn nhịp.' },
      { q: 'Kí hiệu sắc thái nào thể hiện cường độ mạnh dần?', opts: ['p', 'cresc.', 'dim.', 'Andante'], ans: 1, exp: 'cresc. (crescendo) là mạnh dần lên; dim. là nhỏ dần đi.' },
      { q: 'Hai loại nhạc cụ giai điệu được lựa chọn thực hành xuyên suốt SGK KNTT là gì?', opts: ['Sáo Recorder và Kèn phím', 'Trống cái và Thanh phách', 'Violin và Cello', 'Đàn bầu và Đàn tranh'], ans: 0, exp: 'SGK Âm nhạc KNTT thiết kế song song Sáo Recorder và Kèn phím.' }
    ]
  },

  // ========================== LỚP 8 (CĐ 1 – 8) ==========================
  'g8-c01': {
    meter: '4/4', bpm: 96, instrument: 'piano',
    songInfo: 'Bài hát "Chào năm học mới", giai điệu sôi nổi, trẻ trung, tràn đầy năng lượng tuổi học trò lớp 8.',
    listenTitle: 'Nghe nhạc: "Bay lên nhé nụ cười"',
    listenDesc: 'Cảm nhận không khí lạc quan, gắn kết bạn bè đầu năm học và chia sẻ mục tiêu học tập âm nhạc lớp 8.',
    theoryTitle: 'Gam trưởng, Giọng trưởng & Giọng Đô trưởng (C Major)',
    theoryDesc: 'Gam trưởng có cấu tạo khoảng cách chuẩn: 1 – 1 – ½ – 1 – 1 – 1 – ½ cung. Giọng Đô trưởng có âm chủ là Đô (C), hóa biểu không có dấu hóa.',
    melody: [{ note: 'C4', beats: 1 }, { note: 'D4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'F4', beats: 1, barAfter: true }, { note: 'G4', beats: 1 }, { note: 'A4', beats: 1 }, { note: 'B4', beats: 1 }, { note: 'C5', beats: 1 }],
    quiz: [
      { q: 'Cấu tạo khoảng cách cung và nửa cung của Gam trưởng là gì?', opts: ['1 – 1 – ½ – 1 – 1 – 1 – ½', '1 – ½ – 1 – 1 – ½ – 1 – 1', '1 – 1 – 1 – ½ – 1 – 1 – ½', '½ – 1 – 1 – 1 – 1 – 1 – ½'], ans: 0, exp: 'Gam trưởng luôn tuân theo công thức 1 – 1 – ½ – 1 – 1 – 1 – ½ cung.' },
      { q: 'Giọng Đô trưởng (C Major) có đặc điểm hóa biểu như thế nào?', opts: ['Không có dấu hóa', 'Có 1 dấu thăng', 'Có 1 dấu giáng', 'Có 2 dấu thăng'], ans: 0, exp: 'Giọng Đô trưởng dùng hoàn toàn các bậc tự nhiên nên hóa biểu không có dấu hóa.' },
      { q: 'Âm chủ (bậc I) của giọng Đô trưởng là nốt nào?', opts: ['Đô (C)', 'La (A)', 'Son (G)', 'Pha (F)'], ans: 0, exp: 'Âm chủ quyết định tên giọng: giọng Đô trưởng có âm chủ là Đô (C).' }
    ]
  },
  'g8-c02': {
    meter: '2/4', bpm: 96, instrument: 'recorder',
    songInfo: 'Bài hát "Việt Nam ơi", giai điệu hào sảng, khơi dậy niềm tự hào quê hương đất nước.',
    listenTitle: 'Thường thức âm nhạc: Dân ca Quan họ Bắc Ninh',
    listenDesc: 'Tìm hiểu nghệ thuật hát đối đáp giao duyên vùng Kinh Bắc với 4 yêu cầu thanh nhạc tinh tế: Vang – Rền – Nền – Nảy (Di sản UNESCO 2009).',
    theoryTitle: 'Nhạc cụ Sáo Recorder (Mi₁ – Rê₁) & Thực hành "Xòe hoa"',
    theoryDesc: 'Mở rộng âm vực trầm của Sáo Recorder xuống Mi₁ (lỗ 0–5) và Rê₁ (lỗ 0–6); chú ý thổi thật êm hơi và bịt kín tay phải.',
    melody: [{ note: 'G4', beats: 1 }, { note: 'A4', beats: 1, barAfter: true }, { note: 'G4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true }, { note: 'D4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true }, { note: 'G4', beats: 2 }],
    quiz: [
      { q: 'Dân ca Quan họ Bắc Ninh được UNESCO công nhận là Di sản văn hóa phi vật thể năm nào?', opts: ['2009', '2003', '2015', '1999'], ans: 0, exp: 'Dân ca Quan họ Bắc Ninh được UNESCO ghi danh năm 2009.' },
      { q: 'Bốn tiêu chuẩn giọng hát nổi tiếng của nghệ nhân Quan họ là gì?', opts: ['Vang – Rền – Nền – Nảy', 'Nhanh – Chậm – Cao – Thấp', 'To – Nhỏ – Dài – Ngắn', 'Mạnh – Nhẹ – Êm – Vang'], ans: 0, exp: 'Hát Quan họ chuẩn mực đòi hỏi giọng hát Vang, Rền, Nền, Nảy.' },
      { q: 'Khi thổi nốt trầm Mi₁ và Rê₁ trên Sáo Recorder, cần lưu ý gì về hơi thổi?', opts: ['Thổi thật nhẹ và êm hơi, bịt kín lỗ tay phải', 'Thổi thật mạnh', 'Chỉ dùng tay trái', 'Không bịt lỗ 0'], ans: 0, exp: 'Nốt trầm trên Recorder cần luồng hơi rất nhẹ và ngón tay bịt thật kín.' }
    ]
  },
  'g8-c03': {
    meter: '3/8', bpm: 120, instrument: 'piano',
    songInfo: 'Bài hát "Ngàn ước mơ Việt Nam", thể hiện khát vọng vươn lên và tinh thần đoàn kết thế hệ trẻ.',
    listenTitle: 'Thường thức âm nhạc: Thể loại Hợp xướng',
    listenDesc: 'Hợp xướng là hình thức hát tập thể nhiều bè (thường 4 bè: Soprano, Alto, Tenor, Bass) có hoặc không có nhạc đệm (A cappella).',
    theoryTitle: 'Lí thuyết: Nhịp 3/8 & Bài đọc nhạc số 2',
    theoryDesc: 'Nhịp 3/8 có 3 phách trong mỗi ô nhịp, mỗi phách bằng 1 nốt móc đơn (♪): phách 1 mạnh, phách 2–3 nhẹ, mang sắc thái nhẹ nhàng, uyển chuyển.',
    melody: [{ note: 'G4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'C4', beats: 1, barAfter: true }, { note: 'D4', beats: 1 }, { note: 'F4', beats: 1 }, { note: 'A4', beats: 1, barAfter: true }, { note: 'G4', beats: 3 }],
    quiz: [
      { q: 'Trong nhịp 3/8, mỗi phách có giá trị bằng hình nốt nào?', opts: ['Nốt móc đơn (♪)', 'Nốt đen', 'Nốt trắng', 'Nốt tròn'], ans: 0, exp: 'Mẫu số 8 quy định đơn vị phách là nốt móc đơn; nhịp 3/8 gồm 3 phách móc đơn.' },
      { q: 'Hợp xướng hát nhiều bè không có nhạc cụ đệm gọi là gì?', opts: ['A cappella', 'Solo', 'Giao hưởng', 'Hòa tấu'], ans: 0, exp: 'A cappella là hình thức hát hợp xướng/tốp ca hoàn toàn bằng giọng người không có nhạc đệm.' },
      { q: 'Trong nhịp 3/8, phách nào là phách mạnh?', opts: ['Phách 1', 'Phách 2', 'Phách 3', 'Cả 3 phách'], ans: 0, exp: 'Giống nhịp 3/4, nhịp 3/8 có phách 1 mạnh, phách 2 và 3 nhẹ.' }
    ]
  },
  'g8-c04': {
    meter: '4/4', bpm: 90, instrument: 'piano',
    songInfo: 'Bài hát "Nơi ấy Trường Sa", giai điệu hào hùng, xúc động hướng về biển đảo thiêng liêng của Tổ quốc.',
    listenTitle: 'Nghe nhạc "Nơi đảo xa" & Giới thiệu Đàn Guitar, Ukulele',
    listenDesc: 'Thưởng thức "Nơi đảo xa" (NS Thế Song) và phân biệt đàn Guitar (6 dây, âm vực rộng) với đàn Ukulele (4 dây, nhỏ gọn, âm thanh vui tươi).',
    theoryTitle: 'Thực hành Nhạc cụ & Đệm tiết tấu biển đảo',
    theoryDesc: 'Kết hợp giữ nhịp 4/4 vững chắc và thể hiện giai điệu trang trọng, giàu cảm xúc.',
    melody: [{ note: 'C4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'G4', beats: 2, barAfter: true }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'E4', beats: 2 }],
    quiz: [
      { q: 'Ca khúc nổi tiếng "Nơi đảo xa" do nhạc sĩ nào sáng tác?', opts: ['Thế Song', 'Trần Hoàn', 'Huy Du', 'Hoàng Việt'], ans: 0, exp: 'Nhạc sĩ Thế Song sáng tác "Nơi đảo xa" năm 1979.' },
      { q: 'Sự khác biệt dễ nhận thấy nhất giữa đàn Guitar chuẩn và đàn Ukulele là gì?', opts: ['Guitar có 6 dây còn Ukulele có 4 dây và kích thước nhỏ hơn', 'Ukulele là nhạc cụ hơi', 'Guitar không có phím', 'Cả hai đều là nhạc cụ gõ'], ans: 0, exp: 'Guitar phổ biến có 6 dây, còn Ukulele có 4 dây nylon nhỏ gọn.' },
      { q: 'Guitar và Ukulele cùng thuộc nhóm nhạc cụ nào?', opts: ['Nhạc cụ dây gảy', 'Nhạc cụ hơi', 'Nhạc cụ gõ', 'Nhạc cụ dây kéo'], ans: 0, exp: 'Cả hai đều phát ra âm thanh nhờ gảy dây đàn.' }
    ]
  },
  'g8-c05': {
    meter: '6/8', bpm: 132, instrument: 'piano',
    songInfo: 'Bài hát "Ngày Tết quê em" (Từ Huy), nhịp điệu tưng bừng, rộn rã không khí Tết cổ truyền.',
    listenTitle: 'Nhạc sĩ Trần Hoàn & ca khúc "Mùa xuân nho nhỏ"',
    listenDesc: 'Tìm hiểu cuộc đời nhạc sĩ Trần Hoàn và vẻ đẹp thanh tao, sâu lắng của ca khúc "Mùa xuân nho nhỏ" (phổ thơ Thanh Hải).',
    theoryTitle: 'Lí thuyết: Nhịp 6/8 & Bài đọc nhạc số 3',
    theoryDesc: 'Nhịp 6/8 gồm 6 phách móc đơn (chia 2 nhóm 3): phách 1 mạnh, phách 4 mạnh vừa, các phách 2, 3, 5, 6 nhẹ — tạo cảm giác dập dìu, mềm mại.',
    melody: [{ note: 'C4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true }, { note: 'D4', beats: 2 }, { note: 'E4', beats: 1 }, { note: 'C4', beats: 3 }],
    quiz: [
      { q: 'Nhịp 6/8 gồm bao nhiêu phách trong mỗi ô nhịp và trọng âm rơi vào phách nào?', opts: ['6 phách móc đơn: phách 1 mạnh, phách 4 mạnh vừa', '6 phách đen: phách 1 mạnh', '3 phách móc đơn', '4 phách đen'], ans: 0, exp: 'Nhịp 6/8 là nhịp ghép (3/8 + 3/8): phách 1 mạnh, phách 4 mạnh vừa.' },
      { q: 'Ca khúc "Mùa xuân nho nhỏ" do nhạc sĩ nào phổ nhạc từ thơ Thanh Hải?', opts: ['Trần Hoàn', 'Phạm Tuyên', 'Trịnh Công Sơn', 'Văn Ký'], ans: 0, exp: 'Nhạc sĩ Trần Hoàn phổ nhạc bài thơ "Mùa xuân nho nhỏ" của nhà thơ Thanh Hải.' },
      { q: 'Tính chất nhịp điệu đặc trưng của nhịp 6/8 là gì?', opts: ['Dập dìu, uyển chuyển, mềm mại', 'Khô cứng', 'Chỉ dùng cho tiếng trống', 'Không có trọng âm'], ans: 0, exp: 'Nhịp 6/8 tạo chuyển động sóng sánh, trữ tình rất đẹp.' }
    ]
  },
  'g8-c06': {
    meter: '3/4', bpm: 92, instrument: 'piano',
    songInfo: 'Bài hát "Hát lên cho ngày mai", giàu năng lượng tích cực kết hợp thưởng thức dân ca Ý "Trở về Surriento".',
    listenTitle: 'Nghe nhạc: "Trở về Surriento" (Torna a Surriento)',
    listenDesc: 'Cảm nhận màu sắc trữ tình, tha thiết của giọng thứ trong ca khúc Ý bất hủ.',
    theoryTitle: 'Gam thứ, Giọng thứ & Giọng La thứ (A Minor)',
    theoryDesc: 'Gam thứ tự nhiên có cấu tạo: 1 – ½ – 1 – 1 – ½ – 1 – 1 cung. Giọng La thứ tự nhiên có âm chủ là La (A), không có dấu hóa ở hóa biểu.',
    melody: [{ note: 'A4', beats: 1 }, { note: 'B4', beats: 1 }, { note: 'C5', beats: 1, barAfter: true }, { note: 'B4', beats: 1 }, { note: 'A4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true }, { note: 'F4', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'A4', beats: 1 }],
    quiz: [
      { q: 'Cấu tạo khoảng cách cung – nửa cung của Gam thứ tự nhiên là gì?', opts: ['1 – ½ – 1 – 1 – ½ – 1 – 1', '1 – 1 – ½ – 1 – 1 – 1 – ½', '1 – 1 – 1 – ½ – 1 – 1 – ½', '½ – ½ – 1 – 1 – 1 – 1 – 1'], ans: 0, exp: 'Gam thứ tự nhiên có công thức: 1 – ½ – 1 – 1 – ½ – 1 – 1 cung.' },
      { q: 'Giọng La thứ (A Minor) song song với giọng trưởng nào (cùng không có dấu hóa)?', opts: ['Giọng Đô trưởng (C Major)', 'Giọng Son trưởng', 'Giọng Pha trưởng', 'Giọng Rê trưởng'], ans: 0, exp: 'Đô trưởng và La thứ đều không có dấu hóa ở hóa biểu — là cặp giọng song song.' },
      { q: 'Âm sắc cảm xúc đặc trưng của giọng thứ thường mang tính chất gì?', opts: ['Trữ tình, sâu lắng, mềm mại', 'Luôn ồn ào', 'Không có giai điệu', 'Chỉ dùng cho kèn đồng'], ans: 0, exp: 'Giọng thứ tạo sắc thái tình cảm sâu lắng, da diết.' }
    ]
  },
  'g8-c07': {
    meter: '2/4', bpm: 88, instrument: 'recorder',
    songInfo: 'Bài hát "Soi bóng bên hồ", nét nhạc trong trẻo kết hợp thực hành đảo phách sinh động.',
    listenTitle: 'Thường thức âm nhạc: Đàn nguyệt và Đàn tính',
    listenDesc: 'Đàn nguyệt (thùng đàn tròn như mặt trăng, 2 dây, phím cao) và Đàn tính (tính tẩu — nhạc cụ dây gảy linh hồn của hát Then dân tộc Tày, Nùng, Thái).',
    theoryTitle: 'Lí thuyết: Đảo phách · Bài đọc nhạc số 5 · Recorder Pha₁ (F4)',
    theoryDesc: 'Đảo phách xảy ra khi âm thanh bắt đầu ở phách nhẹ (hoặc phần nhẹ của phách) rồi ngân sang phách mạnh tiếp theo, làm chuyển dịch trọng âm.',
    melody: [{ note: 'F4', beats: 0.5 }, { note: 'G4', beats: 1 }, { note: 'F4', beats: 0.5, barAfter: true }, { note: 'E4', beats: 1 }, { note: 'F4', beats: 1, barAfter: true }, { note: 'G4', beats: 0.5 }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 0.5 }],
    quiz: [
      { q: 'Đảo phách là hiện tượng âm nhạc nào?', opts: ['Trọng âm rơi vào phách nhẹ rồi ngân sang phách mạnh tiếp theo', 'Đánh nhịp ngược từ cuối bài', 'Đổi từ giọng trưởng sang thứ', 'Tăng gấp đôi âm lượng'], ans: 0, exp: 'Đảo phách chuyển điểm nhấn sang phần nhẹ, tạo nét tiết tấu rất linh hoạt.' },
      { q: 'Đàn tính (tính tẩu) gắn bó mật thiết với loại hình dân ca nào?', opts: ['Hát Then (dân tộc Tày, Nùng, Thái)', 'Hát Chèo', 'Ca trù', 'Đờn ca tài tử'], ans: 0, exp: 'Cây đàn tính là nhạc cụ không thể thiếu trong nghệ thuật hát Then.' },
      { q: 'Đàn nguyệt có hình dáng thùng đàn đặc trưng như thế nào?', opts: ['Hình tròn như mặt trăng, có 2 dây', 'Hình tam giác', 'Hình chữ nhật dài', 'Hình ống tre'], ans: 0, exp: 'Tên gọi "đàn nguyệt" bắt nguồn từ thùng đàn tròn như vầng trăng.' }
    ]
  },
  'g8-c08': {
    meter: '4/4', bpm: 100, instrument: 'piano',
    songInfo: 'Nghe nhạc "Xôn xao mùa hè" & Tổng kết biểu diễn cuối năm học lớp 8.',
    listenTitle: 'Nhạc sĩ Frédéric Chopin & "Fantaisie-Impromptu" (Khúc tùy hứng Đô thăng thứ)',
    listenDesc: 'Tìm hiểu "nhà thơ của cây đàn Piano" — F. Chopin (Ba Lan) và lắng nghe kĩ thuật ngón tay điêu luyện trong Fantaisie-Impromptu.',
    theoryTitle: 'Tổng kết kiến thức Âm nhạc lớp 8 (KNTT)',
    theoryDesc: 'Hệ thống hóa: Gam trưởng C, Gam thứ Am, Nhịp 3/8, Nhịp 6/8, Đảo phách, Hợp xướng và các nhạc cụ dân tộc – phương Tây.',
    melody: [{ note: 'C4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'C5', beats: 1, barAfter: true }, { note: 'A4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'A4', beats: 2 }],
    quiz: [
      { q: 'Nhạc sĩ Frédéric Chopin được mệnh danh là gì?', opts: ['Nhà thơ của cây đàn Piano', 'Ông hoàng nhạc Valse', 'Cha đẻ nhạc Jazz', 'Bậc thầy sáo trúc'], ans: 0, exp: 'F. Chopin (Ba Lan) dành trọn sự nghiệp sáng tác kiệt tác cho cây đàn Piano.' },
      { q: 'Tác phẩm "Fantaisie-Impromptu" của Chopin viết ở giọng nào?', opts: ['Đô thăng thứ', 'Đô trưởng', 'Pha trưởng', 'Son trưởng'], ans: 0, exp: 'Khúc tùy hứng nổi tiếng của Chopin viết ở giọng Đô thăng thứ (C-sharp minor).' },
      { q: 'Cặp gam trưởng – gam thứ tự nhiên không có dấu hóa đã học ở lớp 8 là gì?', opts: ['Đô trưởng (C) và La thứ (Am)', 'Son trưởng và Mi thứ', 'Pha trưởng và Rê thứ', 'Rê trưởng và Si thứ'], ans: 0, exp: 'Lớp 8 học trọng tâm giọng Đô trưởng (CĐ 1) và giọng La thứ (CĐ 6).' }
    ]
  },

  // ========================== LỚP 9 (CĐ 1 – 8) ==========================
  'g9-c01': {
    meter: '2/4', bpm: 106, instrument: 'piano',
    songInfo: 'Bài hát "Nối vòng tay lớn" (Trịnh Công Sơn), nhịp 2/4, sôi nổi, hào hùng, giàu tinh thần đại đoàn kết dân tộc.',
    listenTitle: 'Nhạc sĩ Huy Du & ca khúc "Đường chúng ta đi"',
    listenDesc: 'Tìm hiểu nhạc sĩ Huy Du (Giải thưởng Hồ Chí Minh) và âm hưởng hào tráng, lạc quan của ca khúc "Đường chúng ta đi" (thơ Xuân Sách).',
    theoryTitle: 'Sơ lược về Quãng & Cách xác định, gọi tên quãng · Đọc nhạc số 1',
    theoryDesc: 'Quãng là khoảng cách cao độ giữa 2 âm. Vang nối tiếp = Quãng giai điệu; vang đồng thời = Quãng hòa âm. Đếm số bậc từ âm gốc đến âm ngọn để gọi tên (quãng 2, 3, 4, 5...).',
    melody: [{ note: 'C4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true }, { note: 'G4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true }, { note: 'C5', beats: 2 }],
    quiz: [
      { q: 'Hai âm thanh vang lên đồng thời cùng một lúc tạo thành loại quãng nào?', opts: ['Quãng hòa âm', 'Quãng giai điệu', 'Gam trưởng', 'Nhịp lấy đà'], ans: 0, exp: 'Vang cùng lúc gọi là quãng hòa âm; vang nối tiếp nhau gọi là quãng giai điệu.' },
      { q: 'Từ nốt Đô (C4) lên đến nốt Son (G4) là quãng mấy?', opts: ['Quãng 3', 'Quãng 4', 'Quãng 5', 'Quãng 6'], ans: 2, exp: 'Đếm số bậc: Đô(1) – Rê(2) – Mi(3) – Pha(4) – Son(5) → Quãng 5.' },
      { q: 'Ca khúc "Đường chúng ta đi" do nhạc sĩ nào sáng tác?', opts: ['Huy Du', 'Trịnh Công Sơn', 'Hoàng Việt', 'Phạm Tuyên'], ans: 0, exp: 'Nhạc sĩ Huy Du sáng tác "Đường chúng ta đi" (lời thơ Xuân Sách).' }
    ]
  },
  'g9-c02': {
    meter: '4/4', bpm: 102, instrument: 'recorder',
    songInfo: 'Bài hát "Bảy sắc cầu vồng", giai điệu trẻ trung, tươi sáng thể hiện khát vọng tuổi trẻ.',
    listenTitle: 'Nghe nhạc "Thời thanh niên sôi nổi" & Kèn Oboe, Kèn Cor',
    listenDesc: 'Phân biệt Kèn Oboe (bộ gỗ, dăm kép, âm sắc da diết) và Kèn Cor / French Horn (bộ đồng, ống uốn tròn, âm thanh ấm vang).',
    theoryTitle: 'Thực hành Nhạc cụ (Sáo Recorder / Kèn phím) Chủ đề 2',
    theoryDesc: 'Luyện phối hợp hơi thổi và ngón tay mượt mà, thể hiện sắc thái linh hoạt trong các đoạn nhạc tuổi trẻ.',
    melody: [{ note: 'G4', beats: 1 }, { note: 'A4', beats: 1 }, { note: 'B4', beats: 1 }, { note: 'C5', beats: 1, barAfter: true }, { note: 'B4', beats: 1 }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 2 }],
    quiz: [
      { q: 'Kèn Oboe thuộc bộ nhạc cụ nào trong dàn nhạc giao hưởng?', opts: ['Bộ hơi gỗ (Woodwinds)', 'Bộ hơi đồng', 'Bộ dây', 'Bộ gõ'], ans: 0, exp: 'Kèn Oboe làm bằng gỗ, dùng dăm kép, thuộc bộ hơi gỗ.' },
      { q: 'Kèn Cor (French Horn) có hình dáng đặc trưng như thế nào?', opts: ['Ống kim loại uốn cuộn tròn, loa kèn rộng', 'Ống thẳng ngắn bằng gỗ', 'Có 88 phím', 'Có 6 dây gảy'], ans: 0, exp: 'Kèn Cor thuộc bộ hơi đồng, dễ nhận diện nhờ ống đồng cuộn tròn.' },
      { q: 'Tác phẩm nghe nhạc nổi tiếng của Liên Xô ở Chủ đề 2 lớp 9 là gì?', opts: ['Thời thanh niên sôi nổi', 'Santa Lucia', 'The Blue Danube', 'Auld Lang Syne'], ans: 0, exp: 'Bài hát "Thời thanh niên sôi nổi" giàu khí thế thanh xuân.' }
    ]
  },
  'g9-c03': {
    meter: '4/4', bpm: 86, instrument: 'piano',
    songInfo: 'Bài hát "Tháng năm học trò", giai điệu sâu lắng, lưu giữ kỉ niệm đẹp dưới mái trường THCS.',
    listenTitle: 'Thường thức âm nhạc: Một số thể loại nhạc đàn',
    listenDesc: 'Làm quen với các thể loại khí nhạc tiêu biểu: Sonata, Concerto (độc tấu với dàn nhạc), Giao hưởng (Symphony), Tổ khúc (Suite).',
    theoryTitle: 'Lí thuyết: Sơ lược về Dịch giọng & Bài đọc nhạc số 2',
    theoryDesc: 'Dịch giọng là chuyển toàn bộ bản nhạc lên cao hơn hoặc xuống thấp hơn cho vừa tầm cữ giọng hát/nhạc cụ mà vẫn giữ nguyên cấu trúc giai điệu.',
    melody: [{ note: 'E4', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true }, { note: 'F4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'D4', beats: 2 }],
    quiz: [
      { q: 'Dịch giọng trong âm nhạc nhằm mục đích chính là gì?', opts: ['Phù hợp với tầm cữ giọng hát hoặc nhạc cụ biểu diễn', 'Thay đổi lời bài hát', 'Đổi nhịp 2/4 thành 6/8', 'Tăng tốc độ bài hát'], ans: 0, exp: 'Dịch giọng giúp ca sĩ/nhạc công thể hiện thoải mái nhất mà giữ nguyên tính chất tác phẩm.' },
      { q: 'Thể loại nhạc đàn viết cho một nhạc cụ độc tấu đối thoại cùng dàn nhạc giao hưởng gọi là gì?', opts: ['Concerto', 'Hợp xướng', 'Dân ca', 'Hát ru'], ans: 0, exp: 'Concerto là bản hòa tấu nổi bật vai trò đối thoại giữa nhạc cụ độc tấu và dàn nhạc.' },
      { q: 'Khi dịch giọng cả bài từ Đô trưởng (C) lên Rê trưởng (D), mỗi nốt nhạc tăng lên bao nhiêu?', opts: ['1 cung', '1/2 cung', '2 cung', '1 quãng tám'], ans: 0, exp: 'Khoảng cách từ Đô (C) lên Rê (D) là 1 cung.' }
    ]
  },
  'g9-c04': {
    meter: '2/4', bpm: 108, instrument: 'recorder',
    songInfo: 'Bài hát "Lí ngựa ô" (Dân ca Nam Bộ), nhịp điệu rộn ràng mô phỏng bước ngựa phi vui tươi.',
    listenTitle: 'Nghe "Lí ngựa ô" Trung Bộ & Thường thức: Nhã nhạc Cung đình Huế',
    listenDesc: 'So sánh nét hồn nhiên của Lí ngựa ô Nam Bộ với nét mượt mà của Trung Bộ; tìm hiểu Nhã nhạc Cung đình Huế — di sản phi vật thể đầu tiên của Việt Nam được UNESCO công nhận (2003).',
    theoryTitle: 'Thực hành Nhạc cụ dân gian & Gõ đệm tiết tấu Lí ngựa ô',
    theoryDesc: 'Luyện gõ đệm mô phỏng nhịp vó ngựa giòn giã và thực hành giai điệu ngũ cung.',
    melody: [{ note: 'G4', beats: 0.5 }, { note: 'G4', beats: 0.5 }, { note: 'A4', beats: 1, barAfter: true }, { note: 'G4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true }, { note: 'D4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true }, { note: 'G4', beats: 2 }],
    quiz: [
      { q: 'Nhã nhạc Cung đình Huế được UNESCO công nhận là Di sản văn hóa phi vật thể năm nào?', opts: ['2003', '2009', '2014', '2020'], ans: 0, exp: 'Năm 2003, Nhã nhạc Cung đình Huế trở thành di sản phi vật thể đầu tiên của Việt Nam được UNESCO ghi danh.' },
      { q: 'Nhã nhạc Cung đình Huế đạt đỉnh cao rực rỡ nhất dưới triều đại nào?', opts: ['Triều Nguyễn', 'Triều Đinh', 'Triều Tiền Lê', 'Triều Hồ'], ans: 0, exp: 'Nhã nhạc được tổ chức quy mô, chuẩn mực nhất dưới triều Nguyễn tại kinh đô Huế.' },
      { q: 'Điểm thú vị ở Chủ đề 4 lớp 9 là học sinh được so sánh hai dị bản của bài dân ca nào?', opts: ['Lí ngựa ô (Nam Bộ và Trung Bộ)', 'Mưa rơi', 'Santa Lucia', 'Lí kéo chài'], ans: 0, exp: 'SGK cho hát Lí ngựa ô Nam Bộ và nghe so sánh với Lí ngựa ô Trung Bộ.' }
    ]
  },
  'g9-c05': {
    meter: '4/4', bpm: 94, instrument: 'piano',
    songInfo: 'Bài hát "Ngôi nhà của chúng ta", giai điệu tươi sáng kêu gọi chung tay bảo vệ Trái Đất xanh.',
    listenTitle: 'Nghe nhạc: Tác phẩm "Mùa xuân" (A. Vivaldi)',
    listenDesc: 'Cảm nhận bức tranh thiên nhiên rực rỡ, tiếng chim hót và suối reo qua tổ khúc violin "Bốn mùa" (The Four Seasons).',
    theoryTitle: 'Lí thuyết: Sơ lược về Hợp âm & Bài đọc nhạc số 3',
    theoryDesc: 'Hợp âm là sự vang lên đồng thời từ 3 âm trở lên xếp chồng theo quãng 3. Hợp âm ba gồm âm gốc (1), âm ba (3) và âm năm (5) — ví dụ C = Đô–Mi–Son.',
    melody: [{ note: 'C4', beats: 1, chord: ['C4', 'E4', 'G4'], chordLabel: 'C' }, { note: 'E4', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'C5', beats: 1, barAfter: true }, { note: 'F4', beats: 1, chord: ['F4', 'A4', 'C5'], chordLabel: 'F' }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 2, chord: ['G4', 'B4', 'D5'], chordLabel: 'G' }],
    quiz: [
      { q: 'Hợp âm là sự vang lên đồng thời của ít nhất mấy âm thanh?', opts: ['Từ 3 âm trở lên', 'Chỉ 1 âm', '2 âm', '10 âm'], ans: 0, exp: 'Hợp âm gồm từ 3 âm trở lên vang đồng thời, thường sắp xếp theo quãng 3.' },
      { q: 'Hợp âm ba Đô trưởng (C) gồm 3 nốt nhạc nào?', opts: ['Đô – Mi – Son', 'Đô – Rê – Mi', 'Đô – Pha – La', 'La – Đô – Mi'], ans: 0, exp: 'Xếp chồng quãng 3 từ Đô: Đô (1) – Mi (3) – Son (5).' },
      { q: 'Hãy bấm thử phím A – D – G (Đô – Mi – Son) trên Đàn Piano Ảo, ta nghe được hợp âm nào?', opts: ['Đô trưởng (C)', 'La thứ (Am)', 'Pha trưởng (F)', 'Son trưởng (G)'], ans: 0, exp: 'Ba nốt C4 – E4 – G4 tạo thành hợp âm Đô trưởng vang sáng.' }
    ]
  },
  'g9-c06': {
    meter: '2/4', bpm: 104, instrument: 'recorder',
    songInfo: 'Bài hát "Nụ cười" (Nhạc Nga), giai điệu trong trẻo, ấm áp gửi gắm thông điệp tình bạn và hòa bình.',
    listenTitle: 'Nghe "Chúng em cần hòa bình" & Thường thức: Đàn đá, Đàn đáy',
    listenDesc: 'Đàn đá là nhạc cụ gõ cổ xưa nhất bằng thanh đá tự nhiên ở Tây Nguyên/Nam Trung Bộ; Đàn đáy (3 dây, thùng hình thang, không có mặt đáy) là linh hồn của nghệ thuật Ca trù.',
    theoryTitle: 'Thực hành Nhạc cụ (Sáo Recorder / Kèn phím) Chủ đề 6',
    theoryDesc: 'Thể hiện trọn vẹn giai điệu vui tươi, rõ nét từng câu nhạc với tốc độ ổn định.',
    melody: [{ note: 'C4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true }, { note: 'G4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true }, { note: 'E4', beats: 2 }],
    quiz: [
      { q: 'Đàn đáy (3 dây, cần dài, thùng hình thang) gắn liền với di sản âm nhạc nào?', opts: ['Ca trù', 'Quan họ', 'Cồng chiêng', 'Hát Xoan'], ans: 0, exp: 'Đàn đáy là nhạc cụ độc đáo của Việt Nam gắn chặt với nghệ thuật Ca trù.' },
      { q: 'Đàn đá thuộc nhóm nhạc cụ nào?', opts: ['Nhạc cụ gõ tự thân vang', 'Nhạc cụ hơi', 'Nhạc cụ dây kéo', 'Nhạc cụ phím điện tử'], ans: 0, exp: 'Đàn đá gồm các thanh đá chế tác có cao độ khác nhau, phát âm khi dùng dùi gõ.' },
      { q: 'Bài hát "Nụ cười" (CĐ 6 lớp 9) có nguồn gốc từ nước nào?', opts: ['Nga', 'Anh', 'Ý', 'Nhật Bản'], ans: 0, exp: '"Nụ cười" (Ulybka) là ca khúc thiếu nhi nổi tiếng của nhạc sĩ V. Shainsky (Nga).' }
    ]
  },
  'g9-c07': {
    meter: '4/4', bpm: 90, instrument: 'piano',
    songInfo: 'Bài hát "Donna Donna" (Sholom Secunda), giai điệu trữ tình sâu lắng, nổi tiếng toàn cầu.',
    listenTitle: 'Nhạc sĩ Franz Peter Schubert & Khúc nhạc "Serenade" (Khúc hát chiều)',
    listenDesc: 'Thưởng thức vẻ đẹp lãng mạn, mượt mà của "Serenade" — kiệt tác của nhà soạn nhạc người Áo Franz Schubert.',
    theoryTitle: 'Một số hợp âm của giọng Đô trưởng (C, F, G) & giọng La thứ (Am, Dm, E)',
    theoryDesc: 'Ba hợp âm chính (bậc I – IV – V): Giọng Đô trưởng gồm C – F – G; Giọng La thứ gồm Am – Dm – E (hoặc Em). Ứng dụng đệm hát cơ bản.',
    melody: [{ note: 'E4', beats: 1, chord: ['A3', 'C4', 'E4'], chordLabel: 'Am' }, { note: 'A4', beats: 1 }, { note: 'B4', beats: 1 }, { note: 'C5', beats: 1, barAfter: true }, { note: 'B4', beats: 1, chord: ['G4', 'B4', 'D5'], chordLabel: 'G' }, { note: 'A4', beats: 1 }, { note: 'E4', beats: 2, chord: ['A3', 'C4', 'E4'], chordLabel: 'Am' }],
    quiz: [
      { q: 'Ba hợp âm chính (bậc I – IV – V) của giọng Đô trưởng là gì?', opts: ['C – F – G', 'Am – Dm – Em', 'C – D – E', 'G – A – B'], ans: 0, exp: 'Bậc I là Đô trưởng (C), bậc IV là Pha trưởng (F), bậc V là Son trưởng (G).' },
      { q: 'Hợp âm La thứ (Am) gồm 3 nốt nhạc nào?', opts: ['La – Đô – Mi', 'La – Rê – Pha', 'Son – Si – Rê', 'Đô – Mi – Son'], ans: 0, exp: 'Hợp âm Am = A (La) – C (Đô) – E (Mi).' },
      { q: 'Khúc nhạc "Serenade" nổi tiếng là tác phẩm của nhạc sĩ nào?', opts: ['Franz Peter Schubert', 'F. Chopin', 'J. Brahms', 'L.v. Beethoven'], ans: 0, exp: 'Franz Schubert (Áo) nổi tiếng với hơn 600 ca khúc nghệ thuật, tiêu biểu là Serenade.' }
    ]
  },
  'g9-c08': {
    meter: '4/4', bpm: 88, instrument: 'piano',
    songInfo: 'Bài hát "Một thời để nhớ", giai điệu bồi hồi, xúc động chia tay mái trường THCS Nhuận Phú Tân thân yêu.',
    listenTitle: 'Nghe nhạc: "Khi tóc thầy bạc trắng" & Tổng kết cuối cấp THCS',
    listenDesc: 'Lắng đọng tình cảm tri ân thầy cô và tự tin vận dụng toàn bộ kiến thức – kĩ năng âm nhạc 6, 7, 8, 9 vào biểu diễn tập thể.',
    theoryTitle: 'Ôn tập cuối khóa THCS & Biểu diễn tổng hợp',
    theoryDesc: 'Tổng hợp hệ thống kiến thức 4 năm THCS: Nhịp phách, Gam trưởng – thứ, Quãng, Dịch giọng, Hợp âm C & Am và Thực hành Nhạc cụ.',
    melody: [{ note: 'C4', beats: 1, chord: ['C4', 'E4', 'G4'], chordLabel: 'C' }, { note: 'E4', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'A4', beats: 1, barAfter: true }, { note: 'G4', beats: 1, chord: ['G4', 'B4', 'D5'], chordLabel: 'G' }, { note: 'E4', beats: 1 }, { note: 'C4', beats: 2, chord: ['C4', 'E4', 'G4'], chordLabel: 'C' }],
    quiz: [
      { q: 'Kiến thức nào giúp em đệm đàn cơ bản cho ca khúc viết ở giọng Đô trưởng?', opts: ['Bộ 3 hợp âm chính C – F – G', 'Chỉ dùng 1 nốt duy nhất', 'Không cần giữ nhịp', 'Chỉ cần dấu lặng'], ans: 0, exp: 'Ba hợp âm chính I – IV – V (C – F – G) là nền tảng để đệm hầu hết ca khúc giọng Đô trưởng.' },
      { q: 'Khi muốn chuyển bài hát sang cao độ phù hợp hơn với giọng của lớp, ta áp dụng kĩ thuật gì?', opts: ['Dịch giọng', 'Đảo phách', 'Nhịp lấy đà', 'Tăng trường độ'], ans: 0, exp: 'Dịch giọng đưa toàn bộ giai điệu lên/xuống phù hợp tầm cữ người hát.' },
      { q: 'Ca khúc nghe nhạc giàu cảm xúc tri ân ở Chủ đề 8 lớp 9 là gì?', opts: ['Khi tóc thầy bạc trắng', 'The Blue Danube', 'Lí kéo chài', 'Xòe hoa'], ans: 0, exp: '"Khi tóc thầy bạc trắng" (NS Trần Đức) gợi niềm biết ơn sâu sắc với thầy cô.' }
    ]
  }
};
