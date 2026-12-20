// Auto-generated quiz data for CO3029 - Khai phá dữ liệu
window.QUIZ_SUBJECTS = window.QUIZ_SUBJECTS || {};
window.QUIZ_SUBJECTS["CO3029"] = {
  "code": "CO3029",
  "shortName": "Data Mining",
  "title": "Khai phá dữ liệu",
  "titles": {
    "0": "Tất cả chương",
    "1": "Chương 1: Tổng quan về khai phá dữ liệu & KDD",
    "2": "Chương 2: Dữ liệu, Độ đo & Tiền xử lý dữ liệu",
    "3": "Chương 3: Kho dữ liệu (Data Warehouse) & OLAP",
    "4": "Chương 4: Khai phá tập phổ biến & Luật kết hợp",
    "5": "Chương 5: Hồi quy dữ liệu (Data Regression)",
    "6": "Chương 6: Phân loại dữ liệu (Classification)",
    "7": "Chương 7: Gom cụm dữ liệu (Cluster Analysis)",
    "8": "Chương 8: Phát hiện ngoại biên, Học sâu & Phát triển ứng dụng"
  },
  "bank": [
    {
      "section": "1.1 Quá trình khám phá tri thức (KDD)",
      "q": "Trong quá trình khám phá tri thức từ cơ sở dữ liệu (KDD), phát biểu nào sau đây mô tả đúng mối quan hệ giữa khai phá dữ liệu (Data Mining) và KDD?",
      "options": [
        "Khai phá dữ liệu được thực hiện trước bước làm sạch và tích hợp dữ liệu",
        "KDD là một thuật toán cụ thể nằm bên trong bước khai phá dữ liệu",
        "Khai phá dữ liệu là toàn bộ quá trình từ thu thập dữ liệu đến trình bày tri thức",
        "Khai phá dữ liệu chỉ là một bước cốt lõi trong quá trình KDD nhằm trích xuất các mẫu tiềm ẩn"
      ],
      "key": [
        3
      ],
      "source": "Chapter 1 - Overall.pdf & Chap1-Introduction.pptx & DM_HK242",
      "why": "Theo Han, Pei, Tong và slide Chương 1, Data Mining là một bước thiết yếu (essential step) trong quy trình KDD, nơi các thuật toán thông minh được áp dụng để trích xuất các mẫu dữ liệu."
    },
    {
      "section": "1.1 Quá trình khám phá tri thức (KDD)",
      "q": "Trình tự đúng của các bước chính trong quá trình khám phá tri thức (KDD) theo giáo trình Han et al. và bài giảng CO3029 là gì?",
      "options": [
        "Làm sạch → Tích hợp → Chọn lọc → Biến đổi → Khai phá dữ liệu → Đánh giá mẫu → Trình bày tri thức",
        "Chọn lọc → Khai phá dữ liệu → Biến đổi → Tích hợp → Làm sạch → Trình bày tri thức",
        "Thu thập → Biến đổi → Trình bày tri thức → Làm sạch → Khai phá dữ liệu → Đánh giá mẫu",
        "Khai phá dữ liệu → Làm sạch → Tích hợp → Chọn lọc → Đánh giá mẫu → Trình bày tri thức"
      ],
      "key": [
        0
      ],
      "source": "Note.txt (Day 2) & Chap1-Introduction.pptx",
      "why": "Quy trình KDD chuẩn gồm 7 bước theo thứ tự: Data Cleaning → Data Integration → Data Selection → Data Transformation → Data Mining → Pattern Evaluation → Knowledge Presentation."
    },
    {
      "section": "1.1 Quá trình khám phá tri thức (KDD)",
      "q": "Bước \"Đánh giá mẫu\" (Pattern Evaluation) trong quá trình KDD có vai trò chính là gì?",
      "options": [
        "Chuyển đổi thuộc tính liên tục thành thuộc tính rời rạc",
        "Xác định các mẫu thực sự hữu ích, thú vị và có giá trị dựa trên các độ đo thú vị (interestingness measures)",
        "Kết hợp dữ liệu từ nhiều cơ sở dữ liệu khác nhau vào kho dữ liệu",
        "Loại bỏ nhiễu và dữ liệu thiếu trước khi chạy thuật toán"
      ],
      "key": [
        1
      ],
      "source": "Chapter 1 - Overall.pdf & DM_HK242",
      "why": "Pattern Evaluation lọc ra các mẫu thực sự biểu diễn tri thức dựa trên tiêu chí độ thú vị (interestingness), tránh ngập lụt trong các mẫu tầm thường hoặc hiển nhiên."
    },
    {
      "section": "1.1 Quá trình khám phá tri thức (KDD)",
      "q": "Quy trình chuẩn công nghiệp CRISP-DM (Cross-Industry Standard Process for Data Mining) bao gồm 6 giai đoạn nào sau đây theo đúng thứ tự?",
      "options": [
        "Thu thập dữ liệu → Làm sạch → Lưu kho → Khai phá → Trực quan hóa → Bảo trì",
        "Hiểu dữ liệu → Chuẩn bị dữ liệu → Hiểu nghiệp vụ → Đánh giá → Mô hình hóa → Triển khai",
        "Hiểu nghiệp vụ → Hiểu dữ liệu → Chuẩn bị dữ liệu → Mô hình hóa → Đánh giá → Triển khai",
        "Xác định mục tiêu → Chọn thuật toán → Huấn luyện → Kiểm thử → Triển khai → Báo cáo"
      ],
      "key": [
        2
      ],
      "source": "DCMH.CO3029 & DM_HK242",
      "why": "CRISP-DM gồm 6 giai đoạn lặp: Business Understanding → Data Understanding → Data Preparation → Modeling → Evaluation → Deployment."
    },
    {
      "section": "1.2 Các tác vụ khai phá dữ liệu",
      "q": "Các tác vụ khai phá dữ liệu nào sau đây thuộc nhóm học có giám sát (Supervised Learning)? (Chọn nhiều đáp án đúng)",
      "options": [
        "Gom cụm dữ liệu (Clustering)",
        "Khai phá luật kết hợp (Association Rule Mining)",
        "Hồi quy dữ liệu (Regression)",
        "Phân loại dữ liệu (Classification)"
      ],
      "key": [
        2,
        3
      ],
      "source": "Chap1-Introduction.pptx & DCMH.CO3029 (L.O.2.1)",
      "why": "Phân loại (dự đoán nhãn rời rạc) và Hồi quy (dự đoán giá trị số liên tục) đều học từ dữ liệu có nhãn đầu ra nên thuộc học có giám sát; Gom cụm và Luật kết hợp thuộc học không giám sát."
    },
    {
      "section": "1.2 Các tác vụ khai phá dữ liệu",
      "q": "Một ngân hàng muốn tự động phân nhóm khách hàng thành các phân khúc tiêu dùng khác nhau dựa trên lịch sử giao dịch mà chưa biết trước số lượng hay tên các phân khúc. Tác vụ khai phá dữ liệu phù hợp nhất là gì?",
      "options": [
        "Truy vấn SQL đơn thuần",
        "Hồi quy (Regression)",
        "Gom cụm (Clustering)",
        "Phân loại (Classification)"
      ],
      "key": [
        2
      ],
      "source": "Chapter 1 - Overall.pdf & DM_HK242",
      "why": "Gom cụm (Clustering) nhóm các đối tượng chưa có nhãn sao cho các đối tượng trong cùng cụm có độ tương đồng cao và khác biệt với các cụm khác."
    },
    {
      "section": "1.2 Các tác vụ khai phá dữ liệu",
      "q": "Ví dụ nào sau đây KHÔNG phải là một tác vụ khai phá dữ liệu (Data Mining)?",
      "options": [
        "Phát hiện các giao dịch thẻ tín dụng gian lận dựa trên hành vi bất thường",
        "Dự đoán giá nhà dựa trên diện tích, vị trí và số phòng ngủ",
        "Tìm các sản phẩm thường được khách hàng mua cùng nhau trong giỏ hàng siêu thị",
        "Tìm danh sách tất cả sinh viên có điểm trung bình lớn hơn 8.0 bằng câu lệnh SELECT trong SQL"
      ],
      "key": [
        3
      ],
      "source": "Chap1-Introduction.pptx & Chapter 1 - Overall.pdf",
      "why": "Truy vấn SELECT có điều kiện rõ ràng chỉ là truy xuất cơ sở dữ liệu (database query), không phải khám phá mẫu tiềm ẩn hay tri thức mới."
    },
    {
      "section": "1.2 Các tác vụ khai phá dữ liệu",
      "q": "Trong một tác vụ khai phá dữ liệu, một mẫu (pattern) được xem là \"thú vị\" (interesting) khi thỏa mãn những tiêu chí nào sau đây? (Chọn nhiều đáp án đúng)",
      "options": [
        "Có giá trị trên dữ liệu mới/dữ liệu kiểm thử với độ tin cậy nhất định (valid on new data)",
        "Phải chứa tất cả các thuộc tính có trong cơ sở dữ liệu gốc",
        "Tiềm năng hữu ích (potentially useful) và mới mẻ (novel)",
        "Dễ hiểu đối với con người (easily understood)"
      ],
      "key": [
        0,
        2,
        3
      ],
      "source": "Chap1-Introduction.pptx",
      "why": "Theo Han et al., mẫu thú vị phải dễ hiểu, có hiệu lực trên dữ liệu mới, có ích tiềm năng và mới mẻ (hoặc kiểm chứng được giả thuyết người dùng quan tâm)."
    },
    {
      "section": "1.3 So sánh hệ thống & Công nghệ nền tảng",
      "q": "Điểm khác biệt cốt lõi giữa hệ thống khai phá dữ liệu (Data Mining System) và hệ cơ sở dữ liệu diễn dịch (Deductive Database System) là gì?",
      "options": [
        "Hệ khai phá dữ liệu không sử dụng bất kỳ cơ sở dữ liệu quan hệ nào",
        "Hệ khai phá dữ liệu khám phá (quy nạp) mẫu và luật mới từ dữ liệu, còn hệ CSDL diễn dịch suy luận thông tin mới dựa trên các luật đã được định nghĩa sẵn",
        "Hệ CSDL diễn dịch chỉ làm việc với dữ liệu văn bản phi cấu trúc",
        "Hệ CSDL diễn dịch luôn cần tập huấn luyện và tập kiểm thử"
      ],
      "key": [
        1
      ],
      "source": "DCMH.CO3029 (L.O.2.3) & DM_HK242",
      "why": "CSDL diễn dịch dùng suy luận diễn dịch (deduction) từ tập luật logic có sẵn; KPDL dùng học quy nạp (induction) để tự phát hiện mẫu/luật tiềm ẩn từ dữ liệu lớn."
    },
    {
      "section": "1.3 So sánh hệ thống & Công nghệ nền tảng",
      "q": "Điểm khác biệt cơ bản giữa hệ thống khai phá dữ liệu (Data Mining) và hệ thống truy hồi thông tin (Information Retrieval - IR) là gì?",
      "options": [
        "Hệ IR luôn cho độ chính xác cao hơn hệ thống KPDL",
        "Hệ IR chỉ tìm kiếm và xếp hạng tài liệu/dữ liệu khớp với truy vấn xác định của người dùng, còn KPDL phát hiện các mẫu và tri thức tiềm ẩn trong dữ liệu",
        "Hệ thống KPDL không bao giờ xử lý dữ liệu văn bản",
        "Hệ IR chỉ áp dụng cho dữ liệu số có cấu trúc, còn KPDL chỉ áp dụng cho văn bản"
      ],
      "key": [
        1
      ],
      "source": "DCMH.CO3029 (L.O.2.3) & DM_HK242",
      "why": "Truy hồi thông tin tập trung vào việc tìm kiếm tài liệu liên quan đến truy vấn (query), trong khi khai phá dữ liệu tìm kiếm cấu trúc, quy luật và tri thức ẩn chưa biết trước."
    },
    {
      "section": "1.3 So sánh hệ thống & Công nghệ nền tảng",
      "q": "Trong một thuật toán khai phá dữ liệu tổng quát (theo Hand, Mannila, Smyth), bốn thành phần cơ bản thường bao gồm mô hình/mẫu, hàm điểm số (score function), phương pháp tối ưu/tìm kiếm và thành phần nào nữa?",
      "options": [
        "Giao diện đồ họa web",
        "Hệ điều hành thời gian thực",
        "Chiến lược quản lý dữ liệu (Data management strategy)",
        "Bộ biên dịch mã máy"
      ],
      "key": [
        2
      ],
      "source": "Chapter 1 - Overall.pdf & DCMH.CO3029 (L.O.2.2)",
      "why": "Một thuật toán KPDL tổng quát gồm 4 thành phần: (1) Model/Pattern structure, (2) Score function (hàm mục tiêu/đánh giá), (3) Optimization and search method, và (4) Data management strategy."
    },
    {
      "section": "1.4 Ứng dụng & Dữ liệu khai phá",
      "q": "Trong bối cảnh dữ liệu lớn (Big Data), khai phá dữ liệu có thể áp dụng trên những dạng dữ liệu nào sau đây? (Chọn nhiều đáp án đúng)",
      "options": [
        "Dữ liệu chuỗi thời gian, luồng dữ liệu (data streams) và dữ liệu không gian - thời gian",
        "Chỉ áp dụng được cho bảng tính Excel dưới 10.000 dòng",
        "Dữ liệu đồ thị, mạng xã hội và dữ liệu văn bản/đa phương tiện",
        "Cơ sở dữ liệu quan hệ, kho dữ liệu và dữ liệu giao dịch"
      ],
      "key": [
        0,
        2,
        3
      ],
      "source": "Chap1-Introduction.pptx",
      "why": "Khai phá dữ liệu hiện đại xử lý đa dạng loại dữ liệu: có cấu trúc (quan hệ, giao dịch, kho dữ liệu), bán cấu trúc và phi cấu trúc (văn bản, đồ thị, luồng, ảnh, video)."
    },
    {
      "section": "1.1 Bài tập nâng cao · Quy trình KDD & Data Leakage",
      "q": "Trong một dự án dự đoán khách hàng rời bỏ (churn prediction) với 100.000 dòng dữ liệu mất cân bằng (tỷ lệ rời bỏ 5%), một kỹ sư thực hiện chuẩn hóa StandardScaler và sinh mẫu nhân tạo SMOTE trên toàn bộ tập dữ liệu trước khi chia Train/Test (80/20). Kết quả trên tập Test đạt F1 = 0.96, nhưng khi triển khai production thực tế F1 chỉ còn 0.62. Nguyên nhân gốc rễ và cách khắc phục đúng chuẩn KDD/ML pipeline là gì?",
      "options": [
        "Do rò rỉ dữ liệu (Data Leakage): thông tin phân phối và mẫu gần giống từ tập Test đã lọt vào tập Train qua bước scaling và SMOTE trước khi tách; cần chia Train/Test trước, chỉ fit StandardScaler và áp dụng SMOTE trên tập Train (hoặc trong từng fold của Cross-Validation).",
        "Do kích thước tập Test 20% là quá nhỏ khiến phương sai đánh giá thấp; cần tăng tỷ lệ tập Test lên 50% và vẫn giữ SMOTE trên toàn bộ dữ liệu.",
        "Do StandardScaler làm mất tính tuyến tính của đặc trưng; cần thay bằng Min-Max scaling trên toàn bộ dữ liệu trước khi chia Train/Test.",
        "Do F1-score không phù hợp với dữ liệu mất cân bằng; cần chuyển sang đo bằng Accuracy trên tập Test đã được SMOTE."
      ],
      "key": [
        0
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 1",
      "why": "Khi chạy StandardScaler và SMOTE trước khi chia Train/Test, mean/std của tập Test bị dùng để biến đổi tập Train và các điểm nội suy của SMOTE ở tập Train có thể được tạo từ láng giềng thuộc tập Test (hoặc bản sao gần giống rơi vào cả hai tập), gây Data Leakage nghiêm trọng khiến điểm Test ảo cao (0.96). Cách khắc phục bắt buộc: tách Train/Test (hoặc fold CV) trước tiên, chỉ fit scaler và thực hiện oversampling (SMOTE) trên tập huấn luyện; tập Test phải giữ nguyên phân phối thực tế và chỉ dùng transform từ scaler đã fit trên Train.",
      "level": "advanced"
    },
    {
      "section": "1.2 Bài tập nâng cao · Lựa chọn bài toán Khai phá dữ liệu",
      "q": "Một chuỗi siêu thị muốn xây dựng 3 tính năng phân tích dữ liệu: (A) Phân nhóm khách hàng chưa có nhãn sẵn thành các phân khúc dựa trên hành vi chi tiêu RFM; (B) Dự báo doanh thu chính xác (triệu VND) của từng cửa hàng trong tháng tới; (C) Phát hiện các nhóm sản phẩm thường được mua cùng nhau trong một giỏ hàng để bố trí kệ trưng bày. Bộ 3 bài toán Khai phá dữ liệu tương ứng đúng nhất lần lượt là:",
      "options": [
        "(A) Phân loại (Classification), (B) Gom cụm (Clustering), (C) Hồi quy (Regression)",
        "(A) Gom cụm (Clustering), (B) Hồi quy (Regression), (C) Khai phá luật kết hợp (Association Rule Mining)",
        "(A) Hồi quy (Regression), (B) Phân loại (Classification), (C) Phát hiện ngoại biên (Outlier Detection)",
        "(A) Gom cụm (Clustering), (B) Phân loại (Classification), (C) Khai phá luật kết hợp (Association Rule Mining)"
      ],
      "key": [
        1
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 1",
      "why": "(A) Dữ liệu chưa có nhãn cần tự động nhóm theo độ tương đồng hành vi -> Học không giám sát: Gom cụm (Clustering). (B) Biến mục tiêu là doanh thu (giá trị số liên tục) -> Học có giám sát: Hồi quy (Regression). (C) Tìm mối liên hệ đồng xuất hiện giữa các mặt hàng trong giỏ giao dịch -> Khai phá tập phổ biến & Luật kết hợp (Association Rule Mining).",
      "level": "advanced"
    },
    {
      "section": "1.3 Bài tập nâng cao · Đánh giá tri thức & Thực tiễn KDD",
      "q": "Trong quy trình KDD (Knowledge Discovery in Databases) triển khai thực tế tại doanh nghiệp, những nhận định nào sau đây là ĐÚNG? (Chọn tất cả đáp án đúng)",
      "options": [
        "Giai đoạn làm sạch, tích hợp và tiền xử lý dữ liệu thường chiếm tỷ trọng lớn nhất (khoảng 60%–80%) tổng thời gian và công sức của toàn bộ dự án.",
        "Một mẫu (pattern) có độ tin cậy (Confidence) hoặc độ chính xác (Accuracy) rất cao luôn là tri thức hữu ích (interesting) và có thể triển khai ngay cho kinh doanh.",
        "Độ hữu ích (Interestingness) của tri thức khai phá được không chỉ phụ thuộc vào độ đo thống kê khách quan mà còn cần tính mới (novel), dễ hiểu và có thể hành động (actionable) đối với bài toán nghiệp vụ.",
        "Bước Data Mining trong quy trình KDD là bước đầu tiên, thực hiện trước khi thu thập và làm sạch dữ liệu."
      ],
      "key": [
        0,
        2
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 1",
      "why": "Đáp án 0 đúng: dữ liệu thực tế luôn chứa nhiễu, thiếu giá trị, không nhất quán nên tiền xử lý chiếm 60%–80% nỗ lực. Đáp án 2 đúng: theo định nghĩa KDD, mẫu hữu ích phải hợp lệ, mới mẻ, tiềm năng hữu dụng và dễ hiểu (ví dụ luật 'mua bảo hiểm thai sản -> nữ giới' có Confidence gần 100% nhưng tầm thường, không hữu ích). Đáp án 1 và 3 sai.",
      "level": "advanced"
    },
    {
      "section": "2.1 Kiểu thuộc tính & Thống kê mô tả",
      "q": "Thuộc tính \"Xếp loại học lực\" có các giá trị {Yếu, Trung bình, Khá, Giỏi, Xuất sắc} thuộc kiểu thuộc tính nào?",
      "options": [
        "Nhị phân đối xứng (Symmetric Binary)",
        "Thứ bậc (Ordinal)",
        "Tỉ lệ (Ratio-scaled)",
        "Định danh (Nominal)"
      ],
      "key": [
        1
      ],
      "source": "Chap2-Data.pptx & Chapter 2 - DataPreprocessingFull.pdf",
      "why": "Các giá trị có thứ tự xếp hạng rõ ràng nhưng khoảng cách định lượng giữa các mức liền kề không xác định chính xác → thuộc tính thứ bậc (Ordinal)."
    },
    {
      "section": "2.1 Kiểu thuộc tính & Thống kê mô tả",
      "q": "Điểm khác biệt chính giữa thuộc tính Khoảng (Interval-scaled) và thuộc tính Tỉ lệ (Ratio-scaled) là gì?",
      "options": [
        "Thuộc tính tỉ lệ là thuộc tính rời rạc, còn thuộc tính khoảng là thuộc tính liên tục",
        "Thuộc tính khoảng không thể tính trung bình cộng, còn thuộc tính tỉ lệ thì có thể",
        "Thuộc tính khoảng chỉ nhận giá trị nguyên, còn thuộc tính tỉ lệ nhận giá trị thực",
        "Thuộc tính tỉ lệ có điểm gốc 0 tuyệt đối (true zero-point) nên phép chia tỉ lệ có ý nghĩa, còn thuộc tính khoảng thì không"
      ],
      "key": [
        3
      ],
      "source": "Chap2-Data.pptx",
      "why": "Ví dụ: Nhiệt độ °C là Interval (0°C không có nghĩa là không có nhiệt, 20°C không nóng gấp đôi 10°C); Lương hay chiều cao là Ratio (0 là không có gì, 20 triệu gấp đôi 10 triệu)."
    },
    {
      "section": "2.1 Kiểu thuộc tính & Thống kê mô tả",
      "q": "Cho tập giá trị đã sắp xếp: {4, 7, 9, 10, 12, 15, 18, 22, 30}. Tứ phân vị thứ nhất (Q1), trung vị (Q2), tứ phân vị thứ ba (Q3) và khoảng tứ phân vị (IQR) lần lượt là bao nhiêu?",
      "options": [
        "Q1 = 8, Q2 = 14, Q3 = 20, IQR = 12",
        "Q1 = 8, Q2 = 12, Q3 = 20, IQR = 12",
        "Q1 = 7, Q2 = 12, Q3 = 22, IQR = 15",
        "Q1 = 9, Q2 = 12, Q3 = 18, IQR = 9"
      ],
      "key": [
        1
      ],
      "source": "Chap2-Data.pptx & Note.txt (Day 4)",
      "why": "Số phần tử n = 9 nên trung vị Q2 = 12. Nửa dưới {4, 7, 9, 10} có Q1 = (7+9)/2 = 8. Nửa trên {15, 18, 22, 30} có Q3 = (18+22)/2 = 20. Do đó IQR = Q3 - Q1 = 20 - 8 = 12."
    },
    {
      "section": "2.1 Kiểu thuộc tính & Thống kê mô tả",
      "q": "Khi tập dữ liệu số bị lệch mạnh (skewed) hoặc chứa nhiều giá trị ngoại biên (outliers), độ đo xu hướng trung tâm nào ít bị ảnh hưởng nhất?",
      "options": [
        "Trung bình cộng (Mean)",
        "Trung điểm khoảng (Midrange)",
        "Trung vị (Median)",
        "Phương sai (Variance)"
      ],
      "key": [
        2
      ],
      "source": "Chap2-Data.pptx & Note.txt (Day 4)",
      "why": "Mean và Midrange = (max+min)/2 rất nhạy cảm với giá trị cực đại/cực tiểu (outliers), trong khi Median chỉ phụ thuộc vào vị trí ở giữa sau khi sắp xếp nên rất vững (robust)."
    },
    {
      "section": "2.2 Độ đo tương tự và khoảng cách",
      "q": "Cho hai điểm dữ liệu A = (1, 2) và B = (4, 6). Khoảng cách Euclid (L2) và khoảng cách Manhattan (L1) giữa A và B lần lượt là:",
      "options": [
        "Euclid = 5, Manhattan = 25",
        "Euclid = 4, Manhattan = 7",
        "Euclid = 7, Manhattan = 5",
        "Euclid = 5, Manhattan = 7"
      ],
      "key": [
        3
      ],
      "source": "Chap2-Data.pptx & Chapter 2 - DataPreprocessingFull.pdf",
      "why": "d_Euclid = sqrt((4-1)² + (6-2)²) = sqrt(9 + 16) = 5. d_Manhattan = |4-1| + |6-2| = 3 + 4 = 7."
    },
    {
      "section": "2.2 Độ đo tương tự và khoảng cách",
      "q": "Cho hai vector đặc trưng văn bản x = (3, 4) và y = (4, 3). Độ tương tự Cosine (Cosine Similarity) giữa x và y bằng bao nhiêu?",
      "options": [
        "0.80",
        "1.00",
        "0.50",
        "0.96"
      ],
      "key": [
        3
      ],
      "source": "Chap2-Data.pptx",
      "why": "cos(x, y) = (x·y) / (||x||·||y||) = (3×4 + 4×3) / (sqrt(9+16) × sqrt(16+9)) = 24 / (5 × 5) = 24/25 = 0.96."
    },
    {
      "section": "2.2 Độ đo tương tự và khoảng cách",
      "q": "Xét bảng tần suất đối với hai đối tượng nhị phân bất đối xứng (asymmetric binary): q = 3 (cả hai bằng 1), r = 1 (đối tượng 1 bằng 1, đối tượng 2 bằng 0), s = 2 (đối tượng 1 bằng 0, đối tượng 2 bằng 1), t = 4 (cả hai bằng 0). Hệ số tương tự Jaccard bằng bao nhiêu?",
      "options": [
        "0.30",
        "0.60",
        "0.50",
        "0.70"
      ],
      "key": [
        2
      ],
      "source": "Chap2-Data.pptx",
      "why": "Với thuộc tính nhị phân bất đối xứng, cặp (0, 0) (tức t) bị bỏ qua: Jaccard = q / (q + r + s) = 3 / (3 + 1 + 2) = 3/6 = 0.50."
    },
    {
      "section": "2.3 Làm sạch dữ liệu (Data Cleaning)",
      "q": "Theo bài giảng CO3029, bốn tiêu chí cốt lõi để đánh giá chất lượng dữ liệu bao gồm những tiêu chí nào? (Chọn nhiều đáp án đúng)",
      "options": [
        "Tính nhất quán (Consistency)",
        "Tính chính xác (Accuracy) và Tính đầy đủ (Completeness)",
        "Tính hiện hành / kịp thời (Timeliness)",
        "Tính nén tối đa (Maximum Compression)"
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Note.txt (Day 5) & Chap2-Data.pptx",
      "why": "4 tiêu chí chất lượng dữ liệu được nhấn mạnh trên lớp (Note.txt Day 5) là: Chính xác (Accuracy), Đầy đủ (Completeness), Nhất quán (Consistency) và Hiện hành (Timeliness)."
    },
    {
      "section": "2.3 Làm sạch dữ liệu (Data Cleaning)",
      "q": "Để làm mượt dữ liệu nhiễu (noise) bằng phương pháp chia giỏ (binning), cho một giỏ đã sắp xếp gồm các giá trị {4, 8, 15}. Kết quả sau khi làm mượt theo biên giỏ (smoothing by bin boundaries) là gì?",
      "options": [
        "{4, 15, 15}",
        "{4, 4, 15}",
        "{9, 9, 9}",
        "{4, 8, 8}"
      ],
      "key": [
        1
      ],
      "source": "Chapter 2 - DataPreprocessingFull.pdf & Chap2-Data.pptx",
      "why": "Biên giỏ là min = 4 và max = 15. Với giá trị 8: |8 - 4| = 4 < |15 - 8| = 7, nên 8 gần biên 4 hơn và được thay bằng 4 → {4, 4, 15}."
    },
    {
      "section": "2.3 Làm sạch dữ liệu (Data Cleaning)",
      "q": "Những phương pháp nào sau đây thường được sử dụng để xử lý giá trị bị thiếu (missing values) trong giai đoạn làm sạch dữ liệu? (Chọn nhiều đáp án đúng)",
      "options": [
        "Dự đoán giá trị thiếu bằng hồi quy, cây quyết định hoặc mô hình Bayes",
        "Điền bằng giá trị trung bình / trung vị của thuộc tính (hoặc trung bình theo cùng lớp)",
        "Loại bỏ bản ghi (ignore the tuple), thường chỉ hiệu quả khi nhãn lớp bị thiếu hoặc tỉ lệ thiếu nhỏ",
        "Chuyển toàn bộ tập dữ liệu sang chuẩn hóa Z-score trước khi điền giá trị thiếu"
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Chapter 2 - DataPreprocessingFull.pdf",
      "why": "Ba cách đầu là các kỹ thuật chuẩn xử lý missing values. Không thể tính chuẩn hóa Z-score trực tiếp trên giá trị rỗng (NaN) để thay thế giá trị thiếu."
    },
    {
      "section": "2.4 Tích hợp & Biến đổi dữ liệu",
      "q": "Trong bước tích hợp dữ liệu (Data Integration), để kiểm tra sự tương quan (và phát hiện dư thừa) giữa hai thuộc tính định danh (nominal), kiểm định thống kê nào thường được sử dụng?",
      "options": [
        "Kiểm định Chi bình phương (Chi-square test, χ²)",
        "Hệ số tương quan Pearson (Pearson's correlation coefficient)",
        "Khoảng cách Euclid",
        "Chuẩn hóa Min-Max"
      ],
      "key": [
        0
      ],
      "source": "Chap2-Data.pptx & Chapter 2 - DataPreprocessingFull.pdf",
      "why": "Kiểm định Chi-square (χ²) dùng cho hai thuộc tính định danh (nominal/categorical), còn hệ số tương quan Pearson và hiệp phương sai (Covariance) dùng cho thuộc tính số (numeric)."
    },
    {
      "section": "2.4 Tích hợp & Biến đổi dữ liệu",
      "q": "Áp dụng chuẩn hóa Min-Max để ánh xạ giá trị v = 35 của một thuộc tính có min = 10, max = 60 về đoạn [0, 1]. Giá trị sau chuẩn hóa là bao nhiêu?",
      "options": [
        "0.35",
        "0.70",
        "0.50",
        "0.58"
      ],
      "key": [
        2
      ],
      "source": "Chapter 2 - DataPreprocessingFull.pdf & DM_HK242",
      "why": "v' = (v - min) / (max - min) × (new_max - new_min) + new_min = (35 - 10) / (60 - 10) × (1 - 0) + 0 = 25 / 50 = 0.50."
    },
    {
      "section": "2.4 Tích hợp & Biến đổi dữ liệu",
      "q": "Một thuộc tính có giá trị trung bình μ = 50 và độ lệch chuẩn σ = 12. Áp dụng chuẩn hóa Z-score, giá trị v = 74 sẽ được biến đổi thành bao nhiêu?",
      "options": [
        "2.0",
        "0.48",
        "2.4",
        "1.5"
      ],
      "key": [
        0
      ],
      "source": "Chapter 2 - DataPreprocessingFull.pdf & Chap2-Data.pptx",
      "why": "Theo công thức Z-score: v' = (v - μ) / σ = (74 - 50) / 12 = 24 / 12 = 2.0."
    },
    {
      "section": "2.5 Thu giảm chiều, Rời rạc hóa & Cây phân cấp ý niệm",
      "q": "Phát biểu nào sau đây đúng về phương pháp Phân tích thành phần chính (PCA - Principal Component Analysis)?",
      "options": [
        "PCA chiếu dữ liệu lên các trục trực giao mới theo hướng tối đa hóa phương sai của dữ liệu nhằm giảm số chiều",
        "PCA chọn ra một tập con các thuộc tính gốc mà không biến đổi giá trị của chúng",
        "PCA là kỹ thuật học có giám sát bắt buộc phải sử dụng nhãn lớp khi tìm trục chiếu",
        "PCA chỉ dùng để rời rạc hóa thuộc tính phân loại"
      ],
      "key": [
        0
      ],
      "source": "Chap2-Data.pptx & Chapter 2 - DataPreprocessingFull.pdf",
      "why": "PCA tìm k vector trực giao (các thành phần chính) giữ lại phương sai lớn nhất của dữ liệu, là phương pháp trích xuất đặc trưng (feature extraction) không giám sát."
    },
    {
      "section": "2.5 Thu giảm chiều, Rời rạc hóa & Cây phân cấp ý niệm",
      "q": "So sánh giữa kỹ thuật Trích chọn thuộc tính (Feature Selection) và Tổng hợp dữ liệu (Data Aggregation) trong thu giảm dữ liệu, nhận định nào sau đây đúng? (Chọn nhiều đáp án đúng)",
      "options": [
        "Lấy mẫu phân tầng (Stratified Sampling) loại bỏ hoàn toàn các lớp thiểu số trong dữ liệu mất cân bằng",
        "Rời rạc hóa (Discretization) chuyển đổi thuộc tính liên tục thành các khoảng/nhãn rời rạc để hỗ trợ cây phân cấp ý niệm",
        "Feature Selection giảm số lượng thuộc tính bằng cách loại bỏ các thuộc tính dư thừa hoặc không liên quan",
        "Data Aggregation giảm kích thước dữ liệu bằng cách gom nhóm và tính toán tổng hợp (như tổng, trung bình) ở mức độ chi tiết thấp hơn"
      ],
      "key": [
        1,
        2,
        3
      ],
      "source": "Chapter 2 - DataPreprocessingFull.pdf & DM_HK242",
      "why": "Feature Selection giảm chiều, Data Aggregation gom mức tổng hợp, Discretization chia khoảng thuộc tính liên tục. Ngược lại, Stratified Sampling bảo toàn tỉ lệ các lớp kể cả lớp thiểu số."
    },
    {
      "section": "2.1 Bài tập nâng cao · Chuẩn hóa Min-Max & Z-Score",
      "q": "Cho tập dữ liệu thu nhập (đơn vị: triệu VND) của 5 khách hàng: X = [10, 20, 30, 40, 50]. Giá trị của x = 40 sau khi chuẩn hóa Min-Max về đoạn [0, 1] và sau khi chuẩn hóa Z-score (sử dụng độ lệch chuẩn tổng thể σ) lần lượt là bao nhiêu?",
      "options": [
        "Min-Max = 0.75; Z-score ≈ 0.707",
        "Min-Max = 0.80; Z-score ≈ 0.707",
        "Min-Max = 0.75; Z-score = 1.000",
        "Min-Max = 0.70; Z-score ≈ 0.632"
      ],
      "key": [
        0
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 2",
      "why": "1) Min-Max về [0, 1]: x' = (x - min) / (max - min) = (40 - 10) / (50 - 10) = 30 / 40 = 0.75.\n2) Z-score với độ lệch chuẩn tổng thể σ: Trung bình μ = (10+20+30+40+50)/5 = 30. Phương sai σ² = [(10-30)² + (20-30)² + (30-30)² + (40-30)² + (50-30)²] / 5 = (400 + 100 + 0 + 100 + 400) / 5 = 1000 / 5 = 200. Do đó σ = √200 ≈ 14.1421. Suy ra z = (40 - 30) / 14.1421 ≈ 0.7071.",
      "level": "advanced"
    },
    {
      "section": "2.2 Bài tập nâng cao · Độ đo Cosine & Jaccard",
      "q": "Cho hai vector nhị phân bất đối xứng (asymmetric binary) biểu diễn 5 mặt hàng trong giỏ của hai khách hàng: A = [1, 0, 1, 1, 0] và B = [1, 1, 1, 0, 0]. Giá trị độ tương tự Cosine cos(A, B) và hệ số Jaccard J(A, B) giữa A và B lần lượt là:",
      "options": [
        "cos(A, B) = 0.500; J(A, B) ≈ 0.667",
        "cos(A, B) ≈ 0.667; J(A, B) = 0.600",
        "cos(A, B) ≈ 0.667; J(A, B) = 0.500",
        "cos(A, B) = 0.750; J(A, B) = 0.500"
      ],
      "key": [
        2
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 2",
      "why": "1) Độ tương tự Cosine: A·B = 1*1 + 0*1 + 1*1 + 1*0 + 0*0 = 2. ||A|| = √(1²+1²+1²) = √3, ||B|| = √(1²+1²+1²) = √3. Suy ra cos(A, B) = 2 / (√3 * √3) = 2/3 ≈ 0.667.\n2) Hệ số Jaccard (bỏ qua cặp 0-0 đối với nhị phân bất đối xứng): f11 = 2 (vị trí 1 và 3), f10 = 1 (vị trí 4), f01 = 1 (vị trí 2), f00 = 1 (vị trí 5). J(A, B) = f11 / (f11 + f10 + f01) = 2 / (2 + 1 + 1) = 2/4 = 0.500.",
      "level": "advanced"
    },
    {
      "section": "2.3 Bài tập nâng cao · Ngưỡng ngoại biên IQR (Tukey's Fences)",
      "q": "Phân tích thời gian phản hồi API (ms) của một hệ thống thu được tứ phân vị thứ nhất Q1 = 18 và tứ phân vị thứ ba Q3 = 28. Áp dụng quy tắc 1.5 × IQR (Boxplot / Tukey's fences), khoảng giá trị bình thường [Lower Fence, Upper Fence] là bao nhiêu và quan sát x = 55 có bị xem là ngoại biên không?",
      "options": [
        "[8, 38]; x = 55 là ngoại biên",
        "[3, 43]; x = 55 là ngoại biên",
        "[3, 43]; x = 55 không phải là ngoại biên",
        "[-2, 48]; x = 55 là ngoại biên"
      ],
      "key": [
        1
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 2",
      "why": "Khoảng tứ phân vị: IQR = Q3 - Q1 = 28 - 18 = 10.\nNgưỡng dưới (Lower Fence) = Q1 - 1.5 × IQR = 18 - 1.5 × 10 = 18 - 15 = 3.\nNgưỡng trên (Upper Fence) = Q3 + 1.5 × IQR = 28 + 1.5 × 10 = 28 + 15 = 43.\nVì 55 > 43 nên quan sát x = 55 nằm ngoài khoảng [3, 43] và được xác định là ngoại biên (outlier).",
      "level": "advanced"
    },
    {
      "section": "2.4 Bài tập nâng cao · Giảm chiều PCA & Kiểm định Chi-square",
      "q": "Khi áp dụng PCA trên ma trận hiệp phương sai của 4 đặc trưng số, ta thu được các trị riêng (eigenvalues) sắp giảm dần: λ = [5.0, 3.0, 1.5, 0.5]. Ngoài ra, ta dùng kiểm định Chi-square (χ²) trên bảng chéo 2 × 2 để đánh giá tính độc lập giữa hai biến phân loại. Những khẳng định nào sau đây là ĐÚNG? (Chọn tất cả đáp án đúng)",
      "options": [
        "Nếu giữ lại 2 thành phần chính đầu tiên (PC1, PC2), tỷ lệ phương sai dữ liệu được bảo toàn là 80%.",
        "Nếu giữ lại 3 thành phần chính đầu tiên, tỷ lệ phương sai dữ liệu được bảo toàn là 90%.",
        "Trước khi chạy PCA trên các đặc trưng có đơn vị đo chênh lệch lớn (ví dụ: tuổi và thu nhập tính bằng VND), cần chuẩn hóa dữ liệu (như Z-score) để tránh đặc trưng có phương sai tuyệt đối lớn chi phối hoàn toàn PC1.",
        "Bậc tự do (degrees of freedom) của kiểm định Chi-square cho bảng chéo 2 × 2 là df = 2."
      ],
      "key": [
        0,
        2
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 2",
      "why": "Tổng phương sai = 5.0 + 3.0 + 1.5 + 0.5 = 10.0.\n- Đáp án 0 đúng: 2 thành phần đầu giữ lại (5.0 + 3.0) / 10.0 = 8.0 / 10.0 = 80%.\n- Đáp án 1 sai: 3 thành phần đầu giữ lại (5.0 + 3.0 + 1.5) / 10.0 = 95%, không phải 90%.\n- Đáp án 2 đúng: PCA nhạy cảm với thang đo (scale), nên phải chuẩn hóa khi đơn vị đo khác nhau.\n- Đáp án 3 sai: Bậc tự do của bảng r × c là df = (r - 1)(c - 1) = (2 - 1)(2 - 1) = 1.",
      "level": "advanced"
    },
    {
      "section": "3.1 Đặc trưng Kho dữ liệu & OLTP vs OLAP",
      "q": "Theo định nghĩa kinh điển của W. H. Inmon, một Kho dữ liệu (Data Warehouse) có 4 đặc trưng cơ bản nào?",
      "options": [
        "Hướng ứng dụng (Application-oriented), Độc lập (Independent), Ngẫu nhiên (Random), Đọc-ghi liên tục (Read-Write)",
        "Hướng giao dịch (Transaction-oriented), Phân tán (Distributed), Thời gian thực (Real-time), Khả biến (Volatile)",
        "Hướng đối tượng (Object-oriented), Chuẩn hóa 3NF (Normalized), Cục bộ (Local), Tạm thời (Temporary)",
        "Hướng chủ đề (Subject-oriented), Tích hợp (Integrated), Biến thiên theo thời gian (Time-variant), Bất biến/Không bay hơi (Nonvolatile)"
      ],
      "key": [
        3
      ],
      "source": "Chap3-Data Warehousing and OLAP.pptx",
      "why": "Định nghĩa chuẩn của Inmon: A data warehouse is a subject-oriented, integrated, time-variant, and nonvolatile collection of data in support of management's decision-making process."
    },
    {
      "section": "3.1 Đặc trưng Kho dữ liệu & OLTP vs OLAP",
      "q": "Đặc trưng \"Không bay hơi / Bất biến\" (Nonvolatile) của Kho dữ liệu có nghĩa là gì?",
      "options": [
        "Dữ liệu trong kho dữ liệu được lưu hoàn toàn trên RAM để tăng tốc độ",
        "Dữ liệu cũ hơn 30 ngày sẽ tự động bị xóa khỏi kho dữ liệu",
        "Kho dữ liệu lưu trữ tách biệt về mặt vật lý với cơ sở dữ liệu tác nghiệp và chủ yếu chỉ hỗ trợ hai thao tác nạp dữ liệu ban đầu và truy xuất (đọc), không cập nhật giao dịch từng dòng",
        "Kho dữ liệu không bao giờ được nạp thêm dữ liệu mới theo định kỳ"
      ],
      "key": [
        2
      ],
      "source": "Chap3-Data Warehousing and OLAP.pptx",
      "why": "Nonvolatile nghĩa là dữ liệu khi đã đưa vào kho dữ liệu sẽ không bị sửa đổi/xóa theo từng giao dịch như OLTP, mà chỉ có thao tác initial loading và read/access."
    },
    {
      "section": "3.1 Đặc trưng Kho dữ liệu & OLTP vs OLAP",
      "q": "Những điểm khác biệt nào sau đây giữa hệ thống OLTP và OLAP là ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "OLAP bắt buộc phải chuẩn hóa ở dạng chuẩn BCNF để tối ưu tốc độ ghi",
        "OLTP tối ưu cho truy vấn đọc-ghi ngắn trên vài bản ghi; OLAP tối ưu cho truy vấn đọc phức tạp trên hàng triệu bản ghi",
        "OLTP lưu trữ dữ liệu hiện hành, chi tiết; OLAP lưu trữ dữ liệu lịch sử, tổng hợp đa chiều",
        "OLTP phục vụ nhân viên tác nghiệp hàng ngày; OLAP phục vụ nhà quản lý, chuyên gia phân tích ra quyết định"
      ],
      "key": [
        1,
        2,
        3
      ],
      "source": "Chap3-Data Warehousing and OLAP.pptx",
      "why": "OLAP thường phi chuẩn hóa (denormalized) theo lược đồ hình sao để tối ưu truy vấn phân tích phức tạp, không tối ưu cho ghi như OLTP."
    },
    {
      "section": "3.2 Mô hình hóa đa chiều (Star, Snowflake, Fact Constellation)",
      "q": "Trong mô hình hóa kho dữ liệu đa chiều, Lược đồ hình sao (Star Schema) có cấu trúc như thế nào?",
      "options": [
        "Nhiều bảng sự kiện dùng chung một bảng chiều duy nhất",
        "Không sử dụng bảng sự kiện mà chỉ lưu trữ dưới dạng danh sách giao dịch",
        "Các bảng chiều được chuẩn hóa phân tách thành nhiều bảng con lồng nhau nhiều cấp",
        "Một bảng sự kiện (Fact table) lớn ở trung tâm nối trực tiếp với các bảng chiều (Dimension tables), mỗi chiều chỉ gồm một bảng duy nhất (chưa chuẩn hóa)"
      ],
      "key": [
        3
      ],
      "source": "Chap3-Data Warehousing and OLAP.pptx",
      "why": "Star Schema gồm 1 bảng Fact ở giữa chứa khóa ngoại và các độ đo (measures), liên kết trực tiếp với tập các bảng Dimension dạng phẳng (1 bảng/chiều)."
    },
    {
      "section": "3.2 Mô hình hóa đa chiều (Star, Snowflake, Fact Constellation)",
      "q": "So với Lược đồ hình sao (Star Schema), Lược đồ bông tuyết (Snowflake Schema) có đặc điểm nào sau đây?",
      "options": [
        "Không có bảng sự kiện ở trung tâm",
        "Các bảng chiều được chuẩn hóa (normalized) thành nhiều bảng con để giảm dư thừa dữ liệu, nhưng làm tăng số phép kết nối (join) khi truy vấn",
        "Luôn có tốc độ truy vấn nhanh hơn Star Schema trong mọi trường hợp",
        "Chỉ chứa tối đa 3 chiều dữ liệu"
      ],
      "key": [
        1
      ],
      "source": "Chap3-Data Warehousing and OLAP.pptx",
      "why": "Snowflake Schema chuẩn hóa một số bảng chiều để tiết kiệm lưu trữ và dễ bảo trì, đánh đổi bằng việc cần nhiều phép JOIN hơn nên hiệu năng truy vấn thường chậm hơn Star Schema."
    },
    {
      "section": "3.2 Mô hình hóa đa chiều (Star, Snowflake, Fact Constellation)",
      "q": "Lược đồ Chòm sao sự kiện (Fact Constellation / Galaxy Schema) được sử dụng khi nào?",
      "options": [
        "Khi tất cả dữ liệu đều là văn bản phi cấu trúc",
        "Khi ứng dụng phức tạp cần nhiều bảng sự kiện chia sẻ chung một số bảng chiều (conformed dimensions)",
        "Khi muốn chuyển đổi kho dữ liệu thành cơ sở dữ liệu đồ thị",
        "Khi chỉ có một bảng sự kiện duy nhất không có khóa ngoại"
      ],
      "key": [
        1
      ],
      "source": "Chap3-Data Warehousing and OLAP.pptx",
      "why": "Fact Constellation (Galaxy Schema) gồm nhiều bảng Fact (ví dụ: Sales và Shipping) cùng dùng chung các bảng Dimension (như Time, Item, Location)."
    },
    {
      "section": "3.2 Mô hình hóa đa chiều (Star, Snowflake, Fact Constellation)",
      "q": "Trong khối dữ liệu (Data Cube), độ đo (measure) nào sau đây thuộc loại Toàn thể (Holistic) — tức là không thể tính từ các kết quả con với bộ nhớ phụ cố định?",
      "options": [
        "COUNT (Đếm)",
        "MEDIAN (Trung vị)",
        "SUM (Tổng)",
        "AVG (Trung bình cộng)"
      ],
      "key": [
        1
      ],
      "source": "Chap3-Data Warehousing and OLAP.pptx",
      "why": "SUM, COUNT, MIN, MAX là Distributive; AVG = SUM/COUNT là Algebraic; MEDIAN, MODE, RANK là Holistic vì không tồn tại hàm đại số với số đối số hữu hạn tính từ các tập con."
    },
    {
      "section": "3.2 Mô hình hóa đa chiều (Star, Snowflake, Fact Constellation)",
      "q": "Trong phân loại độ đo của khối dữ liệu, AVG (Trung bình cộng) thuộc loại độ đo nào và vì sao?",
      "options": [
        "Đại số (Algebraic), vì có thể tính bằng hàm đại số của các độ đo phân phối (SUM / COUNT)",
        "Phân phối (Distributive), vì trung bình của các trung bình luôn bằng trung bình toàn cục",
        "Toàn thể (Holistic), vì không thể tính từ các phân vùng dữ liệu con",
        "Định danh (Nominal), vì kết quả không phải giá trị số"
      ],
      "key": [
        0
      ],
      "source": "Chap3-Data Warehousing and OLAP.pptx",
      "why": "AVG = SUM / COUNT, trong đó SUM và COUNT là 2 độ đo phân phối (m = 2 hữu hạn), do đó AVG là độ đo đại số (Algebraic)."
    },
    {
      "section": "3.3 Các phép toán OLAP & Kiến trúc máy chủ",
      "q": "Một nhà phân tích đang xem doanh thu theo từng Thành phố (City) và muốn tổng hợp lên mức Quốc gia (Country) bằng cách leo lên cây phân cấp khái niệm của chiều Địa điểm. Phép toán OLAP này là gì?",
      "options": [
        "Pivot",
        "Slice",
        "Roll-up",
        "Drill-down"
      ],
      "key": [
        2
      ],
      "source": "Chap3-Data Warehousing and OLAP.pptx",
      "why": "Roll-up (drill-up) tổng hợp dữ liệu bằng cách đi lên cây phân cấp khái niệm (City → Country) hoặc bỏ bớt chiều. Ngược lại là Drill-down."
    },
    {
      "section": "3.3 Các phép toán OLAP & Kiến trúc máy chủ",
      "q": "Sự khác biệt giữa phép toán Slice (Cắt lát) và Dice (Cắt khối con) trong OLAP là gì?",
      "options": [
        "Slice chọn điều kiện trên một chiều duy nhất (tạo khối con giảm 1 chiều), còn Dice chọn điều kiện trên hai hay nhiều chiều",
        "Slice chỉ áp dụng cho chiều Thời gian, còn Dice chỉ áp dụng cho chiều Địa điểm",
        "Slice dùng để đi xuống mức chi tiết hơn, còn Dice dùng để tổng hợp lên mức cao hơn",
        "Slice làm tăng số chiều của khối dữ liệu, còn Dice xoay trục hiển thị"
      ],
      "key": [
        0
      ],
      "source": "Chap3-Data Warehousing and OLAP.pptx",
      "why": "Slice cố định giá trị trên 1 chiều (ví dụ: time = 'Q1'); Dice lọc khoảng/tập giá trị trên ≥ 2 chiều để tạo ra một subcube."
    },
    {
      "section": "3.3 Các phép toán OLAP & Kiến trúc máy chủ",
      "q": "Một khối dữ liệu (Data Cube) có 4 chiều và mỗi chiều không có cây phân cấp (chỉ có 2 mức: chi tiết và ALL). Tổng số khối lập phương con (cuboids) trong dàn khối (lattice of cuboids) là bao nhiêu?",
      "options": [
        "16",
        "32",
        "4",
        "8"
      ],
      "key": [
        0
      ],
      "source": "Chap3-Data Warehousing and OLAP.pptx",
      "why": "Công thức tổng số cuboid khi n chiều đều có L_i = 1 mức (ngoài ALL) là ∏(L_i + 1) = 2^n. Với n = 4, tổng số cuboid = 2^4 = 16 (từ 0-D apex cuboid đến 4-D base cuboid)."
    },
    {
      "section": "3.3 Các phép toán OLAP & Kiến trúc máy chủ",
      "q": "Trong các kiến trúc máy chủ OLAP (ROLAP, MOLAP, HOLAP), những phát biểu nào sau đây là ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "HOLAP kết hợp ưu điểm của cả hai: lưu dữ liệu chi tiết trong RDBMS và dữ liệu tổng hợp trong mảng đa chiều",
        "MOLAP lưu trực tiếp dưới dạng mảng đa chiều nên tốc độ lập chỉ mục và truy vấn rất nhanh nhưng gặp khó khăn khi dữ liệu thưa",
        "MOLAP hoàn toàn không hỗ trợ các phép toán Roll-up và Drill-down",
        "ROLAP lưu dữ liệu trong hệ quản trị CSDL quan hệ, có khả năng mở rộng (scalability) cao hơn MOLAP"
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "Chap3-Data Warehousing and OLAP.pptx",
      "why": "ROLAP mạnh về khả năng mở rộng trên RDBMS; MOLAP nhanh nhờ lưu mảng đa chiều; HOLAP kết hợp cả hai. Tất cả đều hỗ trợ đầy đủ phép toán OLAP."
    },
    {
      "section": "3.1 Bài tập nâng cao · Tính số Cuboid trong Data Cube",
      "q": "Một Data Cube phân tích bán hàng gồm 3 chiều (dimensions) có phân cấp khái niệm (concept hierarchies) như sau: Time có 3 mức (day < month < year), Location có 2 mức (city < country), và Product có 2 mức (item < category). Tổng số lượng cuboid khác nhau (bao gồm cả base cuboid và apex cuboid 'all') trong mạng tinh thể (lattice) của Data Cube này là bao nhiêu?",
      "options": [
        "12",
        "24",
        "36",
        "48"
      ],
      "key": [
        2
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 3",
      "why": "Công thức tính tổng số cuboid của một Data Cube n chiều có phân cấp là T = ∏(L_i + 1) với L_i là số mức trong phân cấp của chiều thứ i (cộng 1 cho mức tổng hợp 'all').\nÁp dụng: T = (3 + 1) × (2 + 1) × (2 + 1) = 4 × 3 × 3 = 36 cuboid.",
      "level": "advanced"
    },
    {
      "section": "3.2 Bài tập nâng cao · Chuỗi phép toán OLAP trên khối dữ liệu",
      "q": "Xét khối dữ liệu doanh thu 3 chiều (Time, Location, Product). Một chuyên viên phân tích thực hiện liên tiếp 3 thao tác: (1) Cố định chiều Time = 'Q4-2025' để thu được lát cắt 2 chiều (Location, Product); (2) Tổng hợp số liệu doanh thu từ mức chi tiết 'city' lên mức cao hơn 'region'; (3) Xoay bảng kết quả để hoán đổi chiều Location từ hàng sang cột nhằm dễ trình bày báo cáo. Chuỗi phép toán OLAP tương ứng lần lượt là:",
      "options": [
        "Dice → Drill-down → Pivot",
        "Slice → Roll-up → Pivot",
        "Slice → Drill-down → Roll-up",
        "Dice → Roll-up → Slice"
      ],
      "key": [
        1
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 3",
      "why": "(1) Chọn một giá trị cố định trên đúng 1 chiều (Time = 'Q4-2025') giúp giảm số chiều từ 3 xuống 2 là phép Slice (khác với Dice chọn khoảng/tập giá trị trên ≥ 2 chiều).\n(2) Đi từ mức chi tiết 'city' lên mức tổng hợp 'region' theo phân cấp khái niệm là phép Roll-up.\n(3) Xoay các trục hiển thị (đổi hàng thành cột) là phép Pivot (Rotate).",
      "level": "advanced"
    },
    {
      "section": "3.3 Bài tập nâng cao · Thiết kế Star Schema vs Snowflake Schema",
      "q": "Khi thiết kế Data Warehouse chứa bảng Fact 'Sales' có 5 tỷ bản ghi phục vụ truy vấn OLAP thời gian thực, kiến trúc sư chọn Star Schema (các bảng Dimension ở dạng phi chuẩn hóa) thay vì chuẩn hóa các bảng Dimension theo Snowflake Schema. Đánh đổi (trade-off) kỹ thuật chính xác nhất của quyết định này là gì?",
      "options": [
        "Star Schema giảm số phép JOIN khi truy vấn nên tốc độ đọc OLAP nhanh hơn và câu SQL đơn giản hơn, đánh đổi bằng việc dư thừa dữ liệu ở bảng Dimension và tốn thêm dung lượng lưu trữ.",
        "Star Schema tiết kiệm dung lượng lưu trữ tối đa nhờ loại bỏ hoàn toàn dư thừa dữ liệu, nhưng làm tăng mạnh số phép JOIN khi truy vấn.",
        "Star Schema không hỗ trợ lưu trữ khóa ngoại (foreign key) từ bảng Fact sang bảng Dimension, nên chỉ dùng cho dữ liệu phi cấu trúc.",
        "Star Schema giúp tối ưu tốc độ cập nhật giao dịch INSERT/UPDATE đồng thời cao (OLTP) tốt hơn Snowflake Schema."
      ],
      "key": [
        0
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 3",
      "why": "Trong Star Schema, mỗi chiều chỉ nằm trong 1 bảng Dimension phi chuẩn hóa (denormalized), giúp truy vấn chỉ cần 1 bước JOIN từ Fact đến mỗi Dimension -> hiệu năng đọc OLAP cao. Ngược lại, Snowflake Schema chuẩn hóa bảng Dimension thành nhiều bảng con (giảm dư thừa, dễ bảo trì tính nhất quán) nhưng làm tăng số phép JOIN gây chậm truy vấn tổng hợp.",
      "level": "advanced"
    },
    {
      "section": "3.4 Bài tập nâng cao · Đặc trưng Data Warehouse & OLTP vs OLAP",
      "q": "So sánh hệ thống xử lý giao dịch trực tuyến (OLTP) và Kho dữ liệu / Xử lý phân tích trực tuyến (Data Warehouse / OLAP), những phát biểu nào sau đây là ĐÚNG? (Chọn tất cả đáp án đúng)",
      "options": [
        "Data Warehouse mang 4 đặc trưng cốt lõi theo định nghĩa của Inmon: Hướng chủ đề (Subject-oriented), Tích hợp (Integrated), Biến thiên theo thời gian (Time-variant) và Không khả biến (Non-volatile).",
        "Hệ thống OLTP thường lưu trữ dữ liệu lịch sử 5–10 năm ở dạng tổng hợp để phục vụ truy vấn phân tích phức tạp quét hàng triệu dòng.",
        "Hệ thống OLAP tối ưu cho các truy vấn đọc (read-mostly) phức tạp, quét lượng lớn dữ liệu lịch sử để tính tổng hợp (SUM, AVG, COUNT), trong khi OLTP tối ưu cho hàng nghìn giao dịch ngắn (INSERT/UPDATE/DELETE) đồng thời.",
        "Trong Data Warehouse, dữ liệu thường xuyên bị ghi đè trực tiếp (in-place update) theo từng giây ngay khi khách hàng sửa thông tin đơn hàng."
      ],
      "key": [
        0,
        2
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 3",
      "why": "Đáp án 0 đúng: 4 tính chất kinh điển của Data Warehouse là Subject-oriented, Integrated, Time-variant, Non-volatile. Đáp án 2 đúng: đặc thù workload của OLAP là read-heavy/aggregation, còn OLTP là write-heavy/short transactions. Đáp án 1 mô tả ngược (đó là OLAP) và đáp án 3 trái với tính Non-volatile của Data Warehouse.",
      "level": "advanced"
    },
    {
      "section": "4.1 Khái niệm cơ bản: Support, Confidence, Closed & Maximal",
      "q": "Trong một cơ sở dữ liệu giao dịch gồm 100 giao dịch, mục A xuất hiện trong 40 giao dịch, mục B xuất hiện trong 50 giao dịch, và cả A lẫn B cùng xuất hiện trong 30 giao dịch. Độ hỗ trợ (Support) và Độ tin cậy (Confidence) của luật kết hợp A ⇒ B lần lượt là:",
      "options": [
        "Support = 0.40, Confidence = 0.75",
        "Support = 0.75, Confidence = 0.30",
        "Support = 0.30, Confidence = 0.75",
        "Support = 0.30, Confidence = 0.60"
      ],
      "key": [
        2
      ],
      "source": "Chapter 6 - AssosicationRule.pdf & Chap4-PatternMiningBasic.pptx",
      "why": "Support(A ⇒ B) = P(A ∪ B) = 30 / 100 = 0.30. Confidence(A ⇒ B) = P(B|A) = sup(A ∪ B) / sup(A) = 30 / 40 = 0.75."
    },
    {
      "section": "4.1 Khái niệm cơ bản: Support, Confidence, Closed & Maximal",
      "q": "Một tập mục phổ biến X được gọi là Tập phổ biến đóng (Closed Frequent Itemset) khi nào?",
      "options": [
        "Độ hỗ trợ của X bằng đúng 100%",
        "X chỉ chứa đúng một mục duy nhất",
        "Không tồn tại tập cha thực sự Y nào của X là tập phổ biến",
        "Không tồn tại tập cha thực sự (proper superset) Y của X có cùng độ hỗ trợ với X"
      ],
      "key": [
        3
      ],
      "source": "Chap4-PatternMiningBasic.pptx",
      "why": "Closed frequent itemset: X phổ biến và không có proper superset Y nào có support(Y) = support(X). Còn điều kiện không tồn tại tập cha thực sự nào phổ biến là định nghĩa của Maximal frequent itemset."
    },
    {
      "section": "4.1 Khái niệm cơ bản: Support, Confidence, Closed & Maximal",
      "q": "Phát biểu nào sau đây ĐÚNG về mối quan hệ giữa tập phổ biến đóng (Closed) và tập phổ biến cực đại (Maximal)?",
      "options": [
        "Số lượng tập cực đại luôn lớn hơn hoặc bằng số lượng tập đóng",
        "Tập phổ biến cực đại lưu giữ đầy đủ thông tin độ hỗ trợ (lossless) của mọi tập con phổ biến, còn tập đóng thì không",
        "Mọi tập phổ biến cực đại đều là tập phổ biến đóng, nhưng điều ngược lại không nhất thiết đúng",
        "Mọi tập phổ biến đóng đều là tập phổ biến cực đại"
      ],
      "key": [
        2
      ],
      "source": "Chap4-PatternMiningBasic.pptx",
      "why": "Maximal ⊆ Closed ⊆ All Frequent. Tập Closed là biểu diễn nén không mất mát (lossless) vì giữ nguyên thông tin support của các tập con; tập Maximal mất thông tin support cụ thể của tập con."
    },
    {
      "section": "4.2 Thuật toán Apriori",
      "q": "Tính chất cốt lõi của thuật toán Apriori (tính chất phản đơn điệu / downward closure / anti-monotone) phát biểu điều gì?",
      "options": [
        "Nếu một tập mục không phổ biến thì ít nhất một tập cha của nó vẫn có thể phổ biến",
        "Mọi tập cha của một tập phổ biến đều là tập phổ biến",
        "Mọi tập con không rỗng của một tập mục phổ biến đều phải là tập mục phổ biến",
        "Độ tin cậy của luật luôn giảm khi thêm mục vào vế trái"
      ],
      "key": [
        2
      ],
      "source": "Chapter 6 - AssosicationRule.pdf & Chap4-PatternMiningBasic.pptx",
      "why": "Theo tính chất Apriori: mọi tập con khác rỗng của tập phổ biến đều phổ biến; tương đương, nếu một tập không phổ biến thì mọi tập cha của nó đều không phổ biến và có thể cắt tỉa ngay."
    },
    {
      "section": "4.2 Thuật toán Apriori",
      "q": "Giả sử tập phổ biến độ dài 2 là L2 = {{A, B}, {A, C}, {A, D}, {B, C}, {C, D}}. Sau bước kết nối (join) và bước cắt tỉa (prune) của thuật toán Apriori, tập ứng viên C3 gồm những tập mục nào?",
      "options": [
        "{{A, B, C}, {A, C, D}}",
        "{{A, B, C}}",
        "{{A, B, C}, {A, B, D}, {A, C, D}, {B, C, D}}",
        "{{A, B, D}, {B, C, D}}"
      ],
      "key": [
        0
      ],
      "source": "Chap4-PatternMiningBasic.pptx",
      "why": "Các ứng viên sinh từ bước join: {A,B,C} (tập con AB, AC, BC đều ∈ L2 → giữ), {A,B,D} (tập con BD ∉ L2 → tỉa), {A,C,D} (tập con AC, AD, CD đều ∈ L2 → giữ). Vậy C3 = {{A,B,C}, {A,C,D}}."
    },
    {
      "section": "4.2 Thuật toán Apriori",
      "q": "Những hạn chế chính nào của thuật toán Apriori kinh điển đã thúc đẩy sự ra đời của các phương pháp cải tiến và FP-Growth? (Chọn nhiều đáp án đúng)",
      "options": [
        "Không thể tìm ra đầy đủ tất cả các tập mục phổ biến (kết quả chỉ là xấp xỉ)",
        "Phải quét cơ sở dữ liệu nhiều lần (số lần quét phụ thuộc vào độ dài tập phổ biến dài nhất)",
        "Chi phí tính toán cao khi kiểm tra đối khớp tập ứng viên với từng giao dịch",
        "Sinh ra số lượng rất lớn các tập ứng viên (candidate generation) khi min_sup thấp hoặc mẫu dài"
      ],
      "key": [
        1,
        2,
        3
      ],
      "source": "Chap4-PatternMiningBasic.pptx & Chapter 6 - AssosicationRule.pdf",
      "why": "Apriori luôn tìm chính xác và đầy đủ mọi tập phổ biến (không phải xấp xỉ), nhưng hai nút thắt cổ chai lớn nhất là quét CSDL nhiều lần và bùng nổ số lượng ứng viên."
    },
    {
      "section": "4.2 Thuật toán Apriori",
      "q": "Kỹ thuật cải tiến Apriori dựa trên phân hoạch (Partitioning — Savasere et al.) hoạt động dựa trên tính chất nào?",
      "options": [
        "Chỉ cần lấy mẫu ngẫu nhiên 10% dữ liệu để đảm bảo 100% chính xác",
        "Dùng bảng băm để xóa hoàn toàn mọi giao dịch có độ dài lớn hơn 5",
        "Một tập mục phổ biến toàn cục phải phổ biến cục bộ trong ÍT NHẤT MỘT phân hoạch của cơ sở dữ liệu, nên chỉ cần tối đa 2 lần quét CSDL",
        "Một tập mục phổ biến toàn cục phải phổ biến trong TẤT CẢ các phân hoạch"
      ],
      "key": [
        2
      ],
      "source": "Chap4-PatternMiningBasic.pptx",
      "why": "Nếu một tập mục phổ biến trên toàn bộ CSDL D thì nó chắc chắn phải phổ biến trong ít nhất một phân hoạch D_i. Quét lần 1 tìm ứng viên cục bộ, quét lần 2 đếm support toàn cục → tối đa 2 lần quét."
    },
    {
      "section": "4.3 Thuật toán FP-Growth",
      "q": "Thuật toán FP-Growth giải quyết nút thắt của Apriori bằng cách nào?",
      "options": [
        "Dùng giải thuật di truyền để ước lượng các tập phổ biến",
        "Quét CSDL 1 lần duy nhất và chỉ giữ lại các tập có kích thước 2",
        "Nén cơ sở dữ liệu giao dịch vào cây tiền tố FP-Tree chỉ với 2 lần quét CSDL và khai phá đệ quy bằng cách chia để trị mà KHÔNG cần sinh tập ứng viên",
        "Sắp xếp các mục theo thứ tự tăng dần tần suất để cắt bỏ phần đuôi cây"
      ],
      "key": [
        2
      ],
      "source": "Chap4-PatternMiningBasic.pptx & HK222_DM_Solution.pdf",
      "why": "FP-Growth chỉ quét CSDL 2 lần (lần 1 tìm F-list giảm dần tần suất; lần 2 dựng FP-Tree) rồi khai phá trên Conditional Pattern Base / Conditional FP-Tree mà không sinh ứng viên."
    },
    {
      "section": "4.3 Thuật toán FP-Growth",
      "q": "Trong bước xây dựng cây FP-Tree (như bài tập đề thi cuối kỳ CO3029), các mục phổ biến trong mỗi giao dịch phải được sắp xếp theo thứ tự nào trước khi chèn vào cây?",
      "options": [
        "Thứ tự ngẫu nhiên để cân bằng chiều cao cây",
        "Thứ tự bảng chữ cái tăng dần (A → Z)",
        "Thứ tự tăng dần theo tần suất xuất hiện",
        "Thứ tự giảm dần theo tần suất xuất hiện (support count) trong toàn bộ CSDL"
      ],
      "key": [
        3
      ],
      "source": "Chap4-PatternMiningBasic.pptx & HK222_DM_Solution.pdf",
      "why": "Sắp xếp giảm dần theo tần suất (F-list) giúp các mục phổ biến nhất nằm gần gốc cây, tối đa hóa việc chia sẻ tiền tố (prefix sharing) và nén cây tốt nhất."
    },
    {
      "section": "4.3 Thuật toán FP-Growth",
      "q": "Trong thuật toán FP-Growth, \"Cơ sở mẫu điều kiện\" (Conditional Pattern Base) của một mục p là gì?",
      "options": [
        "Tập hợp các đường dẫn tiền tố (prefix paths) trong FP-Tree cùng xuất hiện với hậu tố p, kèm theo số đếm của nút p tương ứng",
        "Bảng băm lưu các luật kết hợp có vế phải là p",
        "Tập hợp tất cả các nút con nằm bên dưới nút p trong FP-Tree",
        "Danh sách tất cả các giao dịch không chứa mục p"
      ],
      "key": [
        0
      ],
      "source": "Chap4-PatternMiningBasic.pptx",
      "why": "Từ bảng tiêu đề (Header Table), FP-Growth duyệt theo liên kết nút (node-links) của p từ dưới lên (từ mục ít phổ biến nhất) để thu thập các prefix paths làm Conditional Pattern Base."
    },
    {
      "section": "4.4 Đánh giá tương quan & Luật nâng cao",
      "q": "Sử dụng dữ liệu: N = 100 giao dịch, sup(A) = 40, sup(B) = 50, sup(A, B) = 30. Giá trị Lift của luật A ⇒ B là bao nhiêu và kết luận tương quan nào đúng?",
      "options": [
        "Lift = 1.5 > 1 → A và B có tương quan dương (hỗ trợ sự xuất hiện của nhau)",
        "Lift = 0.67 < 1 → A và B có tương quan âm",
        "Lift = 1.0 → A và B có tương quan dương",
        "Lift = 1.5 > 1 → A và B độc lập thống kê"
      ],
      "key": [
        0
      ],
      "source": "Chapter 6 - AssosicationRule.pdf & Chap4-PatternMiningBasic.pptx",
      "why": "Lift(A, B) = P(A ∪ B) / (P(A)·P(B)) = 0.30 / (0.40 × 0.50) = 0.30 / 0.20 = 1.5. Vì Lift > 1 nên A và B có tương quan dương."
    },
    {
      "section": "4.4 Đánh giá tương quan & Luật nâng cao",
      "q": "Tại sao khung đánh giá chỉ dựa trên Support – Confidence đôi khi tạo ra các luật kết hợp gây hiểu nhầm (misleading rules)?",
      "options": [
        "Vì Confidence(A ⇒ B) không xét đến xác suất xuất hiện riêng của vế phải P(B); nếu B vốn rất phổ biến, Confidence có thể cao dù A và B tương quan âm",
        "Vì Support không bao giờ vượt quá 0.5",
        "Vì Confidence luôn nhỏ hơn Support",
        "Vì Support chỉ tính được cho thuộc tính liên tục"
      ],
      "key": [
        0
      ],
      "source": "Chap4-PatternMiningBasic.pptx",
      "why": "Ví dụ kinh điển (chơi bóng rổ ⇒ ăn ngũ cốc): dù conf = 66.7% cao, nhưng tỉ lệ ăn ngũ cốc chung là 75% → Lift < 1 (tương quan âm). Do đó cần các độ đo tương quan như Lift, χ², Kulczynski."
    },
    {
      "section": "4.4 Đánh giá tương quan & Luật nâng cao",
      "q": "Trong cơ sở dữ liệu giao dịch rất lớn có nhiều giao dịch không chứa cả A lẫn B (null-transactions), độ đo nào sau đây có tính chất bất biến với giao dịch rỗng (null-invariant)? (Chọn nhiều đáp án đúng)",
      "options": [
        "Cosine (IS measure)",
        "All-confidence và Max-confidence",
        "Lift và Chi-square (χ²)",
        "Kulczynski (Kulc)"
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "Chap4-PatternMiningBasic.pptx",
      "why": "Lift và χ² phụ thuộc mạnh vào tổng số giao dịch N (tức bị ảnh hưởng bởi số null-transactions). Ngược lại, Kulczynski, All-conf, Max-conf, Cosine và Jaccard đều null-invariant."
    },
    {
      "section": "4.4 Đánh giá tương quan & Luật nâng cao",
      "q": "Với sup(A) = 40, sup(B) = 50, sup(A, B) = 30, giá trị độ đo Kulczynski (Kulc) và Tỉ số mất cân bằng (Imbalance Ratio - IR) của cặp (A, B) lần lượt xấp xỉ là:",
      "options": [
        "Kulc = 0.675, IR ≈ 0.500",
        "Kulc = 0.675, IR ≈ 0.167",
        "Kulc = 0.600, IR ≈ 0.167",
        "Kulc = 0.750, IR ≈ 0.250"
      ],
      "key": [
        1
      ],
      "source": "Chap4-PatternMiningBasic.pptx",
      "why": "Kulc(A, B) = 0.5 × (P(B|A) + P(A|B)) = 0.5 × (30/40 + 30/50) = 0.5 × (0.75 + 0.60) = 0.675. IR = |sup(A) - sup(B)| / (sup(A) + sup(B) - sup(A, B)) = |40 - 50| / (40 + 50 - 30) = 10/60 ≈ 0.167."
    },
    {
      "section": "4.1 Bài tập nâng cao · Support, Confidence & Lift",
      "q": "Trong cơ sở dữ liệu gồm N = 1.000 hóa đơn siêu thị: có 400 hóa đơn chứa Sữa (A), 300 hóa đơn chứa Bánh mì (B), và 150 hóa đơn chứa cả Sữa và Bánh mì (A ∪ B). Các chỉ số Support(A → B), Confidence(A → B) và Lift(A → B) lần lượt là bao nhiêu?",
      "options": [
        "Support = 0.15; Confidence = 0.500; Lift = 1.25",
        "Support = 0.15; Confidence = 0.375; Lift = 1.25",
        "Support = 0.30; Confidence = 0.375; Lift = 0.80",
        "Support = 0.15; Confidence = 0.375; Lift = 0.94"
      ],
      "key": [
        1
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 4",
      "why": "Ta có P(A) = 400/1000 = 0.40; P(B) = 300/1000 = 0.30; P(A ∪ B) = 150/1000 = 0.15.\n- Support(A → B) = P(A ∪ B) = 0.15.\n- Confidence(A → B) = P(B|A) = 150 / 400 = 0.375.\n- Lift(A → B) = Confidence(A → B) / P(B) = 0.375 / 0.30 = 1.25 (> 1 cho thấy A và B có tương quan dương).",
      "level": "advanced"
    },
    {
      "section": "4.2 Bài tập nâng cao · Null-Invariance: Kulczynski & Imbalance Ratio",
      "q": "Để tránh sai lệch do số lượng lớn giao dịch rỗng (null transactions) khi đánh giá luật kết hợp, ta dùng độ đo bất biến rỗng Kulczynski (Kulc) và tỷ số mất cân bằng Imbalance Ratio (IR). Cho bảng tần suất trên 10.000 giao dịch: n(A, B) = 1.000; n(A, ¬B) = 100; n(¬A, B) = 900; n(¬A, ¬B) = 8.000. Giá trị Kulc(A, B) và IR(A, B) gần nhất với cặp nào sau đây?",
      "options": [
        "Kulc ≈ 0.718; IR = 0.400",
        "Kulc ≈ 0.909; IR = 0.400",
        "Kulc ≈ 0.718; IR = 0.800",
        "Kulc ≈ 0.526; IR = 0.250"
      ],
      "key": [
        0
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 4",
      "why": "Ta có n(A) = n(A,B) + n(A,¬B) = 1000 + 100 = 1100; n(B) = n(A,B) + n(¬A,B) = 1000 + 900 = 1900.\n- P(B|A) = 1000 / 1100 ≈ 0.9091; P(A|B) = 1000 / 1900 ≈ 0.5263.\n- Kulc(A, B) = 0.5 × [P(B|A) + P(A|B)] = 0.5 × (0.9091 + 0.5263) ≈ 0.7177 ≈ 0.718.\n- IR(A, B) = |n(A) - n(B)| / [n(A) + n(B) - n(A, B)] = |1100 - 1900| / (1100 + 1900 - 1000) = 800 / 2000 = 0.400.\nLưu ý cả Kulc và IR đều không sử dụng n(¬A, ¬B) = 8.000 nên có tính bất biến rỗng (null-invariant).",
      "level": "advanced"
    },
    {
      "section": "4.3 Bài tập nâng cao · Apriori Join & Prune (Anti-monotone)",
      "q": "Trong thuật toán Apriori, giả sử tập các 2-itemset phổ biến tìm được ở bước 2 là: L2 = { {A,B}, {A,C}, {A,D}, {B,C}, {B,E} }. Sau khi thực hiện đầy đủ bước kết hợp (Join: L2 ⋈ L2) và bước cắt tỉa (Prune) dựa trên tính chất phản đơn điệu (anti-monotone), tập ứng viên C3 cuối cùng còn lại những 3-itemset nào?",
      "options": [
        "{ {A,B,C}, {A,B,D}, {A,C,D} }",
        "{ {A,B,C}, {B,C,E} }",
        "{ {A,B,C} }",
        "{ {A,B,C}, {A,B,D} }"
      ],
      "key": [
        2
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 4",
      "why": "Bước Join (ghép hai 2-itemset có cùng phần tử đầu theo thứ tự từ điển) sinh ra 4 ứng viên:\n1) {A,B} ⋈ {A,C} → {A,B,C}. Kiểm tra mọi 2-tập con: {A,B}, {A,C}, {B,C} đều thuộc L2 → GIỮ LẠI.\n2) {A,B} ⋈ {A,D} → {A,B,D}. Tập con {B,D} ∉ L2 → CẮT TỈA.\n3) {A,C} ⋈ {A,D} → {A,C,D}. Tập con {C,D} ∉ L2 → CẮT TỈA.\n4) {B,C} ⋈ {B,E} → {B,C,E}. Tập con {C,E} ∉ L2 → CẮT TỈA.\nVậy sau bước Prune, C3 chỉ còn đúng { {A,B,C} }.",
      "level": "advanced"
    },
    {
      "section": "4.4 Bài tập nâng cao · FP-Growth & Conditional Pattern Base",
      "q": "Khi chạy thuật toán FP-Growth với ngưỡng min_sup = 2, xét mục (item) 'p' xuất hiện tại 2 nhánh trong FP-Tree với các đường dẫn tiền tố tương ứng: nhánh 1 là (f:4, c:3, a:3, m:2) dẫn tới nút p:2, và nhánh 2 là (c:1, b:1) dẫn tới nút p:1. Những phát biểu nào sau đây là ĐÚNG? (Chọn tất cả đáp án đúng)",
      "options": [
        "Cơ sở mẫu điều kiện (Conditional Pattern Base) của 'p' là { (f, c, a, m): 2, (c, b): 1 }.",
        "Trong Conditional FP-Tree của 'p', tổng tần suất của 'c' là 3 (≥ min_sup = 2) nên {c, p} là một tập phổ biến; còn 'b' có tần suất 1 (< 2) nên bị loại.",
        "FP-Growth vẫn phải sinh toàn bộ tập ứng viên C_k như Apriori nhưng lưu chúng dưới dạng cây để đếm nhanh hơn.",
        "Độ hỗ trợ (support count) của 'f' trong Conditional Pattern Base của 'p' bằng 4 (lấy trực tiếp từ nút f:4 trên cây gốc)."
      ],
      "key": [
        0,
        1
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 4",
      "why": "Đáp án 0 đúng: mỗi đường dẫn tiền tố trong Conditional Pattern Base mang trọng số bằng count của nút đích 'p' (tức 2 và 1, không phải count của nút cha f:4). Đáp án 1 đúng: gộp hai đường dẫn ta có c: 2+1=3 (≥2, giữ), f:2, a:2, m:2 (≥2, giữ), b:1 (<2, loại). Đáp án 2 sai vì FP-Growth khai phá theo chia-để-trị không sinh tập ứng viên. Đáp án 3 sai vì count của f trong nhánh điều kiện của p chỉ bằng 2.",
      "level": "advanced"
    },
    {
      "section": "5.1 Tổng quan hồi quy & Hồi quy tuyến tính",
      "q": "Trong mô hình hồi quy tuyến tính đơn biến y = w0 + w1·x + ε, phương pháp Bình phương tối thiểu thông thường (OLS - Ordinary Least Squares) tìm tham số w0, w1 nhằm tối ưu mục tiêu nào?",
      "options": [
        "Tối thiểu hóa Entropy thông tin của biến đầu ra y",
        "Tối đa hóa khoảng cách giữa đường hồi quy và các điểm dữ liệu",
        "Tối thiểu hóa tổng bình phương sai số phần dư ∑(y_i - ŷ_i)²",
        "Tối đa hóa tổng giá trị tuyệt đối của các sai số"
      ],
      "key": [
        2
      ],
      "source": "Chapter 3 - DataRegression.pdf & Note.txt (Day 6)",
      "why": "OLS tìm bộ hệ số (w0, w1) sao cho tổng bình phương phần dư RSS = ∑(y_i - (w0 + w1·x_i))² đạt giá trị nhỏ nhất."
    },
    {
      "section": "5.1 Tổng quan hồi quy & Hồi quy tuyến tính",
      "q": "Một mô hình hồi quy tuyến tính dự đoán giá nhà (tỷ đồng) theo diện tích x (m²) có phương trình ŷ = 0.5 + 0.04x. Ý nghĩa của hệ số góc w1 = 0.04 là gì?",
      "options": [
        "Mô hình giải thích được 4% phương sai của giá nhà",
        "Khi diện tích bằng 0 m², giá nhà là 0.04 tỷ đồng",
        "Sai số trung bình của mô hình là 0.04 tỷ đồng",
        "Khi diện tích tăng thêm 1 m², giá nhà dự đoán trung bình tăng thêm 0.04 tỷ đồng (40 triệu đồng)"
      ],
      "key": [
        3
      ],
      "source": "Chapter 3 - DataRegression.pdf",
      "why": "Trong y = w0 + w1·x, w1 là độ dốc (slope) biểu thị mức thay đổi kỳ vọng của biến phụ thuộc y khi biến độc lập x tăng 1 đơn vị."
    },
    {
      "section": "5.1 Tổng quan hồi quy & Hồi quy tuyến tính",
      "q": "Sự khác biệt giữa Hồi quy tuyến tính đơn biến (Simple Linear Regression) và Hồi quy tuyến tính đa biến (Multiple Linear Regression) là gì?",
      "options": [
        "Hồi quy đơn biến dự đoán nhãn rời rạc, còn hồi quy đa biến dự đoán giá trị liên tục",
        "Hồi quy đơn biến không có hệ số chặn w0",
        "Hồi quy đơn biến dùng 1 biến độc lập đầu vào, còn hồi quy đa biến dùng từ 2 biến độc lập đầu vào trở lên để dự đoán biến phụ thuộc",
        "Hồi quy đa biến không thể biểu diễn dưới dạng tổ hợp tuyến tính của các hệ số w_i"
      ],
      "key": [
        2
      ],
      "source": "Chapter 3 - DataRegression.pdf",
      "why": "Hồi quy tuyến tính đơn biến có dạng y = w0 + w1·x; hồi quy tuyến tính đa biến có dạng y = w0 + w1·x1 + w2·x2 + ... + wk·xk với k ≥ 2 biến độc lập."
    },
    {
      "section": "5.2 Đánh giá mô hình hồi quy",
      "q": "Cho 4 mẫu kiểm thử với giá trị thực tế y = [2, 4, 6, 8] và giá trị dự đoán của mô hình ŷ = [3, 4, 5, 8]. Giá trị MSE (Mean Squared Error) và hệ số xác định R² lần lượt bằng bao nhiêu?",
      "options": [
        "MSE = 0.5, R² = 0.90",
        "MSE = 2.0, R² = 0.90",
        "MSE = 1.0, R² = 0.95",
        "MSE = 0.5, R² = 0.80"
      ],
      "key": [
        0
      ],
      "source": "Chapter 3 - DataRegression.pdf",
      "why": "Sai số e = [-1, 0, 1, 0] → SSE = (-1)² + 0² + 1² + 0² = 2 → MSE = 2/4 = 0.5. Trung bình ȳ = 5 → SST = (2-5)² + (4-5)² + (6-5)² + (8-5)² = 9+1+1+9 = 20. Do đó R² = 1 - SSE/SST = 1 - 2/20 = 0.90."
    },
    {
      "section": "5.2 Đánh giá mô hình hồi quy",
      "q": "So sánh giữa độ đo MAE (Mean Absolute Error) và RMSE (Root Mean Squared Error) khi đánh giá mô hình hồi quy, phát biểu nào sau đây đúng?",
      "options": [
        "RMSE phạt nặng các sai số lớn (outliers) hơn MAE do có bước bình phương sai số trước khi lấy trung bình",
        "MAE nhạy cảm với ngoại biên hơn RMSE",
        "MAE luôn lớn hơn RMSE trên cùng một tập dữ liệu",
        "RMSE không cùng đơn vị đo với biến mục tiêu y, còn MAE thì cùng đơn vị"
      ],
      "key": [
        0
      ],
      "source": "Chapter 3 - DataRegression.pdf",
      "why": "Vì bình phương làm phóng đại sai số lớn nên RMSE ≥ MAE và RMSE nhạy với outliers hơn MAE. Cả hai đều cùng đơn vị đo với y."
    },
    {
      "section": "5.2 Đánh giá mô hình hồi quy",
      "q": "Hệ số xác định R² (Coefficient of Determination) trong hồi quy tuyến tính có ý nghĩa gì?",
      "options": [
        "Luôn nhận giá trị dương lớn hơn 1 khi mô hình tốt",
        "Cho biết tỉ lệ phần trăm phương sai của biến phụ thuộc y được giải thích bởi mô hình hồi quy",
        "Đo khoảng cách ngắn nhất từ gốc tọa độ đến đường hồi quy",
        "Cho biết số lượng biến độc lập tối ưu cần giữ lại"
      ],
      "key": [
        1
      ],
      "source": "Chapter 3 - DataRegression.pdf",
      "why": "R² = 1 - SSE/SST đo mức độ phù hợp (goodness of fit): tỉ lệ biến thiên của y được mô hình giải thích. Trên tập huấn luyện OLS có hệ số chặn, 0 ≤ R² ≤ 1."
    },
    {
      "section": "5.2 Đánh giá mô hình hồi quy",
      "q": "Tại sao trong hồi quy tuyến tính đa biến, người ta thường dùng R² hiệu chỉnh (Adjusted R²) thay vì chỉ nhìn vào R² thông thường khi thêm nhiều biến giải thích mới?",
      "options": [
        "Vì R² thông thường luôn tăng (hoặc không giảm) khi thêm bất kỳ biến mới nào kể cả biến vô nghĩa, trong khi Adjusted R² có cơ chế phạt theo số lượng biến",
        "Vì R² thông thường không thể tính khi có từ 2 biến độc lập trở lên",
        "Vì Adjusted R² loại bỏ hoàn toàn hiện tượng ngoại biên",
        "Vì Adjusted R² luôn lớn hơn R² thông thường"
      ],
      "key": [
        0
      ],
      "source": "Chapter 3 - DataRegression.pdf",
      "why": "Adjusted R² = 1 - (1 - R²)(n - 1)/(n - p - 1) chỉ tăng khi biến mới thêm vào thực sự cải thiện mô hình đáng kể hơn kỳ vọng ngẫu nhiên."
    },
    {
      "section": "5.3 Hồi quy phi tuyến, Logistic & Điều chuẩn",
      "q": "Mô hình hồi quy đa thức y = w0 + w1·x + w2·x² + w3·x³ có thể được giải bằng kỹ thuật hồi quy tuyến tính đa biến hay không?",
      "options": [
        "Không thể, vì mối quan hệ giữa y và x là đường cong bậc 3",
        "Chỉ có thể giải khi w2 = w3 = 0",
        "Chỉ có thể giải bằng thuật toán K-Means",
        "Có thể, vì mô hình vẫn tuyến tính theo các tham số (w0, w1, w2, w3) khi đặt biến mới z1 = x, z2 = x², z3 = x³"
      ],
      "key": [
        3
      ],
      "source": "Chapter 3 - DataRegression.pdf",
      "why": "Trong thống kê/KPDL, \"tuyến tính\" ở hồi quy tuyến tính là tuyến tính theo tham số w. Bằng cách tạo đặc trưng đa thức x², x³, ta vẫn áp dụng OLS hoặc Gradient Descent tuyến tính."
    },
    {
      "section": "5.3 Hồi quy phi tuyến, Logistic & Điều chuẩn",
      "q": "Hồi quy Logistic (Logistic Regression) dù có chữ \"Regression\" nhưng thực chất thường được dùng cho bài toán nào và sử dụng hàm liên kết nào?",
      "options": [
        "Bài toán phân loại (nhị phân/đa lớp), dùng hàm Sigmoid (hoặc Softmax) để ánh xạ tổ hợp tuyến tính về xác suất trong khoảng (0, 1)",
        "Bài toán dự đoán giá trị liên tục không giới hạn, dùng hàm tuyến tính đồng nhất",
        "Bài toán khai phá luật kết hợp, dùng hàm Lift",
        "Bài toán gom cụm, dùng hàm khoảng cách Euclid"
      ],
      "key": [
        0
      ],
      "source": "Chapter 3 - DataRegression.pdf & Chap6-ClassificationBasic.pptx",
      "why": "Hồi quy Logistic ước lượng xác suất thuộc lớp dương P(y=1|x) = 1 / (1 + e^(-z)) ∈ (0, 1) qua hàm Sigmoid, sau đó áp ngưỡng (thường 0.5) để phân lớp."
    },
    {
      "section": "5.3 Hồi quy phi tuyến, Logistic & Điều chuẩn",
      "q": "So sánh giữa điều chuẩn Ridge (L2) và Lasso (L1) trong hồi quy, phát biểu nào sau đây ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "Cả Ridge và Lasso đều làm tăng phương sai (variance) của mô hình để khớp tuyệt đối mọi điểm huấn luyện",
        "Ridge (L2) thu nhỏ các hệ số về gần 0 nhưng hiếm khi ép chính xác bằng 0, hiệu quả khi có đa cộng tuyến",
        "Cả Ridge và Lasso đều thêm thành phần phạt vào hàm mất mát nhằm giảm Overfitting",
        "Lasso (L1) có xu hướng đưa một số hệ số hồi quy về đúng bằng 0, do đó đồng thời thực hiện chọn đặc trưng (feature selection)"
      ],
      "key": [
        1,
        2,
        3
      ],
      "source": "Chapter 3 - DataRegression.pdf",
      "why": "Điều chuẩn L1/L2 giảm phương sai (variance) và chống Overfitting; L1 tạo nghiệm thưa (sparse) giúp chọn thuộc tính, còn L2 làm mượt trọng số khi các biến tương quan cao."
    },
    {
      "section": "5.4 Các vấn đề trong hồi quy",
      "q": "Hiện tượng Đa cộng tuyến (Multicollinearity) trong hồi quy tuyến tính đa biến xảy ra khi nào và gây ra hậu quả gì?",
      "options": [
        "Khi các phần dư độc lập và có phương sai không đổi",
        "Khi biến mục tiêu y có phân phối chuẩn",
        "Khi hai hoặc nhiều biến độc lập có tương quan tuyến tính rất mạnh với nhau, làm ước lượng hệ số w thiếu ổn định và khó diễn giải",
        "Khi số lượng mẫu huấn luyện lớn hơn nhiều so với số lượng đặc trưng"
      ],
      "key": [
        2
      ],
      "source": "Chapter 3 - DataRegression.pdf",
      "why": "Khi các biến đầu vào tương quan cao, ma trận X^T X gần suy biến (singular), khiến phương sai của ước lượng hệ số w tăng vọt và dấu/độ lớn hệ số trở nên bất ổn."
    },
    {
      "section": "5.4 Các vấn đề trong hồi quy",
      "q": "Một mô hình hồi quy đa thức bậc 15 đạt R² = 0.99 trên tập huấn luyện nhưng chỉ đạt R² = 0.32 trên tập kiểm thử. Mô hình đang gặp vấn đề gì và giải pháp phù hợp là gì?",
      "options": [
        "Dữ liệu thiếu nhãn — cần chuyển sang dùng K-Means",
        "Underfitting (dưới khớp) — cần tăng bậc đa thức lên cao hơn nữa",
        "Mô hình đã tối ưu — có thể triển khai ngay",
        "Overfitting (quá khớp) — cần giảm độ phức tạp mô hình, áp dụng điều chuẩn (Ridge/Lasso) hoặc thu thập thêm dữ liệu huấn luyện"
      ],
      "key": [
        3
      ],
      "source": "Chapter 3 - DataRegression.pdf & Note.txt (Day 6)",
      "why": "Rất chính xác trên train nhưng kém trên test là dấu hiệu điển hình của Overfitting (học thuộc cả nhiễu). Cần giảm bậc đa thức, dùng Regularization hoặc tăng dữ liệu."
    },
    {
      "section": "5.1 Bài tập nâng cao · Hồi quy tuyến tính đơn (OLS)",
      "q": "Cho 4 điểm dữ liệu (x_i, y_i) biểu diễn diện tích x (đơn vị 10 m²) và giá nhà y (tỷ VND): (2, 2), (4, 5), (6, 5), (8, 8). Sử dụng phương pháp Bình phương tối thiểu (OLS) để ước lượng mô hình ŷ = β0 + β1·x, giá trị của β1, β0 và dự báo ŷ tại x = 10 lần lượt là:",
      "options": [
        "β1 = 0.9; β0 = 0.5; ŷ(10) = 9.5",
        "β1 = 1.0; β0 = 0.0; ŷ(10) = 10.0",
        "β1 = 0.8; β0 = 1.0; ŷ(10) = 9.0",
        "β1 = 0.9; β0 = 1.5; ŷ(10) = 10.5"
      ],
      "key": [
        0
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 5",
      "why": "Trung bình mẫu: x̄ = (2+4+6+8)/4 = 5; ȳ = (2+5+5+8)/4 = 5.\nĐộ lệch: (x_i - x̄) = [-3, -1, 1, 3]; (y_i - ȳ) = [-3, 0, 0, 3].\n∑(x_i - x̄)(y_i - ȳ) = (-3)(-3) + (-1)(0) + (1)(0) + (3)(3) = 9 + 0 + 0 + 9 = 18.\n∑(x_i - x̄)² = 9 + 1 + 1 + 9 = 20.\nSuy ra β1 = 18 / 20 = 0.9; β0 = ȳ - β1·x̄ = 5 - 0.9 × 5 = 0.5.\nTại x = 10: ŷ(10) = 0.5 + 0.9 × 10 = 9.5.",
      "level": "advanced"
    },
    {
      "section": "5.2 Bài tập nâng cao · Đánh giá mô hình hồi quy (MAE, MSE, RMSE, R²)",
      "q": "Một mô hình hồi quy được kiểm thử trên 4 mẫu có giá trị thực tế y = [10, 12, 14, 16] và giá trị dự báo ŷ = [11, 11, 15, 15]. Các chỉ số MAE, RMSE và hệ số xác định R² trên tập kiểm thử này lần lượt là:",
      "options": [
        "MAE = 1.0; RMSE = 1.0; R² = 0.80",
        "MAE = 1.0; RMSE = 2.0; R² = 0.80",
        "MAE = 1.0; RMSE = 1.0; R² = 0.90",
        "MAE = 0.5; RMSE = 1.0; R² = 0.75"
      ],
      "key": [
        0
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 5",
      "why": "Sai số e_i = y_i - ŷ_i = [-1, 1, -1, 1].\n- MAE = (|−1| + |1| + |−1| + |1|) / 4 = 4 / 4 = 1.0.\n- MSE = (1² + 1² + 1² + 1²) / 4 = 4 / 4 = 1.0 → RMSE = √1.0 = 1.0.\n- Trung bình ȳ = (10+12+14+16)/4 = 13.\n- SS_res = ∑(y_i - ŷ_i)² = 4; SS_tot = ∑(y_i - ȳ)² = (10-13)² + (12-13)² + (14-13)² + (16-13)² = 9 + 1 + 1 + 9 = 20.\n- R² = 1 - SS_res / SS_tot = 1 - 4/20 = 1 - 0.20 = 0.80.",
      "level": "advanced"
    },
    {
      "section": "5.3 Bài tập nâng cao · Đa cộng tuyến & Regularization (Ridge vs Lasso)",
      "q": "Trong bài toán hồi quy tuyến tính có 60 đặc trưng đầu vào, kỹ sư phát hiện có khoảng 35 đặc trưng nhiễu hoàn toàn không liên quan đến biến mục tiêu và muốn mô hình tự động thực hiện chọn lọc đặc trưng (đưa trọng số của các biến nhiễu về đúng bằng 0). So sánh giữa hồi quy Ridge (L2) và hồi quy Lasso (L1), nhận định nào sau đây là ĐÚNG?",
      "options": [
        "Nên dùng Ridge (L2) vì thành phần phạt λ∑β_j² luôn ép các trọng số nhiễu về đúng bằng 0.",
        "Nên dùng Lasso (L1) với thành phần phạt λ∑|β_j| vì miền ràng buộc chuẩn L1 có các đỉnh sắc nhọn nằm trên trục tọa độ, tạo nghiệm thưa (sparse) đưa trọng số biến nhiễu về đúng bằng 0; còn Ridge (L2) chỉ thu nhỏ trọng số về gần 0 chứ hiếm khi triệt tiêu hoàn toàn.",
        "Cả Ridge và Lasso đều không cần chuẩn hóa (scaling) các đặc trưng đầu vào vì thành phần phạt bất biến với thang đo.",
        "Khi tăng hệ số phạt λ → ∞, cả Ridge và Lasso đều làm giảm độ chệch (bias) và tăng phương sai (variance) của mô hình."
      ],
      "key": [
        1
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 5",
      "why": "Lasso (L1 regularization) phạt tổng trị tuyệt đối λ∑|β_j|, về mặt hình học vùng ràng buộc dạng hình thoi/đa diện có các đỉnh nằm trên trục tọa độ nên đường đồng mức của hàm mất mát dễ tiếp xúc tại đỉnh -> tạo hệ số bằng đúng 0 (feature selection tự động). Ridge (L2) có vùng ràng buộc hình cầu trơn nên chỉ thu nhỏ hệ số về gần 0. Cả hai đều yêu cầu chuẩn hóa đặc trưng trước khi huấn luyện, và tăng λ làm tăng bias, giảm variance.",
      "level": "advanced"
    },
    {
      "section": "5.4 Bài tập nâng cao · R² vs Adjusted R² & Độ nhạy ngoại biên",
      "q": "Khi đánh giá và so sánh các mô hình hồi quy bội trong thực tế, những phát biểu nào sau đây là ĐÚNG? (Chọn tất cả đáp án đúng)",
      "options": [
        "Khi thêm một biến độc lập mới vào mô hình OLS (dù chỉ là biến nhiễu ngẫu nhiên), R² trên tập huấn luyện không bao giờ giảm, trong khi Adjusted R² có thể giảm vì có phạt theo số lượng biến p.",
        "MSE và RMSE nhạy cảm với các điểm ngoại biên (outliers) mạnh hơn MAE vì chúng bình phương sai số dự báo.",
        "Nếu một mô hình hồi quy có R² = 0.95 trên tập huấn luyện thì chắc chắn mô hình đó không bị overfitting và có thể dùng ngay cho dự báo thực tế.",
        "Hồi quy Logistic (Logistic Regression) là một thuật toán hồi quy dùng để dự đoán giá trị liên tục không bị chặn từ -∞ đến +∞."
      ],
      "key": [
        0,
        1
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 5",
      "why": "Đáp án 0 đúng: R²_adj = 1 - (1 - R²)(n - 1)/(n - p - 1), nên nếu biến mới không cải thiện đáng kể SS_res thì R²_adj sẽ giảm. Đáp án 1 đúng: một sai số lớn e=10 đóng góp 100 vào tổng bình phương MSE nhưng chỉ đóng góp 10 vào MAE. Đáp án 2 sai vì R² cao trên train có thể do overfitting. Đáp án 3 sai vì Logistic Regression là mô hình phân loại dự đoán xác suất trong khoảng (0, 1).",
      "level": "advanced"
    },
    {
      "section": "6.1 Đánh giá mô hình phân loại",
      "q": "Cho ma trận nhầm lẫn (Confusion Matrix) của một bộ phân loại nhị phân trên 100 mẫu kiểm thử: TP = 30, FP = 10, FN = 20, TN = 40. Các chỉ số Accuracy, Precision, Recall và F1-score lần lượt là:",
      "options": [
        "Accuracy = 0.80, Precision = 0.75, Recall = 0.60, F1 = 0.675",
        "Accuracy = 0.70, Precision = 0.75, Recall = 0.60, F1 ≈ 0.667",
        "Accuracy = 0.70, Precision = 0.75, Recall = 0.75, F1 = 0.750",
        "Accuracy = 0.70, Precision = 0.60, Recall = 0.75, F1 ≈ 0.667"
      ],
      "key": [
        1
      ],
      "source": "Chap6-ClassificationBasic.pptx & Chapter 4 - Classification.pdf",
      "why": "Accuracy = (TP+TN)/Total = 70/100 = 0.70; Precision = TP/(TP+FP) = 30/40 = 0.75; Recall = TP/(TP+FN) = 30/50 = 0.60; F1 = 2×0.75×0.60/(0.75+0.60) = 0.90/1.35 ≈ 0.667."
    },
    {
      "section": "6.1 Đánh giá mô hình phân loại",
      "q": "Trong bài toán sàng lọc bệnh ung thư (lớp Dương tính chiếm tỉ lệ rất nhỏ, khoảng 1%), tại sao không nên chỉ dựa vào độ chính xác toàn cục (Accuracy) để đánh giá mô hình?",
      "options": [
        "Vì Accuracy chỉ dùng được cho bài toán hồi quy",
        "Vì Accuracy luôn bằng 0 khi dữ liệu mất cân bằng",
        "Vì Accuracy không thể tính được khi có hơn 1000 mẫu",
        "Vì một mô hình tầm thường luôn dự đoán mọi người đều không bệnh vẫn đạt Accuracy 99% nhưng Recall bằng 0 (bỏ sót toàn bộ ca bệnh)"
      ],
      "key": [
        3
      ],
      "source": "Chap6-ClassificationBasic.pptx",
      "why": "Với dữ liệu mất cân bằng (class imbalance), Accuracy bị chi phối bởi lớp đa số. Cần dùng Recall (Sensitivity), Precision, F1-score và PR-AUC / ROC-AUC."
    },
    {
      "section": "6.1 Đánh giá mô hình phân loại",
      "q": "Đường cong ROC (Receiver Operating Characteristic) biểu diễn mối quan hệ giữa hai đại lượng nào khi thay đổi ngưỡng phân lớp, và diện tích dưới đường cong (AUC) càng gần giá trị nào thì mô hình càng tốt?",
      "options": [
        "Trục tung là F1-score, trục hoành là Loss; AUC càng gần 1.0 càng tốt",
        "Trục tung là FPR, trục hoành là TPR; AUC càng gần 0.0 càng tốt",
        "Trục tung là TPR (Recall), trục hoành là FPR (1 - Specificity); AUC càng gần 1.0 càng tốt",
        "Trục tung là Precision, trục hoành là Accuracy; AUC càng gần 0.5 càng tốt"
      ],
      "key": [
        2
      ],
      "source": "Chap6-ClassificationBasic.pptx",
      "why": "ROC vẽ TPR = TP/(TP+FN) theo FPR = FP/(FP+TN). Bộ phân loại ngẫu nhiên có AUC = 0.5 (đường chéo); bộ phân loại hoàn hảo có AUC = 1.0."
    },
    {
      "section": "6.1 Đánh giá mô hình phân loại",
      "q": "Trong kỹ thuật kiểm thử chéo phân tầng k-fold (Stratified k-fold Cross-Validation), khẳng định nào sau đây ĐÚNG?",
      "options": [
        "Tỉ lệ lớp trong các fold được chọn hoàn toàn ngẫu nhiên không quan tâm đến phân phối nhãn",
        "Mỗi mẫu dữ liệu chỉ được dùng để huấn luyện và không bao giờ xuất hiện trong tập kiểm thử",
        "Chỉ thực hiện huấn luyện đúng 1 lần trên phần đầu tiên để tiết kiệm thời gian",
        "Dữ liệu được chia thành k phần bằng nhau sao cho tỉ lệ các lớp trong mỗi phần xấp xỉ tỉ lệ trong tập gốc; mỗi lần dùng 1 phần làm kiểm thử và k-1 phần làm huấn luyện"
      ],
      "key": [
        3
      ],
      "source": "Chap6-ClassificationBasic.pptx",
      "why": "Stratified k-fold CV bảo toàn phân phối lớp trên từng fold, lặp k lần để mọi mẫu đều được kiểm thử đúng 1 lần, giúp ước lượng hiệu năng ít thiên lệch hơn."
    },
    {
      "section": "6.2 Cây quyết định (Decision Trees)",
      "q": "Cho tập dữ liệu AllElectronics gồm 14 mẫu (9 mẫu \"mua\", 5 mẫu \"không mua\") như trong đề thi cuối kỳ CO3029. Giá trị Entropy Info(D) và Chỉ số Gini(D) của tập D lần lượt xấp xỉ bằng:",
      "options": [
        "Info(D) = 1.000, Gini(D) = 0.500",
        "Info(D) ≈ 0.811, Gini(D) ≈ 0.375",
        "Info(D) ≈ 0.459, Gini(D) ≈ 0.940",
        "Info(D) ≈ 0.940, Gini(D) ≈ 0.459"
      ],
      "key": [
        3
      ],
      "source": "HK222_DM_Solution.pdf & Chap6-ClassificationBasic.pptx",
      "why": "Info(D) = -(9/14)log2(9/14) - (5/14)log2(5/14) ≈ 0.940. Gini(D) = 1 - (9/14)² - (5/14)² = 1 - 81/196 - 25/196 = 90/196 ≈ 0.459."
    },
    {
      "section": "6.2 Cây quyết định (Decision Trees)",
      "q": "Các thuật toán xây dựng cây quyết định ID3, C4.5 và CART lần lượt sử dụng độ đo chọn thuộc tính phân nhánh nào?",
      "options": [
        "Cả ba thuật toán đều chỉ dùng Information Gain",
        "ID3: Gini Index; C4.5: Information Gain; CART: Gain Ratio",
        "ID3: Gain Ratio; C4.5: Gini Index; CART: Information Gain",
        "ID3: Information Gain; C4.5: Gain Ratio; CART: Gini Index"
      ],
      "key": [
        3
      ],
      "source": "Chap6-ClassificationBasic.pptx & Chapter 4 - Classification.pdf",
      "why": "Đây là bộ ba chuẩn trong Han et al.: ID3 dùng Information Gain, C4.5 cải tiến bằng Gain Ratio để tránh thiên vị thuộc tính nhiều giá trị, và CART dùng Gini Index (cây nhị phân)."
    },
    {
      "section": "6.2 Cây quyết định (Decision Trees)",
      "q": "Nhược điểm chính của độ đo Information Gain trong thuật toán ID3 là gì, và thuật toán C4.5 khắc phục bằng cách nào?",
      "options": [
        "Information Gain thiên vị các thuộc tính có rất nhiều giá trị phân biệt (như mã ID khách hàng); C4.5 chia Information Gain cho SplitInfo để tạo thành Gain Ratio",
        "Information Gain không dùng logarit cơ số 2; C4.5 dùng logarit tự nhiên",
        "Information Gain chỉ dùng được cho thuộc tính nhị phân; C4.5 chuyển sang dùng khoảng cách Euclid",
        "Information Gain luôn cho kết quả âm; C4.5 lấy trị tuyệt đối"
      ],
      "key": [
        0
      ],
      "source": "Chap6-ClassificationBasic.pptx & Note.txt (Day 6)",
      "why": "Thuộc tính kiểu ID chia mỗi mẫu thành 1 nhánh thuần khiết (Entropy = 0) nên Information Gain cực đại nhưng vô dụng cho tổng quát hóa. C4.5 chuẩn hóa bằng GainRatio(A) = Gain(A) / SplitInfo_A(D)."
    },
    {
      "section": "6.2 Cây quyết định (Decision Trees)",
      "q": "Kỹ thuật cắt tỉa cây quyết định (Tree Pruning) gồm Tiền cắt tỉa (Prepruning) và Hậu cắt tỉa (Postpruning) nhằm mục đích chính là gì?",
      "options": [
        "Tăng độ sâu của cây để đạt độ chính xác 100% trên tập huấn luyện",
        "Loại bỏ tất cả các thuộc tính số khỏi dữ liệu",
        "Giảm hiện tượng quá khớp (Overfitting) do nhiễu hoặc nhánh quá chi tiết, nâng cao khả năng tổng quát hóa",
        "Chuyển cây quyết định thành mạng nơ-ron đa tầng"
      ],
      "key": [
        2
      ],
      "source": "Chap6-ClassificationBasic.pptx",
      "why": "Cây mọc đầy đủ thường học cả nhiễu trong tập huấn luyện (Overfitting). Prepruning dừng phân nhánh sớm, còn Postpruning cắt bỏ các cây con dư thừa sau khi xây dựng xong."
    },
    {
      "section": "6.3 Phân loại Bayesian",
      "q": "Giả định \"ngây thơ\" (naive) trong bộ phân loại Naive Bayes là gì?",
      "options": [
        "Các thuộc tính đầu vào độc lập có điều kiện với nhau khi đã biết nhãn lớp (class-conditional independence)",
        "Mọi thuộc tính đều phải tuân theo phân phối đều",
        "Không tồn tại nhiễu trong tập huấn luyện",
        "Tất cả các lớp có xác suất tiên nghiệm bằng nhau"
      ],
      "key": [
        0
      ],
      "source": "Chap6-ClassificationBasic.pptx & Note.txt (Day 7)",
      "why": "Naive Bayes giả định P(X|C_i) = ∏ P(x_k|C_i), tức các thuộc tính x_k độc lập với nhau khi biết lớp C_i, giúp tính toán cực nhanh và hiệu quả."
    },
    {
      "section": "6.3 Phân loại Bayesian",
      "q": "Trong Naive Bayes, nếu một giá trị thuộc tính không xuất hiện lần nào trong lớp C_i ở tập huấn luyện (xác suất ước lượng bằng 0), hiện tượng gì xảy ra và kỹ thuật hiệu chỉnh Laplace (Laplace Smoothing) giải quyết ra sao?",
      "options": [
        "Toàn bộ tích xác suất hậu nghiệm bị triệt tiêu về 0; Laplace Smoothing cộng 1 vào tử số và cộng số giá trị có thể có của thuộc tính vào mẫu số",
        "Mô hình tự động xóa lớp C_i khỏi bài toán",
        "Xác suất hậu nghiệm tiến ra vô cực; Laplace Smoothing chia cho 100",
        "Không ảnh hưởng gì vì Naive Bayes dùng phép cộng xác suất"
      ],
      "key": [
        0
      ],
      "source": "Chap6-ClassificationBasic.pptx",
      "why": "Vì Naive Bayes nhân các xác suất điều kiện nên chỉ cần 1 thừa số bằng 0 là cả tích bằng 0. Với k giá trị phân biệt và n mẫu trong lớp C_i, Laplace ước lượng P = (count + 1) / (n + k)."
    },
    {
      "section": "6.3 Phân loại Bayesian",
      "q": "So với Naive Bayes, Mạng tin cậy Bayesian (Bayesian Belief Network - BBN) có ưu điểm nổi bật nào?",
      "options": [
        "Luôn có độ phức tạp suy luận O(1) bất kể cấu trúc mạng",
        "Chỉ hoạt động trên dữ liệu hình ảnh",
        "Không cần sử dụng định lý Bayes",
        "Cho phép biểu diễn các mối quan hệ phụ thuộc có điều kiện giữa các tập con thuộc tính thông qua đồ thị có hướng không chu trình (DAG) và bảng xác suất điều kiện (CPT)"
      ],
      "key": [
        3
      ],
      "source": "Chap7-ClassificationAdvanced.pptx & Note.txt (Day 7)",
      "why": "BBN nới lỏng giả định độc lập toàn bộ của Naive Bayes bằng cách mô hình hóa trực tiếp cấu trúc phụ thuộc nhân quả/điều kiện qua DAG và các bảng CPT."
    },
    {
      "section": "6.4 Các phương pháp nâng cao (k-NN, SVM, Ensemble)",
      "q": "Phát biểu nào sau đây ĐÚNG về thuật toán k láng giềng gần nhất (k-NN)? (Chọn nhiều đáp án đúng)",
      "options": [
        "Là phương pháp học lười (lazy learner): hầu như không xây dựng mô hình ở pha huấn luyện, dồn chi phí tính toán sang pha dự đoán",
        "Rất nhạy cảm với thang đo thuộc tính nên thường cần chuẩn hóa dữ liệu (Min-Max hoặc Z-score) trước khi tính khoảng cách",
        "Khi k quá nhỏ (ví dụ k = 1), mô hình dễ bị nhạy cảm với nhiễu và quá khớp (Overfitting)",
        "Luôn có tốc độ dự đoán nhanh hơn cây quyết định khi tập huấn luyện có hàng triệu mẫu"
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Chap7-ClassificationAdvanced.pptx",
      "why": "k-NN là lazy learner, nhạy với thang đo và nhạy nhiễu khi k quá nhỏ. Do phải tính khoảng cách tới toàn bộ tập huấn luyện lúc dự đoán nên tốc độ suy luận chậm hơn cây quyết định trên tập lớn."
    },
    {
      "section": "6.4 Các phương pháp nâng cao (k-NN, SVM, Ensemble)",
      "q": "Trong Máy vector hỗ trợ (SVM - Support Vector Machine), vai trò của \"Thủ thuật nhân\" (Kernel Trick, ví dụ RBF, Polynomial) là gì?",
      "options": [
        "Dùng để giảm số lượng lớp xuống còn 1 lớp duy nhất",
        "Dùng để thay thế giá trị thiếu bằng giá trị trung bình",
        "Cho phép tính tích vô hướng trong không gian đặc trưng chiều cao một cách gián tiếp mà không cần biến đổi tường minh tọa độ dữ liệu, giúp phân tách dữ liệu phi tuyến",
        "Loại bỏ tất cả các vector hỗ trợ để tăng tốc độ"
      ],
      "key": [
        2
      ],
      "source": "Chap7-ClassificationAdvanced.pptx",
      "why": "Kernel Trick tính K(x_i, x_j) = φ(x_i)·φ(x_j) trực tiếp trong không gian gốc, tránh chi phí tính toán khổng lồ khi ánh xạ sang không gian chiều rất cao (thậm chí vô hạn với RBF)."
    },
    {
      "section": "6.4 Các phương pháp nâng cao (k-NN, SVM, Ensemble)",
      "q": "So sánh giữa hai chiến lược học kết hợp (Ensemble Learning) là Bagging (như Random Forest) và Boosting (như AdaBoost), nhận định nào sau đây ĐÚNG?",
      "options": [
        "Bagging huấn luyện các mô hình con song song trên các tập mẫu lấy lại có hoàn lại (bootstrap) để giảm phương sai (variance); Boosting huấn luyện tuần tự, tăng trọng số cho các mẫu bị phân loại sai để giảm độ lệch (bias)",
        "Random Forest sử dụng toàn bộ tất cả thuộc tính ở mọi nút phân nhánh và không dùng bootstrap",
        "Boosting không bao giờ bị quá khớp ngay cả khi dữ liệu chứa rất nhiều nhiễu nhãn",
        "Bagging huấn luyện tuần tự, còn Boosting huấn luyện song song độc lập"
      ],
      "key": [
        0
      ],
      "source": "Chap6-ClassificationBasic.pptx & Note.txt (Day 6)",
      "why": "Bagging/Random Forest giảm variance nhờ lấy trung bình/bỏ phiếu nhiều cây độc lập trên bootstrap samples (và chọn ngẫu nhiên tập con thuộc tính ở mỗi nút); Boosting học tuần tự tập trung sửa lỗi bước trước nên giảm bias mạnh."
    },
    {
      "section": "6.5 Mạng nơ-ron nhân tạo (ANN)",
      "q": "Trong mạng nơ-ron nhân tạo (MLP), thuật toán Lan truyền ngược (Backpropagation) thực hiện nhiệm vụ gì?",
      "options": [
        "Chọn ngẫu nhiên k tâm cụm ban đầu cho dữ liệu",
        "Xây dựng cây quyết định từ lá lên gốc",
        "Tự động loại bỏ hàm kích hoạt phi tuyến để mạng trở thành hồi quy tuyến tính",
        "Tính gradient của hàm mất mát theo từng trọng số và độ lệch (bias) từ lớp đầu ra ngược về các lớp ẩn bằng quy tắc đạo hàm hợp (chain rule) để cập nhật trọng số"
      ],
      "key": [
        3
      ],
      "source": "ANN_Data Mining in Details example.pdf & Note.txt (Day 7)",
      "why": "Backpropagation lan truyền sai số từ đầu ra ngược về các lớp trước, áp dụng chain rule để tính đạo hàm riêng ∂L/∂w và cập nhật trọng số theo Gradient Descent sao cho hàm mất mát tiến dần về 0."
    },
    {
      "section": "6.1 Bài tập nâng cao · Cây quyết định: Gini Index & Information Gain",
      "q": "Một nút cha của Cây quyết định chứa 10 mẫu gồm 6 mẫu lớp (+) và 4 mẫu lớp (−). Thuộc tính nhị phân A chia nút này thành 2 nút con: Nhánh Trái có 5 mẫu (5 +, 0 −) và Nhánh Phải có 5 mẫu (1 +, 4 −). Giá trị Gini_split(A) và Information Gain IG(A) (dùng log₂, làm tròn 3 chữ số thập phân) lần lượt là:",
      "options": [
        "Gini_split = 0.160; IG ≈ 0.610",
        "Gini_split = 0.320; IG ≈ 0.610",
        "Gini_split = 0.160; IG ≈ 0.361",
        "Gini_split = 0.240; IG ≈ 0.722"
      ],
      "key": [
        0
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 6",
      "why": "1) Gini_split(A):\n- Gini(Trái) = 1 - (5/5)² - (0/5)² = 0.\n- Gini(Phải) = 1 - (1/5)² - (4/5)² = 1 - 0.04 - 0.64 = 0.32.\n- Gini_split(A) = (5/10)×0 + (5/10)×0.32 = 0.160.\n2) Information Gain IG(A):\n- H(Cha) = -(0.6 log₂ 0.6 + 0.4 log₂ 0.4) ≈ 0.9710.\n- H(Trái) = 0; H(Phải) = -(0.2 log₂ 0.2 + 0.8 log₂ 0.8) ≈ 0.7219.\n- IG(A) = H(Cha) - [0.5×0 + 0.5×0.7219] = 0.9710 - 0.3610 = 0.6100.",
      "level": "advanced"
    },
    {
      "section": "6.2 Bài tập nâng cao · Naive Bayes & Làm mượt Laplace",
      "q": "Xét mô hình Multinomial Naive Bayes phân loại email Spam/Ham với bộ từ vựng gồm V = 4 từ. Trong tập huấn luyện của lớp Spam có tổng cộng 10 lượt xuất hiện từ, trong đó từ 'free' xuất hiện 3 lần và từ 'urgent' xuất hiện 0 lần. Áp dụng làm mượt Laplace (Laplace smoothing với α = 1), xác suất ước lượng P('free' | Spam) và P('urgent' | Spam) lần lượt là:",
      "options": [
        "P('free'|Spam) = 3/10 = 0.300; P('urgent'|Spam) = 0",
        "P('free'|Spam) = 4/14 ≈ 0.286; P('urgent'|Spam) = 1/14 ≈ 0.071",
        "P('free'|Spam) = 4/11 ≈ 0.364; P('urgent'|Spam) = 1/11 ≈ 0.091",
        "P('free'|Spam) = 3/14 ≈ 0.214; P('urgent'|Spam) = 1/10 = 0.100"
      ],
      "key": [
        1
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 6",
      "why": "Công thức Laplace smoothing (α = 1) cho Multinomial Naive Bayes: P(w | c) = (count(w, c) + 1) / (N_c + V), trong đó N_c = 10 là tổng số lượt từ trong lớp Spam và V = 4 là kích thước từ điển.\n- P('free' | Spam) = (3 + 1) / (10 + 4) = 4/14 ≈ 0.286.\n- P('urgent' | Spam) = (0 + 1) / (10 + 4) = 1/14 ≈ 0.071.\nLàm mượt Laplace giúp tránh bài toán xác suất bằng 0 (zero-frequency problem) làm triệt tiêu toàn bộ tích hậu nghiệm.",
      "level": "advanced"
    },
    {
      "section": "6.3 Bài tập nâng cao · Ma trận nhầm lẫn trên dữ liệu gian lận mất cân bằng",
      "q": "Một mô hình phát hiện giao dịch gian lận thẻ tín dụng (lớp Positive = Gian lận) được đánh giá trên 1.000 giao dịch với ma trận nhầm lẫn: TP = 40, FN = 10, FP = 20, TN = 930. Giá trị Precision, Recall và F1-score của lớp Gian lận lần lượt là:",
      "options": [
        "Precision = 0.800; Recall ≈ 0.667; F1 ≈ 0.727",
        "Precision ≈ 0.667; Recall = 0.800; F1 ≈ 0.727",
        "Precision ≈ 0.667; Recall = 0.800; F1 ≈ 0.733",
        "Precision = 0.970; Recall = 0.800; F1 ≈ 0.877"
      ],
      "key": [
        1
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 6",
      "why": "- Precision = TP / (TP + FP) = 40 / (40 + 20) = 40 / 60 = 2/3 ≈ 0.667.\n- Recall = TP / (TP + FN) = 40 / (40 + 10) = 40 / 50 = 0.800.\n- F1-score = 2 × (Precision × Recall) / (Precision + Recall) = 2 × (2/3 × 4/5) / (2/3 + 4/5) = (16/15) / (22/15) = 16/22 = 8/11 ≈ 0.727.\nLưu ý: Accuracy ở đây là (40+930)/1000 = 97% (rất cao do 95% giao dịch là hợp lệ), nên dùng Precision/Recall/F1 mới phản ánh đúng hiệu năng phát hiện gian lận.",
      "level": "advanced"
    },
    {
      "section": "6.4 Bài tập nâng cao · Chẩn đoán Overfitting & ROC-AUC",
      "q": "Một cây quyết định không cắt tỉa (unpruned Decision Tree) trên bài toán phân loại nhị phân cân bằng đạt Training Accuracy = 99.4% nhưng Validation Accuracy chỉ đạt 71.2%. Xét đồng thời bản chất của đường cong ROC và chỉ số AUC, những nhận định nào sau đây là ĐÚNG? (Chọn tất cả đáp án đúng)",
      "options": [
        "Mô hình đang bị Overfitting nghiêm trọng (high variance); các biện pháp khắc phục phù hợp gồm cắt tỉa cây (pre/post-pruning), giới hạn max_depth/min_samples_leaf hoặc dùng tập hợp (Random Forest).",
        "Mô hình đang bị Underfitting nghiêm trọng (high bias) nên cần tăng thêm độ sâu của cây để khớp dữ liệu tốt hơn.",
        "Đường cong ROC biểu diễn mối quan hệ giữa True Positive Rate (TPR) và False Positive Rate (FPR) trên toàn bộ các ngưỡng phân loại; giá trị AUC = 0.5 tương ứng với bộ phân loại đoán ngẫu nhiên.",
        "Chỉ số ROC-AUC chỉ đo hiệu năng của mô hình tại đúng một ngưỡng xác suất cố định là 0.5."
      ],
      "key": [
        0,
        2
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 6",
      "why": "Đáp án 0 đúng: khoảng cách lớn giữa Train (99.4%) và Validation (71.2%) là dấu hiệu điển hình của Overfitting (học thuộc nhiễu), cần regularization/pruning hoặc bagging (Random Forest) để giảm variance. Đáp án 2 đúng: ROC vẽ TPR theo FPR khi thay đổi ngưỡng từ 1 về 0, AUC = 0.5 là đường chéo ngẫu nhiên và AUC là độ đo độc lập ngưỡng (threshold-independent). Đáp án 1 và 3 sai.",
      "level": "advanced"
    },
    {
      "section": "7.1 Tổng quan gom cụm dữ liệu",
      "q": "Nguyên tắc cốt lõi để đánh giá một kết quả gom cụm (Clustering) tốt là gì?",
      "options": [
        "Độ tương đồng nội cụm (intra-cluster similarity) cao và độ tương đồng liên cụm (inter-cluster similarity) thấp",
        "Số lượng cụm phải bằng số lượng mẫu dữ liệu",
        "Mọi cụm phải có số lượng phần tử bằng nhau tuyệt đối",
        "Độ tương đồng nội cụm thấp và độ tương đồng liên cụm cao"
      ],
      "key": [
        0
      ],
      "source": "Chap8-Cluster Analysis.pptx & Chapter 5 - Clustering.pdf",
      "why": "Gom cụm nhằm tối đa hóa sự gắn kết giữa các điểm trong cùng một cụm (high intra-cluster similarity) và tối đa hóa sự tách biệt giữa các cụm khác nhau (low inter-cluster similarity)."
    },
    {
      "section": "7.2 Gom cụm phân hoạch (K-Means & K-Medoids)",
      "q": "Cho 5 điểm 3D (như bài tập đề thi cuối kỳ CO3029 HK222): P1(3,1,2), P2(0,2,1), P3(3,0,5), P4(1,1,1), P5(4,2,2). Dùng K-Means với k = 2, khoảng cách Euclid và hai tâm khởi tạo C1(1,0,0), C2(3,0,0). Sau bước gán cụm đầu tiên, các điểm thuộc cụm C1 và tâm mới của C1 là:",
      "options": [
        "C1 = {P2, P3, P4}, tâm mới C1 = (1.33, 1.0, 2.33)",
        "C1 = {P4}, tâm mới C1 = (1.0, 1.0, 1.0)",
        "C1 = {P2, P4}, tâm mới C1 = (0.5, 1.5, 1.0)",
        "C1 = {P1, P2, P4}, tâm mới C1 = (1.33, 1.33, 1.33)"
      ],
      "key": [
        2
      ],
      "source": "HK222_DM_Solution.pdf & Chap8-Cluster Analysis.pptx",
      "why": "Tính d²: P1→C1=9, C2=5 (C2); P2→C1=6, C2=14 (C1); P3→C1=29, C2=25 (C2); P4→C1=2, C2=6 (C1); P5→C1=17, C2=9 (C2). Vậy C1={P2, P4}, tâm mới = ((0+1)/2, (2+1)/2, (1+1)/2) = (0.5, 1.5, 1.0)."
    },
    {
      "section": "7.2 Gom cụm phân hoạch (K-Means & K-Medoids)",
      "q": "Hàm mục tiêu mà thuật toán K-Means cố gắng tối thiểu hóa là gì?",
      "options": [
        "Tổng số cặp điểm khác cụm",
        "Chỉ số Gini của các cụm",
        "Tổng khoảng cách từ tâm cụm này đến tâm cụm kia",
        "Tổng bình phương sai số khoảng cách từ mỗi điểm đến tâm cụm của nó (SSE = ∑∑ ||x - c_i||²)"
      ],
      "key": [
        3
      ],
      "source": "Chap8-Cluster Analysis.pptx & Chapter 5 - Clustering.pdf",
      "why": "K-Means tối thiểu hóa Within-Cluster Sum of Squared Errors (SSE), hội tụ tới cực tiểu cục bộ sau số bước hữu hạn."
    },
    {
      "section": "7.2 Gom cụm phân hoạch (K-Means & K-Medoids)",
      "q": "Những nhược điểm nào sau đây thuộc về thuật toán K-Means kinh điển? (Chọn nhiều đáp án đúng)",
      "options": [
        "Phải chỉ định trước số lượng cụm k",
        "Gặp khó khăn khi phát hiện các cụm có hình dạng phi cầu (non-convex), kích thước hoặc mật độ quá khác nhau",
        "Nhạy cảm với vị trí khởi tạo tâm cụm ban đầu (có thể rơi vào cực tiểu cục bộ) và nhạy cảm với ngoại biên (outliers)",
        "Độ phức tạp thời gian là O(n³) nên không thể chạy trên tập dữ liệu lớn"
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Chap8-Cluster Analysis.pptx",
      "why": "K-Means có độ phức tạp tuyến tính O(t·k·n) rất nhanh, nhưng có 3 nhược điểm kinh điển: phải biết trước k, nhạy với khởi tạo/ngoại biên, và kém với cụm phi cầu hoặc khác mật độ."
    },
    {
      "section": "7.2 Gom cụm phân hoạch (K-Means & K-Medoids)",
      "q": "Thuật toán K-Medoids (ví dụ PAM) khắc phục nhược điểm nào của K-Means?",
      "options": [
        "Chỉ chạy được trên dữ liệu 1 chiều",
        "Có tốc độ chạy nhanh hơn K-Means nhiều lần trên dữ liệu hàng triệu điểm",
        "Không cần chọn trước số cụm k",
        "Chọn một điểm dữ liệu thực tế làm đại diện cụm (medoid) thay vì giá trị trung bình, nhờ đó ít nhạy cảm hơn với nhiễu và ngoại biên"
      ],
      "key": [
        3
      ],
      "source": "Chap8-Cluster Analysis.pptx & Chapter 5 - Clustering.pdf",
      "why": "Medoid là đối tượng nằm trung tâm nhất trong cụm và tối thiểu hóa tổng khoảng cách tuyệt đối, nên rất vững trước outliers. Tuy nhiên PAM tốn chi phí O(k(n-k)²) chậm hơn K-Means."
    },
    {
      "section": "7.2 Gom cụm phân hoạch (K-Means & K-Medoids)",
      "q": "Phương pháp khuỷu tay (Elbow Method) được dùng trong K-Means để làm gì?",
      "options": [
        "Ước lượng số lượng cụm k hợp lý bằng cách vẽ SSE theo k và tìm điểm gãy nơi tốc độ giảm SSE bắt đầu chậm lại rõ rệt",
        "Tính xác suất một điểm thuộc nhiều cụm cùng lúc",
        "Xác định thứ tự trộn cụm trong biểu đồ cây Dendrogram",
        "Loại bỏ các thuộc tính có phương sai nhỏ"
      ],
      "key": [
        0
      ],
      "source": "Chap8-Cluster Analysis.pptx",
      "why": "Khi tăng k, SSE luôn giảm; tại điểm \"khuỷu tay\" (elbow), lợi ích giảm SSE từ việc thêm cụm mới giảm đột ngột, gợi ý giá trị k phù hợp."
    },
    {
      "section": "7.3 Gom cụm phân cấp (Hierarchical Clustering)",
      "q": "Sự khác biệt giữa gom cụm phân cấp kết tụ (Agglomerative) và phân chia (Divisive) là gì?",
      "options": [
        "Agglomerative đi từ trên xuống, còn Divisive đi từ dưới lên",
        "Divisive luôn yêu cầu chọn tham số Eps và MinPts",
        "Agglomerative đi từ dưới lên (bắt đầu mỗi điểm là 1 cụm rồi gộp dần); Divisive đi từ trên xuống (bắt đầu tất cả trong 1 cụm rồi tách dần)",
        "Agglomerative không thể biểu diễn bằng Dendrogram"
      ],
      "key": [
        2
      ],
      "source": "Chap8-Cluster Analysis.pptx & Chapter 5 - Clustering.pdf",
      "why": "Agglomerative là chiến lược bottom-up (phổ biến hơn, ví dụ AGNES), còn Divisive là top-down (ví dụ DIANA). Cả hai đều tạo cây phân cấp Dendrogram."
    },
    {
      "section": "7.3 Gom cụm phân cấp (Hierarchical Clustering)",
      "q": "Trong gom cụm phân cấp kết tụ, độ đo khoảng cách liên kết đơn (Single Linkage) định nghĩa khoảng cách giữa hai cụm C_i và C_j là gì, và dễ gây ra hiện tượng gì?",
      "options": [
        "Khoảng cách nhỏ nhất giữa hai điểm bất kỳ thuộc hai cụm; dễ gây ra hiệu ứng chuỗi (chaining effect) nối dài các cụm khác nhau qua vài điểm nhiễu",
        "Khoảng cách lớn nhất giữa hai điểm bất kỳ thuộc hai cụm; dễ tạo cụm hình cầu chặt",
        "Khoảng cách giữa hai tâm cụm; không bị ảnh hưởng bởi ngoại biên",
        "Khoảng cách trung bình giữa mọi cặp điểm thuộc hai cụm"
      ],
      "key": [
        0
      ],
      "source": "Chap8-Cluster Analysis.pptx",
      "why": "Single linkage = min d(p, q) với p ∈ C_i, q ∈ C_j. Nó có thể phát hiện cụm hình dạng kéo dài nhưng rất nhạy nhiễu và dễ gây chaining effect."
    },
    {
      "section": "7.3 Gom cụm phân cấp (Hierarchical Clustering)",
      "q": "Nhược điểm chung lớn nhất của các thuật toán gom cụm phân cấp thuần túy (như AGNES) là gì?",
      "options": [
        "Bắt buộc phải biết trước số cụm k trước khi bắt đầu xây dựng Dendrogram",
        "Một khi hai cụm đã được gộp (hoặc tách) thì không thể hoàn tác (undo), đồng thời chi phí tính toán và bộ nhớ cao (ít nhất O(n²))",
        "Không thể áp dụng cho dữ liệu số",
        "Chỉ tìm được tối đa 2 cụm"
      ],
      "key": [
        1
      ],
      "source": "Chap8-Cluster Analysis.pptx",
      "why": "Gom cụm phân cấp cổ điển không có cơ chế quay lui sửa quyết định gộp/tách sai và tốn O(n²) bộ nhớ cho ma trận khoảng cách (được cải thiện bởi các phương pháp như BIRCH, Chameleon)."
    },
    {
      "section": "7.4 Gom cụm dựa trên mật độ & mô hình",
      "q": "Trong thuật toán DBSCAN với hai tham số bán kính Eps và ngưỡng mật độ MinPts, một điểm p được gọi là Điểm lõi (Core point) khi nào?",
      "options": [
        "Trong vùng lân cận Eps của p có ít hơn MinPts điểm nhưng p nằm trong vùng Eps của một điểm lõi khác",
        "Trong vùng lân cận bán kính Eps của p có ít nhất MinPts điểm (bao gồm cả p)",
        "Không có điểm nào khác nằm trong vùng lân cận Eps của p",
        "p nằm ở vị trí trung bình tọa độ của toàn bộ tập dữ liệu"
      ],
      "key": [
        1
      ],
      "source": "Chap8-Cluster Analysis.pptx & Chapter 5 - Clustering.pdf",
      "why": "Core point có |N_Eps(p)| ≥ MinPts; Border point có |N_Eps(p)| < MinPts nhưng nằm trong N_Eps của một Core point; điểm không phải core cũng không phải border là Noise."
    },
    {
      "section": "7.4 Gom cụm dựa trên mật độ & mô hình",
      "q": "Những ưu điểm nổi bật nào của thuật toán DBSCAN so với K-Means? (Chọn nhiều đáp án đúng)",
      "options": [
        "Có khả năng phát hiện các cụm có hình dạng bất kỳ (phi cầu, hình lưỡi liềm, hình xoắn ốc)",
        "Không cần chỉ định trước số lượng cụm k",
        "Có cơ chế tự động nhận diện và tách riêng các điểm nhiễu / ngoại biên (Noise)",
        "Hoạt động cực tốt khi các cụm trong tập dữ liệu có mật độ chênh lệch nhau rất lớn mà chỉ dùng một cặp (Eps, MinPts)"
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Chap8-Cluster Analysis.pptx",
      "why": "DBSCAN mạnh ở cụm hình dạng tùy ý, không cần biết trước k, và kháng nhiễu tốt. Nhược điểm của nó chính là khó xử lý các cụm có mật độ thay đổi mạnh (được khắc phục bởi OPTICS)."
    },
    {
      "section": "7.4 Gom cụm dựa trên mật độ & mô hình",
      "q": "Trong gom cụm dựa trên mô hình xác suất như Mô hình hỗn hợp Gauss (GMM - Gaussian Mixture Model), thuật toán EM (Expectation-Maximization) thực hiện gom cụm mềm (soft clustering) như thế nào?",
      "options": [
        "Bước E dựng cây FP-Tree; Bước M sinh luật kết hợp",
        "Bước E tính Entropy; Bước M cắt tỉa cây quyết định",
        "Bước E ước lượng xác suất (trách nhiệm) mỗi điểm thuộc từng phân phối cụm; Bước M cập nhật tham số (trung bình, hiệp phương sai, trọng số) của các phân phối để cực đại hóa hàm hợp lý",
        "Bước E gán cứng mỗi điểm vào 1 cụm duy nhất bằng khoảng cách Manhattan; Bước M xóa các điểm nhiễu"
      ],
      "key": [
        2
      ],
      "source": "Chap9-Cluster analysis advanced.pptx & Chapter 5 - Clustering.pdf",
      "why": "GMM/EM biểu diễn mỗi cụm bằng một phân phối Gauss; mỗi điểm có xác suất thuộc các cụm khác nhau (soft clustering), luân phiên bước E và bước M đến khi hội tụ."
    },
    {
      "section": "7.5 Đánh giá chất lượng cụm",
      "q": "Một điểm dữ liệu i có khoảng cách trung bình tới các điểm khác trong cùng cụm là a(i) = 2 và khoảng cách trung bình nhỏ nhất tới các điểm thuộc cụm láng giềng gần nhất là b(i) = 8. Hệ số Silhouette s(i) của điểm i bằng bao nhiêu?",
      "options": [
        "-0.75",
        "0.25",
        "0.60",
        "0.75"
      ],
      "key": [
        3
      ],
      "source": "Chap8-Cluster Analysis.pptx",
      "why": "s(i) = (b(i) - a(i)) / max(a(i), b(i)) = (8 - 2) / max(2, 8) = 6 / 8 = 0.75. Giá trị s(i) ∈ [-1, 1] càng gần 1 chứng tỏ điểm i được gom cụm rất tốt."
    },
    {
      "section": "7.1 Bài tập nâng cao · K-Means: Cập nhật tâm cụm & Tính SSE",
      "q": "Cho 4 điểm dữ liệu 2D: P1(0, 0), P2(0, 2), P3(4, 0), P4(4, 2). Chạy thuật toán K-Means với K = 2, khoảng cách Euclid và tâm cụm khởi tạo C1(0, 0), C2(4, 0). Sau bước gán cụm đầu tiên và cập nhật lại tọa độ hai tâm cụm mới, tọa độ hai tâm cụm mới và tổng bình phương sai số SSE tương ứng bằng bao nhiêu?",
      "options": [
        "C1_new = (0, 1), C2_new = (4, 1); SSE = 4",
        "C1_new = (0, 1), C2_new = (4, 1); SSE = 8",
        "C1_new = (2, 0), C2_new = (2, 2); SSE = 16",
        "C1_new = (0, 1), C2_new = (4, 1); SSE = 2"
      ],
      "key": [
        0
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 7",
      "why": "1) Gán cụm với C1(0, 0) và C2(4, 0):\n- P1(0,0) cách C1 = 0, cách C2 = 4 → cụm 1.\n- P2(0,2) cách C1 = 2, cách C2 = √20 ≈ 4.47 → cụm 1.\n- P3(4,0) cách C1 = 4, cách C2 = 0 → cụm 2.\n- P4(4,2) cách C1 = √20, cách C2 = 2 → cụm 2.\n2) Cập nhật tâm cụm mới:\n- C1_new = ((0+0)/2, (0+2)/2) = (0, 1).\n- C2_new = ((4+4)/2, (0+2)/2) = (4, 1).\n3) Tính SSE = ∑||x - C||²:\n- Cụm 1: ||P1 - C1_new||² + ||P2 - C1_new||² = (0² + (-1)²) + (0² + 1²) = 1 + 1 = 2.\n- Cụm 2: ||P3 - C2_new||² + ||P4 - C2_new||² = (0² + (-1)²) + (0² + 1²) = 1 + 1 = 2.\n- Tổng SSE = 2 + 2 = 4.",
      "level": "advanced"
    },
    {
      "section": "7.2 Bài tập nâng cao · DBSCAN: Phân loại điểm Core, Border & Noise",
      "q": "Cho 5 điểm dữ liệu nằm trên trục 1 chiều: A = 1, B = 2, C = 3, D = 5, E = 9. Chạy thuật toán DBSCAN với tham số eps = 2 và MinPts = 3 (vùng lân cận N_eps(p) tính cả chính điểm p). Phân loại chính xác các điểm thành Core (điểm lõi), Border (điểm biên) và Noise (điểm nhiễu) là:",
      "options": [
        "Core: {A, B, C, D}; Border: ∅; Noise: {E}",
        "Core: {B, C}; Border: {A, D}; Noise: {E}",
        "Core: {A, B, C}; Border: {D}; Noise: {E}",
        "Core: {A, B, C}; Border: ∅; Noise: {D, E}"
      ],
      "key": [
        2
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 7",
      "why": "Tìm vùng lân cận bán kính eps = 2 (khoảng cách |x - y| ≤ 2) cho từng điểm:\n- N_2(A=1) = {A(1), B(2), C(3)} → 3 điểm ≥ MinPts(3) ⇒ Core.\n- N_2(B=2) = {A(1), B(2), C(3)} → 3 điểm ≥ 3 ⇒ Core.\n- N_2(C=3) = {A(1), B(2), C(3), D(5)} → 4 điểm ≥ 3 ⇒ Core.\n- N_2(D=5) = {C(3), D(5)} → 2 điểm < 3 (không phải Core), nhưng D thuộc N_2(C) với C là Core ⇒ Border.\n- N_2(E=9) = {E(9)} → 1 điểm < 3 và không nằm trong lân cận của bất kỳ điểm Core nào ⇒ Noise.\nKết luận: Core = {A, B, C}, Border = {D}, Noise = {E}.",
      "level": "advanced"
    },
    {
      "section": "7.3 Bài tập nâng cao · Gom cụm phân cấp: Single, Complete & Average Linkage",
      "q": "Trong thuật toán gom cụm phân cấp hợp nhất (Agglomerative Hierarchical Clustering) trên trục 1D với khoảng cách Euclid d(x, y) = |x − y|, xét hai cụm C1 = {1, 3} và C2 = {6, 10}. Khoảng cách giữa C1 và C2 theo 3 tiêu chuẩn Single Linkage, Complete Linkage và Average Linkage lần lượt là:",
      "options": [
        "Single = 3; Complete = 9; Average = 6",
        "Single = 3; Complete = 7; Average = 5",
        "Single = 5; Complete = 9; Average = 7",
        "Single = 3; Complete = 9; Average = 5.5"
      ],
      "key": [
        0
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 7",
      "why": "Tính khoảng cách của tất cả 4 cặp điểm giữa C1 và C2:\n- d(1, 6) = 5; d(1, 10) = 9; d(3, 6) = 3; d(3, 10) = 7.\n- Single Linkage (min): min(5, 9, 3, 7) = 3.\n- Complete Linkage (max): max(5, 9, 3, 7) = 9.\n- Average Linkage (trung bình mọi cặp): (5 + 9 + 3 + 7) / 4 = 24 / 4 = 6.",
      "level": "advanced"
    },
    {
      "section": "7.4 Bài tập nâng cao · Hệ số Silhouette & So sánh K-Means vs DBSCAN",
      "q": "Cho điểm dữ liệu x thuộc cụm C1 có khoảng cách trung bình tới các điểm khác trong cùng cụm C1 là a(x) = 2, và khoảng cách trung bình tới các điểm thuộc cụm lân cận gần nhất C2 là b(x) = 8. Xét hệ số Silhouette và đặc tính thuật toán gom cụm, những phát biểu nào sau đây là ĐÚNG? (Chọn tất cả đáp án đúng)",
      "options": [
        "Hệ số Silhouette của điểm x là s(x) = (8 − 2) / max(2, 8) = 0.75, cho thấy điểm x được gom cụm khá tốt.",
        "Hệ số Silhouette của điểm x là s(x) = (2 − 8) / 8 = −0.75, cho thấy điểm x bị gán sai cụm.",
        "DBSCAN có thể phát hiện các cụm hình dạng bất kỳ (phi lồi, hình lưỡi liềm) và tự động tách nhiễu, trong khi K-Means giả định cụm dạng cầu/lồi và nhạy cảm với ngoại biên.",
        "Thuật toán K-Means luôn hội tụ về nghiệm tối ưu toàn cục (global optimum) duy nhất bất kể cách khởi tạo tâm cụm ban đầu."
      ],
      "key": [
        0,
        2
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 7",
      "why": "Đáp án 0 đúng: s(x) = (b(x) - a(x)) / max(a(x), b(x)) = (8 - 2) / 8 = 0.75 (gần +1 là gom cụm tốt). Đáp án 2 đúng: đây là ưu điểm nổi bật của gom cụm dựa trên mật độ (DBSCAN) so với gom cụm phân hoạch dựa trên tâm (K-Means). Đáp án 1 tính ngược dấu. Đáp án 3 sai vì K-Means chỉ đảm bảo hội tụ về cực tiểu cục bộ (local optimum) phụ thuộc vào tâm khởi tạo (nên cần K-Means++ hoặc chạy nhiều lần).",
      "level": "advanced"
    },
    {
      "section": "8.1 Phát hiện ngoại biên (Outlier Detection)",
      "q": "Một nhiệt độ 28°C ở TP.HCM là bình thường, nhưng nhiệt độ 28°C vào giữa mùa đông tại Bắc Cực lại là bất thường. Đây là ví dụ của loại ngoại biên (outlier) nào?",
      "options": [
        "Nhiễu đo lường ngẫu nhiên (Random Measurement Noise)",
        "Ngoại biên tập thể (Collective Outlier)",
        "Ngoại biên toàn cục (Global / Point Outlier)",
        "Ngoại biên theo ngữ cảnh (Contextual / Conditional Outlier)"
      ],
      "key": [
        3
      ],
      "source": "Chap11-Outlier detection.pptx",
      "why": "Ngoại biên ngữ cảnh là đối tượng chỉ bất thường khi xét trong một bối cảnh cụ thể (ở đây là thuộc tính ngữ cảnh: thời gian = mùa đông, vị trí = Bắc Cực)."
    },
    {
      "section": "8.1 Phát hiện ngoại biên (Outlier Detection)",
      "q": "Trong phát hiện ngoại biên, \"Ngoại biên tập thể\" (Collective Outlier) được hiểu là gì?",
      "options": [
        "Các giá trị bị thiếu tập trung ở cùng một cột",
        "Một điểm dữ liệu duy nhất có giá trị lớn gấp 100 lần trung bình",
        "Toàn bộ các điểm nằm ở biên của một cụm K-Means",
        "Một tập con các đối tượng dữ liệu mà từng đối tượng riêng lẻ có thể không bất thường, nhưng cả tập hợp cùng xuất hiện lại lệch hẳn so với phần còn lại của tập dữ liệu"
      ],
      "key": [
        3
      ],
      "source": "Chap11-Outlier detection.pptx",
      "why": "Ví dụ kinh điển của Collective Outlier: một loạt lệnh dừng máy đồng thời của hàng trăm máy tính trong mạng (tấn công DDoS) hoặc một đoạn nhịp tim phẳng bất thường trên điện tâm đồ."
    },
    {
      "section": "8.1 Phát hiện ngoại biên (Outlier Detection)",
      "q": "Áp dụng quy tắc Boxplot (1.5 × IQR) cho tập dữ liệu có Q1 = 8, Q3 = 20 (IQR = 12). Ngưỡng trên (upper fence) để nhận diện ngoại biên là bao nhiêu?",
      "options": [
        "44",
        "26",
        "32",
        "38"
      ],
      "key": [
        3
      ],
      "source": "Chap11-Outlier detection.pptx & Chap2-Data.pptx",
      "why": "Ngưỡng trên = Q3 + 1.5 × IQR = 20 + 1.5 × 12 = 20 + 18 = 38. Mọi giá trị > 38 (hoặc < Q1 - 1.5×IQR = -10) được xem là ngoại biên tiềm năng."
    },
    {
      "section": "8.1 Phát hiện ngoại biên (Outlier Detection)",
      "q": "Ưu điểm chính của phương pháp phát hiện ngoại biên dựa trên mật độ cục bộ LOF (Local Outlier Factor) so với phương pháp dựa trên khoảng cách toàn cục là gì?",
      "options": [
        "LOF so sánh mật độ cục bộ của một điểm với mật độ của các láng giềng xung quanh nó, nên phát hiện hiệu quả ngoại biên ngay cả khi dữ liệu có các cụm mật độ không đồng đều",
        "LOF giả định toàn bộ dữ liệu tuân theo phân phối chuẩn đơn biến",
        "LOF không cần tính khoảng cách giữa các điểm dữ liệu",
        "LOF chỉ gán nhãn nhị phân 0/1 mà không cho điểm số bất thường"
      ],
      "key": [
        0
      ],
      "source": "Chap11-Outlier detection.pptx",
      "why": "Một điểm gần cụm mật độ rất dày có thể có khoảng cách tuyệt đối nhỏ hơn khoảng cách bên trong cụm thưa, nhưng LOF vẫn phát hiện được nó là ngoại biên cục bộ nhờ tỉ số mật độ (LOF >> 1)."
    },
    {
      "section": "8.1 Phát hiện ngoại biên (Outlier Detection)",
      "q": "Nguyên lý hoạt động cốt lõi của thuật toán Isolation Forest trong phát hiện ngoại biên là gì?",
      "options": [
        "Xây dựng mô hình hồi quy tuyến tính và loại bỏ điểm có sai số nhỏ nhất",
        "Tìm tập mục phổ biến rồi xem các mục có support cao là ngoại biên",
        "Gom cụm toàn bộ dữ liệu bằng K-Means với k = 2",
        "Các điểm ngoại biên ít và khác biệt nên dễ bị cô lập hơn — tức có độ dài đường đi trung bình từ gốc đến lá ngắn hơn nhiều trong các cây phân hoạch ngẫu nhiên"
      ],
      "key": [
        3
      ],
      "source": "Chap11-Outlier detection.pptx",
      "why": "Isolation Forest phân chia không gian ngẫu nhiên bằng tập hợp các Isolation Trees; điểm bất thường cần rất ít nhát cắt ngẫu nhiên để bị tách riêng (path length ngắn)."
    },
    {
      "section": "8.2 Học sâu trong Khai phá dữ liệu",
      "q": "Kiến trúc mạng học sâu nào sau đây phù hợp nhất với từng loại dữ liệu tương ứng? (Chọn nhiều đáp án đúng)",
      "options": [
        "Mạng tích chập (CNN) phù hợp cho dữ liệu hình ảnh và dữ liệu dạng lưới không gian nhờ cơ chế chia sẻ trọng số và trích xuất đặc trưng cục bộ",
        "Perceptron một lớp giải quyết hoàn hảo mọi bài toán phân tách phi tuyến như hàm XOR",
        "Mạng hồi quy (RNN / LSTM) và Transformer phù hợp cho dữ liệu chuỗi, văn bản và chuỗi thời gian",
        "Autoencoder phù hợp cho giảm chiều phi tuyến, học biểu diễn và phát hiện bất thường thông qua sai số tái tạo (reconstruction error)"
      ],
      "key": [
        0,
        2,
        3
      ],
      "source": "Chap10- DeepLearning.pptx",
      "why": "CNN cho ảnh/lưới, RNN/LSTM/Transformer cho chuỗi, Autoencoder cho nén & anomaly detection. Perceptron một lớp chỉ phân tách tuyến tính nên không giải được bài toán XOR."
    },
    {
      "section": "8.2 Học sâu trong Khai phá dữ liệu",
      "q": "Tại sao hàm kích hoạt ReLU (f(x) = max(0, x)) thường được ưa chuộng hơn Sigmoid ở các lớp ẩn của mạng nơ-ron sâu (Deep Neural Networks)?",
      "options": [
        "Giúp giảm thiểu hiện tượng triệt tiêu đạo hàm (vanishing gradient) ở miền dương và tính toán nhanh hơn Sigmoid",
        "ReLU không bao giờ bị vấn đề nơ-ron chết (dying ReLU)",
        "Đầu ra của ReLU luôn nằm trong khoảng (0, 1) nên biểu diễn trực tiếp xác suất",
        "ReLU giúp mạng không cần dùng thuật toán lan truyền ngược"
      ],
      "key": [
        0
      ],
      "source": "Chap10- DeepLearning.pptx",
      "why": "Hàm Sigmoid có đạo hàm tối đa chỉ 0.25 và tiến về 0 ở hai đầu bão hòa, gây vanishing gradient khi mạng sâu. ReLU có đạo hàm bằng 1 với x > 0 nên lan truyền gradient hiệu quả hơn nhiều."
    },
    {
      "section": "8.2 Học sâu trong Khai phá dữ liệu",
      "q": "Kỹ thuật Dropout trong huấn luyện mạng nơ-ron sâu hoạt động như thế nào và có mục đích gì?",
      "options": [
        "Tăng tốc độ học (learning rate) lên gấp đôi sau mỗi epoch",
        "Ngẫu nhiên tắt (đặt đầu ra bằng 0) một tỉ lệ nơ-ron ở mỗi bước huấn luyện nhằm giảm sự đồng phụ thuộc giữa các nơ-ron và chống Overfitting",
        "Loại bỏ hoàn toàn lớp đầu ra của mạng",
        "Xóa vĩnh viễn 50% dữ liệu huấn luyện trước khi bắt đầu"
      ],
      "key": [
        1
      ],
      "source": "Chap10- DeepLearning.pptx",
      "why": "Dropout là một kỹ thuật điều chuẩn hiệu quả giúp mạng học các đặc trưng vững chắc hơn, tương đương xấp xỉ tổ hợp (ensemble) nhiều mạng con chia sẻ trọng số."
    },
    {
      "section": "8.3 Phát triển ứng dụng, Chuẩn KPDL & Xu hướng nghiên cứu",
      "q": "Chuẩn PMML (Predictive Model Markup Language) trong phát triển ứng dụng khai phá dữ liệu được dùng để làm gì?",
      "options": [
        "Chuẩn dựa trên XML cho phép mô tả và trao đổi các mô hình dự đoán/khai phá dữ liệu giữa các hệ thống và công cụ khác nhau",
        "Ngôn ngữ truy vấn thay thế hoàn toàn SQL trong kho dữ liệu",
        "Giao thức nén ảnh cho thị giác máy tính",
        "Thuật toán phân cụm dữ liệu trên mạng xã hội"
      ],
      "key": [
        0
      ],
      "source": "DCMH.CO3029 (Chương 7: Các chuẩn dành cho khai phá dữ liệu)",
      "why": "PMML (do DMG phát triển) là chuẩn mở dựa trên XML cho phép huấn luyện mô hình trên một nền tảng (như Python/R/Spark) và triển khai sang nền tảng khác dễ dàng."
    },
    {
      "section": "8.3 Phát triển ứng dụng, Chuẩn KPDL & Xu hướng nghiên cứu",
      "q": "Trong bài toán khai phá văn bản (Text Mining), phương pháp nhúng từ Word2Vec (CBOW / Skip-gram) khác gì so với biểu diễn One-Hot Encoding?",
      "options": [
        "One-Hot Encoding tính được phép toán ngữ nghĩa như King - Man + Woman ≈ Queen",
        "Word2Vec tạo vector nhị phân chỉ chứa duy nhất một số 1",
        "Word2Vec biểu diễn mỗi từ bằng vector dày đặc (dense vector) chiều thấp nắm bắt được ngữ nghĩa và ngữ cảnh (các từ gần nghĩa có độ tương tự cao), còn One-Hot tạo vector thưa chiều rất lớn và trực giao nhau",
        "Word2Vec không cần bất kỳ tập ngữ liệu văn bản nào để học"
      ],
      "key": [
        2
      ],
      "source": "Chap12-FutureTrends.pptx",
      "why": "One-Hot Encoding có chiều bằng kích thước từ vựng |V| và không phản ánh độ tương đồng ngữ nghĩa. Word2Vec học biểu diễn phân bố dày đặc dựa trên ngữ cảnh xuất hiện."
    },
    {
      "section": "8.3 Phát triển ứng dụng, Chuẩn KPDL & Xu hướng nghiên cứu",
      "q": "Những thách thức và xu hướng nghiên cứu hiện đại nào đang được quan tâm lớn trong Khai phá dữ liệu (theo Chương 8 Đề cương và Chap 12 Han et al.)? (Chọn nhiều đáp án đúng)",
      "options": [
        "Khai phá luồng dữ liệu thời gian thực (Stream Mining) với hiện tượng trôi khái niệm (Concept Drift)",
        "Khai phá dữ liệu bảo vệ quyền riêng tư (Privacy-Preserving Data Mining) và tính công bằng/giải thích được của mô hình (Explainable AI / Fairness)",
        "Loại bỏ hoàn toàn bước tiền xử lý dữ liệu vì mọi dữ liệu thực tế hiện nay đều sạch 100%",
        "Khai phá dữ liệu đồ thị quy mô lớn (Graph Mining / GNN) và dữ liệu đa phương thức (Multimodal)"
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "DCMH.CO3029 (Chương 8) & Chap12-FutureTrends.pptx",
      "why": "Quyền riêng tư, tính giải thích (khắc phục black-box như Note.txt Day 7), Graph/Multimodal mining và Stream mining/Concept drift đều là các hướng nghiên cứu trọng tâm hiện nay."
    },
    {
      "section": "8.3 Phát triển ứng dụng, Chuẩn KPDL & Xu hướng nghiên cứu",
      "q": "Khi lựa chọn thuật toán cho một ứng dụng khai phá dữ liệu thực tế (theo ghi chú bài giảng CO3029), quan điểm nào sau đây là ĐÚNG?",
      "options": [
        "Các thuật toán tiên tiến đã thay thế hoàn toàn mọi thuật toán truyền thống như cây quyết định hay hồi quy tuyến tính",
        "Chỉ cần đạt độ chính xác cao trên tập huấn luyện mà không cần đánh giá trên tập kiểm thử",
        "Luôn luôn dùng mạng học sâu nhiều trăm lớp kể cả khi dữ liệu dạng bảng chỉ có 200 dòng",
        "Không có một thuật toán duy nhất nào tốt nhất cho mọi bài toán (No Free Lunch); cần chọn phương pháp truyền thống hay tiên tiến phù hợp với đặc thù dữ liệu, yêu cầu diễn giải và bài toán cụ thể"
      ],
      "key": [
        3
      ],
      "source": "Note.txt (Day 7) & DCMH.CO3029 (L.O.4.2)",
      "why": "Như thầy nhấn mạnh trên lớp (Note.txt Day 7): \"Algorithm tiên tiến, truyền thống phải phù hợp với từng bài toán. Không phương pháp nào thay thế được nhau\" (đặc biệt khi cần tính giải thích vs mô hình hộp đen)."
    },
    {
      "section": "8.1 Bài tập nâng cao · Phát hiện ngoại biên cục bộ (LOF) vs Toàn cục",
      "q": "Một tập dữ liệu 2D gồm hai cụm có mật độ rất khác nhau: cụm C1 rất dày đặc (khoảng cách giữa các điểm ~0.1) và cụm C2 rất thưa (khoảng cách giữa các điểm ~2.0). Điểm p nằm cách biên cụm C1 một khoảng 0.8 (mật độ khả đạt cục bộ lrd(p) thấp hơn rất nhiều so với các láng giềng trong C1), nhưng khoảng cách 0.8 này vẫn nhỏ hơn khoảng cách nội cụm của C2. Nhận định nào sau đây là ĐÚNG khi phát hiện ngoại biên p?",
      "options": [
        "Phương pháp dựa trên khoảng cách toàn cục (Global distance-based) dễ bỏ sót p vì khoảng cách từ p tới láng giềng (0.8) nhỏ hơn khoảng cách nội cụm của C2 (2.0); trong khi LOF (Local Outlier Factor) phát hiện được p là ngoại biên cục bộ với giá trị LOF(p) >> 1.",
        "LOF sẽ cho giá trị LOF(p) ≈ 0 vì p nằm gần cụm C1 có mật độ cao.",
        "Chỉ cần dùng Z-score 1 chiều cho từng trục tọa độ là chắc chắn phát hiện được mọi ngoại biên cục bộ như p.",
        "Isolation Forest không thể hoạt động trên dữ liệu nhiều chiều vì nó dựa trên tính khoảng cách Euclid từng cặp điểm."
      ],
      "key": [
        0
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 8",
      "why": "LOF so sánh mật độ khả đạt cục bộ (local reachability density) của điểm p với trung bình mật độ cục bộ của k láng giềng gần nhất: LOF(p) = [mean(lrd(o))] / lrd(p). Vì các láng giềng của p nằm trong cụm dày đặc C1 (lrd rất lớn) còn lrd(p) nhỏ hơn nhiều, nên LOF(p) >> 1 → phát hiện chính xác ngoại biên cục bộ. Ngược lại, ngưỡng khoảng cách toàn cục thất bại khi dữ liệu có nhiều cụm với mật độ khác nhau. Isolation Forest hoạt động bằng cách chia cắt ngẫu nhiên không dùng khoảng cách nên rất hiệu quả ở chiều cao.",
      "level": "advanced"
    },
    {
      "section": "8.2 Bài tập nâng cao · Kiến trúc CNN: Kích thước đầu ra & Số tham số",
      "q": "Một ảnh màu đầu vào có kích thước 32 × 32 × 3 đi qua một lớp tích chập Conv2D gồm 16 bộ lọc (filters), mỗi bộ lọc kích thước 5 × 5, padding P = 2, stride S = 1 (có sử dụng 1 tham số bias cho mỗi bộ lọc). Kích thước khối đầu ra (Output Feature Map) và tổng số tham số học được của lớp Conv2D này lần lượt là:",
      "options": [
        "Kích thước 28 × 28 × 16; Số tham số = 1.200",
        "Kích thước 32 × 32 × 16; Số tham số = 1.216",
        "Kích thước 32 × 32 × 16; Số tham số = 416",
        "Kích thước 30 × 30 × 16; Số tham số = 1.216"
      ],
      "key": [
        1
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 8",
      "why": "1) Kích thước không gian đầu ra: H_out = W_out = ⌊(W - K + 2P) / S⌋ + 1 = ⌊(32 - 5 + 2×2) / 1⌋ + 1 = 31 + 1 = 32. Với 16 bộ lọc, khối đầu ra có kích thước 32 × 32 × 16.\n2) Tổng số tham số học được: mỗi bộ lọc có kích thước 5 × 5 × 3 (chiều sâu bằng số kênh đầu vào = 3) cộng 1 bias = 75 + 1 = 76 tham số. Với 16 bộ lọc: 76 × 16 = 1.216 tham số.",
      "level": "advanced"
    },
    {
      "section": "8.3 Bài tập nâng cao · Debugging Deep Learning: Vanishing Gradient, BatchNorm & Dropout",
      "q": "Khi huấn luyện một mạng nơ-ron sâu 20 lớp dùng hàm kích hoạt Sigmoid, kỹ sư thấy gradient ở các lớp đầu tiến sát về 0 khiến trọng số gần như không cập nhật (Vanishing Gradient), đồng thời ở các lớp Fully Connected phía cuối xuất hiện hiện tượng overfitting. Những biện pháp khắc phục thực tế nào sau đây là ĐÚNG? (Chọn tất cả đáp án đúng)",
      "options": [
        "Thay hàm kích hoạt Sigmoid bằng ReLU (hoặc LeakyReLU) kết hợp khởi tạo trọng số He và dùng Batch Normalization / Residual Connections để ổn định luồng gradient.",
        "Áp dụng Dropout trong quá trình huấn luyện để tắt ngẫu nhiên một tỷ lệ nơ-ron giúp giảm đồng thích nghi (co-adaptation) và chống overfitting; khi suy luận (inference) phải tắt Dropout (dùng toàn bộ mạng đã scale chuẩn).",
        "Tăng số lượng lớp Sigmoid từ 20 lên 50 lớp để mạng có độ sâu lớn hơn giúp gradient tự khuếch đại ngược về lớp đầu.",
        "Giữ nguyên Dropout ở trạng thái bật ngẫu nhiên trong giai đoạn kiểm thử (evaluation/production) để tăng độ chính xác cố định của dự báo."
      ],
      "key": [
        0,
        1
      ],
      "source": "CO3029 · Bài tập nâng cao · Chương 8",
      "why": "Đáp án 0 đúng: đạo hàm cực đại của Sigmoid chỉ là 0.25 nên qua 20 lớp tích đạo hàm bị triệt tiêu (0.25^20 ≈ 10^-12); ReLU (đạo hàm = 1 ở miền dương), BatchNorm và Skip/Residual connections giải quyết triệt để Vanishing Gradient. Đáp án 1 đúng: Dropout là kỹ thuật regularization chuẩn ở pha training và phải tắt (model.eval()) ở pha inference (ngoại trừ kỹ thuật ước lượng bất định MC Dropout). Đáp án 2 làm vanishing gradient tệ hơn, đáp án 3 sai chuẩn triển khai.",
      "level": "advanced"
    }
  ]
};
