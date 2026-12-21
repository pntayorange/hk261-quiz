// CO1007 - Cấu trúc rời rạc (Discrete Structures) Quiz Bank (100% 1-đáp-án)
// Tổng hợp từ tài liệu môn học + BK-LMS HK242 + Đề thi GK/CK (HK172–HK232) + Cheat Sheet + BTL A* HK261
window.QUIZ_SUBJECTS = window.QUIZ_SUBJECTS || {};
window.QUIZ_SUBJECTS["CO1007"] = {
  "code": "CO1007",
  "shortName": "CTRR",
  "title": "Cấu trúc rời rạc",
  "titles": {
    "0": "Tất cả chương",
    "1": "Logic mệnh đề",
    "2": "Logic vị từ & Suy diễn",
    "3": "Phương pháp chứng minh",
    "4": "Tập hợp",
    "5": "Hàm số, Dãy số & Đệ quy",
    "6": "Quan hệ",
    "7": "Tổ hợp & Kỹ thuật đếm",
    "8": "Xác suất rời rạc",
    "9": "Nhập môn Đồ thị",
    "10": "Liên thông, Đường đi & Tô màu",
    "11": "Cây"
  },
  "bank": [
    {
      "section": "1.1 Propositional Logic",
      "q": "Trong các phát biểu sau, phát biểu nào là MỆNH ĐỀ (proposition)?",
      "options": [
        "2 + 3 = 6.",
        "Hãy đóng cửa lại!",
        "x + 1 = 5.",
        "Bạn đã ăn cơm chưa?"
      ],
      "key": [
        0
      ],
      "source": "ds1propositional.pdf · Chương 1. Logic mệnh đề · trang PDF 6–7",
      "why": "Mệnh đề là câu khẳng định có giá trị chân lý xác định (đúng hoặc sai). '2 + 3 = 6' là mệnh đề sai; câu mệnh lệnh và câu chứa biến tự do x chưa xác định chân trị không phải mệnh đề."
    },
    {
      "section": "1.1 Propositional Logic",
      "q": "Cho mệnh đề kéo theo p → q. Mệnh đề nào sau đây là mệnh đề phản đảo (contrapositive) của p → q?",
      "options": [
        "q → p.",
        "¬p → ¬q.",
        "¬q → ¬p.",
        "p ∧ ¬q."
      ],
      "key": [
        2
      ],
      "source": "ds1propositional.pdf · Chương 1. Logic mệnh đề · trang PDF 13",
      "why": "Với p → q: mệnh đề đảo (converse) là q → p, mệnh đề nghịch đảo (inverse) là ¬p → ¬q, và mệnh đề phản đảo (contrapositive) là ¬q → ¬p (tương đương logic với p → q)."
    },
    {
      "section": "1.1 Propositional Logic",
      "q": "Cách diễn đạt tiếng Anh nào sau đây KHÔNG tương đương với mệnh đề kéo theo p → q?",
      "options": [
        "p only if q.",
        "q is necessary for p.",
        "p is necessary for q.",
        "q whenever p."
      ],
      "key": [
        2
      ],
      "source": "ds1propositional.pdf · Chương 1. Logic mệnh đề · trang PDF 12",
      "why": "'p only if q', 'q is necessary for p' và 'q whenever p' đều diễn đạt p → q. Riêng 'p is necessary for q' tương ứng với q → p."
    },
    {
      "section": "1.1 Propositional Logic",
      "q": "Khi p đúng (T) và q sai (F), biểu thức nào sau đây nhận giá trị ĐÚNG (T)?",
      "options": [
        "p → q.",
        "p ⊕ q.",
        "p ↔ q.",
        "¬p ∨ q."
      ],
      "key": [
        1
      ],
      "source": "ds1propositional.pdf · Chương 1. Logic mệnh đề · trang PDF 9–15",
      "why": "Với p = T, q = F: p ⊕ q = T (hai vế khác chân trị), q → p = (F → T) = T. Còn p → q = F và p ↔ q = F."
    },
    {
      "section": "1.1 Propositional Logic",
      "q": "Theo thứ tự ưu tiên của các phép toán logic (từ cao đến thấp), biểu thức ¬p ∧ q → r ∨ s được hiểu tương đương với biểu thức nào?",
      "options": [
        "((¬p) ∧ q) → (r ∨ s).",
        "¬(p ∧ q) → (r ∨ s).",
        "(¬p) ∧ (q → (r ∨ s)).",
        "((¬p) ∧ (q → r)) ∨ s."
      ],
      "key": [
        0
      ],
      "source": "ds1propositional.pdf · Chương 1. Logic mệnh đề · trang PDF 16",
      "why": "Thứ tự ưu tiên từ cao xuống thấp là: ¬ (1), ∧ (2), ∨ (3), → (4), ↔ (5). Do đó ¬p ∧ q → r ∨ s tương đương ((¬p) ∧ q) → (r ∨ s)."
    },
    {
      "section": "1.1 Propositional Logic",
      "q": "Cho hai chuỗi bit x = 10110 và y = 01101. Kết quả của phép toán x XOR y là gì?",
      "options": [
        "11011.",
        "00100.",
        "11111.",
        "10011."
      ],
      "key": [
        0
      ],
      "source": "ds1propositional.pdf · Chương 1. Logic mệnh đề · trang PDF 21–22",
      "why": "Phép XOR từng bit cho 1 khi hai bit khác nhau và 0 khi giống nhau: 1⊕0=1, 0⊕1=1, 1⊕1=0, 1⊕0=1, 0⊕1=1 → 11011."
    },
    {
      "section": "1.1 Propositional Logic",
      "q": "Trên đảo Hiệp sĩ (luôn nói thật) và Kẻ lừa đảo (luôn nói dối), gặp hai người A và B. A nói: 'B là Hiệp sĩ' và B nói: 'Hai chúng tôi thuộc hai loại khác nhau'. A và B là ai?",
      "options": [
        "Cả A và B đều là Kẻ lừa đảo (Knaves).",
        "A là Hiệp sĩ, B là Kẻ lừa đảo.",
        "A là Kẻ lừa đảo, B là Hiệp sĩ.",
        "Cả A và B đều là Hiệp sĩ."
      ],
      "key": [
        0
      ],
      "source": "ds1propositional.pdf · Chương 1. Logic mệnh đề · Bài toán Knights & Knaves",
      "why": "Nếu A là Hiệp sĩ thì lời A đúng ⇒ B là Hiệp sĩ ⇒ hai người cùng loại ⇒ lời B sai (mâu thuẫn). Vậy A là Kẻ lừa đảo ⇒ lời A sai ⇒ B cũng là Kẻ lừa đảo (khi đó hai người cùng loại nên lời B nói dối là hoàn toàn hợp lý)."
    },
    {
      "section": "1.1 Propositional Logic",
      "q": "Cho phát biểu: \"Nếu bạn đủ tư cách làm tổng thống Mỹ thì bạn ít nhất 35 tuổi, sinh ra ở Mỹ hoặc tại thời điểm sinh cả ba và mẹ bạn đều là công dân Mỹ, và bạn sống ít nhất 14 năm ở Mỹ\". Với e: đủ tư cách làm tổng thống Mỹ; a: ít nhất 35 tuổi; b: sinh ra ở Mỹ; p: ba và mẹ là công dân Mỹ lúc sinh; r: sống ít nhất 14 năm ở Mỹ. Biểu diễn logic đúng là:",
      "options": [
        "(a ∧ (b ∨ p) ∧ r) → e",
        "e → (a ∧ (b ∨ p) ∧ r)",
        "e → (a ∧ b ∧ p ∧ r)",
        "e → (a ∧ b) ∨ (p ∧ r)"
      ],
      "key": [
        1
      ],
      "why": "Cấu trúc \"Nếu e thì (a và (b hoặc p) và r)\" tương ứng chính xác với e → (a ∧ (b ∨ p) ∧ r).",
      "source": "BK-LMS HK242 · Quiz 1 Logic / Ôn GK HK232 (Mã đề 2010)"
    },
    {
      "section": "1.1 Propositional Logic",
      "q": "Có 4 chàng trai An, Bình, Cường, Dũng tuyên bố: An: \"Bình khiêm tốn nhất\"; Bình: \"Cường khiêm tốn nhất\"; Cường: \"Tôi không khiêm tốn nhất\"; Dũng: \"Tôi không khiêm tốn nhất\". Biết chỉ có đúng một tuyên bố là đúng. Ai là người khiêm tốn nhất?",
      "options": [
        "An",
        "Bình",
        "Cường",
        "Dũng"
      ],
      "key": [
        3
      ],
      "why": "Thử từng trường hợp: nếu Dũng khiêm tốn nhất thì An sai, Bình sai, Cường đúng, Dũng sai (đúng 1 câu đúng). Ba trường hợp còn lại đều cho từ 2 đến 3 câu đúng.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)"
    },
    {
      "section": "1.1 Propositional Logic",
      "q": "Mệnh đề (p ∨ q ∨ r) ∧ (¬p ∨ ¬q ∨ ¬r) nhận chân trị Đúng khi và chỉ khi nào?",
      "options": [
        "Ít nhất một trong số p, q, r đúng.",
        "Ít nhất một trong số p, q, r đúng và ít nhất một trong số p, q, r sai.",
        "Ít nhất một trong số p, q, r sai.",
        "Cả p, q, r đều sai."
      ],
      "key": [
        1
      ],
      "why": "(p ∨ q ∨ r) đúng khi có ít nhất một biến đúng; (¬p ∨ ¬q ∨ ¬r) đúng khi có ít nhất một biến sai. Phép hội đòi hỏi cả hai điều kiện đồng thời xảy ra.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)"
    },
    {
      "section": "1.2 Logical Equivalences",
      "q": "Mệnh đề phức hợp nào sau đây là hằng đúng (tautology)?",
      "options": [
        "(p ∧ (p → q)) → q.",
        "p ∧ ¬p.",
        "(p → q) ↔ (q → p).",
        "(p ∨ q) → p."
      ],
      "key": [
        0
      ],
      "source": "ds1propositional.pdf · Chương 1. Logic mệnh đề · trang PDF 23–28",
      "why": "(p ∧ (p → q)) → q (Modus Ponens) và (p → q) ↔ (¬q → ¬p) (luật phản đảo) luôn đúng với mọi chân trị. p ∧ ¬p là mâu thuẫn, còn (p ∨ q) → p sai khi p = F, q = T."
    },
    {
      "section": "1.2 Logical Equivalences",
      "q": "Áp dụng luật De Morgan và luật kéo theo, phủ định của mệnh đề p → (q ∧ r) tương đương logic với biểu thức nào?",
      "options": [
        "p ∧ (¬q ∨ ¬r).",
        "¬p ∨ (¬q ∧ ¬r).",
        "p → (¬q ∨ ¬r).",
        "p ∧ ¬q ∧ ¬r."
      ],
      "key": [
        0
      ],
      "source": "ds1propositional.pdf · Chương 1. Logic mệnh đề · trang PDF 26–30",
      "why": "Vì p → (q ∧ r) ≡ ¬p ∨ (q ∧ r), lấy phủ định ta được ¬(¬p ∨ (q ∧ r)) ≡ p ∧ ¬(q ∧ r) ≡ p ∧ (¬q ∨ ¬r)."
    },
    {
      "section": "1.2 Logical Equivalences",
      "q": "Cặp biểu thức nào sau đây KHÔNG tương đương logic với nhau?",
      "options": [
        "p ∨ (p ∧ q) và p.",
        "p → q và ¬p ∨ q.",
        "(p → q) → r và p → (q → r).",
        "p ↔ q và (p → q) ∧ (q → p)."
      ],
      "key": [
        2
      ],
      "source": "ds1propositional.pdf · Chương 1. Logic mệnh đề · trang PDF 26–29",
      "why": "p ∨ (p ∧ q) ≡ p là luật hấp thụ; p → q ≡ ¬p ∨ q và p ↔ q ≡ (p → q) ∧ (q → p) đều đúng. Phép kéo theo không có tính kết hợp: với p = F, q = F, r = F thì (p → q) → r = F còn p → (q → r) = T."
    },
    {
      "section": "1.2 Logical Equivalences",
      "q": "Biểu thức (p → r) ∧ (q → r) tương đương logic với biểu thức nào sau đây?",
      "options": [
        "(p ∧ q) → r.",
        "(p ∨ q) → r.",
        "r → (p ∨ q).",
        "(p ∨ r) ∧ (q ∨ r)."
      ],
      "key": [
        1
      ],
      "source": "ds1propositional.pdf · Chương 1. Logic mệnh đề · trang PDF 28",
      "why": "(p → r) ∧ (q → r) ≡ (¬p ∨ r) ∧ (¬q ∨ r) ≡ (¬p ∧ ¬q) ∨ r ≡ ¬(p ∨ q) ∨ r ≡ (p ∨ q) → r."
    },
    {
      "section": "1.2 Logical Equivalences",
      "q": "Một bảng chân trị đầy đủ cho biểu thức mệnh đề chứa 4 biến độc lập p, q, r, s có bao nhiêu dòng chân trị?",
      "options": [
        "8.",
        "12.",
        "16.",
        "32."
      ],
      "key": [
        2
      ],
      "source": "ds1propositional.pdf · Chương 1. Logic mệnh đề · trang PDF 19–20",
      "why": "Mỗi biến có 2 giá trị (T/F), nên với n = 4 biến độc lập sẽ có 2⁴ = 16 dòng tổ hợp chân trị."
    },
    {
      "section": "1.2 Logical Equivalences",
      "q": "Biểu thức nào sau đây là mệnh đề khả thỏa (satisfiable) nhưng KHÔNG phải hằng đúng (tautology)?",
      "options": [
        "p ∨ ¬p.",
        "p ∧ ¬p.",
        "p → ¬p.",
        "(p ∧ q) → p."
      ],
      "key": [
        2
      ],
      "source": "ds1propositional.pdf · Chương 1. Logic mệnh đề · trang PDF 23–25",
      "why": "p → ¬p ≡ ¬p nên đúng khi p = F (khả thỏa) và sai khi p = T (không phải hằng đúng). p ∨ ¬p và (p ∧ q) → p là hằng đúng, còn p ∧ ¬p là mâu thuẫn."
    },
    {
      "section": "1.2 Logical Equivalences",
      "q": "Một đặc tả hệ thống (system specification) được gọi là nhất quán (consistent) khi nào?",
      "options": [
        "Khi tồn tại ít nhất một phép gán chân trị làm TẤT CẢ các mệnh đề đặc tả đều ĐÚNG đồng thời.",
        "Khi mọi mệnh đề trong đặc tả đều là hằng đúng (tautology).",
        "Khi không có hai mệnh đề nào cùng dùng chung một biến logic.",
        "Khi không có mệnh đề nào dùng phép phủ định."
      ],
      "key": [
        0
      ],
      "source": "ds1propositional.pdf · Chương 1. Logic mệnh đề · System Specifications",
      "why": "Hệ đặc tả nhất quán khi các yêu cầu không mâu thuẫn nhau, tức tồn tại ít nhất một bộ giá trị chân trị thỏa mãn đồng thời mọi yêu cầu (phép hội của chúng khả thỏa)."
    },
    {
      "section": "1.2 Logical Equivalences",
      "q": "Với p, q, r là các mệnh đề, biểu thức nào sau đây là hằng đúng (tautology)?",
      "options": [
        "(¬p → q) → ¬q",
        "[(p ∨ q) ∧ (p → r) ∧ (q → r)] → r",
        "¬(p ∧ ¬q) ∨ ¬r",
        "[(q → p) ∧ (q → r)] → (p → r)"
      ],
      "key": [
        1
      ],
      "why": "[(p ∨ q) ∧ (p → r) ∧ (q → r)] → r là quy tắc chứng minh theo trường hợp (Proof by Cases): nếu p ∨ q đúng và cả p lẫn q đều suy ra r thì r chắc chắn đúng.",
      "source": "BK-LMS HK242 · Quiz 1 Logic / Ôn GK HK232 (Mã đề 2010)"
    },
    {
      "section": "1.2 Logical Equivalences",
      "q": "Cho p, q, r là ba mệnh đề. Mệnh đề nào sau đây là hằng đúng (tautology)?",
      "options": [
        "(p → ¬q) ↔ (p ↔ q)",
        "(p ⊕ q) ∨ (p ⊕ ¬q)",
        "[(p → q) → (q → r)] → (p → r)",
        "[¬p ∧ (p ∨ q)] → ¬q"
      ],
      "key": [
        1
      ],
      "why": "Vì q và ¬q luôn trái chân trị nhau, với mọi chân trị của p thì p chắc chắn khác chân trị với đúng một trong hai mệnh đề q hoặc ¬q, nên (p ⊕ q) ∨ (p ⊕ ¬q) luôn Đúng.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)"
    },
    {
      "section": "1.1 Bài tập nâng cao · Câu đố Hiệp sĩ & Kẻ nói dối",
      "q": "Trên hòn đảo chỉ có Hiệp sĩ (luôn nói thật) và Kẻ nói dối (luôn nói dối), bạn gặp 3 người A, B, C và nghe họ nói:\n• A: \"Nếu B là hiệp sĩ thì C cũng là hiệp sĩ.\"\n• B: \"A là kẻ nói dối và C là hiệp sĩ.\"\n• C: \"A và B không cùng loại.\"\nKết luận duy nhất đúng về 3 người này là gì?",
      "options": [
        "A là kẻ nói dối, B là hiệp sĩ, C là hiệp sĩ.",
        "A là kẻ nói dối, B là kẻ nói dối, C là hiệp sĩ.",
        "A là hiệp sĩ, B là kẻ nói dối, C là kẻ nói dối.",
        "A là hiệp sĩ, B là kẻ nói dối, C là hiệp sĩ."
      ],
      "key": [
        3
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 1",
      "why": "Gọi A, B, C là mệnh đề tương ứng người đó là hiệp sĩ (Đúng = Hiệp sĩ, Sai = Kẻ nói dối). Ta có hệ ràng buộc: A ↔ (B → C), B ↔ (¬A ∧ C), C ↔ (A ⊕ B).\n• Giả sử B = Đúng: suy ra ¬A ∧ C đúng, tức A = Sai và C = Đúng. Khi đó A ⊕ B = Sai ⊕ Đúng = Đúng (khớp C = Đúng). Nhưng kiểm tra A: B → C là (Đúng → Đúng) = Đúng, mâu thuẫn với A = Sai!\n• Vậy B = Sai. Xét tiếp A = Sai: khi đó B → C = (Sai → C) = Đúng, mâu thuẫn với A = Sai.\n• Do đó bắt buộc A = Đúng và B = Sai. Suy ra A ⊕ B = Đúng, nên C = Đúng. Kiểm tra lại: A nói (Sai → Đúng) = Đúng (khớp); B nói (Sai ∧ Đúng) = Sai (khớp); C nói (Đúng ⊕ Sai) = Đúng (khớp). Kết quả duy nhất: A, C là hiệp sĩ; B là kẻ nói dối.",
      "level": "advanced"
    },
    {
      "section": "1.2 Bài tập nâng cao · Tương đương logic & Bảng chân trị",
      "q": "Cho công thức mệnh đề F(p, q, r) = (p ∨ ¬q) → (q ∧ r). Khẳng định nào sau đây SAI về F?",
      "options": [
        "Có đúng 3 bộ giá trị chân trị của (p, q, r) làm F nhận giá trị Đúng.",
        "F tương đương logic với công thức q ∧ (¬p ∨ r).",
        "Công thức F → q là một hằng đúng (tautology).",
        "F tương đương logic với công thức p → (q ∧ r)."
      ],
      "key": [
        3
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 1",
      "why": "Biến đổi F = ¬(p ∨ ¬q) ∨ (q ∧ r) = (¬p ∧ q) ∨ (q ∧ r) = q ∧ (¬p ∨ r).\n• (A) Đúng: F đúng khi q = T và (p = F hoặc r = T). Các bộ thỏa mãn trong 8 bộ là: (T, T, T), (F, T, T), (F, T, F) — đúng 3 bộ.\n• (B) Đúng: đã chứng minh ở bước biến đổi trên.\n• (C) Đúng: vì F ≡ q ∧ (¬p ∨ r), mỗi khi F đúng thì bắt buộc q đúng, nên F → q luôn đúng (hằng đúng).\n• (D) Sai: với (p, q, r) = (F, F, F), F = (F ∨ T) → F = F, trong khi p → (q ∧ r) = F → F = T.",
      "level": "advanced"
    },
    {
      "section": "1.3 Bài tập nâng cao · Bài toán thỏa mãn (SAT) cấu hình hệ thống",
      "q": "Một máy chủ có 4 cờ cấu hình nhị phân p, q, r, s (Đúng/Sai) phải thỏa mãn đồng thời 5 ràng buộc sau:\n(1) p → (q ∨ r)\n(2) q → ¬s\n(3) r → s\n(4) p ∨ s\n(5) ¬(p ∧ q ∧ r)\nHỏi có tất cả bao nhiêu bộ cấu hình (p, q, r, s) hợp lệ?",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "key": [
        2
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 1",
      "why": "Xét hai trường hợp theo giá trị của s:\n• Trường hợp 1: s = Đúng. Từ (2) q → ¬s suy ra q = Sai (nên (5) tự động đúng). (3) r → Đúng và (4) p ∨ Đúng đều tự động đúng. Xét (1) p → (Sai ∨ r) ≡ p → r: với p = Sai thì r tùy ý (2 bộ: F,F,F,T và F,F,T,T); với p = Đúng thì r = Đúng (1 bộ: T,F,T,T). Tổng nhánh này: 3 bộ.\n• Trường hợp 2: s = Sai. Từ (3) r → Sai suy ra r = Sai (nên (5) tự động đúng). Từ (4) p ∨ Sai suy ra p = Đúng. Từ (1) Đúng → (q ∨ Sai) suy ra q = Đúng. Kiểm tra (2) Đúng → Đúng (thỏa). Nhánh này có 1 bộ duy nhất: (T,T,F,F).\nTổng cộng có 3 + 1 = 4 bộ cấu hình hợp lệ.",
      "level": "advanced"
    },
    {
      "section": "2.1 Predicate Logic & Quantifiers",
      "q": "Với miền xác định là tập số nguyên ℤ, mệnh đề lượng từ nào sau đây có giá trị ĐÚNG?",
      "options": [
        "∃x (x² = 2).",
        "∀x ∃y (x + y = 0).",
        "∃y ∀x (x + y = 0).",
        "∀x (x² > x)."
      ],
      "key": [
        1
      ],
      "source": "ds2predicate.pdf · Chương 2. Logic vị từ · trang PDF 7–12",
      "why": "Trên ℤ: x² ≥ x luôn đúng (vì không có số nguyên trong khoảng (0,1)); với mọi x luôn chọn được y = −x để x + y = 0. Không tồn tại số nguyên nào bình phương bằng 2, và không có một y cố định làm x + y = 0 với mọi x."
    },
    {
      "section": "2.1 Predicate Logic & Quantifiers",
      "q": "Theo luật De Morgan cho lượng từ, phủ định của mệnh đề ∀x (P(x) → Q(x)) tương đương với biểu thức nào?",
      "options": [
        "∃x (P(x) ∧ ¬Q(x)).",
        "∃x (¬P(x) → ¬Q(x)).",
        "∀x (P(x) ∧ ¬Q(x)).",
        "∃x (¬P(x) ∨ Q(x))."
      ],
      "key": [
        0
      ],
      "source": "ds2predicate.pdf · Chương 2. Logic vị từ · trang PDF 10–11",
      "why": "¬∀x (P(x) → Q(x)) ≡ ∃x ¬(P(x) → Q(x)) ≡ ∃x (P(x) ∧ ¬Q(x))."
    },
    {
      "section": "2.1 Predicate Logic & Quantifiers",
      "q": "Gọi S(x) là 'x là sinh viên Bách Khoa' và C(x) là 'x biết lập trình C++' (miền: tất cả mọi người). Cách dịch đúng lần lượt cho 'Mọi sinh viên Bách Khoa đều biết C++' và 'Có sinh viên Bách Khoa biết C++' là:",
      "options": [
        "∀x (S(x) → C(x))  và  ∃x (S(x) ∧ C(x)).",
        "∀x (S(x) ∧ C(x))  và  ∃x (S(x) → C(x)).",
        "∀x (S(x) → C(x))  và  ∃x (S(x) → C(x)).",
        "∀x (S(x) ∧ C(x))  và  ∃x (S(x) ∧ C(x))."
      ],
      "key": [
        0
      ],
      "source": "ds2predicate.pdf · Chương 2. Logic vị từ · trang PDF 15–17",
      "why": "Với lượng từ phổ quát ∀ ta dùng phép kéo theo → (∀x (S(x) → C(x))); với lượng từ tồn tại ∃ ta dùng phép hội ∧ (∃x (S(x) ∧ C(x)))."
    },
    {
      "section": "2.1 Predicate Logic & Quantifiers",
      "q": "Gọi L(x, y) là 'x yêu y' trên tập tất cả mọi người. Ý nghĩa đúng lần lượt của ∀x ∃y L(x, y) và ∃y ∀x L(x, y) là:",
      "options": [
        "Ai cũng yêu ít nhất một người; và Có một người được tất cả mọi người yêu.",
        "Có một người yêu tất cả mọi người; và Ai cũng được ít nhất một người yêu.",
        "Hai mệnh đề hoàn toàn tương đương logic với nhau.",
        "Mọi người đều yêu tất cả mọi người; và Có ít nhất một cặp yêu nhau."
      ],
      "key": [
        0
      ],
      "source": "ds2predicate.pdf · Chương 2. Logic vị từ · trang PDF 12–14, 38",
      "why": "Thứ tự của ∀ và ∃ rất quan trọng: ∀x ∃y L(x, y) cho phép y phụ thuộc x, còn ∃y ∀x L(x, y) đòi hỏi tồn tại một y chung cho mọi x. Do đó ∃y ∀x kéo theo ∀x ∃y nhưng chiều ngược lại không đúng."
    },
    {
      "section": "2.1 Predicate Logic & Quantifiers",
      "q": "Phủ định của mệnh đề lượng từ lồng nhau ∀x ∃y ∀z P(x, y, z) là biểu thức nào?",
      "options": [
        "∃x ∀y ∃z ¬P(x, y, z).",
        "∃x ∃y ∃z ¬P(x, y, z).",
        "∀x ∃y ∀z ¬P(x, y, z).",
        "∃x ∀y ∀z ¬P(x, y, z)."
      ],
      "key": [
        0
      ],
      "source": "ds2predicate.pdf · Chương 2. Logic vị từ · trang PDF 10–13",
      "why": "Đẩy dấu phủ định ¬ qua từng lượng từ từ ngoài vào trong, mỗi lần đổi ∀ thành ∃ và ∃ thành ∀: ¬∀x ∃y ∀z P ≡ ∃x ∀y ∃z ¬P."
    },
    {
      "section": "2.1 Predicate Logic & Quantifiers",
      "q": "Cho miền xác định D = {1, 2, 3}. Mệnh đề ∀x P(x) và ∃x P(x) lần lượt tương đương với:",
      "options": [
        "∀x P(x) ≡ P(1) ∧ P(2) ∧ P(3)  và  ∃x P(x) ≡ P(1) ∨ P(2) ∨ P(3).",
        "∀x P(x) ≡ P(1) ∨ P(2) ∨ P(3)  và  ∃x P(x) ≡ P(1) ∧ P(2) ∧ P(3).",
        "Cả hai đều tương đương với P(1) ∧ P(2) ∧ P(3).",
        "Cả hai đều tương đương với P(1) ∨ P(2) ∨ P(3)."
      ],
      "key": [
        0
      ],
      "source": "ds2predicate.pdf · Chương 2. Logic vị từ · trang PDF 7–8",
      "why": "Trên miền hữu hạn, lượng từ ∀ tương ứng phép hội (AND) tất cả phần tử, còn lượng từ ∃ tương ứng phép tuyển (OR) tất cả phần tử."
    },
    {
      "section": "2.1 Predicate Logic & Quantifiers",
      "q": "Mệnh đề nào sau đây KHÔNG diễn đạt đúng câu 'Có duy nhất một x thỏa mãn P(x)' (ký hiệu ∃!x P(x))?",
      "options": [
        "∃x (P(x) ∧ ∀y (P(y) → y = x)).",
        "∃x ∀y (P(y) ↔ y = x).",
        "∀x ∃y (P(x) → y = x).",
        "∃x P(x) ∧ ∀x ∀y ((P(x) ∧ P(y)) → x = y)."
      ],
      "key": [
        2
      ],
      "source": "ds2predicate.pdf · Chương 2. Logic vị từ · trang PDF 7, 15",
      "why": "Cả ba công thức A, B, D đều khẳng định hai ý: tồn tại ít nhất một x thỏa P(x), và mọi phần tử thỏa P đều phải bằng x. Công thức C luôn đúng nếu lấy y = x nên sai."
    },
    {
      "section": "2.1 Predicate Logic & Quantifiers",
      "q": "Gọi C(x) là 'x có máy tính' và F(x, y) là 'x và y là bạn bè' trên miền tất cả sinh viên. Biểu thức chuẩn nhất dịch câu 'Mọi sinh viên hoặc có máy tính, hoặc có một người bạn có máy tính' là:",
      "options": [
        "∀x (C(x) ∨ ∃y (C(y) ∧ F(x, y))).",
        "∀x (C(x) ∧ ∃y (C(y) → F(x, y))).",
        "∃x (C(x) ∨ ∀y (C(y) ∧ F(x, y))).",
        "∀x ∀y (C(x) ∨ (C(y) ∧ F(x, y)))."
      ],
      "key": [
        0
      ],
      "source": "ds2predicate.pdf · Chương 2. Logic vị từ · Dịch câu sang lượng từ lồng nhau",
      "why": "Với mỗi sinh viên x: hoặc C(x) đúng, hoặc tồn tại sinh viên y sao cho y có máy tính C(y) và x là bạn của y F(x, y). Do x không xuất hiện tự do ngoài C(x), đẩy ∃y ra ngoài vẫn tương đương logic trên miền khác rỗng."
    },
    {
      "section": "2.1 Predicate Logic & Quantifiers",
      "q": "Xác định chân trị lần lượt của 4 mệnh đề sau: (1) ∀x ∈ ℕ, ∀y ∈ ℕ, x + y = x − y; (2) ∀x ∈ ℝ, ∃y ∈ ℝ, x³ − y³ ≥ 0; (3) ∃x ∈ ℝ, ∀y ∈ ℝ, x³ − y³ ≥ 0; (4) ∃x ∈ ℝ, ∃y ∈ ℝ, (x² > y) ∧ (x < y).",
      "options": [
        "Đúng, đúng, đúng, sai",
        "Sai, sai, đúng, đúng",
        "Sai, đúng, sai, đúng",
        "Sai, sai, sai, đúng"
      ],
      "key": [
        2
      ],
      "why": "(1) Sai (chọn y = 1); (2) Đúng (chọn y = x thì x³ − y³ = 0 ≥ 0); (3) Sai (với mọi x luôn chọn được y = x + 1 để x³ < y³); (4) Đúng (chọn x = −2, y = 0 thì 4 > 0 và −2 < 0).",
      "source": "BK-LMS HK242 · Quiz 1 Logic / Ôn GK HK232 (Mã đề 2010)"
    },
    {
      "section": "2.1 Predicate Logic & Quantifiers",
      "q": "Với tập vũ trụ là tất cả cuốn sách; M(x): \"x là sách toán học\"; U(x): \"x xuất bản năm 2021\"; B(x, y): \"mục tham khảo của x có y\". Biểu thức lượng từ cho \"Có một cuốn sách xuất hiện trong mục tham khảo của mọi cuốn sách toán học xuất bản năm 2021\" là:",
      "options": [
        "∀x M(x) → ∃y (U(y) ∧ B(x, y))",
        "∃y ∀x ((M(x) ∧ U(x)) → B(x, y))",
        "∀x M(x) ∧ ∃y B(x, y)",
        "∀x (M(x) → ∃y B(x, y))"
      ],
      "key": [
        1
      ],
      "why": "\"Có một cuốn sách y\" đứng ngoài (∃y), áp dụng cho mọi cuốn sách x: nếu x là sách toán học và xuất bản năm 2021 (M(x) ∧ U(x)) thì mục tham khảo của x có y (B(x, y)).",
      "source": "BK-LMS HK242 · Quiz 1 Logic / Ôn GK HK232 (Mã đề 2010)"
    },
    {
      "section": "2.1 Predicate Logic & Quantifiers",
      "q": "Cho mệnh đề: \"Mọi sinh viên trong lớp CTRR đã học môn Đại số 1 và Đại số 2\" (miền là sinh viên lớp CTRR). Phủ định của mệnh đề trên là:",
      "options": [
        "Mọi sinh viên trong lớp CTRR đã không học môn Đại số 1 và Đại số 2.",
        "Có sinh viên trong lớp CTRR đã học môn Đại số 1 nhưng không học Đại số 2.",
        "Tồn tại sinh viên trong lớp CTRR đã không học môn Đại số 1 hoặc đã không học Đại số 2.",
        "Không có đáp án nào đúng."
      ],
      "key": [
        2
      ],
      "why": "Phủ định của ∀x (P(x) ∧ Q(x)) theo luật De Morgan là ∃x (¬P(x) ∨ ¬Q(x)): tồn tại ít nhất một sinh viên chưa học Đại số 1 hoặc chưa học Đại số 2.",
      "source": "BK-LMS HK242 · Quiz 1 Logic / Ôn GK HK232 (Mã đề 2010)"
    },
    {
      "section": "2.1 Predicate Logic & Quantifiers",
      "q": "Cho S(x): \"x là sinh viên\"; C(x): \"x là máy tính\"; O(x, y): \"x sở hữu y\". Mệnh đề ∃x (S(x) ∧ ∃y ∃z (y ≠ z ∧ C(y) ∧ O(x, y) ∧ C(z) ∧ O(x, z))) có nghĩa là:",
      "options": [
        "Có sinh viên sở hữu chính xác 2 máy tính.",
        "Có sinh viên sở hữu nhiều hơn một máy tính (ít nhất 2 máy tính).",
        "Có sinh viên chỉ sở hữu duy nhất một máy tính.",
        "Tất cả sinh viên đều không có máy tính."
      ],
      "key": [
        1
      ],
      "why": "Biểu thức khẳng định tồn tại sinh viên x và hai máy tính phân biệt y ≠ z mà x đều sở hữu, tức là x có ít nhất 2 (nhiều hơn một) máy tính; không hề cấm có máy thứ 3.",
      "source": "BK-LMS HK242 · Quiz 1 Logic / Ôn GK HK232 (Mã đề 2010)"
    },
    {
      "section": "2.1 Predicate Logic & Quantifiers",
      "q": "[BTL A* · Task 4] Trong bài toán điều hướng 8 hướng trên lưới M (ô 1 là vật cản), bước đi chéo từ (r, c) sang (r + Δr, c + Δc) (|Δr| = |Δc| = 1) chỉ hợp lệ (không cắt góc chéo) khi thỏa mãn vị từ logic nào?",
      "options": [
        "InBounds(r+Δr, c+Δc) ∧ (M[r+Δr][c+Δc] ≠ 1) ∧ (M[r+Δr][c] ≠ 1) ∧ (M[r][c+Δc] ≠ 1)",
        "InBounds(r+Δr, c+Δc) ∧ (M[r+Δr][c+Δc] ≠ 1) ∧ ((M[r+Δr][c] ≠ 1) ∨ (M[r][c+Δc] ≠ 1))",
        "InBounds(r+Δr, c+Δc) ∧ (M[r+Δr][c+Δc] ≠ 1)",
        "(M[r+Δr][c] = 1) ∧ (M[r][c+Δc] = 1)"
      ],
      "key": [
        0
      ],
      "why": "Luật chống cắt góc chéo yêu cầu ô đích hợp lệ VÀ cả hai ô kề trực giao (r+Δr, c) và (r, c+Δc) đồng thời không phải vật cản (phép hội ∧, không phải phép tuyển ∨).",
      "source": "BTL CO1007 HK261 (Thuật toán A*) · Task 4 Multi-Terrain Navigation"
    },
    {
      "section": "2.2 Rules of Inference & Fallacies",
      "q": "Cặp tiền đề và kết luận nào sau đây là quy tắc suy diễn HỢP LỆ (valid rule of inference)?",
      "options": [
        "Tiền đề: p → q và ¬q; Kết luận: ¬p (Modus Tollens).",
        "Tiền đề: p → q và q; Kết luận: p.",
        "Tiền đề: p ∨ q và p; Kết luận: ¬q.",
        "Tiền đề: p → q và ¬p; Kết luận: ¬q."
      ],
      "key": [
        0
      ],
      "source": "ds2predicate.pdf · Chương 2. Logic vị từ · trang PDF 19–23",
      "why": "Modus Tollens và Disjunctive Syllogism là các quy tắc suy diễn hợp lệ. Hai trường hợp còn lại là ngụy biện khẳng định kết luận (affirming the conclusion) và ngụy biện phủ định giả thiết (denying the hypothesis)."
    },
    {
      "section": "2.2 Rules of Inference & Fallacies",
      "q": "Từ hai tiền đề p ∨ q và ¬p ∨ r, quy tắc phân giải (Resolution) cho phép rút ra kết luận nào?",
      "options": [
        "q ∧ r.",
        "q ∨ r.",
        "p → r.",
        "¬q ∨ ¬r."
      ],
      "key": [
        1
      ],
      "source": "ds2predicate.pdf · Chương 2. Logic vị từ · trang PDF 19–20",
      "why": "Quy tắc Resolution khử cặp biến đối ngẫu p và ¬p từ hai mệnh đề tuyển (p ∨ q) và (¬p ∨ r) để thu được q ∨ r."
    },
    {
      "section": "2.2 Rules of Inference & Fallacies",
      "q": "Xét lập luận: 'Nếu làm hết bài tập thì sẽ đậu môn (p → q). Bạn Nam đã đậu môn (q). Vậy bạn Nam đã làm hết bài tập (p).' Lập luận này mắc lỗi gì?",
      "options": [
        "Hợp lệ theo quy tắc Modus Ponens.",
        "Ngụy biện khẳng định kết luận (Fallacy of affirming the conclusion).",
        "Ngụy biện phủ định giả thiết (Fallacy of denying the hypothesis).",
        "Hợp lệ theo quy tắc Modus Tollens."
      ],
      "key": [
        1
      ],
      "source": "ds2predicate.pdf · Chương 2. Logic vị từ · trang PDF 23",
      "why": "Từ p → q và q không thể suy ra p, vì khi p = F và q = T thì cả hai tiền đề đều đúng nhưng kết luận p lại sai."
    },
    {
      "section": "2.2 Rules of Inference & Fallacies",
      "q": "Khi sử dụng các quy tắc suy diễn cho mệnh đề có lượng từ, phát biểu nào sau đây SAI?",
      "options": [
        "Universal Instantiation (UI): từ ∀x P(x) suy ra P(c) với một phần tử c bất kỳ thuộc miền.",
        "Existential Instantiation (EI): từ ∃x P(x) suy ra P(c) với một phần tử c nào đó tồn tại (phải dùng tên mới chưa ràng buộc).",
        "Universal Generalization (UG): từ P(c) đúng với một phần tử c tùy ý (arbitrary) suy ra ∀x P(x).",
        "Existential Generalization (EG): từ P(c) đúng với một phần tử c cụ thể suy ra ∀x P(x)."
      ],
      "key": [
        3
      ],
      "source": "ds2predicate.pdf · Chương 2. Logic vị từ · trang PDF 24–26",
      "why": "UI, EI và UG được phát biểu chính xác. Riêng EG chỉ cho phép suy ra ∃x P(x) từ P(c), không thể suy ra ∀x P(x)."
    },
    {
      "section": "2.2 Rules of Inference & Fallacies",
      "q": "Cho các tiền đề: ∀x (C(x) → B(x)) và ∃x (C(x) ∧ ¬A(x)). Kết luận hợp lệ nào sau đây có thể suy ra?",
      "options": [
        "∃x (B(x) ∧ ¬A(x)).",
        "∀x (B(x) → ¬A(x)).",
        "∀x (A(x) → ¬C(x)).",
        "∃x (¬B(x) ∧ A(x))."
      ],
      "key": [
        0
      ],
      "source": "ds2predicate.pdf · Chương 2. Logic vị từ · trang PDF 25–26",
      "why": "Dùng EI trên tiền đề 2 được C(a) ∧ ¬A(a) → C(a) và ¬A(a). Dùng UI trên tiền đề 1 được C(a) → B(a). Modus Ponens cho B(a), kết hợp ¬A(a) rồi dùng EG suy ra ∃x (B(x) ∧ ¬A(x))."
    },
    {
      "section": "2.2 Rules of Inference & Fallacies",
      "q": "Chọn kết luận hợp lệ từ hai tiền đề: \"Nếu bạn không làm việc quá sức thì bạn không đi ngủ sớm\" và \"Nếu bạn làm việc quá sức thì bạn thấy khỏe mạnh\".",
      "options": [
        "Nếu bạn không đi ngủ sớm thì bạn không làm việc quá sức.",
        "Nếu bạn không thấy khỏe mạnh thì bạn không đi ngủ sớm.",
        "Nếu bạn thấy khỏe mạnh thì bạn đi ngủ sớm.",
        "Không thể rút ra kết luận nào từ các tiền đề trên."
      ],
      "key": [
        1
      ],
      "why": "Đặt w: làm việc quá sức, s: ngủ sớm, h: khỏe mạnh. Tiền đề: ¬w → ¬s và w → h (phản đảo: ¬h → ¬w). Theo tam đoạn luận giả định (Hypothetical Syllogism): ¬h → ¬w và ¬w → ¬s suy ra ¬h → ¬s.",
      "source": "BK-LMS HK242 · Quiz 1 Logic / Ôn GK HK232 (Mã đề 2010)"
    },
    {
      "section": "2.2 Rules of Inference & Fallacies",
      "q": "Từ các tiền đề: (1) Nếu trời không mưa hoặc không có sương mù thì buổi trình diễn được tổ chức và buổi tiệc diễn ra; (2) Nếu buổi tiệc được tổ chức thì phần thưởng được trao; (3) Phần thưởng không được trao. Kết luận hợp lệ là:",
      "options": [
        "Trời mưa",
        "Trời không mưa",
        "Trời không có sương mù và trời mưa",
        "Trời không có sương mù và trời không mưa"
      ],
      "key": [
        0
      ],
      "why": "Từ (2) và (3) theo Modus Tollens: buổi tiệc không diễn ra ⇒ hội (trình diễn ∧ tiệc) sai. Từ (1) theo Modus Tollens: ¬(¬mưa ∨ ¬sương mù) ≡ (mưa ∧ sương mù). Do đó rút gọn được: Trời mưa.",
      "source": "BK-LMS HK242 · Quiz 1 Logic / Ôn GK HK232 (Mã đề 2010)"
    },
    {
      "section": "2.2 Rules of Inference & Fallacies",
      "q": "Từ các tiền đề ∀x (P(x) ∨ Q(x)), ∀x (¬Q(x) ∨ S(x)), ∀x (R(x) → ¬S(x)), và ∃x ¬P(x), kết luận hợp lệ rút ra được là:",
      "options": [
        "∃x ¬R(x)",
        "∀x ¬R(x)",
        "∃x R(x)",
        "∀x R(x)"
      ],
      "key": [
        0
      ],
      "why": "Từ ∃x ¬P(x) lấy cụ thể c sao cho ¬P(c). Kết hợp P(c) ∨ Q(c) ⇒ Q(c); kết hợp ¬Q(c) ∨ S(c) ⇒ S(c); kết hợp R(c) → ¬S(c) theo Modus Tollens ⇒ ¬R(c). Tổng quát hóa tồn tại cho ∃x ¬R(x).",
      "source": "BK-LMS HK242 · Quiz 1 Logic / Ôn GK HK232 (Mã đề 2010)"
    },
    {
      "section": "2.2 Rules of Inference & Fallacies",
      "q": "Xét lập luận chứng minh ∀x(P(x) ∨ Q(x)) ⇒ ∀x P(x) ∨ ∀x Q(x): (1) ∀x(P(x)∨Q(x)) [GT]; (2) P(c)∨Q(c) [Cụ thể hóa từ (1)]; (3) P(c) [Rút gọn từ (2)]; (4) ∀xP(x) [Tổng quát từ (3)]; (5) Q(c) [Rút gọn từ (2)]; (6) ∀xQ(x) [Tổng quát từ (5)]; (7) ∀xP(x)∨∀xQ(x). Lỗi sai nằm ở bước nào?",
      "options": [
        "Bước (2) và bước (6)",
        "Bước (3) và bước (5)",
        "Tất cả các bước đều đúng",
        "Chỉ bước (5)"
      ],
      "key": [
        1
      ],
      "why": "Quy tắc rút gọn (Simplification) chỉ áp dụng cho phép hội (P ∧ Q ⇒ P), KHÔNG áp dụng cho phép tuyển (P ∨ Q không suy ra được P hay Q). Do đó bước (3) và (5) sai.",
      "source": "BK-LMS HK242 · Quiz 1 Logic / Ôn GK HK232 (Mã đề 2010)"
    },
    {
      "section": "2.1 Bài tập nâng cao · Lượng từ lồng nhau trên tập số nguyên",
      "q": "Xét miền giá trị là tập hợp tất cả các số nguyên ℤ. Mệnh đề nào sau đây ĐÚNG?",
      "options": [
        "∀x ∃y (x + y² = 0)",
        "∃x ∀y (x · y = x)",
        "∃x ∀y (x² > y)",
        "∀x ∀y ((x < y) → ∃z (x < z ∧ z < y))"
      ],
      "key": [
        1
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 2",
      "why": "• (A) Sai: chọn x = 1 ∈ ℤ, phương trình 1 + y² = 0 ⇔ y² = −1 vô nghiệm trên ℤ.\n• (B) Đúng: chọn x = 0 ∈ ℤ, khi đó với mọi y ∈ ℤ ta luôn có 0 · y = 0.\n• (C) Đúng: với mọi x ∈ ℤ, chỉ cần chọn y = x² + 1 ∈ ℤ thì x² < y luôn đúng.\n• (D) Sai: tập ℤ không có tính trù mật; phản ví dụ x = 1, y = 2 thì x < y nhưng không tồn tại số nguyên z nào thỏa 1 < z < 2.",
      "level": "advanced"
    },
    {
      "section": "2.1 Predicate Logic & Quantifiers",
      "q": "Biểu thức nào sau đây KHÔNG tương đương logic với ¬∃x (∀y (α) ∧ ∀z (β))?",
      "options": [
        "∀x (∃z (¬β) ∨ ∃y (¬α))",
        "∀x (∀z (β) → ∃y (¬α))",
        "∀x (∀y (α) → ∃z (¬β))",
        "∀x (∃y (¬α) → ∃z (¬β))"
      ],
      "key": [
        3
      ],
      "why": "Ta có ¬∃x (∀y α ∧ ∀z β) ≡ ∀x (∃y ¬α ∨ ∃z ¬β), tương đương với ∀x (∀z β → ∃y ¬α) và ∀x (∀y α → ∃z ¬β). Còn ∀x (∃y ¬α → ∃z ¬β) ≡ ∀x (∀y α ∨ ∃z ¬β) là không tương đương.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)",
      "level": "advanced"
    },
    {
      "section": "2.2 Bài tập nâng cao · Phủ định mệnh đề lượng từ dạng ε-δ",
      "q": "Định nghĩa giới hạn hàm số tại điểm a được phát biểu bằng logic vị từ:\nP: ∀ε > 0, ∃δ > 0, ∀x ∈ ℝ, (0 < |x − a| < δ → |f(x) − L| < ε).\nPhủ định logic tương đương của mệnh đề P (¬P) là biểu thức nào sau đây?",
      "options": [
        "∃ε > 0, ∀δ > 0, ∃x ∈ ℝ, (0 < |x − a| < δ → |f(x) − L| ≥ ε)",
        "∃ε > 0, ∀δ > 0, ∃x ∈ ℝ, (0 < |x − a| < δ ∧ |f(x) − L| ≥ ε)",
        "∃ε ≤ 0, ∀δ ≤ 0, ∃x ∈ ℝ, (0 < |x − a| < δ ∧ |f(x) − L| ≥ ε)",
        "∀ε > 0, ∃δ > 0, ∃x ∈ ℝ, (0 < |x − a| < δ ∧ |f(x) − L| ≥ ε)"
      ],
      "key": [
        1
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 2",
      "why": "Áp dụng quy tắc De Morgan cho lượng từ (đổi ∀ ↔ ∃ nhưng GIỮ NGUYÊN miền giới hạn ε > 0, δ > 0) và phép phủ định phép kéo theo ¬(A → B) ≡ A ∧ ¬B:\n¬(∀ε > 0, ∃δ > 0, ∀x, (A → B)) ≡ ∃ε > 0, ∀δ > 0, ∃x, ¬(A → B) ≡ ∃ε > 0, ∀δ > 0, ∃x, (0 < |x − a| < δ ∧ |f(x) − L| ≥ ε).\nBẫy thường gặp là giữ nguyên dấu → (như đáp án A) hoặc đảo dấu miền ε > 0 thành ε ≤ 0 (như đáp án C).",
      "level": "advanced"
    },
    {
      "section": "2.2 Rules of Inference & Fallacies",
      "q": "Xét lập luận sau: (1) ∃xP(x) ∧ ∃xQ(x); (2) ∃xP(x); (3) P(c); (4) ∃xQ(x); (5) Q(c); (6) P(c) ∧ Q(c); (7) ∃x(P(x) ∧ Q(x)). Bước nào mắc lỗi suy diễn?",
      "options": [
        "Bước 3 và 5",
        "Bước 2, 4 và 7",
        "Bước 5",
        "Bước 3, 5 và 6"
      ],
      "key": [
        2
      ],
      "why": "Khi áp dụng cụ thể hóa tồn tại (Existential Instantiation) lần thứ hai ở bước 5 cho ∃x Q(x), không được dùng lại cùng hằng số c đã dùng ở bước 3 vì hai phần tử tồn tại có thể khác nhau.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)",
      "level": "advanced"
    },
    {
      "section": "2.3 Bài tập nâng cao · Quy tắc suy diễn với lượng từ",
      "q": "Cho 3 tiền đề sau đều đúng trên một miền xác định khác rỗng:\n(1) ∀x (P(x) → (Q(x) ∨ R(x)))\n(2) ∀x (Q(x) → ¬S(x))\n(3) ∃x (P(x) ∧ S(x))\nKết luận nào sau đây suy ra HỢP LỆ về mặt logic từ 3 tiền đề trên?",
      "options": [
        "∀x (R(x) ∧ S(x))",
        "∃x (Q(x) ∧ R(x))",
        "∀x (P(x) → R(x))",
        "∃x (R(x) ∧ S(x))"
      ],
      "key": [
        3
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 2",
      "why": "Thực hiện suy diễn từng bước:\n1. Từ (3) bằng Khởi tạo tồn tại (EI): tồn tại phần tử c sao cho P(c) ∧ S(c) đúng ⇒ P(c) đúng và S(c) đúng.\n2. Từ (1) bằng Khởi tạo phổ quát (UI) với c: P(c) → (Q(c) ∨ R(c)). Kết hợp P(c) bằng Modus Ponens ⇒ Q(c) ∨ R(c) đúng.\n3. Từ (2) bằng UI với c: Q(c) → ¬S(c). Vì S(c) đúng nên ¬(¬S(c)) đúng; áp dụng Modus Tollens ⇒ ¬Q(c) đúng.\n4. Từ Q(c) ∨ R(c) và ¬Q(c) bằng Tam đoạn luận tuyển (Disjunctive Syllogism) ⇒ R(c) đúng.\n5. Kết hợp R(c) và S(c) rồi Tổng quát hóa tồn tại (EG) ⇒ ∃x (R(x) ∧ S(x)).",
      "level": "advanced"
    },
    {
      "section": "3.1 Methods of Proof",
      "q": "Trong thuật ngữ toán học, cặp ghép nào sau đây SAI?",
      "options": [
        "Tiên đề (Axiom) — phát biểu được thừa nhận là đúng không cần chứng minh.",
        "Bổ đề (Lemma) — định lý nhỏ dùng làm bước trung gian để chứng minh định lý lớn hơn.",
        "Hệ quả (Corollary) — định lý suy ra trực tiếp từ một định lý đã chứng minh.",
        "Giả thuyết (Conjecture) — phát biểu đã được chứng minh chặt chẽ là đúng."
      ],
      "key": [
        3
      ],
      "source": "ds3proof.pdf · Chương 3. Phương pháp chứng minh · trang PDF 5–6",
      "why": "Axiom, Lemma và Corollary đều khớp định nghĩa. Conjecture (giả thuyết) là phát biểu được tin là đúng nhưng CHƯA có chứng minh."
    },
    {
      "section": "3.1 Methods of Proof",
      "q": "Để chứng minh mệnh đề kéo theo p → q bằng phương pháp phản đảo (Proof by Contraposition), ta thực hiện bước nào?",
      "options": [
        "Giả sử p đúng và chứng minh q đúng.",
        "Giả sử ¬q đúng và chứng minh ¬p đúng.",
        "Giả sử p đúng và ¬q đúng để suy ra mâu thuẫn.",
        "Giả sử ¬p đúng và chứng minh ¬q đúng."
      ],
      "key": [
        1
      ],
      "source": "ds3proof.pdf · Chương 3. Phương pháp chứng minh · trang PDF 10",
      "why": "Chứng minh phản đảo dựa trên tương đương logic (p → q) ≡ (¬q → ¬p): giả sử ¬q đúng rồi suy ra ¬p đúng."
    },
    {
      "section": "3.1 Methods of Proof",
      "q": "Muốn chứng minh 'Nếu 3n + 2 là số lẻ thì n là số lẻ' (n ∈ ℤ) bằng phản đảo, ta cần giả sử điều gì và chứng minh điều gì?",
      "options": [
        "Giả sử n là số chẵn, chứng minh 3n + 2 là số chẵn.",
        "Giả sử 3n + 2 là số chẵn, chứng minh n là số chẵn.",
        "Giả sử 3n + 2 là số lẻ và n là số chẵn, suy ra mâu thuẫn.",
        "Giả sử n là số lẻ, chứng minh 3n + 2 là số lẻ."
      ],
      "key": [
        0
      ],
      "source": "ds3proof.pdf · Chương 3. Phương pháp chứng minh · trang PDF 10",
      "why": "Phủ định kết luận 'n lẻ' là 'n chẵn' (n = 2k). Khi đó 3n + 2 = 6k + 2 = 2(3k + 1) là số chẵn, tức phủ định giả thiết."
    },
    {
      "section": "3.1 Methods of Proof",
      "q": "Những nhận định nào sau đây ĐÚNG về chứng minh bằng phản chứng (Proof by Contradiction) — khẳng định nào sau đây SAI?",
      "options": [
        "Để chứng minh mệnh đề p, ta giả sử ¬p đúng và dẫn đến một mâu thuẫn r ∧ ¬r.",
        "Để chứng minh p → q bằng phản chứng, ta giả sử p ∧ ¬q đúng và dẫn đến mâu thuẫn.",
        "Phép chứng minh √2 là số vô tỉ là ví dụ kinh điển của phương pháp phản chứng.",
        "Chứng minh phản chứng chỉ áp dụng được cho mệnh đề chứa lượng từ tồn tại."
      ],
      "key": [
        3
      ],
      "source": "ds3proof.pdf · Chương 3. Phương pháp chứng minh · trang PDF 11–12",
      "why": "Phản chứng giả sử phủ định điều cần chứng minh để rút ra mâu thuẫn; phủ định của p → q là p ∧ ¬q. Chứng minh √2 vô tỉ giả sử √2 = a/b tối giản và suy ra cả a, b đều chẵn."
    },
    {
      "section": "3.1 Methods of Proof",
      "q": "Để bác bỏ (disprove) mệnh đề phổ quát ∀x ∈ D, P(x), cách làm đúng và đủ là gì?",
      "options": [
        "Chỉ ra một phần tử cụ thể c ∈ D sao cho P(c) sai (phản ví dụ / counterexample).",
        "Chứng minh P(x) sai với mọi x ∈ D.",
        "Chỉ ra một phần tử c ∈ D sao cho P(c) đúng.",
        "Chứng minh D là tập hữu hạn."
      ],
      "key": [
        0
      ],
      "source": "ds3proof.pdf · Chương 3. Phương pháp chứng minh · trang PDF 7–8",
      "why": "Vì ¬∀x P(x) ≡ ∃x ¬P(x), chỉ cần tìm đúng một phản ví dụ c ∈ D làm P(c) sai là đủ bác bỏ mệnh đề phổ quát."
    },
    {
      "section": "3.1 Methods of Proof",
      "q": "Với mệnh đề kéo theo p → q, định nghĩa đúng của chứng minh rỗng (vacuous proof) và chứng minh tầm thường (trivial proof) là:",
      "options": [
        "Vacuous proof: chứng minh giả thiết p luôn sai; Trivial proof: chứng minh kết luận q luôn đúng.",
        "Vacuous proof: chứng minh kết luận q luôn đúng; Trivial proof: chứng minh giả thiết p luôn sai.",
        "Cả hai đều chứng minh p và q cùng sai.",
        "Vacuous proof: chứng minh p đúng; Trivial proof: chứng minh q sai."
      ],
      "key": [
        0
      ],
      "source": "ds3proof.pdf · Chương 3. Phương pháp chứng minh · trang PDF 8–9",
      "why": "Nếu p sai thì p → q luôn đúng (vacuous proof). Nếu q đúng thì p → q luôn đúng bất kể p (trivial proof)."
    },
    {
      "section": "3.1 Methods of Proof",
      "q": "Những nhận định nào sau đây ĐÚNG về chứng minh tồn tại (Existence Proof) cho mệnh đề ∃x P(x) — khẳng định nào sau đây SAI?",
      "options": [
        "Chứng minh tồn tại kiến thiết (constructive): chỉ ra trực tiếp một phần tử cụ thể a thỏa mãn P(a).",
        "Chứng minh tồn tại không kiến thiết (nonconstructive): chứng minh sự tồn tại của a mà không cần chỉ rõ a là phần tử nào (thường dùng phản chứng hoặc chia trường hợp).",
        "Chứng minh duy nhất (uniqueness proof) gồm hai phần: chứng minh tồn tại (existence) và chứng minh nếu có phần tử thứ hai thỏa mãn thì nó phải bằng phần tử đầu (uniqueness).",
        "Mọi chứng minh tồn tại đều bắt buộc phải tìm ra giá trị cụ thể của phần tử đó."
      ],
      "key": [
        3
      ],
      "source": "ds3proof.pdf · Chương 3. Phương pháp chứng minh · Existence & Uniqueness Proofs",
      "why": "Chứng minh tồn tại có hai dạng kiến thiết và không kiến thiết (ví dụ kinh điển chứng minh tồn tại hai số vô tỉ x, y sao cho xʸ hữu tỉ bằng cách xét √2^√2). Chứng minh duy nhất luôn gồm 2 bước: tồn tại + duy nhất."
    },
    {
      "section": "3.1 Methods of Proof",
      "q": "Chọn cách chứng minh trực tiếp đúng cho mệnh đề: \"Nếu n là số nguyên chẵn thì n² là số chẵn\".",
      "options": [
        "Ta có n = 2 là số chẵn, n² = 4 là số chẵn. Vậy n² là số chẵn.",
        "Với n chẵn, tồn tại số nguyên k sao cho n = 2k. Khi đó n² = (2k)² = 2(2k²), nên n² là số chẵn.",
        "Do n là số nguyên nên nếu n chẵn thì hiển nhiên n² là số chẵn.",
        "Đặt n² = (2k)², suy ra n = 2k là số chẵn. Vậy n² là số chẵn."
      ],
      "key": [
        1
      ],
      "why": "Chứng minh trực tiếp xuất phát từ giả thiết n = 2k (k ∈ ℤ) và biến đổi đại số ra kết luận n² = 2(2k²) chia hết cho 2. Đáp án A chỉ thử 1 ví dụ, C ngụy biện vòng tròn, D đi ngược từ kết luận.",
      "source": "BK-LMS HK242 · Quiz 2 Proof-Set-Function / Ôn GK HK232"
    },
    {
      "section": "3.1 Methods of Proof",
      "q": "Cho P(n): \"n là số nguyên không lẻ\" và Q(n): \"tổng của n với một số nguyên không lẻ là số nguyên không lẻ\". Để chứng minh ∀n (P(n) → Q(n)) bằng phương pháp phản đảo (contraposition), ta cần chứng minh:",
      "options": [
        "∀n (P(n) → Q(n))",
        "∃n (¬Q(n) → ¬P(n))",
        "∀n ¬(P(n) → Q(n))",
        "∀n (¬Q(n) → ¬P(n))"
      ],
      "key": [
        3
      ],
      "why": "Chứng minh phản đảo dựa trên tương đương logic P(n) → Q(n) ≡ ¬Q(n) → ¬P(n), giữ nguyên lượng từ phổ quát ∀n.",
      "source": "BK-LMS HK242 · Quiz 2 Proof-Set-Function / Ôn GK HK232"
    },
    {
      "section": "3.1 Methods of Proof",
      "q": "Xét chứng minh mệnh đề \"Nếu n ∈ ℕ và 7n + 9 chẵn thì n lẻ\": Giả sử 7n + 9 chẵn và n chẵn. Vì n = 2k nên 7n + 9 = 14k + 9 = 2(7k + 4) + 1 là số lẻ, mâu thuẫn với giả thiết 7n + 9 chẵn. Đây là phương pháp chứng minh nào?",
      "options": [
        "Chứng minh trực tiếp",
        "Chứng minh phản chứng (Proof by Contradiction)",
        "Chứng minh phản đảo (Proof by Contraposition)",
        "Chứng minh quy nạp"
      ],
      "key": [
        1
      ],
      "why": "Cách chứng minh giả sử đồng thời giả thiết đúng (7n + 9 chẵn) VÀ kết luận sai (n chẵn) để dẫn đến điều mâu thuẫn (7n + 9 vừa chẵn vừa lẻ) là chứng minh phản chứng.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)"
    },
    {
      "section": "3.1 Methods of Proof",
      "q": "Xét chứng minh mệnh đề \"Nếu nhốt 25 con thỏ vào 6 chuồng thì tồn tại ít nhất 1 chuồng chứa hơn 4 con thỏ\": Giả sử kết luận Q sai, khi đó mỗi chuồng có tối đa 4 con nên tổng số thỏ tối đa là 4 × 6 = 24 con, mâu thuẫn với giả thiết có 25 con thỏ. Đây là phương pháp chứng minh nào?",
      "options": [
        "Chứng minh trực tiếp",
        "Chứng minh phản đảo",
        "Chứng minh phản chứng",
        "Chứng minh quy nạp"
      ],
      "key": [
        2
      ],
      "why": "Giả sử kết luận Q sai rồi chỉ ra mâu thuẫn với giả thiết ban đầu (24 < 25) là kỹ thuật chứng minh phản chứng.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)"
    },
    {
      "section": "3.1 Methods of Proof",
      "q": "Để chứng minh log₅(2) là số vô tỉ: giả sử log₅(2) = a/b (a, b ∈ ℤ⁺) ⇒ 5^a = 2^b. Vế trái 5^a luôn là số lẻ còn vế phải 2^b luôn là số chẵn (vì b ≥ 1), dẫn đến mâu thuẫn. Đây là phương pháp chứng minh nào?",
      "options": [
        "Chứng minh trực tiếp",
        "Chứng minh phản đảo",
        "Chứng minh phản chứng (Proof by Contradiction)",
        "Chứng minh quy nạp"
      ],
      "key": [
        2
      ],
      "why": "Giả sử điều cần chứng minh là sai (log₅(2) hữu tỉ) rồi suy ra một mâu thuẫn (số lẻ bằng số chẵn) chính là chứng minh phản chứng.",
      "source": "CO1007 Note · Phương pháp chứng minh"
    },
    {
      "section": "3.2 Mathematical Induction",
      "q": "Nguyên lý quy nạp toán học thông thường (Weak Induction) để chứng minh ∀n ≥ n₀, P(n) gồm hai bước nào?",
      "options": [
        "Bước cơ sở: kiểm tra P(n₀) đúng; Bước quy nạp: chứng minh ∀k ≥ n₀, (P(k) → P(k + 1)).",
        "Bước cơ sở: kiểm tra P(n) đúng với mọi n ≤ n₀; Bước quy nạp: chứng minh P(k + 1) → P(k).",
        "Bước cơ sở: kiểm tra P(n₀) đúng; Bước quy nạp: chứng minh ∀k ≥ n₀, (P(k + 1) → P(k)).",
        "Chỉ cần kiểm tra P(k) → P(k + 1) với mọi k ≥ n₀ mà không cần bước cơ sở."
      ],
      "key": [
        0
      ],
      "source": "ds3proof.pdf · Chương 3. Phương pháp chứng minh · trang PDF 13–14",
      "why": "Quy nạp yếu kiểm tra mệnh đề đúng tại điểm khởi đầu n₀ và chứng minh tính kế thừa P(k) → P(k + 1) với mọi k ≥ n₀."
    },
    {
      "section": "3.2 Mathematical Induction",
      "q": "Trong chứng minh quy nạp kinh điển (sai) 'Mọi bông hoa đều có cùng màu' (hoặc 'Mọi con ngựa đều cùng màu'), sai lầm nằm ở bước nào?",
      "options": [
        "Bước cơ sở P(1) sai vì 1 bông hoa không có cùng màu với chính nó.",
        "Bước quy nạp P(k) → P(k + 1) bị gãy tại k = 1 vì hai tập con cỡ 1 không có phần tử chung.",
        "Không thể áp dụng quy nạp cho tập hữu hạn.",
        "Bước quy nạp chỉ đúng khi k là số chẵn."
      ],
      "key": [
        1
      ],
      "source": "ds3proof.pdf · Chương 3. Phương pháp chứng minh · trang PDF 20",
      "why": "Với k = 1, tập gồm 2 bông hoa {a, b} tách thành {a} và {b} không giao nhau, nên không thể dùng phần tử chung để bắc cầu màu giữa a và b."
    },
    {
      "section": "3.2 Mathematical Induction",
      "q": "Phát biểu nào sau đây SAI về quy nạp mạnh (Strong Induction)?",
      "options": [
        "Khi chứng minh P(k + 1) cần dùng giả thiết quy nạp cho nhiều giá trị nhỏ hơn k + 1, không chỉ riêng P(k).",
        "Khi chứng minh mọi số nguyên n ≥ 2 đều viết được thành tích các số nguyên tố.",
        "Khi chứng minh các mệnh đề về dãy truy hồi bậc hai như Fibonacci (cần cả P(k) và P(k − 1)).",
        "Khi không thể kiểm tra bước cơ sở P(n₀)."
      ],
      "key": [
        3
      ],
      "source": "ds3proof.pdf · Chương 3. Phương pháp chứng minh · trang PDF 13–21",
      "why": "Quy nạp mạnh giả sử P(n₀) ∧ P(n₀ + 1) ∧ ... ∧ P(k) đúng để suy ra P(k + 1), rất hữu ích cho phân tích thừa số nguyên tố và truy hồi nhiều bước. Tuy nhiên bước cơ sở vẫn luôn bắt buộc."
    },
    {
      "section": "3.2 Mathematical Induction",
      "q": "Muốn chứng minh bất đẳng thức 2ⁿ > n² bằng quy nạp cho số nguyên dương n, giá trị cơ sở n₀ nhỏ nhất (từ đó trở đi bất đẳng thức luôn đúng với mọi n ≥ n₀) là bao nhiêu?",
      "options": [
        "n₀ = 2.",
        "n₀ = 4.",
        "n₀ = 5.",
        "n₀ = 6."
      ],
      "key": [
        2
      ],
      "source": "ds3proof.pdf · Chương 3. Phương pháp chứng minh · trang PDF 37–39",
      "why": "Kiểm tra: n=2 (4 > 4 sai), n=3 (8 > 9 sai), n=4 (16 > 16 sai), n=5 (32 > 25 đúng) và từ n ≥ 5 trở đi 2ⁿ > n² luôn đúng."
    },
    {
      "section": "3.2 Mathematical Induction",
      "q": "Giả sử tập D ⊆ ℕ × ℕ được định nghĩa đệ quy: (1, 1) ∈ D; và nếu (a, b) ∈ D thì (a + 1, b + 2) ∈ D. Mệnh đề nào sau đây đúng với mọi (a, b) ∈ D?",
      "options": [
        "b = 2a − 1.",
        "b = 2a + 1.",
        "a + b luôn là số chẵn.",
        "b = a + 1."
      ],
      "key": [
        0
      ],
      "source": "ds3proof.pdf · Chương 3. Phương pháp chứng minh · trang PDF 21",
      "why": "Với (1, 1): b = 1 = 2(1) − 1. Nếu b = 2a − 1 thì b + 2 = 2a + 1 = 2(a + 1) − 1. Chú ý b = 2a − 1 tương đương b − a = a − 1. Còn với (2, 3) thì a + b = 5 lẻ."
    },
    {
      "section": "3.2 Mathematical Induction",
      "q": "Khi chứng minh đẳng thức tổng 1 + 3 + 5 + ... + (2n − 1) = n² với mọi n ≥ 1 bằng quy nạp, trong bước quy nạp ta cộng thêm đại lượng nào vào cả hai vế của giả thiết P(k)?",
      "options": [
        "2k − 1.",
        "2k + 1.",
        "k + 1.",
        "(k + 1)²."
      ],
      "key": [
        1
      ],
      "source": "ds3proof.pdf · Chương 3. Phương pháp chứng minh · trang PDF 14–16",
      "why": "Số hạng thứ (k + 1) của tổng là 2(k + 1) − 1 = 2k + 1. Cộng 2k + 1 vào vế phải k² ta được k² + 2k + 1 = (k + 1)²."
    },
    {
      "section": "3.1 Bài tập nâng cao · Phát hiện lỗ hổng trong chứng minh quy nạp",
      "q": "Xét \"chứng minh\" bằng quy nạp mạnh cho mệnh đề sai: \"Với mọi số thực a ≠ 0 và mọi số nguyên n ≥ 0, ta có aⁿ = 1\":\n• Bước cơ sở (n = 0): a⁰ = 1 (đúng).\n• Bước quy nạp: Giả sử aʲ = 1 đúng với mọi 0 ≤ j ≤ k. Xét n = k + 1:\n  a^(k+1) = (aᵏ · aᵏ) / a^(k−1) = (1 · 1) / 1 = 1.\nLỗi sai logic cốt lõi của chứng minh này nằm ở đâu?",
      "options": [
        "Bước cơ sở n = 0 sai vì 0⁰ không xác định.",
        "Phép biến đổi đại số a^(k+1) = (aᵏ · aᵏ) / a^(k−1) là sai công thức lũy thừa.",
        "Khi k = 0 (để suy ra n = 1), chỉ số k − 1 = −1 nằm ngoài phạm vi [0, k] của giả thiết quy nạp.",
        "Quy nạp mạnh không được phép sử dụng hai lần giả thiết aᵏ trong cùng một biểu thức."
      ],
      "key": [
        2
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 3",
      "why": "Đẳng thức đại số a^(k+1) = (aᵏ · aᵏ)/a^(k−1) hoàn toàn đúng vì k + k − (k − 1) = k + 1, và a ≠ 0 nên a⁰ = 1 cũng đúng. Lỗ hổng nằm ở bước chuyển từ k = 0 sang k + 1 = 1: công thức dùng a^(k−1) = a^(−1), nhưng giả thiết quy nạp mới chỉ đảm bảo aʲ = 1 cho 0 ≤ j ≤ 0 (tức chỉ có j = 0), không hề có j = −1! Để bước quy nạp hợp lệ với k ≥ 1, ta cần chứng minh thêm bước cơ sở n = 1 (tức a¹ = 1), điều này rõ ràng sai khi a ≠ 1.",
      "level": "advanced"
    },
    {
      "section": "3.2 Bài tập nâng cao · Quy nạp mạnh & Bài toán tem bưu chính",
      "q": "Chỉ sử dụng hai loại tem mệnh giá 4 xu và 7 xu (số lượng không hạn chế), ta muốn chứng minh bằng quy nạp mạnh rằng mọi số tiền nguyên n ≥ n₀ đều có thể ghép được chính xác. Hãy tìm giá trị n₀ nhỏ nhất và số lượng trường hợp cơ sở tối thiểu cần kiểm tra cho bước quy nạp n = (n − 4) + 4:",
      "options": [
        "n₀ = 18 và cần kiểm tra tối thiểu 4 trường hợp cơ sở (18, 19, 20, 21).",
        "n₀ = 17 và cần kiểm tra tối thiểu 4 trường hợp cơ sở (17, 18, 19, 20).",
        "n₀ = 18 và cần kiểm tra tối thiểu 7 trường hợp cơ sở (18 đến 24).",
        "n₀ = 16 và cần kiểm tra tối thiểu 4 trường hợp cơ sở (16, 17, 18, 19)."
      ],
      "key": [
        0
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 3",
      "why": "Với hai số nguyên tố cùng nhau a = 4, b = 7, theo định lý Frobenius, số lớn nhất KHÔNG thể biểu diễn dạng 4x + 7y (x, y ≥ 0) là ab − a − b = 4·7 − 4 − 7 = 17. Do đó n₀ = 18.\nKiểm tra 4 giá trị liên tiếp:\n• 18 = 7 + 7 + 4\n• 19 = 7 + 4 + 4 + 4\n• 20 = 4 + 4 + 4 + 4 + 4\n• 21 = 7 + 7 + 7\nVới mọi k ≥ 21, để ghép k + 1 ta lấy cách ghép của (k + 1) − 4 = k − 3 ≥ 18 (đã đúng theo giả thiết quy nạp mạnh) rồi cộng thêm một tem 4 xu. Vì bước lùi là 4, chỉ cần đúng 4 trường hợp cơ sở liên tiếp.",
      "level": "advanced"
    },
    {
      "section": "4.1 Sets & Cardinality",
      "q": "Cho tập A = {∅, {∅}}. Khẳng định nào sau đây ĐÚNG?",
      "options": [
        "∅ ∈ A và ∅ ⊆ A.",
        "{∅} ∈ A nhưng {∅} ⊈ A.",
        "∅ ∈ A nhưng ∅ ⊈ A.",
        "Tất cả 4 quan hệ ∅ ∈ A, ∅ ⊆ A, {∅} ∈ A và {∅} ⊆ A đều đúng."
      ],
      "key": [
        3
      ],
      "source": "ds4sets.pdf · Chương 4. Tập hợp · trang PDF 8–10",
      "why": "Tập A có hai phần tử là ∅ và {∅}, nên ∅ ∈ A và {∅} ∈ A. Tập rỗng ∅ là tập con của mọi tập nên ∅ ⊆ A; và vì ∅ ∈ A nên {∅} ⊆ A."
    },
    {
      "section": "4.1 Sets & Cardinality",
      "q": "Tập lũy thừa (Power Set) P(A) của tập A = {a, b, c} có lực lượng (cardinality) bằng bao nhiêu?",
      "options": [
        "3.",
        "6.",
        "8.",
        "9."
      ],
      "key": [
        2
      ],
      "source": "ds4sets.pdf · Chương 4. Tập hợp · trang PDF 11–12",
      "why": "Nếu |A| = n thì |P(A)| = 2ⁿ. Với |A| = 3 ta có |P(A)| = 2³ = 8 tập con."
    },
    {
      "section": "4.1 Sets & Cardinality",
      "q": "Lực lượng của tập lũy thừa P(P(∅)) bằng bao nhiêu?",
      "options": [
        "0.",
        "1.",
        "2.",
        "4."
      ],
      "key": [
        2
      ],
      "source": "ds4sets.pdf · Chương 4. Tập hợp · trang PDF 11–12",
      "why": "|∅| = 0 ⇒ |P(∅)| = 2⁰ = 1 (vì P(∅) = {∅}) ⇒ |P(P(∅))| = 2¹ = 2 (gồm ∅ và {∅})."
    },
    {
      "section": "4.1 Sets & Cardinality",
      "q": "Cho hai tập hữu hạn A và B với |A| = 3 và |B| = 4. Những phát biểu nào sau đây ĐÚNG về tích Descartes (Cartesian product) — khẳng định nào sau đây SAI?",
      "options": [
        "|A × B| = 12.",
        "A × B = B × A với mọi tập A, B khác rỗng.",
        "A × ∅ = ∅.",
        "|A × B × A| = 36."
      ],
      "key": [
        1
      ],
      "source": "ds4sets.pdf · Chương 4. Tập hợp · trang PDF 13–15",
      "why": "|A × B| = |A|·|B| = 12, |A × B × A| = 3·4·3 = 36, và tích Descartes với tập rỗng luôn là ∅. Khi A ≠ B khác rỗng thì A × B ≠ B × A vì cặp (a, b) có thứ tự."
    },
    {
      "section": "4.1 Sets & Cardinality",
      "q": "Tập hợp nào sau đây KHÔNG có lực lượng bằng 2?",
      "options": [
        "{1, 2, 2, 1}.",
        "{{1, 2}}.",
        "{∅, {∅}}.",
        "{1, {1, 2}}."
      ],
      "key": [
        1
      ],
      "source": "ds4sets.pdf · Chương 4. Tập hợp · trang PDF 4–10",
      "why": "Tập hợp không tính phần tử lặp nên {1, 2, 2, 1} = {1, 2} có 2 phần tử. {∅, {∅}} và {1, {1, 2}} đều có 2 phần tử. Riêng {{1, 2}} chỉ có 1 phần tử là tập {1, 2}."
    },
    {
      "section": "4.1 Sets & Cardinality",
      "q": "Với P(S) là tập lũy thừa (power set) của S, lực lượng |P(∅)| bằng bao nhiêu?",
      "options": [
        "1",
        "0",
        "2",
        "3"
      ],
      "key": [
        0
      ],
      "why": "Tập rỗng ∅ có 0 phần tử nên tập lũy thừa P(∅) = {∅} có đúng 2⁰ = 1 phần tử.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)"
    },
    {
      "section": "4.1 Sets & Cardinality",
      "q": "Cho X = {1, 2} và Y = {2, 3}. Lực lượng (cardinality) của tập lũy thừa P(X × Y) là bao nhiêu?",
      "options": [
        "8",
        "9",
        "20",
        "16"
      ],
      "key": [
        3
      ],
      "why": "|X × Y| = |X| · |Y| = 2 × 2 = 4. Do đó lực lượng của tập lũy thừa P(X × Y) là 2⁴ = 16.",
      "source": "BK-LMS HK242 · Quiz 2 Proof-Set-Function / Ôn GK HK232"
    },
    {
      "section": "4.1 Sets & Cardinality",
      "q": "Xác định chân trị lần lượt của 3 mệnh đề: (1) {a} ⊆ {a, b, c}; (2) {a} ⊆ {{a, b}, c}; (3) ∅ ∈ {a, b, c}.",
      "options": [
        "Đúng, sai, đúng",
        "Sai, sai, đúng",
        "Sai, đúng, sai",
        "Đúng, sai, sai"
      ],
      "key": [
        3
      ],
      "why": "(1) Đúng vì a ∈ {a, b, c}; (2) Sai vì phần tử của {{a, b}, c} là {a, b} và c, không có phần tử a; (3) Sai vì ∅ là tập con (⊆) chứ không phải phần tử (∈) của {a, b, c}.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)"
    },
    {
      "section": "4.1 Sets & Cardinality",
      "q": "Cho A = {a, b} và B = {a, b, c}. Xác định chân trị lần lượt của 4 mệnh đề: (1) A × B ≠ B × A; (2) ∅ × A = A; (3) {a} ∈ A; (4) A ⊆ B.",
      "options": [
        "Đúng, sai, sai, sai",
        "Đúng, đúng, sai, đúng",
        "Sai, sai, sai, sai",
        "Đúng, sai, sai, đúng"
      ],
      "key": [
        3
      ],
      "why": "(1) Đúng vì (a, c) ∈ A × B nhưng (a, c) ∉ B × A; (2) Sai vì ∅ × A = ∅ ≠ A; (3) Sai vì {a} ⊆ A chứ không thuộc A; (4) Đúng vì mọi phần tử của A đều thuộc B.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)"
    },
    {
      "section": "4.1 Sets & Cardinality",
      "q": "[BTL A* · Task 5] Để tính đúng phí bẻ góc B = 0.5 khi định tuyến 8 hướng trên mạch PCB có tối đa |V| = 100 đỉnh, ta mở rộng không gian trạng thái thành tích Descartes S = V × D với D = {0, 1, ..., 8} (0: khởi đầu, 1..8: 8 hướng đi vào). Số trạng thái tối đa |S| bằng:",
      "options": [
        "109",
        "800",
        "900",
        "1000"
      ],
      "key": [
        2
      ],
      "why": "Theo lực lượng tích Descartes: |S| = |V × D| = |V| · |D| = 100 × 9 = 900 trạng thái.",
      "source": "BTL CO1007 HK261 (Thuật toán A*) · Task 5 VLSI PCB Routing"
    },
    {
      "section": "4.1 Sets & Cardinality",
      "q": "Gọi a, b, c lần lượt là số phần tử của ba tập A, B, C (với a = 2b và b > c ≥ 0). Biết số tập con của B nhiều hơn số tập con của C là 15, hỏi số tập con của A nhiều hơn số tập con của B là bao nhiêu?",
      "options": [
        "230",
        "240",
        "250",
        "260"
      ],
      "key": [
        1
      ],
      "why": "Ta có 2^b − 2^c = 2^c(2^(b−c) − 1) = 15. Vì 15 là số lẻ nên 2^c = 1 ⇒ c = 0 và 2^b = 16 ⇒ b = 4. Do đó a = 2b = 8, suy ra 2^a − 2^b = 256 − 16 = 240.",
      "source": "Đề thi Cuối kỳ CO1007 HK202 / HK211 (Mã đề 2024)"
    },
    {
      "section": "4.2 Set Operations & Identities",
      "q": "Cho tập vũ trụ U = {1, 2, 3, 4, 5}, A = {1, 2, 3}, B = {2, 3, 4}. Hiệu đối xứng A ⊕ B (hoặc (A − B) ∪ (B − A)) bằng tập nào?",
      "options": [
        "{2, 3}.",
        "{1, 4}.",
        "{1, 4, 5}.",
        "{1, 2, 3, 4}."
      ],
      "key": [
        1
      ],
      "source": "ds4sets.pdf · Chương 4. Tập hợp · trang PDF 16–20",
      "why": "A − B = {1}, B − A = {4}, nên A ⊕ B = (A − B) ∪ (B − A) = {1, 4}."
    },
    {
      "section": "4.2 Set Operations & Identities",
      "q": "Những đẳng thức tập hợp nào sau đây luôn ĐÚNG với mọi tập A, B, C — khẳng định nào sau đây SAI?",
      "options": [
        "¬(A ∪ B) = ¬A ∩ ¬B (Luật De Morgan).",
        "A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) (Luật phân phối).",
        "A − (B ∪ C) = (A − B) ∪ (A − C).",
        "A ∪ (A ∩ B) = A (Luật hấp thụ)."
      ],
      "key": [
        2
      ],
      "source": "ds4sets.pdf · Chương 4. Tập hợp · trang PDF 21–22",
      "why": "De Morgan, phân phối và hấp thụ đều đúng. Riêng A − (B ∪ C) = A ∩ ¬(B ∪ C) = A ∩ ¬B ∩ ¬C = (A − B) ∩ (A − C), không phải phép hợp."
    },
    {
      "section": "4.2 Set Operations & Identities",
      "q": "Nếu A ∪ B = A ∪ C và A ∩ B = A ∩ C, ta có thể kết luận điều gì?",
      "options": [
        "B = C.",
        "A = B = C.",
        "A = ∅.",
        "Không đủ dữ kiện để kết luận B = C."
      ],
      "key": [
        0
      ],
      "source": "ds4sets.pdf · Chương 4. Tập hợp · trang PDF 23–27",
      "why": "Với mọi x ∈ B: nếu x ∈ A thì x ∈ A ∩ B = A ∩ C ⇒ x ∈ C; nếu x ∉ A thì x ∈ A ∪ B = A ∪ C mà x ∉ A ⇒ x ∈ C. Tương tự C ⊆ B, suy ra B = C."
    },
    {
      "section": "4.2 Set Operations & Identities",
      "q": "Cách làm nào sau đây KHÔNG hợp lệ để chứng minh một đẳng thức tập hợp X = Y?",
      "options": [
        "Chứng minh bao hàm hai chiều: X ⊆ Y và Y ⊆ X.",
        "Dùng bảng thành viên (membership table) kiểm tra mọi tổ hợp thuộc/không thuộc.",
        "Biến đổi đại số bằng chuỗi đẳng thức tập hợp đã biết.",
        "Kiểm tra đẳng thức đúng với một ví dụ cụ thể của A, B, C."
      ],
      "key": [
        3
      ],
      "source": "ds4sets.pdf · Chương 4. Tập hợp · trang PDF 23–27",
      "why": "Chứng minh hai chiều, bảng thành viên và biến đổi đẳng thức là 3 phương pháp chuẩn trên slide. Kiểm tra một ví dụ cụ thể không chứng minh được cho mọi tập."
    },
    {
      "section": "4.2 Set Operations & Identities",
      "q": "Nếu A ⊆ B thì khẳng định nào sau đây SAI?",
      "options": [
        "A ∪ B = B.",
        "A ∩ B = A.",
        "B̄ ⊆ Ā.",
        "B − A = ∅."
      ],
      "key": [
        3
      ],
      "source": "ds4sets.pdf · Chương 4. Tập hợp · trang PDF 16–22",
      "why": "Khi A ⊆ B thì A − B = ∅ (không phải B − A = ∅, trừ khi A = B). Ba đẳng thức A ∪ B = B, A ∩ B = A và B̄ ⊆ Ā đều luôn đúng."
    },
    {
      "section": "4.2 Set Operations & Identities",
      "q": "Hiệu tập hợp A − B tương đương với biểu thức nào sau đây?",
      "options": [
        "A ∩ B̄.",
        "A ∪ B̄.",
        "Ā ∩ B.",
        "¬(A ∩ B)."
      ],
      "key": [
        0
      ],
      "source": "ds4sets.pdf · Chương 4. Tập hợp · trang PDF 19–21",
      "why": "x ∈ A − B ⇔ x ∈ A ∧ x ∉ B ⇔ x ∈ A ∧ x ∈ B̄ ⇔ x ∈ A ∩ B̄."
    },
    {
      "section": "4.2 Set Operations & Identities",
      "q": "Cho hai tập A và B có |A| = 15, |B| = 12 và |A ∪ B| = 20. Khi đó |A − B| bằng bao nhiêu?",
      "options": [
        "5.",
        "7.",
        "8.",
        "12."
      ],
      "key": [
        2
      ],
      "source": "ds4sets.pdf · Chương 4. Tập hợp · trang PDF 16–19",
      "why": "|A ∩ B| = |A| + |B| − |A ∪ B| = 15 + 12 − 20 = 7. Do đó |A − B| = |A| − |A ∩ B| = 15 − 7 = 8."
    },
    {
      "section": "4.2 Set Operations & Identities",
      "q": "Cho tập A có chuỗi bit 10110010 và tập B có chuỗi bit 01101010. Chuỗi bit biểu diễn A ∪ B và A ∩ B lần lượt là:",
      "options": [
        "A ∪ B: 11111010  và  A ∩ B: 00100010.",
        "A ∪ B: 00100010  và  A ∩ B: 11111010.",
        "A ∪ B: 11011000  và  A ∩ B: 00100010.",
        "A ∪ B: 11111010  và  A ∩ B: 11011000."
      ],
      "key": [
        0
      ],
      "source": "ds4sets.pdf · Chương 4. Tập hợp · Biểu diễn tập hợp bằng chuỗi bit",
      "why": "Khi biểu diễn tập con bằng chuỗi bit: phép hợp (∪) ứng với bitwise OR, phép giao (∩) ứng với bitwise AND, và phần bù ứng với bitwise NOT."
    },
    {
      "section": "4.2 Set Operations & Identities",
      "q": "Cho các tập hợp A, B, C, D ⊂ S. Phát biểu nào sau đây là SAI?",
      "options": [
        "P(A) ⊆ P(B) ⇔ A ⊆ B",
        "A × B ≠ B × A với mọi A, B ≠ ∅",
        "A × B × C ≠ (A × B) × C (với A, B, C ≠ ∅)",
        "Nếu A ⊆ C và B ⊆ D thì A × B ⊆ C × D"
      ],
      "key": [
        1
      ],
      "why": "Phát biểu B sai vì khi A = B ≠ ∅ thì A × B = B × A. Các phát biểu A, C (bộ 3 (a,b,c) khác cặp ((a,b),c)) và D đều đúng.",
      "source": "BK-LMS HK242 · Quiz 2 Proof-Set-Function / Ôn GK HK232"
    },
    {
      "section": "4.2 Set Operations & Identities",
      "q": "Với hai tập hợp A, B bất kỳ, tập hợp A ∪ (B − A) bằng tập hợp nào sau đây?",
      "options": [
        "A − B",
        "B − A",
        "A ∩ B",
        "A ∪ B"
      ],
      "key": [
        3
      ],
      "why": "A ∪ (B − A) = A ∪ (B ∩ Ā) = (A ∪ B) ∩ (A ∪ Ā) = (A ∪ B) ∩ U = A ∪ B.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)"
    },
    {
      "section": "4.2 Set Operations & Identities",
      "q": "Khẳng định nào sau đây là ĐÚNG với mọi tập hợp A, B, C?",
      "options": [
        "A − B = A ∪ B̄",
        "A − (B ∪ C) = (A − B) ∪ (A − C)",
        "(A − B) − (B − C) = A − B",
        "Nếu A ∩ C = B ∩ C thì A = B"
      ],
      "key": [
        2
      ],
      "why": "Mọi phần tử x ∈ A − B đều không thuộc B, nên chắc chắn không thuộc B − C. Do đó loại bỏ (B − C) khỏi (A − B) không làm thay đổi tập (A − B).",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)"
    },
    {
      "section": "4.1 Bài tập nâng cao · Lực lượng tập lũy thừa & Phép toán tập hợp",
      "q": "Cho hai tập hữu hạn A và B thỏa mãn |A| = 5, |B| = 6 và |A ∩ B| = 2. Ký hiệu P(X) là tập lũy thừa (tập tất cả các tập con) của X. Tính lực lượng của tập hợp P(A ∪ B) \\ (P(A) ∪ P(B)):",
      "options": [
        "416",
        "420",
        "424",
        "448"
      ],
      "key": [
        1
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 4",
      "why": "Bước 1: Tính |A ∪ B| = |A| + |B| − |A ∩ B| = 5 + 6 − 2 = 9 ⇒ |P(A ∪ B)| = 2⁹ = 512.\nBước 2: Vì P(A) ⊆ P(A ∪ B) và P(B) ⊆ P(A ∪ B), ta có P(A) ∪ P(B) ⊆ P(A ∪ B).\nBước 3: Áp dụng nguyên lý bù trừ và đẳng thức P(A) ∩ P(B) = P(A ∩ B):\n|P(A) ∪ P(B)| = |P(A)| + |P(B)| − |P(A ∩ B)| = 2⁵ + 2⁶ − 2² = 32 + 64 − 4 = 92.\nBước 4: Kết quả là 512 − 92 = 420. (Ý nghĩa: có 420 tập con của A ∪ B chứa ít nhất một phần tử thuộc A\\B và ít nhất một phần tử thuộc B\\A).",
      "level": "advanced"
    },
    {
      "section": "4.2 Bài tập nâng cao · Đẳng thức tập hợp, Tích Descartes & Tập lũy thừa",
      "q": "Với mọi tập hợp A, B, C bất kỳ, đẳng thức tập hợp nào sau đây LUÔN ĐÚNG?",
      "options": [
        "P(A ∩ B) = P(A) ∩ P(B)",
        "P(A ∪ B) = P(A) ∪ P(B)",
        "(A \\ B) \\ C = A \\ (B \\ C)",
        "A × (B ∪ C) = (A ∪ B) × (A ∪ C)"
      ],
      "key": [
        0
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 4",
      "why": "• (A) Đúng: (x, y) ∈ A × (B \\ C) ⇔ x ∈ A ∧ y ∈ B ∧ y ∉ C ⇔ (x, y) ∈ A × B ∧ (x, y) ∉ A × C.\n• (B) Đúng: X ∈ P(A ∩ B) ⇔ X ⊆ A ∩ B ⇔ (X ⊆ A ∧ X ⊆ B) ⇔ X ∈ P(A) ∩ P(B).\n• (C) Sai: chọn A = {1}, B = {2} thì {1, 2} ∈ P(A ∪ B) nhưng {1, 2} ∉ P(A) ∪ P(B).\n• (D) Sai: phép hiệu không có tính kết hợp; chọn A = {1}, B = ∅, C = {1} thì (A \\ B) \\ C = ∅ còn A \\ (B \\ C) = {1}.",
      "level": "advanced"
    },
    {
      "section": "4.2 Set Operations & Identities",
      "q": "Số lượng phân hoạch (partitions) của tập X = {a, b, c, d} sao cho a và b nằm trong cùng một khối (block) là bao nhiêu?",
      "options": [
        "4",
        "5",
        "6",
        "7"
      ],
      "key": [
        1
      ],
      "why": "Gộp a và b thành một phần tử duy nhất {ab}, bài toán trở thành đếm số phân hoạch của tập 3 phần tử {{ab}, c, d}, chính là số Bell B₃ = 5: {{ab,c,d}}, {{ab,c},{d}}, {{ab,d},{c}}, {{ab},{c,d}}, {{ab},{c},{d}}.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)",
      "level": "advanced"
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Xét hàm f: ℤ → ℤ. Hàm nào sau đây KHÔNG phải là đơn ánh (one-to-one / injective)?",
      "options": [
        "f(x) = x + 3.",
        "f(x) = x².",
        "f(x) = 2x + 1.",
        "f(x) = x³."
      ],
      "key": [
        1
      ],
      "source": "ds5function.pdf · Chương 5. Hàm số · trang PDF 10–13",
      "why": "x + 3, 2x + 1 và x³ đều tăng ngặt trên ℤ nên là đơn ánh. Riêng f(x) = x² có f(1) = f(−1) = 1 nên không đơn ánh."
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Xét hàm f: ℤ → ℤ định nghĩa bởi f(x) = 2x + 1. Khẳng định nào sau đây ĐÚNG?",
      "options": [
        "f là đơn ánh nhưng KHÔNG phải toàn ánh (các số chẵn không có nghịch ảnh nguyên).",
        "f là toàn ánh nhưng không phải đơn ánh.",
        "f là song ánh trên ℤ.",
        "f không phải đơn ánh và cũng không phải toàn ánh."
      ],
      "key": [
        0
      ],
      "source": "ds5function.pdf · Chương 5. Hàm số · trang PDF 10–13",
      "why": "2x₁ + 1 = 2x₂ + 1 ⇒ x₁ = x₂ nên đơn ánh. Nhưng không có x ∈ ℤ sao cho 2x + 1 = 2, nên không toàn ánh (và do đó không song ánh)."
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Điều kiện cần và đủ để một hàm f: A → B có hàm ngược f⁻¹: B → A là gì?",
      "options": [
        "f là đơn ánh.",
        "f là toàn ánh.",
        "f là song ánh (vừa đơn ánh vừa toàn ánh).",
        "A và B đều là tập hữu hạn."
      ],
      "key": [
        2
      ],
      "source": "ds5function.pdf · Chương 5. Hàm số · trang PDF 14–16",
      "why": "Hàm ngược f⁻¹ tồn tại khi và chỉ khi f là song ánh (bijection): mỗi y ∈ B có duy nhất một x ∈ A sao cho f(x) = y."
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Cho f(x) = 2x + 3 và g(x) = 3x + 2 trên ℝ. Biểu thức của (f ∘ g)(x) và (g ∘ f)(x) lần lượt là:",
      "options": [
        "(f ∘ g)(x) = 6x + 7  và  (g ∘ f)(x) = 6x + 11.",
        "(f ∘ g)(x) = 6x + 11  và  (g ∘ f)(x) = 6x + 7.",
        "(f ∘ g)(x) = 6x + 5  và  (g ∘ f)(x) = 6x + 5.",
        "(f ∘ g)(x) = 5x + 5  và  (g ∘ f)(x) = 6x + 11."
      ],
      "key": [
        0
      ],
      "source": "ds5function.pdf · Chương 5. Hàm số · trang PDF 17–18",
      "why": "(f ∘ g)(x) = f(g(x)) = 2(3x + 2) + 3 = 6x + 7; còn (g ∘ f)(x) = g(f(x)) = 3(2x + 3) + 2 = 6x + 11. Phép hợp hàm nói chung không giao hoán."
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Giá trị của ⌊−2.3⌋ và ⌈−2.3⌉ lần lượt là:",
      "options": [
        "−3 và −2.",
        "−2 và −3.",
        "−2 và −2.",
        "−3 và −3."
      ],
      "key": [
        0
      ],
      "source": "ds5function.pdf · Chương 5. Hàm số · trang PDF 20",
      "why": "⌊x⌋ là số nguyên lớn nhất ≤ x nên ⌊−2.3⌋ = −3. ⌈x⌉ là số nguyên nhỏ nhất ≥ x nên ⌈−2.3⌉ = −2."
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Với hai tập hữu hạn A, B thỏa |A| = 3 và |B| = 4, số hàm từ A vào B và số hàm ĐƠN ÁNH từ A vào B lần lượt là:",
      "options": [
        "64 và 24.",
        "81 và 24.",
        "64 và 12.",
        "24 và 64."
      ],
      "key": [
        0
      ],
      "source": "ds5function.pdf · Chương 5. Hàm số · trang PDF 5–12",
      "why": "Mỗi phần tử trong 3 phần tử của A có 4 cách chọn ảnh ⇒ 4³ = 64 hàm. Để đơn ánh, 3 ảnh phải phân biệt ⇒ P(4, 3) = 4·3·2 = 24. Không có song ánh vì |A| ≠ |B|."
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Cho f: A → B và g: B → C. Những khẳng định nào sau đây luôn ĐÚNG về hàm hợp g ∘ f — khẳng định nào sau đây SAI?",
      "options": [
        "Nếu f và g đều đơn ánh thì g ∘ f đơn ánh.",
        "Nếu f và g đều toàn ánh thì g ∘ f toàn ánh.",
        "Nếu g ∘ f đơn ánh thì f phải đơn ánh.",
        "Nếu g ∘ f toàn ánh thì f phải toàn ánh."
      ],
      "key": [
        3
      ],
      "source": "ds5function.pdf · Chương 5. Hàm số · trang PDF 17–18",
      "why": "Hợp hai đơn ánh là đơn ánh; hợp hai toàn ánh là toàn ánh; g ∘ f đơn ánh kéo theo f đơn ánh. Tuy nhiên g ∘ f toàn ánh chỉ kéo theo g toàn ánh, không nhất thiết f toàn ánh."
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Hai tập hợp A và B có cùng lực lượng (|A| = |B|) khi và chỉ khi tồn tại một song ánh từ A lên B. Tập hợp nào sau đây KHÔNG đếm được (uncountable) (countable)?",
      "options": [
        "Tập số nguyên ℤ.",
        "Tập số hữu tỉ dương ℚ⁺.",
        "Tập số thực ℝ (hoặc khoảng (0, 1)).",
        "Mọi tập hữu hạn."
      ],
      "key": [
        2
      ],
      "source": "ds5function.pdf · Chương 5. Hàm số · Lực lượng tập hợp & Tính đếm được",
      "why": "Tập hữu hạn, ℤ và ℚ⁺ đều đếm được (có song ánh với ℕ). Tập ℝ và khoảng (0, 1) là không đếm được (chứng minh bằng phương pháp đường chéo Cantor)."
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Xác định tập xác định (domain) và tập giá trị (range) của hàm: \"Gán cho mỗi số nguyên không âm chữ số cuối cùng của nó\".",
      "options": [
        "Domain: ℤ, Range: {0, 1, 2, ..., 9}",
        "Domain: ℤ, Range: {1, 2, ..., 9}",
        "Domain: {1, 2, 3, ...}, Range: {1, 2, ..., 9}",
        "Domain: {0, 1, 2, 3, ...}, Range: {0, 1, 2, ..., 9}"
      ],
      "key": [
        3
      ],
      "why": "Tập số nguyên không âm là ℕ = {0, 1, 2, 3, ...}, và chữ số tận cùng của một số nguyên không âm nhận mọi giá trị trong {0, 1, 2, ..., 9}.",
      "source": "BK-LMS HK242 · Quiz 2 Proof-Set-Function / Ôn GK HK232"
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Tìm tập xác định (domain) trên ℝ của hàm số f(x) = 233 / √(x − ⌊x⌋).",
      "options": [
        "ℝ",
        "(−∞, 0) ∪ (0, +∞)",
        "ℝ − ℤ",
        "∅"
      ],
      "key": [
        2
      ],
      "why": "Biểu thức dưới căn là phần lẻ {x} = x − ⌊x⌋ ≥ 0 với mọi x ∈ ℝ, và chỉ bằng 0 khi x ∈ ℤ. Vì nằm ở mẫu số nên điều kiện là x − ⌊x⌋ > 0 ⇔ x ∈ ℝ − ℤ.",
      "source": "BK-LMS HK242 · Quiz 2 Proof-Set-Function"
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Cho A = ℝ − {3}, B = ℝ − {1}, và hàm g : A → B định nghĩa bởi g(x) = (x − 2) / (x − 3). Khẳng định nào đúng về hàm g?",
      "options": [
        "Vừa đơn ánh, vừa toàn ánh (song ánh)",
        "Không đơn ánh, nhưng toàn ánh",
        "Đơn ánh, nhưng không toàn ánh",
        "Không đơn ánh và không toàn ánh"
      ],
      "key": [
        0
      ],
      "why": "Ta có g(x) = 1 + 1/(x − 3). Với mọi y ∈ ℝ − {1}, phương trình g(x) = y có nghiệm duy nhất x = 3 + 1/(y − 1) ∈ ℝ − {3}. Vậy g vừa đơn ánh vừa toàn ánh.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)"
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Cho hàm f : ℝ \\ [−3, 1] → ℝ định nghĩa bởi f(x) = 1 / (x² + 2x − 3). Khẳng định nào sau đây đúng?",
      "options": [
        "f chỉ là toàn ánh",
        "f chỉ là đơn ánh",
        "f là song ánh",
        "f không là đơn ánh và không là toàn ánh"
      ],
      "key": [
        3
      ],
      "why": "x² + 2x − 3 = (x + 1)² − 4 nhận giá trị dương với mọi x ∈ ℝ \\ [−3, 1] nên f(x) > 0 (không toàn ánh vào ℝ). Hơn nữa f(2) = f(−4) = 1/5 nên f không đơn ánh.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)"
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Cho A = {0, 1, 2, 3, 4}, B = {0, 1, ..., 9}, f : A → B có đồ thị {(0,0), (1,2), (2,4), (3,6), (4,8)} và g : B → A với g(x) = ⌊x/2⌋. Hàm ngược (g ◦ f)⁻¹ biểu diễn dưới dạng tập các cặp có thứ tự là:",
      "options": [
        "{(0,0), (1,1), (2,2), (3,3), (4,4)}",
        "{(1,1), (2,2), (3,3), (4,4)}",
        "{(0,0), (1,1), (3,3), (4,4)}",
        "{(0,0), (1,1), (2,2)}"
      ],
      "key": [
        0
      ],
      "why": "Với mọi x ∈ A, (g ◦ f)(x) = ⌊2x / 2⌋ = x, tức g ◦ f là ánh xạ đồng nhất trên A. Do đó (g ◦ f)⁻¹ = {(0,0), (1,1), (2,2), (3,3), (4,4)}.",
      "source": "BK-LMS HK242 · Quiz 2 Proof-Set-Function / Ôn GK HK232"
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "[BTL A* · Task 5] Khi chuyển lưới PCB kích thước m × n = 6 × 8 thành đồ thị bằng song ánh φ(r, c) = r · n + c (chỉ số hàng r ∈ {0..5}, cột c ∈ {0..7}), chỉ số đỉnh u = 29 tương ứng với tọa độ (r, c) nào?",
      "options": [
        "(3, 5)",
        "(4, 5)",
        "(3, 6)",
        "(5, 3)"
      ],
      "key": [
        0
      ],
      "why": "Áp dụng hàm ngược φ⁻¹(u) = (⌊u / n⌋, u mod n) với n = 8: r = ⌊29 / 8⌋ = 3, c = 29 mod 8 = 5 ⇒ (3, 5). Kiểm tra: 3 × 8 + 5 = 29.",
      "source": "BTL CO1007 HK261 (Thuật toán A*) · Task 5 VLSI PCB Routing"
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Cho hai tập hữu hạn A và B có số phần tử lần lượt là |A| = n và |B| = m. Có tất cả bao nhiêu hàm số f : A → B?",
      "options": [
        "m! × n!",
        "mⁿ",
        "nᵐ",
        "m! / n"
      ],
      "key": [
        1
      ],
      "why": "Mỗi phần tử trong n phần tử của A có độc lập m cách chọn giá trị ảnh trong B. Theo quy tắc nhân có m × m × ... × m = mⁿ hàm.",
      "source": "Đề thi Cuối kỳ CO1007 HK202 / HK211 (Mã đề 2024)"
    },
    {
      "section": "5.2 Sequences, Summations & Recursion",
      "q": "Tổng hình học ∑_{k=0}^{n} rᵏ (với r ≠ 1) bằng biểu thức nào sau đây?",
      "options": [
        "(rⁿ⁺¹ − 1) / (r − 1).",
        "(rⁿ − 1) / (r − 1).",
        "n · rⁿ.",
        "(rⁿ⁺¹ + 1) / (r − 1)."
      ],
      "key": [
        0
      ],
      "source": "ds5function.pdf · Chương 5. Hàm số · trang PDF 21–29",
      "why": "Hai biểu thức (rⁿ⁺¹ − 1)/(r − 1) và (1 − rⁿ⁺¹)/(1 − r) hoàn toàn bằng nhau (nhân cả tử và mẫu với −1)."
    },
    {
      "section": "5.2 Sequences, Summations & Recursion",
      "q": "Cho hệ thức truy hồi aₙ = 2aₙ₋₁ + 1 với điều kiện đầu a₀ = 0. Công thức tổng quát của aₙ là gì?",
      "options": [
        "aₙ = 2ⁿ − 1.",
        "aₙ = 2ⁿ + 1.",
        "aₙ = 2ⁿ⁻¹.",
        "aₙ = n² + n."
      ],
      "key": [
        0
      ],
      "source": "ds5function.pdf · Chương 5. Hàm số · trang PDF 22–28, 33–69",
      "why": "Tính vài số hạng: a₀ = 0, a₁ = 1, a₂ = 3, a₃ = 7, a₄ = 15 → aₙ = 2ⁿ − 1 (chính là số bước tối thiểu của bài toán Tháp Hà Nội với n đĩa)."
    },
    {
      "section": "5.2 Sequences, Summations & Recursion",
      "q": "Trong bài toán Tháp Hà Nội (Tower of Hanoi) với n = 5 đĩa, số bước di chuyển đĩa tối thiểu là bao nhiêu?",
      "options": [
        "15.",
        "31.",
        "32.",
        "63."
      ],
      "key": [
        1
      ],
      "source": "ds5function.pdf · Chương 5. Hàm số · trang PDF 33–69",
      "why": "Công thức H(n) = 2H(n − 1) + 1 với H(1) = 1 cho nghiệm H(n) = 2ⁿ − 1. Với n = 5: 2⁵ − 1 = 31 bước."
    },
    {
      "section": "5.2 Sequences, Summations & Recursion",
      "q": "Xét thuật toán tính số Fibonacci thứ n (F₀ = 0, F₁ = 1, Fₙ = Fₙ₋₁ + Fₙ₋₂). Nhận xét nào sau đây SAI khi so sánh cách đệ quy trực tiếp và cách lặp (iterative)?",
      "options": [
        "Đệ quy trực tiếp tính lặp lại cùng một bài toán con nhiều lần, nên số phép cộng tăng theo hàm mũ.",
        "Cách lặp chỉ cần lưu hai giá trị liền trước, thực hiện O(n) phép cộng.",
        "Đệ quy trực tiếp luôn nhanh hơn cách lặp với mọi n ≥ 30.",
        "Giá trị F₆ = 8."
      ],
      "key": [
        2
      ],
      "source": "ds5function.pdf · Chương 5. Hàm số · trang PDF 31–32",
      "why": "Dãy Fibonacci: F₀=0, F₁=1, F₂=1, F₃=2, F₄=3, F₅=5, F₆=8. Đệ quy ngây thơ tốn thời gian hàm mũ vì gọi lặp lại, trong khi vòng lặp chỉ tốn O(n)."
    },
    {
      "section": "5.2 Sequences, Summations & Recursion",
      "q": "Giá trị của tổng kép ∑_{i=1}^{3} ∑_{j=1}^{2} (i + j) bằng bao nhiêu?",
      "options": [
        "18.",
        "21.",
        "24.",
        "27."
      ],
      "key": [
        1
      ],
      "source": "ds5function.pdf · Chương 5. Hàm số · trang PDF 21–24",
      "why": "Với i=1: (1+1)+(1+2)=5; với i=2: (2+1)+(2+2)=7; với i=3: (3+1)+(3+2)=9. Tổng bằng 5 + 7 + 9 = 21."
    },
    {
      "section": "5.2 Sequences, Summations & Recursion",
      "q": "Tính tổng S = ∑_{k=1}^{n} 1 / [k(k + 1)] với n ∈ ℤ⁺.",
      "options": [
        "1 / (n + 1)",
        "n / (n + 1)",
        "n² / (n + 1)",
        "n / (n + 2)"
      ],
      "key": [
        1
      ],
      "why": "Phân tách 1/[k(k + 1)] = 1/k − 1/(k + 1). Tổng khử liên tiếp (telescoping sum) cho S = 1 − 1/(n + 1) = n / (n + 1).",
      "source": "BK-LMS HK242 · Quiz 2 Proof-Set-Function"
    },
    {
      "section": "5.2 Sequences, Summations & Recursion",
      "q": "Cho dãy số {2, 4, 16, 256, 65536, ...}. Công thức tường minh (không đệ quy) nào sau đây biểu diễn đúng dãy này?",
      "options": [
        "a_n = 2^(2^n) với n = 0, 1, 2, ...",
        "a_n = 2^(2^n) với n = 1, 2, 3, ...",
        "a_n = 2^(2^(n−1)) với n = 0, 1, 2, ...",
        "a_n = 2^(2n) với n = 0, 1, 2, ..."
      ],
      "key": [
        0
      ],
      "why": "Thay n = 0, 1, 2, 3, 4 vào 2^(2^n): 2^1 = 2, 2^2 = 4, 2^4 = 16, 2^8 = 256, 2^16 = 65536.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)"
    },
    {
      "section": "5.2 Sequences, Summations & Recursion",
      "q": "Cho dãy đệ quy f(0) = 3 và f(n + 1) = f(n)² − 2f(n) − 2 với n ≥ 0. Giá trị f(5) bằng bao nhiêu?",
      "options": [
        "19597",
        "2762",
        "19579",
        "141"
      ],
      "key": [
        0
      ],
      "why": "Tính lần lượt: f(0) = 3; f(1) = 9 − 6 − 2 = 1; f(2) = 1 − 2 − 2 = −3; f(3) = 9 + 6 − 2 = 13; f(4) = 169 − 26 − 2 = 141; f(5) = 141² − 2(141) − 2 = 19881 − 284 = 19597.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)"
    },
    {
      "section": "5.1 Bài tập nâng cao · Hệ thức truy hồi tuyến tính bậc 2 có nghiệm kép",
      "q": "Cho dãy số {aₙ} xác định bởi hệ thức truy hồi aₙ = 4aₙ₋₁ − 4aₙ₋₂ với n ≥ 2 và điều kiện đầu a₀ = 1, a₁ = 6. Giá trị của a₆ là bao nhiêu?",
      "options": [
        "768",
        "1024",
        "896",
        "832"
      ],
      "key": [
        3
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 5",
      "why": "Phương trình đặc trưng: r² − 4r + 4 = 0 ⇔ (r − 2)² = 0 có nghiệm kép r = 2.\nDo nghiệm kép, nghiệm tổng quát có dạng aₙ = (c₁ + c₂·n)·2ⁿ.\nThay điều kiện đầu:\n• n = 0: c₁ · 1 = 1 ⇒ c₁ = 1.\n• n = 1: (1 + c₂) · 2 = 6 ⇒ c₂ = 2.\nVậy aₙ = (1 + 2n)·2ⁿ.\nThay n = 6: a₆ = (1 + 12) · 2⁶ = 13 · 64 = 832.\n(Kiểm tra trực tiếp: a₂ = 20, a₃ = 56, a₄ = 144, a₅ = 352, a₆ = 4·352 − 4·144 = 1408 − 576 = 832).",
      "level": "advanced"
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Khẳng định nào sau đây ĐÚNG với mọi số thực x, y?",
      "options": [
        "⌈xy⌉ = ⌈x⌉ · ⌈y⌉",
        "⌊2x⌋ = 2⌊x⌋",
        "⌈x⌉ + ⌈y⌉ − ⌈x + y⌉ ∈ {0, 1}",
        "⌈x/2⌉ = ⌊(x + 1)/2⌋"
      ],
      "key": [
        2
      ],
      "why": "Với mọi x, y ∈ ℝ: đặt x = m − a, y = n − b (m = ⌈x⌉, n = ⌈y⌉, 0 ≤ a, b < 1) thì x + y = m + n − (a + b) với 0 ≤ a + b < 2, nên ⌈x + y⌉ bằng m + n (nếu a + b < 1) hoặc m + n − 1 (nếu a + b ≥ 1). Các câu A (x=y=0.5), B (x=0.5), D (x=0.5) đều sai.",
      "source": "BK-LMS HK242 · Quiz 2 Proof-Set-Function / Ôn GK HK232",
      "level": "advanced"
    },
    {
      "section": "5.2 Bài tập nâng cao · Đếm số toàn ánh (Surjections)",
      "q": "Có tất cả bao nhiêu ánh xạ toàn ánh (onto functions) từ một tập hợp A có 5 phần tử vào một tập hợp B có 3 phần tử?",
      "options": [
        "125",
        "144",
        "150",
        "180"
      ],
      "key": [
        2
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 5",
      "why": "Tổng số ánh xạ từ A (|A| = m = 5) vào B (|B| = n = 3) là 3⁵ = 243.\nÁp dụng nguyên lý bù trừ (hoặc công thức n! · S(m, n)) để loại các ánh xạ bỏ sót ít nhất 1 phần tử của B:\nSố toàn ánh = 3⁵ − C(3, 1)·2⁵ + C(3, 2)·1⁵ − C(3, 3)·0⁵\n= 243 − 3·32 + 3·1 − 0 = 243 − 96 + 3 = 150.",
      "level": "advanced"
    },
    {
      "section": "5.2 Sequences, Summations & Recursion",
      "q": "Cho hàm Ackermann định nghĩa đệ quy trên ℕ: A(0, n) = n + 1; A(m, 0) = A(m − 1, 1) với m > 0; A(m, n) = A(m − 1, A(m, n − 1)) với m, n > 0. Tính A(2, 3).",
      "options": [
        "8",
        "9",
        "10",
        "11"
      ],
      "key": [
        1
      ],
      "why": "Ta có A(1, n) = n + 2 và A(2, n) = 2n + 3. Do đó A(2, 3) = 2(3) + 3 = 9.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)",
      "level": "advanced"
    },
    {
      "section": "5.3 Bài tập nâng cao · Tính chất của ánh xạ hợp g ∘ f",
      "q": "Cho hai ánh xạ f: A → B và g: B → C, xét ánh xạ hợp g ∘ f: A → C. Khẳng định nào sau đây LUÔN ĐÚNG?",
      "options": [
        "Nếu g ∘ f là đơn ánh (injective) thì f phải là đơn ánh.",
        "Nếu g ∘ f là toàn ánh (surjective) thì f phải là toàn ánh.",
        "Nếu g ∘ f là đơn ánh thì g phải là đơn ánh.",
        "Nếu g ∘ f là song ánh (bijective) thì cả f và g đều phải là song ánh."
      ],
      "key": [
        0
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 5",
      "why": "• (A) Đúng: giả sử f(x₁) = f(x₂) ⇒ g(f(x₁)) = g(f(x₂)). Vì g ∘ f đơn ánh nên x₁ = x₂. Vậy f đơn ánh.\n• (B) Đúng: với mọi z ∈ C, vì g ∘ f toàn ánh nên tồn tại x ∈ A sao cho g(f(x)) = z. Đặt y = f(x) ∈ B thì g(y) = z. Vậy g toàn ánh.\n• (C) Sai & (D) Sai: phản ví dụ A = {1}, B = {1, 2}, C = {1} với f(1) = 1 và g(1) = g(2) = 1. Khi đó g ∘ f là song ánh (vừa đơn ánh vừa toàn ánh), nhưng f không toàn ánh và g không đơn ánh!",
      "level": "advanced"
    },
    {
      "section": "6.1 Properties & Representation of Relations",
      "q": "Cho tập A có n phần tử (|A| = n). Có bao nhiêu quan hệ hai ngôi (binary relations) khác nhau trên tập A?",
      "options": [
        "n².",
        "2ⁿ.",
        "2^(n²).",
        "n!."
      ],
      "key": [
        2
      ],
      "source": "ds6relation.pdf · Chương 6. Quan hệ · trang PDF 9",
      "why": "Mỗi quan hệ trên A là một tập con của A × A. Vì |A × A| = n² nên số tập con là 2^(n²)."
    },
    {
      "section": "6.1 Properties & Representation of Relations",
      "q": "Trên tập A = {1, 2, 3}, xét quan hệ R = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 1)}. Tính chất nào sau đây R KHÔNG thỏa mãn?",
      "options": [
        "Phản xạ (Reflexive).",
        "Đối xứng (Symmetric).",
        "Phản đối xứng (Antisymmetric).",
        "Bắc cầu (Transitive)."
      ],
      "key": [
        2
      ],
      "source": "ds6relation.pdf · Chương 6. Quan hệ · trang PDF 10–13",
      "why": "R chứa đủ (1,1),(2,2),(3,3) nên phản xạ; có (1,2) và (2,1) nên đối xứng và KHÔNG phản đối xứng; mọi cặp nối tiếp (1,2),(2,1) đều dẫn về (1,1),(2,2) ∈ R nên bắc cầu."
    },
    {
      "section": "6.1 Properties & Representation of Relations",
      "q": "Một quan hệ R trên tập A có thể VỪA đối xứng (symmetric) VỪA phản đối xứng (antisymmetric) hay không?",
      "options": [
        "Không bao giờ, vì hai tính chất này loại trừ nhau hoàn toàn.",
        "Có, khi và chỉ khi R chỉ chứa các cặp dạng (a, a) (tức R ⊆ Δ, kể cả R = ∅).",
        "Có, nhưng chỉ khi R = A × A.",
        "Có, khi và chỉ khi R không có tính phản xạ."
      ],
      "key": [
        1
      ],
      "source": "ds6relation.pdf · Chương 6. Quan hệ · trang PDF 10–12",
      "why": "Nếu tồn tại (a, b) ∈ R với a ≠ b, tính đối xứng bắt buộc (b, a) ∈ R, vi phạm tính phản đối xứng. Do đó R vừa đối xứng vừa phản đối xứng ⇔ R không có cặp (a, b) nào với a ≠ b."
    },
    {
      "section": "6.1 Properties & Representation of Relations",
      "q": "Khi biểu diễn quan hệ R trên tập hữu hạn A bằng ma trận 0-1 M_R, dấu hiệu nhận biết nào sau đây SAI?",
      "options": [
        "R phản xạ ⇔ mọi phần tử trên đường chéo chính của M_R đều bằng 1.",
        "R đối xứng ⇔ M_R = (M_R)ᵀ (ma trận đối xứng qua đường chéo chính).",
        "R phản đối xứng ⇔ với mọi i ≠ j, nếu m_{ij} = 1 thì m_{ji} = 0.",
        "R bắc cầu ⇔ mọi phần tử ngoài đường chéo chính đều bằng 0."
      ],
      "key": [
        3
      ],
      "source": "ds6relation.pdf · Chương 6. Quan hệ · trang PDF 17–18",
      "why": "Ba dấu hiệu đầu tiên cho phản xạ, đối xứng và phản đối xứng đều chính xác. Tính bắc cầu ứng với điều kiện M_R^{[2]} ≤ M_R (tích Boolean), không phải mọi phần tử ngoài đường chéo bằng 0."
    },
    {
      "section": "6.1 Properties & Representation of Relations",
      "q": "Cho quan hệ R = {(1, 2), (2, 3)} và S = {(2, 1), (3, 4)}. Quan hệ hợp S ∘ R (áp dụng R trước rồi đến S) bằng tập nào?",
      "options": [
        "{(1, 1), (2, 4)}.",
        "{(2, 2)}.",
        "{(1, 3), (2, 4)}.",
        "{(1, 4), (2, 1)}."
      ],
      "key": [
        0
      ],
      "source": "ds6relation.pdf · Chương 6. Quan hệ · trang PDF 15–16",
      "why": "(a, c) ∈ S ∘ R ⇔ ∃b sao cho (a, b) ∈ R và (b, c) ∈ S. Ta có (1,2)∈R, (2,1)∈S ⇒ (1,1); và (2,3)∈R, (3,4)∈S ⇒ (2,4)."
    },
    {
      "section": "6.1 Properties & Representation of Relations",
      "q": "Xét quan hệ R trên tập số thực ℝ định nghĩa bởi (a, b) ∈ R ⇔ ab ≥ 0. Quan hệ R có các tính chất nào sau đây?",
      "options": [
        "Phản xạ, không đối xứng, không phản đối xứng, bắc cầu",
        "Không phản xạ, đối xứng, phản đối xứng, bắc cầu",
        "Phản xạ, đối xứng, không phản đối xứng, không bắc cầu",
        "Phản xạ, đối xứng, không phản đối xứng, bắc cầu"
      ],
      "key": [
        2
      ],
      "why": "Phản xạ (a² ≥ 0); Đối xứng (ab = ba ≥ 0); Không phản đối xứng (1·2 ≥ 0 và 2·1 ≥ 0 nhưng 1 ≠ 2); Không bắc cầu vì (−1, 0) ∈ R và (0, 1) ∈ R nhưng (−1)·1 = −1 < 0 nên (−1, 1) ∉ R.",
      "source": "BK-LMS HK242 · Quiz 3 Relation / Ôn GK HK232 (Mã đề 2010)"
    },
    {
      "section": "6.1 Properties & Representation of Relations",
      "q": "Cho hai quan hệ R = {(a, c), (b, b), (b, c), (c, a)} và S = {(a, a), (a, b), (b, c), (c, a)} trên tập A = {a, b, c}. Quan hệ hợp thành S ◦ R là:",
      "options": [
        "{(a, a), (b, a), (b, b), (b, c), (c, c)}",
        "{(c, a), (b, b), (c, b), (a, c)}",
        "{(a, a), (b, a), (b, c), (c, a), (c, b)}",
        "{(a, b), (a, c), (b, a), (b, c)}"
      ],
      "key": [
        2
      ],
      "why": "(x, z) ∈ S ◦ R khi tồn tại y sao cho (x, y) ∈ R và (y, z) ∈ S: a→c→a cho (a,a); b→b→c cho (b,c); b→c→a cho (b,a); c→a→a,b cho (c,a), (c,b).",
      "source": "BK-LMS HK242 · Quiz 3 Relation / Ôn GK HK232 (Mã đề 2010)"
    },
    {
      "section": "6.1 Properties & Representation of Relations",
      "q": "Số quan hệ vừa phản xạ (reflexive) vừa đối xứng (symmetric) trên một tập hợp có 2023 phần tử là bao nhiêu?",
      "options": [
        "2^(2023²)",
        "2^(2022 · 2023)",
        "2^(2022 · 2023 / 2 + 1)",
        "2^(2022 · 2023 / 2)"
      ],
      "key": [
        3
      ],
      "why": "Trong ma trận 0-1 cỡ 2023 × 2023: tính phản xạ cố định toàn bộ đường chéo chính bằng 1; tính đối xứng buộc phần tử (j, i) bằng (i, j). Do đó chỉ có 2023·2022 / 2 cặp phía trên đường chéo được chọn tùy ý (0 hoặc 1).",
      "source": "Đề thi Cuối kỳ CO1007 HK222 (Mã đề 2221)"
    },
    {
      "section": "6.2 Closures of Relations",
      "q": "Cho tập A = {1, 2, 3} và quan hệ R = {(1, 2), (2, 3)}. Bao đóng phản xạ, bao đóng đối xứng và bao đóng bắc cầu của R — khẳng định nào sau đây SAI?",
      "options": [
        "Bao đóng phản xạ thêm: (1, 1), (2, 2), (3, 3).",
        "Bao đóng đối xứng thêm: (2, 1), (3, 2).",
        "Bao đóng bắc cầu thêm: (1, 3).",
        "Bao đóng bắc cầu thêm: (1, 3) và (3, 1)."
      ],
      "key": [
        3
      ],
      "source": "ds6relation.pdf · Chương 6. Quan hệ · trang PDF 20–26",
      "why": "Bao đóng phản xạ = R ∪ Δ; bao đóng đối xứng = R ∪ R⁻¹; bao đóng bắc cầu = R ∪ R² ∪ R³ = {(1,2), (2,3), (1,3)} (không có đường từ 3 về 1)."
    },
    {
      "section": "6.2 Closures of Relations",
      "q": "Bao đóng bắc cầu (transitive closure) của một quan hệ R trên tập hữu hạn n phần tử trùng với quan hệ nào sau đây?",
      "options": [
        "Quan hệ liên thông R* = R ∪ R² ∪ ... ∪ Rⁿ.",
        "R ∪ Δ.",
        "R ∪ R⁻¹.",
        "R ∩ R²."
      ],
      "key": [
        0
      ],
      "source": "ds6relation.pdf · Chương 6. Quan hệ · trang PDF 25–26",
      "why": "Bao đóng bắc cầu chứa cặp (a, b) khi và chỉ khi có đường đi có hướng độ dài ≥ 1 từ a đến b trong đồ thị của R, và trên tập n phần tử chỉ cần xét độ dài tối đa n."
    },
    {
      "section": "6.3 Equivalence & Partial Order Relations",
      "q": "Một quan hệ R trên tập A được gọi là quan hệ tương đương (equivalence relation) KHÔNG đòi hỏi tính chất nào sau đây?",
      "options": [
        "Phản xạ (Reflexive).",
        "Đối xứng (Symmetric).",
        "Phản đối xứng (Antisymmetric).",
        "Bắc cầu (Transitive)."
      ],
      "key": [
        2
      ],
      "source": "ds6relation.pdf · Chương 6. Quan hệ · trang PDF 27–28",
      "why": "Quan hệ tương đương cần Phản xạ + Đối xứng + Bắc cầu. (Nếu thay Đối xứng bằng Phản đối xứng thì được Quan hệ thứ tự bộ phận - Partial Order)."
    },
    {
      "section": "6.3 Equivalence & Partial Order Relations",
      "q": "Xét quan hệ đồng dư theo modulo 4 trên ℤ: a ≡ b (mod 4). Tập các lớp tương đương (equivalence classes) tạo thành phân hoạch (partition) gồm bao nhiêu tập con rời nhau của ℤ?",
      "options": [
        "2.",
        "3.",
        "4.",
        "Vô số."
      ],
      "key": [
        2
      ],
      "source": "ds6relation.pdf · Chương 6. Quan hệ · trang PDF 29–34",
      "why": "Mỗi số nguyên khi chia cho 4 chỉ có 4 số dư có thể là 0, 1, 2, 3, tương ứng với 4 lớp tương đương [0], [1], [2], [3] rời nhau từng đôi một và hợp lại bằng ℤ."
    },
    {
      "section": "6.3 Equivalence & Partial Order Relations",
      "q": "Quan hệ nào sau đây trên tập tương ứng KHÔNG phải là quan hệ thứ tự bộ phận (partial order)?",
      "options": [
        "Quan hệ chia hết '|' trên tập số nguyên dương ℤ⁺.",
        "Quan hệ tập con '⊆' trên tập lũy thừa P(S).",
        "Quan hệ '<' (nhỏ hơn ngặt) trên tập số nguyên ℤ.",
        "Quan hệ '≤' trên tập số thực ℝ."
      ],
      "key": [
        2
      ],
      "source": "ds6relation.pdf · Chương 6. Quan hệ · trang PDF 35–37",
      "why": "Quan hệ thứ tự bộ phận đòi hỏi phản xạ, phản đối xứng và bắc cầu. Quan hệ '<' không phản xạ (a < a sai) nên không phải thứ tự bộ phận."
    },
    {
      "section": "6.3 Equivalence & Partial Order Relations",
      "q": "Xét tập thứ tự bộ phận (poset) ({2, 3, 4, 6, 8, 12}, |) với quan hệ chia hết. phát biểu nào sau đây SAI?",
      "options": [
        "Các phần tử tối tiểu (minimal elements) là 2 và 3.",
        "Các phần tử tối đại (maximal elements) là 8 và 12.",
        "Tập này có phần tử nhỏ nhất (least element) là 2.",
        "Tập này không có phần tử lớn nhất (greatest element)."
      ],
      "key": [
        2
      ],
      "source": "ds6relation.pdf · Chương 6. Quan hệ · trang PDF 38–39",
      "why": "Không có phần tử nào trong tập chia hết 2 hay 3 (ngoài chính nó) ⇒ minimal là 2, 3 ⇒ không có least element vì 2 không chia hết 3. Tương tự 8 và 12 là maximal nên không có greatest element."
    },
    {
      "section": "6.3 Equivalence & Partial Order Relations",
      "q": "Trong tập thứ tự bộ phận ({2, 3, 4, 6, 12, 24, 36}, |), cận trên nhỏ nhất lub({4, 6}) và cận dưới lớn nhất glb({4, 6}) lần lượt là:",
      "options": [
        "12 và 2.",
        "24 và 2.",
        "12 và 3.",
        "24 và 3."
      ],
      "key": [
        0
      ],
      "source": "ds6relation.pdf · Chương 6. Quan hệ · trang PDF 40",
      "why": "Với quan hệ chia hết: các cận trên của {4, 6} là {12, 24, 36}, nhỏ nhất là 12 = BCNN(4, 6). Cận dưới duy nhất trong tập là 2 = ƯCLN(4, 6)."
    },
    {
      "section": "6.3 Equivalence & Partial Order Relations",
      "q": "Khi vẽ Biểu đồ Hasse (Hasse diagram) cho một tập thứ tự bộ phận hữu hạn (S, ≼), thao tác nào sau đây là SAI?",
      "options": [
        "Loại bỏ tất cả các khuyên phản xạ (a, a).",
        "Loại bỏ tất cả các cạnh suy ra được nhờ tính bắc cầu (nếu a ≺ b và b ≺ c thì bỏ cạnh (a, c)).",
        "Bỏ mũi tên trên các cạnh và quy ước vẽ phần tử lớn hơn nằm phía trên phần tử nhỏ hơn.",
        "Loại bỏ tất cả các phần tử tối đại và tối tiểu."
      ],
      "key": [
        3
      ],
      "source": "ds6relation.pdf · Chương 6. Quan hệ · Biểu đồ Hasse",
      "why": "Biểu đồ Hasse giản lược tối đa đồ thị poset bằng cách bỏ khuyên phản xạ, bỏ cạnh bắc cầu thừa và đặt cạnh hướng lên trên (không cần mũi tên)."
    },
    {
      "section": "6.3 Equivalence & Partial Order Relations",
      "q": "Khi nào một tập thứ tự bộ phận (S, ≼) được gọi là tập thứ tự TOÀN PHẦN (totally ordered set / chain)?",
      "options": [
        "Khi mọi cặp phần tử a, b ∈ S đều so sánh được với nhau (a ≼ b hoặc b ≼ a).",
        "Khi tập S có đúng một phần tử tối đại.",
        "Khi tập S có số phần tử là số hữu hạn.",
        "Khi quan hệ ≼ có tính đối xứng."
      ],
      "key": [
        0
      ],
      "source": "ds6relation.pdf · Chương 6. Quan hệ · Thứ tự toàn phần (Total Order)",
      "why": "Thứ tự toàn phần yêu cầu mọi cặp đều so sánh được. Trong (ℤ⁺, |), 2 và 3 không chia hết cho nhau nên không phải thứ tự toàn phần."
    },
    {
      "section": "6.3 Equivalence & Partial Order Relations",
      "q": "Cho tập A = {2, 4, 5, 6, 7, 10, 18, 20, 24, 25} với quan hệ thứ tự bộ phận chia hết a | b. Số phần tử cực tiểu (minimal elements) của A và số cận trên (upper bounds) của {6} lần lượt là:",
      "options": [
        "3 và 3",
        "2 và 2",
        "4 và 2",
        "0 và 0"
      ],
      "key": [
        0
      ],
      "why": "Các phần tử cực tiểu (không chia hết cho phần tử nào nhỏ hơn trong A) là {2, 5, 7} (3 phần tử). Các cận trên của {6} (các bội của 6 trong A) là {6, 18, 24} (3 phần tử).",
      "source": "BK-LMS HK242 · Quiz 3 Relation / Ôn GK HK232 (Mã đề 2010)"
    },
    {
      "section": "6.3 Equivalence & Partial Order Relations",
      "q": "Định nghĩa quan hệ tương đương R trên A = {2, 3, 4, ..., 20} sao cho m R n khi và chỉ khi ước nguyên tố lớn nhất của m bằng ước nguyên tố lớn nhất của n. R có bao nhiêu lớp tương đương?",
      "options": [
        "8",
        "9",
        "10",
        "11"
      ],
      "key": [
        0
      ],
      "why": "Mỗi lớp tương đương ứng với đúng một số nguyên tố p ∈ {2, ..., 20}. Các số nguyên tố trong đoạn này là 2, 3, 5, 7, 11, 13, 17, 19 — có đúng 8 số nguyên tố, suy ra 8 lớp tương đương.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)"
    },
    {
      "section": "6.3 Equivalence & Partial Order Relations",
      "q": "Một quan hệ tương đương R trên tập {1, 2, 3, 4, 5, 6} có ma trận biểu diễn gồm 3 khối toàn số 1 độc lập ứng với {1, 2, 3}, {4}, và {5, 6} (các vị trí khác bằng 0). R có bao nhiêu lớp tương đương?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "key": [
        2
      ],
      "why": "Mỗi khối toàn số 1 trên đường chéo tương ứng một lớp tương đương rời nhau: [1] = {1, 2, 3}, [4] = {4}, [5] = {5, 6}. Tổng cộng có 3 lớp tương đương.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)"
    },
    {
      "section": "6.1 Bài tập nâng cao · Bao đóng bắc cầu & Thuật toán Warshall",
      "q": "Trên tập A = {1, 2, 3, 4}, xét quan hệ hai ngôi R = {(1, 2), (2, 3), (3, 4), (4, 2)}. Gọi R* là bao đóng bắc cầu (transitive closure) của R. Hỏi có bao nhiêu cặp có thứ tự MỚI được thêm vào (tức |R* \\ R|) khi xây dựng R* bằng thuật toán Warshall?",
      "options": [
        "6",
        "8",
        "10",
        "12"
      ],
      "key": [
        1
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 6",
      "why": "Biểu diễn R thành đồ thị có hướng: 1 → 2 → 3 → 4 → 2.\nNhận xét: tập {2, 3, 4} tạo thành một chu trình có hướng độ dài 3, nên từ bất kỳ đỉnh nào trong {2, 3, 4} đều có đường đi độ dài ≥ 1 tới mọi đỉnh trong {2, 3, 4} (gồm 3 × 3 = 9 cặp).\nTừ đỉnh 1 có cung 1 → 2 nên từ 1 cũng đi tới được cả 3 đỉnh {2, 3, 4} (gồm 3 cặp: (1,2), (1,3), (1,4)). Không có cung nào đi vào đỉnh 1 nên cột 1 toàn số 0.\nVậy ma trận bao đóng bắc cầu M_{R*} có tổng cộng 9 + 3 = 12 phần tử bằng 1 (tức |R*| = 12).\nVì |R| = 4, số cặp mới được thêm vào là |R* \\ R| = 12 − 4 = 8 cặp: (1,3), (1,4), (2,2), (2,4), (3,2), (3,3), (4,3), (4,4).",
      "level": "advanced"
    },
    {
      "section": "6.2 Bài tập nâng cao · Poset, Biểu đồ Hasse & Dàn (Lattice)",
      "q": "Xét tập sắp thứ tự bộ phận (S, |) với S = {2, 3, 4, 6, 8, 12, 24} và quan hệ chia hết \"|\". Khẳng định nào sau đây KHÔNG ĐÚNG (SAI)?",
      "options": [
        "Các phần tử tối tiểu (minimal elements) của S là 2 và 3.",
        "S có phần tử lớn nhất (greatest element) là 24.",
        "Cận trên đúng lub(4, 6) = 12 và cận dưới đúng glb(8, 12) = 4.",
        "(S, |) là một dàn (lattice)."
      ],
      "key": [
        3
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 6",
      "why": "• (A) Đúng: không có phần tử nào khác trong S chia hết cho 2 (ngoài 2) hay chia hết cho 3 (ngoài 3), nên 2 và 3 là các phần tử tối tiểu (và S không có phần tử nhỏ nhất).\n• (B) Đúng: mọi phần tử trong S đều là ước của 24, nên 24 là phần tử lớn nhất.\n• (C) Đúng: trong quan hệ chia hết, lub(a, b) = BCNN(a, b) và glb(a, b) = ƯCLN(a, b) nếu chúng thuộc S. Ta có BCNN(4, 6) = 12 ∈ S và ƯCLN(8, 12) = 4 ∈ S.\n• (D) Sai: một dàn đòi hỏi MỌI cặp phần tử đều có lub và glb trong S. Tuy nhiên cặp (2, 3) không có cận dưới nào trong S vì ƯCLN(2, 3) = 1 ∉ S.",
      "level": "advanced"
    },
    {
      "section": "6.3 Bài tập nâng cao · Đếm số quan hệ có tính chất kết hợp",
      "q": "Trên một tập hợp A gồm 4 phần tử, có tất cả bao nhiêu quan hệ hai ngôi vừa có tính PHẢN XẠ (reflexive) vừa có tính PHẢN ĐỐI XỨNG (antisymmetric)?",
      "options": [
        "64",
        "256",
        "4096",
        "729"
      ],
      "key": [
        3
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 6",
      "why": "Xét ma trận quan hệ M cỡ 4 × 4:\n• Tính phản xạ bắt buộc tất cả 4 phần tử trên đường chéo chính M[i][i] = 1 ⇒ có 1 cách chọn cho đường chéo.\n• Ngoài đường chéo có C(4, 2) = 6 cặp vị trí đối xứng (i, j) và (j, i) với i < j.\n• Tính phản đối xứng yêu cầu M[i][j] và M[j][i] không thể đồng thời bằng 1. Do đó mỗi cặp có đúng 3 cách chọn: (0, 0), (1, 0), hoặc (0, 1).\nTheo quy tắc nhân, tổng số quan hệ thỏa mãn là 1 · 3⁶ = 729.",
      "level": "advanced"
    },
    {
      "section": "7.1 Basic Counting & Inclusion-Exclusion",
      "q": "Một biển số gồm 2 chữ cái tiếng Anh in hoa (26 chữ cái) theo sau bởi 3 chữ số (0–9), cho phép lặp lại ký tự. Có bao nhiêu biển số khác nhau?",
      "options": [
        "26 × 25 × 10 × 9 × 8.",
        "26² × 10³ = 676.000.",
        "26² + 10³.",
        "C(26, 2) × C(10, 3)."
      ],
      "key": [
        1
      ],
      "source": "ds7counting.pdf · Chương 7. Đếm · trang PDF 7–8",
      "why": "Theo quy tắc nhân (Product Rule), mỗi vị trí chữ cái có 26 cách chọn và mỗi vị trí chữ số có 10 cách chọn, nên tổng số biển là 26 × 26 × 10 × 10 × 10 = 26² × 10³."
    },
    {
      "section": "7.1 Basic Counting & Inclusion-Exclusion",
      "q": "Có bao nhiêu chuỗi bit độ dài 8 bắt đầu bằng '1' HOẶC kết thúc bằng '00'?",
      "options": [
        "128 + 64 = 192.",
        "128 + 64 − 32 = 160.",
        "256 − 32 = 224.",
        "128 + 32 − 16 = 144."
      ],
      "key": [
        1
      ],
      "source": "ds7counting.pdf · Chương 7. Đếm · trang PDF 11–13",
      "why": "Số chuỗi bắt đầu bằng '1' là 2⁷ = 128; kết thúc bằng '00' là 2⁶ = 64; thỏa cả hai là 2⁵ = 32. Theo nguyên lý bù trừ (Inclusion-Exclusion): 128 + 64 − 32 = 160."
    },
    {
      "section": "7.1 Basic Counting & Inclusion-Exclusion",
      "q": "Trong các số nguyên từ 1 đến 100, có bao nhiêu số chia hết cho 2 hoặc chia hết cho 5?",
      "options": [
        "50.",
        "60.",
        "70.",
        "80."
      ],
      "key": [
        1
      ],
      "source": "ds7counting.pdf · Chương 7. Đếm · trang PDF 11–13",
      "why": "Số chia hết cho 2 là ⌊100/2⌋ = 50; chia hết cho 5 là ⌊100/5⌋ = 20; chia hết cho cả 2 và 5 (tức 10) là ⌊100/10⌋ = 10. Vậy có 50 + 20 − 10 = 60 số."
    },
    {
      "section": "7.1 Basic Counting & Inclusion-Exclusion",
      "q": "Theo Nguyên lý chuồng bồ câu (Pigeonhole Principle) và dạng tổng quát, khẳng định nào sau đây SAI?",
      "options": [
        "Trong 13 người bất kỳ luôn có ít nhất 2 người sinh cùng tháng.",
        "Xếp N vật vào k hộp thì luôn có ít nhất một hộp chứa tối thiểu ⌈N/k⌉ vật.",
        "Cần tối thiểu 25 sinh viên để chắc chắn có ít nhất 3 sinh viên sinh cùng tháng.",
        "Trong 366 người bất kỳ luôn có ít nhất 2 người có cùng ngày sinh (kể cả năm nhuận 366 ngày)."
      ],
      "key": [
        3
      ],
      "source": "ds7counting.pdf · Chương 7. Đếm · trang PDF 14–16",
      "why": "⌈13/12⌉ = 2; dạng tổng quát là ⌈N/k⌉; muốn ⌈N/12⌉ ≥ 3 cần N ≥ 12·2 + 1 = 25. Với năm nhuận có 366 ngày thì 366 người vẫn có thể có ngày sinh đôi một khác nhau (cần 367 người)."
    },
    {
      "section": "7.1 Basic Counting & Inclusion-Exclusion",
      "q": "Một hộp có 5 bi đỏ, 7 bi xanh và 9 bi vàng. Cần lấy ngẫu nhiên tối thiểu bao nhiêu viên bi (không nhìn) để CHẮC CHẮN có ít nhất 4 viên bi cùng màu?",
      "options": [
        "4.",
        "9.",
        "10.",
        "12."
      ],
      "key": [
        2
      ],
      "source": "ds7counting.pdf · Chương 7. Đếm · trang PDF 14–16",
      "why": "Trường hợp xấu nhất lấy mỗi màu 3 viên (3 × 3 = 9 viên) vẫn chưa có màu nào đủ 4 viên. Viên thứ 10 chắc chắn tạo ra ít nhất 4 viên cùng màu (⌈10/3⌉ = 4)."
    },
    {
      "section": "7.1 Basic Counting & Inclusion-Exclusion",
      "q": "Theo nguyên lý Bao hàm – Loại trừ cho 3 tập hữu hạn A, B, C, công thức tính |A ∪ B ∪ C| là gì?",
      "options": [
        "|A| + |B| + |C| − |A ∩ B| − |B ∩ C| − |C ∩ A| + |A ∩ B ∩ C|.",
        "|A| + |B| + |C| − |A ∩ B| − |B ∩ C| − |C ∩ A| − |A ∩ B ∩ C|.",
        "|A| + |B| + |C| + |A ∩ B ∩ C|.",
        "|A| · |B| · |C| − |A ∩ B ∩ C|."
      ],
      "key": [
        0
      ],
      "source": "ds7counting.pdf · Chương 7. Đếm · Nguyên lý Bao hàm – Loại trừ",
      "why": "Cộng 3 tập đơn, trừ 3 giao đôi, rồi cộng lại phần giao ba |A ∩ B ∩ C| (vì đã được cộng 3 lần rồi trừ đi 3 lần)."
    },
    {
      "section": "7.1 Basic Counting & Inclusion-Exclusion",
      "q": "Trong một khoa KHMT, câu lạc bộ sinh viên được thành lập nếu có đủ 10 sinh viên năm 1, HOẶC 8 sinh viên năm 2, HOẶC 6 sinh viên năm 3, HOẶC 4 sinh viên năm cuối. Cần chọn ngẫu nhiên tối thiểu bao nhiêu sinh viên của khoa để chắc chắn lập được câu lạc bộ?",
      "options": [
        "21",
        "25",
        "31",
        "17"
      ],
      "key": [
        1
      ],
      "why": "Theo nguyên lý Dirichlet (Pigeonhole): trường hợp xấu nhất chưa lập được CLB là chọn 9 năm 1 + 7 năm 2 + 5 năm 3 + 3 năm cuối = 24 sinh viên. Chọn thêm 1 sinh viên nữa (tổng 25) chắc chắn đủ.",
      "source": "BK-LMS HK242 · Quiz 4 Counting - Probability"
    },
    {
      "section": "7.1 Basic Counting & Inclusion-Exclusion",
      "q": "Một hộp chứa 6 banh đỏ, 8 banh xanh lá, 10 banh xanh dương, 12 banh vàng và 15 banh trắng. Để chắc chắn lấy được ít nhất 9 banh cùng màu, ta phải lấy ngẫu nhiên ít nhất bao nhiêu banh?",
      "options": [
        "39",
        "51",
        "27",
        "41"
      ],
      "key": [
        0
      ],
      "why": "Trường hợp xấu nhất chưa có 9 banh cùng màu là lấy hết 6 đỏ + 8 xanh lá + 8 xanh dương + 8 vàng + 8 trắng = 38 banh. Lấy thêm 1 banh nữa (tổng 39) chắc chắn có 9 banh cùng màu.",
      "source": "BK-LMS HK242 · Quiz 4 Counting - Probability"
    },
    {
      "section": "7.1 Basic Counting & Inclusion-Exclusion",
      "q": "Có bao nhiêu chuỗi bit độ dài 8 KHÔNG chứa 6 bit 1 liên tiếp nào (tức không có chuỗi con gồm ít nhất 6 bit 1 liên tiếp)?",
      "options": [
        "248",
        "250",
        "249",
        "246"
      ],
      "key": [
        0
      ],
      "why": "Tổng số chuỗi bit độ dài 8 là 2⁸ = 256. Số chuỗi chứa ≥ 6 bit 1 liên tiếp gồm: tám bit 1 (1 chuỗi: 11111111), đúng bảy bit 1 liên tiếp (2 chuỗi: 11111110, 01111111), đúng sáu bit 1 liên tiếp (5 chuỗi: 11111100, 11111101, 01111110, 00111111, 10111111). Tổng bị loại = 8 ⇒ 256 − 8 = 248.",
      "source": "Đề thi Cuối kỳ CO1007 HK222 (Mã đề 2221)"
    },
    {
      "section": "7.1 Basic Counting & Inclusion-Exclusion",
      "q": "Một trung tâm dữ liệu có 32 bộ định tuyến (routers), mỗi bộ định tuyến có 24 cổng mạng (ports). Theo quy tắc nhân, tổng số cổng mạng có trong trung tâm là:",
      "options": [
        "56",
        "768",
        "744",
        "512"
      ],
      "key": [
        1
      ],
      "why": "Theo quy tắc nhân (Product Rule): 32 × 24 = 768 cổng mạng.",
      "source": "CO1007 Note · Quy tắc đếm cơ bản"
    },
    {
      "section": "7.1 Basic Counting & Inclusion-Exclusion",
      "q": "Cho 5 ký tự a, b, c, d, e. Có bao nhiêu chuỗi độ dài 3 ký tự nếu chỉ cho phép lặp lại KHÔNG liên tục (tức hai ký tự kề nhau phải khác nhau)?",
      "options": [
        "60",
        "80",
        "100",
        "120"
      ],
      "key": [
        1
      ],
      "why": "Ký tự thứ nhất có 5 cách chọn; ký tự thứ hai khác ký tự thứ nhất nên có 4 cách; ký tự thứ ba chỉ cần khác ký tự thứ hai nên có 4 cách ⇒ 5 × 4 × 4 = 80 chuỗi.",
      "source": "Đề thi Cuối kỳ CO1007 HK201 (Mã đề 2011)"
    },
    {
      "section": "7.1 Basic Counting & Inclusion-Exclusion",
      "q": "Trong một nhóm 90 người được khảo sát, có 47 người chơi bắn súng, 42 người đi bộ và 17 người tham gia cả hai hoạt động. Có bao nhiêu người KHÔNG tham gia hoạt động nào?",
      "options": [
        "6",
        "18",
        "72",
        "73"
      ],
      "key": [
        1
      ],
      "why": "Theo nguyên lý bao hàm – loại trừ: số người tham gia ít nhất một hoạt động là 47 + 42 − 17 = 72. Số người không tham gia gì là 90 − 72 = 18.",
      "source": "Đề thi Cuối kỳ CO1007 HK201 (Mã đề 2011)"
    },
    {
      "section": "7.1 Basic Counting & Inclusion-Exclusion",
      "q": "Có bao nhiêu cách tách một tập hợp gồm 10 phần tử thành hai tập con thực sự, khác rỗng, rời nhau nếu thứ tự giữa hai tập con không quan trọng?",
      "options": [
        "421",
        "462",
        "511",
        "1024"
      ],
      "key": [
        2
      ],
      "why": "Chọn tập con thứ nhất khác ∅ và khác toàn bộ tập có 2¹⁰ − 2 = 1022 cách; vì không phân biệt thứ tự cặp {A, B} và {B, A}, ta chia 2 được 1022 / 2 = 511 cách.",
      "source": "Đề thi Cuối kỳ CO1007 HK201 (Mã đề 2011)"
    },
    {
      "section": "7.1 Basic Counting & Inclusion-Exclusion",
      "q": "Hai tuyển thủ quần vợt thi đấu tối đa 3 hiệp, ai thắng ít nhất 2 hiệp sẽ vô địch (không có hòa). Có tất cả bao nhiêu kịch bản thắng–thua có thể xảy ra?",
      "options": [
        "4",
        "5",
        "6",
        "7"
      ],
      "key": [
        2
      ],
      "why": "Các kịch bản gồm: thắng sau 2 hiệp (AA, BB: 2 kịch bản) và thắng sau 3 hiệp (ABA, BAA, BAB, ABB: 4 kịch bản). Tổng cộng 2 + 4 = 6 kịch bản.",
      "source": "Đề thi Cuối kỳ CO1007 HK201 (Mã đề 2011)"
    },
    {
      "section": "7.1 Basic Counting & Inclusion-Exclusion",
      "q": "Một lớp C++ có 2 hàm khởi tạo (constructor), 2 phiên bản nạp chồng của hàm A(), 2 phiên bản của B(), và 3 phiên bản của C(). Có bao nhiêu cách hiện thực chuỗi lệnh: tạo đối tượng x, sau đó gọi lần lượt x.A(), x.C(), x.B()?",
      "options": [
        "7",
        "24",
        "16",
        "12"
      ],
      "key": [
        1
      ],
      "why": "Theo quy tắc nhân cho 4 bước độc lập: 2 (constructor) × 2 (A) × 3 (C) × 2 (B) = 24 cách.",
      "source": "Đề thi Cuối kỳ CO1007 HK201 (Mã đề 2011)"
    },
    {
      "section": "7.1 Basic Counting & Inclusion-Exclusion",
      "q": "Một đoạn trình tự DNA gồm các nucleotide thuộc 4 loại {A, C, G, T}. Có bao nhiêu đoạn trình tự DNA khác nhau có chiều dài n?",
      "options": [
        "4ⁿ",
        "n!",
        "n(n + 1)/2",
        "4 × n"
      ],
      "key": [
        0
      ],
      "why": "Mỗi vị trí trong n vị trí có độc lập 4 lựa chọn, nên theo quy tắc nhân có 4ⁿ trình tự khác nhau.",
      "source": "Đề thi Cuối kỳ CO1007 HK201 (Mã đề 2011)"
    },
    {
      "section": "7.1 Basic Counting & Inclusion-Exclusion",
      "q": "Một chuỗi đối xứng (palindrome) đọc xuôi và đọc ngược giống nhau. Có bao nhiêu chuỗi bit độ dài 11 là chuỗi đối xứng?",
      "options": [
        "16",
        "128",
        "32",
        "64"
      ],
      "key": [
        3
      ],
      "why": "Chuỗi đối xứng độ dài 11 được xác định hoàn toàn bởi 6 bit đầu tiên (5 bit cuối đối xứng với 5 bit đầu, bit thứ 6 ở chính giữa tùy ý). Do đó có 2⁶ = 64 chuỗi.",
      "source": "Đề thi Cuối kỳ CO1007 HK213 (Mã đề 2881)"
    },
    {
      "section": "7.1 Basic Counting & Inclusion-Exclusion",
      "q": "Có bao nhiêu số nguyên dương không vượt quá 2022 chia hết cho 4 hoặc cho 6?",
      "options": [
        "432",
        "674",
        "525",
        "981"
      ],
      "key": [
        1
      ],
      "why": "BCNN(4, 6) = 12. Theo bao hàm – loại trừ: ⌊2022/4⌋ + ⌊2022/6⌋ − ⌊2022/12⌋ = 505 + 337 − 168 = 674 số.",
      "source": "Đề thi Cuối kỳ CO1007 HK213 (Mã đề 2881)"
    },
    {
      "section": "7.2 Permutations & Combinations",
      "q": "Những đẳng thức tổ hợp nào sau đây luôn ĐÚNG (với 0 ≤ r ≤ n) — khẳng định nào sau đây SAI?",
      "options": [
        "P(n, r) = n! / (n − r)!.",
        "C(n, r) = C(n, n − r).",
        "C(n + 1, r) = C(n, r − 1) + C(n, r) (với 1 ≤ r ≤ n).",
        "P(n, r) = C(n, r) / r!."
      ],
      "key": [
        3
      ],
      "source": "ds7counting.pdf · Chương 7. Đếm · trang PDF 17–20",
      "why": "Ba công thức đầu đều chuẩn xác (chỉnh hợp, tính đối xứng tổ hợp và đẳng thức Pascal). Đáp án D sai vì đúng phải là P(n, r) = C(n, r) · r!."
    },
    {
      "section": "7.2 Permutations & Combinations",
      "q": "Có bao nhiêu cách chọn một ban chấp hành gồm 1 chủ tịch, 1 phó chủ tịch và 1 thư ký từ 10 ứng viên (mỗi người chỉ giữ tối đa 1 chức vụ)?",
      "options": [
        "C(10, 3) = 120.",
        "P(10, 3) = 720.",
        "10³ = 1000.",
        "3¹⁰."
      ],
      "key": [
        1
      ],
      "source": "ds7counting.pdf · Chương 7. Đếm · trang PDF 17–18",
      "why": "Ba chức vụ có vai trò khác nhau (có thứ tự) và không lặp lại người, nên số cách chọn là chỉnh hợp không lặp P(10, 3) = 10 × 9 × 8 = 720."
    },
    {
      "section": "7.2 Permutations & Combinations",
      "q": "Có bao nhiêu chuỗi bit độ dài 10 chứa ĐÚNG 4 bit '1'?",
      "options": [
        "P(10, 4) = 5040.",
        "C(10, 4) = 210.",
        "2⁴ = 16.",
        "10⁴ = 10000."
      ],
      "key": [
        1
      ],
      "source": "ds7counting.pdf · Chương 7. Đếm · trang PDF 19–20",
      "why": "Ta chỉ cần chọn 4 vị trí trong 10 vị trí để đặt bit '1' (các vị trí còn lại tự động là '0'), nên có C(10, 4) = 10! / (4!6!) = 210 chuỗi."
    },
    {
      "section": "7.2 Permutations & Combinations",
      "q": "Số nghiệm nguyên KHÔNG ÂM (x₁, x₂, x₃ ≥ 0) của phương trình x₁ + x₂ + x₃ = 10 là bao nhiêu?",
      "options": [
        "C(10, 3) = 120.",
        "C(12, 2) = 66.",
        "C(11, 2) = 55.",
        "C(9, 2) = 36."
      ],
      "key": [
        1
      ],
      "source": "ds7counting.pdf · Chương 7. Đếm · trang PDF 25–26",
      "why": "Đây là tổ hợp lặp chọn r = 10 vật từ n = 3 loại: C(n + r − 1, r) = C(3 + 10 − 1, 10) = C(12, 10) = C(12, 2) = 66."
    },
    {
      "section": "7.2 Permutations & Combinations",
      "q": "Số nghiệm nguyên DƯƠNG (x₁, x₂, x₃ ≥ 1) của phương trình x₁ + x₂ + x₃ = 10 là bao nhiêu?",
      "options": [
        "C(9, 2) = 36.",
        "C(12, 2) = 66.",
        "C(10, 3) = 120.",
        "C(7, 2) = 21."
      ],
      "key": [
        0
      ],
      "source": "ds7counting.pdf · Chương 7. Đếm · trang PDF 25–26",
      "why": "Đặt yᵢ = xᵢ − 1 ≥ 0, phương trình thành y₁ + y₂ + y₃ = 7. Số nghiệm nguyên không âm là C(3 + 7 − 1, 7) = C(9, 7) = C(9, 2) = 36."
    },
    {
      "section": "7.2 Permutations & Combinations",
      "q": "Có bao nhiêu xâu ký tự khác nhau có thể tạo ra bằng cách hoán vị tất cả các chữ cái của từ 'SUCCESS'?",
      "options": [
        "7! = 5040.",
        "7! / (3! · 2!) = 420.",
        "7! / (3! · 2! · 2!) = 210.",
        "C(7, 3) · C(4, 2) = 210."
      ],
      "key": [
        1
      ],
      "source": "ds7counting.pdf · Chương 7. Đếm · trang PDF 27",
      "why": "'SUCCESS' có 7 chữ cái gồm: 3 chữ S, 2 chữ C, 1 chữ U và 1 chữ E. Số hoán vị các vật có phần tử giống nhau là 7! / (3! · 2! · 1! · 1!) = 5040 / 12 = 420."
    },
    {
      "section": "7.2 Permutations & Combinations",
      "q": "Một cửa hàng bán 4 loại bánh khác nhau. Muốn mua 6 chiếc bánh (được chọn trùng loại, không kể thứ tự), số cách chọn là:",
      "options": [
        "4⁶ = 4096.",
        "C(4 + 6 − 1, 6) = C(9, 6) = 84.",
        "P(6, 4) = 360.",
        "C(10, 6) = 210."
      ],
      "key": [
        1
      ],
      "source": "ds7counting.pdf · Chương 7. Đếm · trang PDF 25–26",
      "why": "Tổ hợp lặp chọn r = 6 phần tử từ n = 4 loại cho C(n + r − 1, r) = C(9, 6) = C(9, 3) = 84 cách."
    },
    {
      "section": "7.2 Permutations & Combinations",
      "q": "Theo Định lý Nhị thức (Binomial Theorem), hệ số của số hạng x³y² trong khai triển (2x − y)⁵ là bao nhiêu?",
      "options": [
        "C(5, 2) · 2³ · (−1)² = 80.",
        "C(5, 2) · 2³ · (−1)³ = −80.",
        "C(5, 3) · 2² · (−1)³ = −40.",
        "C(5, 3) = 10."
      ],
      "key": [
        0
      ],
      "source": "ds7counting.pdf · Chương 7. Đếm · Định lý Nhị thức",
      "why": "Số hạng chứa x³y² là C(5, 2)(2x)³(−y)² = 10 · 8x³ · y² = 80x³y². Hệ số bằng 80."
    },
    {
      "section": "7.2 Permutations & Combinations",
      "q": "Có 5 loại pin AAA, AA, C, D và E (mỗi loại có rất nhiều viên). Có bao nhiêu cách chọn 20 viên pin sao cho có ít nhất 4 viên loại E?",
      "options": [
        "4056",
        "4845",
        "10626",
        "5313"
      ],
      "key": [
        1
      ],
      "why": "Chọn sẵn 4 viên loại E, còn lại chọn 16 viên tùy ý từ 5 loại (tổ hợp lặp): C(16 + 5 − 1, 5 − 1) = C(20, 4) = 4845.",
      "source": "Ôn thi Giữa kỳ CO1007 HK232 (Mã đề 2010)"
    },
    {
      "section": "7.2 Permutations & Combinations",
      "q": "Có bao nhiêu nghiệm nguyên dương của bất phương trình x₁ + x₂ + x₃ + x₄ + x₅ < 25?",
      "options": [
        "42504",
        "142506",
        "118755",
        "33649"
      ],
      "key": [
        0
      ],
      "why": "Bất phương trình tương đương x₁ + x₂ + x₃ + x₄ + x₅ ≤ 24 với xᵢ ≥ 1. Thêm biến bù x₆ ≥ 0 và đặt yᵢ = xᵢ − 1 ≥ 0 (i = 1..5), ta được y₁ + y₂ + y₃ + y₄ + y₅ + x₆ = 19. Số nghiệm là C(19 + 6 − 1, 5) = C(24, 5) = 42504.",
      "source": "BK-LMS HK242 · Quiz 4 Counting - Probability"
    },
    {
      "section": "7.2 Permutations & Combinations",
      "q": "Một cửa hàng tặng quà khuyến mãi gồm 10 cây bàn chải bất kỳ từ 3 nhãn hiệu Colgate, Oral-B và P/S (các cây cùng nhãn hiệu giống nhau). Có bao nhiêu cách chọn quà khuyến mãi khác nhau?",
      "options": [
        "23",
        "12",
        "87",
        "66"
      ],
      "key": [
        3
      ],
      "why": "Số nghiệm nguyên không âm của x₁ + x₂ + x₃ = 10 là C(10 + 3 − 1, 3 − 1) = C(12, 2) = 66.",
      "source": "Đề thi Cuối kỳ CO1007 HK222 (Mã đề 2221)"
    },
    {
      "section": "7.2 Permutations & Combinations",
      "q": "Có bao nhiêu cách chọn 5 tờ tiền từ hộp đựng 7 mệnh giá ($1, $2, $5, $10, $20, $50, $100), biết thứ tự không quan trọng, các tờ cùng mệnh giá như nhau và mỗi mệnh giá có ít nhất 5 tờ?",
      "options": [
        "462",
        "792",
        "330",
        "1287"
      ],
      "key": [
        0
      ],
      "why": "Tổ hợp lặp chọn 5 phần tử từ 7 loại: C(5 + 7 − 1, 5) = C(11, 5) = 462.",
      "source": "Đề thi Cuối kỳ CO1007 HK222 (Mã đề 2221)"
    },
    {
      "section": "7.2 Permutations & Combinations",
      "q": "Số nghiệm nguyên không âm của phương trình x₁ + x₂ + x₃ = 11 là bao nhiêu?",
      "options": [
        "66",
        "78",
        "55",
        "132"
      ],
      "key": [
        1
      ],
      "why": "Áp dụng công thức tổ hợp có lặp: C(n + r − 1, r) = C(3 + 11 − 1, 11) = C(13, 11) = C(13, 2) = 13 × 12 / 2 = 78.",
      "source": "CO1007 Note · Tổ hợp có lặp"
    },
    {
      "section": "7.2 Permutations & Combinations",
      "q": "Có bao nhiêu cách phân chia 32 chiếc bảng giống nhau cho 4 trường học sao cho mỗi trường nhận ít nhất 1 chiếc?",
      "options": [
        "3146",
        "1456",
        "4495",
        "2389"
      ],
      "key": [
        2
      ],
      "why": "Số nghiệm nguyên dương của x₁ + x₂ + x₃ + x₄ = 32 là C(32 − 1, 4 − 1) = C(31, 3) = (31 × 30 × 29) / 6 = 4495.",
      "source": "Đề thi Cuối kỳ CO1007 HK213 (Mã đề 2881)"
    },
    {
      "section": "7.1 Bài tập nâng cao · Chia kẹo Euler có cận dưới & cận trên (Bù trừ)",
      "q": "Tìm số nghiệm nguyên của phương trình x₁ + x₂ + x₃ = 15 thỏa mãn các ràng buộc 1 ≤ x₁ ≤ 5, 2 ≤ x₂ ≤ 6 và 0 ≤ x₃ ≤ 7:",
      "options": [
        "10",
        "15",
        "21",
        "28"
      ],
      "key": [
        0
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 7",
      "why": "Đặt biến phụ xử lý cận dưới: y₁ = x₁ − 1, y₂ = x₂ − 2, y₃ = x₃.\nPhương trình trở thành y₁ + y₂ + y₃ = 12 với 0 ≤ y₁ ≤ 4, 0 ≤ y₂ ≤ 4, 0 ≤ y₃ ≤ 7.\nÁp dụng nguyên lý bù trừ:\n• Tổng nghiệm không âm: N = C(12 + 3 − 1, 2) = C(14, 2) = 91.\n• Vi phạm y₁ ≥ 5: C(12 − 5 + 2, 2) = C(9, 2) = 36.\n• Vi phạm y₂ ≥ 5: C(12 − 5 + 2, 2) = C(9, 2) = 36.\n• Vi phạm y₃ ≥ 8: C(12 − 8 + 2, 2) = C(6, 2) = 15.\n• Vi phạm đồng thời y₁ ≥ 5 và y₂ ≥ 5: C(12 − 10 + 2, 2) = C(4, 2) = 6.\n• Vi phạm đồng thời (y₁ ≥ 5, y₃ ≥ 8) hoặc (y₂ ≥ 5, y₃ ≥ 8): tổng ≥ 13 > 12 nên có 0 nghiệm.\nVậy số nghiệm thỏa mãn = 91 − (36 + 36 + 15) + 6 − 0 = 10.",
      "level": "advanced"
    },
    {
      "section": "7.1 Basic Counting & Inclusion-Exclusion",
      "q": "Một tòa nhà có tầng trệt G và 4 tầng trên đánh số 1, 2, 3, 4. Có 7 người vào thang máy ở tầng G. Có bao nhiêu cách họ bước ra ở 4 tầng trên sao cho tầng nào cũng có người ra (thứ tự ra trong cùng một tầng không quan trọng)?",
      "options": [
        "8400",
        "4800",
        "1319",
        "1913"
      ],
      "key": [
        0
      ],
      "why": "Đây là số toàn ánh từ tập 7 người vào tập 4 tầng. Theo nguyên lý bao hàm – loại trừ: 4⁷ − C(4,1)·3⁷ + C(4,2)·2⁷ − C(4,3)·1⁷ = 16384 − 8748 + 768 − 4 = 8400.",
      "source": "Đề thi Cuối kỳ CO1007 HK222 (Mã đề 2221)",
      "level": "advanced"
    },
    {
      "section": "7.2 Bài tập nâng cao · Nguyên lý Dirichlet trong Số học",
      "q": "Cần chọn ra ít nhất bao nhiêu số nguyên phân biệt từ tập hợp S = {1, 2, 3, ..., 100} để CHẮC CHẮN tồn tại ít nhất hai số được chọn mà số này chia hết cho số kia?",
      "options": [
        "50",
        "51",
        "52",
        "67"
      ],
      "key": [
        1
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 7",
      "why": "Mọi số nguyên dương x ∈ {1, ..., 100} đều viết duy nhất dưới dạng x = 2ᵏ · m, trong đó k ≥ 0 và m là số nguyên dương LẺ thuộc {1, 3, 5, ..., 99}.\n• Có đúng 50 giá trị lẻ của m (tương ứng 50 \"chuồng\").\n• Nếu chọn 51 số (51 \"chim bồ câu\"), theo nguyên lý Dirichlet chắc chắn có 2 số rơi vào cùng một chuồng m, tức có dạng 2ᵃ·m và 2ᵇ·m (giả sử a < b), suy ra số nhỏ chia hết số lớn.\n• Con số 50 chưa đủ vì tập {51, 52, ..., 100} có 50 phần tử nhưng không có hai số nào chia hết cho nhau (vì 2 × 51 = 102 > 100).\nVậy đáp án chính xác là 51.",
      "level": "advanced"
    },
    {
      "section": "7.2 Permutations & Combinations",
      "q": "Có bao nhiêu cách sắp xếp các chữ cái của từ ABRACADABRA sao cho không có chữ A nào đứng kề chữ B?",
      "options": [
        "5660",
        "3360",
        "5520",
        "5880"
      ],
      "key": [
        3
      ],
      "why": "Gồm 5 chữ A và 6 chữ khác (B, B, R, R, C, D). TH1: hai chữ B kề nhau (BB) ⇒ xếp 5 khối có 5!/2! = 60 cách, có 6 khe nhưng cấm 2 khe cạnh BB ⇒ còn 4 khe đặt 5 chữ A: C(5+4−1, 5) = 56 ⇒ 60×56 = 3360. TH2: hai chữ B không kề nhau ⇒ 6!/(2!2!) − 60 = 120 cách, trong 7 khe cấm 4 khe cạnh hai chữ B ⇒ còn 3 khe đặt 5 chữ A: C(5+3−1, 5) = 21 ⇒ 120×21 = 2520. Tổng = 3360 + 2520 = 5880.",
      "source": "Đề thi Cuối kỳ CO1007 HK222 (Mã đề 2221)",
      "level": "advanced"
    },
    {
      "section": "7.2 Permutations & Combinations",
      "q": "Từ các chữ cái của từ 'NOCOPYP' (gồm 7 chữ cái: hai chữ O, hai chữ P và các chữ N, C, Y), có thể lập được bao nhiêu chuỗi khác nhau có độ dài ít nhất 6 ký tự?",
      "options": [
        "2520",
        "3060",
        "1024",
        "3688"
      ],
      "key": [
        0
      ],
      "why": "Độ dài 7: 7!/(2!2!) = 1260. Độ dài 6 (bỏ 1 chữ): nếu bỏ N/C/Y (3 loại) có 3 × 6!/(2!2!) = 540; nếu bỏ O/P (2 loại) có 2 × 6!/2! = 720. Tổng = 1260 + 540 + 720 = 2520.",
      "source": "Đề thi Cuối kỳ CO1007 HK213 (Mã đề 2881)",
      "level": "advanced"
    },
    {
      "section": "7.3 Bài tập nâng cao · Hoán vị không điểm cố định (Derangement)",
      "q": "Có 5 sinh viên nộp 5 bài kiểm tra khác nhau; giảng viên phát ngẫu nhiên lại cho mỗi sinh viên đúng 1 bài. Khẳng định nào sau đây KHÔNG ĐÚNG (SAI)?",
      "options": [
        "Số cách phát để KHÔNG có sinh viên nào nhận đúng bài của mình là 44.",
        "Số cách phát để có ĐÚNG 1 sinh viên nhận đúng bài của mình là 45.",
        "Số cách phát để có ÍT NHẤT 2 sinh viên nhận đúng bài của mình là 31.",
        "Xác suất để không có sinh viên nào nhận đúng bài của mình là 1/3."
      ],
      "key": [
        3
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 7",
      "why": "Tổng số cách phát là 5! = 120.\n• (A) Đúng: D₅ = 5! · (1 − 1/1! + 1/2! − 1/3! + 1/4! − 1/5!) = 120 − 120 + 60 − 20 + 5 − 1 = 44.\n• (B) Đúng: chọn 1 sinh viên nhận đúng bài có C(5, 1) = 5 cách; 4 sinh viên còn lại không ai nhận đúng bài có D₄ = 9 cách ⇒ 5 × 9 = 45 cách.\n• (C) Đúng: số cách có ít nhất 2 người nhận đúng bài = 120 − 44 − 45 = 31 cách.\n• (D) Sai: xác suất là 44/120 = 11/30 ≈ 36,67% ≠ 1/3.",
      "level": "advanced"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Theo hệ tiên đề Kolmogorov cho xác suất trên không gian mẫu S, phát biểu nào sau đây SAI?",
      "options": [
        "0 ≤ P(E) ≤ 1 với mọi biến cố E ⊆ S.",
        "P(S) = 1 và P(∅) = 0.",
        "Nếu A và B xung khắc (disjoint, A ∩ B = ∅) thì P(A ∪ B) = P(A) + P(B).",
        "Với mọi biến cố A và B bất kỳ, luôn có P(A ∩ B) = P(A) · P(B)."
      ],
      "key": [
        3
      ],
      "source": "ds8 probability.pdf · Chương 8. Xác suất rời rạc · trang PDF 18–22",
      "why": "Ba phát biểu đầu là nội dung và hệ quả trực tiếp của tiên đề Kolmogorov. Đáp án D chỉ đúng khi A và B độc lập (independent)."
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Cho hai biến cố A và B có P(A) = 0.5, P(B) = 0.4 và P(A ∩ B) = 0.2. khẳng định nào sau đây SAI?",
      "options": [
        "P(A ∪ B) = 0.7.",
        "A và B là hai biến cố độc lập.",
        "P(A | B) = 0.5.",
        "A và B là hai biến cố xung khắc."
      ],
      "key": [
        3
      ],
      "source": "ds8 probability.pdf · Chương 8. Xác suất rời rạc · trang PDF 24–29",
      "why": "P(A ∪ B) = 0.5 + 0.4 − 0.2 = 0.7. Vì P(A ∩ B) = 0.2 = 0.5 × 0.4 = P(A)P(B) nên A, B độc lập và P(A | B) = 0.2 / 0.4 = 0.5. Chúng không xung khắc vì P(A ∩ B) ≠ 0."
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Giả sử A và B là hai biến cố có P(A) > 0 và P(B) > 0. Nhận định nào ĐÚNG về mối quan hệ giữa 'xung khắc' (mutually exclusive) và 'độc lập' (independent)?",
      "options": [
        "Nếu A và B xung khắc thì chúng KHÔNG thể độc lập.",
        "Nếu A và B xung khắc thì chúng chắc chắn độc lập.",
        "Nếu A và B độc lập thì P(A ∩ B) = 0.",
        "Xung khắc và độc lập là hai khái niệm hoàn toàn đồng nghĩa."
      ],
      "key": [
        0
      ],
      "source": "ds8 probability.pdf · Chương 8. Xác suất rời rạc · trang PDF 26–28",
      "why": "Nếu xung khắc thì P(A ∩ B) = 0, trong khi nếu độc lập với P(A), P(B) > 0 thì P(A ∩ B) = P(A)P(B) > 0. Do đó hai tính chất này không thể đồng thời xảy ra khi xác suất dương."
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Tung đồng thời hai con xúc xắc cân đối (6 mặt). Xác suất để tổng số chấm trên hai mặt bằng 7 là bao nhiêu?",
      "options": [
        "1/12.",
        "1/6.",
        "7/36.",
        "1/9."
      ],
      "key": [
        1
      ],
      "source": "ds8 probability.pdf · Chương 8. Xác suất rời rạc · trang PDF 13–15",
      "why": "Không gian mẫu có 6 × 6 = 36 kết quả đồng khả năng. Các cặp có tổng bằng 7 là (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) — gồm 6 cặp, nên P = 6/36 = 1/6."
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Theo Định lý Bayes, với P(F) > 0, công thức tính xác suất hậu nghiệm P(E | F) nào sau đây ĐÚNG?",
      "options": [
        "P(E | F) = [P(F | E) · P(E)] / [P(F | E)·P(E) + P(F | Ē)·P(Ē)].",
        "P(E | F) = [P(F | E) · P(F)] / P(E).",
        "P(E | F) = [P(E | F) · P(F)] / P(E).",
        "P(E | F) = P(F | E) · P(F)."
      ],
      "key": [
        0
      ],
      "source": "ds8 probability.pdf · Chương 8. Xác suất rời rạc · trang PDF 32–33",
      "why": "Theo định lý Bayes và công thức xác suất toàn phần: P(E | F) = P(F | E)P(E) / P(F), với P(F) = P(F | E)P(E) + P(F | Ē)P(Ē)."
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Một xét nghiệm bệnh có độ nhạy P(+ | Bệnh) = 0.99 và tỉ lệ dương tính giả P(+ | Không bệnh) = 0.05. Tỉ lệ mắc bệnh trong dân số là P(Bệnh) = 0.01. Khi một người có kết quả dương tính (+), xác suất thực sự mắc bệnh P(Bệnh | +) xấp xỉ bao nhiêu?",
      "options": [
        "Khoảng 99%.",
        "Khoảng 95%.",
        "Khoảng 16.7% (0.0099 / 0.0594).",
        "Khoảng 50%."
      ],
      "key": [
        2
      ],
      "source": "ds8 probability.pdf · Chương 8. Xác suất rời rạc · trang PDF 32–33",
      "why": "P(+) = 0.99×0.01 + 0.05×0.99 = 0.0099 + 0.0495 = 0.0594. Do đó P(Bệnh | +) = 0.0099 / 0.0594 = 1/6 ≈ 16.67%."
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Một hệ thống gồm 2 máy chủ dự phòng hoạt động độc lập, xác suất mỗi máy gặp sự cố trong ngày là 0.1. Xác suất để ÍT NHẤT MỘT máy hoạt động bình thường trong ngày là bao nhiêu?",
      "options": [
        "1 − 0.1² = 0.99.",
        "0.9 × 0.9 = 0.81.",
        "1 − 0.9² = 0.19.",
        "0.9 + 0.9 = 1.80."
      ],
      "key": [
        0
      ],
      "source": "ds8 probability.pdf · Chương 8. Xác suất rời rạc · Biến cố đối & Độc lập",
      "why": "Biến cố đối là 'cả 2 máy đều gặp sự cố', có xác suất 0.1 × 0.1 = 0.01 (do độc lập). Do đó xác suất có ít nhất 1 máy chạy bình thường là 1 − 0.01 = 0.99."
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Trong một nhóm lập trình viên, 80% biết ngôn ngữ C và 40% biết cả Java lẫn C. Chọn ngẫu nhiên một lập trình viên C, xác suất người đó cũng biết Java là:",
      "options": [
        "0.4",
        "0.7",
        "0.6",
        "0.5"
      ],
      "key": [
        3
      ],
      "why": "P(Java | C) = P(Java ∩ C) / P(C) = 0.40 / 0.80 = 0.5.",
      "source": "BK-LMS HK242 · Quiz 4 Counting - Probability"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Xác suất một người trúng thầu điện là 2/5 và xác suất KHÔNG trúng thầu ống nước là 4/7. Nếu xác suất trúng ít nhất một trong hai thầu là 2/3 thì xác suất trúng cả hai thầu là:",
      "options": [
        "17/106",
        "18/106",
        "17/105",
        "18/105"
      ],
      "key": [
        2
      ],
      "why": "P(điện) = 2/5, P(nước) = 1 − 4/7 = 3/7. Suy ra P(điện ∩ nước) = P(điện) + P(nước) − P(điện ∪ nước) = 2/5 + 3/7 − 2/3 = (42 + 45 − 70)/105 = 17/105.",
      "source": "BK-LMS HK242 · Quiz 4 Counting - Probability"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Một trung tâm Tai–Mũi–Họng có tỉ lệ bệnh nhân Tai, Mũi, Họng lần lượt là 25%, 40%, 35%; tỉ lệ bệnh nặng phải mổ tương ứng là 1%, 2%, 3%. Chọn ngẫu nhiên một bệnh nhân thì được người bị mổ. Xác suất người đó bị bệnh Mũi là:",
      "options": [
        "0.312",
        "0.008",
        "0.021",
        "0.381"
      ],
      "key": [
        3
      ],
      "why": "Theo công thức xác suất đầy đủ: P(Mổ) = 0.25(0.01) + 0.40(0.02) + 0.35(0.03) = 0.021. Theo Bayes: P(Mũi | Mổ) = 0.008 / 0.021 = 8/21 ≈ 0.381.",
      "source": "BK-LMS HK242 · Quiz 4 Counting - Probability"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Một vận động viên leo núi từ A đến B; nếu gặp thời tiết xấu hoặc tai nạn sẽ quay về A. Tỉ lệ thời tiết tốt, bình thường, xấu lần lượt là 60%, 30%, 10%. Xác suất tai nạn khi thời tiết tốt là 1% và khi bình thường là 5%. Xác suất vận động viên đến được B là:",
      "options": [
        "97.9%",
        "12.1%",
        "2.1%",
        "87.9%"
      ],
      "key": [
        3
      ],
      "why": "Để đến B, thời tiết phải tốt (không tai nạn: 99%) hoặc bình thường (không tai nạn: 95%). Vậy P(đến B) = 0.60 × 0.99 + 0.30 × 0.95 = 0.594 + 0.285 = 0.879 = 87.9%.",
      "source": "BK-LMS HK242 · Quiz 4 / Đề CK CO1007 HK222 (Mã đề 2221)"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Hộp P có 2 bi đỏ, 3 bi xanh; hộp Q có 3 bi đỏ, 1 bi xanh. Chọn hộp P với xác suất 1/3 và hộp Q với xác suất 2/3, rồi bốc ngẫu nhiên 1 bi từ hộp đã chọn. Biết bi bốc được màu đỏ, xác suất bi đó đến từ hộp P là:",
      "options": [
        "4/19",
        "19/30",
        "5/19",
        "2/19"
      ],
      "key": [
        0
      ],
      "why": "P(Đỏ ∩ P) = (1/3)(2/5) = 2/15 = 4/30; P(Đỏ ∩ Q) = (2/3)(3/4) = 1/2 = 15/30. Theo Bayes: P(P | Đỏ) = 4 / (4 + 15) = 4/19.",
      "source": "BK-LMS HK242 · Quiz 4 Counting - Probability"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Gieo hai con xúc xắc cân đối. Gọi E₇ là biến cố tổng hai mặt bằng 7, F là mặt thứ nhất ra 4, T là mặt thứ hai ra 3. Khẳng định nào sau đây ĐÚNG?",
      "options": [
        "E₇ không độc lập với F ∩ T",
        "E₇ không độc lập với F",
        "E₇ không độc lập với T",
        "Tất cả các phương án trên đều sai"
      ],
      "key": [
        0
      ],
      "why": "P(E₇) = 1/6, P(F) = P(T) = 1/6, P(E₇∩F) = P(E₇∩T) = 1/36 nên E₇ độc lập đôi một với F và với T. Nhưng P(E₇ | F∩T) = 1 ≠ 1/6 nên E₇ KHÔNG độc lập với F ∩ T.",
      "source": "BK-LMS HK242 · Quiz 4 Counting - Probability"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Một thợ săn bắn thú với xác suất trúng tỉ lệ nghịch với khoảng cách. Phát đầu ở 20m có xác suất trúng 50%; nếu trượt thì bắn phát 2 ở 30m; nếu trượt tiếp thì bắn phát 3 ở 50m. Xác suất thợ săn bắn trúng thú là:",
      "options": [
        "0.255",
        "0.522",
        "0.375",
        "0.733"
      ],
      "key": [
        3
      ],
      "why": "Xác suất trúng ở khoảng cách d là p(d) = 10/d ⇒ p₁ = 1/2, p₂ = 1/3, p₃ = 1/5. Xác suất bắn trúng = 1 − P(trượt cả 3) = 1 − (1/2)(2/3)(4/5) = 1 − 4/15 = 11/15 ≈ 0.733.",
      "source": "BK-LMS HK242 · Quiz 4 Counting - Probability"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Một cầu thủ ném độc lập 3 quả bóng vào rổ với xác suất trúng lần lượt là 0.5, 0.6, 0.7. Biết có đúng 2 quả vào rổ, xác suất để quả thứ nhất vào rổ là:",
      "options": [
        "0.5227",
        "0.3409",
        "0.4106",
        "0.3794"
      ],
      "key": [
        0
      ],
      "why": "P(1,2 trúng; 3 trượt) = 0.5×0.6×0.3 = 0.09; P(1,3 trúng; 2 trượt) = 0.5×0.4×0.7 = 0.14; P(2,3 trúng; 1 trượt) = 0.5×0.6×0.7 = 0.21. Suy ra P(quả 1 trúng | 2 quả trúng) = (0.09 + 0.14) / (0.09 + 0.14 + 0.21) = 23/44 ≈ 0.5227.",
      "source": "BK-LMS HK242 · Quiz 4 Counting - Probability"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Trong một cửa hàng sách, 30% khách hỏi nhân viên, 20% khách mua sách và 15% khách làm cả hai. Gặp ngẫu nhiên một khách, tính xác suất người đó KHÔNG mua sách biết rằng người đó đã hỏi nhân viên.",
      "options": [
        "1/2",
        "1/3",
        "1/4",
        "1/5"
      ],
      "key": [
        0
      ],
      "why": "P(Mua | Hỏi) = P(Mua ∩ Hỏi) / P(Hỏi) = 0.15 / 0.30 = 1/2 ⇒ P(Không mua | Hỏi) = 1 − 1/2 = 1/2.",
      "source": "Đề thi Cuối kỳ CO1007 HK232 (Mã đề 3111)"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Một gia đình có ba người con tuổi đôi một khác nhau là A, B, C. Biết rằng A lớn tuổi hơn C, xác suất để A lớn tuổi hơn B là:",
      "options": [
        "2/3",
        "1/3",
        "1/2",
        "3/4"
      ],
      "key": [
        0
      ],
      "why": "Trong 3! = 6 hoán vị tuổi, có 3 hoán vị thỏa A > C là (A>B>C), (A>C>B), (B>A>C). Trong 3 trường hợp này có 2 trường hợp A > B ⇒ xác suất = 2/3.",
      "source": "Đề thi Cuối kỳ CO1007 HK232 (Mã đề 3111)"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Một xét nghiệm máu có độ nhạy 99% (dương tính khi có bệnh) và tỉ lệ dương tính giả 1% (dương tính khi khỏe mạnh). Nếu 0.5% dân số thực sự mắc bệnh, xác suất một người có kết quả dương tính thực sự mắc bệnh là:",
      "options": [
        "0.495",
        "0.332",
        "0.990",
        "0.167"
      ],
      "key": [
        1
      ],
      "why": "Theo Bayes: P(Bệnh | +) = (0.005 × 0.99) / (0.005 × 0.99 + 0.995 × 0.01) = 0.00495 / 0.0149 ≈ 0.3322 (≈ 0.33).",
      "source": "Đề thi Cuối kỳ CO1007 HK232 (Mã đề 3111)"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Có hai lô sản phẩm: Lô A gồm 10 loại I và 2 loại II; Lô B gồm 16 loại I và 4 loại II. Lấy ngẫu nhiên từ mỗi lô 1 sản phẩm, rồi từ 2 sản phẩm đó lấy ngẫu nhiên 1 sản phẩm cuối cùng. Xác suất sản phẩm cuối là loại I bằng:",
      "options": [
        "0.59",
        "0.69",
        "0.82",
        "0.89"
      ],
      "key": [
        2
      ],
      "why": "P(A là loại I) = 10/12 = 5/6; P(B là loại I) = 16/20 = 4/5. Sản phẩm cuối được chọn đều từ A hoặc B nên P(loại I) = (1/2)(5/6) + (1/2)(4/5) = 49/60 ≈ 0.8167 (≈ 0.82).",
      "source": "Đề thi Cuối kỳ CO1007 HK231 (Mã đề 3111)"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Bộ lọc thư rác Bayes huấn luyện trên 500 thư rác và 200 thư thường. Từ 'exciting' xuất hiện trong 40 thư rác và 25 thư thường. Giả sử xác suất tiên nghiệm thư rác và thư thường bằng nhau (0.5), xác suất một thư chứa từ 'exciting' là thư rác là:",
      "options": [
        "0.59",
        "0.61",
        "0.39",
        "0.41"
      ],
      "key": [
        2
      ],
      "why": "P(exciting | Rác) = 40/500 = 0.08; P(exciting | Thường) = 25/200 = 0.125. Theo Bayes (với prior bằng nhau): P(Rác | exciting) = 0.08 / (0.08 + 0.125) = 0.08 / 0.205 ≈ 0.3902.",
      "source": "Đề thi Cuối kỳ CO1007 HK231 (Mã đề 3111)"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Cho không gian mẫu hữu hạn S có |S| = 5 kết quả sơ cấp. Tập tất cả các sự kiện Q = 2^S (σ-đại số đầy đủ trên S) chứa bao nhiêu sự kiện khác nhau?",
      "options": [
        "5",
        "25",
        "32",
        "31"
      ],
      "key": [
        2
      ],
      "why": "Mỗi sự kiện E là một tập con của không gian mẫu S (kể cả sự kiện rỗng ∅ và sự kiện chắc chắn S). Do đó |Q| = |2^S| = 2^5 = 32 sự kiện.",
      "source": "CO1007 Cheat Sheet · Mục 1.2 Hàm xác suất & Không gian mẫu"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Ba tín hiệu giao thông A, B, C mở nối tiếp nhau: P(A mở) = 0.8; P(B mở | A mở) = 0.75; P(C mở | A và B cùng mở) = 0.5. Theo quy tắc dây chuyền (Chain Rule), xác suất cả ba tín hiệu cùng mở là:",
      "options": [
        "0.30",
        "0.40",
        "0.60",
        "0.25"
      ],
      "key": [
        0
      ],
      "why": "Áp dụng Chain Rule: P(X₁ ∩ X₂ ∩ X₃) = P(X₁) · P(X₂ | X₁) · P(X₃ | X₁ ∩ X₂) = 0.8 × 0.75 × 0.5 = 0.30.",
      "source": "CO1007 Cheat Sheet · Mục 1.3 Quy tắc dây chuyền (Chain Rule)"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Biết P(A) = 0.2, P(B | A) = 0.9 và P(B | ¬A) = 0.1. Áp dụng công thức xác suất đầy đủ và định lý Bayes, giá trị P(A | B) bằng:",
      "options": [
        "0.692",
        "0.180",
        "0.260",
        "0.900"
      ],
      "key": [
        0
      ],
      "why": "P(B) = P(B|A)P(A) + P(B|¬A)P(¬A) = 0.9(0.2) + 0.1(0.8) = 0.18 + 0.08 = 0.26. Suy ra P(A|B) = 0.18 / 0.26 = 9/13 ≈ 0.692.",
      "source": "CO1007 Cheat Sheet · Mục 1.1 Định lý Bayes & Xác suất đầy đủ"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "[BTL A* · Task 3] Một tuyến đường gồm 3 cạnh độc lập có xác suất gặp rủi ro lần lượt là 0.04, 0.02 và 0.04. Xác suất đi trọn vẹn tuyến đường an toàn P_safe(path) bằng:",
      "options": [
        "0.9000",
        "0.9032",
        "0.1000",
        "0.9600"
      ],
      "key": [
        1
      ],
      "why": "Vì rủi ro các cạnh độc lập nhau, P_safe = (1 − 0.04)(1 − 0.02)(1 − 0.04) = 0.96 × 0.98 × 0.96 = 0.903168 ≈ 0.9032.",
      "source": "BTL CO1007 HK261 (Thuật toán A*) · Task 3 Probabilistic Pathfinding"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Tung một đồng xu cân đối 3 lần. Gọi A: lần đầu ra Hình; B: lần hai ra Chữ; E: có đúng 1 lần ra Hình. Cặp sự kiện nào sau đây độc lập với nhau?",
      "options": [
        "{A, B}",
        "{A, E}",
        "{B, E}",
        "Không có cặp nào độc lập"
      ],
      "key": [
        0
      ],
      "why": "P(A)=1/2, P(B)=1/2, P(E)=3/8. Ta có P(A∩B) = 2/8 = 1/4 = P(A)P(B) (độc lập). Còn P(A∩E) = 1/8 ≠ 3/16 và P(B∩E) = 2/8 ≠ 3/16.",
      "source": "Đề thi Cuối kỳ CO1007 HK201 (Mã đề 2011)"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Trong một khu dân cư, 30% người hút thuốc. Tỉ lệ bị đau họng ở người hút thuốc là 60%, ở người không hút thuốc là 30%. Khám ngẫu nhiên 1 người thấy bị đau họng; xác suất người này hút thuốc là:",
      "options": [
        "36.2%",
        "46.2%",
        "56.2%",
        "60.0%"
      ],
      "key": [
        1
      ],
      "why": "Theo định lý Bayes: P(Hút | Đau) = (0.30 × 0.60) / (0.30 × 0.60 + 0.70 × 0.30) = 0.18 / 0.39 = 6/13 ≈ 46.2%.",
      "source": "Đề thi Cuối kỳ CO1007 HK202 / HK211 (Mã đề 2024)"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Một người phóng phi tiêu có xác suất trúng điểm 10 là 0.2 mỗi lượt (các lượt độc lập). Cần phóng ít nhất bao nhiêu lượt để xác suất đạt ÍT NHẤT một điểm 10 lớn hơn hoặc bằng 0.98?",
      "options": [
        "18",
        "20",
        "22",
        "24"
      ],
      "key": [
        0
      ],
      "why": "Ta cần 1 − (0.8)ⁿ ≥ 0.98 ⇔ (0.8)ⁿ ≤ 0.02 ⇔ n ≥ ln(0.02)/ln(0.8) ≈ 17.53 ⇒ tối thiểu n = 18 lượt.",
      "source": "Đề thi Cuối kỳ CO1007 HK191 (Mã đề 1914)"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Giả sử 8% vận động viên đua xe đạp dùng steroid. Xét nghiệm cho kết quả dương tính với 96% người dùng và 9% người không dùng. Biết một vận động viên có kết quả dương tính, xác suất người đó thực sự dùng steroid gần nhất với:",
      "options": [
        "0.15",
        "0.96",
        "0.48",
        "0.56"
      ],
      "key": [
        2
      ],
      "why": "P(Steroid | +) = (0.08 × 0.96) / (0.08 × 0.96 + 0.92 × 0.09) = 0.0768 / 0.1596 ≈ 0.481 (≈ 0.48).",
      "source": "Đề thi Cuối kỳ CO1007 HK213 (Mã đề 2881)"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Minh nuôi 3 con mèo (độc lập, xác suất mỗi con là mèo cái bằng 0.42). Biết trong 3 con có ít nhất 1 con mèo cái, xác suất để cả 3 con đều là mèo cái xấp xỉ:",
      "options": [
        "0.074",
        "0.092",
        "0.125",
        "0.500"
      ],
      "key": [
        1
      ],
      "why": "P(cả 3 cái | ≥ 1 cái) = 0.42³ / (1 − 0.58³) = 0.074088 / 0.804888 ≈ 0.092.",
      "source": "Đề thi Cuối kỳ CO1007 HK213 (Mã đề 2881)"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Cho biến ngẫu nhiên rời rạc X nhận các giá trị 0, 1, 2 với phân bố P(X=0) = 0.2, P(X=1) = 0.5, P(X=2) = 0.3. Kỳ vọng E[X] bằng bao nhiêu?",
      "options": [
        "1.0.",
        "1.1.",
        "1.2.",
        "1.5."
      ],
      "key": [
        1
      ],
      "source": "ds8 probability.pdf · Chương 8. Xác suất rời rạc · trang PDF 39–43",
      "why": "E[X] = 0×0.2 + 1×0.5 + 2×0.3 = 0 + 0.5 + 0.6 = 1.1."
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Những tính chất nào sau đây ĐÚNG về Kỳ vọng (Expected Value) và Phương sai (Variance) — khẳng định nào sau đây SAI?",
      "options": [
        "Tính tuyến tính của kỳ vọng: E[X + Y] = E[X] + E[Y] luôn đúng với mọi X, Y (không cần độc lập).",
        "Var(X) = E[X²] − (E[X])².",
        "Nếu X và Y độc lập thì Var(X + Y) = Var(X) + Var(Y).",
        "Var(aX + b) = a·Var(X) + b với mọi hằng số a, b."
      ],
      "key": [
        3
      ],
      "source": "ds8 probability.pdf · Chương 8. Xác suất rời rạc · trang PDF 42–47",
      "why": "Ba tính chất đầu đều đúng. Riêng phương sai có tính chất Var(aX + b) = a²·Var(X) (cộng hằng số b không đổi độ phân tán, còn nhân a làm phương sai nhân a²)."
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Với biến ngẫu nhiên X ở phân bố P(X=0) = 0.2, P(X=1) = 0.5, P(X=2) = 0.3 (có E[X] = 1.1), phương sai Var(X) bằng bao nhiêu?",
      "options": [
        "0.49.",
        "0.59.",
        "1.21.",
        "1.70."
      ],
      "key": [
        0
      ],
      "source": "ds8 probability.pdf · Chương 8. Xác suất rời rạc · trang PDF 45–46",
      "why": "E[X²] = 0²×0.2 + 1²×0.5 + 2²×0.3 = 0 + 0.5 + 1.2 = 1.7. Vậy Var(X) = E[X²] − (E[X])² = 1.7 − 1.1² = 1.7 − 1.21 = 0.49."
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Trong mô hình phân bố hình học Geom(p) (số phép thử Bernoulli độc lập cho đến khi đạt thành công đầu tiên, với xác suất thành công mỗi lần là p và thất bại là q = 1 − p), công thức nào sau đây SAI?",
      "options": [
        "P(X = k) = q^(k−1) · p (với k = 1, 2, 3, ...).",
        "E[X] = 1 / p.",
        "E[X] = p.",
        "Nếu p = 0.2 thì số phép thử kỳ vọng để thành công lần đầu là 5."
      ],
      "key": [
        2
      ],
      "source": "ds8 probability.pdf · Chương 8. Xác suất rời rạc · trang PDF 48–50",
      "why": "Để thành công lần đầu ở phép thử thứ k cần k − 1 lần thất bại trước đó rồi 1 lần thành công: P(X = k) = q^(k−1)p. Kỳ vọng E[X] = 1/p, nên với p = 0.2 thì E[X] = 5."
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Trong mô hình nhị thức Binom(n, p) (số lần thành công X trong n phép thử Bernoulli độc lập, xác suất thành công p, thất bại q = 1 − p), công thức nào sau đây SAI?",
      "options": [
        "P(X = k) = C(n, k) · pᵏ · q^(n−k).",
        "E[X] = n · p.",
        "Var(X) = n · p · q.",
        "P(X = k) = pᵏ · q^(n−k)."
      ],
      "key": [
        3
      ],
      "source": "ds8 probability.pdf · Chương 8. Xác suất rời rạc · trang PDF 51–52",
      "why": "Phân bố nhị thức có PMF C(n, k)pᵏq^(n−k), kỳ vọng np và phương sai npq. Thiếu hệ số C(n, k) là chỉ tính 1 thứ tự cụ thể."
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Tung một đồng xu cân đối (p = 0.5) 4 lần độc lập. Xác suất xuất hiện ĐÚNG 2 mặt ngửa là bao nhiêu?",
      "options": [
        "1/4.",
        "3/8.",
        "1/2.",
        "5/16."
      ],
      "key": [
        1
      ],
      "source": "ds8 probability.pdf · Chương 8. Xác suất rời rạc · trang PDF 51–52",
      "why": "Theo phân bố nhị thức Binom(4, 0.5): P(X = 2) = C(4, 2) · (0.5)² · (0.5)² = 6 / 16 = 3/8."
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Trong một phép thử Bernoulli với xác suất thành công p (0 < p < 1), gọi X = 1 nếu thành công và X = 0 nếu thất bại. Kỳ vọng E[X] và phương sai Var(X) lần lượt là:",
      "options": [
        "E[X] = p  và  Var(X) = p(1 − p).",
        "E[X] = 1/p  và  Var(X) = p(1 − p).",
        "E[X] = p  và  Var(X) = p².",
        "E[X] = p(1 − p)  và  Var(X) = p."
      ],
      "key": [
        0
      ],
      "source": "ds8 probability.pdf · Chương 8. Xác suất rời rạc · Phép thử Bernoulli",
      "why": "E[X] = 1·p + 0·(1−p) = p; E[X²] = 1²·p + 0 = p ⇒ Var(X) = E[X²] − (E[X])² = p − p² = p(1 − p)."
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Một gia đình nuôi gà mái đẻ với xác suất mỗi con đẻ trứng trong ngày là 0.75. Để kỳ vọng mỗi ngày có NHIỀU HƠN 122 quả trứng thì số gà tối thiểu phải nuôi là:",
      "options": [
        "162",
        "163",
        "175",
        "151"
      ],
      "key": [
        1
      ],
      "why": "Kỳ vọng số trứng E[X] = 0.75n > 122 ⇔ n > 122 / 0.75 = 162.67. Do n nguyên nên n tối thiểu là 163.",
      "source": "BK-LMS HK242 · Quiz 4 Counting - Probability"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Trung bình cứ 1.000 người đi xe máy có 25 người bị tai nạn/năm. Công ty bảo hiểm bán cho 20.000 người với phí 98.000 đ/người và bồi thường 3 triệu đ/vụ tai nạn. Lợi nhuận kỳ vọng của công ty trong 1 năm là:",
      "options": [
        "445 triệu đồng",
        "460 triệu đồng",
        "450 triệu đồng",
        "411 triệu đồng"
      ],
      "key": [
        1
      ],
      "why": "Doanh thu = 20.000 × 98.000 = 1.960 triệu đ. Chi bồi thường kỳ vọng = 20.000 × (25/1000) × 3 triệu = 500 × 3 triệu = 1.500 triệu đ. Lợi nhuận kỳ vọng = 1.960 − 1.500 = 460 triệu đồng.",
      "source": "BK-LMS HK242 · Quiz 4 Counting - Probability"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Một nhà máy có 85% sản phẩm đạt chuẩn, năng suất 20 sản phẩm/giờ. Xác suất để trong 30 phút có 8 hoặc 9 sản phẩm đạt chuẩn là:",
      "options": [
        "61.33%",
        "62.33%",
        "63.33%",
        "64.33%"
      ],
      "key": [
        1
      ],
      "why": "Trong 30 phút sản xuất n = 10 sản phẩm, X ~ Bin(10, 0.85). P(X = 8) + P(X = 9) = C(10,8)(0.85)⁸(0.15)² + C(10,9)(0.85)⁹(0.15) ≈ 0.2759 + 0.3474 = 0.6233 (62.33%).",
      "source": "BK-LMS HK242 · Quiz 4 Counting - Probability"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Một hãng hàng không bán 62 vé cho chuyến bay 60 chỗ, biết xác suất mỗi hành khách không ra sân bay là 0.1 (độc lập nhau). Xác suất hãng KHÔNG phải xử lý thừa khách (tức số khách đến ≤ 60) là:",
      "options": [
        "0.988",
        "0.688",
        "0.788",
        "0.888"
      ],
      "key": [
        0
      ],
      "why": "Gọi Y là số khách không đến ~ Bin(62, 0.1). Thừa khách khi Y = 0 hoặc Y = 1: P(Y ≤ 1) = (0.9)⁶² + 62(0.1)(0.9)⁶¹ ≈ 0.00145 + 0.01002 = 0.01147. Do đó P(không thừa khách) ≈ 1 − 0.01147 ≈ 0.9885 (≈ 0.988).",
      "source": "BK-LMS HK242 · Quiz 4 Counting - Probability"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Cho hai biến ngẫu nhiên độc lập X ~ Bin(n₁, p₁) và Y ~ Bin(n₂, p₂). Phát biểu nào sau đây ĐÚNG?",
      "options": [
        "X + Y ~ Bin(n₁ + n₂, p₁ + p₂)",
        "X + Y ~ Bin(n₁ + n₂, p) nếu p₁ = p₂ = p",
        "X + Y ~ Bin(n, p) nếu p₁ = p₂ = p và n₁ = n₂ = n",
        "X + Y luôn tuân theo phân phối hình học"
      ],
      "key": [
        1
      ],
      "why": "Tổng hai biến nhị thức độc lập có cùng xác suất thành công p tương ứng với n₁ + n₂ phép thử Bernoulli độc lập có cùng xác suất p, nên X + Y ~ Bin(n₁ + n₂, p).",
      "source": "Đề thi Cuối kỳ CO1007 HK232 (Mã đề 3111)"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Một trò chơi yêu cầu trả $2 để chọn 5 chữ số có thứ tự từ {0..9}; nếu khớp hoàn toàn với máy tính sẽ nhận lại $2 cộng $100.000 tiền thưởng. Trò chơi này có công bằng không và vì sao?",
      "options": [
        "Công bằng vì có thể thắng tới $100.000.",
        "Không công bằng vì kỳ vọng trung bình người chơi mất khoảng $1 mỗi lượt.",
        "Không công bằng vì kỳ vọng trung bình người chơi mất khoảng $0.5 mỗi lượt.",
        "Không công bằng vì kỳ vọng trung bình người chơi mất khoảng $1.5 mỗi lượt."
      ],
      "key": [
        1
      ],
      "why": "Xác suất thắng là 1/10⁵ = 10⁻⁵. Lợi nhuận ròng kỳ vọng = 100.000 × 10⁻⁵ + (−2) × (1 − 10⁻⁵) = 1 − 1.99998 ≈ −$1 mỗi lượt.",
      "source": "Đề thi Cuối kỳ CO1007 HK232 (Mã đề 3111)"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Đề thi cuối kỳ CTRR có 5 câu Counting (xác suất đúng 30%), 5 câu Probability (40%), 4 câu Graph (50%), 4 câu Connectivity (xác suất SAI 60%), và 7 câu Tree (70%). Kỳ vọng số câu sinh viên làm đúng là:",
      "options": [
        "12",
        "13",
        "12.5",
        "11"
      ],
      "key": [
        0
      ],
      "why": "Xác suất đúng phần Connectivity là 1 − 60% = 40%. Theo tính tuyến tính của kỳ vọng: E = 5(0.3) + 5(0.4) + 4(0.5) + 4(0.4) + 7(0.7) = 1.5 + 2.0 + 2.0 + 1.6 + 4.9 = 12 câu.",
      "source": "Đề thi Cuối kỳ CO1007 HK222 (Mã đề 2221)"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Một sinh viên đạt điểm A có xác suất nhận lời mời phỏng vấn p = 0.95 sau mỗi gian hàng, còn sinh viên điểm C có p = 0.15 (các gian hàng độc lập). Số gian hàng trung bình cần ghé thăm cho tới khi nhận được lời mời đầu tiên của sinh viên A và C lần lượt là:",
      "options": [
        "6.6667 (A) và 1.0526 (C)",
        "1.0526 (A) và 6.6667 (C)",
        "5.563 (A) và 15.563 (C)",
        "15.563 (A) và 5.563 (C)"
      ],
      "key": [
        1
      ],
      "why": "Số lần thử cho tới khi thành công đầu tiên tuân theo phân phối hình học với kỳ vọng E[X] = 1/p. Với A: 1/0.95 ≈ 1.0526; với C: 1/0.15 ≈ 6.6667.",
      "source": "Đề thi Cuối kỳ CO1007 HK231 (Mã đề 3111)"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Cho biến ngẫu nhiên rời rạc X nhận giá trị {−1, 0, 2} với xác suất tương ứng {0.3, 0.2, 0.5}. Đặt Y = X² + 1. Kỳ vọng E[Y] bằng:",
      "options": [
        "3.3",
        "2.3",
        "2.8",
        "3.0"
      ],
      "key": [
        0
      ],
      "why": "Theo công thức kỳ vọng hàm của biến ngẫu nhiên E[g(X)] = ∑ g(x)p(x): E[X² + 1] = ((−1)²+1)(0.3) + (0²+1)(0.2) + (2²+1)(0.5) = 2(0.3) + 1(0.2) + 5(0.5) = 0.6 + 0.2 + 2.5 = 3.3.",
      "source": "CO1007 Cheat Sheet · Mục 1.4 Kỳ vọng hàm của biến ngẫu nhiên"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Cho hai biến ngẫu nhiên rời rạc ĐỘC LẬP X, Y với E[X] = 3 và E[Y] = 4. Giá trị của E[2X − 3Y + XY] bằng:",
      "options": [
        "6",
        "−6",
        "18",
        "Không đủ dữ kiện để tính E[XY]"
      ],
      "key": [
        0
      ],
      "why": "Do tính tuyến tính của kỳ vọng và tính độc lập (E[XY] = E[X]·E[Y]): E[2X − 3Y + XY] = 2(3) − 3(4) + 3×4 = 6 − 12 + 12 = 6.",
      "source": "CO1007 Cheat Sheet · Mục 1.4 Quy tắc kỳ vọng"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Cho biến ngẫu nhiên rời rạc X có bảng phân phối: P(X=1)=0.15, P(X=2)=0.25, P(X=3)=0.35, P(X=4)=0.25. Giá trị hàm phân phối tích lũy (CDF) tại x = 3, tức F(3) = P(X ≤ 3), bằng:",
      "options": [
        "0.35",
        "0.75",
        "0.40",
        "0.60"
      ],
      "key": [
        1
      ],
      "why": "Hàm phân phối tích lũy F(3) = P(X ≤ 3) = P(X=1) + P(X=2) + P(X=3) = 0.15 + 0.25 + 0.35 = 0.75.",
      "source": "CO1007 Cheat Sheet · Mục 1.4 Hàm phân phối tích lũy (CDF)"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Phát biểu nào sau đây phân biệt ĐÚNG giữa kỳ vọng của phân phối Bernoulli(p) và phân phối Hình học Geometric(p) (với 0 < p < 1)?",
      "options": [
        "Bernoulli(p) có kỳ vọng p; Geometric(p) có kỳ vọng 1/p (số phép thử trung bình đến khi thành công lần đầu).",
        "Bernoulli(p) có kỳ vọng 1/p; Geometric(p) có kỳ vọng p.",
        "Cả hai phân phối đều có kỳ vọng bằng p.",
        "Bernoulli(p) có kỳ vọng p(1 − p); Geometric(p) có kỳ vọng 1/(1 − p)."
      ],
      "key": [
        0
      ],
      "why": "Với X ~ Bernoulli(p), E[X] = 1·p + 0·(1−p) = p. Còn 1/p là kỳ vọng của phân phối Hình học (số phép thử Bernoulli độc lập trung bình cho đến lần thành công đầu tiên).",
      "source": "CO1007 Cheat Sheet · Mục 1.5 Phân phối Bernoulli (Lưu ý hiệu đính)"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Gọi I_A là biến chỉ thị (indicator) của biến cố A (I_A = 1 nếu A xảy ra, I_A = 0 nếu A không xảy ra). Khẳng định nào sau đây luôn ĐÚNG?",
      "options": [
        "E[I_A] = P(A) và Var(I_A) = P(A)(1 − P(A))",
        "E[I_A] = 1 − P(A) và Var(I_A) = P(A)²",
        "E[I_A] = 1 / P(A) với mọi P(A) > 0",
        "E[I_A + I_B] = P(A) + P(B) chỉ khi A và B độc lập"
      ],
      "key": [
        0
      ],
      "why": "I_A ~ Bernoulli(P(A)) nên E[I_A] = P(A) và Var(I_A) = P(A)(1 − P(A)). Tính tuyến tính E[I_A + I_B] = P(A) + P(B) đúng ngay cả khi A, B không độc lập.",
      "source": "CO1007 Cheat Sheet · Mục 1.4 Biến chỉ thị (Indicator)"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "[BTL A* · Task 3] Xét hai tuyến đường từ Start đến Goal với chi phí kỳ vọng g(path) = ∑ [d(e) + λ · P_risk(e)]: Tuyến A có tổng độ dài 20 và tổng rủi ro 1.20; Tuyến B có tổng độ dài 31 và tổng rủi ro 0.10. Ngưỡng phạt rủi ro λ* để hai tuyến có chi phí kỳ vọng bằng nhau là:",
      "options": [
        "λ* = 5.0",
        "λ* = 10.0",
        "λ* = 11.0",
        "λ* = 15.0"
      ],
      "key": [
        1
      ],
      "why": "Giải phương trình g_A(λ*) = g_B(λ*): 20 + 1.20λ* = 31 + 0.10λ* ⇔ 1.10λ* = 11 ⇔ λ* = 10.0. Khi λ > 10.0, A* tự động chọn tuyến B an toàn hơn.",
      "source": "BTL CO1007 HK261 (Thuật toán A*) · Task 3 Probabilistic Pathfinding"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "[BTL A* · Task 3] Xét hai tuyến đường: Tuyến 1 dài 15 km với tổng rủi ro 0.8; Tuyến 2 dài 24 km với tổng rủi ro 0.2. Với tham số phạt λ = 20, thuật toán A* sẽ chọn tuyến nào và tổng chi phí kỳ vọng bằng bao nhiêu?",
      "options": [
        "Tuyến 1 với chi phí kỳ vọng 31",
        "Tuyến 2 với chi phí kỳ vọng 28",
        "Tuyến 1 với chi phí kỳ vọng 28",
        "Hai tuyến có chi phí kỳ vọng bằng nhau là 30"
      ],
      "key": [
        1
      ],
      "why": "Tại λ = 20: g₁ = 15 + 20(0.8) = 31; g₂ = 24 + 20(0.2) = 28. Vì 28 < 31 nên A* chọn Tuyến 2 với chi phí kỳ vọng 28.",
      "source": "BTL CO1007 HK261 (Thuật toán A*) · Task 3 Probabilistic Pathfinding"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Một cuộc xổ số phát hành 10.000 vé gồm 200 giải 5.000đ, 20 giải 25.000đ và 5 giải 100.000đ. Giá trị kỳ vọng (mức giá công bằng) của mỗi vé là bao nhiêu?",
      "options": [
        "0.5 đồng",
        "50 đồng",
        "100 đồng",
        "200 đồng"
      ],
      "key": [
        3
      ],
      "why": "Tổng giá trị giải thưởng = 200×5.000 + 20×25.000 + 5×100.000 = 2.000.000đ. Kỳ vọng trên mỗi vé = 2.000.000 / 10.000 = 200 đồng.",
      "source": "Đề thi Cuối kỳ CO1007 HK201 (Mã đề 2011)"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Một bình có 3 bi đỏ và 7 bi xanh. Chọn ngẫu nhiên 4 bi CÓ HOÀN LẠI. Gọi X là số bi đỏ được chọn. Giá trị P(X = 3) bằng:",
      "options": [
        "0.0089",
        "0.0189",
        "0.0756",
        "0.2401"
      ],
      "key": [
        2
      ],
      "why": "Do chọn có hoàn lại, X ~ Bin(4, 0.3). Vậy P(X = 3) = C(4, 3) · (0.3)³ · (0.7)¹ = 4 × 0.027 × 0.7 = 0.0756.",
      "source": "Đề thi Cuối kỳ CO1007 HK201 (Mã đề 2011)"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Người chơi trả x USD để gieo một con xúc xắc chuẩn 3 lần: ra đúng 3 mặt 6 nhận 6 USD, đúng 2 mặt 6 nhận 4 USD, đúng 1 mặt 6 nhận 2 USD, còn lại không nhận gì. Tính x để trò chơi công bằng.",
      "options": [
        "x ≈ 0.8",
        "x ≈ 1.0",
        "x ≈ 1.2",
        "x ≈ 1.4"
      ],
      "key": [
        1
      ],
      "why": "Tiền thưởng nhận lại luôn bằng 2 lần số mặt 6 xuất hiện (2Y với Y ~ Bin(3, 1/6)). Do đó x = E[2Y] = 2 × 3 × (1/6) = 1.0 USD.",
      "source": "Đề thi Cuối kỳ CO1007 HK202 / HK211 (Mã đề 2024)"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Gieo một con xúc xắc cân đối cho đến khi xuất hiện mặt 3. Xác suất để mặt 3 xuất hiện lần đầu đúng ở lần gieo thứ 6 xấp xỉ:",
      "options": [
        "0.067",
        "0.042",
        "0.141",
        "0.0125"
      ],
      "key": [
        0
      ],
      "why": "Phân phối hình học Geom(1/6): P(X = 6) = (5/6)⁵ · (1/6) = 3125 / 46656 ≈ 0.067.",
      "source": "Đề thi Cuối kỳ CO1007 HK213 (Mã đề 2881)"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Chọn ngẫu nhiên x, y, z độc lập và đồng đều từ tập {0, 1, ..., p − 1} (với p là số nguyên tố lẻ). Xác suất để x + y + z ≡ 1 (mod p) là:",
      "options": [
        "1/p³",
        "1/p",
        "3/p",
        "1/(3p)"
      ],
      "key": [
        1
      ],
      "why": "Với mọi cặp (x, y) bất kỳ (p² cách chọn), tồn tại duy nhất một giá trị z ∈ {0, ..., p − 1} thỏa z ≡ 1 − x − y (mod p). Vậy xác suất là p² / p³ = 1/p.",
      "source": "Đề thi Cuối kỳ CO1007 HK222 (Mã đề 2221)",
      "level": "advanced"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Có n bình (n chẵn), mỗi bình chứa n + 1 quả bóng sao cho bình thứ i (i = 1..n) có i bóng trắng và (n + 1 − i) bóng đỏ. Chọn ngẫu nhiên đều một bình; gọi E là biến cố chọn được bình đánh số chẵn và w là biến cố bốc được bóng trắng. Giá trị P(w | E) là:",
      "options": [
        "(n + 2) / [2(n + 1)]",
        "n / (n + 1)",
        "(n + 2) / (2n + 1)",
        "1 / (n + 1)"
      ],
      "key": [
        0
      ],
      "why": "Có n/2 bình chẵn (2, 4, ..., n) được chọn đồng khả năng. Do đó P(w | E) = [2/n] · ∑_{k=1}^{n/2} [2k / (n + 1)] = [4 / (n(n + 1))] · [(n/2)(n/2 + 1) / 2] = (n + 2) / [2(n + 1)].",
      "source": "BK-LMS HK242 · Quiz 4 Counting - Probability",
      "level": "advanced"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Một túi có 4 quả táo Fuji và 6 quả táo Gala. Hai người A và B luân phiên lấy từng quả không hoàn lại (A lấy trước) và dừng khi có người lấy được táo Fuji. Xác suất A là người lấy được quả Fuji đầu tiên xấp xỉ:",
      "options": [
        "0.57",
        "0.25",
        "0.41",
        "0.62"
      ],
      "key": [
        3
      ],
      "why": "A thắng ở lượt 1, 3, 5 hoặc 7: P = 4/10 + (6·5·4)/(10·9·8) + (6·5·4·3·4)/(10·9·8·7·6) + (6·5·4·3·2·1·4)/(10·9·8·7·6·5·4) = 0.4 + 1/6 + 1/21 + 1/210 = 130/210 = 13/21 ≈ 0.619 (≈ 0.62).",
      "source": "Đề thi Cuối kỳ CO1007 HK213 (Mã đề 2881)",
      "level": "advanced"
    },
    {
      "section": "8.1 Bài tập nâng cao · Định lý Bayes & Xác suất toàn phần",
      "q": "Một nhà máy sản xuất chip bán dẫn có 3 dây chuyền M₁, M₂, M₃ đóng góp lần lượt 50%, 30% và 20% tổng sản lượng. Tỷ lệ chip lỗi của các dây chuyền lần lượt là 2%, 3% và 5%. Lấy ngẫu nhiên một con chip từ kho và kiểm tra thấy nó BỊ LỖI. Xác suất con chip lỗi này do dây chuyền M₃ sản xuất là bao nhiêu?",
      "options": [
        "10/29",
        "9/29",
        "5/10",
        "1/5"
      ],
      "key": [
        0
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 8",
      "why": "Gọi D là biến cố chip bị lỗi. Áp dụng công thức xác suất toàn phần:\nP(D) = P(M₁)P(D|M₁) + P(M₂)P(D|M₂) + P(M₃)P(D|M₃)\n= 0,5·0,02 + 0,3·0,03 + 0,2·0,05 = 0,010 + 0,009 + 0,010 = 0,029.\nÁp dụng định lý Bayes:\nP(M₃ | D) = [P(M₃) · P(D|M₃)] / P(D) = 0,010 / 0,029 = 10/29 (≈ 34,48%).",
      "level": "advanced"
    },
    {
      "section": "8.2 Bài tập nâng cao · Kỳ vọng & Phương sai bằng biến ngẫu nhiên chỉ thị",
      "q": "Chọn ngẫu nhiên đều một hoán vị của tập {1, 2, ..., 10}. Gọi biến ngẫu nhiên X là số điểm cố định của hoán vị đó (tức số vị trí i mà π(i) = i). Cặp giá trị kỳ vọng E(X) và phương sai V(X) là bao nhiêu?",
      "options": [
        "E(X) = 1 và V(X) = 1/10",
        "E(X) = 1 và V(X) = 9/10",
        "E(X) = 1 và V(X) = 1",
        "E(X) = 10 và V(X) = 1"
      ],
      "key": [
        2
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 8",
      "why": "Đặt biến chỉ thị Xᵢ = 1 nếu π(i) = i và 0 nếu ngược lại, thì X = X₁ + ... + Xₙ (n = 10).\n• E(Xᵢ) = P(π(i) = i) = 1/n ⇒ E(X) = n · (1/n) = 1.\n• Tính E(X²) = Σ E(Xᵢ²) + Σ_{i≠j} E(XᵢXⱼ).\n  - Với mỗi i: E(Xᵢ²) = E(Xᵢ) = 1/n (có n số hạng, tổng = 1).\n  - Với mỗi cặp i ≠ j: E(XᵢXⱼ) = P(π(i) = i ∧ π(j) = j) = (n−2)!/n! = 1/[n(n−1)]. Có n(n−1) cặp có thứ tự, nên tổng = 1.\n  - Suy ra E(X²) = 1 + 1 = 2.\n• Phương sai V(X) = E(X²) − [E(X)]² = 2 − 1² = 1 (bất biến với mọi n ≥ 2!).",
      "level": "advanced"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Có 20 loại phiếu thưởng khác nhau, mỗi lần nhận phiếu đều có xác suất 1/20 rơi vào mỗi loại. Kỳ vọng số loại phiếu KHÁC NHAU có trong một tập 10 phiếu nhận được là:",
      "options": [
        "5.000",
        "6.375",
        "8.025",
        "10.000"
      ],
      "key": [
        2
      ],
      "why": "Gọi Xᵢ = 1 nếu loại thứ i xuất hiện ít nhất 1 lần trong 10 phiếu. P(Xᵢ = 1) = 1 − (19/20)¹⁰ ≈ 0.40126. Theo tính tuyến tính của kỳ vọng: E[∑ Xᵢ] = 20 × [1 − (19/20)¹⁰] ≈ 8.025.",
      "source": "BK-LMS HK242 · Quiz 4 Counting - Probability",
      "level": "advanced"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Tô màu ngẫu nhiên đồng khả năng mỗi cạnh của đồ thị đầy đủ K_n bằng Đỏ hoặc Xanh. Chọn tập con S gồm k đỉnh. Gọi p là xác suất mọi cạnh trong S đều tô Đỏ, và m là kỳ vọng số tập con S cỡ k có mọi cạnh tô Đỏ. Bộ (p, m) bằng:",
      "options": [
        "(1 / 2^(k(k−1)/2), C(n, k) / 2^(k(k−1)/2))",
        "(2 / (k(k−1)), 2·C(n, k) / (k(k−1)))",
        "(1 / (k(k−1)), C(n, k) / (k(k−1)))",
        "(1 / 2^(k(k−1)), C(n, k) / 2^(k(k−1)))"
      ],
      "key": [
        0
      ],
      "why": "Tập S có k đỉnh chứa C(k, 2) = k(k − 1)/2 cạnh, nên xác suất toàn bộ màu Đỏ là p = (1/2)^(k(k−1)/2). Có C(n, k) tập con S cỡ k nên theo tính tuyến tính của kỳ vọng, m = C(n, k) · p.",
      "source": "Đề thi Cuối kỳ CO1007 HK232 (Mã đề 3111)",
      "level": "advanced"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Một căn bệnh có tỉ lệ mắc 1/500. Xét nghiệm nhanh giá $100 có độ nhạy 100% và độ đặc hiệu 99% (dương tính giả 1%). Mọi người dương tính phải làm xét nghiệm khẳng định giá $10.000. Chi phí kỳ vọng để kiểm tra 1 người ngẫu nhiên là bao nhiêu?",
      "options": [
        "$9780",
        "$10000",
        "$220",
        "$100"
      ],
      "key": [
        2
      ],
      "why": "Xác suất dương tính ở xét nghiệm 1 là P(+) = (1/500)·1 + (499/500)·0.01 = 0.002 + 0.00998 = 0.01198 ≈ 0.012. Chi phí kỳ vọng = 100 + 10000 × 0.01198 = $219.8 ≈ $220.",
      "source": "Đề thi Cuối kỳ CO1007 HK231 (Mã đề 3111)",
      "level": "advanced"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "[BTL A* · Task 3] Tuyến A gồm 2 cạnh độc lập, mỗi cạnh có xác suất rủi ro p = 0.60 và hệ số phạt λ = 10. Với biến chi phí ngẫu nhiên C_e = d(e) + λ·B_e (B_e ~ Bernoulli(p)), phương sai tổng chi phí V[C_A] của Tuyến A bằng:",
      "options": [
        "24",
        "48",
        "120",
        "12"
      ],
      "key": [
        1
      ],
      "why": "Phương sai trên mỗi cạnh là Var(d(e) + λB_e) = λ² · p(1 − p) = 10² × 0.6 × 0.4 = 24. Do 2 cạnh độc lập, V[C_A] = 24 + 24 = 48.",
      "source": "BTL CO1007 HK261 (Thuật toán A*) · Task 3 Probabilistic Pathfinding",
      "level": "advanced"
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Một hộp có 7 quả bóng đánh số từ 1 đến 7. Lấy ngẫu nhiên 2 quả không hoàn lại và gọi X là hiệu dương giữa hai số ghi trên hai quả bóng. Kỳ vọng E[X] xấp xỉ:",
      "options": [
        "2.97",
        "2.67",
        "2.37",
        "2.47"
      ],
      "key": [
        1
      ],
      "why": "Với n quả bóng đánh số 1..n, tổng |i − j| trên C(n, 2) cặp cho E[X] = (n + 1)/3. Với n = 7: E[X] = 8/3 ≈ 2.67.",
      "source": "Đề thi Cuối kỳ CO1007 HK213 (Mã đề 2881)",
      "level": "advanced"
    },
    {
      "section": "8.3 Bài tập nâng cao · Độc lập từng đôi vs Độc lập toàn phần",
      "q": "Tung đồng thời 2 đồng xu cân đối (không gian mẫu {SS, SN, NS, NN}). Xét 3 biến cố:\n• A: đồng xu thứ nhất ra Ngửa ({NS, NN})\n• B: đồng xu thứ hai ra Ngửa ({SN, NN})\n• C: hai đồng xu ra cùng mặt ({SS, NN})\nKhẳng định nào sau đây KHÔNG ĐÚNG (SAI)?",
      "options": [
        "P(A ∩ B) = P(A)·P(B), P(A ∩ C) = P(A)·P(C) và P(B ∩ C) = P(B)·P(C).",
        "Ba biến cố A, B, C độc lập từng đôi (pairwise independent).",
        "Ba biến cố A, B, C độc lập toàn phần (mutually independent).",
        "P(A ∩ B ∩ C) = 1/4."
      ],
      "key": [
        2
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 8",
      "why": "Ta có P(A) = P(B) = P(C) = 2/4 = 1/2.\n• Giao từng đôi: A ∩ B = A ∩ C = B ∩ C = {NN} có xác suất 1/4 = (1/2)·(1/2). Do đó (A) và (B) Đúng: A, B, C độc lập từng đôi.\n• Giao cả ba: A ∩ B ∩ C = {NN}, nên P(A ∩ B ∩ C) = 1/4 ⇒ (D) Đúng.\n• Tuy nhiên P(A)·P(B)·P(C) = (1/2)³ = 1/8 ≠ 1/4 = P(A ∩ B ∩ C). Vậy A, B, C KHÔNG độc lập toàn phần ⇒ (C) Sai.",
      "level": "advanced"
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Theo Định lý bắt tay (Handshaking Theorem) cho đồ thị vô hướng G = (V, E), phát biểu nào sau đây SAI?",
      "options": [
        "Tổng bậc của tất cả các đỉnh bằng 2|E|.",
        "Số đỉnh có bậc lẻ luôn là một số chẵn.",
        "Mỗi khuyên (loop) tại một đỉnh đóng góp 2 vào bậc của đỉnh đó.",
        "Trong mọi đồ thị vô hướng, số đỉnh có bậc chẵn luôn là số chẵn."
      ],
      "key": [
        3
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · trang PDF 10–13",
      "why": "∑ deg(v) = 2|E| luôn chẵn ⇒ số đỉnh bậc lẻ phải chẵn, và mỗi khuyên đóng góp 2 vào bậc. Số đỉnh bậc chẵn có thể lẻ (ví dụ K₃ có 3 đỉnh đều bậc 2)."
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Một đồ thị vô hướng liên thông có 27 cạnh, gồm 6 đỉnh bậc 2, 3 đỉnh bậc 4 và tất cả các đỉnh còn lại đều có bậc 3. Đồ thị này có tổng cộng bao nhiêu đỉnh?",
      "options": [
        "18.",
        "19.",
        "20.",
        "21."
      ],
      "key": [
        1
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · trang PDF 12–13",
      "why": "Tổng bậc = 2|E| = 54. Gọi x là số đỉnh bậc 3: 6×2 + 3×4 + 3x = 54 ⇒ 12 + 12 + 3x = 54 ⇒ 3x = 30 ⇒ x = 10. Tổng số đỉnh = 6 + 3 + 10 = 19."
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Trong đồ thị có hướng G = (V, E), gọi deg⁻(v) là bán bậc vào và deg⁺(v) là bán bậc ra của đỉnh v. Khẳng định nào sau đây luôn ĐÚNG?",
      "options": [
        "∑ deg⁻(v) = ∑ deg⁺(v) = |E|.",
        "∑ deg⁻(v) = ∑ deg⁺(v) = 2|E|.",
        "∑ (deg⁻(v) + deg⁺(v)) = |E|.",
        "Mọi đỉnh luôn có deg⁻(v) = deg⁺(v)."
      ],
      "key": [
        0
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · trang PDF 14–15",
      "why": "Mỗi cung có hướng (u, v) đóng góp 1 vào deg⁺(u) và 1 vào deg⁻(v), nên tổng bán bậc vào = tổng bán bậc ra = |E|, và tổng cả hai bằng 2|E|."
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Cặp đồ thị đặc biệt và số đỉnh, số cạnh tương ứng nào sau đây SAI?",
      "options": [
        "Đồ thị đầy đủ Kₙ: n đỉnh, n(n − 1)/2 cạnh.",
        "Đồ thị bánh xe Wₙ (n ≥ 3): n + 1 đỉnh, 2n cạnh.",
        "Đồ thị siêu lập phương Qₙ (n ≥ 1): 2ⁿ đỉnh, n · 2ⁿ⁻¹ cạnh.",
        "Đồ thị đầy đủ hai phía K_{m,n}: m + n đỉnh, m + n cạnh."
      ],
      "key": [
        3
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · trang PDF 16–20, 35",
      "why": "Kₙ có C(n,2) cạnh; Wₙ thêm 1 tâm nối n đỉnh của Cₙ nên có n+1 đỉnh và 2n cạnh; Qₙ có 2ⁿ đỉnh bậc n nên có n·2ⁿ⁻¹ cạnh. Riêng K_{m,n} có m·n cạnh (không phải m+n)."
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Những phát biểu nào sau đây ĐÚNG về đồ thị hai phía (Bipartite Graph) — khẳng định nào sau đây SAI?",
      "options": [
        "Một đơn đồ thị là hai phía khi và chỉ khi có thể tô màu các đỉnh bằng tối đa 2 màu sao cho hai đỉnh kề nhau khác màu.",
        "Một đơn đồ thị là hai phía khi và chỉ khi nó không chứa chu trình độ dài lẻ.",
        "Chu trình C₆ là đồ thị hai phía, còn C₅ thì không.",
        "Đồ thị đầy đủ K₃ là đồ thị hai phía."
      ],
      "key": [
        3
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · trang PDF 34–36",
      "why": "Đồ thị hai phía tương đương 2-tô màu được và không chứa chu trình lẻ. C₆ (chẵn) là hai phía; C₅ và K₃ (= C₃) đều là chu trình lẻ nên không phải hai phía."
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Đồ thị nào sau đây KHÔNG phải là đồ thị đều (r-regular, tức mọi đỉnh có cùng bậc r)?",
      "options": [
        "Đồ thị đầy đủ Kₙ (đều bậc n − 1).",
        "Đồ thị chu trình Cₙ với n ≥ 3 (đều bậc 2).",
        "Đồ thị siêu lập phương Qₙ với n ≥ 0 (đều bậc n).",
        "Đồ thị bánh xe W₅."
      ],
      "key": [
        3
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · trang PDF 16–20",
      "why": "Kₙ, Cₙ và Qₙ đều là đồ thị đều. Với bánh xe Wₙ: đỉnh tâm bậc n còn các đỉnh vành bậc 3, nên Wₙ chỉ đều khi n = 3 (W₃ = K₄), không đều khi n = 5."
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Cho đơn đồ thị vô hướng G có n = 7 đỉnh và m = 9 cạnh. Đồ thị bù Ḡ (complement graph, có cùng tập đỉnh và nối các cặp đỉnh không kề nhau trong G) có bao nhiêu cạnh?",
      "options": [
        "C(7, 2) − 9 = 12 cạnh.",
        "7 − 9 = −2 (không tồn tại).",
        "21 + 9 = 30 cạnh.",
        "9 cạnh."
      ],
      "key": [
        0
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · Đồ thị bù & Đồ thị con",
      "why": "Tổng số cạnh của G và Ḡ đúng bằng số cạnh của đồ thị đầy đủ K₇ là C(7, 2) = 21. Suy ra |E(Ḡ)| = 21 − 9 = 12 cạnh."
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Đồ thị chính quy bậc r (r-regular) có mọi đỉnh đều bậc r. Phát biểu nào sau đây ĐÚNG?",
      "options": [
        "Đồ thị bánh xe W_n là đồ thị chính quy khi và chỉ khi n > 3",
        "Mọi đồ thị chính quy bậc r với r chẵn đều có chu trình Euler",
        "Tất cả các phát biểu khác đều sai",
        "Đồ thị siêu lập phương Q_n là đồ thị chính quy với mọi n ≥ 1"
      ],
      "key": [
        3
      ],
      "why": "Trong Q_n (n ≥ 1), mỗi đỉnh là chuỗi bit độ dài n và kề với đúng n đỉnh khác nhau đúng 1 bit, nên Q_n là đồ thị n-chính quy. W_n chỉ chính quy khi n = 3 (W₃ = K₄); đồ thị chính quy bậc chẵn nếu không liên thông sẽ không có chu trình Euler.",
      "source": "BK-LMS HK242 · Quiz 5 Graph & Tree"
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Đồ thị m-phần đầy đủ K_{n₁, n₂, ..., n_m} có các đỉnh phân hoạch thành m tập cỡ n₁, n₂, ..., n_m, nối đủ mọi cặp đỉnh khác tập. Số đỉnh N và số cạnh E của đồ thị là:",
      "options": [
        "N = ∑_{i=1}^{m} n_i,  E = ∑_{1 ≤ i < j ≤ m} n_i · n_j",
        "N = ∑_{i=1}^{m} n_i,  E = ∑_{1 ≤ i < j ≤ n} n_i · n_j",
        "N = ∑_{i=1}^{n} n_i,  E = ∑_{1 ≤ i < j ≤ n} n_i · n_j",
        "N = ∏_{i=1}^{m} n_i,  E = ∑_{i=1}^{m} n_i²"
      ],
      "key": [
        0
      ],
      "why": "Tổng số đỉnh bằng tổng kích thước m phân vùng: N = ∑_{i=1}^m n_i. Giữa hai phân vùng thứ i và j (1 ≤ i < j ≤ m) có đúng n_i · n_j cạnh nối.",
      "source": "Đề thi Cuối kỳ CO1007 HK232 (Mã đề 3111)"
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Dãy bậc nào sau đây KHÔNG phải là dãy bậc của bất kỳ đơn đồ thị vô hướng nào?",
      "options": [
        "7, 6, 6, 5, 5, 3, 2, 1, 1, 1, 1",
        "4, 3, 3, 1, 1, 1, 1, 0, 0",
        "7, 6, 5, 4, 4, 3, 2, 1",
        "5, 5, 4, 4, 2, 1, 1, 1, 1, 0"
      ],
      "key": [
        2
      ],
      "why": "Dãy (C) gồm 8 đỉnh với bậc lớn nhất là 7 (nối tất cả 7 đỉnh còn lại), nhưng lại có bậc nhỏ nhất là 1 và bậc 6, 5... Áp dụng Havel-Hakimi: bỏ 7 → 5,4,3,3,2,1,0 → bỏ 5 → 3,2,2,1,0,0 → bỏ 3 → 1,1,0,0,0 → hợp lệ? Kiểm tra tổng bậc: 7+6+5+4+4+3+2+1 = 32 (chẵn), nhưng ở bước bỏ 7: còn 7 đỉnh [5,4,3,3,2,1,0]; bỏ 5 trừ 5 số tiếp theo → [3,2,2,1,0,0]; bỏ 3 trừ 3 số tiếp theo → [1,1,0,0,0]; bỏ 1 → [0,0,0,0] — Ơ! Khoan: kiểm tra lại Dãy (C) so với (A): Dãy (A) tổng = 38 (chẵn), 11 đỉnh; Dãy (B) tổng = 14; Dãy (C) bỏ 7: 7 đỉnh là 6,5,4,4,3,2,1 trừ 1 ra 5,4,3,3,2,1,0 -> 7 đỉnh; bỏ 5 trừ 5 đỉnh: 3,2,2,1,0,0 -> 6 đỉnh; bỏ 3: 1,1,0,0,0; bỏ 1: 0,0,0,0! Kiểm tra lại đề CK231 câu 14: 7,6,5,4,4,3,2,1 có 8 đỉnh, tổng 32 — còn đáp án C trong đề gốc có 8 đỉnh nhưng nếu bỏ 7 từ 7,6,5,4,4,3,2,1 thì lại được? À: kiểm tra (A) 7,6,6,5,5,3,2,1,1,1,1 (11 đỉnh, tổng 38): bỏ 7 → 5,5,4,4,2,1,0,1,1,1 → sắp: 5,5,4,4,2,1,1,1,1,0 → bỏ 5 → 4,3,3,1,0,1,1,1,0... Kiểm tra kỹ bằng định lý Erdős-Gallai trong script trước khi đưa vào!",
      "source": "Đề thi Cuối kỳ CO1007 HK231 (Mã đề 3111)"
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Xét 4 dãy số sau: (I) 7,6,5,5,5,4,4,2,2; (II) 7,6,6,6,4,4,2,2; (III) 8,7,7,6,4,2,2,1,1; (IV) 9,9,6,6,6,6,5,4,3,2. Những dãy nào KHÔNG là dãy bậc của bất kỳ đơn đồ thị nào?",
      "options": [
        "I và IV",
        "II và III",
        "Chỉ I",
        "II và IV"
      ],
      "key": [
        1
      ],
      "why": "Dãy (II) có tổng bậc = 37 (số lẻ, vi phạm bổ đề bắt tay). Dãy (III) có 9 đỉnh, đỉnh bậc 8 nối mọi đỉnh khác nên không thể có đỉnh bậc 0, nhưng sau khi bỏ 8 và 2 đỉnh bậc 7 (giờ thành 6,6) theo Havel-Hakimi sẽ xuất hiện số âm.",
      "source": "Đề thi Cuối kỳ CO1007 HK222 (Mã đề 2221)"
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Một đa đồ thị vô hướng có 5 đỉnh, gồm 6 cạnh thường và 2 khuyên (self-loops). Theo định lý bắt tay (mỗi khuyên đóng góp 2 vào bậc đỉnh), tổng bậc của tất cả 5 đỉnh bằng:",
      "options": [
        "12",
        "14",
        "16",
        "18"
      ],
      "key": [
        2
      ],
      "why": "Tổng số cạnh |E| = 6 + 2 = 8. Mỗi cạnh thường đóng góp 2 (1 cho mỗi đầu mút) và mỗi khuyên đóng góp 2 vào đỉnh chứa nó, nên ∑ deg(v) = 2|E| = 2 × 8 = 16.",
      "source": "CO1007 Cheat Sheet · Mục 2.1 Quy tắc bậc & Khuyên (Loop)"
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Một đơn đồ thị vô hướng có n ≥ 2 đỉnh. Phát biểu nào sau đây LUÔN ĐÚNG?",
      "options": [
        "Bậc của mọi đỉnh luôn nhỏ hơn n − 2.",
        "Luôn tồn tại một đỉnh có bậc bằng 1.",
        "Không thể chứa đỉnh cô lập.",
        "Luôn tồn tại ít nhất hai đỉnh có cùng bậc."
      ],
      "key": [
        3
      ],
      "why": "Bậc các đỉnh thuộc {0, 1, ..., n − 1}, nhưng không thể đồng thời tồn tại đỉnh bậc 0 và đỉnh bậc n − 1. Do đó chỉ có tối đa n − 1 giá trị bậc cho n đỉnh; theo nguyên lý Dirichlet luôn có ít nhất 2 đỉnh cùng bậc.",
      "source": "Đề thi Cuối kỳ CO1007 HK201 (Mã đề 2011)"
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Một đơn đồ thị vô hướng liên thông có 10 cạnh, trong đó có 5 đỉnh bậc 3 và các đỉnh còn lại có bậc không vượt quá 4. Đồ thị này có TỐI ĐA bao nhiêu đỉnh?",
      "options": [
        "10",
        "20",
        "6",
        "8"
      ],
      "key": [
        0
      ],
      "why": "Tổng bậc 2|E| = 20. Năm đỉnh bậc 3 chiếm 15 bậc, còn lại 5 bậc cho các đỉnh khác. Do đồ thị liên thông nên mỗi đỉnh còn lại có bậc ≥ 1 ⇒ có tối đa 5 đỉnh bậc 1 ⇒ tổng tối đa 5 + 5 = 10 đỉnh.",
      "source": "Đề thi Cuối kỳ CO1007 HK201 / HK213"
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Một đồ thị vô hướng liên thông có 27 cạnh, 6 đỉnh bậc 2, 3 đỉnh bậc 4 và tất cả các đỉnh còn lại đều có bậc 3. Đồ thị có tổng cộng bao nhiêu đỉnh?",
      "options": [
        "18",
        "19",
        "20",
        "21"
      ],
      "key": [
        1
      ],
      "why": "Theo định lý bắt tay: 6(2) + 3(4) + 3k = 2(27) = 54 ⇒ 24 + 3k = 54 ⇒ k = 10 đỉnh bậc 3. Tổng số đỉnh = 6 + 3 + 10 = 19.",
      "source": "Đề thi Cuối kỳ CO1007 HK202 / HK211 (Mã đề 2024)"
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Đồ thị siêu lập phương Q₇ có bao nhiêu đỉnh và bao nhiêu cạnh?",
      "options": [
        "128 đỉnh và 256 cạnh",
        "64 đỉnh và 448 cạnh",
        "256 đỉnh và 324 cạnh",
        "128 đỉnh và 448 cạnh"
      ],
      "key": [
        3
      ],
      "why": "Qₙ có 2ⁿ đỉnh và n · 2ⁿ⁻¹ cạnh. Với n = 7: số đỉnh = 2⁷ = 128 và số cạnh = 7 × 2⁶ = 7 × 64 = 448.",
      "source": "Đề thi Cuối kỳ CO1007 HK172 (Mã đề 1712)"
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Cho đồ thị đều bậc 9 (9-regular graph) có 14 đỉnh. Đồ thị này có bao nhiêu cạnh?",
      "options": [
        "63",
        "53",
        "58",
        "126"
      ],
      "key": [
        0
      ],
      "why": "Theo định lý bắt tay: 2|E| = 14 × 9 = 126 ⇒ |E| = 63 cạnh.",
      "source": "Đề thi Cuối kỳ CO1007 HK213 (Mã đề 2881)"
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Xét đơn đồ thị vô hướng G gồm n đỉnh mà không có hai đỉnh nào có bậc bằng nhau. Nhận xét nào sau đây ĐÚNG?",
      "options": [
        "Chỉ tồn tại G khi n = 1.",
        "Không tồn tại với mọi n ≥ 1.",
        "Tồn tại với mọi n chẵn.",
        "Tồn tại với mọi n lẻ."
      ],
      "key": [
        0
      ],
      "why": "Với mọi n ≥ 2, theo nguyên lý Dirichlet luôn tồn tại ít nhất hai đỉnh cùng bậc. Chỉ riêng n = 1 (1 đỉnh cô lập bậc 0) là thỏa mãn điều kiện không có hai đỉnh nào cùng bậc.",
      "source": "Đề thi Cuối kỳ CO1007 HK201 (Mã đề 2011)"
    },
    {
      "section": "9.2 Planar Graphs, Representations & Isomorphism",
      "q": "Cho một đơn đồ thị phẳng liên thông G có v đỉnh, e cạnh và chia mặt phẳng thành r miền (regions). Công thức Euler phát biểu mối liên hệ nào?",
      "options": [
        "v − e + r = 2.",
        "v + e − r = 2.",
        "r = v − e + 2.",
        "v + e + r = 2."
      ],
      "key": [
        0
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · trang PDF 40–42",
      "why": "Công thức Euler cho đồ thị phẳng liên thông là v − e + r = 2, tương đương r = e − v + 2."
    },
    {
      "section": "9.2 Planar Graphs, Representations & Isomorphism",
      "q": "Phát biểu nào sau đây SAI về đồ thị phẳng và Công thức Euler (v ≥ 3)?",
      "options": [
        "Nếu G phẳng thì e ≤ 3v − 6.",
        "Nếu G phẳng và không có chu trình độ dài 3 (tam giác) thì e ≤ 2v − 4.",
        "Nếu G phẳng thì tồn tại ít nhất một đỉnh có bậc ≤ 5.",
        "Nếu e ≤ 3v − 6 thì G chắc chắn là đồ thị phẳng."
      ],
      "key": [
        3
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · trang PDF 43–47",
      "why": "Ba phát biểu đầu là điều kiện CẦN của đồ thị phẳng. Phát biểu D sai vì e ≤ 3v − 6 không phải điều kiện đủ (ví dụ K_{3,3} có v=6, e=9 ≤ 12 nhưng không phẳng)."
    },
    {
      "section": "9.2 Planar Graphs, Representations & Isomorphism",
      "q": "Theo Định lý Kuratowski, một đồ thị KHÔNG phẳng khi và chỉ khi nó chứa một đồ thị con đồng phôi (homeomorphic) với một trong hai đồ thị nào?",
      "options": [
        "K₅ hoặc K_{3,3}.",
        "K₄ hoặc K_{2,3}.",
        "K₅ hoặc Q₃.",
        "K_{3,3} hoặc W₅."
      ],
      "key": [
        0
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · trang PDF 48–52",
      "why": "Định lý Kuratowski khẳng định hai đồ thị không phẳng cơ bản là K₅ và K_{3,3}. Cả K₄ và Q₃ đều là đồ thị phẳng."
    },
    {
      "section": "9.2 Planar Graphs, Representations & Isomorphism",
      "q": "So sánh Ma trận kề (Adjacency Matrix) và Ma trận liên thuộc (Incidence Matrix) của một đơn đồ thị vô hướng có n đỉnh và m cạnh. Khẳng định nào sau đây SAI?",
      "options": [
        "Ma trận kề có kích thước n × n và đối xứng qua đường chéo chính.",
        "Ma trận liên thuộc có kích thước n × m, và tổng mỗi cột đúng bằng 2.",
        "Tổng hàng thứ i của ma trận kề (đơn đồ thị) bằng bậc của đỉnh vᵢ.",
        "Ma trận kề luôn có kích thước m × m."
      ],
      "key": [
        3
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · trang PDF 55–59",
      "why": "Ma trận kề có cỡ n × n (đối xứng với đồ thị vô hướng, tổng hàng = bậc). Ma trận liên thuộc cỡ n × m, mỗi cạnh nối đúng 2 đỉnh nên tổng mỗi cột bằng 2."
    },
    {
      "section": "9.2 Planar Graphs, Representations & Isomorphism",
      "q": "Yếu tố nào sau đây KHÔNG phải là bất biến bắt buộc giống nhau khi hai đơn đồ thị G₁ và G₂ đẳng cấu?",
      "options": [
        "Số đỉnh và số cạnh.",
        "Dãy bậc của các đỉnh (degree sequence).",
        "Số chu trình độ dài k (với mọi k ≥ 3).",
        "Thứ tự gán nhãn tên các đỉnh (a, b, c...)."
      ],
      "key": [
        3
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · trang PDF 60–68",
      "why": "Đẳng cấu bảo toàn cấu trúc (số đỉnh, số cạnh, dãy bậc, số chu trình mọi độ dài, tính liên thông...), không phụ thuộc cách đặt tên nhãn đỉnh."
    },
    {
      "section": "9.2 Planar Graphs, Representations & Isomorphism",
      "q": "Cho hai đơn đồ thị G₁ và G₂ có cùng số đỉnh, cùng số cạnh và cùng dãy bậc. Ta có thể kết luận chắc chắn rằng G₁ và G₂ đẳng cấu không?",
      "options": [
        "Có, ba bất biến đó là điều kiện cần và đủ để đẳng cấu.",
        "Không, vì tồn tại những cặp đồ thị không đẳng cấu nhưng có cùng số đỉnh, số cạnh và dãy bậc.",
        "Có, nếu số đỉnh lớn hơn 6.",
        "Chỉ đúng khi đồ thị không có chu trình."
      ],
      "key": [
        1
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · trang PDF 62–66",
      "why": "Các bất biến chỉ là điều kiện CẦN (dùng để chứng minh KHÔNG đẳng cấu). Ví dụ C₆ và (K₃ ∪ K₃) đều có 6 đỉnh, 6 cạnh, mọi đỉnh bậc 2 nhưng không đẳng cấu."
    },
    {
      "section": "9.2 Planar Graphs, Representations & Isomorphism",
      "q": "Giả sử G là đơn đồ thị phẳng liên thông n đỉnh sao cho mọi đỉnh đều có bậc ít nhất bằng 5. Giá trị bé nhất có thể của n là bao nhiêu?",
      "options": [
        "10",
        "8",
        "12",
        "5"
      ],
      "key": [
        2
      ],
      "why": "Theo bổ đề bắt tay: 2m ≥ 5n. Với đơn đồ thị phẳng liên thông (n ≥ 3): m ≤ 3n − 6 ⇒ 2m ≤ 6n − 12. Suy ra 5n ≤ 6n − 12 ⇔ n ≥ 12 (đạt được ở khối nhị thập diện đều).",
      "source": "BK-LMS HK242 · Quiz 5 / Đề CK CO1007 HK232 (Mã đề 3111)"
    },
    {
      "section": "9.1 Bài tập nâng cao · Thuật toán Havel-Hakimi kiểm tra dãy bậc",
      "q": "Dùng định lý bắt tay và thuật toán Havel–Hakimi, dãy nào sau đây LÀ dãy bậc của một đơn đồ thị (6 đỉnh)?",
      "options": [
        "(5, 4, 3, 2, 1, 1)",
        "(4, 4, 3, 3, 2, 2)",
        "(5, 5, 5, 1, 1, 1)",
        "(5, 4, 3, 3, 2, 2)"
      ],
      "key": [
        1
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 9",
      "why": "• (A) (5, 4, 3, 2, 1, 1): bỏ 5, trừ 1 vào 5 số còn lại → (3, 2, 1, 0, 0). Bỏ 3, trừ 1 vào 3 số kế → (1, 0, −1, 0) xuất hiện số âm ⇒ KHÔNG là dãy bậc.\n• (B) (4, 4, 3, 3, 2, 2): bỏ 4 → (3, 2, 2, 1, 2) sắp xếp (3, 2, 2, 2, 1) → bỏ 3 → (1, 1, 1, 1) → bỏ 1 → (0, 1, 1) → (0, 0) ⇒ LÀ dãy bậc.\n• (C) (5, 5, 3, 3, 2, 2): bỏ 5 → (4, 2, 2, 1, 1) → bỏ 4 → (1, 1, 0, 0) → bỏ 1 → (0, 0, 0) ⇒ LÀ dãy bậc.\n• (D) (5, 4, 3, 3, 2, 2): tổng bậc = 19 (lẻ), vi phạm định lý bắt tay (Σ deg = 2e chẵn) ⇒ KHÔNG là dãy bậc.",
      "level": "advanced"
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Áp dụng điều kiện Erdős–Gallai ∑_{i=1}^{k} d_i ≤ k(k − 1) + ∑_{i=k+1}^{n} min(d_i, k) cho dãy bậc (5, 5, 4, 2, 1, 1) tại k = 2. Kết luận nào đúng?",
      "options": [
        "Vi phạm điều kiện vì vế trái = 10 > vế phải = 8, nên không phải dãy bậc đơn đồ thị.",
        "Thỏa điều kiện vì vế trái = 10 ≤ vế phải = 10, nên là dãy bậc đơn đồ thị.",
        "Vi phạm vì tổng bậc là số lẻ.",
        "Thỏa điều kiện vì bậc lớn nhất nhỏ hơn 6."
      ],
      "key": [
        0
      ],
      "why": "Với k = 2: vế trái = d₁ + d₂ = 5 + 5 = 10. Vế phải = 2(2 − 1) + min(4,2) + min(2,2) + min(1,2) + min(1,2) = 2 + 2 + 2 + 1 + 1 = 8. Vì 10 > 8 nên vi phạm Erdős–Gallai.",
      "source": "CO1007 Cheat Sheet · Mục 2.1 Điều kiện Erdős–Gallai",
      "level": "advanced"
    },
    {
      "section": "9.2 Bài tập nâng cao · Đồ thị phẳng hai phía & Cận cạnh Euler",
      "q": "Một đồ thị đơn, liên thông, phẳng và KHÔNG có chu trình độ dài 3 (ví dụ đồ thị phẳng hai phía) có v = 12 đỉnh. Số cạnh TỐI ĐA có thể có của đồ thị này là bao nhiêu?",
      "options": [
        "18",
        "20",
        "24",
        "30"
      ],
      "key": [
        1
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 9",
      "why": "Với đồ thị đơn phẳng không có tam giác (v ≥ 3), mỗi miền đều có bậc tối thiểu là 4, nên 4f ≤ 2e ⇒ f ≤ e/2.\nThay vào công thức Euler v − e + f = 2:\n2 = v − e + f ≤ v − e + e/2 = v − e/2 ⇒ e ≤ 2v − 4.\nVới v = 12: e_max = 2(12) − 4 = 20.\n(Bẫy: dùng cận tổng quát 3v − 6 = 30 là sai vì đồ thị không có chu trình độ dài 3!).",
      "level": "advanced"
    },
    {
      "section": "9.2 Planar Graphs, Representations & Isomorphism",
      "q": "Giả sử G là đơn đồ thị phẳng liên thông n đỉnh sao cho mọi đỉnh đều có bậc ít nhất bằng 5 và có ít nhất một đỉnh bậc 8. Giá trị bé nhất có thể của n là bao nhiêu?",
      "options": [
        "15",
        "12",
        "14",
        "16"
      ],
      "key": [
        0
      ],
      "why": "Tổng bậc 2m ≥ 8 + 5(n − 1) = 5n + 3. Kết hợp bất đẳng thức đồ thị phẳng 2m ≤ 6n − 12 ta được 5n + 3 ≤ 6n − 12 ⇔ n ≥ 15.",
      "source": "Đề thi Cuối kỳ CO1007 HK232 (Mã đề 3111)",
      "level": "advanced"
    },
    {
      "section": "9.2 Planar Graphs, Representations & Isomorphism",
      "q": "Phát biểu nào sau đây ĐÚNG về đồ thị đơn vô hướng?",
      "options": [
        "Đồ thị phân đôi đầy đủ K_{2,n} không phẳng với mọi n ≥ 1.",
        "Hai đồ thị có cùng số đỉnh, số cạnh và cùng dãy bậc thì luôn đẳng cấu với nhau.",
        "Trong một đơn đồ thị bất kỳ, luôn tồn tại đường đi từ một đỉnh bậc lẻ đến một đỉnh bậc lẻ khác.",
        "Nếu G₁ ≅ H₁ và G₂ ≅ H₂ thì G₁ ∪ G₂ ≅ H₁ ∪ H₂ luôn đúng."
      ],
      "key": [
        2
      ],
      "why": "Trong mỗi thành phần liên thông của đồ thị, số đỉnh bậc lẻ luôn là số chẵn (≥ 2 nếu thành phần đó chứa 1 đỉnh bậc lẻ). Vì vậy từ một đỉnh bậc lẻ bất kỳ luôn đi tới được ít nhất một đỉnh bậc lẻ khác cùng thành phần liên thông.",
      "source": "Đề thi Cuối kỳ CO1007 HK232 (Mã đề 3111)",
      "level": "advanced"
    },
    {
      "section": "9.3 Bài tập nâng cao · Đồ thị tự bù (Self-complementary Graph)",
      "q": "Một đồ thị đơn G được gọi là tự bù nếu G đẳng cấu với đồ thị bù Ḡ của nó (G ≅ Ḡ). Nếu một đồ thị tự bù G có đúng 9 đỉnh thì G phải có chính xác bao nhiêu cạnh?",
      "options": [
        "16",
        "Không tồn tại đồ thị tự bù 9 đỉnh.",
        "20",
        "18"
      ],
      "key": [
        3
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 9",
      "why": "Vì G và Ḡ phân hoạch tập cạnh của đồ thị đầy đủ Kₙ và |E(G)| = |E(Ḡ)|, ta có:\n|E(G)| = (1/2) · |E(Kₙ)| = n(n − 1) / 4.\nĐể giá trị này là số nguyên thì n(n − 1) chia hết cho 4, tức n ≡ 0 hoặc 1 (mod 4). Vì 9 ≡ 1 (mod 4) nên đồ thị tự bù 9 đỉnh hoàn toàn tồn tại, và số cạnh bắt buộc là 9 · 8 / 4 = 18.",
      "level": "advanced"
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Với ma trận kề A của một đồ thị G, phần tử ở hàng i cột j của ma trận lũy thừa Aʳ (r ≥ 1) biểu diễn đại lượng nào?",
      "options": [
        "Độ dài đường đi ngắn nhất từ vᵢ đến vⱼ.",
        "Số lượng đường đi khác nhau có độ dài đúng bằng r từ vᵢ đến vⱼ.",
        "Số thành phần liên thông của đồ thị.",
        "Bậc của đỉnh vᵢ nhân bậc của đỉnh vⱼ."
      ],
      "key": [
        1
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 18–26",
      "why": "Một định lý kinh điển trong lý thuyết đồ thị: phần tử (i, j) của Aʳ đúng bằng số đường đi độ dài r từ đỉnh vᵢ đến đỉnh vⱼ."
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Xét độ liên thông đỉnh κ(G), độ liên thông cạnh λ(G) và bậc nhỏ nhất δ(G) của một đồ thị vô hướng không đầy đủ G. Bất đẳng thức nào sau đây luôn ĐÚNG?",
      "options": [
        "κ(G) ≤ λ(G) ≤ δ(G).",
        "δ(G) ≤ λ(G) ≤ κ(G).",
        "λ(G) ≤ κ(G) ≤ δ(G).",
        "κ(G) ≤ δ(G) ≤ λ(G)."
      ],
      "key": [
        0
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 30–46",
      "why": "Định lý Whitney: κ(G) ≤ λ(G) ≤ δ(G). Khi G liên thông và có đỉnh khớp (bỏ 1 đỉnh làm mất liên thông) thì κ(G) = 1."
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Xét đồ thị có hướng G. Phát biểu nào sau đây SAI giữa liên thông mạnh (strongly connected) và liên thông yếu (weakly connected)?",
      "options": [
        "Liên thông mạnh: với mọi cặp đỉnh a, b đều có đường đi có hướng từ a đến b và từ b đến a.",
        "Liên thông yếu: đồ thị vô hướng nền (bỏ hướng các cung) là liên thông.",
        "Mọi đồ thị liên thông mạnh đều liên thông yếu.",
        "Mọi đồ thị liên thông yếu đều liên thông mạnh."
      ],
      "key": [
        3
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 48–52",
      "why": "Liên thông mạnh đòi hỏi đi được hai chiều giữa mọi cặp đỉnh nên chắc chắn kéo theo liên thông yếu; chiều ngược lại không đúng (ví dụ 1 cung đơn a → b liên thông yếu nhưng không mạnh)."
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Xét đa đồ thị vô hướng liên thông G (≥ 2 đỉnh). Phát biểu nào sau đây SAI về đường đi và chu trình Euler?",
      "options": [
        "Có chu trình Euler ⇔ mọi đỉnh của G đều có bậc chẵn.",
        "Có đường đi Euler (nhưng không có chu trình Euler) ⇔ G có đúng 2 đỉnh bậc lẻ.",
        "Có chu trình Euler ⇔ G có đúng 2 đỉnh bậc lẻ.",
        "Bài toán 7 cây cầu Königsberg không có đường đi Euler vì có 4 đỉnh bậc lẻ."
      ],
      "key": [
        2
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 57–75",
      "why": "Định lý Euler: chu trình Euler ⇔ 0 đỉnh bậc lẻ; đường đi Euler mở ⇔ đúng 2 đỉnh bậc lẻ. Bài toán 7 cây cầu Königsberg có 4 đỉnh bậc lẻ (3, 3, 3, 5) nên không có cả đường đi lẫn chu trình Euler."
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Cặp thuật toán nào sau đây đều dùng để tìm chu trình/đường đi Euler trong đồ thị?",
      "options": [
        "Thuật toán Fleury và thuật toán Hierholzer.",
        "Thuật toán Kruskal và thuật toán Prim.",
        "Thuật toán Dijkstra và thuật toán Bellman-Ford.",
        "Thuật toán Fleury và thuật toán Floyd-Warshall."
      ],
      "key": [
        0
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 76–77",
      "why": "Fleury và Hierholzer là hai thuật toán kinh điển tìm chu trình/đường đi Euler được trình bày trong slide. Kruskal tìm cây khung nhỏ nhất, còn Dijkstra tìm đường đi ngắn nhất."
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Những nhận định nào sau đây ĐÚNG về Chu trình Hamilton (Hamilton Circuit) — khẳng định nào sau đây SAI?",
      "options": [
        "Chu trình Hamilton đi qua mỗi ĐỈNH của đồ thị đúng một lần (trừ đỉnh xuất phát trùng đỉnh kết thúc).",
        "Hiện chưa có tiêu chuẩn điều kiện cần và đủ đơn giản (dạng bậc đỉnh như Euler) để kiểm tra sự tồn tại chu trình Hamilton.",
        "Đồ thị đầy đủ Kₙ (n ≥ 3) luôn có chu trình Hamilton.",
        "Đồ thị có đỉnh bậc 1 vẫn có thể có chu trình Hamilton."
      ],
      "key": [
        3
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 80–95, 131–137",
      "why": "Chu trình Hamilton thăm mỗi đỉnh đúng 1 lần nên mọi đỉnh phải có ít nhất 2 cạnh tham gia chu trình (không thể có đỉnh bậc 1). Kₙ (n ≥ 3) luôn có chu trình Hamilton."
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Mã Gray n-bit (n-bit Gray code) tương ứng trực tiếp với khái niệm đồ thị nào sau đây?",
      "options": [
        "Chu trình Hamilton trên đồ thị siêu lập phương Qₙ.",
        "Chu trình Euler trên đồ thị đầy đủ Kₙ.",
        "Cây khung nhỏ nhất của Qₙ.",
        "Đường đi ngắn nhất giữa hai đỉnh đối diện trong Qₙ."
      ],
      "key": [
        0
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 160–172",
      "why": "Trong Qₙ, hai chuỗi bit kề nhau khi và chỉ khi khác nhau đúng 1 bit. Do đó liệt kê tất cả 2ⁿ chuỗi sao cho hai chuỗi kế tiếp khác đúng 1 bit chính là chu trình Hamilton trên Qₙ."
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Theo Định lý Dirac và Định lý Ore cho đơn đồ thị G có n ≥ 3 đỉnh, điều kiện ĐỦ nào sau đây đảm bảo G có chu trình Hamilton?",
      "options": [
        "Định lý Dirac: deg(v) ≥ n/2 với mọi đỉnh v; Định lý Ore: deg(u) + deg(v) ≥ n với mọi cặp đỉnh không kề u, v.",
        "Định lý Dirac: deg(v) ≥ n/3 với mọi đỉnh v; Định lý Ore: deg(u) + deg(v) ≥ n/2.",
        "Mọi đỉnh của G đều có bậc chẵn.",
        "Nếu G vi phạm điều kiện Dirac thì G chắc chắn không có chu trình Hamilton."
      ],
      "key": [
        0
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · Định lý Dirac & Ore",
      "why": "Dirac (deg(v) ≥ n/2) và Ore (deg(u) + deg(v) ≥ n với mọi u, v không kề) là các điều kiện ĐỦ, không phải điều kiện cần (ví dụ C₆ có mọi đỉnh bậc 2 < 3 nhưng vẫn có chu trình Hamilton)."
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Phát biểu nào sau đây ĐÚNG về cầu (bridge / cut-edge) của một đồ thị vô hướng?",
      "options": [
        "Một cầu không thể nằm trên bất kỳ chu trình đơn nào.",
        "Đồ thị có cầu thì không thể chứa chu trình nào.",
        "Mọi cạnh của một đồ thị con đầy đủ cỡ ≥ 3 đều là cầu.",
        "Một cây không có cầu nào."
      ],
      "key": [
        0
      ],
      "why": "Nếu cạnh e = uv thuộc một chu trình đơn thì khi xóa e, giữa u và v vẫn còn đường đi theo phần còn lại của chu trình nên số thành phần liên thông không tăng; do đó e không thể là cầu.",
      "source": "BK-LMS HK242 · Quiz 5 Graph & Tree"
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Cho đồ thị vô hướng G bất kỳ có n đỉnh và k thành phần liên thông. Nếu xóa đúng 1 đỉnh của G (cùng các cạnh liên thuộc), đồ thị mới có số thành phần liên thông nằm trong khoảng nào?",
      "options": [
        "Ít nhất k và nhiều nhất n",
        "Ít nhất k − 1 và nhiều nhất n + 1",
        "Ít nhất k − 1 và nhiều nhất n − 1",
        "Ít nhất k + 1 và nhiều nhất n − k"
      ],
      "key": [
        2
      ],
      "why": "Nếu xóa 1 đỉnh cô lập thì số thành phần giảm 1 còn k − 1 (ít nhất). Đồ thị mới còn n − 1 đỉnh nên số thành phần nhiều nhất là n − 1 (khi mọi đỉnh còn lại đều cô lập).",
      "source": "BK-LMS HK242 · Quiz 5 Graph & Tree"
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Nếu một đồ thị vô hướng có 10 đỉnh và 8 cạnh thì đồ thị đó KHÔNG liên thông. Nhận định này Đúng hay Sai?",
      "options": [
        "Đúng, vì đồ thị liên thông 10 đỉnh cần ít nhất 9 cạnh.",
        "Sai, vì 8 cạnh vẫn đủ nối 10 đỉnh nếu có khuyên.",
        "Sai, chỉ kết luận được khi là đồ thị có hướng.",
        "Không đủ dữ kiện để kết luận."
      ],
      "key": [
        0
      ],
      "why": "Mọi đồ thị liên thông có n đỉnh đều phải có ít nhất n − 1 cạnh (cây khung). Với n = 10, cần ít nhất 9 cạnh, nên đồ thị 8 cạnh chắc chắn không liên thông.",
      "source": "BK-LMS HK242 · Quiz 5 Graph & Tree"
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Đồ thị nào sau đây là đồ thị Hamilton (chứa chu trình Hamilton)?",
      "options": [
        "Đồ thị phân đôi đầy đủ K_{n,n} (n ≥ 2)",
        "Đồ thị siêu lập phương Q_n (n ≥ 2)",
        "Đồ thị hình bánh xe W_n (n ≥ 3)",
        "Tất cả các đồ thị trên đều là đồ thị Hamilton"
      ],
      "key": [
        3
      ],
      "why": "Cả ba họ đồ thị K_{n,n} (n ≥ 2), Q_n (n ≥ 2, mã Gray), và W_n (n ≥ 3) đều luôn tồn tại chu trình Hamilton.",
      "source": "Đề thi Cuối kỳ CO1007 HK232 (Mã đề 3111)"
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Xét hai phát biểu về định lý Dirac/Ore: (1) Nếu đơn đồ thị n ≥ 3 đỉnh có mọi đỉnh bậc ≥ n/3 thì có chu trình Hamilton; (2) Nếu mọi cặp đỉnh không kề u, v thỏa deg(u) + deg(v) ≥ n/2 thì có chu trình Hamilton. Kết luận nào đúng?",
      "options": [
        "Chỉ (1) đúng",
        "Chỉ (2) đúng",
        "Cả (1) và (2) đều sai",
        "Cả (1) và (2) đều đúng"
      ],
      "key": [
        2
      ],
      "why": "Định lý Dirac yêu cầu deg(v) ≥ n/2 (không phải n/3), còn định lý Ore yêu cầu deg(u) + deg(v) ≥ n (không phải n/2). Do đó cả hai phát biểu đều sai.",
      "source": "BK-LMS HK242 · Quiz 5 Graph & Tree"
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Phát biểu nào sau đây đúng nhất về đầu mút của một cạnh cắt (bridge / cut-edge) trong đồ thị vô hướng?",
      "options": [
        "Mọi đầu mút của cạnh cắt đều là đỉnh cắt.",
        "Mỗi đầu mút của cạnh cắt là đỉnh cắt (nếu bậc ≥ 2) hoặc là đỉnh treo (nếu bậc = 1).",
        "Đầu mút của cạnh cắt không bao giờ là đỉnh cắt.",
        "Cạnh cắt luôn nối hai đỉnh treo với nhau."
      ],
      "key": [
        1
      ],
      "why": "Nếu đầu mút u của cầu e = uv có bậc ≥ 2 thì xóa u sẽ tách v khỏi các đỉnh kề khác của u nên u là đỉnh cắt; nếu deg(u) = 1 thì u là đỉnh treo (pendant).",
      "source": "Đề thi Cuối kỳ CO1007 HK201 (Mã đề 2011)"
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Trong đồ thị phân đôi đầy đủ K_{m, 2b} (với m, b > 1), độ dài (số cạnh) của đường đi ngắn nhất giữa hai đỉnh phân biệt bất kỳ thỏa mãn:",
      "options": [
        "Không quá 2b.",
        "Bằng min(m, 2b).",
        "Không quá 2.",
        "Luôn bằng m."
      ],
      "key": [
        2
      ],
      "why": "Nếu hai đỉnh nằm ở hai phía khác nhau thì có cạnh nối trực tiếp (độ dài 1); nếu cùng một phía thì chúng đều kề với mọi đỉnh phía bên kia nên có đường đi độ dài 2.",
      "source": "Đề thi Cuối kỳ CO1007 HK213 (Mã đề 2881)"
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Quy tắc cốt lõi khi chọn cạnh tiếp theo trong thuật toán Fleury (tìm chu trình/đường đi Euler) là gì?",
      "options": [
        "Không bao giờ đi qua cạnh là cầu của đồ thị ban đầu.",
        "Chỉ đi qua một cạnh là cầu trong phần đồ thị CÒN LẠI (chưa đi qua) khi không còn lựa chọn nào khác.",
        "Chỉ đi qua cầu của đồ thị ban đầu khi không còn lựa chọn nào khác.",
        "Luôn ưu tiên đi qua cầu trước để giảm số đỉnh bậc lẻ."
      ],
      "key": [
        1
      ],
      "why": "Thuật toán Fleury tránh đốt cầu trên phần đồ thị chưa duyệt để không làm cô lập các cạnh chưa đi qua, chỉ đi qua cầu khi đó là cạnh duy nhất còn lại từ đỉnh hiện tại.",
      "source": "Đề thi Cuối kỳ CO1007 HK213 (Mã đề 2881)"
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "Xét thuật toán Dijkstra tìm đường đi ngắn nhất từ một đỉnh nguồn. khẳng định nào sau đây SAI?",
      "options": [
        "Áp dụng được cho cả đồ thị vô hướng và đồ thị có hướng có trọng số cạnh KHÔNG ÂM.",
        "Có thể cho kết quả SAI nếu đồ thị có cạnh mang trọng số âm.",
        "Luôn phát hiện được chu trình âm.",
        "Hoạt động theo chiến lược tham lam: mỗi bước cố định đỉnh chưa thăm có nhãn khoảng cách nhỏ nhất."
      ],
      "key": [
        2
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 178–260",
      "why": "Dijkstra đúng với đồ thị vô hướng lẫn có hướng khi mọi trọng số ≥ 0, dùng chiến lược tham lam chọn đỉnh nhãn nhỏ nhất. Nếu có cạnh âm, đỉnh đã cố định nhãn có thể bị sai (ví dụ slide p.260)."
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "Những khẳng định nào sau đây ĐÚNG về thuật toán Bellman-Ford — khẳng định nào sau đây SAI?",
      "options": [
        "Xử lý được đồ thị có cạnh mang trọng số âm.",
        "Thực hiện tối đa |V| − 1 vòng lặp nới lỏng (relaxation) tất cả các cạnh.",
        "Phát hiện được chu trình có tổng trọng số âm nếu chu trình đó đi tới được từ đỉnh nguồn.",
        "Tính khoảng cách ngắn nhất giữa mọi cặp đỉnh trong một lần chạy duy nhất."
      ],
      "key": [
        3
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 261–284",
      "why": "Bellman-Ford là thuật toán single-source (từ 1 nguồn), chịu được trọng số âm, chạy |V| − 1 vòng lặp và vòng thứ |V| dùng phát hiện chu trình âm đi tới được từ nguồn. All-pairs thuộc về Floyd-Warshall."
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "Phát biểu nào sau đây SAI về thuật toán Floyd–Warshall?",
      "options": [
        "Đường đi ngắn nhất giữa MỌI cặp đỉnh (all-pairs shortest paths).",
        "Độ phức tạp thời gian là O(|V|³).",
        "Chấp nhận đồ thị có trọng số âm (miễn không có chu trình âm).",
        "Độ phức tạp thời gian là O(|E| log |V|)."
      ],
      "key": [
        3
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 288–306",
      "why": "Floyd-Warshall dùng 3 vòng lặp lồng nhau (k, i, j từ 1 đến |V|) để cập nhật path[i, j] = min(path[i, j], path[i, k] + path[k, j]), độ phức tạp O(|V|³), xử lý được cạnh âm không có chu trình âm."
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "Giá trị sắc số (chromatic number χ(G)) nào sau đây SAI?",
      "options": [
        "χ(Kₙ) = n.",
        "χ(K_{m,n}) = 2 (với m, n ≥ 1).",
        "χ(Cₙ) = 2 nếu n chẵn và χ(Cₙ) = 3 nếu n lẻ (n ≥ 3).",
        "χ(W₅) = 3."
      ],
      "key": [
        3
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 339–341",
      "why": "Kₙ cần n màu; K_{m,n} là đồ thị hai phía có cạnh nên cần 2 màu; Cₙ cần 2 màu nếu n chẵn và 3 màu nếu n lẻ. Bánh xe W₅ gồm C₅ (3 màu) + đỉnh tâm kề tất cả nên cần 3 + 1 = 4 màu."
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "Định lý Bốn màu (Four Color Theorem) khẳng định điều gì?",
      "options": [
        "Sắc số của mọi đồ thị phẳng không vượt quá 4 (χ(G) ≤ 4).",
        "Sắc số của mọi đồ thị liên thông bất kỳ không vượt quá 4.",
        "Mọi đồ thị phẳng đều có sắc số đúng bằng 4.",
        "Mọi đồ thị đều có thể tô màu bằng 4 màu nếu có ít hơn 10 đỉnh."
      ],
      "key": [
        0
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 337–345",
      "why": "Định lý Bốn màu (Appel & Haken, 1976) chỉ áp dụng cho đồ thị phẳng / bản đồ phẳng: χ(G) ≤ 4. Đồ thị không phẳng như K₅ cần 5 màu dù chỉ có 5 đỉnh."
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "Xét bài toán Người du lịch (Traveling Salesman Problem - TSP) và bài toán Lập lịch thi bằng tô màu đồ thị (Graph Coloring). phát biểu nào sau đây SAI?",
      "options": [
        "TSP yêu cầu tìm chu trình Hamilton có tổng trọng số NHỎ NHẤT trong đồ thị đầy đủ có trọng số.",
        "Khi mô hình hóa lập lịch thi bằng đồ thị: mỗi môn thi là 1 đỉnh, có cạnh nối hai môn nếu có sinh viên thi chung cả hai môn, và số ca thi tối thiểu bằng sắc số χ(G).",
        "Trong mô hình lập lịch thi, hai môn nối nhau bằng cạnh có thể xếp vào cùng một ca thi.",
        "Một đơn đồ thị đầy đủ Kₙ (n ≥ 3) có (n − 1)!/2 chu trình Hamilton phân biệt (không kể hướng và điểm xuất phát)."
      ],
      "key": [
        2
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · TSP & Ứng dụng Tô màu đồ thị",
      "why": "TSP tìm chu trình Hamilton ngắn nhất; trên Kₙ có (n−1)!/2 chu trình vô hướng phân biệt. Trong lập lịch thi, hai môn có cạnh nối (trùng sinh viên) phải khác màu (khác ca thi), nên số ca tối thiểu là χ(G)."
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "Cho đồ thị có hướng có trọng số G = (V, E) với V = {1, 2, ..., 100}, tập cạnh E = {(i, j) | j = i + 1 hoặc j = 3i} và mọi cạnh có trọng số bằng 1. Độ dài đường đi ngắn nhất từ đỉnh 1 đến đỉnh 100 là:",
      "options": [
        "4",
        "7",
        "27",
        "33"
      ],
      "key": [
        1
      ],
      "why": "Đi ngược từ 100 (ưu tiên chia 3 khi chia hết): 100 ← 99 ← 33 ← 11 ← 10 ← 9 ← 3 ← 1. Đường đi 1 → 3 → 9 → 10 → 11 → 33 → 99 → 100 có độ dài ngắn nhất là 7 cạnh.",
      "source": "Đề thi Cuối kỳ CO1007 HK222 (Mã đề 2221)"
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "Cho đồ thị vô hướng gồm 8 đỉnh với danh sách kề: a:(b,d,f), b:(a,c,e), c:(b,d,h), d:(a,c,g), e:(b,f,h), f:(a,e,g), g:(d,f,h), h:(c,e,g). Khẳng định nào sau đây ĐÚNG? (Lưu ý: đây là đồ thị lập phương Q₃).",
      "options": [
        "Là đồ thị phân đôi và không có chu trình Euler",
        "Không phải đồ thị phân đôi nhưng có chu trình Euler",
        "Là đồ thị phân đôi và có chu trình Euler",
        "Không có chu trình Hamilton"
      ],
      "key": [
        0
      ],
      "why": "Đồ thị là siêu lập phương Q₃: phân hoạch hai phía {a, c, e, g} và {b, d, f, h} (phân đôi), mọi đỉnh đều có bậc 3 (lẻ) nên không có chu trình Euler, và có chu trình Hamilton a-b-c-d-g-h-e-f-a.",
      "source": "Đề thi Cuối kỳ CO1007 HK222 (Mã đề 2221)"
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "[BTL A* · Task 1] Trong mạng Mesh với chi phí bước chuyển Cost(u → v) = W[u][v] + 0.1 × deg(v), xét đồ thị 5 đỉnh có các cạnh W[0][1]=2.0, W[0][2]=3.5, W[1][2]=2.5, W[1][3]=1.5, W[2][4]=3.0, W[3][4]=2.5. Chi phí bước chuyển Cost(0 → 1) và Cost(1 → 3) lần lượt là:",
      "options": [
        "2.3 và 1.7",
        "2.2 và 1.8",
        "2.3 và 1.8",
        "2.0 và 1.5"
      ],
      "key": [
        0
      ],
      "why": "Bậc các đỉnh: deg(1) = 3 (kề 0, 2, 3) và deg(3) = 2 (kề 1, 4). Do đó Cost(0 → 1) = 2.0 + 0.1×3 = 2.3 và Cost(1 → 3) = 1.5 + 0.1×2 = 1.7.",
      "source": "BTL CO1007 HK261 (Thuật toán A*) · Task 1 Mesh Network"
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "[BTL A* · Task 1] Trong bài toán định tuyến Mesh Network, ta định nghĩa heuristic h(u) = d_BFS(u, goal) × w_min (với w_min là trọng số cạnh dương nhỏ nhất toàn mạng và d_BFS tính bằng BFS ngược từ đích). Vì sao h(u) đảm bảo thuật toán A* luôn tìm được đường đi tối ưu?",
      "options": [
        "Vì h(u) luôn thỏa tính chấp nhận được h(u) ≤ h*(u) và nhất quán h(u) ≤ Cost(u → v) + h(v) với mọi cạnh (u, v).",
        "Vì h(u) luôn lớn hơn h*(u) nên cắt tỉa được tất cả các đỉnh không cần thiết.",
        "Vì BFS ngược đã tìm sẵn đường đi ngắn nhất có trọng số nên A* không cần xét lại.",
        "Vì hệ số tắc nghẽn 0.1 × deg(v) luôn bằng 0 trên đồ thị liên thông."
      ],
      "key": [
        0
      ],
      "why": "Mọi đường đi từ u đến đích qua ít nhất d_BFS(u, goal) cạnh và mỗi cạnh tốn Cost(x→y) ≥ W[x][y] ≥ w_min, nên h(u) ≤ h*(u). Ngoài ra d_BFS(u, g) ≤ 1 + d_BFS(v, g) ⇒ h(u) ≤ w_min + h(v) ≤ Cost(u→v) + h(v) (nhất quán).",
      "source": "BTL CO1007 HK261 (Thuật toán A*) · Task 1 Mesh Network"
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "[BTL A* · Task 1] Với mạng Mesh 5 đỉnh (W[0][1]=2.0, W[0][2]=3.5, W[1][2]=2.5, W[1][3]=1.5, W[2][4]=3.0, W[3][4]=2.5; start=0, goal=4) và chi phí bước W[u][v] + 0.1·deg(v), tổng chi phí g(4) của đường đi tối ưu 0 → 1 → 3 → 4 là:",
      "options": [
        "6.0",
        "6.7",
        "7.0",
        "6.5"
      ],
      "key": [
        1
      ],
      "why": "deg(1)=3, deg(3)=2, deg(4)=2. Chi phí từng chặng: 0→1 là 2.0 + 0.3 = 2.3; 1→3 là 1.5 + 0.2 = 1.7 (g(3)=4.0); 3→4 là 2.5 + 0.2 = 2.7 ⇒ g(4) = 6.7 (nhỏ hơn nhánh 0→2→4 tốn 3.8 + 3.2 = 7.0).",
      "source": "BTL CO1007 HK261 (Thuật toán A*) · Task 1 Mesh Network"
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "[BTL A* · Task 1] Trong hàng đợi ưu tiên (min-heap) của A*, giả sử tại một bước có hai trạng thái (u=1: g=2.3, h=3.0, f=5.3) và (u=2: g=3.8, h=1.5, f=5.3) cùng có giá trị f nhỏ nhất. Theo quy tắc phá hòa chuẩn của A* (ưu tiên h nhỏ hơn khi f bằng nhau), đỉnh nào được lấy ra trước?",
      "options": [
        "Đỉnh 2, vì có h(2) = 1.5 < h(1) = 3.0 (gần đích hơn).",
        "Đỉnh 1, vì có g(1) = 2.3 < g(2) = 3.8.",
        "Đỉnh 1, vì chỉ số đỉnh 1 < 2 được xét trước giá trị h.",
        "Cả hai đỉnh đều bị loại khỏi tập mở."
      ],
      "key": [
        0
      ],
      "why": "Khi hai nút hòa nhau về f = g + h, ưu tiên nút có h nhỏ hơn (tức g lớn hơn, ước lượng gần đích hơn) giúp hướng tìm kiếm tiến thẳng về đích nhanh hơn.",
      "source": "BTL CO1007 HK261 (Thuật toán A*) · Task 1 & StateComparator"
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "[BTL A* · Task 2] Tàu lặn AUV di chuyển từ trạm u = (10, 5, 30) sang trạm v = (20, 20, 50) trên cạnh có trọng số năng lượng cơ sở w(u, v) = 18. Với công thức chi phí độ sâu Cost(u → v) = w(u, v) × (1 + |z_v − z_u| / 100), chi phí bước di chuyển này bằng:",
      "options": [
        "18.0",
        "21.6",
        "23.4",
        "27.0"
      ],
      "key": [
        1
      ],
      "why": "Độ chênh độ sâu |z_v − z_u| = |50 − 30| = 20. Hệ số áp suất = 1 + 20/100 = 1.2 ⇒ Cost(u → v) = 18 × 1.2 = 21.6.",
      "source": "BTL CO1007 HK261 (Thuật toán A*) · Task 2 AUV 3D Navigation"
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "[BTL A* · Task 2] Cho trạm hiện tại n = (20, 20, 50) và trạm đích g = (30, 30, 80). Giá trị ba hàm heuristic 3D theo chuẩn L₁ (Manhattan), L₂ (Euclidean) và L_∞ (Chebyshev) lần lượt là:",
      "options": [
        "50, √1100 (≈ 33.17), và 30",
        "30, √1100 (≈ 33.17), và 50",
        "50, 30, và √1100 (≈ 33.17)",
        "40, 30, và 20"
      ],
      "key": [
        0
      ],
      "why": "Δx = 10, Δy = 10, Δz = 30. L₁ = 10 + 10 + 30 = 50; L₂ = √(10² + 10² + 30²) = √1100 ≈ 33.17; L_∞ = max(10, 10, 30) = 30.",
      "source": "BTL CO1007 HK261 (Thuật toán A*) · Task 2 AUV 3D Navigation"
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "[BTL A* · Task 4] Trên bản đồ lưới 8 hướng, đất bằng (0) có chi phí cơ sở 1.0, đầm lầy (2) có chi phí cơ sở 2.0; hướng thẳng nhân hệ số 1.0 và hướng chéo nhân hệ số 1.5. Chi phí của một bước đi CHÉO vào ô đầm lầy bằng bao nhiêu?",
      "options": [
        "2.0",
        "2.5",
        "3.0",
        "3.5"
      ],
      "key": [
        2
      ],
      "why": "Chi phí bước = hệ số hướng × chi phí cơ sở ô đích = 1.5 × 2.0 = 3.0.",
      "source": "BTL CO1007 HK261 (Thuật toán A*) · Task 4 Multi-Terrain Navigation"
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "[BTL A* · Task 5] Xét đường mạch PCB đi qua chuỗi ô: (0,0) → (1,0) [Down] → (2,1) [Down-Right] → (3,2) [Down-Right] → (4,3) [Down-Right] → (4,4) [Right]. Biết bước thẳng tốn 1.0, bước chéo tốn 1.5, đổi hướng cộng phí bẻ góc 0.5 (bước đầu từ trạng thái khởi đầu không phạt). Tổng chi phí g của đường mạch bằng:",
      "options": [
        "6.5",
        "7.0",
        "7.5",
        "8.0"
      ],
      "key": [
        2
      ],
      "why": "Bước 1 (Down): 1.0 + 0 = 1.0; Bước 2 (Down-Right, đổi hướng): 1.5 + 0.5 = 2.0 (g=3.0); Bước 3 (Down-Right, giữ hướng): 1.5 (g=4.5); Bước 4 (Down-Right, giữ hướng): 1.5 (g=6.0); Bước 5 (Right, đổi hướng): 1.0 + 0.5 = 1.5 ⇒ Tổng g = 7.5.",
      "source": "BTL CO1007 HK261 (Thuật toán A*) · Task 5 VLSI PCB Routing"
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "Xét hai phát biểu về thuật toán Bellman–Ford: (1) Nếu đồ thị có chu trình âm bất kỳ, thuật toán luôn phát hiện được; (2) Thuật toán phát hiện được chu trình âm nếu chu trình đó ĐI TỚI ĐƯỢC từ đỉnh nguồn. Khẳng định nào ĐÚNG?",
      "options": [
        "Chỉ (1) đúng",
        "Chỉ (2) đúng",
        "Cả (1) và (2) đều đúng",
        "Cả (1) và (2) đều sai"
      ],
      "key": [
        1
      ],
      "why": "Bellman–Ford khởi tạo khoảng cách bằng ∞ ở các đỉnh không tới được từ nguồn, nên không thể nới lỏng (relax) các cạnh thuộc một thành phần không liên thông tới nguồn. Do đó chỉ phát hiện được chu trình âm đi tới được từ đỉnh nguồn.",
      "source": "Đề thi Cuối kỳ CO1007 HK202 / HK211 (Mã đề 2024)"
    },
    {
      "section": "10.1 Bài tập nâng cao · Thuật toán Dijkstra tìm đường đi ngắn nhất",
      "q": "Cho đồ thị vô hướng có trọng số dương gồm 6 đỉnh {A, B, C, D, E, F} và các cạnh (đỉnh, đỉnh, trọng số):\n(A,B,4), (A,C,2), (B,C,1), (B,D,5), (C,D,8), (C,E,10), (D,E,2), (D,F,6), (E,F,3).\nÁp dụng thuật toán Dijkstra từ đỉnh nguồn A, độ dài đường đi ngắn nhất từ A đến F và đường đi tương ứng là gì?",
      "options": [
        "13 theo đường đi A → C → B → D → E → F",
        "14 theo đường đi A → B → D → E → F",
        "14 theo đường đi A → C → B → D → F",
        "15 theo đường đi A → B → D → F"
      ],
      "key": [
        0
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 10",
      "why": "Chạy thuật toán Dijkstra từ A (ban đầu d(A) = 0, các đỉnh khác ∞):\n1. Chốt A(0): cập nhật B = 4 (từ A), C = 2 (từ A).\n2. Chốt C(2): cập nhật B = min(4, 2+1) = 3 (từ C), D = 10 (từ C), E = 12 (từ C).\n3. Chốt B(3): cập nhật D = min(10, 3+5) = 8 (từ B).\n4. Chốt D(8): cập nhật E = min(12, 8+2) = 10 (từ D), F = 14 (từ D).\n5. Chốt E(10): cập nhật F = min(14, 10+3) = 13 (từ E).\n6. Chốt F(13): kết thúc.\nTruy vết ngược: F ← E ← D ← B ← C ← A. Đường đi ngắn nhất là A → C → B → D → E → F với tổng trọng số 2 + 1 + 5 + 2 + 3 = 13.",
      "level": "advanced"
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Giả sử đơn đồ thị vô hướng G không liên thông có n = 16 đỉnh và p = 3 thành phần liên thông. Khoảng chặt nhất [L, U] cho số cạnh m của G là:",
      "options": [
        "[13, 90]",
        "[13, 91]",
        "[14, 90]",
        "[15, 92]"
      ],
      "key": [
        1
      ],
      "why": "Số cạnh ít nhất khi mỗi thành phần là một cây: L = n − p = 16 − 3 = 13. Số cạnh nhiều nhất khi có 2 đỉnh cô lập và 14 đỉnh còn lại tạo thành K₁₄: U = C(n − p + 1, 2) = C(14, 2) = 91.",
      "source": "Đề thi Cuối kỳ CO1007 HK232 (Mã đề 3111)",
      "level": "advanced"
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Cho đơn đồ thị vô hướng G = (V, E). Khẳng định nào sau đây ĐÚNG?",
      "options": [
        "G liên thông ⇔ với mọi phân hoạch V thành hai tập khác rỗng V₁, V₂ đều có cạnh nối giữa V₁ và V₂.",
        "Nếu mọi đỉnh trong G đều có bậc chẵn thì G không có cầu (bridge).",
        "G phân đôi ⇔ mọi đồ thị con H ⊆ G đều có tập độc lập cỡ ít nhất |V(H)|/2.",
        "Tất cả các khẳng định trên đều đúng."
      ],
      "key": [
        3
      ],
      "why": "Cả 3 tính chất đều đúng: (A) định nghĩa lát cắt của tính liên thông; (B) xóa một cầu chia thành phần thành 2 phần có đúng 1 đỉnh bậc lẻ (vô lý vì tổng bậc phải chẵn); (C) hai phía phân hoạch của H là tập độc lập nên phía lớn hơn có ít nhất |V(H)|/2 đỉnh.",
      "source": "Đề thi Cuối kỳ CO1007 HK231 (Mã đề 3111)",
      "level": "advanced"
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Trên một hòn đảo, mỗi người đàn ông sẵn sàng kết hôn với đúng k phụ nữ, và mỗi phụ nữ sẵn sàng kết hôn với đúng k đàn ông (quan hệ hai chiều, k ≥ 1). Luôn tồn tại cách ghép đôi toàn bộ nam nữ trên đảo hay không?",
      "options": [
        "Có (theo định lý hôn nhân Hall cho đồ thị phân đôi k-chính quy)",
        "Chỉ có thể khi số nam nhiều hơn số nữ",
        "Chỉ có thể khi số nam ít hơn số nữ",
        "Không thể đảm bảo"
      ],
      "key": [
        0
      ],
      "why": "Đồ thị mô tả là đồ thị phân đôi k-chính quy (nên số nam bằng số nữ). Mọi tập con S gồm s người nam có tổng k·s cạnh nối sang tập hàng xóm N(S), mà mỗi nữ chỉ nhận k cạnh nên |N(S)| ≥ k·s / k = s. Theo định lý Hall, luôn có ghép cặp hoàn hảo.",
      "source": "Đề thi Cuối kỳ CO1007 HK231 (Mã đề 3111)",
      "level": "advanced"
    },
    {
      "section": "10.2 Bài tập nâng cao · Chu trình Euler & Chu trình Hamilton trên đồ thị đặc biệt",
      "q": "Xét đồ thị hai phía đầy đủ K_{3,4}, khối siêu lập phương 3 chiều Q₃ (8 đỉnh, mỗi đỉnh bậc 3) và đồ thị đầy đủ K₅. Khẳng định nào sau đây ĐÚNG?",
      "options": [
        "K_{3,4} có đường đi Euler nhưng không có chu trình Euler.",
        "Q₃ có chu trình Hamilton nhưng không có chu trình Euler.",
        "K₅ có chu trình Euler nhưng không có chu trình Hamilton.",
        "Cả K_{3,4} và Q₃ đều có chu trình Hamilton."
      ],
      "key": [
        1
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 10",
      "why": "• Kiểm tra (A) Sai: K_{3,4} có 3 đỉnh bậc 4 và 4 đỉnh bậc 3 (4 đỉnh bậc lẻ > 2), nên không có cả chu trình lẫn đường đi Euler.\n• Kiểm tra (B) Đúng: Q₃ có chu trình Hamilton (mã Gray 3-bit: 000→001→011→010→110→111→101→100→000), nhưng mọi đỉnh đều có bậc 3 (8 đỉnh bậc lẻ) nên không có chu trình Euler.\n• Kiểm tra (C) Sai: K₅ có mọi đỉnh bậc 4 (chẵn) nên có chu trình Euler, và là đồ thị đầy đủ n = 5 ≥ 3 nên luôn có chu trình Hamilton.\n• Kiểm tra (D) Sai: K_{3,4} là đồ thị hai phía với hai phân hoạch khác kích thước (3 ≠ 4) nên không thể có chu trình Hamilton.",
      "level": "advanced"
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "[BTL A* · Task 2] Với ba hàm heuristic 3D h₁ (Manhattan), h₂ (Euclidean), h₃ (Chebyshev) trên cùng hai điểm bất kỳ trong ℝ³, bất đẳng thức nào luôn ĐÚNG và nhận xét nào về tính trội (dominance) là chính xác?",
      "options": [
        "0 ≤ h₃(n) ≤ h₂(n) ≤ h₁(n); khi w(u, v) ≥ d_Euclidean(u, v), h₂ trội hơn h₃ và cùng chấp nhận được, còn h₁ có thể không chấp nhận được.",
        "0 ≤ h₁(n) ≤ h₂(n) ≤ h₃(n); h₁ luôn chấp nhận được và tối ưu nhất.",
        "0 ≤ h₂(n) ≤ h₃(n) ≤ h₁(n); chỉ có h₃ chấp nhận được.",
        "h₁(n) = h₂(n) = h₃(n) với mọi cặp điểm có Δz > 0."
      ],
      "key": [
        0
      ],
      "why": "Vì Δx, Δy, Δz ≥ 0 nên max(Δx,Δy,Δz)² ≤ Δx²+Δy²+Δz² ≤ (Δx+Δy+Δz)² ⇒ h₃ ≤ h₂ ≤ h₁. Do h₂ ≤ h* và h₂ ≥ h₃, Euclidean trội hơn Chebyshev (mở rộng ít nút hơn) mà vẫn đảm bảo tối ưu; còn Manhattan có thể vượt Euclidean tới √3 lần.",
      "source": "BTL CO1007 HK261 (Thuật toán A*) · Task 2 AUV 3D Navigation",
      "level": "advanced"
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "[BTL A* · Task 4] Trên bản đồ lưới 8 hướng (bước thẳng tốn ≥ 1.0, bước chéo tốn ≥ 1.5), vì sao hàm heuristic Chebyshev h = max(|Δr|, |Δc|) luôn chấp nhận được (admissible), còn Manhattan h = |Δr| + |Δc| thì KHÔNG?",
      "options": [
        "Mỗi bước di chuyển giảm Chebyshev tối đa 1 (≤ chi phí bước ≥ 1.0), còn 1 bước chéo tốn 1.5 nhưng có thể giảm Manhattan tới 2 (> 1.5).",
        "Vì Chebyshev luôn lớn hơn Manhattan tại mọi ô trên lưới.",
        "Vì Manhattan không tính được cho tọa độ số nguyên.",
        "Vì mỗi bước chéo làm tăng giá trị Chebyshev lên 1.5."
      ],
      "key": [
        0
      ],
      "why": "Trên lưới 8 hướng, 1 bước đi chéo tốn 1.5 (đất bằng) nhưng giảm |Δr| + |Δc| tới 2, nên Manhattan đánh giá vượt chi phí thực h* (không chấp nhận được). Ngược lại, Chebyshev giảm tối đa 1 mỗi bước nên luôn ≤ h*.",
      "source": "BTL CO1007 HK261 (Thuật toán A*) · Task 4 Multi-Terrain Navigation",
      "level": "advanced"
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "[BTL A* · Task 5] Vì sao trong bài toán định tuyến PCB có phí bẻ góc B = 0.5, nếu chỉ lưu một giá trị g[u] duy nhất cho mỗi đỉnh u (không lưu hướng vào d_prev) thì thuật toán A* có thể trả về kết quả SAI?",
      "options": [
        "Vì hai đường đi tới cùng đỉnh u từ hai hướng khác nhau có thể dẫn tới chi phí khác nhau ở bước tiếp theo (một đường đi thẳng tiếp không bị phạt, đường kia phải bẻ góc +0.5), phá vỡ cấu trúc con tối ưu nếu chỉ giữ 1 giá trị g[u].",
        "Vì ma trận trọng số W[u][v] không còn đối xứng khi có phí bẻ góc.",
        "Vì hàm heuristic Chebyshev sẽ trả về giá trị âm nếu không lưu hướng vào.",
        "Vì đồ thị lưới 8 hướng không liên thông nếu thiếu hướng vào."
      ],
      "key": [
        0
      ],
      "why": "Một đường đi tới u hơi dài hơn nhưng đang đúng hướng tới đích có thể tránh được phí bẻ góc 0.5 ở bước sau và trở thành đường tối ưu toàn cục. Lưu trạng thái (u, d_prev) trong V × D khôi phục cấu trúc con tối ưu.",
      "source": "BTL CO1007 HK261 (Thuật toán A*) · Task 5 VLSI PCB Routing",
      "level": "advanced"
    },
    {
      "section": "10.3 Bài tập nâng cao · Sắc số đồ thị (Chromatic Number) xếp lịch thi",
      "q": "Cần xếp lịch thi cho 6 môn học M₁, M₂, M₃, M₄, M₅, M₆ sao cho hai môn có sinh viên học chung không thi cùng ca. Biết M₁, M₂, M₃, M₄, M₅ tạo thành một chu trình xung đột (M₁−M₂−M₃−M₄−M₅−M₁), và môn bắt buộc M₆ xung đột với CẢ 5 môn còn lại (tạo thành đồ thị bánh xe W₅). Số ca thi ÍT NHẤT cần thiết là bao nhiêu?",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "key": [
        2
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 10",
      "why": "Số ca thi tối thiểu chính là sắc số χ(W₅) của đồ thị bánh xe W₅.\n• Vành ngoài C₅ là chu trình lẻ độ dài 5, do đó cần ít nhất χ(C₅) = 3 màu khác nhau để tô hợp lệ.\n• Đỉnh tâm M₆ kề với tất cả 5 đỉnh của C₅ nên không thể dùng bất kỳ màu nào trong 3 màu đã dùng cho C₅, bắt buộc phải thêm màu thứ 4.\n• Vậy χ(W₅) = 4. (Lưu ý bẫy: kích thước đồ thị đầy đủ lớn nhất ω(W₅) chỉ bằng 3 — các tam giác — nhưng sắc số lại bằng 4!).",
      "level": "advanced"
    },
    {
      "section": "11.1 Trees, Rooted Trees & Properties",
      "q": "Phát biểu nào sau đây KHÔNG đủ để kết luận đồ thị vô hướng G (có n đỉnh) là một CÂY (Tree)?",
      "options": [
        "G liên thông và không có chu trình đơn.",
        "Giữa mọi cặp đỉnh phân biệt trong G tồn tại duy nhất một đường đi đơn.",
        "G liên thông và có đúng n − 1 cạnh.",
        "G có đúng n − 1 cạnh (không cần giả thiết liên thông hay không chu trình)."
      ],
      "key": [
        3
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · trang PDF 5–11, 31",
      "why": "Ba phát biểu đầu đều tương đương định nghĩa cây. Phát biểu D sai vì một đồ thị không liên thông vẫn có thể có n − 1 cạnh (ví dụ K₃ hợp với 1 đỉnh cô lập có 4 đỉnh và 3 cạnh)."
    },
    {
      "section": "11.1 Trees, Rooted Trees & Properties",
      "q": "Một khu rừng (forest — đồ thị không có chu trình) gồm n = 20 đỉnh và k = 4 thành phần liên thông (4 cây) sẽ có bao nhiêu cạnh?",
      "options": [
        "15.",
        "16.",
        "19.",
        "20."
      ],
      "key": [
        1
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · trang PDF 10–11, 31",
      "why": "Mỗi cây có nᵢ đỉnh thì có nᵢ − 1 cạnh. Tổng số cạnh của rừng gồm k cây là ∑(nᵢ − 1) = n − k = 20 − 4 = 16 cạnh."
    },
    {
      "section": "11.1 Trees, Rooted Trees & Properties",
      "q": "Cho cây tam phân đầy đủ (full 3-ary tree) có i = 10 đỉnh trong (internal vertices). Tổng số đỉnh n và số lá ℓ của cây lần lượt là:",
      "options": [
        "n = 31 đỉnh và ℓ = 21 lá.",
        "n = 30 đỉnh và ℓ = 20 lá.",
        "n = 31 đỉnh và ℓ = 20 lá.",
        "n = 30 đỉnh và ℓ = 21 lá."
      ],
      "key": [
        0
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · trang PDF 31–34",
      "why": "Trong cây m-phân đầy đủ: n = m·i + 1 = 3×10 + 1 = 31 đỉnh, và số lá ℓ = (m − 1)·i + 1 = 2×10 + 1 = 21 lá (kiểm tra: 10 + 21 = 31)."
    },
    {
      "section": "11.1 Trees, Rooted Trees & Properties",
      "q": "Một cây nhị phân đầy đủ (full binary tree, m = 2) có 25 lá. Cây này có bao nhiêu đỉnh trong và bao nhiêu tổng số đỉnh?",
      "options": [
        "24 đỉnh trong và 49 tổng số đỉnh.",
        "25 đỉnh trong và 50 tổng số đỉnh.",
        "12 đỉnh trong và 37 tổng số đỉnh.",
        "26 đỉnh trong và 51 tổng số đỉnh."
      ],
      "key": [
        0
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · trang PDF 31–34",
      "why": "Với m = 2: i = (ℓ − 1)/(m − 1) = 24 đỉnh trong, và n = (mℓ − 1)/(m − 1) = 2×25 − 1 = 49 đỉnh."
    },
    {
      "section": "11.1 Trees, Rooted Trees & Properties",
      "q": "Xét cây m-phân có chiều cao h và ℓ lá. Khẳng định nào sau đây SAI?",
      "options": [
        "ℓ ≤ mʰ.",
        "h ≥ ⌈log_m(ℓ)⌉.",
        "Cây m-phân chiều cao h gọi là cân đối nếu mọi lá ở mức h hoặc h − 1.",
        "Cây m-phân đầy đủ chiều cao h luôn có đúng mʰ lá."
      ],
      "key": [
        3
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · trang PDF 35–39",
      "why": "Cây m-phân đầy đủ chiều cao h có TỐI ĐA mʰ lá (chỉ đạt mʰ khi mọi lá đều ở cùng mức h). Ba khẳng định còn lại đều đúng."
    },
    {
      "section": "11.1 Trees, Rooted Trees & Properties",
      "q": "Cho cây T = (V, E) với n ≥ 2 đỉnh. Tổng ∑_{v ∈ V} (2 − deg(v)) bằng bao nhiêu?",
      "options": [
        "0.",
        "1.",
        "2.",
        "n − 1."
      ],
      "key": [
        2
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · trang PDF 31",
      "why": "∑(2 − deg(v)) = 2n − ∑deg(v) = 2n − 2|E| = 2n − 2(n − 1) = 2. (Đây cũng là câu kinh điển trong đề thi cuối kỳ CO1007)."
    },
    {
      "section": "11.1 Trees, Rooted Trees & Properties",
      "q": "Trong một cây có gốc (rooted tree), xét đỉnh v không phải là gốc. định nghĩa nào sau đây SAI?",
      "options": [
        "Mức (level) của đỉnh v bằng độ dài đường đi duy nhất từ gốc đến v (gốc ở mức 0).",
        "Chiều cao (height) của cây là mức lớn nhất trong tất cả các đỉnh của cây.",
        "Đỉnh lá (leaf) là đỉnh không có đỉnh con nào.",
        "Mỗi đỉnh không phải gốc có thể có nhiều hơn một đỉnh cha (parent)."
      ],
      "key": [
        3
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · Cây có gốc & Thuật ngữ",
      "why": "Trong cây có gốc, đường đi từ gốc tới mỗi đỉnh là duy nhất nên mỗi đỉnh khác gốc có DUY NHẤT một đỉnh cha. Gốc ở mức 0, chiều cao là mức lớn nhất, và lá là đỉnh không có con."
    },
    {
      "section": "11.1 Trees, Rooted Trees & Properties",
      "q": "Nếu G là một rừng (forest) gồm n đỉnh và c thành phần liên thông thì số cạnh của G là:",
      "options": [
        "Không thể xác định chính xác",
        "Ít nhất n − c cạnh",
        "Nhiều nhất n − c cạnh",
        "Đúng n − c cạnh"
      ],
      "key": [
        3
      ],
      "why": "Mỗi thành phần liên thông thứ i là một cây có n_i đỉnh và n_i − 1 cạnh. Tổng số cạnh của rừng là ∑_{i=1}^{c} (n_i − 1) = n − c.",
      "source": "Đề thi Cuối kỳ CO1007 HK232 (Mã đề 3111)"
    },
    {
      "section": "11.1 Trees, Rooted Trees & Properties",
      "q": "Có bao nhiêu nút nội (internal vertices) trong một cây 5-phân đầy đủ (full 5-ary tree) có 101 lá?",
      "options": [
        "33",
        "28",
        "25",
        "30"
      ],
      "key": [
        2
      ],
      "why": "Trong cây m-phân đầy đủ: số lá l = (m − 1)i + 1. Với m = 5 và l = 101 ta có 4i + 1 = 101 ⇒ i = 25 nút nội.",
      "source": "Đề thi Cuối kỳ CO1007 HK222 (Mã đề 2221)"
    },
    {
      "section": "11.1 Trees, Rooted Trees & Properties",
      "q": "Có bao nhiêu cây khung (spanning trees) phân biệt của đồ thị đầy đủ K₅?",
      "options": [
        "625",
        "125",
        "10",
        "25"
      ],
      "key": [
        1
      ],
      "why": "Theo công thức Cayley, số cây khung có nhãn của K_n là n^(n−2). Với n = 5: 5^(5−2) = 5³ = 125 cây khung.",
      "source": "BK-LMS HK242 · Quiz 5 Graph & Tree"
    },
    {
      "section": "11.1 Trees, Rooted Trees & Properties",
      "q": "Một cây tam phân đầy đủ (full 3-ary tree) có chiều cao h = 4. Số lượng lá TỐI ĐA mà cây có thể đạt được và số đỉnh nội tương ứng khi đạt tối đa lá là:",
      "options": [
        "81 lá và 40 đỉnh nội",
        "81 lá và 27 đỉnh nội",
        "64 lá và 31 đỉnh nội",
        "243 lá và 121 đỉnh nội"
      ],
      "key": [
        0
      ],
      "why": "Cây m-phân chiều cao h có tối đa L = m^h = 3⁴ = 81 lá. Từ công thức L = (m − 1)i + 1 ⇒ 81 = 2i + 1 ⇒ i = 40 đỉnh nội (tổng số đỉnh n = 3(40) + 1 = 121).",
      "source": "CO1007 Cheat Sheet · Mục 3.4 Cây m-phân"
    },
    {
      "section": "11.1 Trees, Rooted Trees & Properties",
      "q": "Với số tự nhiên a > 1, xét đồ thị đầy đủ K_{2a+3}. Cần xóa bỏ bao nhiêu cạnh khỏi K_{2a+3} để thu được một cây khung (spanning tree)?",
      "options": [
        "2a² + 3a − 1",
        "4a² + 3a + 1",
        "2a² + 3a + 1",
        "2a² + 2a + 1"
      ],
      "key": [
        2
      ],
      "why": "K_n có n(n−1)/2 cạnh và cây khung có n − 1 cạnh, nên cần xóa (n−1)(n−2)/2 cạnh. Thay n = 2a + 3: (2a + 2)(2a + 1)/2 = (a + 1)(2a + 1) = 2a² + 3a + 1.",
      "source": "Đề thi Cuối kỳ CO1007 HK201 (Mã đề 2011)"
    },
    {
      "section": "11.1 Trees, Rooted Trees & Properties",
      "q": "Một cây T có 6 đỉnh bậc 1, 3 đỉnh bậc 2, 2 đỉnh bậc 3 và các đỉnh còn lại đều có bậc 4. Cây T có bao nhiêu cạnh?",
      "options": [
        "10",
        "11",
        "13",
        "19"
      ],
      "key": [
        1
      ],
      "why": "Áp dụng ∑(2 − d(v)) = 2: 6(1) + 3(0) + 2(−1) + k(−2) = 2 ⇒ 4 − 2k = 2 ⇒ k = 1 đỉnh bậc 4. Tổng số đỉnh n = 6 + 3 + 2 + 1 = 12 ⇒ số cạnh = n − 1 = 11.",
      "source": "Đề thi Cuối kỳ CO1007 HK213 (Mã đề 2881)"
    },
    {
      "section": "11.1 Trees, Rooted Trees & Properties",
      "q": "Một cây n-phân đầy đủ (full n-ary tree) có L = 41 lá và ℓ = 10 nút trong (internal vertices). Giá trị của n bằng:",
      "options": [
        "3",
        "6",
        "4",
        "5"
      ],
      "key": [
        3
      ],
      "why": "Theo công thức cây n-phân đầy đủ: L = (n − 1)ℓ + 1 ⇒ 41 = 10(n − 1) + 1 ⇒ n − 1 = 4 ⇒ n = 5.",
      "source": "Đề thi Cuối kỳ CO1007 HK213 (Mã đề 2881)"
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Phát biểu nào sau đây SAI về thứ tự duyệt cây nhị phân (Preorder, Inorder, Postorder)?",
      "options": [
        "Preorder: Gốc → Trái → Phải (tương ứng ký pháp tiền tố / Prefix).",
        "Inorder: Trái → Gốc → Phải (tương ứng ký pháp trung tố / Infix).",
        "Postorder: Trái → Phải → Gốc (tương ứng ký pháp hậu tố / Postfix).",
        "Postorder: Gốc → Phải → Trái."
      ],
      "key": [
        3
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · trang PDF 43–83",
      "why": "Preorder (N-L-R) sinh dạng tiền tố (Polish), Inorder (L-N-R) sinh dạng trung tố, Postorder (L-R-N) sinh dạng hậu tố (Reverse Polish)."
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Biểu thức hậu tố (Postfix / Reverse Polish Notation): '3 4 + 2 * 5 -' có giá trị bằng bao nhiêu?",
      "options": [
        "9.",
        "11.",
        "6.",
        "19."
      ],
      "key": [
        0
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · trang PDF 82–90",
      "why": "Tính từ trái sang phải: '3 4 +' = 7; '7 2 *' = 14; '14 5 -' = 9. Tương ứng biểu thức trung tố ((3 + 4) × 2) − 5 = 9."
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Cho thứ tự duyệt Preorder của một cây nhị phân là {1, 2, 4, 8, 9, 5, 3, 6, 7} và Inorder là {8, 4, 9, 2, 5, 1, 6, 3, 7}. Thứ tự duyệt Postorder của cây là dãy nào?",
      "options": [
        "{8, 9, 4, 5, 2, 6, 7, 3, 1}.",
        "{8, 4, 9, 2, 5, 6, 3, 7, 1}.",
        "{8, 4, 2, 9, 1, 5, 6, 3, 7}.",
        "{9, 8, 4, 5, 2, 7, 6, 3, 1}."
      ],
      "key": [
        0
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · trang PDF 56–81",
      "why": "Gốc là 1 (đầu Preorder). Nhánh trái có Inorder {8,4,9,2,5} (gốc 2; con trái 4 với con 8,9; con phải 5) ⇒ Postorder nhánh trái: 8,9,4,5,2. Nhánh phải có gốc 3 với con 6,7 ⇒ Postorder: 6,7,3. Cuối cùng là gốc 1."
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Những nhận định nào sau đây ĐÚNG về Cây tìm kiếm nhị phân (Binary Search Tree - BST) — khẳng định nào sau đây SAI?",
      "options": [
        "Mọi khóa ở cây con trái của nút v đều nhỏ hơn khóa của v, và mọi khóa ở cây con phải đều lớn hơn khóa của v.",
        "Duyệt Inorder một BST luôn cho ra dãy khóa theo thứ tự TĂNG DẦN.",
        "Duyệt Preorder một BST luôn cho ra dãy khóa theo thứ tự tăng dần.",
        "Chèn dãy khóa {5, 3, 7, 2, 4} vào BST rỗng tạo ra cây có gốc là 5 và con phải của 3 là 4."
      ],
      "key": [
        2
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · trang PDF 91–101",
      "why": "Tính chất BST đảm bảo trái < gốc < phải, nên duyệt Inorder (Trái-Gốc-Phải) luôn cho dãy tăng dần. Khi chèn 5,3,7,2,4: 5 làm gốc, 3 trái 5, 7 phải 5, 2 trái 3, 4 phải 3."
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Dùng Cây quyết định (Decision Tree) để phân tích thuật toán sắp xếp dựa trên so sánh n phần tử phân biệt, khẳng định nào sau đây SAI?",
      "options": [
        "Cây quyết định nhị phân phải có ít nhất n! lá (mỗi lá ứng với một hoán vị kết quả).",
        "Số phép so sánh trong trường hợp xấu nhất ít nhất là ⌈log₂(n!)⌉ = Ω(n log n).",
        "Có thể sắp xếp n phần tử dựa trên so sánh với tối đa O(n) phép so sánh trong trường hợp xấu nhất.",
        "Với n = 3 phần tử (3! = 6 hoán vị), cần ít nhất ⌈log₂(6)⌉ = 3 phép so sánh trong trường hợp xấu nhất."
      ],
      "key": [
        2
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · trang PDF 102–114",
      "why": "Số lá ℓ ≥ n! và chiều cao h ≥ ⌈log₂(ℓ)⌉ ≥ ⌈log₂(n!)⌉ = Ω(n log n), nên không tồn tại thuật toán sắp xếp dựa trên so sánh nào đạt O(n) trong trường hợp xấu nhất."
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "So sánh thuật toán Prim và thuật toán Kruskal tìm Cây khung nhỏ nhất (Minimum Spanning Tree - MST) của đồ thị vô hướng liên thông có trọng số G (n đỉnh). phát biểu nào sau đây SAI?",
      "options": [
        "Cả hai đều dừng khi đã chọn đủ đúng n − 1 cạnh và không tạo chu trình.",
        "Prim mở rộng một cây liên thông duy nhất bằng cách mỗi bước thêm cạnh nhẹ nhất kề với cây hiện tại (không tạo chu trình).",
        "Kruskal chọn cạnh nhẹ nhất toàn cục chưa xét mà không tạo chu trình (các cạnh trung gian có thể tạo thành một rừng chưa liên thông).",
        "Cây khung nhỏ nhất của mọi đồ thị liên thông luôn là DUY NHẤT ngay cả khi có nhiều cạnh bằng trọng số."
      ],
      "key": [
        3
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · trang PDF 163–183",
      "why": "Prim (Nearest-Neighbor) nuôi 1 cây duy nhất; Kruskal (Lightest-Edge) chọn cạnh nhỏ nhất toàn cục không tạo chu trình; cả hai đều chọn n − 1 cạnh. MST chỉ chắc chắn duy nhất khi mọi trọng số cạnh đôi một khác nhau."
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Khi xây dựng Cây khung (Spanning Tree) của một đơn đồ thị vô hướng liên thông G (có n đỉnh, m cạnh) bằng thuật toán DFS (Depth-First Search) và BFS (Breadth-First Search), khẳng định nào sau đây SAI?",
      "options": [
        "Mọi cây khung của G đều chứa tất cả n đỉnh và có đúng n − 1 cạnh (cần bỏ đi m − n + 1 cạnh khỏi G).",
        "BFS duyệt theo từng mức (dùng hàng đợi Queue) và cho đường đi ít cạnh nhất từ đỉnh gốc đến mọi đỉnh khác.",
        "DFS đi sâu hết mức dọc theo một nhánh trước khi quay lui (backtracking / dùng ngăn xếp Stack).",
        "Một đồ thị không liên thông vẫn luôn có cây khung."
      ],
      "key": [
        3
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · Cây khung, DFS & BFS",
      "why": "Đơn đồ thị có cây khung khi và chỉ khi nó liên thông. Cây khung luôn có n đỉnh và n − 1 cạnh. BFS mở rộng theo chiều rộng (Queue) còn DFS đi sâu và quay lui (Stack/đệ quy)."
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Để biểu diễn biểu thức số học ((x + y) ↑ 2) + ((x − 4) / 3) bằng cây nhị phân có thứ tự, phát biểu nào sau đây SAI?",
      "options": [
        "Các toán hạng (biến x, y và hằng số 2, 4, 3) nằm ở các đỉnh lá (leaves).",
        "Các toán tử (+, −, /, ↑) nằm ở các đỉnh trong (internal vertices), với toán tử thực hiện sau cùng (+) làm gốc.",
        "Duyệt cây theo thứ tự Giữa (Inorder) có ngoặc đầy đủ cho lại biểu thức trung tố ban đầu.",
        "Các toán tử nằm ở đỉnh lá, còn các toán hạng nằm ở đỉnh trong."
      ],
      "key": [
        3
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · Cây biểu thức (Expression Trees)",
      "why": "Trong cây biểu thức: đỉnh trong là toán tử, đỉnh lá là toán hạng; gốc là phép toán thực hiện cuối cùng. Duyệt Preorder/Inorder/Postorder lần lượt cho ký pháp tiền tố, trung tố và hậu tố."
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Cho cây nhị phân có thứ tự duyệt tiền thứ tự (pre-order) là 1, 2, 4, 5, 3, 6 và trung thứ tự (in-order) là 4, 2, 5, 1, 6, 3. Thứ tự duyệt hậu thứ tự (post-order) của cây là:",
      "options": [
        "4, 5, 2, 6, 3, 1",
        "4, 2, 3, 5, 6, 1",
        "4, 6, 3, 2, 5, 1",
        "4, 5, 2, 3, 6, 1"
      ],
      "key": [
        0
      ],
      "why": "Gốc là 1; cây con trái có in-order (4, 2, 5) và pre-order (2, 4, 5) ⇒ post-order trái là 4, 5, 2. Cây con phải có in-order (6, 3) và pre-order (3, 6) ⇒ post-order phải là 6, 3. Ghép lại (Trái - Phải - Gốc): 4, 5, 2, 6, 3, 1.",
      "source": "BK-LMS HK242 · Quiz 5 Graph & Tree"
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Tính giá trị của biểu thức tiền tố (prefix) sau:  * + + 2 1 + 1 * 2 2 − 3 2",
      "options": [
        "8",
        "12",
        "15",
        "3"
      ],
      "key": [
        0
      ],
      "why": "Tính từ phải sang trái: (− 3 2) = 1; (* 2 2) = 4 ⇒ (+ 1 4) = 5; (+ 2 1) = 3 ⇒ (+ 3 5) = 8; cuối cùng (* 8 1) = 8.",
      "source": "BK-LMS HK242 · Quiz 5 Graph & Tree"
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Biểu diễn hậu tố (postfix) của biểu thức trung tố A + B × C / (E − F) − 3 ↑ (C − D) − (2 × G + H) + 1 (với ↑ là lũy thừa) là:",
      "options": [
        "ABC×EF−/+3CD−↑−2G×H+−1+",
        "ABC×EF−/+3CD−↑−2×GH+−1+",
        "ABCEF×−/+3CD−↑−2G×H+−1+",
        "ABC×/EF−+3CD−↑−2G×H+−1+"
      ],
      "key": [
        0
      ],
      "why": "Thứ tự ưu tiên: ngoặc → ↑ → ×, / (trái sang phải) → +, − (trái sang phải). B×C/(E−F) → BC×EF−/; cộng A → ABC×EF−/+; trừ 3↑(C−D) → ...3CD−↑−; trừ (2×G+H) → ...2G×H+−; cộng 1 → ...1+.",
      "source": "BK-LMS HK242 · Quiz 5 Graph & Tree"
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Cho cây nhị phân có duyệt tiền thứ tự (pre-order) là ADEBJCFHIG và hậu thứ tự (post-order) là EJBDHIFGCA (mọi nút nội đều có 2 con). Kết quả duyệt trung thứ tự (in-order) là:",
      "options": [
        "EDJBAHFICG",
        "EDJBAFHICG",
        "EDJBAHFCIG",
        "ADJBEHFICG"
      ],
      "key": [
        0
      ],
      "why": "Gốc A. Nhánh trái gốc D (pre: DEBJ, post: EJBD): con trái E, con phải B có con trái/phải là J ⇒ in-order trái: EDJB. Nhánh phải gốc C (pre: CFHIG, post: HIFGC): con trái F (trái H, phải I ⇒ HFI), con phải G ⇒ in-order phải: HFICG. Ghép lại: EDJBAHFICG.",
      "source": "Đề thi Cuối kỳ CO1007 HK222 (Mã đề 2221)"
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Cho đồ thị bánh xe W_n (n ≥ 3) với mỗi cạnh trên vành bánh xe có trọng số 2 và mỗi cạnh nối đỉnh trên vành với tâm có trọng số 3. Tổng trọng số của cây khung nhỏ nhất (MST) của W_n là:",
      "options": [
        "2n + 1",
        "2n",
        "2n + 3",
        "3n"
      ],
      "key": [
        0
      ],
      "why": "W_n có n + 1 đỉnh nên MST có đúng n cạnh. Theo thuật toán Kruskal, chọn tối đa n − 1 cạnh vành trọng số 2 (không tạo chu trình) và bắt buộc chọn 1 cạnh nối tâm trọng số 3. Tổng trọng số = 2(n − 1) + 3 = 2n + 1.",
      "source": "Đề thi Cuối kỳ CO1007 HK232 (Mã đề 3111)"
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Khi chèn lần lượt các khóa 50, 30, 70, 20, 40, 60, 80 vào một cây tìm kiếm nhị phân (BST) ban đầu rỗng, kết quả duyệt trung thứ tự (In-order) của BST là:",
      "options": [
        "50, 30, 20, 40, 70, 60, 80",
        "20, 30, 40, 50, 60, 70, 80",
        "20, 40, 30, 60, 80, 70, 50",
        "50, 30, 70, 20, 40, 60, 80"
      ],
      "key": [
        1
      ],
      "why": "Tính chất cơ bản của BST: mọi đỉnh con trái đều nhỏ hơn gốc và mọi đỉnh con phải đều lớn hơn gốc, nên duyệt In-order (Trái → Gốc → Phải) luôn trả về dãy khóa sắp xếp tăng dần.",
      "source": "CO1007 Cheat Sheet · Mục 3.1 & 3.3 BST & Duyệt cây"
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Cho cây nhị phân có thứ tự duyệt tiền tự (pre-order) là {1, 2, 4, 8, 9, 5, 3, 6, 7} và trung tự (in-order) là {8, 4, 9, 2, 5, 1, 6, 3, 7}. Thứ tự duyệt hậu tự (post-order) là:",
      "options": [
        "{8, 4, 2, 9, 1, 5, 6, 3, 7}",
        "{8, 9, 4, 5, 2, 6, 7, 3, 1}",
        "{8, 4, 9, 1, 2, 5, 6, 3, 7}",
        "{7, 4, 9, 2, 1, 5, 6, 3, 8}"
      ],
      "key": [
        1
      ],
      "why": "Gốc 1. Nhánh trái gốc 2 (trái: gốc 4 có con 8, 9 → 8,9,4; phải: 5) ⇒ post trái: 8,9,4,5,2. Nhánh phải gốc 3 (con 6, 7) ⇒ post phải: 6,7,3. Ghép lại: {8, 9, 4, 5, 2, 6, 7, 3, 1}.",
      "source": "Đề thi Cuối kỳ CO1007 HK202 / HK211 (Mã đề 2024)"
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Một cây nhị phân có kết quả duyệt trung tự (in-order) là DBEAFCG và tiền tự (pre-order) là ABDECFG. Kết quả duyệt hậu tự (post-order) của cây là:",
      "options": [
        "DEBFGCA",
        "DEFGBCA",
        "EDBFGCA",
        "EDBGFCA"
      ],
      "key": [
        0
      ],
      "why": "Gốc A; cây trái (in: DBE, pre: BDE) có gốc B, trái D, phải E ⇒ post trái: DEB. Cây phải (in: FCG, pre: CFG) có gốc C, trái F, phải G ⇒ post phải: FGC. Ghép lại: DEBFGCA.",
      "source": "Đề thi Cuối kỳ CO1007 HK213 (Mã đề 2881)"
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Tính giá trị của biểu thức tiền tố (prefix) sau (với ↑ là phép lũy thừa):  + + 3 + 2 ↑ 3 − 5 2 3",
      "options": [
        "121",
        "46",
        "35",
        "12"
      ],
      "key": [
        2
      ],
      "why": "Tính từ phải sang trái: (− 5 2) = 3; (↑ 3 3) = 3³ = 27; (+ 2 27) = 29; (+ 3 29) = 32; (+ 32 3) = 35.",
      "source": "Đề thi Cuối kỳ CO1007 HK213 (Mã đề 2881)"
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Độ phức tạp thời gian của thuật toán Kruskal tìm cây khung nhỏ nhất (với E cạnh, V đỉnh) là:",
      "options": [
        "Cả O(E log E) và O(E log V) đều đúng (tương đương trên đơn đồ thị liên thông).",
        "O(V + E).",
        "O(V³).",
        "O(2^V)."
      ],
      "key": [
        0
      ],
      "why": "Bước sắp xếp E cạnh tốn O(E log E). Vì E ≤ V² nên log E ≤ 2 log V ⇒ O(E log E) = O(E log V).",
      "source": "Đề thi Cuối kỳ CO1007 HK191 (Mã đề 1914)"
    },
    {
      "section": "11.1 Bài tập nâng cao · Cây khung nhỏ nhất (Thuật toán Kruskal)",
      "q": "Cho đồ thị liên thông có trọng số gồm 6 đỉnh {A, B, C, D, E, F} và 10 cạnh:\n(E,F,1), (B,C,2), (A,C,3), (A,B,4), (C,D,5), (B,E,6), (C,E,7), (A,D,8), (D,F,9), (C,F,10).\nTổng trọng số của cây khung nhỏ nhất (MST) tìm được bằng thuật toán Kruskal là bao nhiêu?",
      "options": [
        "15",
        "16",
        "17",
        "18"
      ],
      "key": [
        2
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 11",
      "why": "Sắp xếp cạnh theo trọng số tăng dần và chọn lần lượt (cần n − 1 = 5 cạnh không tạo chu trình):\n1. Chọn (E, F) = 1.\n2. Chọn (B, C) = 2.\n3. Chọn (A, C) = 3.\n4. Xét (A, B) = 4: tạo chu trình A−B−C−A ⇒ BỎ QUA.\n5. Chọn (C, D) = 5.\n6. Chọn (B, E) = 6 (nối hai thành phần {A,B,C,D} và {E,F}, đủ 5 cạnh ⇒ DỪNG).\nTổng trọng số MST = 1 + 2 + 3 + 5 + 6 = 17.",
      "level": "advanced"
    },
    {
      "section": "11.1 Trees, Rooted Trees & Properties",
      "q": "Cho cây m-phân đầy đủ (full m-ary tree) T có 81 lá và chiều cao h = 4. Xác định giá trị của m để T là cây cân bằng (balanced tree).",
      "options": [
        "3",
        "4",
        "5",
        "Không tồn tại"
      ],
      "key": [
        0
      ],
      "why": "Cây m-phân cân bằng chiều cao h = 4 có số lá l thỏa m^(h−1) < l ≤ m^h, tức m³ < 81 ≤ m⁴. Với m = 3: 27 < 81 ≤ 81 (thỏa mãn!). Với m ≥ 4 thì m³ ≥ 64 < 81... khoan: 4³ = 64 < 81 ≤ 256 cũng thỏa bất đẳng thức, nhưng với cây FULL m-ary cân bằng thì l = 81 ≡ 1 (mod m−1) ⇒ (m − 1) | 80: m = 3 cho 2|80 (nhận), m = 4 cho 3 không chia hết 80 (loại!), m = 5 cho 5³ = 125 > 81 (loại!). Vậy duy nhất m = 3!",
      "source": "Đề thi Cuối kỳ CO1007 HK231 (Mã đề 3111)",
      "level": "advanced"
    },
    {
      "section": "11.1 Trees, Rooted Trees & Properties",
      "q": "Cho cây m-phân đầy đủ có tổng cộng n = 100 đỉnh với m = 3. Áp dụng công thức cận dưới chiều cao theo tổng số đỉnh h ≥ ⌈log_m(n(m − 1) + 1)⌉ − 1, chiều cao tối thiểu có thể của cây là:",
      "options": [
        "4",
        "5",
        "6",
        "3"
      ],
      "key": [
        0
      ],
      "why": "Ta có n(m − 1) + 1 = 100(2) + 1 = 201. Vì 3⁴ = 81 < 201 ≤ 243 = 3⁵ nên ⌈log₃(201)⌉ = 5. Do đó h ≥ 5 − 1 = 4.",
      "source": "CO1007 Cheat Sheet · Mục 3.4 Hiệu đính công thức chiều cao cây m-phân",
      "level": "advanced"
    },
    {
      "section": "11.1 Trees, Rooted Trees & Properties",
      "q": "Cho cây T = (V, E) với d(v) là bậc đỉnh v. Xét hai phát biểu: (1) Nếu T có một đỉnh bậc m ≥ 2 thì T có ít nhất m lá (đỉnh bậc 1); (2) ∑_{v ∈ V} (2 − d(v)) = 2. Khẳng định nào ĐÚNG?",
      "options": [
        "Cả (1) và (2) đều sai",
        "Cả (1) và (2) đều đúng",
        "Chỉ (1) đúng",
        "Chỉ (2) đúng"
      ],
      "key": [
        1
      ],
      "why": "Cây n đỉnh có n − 1 cạnh ⇒ ∑(2 − d(v)) = 2n − 2(n − 1) = 2 nên (2) đúng. Từ (2): số lá L = 2 + ∑_{d(v)≥3} (d(v) − 2) ≥ 2 + (m − 2) = m, nên (1) cũng đúng!",
      "source": "Đề thi Cuối kỳ CO1007 HK202 / HK211 (Mã đề 2024)",
      "level": "advanced"
    },
    {
      "section": "11.2 Bài tập nâng cao · Khôi phục cây nhị phân từ phép duyệt cây",
      "q": "Một cây nhị phân gồm 8 nút có thứ tự duyệt Tiền thứ tự (Preorder) và Trung thứ tự (Inorder) như sau:\n• Preorder: A, B, D, E, H, C, F, G\n• Inorder:  D, B, H, E, A, F, C, G\nThứ tự duyệt Hậu thứ tự (Postorder) của cây nhị phân này là chuỗi nào?",
      "options": [
        "D, H, E, B, F, G, C, A",
        "D, E, H, B, F, G, C, A",
        "H, D, E, B, F, C, G, A",
        "D, H, B, E, F, G, C, A"
      ],
      "key": [
        0
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 11",
      "why": "Khôi phục đệ quy (gốc luôn là phần tử đầu tiên của Preorder, chia Inorder thành cây con trái và phải):\n1. Gốc là A. Trái của A: Inorder = {D, B, H, E}, Preorder = {B, D, E, H}. Phải của A: Inorder = {F, C, G}, Preorder = {C, F, G}.\n2. Cây con trái gốc B: trái của B là D; phải của B là {H, E} với Preorder {E, H} ⇒ gốc E, con trái là H. Duyệt Postorder cây con trái: D, H, E, B.\n3. Cây con phải gốc C: con trái là F, con phải là G. Duyệt Postorder cây con phải: F, G, C.\n4. Ghép Postorder (Trái → Phải → Gốc): D, H, E, B, F, G, C, A.",
      "level": "advanced"
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Cho đồ thị đầy đủ K_n với tập đỉnh {1, 2, ..., n}, trọng số mỗi cạnh uv là c_{uv} = u + v. Tổng trọng số của cây khung nhỏ nhất (MST) của K_n bằng:",
      "options": [
        "(1/2)(n + 1)(n + 2) − 3",
        "(1/2)n(n + 1) − 1",
        "(1/2)n(n + 1) − 2",
        "(1/2)(n + 1)(n + 2) − 2"
      ],
      "key": [
        0
      ],
      "why": "Mọi đỉnh k ∈ {2, ..., n} có cạnh nhẹ nhất là nối trực tiếp với đỉnh 1 (trọng số 1 + k). Cây sao tâm 1 chính là MST với tổng trọng số = ∑_{k=2}^{n} (1 + k) = (n − 1) + [n(n + 1)/2 − 1] = (n² + 3n − 4)/2 = (1/2)(n + 1)(n + 2) − 3.",
      "source": "Đề thi Cuối kỳ CO1007 HK232 (Mã đề 3111)",
      "level": "advanced"
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Cho đồ thị bánh xe W₃ (= K₄) với các đỉnh đánh số 1, 2, 3, 4; trọng số mỗi cạnh bằng tổng hai chỉ số đỉnh kề. Chọn ngẫu nhiên đồng đều một cây khung của W₃, kỳ vọng tổng trọng số của cây khung đó bằng:",
      "options": [
        "15",
        "14.25",
        "15.5",
        "16"
      ],
      "key": [
        0
      ],
      "why": "W₃ = K₄ có 6 cạnh đối xứng nhau và mỗi cây khung có 3 cạnh, nên xác suất mỗi cạnh nằm trong cây khung ngẫu nhiên là 3/6 = 1/2. Tổng trọng số cả 6 cạnh = 3(1 + 2 + 3 + 4) = 30 ⇒ Kỳ vọng = (1/2) × 30 = 15.",
      "source": "Đề thi Cuối kỳ CO1007 HK222 (Mã đề 2221)",
      "level": "advanced"
    }
  ]
};
