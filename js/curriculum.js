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
  },

  // Bộ Flashcard 3D trọng tâm SGK Âm nhạc 6-7-8-9 (KNTT) bám PL3
  flashcardsByGrade: {
    6: [
      { tag: 'Lí thuyết CĐ 1', term: '4 Thuộc tính âm thanh', symbol: 'Cao · Trường · Cường · Sắc', meaning: 'Cao độ (cao-thấp), Trường độ (dài-ngắn), Cường độ (mạnh-nhẹ), Âm sắc (màu sắc riêng của từng giọng/nhạc cụ).', example: 'Cùng nốt A4 nhưng tiếng Piano khác tiếng Sáo là nhờ Âm sắc.', sound: ['C4', 'G4', 'C5'] },
      { tag: 'Thưởng thức CĐ 1', term: 'Đàn Piano (Pianoforte)', symbol: '88 phím · p – mf – f', meaning: 'Nhạc cụ phím dùng cơ chế búa bọc nỉ gõ vào dây. Đánh nhẹ cho âm êm (piano), đánh mạnh cho âm vang (forte).', example: '52 phím trắng (7 bậc âm cơ bản) và 36 phím đen (nhóm 2 & 3).', sound: ['C4', 'E4', 'G4'] },
      { tag: 'Lí thuyết CĐ 2', term: 'Kí hiệu chữ cái Latin', symbol: 'C – D – E – F – G – A – B', meaning: 'Quy ước quốc tế ghi tên 7 bậc âm: C (Đô), D (Rê), E (Mi), F (Pha), G (Son), A (La), B (Si).', example: 'Chuỗi G – E – C tương ứng với Son – Mi – Đô.', sound: ['G4', 'E4', 'C4'] },
      { tag: 'Nhịp phách CĐ 1–3', term: 'Nhịp 2/4, 3/4 và 4/4', symbol: '2/4 · 3/4 · 4/4 (C)', meaning: '2/4 (Mạnh–Nhẹ), 3/4 Valse (Mạnh–Nhẹ–Nhẹ), 4/4 (Mạnh–Nhẹ–Mạnh vừa–Nhẹ).', example: 'The Blue Danube viết ở nhịp 3/4; Bài đọc nhạc số 2 ở nhịp 4/4.', sound: ['C4', 'E4', 'G4'] },
      { tag: 'Lí thuyết CĐ 6', term: 'Cung và Nửa cung', symbol: '1 cung · 1/2 cung (E–F, B–C)', meaning: 'Đơn vị đo khoảng cách cao độ giữa các bậc âm liền kề. Giữa Mi–Pha (E–F) và Si–Đô (B–C) là nửa cung tự nhiên.', example: 'Trên đàn Piano, cặp E–F và B–C không có phím đen ở giữa.', sound: ['E4', 'F4'] },
      { tag: 'Lí thuyết CĐ 7', term: 'Dấu hóa (♯, ♭, ♮)', symbol: '♯ Thăng · ♭ Giáng · ♮ Bình', meaning: 'Dấu thăng (♯) nâng cao nốt lên 1/2 cung; dấu giáng (♭) hạ thấp 1/2 cung; dấu bình (♮) hủy bỏ hiệu lực thăng/giáng.', example: 'C♯4 là phím đen nằm ngay bên phải phím trắng C4.', sound: ['C4', 'C#4'] }
    ],
    7: [
      { tag: 'Lí thuyết CĐ 1', term: 'Nhịp lấy đà', symbol: 'Ô nhịp đầu thiếu phách', meaning: 'Ô nhịp mở đầu bản nhạc chưa đủ số phách quy định, thường rơi vào phách nhẹ để tạo đà vào phách mạnh ô nhịp kế tiếp.', example: 'Thường gặp trong các ca khúc hành khúc và bài Khai trường.', sound: ['G4', 'C5'] },
      { tag: 'Lí thuyết CĐ 3', term: 'Dấu nhắc lại & Khung thay đổi', symbol: ':|| · [1. ] · [2. ]', meaning: 'Dấu nhắc lại yêu cầu hát/đàn lại đoạn nhạc; khung thay đổi [1.] dùng cho lần 1, lần 2 nhảy sang khung [2.].', example: 'Giúp bản nhạc gọn gàng mà vẫn giữ đúng cấu trúc lặp.', sound: ['C4', 'D4', 'E4'] },
      { tag: 'Lí thuyết CĐ 5', term: 'Kí hiệu tăng trường độ', symbol: 'Dấu chấm dôi · Dấu nối · Dấu miễn nhịp', meaning: 'Dấu chấm dôi (.) tăng thêm 1/2 giá trị nốt đứng trước; dấu nối cộng trường độ hai nốt cùng cao độ.', example: 'Nốt trắng chấm dôi bằng 2 + 1 = 3 phách đen.', sound: ['E4', 'G4'] },
      { tag: 'Lí thuyết CĐ 6', term: 'Nhịp độ & Sắc thái', symbol: 'Allegro · Andante · p – f', meaning: 'Allegro (nhanh vui), Moderato (vừa phải), Andante (thong thả); sắc thái p (nhẹ), mf (vừa), f (mạnh), cresc. (mạnh dần).', example: 'Dân ca Ý Santa Lucia cần thể hiện sắc thái mềm mại, uyển chuyển.', sound: ['F4', 'A4', 'C5'] },
      { tag: 'Thưởng thức CĐ 4', term: 'Dân ca vùng miền Việt Nam', symbol: 'Quan họ · Ví Giặm · Lí Nam Bộ', meaning: 'Mỗi vùng miền có làn điệu đặc trưng: Bắc Bộ (Quan họ, Trống cơm), Trung Bộ (Hò, Ví Giặm), Nam Bộ (Lí kéo chài).', example: 'Bài hát Lí kéo chài mang không khí lao động rộn ràng của ngư dân Nam Bộ.', sound: ['D4', 'G4', 'A4'] },
      { tag: 'Thưởng thức CĐ 6', term: 'Đàn Cello & Contrabass', symbol: 'Bộ dây kéo (Strings)', meaning: 'Hai nhạc cụ cỡ lớn trong dàn nhạc giao hưởng chơi bằng vĩ kéo, đảm nhiệm bè trầm ấm và nền hòa âm vững chắc.', example: 'Cello có âm sắc trầm ấm gần với giọng nam trung; Contrabass trầm nhất bộ dây.', sound: ['G3', 'C4'] }
    ],
    8: [
      { tag: 'Lí thuyết CĐ 1', term: 'Gam trưởng & Giọng Đô trưởng', symbol: 'C Major: 1–1–½–1–1–1–½', meaning: 'Hệ thống 7 bậc âm có cấu tạo khoảng cách 1–1–½–1–1–1–½ cung. Giọng Đô trưởng có âm chủ là Đô (C), không có dấu hóa ở hóa biểu.', example: 'C – D – E – F – G – A – B – C (sắc thái tươi sáng, khỏe khoắn).', sound: ['C4', 'E4', 'G4', 'C5'] },
      { tag: 'Lí thuyết CĐ 3', term: 'Nhịp 3/8', symbol: '3 phách · mỗi phách 1 móc đơn', meaning: 'Mỗi ô nhịp có 3 phách, mỗi phách có giá trị trường độ bằng 1 nốt móc đơn (♪): phách 1 mạnh, phách 2–3 nhẹ.', example: 'Thường tạo cảm giác uyển chuyển, nhẹ nhàng, lướt nhanh.', sound: ['G4', 'E4', 'C4'] },
      { tag: 'Lí thuyết CĐ 5', term: 'Nhịp 6/8', symbol: '6 phách móc đơn (2 nhóm 3)', meaning: 'Nhịp ghép gồm 6 phách móc đơn: phách 1 mạnh, phách 4 mạnh vừa, các phách 2, 3, 5, 6 nhẹ.', example: 'Tạo nhịp điệu dập dìu như sóng nước hoặc lời ru.', sound: ['C4', 'E4', 'G4'] },
      { tag: 'Lí thuyết CĐ 6', term: 'Gam thứ & Giọng La thứ', symbol: 'A Minor: 1–½–1–1–½–1–1', meaning: 'Giọng La thứ tự nhiên có âm chủ là La (A), không có dấu hóa ở hóa biểu, mang sắc thái trữ tình, sâu lắng.', example: 'A – B – C – D – E – F – G – A (song song với giọng Đô trưởng).', sound: ['A3', 'C4', 'E4'] },
      { tag: 'Lí thuyết CĐ 7', term: 'Đảo phách', symbol: 'Nhấn mạnh rơi vào phách nhẹ', meaning: 'Hiện tượng âm thanh vang lên từ phách nhẹ (hoặc phần nhẹ của phách) rồi ngân sang phách mạnh tiếp theo, tạo sự bất ngờ sinh động.', example: 'Tạo nét nhịp điệu uyển chuyển, tươi trẻ trong ca khúc hiện đại.', sound: ['E4', 'G4', 'A4'] },
      { tag: 'Thưởng thức CĐ 2', term: 'Dân ca Quan họ Bắc Ninh', symbol: 'Di sản UNESCO 2009', meaning: 'Lối hát giao duyên tinh tế giữa liền anh và liền chị vùng Kinh Bắc với kĩ thuật vang, rền, nền, nảy.', example: 'Được UNESCO ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại.', sound: ['D4', 'F4', 'A4'] }
    ],
    9: [
      { tag: 'Lí thuyết CĐ 1', term: 'Sơ lược về Quãng', symbol: 'Quãng giai điệu & Quãng hòa âm', meaning: 'Quãng là khoảng cách cao độ giữa 2 âm thanh. Hai âm vang nối tiếp gọi là quãng giai điệu; vang cùng lúc gọi là quãng hòa âm.', example: 'Từ C4 đến G4 là Quãng 5 đúng (C–D–E–F–G).', sound: ['C4', 'G4'] },
      { tag: 'Lí thuyết CĐ 3', term: 'Dịch giọng', symbol: 'Chuyển cả bài lên/xuống cao độ', meaning: 'Đưa toàn bộ giai điệu một tác phẩm sang giọng cao hơn hoặc thấp hơn cho phù hợp tầm cữ giọng hát hay nhạc cụ mà giữ nguyên tính chất.', example: 'Chuyển bài từ giọng Đô trưởng (C) lên Rê trưởng (D) tăng 1 cung.', sound: ['C4', 'D4'] },
      { tag: 'Lí thuyết CĐ 5', term: 'Sơ lược về Hợp âm', symbol: 'Hợp âm ba (1 – 3 – 5)', meaning: 'Sự vang lên đồng thời từ 3 âm trở lên xếp chồng theo quãng 3. Hợp âm ba gồm âm gốc (1), âm ba (3) và âm năm (5).', example: 'Hợp âm Đô trưởng (C): C – E – G.', sound: ['C4', 'E4', 'G4'] },
      { tag: 'Lí thuyết CĐ 7', term: 'Hợp âm giọng C & Am', symbol: 'C, F, G · Am, Dm, E', meaning: 'Các hợp âm chính bậc I – IV – V của giọng Đô trưởng là C – F – G; của giọng La thứ là Am – Dm – Em (hoặc E).', example: 'Đệm hát cơ bản chỉ cần nắm vững 3 hợp âm chính I – IV – V.', sound: ['A3', 'C4', 'E4'] },
      { tag: 'Thưởng thức CĐ 4', term: 'Nhã nhạc Cung đình Huế', symbol: 'Di sản UNESCO 2003', meaning: 'Thể loại âm nhạc cung đình trang trọng thời phong kiến Việt Nam (tiêu biểu triều Nguyễn), biểu diễn trong các đại lễ.', example: 'Di sản văn hóa phi vật thể đầu tiên của Việt Nam được UNESCO vinh danh.', sound: ['D4', 'G4', 'A4'] },
      { tag: 'Thưởng thức CĐ 6', term: 'Đàn đá & Đàn đáy', symbol: 'Nhạc cụ cổ truyền Việt Nam', meaning: 'Đàn đá là nhạc cụ gõ cổ xưa nhất bằng thanh đá tự nhiên; Đàn đáy (3 dây, thùng hình thang) gắn liền với nghệ thuật Ca trù.', example: 'Thể hiện sự phong phú của kho tàng nhạc cụ dân tộc Việt Nam.', sound: ['G4', 'A4', 'C5'] }
    ]
  },

  // Bộ Quiz Trắc nghiệm tổng hợp chuẩn SGK KNTT & PL3 cho 4 khối 6-7-8-9
  quizzesByGrade: {
    6: [
      { q: '4 thuộc tính cơ bản của âm thanh có tính nhạc gồm những yếu tố nào?', opts: ['Cao độ, Trường độ, Cường độ, Âm sắc', 'Nhịp, Phách, Tiết tấu, Giai điệu', 'Khóa Sol, Khuông nhạc, Vạch nhịp, Dấu lặng', 'Đô, Rê, Mi, Pha'], ans: 0, exp: 'Theo SGK Âm nhạc 6 KNTT (CĐ 1), âm thanh có tính nhạc gồm 4 thuộc tính: Cao độ, Trường độ, Cường độ và Âm sắc.' },
      { q: 'Trong hệ thống kí hiệu chữ cái Latin, chữ cái G tương ứng với nốt nhạc nào?', opts: ['Pha', 'Son', 'La', 'Si'], ans: 1, exp: 'Quy ước Latin: C=Đô, D=Rê, E=Mi, F=Pha, G=Son, A=La, B=Si.' },
      { q: 'Vũ khúc "The Blue Danube" (Johann Strauss II) viết ở nhịp nào?', opts: ['Nhịp 2/4', 'Nhịp 3/4', 'Nhịp 4/4', 'Nhịp 6/8'], ans: 1, exp: 'The Blue Danube là điệu Valse bất hủ ở nhịp 3/4 (Mạnh – Nhẹ – Nhẹ).' },
      { q: 'Trên phím đàn Piano, hai cặp bậc âm tự nhiên nào chỉ cách nhau nửa cung (1/2 cung)?', opts: ['Đô–Rê và Rê–Mi', 'Mi–Pha và Si–Đô', 'Pha–Son và Son–La', 'La–Si và Đô–Rê'], ans: 1, exp: 'Giữa Mi–Pha (E–F) và Si–Đô (B–C) không có phím đen ở giữa nên khoảng cách là 1/2 cung.' },
      { q: 'Dấu thăng (♯) đặt trước một nốt nhạc có tác dụng gì?', opts: ['Hạ thấp nốt xuống nửa cung', 'Nâng cao nốt lên nửa cung', 'Kéo dài gấp đôi trường độ', 'Hủy bỏ dấu hóa trước đó'], ans: 1, exp: 'Dấu thăng (♯) nâng cao độ của nốt nhạc lên 1/2 cung; dấu giáng (♭) hạ thấp 1/2 cung.' }
    ],
    7: [
      { q: 'Nhịp lấy đà có đặc điểm nhận biết nào sau đây?', opts: ['Ô nhịp đầu tiên không đủ số phách theo số chỉ nhịp', 'Ô nhịp cuối cùng luôn có 4 phách', 'Bản nhạc không có vạch nhịp', 'Chỉ xuất hiện ở nhịp 3/4'], ans: 0, exp: 'Nhịp lấy đà là ô nhịp đầu tiên thiếu phách, tạo đà nhẹ để rơi vào phách mạnh của ô nhịp tiếp theo (SGK Âm nhạc 7 CĐ 1).' },
      { q: 'Bài hát "Lí kéo chài" trong Chủ đề 4 Âm nhạc 7 KNTT thuộc dân ca vùng miền nào?', opts: ['Dân ca Quan họ Bắc Ninh', 'Dân ca Ví Giặm Nghệ Tĩnh', 'Dân ca Nam Bộ', 'Dân ca Tây Nguyên'], ans: 2, exp: 'Lí kéo chài là điệu dân ca Nam Bộ rộn ràng, miêu tả cảnh kéo lưới của ngư dân.' },
      { q: 'Dấu chấm dôi (.) đặt ngay bên phải nốt nhạc có tác dụng gì?', opts: ['Giảm một nửa trường độ nốt', 'Tăng thêm một nửa trường độ của chính nốt đó', 'Tăng cao độ lên 1 cung', 'Nhắc lại ô nhịp đó'], ans: 1, exp: 'Dấu chấm dôi tăng thêm 1/2 giá trị trường độ của nốt đứng trước nó (ví dụ: nốt đen chấm dôi = 1,5 phách).' },
      { q: 'Thuật ngữ "Allegro" trong âm nhạc chỉ nhịp độ như thế nào?', opts: ['Rất chậm', 'Chậm rãi, thong thả', 'Nhanh, vui tươi', 'Nhỏ dần'], ans: 2, exp: 'Allegro là thuật ngữ tiếng Ý chỉ nhịp độ nhanh, linh hoạt, vui tươi.' },
      { q: 'Đàn Cello và Contrabass (CĐ 6) thuộc nhóm nhạc cụ nào trong dàn nhạc giao hưởng?', opts: ['Bộ gỗ', 'Bộ đồng', 'Bộ dây kéo', 'Bộ gõ'], ans: 2, exp: 'Cello và Contrabass đều thuộc bộ dây kéo (Strings), đảm nhận âm vực trầm ấm của dàn nhạc.' }
    ],
    8: [
      { q: 'Cấu tạo khoảng cách cung và nửa cung của Gam trưởng là gì?', opts: ['1 – 1 – ½ – 1 – 1 – 1 – ½', '1 – ½ – 1 – 1 – ½ – 1 – 1', '1 – 1 – 1 – ½ – 1 – 1 – ½', '½ – 1 – 1 – 1 – ½ – 1 – 1'], ans: 0, exp: 'Gam trưởng có cấu tạo chuẩn: 1 cung – 1 cung – ½ cung – 1 cung – 1 cung – 1 cung – ½ cung (SGK Âm nhạc 8 CĐ 1).' },
      { q: 'Trong nhịp 3/8, mỗi phách có giá trị trường độ bằng hình nốt nào?', opts: ['Nốt tròn', 'Nốt trắng', 'Nốt đen', 'Nốt móc đơn'], ans: 3, exp: 'Số 8 ở mẫu số chỉ đơn vị phách là nốt móc đơn; nhịp 3/8 gồm 3 phách móc đơn trong mỗi ô nhịp.' },
      { q: 'Giọng La thứ tự nhiên (A Minor) có âm chủ là nốt nào và có mấy dấu hóa ở hóa biểu?', opts: ['Âm chủ Đô, 1 dấu thăng', 'Âm chủ La, không có dấu hóa', 'Âm chủ Son, 1 dấu thăng', 'Âm chủ Pha, 1 dấu giáng'], ans: 1, exp: 'Giọng La thứ tự nhiên có âm chủ là La (A) và không có dấu hóa ở hóa biểu (song song với giọng Đô trưởng).' },
      { q: 'Nhịp 6/8 gồm 6 phách móc đơn, trong đó những phách nào được nhấn mạnh?', opts: ['Phách 1 mạnh, phách 4 mạnh vừa', 'Phách 1 mạnh, phách 3 mạnh vừa', 'Tất cả 6 phách đều mạnh', 'Chỉ nhấn phách 6'], ans: 0, exp: 'Nhịp 6/8 là nhịp ghép (3/8 + 3/8): phách 1 mạnh, phách 4 mạnh vừa, các phách còn lại nhẹ.' },
      { q: 'Hiện tượng trọng âm rơi vào phách nhẹ rồi ngân sang phách mạnh tiếp theo gọi là gì?', opts: ['Nhịp lấy đà', 'Đảo phách', 'Dịch giọng', 'Hợp âm'], ans: 1, exp: 'Đảo phách tạo sự thay đổi bất ngờ về trọng âm, giúp giai điệu sinh động và cuốn hút hơn (SGK Âm nhạc 8 CĐ 7).' }
    ],
    9: [
      { q: 'Khoảng cách cao độ giữa hai âm thanh vang lên cùng một lúc được gọi là gì?', opts: ['Quãng giai điệu', 'Quãng hòa âm', 'Gam trưởng', 'Nhịp lấy đà'], ans: 1, exp: 'Hai âm vang nối tiếp tạo thành quãng giai điệu; hai âm vang cùng lúc tạo thành quãng hòa âm (SGK Âm nhạc 9 CĐ 1).' },
      { q: 'Hợp âm Đô trưởng (C) gồm 3 nốt nhạc nào xếp chồng theo quãng 3?', opts: ['Đô – Rê – Mi', 'Đô – Mi – Son', 'Đô – Pha – La', 'La – Đô – Mi'], ans: 1, exp: 'Hợp âm ba Đô trưởng (C) gồm bậc I (Đô), bậc III (Mi) và bậc V (Son).' },
      { q: 'Hợp âm La thứ (Am) gồm 3 nốt nhạc nào?', opts: ['La – Đô – Mi', 'La – Rê – Pha', 'Son – Si – Rê', 'Pha – La – Đô'], ans: 0, exp: 'Hợp âm ba La thứ (Am) gồm các nốt La (A) – Đô (C) – Mi (E).' },
      { q: 'Mục đích chính của việc "Dịch giọng" trong thực hành âm nhạc là gì?', opts: ['Thay đổi hoàn toàn giai điệu bài hát', 'Đưa bài hát lên/xuống cao độ phù hợp tầm cữ giọng hát hoặc nhạc cụ', 'Bỏ bớt lời ca', 'Đổi nhịp 2/4 thành 3/4'], ans: 1, exp: 'Dịch giọng giúp người hát hoặc nhạc cụ trình bày tác phẩm thoải mái nhất mà vẫn giữ nguyên cấu trúc giai điệu.' },
      { q: 'Di sản âm nhạc nào của Việt Nam (CĐ 4 Âm nhạc 9) được UNESCO ghi danh năm 2003?', opts: ['Đờn ca tài tử Nam Bộ', 'Nhã nhạc Cung đình Huế', 'Hát Xoan Phú Thọ', 'Bài Chòi Trung Bộ'], ans: 1, exp: 'Nhã nhạc Cung đình Huế được UNESCO công nhận là Kiệt tác truyền khẩu và phi vật thể nhân loại năm 2003.' }
    ]
  }
};
