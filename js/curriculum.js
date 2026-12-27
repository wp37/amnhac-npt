/**
 * Khung chương trình & Học liệu số SGK Âm nhạc 6 - 7 - 8 - 9 (Kết nối tri thức với cuộc sống)
 * Bám sát Kế hoạch giáo dục môn học (Phụ lục 3 — 35 tiết/năm: HK I 18 tiết, HK II 17 tiết)
 * Đơn vị: Tổ GDTC – Âm nhạc – Nghệ thuật, Trường THCS Nhuận Phú Tân
 */
window.AmNhacCurriculum = {
  grades: {
    6: {
      grade: 6,
      name: 'Âm Nhạc 6 — Kết Nối Tri Thức',
      badge: 'Lớp 6 Khởi Đầu · 35 Tiết (PL3)',
      description: 'Xây dựng nền tảng cảm thụ âm nhạc, 4 thuộc tính của âm thanh, nhịp 2/4 – 3/4 – 4/4, kí hiệu chữ cái Latin và thực hành nhạc cụ Sáo Recorder / Kèn phím.',
      units: [
        { id: 'g6-c01', num: 1, term: 1, periods: 'Tiết 1–4', title: 'Chủ đề 1: Tuổi học trò', song: 'Con đường học trò (NS Nguyễn Văn Hiên)', theory: '4 thuộc tính âm thanh · Nhịp 2/4 · Đàn Piano', ready: true, labTab: 'piano' },
        { id: 'g6-c02', num: 2, term: 1, periods: 'Tiết 5–8', title: 'Chủ đề 2: Cuộc sống tươi đẹp', song: 'Đời sống không già vì có chúng em (Trịnh Công Sơn)', theory: 'The Blue Danube (3/4) · Chữ cái Latin · Recorder', ready: true, labTab: 'recorder' },
        { id: 'g6-c03', num: 3, term: 1, periods: 'Tiết 10–13', title: 'Chủ đề 3: Nhớ ơn thầy cô', song: 'Thầy cô là tất cả', theory: 'Nhịp 4/4 (C) · Bài đọc nhạc số 2 · Hát bè', ready: false, labTab: 'metronome' },
        { id: 'g6-c04', num: 4, term: 1, periods: 'Tiết 14–17', title: 'Chủ đề 4: Ước mơ hòa bình', song: 'Những ước mơ', theory: 'Giao hưởng số 9 (Beethoven) · NS Văn Ký · Nhạc cụ', ready: false, labTab: 'piano' },
        { id: 'g6-c05', num: 5, term: 2, periods: 'Tiết 19–22', title: 'Chủ đề 5: Giai điệu quê hương', song: 'Mưa rơi (Dân ca Khơ Mú)', theory: 'Bài đọc nhạc số 3 · Giới thiệu Khèn & Sáo trúc', ready: false, labTab: 'recorder' },
        { id: 'g6-c06', num: 6, term: 2, periods: 'Tiết 23–26', title: 'Chủ đề 6: Mẹ trong trái tim em', song: 'Chỉ có một trên đời', theory: 'Cung & nửa cung · NS Brahms (Lullaby) · Đọc nhạc 4', ready: false, labTab: 'piano' },
        { id: 'g6-c07', num: 7, term: 2, periods: 'Tiết 28–31', title: 'Chủ đề 7: Âm nhạc nước ngoài', song: 'Hãy để mặt trời luôn chiếu sáng', theory: 'Dấu hóa (♯, ♭, ♮) · Auld Lang Syne · Đọc nhạc 5', ready: false, labTab: 'piano' },
        { id: 'g6-c08', num: 8, term: 2, periods: 'Tiết 32–34', title: 'Chủ đề 8: Bác Hồ với thiếu nhi', song: 'Bác Hồ – Người cho em tất cả', theory: 'Như có Bác trong ngày đại thắng · Ôn tập cuối năm', ready: false, labTab: 'metronome' }
      ]
    },
    7: {
      grade: 7,
      name: 'Âm Nhạc 7 — Kết Nối Tri Thức',
      badge: 'Lớp 7 Bứt Phá · 35 Tiết (PL3)',
      description: 'Mở rộng kĩ năng đọc nhạc với nhịp lấy đà, dấu nhắc lại, kí hiệu tăng trường độ, nhịp độ & sắc thái cường độ cùng kho tàng dân ca vùng miền.',
      units: [
        { id: 'g7-c01', num: 1, term: 1, periods: 'Tiết 1–4', title: 'Chủ đề 1: Ngày khai trường', song: 'Khai trường (Quỳnh Hợp)', theory: 'Nhịp lấy đà · Bài đọc nhạc số 1 · NS Trịnh Công Sơn', ready: false, labTab: 'metronome' },
        { id: 'g7-c02', num: 2, term: 1, periods: 'Tiết 5–8', title: 'Chủ đề 2: Môi trường xanh', song: 'Vì cuộc sống tươi đẹp', theory: 'Nhạc cụ Recorder / Kèn phím · NS Hoàng Việt', ready: false, labTab: 'recorder' },
        { id: 'g7-c03', num: 3, term: 1, periods: 'Tiết 10–13', title: 'Chủ đề 3: Thầy cô và mái trường', song: 'Nhớ ơn thầy cô', theory: 'Dấu nhắc lại, quay lại, khung thay đổi · Đọc nhạc 2', ready: false, labTab: 'piano' },
        { id: 'g7-c04', num: 4, term: 1, periods: 'Tiết 14–17', title: 'Chủ đề 4: Giai điệu quê hương', song: 'Lí kéo chài (Dân ca Nam Bộ)', theory: 'Dân ca các vùng miền Việt Nam · Bài đọc nhạc số 3', ready: false, labTab: 'recorder' },
        { id: 'g7-c05', num: 5, term: 2, periods: 'Tiết 19–22', title: 'Chủ đề 5: Nhịp điệu mùa xuân', song: 'Mùa xuân ơi', theory: 'Kí hiệu tăng trường độ · Cồng chiêng Tây Nguyên', ready: false, labTab: 'metronome' },
        { id: 'g7-c06', num: 6, term: 2, periods: 'Tiết 23–26', title: 'Chủ đề 6: Âm nhạc nước ngoài', song: 'Santa Lucia (Dân ca Ý)', theory: 'Thuật ngữ nhịp độ & sắc thái · Đàn Cello & Contrabass', ready: false, labTab: 'osc' },
        { id: 'g7-c07', num: 7, term: 2, periods: 'Tiết 28–31', title: 'Chủ đề 7: Cuộc sống tươi đẹp', song: 'Đời cho em những nốt nhạc vui', theory: 'NS P.I. Tchaikovsky (Chèo thuyền) · Đọc nhạc 5', ready: false, labTab: 'piano' },
        { id: 'g7-c08', num: 8, term: 2, periods: 'Tiết 32–34', title: 'Chủ đề 8: Mùa hè của em', song: 'Mùa hè', theory: 'Nghe nhạc Hè về · Nhạc cụ · Ôn tập cuối năm', ready: false, labTab: 'piano' }
      ]
    },
    8: {
      grade: 8,
      name: 'Âm Nhạc 8 — Kết Nối Tri Thức',
      badge: 'Lớp 8 Nâng Cao · 35 Tiết (PL3)',
      description: 'Làm chủ gam trưởng – giọng Đô trưởng, gam thứ – giọng La thứ, nhịp 3/8, nhịp 6/8, đảo phách và di sản Dân ca Quan họ Bắc Ninh, Đàn nguyệt – Đàn tính.',
      units: [
        { id: 'g8-c01', num: 1, term: 1, periods: 'Tiết 1–4', title: 'Chủ đề 1: Chào năm học mới', song: 'Chào năm học mới', theory: 'Gam trưởng, giọng Đô trưởng · Bài đọc nhạc số 1', ready: false, labTab: 'piano' },
        { id: 'g8-c02', num: 2, term: 1, periods: 'Tiết 5–8', title: 'Chủ đề 2: Tôi yêu Việt Nam', song: 'Việt Nam ơi', theory: 'Dân ca Quan họ Bắc Ninh · Nhạc cụ Recorder/Kèn phím', ready: false, labTab: 'recorder' },
        { id: 'g8-c03', num: 3, term: 1, periods: 'Tiết 10–13', title: 'Chủ đề 3: Hòa ca', song: 'Ngàn ước mơ Việt Nam', theory: 'Thể loại hợp xướng · Nhịp 3/8 · Bài đọc nhạc số 2', ready: false, labTab: 'metronome' },
        { id: 'g8-c04', num: 4, term: 1, periods: 'Tiết 14–17', title: 'Chủ đề 4: Biển đảo quê hương', song: 'Nơi ấy Trường Sa', theory: 'Nghe nhạc Nơi đảo xa · Đàn Guitar & Ukulele', ready: false, labTab: 'piano' },
        { id: 'g8-c05', num: 5, term: 2, periods: 'Tiết 19–22', title: 'Chủ đề 5: Chào xuân', song: 'Ngày Tết quê em', theory: 'NS Trần Hoàn (Mùa xuân nho nhỏ) · Nhịp 6/8', ready: false, labTab: 'metronome' },
        { id: 'g8-c06', num: 6, term: 2, periods: 'Tiết 23–26', title: 'Chủ đề 6: Âm nhạc nước ngoài', song: 'Hát lên cho ngày mai', theory: 'Gam thứ, giọng La thứ · Trở về Surriento · Đọc nhạc 4', ready: false, labTab: 'piano' },
        { id: 'g8-c07', num: 7, term: 2, periods: 'Tiết 28–31', title: 'Chủ đề 7: Giai điệu quê hương', song: 'Soi bóng bên hồ', theory: 'Đảo phách · Đàn nguyệt & Đàn tính · Đọc nhạc 5', ready: false, labTab: 'osc' },
        { id: 'g8-c08', num: 8, term: 2, periods: 'Tiết 32–34', title: 'Chủ đề 8: Nhịp điệu mùa hè', song: 'Xôn xao mùa hè (Nghe nhạc)', theory: 'NS F. Chopin (Fantaisie Impromptu) · Tổng kết năm', ready: false, labTab: 'piano' }
      ]
    },
    9: {
      grade: 9,
      name: 'Âm Nhạc 9 — Kết Nối Tri Thức',
      badge: 'Lớp 9 Tỏa Sáng · 35 Tiết (PL3)',
      description: 'Hoàn thiện năng lực âm nhạc THCS với kiến thức về Quãng, Dịch giọng, Hợp âm Đô trưởng – La thứ, Nhã nhạc Cung đình Huế và biểu diễn tổng hợp.',
      units: [
        { id: 'g9-c01', num: 1, term: 1, periods: 'Tiết 1–4', title: 'Chủ đề 1: Nối vòng tay lớn', song: 'Nối vòng tay lớn', theory: 'Sơ lược về quãng · Đọc nhạc 1 · NS Huy Du', ready: false, labTab: 'piano' },
        { id: 'g9-c02', num: 2, term: 1, periods: 'Tiết 5–8', title: 'Chủ đề 2: Khát vọng tuổi trẻ', song: 'Bảy sắc cầu vồng', theory: 'Kèn Oboe & Kèn Cor · Nhạc cụ Recorder/Kèn phím', ready: false, labTab: 'recorder' },
        { id: 'g9-c03', num: 3, term: 1, periods: 'Tiết 10–13', title: 'Chủ đề 3: Kỉ niệm dưới mái trường', song: 'Tháng năm học trò', theory: 'Sơ lược về dịch giọng · Thể loại nhạc đàn · Đọc nhạc 2', ready: false, labTab: 'piano' },
        { id: 'g9-c04', num: 4, term: 1, periods: 'Tiết 14–17', title: 'Chủ đề 4: Giai điệu quê hương', song: 'Lí ngựa ô (Dân ca Nam Bộ)', theory: 'Nhã nhạc Cung đình Huế · Lí ngựa ô Trung Bộ', ready: false, labTab: 'metronome' },
        { id: 'g9-c05', num: 5, term: 2, periods: 'Tiết 19–22', title: 'Chủ đề 5: Trái Đất xanh', song: 'Ngôi nhà của chúng ta', theory: 'Sơ lược về hợp âm · Bài đọc nhạc số 3', ready: false, labTab: 'piano' },
        { id: 'g9-c06', num: 6, term: 2, periods: 'Tiết 23–26', title: 'Chủ đề 6: Tiếng hát hòa bình', song: 'Nụ cười', theory: 'Đàn đá & Đàn đáy · Nhạc cụ Recorder/Kèn phím', ready: false, labTab: 'osc' },
        { id: 'g9-c07', num: 7, term: 2, periods: 'Tiết 28–31', title: 'Chủ đề 7: Âm nhạc nước ngoài', song: 'Donna Donna', theory: 'Hợp âm giọng C & Am · NS F. Schubert (Serenade)', ready: false, labTab: 'piano' },
        { id: 'g9-c08', num: 8, term: 2, periods: 'Tiết 32–34', title: 'Chủ đề 8: Một thời để nhớ', song: 'Một thời để nhớ', theory: 'Khi tóc thầy bạc trắng · Ôn tập & biểu diễn cuối khóa', ready: false, labTab: 'piano' }
      ]
    }
  },

  // Chi tiết học liệu tương tác đã mở khóa (Lớp 6 — Chủ đề 1 & Chủ đề 2)
  unitDetails: {
    'g6-c01': {
      grade: 6,
      title: 'Chủ đề 1: Tuổi học trò',
      pages: 'SGK Âm nhạc 6 KNTT · Trang 6–12 · PL3 Tiết 1–4',
      lessons: [
        { id: 'u1-hat', kicker: 'Hát · Trang 6–7', title: 'Con đường học trò' },
        { id: 'u1-nghe', kicker: 'Nghe nhạc · Trang 8', title: 'Tháng năm học trò' },
        { id: 'u1-piano', kicker: 'Thưởng thức · Trang 9', title: 'Giới thiệu đàn Piano' },
        { id: 'u1-lythuyet', kicker: 'Lí thuyết · Trang 10', title: '4 thuộc tính âm thanh' },
        { id: 'u1-docnhac', kicker: 'Đọc nhạc · Trang 11', title: 'Luyện đọc nhạc nhịp 2/4' },
        { id: 'u1-quiz', kicker: 'Vận dụng · Trang 12', title: 'Trắc nghiệm CĐ 1' }
      ],
      readingScale: [
        { note: 'C4', beats: 1 }, { note: 'D4', beats: 1, barAfter: true },
        { note: 'E4', beats: 1 }, { note: 'F4', beats: 1, barAfter: true },
        { note: 'G4', beats: 1 }, { note: 'A4', beats: 1, barAfter: true },
        { note: 'B4', beats: 1 }, { note: 'C5', beats: 1 }
      ],
      readingArpeggio: [
        { note: 'C4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true },
        { note: 'G4', beats: 1 }, { note: 'C5', beats: 1, barAfter: true },
        { note: 'G4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true },
        { note: 'C4', beats: 2 }
      ],
      quiz: [
        { q: 'Bài hát "Con đường học trò" do nhạc sĩ nào sáng tác?', opts: ['Trịnh Công Sơn', 'Nguyễn Văn Hiên', 'Phạm Tuyên', 'Hoàng Việt'], ans: 1, exp: 'Bài hát "Con đường học trò" do nhạc sĩ Nguyễn Văn Hiên sáng tác, viết ở nhịp 2/4 với giai điệu trong sáng, hồn nhiên.' },
        { q: 'Tên gọi đầy đủ "Pianoforte" của đàn Piano có ý nghĩa gì?', opts: ['Đàn có 88 phím', 'Đàn đánh được nhẹ (piano) và mạnh (forte)', 'Đàn có 3 bàn đạp', 'Đàn gỗ cổ điển'], ans: 1, exp: 'Trong tiếng Ý, piano nghĩa là nhẹ/êm, forte nghĩa là mạnh/vang — thể hiện khả năng biểu cảm sắc thái linh hoạt của đàn.' },
        { q: '4 thuộc tính cơ bản của âm thanh có tính nhạc là gì?', opts: ['Cao độ, Trường độ, Cường độ, Âm sắc', 'Nhịp độ, Phách, Khuông nhạc, Khóa Sol', 'Mạnh, Nhẹ, Nhanh, Chậm', 'Đô, Rê, Mi, Pha'], ans: 0, exp: 'Âm thanh có tính nhạc gồm 4 thuộc tính: Cao độ (cao-thấp), Trường độ (dài-ngắn), Cường độ (mạnh-nhẹ) và Âm sắc (màu sắc âm thanh).' },
        { q: 'Nhịp 2/4 có đặc điểm phách như thế nào?', opts: ['2 phách: Mạnh – Mạnh', '2 phách: Mạnh – Nhẹ', '3 phách: Mạnh – Nhẹ – Nhẹ', '4 phách: Mạnh – Nhẹ – Mạnh vừa – Nhẹ'], ans: 1, exp: 'Nhịp 2/4 gồm 2 phách trong mỗi ô nhịp, mỗi phách bằng 1 nốt đen: phách 1 mạnh, phách 2 nhẹ.' },
        { q: 'Thuộc tính nào giúp ta phân biệt tiếng đàn Piano với tiếng sáo Recorder khi cùng chơi nốt La (A4)?', opts: ['Cao độ', 'Trường độ', 'Cường độ', 'Âm sắc'], ans: 3, exp: 'Âm sắc là sắc thái đặc trưng của từng nguồn âm, giúp phân biệt giọng hát và các loại nhạc cụ khác nhau.' }
      ]
    },
    'g6-c02': {
      grade: 6,
      title: 'Chủ đề 2: Cuộc sống tươi đẹp',
      pages: 'SGK Âm nhạc 6 KNTT · Trang 13–20 · PL3 Tiết 5–8',
      lessons: [
        { id: 'u2-hat', kicker: 'Hát · Trang 14–15', title: 'Đời sống không già vì có chúng em' },
        { id: 'u2-nghe', kicker: 'Nghe nhạc · Trang 16', title: 'The Blue Danube (Nhịp 3/4)' },
        { id: 'u2-latin', kicker: 'Lí thuyết · Trang 17', title: 'Kí hiệu âm chữ cái Latin' },
        { id: 'u2-nhaccu', kicker: 'Nhạc cụ · Trang 18–19', title: 'Sáo Recorder & Kèn phím' },
        { id: 'u2-quiz', kicker: 'Vận dụng · Trang 20', title: 'Trắc nghiệm CĐ 2' }
      ],
      danubeMelody: [
        { note: 'C4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true },
        { note: 'G4', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'C5', beats: 1, barAfter: true },
        { note: 'C5', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true },
        { note: 'C4', beats: 3 }
      ],
      latinNotes: [
        { note: 'C4', label: 'Đô', latin: 'C', beats: 1 },
        { note: 'D4', label: 'Rê', latin: 'D', beats: 1 },
        { note: 'E4', label: 'Mi', latin: 'E', beats: 1 },
        { note: 'F4', label: 'Pha', latin: 'F', beats: 1 },
        { note: 'G4', label: 'Son', latin: 'G', beats: 1 },
        { note: 'A4', label: 'La', latin: 'A', beats: 1 },
        { note: 'B4', label: 'Si', latin: 'B', beats: 1 }
      ],
      quiz: [
        { q: 'Bài hát "Đời sống không già vì có chúng em" do nhạc sĩ nào sáng tác?', opts: ['Nguyễn Văn Hiên', 'Trịnh Công Sơn', 'Văn Ký', 'Phạm Tuyên'], ans: 1, exp: 'Nhạc sĩ Trịnh Công Sơn sáng tác bài hát này với giai điệu vui tươi, hồn nhiên, ca ngợi tuổi thơ.' },
        { q: 'Tác phẩm "The Blue Danube" (Dòng sông Đa-nuýp xanh) được viết theo điệu nhảy nào và ở nhịp mấy?', opts: ['Hành khúc – Nhịp 2/4', 'Valse – Nhịp 3/4', 'Tango – Nhịp 4/4', 'Dân ca – Nhịp 6/8'], ans: 1, exp: 'The Blue Danube của Johann Strauss II là vũ khúc Valse nổi tiếng thế giới ở nhịp 3/4 (Mạnh – Nhẹ – Nhẹ).' },
        { q: 'Trong hệ thống kí hiệu chữ cái Latin, chữ cái A tương ứng với nốt nhạc nào?', opts: ['Đô', 'Pha', 'Son', 'La'], ans: 3, exp: 'Quy ước quốc tế: C = Đô, D = Rê, E = Mi, F = Pha, G = Son, A = La, B = Si.' },
        { q: 'Khi thổi nốt Si (B) trên sáo Recorder Soprano, ta cần bịt những lỗ nào?', opts: ['Lỗ 0 (cái) và Lỗ 1 (trỏ trái)', 'Lỗ 0, Lỗ 1 và Lỗ 2', 'Lỗ 0, Lỗ 1, Lỗ 2 và Lỗ 3', 'Mở tất cả các lỗ'], ans: 0, exp: 'Thế bấm nốt Si (B): ngón cái tay trái bịt kín lỗ 0 phía sau và ngón trỏ tay trái bịt lỗ 1 phía trước.' },
        { q: 'Chuỗi kí hiệu Latin "G – E – C" tương ứng với tên nốt tiếng Việt nào?', opts: ['Pha – Rê – Đô', 'Son – Mi – Đô', 'La – Mi – Đô', 'Son – Pha – Rê'], ans: 1, exp: 'G là Son, E là Mi, C là Đô — đây cũng chính là 3 âm tạo nên hợp âm Đô trưởng!' }
      ]
    }
  }
};
