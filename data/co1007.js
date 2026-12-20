// Auto-generated quiz data for CO1007 - Cấu trúc rời rạc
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
      "q": "Trong các phát biểu sau, những phát biểu nào là mệnh đề (proposition)?",
      "options": [
        "2 + 3 = 6.",
        "Hãy đóng cửa lại!",
        "x + 1 = 5.",
        "Hà Nội là thủ đô của Việt Nam."
      ],
      "key": [
        0,
        3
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
      "q": "Những cách diễn đạt tiếng Anh nào sau đây tương đương với mệnh đề kéo theo p → q?",
      "options": [
        "p only if q.",
        "q is necessary for p.",
        "p is necessary for q.",
        "q whenever p."
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "ds1propositional.pdf · Chương 1. Logic mệnh đề · trang PDF 12",
      "why": "'p only if q', 'q is necessary for p' và 'q whenever p' đều diễn đạt p → q. Riêng 'p is necessary for q' tương ứng với q → p."
    },
    {
      "section": "1.1 Propositional Logic",
      "q": "Khi p đúng (T) và q sai (F), những biểu thức nào sau đây nhận giá trị ĐÚNG (T)?",
      "options": [
        "p → q.",
        "p ⊕ q.",
        "p ↔ q.",
        "q → p."
      ],
      "key": [
        1,
        3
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
      "section": "1.2 Logical Equivalences",
      "q": "Mệnh đề phức hợp nào sau đây là hằng đúng (tautology)?",
      "options": [
        "(p ∧ (p → q)) → q.",
        "p ∧ ¬p.",
        "(p → q) ↔ (¬q → ¬p).",
        "(p ∨ q) → p."
      ],
      "key": [
        0,
        2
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
      "q": "Những cặp biểu thức nào sau đây tương đương logic với nhau?",
      "options": [
        "p ∨ (p ∧ q) và p.",
        "p → q và ¬p ∨ q.",
        "(p → q) → r và p → (q → r).",
        "p ↔ q và (p → q) ∧ (q → p)."
      ],
      "key": [
        0,
        1,
        3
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
        "Khi tồn tại ít nhất một phép gán chân trị cho các biến làm TẤT CẢ các mệnh đề đặc tả đều ĐÚNG đồng thời.",
        "Khi mọi mệnh đề trong đặc tả đều là hằng đúng (tautology).",
        "Khi phép hội của tất cả các mệnh đề đặc tả là khả thỏa (satisfiable).",
        "Khi không có mệnh đề nào dùng phép phủ định."
      ],
      "key": [
        0,
        2
      ],
      "source": "ds1propositional.pdf · Chương 1. Logic mệnh đề · System Specifications",
      "why": "Hệ đặc tả nhất quán khi các yêu cầu không mâu thuẫn nhau, tức tồn tại ít nhất một bộ giá trị chân trị thỏa mãn đồng thời mọi yêu cầu (phép hội của chúng khả thỏa)."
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
      "q": "Cho công thức mệnh đề F(p, q, r) = (p ∨ ¬q) → (q ∧ r). Chọn TẤT CẢ các khẳng định đúng về F:",
      "options": [
        "Có đúng 3 bộ giá trị chân trị của (p, q, r) làm F nhận giá trị Đúng.",
        "F tương đương logic với công thức q ∧ (¬p ∨ r).",
        "Công thức F → q là một hằng đúng (tautology).",
        "F tương đương logic với công thức p → (q ∧ r)."
      ],
      "key": [
        0,
        1,
        2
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
      "q": "Với miền xác định là tập số nguyên ℤ, những mệnh đề lượng từ nào sau đây có giá trị ĐÚNG?",
      "options": [
        "∀x (x² ≥ x).",
        "∃x (x² = 2).",
        "∀x ∃y (x + y = 0).",
        "∃y ∀x (x + y = 0)."
      ],
      "key": [
        0,
        2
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
      "q": "Gọi S(x) là 'x là sinh viên Bách Khoa' và C(x) là 'x biết lập trình C++' (miền xác định: tất cả mọi người). Cách dịch nào đúng cho câu 'Mọi sinh viên Bách Khoa đều biết lập trình C++' và 'Có một sinh viên Bách Khoa biết lập trình C++'?",
      "options": [
        "∀x (S(x) → C(x)) cho câu thứ nhất.",
        "∀x (S(x) ∧ C(x)) cho câu thứ nhất.",
        "∃x (S(x) ∧ C(x)) cho câu thứ hai.",
        "∃x (S(x) → C(x)) cho câu thứ hai."
      ],
      "key": [
        0,
        2
      ],
      "source": "ds2predicate.pdf · Chương 2. Logic vị từ · trang PDF 15–17",
      "why": "Với lượng từ phổ quát ∀ ta dùng phép kéo theo → (∀x (S(x) → C(x))); với lượng từ tồn tại ∃ ta dùng phép hội ∧ (∃x (S(x) ∧ C(x)))."
    },
    {
      "section": "2.1 Predicate Logic & Quantifiers",
      "q": "Gọi L(x, y) là 'x yêu y' trên tập tất cả mọi người. Mệnh đề ∀x ∃y L(x, y) và ∃y ∀x L(x, y) có ý nghĩa tương ứng là gì?",
      "options": [
        "∀x ∃y L(x, y): Ai cũng yêu ít nhất một người nào đó.",
        "∃y ∀x L(x, y): Có một người được tất cả mọi người yêu.",
        "Hai mệnh đề tương đương logic với nhau.",
        "∀x ∃y L(x, y): Có một người yêu tất cả mọi người."
      ],
      "key": [
        0,
        1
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
      "q": "Cho miền xác định D = {1, 2, 3}. Mệnh đề ∀x P(x) và ∃x P(x) lần lượt tương đương với các biểu thức mệnh đề nào?",
      "options": [
        "∀x P(x) ≡ P(1) ∧ P(2) ∧ P(3).",
        "∀x P(x) ≡ P(1) ∨ P(2) ∨ P(3).",
        "∃x P(x) ≡ P(1) ∨ P(2) ∨ P(3).",
        "∃x P(x) ≡ P(1) ∧ P(2) ∧ P(3)."
      ],
      "key": [
        0,
        2
      ],
      "source": "ds2predicate.pdf · Chương 2. Logic vị từ · trang PDF 7–8",
      "why": "Trên miền hữu hạn, lượng từ ∀ tương ứng phép hội (AND) tất cả phần tử, còn lượng từ ∃ tương ứng phép tuyển (OR) tất cả phần tử."
    },
    {
      "section": "2.1 Predicate Logic & Quantifiers",
      "q": "Mệnh đề nào sau đây diễn đạt đúng câu 'Có duy nhất một x thỏa mãn P(x)' (ký hiệu ∃!x P(x))?",
      "options": [
        "∃x (P(x) ∧ ∀y (P(y) → y = x)).",
        "∃x ∀y (P(y) ↔ y = x).",
        "∀x ∃y (P(x) → y = x).",
        "∃x P(x) ∧ ∀x ∀y ((P(x) ∧ P(y)) → x = y)."
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "ds2predicate.pdf · Chương 2. Logic vị từ · trang PDF 7, 15",
      "why": "Cả ba công thức A, B, D đều khẳng định hai ý: tồn tại ít nhất một x thỏa P(x), và mọi phần tử thỏa P đều phải bằng x. Công thức C luôn đúng nếu lấy y = x nên sai."
    },
    {
      "section": "2.1 Predicate Logic & Quantifiers",
      "q": "Gọi C(x) là 'x có máy tính' và F(x, y) là 'x và y là bạn bè' trên miền tất cả sinh viên. Biểu thức nào dịch đúng câu: 'Mọi sinh viên hoặc có máy tính, hoặc có một người bạn có máy tính'?",
      "options": [
        "∀x (C(x) ∨ ∃y (C(y) ∧ F(x, y))).",
        "∀x (C(x) ∧ ∃y (C(y) → F(x, y))).",
        "∃x (C(x) ∨ ∀y (C(y) ∧ F(x, y))).",
        "∀x ∃y (C(x) ∨ (C(y) ∧ F(x, y)))."
      ],
      "key": [
        0,
        3
      ],
      "source": "ds2predicate.pdf · Chương 2. Logic vị từ · Dịch câu sang lượng từ lồng nhau",
      "why": "Với mỗi sinh viên x: hoặc C(x) đúng, hoặc tồn tại sinh viên y sao cho y có máy tính C(y) và x là bạn của y F(x, y). Do x không xuất hiện tự do ngoài C(x), đẩy ∃y ra ngoài vẫn tương đương logic trên miền khác rỗng."
    },
    {
      "section": "2.2 Rules of Inference & Fallacies",
      "q": "Những cặp tiền đề và kết luận nào sau đây là quy tắc suy diễn hợp lệ (valid rules of inference)?",
      "options": [
        "Tiền đề: p → q và ¬q; Kết luận: ¬p (Modus Tollens).",
        "Tiền đề: p → q và q; Kết luận: p.",
        "Tiền đề: p ∨ q và ¬p; Kết luận: q (Disjunctive Syllogism).",
        "Tiền đề: p → q và ¬p; Kết luận: ¬q."
      ],
      "key": [
        0,
        2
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
      "q": "Khi sử dụng các quy tắc suy diễn cho mệnh đề có lượng từ, những phát biểu nào sau đây ĐÚNG?",
      "options": [
        "Universal Instantiation (UI): từ ∀x P(x) suy ra P(c) với một phần tử c bất kỳ thuộc miền.",
        "Existential Instantiation (EI): từ ∃x P(x) suy ra P(c) với một phần tử c nào đó tồn tại (phải dùng tên mới chưa ràng buộc).",
        "Universal Generalization (UG): từ P(c) đúng với một phần tử c tùy ý (arbitrary) suy ra ∀x P(x).",
        "Existential Generalization (EG): từ P(c) đúng với một phần tử c cụ thể suy ra ∀x P(x)."
      ],
      "key": [
        0,
        1,
        2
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
      "section": "2.1 Bài tập nâng cao · Lượng từ lồng nhau trên tập số nguyên",
      "q": "Xét miền giá trị là tập hợp tất cả các số nguyên ℤ. Chọn TẤT CẢ các mệnh đề ĐÚNG trong các phát biểu sau:",
      "options": [
        "∀x ∃y (x + y² = 0)",
        "∃x ∀y (x · y = x)",
        "∀x ∃y (x² < y)",
        "∀x ∀y ((x < y) → ∃z (x < z ∧ z < y))"
      ],
      "key": [
        1,
        2
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 2",
      "why": "• (A) Sai: chọn x = 1 ∈ ℤ, phương trình 1 + y² = 0 ⇔ y² = −1 vô nghiệm trên ℤ.\n• (B) Đúng: chọn x = 0 ∈ ℤ, khi đó với mọi y ∈ ℤ ta luôn có 0 · y = 0.\n• (C) Đúng: với mọi x ∈ ℤ, chỉ cần chọn y = x² + 1 ∈ ℤ thì x² < y luôn đúng.\n• (D) Sai: tập ℤ không có tính trù mật; phản ví dụ x = 1, y = 2 thì x < y nhưng không tồn tại số nguyên z nào thỏa 1 < z < 2.",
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
      "q": "Trong thuật ngữ toán học, những cặp ghép nào sau đây ĐÚNG?",
      "options": [
        "Tiên đề (Axiom) — phát biểu được thừa nhận là đúng không cần chứng minh.",
        "Bổ đề (Lemma) — định lý nhỏ dùng làm bước trung gian để chứng minh định lý lớn hơn.",
        "Hệ quả (Corollary) — định lý suy ra trực tiếp từ một định lý đã chứng minh.",
        "Giả thuyết (Conjecture) — phát biểu đã được chứng minh chặt chẽ là đúng."
      ],
      "key": [
        0,
        1,
        2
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
      "q": "Những nhận định nào sau đây ĐÚNG về chứng minh bằng phản chứng (Proof by Contradiction)?",
      "options": [
        "Để chứng minh mệnh đề p, ta giả sử ¬p đúng và dẫn đến một mâu thuẫn r ∧ ¬r.",
        "Để chứng minh p → q bằng phản chứng, ta giả sử p ∧ ¬q đúng và dẫn đến mâu thuẫn.",
        "Phép chứng minh √2 là số vô tỉ là ví dụ kinh điển của phương pháp phản chứng.",
        "Chứng minh phản chứng chỉ áp dụng được cho mệnh đề chứa lượng từ tồn tại."
      ],
      "key": [
        0,
        1,
        2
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
      "q": "Xét hai loại chứng minh đặc biệt cho p → q: Chứng minh rỗng (vacuous proof) và chứng minh tầm thường (trivial proof). Cặp ghép nào đúng?",
      "options": [
        "Vacuous proof: chứng minh giả thiết p luôn sai.",
        "Trivial proof: chứng minh kết luận q luôn đúng.",
        "Vacuous proof: chứng minh kết luận q luôn đúng.",
        "Trivial proof: chứng minh p và q cùng sai."
      ],
      "key": [
        0,
        1
      ],
      "source": "ds3proof.pdf · Chương 3. Phương pháp chứng minh · trang PDF 8–9",
      "why": "Nếu p sai thì p → q luôn đúng (vacuous proof). Nếu q đúng thì p → q luôn đúng bất kể p (trivial proof)."
    },
    {
      "section": "3.1 Methods of Proof",
      "q": "Những nhận định nào sau đây ĐÚNG về chứng minh tồn tại (Existence Proof) cho mệnh đề ∃x P(x)?",
      "options": [
        "Chứng minh tồn tại kiến thiết (constructive): chỉ ra trực tiếp một phần tử cụ thể a thỏa mãn P(a).",
        "Chứng minh tồn tại không kiến thiết (nonconstructive): chứng minh sự tồn tại của a mà không cần chỉ rõ a là phần tử nào (thường dùng phản chứng hoặc chia trường hợp).",
        "Chứng minh duy nhất (uniqueness proof) gồm hai phần: chứng minh tồn tại (existence) và chứng minh nếu có phần tử thứ hai thỏa mãn thì nó phải bằng phần tử đầu (uniqueness).",
        "Mọi chứng minh tồn tại đều bắt buộc phải tìm ra giá trị cụ thể của phần tử đó."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "ds3proof.pdf · Chương 3. Phương pháp chứng minh · Existence & Uniqueness Proofs",
      "why": "Chứng minh tồn tại có hai dạng kiến thiết và không kiến thiết (ví dụ kinh điển chứng minh tồn tại hai số vô tỉ x, y sao cho xʸ hữu tỉ bằng cách xét √2^√2). Chứng minh duy nhất luôn gồm 2 bước: tồn tại + duy nhất."
    },
    {
      "section": "3.2 Mathematical Induction",
      "q": "Nguyên lý quy nạp toán học thông thường (Weak Induction) chứng minh ∀n ≥ n₀, P(n) gồm hai bước nào?",
      "options": [
        "Bước cơ sở (Basis step): kiểm tra P(n₀) đúng.",
        "Bước quy nạp (Inductive step): chứng minh ∀k ≥ n₀, (P(k) → P(k + 1)).",
        "Bước cơ sở: kiểm tra P(n) đúng với mọi n ≤ n₀.",
        "Bước quy nạp: chứng minh ∀k ≥ n₀, (P(k + 1) → P(k))."
      ],
      "key": [
        0,
        1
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
      "q": "Khi nào quy nạp mạnh (Strong Induction) thường thuận tiện hơn quy nạp yếu?",
      "options": [
        "Khi chứng minh P(k + 1) cần dùng giả thiết quy nạp cho nhiều giá trị nhỏ hơn k + 1, không chỉ riêng P(k).",
        "Khi chứng minh mọi số nguyên n ≥ 2 đều viết được thành tích các số nguyên tố.",
        "Khi chứng minh các mệnh đề về dãy truy hồi bậc hai như Fibonacci (cần cả P(k) và P(k − 1)).",
        "Khi không thể kiểm tra bước cơ sở P(n₀)."
      ],
      "key": [
        0,
        1,
        2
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
        "b − a = a − 1."
      ],
      "key": [
        0,
        3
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
      "q": "Cho tập A = {∅, {∅}}. Những khẳng định nào sau đây ĐÚNG?",
      "options": [
        "∅ ∈ A.",
        "∅ ⊆ A.",
        "{∅} ∈ A.",
        "{∅} ⊆ A."
      ],
      "key": [
        0,
        1,
        2,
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
      "q": "Cho hai tập hữu hạn A và B với |A| = 3 và |B| = 4. Những phát biểu nào sau đây ĐÚNG về tích Descartes (Cartesian product)?",
      "options": [
        "|A × B| = 12.",
        "A × B = B × A với mọi tập A, B khác rỗng.",
        "A × ∅ = ∅.",
        "|A × B × A| = 36."
      ],
      "key": [
        0,
        2,
        3
      ],
      "source": "ds4sets.pdf · Chương 4. Tập hợp · trang PDF 13–15",
      "why": "|A × B| = |A|·|B| = 12, |A × B × A| = 3·4·3 = 36, và tích Descartes với tập rỗng luôn là ∅. Khi A ≠ B khác rỗng thì A × B ≠ B × A vì cặp (a, b) có thứ tự."
    },
    {
      "section": "4.1 Sets & Cardinality",
      "q": "Tập hợp nào sau đây có lực lượng bằng 2?",
      "options": [
        "{1, 2, 2, 1}.",
        "{{1, 2}}.",
        "{∅, {∅}}.",
        "{1, {1, 2}}."
      ],
      "key": [
        0,
        2,
        3
      ],
      "source": "ds4sets.pdf · Chương 4. Tập hợp · trang PDF 4–10",
      "why": "Tập hợp không tính phần tử lặp nên {1, 2, 2, 1} = {1, 2} có 2 phần tử. {∅, {∅}} và {1, {1, 2}} đều có 2 phần tử. Riêng {{1, 2}} chỉ có 1 phần tử là tập {1, 2}."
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
      "q": "Những đẳng thức tập hợp nào sau đây luôn ĐÚNG với mọi tập A, B, C?",
      "options": [
        "¬(A ∪ B) = ¬A ∩ ¬B (Luật De Morgan).",
        "A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) (Luật phân phối).",
        "A − (B ∪ C) = (A − B) ∪ (A − C).",
        "A ∪ (A ∩ B) = A (Luật hấp thụ)."
      ],
      "key": [
        0,
        1,
        3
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
      "q": "Những phương pháp nào sau đây hợp lệ để chứng minh một đẳng thức tập hợp X = Y?",
      "options": [
        "Chứng minh bao hàm hai chiều: X ⊆ Y và Y ⊆ X.",
        "Dùng bảng thành viên (membership table) kiểm tra mọi tổ hợp thuộc/không thuộc.",
        "Biến đổi đại số bằng chuỗi đẳng thức tập hợp đã biết.",
        "Kiểm tra đẳng thức đúng với một ví dụ cụ thể của A, B, C."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "ds4sets.pdf · Chương 4. Tập hợp · trang PDF 23–27",
      "why": "Chứng minh hai chiều, bảng thành viên và biến đổi đẳng thức là 3 phương pháp chuẩn trên slide. Kiểm tra một ví dụ cụ thể không chứng minh được cho mọi tập."
    },
    {
      "section": "4.2 Set Operations & Identities",
      "q": "Nếu A ⊆ B thì những khẳng định nào sau đây LUÔN ĐÚNG?",
      "options": [
        "A ∪ B = B.",
        "A ∩ B = A.",
        "B̄ ⊆ Ā (phần bù của B là tập con của phần bù A).",
        "A − B = ∅."
      ],
      "key": [
        0,
        1,
        2,
        3
      ],
      "source": "ds4sets.pdf · Chương 4. Tập hợp · trang PDF 16–22",
      "why": "Khi mọi phần tử của A đều thuộc B: hợp ra B, giao ra A, hiệu A − B rỗng, và nếu x ∉ B thì chắc chắn x ∉ A nên B̄ ⊆ Ā."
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
      "q": "Cho tập vũ trụ U = {1, 2, 3, 4, 5, 6, 7, 8}. Tập A có chuỗi bit 10110010 và tập B có chuỗi bit 01101010. Chuỗi bit biểu diễn A ∪ B và A ∩ B lần lượt là gì?",
      "options": [
        "A ∪ B: 11111010 (phép OR từng bit).",
        "A ∩ B: 00100010 (phép AND từng bit).",
        "A ∪ B: 11011000.",
        "A ∩ B: 11111010."
      ],
      "key": [
        0,
        1
      ],
      "source": "ds4sets.pdf · Chương 4. Tập hợp · Biểu diễn tập hợp bằng chuỗi bit",
      "why": "Khi biểu diễn tập con bằng chuỗi bit: phép hợp (∪) ứng với bitwise OR, phép giao (∩) ứng với bitwise AND, và phần bù ứng với bitwise NOT."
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
      "q": "Với mọi tập hợp A, B, C bất kỳ, chọn TẤT CẢ các đẳng thức tập hợp LUÔN ĐÚNG:",
      "options": [
        "A × (B \\ C) = (A × B) \\ (A × C)",
        "P(A ∩ B) = P(A) ∩ P(B)",
        "P(A ∪ B) = P(A) ∪ P(B)",
        "(A \\ B) \\ C = A \\ (B \\ C)"
      ],
      "key": [
        0,
        1
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 4",
      "why": "• (A) Đúng: (x, y) ∈ A × (B \\ C) ⇔ x ∈ A ∧ y ∈ B ∧ y ∉ C ⇔ (x, y) ∈ A × B ∧ (x, y) ∉ A × C.\n• (B) Đúng: X ∈ P(A ∩ B) ⇔ X ⊆ A ∩ B ⇔ (X ⊆ A ∧ X ⊆ B) ⇔ X ∈ P(A) ∩ P(B).\n• (C) Sai: chọn A = {1}, B = {2} thì {1, 2} ∈ P(A ∪ B) nhưng {1, 2} ∉ P(A) ∪ P(B).\n• (D) Sai: phép hiệu không có tính kết hợp; chọn A = {1}, B = ∅, C = {1} thì (A \\ B) \\ C = ∅ còn A \\ (B \\ C) = {1}.",
      "level": "advanced"
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Xét hàm f: ℤ → ℤ. Những hàm nào sau đây là đơn ánh (one-to-one / injective)?",
      "options": [
        "f(x) = x + 3.",
        "f(x) = x².",
        "f(x) = 2x + 1.",
        "f(x) = x³."
      ],
      "key": [
        0,
        2,
        3
      ],
      "source": "ds5function.pdf · Chương 5. Hàm số · trang PDF 10–13",
      "why": "x + 3, 2x + 1 và x³ đều tăng ngặt trên ℤ nên là đơn ánh. Riêng f(x) = x² có f(1) = f(−1) = 1 nên không đơn ánh."
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Xét hàm f: ℤ → ℤ định nghĩa bởi f(x) = 2x + 1. Hàm f có những tính chất nào?",
      "options": [
        "Đơn ánh (one-to-one).",
        "Toàn ánh (onto).",
        "Song ánh (bijection).",
        "Không phải toàn ánh vì các số chẵn không có nghịch ảnh nguyên."
      ],
      "key": [
        0,
        3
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
      "q": "Cho f(x) = 2x + 3 và g(x) = 3x + 2 trên ℝ. Biểu thức của hàm hợp (f ∘ g)(x) và (g ∘ f)(x) lần lượt là gì?",
      "options": [
        "(f ∘ g)(x) = 6x + 7.",
        "(g ∘ f)(x) = 6x + 11.",
        "(f ∘ g)(x) = 6x + 11.",
        "(g ∘ f)(x) = 6x + 7."
      ],
      "key": [
        0,
        1
      ],
      "source": "ds5function.pdf · Chương 5. Hàm số · trang PDF 17–18",
      "why": "(f ∘ g)(x) = f(g(x)) = 2(3x + 2) + 3 = 6x + 7; còn (g ∘ f)(x) = g(f(x)) = 3(2x + 3) + 2 = 6x + 11. Phép hợp hàm nói chung không giao hoán."
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Tính giá trị của ⌊−2.3⌋ và ⌈−2.3⌉ (hàm sàn floor và hàm trần ceiling).",
      "options": [
        "⌊−2.3⌋ = −3.",
        "⌊−2.3⌋ = −2.",
        "⌈−2.3⌉ = −2.",
        "⌈−2.3⌉ = −3."
      ],
      "key": [
        0,
        2
      ],
      "source": "ds5function.pdf · Chương 5. Hàm số · trang PDF 20",
      "why": "⌊x⌋ là số nguyên lớn nhất ≤ x nên ⌊−2.3⌋ = −3. ⌈x⌉ là số nguyên nhỏ nhất ≥ x nên ⌈−2.3⌉ = −2."
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Với hai tập hữu hạn A và B thỏa |A| = 3, |B| = 4, có bao nhiêu hàm khác nhau từ A vào B và bao nhiêu hàm đơn ánh từ A vào B?",
      "options": [
        "Có 4³ = 64 hàm từ A vào B.",
        "Có 3⁴ = 81 hàm từ A vào B.",
        "Có 4 × 3 × 2 = 24 hàm đơn ánh từ A vào B.",
        "Có 4! = 24 hàm song ánh từ A vào B."
      ],
      "key": [
        0,
        2
      ],
      "source": "ds5function.pdf · Chương 5. Hàm số · trang PDF 5–12",
      "why": "Mỗi phần tử trong 3 phần tử của A có 4 cách chọn ảnh ⇒ 4³ = 64 hàm. Để đơn ánh, 3 ảnh phải phân biệt ⇒ P(4, 3) = 4·3·2 = 24. Không có song ánh vì |A| ≠ |B|."
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Cho f: A → B và g: B → C. Những khẳng định nào sau đây luôn ĐÚNG về hàm hợp g ∘ f?",
      "options": [
        "Nếu f và g đều đơn ánh thì g ∘ f đơn ánh.",
        "Nếu f và g đều toàn ánh thì g ∘ f toàn ánh.",
        "Nếu g ∘ f đơn ánh thì f phải đơn ánh.",
        "Nếu g ∘ f toàn ánh thì f phải toàn ánh."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "ds5function.pdf · Chương 5. Hàm số · trang PDF 17–18",
      "why": "Hợp hai đơn ánh là đơn ánh; hợp hai toàn ánh là toàn ánh; g ∘ f đơn ánh kéo theo f đơn ánh. Tuy nhiên g ∘ f toàn ánh chỉ kéo theo g toàn ánh, không nhất thiết f toàn ánh."
    },
    {
      "section": "5.1 Functions, Injectivity, Surjectivity & Bijection",
      "q": "Hai tập hợp A và B có cùng lực lượng (|A| = |B|) khi và chỉ khi tồn tại một song ánh từ A lên B. Những tập hợp nào sau đây là tập ĐẾM ĐƯỢC (countable)?",
      "options": [
        "Tập số nguyên ℤ.",
        "Tập số hữu tỉ dương ℚ⁺.",
        "Tập số thực ℝ (hoặc khoảng (0, 1)).",
        "Mọi tập hữu hạn."
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "ds5function.pdf · Chương 5. Hàm số · Lực lượng tập hợp & Tính đếm được",
      "why": "Tập hữu hạn, ℤ và ℚ⁺ đều đếm được (có song ánh với ℕ). Tập ℝ và khoảng (0, 1) là không đếm được (chứng minh bằng phương pháp đường chéo Cantor)."
    },
    {
      "section": "5.2 Sequences, Summations & Recursion",
      "q": "Tổng hình học ∑_{k=0}^{n} rᵏ (với r ≠ 1) bằng biểu thức nào sau đây?",
      "options": [
        "(rⁿ⁺¹ − 1) / (r − 1).",
        "(rⁿ − 1) / (r − 1).",
        "n·rⁿ.",
        "(1 − rⁿ⁺¹) / (1 − r)."
      ],
      "key": [
        0,
        3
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
      "q": "Xét thuật toán tính số Fibonacci thứ n (F₀ = 0, F₁ = 1, Fₙ = Fₙ₋₁ + Fₙ₋₂). Nhận xét nào ĐÚNG khi so sánh cách đệ quy trực tiếp và cách lặp (iterative)?",
      "options": [
        "Đệ quy trực tiếp tính lặp lại cùng một bài toán con nhiều lần, nên số phép cộng tăng theo hàm mũ.",
        "Cách lặp chỉ cần lưu hai giá trị liền trước, thực hiện O(n) phép cộng.",
        "Đệ quy trực tiếp luôn nhanh hơn cách lặp với mọi n ≥ 30.",
        "Giá trị F₆ = 8."
      ],
      "key": [
        0,
        1,
        3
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
      "section": "5.3 Bài tập nâng cao · Tính chất của ánh xạ hợp g ∘ f",
      "q": "Cho hai ánh xạ f: A → B và g: B → C, xét ánh xạ hợp g ∘ f: A → C. Chọn TẤT CẢ các khẳng định LUÔN ĐÚNG:",
      "options": [
        "Nếu g ∘ f là đơn ánh (injective) thì f phải là đơn ánh.",
        "Nếu g ∘ f là toàn ánh (surjective) thì g phải là toàn ánh.",
        "Nếu g ∘ f là đơn ánh thì g phải là đơn ánh.",
        "Nếu g ∘ f là song ánh (bijective) thì cả f và g đều phải là song ánh."
      ],
      "key": [
        0,
        1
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
      "q": "Trên tập A = {1, 2, 3}, xét quan hệ R = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 1)}. Những tính chất nào R thỏa mãn?",
      "options": [
        "Phản xạ (Reflexive).",
        "Đối xứng (Symmetric).",
        "Phản đối xứng (Antisymmetric).",
        "Bắc cầu (Transitive)."
      ],
      "key": [
        0,
        1,
        3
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
      "q": "Khi biểu diễn quan hệ R trên tập hữu hạn A bằng ma trận 0-1 M_R, những dấu hiệu nhận biết nào sau đây ĐÚNG?",
      "options": [
        "R phản xạ ⇔ mọi phần tử trên đường chéo chính của M_R đều bằng 1.",
        "R đối xứng ⇔ M_R = (M_R)ᵀ (ma trận đối xứng qua đường chéo chính).",
        "R phản đối xứng ⇔ với mọi i ≠ j, nếu m_{ij} = 1 thì m_{ji} = 0.",
        "R bắc cầu ⇔ mọi phần tử ngoài đường chéo chính đều bằng 0."
      ],
      "key": [
        0,
        1,
        2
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
      "section": "6.2 Closures of Relations",
      "q": "Cho tập A = {1, 2, 3} và quan hệ R = {(1, 2), (2, 3)}. Bao đóng phản xạ, bao đóng đối xứng và bao đóng bắc cầu của R lần lượt cần bổ sung những cặp nào?",
      "options": [
        "Bao đóng phản xạ thêm: (1, 1), (2, 2), (3, 3).",
        "Bao đóng đối xứng thêm: (2, 1), (3, 2).",
        "Bao đóng bắc cầu thêm: (1, 3).",
        "Bao đóng bắc cầu thêm: (1, 3) và (3, 1)."
      ],
      "key": [
        0,
        1,
        2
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
      "q": "Một quan hệ R trên tập A được gọi là quan hệ tương đương (equivalence relation) khi và chỉ khi nó thỏa mãn đồng thời các tính chất nào?",
      "options": [
        "Phản xạ (Reflexive).",
        "Đối xứng (Symmetric).",
        "Phản đối xứng (Antisymmetric).",
        "Bắc cầu (Transitive)."
      ],
      "key": [
        0,
        1,
        3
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
      "q": "Quan hệ nào sau đây trên tập tương ứng là quan hệ thứ tự bộ phận (partial order)?",
      "options": [
        "Quan hệ chia hết '|' trên tập số nguyên dương ℤ⁺.",
        "Quan hệ tập con '⊆' trên tập lũy thừa P(S).",
        "Quan hệ '<' (nhỏ hơn ngặt) trên tập số nguyên ℤ.",
        "Quan hệ '≤' trên tập số thực ℝ."
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "ds6relation.pdf · Chương 6. Quan hệ · trang PDF 35–37",
      "why": "Quan hệ thứ tự bộ phận đòi hỏi phản xạ, phản đối xứng và bắc cầu. Quan hệ '<' không phản xạ (a < a sai) nên không phải thứ tự bộ phận."
    },
    {
      "section": "6.3 Equivalence & Partial Order Relations",
      "q": "Xét tập thứ tự bộ phận (poset) ({2, 3, 4, 6, 8, 12}, |) với quan hệ chia hết. Những phát biểu nào sau đây ĐÚNG?",
      "options": [
        "Các phần tử tối tiểu (minimal elements) là 2 và 3.",
        "Các phần tử tối đại (maximal elements) là 8 và 12.",
        "Tập này có phần tử nhỏ nhất (least element) là 2.",
        "Tập này không có phần tử lớn nhất (greatest element)."
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "ds6relation.pdf · Chương 6. Quan hệ · trang PDF 38–39",
      "why": "Không có phần tử nào trong tập chia hết 2 hay 3 (ngoài chính nó) ⇒ minimal là 2, 3 ⇒ không có least element vì 2 không chia hết 3. Tương tự 8 và 12 là maximal nên không có greatest element."
    },
    {
      "section": "6.3 Equivalence & Partial Order Relations",
      "q": "Trong tập thứ tự bộ phận ({2, 3, 4, 6, 12, 24, 36}, |), xét tập con S = {4, 6}. Cận trên nhỏ nhất (least upper bound - lub) và cận dưới lớn nhất (greatest lower bound - glb) của S lần lượt là gì?",
      "options": [
        "lub({4, 6}) = 12.",
        "glb({4, 6}) = 2.",
        "lub({4, 6}) = 24.",
        "glb({4, 6}) = 3."
      ],
      "key": [
        0,
        1
      ],
      "source": "ds6relation.pdf · Chương 6. Quan hệ · trang PDF 40",
      "why": "Với quan hệ chia hết: các cận trên của {4, 6} là {12, 24, 36}, nhỏ nhất là 12 = BCNN(4, 6). Cận dưới duy nhất trong tập là 2 = ƯCLN(4, 6)."
    },
    {
      "section": "6.3 Equivalence & Partial Order Relations",
      "q": "Khi vẽ Biểu đồ Hasse (Hasse diagram) cho một tập thứ tự bộ phận hữu hạn (S, ≼), ta loại bỏ những cạnh nào khỏi đồ thị có hướng của quan hệ?",
      "options": [
        "Loại bỏ tất cả các khuyên phản xạ (a, a).",
        "Loại bỏ tất cả các cạnh suy ra được nhờ tính bắc cầu (nếu a ≺ b và b ≺ c thì bỏ cạnh (a, c)).",
        "Bỏ mũi tên trên các cạnh và quy ước vẽ phần tử lớn hơn nằm phía trên phần tử nhỏ hơn.",
        "Loại bỏ tất cả các phần tử tối đại và tối tiểu."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "ds6relation.pdf · Chương 6. Quan hệ · Biểu đồ Hasse",
      "why": "Biểu đồ Hasse giản lược tối đa đồ thị poset bằng cách bỏ khuyên phản xạ, bỏ cạnh bắc cầu thừa và đặt cạnh hướng lên trên (không cần mũi tên)."
    },
    {
      "section": "6.3 Equivalence & Partial Order Relations",
      "q": "Khi nào một tập thứ tự bộ phận (S, ≼) được gọi là tập thứ tự TOÀN PHẦN (totally ordered set / chain)?",
      "options": [
        "Khi mọi cặp phần tử a, b ∈ S đều so sánh được với nhau (tức a ≼ b hoặc b ≼ a).",
        "Khi tập S có đúng một phần tử tối đại.",
        "Ví dụ: (ℤ, ≤) là thứ tự toàn phần, còn (ℤ⁺, |) với quan hệ chia hết KHÔNG phải thứ tự toàn phần.",
        "Khi quan hệ có tính đối xứng."
      ],
      "key": [
        0,
        2
      ],
      "source": "ds6relation.pdf · Chương 6. Quan hệ · Thứ tự toàn phần (Total Order)",
      "why": "Thứ tự toàn phần yêu cầu mọi cặp đều so sánh được. Trong (ℤ⁺, |), 2 và 3 không chia hết cho nhau nên không phải thứ tự toàn phần."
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
      "q": "Xét tập sắp thứ tự bộ phận (S, |) với S = {2, 3, 4, 6, 8, 12, 24} và quan hệ chia hết \"|\". Chọn TẤT CẢ các khẳng định ĐÚNG về poset này:",
      "options": [
        "Các phần tử tối tiểu (minimal elements) của S là 2 và 3.",
        "S có phần tử lớn nhất (greatest element) là 24.",
        "Cận trên đúng lub(4, 6) = 12 và cận dưới đúng glb(8, 12) = 4.",
        "(S, |) là một dàn (lattice)."
      ],
      "key": [
        0,
        1,
        2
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
      "q": "Theo Nguyên lý chuồng bồ câu (Pigeonhole Principle) và dạng tổng quát, những khẳng định nào sau đây ĐÚNG?",
      "options": [
        "Trong 13 người bất kỳ luôn có ít nhất 2 người sinh cùng tháng.",
        "Xếp N vật vào k hộp thì luôn có ít nhất một hộp chứa tối thiểu ⌈N/k⌉ vật.",
        "Cần tối thiểu 25 sinh viên để chắc chắn có ít nhất 3 sinh viên sinh cùng tháng.",
        "Trong 366 người bất kỳ luôn có ít nhất 2 người có cùng ngày sinh (kể cả năm nhuận 366 ngày)."
      ],
      "key": [
        0,
        1,
        2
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
      "section": "7.2 Permutations & Combinations",
      "q": "Những đẳng thức tổ hợp nào sau đây luôn ĐÚNG (với 0 ≤ r ≤ n)?",
      "options": [
        "P(n, r) = n! / (n − r)!.",
        "C(n, r) = C(n, n − r).",
        "C(n + 1, r) = C(n, r − 1) + C(n, r) (với 1 ≤ r ≤ n).",
        "P(n, r) = C(n, r) / r!."
      ],
      "key": [
        0,
        1,
        2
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
        "C(12, 10) = 66.",
        "C(9, 2) = 36."
      ],
      "key": [
        1,
        2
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
      "q": "Một cửa hàng bán 4 loại bánh khác nhau. Muốn mua 6 chiếc bánh (có thể chọn trùng loại, không quan tâm thứ tự), số cách chọn là bao nhiêu?",
      "options": [
        "4⁶ = 4096.",
        "C(4 + 6 − 1, 6) = C(9, 6) = 84.",
        "P(6, 4) = 360.",
        "C(9, 3) = 84."
      ],
      "key": [
        1,
        3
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
      "section": "7.3 Bài tập nâng cao · Hoán vị không điểm cố định (Derangement)",
      "q": "Có 5 sinh viên nộp 5 bài kiểm tra khác nhau; giảng viên phát ngẫu nhiên lại cho mỗi sinh viên đúng 1 bài. Chọn TẤT CẢ các khẳng định ĐÚNG:",
      "options": [
        "Số cách phát để KHÔNG có sinh viên nào nhận đúng bài của mình là 44.",
        "Số cách phát để có ĐÚNG 1 sinh viên nhận đúng bài của mình là 45.",
        "Số cách phát để có ÍT NHẤT 2 sinh viên nhận đúng bài của mình là 31.",
        "Xác suất để không có sinh viên nào nhận đúng bài của mình là 1/3."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 7",
      "why": "Tổng số cách phát là 5! = 120.\n• (A) Đúng: D₅ = 5! · (1 − 1/1! + 1/2! − 1/3! + 1/4! − 1/5!) = 120 − 120 + 60 − 20 + 5 − 1 = 44.\n• (B) Đúng: chọn 1 sinh viên nhận đúng bài có C(5, 1) = 5 cách; 4 sinh viên còn lại không ai nhận đúng bài có D₄ = 9 cách ⇒ 5 × 9 = 45 cách.\n• (C) Đúng: số cách có ít nhất 2 người nhận đúng bài = 120 − 44 − 45 = 31 cách.\n• (D) Sai: xác suất là 44/120 = 11/30 ≈ 36,67% ≠ 1/3.",
      "level": "advanced"
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Theo hệ tiên đề Kolmogorov cho xác suất trên không gian mẫu S, những phát biểu nào sau đây luôn ĐÚNG?",
      "options": [
        "0 ≤ P(E) ≤ 1 với mọi biến cố E ⊆ S.",
        "P(S) = 1 và P(∅) = 0.",
        "Nếu A và B xung khắc (disjoint, A ∩ B = ∅) thì P(A ∪ B) = P(A) + P(B).",
        "Với mọi biến cố A và B bất kỳ, luôn có P(A ∩ B) = P(A) · P(B)."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "ds8 probability.pdf · Chương 8. Xác suất rời rạc · trang PDF 18–22",
      "why": "Ba phát biểu đầu là nội dung và hệ quả trực tiếp của tiên đề Kolmogorov. Đáp án D chỉ đúng khi A và B độc lập (independent)."
    },
    {
      "section": "8.1 Axioms, Rules & Conditional Probability",
      "q": "Cho hai biến cố A và B có P(A) = 0.5, P(B) = 0.4 và P(A ∩ B) = 0.2. Những khẳng định nào sau đây ĐÚNG?",
      "options": [
        "P(A ∪ B) = 0.7.",
        "A và B là hai biến cố độc lập.",
        "P(A | B) = 0.5.",
        "A và B là hai biến cố xung khắc."
      ],
      "key": [
        0,
        1,
        2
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
        "Nếu A và B độc lập thì P(A ∩ B) = P(A)·P(B) > 0, nên chúng không thể xung khắc.",
        "Xung khắc và độc lập là hai khái niệm hoàn toàn đồng nghĩa."
      ],
      "key": [
        0,
        2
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
        "P(E | F) = [P(F | E) · P(E)] / P(F).",
        "P(E | F) = [P(F | E) · P(E)] / [P(F | E)·P(E) + P(F | Ē)·P(Ē)].",
        "P(E | F) = [P(E | F) · P(F)] / P(E).",
        "P(E | F) = P(F | E) · P(F)."
      ],
      "key": [
        0,
        1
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
      "q": "Những tính chất nào sau đây ĐÚNG về Kỳ vọng (Expected Value) và Phương sai (Variance)?",
      "options": [
        "Tính tuyến tính của kỳ vọng: E[X + Y] = E[X] + E[Y] luôn đúng với mọi X, Y (không cần độc lập).",
        "Var(X) = E[X²] − (E[X])².",
        "Nếu X và Y độc lập thì Var(X + Y) = Var(X) + Var(Y).",
        "Var(aX + b) = a·Var(X) + b với mọi hằng số a, b."
      ],
      "key": [
        0,
        1,
        2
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
      "q": "Trong mô hình phân bố hình học Geom(p) (số phép thử Bernoulli độc lập cho đến khi đạt thành công đầu tiên, với xác suất thành công mỗi lần là p và thất bại là q = 1 − p), những công thức nào ĐÚNG?",
      "options": [
        "P(X = k) = q^(k−1) · p (với k = 1, 2, 3, ...).",
        "E[X] = 1 / p.",
        "E[X] = p.",
        "Nếu p = 0.2 thì số phép thử kỳ vọng để thành công lần đầu là 5."
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "ds8 probability.pdf · Chương 8. Xác suất rời rạc · trang PDF 48–50",
      "why": "Để thành công lần đầu ở phép thử thứ k cần k − 1 lần thất bại trước đó rồi 1 lần thành công: P(X = k) = q^(k−1)p. Kỳ vọng E[X] = 1/p, nên với p = 0.2 thì E[X] = 5."
    },
    {
      "section": "8.2 Random Variables, Expectation & Models",
      "q": "Trong mô hình nhị thức Binom(n, p) (số lần thành công X trong n phép thử Bernoulli độc lập, xác suất thành công p, thất bại q = 1 − p), những công thức nào ĐÚNG?",
      "options": [
        "P(X = k) = C(n, k) · pᵏ · q^(n−k).",
        "E[X] = n · p.",
        "Var(X) = n · p · q.",
        "P(X = k) = pᵏ · q^(n−k)."
      ],
      "key": [
        0,
        1,
        2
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
      "q": "Trong một phép thử Bernoulli với xác suất thành công p (0 < p < 1), gọi X = 1 nếu thành công và X = 0 nếu thất bại. Kỳ vọng E[X] và phương sai Var(X) lần lượt là gì?",
      "options": [
        "E[X] = p.",
        "Var(X) = p(1 − p).",
        "Var(X) = p².",
        "E[X] = 1 / p."
      ],
      "key": [
        0,
        1
      ],
      "source": "ds8 probability.pdf · Chương 8. Xác suất rời rạc · Phép thử Bernoulli",
      "why": "E[X] = 1·p + 0·(1−p) = p; E[X²] = 1²·p + 0 = p ⇒ Var(X) = E[X²] − (E[X])² = p − p² = p(1 − p)."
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
      "section": "8.3 Bài tập nâng cao · Độc lập từng đôi vs Độc lập toàn phần",
      "q": "Tung đồng thời 2 đồng xu cân đối (không gian mẫu {SS, SN, NS, NN}). Xét 3 biến cố:\n• A: đồng xu thứ nhất ra Ngửa ({NS, NN})\n• B: đồng xu thứ hai ra Ngửa ({SN, NN})\n• C: hai đồng xu ra cùng mặt ({SS, NN})\nChọn TẤT CẢ các khẳng định ĐÚNG:",
      "options": [
        "P(A ∩ B) = P(A)·P(B), P(A ∩ C) = P(A)·P(C) và P(B ∩ C) = P(B)·P(C).",
        "Ba biến cố A, B, C độc lập từng đôi (pairwise independent).",
        "Ba biến cố A, B, C độc lập toàn phần (mutually independent).",
        "P(A ∩ B ∩ C) = 1/4."
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 8",
      "why": "Ta có P(A) = P(B) = P(C) = 2/4 = 1/2.\n• Giao từng đôi: A ∩ B = A ∩ C = B ∩ C = {NN} có xác suất 1/4 = (1/2)·(1/2). Do đó (A) và (B) Đúng: A, B, C độc lập từng đôi.\n• Giao cả ba: A ∩ B ∩ C = {NN}, nên P(A ∩ B ∩ C) = 1/4 ⇒ (D) Đúng.\n• Tuy nhiên P(A)·P(B)·P(C) = (1/2)³ = 1/8 ≠ 1/4 = P(A ∩ B ∩ C). Vậy A, B, C KHÔNG độc lập toàn phần ⇒ (C) Sai.",
      "level": "advanced"
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Theo Định lý bắt tay (Handshaking Theorem) cho đồ thị vô hướng G = (V, E), những phát biểu nào sau đây luôn ĐÚNG?",
      "options": [
        "Tổng bậc của tất cả các đỉnh bằng 2|E|.",
        "Số đỉnh có bậc lẻ luôn là một số chẵn.",
        "Mỗi khuyên (loop) tại một đỉnh đóng góp 2 vào bậc của đỉnh đó.",
        "Trong mọi đồ thị vô hướng, số đỉnh có bậc chẵn luôn là số chẵn."
      ],
      "key": [
        0,
        1,
        2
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
      "q": "Trong đồ thị có hướng G = (V, E), gọi deg⁻(v) là bán bậc vào và deg⁺(v) là bán bậc ra của đỉnh v. Khẳng định nào sau đây ĐÚNG?",
      "options": [
        "∑ deg⁻(v) = ∑ deg⁺(v) = |E|.",
        "∑ deg⁻(v) = ∑ deg⁺(v) = 2|E|.",
        "∑ (deg⁻(v) + deg⁺(v)) = 2|E|.",
        "Mọi đỉnh luôn có deg⁻(v) = deg⁺(v)."
      ],
      "key": [
        0,
        2
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · trang PDF 14–15",
      "why": "Mỗi cung có hướng (u, v) đóng góp 1 vào deg⁺(u) và 1 vào deg⁻(v), nên tổng bán bậc vào = tổng bán bậc ra = |E|, và tổng cả hai bằng 2|E|."
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Những cặp đồ thị đặc biệt và số đỉnh, số cạnh tương ứng nào sau đây ĐÚNG?",
      "options": [
        "Đồ thị đầy đủ Kₙ: n đỉnh, n(n − 1)/2 cạnh.",
        "Đồ thị bánh xe Wₙ (n ≥ 3): n + 1 đỉnh, 2n cạnh.",
        "Đồ thị siêu lập phương Qₙ (n ≥ 1): 2ⁿ đỉnh, n · 2ⁿ⁻¹ cạnh.",
        "Đồ thị đầy đủ hai phía K_{m,n}: m + n đỉnh, m + n cạnh."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · trang PDF 16–20, 35",
      "why": "Kₙ có C(n,2) cạnh; Wₙ thêm 1 tâm nối n đỉnh của Cₙ nên có n+1 đỉnh và 2n cạnh; Qₙ có 2ⁿ đỉnh bậc n nên có n·2ⁿ⁻¹ cạnh. Riêng K_{m,n} có m·n cạnh (không phải m+n)."
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Những phát biểu nào sau đây ĐÚNG về đồ thị hai phía (Bipartite Graph)?",
      "options": [
        "Một đơn đồ thị là hai phía khi và chỉ khi có thể tô màu các đỉnh bằng tối đa 2 màu sao cho hai đỉnh kề nhau khác màu.",
        "Một đơn đồ thị là hai phía khi và chỉ khi nó không chứa chu trình độ dài lẻ.",
        "Chu trình C₆ là đồ thị hai phía, còn C₅ thì không.",
        "Đồ thị đầy đủ K₃ là đồ thị hai phía."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · trang PDF 34–36",
      "why": "Đồ thị hai phía tương đương 2-tô màu được và không chứa chu trình lẻ. C₆ (chẵn) là hai phía; C₅ và K₃ (= C₃) đều là chu trình lẻ nên không phải hai phía."
    },
    {
      "section": "9.1 Graph Terminology & Handshaking Theorem",
      "q": "Đồ thị nào sau đây là đồ thị đều (r-regular, tức mọi đỉnh có cùng bậc r)?",
      "options": [
        "Đồ thị đầy đủ Kₙ (đều bậc n − 1).",
        "Đồ thị chu trình Cₙ với n ≥ 3 (đều bậc 2).",
        "Đồ thị siêu lập phương Qₙ với n ≥ 0 (đều bậc n).",
        "Đồ thị bánh xe W₅."
      ],
      "key": [
        0,
        1,
        2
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
      "section": "9.2 Planar Graphs, Representations & Isomorphism",
      "q": "Cho một đơn đồ thị phẳng liên thông G có v đỉnh, e cạnh và chia mặt phẳng thành r miền (regions). Công thức Euler phát biểu mối liên hệ nào?",
      "options": [
        "r = e − v + 2.",
        "v − e + r = 2.",
        "r = v − e + 2.",
        "v + e + r = 2."
      ],
      "key": [
        0,
        1
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · trang PDF 40–42",
      "why": "Công thức Euler cho đồ thị phẳng liên thông là v − e + r = 2, tương đương r = e − v + 2."
    },
    {
      "section": "9.2 Planar Graphs, Representations & Isomorphism",
      "q": "Những hệ quả nào sau đây của Công thức Euler dùng để chứng minh một đơn đồ thị liên thông KHÔNG phẳng (v ≥ 3)?",
      "options": [
        "Nếu G phẳng thì e ≤ 3v − 6.",
        "Nếu G phẳng và không có chu trình độ dài 3 (tam giác) thì e ≤ 2v − 4.",
        "Nếu G phẳng thì tồn tại ít nhất một đỉnh có bậc ≤ 5.",
        "Nếu e ≤ 3v − 6 thì G chắc chắn là đồ thị phẳng."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · trang PDF 43–47",
      "why": "Ba phát biểu đầu là điều kiện CẦN của đồ thị phẳng. Phát biểu D sai vì e ≤ 3v − 6 không phải điều kiện đủ (ví dụ K_{3,3} có v=6, e=9 ≤ 12 nhưng không phẳng)."
    },
    {
      "section": "9.2 Planar Graphs, Representations & Isomorphism",
      "q": "Theo Định lý Kuratowski, một đồ thị KHÔNG phẳng khi và chỉ khi nó chứa một đồ thị con đồng phôi (homeomorphic — thu được bằng các phép chia sơ cấp cạnh) với đồ thị nào?",
      "options": [
        "K₅.",
        "K_{3,3}.",
        "K₄.",
        "Q₃."
      ],
      "key": [
        0,
        1
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · trang PDF 48–52",
      "why": "Định lý Kuratowski khẳng định hai đồ thị không phẳng cơ bản là K₅ và K_{3,3}. Cả K₄ và Q₃ đều là đồ thị phẳng."
    },
    {
      "section": "9.2 Planar Graphs, Representations & Isomorphism",
      "q": "So sánh Ma trận kề (Adjacency Matrix) và Ma trận liên thuộc (Incidence Matrix) của một đơn đồ thị vô hướng có n đỉnh và m cạnh. Khẳng định nào ĐÚNG?",
      "options": [
        "Ma trận kề có kích thước n × n và đối xứng qua đường chéo chính.",
        "Ma trận liên thuộc có kích thước n × m, và tổng mỗi cột đúng bằng 2.",
        "Tổng hàng thứ i của ma trận kề (đơn đồ thị) bằng bậc của đỉnh vᵢ.",
        "Ma trận kề luôn có kích thước m × m."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "ds9graphintro.pdf · Chương 9. Nhập môn Đồ thị · trang PDF 55–59",
      "why": "Ma trận kề có cỡ n × n (đối xứng với đồ thị vô hướng, tổng hàng = bậc). Ma trận liên thuộc cỡ n × m, mỗi cạnh nối đúng 2 đỉnh nên tổng mỗi cột bằng 2."
    },
    {
      "section": "9.2 Planar Graphs, Representations & Isomorphism",
      "q": "Những bất biến đồ thị (graph invariants) nào bắt buộc phải giống nhau nếu hai đơn đồ thị G₁ và G₂ đẳng cấu (isomorphic)?",
      "options": [
        "Số đỉnh và số cạnh.",
        "Dãy bậc của các đỉnh (degree sequence).",
        "Số chu trình độ dài k (với mọi k ≥ 3).",
        "Thứ tự gán nhãn tên các đỉnh (a, b, c...)."
      ],
      "key": [
        0,
        1,
        2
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
      "section": "9.1 Bài tập nâng cao · Thuật toán Havel-Hakimi kiểm tra dãy bậc",
      "q": "Xét 4 dãy số nguyên không âm (6 đỉnh) dưới đây. Dùng định lý bắt tay và thuật toán Havel-Hakimi, chọn TẤT CẢ các dãy LÀ dãy bậc của một đồ thị đơn (simple graph):",
      "options": [
        "(5, 4, 3, 2, 1, 1)",
        "(4, 4, 3, 3, 2, 2)",
        "(5, 5, 3, 3, 2, 2)",
        "(5, 4, 3, 3, 2, 2)"
      ],
      "key": [
        1,
        2
      ],
      "source": "CO1007 · Bài tập nâng cao · Chương 9",
      "why": "• (A) (5, 4, 3, 2, 1, 1): bỏ 5, trừ 1 vào 5 số còn lại → (3, 2, 1, 0, 0). Bỏ 3, trừ 1 vào 3 số kế → (1, 0, −1, 0) xuất hiện số âm ⇒ KHÔNG là dãy bậc.\n• (B) (4, 4, 3, 3, 2, 2): bỏ 4 → (3, 2, 2, 1, 2) sắp xếp (3, 2, 2, 2, 1) → bỏ 3 → (1, 1, 1, 1) → bỏ 1 → (0, 1, 1) → (0, 0) ⇒ LÀ dãy bậc.\n• (C) (5, 5, 3, 3, 2, 2): bỏ 5 → (4, 2, 2, 1, 1) → bỏ 4 → (1, 1, 0, 0) → bỏ 1 → (0, 0, 0) ⇒ LÀ dãy bậc.\n• (D) (5, 4, 3, 3, 2, 2): tổng bậc = 19 (lẻ), vi phạm định lý bắt tay (Σ deg = 2e chẵn) ⇒ KHÔNG là dãy bậc.",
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
        "Nếu G có đỉnh khớp (cut vertex) thì κ(G) = 1."
      ],
      "key": [
        0,
        3
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 30–46",
      "why": "Định lý Whitney: κ(G) ≤ λ(G) ≤ δ(G). Khi G liên thông và có đỉnh khớp (bỏ 1 đỉnh làm mất liên thông) thì κ(G) = 1."
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Xét đồ thị có hướng G. Cặp phân biệt nào sau đây ĐÚNG giữa liên thông mạnh (strongly connected) và liên thông yếu (weakly connected)?",
      "options": [
        "Liên thông mạnh: với mọi cặp đỉnh a, b đều có đường đi có hướng từ a đến b và từ b đến a.",
        "Liên thông yếu: đồ thị vô hướng nền (bỏ hướng các cung) là liên thông.",
        "Mọi đồ thị liên thông mạnh đều liên thông yếu.",
        "Mọi đồ thị liên thông yếu đều liên thông mạnh."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 48–52",
      "why": "Liên thông mạnh đòi hỏi đi được hai chiều giữa mọi cặp đỉnh nên chắc chắn kéo theo liên thông yếu; chiều ngược lại không đúng (ví dụ 1 cung đơn a → b liên thông yếu nhưng không mạnh)."
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Xét một đa đồ thị vô hướng liên thông G (có ít nhất 2 đỉnh). Điều kiện cần và đủ để tồn tại chu trình Euler và đường đi Euler (không phải chu trình) là gì?",
      "options": [
        "Có chu trình Euler ⇔ mọi đỉnh của G đều có bậc chẵn.",
        "Có đường đi Euler (nhưng không có chu trình Euler) ⇔ G có đúng 2 đỉnh bậc lẻ.",
        "Có chu trình Euler ⇔ G có đúng 2 đỉnh bậc lẻ.",
        "Bài toán 7 cây cầu Königsberg không có đường đi Euler vì có 4 đỉnh bậc lẻ."
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 57–75",
      "why": "Định lý Euler: chu trình Euler ⇔ 0 đỉnh bậc lẻ; đường đi Euler mở ⇔ đúng 2 đỉnh bậc lẻ. Bài toán 7 cây cầu Königsberg có 4 đỉnh bậc lẻ (3, 3, 3, 5) nên không có cả đường đi lẫn chu trình Euler."
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Những thuật toán nào sau đây được dùng để tìm chu trình/đường đi Euler trong đồ thị?",
      "options": [
        "Thuật toán Fleury (tránh đi qua cầu trừ khi không còn lựa chọn nào khác).",
        "Thuật toán Hierholzer (nối các chu trình con lại thành chu trình Euler).",
        "Thuật toán Kruskal.",
        "Thuật toán Dijkstra."
      ],
      "key": [
        0,
        1
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 76–77",
      "why": "Fleury và Hierholzer là hai thuật toán kinh điển tìm chu trình/đường đi Euler được trình bày trong slide. Kruskal tìm cây khung nhỏ nhất, còn Dijkstra tìm đường đi ngắn nhất."
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Những nhận định nào sau đây ĐÚNG về Chu trình Hamilton (Hamilton Circuit)?",
      "options": [
        "Chu trình Hamilton đi qua mỗi ĐỈNH của đồ thị đúng một lần (trừ đỉnh xuất phát trùng đỉnh kết thúc).",
        "Hiện chưa có tiêu chuẩn điều kiện cần và đủ đơn giản (dạng bậc đỉnh như Euler) để kiểm tra sự tồn tại chu trình Hamilton.",
        "Đồ thị đầy đủ Kₙ (n ≥ 3) luôn có chu trình Hamilton.",
        "Đồ thị có đỉnh bậc 1 vẫn có thể có chu trình Hamilton."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 80–95, 131–137",
      "why": "Chu trình Hamilton thăm mỗi đỉnh đúng 1 lần nên mọi đỉnh phải có ít nhất 2 cạnh tham gia chu trình (không thể có đỉnh bậc 1). Kₙ (n ≥ 3) luôn có chu trình Hamilton."
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Mã Gray n-bit (n-bit Gray code) có liên hệ trực tiếp với khái niệm đồ thị nào sau đây?",
      "options": [
        "Chu trình Hamilton trên đồ thị siêu lập phương Qₙ.",
        "Chu trình Euler trên đồ thị đầy đủ Kₙ.",
        "Cây khung nhỏ nhất của Qₙ.",
        "Hai mã liên tiếp trong mã Gray chỉ khác nhau đúng 1 bit."
      ],
      "key": [
        0,
        3
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 160–172",
      "why": "Trong Qₙ, hai chuỗi bit kề nhau khi và chỉ khi khác nhau đúng 1 bit. Do đó liệt kê tất cả 2ⁿ chuỗi sao cho hai chuỗi kế tiếp khác đúng 1 bit chính là chu trình Hamilton trên Qₙ."
    },
    {
      "section": "10.1 Connectivity, Euler & Hamilton",
      "q": "Theo Định lý Dirac và Định lý Ore, những điều kiện ĐỦ nào sau đây đảm bảo một đơn đồ thị G có n ≥ 3 đỉnh CHẮC CHẮN có chu trình Hamilton?",
      "options": [
        "Định lý Dirac: mọi đỉnh v của G đều thỏa deg(v) ≥ n / 2.",
        "Định lý Ore: với mọi cặp đỉnh KHÔNG kề nhau u, v đều thỏa deg(u) + deg(v) ≥ n.",
        "Nếu G vi phạm điều kiện Dirac (có đỉnh bậc < n/2) thì G chắc chắn KHÔNG có chu trình Hamilton.",
        "Mọi đỉnh của G đều có bậc chẵn."
      ],
      "key": [
        0,
        1
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · Định lý Dirac & Ore",
      "why": "Dirac (deg(v) ≥ n/2) và Ore (deg(u) + deg(v) ≥ n với mọi u, v không kề) là các điều kiện ĐỦ, không phải điều kiện cần (ví dụ C₆ có mọi đỉnh bậc 2 < 3 nhưng vẫn có chu trình Hamilton)."
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "Xét thuật toán Dijkstra tìm đường đi ngắn nhất từ một đỉnh nguồn. Những khẳng định nào sau đây ĐÚNG?",
      "options": [
        "Áp dụng được cho cả đồ thị vô hướng và đồ thị có hướng có trọng số cạnh KHÔNG ÂM.",
        "Có thể cho kết quả SAI nếu đồ thị có cạnh mang trọng số âm.",
        "Luôn phát hiện được chu trình âm.",
        "Hoạt động theo chiến lược tham lam: mỗi bước cố định đỉnh chưa thăm có nhãn khoảng cách nhỏ nhất."
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 178–260",
      "why": "Dijkstra đúng với đồ thị vô hướng lẫn có hướng khi mọi trọng số ≥ 0, dùng chiến lược tham lam chọn đỉnh nhãn nhỏ nhất. Nếu có cạnh âm, đỉnh đã cố định nhãn có thể bị sai (ví dụ slide p.260)."
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "Những khẳng định nào sau đây ĐÚNG về thuật toán Bellman-Ford?",
      "options": [
        "Xử lý được đồ thị có cạnh mang trọng số âm.",
        "Thực hiện tối đa |V| − 1 vòng lặp nới lỏng (relaxation) tất cả các cạnh.",
        "Phát hiện được chu trình có tổng trọng số âm nếu chu trình đó đi tới được từ đỉnh nguồn.",
        "Tính khoảng cách ngắn nhất giữa mọi cặp đỉnh trong một lần chạy duy nhất."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 261–284",
      "why": "Bellman-Ford là thuật toán single-source (từ 1 nguồn), chịu được trọng số âm, chạy |V| − 1 vòng lặp và vòng thứ |V| dùng phát hiện chu trình âm đi tới được từ nguồn. All-pairs thuộc về Floyd-Warshall."
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "Thuật toán Floyd-Warshall giải bài toán nào và có độ phức tạp thời gian là bao nhiêu?",
      "options": [
        "Đường đi ngắn nhất giữa MỌI cặp đỉnh (all-pairs shortest paths).",
        "Độ phức tạp thời gian là O(|V|³).",
        "Chấp nhận đồ thị có trọng số âm (miễn không có chu trình âm).",
        "Độ phức tạp thời gian là O(|E| log |V|)."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 288–306",
      "why": "Floyd-Warshall dùng 3 vòng lặp lồng nhau (k, i, j từ 1 đến |V|) để cập nhật path[i, j] = min(path[i, j], path[i, k] + path[k, j]), độ phức tạp O(|V|³), xử lý được cạnh âm không có chu trình âm."
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "Những giá trị sắc số (chromatic number χ(G)) nào sau đây ĐÚNG?",
      "options": [
        "χ(Kₙ) = n.",
        "χ(K_{m,n}) = 2 (với m, n ≥ 1).",
        "χ(Cₙ) = 2 nếu n chẵn và χ(Cₙ) = 3 nếu n lẻ (n ≥ 3).",
        "χ(W₅) = 3."
      ],
      "key": [
        0,
        1,
        2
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
        "Mọi bản đồ phẳng đều có thể tô bằng tối đa 4 màu sao cho hai vùng chung biên giới khác màu nhau.",
        "Mọi đồ thị đều có thể tô màu bằng 4 màu nếu có ít hơn 10 đỉnh."
      ],
      "key": [
        0,
        2
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · trang PDF 337–345",
      "why": "Định lý Bốn màu (Appel & Haken, 1976) chỉ áp dụng cho đồ thị phẳng / bản đồ phẳng: χ(G) ≤ 4. Đồ thị không phẳng như K₅ cần 5 màu dù chỉ có 5 đỉnh."
    },
    {
      "section": "10.2 Shortest Paths & Graph Coloring",
      "q": "Xét bài toán Người du lịch (Traveling Salesman Problem - TSP) và bài toán Lập lịch thi bằng tô màu đồ thị (Graph Coloring). Những phát biểu nào ĐÚNG?",
      "options": [
        "TSP yêu cầu tìm chu trình Hamilton có tổng trọng số NHỎ NHẤT trong đồ thị đầy đủ có trọng số.",
        "Khi mô hình hóa lập lịch thi bằng đồ thị: mỗi môn thi là 1 đỉnh, có cạnh nối hai môn nếu có sinh viên thi chung cả hai môn, và số ca thi tối thiểu bằng sắc số χ(G).",
        "Trong mô hình lập lịch thi, hai môn nối nhau bằng cạnh có thể xếp vào cùng một ca thi.",
        "Một đơn đồ thị đầy đủ Kₙ (n ≥ 3) có (n − 1)!/2 chu trình Hamilton phân biệt (không kể hướng và điểm xuất phát)."
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "ds10connectivity.pdf · Chương 10. Liên thông & Đường đi · TSP & Ứng dụng Tô màu đồ thị",
      "why": "TSP tìm chu trình Hamilton ngắn nhất; trên Kₙ có (n−1)!/2 chu trình vô hướng phân biệt. Trong lập lịch thi, hai môn có cạnh nối (trùng sinh viên) phải khác màu (khác ca thi), nên số ca tối thiểu là χ(G)."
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
      "q": "Những phát biểu nào sau đây là đặc trưng TƯƠNG ĐƯƠNG với việc đồ thị vô hướng G (có n đỉnh) là một CÂY (Tree)?",
      "options": [
        "G liên thông và không có chu trình đơn.",
        "Giữa mọi cặp đỉnh phân biệt trong G tồn tại duy nhất một đường đi đơn.",
        "G liên thông và có đúng n − 1 cạnh.",
        "G có đúng n − 1 cạnh (không cần giả thiết liên thông hay không chu trình)."
      ],
      "key": [
        0,
        1,
        2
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
      "q": "Cho một cây m-phân đầy đủ (full m-ary tree, mỗi đỉnh trong có đúng m con) với m = 3 và có i = 10 đỉnh trong (internal vertices). Số tổng đỉnh n và số lá ℓ của cây là bao nhiêu?",
      "options": [
        "n = 31 đỉnh.",
        "ℓ = 21 lá.",
        "n = 30 đỉnh.",
        "ℓ = 20 lá."
      ],
      "key": [
        0,
        1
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
      "q": "Xét cây m-phân có chiều cao h và ℓ lá. Những khẳng định nào sau đây ĐÚNG?",
      "options": [
        "ℓ ≤ mʰ.",
        "h ≥ ⌈log_m(ℓ)⌉.",
        "Cây m-phân chiều cao h gọi là cân đối (balanced) nếu tất cả các lá đều ở mức h hoặc h − 1.",
        "Nếu cây m-phân đầy đủ và cân đối thì h = ⌈log_m(ℓ)⌉."
      ],
      "key": [
        0,
        1,
        2,
        3
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · trang PDF 35–39",
      "why": "Cả 4 mệnh đề đều là các định lý chuẩn về chiều cao, số lá và định nghĩa cây m-phân cân đối trên slide."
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
      "q": "Trong một cây có gốc (rooted tree), xét đỉnh v không phải là gốc. Những định nghĩa nào sau đây ĐÚNG?",
      "options": [
        "Mức (level) của đỉnh v bằng độ dài đường đi duy nhất từ gốc đến v (gốc ở mức 0).",
        "Chiều cao (height) của cây là mức lớn nhất trong tất cả các đỉnh của cây.",
        "Đỉnh lá (leaf) là đỉnh không có đỉnh con nào.",
        "Mỗi đỉnh không phải gốc có thể có nhiều hơn một đỉnh cha (parent)."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · Cây có gốc & Thuật ngữ",
      "why": "Trong cây có gốc, đường đi từ gốc tới mỗi đỉnh là duy nhất nên mỗi đỉnh khác gốc có DUY NHẤT một đỉnh cha. Gốc ở mức 0, chiều cao là mức lớn nhất, và lá là đỉnh không có con."
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Duyệt một cây nhị phân theo thứ tự Trước (Preorder), Giữa (Inorder) và Sau (Postorder) tương ứng với các thứ tự thăm nút nào?",
      "options": [
        "Preorder: Gốc → Trái → Phải (tương ứng ký pháp tiền tố / Prefix).",
        "Inorder: Trái → Gốc → Phải (tương ứng ký pháp trung tố / Infix).",
        "Postorder: Trái → Phải → Gốc (tương ứng ký pháp hậu tố / Postfix).",
        "Postorder: Gốc → Phải → Trái."
      ],
      "key": [
        0,
        1,
        2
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
      "q": "Những nhận định nào sau đây ĐÚNG về Cây tìm kiếm nhị phân (Binary Search Tree - BST)?",
      "options": [
        "Mọi khóa ở cây con trái của nút v đều nhỏ hơn khóa của v, và mọi khóa ở cây con phải đều lớn hơn khóa của v.",
        "Duyệt Inorder một BST luôn cho ra dãy khóa theo thứ tự TĂNG DẦN.",
        "Duyệt Preorder một BST luôn cho ra dãy khóa theo thứ tự tăng dần.",
        "Chèn dãy khóa {5, 3, 7, 2, 4} vào BST rỗng tạo ra cây có gốc là 5 và con phải của 3 là 4."
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · trang PDF 91–101",
      "why": "Tính chất BST đảm bảo trái < gốc < phải, nên duyệt Inorder (Trái-Gốc-Phải) luôn cho dãy tăng dần. Khi chèn 5,3,7,2,4: 5 làm gốc, 3 trái 5, 7 phải 5, 2 trái 3, 4 phải 3."
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Dùng Cây quyết định (Decision Tree) để phân tích thuật toán sắp xếp dựa trên so sánh n phần tử phân biệt, ta suy ra điều gì?",
      "options": [
        "Cây quyết định nhị phân phải có ít nhất n! lá (mỗi lá ứng với một hoán vị kết quả).",
        "Số phép so sánh trong trường hợp xấu nhất ít nhất là ⌈log₂(n!)⌉ = Ω(n log n).",
        "Có thể sắp xếp n phần tử dựa trên so sánh với tối đa O(n) phép so sánh trong trường hợp xấu nhất.",
        "Với n = 3 phần tử (3! = 6 hoán vị), cần ít nhất ⌈log₂(6)⌉ = 3 phép so sánh trong trường hợp xấu nhất."
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · trang PDF 102–114",
      "why": "Số lá ℓ ≥ n! và chiều cao h ≥ ⌈log₂(ℓ)⌉ ≥ ⌈log₂(n!)⌉ = Ω(n log n), nên không tồn tại thuật toán sắp xếp dựa trên so sánh nào đạt O(n) trong trường hợp xấu nhất."
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "So sánh thuật toán Prim và thuật toán Kruskal tìm Cây khung nhỏ nhất (Minimum Spanning Tree - MST) của đồ thị vô hướng liên thông có trọng số G (n đỉnh). Những phát biểu nào ĐÚNG?",
      "options": [
        "Cả hai đều dừng khi đã chọn đủ đúng n − 1 cạnh và không tạo chu trình.",
        "Prim mở rộng một cây liên thông duy nhất bằng cách mỗi bước thêm cạnh nhẹ nhất kề với cây hiện tại (không tạo chu trình).",
        "Kruskal chọn cạnh nhẹ nhất toàn cục chưa xét mà không tạo chu trình (các cạnh trung gian có thể tạo thành một rừng chưa liên thông).",
        "Cây khung nhỏ nhất của mọi đồ thị liên thông luôn là DUY NHẤT ngay cả khi có nhiều cạnh bằng trọng số."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · trang PDF 163–183",
      "why": "Prim (Nearest-Neighbor) nuôi 1 cây duy nhất; Kruskal (Lightest-Edge) chọn cạnh nhỏ nhất toàn cục không tạo chu trình; cả hai đều chọn n − 1 cạnh. MST chỉ chắc chắn duy nhất khi mọi trọng số cạnh đôi một khác nhau."
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Khi xây dựng Cây khung (Spanning Tree) của một đơn đồ thị vô hướng liên thông G (có n đỉnh, m cạnh) bằng thuật toán DFS (Depth-First Search) và BFS (Breadth-First Search), những khẳng định nào sau đây ĐÚNG?",
      "options": [
        "Mọi cây khung của G đều chứa tất cả n đỉnh và có đúng n − 1 cạnh (cần bỏ đi m − n + 1 cạnh khỏi G).",
        "BFS duyệt theo từng mức (dùng hàng đợi Queue) và cho đường đi ít cạnh nhất từ đỉnh gốc đến mọi đỉnh khác.",
        "DFS đi sâu hết mức dọc theo một nhánh trước khi quay lui (backtracking / dùng ngăn xếp Stack).",
        "Một đồ thị không liên thông vẫn luôn có cây khung."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · Cây khung, DFS & BFS",
      "why": "Đơn đồ thị có cây khung khi và chỉ khi nó liên thông. Cây khung luôn có n đỉnh và n − 1 cạnh. BFS mở rộng theo chiều rộng (Queue) còn DFS đi sâu và quay lui (Stack/đệ quy)."
    },
    {
      "section": "11.2 Traversals, BST, Decision Trees & MST",
      "q": "Để biểu diễn biểu thức số học ((x + y) ↑ 2) + ((x − 4) / 3) bằng cây nhị phân có thứ tự, phát biểu nào ĐÚNG?",
      "options": [
        "Các toán hạng (biến x, y và hằng số 2, 4, 3) nằm ở các đỉnh lá (leaves).",
        "Các toán tử (+, −, /, ↑) nằm ở các đỉnh trong (internal vertices), với toán tử thực hiện sau cùng (+) làm gốc.",
        "Duyệt cây theo thứ tự Giữa (Inorder) có ngoặc đầy đủ cho lại biểu thức trung tố ban đầu.",
        "Các toán tử nằm ở đỉnh lá, còn các toán hạng nằm ở đỉnh trong."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "ds11tree.pdf · Chương 11. Cây · Cây biểu thức (Expression Trees)",
      "why": "Trong cây biểu thức: đỉnh trong là toán tử, đỉnh lá là toán hạng; gốc là phép toán thực hiện cuối cùng. Duyệt Preorder/Inorder/Postorder lần lượt cho ký pháp tiền tố, trung tố và hậu tố."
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
    }
  ]
};
