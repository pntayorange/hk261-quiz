// Auto-generated quiz data for CO3065 - Công nghệ phần mềm nâng cao
window.QUIZ_SUBJECTS = window.QUIZ_SUBJECTS || {};
window.QUIZ_SUBJECTS["CO3065"] = {
  "code": "CO3065",
  "shortName": "CNPM NC",
  "title": "Công nghệ phần mềm nâng cao",
  "titles": {
    "0": "Tất cả chương",
    "1": "Hệ thống tin cậy (Dependable Systems)",
    "2": "Kỹ nghệ độ tin cậy (Reliability Engineering)",
    "3": "Kỹ nghệ an toàn (Safety Engineering)",
    "4": "Kỹ nghệ bảo mật (Security Engineering)",
    "5": "Kỹ nghệ phục hồi (Resilience Engineering)",
    "6": "Phát triển phần mềm Agile & Scrum"
  },
  "bank": [
    {
      "section": "1.1 Khái niệm & Thuộc tính tin cậy",
      "q": "Độ tin cậy tổng thể (Dependability) của một hệ thống máy tính phản ánh điều gì là cốt lõi nhất?",
      "options": [
        "Tốc độ xử lý tối đa và thông lượng dữ liệu của hệ thống trên mỗi đơn vị thời gian",
        "Chi phí phát triển và bảo trì hệ thống thấp hơn ngân sách dự kiến",
        "Số lượng tính năng mới được phát hành trong mỗi chu kỳ phát triển",
        "Mức độ tin tưởng của người dùng rằng hệ thống sẽ hoạt động đúng như mong đợi và không gặp sự cố trong sử dụng bình thường"
      ],
      "key": [
        3
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 3)",
      "why": "Theo Sommerville (Ch10, Slide 3), dependability phản ánh mức độ tin tưởng (degree of trust) và sự tự tin của người dùng rằng hệ thống vận hành đúng mong đợi và không bị lỗi khi sử dụng bình thường."
    },
    {
      "section": "1.1 Khái niệm & Thuộc tính tin cậy",
      "q": "Trong các hệ thống kỹ thuật – xã hội (sociotechnical systems), nguyên nhân đơn lẻ lớn nhất gây ra sự cố hệ thống (system failures) hiện nay thường là gì?",
      "options": [
        "Lỗi phần cứng do linh kiện hết tuổi thọ tự nhiên",
        "Lỗi vận hành (Operational failure) do sai sót của con người trong quá trình vận hành",
        "Lỗi trình biên dịch khi dịch mã nguồn sang mã máy",
        "Lỗi mất điện cục bộ tại trung tâm dữ liệu"
      ],
      "key": [
        1
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 5)",
      "why": "Slide 5 chia nguyên nhân lỗi thành 3 loại (Hardware, Software, Operational) và nhấn mạnh Operational failure (sai sót của người vận hành) hiện là nguyên nhân đơn lẻ lớn nhất trong các hệ thống kỹ thuật – xã hội."
    },
    {
      "section": "1.1 Khái niệm & Thuộc tính tin cậy",
      "q": "Năm thuộc tính chính (principal dependability properties) của một hệ thống tin cậy bao gồm những thuộc tính nào? (Chọn nhiều đáp án)",
      "options": [
        "Khả năng phục hồi (Resilience)",
        "Tính khả chuyển (Portability) và Hiệu năng CPU (CPU Throughput)",
        "Tính an toàn (Safety) và Tính bảo mật (Security)",
        "Tính sẵn sàng (Availability) và Độ tin cậy/chắc chắn (Reliability)"
      ],
      "key": [
        0,
        2,
        3
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 8-9)",
      "why": "5 thuộc tính chính của Dependability gồm: Availability, Reliability, Safety, Security và Resilience. Portability và CPU Throughput không thuộc 5 thuộc tính chính này."
    },
    {
      "section": "1.1 Khái niệm & Thuộc tính tin cậy",
      "q": "Phát biểu nào mô tả chính xác nhất sự khác biệt giữa tính sẵn sàng (Availability) và độ chắc chắn/tin cậy (Reliability)?",
      "options": [
        "Availability đo khả năng chống tấn công mạng, còn Reliability đo khả năng tránh gây thương tích cho con người",
        "Availability luôn bằng 1 trừ đi Reliability",
        "Availability chỉ áp dụng cho phần cứng, còn Reliability chỉ áp dụng cho phần mềm",
        "Availability là xác suất hệ thống đang hoạt động và cung cấp dịch vụ tại một thời điểm; Reliability là xác suất hệ thống cung cấp dịch vụ chính xác như người dùng mong đợi"
      ],
      "key": [
        3
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 8)",
      "why": "Availability phản ánh xác suất hệ thống đang chạy (up and running) và phục vụ được, còn Reliability phản ánh xác suất hệ thống cung cấp đúng dịch vụ theo kỳ vọng."
    },
    {
      "section": "1.1 Khái niệm & Thuộc tính tin cậy",
      "q": "Những thuộc tính nào sau đây thuộc nhóm 'thuộc tính tin cậy khác' (Other dependability properties) ngoài 5 thuộc tính chính? (Chọn nhiều đáp án)",
      "options": [
        "Khả năng bảo trì (Maintainability)",
        "Khả năng nén dữ liệu (Data compression)",
        "Khả năng sửa chữa (Repairability)",
        "Khả năng dung thứ lỗi đầu vào (Error tolerance)"
      ],
      "key": [
        0,
        2,
        3
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 10)",
      "why": "Slide 10 liệt kê 3 thuộc tính tin cậy bổ sung: Repairability (mức độ có thể sửa khi lỗi), Maintainability (thích nghi yêu cầu mới) và Error tolerance (tránh/chịu lỗi nhập liệu của người dùng)."
    },
    {
      "section": "1.1 Khái niệm & Thuộc tính tin cậy",
      "q": "Vì sao chi phí đạt được độ tin cậy (dependability costs) thường tăng theo hàm mũ khi mức yêu cầu tin cậy tăng lên? (Chọn nhiều đáp án)",
      "options": [
        "Phải tăng cường kiểm thử và thẩm định (validation) để thuyết phục khách hàng và cơ quan quản lý",
        "Phải sử dụng các kỹ thuật phát triển và phần cứng đắt đỏ hơn để đạt mức tin cậy cao",
        "Vì chi phí bản quyền hệ điều hành thương mại tăng gấp đôi mỗi năm",
        "Vì mọi hệ thống tin cậy đều bắt buộc viết lại hoàn toàn bằng hợp ngữ (Assembly)"
      ],
      "key": [
        0,
        1
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 14-16)",
      "why": "Slide 14 chỉ ra đúng 2 lý do khiến chi phí tăng theo hàm mũ: (1) kỹ thuật phát triển và phần cứng đắt hơn, và (2) khối lượng kiểm thử/thẩm định tăng mạnh để chứng minh với khách hàng và cơ quan quản lý."
    },
    {
      "section": "1.2 Hệ thống kỹ thuật – xã hội (STS)",
      "q": "Trong ngăn xếp hệ thống kỹ thuật – xã hội (Sociotechnical Systems Stack - STS), thứ tự các tầng từ dưới lên trên (từ phần cứng đến cấp xã hội) nào sau đây là đúng?",
      "options": [
        "Equipment → Application systems → Operating system → Business processes → Communications & data management → Society → Organizations",
        "Operating system → Equipment → Application systems → Communications & data management → Organizations → Business processes → Society",
        "Equipment → Operating system → Communications & data management → Application systems → Business processes → Organizations → Society",
        "Society → Organizations → Business processes → Application systems → Communications & data management → Operating system → Equipment"
      ],
      "key": [
        2
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 19-21)",
      "why": "Ngăn xếp STS từ thấp đến cao gồm 7 tầng: Equipment, Operating system, Communications & data management (middleware), Application systems, Business processes, Organizations và Society."
    },
    {
      "section": "1.2 Hệ thống kỹ thuật – xã hội (STS)",
      "q": "Khi thiết kế hệ thống tin cậy theo quan điểm tổng thể (holistic system design) trên ngăn xếp STS, phát biểu nào sau đây là ĐÚNG?",
      "options": [
        "Các tầng trong STS hoàn toàn độc lập để tránh tương tác lẫn nhau",
        "Thay đổi ở một tầng (ví dụ luật pháp ở tầng Society) có thể lan truyền xuống quy trình nghiệp vụ và phần mềm ứng dụng",
        "Cơ quan quản lý (regulator) chỉ chứng nhận mã nguồn phần mềm, không quan tâm đến phần cứng hay quy trình vận hành",
        "Lỗi phần mềm chỉ cần được xử lý trong tầng Application mà không bao giờ chịu ảnh hưởng từ tầng lân cận"
      ],
      "key": [
        1
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 22, 25)",
      "why": "Slide 22 nhấn mạnh các tầng STS có tương tác và phụ thuộc lẫn nhau (changes ripple through other levels), đồng thời Slide 25 khẳng định quy định tuân thủ áp dụng cho toàn bộ hệ thống kỹ thuật – xã hội."
    },
    {
      "section": "1.2 Hệ thống kỹ thuật – xã hội (STS)",
      "q": "Những loại hệ thống nào thường là hệ thống chịu sự quản lý/chứng nhận bắt buộc (regulated systems) trước khi đưa vào vận hành? (Chọn nhiều đáp án)",
      "options": [
        "Thiết bị y tế (Medical devices)",
        "Hệ thống kiểm soát không lưu (Air traffic control systems)",
        "Ứng dụng ghi chú cá nhân ngoại tuyến",
        "Hệ thống điện hạt nhân (Nuclear systems)"
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 24)",
      "why": "Slide 24 liệt kê các hệ thống chịu sự phê duyệt của cơ quan quản lý bên ngoài gồm: hệ thống hạt nhân, kiểm soát không lưu và thiết bị y tế; các hệ thống này phải lập hồ sơ an toàn/tin cậy (safety & dependability case)."
    },
    {
      "section": "1.3 Dự phòng và Đa dạng (Redundancy & Diversity)",
      "q": "Sự khác biệt cơ bản giữa Dự phòng (Redundancy) và Đa dạng (Diversity) trong hệ thống tin cậy là gì?",
      "options": [
        "Redundancy là duy trì nhiều hơn một phiên bản thành phần quan trọng để có bản dự phòng khi lỗi; Diversity là cung cấp cùng chức năng theo những cách khác nhau để chúng không lỗi theo cùng một kiểu",
        "Redundancy nhằm chống tấn công mạng, còn Diversity chỉ nhằm tăng tốc độ truy vấn cơ sở dữ liệu",
        "Redundancy chỉ dùng cho phần mềm, còn Diversity chỉ dùng cho phần cứng",
        "Redundancy làm giảm độ phức tạp hệ thống, còn Diversity làm giảm số lượng máy chủ"
      ],
      "key": [
        0
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 27) & FINAL-251 Q1",
      "why": "Slide 27 định nghĩa rõ: Redundancy giữ nhiều bản sao thành phần quan trọng làm backup; Diversity hiện thực cùng chức năng bằng nhiều cách khác nhau (ngôn ngữ, OS, thuật toán) nhằm tránh lỗi đồng thời (common-mode failures)."
    },
    {
      "section": "1.3 Dự phòng và Đa dạng (Redundancy & Diversity)",
      "q": "Ví dụ nào sau đây minh họa đúng cho tính Đa dạng (Diversity) nhằm phòng tránh lỗi chung (common-mode failure)? (Chọn nhiều đáp án)",
      "options": [
        "Kết hợp nhiều hoạt động V&V khác nhau như kiểm thử, thanh tra mã nguồn (inspection) và phân tích tĩnh để kiểm tra chéo",
        "Sao chép cùng một bản thực thi phần mềm giống hệt nhau lên hai máy chủ có cấu hình phần cứng và OS giống hệt nhau",
        "Hiện thực các thành phần dự phòng bằng các ngôn ngữ lập trình khác nhau để một lỗi trình biên dịch không ảnh hưởng đồng thời tới tất cả",
        "Triển khai các máy chủ khác nhau chạy trên các hệ điều hành khác nhau (ví dụ Windows và Linux) để tăng khả năng chống tấn công"
      ],
      "key": [
        0,
        2,
        3
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 27-29)",
      "why": "Đa dạng OS, đa dạng ngôn ngữ lập trình và đa dạng quy trình V&V đều là Diversity. Sao chép bản thực thi giống hệt nhau lên máy chủ có cấu hình và OS giống hệt nhau chỉ là Redundancy đồng nhất, vẫn dễ gặp common-mode failure."
    },
    {
      "section": "1.3 Dự phòng và Đa dạng (Redundancy & Diversity)",
      "q": "Nhược điểm chính khi bổ sung dự phòng và đa dạng vào một hệ thống phần mềm là gì?",
      "options": [
        "Loại bỏ hoàn toàn khả năng sử dụng kiểm thử tự động",
        "Làm tăng độ phức tạp của hệ thống, có thể làm tăng nguy cơ phát sinh lỗi do tương tác và phụ thuộc ngoài dự kiến giữa các thành phần",
        "Khiến cơ quan quản lý từ chối cấp chứng nhận an toàn cho mọi hệ thống hàng không",
        "Làm cho hệ thống không thể chạy trên nhiều máy chủ cùng lúc"
      ],
      "key": [
        1
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 30)",
      "why": "Slide 30 nêu rõ redundancy & diversity làm tăng độ phức tạp và rủi ro tương tác ngoài dự kiến; vì vậy một số kỹ sư ủng hộ sự đơn giản kèm V&V sâu rộng (ví dụ Boeing 777 FCS không dùng đa dạng phần mềm, khác với Airbus FCS)."
    },
    {
      "section": "1.4 Quy trình tin cậy (Dependable Processes)",
      "q": "Hai đặc trưng nền tảng của một quy trình phát triển phần mềm tin cậy (dependable process) là gì?",
      "options": [
        "Chỉ kiểm thử ở giai đoạn cuối sau khi bàn giao cho người dùng",
        "Tối giản tài liệu (Minimal documentation) và không cần mô hình quy trình",
        "Phụ thuộc hoàn toàn vào kỹ năng cá nhân xuất sắc và không cần chuẩn hóa",
        "Được định nghĩa tường minh (Explicitly defined) và có thể lặp lại (Repeatable)"
      ],
      "key": [
        3
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 32-33)",
      "why": "Slide 33 nhấn mạnh hai đặc trưng cốt lõi là Explicitly defined (có mô hình quy trình rõ ràng, thu thập dữ liệu chứng minh tuân thủ) và Repeatable (không phụ thuộc diễn giải cá nhân, lặp lại được qua các dự án/nhóm)."
    },
    {
      "section": "1.4 Quy trình tin cậy (Dependable Processes)",
      "q": "Trong bảng các thuộc tính của quy trình tin cậy (Attributes of dependable processes), thuật ngữ 'Auditable' có nghĩa là gì?",
      "options": [
        "Quy trình bắt buộc phải có nhiều hoạt động V&V khác nhau",
        "Quy trình phải được tự động hóa hoàn toàn bằng công cụ CI/CD",
        "Quy trình đủ rõ ràng để người ngoài nhóm phát triển có thể hiểu, kiểm tra việc tuân thủ chuẩn và đề xuất cải tiến",
        "Quy trình có thể tự động khôi phục khi một hoạt động đơn lẻ bị thất bại"
      ],
      "key": [
        2
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 34)",
      "why": "Theo Slide 34: Auditable nghĩa là người ngoài nhóm có thể hiểu và kiểm toán việc tuân thủ chuẩn; Robust là phục hồi khi hoạt động đơn lẻ thất bại; Diverse là có các hoạt động V&V đa dạng."
    },
    {
      "section": "1.4 Quy trình tin cậy (Dependable Processes)",
      "q": "Vì sao 'Agile thuần túy' (pure agile) thường được xem là không thực tế đối với kỹ nghệ hệ thống tin cậy (dependable systems engineering)?",
      "options": [
        "Vì Agile không cho phép người dùng tham gia vào nhóm phát triển",
        "Vì hệ thống tin cậy thường cần chứng nhận với tài liệu quy trình/sản phẩm đầy đủ và phân tích yêu cầu trước để phát hiện xung đột an toàn/bảo mật, mâu thuẫn với việc tối giản tài liệu và đồng phát triển yêu cầu của Agile thuần",
        "Vì Agile cấm hoàn toàn việc kiểm thử đơn vị và phát triển hướng kiểm thử (test-first)",
        "Vì Agile chỉ áp dụng cho ngôn ngữ lập trình bậc thấp"
      ],
      "key": [
        1
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 37-38)",
      "why": "Slide 37-38 giải thích hệ thống tin cậy cần tài liệu để chứng nhận và phân tích yêu cầu trước (up-front) nhằm phát hiện xung đột an toàn/bảo mật; có thể kết hợp kỹ thuật Agile nhưng phải bổ sung lập kế hoạch và tài liệu."
    },
    {
      "section": "1.5 Phương pháp hình thức (Formal Methods)",
      "q": "Những lý do nào khiến Phương pháp hình thức (Formal Methods) có tác động còn hạn chế trong phát triển phần mềm thực tế? (Chọn nhiều đáp án)",
      "options": [
        "Phương pháp hình thức không thể phát hiện bất kỳ lỗi thiếu sót hay mâu thuẫn nào trong đặc tả",
        "Dễ thấy chi phí phát triển đặc tả hình thức nhưng khó định lượng lợi ích, khiến nhà quản lý ngần ngại đầu tư",
        "Chủ sở hữu bài toán (problem owners) khó hiểu đặc tả hình thức nên không thể đánh giá nó có phản ánh đúng yêu cầu hay không",
        "Khó mở rộng (scale up) cho các hệ thống lớn và không thực sự tương thích với phát triển Agile"
      ],
      "key": [
        1,
        2,
        3
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 44-45)",
      "why": "Slide 45 liệt kê các rào cản của Formal Methods gồm: chủ sở hữu bài toán khó hiểu, khó định lượng lợi ích so với chi phí, kỹ sư ít quen thuộc, khó mở rộng và ít tương thích Agile. Phát hiện mâu thuẫn/thiếu sót trong đặc tả thực tế chính là lợi ích nổi bật của Formal Methods (Slide 43-44)."
    },
    {
      "section": "1.1 Bài tập nâng cao · Tính toán Độ sẵn sàng (Availability)",
      "q": "Một cổng thanh toán trực tuyến ghi nhận thời gian hoạt động trung bình trước khi gặp sự cố MTTF = 1.995 giờ và thời gian khôi phục trung bình MTTR = 5 giờ. Độ sẵn sàng trạng thái ổn định (steady-state Availability) của hệ thống và tổng thời gian ngừng hoạt động kỳ vọng trong một năm (365 ngày) lần lượt là bao nhiêu?",
      "options": [
        "A = 99,75% và thời gian ngừng hoạt động khoảng 21,9 giờ/năm (1.314 phút/năm).",
        "A = 99,95% và thời gian ngừng hoạt động khoảng 4,38 giờ/năm (262,8 phút/năm).",
        "A = 99,75% và thời gian ngừng hoạt động khoảng 52,56 phút/năm.",
        "A = 99,50% và thời gian ngừng hoạt động khoảng 43,8 giờ/năm (2.628 phút/năm)."
      ],
      "key": [
        0
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 1",
      "why": "Áp dụng công thức độ sẵn sàng: A = MTTF / (MTTF + MTTR) = 1.995 / (1.995 + 5) = 1.995 / 2.000 = 0,9975 = 99,75%. Tỷ lệ ngừng hoạt động là 1 − A = 0,0025. Trong 1 năm 365 ngày (8.760 giờ = 525.600 phút), tổng downtime kỳ vọng = 0,0025 × 8.760 = 21,9 giờ = 1.314 phút.",
      "level": "advanced"
    },
    {
      "section": "1.2 Bài tập nâng cao · Ngân sách Downtime & SLA",
      "q": "Một hệ thống giao dịch lõi cam kết SLA độ sẵn sàng 99,99% ('four nines') trong một năm (365 ngày). Nếu hệ thống dự kiến xảy ra tối đa 4 sự cố gián đoạn ngoài kế hoạch mỗi năm, thời gian khôi phục trung bình tối đa (MTTR) cho mỗi sự cố để không vi phạm SLA là bao nhiêu (và so sánh ngân sách downtime với mức 99,999%)?",
      "options": [
        "MTTR tối đa là 131,4 phút/sự cố; mức 99,999% cho phép 52,56 phút/năm.",
        "MTTR tối đa là 13,14 phút/sự cố; mức 99,999% chỉ cho phép khoảng 5,26 phút/năm.",
        "MTTR tối đa là 8,76 phút/sự cố; mức 99,999% chỉ cho phép khoảng 0,53 phút/năm.",
        "MTTR tối đa là 26,28 phút/sự cố; mức 99,999% chỉ cho phép khoảng 52,56 giây/năm."
      ],
      "key": [
        1
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 1",
      "why": "Tổng số phút trong 1 năm (365 ngày) là 365 × 24 × 60 = 525.600 phút. Với SLA 99,99%, ngân sách downtime tối đa = (1 − 0,9999) × 525.600 = 52,56 phút/năm. Chia đều cho 4 sự cố/năm, MTTR tối đa là 52,56 / 4 = 13,14 phút/sự cố. Với SLA 99,999% ('five nines'), downtime tối đa giảm 10 lần xuống còn 0,00001 × 525.600 = 5,256 ≈ 5,26 phút/năm.",
      "level": "advanced"
    },
    {
      "section": "1.3 Bài tập nâng cao · Chuỗi Fault → Error → Failure",
      "q": "Trong hệ thống kê đơn bệnh viện (hệ thống kỹ thuật-xã hội), lập trình viên bỏ sót kiểm tra đơn vị mg và mcg khi nhập liều thuốc. Hai tháng sau, một bác sĩ nhập nhầm 500 mcg thành 500 mg, giá trị sai được lưu vào bảng đơn thuốc, và đến ca trực sau điều dưỡng truyền quá liều gây nguy kịch cho bệnh nhân. Phân loại đúng chuỗi Fault → Error → Failure trong tình huống này là gì?",
      "options": [
        "Fault: truyền quá liều cho bệnh nhân; Error: bác sĩ nhập sai; Failure: thiếu kiểm tra đơn vị trong mã nguồn.",
        "Fault: dữ liệu 500 mg lưu trong CSDL; Error: thiếu kiểm tra đơn vị; Failure: bác sĩ nhập sai.",
        "Fault: lỗi thiết kế/lập trình thiếu kiểm tra đơn vị và quy trình vận hành; Error: trạng thái đơn thuốc sai lệch (500 mg) tồn tại trong CSDL; Failure: dịch vụ kê đơn cung cấp chỉ định quá liều gây hại thực tế.",
        "Fault: bác sĩ nhập sai; Error: mã nguồn thiếu kiểm tra; Failure: dữ liệu 500 mg được lưu thành công vào CSDL."
      ],
      "key": [
        2
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 1",
      "why": "Theo mô hình Avizienis/Sommerville: Fault (khiếm khuyết/nguyên nhân gốc) là lỗi trong thiết kế phần mềm (thiếu validation/cảnh báo liều trần) kết hợp lỗi vận hành; Error (trạng thái sai lệch bên trong hệ thống) là bản ghi đơn thuốc chứa giá trị 500 mg không hợp lệ nằm trong bộ nhớ/CSDL; Failure (hỏng hóc quan sát được từ bên ngoài) xảy ra khi hệ thống xuất chỉ định sai ra môi trường thực tế dẫn tới quá liều.",
      "level": "advanced"
    },
    {
      "section": "1.4 Bài tập nâng cao · Đánh đổi giữa các thuộc tính Dependability",
      "q": "Khi cảm biến áp suất của một máy bơm tiêm điện tự động bị nhiễu tín hiệu, kiến trúc sư thiết kế cơ chế lập tức ngắt bơm và bật còi báo động (fail-stop / fail-safe). Trong khi đó, ở hệ thống ngân hàng số, cơ chế khóa tài khoản sau 5 lần nhập sai mật khẩu được áp dụng. Hai cơ chế trên thể hiện rõ nhất sự đánh đổi (trade-off) nào trong kỹ nghệ hệ thống tin cậy?",
      "options": [
        "Không có sự đánh đổi nào vì ngắt dịch vụ luôn làm tăng đồng thời cả Availability, Safety và Security.",
        "Đánh đổi giảm An toàn (Safety) để tối đa hóa Độ tin cậy (Reliability) và hiệu năng ở cả hai hệ thống.",
        "Đánh đổi giảm Bảo mật (Security) để tăng Khả năng bảo trì (Maintainability) và giảm chi phí vận hành.",
        "Đánh đổi giảm Độ sẵn sàng (Availability) để ưu tiên bảo vệ An toàn (Safety) ở máy bơm tiêm và Bảo mật (Security) ở hệ thống ngân hàng."
      ],
      "key": [
        3
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 1",
      "why": "Các thuộc tính của Dependability thường xung đột nhau. Ngắt bơm khi nghi ngờ lỗi giúp giữ hệ thống ở trạng thái an toàn (Safety), nhưng khiến dịch vụ ngừng hoạt động (giảm Availability). Tương tự, khóa tài khoản chống tấn công brute-force giúp tăng Bảo mật (Security), nhưng lại khiến người dùng hợp pháp tạm thời không truy cập được (giảm Availability, thậm chí bị lợi dụng cho tấn công DoS).",
      "level": "advanced"
    },
    {
      "section": "1.5 Bài tập nâng cao · Hệ thống kỹ thuật-xã hội & Phân tầng rủi ro",
      "q": "Xét một hệ thống điều phối không lưu (Air Traffic Control) dưới góc nhìn Hệ thống kỹ thuật-xã hội (Socio-technical System). Những nhận định nào sau đây là ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "Lỗi tổ chức (organizational faults) như áp lực lịch bay hoặc đào tạo kém có thể khuếch đại sai sót phần mềm thành thảm họa hệ thống.",
        "Tăng độ tin cậy phần mềm bằng cách chạy nhiều bản sao y hệt của cùng một mã nguồn trên cùng một nền tảng luôn loại bỏ hoàn toàn lỗi chung (common-mode failure).",
        "Tính chất trồi (emergent properties) như độ tin cậy và độ an toàn chỉ xuất hiện khi các thành phần phần cứng, phần mềm, quy trình và con người tương tác với nhau.",
        "Hệ thống kỹ thuật-xã hội thường không hoàn toàn tất định (non-deterministic) do hành vi con người và môi trường vận hành liên tục thay đổi."
      ],
      "key": [
        0,
        2,
        3
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 1",
      "why": "Đáp án đúng là 0, 2 và 3. Trong hệ thống kỹ thuật-xã hội, yếu tố con người và tổ chức ảnh hưởng trực tiếp đến vận hành (0), độ tin cậy/an toàn là emergent properties của toàn hệ thống (2), và hành vi con người khiến hệ thống mang tính bất định (3). Phát biểu (1) sai vì nhân bản cùng một mã nguồn không loại bỏ lỗi thiết kế/lập trình dùng chung (common-mode software bugs).",
      "level": "advanced"
    },
    {
      "section": "2.1 Lỗi, Sai sót và Hỏng hóc (Faults, Errors, Failures)",
      "q": "Theo chuỗi nhân quả trong Kỹ nghệ độ tin cậy (Human error → System fault → System error → System failure), tình huống nào sau đây là ví dụ đúng của 'System error'?",
      "options": [
        "Trạm thời tiết không gửi được dữ liệu đo đạc về trung tâm đúng lịch hẹn với người dùng",
        "Biến thời gian truyền dữ liệu trong bộ nhớ bị gán thành giá trị sai 24.XX thay vì 00.XX khi đoạn mã lỗi được thực thi",
        "Đoạn mã cộng 1 giờ thiếu câu lệnh kiểm tra điều kiện biên nằm trong tệp mã nguồn",
        "Lập trình viên quên kiểm tra điều kiện giờ >= 23.00 khi thiết kế thuật toán cộng thêm 1 giờ"
      ],
      "key": [
        1
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 4) & FINAL-251 Q7",
      "why": "Slide 4 phân biệt rõ: Human error = lập trình viên quên kiểm tra; System fault = đoạn mã lỗi tồn tại trong hệ thống; System error = trạng thái sai của hệ thống khi chạy (24.XX); System failure = hệ thống không cung cấp dịch vụ như kỳ vọng (không truyền được dữ liệu)."
    },
    {
      "section": "2.1 Lỗi, Sai sót và Hỏng hóc (Faults, Errors, Failures)",
      "q": "Vì sao một khiếm khuyết (system fault) trong mã nguồn KHÔNG nhất thiết lúc nào cũng dẫn đến hỏng hóc hệ thống (system failure)? (Chọn nhiều đáp án)",
      "options": [
        "Đoạn mã chứa fault có thể không bao giờ được thực thi trong quá trình vận hành",
        "Hệ thống có sẵn cơ chế phát hiện và phục hồi lỗi (error detection and recovery) hoặc cơ chế bảo vệ ngăn lỗi biến thành failure",
        "Mọi ngôn ngữ lập trình bậc cao đều tự động sửa toàn bộ lỗi logic của lập trình viên lúc biên dịch",
        "Trạng thái lỗi (erroneous state) có thể chỉ thoáng qua và được ghi đè/sửa trước khi gây ra lỗi nghiêm trọng"
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 5)",
      "why": "Slide 5 giải thích rõ 2 lớp: fault không chắc thành error (mã không chạy hoặc trạng thái tạm thời được sửa), và error không chắc thành failure (có cơ chế phát hiện/phục hồi hoặc bảo vệ)."
    },
    {
      "section": "2.1 Lỗi, Sai sót và Hỏng hóc (Faults, Errors, Failures)",
      "q": "Ba chiến lược chính để đạt được độ tin cậy phần mềm (Reliability achievement / Fault management) là gì?",
      "options": [
        "Phòng tránh lỗi (Fault avoidance), Phát hiện & loại bỏ lỗi (Fault detection and removal), và Chịu lỗi (Fault tolerance)",
        "Tái cấu trúc mã (Refactoring), Lập trình cặp (Pair programming), và Tích hợp liên tục (CI)",
        "Phân tích mối nguy (Hazard analysis), Cây lỗi (Fault tree), và Hồ sơ an toàn (Safety case)",
        "Mã hóa dữ liệu (Encryption), Tường lửa (Firewall), và Kiểm thử xâm nhập (Penetration testing)"
      ],
      "key": [
        0
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 6-7)",
      "why": "Slide 6-7 định nghĩa 3 trụ cột quản lý lỗi để đạt độ tin cậy: Fault avoidance (tránh tạo fault), Fault detection & removal (V&V trước khi triển khai) và Fault tolerance (kỹ thuật run-time giúp hệ thống vẫn chạy khi có fault)."
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Vì sao việc loại bỏ X% số lỗi (faults) trong một hệ thống phần mềm KHÔNG nhất thiết làm tăng độ tin cậy cảm nhận lên X%?",
      "options": [
        "Người dùng luôn đọc kỹ đặc tả hệ thống trước khi đánh giá độ tin cậy",
        "Mỗi lần sửa 1 lỗi luôn chắc chắn sinh ra đúng 1 lỗi mới có mức độ nghiêm trọng tương đương",
        "Độ tin cậy chỉ phụ thuộc vào phần cứng chứ không phụ thuộc vào số lỗi phần mềm",
        "Các lỗi được sửa có thể nằm ở những phần mã hiếm khi được thực thi, trong khi người dùng lại thích nghi tránh các tính năng hay lỗi"
      ],
      "key": [
        3
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 11-16)",
      "why": "Slide 16 chỉ rõ: lỗi nằm ở nhánh mã hiếm khi chạy không ảnh hưởng nhiều đến perceived reliability, và người dùng thường tự điều chỉnh hành vi để tránh tính năng lỗi."
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Độ đo độ tin cậy nào phù hợp nhất cho một hệ thống bảo vệ ngắt khẩn cấp trong nhà máy hóa chất hoặc bơm tiêm insulin (nơi yêu cầu dịch vụ xảy ra không liên tục nhưng hậu quả rất nghiêm trọng nếu thất bại)?",
      "options": [
        "ROCOF (Rate of Occurrence of Failures – Tần suất xuất hiện lỗi theo thời gian)",
        "Số dòng mã (LOC – Lines of Code)",
        "Độ phức tạp Cyclomatic",
        "POFOD (Probability of Failure on Demand – Xác suất hỏng khi có yêu cầu)"
      ],
      "key": [
        3
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 20, 30)",
      "why": "POFOD phù hợp nhất cho hệ thống bảo vệ, hệ thống có yêu cầu gián đoạn/không thường xuyên và hậu quả nghiêm trọng nếu không đáp ứng (như emergency shutdown, insulin pump)."
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Ghép đúng các độ đo độ tin cậy (ROCOF, MTTF, Availability) với loại hệ thống phù hợp nhất: (Chọn nhiều đáp án)",
      "options": [
        "Availability bỏ qua hoàn toàn thời gian sửa chữa (MTTR) sau khi hệ thống gặp sự cố",
        "ROCOF phù hợp cho hệ thống xử lý lượng lớn yêu cầu tương tự trong thời gian ngắn như xử lý thẻ tín dụng, đặt vé máy bay",
        "MTTF (nghịch đảo của ROCOF) phù hợp cho hệ thống có giao dịch kéo dài như hệ thống CAD (MTTF phải lớn hơn thời gian giao dịch)",
        "Availability (có tính đến thời gian sửa chữa và khởi động lại) phù hợp cho hệ thống chạy liên tục 24/7 như tổng đài viễn thông, tín hiệu đường sắt"
      ],
      "key": [
        1,
        2,
        3
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 21-22) & Note.txt",
      "why": "Slide 21-22 nêu chính xác: ROCOF cho hệ thống xử lý nhiều yêu cầu ngắn; MTTF = 1/ROCOF cho giao dịch dài (CAD); Availability tính cả thời gian sửa/khởi động lại (MTTR), phù hợp cho hệ thống chạy liên tục."
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Một hệ thống có yêu cầu tính sẵn sàng (Availability) là 0.999 (99.9%). Trong một ngày 24 giờ (1.440 phút), thời gian ngừng hoạt động tối đa cho phép là khoảng bao nhiêu?",
      "options": [
        "144 phút mỗi ngày",
        "14,4 phút mỗi ngày",
        "Khoảng 84–86 giây (tức ~1,44 phút mỗi ngày)",
        "8,4 giây mỗi ngày"
      ],
      "key": [
        2
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 23)",
      "why": "Theo bảng Slide 23: 0.9 → 144 phút/ngày; 0.99 → 14.4 phút/ngày; 0.999 → ~84 giây (1.44 phút)/ngày; 0.9999 → ~8.4 giây/ngày (~1 phút/tuần)."
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Trong ví dụ đặc tả độ tin cậy cho hệ thống mạng ATM, tại sao cơ sở dữ liệu tài khoản khách hàng cần mức Availability cao hơn (0.9999) so với phần mềm trên từng máy ATM đơn lẻ (0.999)?",
      "options": [
        "Vì nếu dịch vụ cơ sở dữ liệu tài khoản gặp sự cố thì toàn bộ mạng lưới ATM đều ngừng hoạt động, còn lỗi ở một máy ATM đơn lẻ chỉ ảnh hưởng máy đó (vốn còn phụ thuộc cơ khí và hết tiền mặt)",
        "Vì khách hàng không quan tâm đến tính sẵn sàng của ATM",
        "Vì cơ sở dữ liệu chỉ chạy vào ban đêm nên dễ đạt 0.9999 hơn",
        "Vì phần mềm ATM không bao giờ bị lỗi cơ khí"
      ],
      "key": [
        0
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 27-29)",
      "why": "Slide 28-29 giải thích: dịch vụ CSDL là tối quan trọng vì sự cố sẽ làm tê liệt toàn bộ mạng ATM (cần 0.9999 từ 7h–23h, <1 phút/tuần), trong khi mỗi máy ATM riêng lẻ chấp nhận 0.999."
    },
    {
      "section": "2.3 Yêu cầu độ tin cậy & Kiến trúc chịu lỗi",
      "q": "Yêu cầu 'Copies of the patient database shall be maintained on two separate servers that are not housed in the same building' thuộc nhóm yêu cầu độ tin cậy chức năng (functional reliability requirements) nào?",
      "options": [
        "Yêu cầu quy trình phát triển (Process requirements)",
        "Yêu cầu phục hồi và dự phòng (Recovery & Redundancy requirements)",
        "Yêu cầu kiểm tra dữ liệu đầu vào (Checking requirements)",
        "Yêu cầu phi chức năng định lượng (Non-functional quantitative requirements)"
      ],
      "key": [
        1
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 31-32)",
      "why": "Slide 31-32 phân loại 4 nhóm functional reliability requirements: Checking (kiểm tra dữ liệu), Recovery (phục hồi), Redundancy (dự phòng) và Process (quy trình). RR2 là ví dụ trực tiếp của Recovery & Redundancy."
    },
    {
      "section": "2.3 Yêu cầu độ tin cậy & Kiến trúc chịu lỗi",
      "q": "Bạn chịu trách nhiệm thiết kế một tổng đài chuyển mạch viễn thông (communications switch) cần tính sẵn sàng 24/7 nhưng KHÔNG phải hệ thống an toàn tối quan trọng (not safety-critical). Phong cách kiến trúc chịu lỗi nào phù hợp nhất và tại sao?",
      "options": [
        "Kiến trúc đơn kênh không dự phòng để tối giản chi phí phần cứng",
        "Chỉ dùng kiểm thử thủ công định kỳ mỗi tuần mà không cần cơ chế chịu lỗi khi chạy",
        "Kiến trúc tự giám sát song song (Self-monitoring / redundant active-standby hoặc multi-channel có dự phòng nóng) hoặc N-version/dự phòng phần cứng để phát hiện lỗi và chuyển mạch ngay sang kênh dự phòng nhằm duy trì dịch vụ liên tục 24/7",
        "Hệ thống bảo vệ (Protection system) chỉ có nhiệm vụ ngắt toàn bộ tổng đài ngay lập tức khi có bất kỳ lỗi nào"
      ],
      "key": [
        2
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 35-44) & FINAL-251 Q2",
      "why": "Protection system dùng để ngắt khẩn cấp hệ thống an toàn (như lò phản ứng/tàu hỏa), làm mất tính sẵn sàng. Với communications switch cần 24/7 availability (không safety-critical), cần kiến trúc chịu lỗi duy trì vận hành liên tục như Self-monitoring song song hoặc hệ thống dự phòng/N-version."
    },
    {
      "section": "2.3 Yêu cầu độ tin cậy & Kiến trúc chịu lỗi",
      "q": "Đặc điểm nào sau đây đúng với Hệ thống bảo vệ (Protection systems)? (Chọn nhiều đáp án)",
      "options": [
        "Luôn dùng chung một bộ vi xử lý và cùng mã nguồn với hệ thống điều khiển chính để tiết kiệm bộ nhớ",
        "Nên sử dụng công nghệ đa dạng (khác với phần mềm điều khiển chính) và hướng tới POFOD rất thấp",
        "Đơn giản hơn hệ thống điều khiển chính nên tốn ít công sức hơn cho việc thẩm định và đảm bảo độ tin cậy",
        "Giám sát độc lập hệ thống được điều khiển và môi trường, có thể thực hiện hành động khẩn cấp (như ngắt hệ thống) để tránh thảm họa"
      ],
      "key": [
        1,
        2,
        3
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 36-38)",
      "why": "Slide 36-38 nêu rõ Protection system giám sát độc lập, dự phòng chức năng giám sát, dùng công nghệ đa dạng, đơn giản hơn hệ thống điều khiển chính và mục tiêu là POFOD thấp."
    },
    {
      "section": "2.3 Yêu cầu độ tin cậy & Kiến trúc chịu lỗi",
      "q": "Trong kiến trúc N-version programming (lập trình N phiên bản), hạn chế lớn nhất trong thực tế là gì?",
      "options": [
        "Không có cơ chế biểu quyết (voting) để chọn kết quả đa số",
        "Không thể chạy trên số lượng máy tính lẻ như 3 máy tính",
        "Chỉ hoạt động được nếu cả N phiên bản đều viết bằng cùng một trình biên dịch",
        "Các nhóm độc lập vẫn có xu hướng mắc cùng lỗi đặc trưng (characteristic errors), hiểu sai đặc tả giống nhau (specification errors), và chi phí phát triển rất cao (thực tế thường chỉ tăng độ tin cậy 5–9 lần)"
      ],
      "key": [
        3
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 44-52)",
      "why": "Slide 48-52 chỉ ra các vấn đề của thiết kế đa dạng / N-version: lỗi đặc trưng giống nhau, cùng phụ thuộc đặc tả gốc sai (specification dependency), chi phí phát triển lớn và cải thiện thực tế khoảng 5–9 lần."
    },
    {
      "section": "2.4 Lập trình vì độ tin cậy (Dependable Programming)",
      "q": "Theo 8 nguyên tắc lập trình tin cậy (Dependable programming guidelines), những thực hành nào sau đây được khuyến nghị? (Chọn nhiều đáp án)",
      "options": [
        "Tăng cường sử dụng lệnh goto, con trỏ không kiểm soát và cấp phát bộ nhớ động không giới hạn để tối ưu hiệu năng",
        "Kiểm tra giới hạn mảng (array bounds), đặt tên cho các hằng số phản ánh giá trị thực tế và hỗ trợ khởi động lại (restart)",
        "Giới hạn phạm vi nhìn thấy của thông tin (dùng kiểu dữ liệu trừu tượng / private data) và kiểm tra tính hợp lệ của mọi đầu vào",
        "Cung cấp bộ xử lý cho mọi ngoại lệ (exception handlers) và đặt timeout khi gọi thành phần bên ngoài"
      ],
      "key": [
        1,
        2,
        3
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 55-69)",
      "why": "Slide 55 liệt kê 8 nguyên tắc lập trình tin cậy (giới hạn tầm nhìn dữ liệu, kiểm tra đầu vào, xử lý ngoại lệ, tránh cấu trúc dễ lỗi, hỗ trợ restart, kiểm tra biên mảng, đặt timeout, đặt tên hằng số). Lệnh goto, con trỏ không kiểm soát và cấp phát bộ nhớ động không giới hạn là các cấu trúc dễ gây lỗi (error-prone constructs) cần tránh tối đa (Slide 62-65)."
    },
    {
      "section": "2.4 Lập trình vì độ tin cậy (Dependable Programming)",
      "q": "Kiểm tra tính hợp lệ đầu vào (Validity checks) gồm 4 loại chính: Range checks, Size checks, Representation checks và Reasonableness checks. Việc kiểm tra xem họ tên người dùng có chứa ký tự số hay không thuộc loại nào?",
      "options": [
        "Range check (Kiểm tra miền giá trị)",
        "Size check (Kiểm tra kích thước)",
        "Reasonableness check (Kiểm tra tính hợp lý)",
        "Representation check (Kiểm tra biểu diễn)"
      ],
      "key": [
        3
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 58)",
      "why": "Slide 58 lấy chính ví dụ 'names do not include numerals' cho Representation checks (kiểm tra ký tự không thuộc dạng biểu diễn hợp lệ)."
    },
    {
      "section": "2.4 Lập trình vì độ tin cậy (Dependable Programming)",
      "q": "Vì sao nguyên tắc lập trình tin cậy yêu cầu luôn đặt thời gian chờ (timeout) khi gọi các thành phần bên ngoài trong hệ thống phân tán?",
      "options": [
        "Vì timeout giúp tăng tốc độ truyền gói tin trên mạng Internet",
        "Vì sự cố của máy tính từ xa có thể diễn ra 'im lặng' (silent failure), khiến chương trình chờ mãi không nhận được phản hồi hay thông báo lỗi",
        "Vì timeout thay thế hoàn toàn nhu cầu mã hóa kết nối mạng",
        "Vì timeout tự động sửa lỗi tràn bộ đệm mảng ở máy chủ từ xa"
      ],
      "key": [
        1
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 68)",
      "why": "Slide 68 giải thích trong hệ thống phân tán, máy từ xa có thể chết im lặng; timeout giúp chương trình phát hiện hết thời gian chờ, giả định có lỗi và thực hiện hành động phục hồi."
    },
    {
      "section": "2.5 Đo lường độ tin cậy & Kiểm thử thống kê",
      "q": "Trong kiểm thử thống kê (Statistical testing) để ước lượng độ tin cậy phần mềm, Hồ sơ vận hành (Operational profile) là gì và vì sao nó khó xây dựng?",
      "options": [
        "Là bản ghi cấu hình phần cứng của máy chủ triển khai hệ thống",
        "Là tập dữ liệu kiểm thử có tần suất đầu vào khớp với tần suất sử dụng thực tế bình thường; khó xây dựng vì khó tự động hóa cho hệ thống tương tác, khó dự đoán đầu vào hiếm và thói quen người dùng thay đổi theo thời gian",
        "Là danh sách các lỗ hổng bảo mật đã biết của hệ điều hành",
        "Là danh sách tất cả các ca kiểm thử biên cực đoan nhằm tìm càng nhiều lỗi càng tốt giống kiểm thử khiếm khuyết (defect testing)"
      ],
      "key": [
        1
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 72-78)",
      "why": "Slide 72-78 phân biệt rõ Statistical testing khác Defect testing: nó cần Operational profile phản ánh đúng phân bố đầu vào thực tế, nhưng profile này không tĩnh và khó sinh tự động cho hệ thống tương tác hoặc hệ thống mới."
    },
    {
      "section": "2.1 Bài tập nâng cao · Tính toán POFOD, ROCOF và MTBF",
      "q": "Một dịch vụ xử lý đơn hàng được kiểm thử vận hành theo hồ sơ thực tế: trong 50.000 yêu cầu đặt hàng có 15 yêu cầu bị thất bại. Ở một kịch bản giám sát liên tục khác kéo dài 2.400 giờ, hệ thống ghi nhận 6 sự cố gián đoạn dịch vụ (thời gian sửa chữa không đáng kể). Các chỉ số POFOD, ROCOF và MTBF lần lượt là bao nhiêu?",
      "options": [
        "POFOD = 3,0 × 10⁻³; ROCOF = 0,0025 sự cố/giờ; MTBF = 400 giờ.",
        "POFOD = 3,0 × 10⁻⁴; ROCOF = 0,0025 sự cố/giờ; MTBF = 400 giờ.",
        "POFOD = 3,0 × 10⁻⁴; ROCOF = 0,025 sự cố/giờ; MTBF = 40 giờ.",
        "POFOD = 1,5 × 10⁻⁴; ROCOF = 0,004 sự cố/giờ; MTBF = 250 giờ."
      ],
      "key": [
        1
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 2",
      "why": "POFOD (Probability of Failure on Demand) = số yêu cầu thất bại / tổng số yêu cầu = 15 / 50.000 = 0,0003 = 3,0 × 10⁻⁴. ROCOF (Rate of Occurrence of Failure) = số sự cố / tổng thời gian vận hành = 6 / 2.400 = 0,0025 sự cố/giờ. MTBF (Mean Time Between Failures) = 1 / ROCOF = 2.400 / 6 = 400 giờ.",
      "level": "advanced"
    },
    {
      "section": "2.2 Bài tập nâng cao · Độ tin cậy hệ thống nối tiếp & song song",
      "q": "Một kiến trúc microservice gồm 2 dịch vụ mắc nối tiếp là API Gateway (độ tin cậy R₁ = 0,99) và Auth Service (R₂ = 0,98), nối tiếp với cụm Cơ sở dữ liệu gồm 3 node dự phòng song song độc lập (chỉ cần ít nhất 1 node sống để hệ thống hoạt động), mỗi node có R_db = 0,90. Độ tin cậy tổng thể R_sys của toàn hệ thống xấp xỉ bao nhiêu?",
      "options": [
        "R_sys ≈ 97,02%",
        "R_sys ≈ 87,32%",
        "R_sys ≈ 96,92%",
        "R_sys ≈ 99,90%"
      ],
      "key": [
        2
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 2",
      "why": "Trước hết tính độ tin cậy của cụm DB song song 3 node: R_db_cluster = 1 − (1 − 0,90)³ = 1 − 0,1³ = 1 − 0,001 = 0,999. Vì API Gateway, Auth Service và cụm DB mắc nối tiếp nhau (lỗi 1 khâu làm hỏng toàn hệ thống), ta có: R_sys = R₁ × R₂ × R_db_cluster = 0,99 × 0,98 × 0,999 = 0,9692298 ≈ 96,92%.",
      "level": "advanced"
    },
    {
      "section": "2.3 Bài tập nâng cao · Thiết kế số node dự phòng song song",
      "q": "Một hệ thống lưu trữ phân tán cần đạt độ tin cậy mục tiêu R_target ≥ 0,9999 trong một chu kỳ vận hành. Biết mỗi node lưu trữ độc lập chỉ đạt độ tin cậy R = 0,92 và hệ thống chỉ hỏng khi tất cả các node đồng thời hỏng. Cần triển khai tối thiểu bao nhiêu node chạy song song?",
      "options": [
        "n = 2 node",
        "n = 3 node",
        "n = 5 node",
        "n = 4 node"
      ],
      "key": [
        3
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 2",
      "why": "Công thức hệ thống song song: R_sys = 1 − (1 − R)^n ≥ 0,9999 ⇔ (1 − 0,92)^n ≤ 0,0001 ⇔ 0,08^n ≤ 10⁻⁴. Kiểm tra từng giá trị: với n = 3, 0,08³ = 0,000512 > 0,0001 (R = 0,999488, chưa đạt); với n = 4, 0,08⁴ = 0,00004096 ≤ 0,0001 (R = 0,99995904 ≥ 0,9999, đạt yêu cầu). Vậy cần tối thiểu n = 4 node.",
      "level": "advanced"
    },
    {
      "section": "2.4 Bài tập nâng cao · N-Version Programming & Lỗi chế độ chung",
      "q": "Một công ty hàng không triển khai kiến trúc Triple Modular Redundancy (TMR) kết hợp N-Version Programming (3 nhóm độc lập cùng phát triển 3 phiên bản phần mềm điều khiển bay từ cùng một tài liệu đặc tả SRS, kết quả đi qua bộ bầu chọn đa số 2/3). Thực nghiệm kinh điển của Knight & Leveson chỉ ra rủi ro lớn nhất khiến độ tin cậy thực tế thấp hơn nhiều so với mô hình độc lập lý thuyết là gì?",
      "options": [
        "Các phiên bản phần mềm độc lập vẫn có thể mắc cùng một lỗi (common-mode failure) do đặc tả SRS mơ hồ, giả định miền bài toán giống nhau, hoặc phụ thuộc chung vào bộ bầu chọn (voter)/trình biên dịch.",
        "Bộ bầu chọn đa số (majority voter) không thể hoạt động nếu cả 3 phiên bản đều trả về kết quả đúng.",
        "N-Version Programming luôn làm tăng gấp 3 xác suất hỏng hóc của từng kênh riêng lẻ so với lập trình đơn phiên bản.",
        "TMR chỉ dùng được cho lỗi phần cứng ngẫu nhiên, hoàn toàn không thể phát hiện bất kỳ sai khác đầu ra nào từ phần mềm."
      ],
      "key": [
        0
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 2",
      "why": "Nghiên cứu thực nghiệm của Knight & Leveson (1986) chứng minh giả định 'lỗi giữa các phiên bản phần mềm hoàn toàn độc lập thống kê' là không đúng trong thực tế. Các nhóm lập trình độc lập vẫn dễ mắc lỗi tương quan (common-mode failures) ở các trường hợp biên khó hiểu trong SRS, lỗi chung của compiler/OS, và bản thân voter cũng là một điểm lỗi đơn (single point of failure).",
      "level": "advanced"
    },
    {
      "section": "2.5 Bài tập nâng cao · Tránh lỗi, Phát hiện lỗi và Chịu lỗi",
      "q": "Trong kỹ nghệ độ tin cậy, việc kết hợp 3 tuyến phòng thủ: Tránh lỗi (Fault Avoidance), Phát hiện & loại bỏ lỗi (Fault Detection & Removal) và Chịu lỗi (Fault Tolerance) là bắt buộc với hệ thống trọng yếu. Những khẳng định nào sau đây là ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "Sử dụng ngôn ngữ có kiểu dữ liệu mạnh, loại bỏ con trỏ không an toàn (như Rust/Ada) và kiểm chứng hình thức thuộc nhóm Tránh lỗi (Fault Avoidance).",
        "Kiểm thử tĩnh (Static Analysis), duyệt mã (Code Review) và kiểm thử đơn vị thuộc nhóm Phát hiện & loại bỏ lỗi trước khi phát hành.",
        "Cơ chế xử lý ngoại lệ (exception handling), watchdog timer và nhân bản dự phòng (redundancy) thuộc nhóm Chịu lỗi (Fault Tolerance) khi vận hành.",
        "Nếu đã áp dụng Fault Tolerance bằng dự phòng phần cứng thì không cần thực hiện Fault Avoidance và Fault Detection nữa vì lỗi phần mềm sẽ tự động được che giấu."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 2",
      "why": "Các phát biểu 0, 1 và 2 phân loại chính xác 3 chiến lược: (0) Fault Avoidance ngăn lỗi xuất hiện ngay từ khâu thiết kế/lập trình; (1) Fault Detection & Removal tìm và sửa lỗi trước khi đưa vào vận hành; (2) Fault Tolerance giúp hệ thống tiếp tục cung cấp dịch vụ dù vẫn còn lỗi tiềm ẩn lúc chạy. Phát biểu (3) sai vì dự phòng phần cứng đơn thuần không che giấu được lỗi logic phần mềm giống nhau trên mọi bản sao.",
      "level": "advanced"
    },
    {
      "section": "3.1 Khái niệm An toàn & Hệ thống an toàn tối quan trọng",
      "q": "Mối quan hệ giữa Tính an toàn (Safety) và Độ tin cậy (Reliability) được phát biểu chính xác như thế nào?",
      "options": [
        "Tính an toàn chỉ quan tâm đến việc tuân thủ đặc tả, còn độ tin cậy quan tâm đến việc không gây thương tích",
        "Độ tin cậy và tính sẵn sàng là điều kiện cần nhưng KHÔNG đủ cho tính an toàn; một hệ thống tin cậy (tuân đúng đặc tả) vẫn có thể mất an toàn",
        "An toàn và độ tin cậy là hai thuộc tính hoàn toàn đối lập, không thể cùng tồn tại",
        "Một hệ thống đạt độ tin cậy 100% theo đặc tả thì chắc chắn 100% an toàn"
      ],
      "key": [
        1
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 5)",
      "why": "Slide 5 nhấn mạnh: Reliability quan tâm đến sự tuân thủ đặc tả, còn Safety đảm bảo hệ thống không gây hại bất kể có tuân đặc tả hay không (đặc tả có thể sai/thiếu). Do đó reliability là điều kiện cần nhưng không đủ (reliable systems can be unsafe)."
    },
    {
      "section": "3.1 Khái niệm An toàn & Hệ thống an toàn tối quan trọng",
      "q": "Phân biệt Hệ thống an toàn tối quan trọng bậc nhất (Primary safety-critical) và bậc hai (Secondary safety-critical):",
      "options": [
        "Primary không cần kiểm định an toàn, còn Secondary bắt buộc có cơ quan quản lý phê duyệt",
        "Primary chỉ gây thiệt hại tài chính, còn Secondary mới gây thương vong cho con người",
        "Primary là hệ thống phần mềm nhúng mà lỗi của nó trực tiếp làm phần cứng hỏng và đe dọa con người (như bơm insulin); Secondary là hệ thống mà lỗi của nó gây sai sót ở hệ thống kỹ thuật – xã hội khác dẫn đến hậu quả an toàn (như Mentcare)",
        "Primary là hệ thống chạy trên máy chủ đám mây, còn Secondary là hệ thống chạy trên thiết bị di động"
      ],
      "key": [
        2
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 8)",
      "why": "Slide 8 định nghĩa rõ: Primary safety-critical (nhúng, lỗi trực tiếp đe dọa con người, ví dụ insulin pump) và Secondary safety-critical (lỗi gây ra fault ở hệ thống khác rồi mới dẫn tới hậu quả an toàn, ví dụ Mentcare kê đơn sai hoặc hệ thống hạ tầng)."
    },
    {
      "section": "3.1 Khái niệm An toàn & Hệ thống an toàn tối quan trọng",
      "q": "Trong thuật ngữ Kỹ nghệ an toàn, sự khác biệt giữa Mối nguy (Hazard) và Tai nạn (Accident / Mishap) là gì?",
      "options": [
        "Mọi Hazard chắc chắn luôn dẫn đến Accident không thể ngăn chặn",
        "Hazard là điều kiện/trạng thái có tiềm năng gây ra hoặc góp phần vào tai nạn (ví dụ hỏng cảm biến đường huyết); Accident là sự kiện ngoài ý muốn thực sự gây thương vong, thiệt hại tài sản hoặc môi trường (ví dụ tiêm quá liều insulin)",
        "Hazard là thiệt hại thực tế tính bằng tiền, còn Accident là xác suất xảy ra lỗi phần mềm",
        "Hazard chỉ do phần cứng gây ra, còn Accident chỉ do phần mềm gây ra"
      ],
      "key": [
        1
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 9, 11)",
      "why": "Slide 9 và 11 định nghĩa rõ: Hazard là điều kiện có khả năng dẫn tới tai nạn (nhưng không tất yếu nếu có biện pháp phòng ngừa), còn Accident là biến cố thực tế gây thương vong/thiệt hại."
    },
    {
      "section": "3.1 Khái niệm An toàn & Hệ thống an toàn tối quan trọng",
      "q": "Trong Kỹ nghệ an toàn, Rủi ro (Risk) được đánh giá dựa trên những yếu tố nào?",
      "options": [
        "Chỉ dựa trên chi phí sửa chữa phần cứng bị hỏng",
        "Chỉ dựa trên thời gian hoạt động liên tục của máy chủ",
        "Xác suất xảy ra mối nguy (hazard probability), mức độ nghiêm trọng của mối nguy (hazard severity), và xác suất mối nguy đó dẫn đến tai nạn",
        "Chỉ dựa trên số lượng dòng mã nguồn và ngôn ngữ lập trình sử dụng"
      ],
      "key": [
        2
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 11)",
      "why": "Slide 11 định nghĩa Risk là thước đo xác suất hệ thống gây tai nạn, được đánh giá qua 3 yếu tố: hazard probability, hazard severity và xác suất hazard dẫn đến accident."
    },
    {
      "section": "3.1 Khái niệm An toàn & Hệ thống an toàn tối quan trọng",
      "q": "Khái niệm 'Tai nạn thông thường' (Normal accidents) trong các hệ thống phức tạp hàm ý điều gì?",
      "options": [
        "Tai nạn chỉ xảy ra do các lỗi lập trình cơ bản dễ phát hiện ngay khi biên dịch",
        "Hầu hết tai nạn trong hệ thống phức tạp xuất phát từ sự kết hợp đồng thời của nhiều trục trặc nhỏ chứ hiếm khi từ một điểm lỗi đơn lẻ, nên không thể lường trước mọi tổ hợp để đạt an toàn tuyệt đối 100%",
        "Tai nạn xảy ra đều đặn theo chu kỳ thời gian cố định",
        "Chỉ cần loại bỏ mọi điểm lỗi đơn lẻ (single point of failure) là tai nạn sẽ hoàn toàn biến mất"
      ],
      "key": [
        1
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 12)",
      "why": "Slide 12 giải thích các hệ thống phức tạp đã được thiết kế chống single point of failure, nên tai nạn thực tế thường do tổ hợp nhiều trục trặc mà con người không thể dự đoán hết."
    },
    {
      "section": "3.2 Yêu cầu an toàn & Phân tích mối nguy",
      "q": "Quy trình phân tích hướng mối nguy (Hazard-driven analysis) để xác định yêu cầu an toàn bao gồm 4 bước theo đúng thứ tự nào?",
      "options": [
        "Phân tích mối nguy → Triển khai mã nguồn → Đánh giá mối nguy → Nhận diện mối nguy",
        "Đánh giá mối nguy → Nhận diện mối nguy → Lập trình phòng thủ → Chứng nhận an toàn",
        "Đặc tả yêu cầu an toàn → Nhận diện mối nguy → Kiểm thử đơn vị → Phân tích mối nguy",
        "Nhận diện mối nguy (Hazard identification) → Đánh giá mối nguy (Hazard assessment) → Phân tích mối nguy (Hazard analysis) → Đặc tả yêu cầu an toàn (Safety requirements specification)"
      ],
      "key": [
        3
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 15)",
      "why": "Slide 15 nêu rõ 4 bước tuần tự của Hazard-driven analysis: Hazard identification → Hazard assessment → Hazard analysis → Safety requirements specification."
    },
    {
      "section": "3.2 Yêu cầu an toàn & Phân tích mối nguy",
      "q": "Trong bước Đánh giá mối nguy (Hazard assessment / Risk triangle), rủi ro được phân thành 3 vùng nào?",
      "options": [
        "Không thể chấp nhận (Intolerable), Thấp nhất có thể một cách hợp lý (ALARP – As Low As Reasonably Practical), và Chấp nhận được (Acceptable)",
        "Bí mật (Confidential), Toàn vẹn (Integrity), và Sẵn sàng (Availability)",
        "Cao (High), Trung bình (Medium), và Không đáng kể (Zero)",
        "Phần cứng (Hardware), Phần mềm (Software), và Vận hành (Operational)"
      ],
      "key": [
        0
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 18-19)",
      "why": "Tam giác rủi ro (Risk triangle) chia làm 3 vùng: Intolerable (tuyệt đối không được xảy ra), ALARP (giảm thiểu hợp lý trong giới hạn chi phí/tiến độ) và Acceptable (chấp nhận được, không tốn thêm chi phí giảm)."
    },
    {
      "section": "3.2 Yêu cầu an toàn & Phân tích mối nguy",
      "q": "Trong bảng phân loại rủi ro của hệ thống bơm tiêm insulin (Insulin pump), những mối nguy nào được xếp vào mức 'Intolerable' (không thể chấp nhận)? (Chọn nhiều đáp án)",
      "options": [
        "Tính toán quá liều insulin (Insulin overdose computation)",
        "Hết pin / mất nguồn (Power failure)",
        "Lắp đặt máy sai cách (Machine incorrectly fitted)",
        "Phản ứng dị ứng nhẹ (Allergic reaction)"
      ],
      "key": [
        0,
        2
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 21)",
      "why": "Theo bảng Slide 21: Insulin overdose computation (Medium prob, High severity → Intolerable) và Machine incorrectly fitted (High prob, High severity → Intolerable). Power failure và Allergic reaction được xếp loại Acceptable."
    },
    {
      "section": "3.2 Yêu cầu an toàn & Phân tích mối nguy",
      "q": "Phân tích cây lỗi (Fault-tree analysis – FTA) là kỹ thuật phân tích mối nguy theo hướng nào?",
      "options": [
        "Kỹ thuật kiểm thử hộp đen dựa trên hồ sơ vận hành",
        "Kỹ thuật mã hóa dữ liệu đầu vào trước khi lưu xuống cơ sở dữ liệu",
        "Kỹ thuật quy nạp từ dưới lên (Inductive, bottom-up): bắt đầu từ một lỗi linh kiện rồi suy ra mọi mối nguy có thể",
        "Kỹ thuật suy diễn từ trên xuống (Deductive, top-down): đặt mối nguy/rủi ro ở gốc cây rồi truy ngược các trạng thái/nguyên nhân kết hợp qua cổng AND/OR"
      ],
      "key": [
        3
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 22-23)",
      "why": "Slide 22-23 phân biệt rõ Inductive (bottom-up) và Deductive (top-down), trong đó Fault-tree analysis là kỹ thuật deductive top-down liên kết các điều kiện bằng cổng AND và OR."
    },
    {
      "section": "3.2 Yêu cầu an toàn & Phân tích mối nguy",
      "q": "Ba chiến lược đạt được an toàn / giảm thiểu rủi ro (Safety achievement / Risk reduction strategies) bao gồm những gì? (Chọn nhiều đáp án)",
      "options": [
        "Tăng tốc độ thực thi (Performance boosting): loại bỏ mọi bước kiểm tra đầu vào để giảm độ trễ",
        "Phát hiện và loại bỏ mối nguy (Hazard detection and removal): phát hiện và xử lý trước khi thành tai nạn",
        "Tránh mối nguy (Hazard avoidance): thiết kế để một số lớp mối nguy không thể phát sinh",
        "Hạn chế thiệt hại (Damage limitation): tích hợp cơ chế bảo vệ giảm thiểu tổn thất nếu tai nạn xảy ra"
      ],
      "key": [
        1,
        2,
        3
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 10, 26-27)",
      "why": "Slide 10 và 26 liệt kê đúng 3 chiến lược: Hazard avoidance, Hazard detection and removal, và Damage limitation; hệ thống thực tế thường kết hợp cả ba."
    },
    {
      "section": "3.2 Yêu cầu an toàn & Phân tích mối nguy",
      "q": "Trong hệ thống bơm tiêm insulin, người dùng có thể tự thay kim/nguồn insulin và chỉnh liều tối đa đơn lẻ hoặc liều tối đa theo ngày. Các yêu cầu an toàn dạng 'shall not' hoặc bảo vệ nào sau đây giúp phòng tránh tai nạn do lỗi người dùng hoặc lỗi thuật toán? (Chọn nhiều đáp án)",
      "options": [
        "Cho phép người dùng nhập giá trị liều tối đa bất kỳ không cần kiểm tra biên hay xác nhận lại",
        "Hệ thống không được phép tiêm một liều đơn vượt quá ngưỡng tối đa an toàn đã quy định (SR1)",
        "Hệ thống không được phép tiêm tổng liều tích lũy trong ngày vượt quá ngưỡng tối đa hàng ngày (SR2)",
        "Khi phát hiện bất thường phần cứng/phần mềm, hệ thống phải phát chuông báo động và tạm ngưng bơm insulin cho đến khi người dùng đặt lại (SR5, SR6)"
      ],
      "key": [
        1,
        2,
        3
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 28-29) & FINAL-251 Q4",
      "why": "Slide 29 đưa ra các yêu cầu an toàn SR1–SR6 cho bơm insulin (giới hạn liều đơn, giới hạn liều tích lũy ngày, tự chẩn đoán định kỳ, xử lý ngoại lệ, báo động và tạm ngưng bơm khi có bất thường)."
    },
    {
      "section": "3.3 Quy trình kỹ nghệ an toàn & Phân tích tĩnh",
      "q": "Kiểm tra mô hình (Model checking) đặc biệt có giá trị trong việc xác minh loại hệ thống nào?",
      "options": [
        "Các hệ thống siêu lớn hàng trăm triệu dòng mã với chi phí tính toán gần như bằng không",
        "Các hệ thống không có bất kỳ đặc tả hay mô hình trạng thái nào",
        "Các hệ thống đồng thời (concurrent systems) vốn rất khó kiểm thử bằng phương pháp thông thường, nhờ khả năng duyệt vét cạn mọi đường đi/trạng thái trong mô hình hữu hạn mở rộng",
        "Các hệ thống giao diện người dùng đồ họa (GUI) có thiết kế thay đổi hàng ngày"
      ],
      "key": [
        2
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 35)",
      "why": "Slide 35 nêu rõ Model checking xây dựng extended finite state model, duyệt tất cả các đường đi để kiểm tra thuộc tính; cực kỳ hữu ích cho concurrent systems (dù chi phí tính toán cao nên thực tế phù hợp hệ thống nhỏ đến trung bình)."
    },
    {
      "section": "3.3 Quy trình kỹ nghệ an toàn & Phân tích tĩnh",
      "q": "Phân tích tĩnh tự động (Automated static analysis) có thể phát hiện những nhóm lỗi nào sau đây mà không cần thực thi chương trình? (Chọn nhiều đáp án)",
      "options": [
        "Lỗi điều khiển (Control faults): mã không thể tới được (unreachable code), nhảy vô điều kiện vào vòng lặp",
        "Lỗi dữ liệu (Data faults): biến dùng trước khi khởi tạo, biến khai báo không dùng, khả năng vượt biên mảng",
        "Lỗi giao diện & quản lý bộ nhớ (Interface & Storage management faults): sai kiểu/số lượng tham số, con trỏ chưa gán, rò rỉ bộ nhớ",
        "Lỗi yêu cầu nghiệp vụ sai ý định khách hàng không được ghi trong đặc tả"
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 37-39)",
      "why": "Bảng Slide 38 liệt kê 5 nhóm lỗi phân tích tĩnh phát hiện được: Data, Control, Input/output, Interface, Storage management. Phân tích tĩnh là công cụ bổ trợ (không thay thế) cho inspection và không thể tự biết yêu cầu nghiệp vụ bị viết sai ý khách hàng."
    },
    {
      "section": "3.3 Quy trình kỹ nghệ an toàn & Phân tích tĩnh",
      "q": "Tại sao phương pháp hình thức (Formal methods) dù rất mạnh nhưng vẫn KHÔNG thể đảm bảo tuyệt đối 100% tính an toàn của hệ thống? (Chọn nhiều đáp án)",
      "options": [
        "Vì không có công cụ nào hỗ trợ kiểm tra mô hình tự động",
        "Chứng minh hình thức (program proofs) thường lớn và phức tạp nên bản thân chứng minh cũng có thể chứa lỗi",
        "Bản thân đặc tả hình thức có thể không phản ánh đúng nhu cầu thực tế của người dùng vì người dùng hiếm khi đọc hiểu ký pháp toán học",
        "Phương pháp hình thức không thể kiểm tra được tính nhất quán toán học của đặc tả"
      ],
      "key": [
        1,
        2
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 34)",
      "why": "Slide 34 nêu chính xác 2 lý do khiến Formal methods không thể đảm bảo tuyệt đối an toàn: (1) đặc tả có thể không đúng yêu cầu thực, và (2) bản thân chứng minh có thể có lỗi."
    },
    {
      "section": "3.4 Hồ sơ an toàn & Lập luận an toàn (Safety Cases)",
      "q": "Hồ sơ an toàn (Safety case) là gì và thường được yêu cầu trong trường hợp nào?",
      "options": [
        "Là tập tài liệu có cấu trúc chứa các lập luận và bằng chứng thuyết phục rằng hệ thống đủ an toàn cho ứng dụng và môi trường cụ thể; thường bắt buộc để cơ quan quản lý (regulator) chứng nhận trước khi vận hành",
        "Là tệp nhật ký lỗi (crash log) chỉ được viết sau khi tai nạn đã xảy ra",
        "Là bản hợp đồng thương mại quy định mức phạt khi giao phần mềm trễ hạn",
        "Là tài liệu hướng dẫn cài đặt phần mềm cho người dùng cuối"
      ],
      "key": [
        0
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 41-44)",
      "why": "Slide 41-42 định nghĩa Safety case là tập bằng chứng và lập luận có cấu trúc chứng minh hệ thống đủ an toàn để cơ quan quản lý phê duyệt chứng nhận."
    },
    {
      "section": "3.4 Hồ sơ an toàn & Lập luận an toàn (Safety Cases)",
      "q": "Lập luận an toàn phần mềm (Software safety arguments) khác với chứng minh tính đúng đắn (correctness arguments) ở điểm nào và thường dùng phương pháp chứng minh nào?",
      "options": [
        "Bắt đầu từ đầu hàm main và bỏ qua các nhánh điều kiện if-else",
        "Yếu hơn chứng minh đúng đắn (chỉ cần chứng minh hệ thống không thể rơi vào trạng thái mất an toàn, không cần chứng minh đúng toàn bộ đặc tả) và thường dùng chứng minh phản chứng (proof by contradiction) đi ngược từ điểm thoát mã nguồn",
        "Mạnh hơn chứng minh đúng đắn vì phải chứng minh chương trình chạy nhanh hơn thời gian thực",
        "Chỉ dùng kiểm thử ngẫu nhiên mà không cần phân tích các nhánh mã nguồn"
      ],
      "key": [
        1
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 48-54)",
      "why": "Slide 50-51 nêu rõ: Safety arguments yếu hơn correctness arguments (chỉ cần chỉ ra không thể vào trạng thái mất an toàn), dùng proof by contradiction: giả sử điều kiện thoát an toàn bị sai, rồi đi ngược từ cuối đoạn mã chỉ ra mọi đường đi đều mâu thuẫn giả sử đó."
    },
    {
      "section": "3.1 Bài tập nâng cao · Tính xác suất Cây lỗi (Fault Tree Analysis)",
      "q": "Một cây lỗi (FTA) mô hình hóa sự kiện nguy hiểm đỉnh H (bơm quá liều thuốc) xảy ra khi (E₁ AND E₂) OR E₃, trong đó các sự kiện cơ sở độc lập có xác suất xảy ra trong một ca vận hành là: P(E₁) = 0,02 (lỗi cảm biến lưu lượng), P(E₂) = 0,05 (lỗi bộ giám sát phần mềm), và P(E₃) = 0,004 (kẹt van cơ khí ở trạng thái mở). Xác suất xảy ra sự kiện đỉnh P(H) và điểm yếu nghiêm trọng nhất của thiết kế là gì?",
      "options": [
        "P(H) = 0,000004 (4,0 × 10⁻⁶); hệ thống không có điểm lỗi đơn nào.",
        "P(H) = 0,074000 (≈ 7,40 × 10⁻²); E₂ là nguyên nhân chính vì có xác suất đơn lẻ lớn nhất.",
        "P(H) = 0,004996 (≈ 5,00 × 10⁻³); E₃ là tập cắt tối thiểu bậc 1 (single point of failure) chi phối 80% rủi ro.",
        "P(H) = 0,005000 chính xác bằng tổng P(E₁)·P(E₂) + P(E₃) do mọi cổng OR đều cộng tuyến tính tuyệt đối."
      ],
      "key": [
        2
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 3",
      "why": "Tính nhánh cổng AND: P(E₁ AND E₂) = P(E₁) × P(E₂) = 0,02 × 0,05 = 0,001. Tính cổng OR ở đỉnh: P(H) = 1 − (1 − P(E₁ AND E₂)) × (1 − P(E₃)) = 1 − (1 − 0,001) × (1 − 0,004) = 1 − 0,999 × 0,996 = 1 − 0,995004 = 0,004996. Tập cắt tối thiểu (minimal cut sets) là {E₁, E₂} (bậc 2, đóng góp 0,001) và {E₃} (bậc 1 — điểm lỗi đơn, đóng góp 0,004 ≈ 80% tổng rủi ro).",
      "level": "advanced"
    },
    {
      "section": "3.2 Bài tập nâng cao · So sánh phương án giảm rủi ro trên Cây lỗi",
      "q": "Xét cây lỗi cơ sở của một máy bơm insulin: H = (S₁ AND S₂) OR V, với P(S₁) = 0,01, P(S₂) = 0,01 và P(V) = 0,005 (độc lập). Kỹ sư an toàn cân nhắc 2 phương án cải tiến cùng chi phí: Phương án A thêm van khóa độc lập thứ hai V₂ nối cổng AND với V (P(V₂) = 0,005); Phương án B nâng cấp cảm biến S₁ giảm xác suất lỗi 10 lần xuống P(S₁') = 0,001. Nhận định định lượng nào sau đây là ĐÚNG?",
      "options": [
        "Phương án B hiệu quả hơn vì cải thiện trực tiếp thành phần có xác suất lỗi lớn nhất là S₁.",
        "Phương án A làm tăng P(H) vì thêm phần cứng đồng nghĩa thêm nguồn phát sinh lỗi.",
        "Hai phương án cho mức giảm xác suất sự kiện đỉnh H tương đương nhau vì đều giảm một nhánh đi ít nhất 10 lần.",
        "Phương án A làm giảm P(H) từ ≈ 5,10 × 10⁻³ xuống ≈ 1,25 × 10⁻⁴ (giảm hơn 40 lần), vượt trội hoàn toàn so với Phương án B (chỉ giảm xuống ≈ 5,01 × 10⁻³)."
      ],
      "key": [
        3
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 3",
      "why": "Tính toán chính xác: P(H_base) = 1 − (1 − 0,01×0,01)(1 − 0,005) = 1 − 0,9999×0,995 = 0,0050995 ≈ 5,10 × 10⁻³. Với Phương án A (thêm van V₂ qua cổng AND để triệt tiêu điểm lỗi đơn V): P(V_new) = 0,005 × 0,005 = 2,5 × 10⁻⁵ → P(H_A) = 1 − (1 − 10⁻⁴)(1 − 2,5×10⁻⁵) ≈ 0,000125 (1,25 × 10⁻⁴), giảm khoảng 40,8 lần! Với Phương án B: P(H_B) = 1 − (1 − 10⁻⁵)(1 − 0,005) ≈ 0,00500995 (gần như không đổi vì vẫn bị V chi phối). Bài học cốt lõi của FTA: luôn ưu tiên loại bỏ tập cắt tối thiểu bậc 1.",
      "level": "advanced"
    },
    {
      "section": "3.3 Bài tập nâng cao · Nguyên tắc Tam giác rủi ro ALARP",
      "q": "Trong đánh giá an toàn hệ thống phanh tự động tàu hỏa theo nguyên tắc ALARP (As Low As Reasonably Practicable), một mối nguy được xếp vào vùng Không thể chấp nhận (Intolerable region), trong khi một mối nguy khác nằm ở vùng ALARP (vùng giữa). Quyết định kỹ nghệ phù hợp theo chuẩn an toàn là gì?",
      "options": [
        "Mối nguy ở vùng Không thể chấp nhận phải được giảm thiểu bằng mọi giá hoặc hủy bỏ thiết kế (không xét cân đối chi phí-lợi ích); mối nguy ở vùng ALARP phải được giảm xuống mức thấp nhất có thể trừ khi chi phí giảm thêm hoàn toàn bất tương xứng (grossly disproportionate) với lợi ích an toàn đạt được.",
        "Cả hai vùng đều chỉ cần áp dụng phân tích chi phí-lợi ích (Cost-Benefit Analysis); nếu chi phí sửa vượt quá ngân sách dự án thì được phép chấp nhận rủi ro.",
        "Mối nguy ở vùng ALARP được coi là an toàn tuyệt đối nên không cần ghi nhận vào Hồ sơ an toàn (Safety Case).",
        "Chỉ cần mua bảo hiểm trách nhiệm cho mối nguy ở vùng Không thể chấp nhận để chuyển nó sang vùng Chấp nhận rộng rãi (Broadly Acceptable)."
      ],
      "key": [
        0
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 3",
      "why": "Tam giác ALARP chia rủi ro thành 3 vùng: (1) Intolerable: rủi ro không thể biện minh dưới bất kỳ lý do kinh tế nào — bắt buộc phải thiết kế lại để hạ rủi ro hoặc dừng hệ thống; (2) ALARP (Tolerable): phải tiếp tục giảm rủi ro cho đến khi chứng minh được chi phí/nỗ lực giảm thêm là bất tương xứng nghiêm trọng (grossly disproportionate) so với lợi ích an toàn; (3) Broadly Acceptable: rủi ro rất thấp, chỉ cần duy trì giám sát định kỳ.",
      "level": "advanced"
    },
    {
      "section": "3.4 Bài tập nâng cao · Hồ sơ an toàn (Safety Case) & Ký pháp GSN",
      "q": "Khi xây dựng Hồ sơ an toàn (Safety Case) bằng ký pháp cấu trúc mục tiêu GSN (Goal Structuring Notation) cho phần mềm điều khiển bay yêu cầu xác suất lỗi nguy hiểm < 10⁻⁹/giờ bay, những phát biểu nào sau đây là ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "Trong GSN, Goal (hình chữ nhật) diễn đạt tuyên bố an toàn cần chứng minh, Strategy (hình bình hành) giải thích cách phân rã lập luận, và Solution (hình tròn) liên kết tới bằng chứng cụ thể (Evidence).",
        "Không thể chỉ dựa vào kiểm thử thống kê hộp đen (black-box testing) làm bằng chứng duy nhất cho mức 10⁻⁹/giờ vì sẽ cần hàng trăm nghìn năm kiểm thử liên tục.",
        "Safety Case tốt phải kết hợp lập luận có cấu trúc (structured arguments) với nhiều loại bằng chứng đa dạng: phân tích hình thức, kiểm chứng mô hình, đánh giá quy trình, phân tích cây lỗi và kết quả kiểm thử.",
        "Trong GSN, chỉ cần liệt kê thật nhiều file log kiểm thử mà không cần giải thích ngữ cảnh (Context) hay giả định (Assumption) vì bằng chứng tự nó đã đủ thuyết phục."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 3",
      "why": "Phát biểu 0, 1 và 2 đều đúng: GSN chuẩn hóa cấu trúc lập luận bằng Goal, Strategy, Context, Assumption, Justification và Solution/Evidence (0). Theo Littlewood & Strigini, chứng minh mức 10⁻⁹/giờ thuần túy bằng kiểm thử là bất khả thi về mặt thời gian (1), nên Safety Case phải kết hợp đa dạng bằng chứng kỹ nghệ và quy trình (2). Phát biểu (3) sai vì thiếu Context/Assumption sẽ làm lập luận an toàn trở nên vô nghĩa khi môi trường vận hành thay đổi.",
      "level": "advanced"
    },
    {
      "section": "3.5 Bài tập nâng cao · Tránh nguy hại, Phát hiện & Giảm nhẹ thiệt hại",
      "q": "Xét các cơ chế kỹ nghệ an toàn trong hệ thống y tế và hàng không. Những phân loại nào sau đây ghép ĐÚNG cơ chế với chiến lược kiểm soát nguy hại (Hazard Control)? (Chọn nhiều đáp án đúng)",
      "options": [
        "Thiết kế khóa liên động phần cứng (hardware interlock) ngăn máy xạ trị phát tia khi cửa phòng chưa đóng thuộc chiến lược Tránh nguy hại (Hazard Avoidance).",
        "Bộ đếm watchdog timer giám sát chu kỳ phản hồi của phần mềm điều khiển và kích hoạt khởi động lại an toàn thuộc chiến lược Phát hiện và loại bỏ nguy hại (Hazard Detection & Removal).",
        "Hệ thống tự động xả áp khẩn cấp hoặc kích hoạt phanh khẩn cấp khi vượt ngưỡng giới hạn thuộc chiến lược Giảm nhẹ thiệt hại (Damage Limitation).",
        "Mọi cơ chế an toàn trong hệ thống nhúng đều nên cài đặt hoàn toàn bằng phần mềm thay vì phần cứng để dễ cập nhật từ xa qua mạng."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 3",
      "why": "Phát biểu 0, 1 và 2 đúng: (0) Khóa liên động ngăn điều kiện nguy hại xảy ra ngay từ đầu (Hazard Avoidance); (1) Watchdog phát hiện phần mềm treo/lệch chuẩn trước khi gây tai nạn (Hazard Detection & Removal); (2) Xả áp/phanh khẩn cấp hạn chế hậu quả khi sự cố đã phát sinh (Damage Limitation). Phát biểu (3) sai vì nguyên tắc an toàn ưu tiên khóa cơ khí/phần cứng đơn giản, độc lập và dễ kiểm chứng hơn so với phần mềm phức tạp kết nối mạng.",
      "level": "advanced"
    },
    {
      "section": "4.1 Khái niệm, Chiều & Cấp độ bảo mật",
      "q": "Ba chiều cốt lõi của bảo mật (Security dimensions – mô hình CIA) bao gồm những yếu tố nào?",
      "options": [
        "Dự phòng (Redundancy), Đa dạng (Diversity), và Khả năng phục hồi (Resilience)",
        "Xác thực (Authentication), Phân quyền (Authorization), và Mã hóa (Encryption)",
        "Tính an toàn (Safety), Tính sửa chữa (Repairability), và Tính bảo trì (Maintainability)",
        "Tính bí mật (Confidentiality), Tính toàn vẹn (Integrity), và Tính sẵn sàng (Availability)"
      ],
      "key": [
        3
      ],
      "source": "Ch13 Security engineering.pptx (Slide 4) & FINAL-251 Q3",
      "why": "Slide 4 định nghĩa 3 chiều bảo mật: Confidentiality (không lộ cho người không được phép), Integrity (không bị sửa đổi/phá hỏng trái phép) và Availability (truy cập được khi cần)."
    },
    {
      "section": "4.1 Khái niệm, Chiều & Cấp độ bảo mật",
      "q": "Ba cấp độ bảo mật (Security levels) cần xem xét trong kỹ nghệ hệ thống bảo mật là gì?",
      "options": [
        "Bảo mật nội bộ, Bảo mật đám mây, và Bảo mật di động",
        "Bảo mật hạ tầng (Infrastructure security), Bảo mật ứng dụng (Application security), và Bảo mật vận hành (Operational security)",
        "Bảo mật phần cứng, Bảo mật trình biên dịch, và Bảo mật giao diện",
        "Bảo mật mức 1, Bảo mật mức 2, và Bảo mật mức 3"
      ],
      "key": [
        1
      ],
      "source": "Ch13 Security engineering.pptx (Slide 5-9) & FINAL-251 Q3",
      "why": "Slide 5-9 phân biệt 3 cấp độ: Infrastructure security (bài toán quản trị hệ thống/mạng), Application security (bài toán kỹ nghệ phần mềm thiết kế ứng dụng chống tấn công) và Operational security (vấn đề con người/xã hội khi vận hành)."
    },
    {
      "section": "4.1 Khái niệm, Chiều & Cấp độ bảo mật",
      "q": "Vì sao bảo mật (Security) là tiền đề thiết yếu (essential pre-requisite) cho độ tin cậy (Reliability) và tính an toàn (Safety) của các hệ thống nối mạng?",
      "options": [
        "Vì hệ thống không có bảo mật sẽ không thể biên dịch thành công",
        "Vì các khẳng định về độ tin cậy và an toàn giả định chương trình đang chạy giống hệt chương trình đã được phát triển/phân tích; nếu bị xâm nhập sửa đổi mã hoặc dữ liệu, mọi đảm bảo và hồ sơ an toàn đều mất hiệu lực",
        "Vì mã hóa dữ liệu luôn tự động loại bỏ mọi lỗi logic trong phần mềm",
        "Vì tấn công mạng chỉ làm giảm tốc độ CPU chứ không bao giờ làm sai dữ liệu"
      ],
      "key": [
        1
      ],
      "source": "Ch13 Security engineering.pptx (Slide 11-12, 18-19)",
      "why": "Slide 12 và 19 giải thích: nếu hệ thống nối mạng bị tấn công làm biến đổi mã thực thi hoặc dữ liệu, các giả định khi kiểm chứng độ tin cậy và safety case sẽ không còn đúng nữa."
    },
    {
      "section": "4.1 Khái niệm, Chiều & Cấp độ bảo mật",
      "q": "Trong thuật ngữ bảo mật (Security terminology), hãy chọn cặp định nghĩa ĐÚNG: (Chọn nhiều đáp án)",
      "options": [
        "Control (Biện pháp kiểm soát): biện pháp bảo vệ giúp làm giảm lỗ hổng của hệ thống (ví dụ mã hóa, kiểm tra mật khẩu mạnh)",
        "Attack (Tấn công): hành động khai thác lỗ hổng của hệ thống, thường từ bên ngoài và có chủ đích gây hại",
        "Vulnerability (Lỗ hổng): điểm yếu trong hệ thống có thể bị khai thác để gây tổn thất hoặc thiệt hại",
        "Exposure (Phơi nhiễm/Tổn thất): tài sản có giá trị cần được bảo vệ của hệ thống"
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Ch13 Security engineering.pptx (Slide 13-14)",
      "why": "Slide 13 định nghĩa: Asset mới là tài sản có giá trị cần bảo vệ; còn Exposure là tổn thất hoặc thiệt hại có thể xảy ra (mất dữ liệu, thiệt hại tài chính, uy tín, công sức phục hồi)."
    },
    {
      "section": "4.1 Khái niệm, Chiều & Cấp độ bảo mật",
      "q": "Trong 4 loại mối đe dọa (Threat types: Interception, Interruption, Modification, Fabrication), việc kẻ tấn công chèn thêm một giao dịch giả mạo để chuyển tiền vào tài khoản của mình trong hệ thống ngân hàng thuộc loại nào?",
      "options": [
        "Fabrication threat (Đe dọa giả mạo / chèn thông tin giả)",
        "Modification threat (Đe dọa chỉnh sửa dữ liệu có sẵn)",
        "Interception threat (Đe dọa chặn bắt / đọc lén)",
        "Interruption threat (Đe dọa gián đoạn dịch vụ)"
      ],
      "key": [
        0
      ],
      "source": "Ch13 Security engineering.pptx (Slide 15-16)",
      "why": "Slide 16 lấy chính ví dụ chèn giao dịch chuyển tiền giả trong hệ thống ngân hàng cho Fabrication threat. Interception là đọc trộm, Interruption là DoS làm mất sẵn sàng, Modification là sửa/xóa bản ghi có sẵn."
    },
    {
      "section": "4.2 Bảo mật trong tổ chức & Quản trị rủi ro",
      "q": "Vì sao bảo mật được xem là một vấn đề kinh doanh (business issue) chứ không chỉ là vấn đề kỹ thuật thuần túy?",
      "options": [
        "Vì mọi tài sản trong tổ chức đều phải được áp dụng mức bảo mật cao nhất như nhau bất kể chi phí",
        "Vì chính sách bảo mật phải là tài liệu kỹ thuật dài hàng nghìn trang chỉ dành cho quản trị mạng",
        "Vì các kỹ sư phần mềm không cần tham gia thiết kế cơ chế bảo mật",
        "Vì bảo mật rất tốn kém nên phải cân bằng chi phí biện pháp bảo vệ với giá trị tài sản và tổn thất tiềm năng (không hợp lý nếu chi nhiều hơn giá trị tài sản để bảo vệ nó)"
      ],
      "key": [
        3
      ],
      "source": "Ch13 Security engineering.pptx (Slide 21-24)",
      "why": "Slide 21-23 nhấn mạnh: quyết định bảo mật phải hiệu quả về chi phí (cost-effective) theo hướng tiếp cận dựa trên rủi ro, phân loại tài sản để bảo vệ tương xứng, và chính sách bảo mật phải ngắn gọn dễ hiểu cho mọi người."
    },
    {
      "section": "4.2 Bảo mật trong tổ chức & Quản trị rủi ro",
      "q": "Ba giai đoạn đánh giá rủi ro bảo mật (Security risk assessment) theo vòng đời hệ thống bao gồm những giai đoạn nào?",
      "options": [
        "Đánh giá bí mật, Đánh giá toàn vẹn, và Đánh giá sẵn sàng",
        "Đánh giá rủi ro sơ bộ (Preliminary), Đánh giá rủi ro theo vòng đời/thiết kế (Life cycle / Design), và Đánh giá rủi ro vận hành (Operational)",
        "Đánh giá trước bán hàng, Đánh giá trong kiểm thử, và Đánh giá khi hủy bỏ phần mềm",
        "Đánh giá phần cứng, Đánh giá mã nguồn, và Đánh giá hợp đồng"
      ],
      "key": [
        1
      ],
      "source": "Ch13 Security engineering.pptx (Slide 25-28)",
      "why": "Slide 25-28 mô tả 3 giai đoạn: Preliminary (xác định rủi ro tổng quát và yêu cầu bảo mật ban đầu), Life cycle/Design (cập nhật theo quyết định thiết kế, nền tảng, COTS) và Operational (tập trung hành vi con người và thay đổi tổ chức sau triển khai)."
    },
    {
      "section": "4.3 Yêu cầu bảo mật & Misuse Cases",
      "q": "Tại sao kỹ nghệ bảo mật (Security) thường được coi là bài toán KHÓ HƠN kỹ nghệ an toàn (Safety)? (Chọn nhiều đáp án)",
      "options": [
        "Ngắt hệ thống (shutting down) có thể tránh tai nạn an toàn, nhưng làm sập/ngắt hệ thống lại có thể chính là mục tiêu của kẻ tấn công (như DoS)",
        "Vì bảo mật không có bất kỳ hướng dẫn thiết kế hay phương pháp kiểm thử nào",
        "Khi xảy ra sự cố an toàn ta có thể điều tra nguyên nhân gốc, còn kẻ tấn công có chủ đích thường che giấu dấu vết và nguyên nhân",
        "Sự cố an toàn là ngẫu nhiên, còn trong bảo mật có kẻ tấn công thông minh, chủ động dò tìm lỗ hổng theo thời gian và hiểu biết điểm yếu hệ thống"
      ],
      "key": [
        0,
        2,
        3
      ],
      "source": "Ch13 Security engineering.pptx (Slide 30) & FINAL-251 Q3",
      "why": "Slide 30 nêu chính xác 4 điểm khác biệt khiến Security thách thức hơn Safety: môi trường thù địch, kẻ tấn công che giấu nguyên nhân, ngắt hệ thống có thể là mục tiêu tấn công, và đối thủ thông minh biết dò tìm phòng thủ theo thời gian."
    },
    {
      "section": "4.3 Yêu cầu bảo mật & Misuse Cases",
      "q": "Trong phân loại yêu cầu bảo mật theo hướng rủi ro, yêu cầu 'Duy trì bản ghi nhật ký mọi thay đổi trên một máy chủ tách biệt để phục hồi dữ liệu sau tấn công' thuộc nhóm nào?",
      "options": [
        "Yêu cầu né tránh rủi ro (Risk avoidance requirements)",
        "Yêu cầu giảm nhẹ/phục hồi rủi ro (Risk mitigation requirements)",
        "Yêu cầu không chối bỏ (Non-repudiation) thuần túy không liên quan phục hồi",
        "Yêu cầu miễn dịch mã độc (Immunity requirements)"
      ],
      "key": [
        1
      ],
      "source": "Ch13 Security engineering.pptx (Slide 32, 38)",
      "why": "Slide 32 chia 3 loại: Risk avoidance (thiết kế để rủi ro không thể phát sinh), Risk detection (phát hiện & vô hiệu hóa trước khi mất mát), và Risk mitigation (khôi phục tài sản sau khi tổn thất xảy ra)."
    },
    {
      "section": "4.3 Yêu cầu bảo mật & Misuse Cases",
      "q": "Trong ca lạm dụng (Misuse case) 'Intercept transfer' của hệ thống Mentcare, biện pháp kỹ thuật nào được chuyển hóa thành yêu cầu bảo mật để chống nghe lén gói tin và giả mạo máy chủ (spoof server)?",
      "options": [
        "Mọi giao tiếp giữa client và server phải dùng SSL/HTTPS với xác thực dựa trên chứng chỉ số (certificate-based authentication) và mã hóa dữ liệu truyền",
        "Gửi dữ liệu bệnh nhân dưới dạng văn bản thuần (plaintext) qua HTTP để tăng tốc độ",
        "Xóa toàn bộ nhật ký truyền dữ liệu sau mỗi giây",
        "Cho phép mọi máy tính cá nhân không cần xác thực truy cập trực tiếp vào CSDL bệnh nhân"
      ],
      "key": [
        0
      ],
      "source": "Ch13 Security engineering.pptx (Slide 42-43)",
      "why": "Slide 43 chỉ ra yêu cầu bảo mật cho Misuse case 'Intercept transfer' là sử dụng SSL/HTTPS kết hợp xác thực bằng chứng chỉ số và mã hóa đường truyền, cùng khóa phòng thiết bị mạng."
    },
    {
      "section": "4.4 Thiết kế hệ thống bảo mật",
      "q": "Hai vấn đề kiến trúc cơ bản (thường có sự đánh đổi với nhau) cần cân nhắc khi thiết kế kiến trúc hệ thống bảo mật là gì?",
      "options": [
        "Bảo vệ (Protection: tổ chức lớp bảo vệ tài sản quan trọng) và Phân tán (Distribution: phân tán tài sản để giảm thiểu thiệt hại khi một phần bị tấn công)",
        "Đóng gói giao diện (UI packaging) và Nén ảnh (Image compression)",
        "Tập trung hóa dữ liệu (Centralization) và Xóa bỏ sao lưu (No-backup)",
        "Biên dịch (Compilation) và Thông dịch (Interpretation)"
      ],
      "key": [
        0
      ],
      "source": "Ch13 Security engineering.pptx (Slide 54-57)",
      "why": "Slide 54 nêu 2 vấn đề kiến trúc cốt lõi: Protection (kiến trúc bảo vệ phân lớp: platform, application, record) và Distribution (phân tán tài sản giúp chống DoS và tránh mất toàn bộ dịch vụ, nhưng chi phí bảo vệ cao hơn)."
    },
    {
      "section": "4.4 Thiết kế hệ thống bảo mật",
      "q": "Kiến trúc bảo vệ phân lớp (Layered protection architecture) trong thiết kế bảo mật bao gồm 3 lớp bảo vệ nào từ ngoài vào trong?",
      "options": [
        "Bảo vệ mức hợp đồng → Bảo vệ mức kiểm thử → Bảo vệ mức bảo trì",
        "Bảo vệ mức mạng LAN → Bảo vệ mức trình biên dịch → Bảo vệ mức thanh ghi CPU",
        "Bảo vệ mức người dùng → Bảo vệ mức trình duyệt → Bảo vệ mức phần cứng ổ cứng",
        "Bảo vệ mức nền tảng (Platform-level) → Bảo vệ mức ứng dụng (Application-level) → Bảo vệ mức bản ghi (Record-level)"
      ],
      "key": [
        3
      ],
      "source": "Ch13 Security engineering.pptx (Slide 55-56)",
      "why": "Slide 55 định nghĩa 3 lớp của layered protection architecture: Platform-level protection, Application-level protection và Record-level protection."
    },
    {
      "section": "4.4 Thiết kế hệ thống bảo mật",
      "q": "Trong 10 nguyên tắc hướng dẫn thiết kế hệ thống bảo mật (Design guidelines for secure systems engineering), nguyên tắc 'Fail securely' có nghĩa là gì?",
      "options": [
        "Tắt toàn bộ mã hóa khi máy chủ bị quá tải để duy trì hiệu năng",
        "Khi hệ thống gặp lỗi, tự động mở quyền quản trị cho mọi người dùng để nhanh chóng khắc phục",
        "Không bao giờ ghi nhật ký lỗi để tránh tốn dung lượng ổ đĩa",
        "Khi hệ thống gặp sự cố vì bất kỳ lý do nào, phải đảm bảo thông tin nhạy cảm không thể bị truy cập bởi người không có quyền ngay cả khi cơ chế bảo mật thông thường bị ngừng hoạt động"
      ],
      "key": [
        3
      ],
      "source": "Ch13 Security engineering.pptx (Slide 60-61)",
      "why": "Slide 61 định nghĩa 'Fail securely': khi hệ thống gặp sự cố, dữ liệu nhạy cảm vẫn phải được bảo vệ khỏi truy cập trái phép dù quy trình bảo mật bình thường không khả dụng."
    },
    {
      "section": "4.4 Thiết kế hệ thống bảo mật",
      "q": "Những nguyên tắc nào sau đây thuộc 10 hướng dẫn thiết kế hệ thống bảo mật của Sommerville? (Chọn nhiều đáp án)",
      "options": [
        "Đặc tả định dạng mọi đầu vào (Specify the format of all system inputs) và thiết kế cho khả năng phục hồi (Design for recoverability)",
        "Cân bằng giữa bảo mật và tính dễ sử dụng (Balance security and usability) và ghi nhật ký hành động người dùng (Log user actions)",
        "Tránh điểm lỗi bảo mật đơn lẻ (Avoid a single point of failure) và phân khoang tài sản (Compartmentalize your assets)",
        "Ẩn toàn bộ chính sách bảo mật khỏi nhân viên trong tổ chức để không ai biết quy định"
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Ch13 Security engineering.pptx (Slide 60-63)",
      "why": "Tránh điểm lỗi đơn lẻ, phân khoang tài sản, cân bằng bảo mật–khả dụng, ghi log, đặc tả định dạng đầu vào và thiết kế cho khả năng phục hồi đều thuộc 10 nguyên tắc thiết kế bảo mật (Slide 60). Nguyên tắc 1 yêu cầu dựa trên chính sách bảo mật tường minh và phổ biến cho tổ chức chứ không che giấu."
    },
    {
      "section": "4.5 Kiểm thử & Đảm bảo bảo mật",
      "q": "Bốn phương pháp chính để thẩm định bảo mật (Security validation) một hệ thống phần mềm bao gồm những gì?",
      "options": [
        "Kiểm thử đơn vị, Kiểm thử chấp nhận người dùng, Kiểm thử hiệu năng, và Kiểm thử khả dụng",
        "Phân tích cây lỗi, Hồ sơ vận hành, Kiểm thử thống kê, và Dự phòng N phiên bản",
        "Kiểm thử dựa trên kinh nghiệm (Experience-based testing), Kiểm thử xâm nhập (Penetration testing), Phân tích bằng công cụ (Tool-based analysis), và Xác minh hình thức (Formal verification)",
        "Lập trình cặp, Tái cấu trúc mã, Tích hợp liên tục, và Scrum hàng ngày"
      ],
      "key": [
        2
      ],
      "source": "Ch13 Security engineering.pptx (Slide 69)",
      "why": "Slide 69 liệt kê đúng 4 phương pháp security validation: Experience-based testing, Penetration testing, Tool-based analysis (như password checker) và Formal verification."
    },
    {
      "section": "4.5 Kiểm thử & Đảm bảo bảo mật",
      "q": "Khi thẩm định một hệ thống bảo vệ bằng mật khẩu (password protection system) theo danh sách kiểm tra bảo mật (security checklist) và các phương pháp validation, những bước nào sau đây là hợp lý? (Chọn nhiều đáp án)",
      "options": [
        "Dùng công cụ kiểm tra mật khẩu (password checker) để xác minh hệ thống từ chối mật khẩu yếu/từ điển và yêu cầu kết hợp chữ, số, ký tự đặc biệt",
        "Chỉ kiểm tra xem người dùng có thể đăng nhập thành công với một mật khẩu đúng duy nhất là đủ",
        "Thực hiện kiểm thử xâm nhập (penetration testing) mô phỏng tấn công dò mật khẩu (brute-force/dictionary), kiểm tra giới hạn số lần nhập sai và tự động ngắt phiên khi không hoạt động",
        "Kiểm tra bằng phân tích tĩnh/kiểm thử đầu vào xem biểu mẫu đăng nhập có chống được lỗ hổng đầu vào (như SQL injection, tràn bộ đệm) và mật khẩu có được lưu trữ/truyền an toàn (mã hóa/băm) hay không"
      ],
      "key": [
        0,
        2,
        3
      ],
      "source": "Ch13 Security engineering.pptx (Slide 68-70) & FINAL-251 Q5",
      "why": "Slide 68-70 nhấn mạnh thẩm định bảo mật cần kết hợp kiểm thử kinh nghiệm/checklist (độ mạnh mật khẩu, hết phiên tự động, kiểm tra đầu vào), công cụ kiểm tra và penetration testing."
    },
    {
      "section": "4.1 Bài tập nâng cao · Đánh giá rủi ro bảo mật định lượng (ALE/SLE)",
      "q": "Một cổng giao dịch tài chính có giá trị tài sản dữ liệu AV = 2.000 triệu VNĐ. Nếu xảy ra tấn công khai thác lỗ hổng SQL Injection, hệ số phơi nhiễm (Exposure Factor) là EF = 40%, với tần suất dự kiến hàng năm ARO = 0,5 lần/năm. Doanh nghiệp cân nhắc triển khai giải pháp WAF + kiểm soát truy vấn tham số hóa với chi phí 150 triệu VNĐ/năm, giúp giảm ARO xuống còn 0,05 lần/năm (EF không đổi). Lợi ích ròng hàng năm (Annual Net Benefit) của biện pháp kiểm soát này là bao nhiêu?",
      "options": [
        "360 triệu VNĐ/năm (ALE giảm từ 400 triệu xuống 40 triệu, chưa trừ chi phí).",
        "210 triệu VNĐ/năm (tiết kiệm rủi ro 360 triệu trừ chi phí kiểm soát 150 triệu).",
        "610 triệu VNĐ/năm (SLE = 800 triệu trừ chi phí kiểm soát 150 triệu và ALE sau = 40 triệu).",
        "-110 triệu VNĐ/năm (chi phí triển khai lớn hơn tổn thất hàng năm sau khi giảm)."
      ],
      "key": [
        1
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 4",
      "why": "Tính toán theo mô hình đánh giá rủi ro định lượng: SLE (Single Loss Expectancy) = AV × EF = 2.000 × 0,40 = 800 triệu VNĐ. ALE trước khi có kiểm soát = SLE × ARO_before = 800 × 0,5 = 400 triệu VNĐ/năm. ALE sau khi có kiểm soát = 800 × 0,05 = 40 triệu VNĐ/năm. Lợi ích ròng hàng năm = (ALE_before − ALE_after) − Cost = (400 − 40) − 150 = 210 triệu VNĐ/năm → Rất đáng đầu tư.",
      "level": "advanced"
    },
    {
      "section": "4.2 Bài tập nâng cao · Mô hình Kiểm soát Truy cập Bell-LaPadula & Clark-Wilson",
      "q": "Một hệ thống quản lý hồ sơ mật quốc phòng ưu tiên tuyệt đối tính Bảo mật thông tin (Confidentiality) nhằm chống rò rỉ dữ liệu từ mức Tối mật xuống mức Công khai. Ngược lại, một hệ thống lõi kế toán ngân hàng ưu tiên tuyệt đối tính Toàn vẹn dữ liệu (Integrity), yêu cầu mọi giao dịch phải đi qua quy trình chuẩn hóa và phân tách nhiệm vụ (Separation of Duties). Cặp mô hình kiểm soát truy cập nào phù hợp nhất cho hai hệ thống trên?",
      "options": [
        "Chỉ sử dụng Discretionary Access Control (DAC) cho cả hai hệ thống để chủ sở hữu file tự do chia sẻ quyền.",
        "Clark-Wilson cho hệ thống quốc phòng; Bell-LaPadula cho hệ thống ngân hàng.",
        "Bell-LaPadula (No Read Down, No Write Up) cho cả hai hệ thống để đồng thời bảo vệ Confidentiality và Integrity.",
        "Bell-LaPadula (No Read Up, No Write Down) cho hệ thống quốc phòng; Clark-Wilson (well-formed transactions & separation of duties) cho hệ thống ngân hàng."
      ],
      "key": [
        3
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 4",
      "why": "Bell-LaPadula bảo vệ Confidentiality với 2 quy tắc cốt lõi: Simple Security Property (No Read Up — không đọc mức cao hơn) và *-Property (No Write Down — không ghi xuống mức thấp hơn để tránh rò rỉ). Clark-Wilson là mô hình chuẩn cho Integrity trong hệ thống thương mại/ngân hàng, yêu cầu dữ liệu chỉ được thay đổi thông qua Transformation Procedures (giao dịch chuẩn hóa) và áp dụng Separation of Duties (ví dụ người tạo lệnh khác người duyệt lệnh).",
      "level": "advanced"
    },
    {
      "section": "4.3 Bài tập nâng cao · So sánh RBAC và ABAC trong hệ thống đa người thuê",
      "q": "Một nền tảng bệnh án điện tử (EMR) phục vụ 50 bệnh viện cần thực thi quy tắc: 'Bác sĩ chỉ được xem bệnh án của bệnh nhân thuộc khoa mình đang công tác, trong ca trực từ 07:00–19:00, từ dải IP nội bộ bệnh viện, trừ trường hợp kích hoạt chế độ cấp cứu break-glass có ghi nhật ký'. Nếu chỉ dùng RBAC truyền thống sẽ gặp nhược điểm gì và mô hình nào phù hợp hơn?",
      "options": [
        "RBAC truyền thống sẽ dẫn đến hiện tượng 'bùng nổ vai trò' (role explosion) do phải tạo tổ hợp quá nhiều role tĩnh theo bệnh viện/khoa/ca trực; nên dùng ABAC (Attribute-Based Access Control) đánh giá chính sách động theo thuộc tính chủ thể, tài nguyên và môi trường.",
        "RBAC truyền thống không hỗ trợ phân quyền theo chức danh bác sĩ, nên phải chuyển sang mô hình ACL theo từng tệp tin.",
        "ABAC chỉ dùng cho xác thực mật khẩu, không thể kết hợp cùng RBAC trong hệ thống y tế.",
        "RBAC truyền thống xử lý tốt mọi điều kiện thời gian và địa chỉ IP mà không cần bất kỳ phần mở rộng nào."
      ],
      "key": [
        0
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 4",
      "why": "RBAC (Role-Based Access Control) gán quyền theo vai trò tĩnh; khi chính sách phụ thuộc nhiều ngữ cảnh động (bệnh viện, khoa, quan hệ bác sĩ–bệnh nhân, khung giờ ca trực, IP, trạng thái cấp cứu), số lượng role tăng theo tích Đề-các gây 'role explosion' rất khó quản trị. ABAC (hoặc kết hợp RBAC + ABAC) cho phép viết chính sách động dựa trên thuộc tính (subject, resource, action, environment).",
      "level": "advanced"
    },
    {
      "section": "4.4 Bài tập nâng cao · Mô hình hóa mối đe dọa STRIDE & Phòng thủ theo chiều sâu",
      "q": "Trong một hệ thống chuyển khoản liên ngân hàng, kẻ tấn công nội bộ (insider) có quyền quản trị hệ thống cố gắng xóa hoặc chỉnh sửa các bản ghi nhật ký giao dịch (audit logs) sau khi thực hiện chuyển tiền trái phép để chối bỏ hành vi. Trong mô hình STRIDE, đây là cặp mối đe dọa nào và biện pháp Phòng thủ theo chiều sâu (Defense-in-Depth) hiệu quả nhất là gì?",
      "options": [
        "Information Disclosure và Denial of Service; biện pháp chính là nén log bằng gzip và lưu chung trên cùng máy chủ ứng dụng.",
        "Tampering (Giả mạo) và Repudiation (Chối bỏ); biện pháp là ghi log chỉ-nối-thêm (append-only/WORM) gửi thời gian thực sang máy chủ SIEM độc lập kèm chuỗi băm mật mã (hash-chaining) hoặc chữ ký số và tách quyền quản trị (Separation of Duties).",
        "Spoofing và Elevation of Privilege; biện pháp duy nhất là yêu cầu đổi mật khẩu định kỳ 90 ngày.",
        "Repudiation; chỉ cần bật HTTPS (TLS) giữa trình duyệt và máy chủ là đủ ngăn quản trị viên sửa log trong CSDL."
      ],
      "key": [
        1
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 4",
      "why": "Sửa/xóa log là Tampering (giả mạo tính toàn vẹn dữ liệu) nhằm thực hiện Repudiation (chối bỏ trách nhiệm giao dịch). Phòng thủ theo chiều sâu chống insider đòi hỏi: (1) lưu log sang hệ thống lưu trữ bất biến (WORM/append-only) tách biệt quyền quản trị, (2) áp dụng hash-chaining/chữ ký số để phát hiện mọi thay đổi (tamper-evident), và (3) tách quyền vận hành khỏi quyền kiểm toán.",
      "level": "advanced"
    },
    {
      "section": "4.5 Bài tập nâng cao · Đảm bảo bảo mật (Security Assurance): SAST vs DAST/Pentest",
      "q": "Khi thiết kế quy trình Đảm bảo bảo mật (Security Assurance) cho phần mềm lõi tài chính, nhóm kỹ nghệ kết hợp Phân tích tĩnh (SAST), Kiểm thử xâm nhập động (Penetration Testing / DAST) và Xác thực/Ghi log bảo mật. Những nhận định nào sau đây là ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "SAST phân tích mã nguồn mà không cần chạy chương trình, giúp phát hiện sớm lỗi lập trình (như SQLi, buffer overflow, hardcoded secrets) ngay trong pipeline CI nhưng có thể sinh cảnh báo giả (false positives).",
        "Penetration Testing / DAST kiểm thử hệ thống đang chạy dưới góc nhìn kẻ tấn công, mạnh về phát hiện lỗi cấu hình môi trường, lỗi logic phân quyền và chuỗi khai thác thực tế.",
        "Trong xác thực bảo mật, mật khẩu người dùng phải được băm bằng thuật toán chậm có salt riêng cho từng tài khoản (như Argon2id, bcrypt) thay vì hàm băm nhanh không salt như SHA-256 thuần.",
        "Chỉ cần chạy công cụ SAST đạt 0 cảnh báo là đủ chứng minh hệ thống không còn bất kỳ lỗ hổng bảo mật nào khi triển khai thực tế."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 4",
      "why": "Phát biểu 0, 1 và 2 đều đúng: SAST và DAST/Pentest bổ trợ nhau (white-box phát hiện sớm lỗi mã nguồn vs black-box/runtime phát hiện lỗi cấu hình và nghiệp vụ); lưu mật khẩu bắt buộc dùng KDF chậm có salt (Argon2id/bcrypt/scrypt) chống brute-force GPU và rainbow table. Phát biểu (3) sai vì SAST không thể phát hiện hết lỗi logic nghiệp vụ, cấu hình hạ tầng hay lỗi thiết kế kiến trúc.",
      "level": "advanced"
    },
    {
      "section": "5.1 Khái niệm & Giả định Kỹ nghệ phục hồi",
      "q": "Phát biểu nào sau đây mô tả ĐÚNG bản chất của Khả năng phục hồi (Resilience) theo Sommerville?",
      "options": [
        "Là một sự đánh giá chuyên gia (judgment) về mức độ hệ thống duy trì tính liên tục của các dịch vụ cốt lõi trước các biến cố gây gián đoạn (lỗi thiết bị, tấn công mạng); không có độ đo định lượng chuẩn để đo trực tiếp resilience",
        "Chỉ quan tâm đến việc sửa lỗi phần cứng mà không xét đến tấn công mạng hay lỗi vận hành",
        "Giả định rằng mọi sự cố hệ thống đều có thể được phòng tránh hoàn toàn 100% ở giai đoạn lập trình",
        "Là một chỉ số phần trăm chính xác được tính bằng công thức cố định giống như Availability"
      ],
      "key": [
        0
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 3-5)",
      "why": "Slide 4-5 nhấn mạnh 3 ý cốt lõi: dịch vụ cốt lõi (critical services), biến cố gây gián đoạn (disruptive events), và resilience là một judgment (không có metric đo trực tiếp); đồng thời giả định KHÔNG THỂ tránh hoàn toàn sự cố nên tập trung hạn chế thiệt hại và phục hồi."
    },
    {
      "section": "5.1 Khái niệm & Giả định Kỹ nghệ phục hồi",
      "q": "Mô hình 4R (4 hoạt động cốt lõi) của Kỹ nghệ phục hồi bao gồm những hoạt động nào theo đúng trình tự xử lý biến cố?",
      "options": [
        "Yêu cầu (Requirements) → Rà soát (Review) → Tái cấu trúc (Refactoring) → Phát hành (Release)",
        "Dự phòng (Redundancy) → Độ tin cậy (Reliability) → Sửa chữa (Repairability) → Quản lý rủi ro (Risk)",
        "Nhận diện (Recognition) → Kháng cự (Resistance) → Phục hồi dịch vụ cốt lõi (Recovery) → Khôi phục trạng thái bình thường (Reinstatement)",
        "Phòng tránh (Prevention) → Phát hiện (Detection) → Cách ly (Isolation) → Xóa bỏ (Deletion)"
      ],
      "key": [
        2
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 6-7, 41)",
      "why": "Slide 6 và 41 định nghĩa mô hình 4R: Recognition (nhận diện dấu hiệu sớm), Resistance (kháng cự giảm xác suất hỏng), Recovery (khôi phục nhanh dịch vụ cốt lõi) và Reinstatement (đưa toàn bộ hệ thống về vận hành bình thường)."
    },
    {
      "section": "5.1 Khái niệm & Giả định Kỹ nghệ phục hồi",
      "q": "Sự khác biệt giữa Recovery (Phục hồi) và Reinstatement (Khôi phục hoàn toàn) trong mô hình 4R là gì?",
      "options": [
        "Hai khái niệm này hoàn toàn đồng nghĩa và có thể thay thế cho nhau",
        "Recovery tập trung khôi phục nhanh các dịch vụ cốt lõi (critical services) để giảm ảnh hưởng cho người dùng, còn Reinstatement khôi phục toàn bộ mọi dịch vụ để hệ thống trở lại trạng thái vận hành bình thường",
        "Recovery chỉ dùng cho phần cứng, còn Reinstatement chỉ dùng cho phần mềm",
        "Recovery thực hiện trước khi sự cố xảy ra, còn Reinstatement thực hiện trong lúc tấn công đang diễn ra"
      ],
      "key": [
        1
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 6)",
      "why": "Slide 6 phân biệt rõ: Recovery đảm bảo các critical system services được khôi phục nhanh nhất; Reinstatement là bước cuối cùng khôi phục toàn bộ tất cả các dịch vụ hệ thống về hoạt động bình thường."
    },
    {
      "section": "5.2 An ninh mạng (Cybersecurity) & Lập kế hoạch phục hồi",
      "q": "An ninh mạng (Cybersecurity) khác với Kỹ nghệ bảo mật hệ thống (System security engineering) ở điểm nào?",
      "options": [
        "Cybersecurity không bao giờ xét đến yếu tố con người hay tổ chức",
        "Cybersecurity là tập con nhỏ hơn, chỉ tập trung vào viết mã nguồn an toàn cho một ứng dụng đơn lẻ",
        "Cybersecurity chỉ liên quan đến việc cài đặt phần mềm diệt virus trên máy cá nhân",
        "Cybersecurity là chủ đề rộng hơn mang tính kỹ thuật – xã hội, bao trùm việc bảo vệ công dân, doanh nghiệp, hạ tầng thiết yếu và toàn bộ tài sản CNTT của tổ chức (từ mạng đến ứng dụng) trước mối đe dọa từ máy tính và Internet"
      ],
      "key": [
        3
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 9)",
      "why": "Slide 9 khẳng định Cybersecurity rộng hơn system security engineering, là vấn đề sociotechnical bao quát mọi tài sản CNTT của tổ chức từ hạ tầng mạng đến hệ thống ứng dụng."
    },
    {
      "section": "5.2 An ninh mạng (Cybersecurity) & Lập kế hoạch phục hồi",
      "q": "Những yếu tố nào sau đây thường góp phần dẫn đến thất bại về an ninh mạng (cybersecurity failure) trong tổ chức? (Chọn nhiều đáp án)",
      "options": [
        "Sự bất cẩn của con người và sự đánh đổi không hợp lý giữa tính dễ sử dụng với bảo mật",
        "Sự thiếu nhận thức của tổ chức về mức độ nghiêm trọng của vấn đề",
        "Thiết kế kém và thực thi lỏng lẻo các quy trình bảo mật",
        "Việc áp dụng xác thực đa bước và mã hóa dữ liệu truyền"
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 10)",
      "why": "Slide 10 liệt kê đúng 4 nguyên nhân: organizational ignorance, poor design & lax application of security procedures, human carelessness, và inappropriate trade-offs between usability and security."
    },
    {
      "section": "5.2 An ninh mạng (Cybersecurity) & Lập kế hoạch phục hồi",
      "q": "Trong lập kế hoạch phục hồi an ninh mạng (Cyber-resilience planning), việc cung cấp máy chủ mạnh hơn mức tải dự kiến (over-provisioning critical servers) hoặc dùng xác thực đa tầng đa dạng nhằm phục vụ hoạt động nào trong mô hình 4R?",
      "options": [
        "Khôi phục hoàn toàn (Reinstatement) sau khi toàn bộ dữ liệu đã bị xóa",
        "Phân loại tài sản (Asset classification)",
        "Loại bỏ nhu cầu sao lưu dữ liệu",
        "Kháng cự (Resistance) – giúp hệ thống chống chịu tấn công (như DoS hoặc dò mật khẩu) mà không bị suy giảm dịch vụ nghiêm trọng"
      ],
      "key": [
        3
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 13)",
      "why": "Slide 13 phân biệt rõ: sao lưu dữ liệu/phần mềm trên máy tách biệt phục vụ Recovery & Reinstatement; còn xác thực đa tầng đa dạng và over-provisioning máy chủ quan trọng là biện pháp Resistance."
    },
    {
      "section": "5.2 An ninh mạng (Cybersecurity) & Lập kế hoạch phục hồi",
      "q": "Quy trình lập kế hoạch phục hồi an ninh mạng (Cyber resilience planning) bao gồm 6 hoạt động chính nào?",
      "options": [
        "Phân tích cây lỗi → Xác minh hình thức → Kiểm tra mô hình → Lập Safety Case → Chứng nhận → Bảo trì",
        "Phân loại tài sản → Nhận diện mối đe dọa → Nhận diện tấn công → Kháng cự mối đe dọa → Phục hồi tài sản → Khôi phục hoàn toàn tài sản",
        "Viết mã → Biên dịch → Kiểm thử đơn vị → Đóng gói Docker → Triển khai → Giám sát",
        "Khảo sát khách hàng → Viết User Story → Lập Sprint Backlog → Daily Scrum → Sprint Review → Retrospective"
      ],
      "key": [
        1
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 15-16)",
      "why": "Slide 15-16 liệt kê 6 bước của Cyber resilience planning: Asset classification, Threat identification, Threat recognition, Threat resistance, Asset recovery và Asset reinstatement."
    },
    {
      "section": "5.3 Phục hồi kỹ thuật – xã hội & Mô hình Swiss Cheese",
      "q": "Trong Mô hình phô mai Thụy Sĩ của Reason (Reason's Swiss Cheese Model), sự cố hệ thống xảy ra khi nào?",
      "options": [
        "Chỉ khi hệ thống có quá nhiều lớp phòng thủ khác nhau",
        "Ngay khi có một lỗ hổng duy nhất xuất hiện ở lớp phòng thủ ngoài cùng",
        "Khi vị trí các lỗ hổng hoàn toàn cố định và không bao giờ thay đổi",
        "Khi các 'lỗ hổng' (vulnerabilities – vốn thay đổi động theo điều kiện vận hành) ở tất cả các lớp phòng thủ xếp thẳng hàng với nhau khiến mọi hàng rào bảo vệ cùng thất bại"
      ],
      "key": [
        3
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 20-21)",
      "why": "Slide 21 mô tả Swiss Cheese Model: mỗi lớp phòng thủ đều có lỗ hổng động (dynamic vulnerabilities); sự cố chỉ xảy ra khi các lỗ hổng trên mọi lớp thẳng hàng (line up) làm toàn bộ hàng rào thất bại."
    },
    {
      "section": "5.3 Phục hồi kỹ thuật – xã hội & Mô hình Swiss Cheese",
      "q": "Dựa trên Mô hình Swiss Cheese, những biện pháp nào giúp tăng khả năng phục hồi (system resilience)? (Chọn nhiều đáp án)",
      "options": [
        "Tăng số lượng lớp phòng thủ (defensive layers) để giảm xác suất các lỗ hổng xếp thẳng hàng",
        "Dùng nhiều lớp phòng thủ hoàn toàn giống hệt nhau về công nghệ để dễ đồng bộ",
        "Thiết kế các hàng rào phòng thủ đa dạng (diverse barriers) để lỗ hổng ở các lớp nằm ở những vị trí khác nhau",
        "Giảm thiểu các điều kiện tiềm ẩn (latent conditions) để thu nhỏ số lượng và kích thước lỗ hổng, đồng thời giảm xác suất biến cố kích hoạt từ bên ngoài"
      ],
      "key": [
        0,
        2,
        3
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 22)",
      "why": "Slide 22 nêu đúng 4 cách tăng resilience: giảm xác suất sự kiện bên ngoài, tăng số lớp phòng thủ, đa dạng hóa loại hàng rào và giảm thiểu điều kiện tiềm ẩn (latent conditions)."
    },
    {
      "section": "5.3 Phục hồi kỹ thuật – xã hội & Mô hình Swiss Cheese",
      "q": "Một bệnh viện đề xuất chính sách truy cứu trách nhiệm hình sự đối với mọi bác sĩ/y tá nếu hành động của họ dẫn đến thương tích cho bệnh nhân. Theo góc nhìn Kỹ nghệ phục hồi kỹ thuật – xã hội, vì sao đây là ý tưởng TỒI làm suy giảm khả năng phục hồi của tổ chức? (Chọn nhiều đáp án)",
      "options": [
        "Vì nhân viên y tế không bao giờ mắc sai sót vận hành trong thực tế",
        "Tạo văn hóa sợ hãi và đổ lỗi, khiến nhân viên y tế che giấu sai sót/sự cố suýt xảy ra (near-misses) thay vì báo cáo để tổ chức rút kinh nghiệm và vá lỗ hổng",
        "Làm giảm tính linh hoạt, sự chủ động ứng phó của nhân viên trong các tình huống khẩn cấp bất thường vốn rất cần để duy trì dịch vụ cốt lõi",
        "Phủ nhận bản chất hệ thống của tai nạn (lỗi con người thường do điều kiện tiềm ẩn, quy trình cứng nhắc hay thiếu hàng rào hỗ trợ gây ra, không chỉ do ác ý cá nhân)"
      ],
      "key": [
        1,
        2,
        3
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 17, 21, 42) & FINAL-251 Q6",
      "why": "Câu 6 đề thi FINAL-251 kiểm tra trực tiếp tư duy sociotechnical resilience: con người chắc chắn có thể mắc lỗi; chính sách trừng phạt hình sự triệt tiêu việc báo cáo sự cố, không giải quyết latent conditions và làm nhân viên ngại ứng biến linh hoạt khi khẩn cấp."
    },
    {
      "section": "5.3 Phục hồi kỹ thuật – xã hội & Mô hình Swiss Cheese",
      "q": "Vì sao tự động hóa quy trình quá mức (excessive process automation) đôi khi có thể làm GIẢM khả năng phục hồi của tổ chức khi gặp sự cố bất thường?",
      "options": [
        "Vì quy trình tự động hóa không thể sử dụng trong hệ thống có kết nối mạng",
        "Vì tự động hóa không bao giờ có thể ghi nhật ký hoạt động",
        "Vì quy trình cứng nhắc khó thích ứng khi xuất hiện tình huống ngoài kịch bản, đồng thời làm người vận hành khó can thiệp linh hoạt để xử lý vấn đề",
        "Vì máy tính luôn chạy chậm hơn con người trong mọi tác vụ lặp lại"
      ],
      "key": [
        2
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 42)",
      "why": "Slide 42 (Key points) nhấn mạnh: để người vận hành và quản lý ứng phó được với sự cố, quy trình cần linh hoạt và thích ứng; tự động hóa quy trình có thể khiến con người khó xoay xở khi có sự cố ngoài dự kiến."
    },
    {
      "section": "5.4 Thiết kế hệ thống phục hồi & Phân tích khả năng sống sót",
      "q": "Phân tích hệ thống có khả năng sống sót (Survivable systems analysis) gồm 4 giai đoạn chính theo đúng thứ tự nào?",
      "options": [
        "Mô phỏng tấn công → Xóa mã nguồn cũ → Viết lại hệ thống → Kiểm thử chấp nhận",
        "Phân tích yêu cầu → Thiết kế CSDL → Lập trình → Đóng dự án",
        "Xác định dịch vụ cốt lõi → Mua bảo hiểm mạng → Cài đặt tường lửa → Bàn giao",
        "Hiểu hệ thống (System understanding) → Xác định dịch vụ cốt lõi (Critical service identification) → Mô phỏng tấn công (Attack simulation) → Phân tích khả năng sống sót (Survivability analysis)"
      ],
      "key": [
        3
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 25-27)",
      "why": "Slide 25-27 trình bày 4 giai đoạn của Survivable systems analysis: System understanding → Critical service identification → Attack simulation → Survivability analysis (tìm thành phần vừa thiết yếu vừa dễ bị tổn thương để đề xuất chiến lược 3R/4R)."
    },
    {
      "section": "5.4 Thiết kế hệ thống phục hồi & Phân tích khả năng sống sót",
      "q": "Trong ví dụ thiết kế phục hồi cho hệ thống Mentcare (kiến trúc client-server), hai dịch vụ cốt lõi (critical services) cần ưu tiên duy trì liên tục là gì?",
      "options": [
        "Dịch vụ thông tin cung cấp chẩn đoán/phác đồ điều trị hiện tại của bệnh nhân, và dịch vụ cảnh báo các bệnh nhân có nguy cơ gây hại cho bản thân hoặc người khác",
        "Dịch vụ gửi hóa đơn quảng cáo và dịch vụ thống kê nhân sự hàng năm",
        "Dịch vụ đặt lịch họp nội bộ và dịch vụ quản lý bãi đỗ xe bệnh viện",
        "Dịch vụ sao lưu hình ảnh giao diện và dịch vụ đổi mật khẩu định kỳ"
      ],
      "key": [
        0
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 32)",
      "why": "Slide 32 xác định 2 critical services của Mentcare: (1) Information service (chẩn đoán & phác đồ) và (2) Warning service (cảnh báo bệnh nhân nguy hiểm/có nguy cơ tự hại)."
    },
    {
      "section": "5.4 Thiết kế hệ thống phục hồi & Phân tích khả năng sống sót",
      "q": "Trong bảng chiến lược Nhận diện (Recognition) và Kháng cự (Resistance) cho Mentcare, biện pháp nào giúp NHẬN DIỆN sớm sự cố 'máy chủ không khả dụng' và 'CSDL bệnh nhân bị hỏng/sửa đổi'? (Chọn nhiều đáp án)",
      "options": [
        "Hệ thống cho phép người dùng báo cáo thông tin sai lệch và tin nhắn cảnh báo từ quản trị viên",
        "Mã kiểm tra toàn vẹn mật mã ở mức bản ghi (record-level cryptographic checksums) và tự động kiểm tra tính toàn vẹn CSDL định kỳ",
        "Tắt toàn bộ tính năng ghi nhật ký giao dịch để tiết kiệm dung lượng",
        "Bộ định thời giám sát (watchdog timer) trên máy client báo hết giờ nếu máy chủ không phản hồi"
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 35)",
      "why": "Slide 35 liệt kê rõ: Server unavailability được nhận diện bằng watchdog timer và SMS từ quản trị viên; DB corruption được nhận diện bằng cryptographic checksums, auto-checking định kỳ và cơ chế người dùng báo cáo."
    },
    {
      "section": "5.4 Thiết kế hệ thống phục hồi & Phân tích khả năng sống sót",
      "q": "Để cải thiện khả năng phục hồi của kiến trúc Mentcare, hệ thống cho phép tải bản tóm tắt hồ sơ bệnh nhân về máy client của bác sĩ đầu buổi khám. Những biện pháp nào được áp dụng để GIẢM THIỂU rủi ro lộ lọt tính bí mật (confidentiality) do lưu nhiều bản sao trên laptop? (Chọn nhiều đáp án)",
      "options": [
        "Chỉ tải bản tóm tắt hồ sơ của những bệnh nhân có lịch khám trong ngày đó",
        "Xóa an toàn (securely delete) dữ liệu đã tải về ngay khi kết thúc buổi khám",
        "Mã hóa ổ đĩa trên các máy client cục bộ và mã hóa mọi giao dịch mạng",
        "Tải toàn bộ CSDL của mọi bệnh nhân trong bệnh viện về mọi laptop để tiện tra cứu"
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 39-40)",
      "why": "Slide 40 nêu đúng 4 biện pháp giảm rủi ro bí mật: chỉ tải hồ sơ bệnh nhân có lịch khám ngày hôm đó, mã hóa đĩa client, xóa an toàn sau buổi khám, và mã hóa giao dịch mạng."
    },
    {
      "section": "5.4 Thiết kế hệ thống phục hồi & Phân tích khả năng sống sót",
      "q": "Khi thiết kế lại kiến trúc một hệ thống web/doanh nghiệp để tăng tính phục hồi (resilience) và tính sẵn sàng cao (HA) (như dùng Cloudflare/Cache-WAF, Load Balancer, cụm đa node, backup server và transaction log), những thành phần nào sau đây giúp loại bỏ điểm lỗi đơn lẻ và tăng khả năng phục hồi? (Chọn nhiều đáp án)",
      "options": [
        "Gộp cả máy chủ ứng dụng, cơ sở dữ liệu chính và bản sao lưu duy nhất vào chung một máy chủ vật lý",
        "Thiết lập cơ chế kiểm tra toàn vẹn nền (background integrity checking) và diễn tập kiểm thử sự cố (tắt node, tắt leader, khôi phục từ backup)",
        "Bố trí máy chủ dự phòng (backup server) chụp ảnh CSDL định kỳ kết hợp nhật ký giao dịch có thể phát lại (replayable transaction log) để phục hồi dữ liệu",
        "Sử dụng Reverse Proxy / Load Balancer (HAProxy, Nginx, Cloudflare WAF/Cache) phân tải qua cụm nhiều node (cluster ≥ 3 node) để tự động failover khi một node lỗi"
      ],
      "key": [
        1,
        2,
        3
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 37-38), Note.txt, FINAL-251 Q9 & BTL 242",
      "why": "Kiến trúc phục hồi kết hợp nhiều lớp bảo vệ (WAF/Cache), cụm đa node + Load Balancer tránh SPOF, backup server + replayable transaction log để phục hồi nhanh, và diễn tập failover/recovery."
    },
    {
      "section": "5.1 Bài tập nâng cao · Tính toán RTO và RPO trong Khôi phục thảm họa",
      "q": "Một hệ thống sổ cái tài chính chụp bản sao lưu tăng dần (incremental snapshot) mỗi giờ vào phút :00 và đẩy nhật ký giao dịch (transaction log shipping) sang trung tâm dự phòng định kỳ mỗi 5 phút (vào các phút :00, :05, :10, ...). Sự cố sập toàn bộ trung tâm dữ liệu chính xảy ra lúc 14:23. Thời gian phát hiện sự cố là 3 phút, nâng cấp cơ sở dữ liệu dự phòng (warm-standby promotion) mất 8 phút, và chạy lại nhật ký giao dịch (log replay) mất 4 phút. Nếu SLA quy định RTO ≤ 20 phút và RPO ≤ 10 phút, đánh giá nào sau đây là ĐÚNG?",
      "options": [
        "Thời gian khôi phục thực tế = 15 phút; mất dữ liệu thực tế = 15 phút, vi phạm RPO ≤ 10 phút.",
        "Thời gian khôi phục thực tế = 12 phút; mất dữ liệu thực tế = 23 phút (do snapshot gần nhất lúc 14:00), vi phạm RPO.",
        "Thời gian khôi phục thực tế = 15 phút (đạt RTO ≤ 20 phút); cửa sổ mất dữ liệu tối đa của kiến trúc = 5 phút và mất dữ liệu thực tế trong sự cố này = 3 phút (từ 14:20 đến 14:23, đạt RPO ≤ 10 phút).",
        "Thời gian khôi phục thực tế = 23 phút, vi phạm RTO ≤ 20 phút; mất dữ liệu thực tế = 0 phút."
      ],
      "key": [
        2
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 5",
      "why": "Tổng thời gian khôi phục thực tế (Actual Recovery Time) = 3 (phát hiện) + 8 (nâng cấp standby) + 4 (replay log) = 15 phút ≤ RTO mục tiêu (20 phút) → Đạt RTO. Về mất dữ liệu: nhờ có log shipping mỗi 5 phút, bản log mới nhất đã đồng bộ sang site dự phòng là lúc 14:20; sự cố lúc 14:23 nên dữ liệu mất tối đa trong tình huống này là 3 phút (và trong trường hợp xấu nhất là 5 phút) ≤ RPO mục tiêu (10 phút) → Đạt RPO.",
      "level": "advanced"
    },
    {
      "section": "5.2 Bài tập nâng cao · 4 giai đoạn Phục hồi không gian mạng (Cyber-Resilience)",
      "q": "Khi hạ tầng năng lượng bị tấn công mã hóa dữ liệu (ransomware), nhóm ứng cứu thực hiện lần lượt: (1) Hệ thống IDS/SIEM phát hiện hành vi mã hóa bất thường; (2) Tự động cô lập phân đoạn mạng bị nhiễm và chuyển sang chế độ vận hành tối thiểu; (3) Khôi phục dịch vụ thiết yếu từ bản sao lưu ngoại tuyến bất biến; (4) Điều tra pháp y số (forensics), vá lỗ hổng gốc, xoay vòng toàn bộ chứng chỉ/khóa rồi mới mở lại toàn bộ dịch vụ bình thường. Bốn bước trên tương ứng với 4 giai đoạn nào của Cyber-Resilience?",
      "options": [
        "(1) Recognition → (2) Resistance → (3) Recovery → (4) Reinstatement.",
        "(1) Resistance → (2) Recognition → (3) Reinstatement → (4) Recovery.",
        "(1) Recognition → (2) Recovery → (3) Resistance → (4) Reinstatement.",
        "(1) Avoidance → (2) Detection → (3) Mitigation → (4) Termination."
      ],
      "key": [
        0
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 5",
      "why": "Theo Sommerville (Resilience Engineering), 4 giai đoạn của khả năng phục hồi hệ thống gồm: (1) Recognition (Nhận diện sự cố/tấn công), (2) Resistance (Chống chịu/ngăn chặn lan rộng để giữ dịch vụ cốt lõi), (3) Recovery (Khôi phục các dịch vụ thiết yếu ở mức hoạt động chấp nhận được), và (4) Reinstatement (Tái thiết lập trạng thái vận hành bình thường hoàn toàn sau khi đã xử lý triệt để nguyên nhân gốc để tránh tái nhiễm).",
      "level": "advanced"
    },
    {
      "section": "5.3 Bài tập nâng cao · Mẫu kiến trúc chịu lỗi (Circuit Breaker, Bulkhead, Graceful Degradation)",
      "q": "Trong đợt khuyến mãi lớn, dịch vụ đối tác thanh toán bên thứ ba bỗng phản hồi chậm 30 giây/yêu cầu thay vì 200 ms. Toàn bộ thread pool của dịch vụ Đặt hàng (Order Service) bị treo chờ kết nối, kéo theo chức năng Xem sản phẩm và Giỏ hàng trên cùng tiến trình cũng sập theo (cascading failure). Bộ mẫu kiến trúc phục hồi nào giải quyết TRIỆT ĐỂ nhất tình huống này?",
      "options": [
        "Tăng thời gian timeout lên 120 giây và cấu hình retry vô hạn lần ngay lập tức để đảm bảo mọi giao dịch đều thành công.",
        "Áp dụng Bulkhead (tách riêng thread/connection pool cho lời gọi thanh toán), đặt Timeout ngắn hợp lý, gắn Circuit Breaker (tự ngắt sang trạng thái Open khi tỷ lệ lỗi/chậm vượt ngưỡng) và Graceful Degradation (tạm chuyển sang hàng đợi thanh toán bất đồng bộ hoặc cho phép tiếp tục duyệt/lưu giỏ hàng).",
        "Tắt toàn bộ Rate Limiting để mọi yêu cầu từ người dùng được đẩy thẳng xuống dịch vụ đối tác nhanh nhất có thể.",
        "Chuyển toàn bộ dịch vụ sang kiến trúc đơn khối (monolith) dùng chung 1 thread pool duy nhất để dễ quản lý."
      ],
      "key": [
        1
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 5",
      "why": "Để chặn lỗi dây chuyền (cascading failure): Bulkhead cô lập tài nguyên (pool riêng cho cổng thanh toán) để không làm cạn tài nguyên của Xem sản phẩm/Giỏ hàng; Timeout chặt tránh treo luồng vô hạn; Circuit Breaker (Closed → Open → Half-Open) giúp fail-fast giảm tải cho đối tác đang quá tải; Graceful Degradation giữ các chức năng cốt lõi hoạt động mượt mà trong khi xếp hàng/hoãn xử lý thanh toán.",
      "level": "advanced"
    },
    {
      "section": "5.4 Bài tập nâng cao · Kiến trúc Sinh tồn (Survivability Architecture)",
      "q": "Khi phân tích và thiết kế khả năng sinh tồn (Survivability) cho một hệ thống cơ sở hạ tầng trọng yếu (như mạng lưới cấp cứu y tế hoặc điều độ điện), những nguyên tắc kiến trúc nào sau đây là ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "Phải xác định rõ tập Dịch vụ thiết yếu (Essential Services) cần ưu tiên duy trì bằng mọi giá ngay cả khi các dịch vụ thứ yếu phải tạm ngưng.",
        "Tránh kiến trúc đơn nhất đồng nhất (monoculture) bằng đa dạng hóa công nghệ hoặc phân vùng cô lập lỗi (fault isolation zones) để một lỗ hổng đơn lẻ không đánh sập toàn hệ thống.",
        "Thiết kế chế độ suy giảm duyên dáng (Graceful Degradation) và kiểm định định kỳ quy trình chuyển đổi dự phòng (failover drill) thay vì chỉ tin vào tài liệu trên giấy.",
        "Ưu tiên giữ toàn bộ 100% tính năng phụ (như báo cáo thống kê, gợi ý AI) chạy ở mức tối đa trong lúc đang bị tấn công DDoS để người dùng không nhận ra sự cố."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 5",
      "why": "Phát biểu 0, 1 và 2 là các trụ cột của Survivability Engineering (Ellison/Sommerville): tập trung bảo vệ Essential Services (0), cô lập lỗi/đa dạng hóa tránh điểm lỗi chung (1), và suy giảm có kiểm soát kèm diễn tập thực tế (2). Phát biểu (3) sai vì cố giữ các tính năng phụ khi đang bị tấn công sẽ làm cạn kiệt tài nguyên của dịch vụ thiết yếu.",
      "level": "advanced"
    },
    {
      "section": "5.5 Bài tập nâng cao · Thực hành kỹ nghệ phục hồi trong hệ thống phân tán",
      "q": "Nhóm kỹ sư SRE áp dụng Chaos Engineering (tiêm lỗi mạng/độ trễ có kiểm soát) vào môi trường staging/production của hệ thống thanh toán phân tán và phát hiện nhiều vấn đề tiềm ẩn. Những thực hành nào sau đây là ĐÚNG để tăng khả năng phục hồi? (Chọn nhiều đáp án đúng)",
      "options": [
        "Khi cài đặt cơ chế thử lại (Retry), luôn kết hợp Exponential Backoff kèm Jitter (độ trễ ngẫu nhiên) để tránh bão thử lại (retry storm / thundering herd) làm sập hệ thống đang hồi phục.",
        "Các API thanh toán hỗ trợ retry bắt buộc phải thiết kế tính lũy đẳng (Idempotency) thông qua Idempotency Key để tránh trừ tiền khách hàng hai lần khi mạng chập chờn.",
        "Trong chuỗi gọi microservice A → B → C, timeout ở tầng gọi ngoài (A) phải lớn hơn hoặc khớp ngân sách thời gian (deadline propagation) so với tầng trong (B, C) để tránh lãng phí xử lý các yêu cầu đã hết hạn.",
        "Chỉ nên thực hiện thử nghiệm Chaos Engineering trên máy lập trình viên, tuyệt đối không bao giờ thiết lập kịch bản đo lường trạng thái ổn định (steady-state hypothesis) hay giới hạn bán kính ảnh hưởng (blast radius)."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 5",
      "why": "Phát biểu 0, 1 và 2 là các thực hành chuẩn mực trong hệ thống phân tán chịu lỗi: Exponential Backoff + Jitter chống retry storm (0); Idempotency đảm bảo an toàn dữ liệu tài chính khi retry (1); Deadline propagation/timeout alignment ngăn công việc thừa ở tầng dưới (2). Phát biểu (3) sai vì Chaos Engineering chuẩn mực luôn định nghĩa steady-state hypothesis và kiểm soát chặt blast radius.",
      "level": "advanced"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Tuyên ngôn Agile (Agile Manifesto) đề cao bốn cặp giá trị nào sau đây? (Chọn nhiều đáp án)",
      "options": [
        "Quy trình nghiêm ngặt và tài liệu đặc tả cố định hơn phần mềm chạy được",
        "Cộng tác với khách hàng (Customer collaboration) hơn đàm phán hợp đồng, và Phản hồi với thay đổi (Responding to change) hơn bám sát kế hoạch",
        "Phần mềm chạy được (Working software) hơn tài liệu đầy đủ chi tiết",
        "Cá nhân và sự tương tác (Individuals and interactions) hơn quy trình và công cụ"
      ],
      "key": [
        1,
        2,
        3
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 9)",
      "why": "Slide 9 trích nguyên văn 4 cặp giá trị của Agile Manifesto (đề cao vế trái hơn vế phải, dù vẫn ghi nhận giá trị của vế phải)."
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Sự khác biệt cốt lõi giữa phát triển theo kế hoạch (Plan-driven development) và phát triển linh hoạt (Agile development) là gì?",
      "options": [
        "Agile không có bất kỳ hoạt động thiết kế hay kiểm thử nào",
        "Plan-driven tổ chức theo các giai đoạn tách biệt với đầu ra được lập kế hoạch trước; Agile đan xen (inter-leaved) đặc tả, thiết kế, hiện thực và kiểm thử, đầu ra được thương lượng trong quá trình phát triển",
        "Plan-driven chỉ dùng cho dự án nhỏ, còn Agile luôn bắt buộc cho dự án hạt nhân",
        "Plan-driven luôn đồng nghĩa với mô hình thác nước và không bao giờ có thể phát triển tăng dần (incremental)"
      ],
      "key": [
        1
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 4-6)",
      "why": "Slide 6 nêu rõ: Plan-driven có các giai đoạn tách biệt và đầu ra định trước (không nhất thiết là thác nước, vẫn có thể plan-driven incremental); Agile đan xen đặc tả, thiết kế, cài đặt, kiểm thử và quyết định đầu ra qua trao đổi liên tục."
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Năm nguyên lý cơ bản của các phương pháp Agile (Principles of agile methods) bao gồm những nguyên lý nào?",
      "options": [
        "Nhận diện, Kháng cự, Phục hồi, Khôi phục, và Giám sát",
        "Lập kế hoạch chi tiết trước, Đóng băng yêu cầu, Tài liệu hóa tối đa, Kiểm thử cuối kỳ, và Phân cấp quản lý chặt",
        "Sự tham gia của khách hàng (Customer involvement), Bàn giao tăng dần (Incremental delivery), Con người chứ không phải quy trình (People not process), Đón nhận thay đổi (Embrace change), và Giữ sự đơn giản (Maintain simplicity)",
        "Dự phòng, Đa dạng, Kiểm tra mô hình, Phân tích tĩnh, và Hồ sơ an toàn"
      ],
      "key": [
        2
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 10)",
      "why": "Slide 10 trình bày bảng 5 nguyên lý của phương pháp Agile: Customer involvement, Incremental delivery, People not process, Embrace change và Maintain simplicity."
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Trong Lập trình cực đoan (Extreme Programming – XP), phát biểu nào sau đây mô tả đúng về các thực hành cốt lõi của XP? (Chọn nhiều đáp án)",
      "options": [
        "Phát hành nhỏ và thường xuyên (small releases), xây dựng phiên bản mới nhiều lần mỗi ngày, mọi bài kiểm thử phải vượt qua mới chấp nhận bản build",
        "Tái cấu trúc mã liên tục (Refactoring) để giữ mã đơn giản, dễ hiểu và dễ thay đổi thay vì cố thiết kế trước cho mọi thay đổi tương lai",
        "Lập trình cặp (Pair programming), sở hữu mã tập thể (Collective ownership) và nhịp độ làm việc bền vững (Sustainable pace – tránh làm thêm giờ kéo dài)",
        "Cấm khách hàng tiếp xúc với nhóm phát triển trong suốt thời gian lập trình"
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 13-17)",
      "why": "Slide 13-17 mô tả 10 thực hành XP, trong đó bao gồm small releases, refactoring, pair programming, collective ownership, sustainable pace, CI, TDD và on-site customer (khách hàng làm việc trực tiếp cùng nhóm)."
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Tại sao XP đề xuất Tái cấu trúc mã (Refactoring) liên tục thay vì quan điểm truyền thống 'thiết kế trước cho mọi thay đổi' (design for change)?",
      "options": [
        "Vì tái cấu trúc mã không bao giờ tốn chi phí kể cả khi phải đổi toàn bộ kiến trúc hệ thống",
        "Vì tái cấu trúc mã giúp bổ sung thêm nhiều tính năng mới cho người dùng cuối",
        "Vì các thay đổi trong tương lai khó có thể dự đoán chính xác, nên cải tiến cấu trúc mã liên tục giúp mã rõ ràng, giảm nhu cầu tài liệu và dễ sửa khi thay đổi thực sự xuất hiện",
        "Vì XP không cho phép sử dụng kế thừa hay thư viện phần mềm"
      ],
      "key": [
        2
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 22-24)",
      "why": "Slide 22-23 giải thích XP cho rằng không thể dự đoán chắc chắn thay đổi nên chọn refactoring liên tục; tuy nhiên cũng lưu ý rằng thay đổi đòi hỏi tái cấu trúc kiến trúc (architecture refactoring) vẫn rất tốn kém."
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Những khó khăn thực tế nào thường gặp khi áp dụng Phát triển hướng kiểm thử (Test-first development / TDD)? (Chọn nhiều đáp án)",
      "options": [
        "Không thể chạy lại các bài kiểm thử cũ một cách tự động bằng framework như JUnit",
        "Lập trình viên thường thích viết mã hơn viết kiểm thử nên dễ làm tắt, bỏ sót các trường hợp ngoại lệ",
        "Một số loại kiểm thử rất khó viết tăng dần, ví dụ logic hiển thị và luồng màn hình trong giao diện người dùng (UI) phức tạp",
        "Khó đánh giá mức độ đầy đủ (completeness) của bộ kiểm thử dù số lượng ca kiểm thử có vẻ nhiều"
      ],
      "key": [
        1,
        2,
        3
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 26-30)",
      "why": "Slide 30 liệt kê 3 vấn đề của test-first development: lập trình viên làm tắt bỏ sót ngoại lệ, khó viết tăng dần cho UI phức tạp và khó đánh giá độ phủ đầy đủ. Ngược lại, TDD tận dụng test automation (như JUnit) để chạy lại mọi kiểm thử cũ một cách tự động."
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Lợi ích nổi bật của Lập trình cặp (Pair programming) trong nhóm Agile là gì? (Chọn nhiều đáp án)",
      "options": [
        "Đóng vai trò như một quy trình duyệt mã không chính thức (informal review) vì mỗi dòng mã đều có hơn 1 người xem xét",
        "Khuyến khích tái cấu trúc mã (refactoring) vì cả nhóm cùng hưởng lợi từ mã nguồn sạch hơn",
        "Thúc đẩy quyền sở hữu mã tập thể và lan tỏa tri thức trong nhóm, giảm rủi ro cho dự án khi có thành viên rời đi",
        "Luôn cắt giảm một nửa số giờ công lập trình cho mọi loại bài toán mà không cần giao tiếp"
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 31-32)",
      "why": "Slide 31-32 nêu rõ các lợi ích của Pair programming: informal review, common ownership, knowledge sharing giảm rủi ro nhân sự rời nhóm, và khuyến khích refactoring."
    },
    {
      "section": "6.3 Quản trị dự án Agile & Scrum",
      "q": "Ba giai đoạn chính của một dự án theo khung làm việc Scrum (theo Sommerville Ch3) là gì?",
      "options": [
        "Giai đoạn viết tài liệu đặc tả 100% → Giai đoạn lập trình 1 lần → Giai đoạn bảo trì 5 năm",
        "Giai đoạn tuyển dụng → Giai đoạn đào tạo → Giai đoạn bán hàng",
        "Giai đoạn lập kế hoạch sơ bộ & thiết kế kiến trúc (Outline planning) → Chuỗi các chu kỳ Sprint (Sprint cycles) → Giai đoạn đóng dự án (Project closure)",
        "Giai đoạn phân tích mối nguy → Giai đoạn chứng minh hình thức → Giai đoạn chứng nhận"
      ],
      "key": [
        2
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 35)",
      "why": "Slide 35 mô tả 3 pha trong Scrum: Outline planning (mục tiêu chung & kiến trúc), chuỗi Sprint cycles (mỗi sprint tạo một increment), và Project closure (hoàn thiện tài liệu hướng dẫn và rút kinh nghiệm)."
    },
    {
      "section": "6.3 Quản trị dự án Agile & Scrum",
      "q": "Trong Scrum, vai trò của Chủ sản phẩm (Product Owner) là gì?",
      "options": [
        "Xác định các tính năng/yêu cầu sản phẩm, sắp xếp độ ưu tiên và liên tục rà soát Product Backlog để đảm bảo dự án đáp ứng tốt nhất nhu cầu kinh doanh cốt lõi",
        "Đóng vai trò là quản lý dự án truyền thống kiểm soát giờ làm việc của từng cá nhân",
        "Trực tiếp lập trình toàn bộ các tác vụ kỹ thuật và phân công chi tiết từng dòng mã cho lập trình viên",
        "Tổ chức họp Daily Scrum và loại bỏ trở ngại quy trình cho nhóm phát triển"
      ],
      "key": [
        0
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 36) & Note.txt",
      "why": "Slide 36 định nghĩa Product Owner là người đại diện nhu cầu nghiệp vụ/khách hàng, xác định và ưu tiên các hạng mục trong Product Backlog."
    },
    {
      "section": "6.3 Quản trị dự án Agile & Scrum",
      "q": "Trong Scrum, vai trò của ScrumMaster là gì?",
      "options": [
        "Là người duy nhất có quyền quyết định thứ tự ưu tiên kinh doanh của Product Backlog",
        "Là người viết toàn bộ kịch bản kiểm thử chấp nhận thay cho khách hàng",
        "Là người chịu trách nhiệm phê duyệt kiến trúc hạ tầng cho toàn công ty",
        "Là người điều phối (facilitator) đảm bảo quy trình Scrum được tuân thủ, bảo vệ nhóm phát triển khỏi sự xao nhãng từ bên ngoài, tổ chức họp hàng ngày và làm cầu nối với khách hàng/tổ chức (không phải project manager truyền thống)"
      ],
      "key": [
        3
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 37, 40-41) & Note.txt",
      "why": "Slide 37 và 40-41 nhấn mạnh ScrumMaster là facilitator, bảo vệ nhóm khỏi can thiệp bên ngoài, hướng dẫn áp dụng Scrum đúng cách và theo dõi tiến độ/backlog chứ không phải project manager kiểu truyền thống."
    },
    {
      "section": "6.3 Quản trị dự án Agile & Scrum",
      "q": "Trong thuật ngữ Scrum, 'Velocity' (Vận tốc) và 'Potentially shippable product increment' có nghĩa là gì?",
      "options": [
        "Velocity là ước lượng khối lượng công việc trong Product Backlog mà nhóm hoàn thành được trong một Sprint; Potentially shippable increment là phần gia tăng sản phẩm hoàn chỉnh sau mỗi Sprint có thể bàn giao ngay mà không cần kiểm thử thêm",
        "Velocity là tốc độ phản hồi (ms) của máy chủ web; Increment là bản nháp mã chưa biên dịch được",
        "Velocity là số lượng cuộc họp mỗi ngày; Increment là số thành viên mới gia nhập nhóm",
        "Velocity là ngân sách tiêu tốn trong một tháng; Increment là danh sách lỗi tồn đọng"
      ],
      "key": [
        0
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 36-37)",
      "why": "Slide 36-37 định nghĩa rõ Velocity giúp ước lượng năng lực nhóm cho mỗi Sprint và đo cải thiện hiệu suất; Potentially shippable product increment là sản phẩm gia tăng ở trạng thái hoàn chỉnh sau Sprint."
    },
    {
      "section": "6.3 Quản trị dự án Agile & Scrum",
      "q": "Trong một chu kỳ Sprint (thường kéo dài 2–4 tuần), các hoạt động chính diễn ra như thế nào? (Chọn nhiều đáp án)",
      "options": [
        "Cuối Sprint, kết quả hoàn thành được rà soát và trình bày cho các bên liên quan (Sprint Review) trước khi bắt đầu Sprint kế tiếp",
        "Nhóm phát triển tự tổ chức (self-organizing) để phát triển, đồng thời họp Daily Scrum ngắn mỗi ngày để chia sẻ tiến độ, vướng mắc và kế hoạch ngày tiếp theo",
        "Nhóm cùng khách hàng/Product Owner chọn các hạng mục ưu tiên từ Product Backlog để hiện thực trong Sprint",
        "Trong lúc Sprint đang chạy, bất kỳ phòng ban nào bên ngoài cũng có thể tùy ý thay đổi trực tiếp yêu cầu với từng lập trình viên mà không qua ScrumMaster/PO"
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 39-41) & Note.txt",
      "why": "Slide 39-41 mô tả chu kỳ Sprint: chọn backlog → nhóm tự tổ chức phát triển (được ScrumMaster bảo vệ khỏi xao nhãng bên ngoài) + Daily Scrum → đánh giá cuối Sprint (Review)."
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Phân biệt 'Scaling up' và 'Scaling out' khi áp dụng phương pháp Agile:",
      "options": [
        "Scaling up là tăng thời lượng mỗi Sprint lên 1 năm, còn Scaling out là bỏ hoàn toàn Product Backlog",
        "Hai thuật ngữ này có nghĩa hoàn toàn giống nhau",
        "Scaling up là nâng cấp phần cứng máy chủ, còn Scaling out là thêm nhiều máy chủ song song",
        "Scaling up là dùng Agile để phát triển các hệ thống phần mềm lớn mà một nhóm nhỏ không thể tự làm; Scaling out là nhân rộng Agile trên toàn một tổ chức lớn vốn có nhiều năm kinh nghiệm phát triển theo quy trình truyền thống"
      ],
      "key": [
        3
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 46)",
      "why": "Slide 46 định nghĩa rõ trong ngữ cảnh Agile: Scaling up = áp dụng cho hệ thống lớn (nhiều nhóm), Scaling out = triển khai rộng khắp một tổ chức lớn có sẵn văn hóa/quy trình lâu năm."
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Những vấn đề thực tiễn nào khiến việc áp dụng Agile gặp khó khăn trong các tổ chức lớn và hệ thống tồn tại lâu dài? (Chọn nhiều đáp án)",
      "options": [
        "Thiếu tài liệu sản phẩm và khó duy trì liên tục đội ngũ phát triển gốc gây khó khăn cho công tác bảo trì hệ thống vòng đời dài",
        "Hệ thống lớn thường là 'brownfield systems' (tích hợp nhiều hệ thống cũ), chịu ràng buộc quy định bên ngoài, có nhiều bên liên quan và nhóm phân tán nhiều múi giờ",
        "Vì Agile không thể áp dụng cho bất kỳ ứng dụng web hay di động nào",
        "Tính không chính thức của Agile mâu thuẫn với hợp đồng pháp lý truyền thống vốn yêu cầu đặc tả cố định đầu ra (thay vì trả tiền theo thời gian phát triển)"
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 47-50, 58-59)",
      "why": "Slide 47-50 và 58-59 phân tích đầy đủ 3 nhóm khó khăn: hợp đồng pháp lý (contractual issues), bảo trì thiếu tài liệu/đổi nhân sự, và đặc thù hệ thống lớn (brownfield, quy định, nhiều stakeholder, nhóm phân tán)."
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Trong mô hình Multi-team Scrum cho hệ thống lớn, bốn cơ chế phối hợp quan trọng bao gồm những gì?",
      "options": [
        "Bỏ hoàn toàn vai trò Product Owner và để các nhóm tự phát hành vào các ngày ngẫu nhiên khác nhau",
        "Gộp tất cả 50 lập trình viên vào một phòng họp Daily Scrum duy nhất kéo dài 3 tiếng",
        "Nhân bản vai trò (Role replication – mỗi nhóm có PO và ScrumMaster riêng), Kiến trúc sư sản phẩm (Product architects phối hợp thiết kế kiến trúc chung), Đồng bộ lịch phát hành (Release alignment), và Scrum of Scrums hàng ngày",
        "Chỉ dùng một kiến trúc sư duy nhất viết toàn bộ mã nguồn cho tất cả các nhóm"
      ],
      "key": [
        2
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 63)",
      "why": "Slide 63 nêu đúng 4 kỹ thuật Multi-team Scrum: Role replication, Product architects, Release alignment và daily Scrum of Scrums."
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Trong bối cảnh vòng đời phát triển hệ thống hiện đại có hỗ trợ AI (AI-Assisted / AI-Managed SDLC trong nội dung hợp tác doanh nghiệp Axon Active), mục tiêu của việc viết 'AI-Ready User Story' và ứng dụng các khung AI Agent (như LangGraph, CrewAI, Google ADK, OpenAI Agents SDK) là gì?",
      "options": [
        "Chuẩn hóa User Story rõ ràng ngữ cảnh, tiêu chí chấp nhận và ràng buộc để cả con người lẫn AI Agent có thể phối hợp hiệu quả qua các pha SDLC (Phân tích yêu cầu → Thiết kế → Hiện thực → Kiểm thử → Bảo trì)",
        "Thay thế mọi yêu cầu an toàn và bảo mật bằng một câu lệnh prompt duy nhất",
        "Chỉ dùng để vẽ slide thuyết trình mà không liên quan đến vòng đời phát triển phần mềm",
        "Loại bỏ hoàn toàn vai trò Product Owner và không cần kiểm thử phần mềm nữa"
      ],
      "key": [
        0
      ],
      "source": "Note.txt (Day 6-7: Axon Active Agile/Scrum, SDLC, AI-Ready User Story & AI Agent Frameworks)",
      "why": "Theo ghi chú buổi 6–7 (Axon Active), việc kết hợp Scrum/SDLC với AI-Assisted workflow và AI-Ready User Story nhằm cung cấp đặc tả/ngữ cảnh rõ ràng để con người và các khung AI Agent hỗ trợ hiệu quả xuyên suốt vòng đời phần mềm, vẫn giữ sự kiểm soát và thẩm định của nhóm."
    },
    {
      "section": "6.1 Bài tập nâng cao · Tính toán Velocity & Lập kế hoạch năng lực Sprint",
      "q": "Một nhóm Scrum gồm 5 lập trình viên ghi nhận vận tốc (Velocity) hoàn thành qua 4 Sprint gần nhất lần lượt là: 30, 34, 32 và 24 Story Points (SP). Ở Sprint 5 sắp tới, có 1 thành viên nghỉ phép trọn vẹn cả Sprint (năng lực nhóm giảm tỷ lệ thuận 20%). Hiện tại Product Backlog còn lại 144 SP cần hoàn thành (từ Sprint 6 trở đi cả 5 thành viên làm việc bình thường). Mức cam kết hợp lý cho Sprint 5 và tổng số Sprint dự kiến để hoàn thành toàn bộ 144 SP (tính từ Sprint 5) là bao nhiêu?",
      "options": [
        "Sprint 5 cam kết 27 SP; dự kiến cần tổng cộng 6 Sprint.",
        "Sprint 5 cam kết 30 SP; dự kiến cần tổng cộng 4 Sprint.",
        "Sprint 5 cam kết khoảng 24 SP; dự kiến cần tổng cộng 5 Sprint (Sprint 5 đến Sprint 9).",
        "Sprint 5 cam kết 24 SP; dự kiến cần tổng cộng 6 Sprint."
      ],
      "key": [
        2
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 6",
      "why": "Vận tốc trung bình 4 Sprint gần nhất = (30 + 34 + 32 + 24) / 4 = 120 / 4 = 30 SP/Sprint. Ở Sprint 5, 1/5 thành viên vắng mặt (năng lực còn 80%), nên công suất dự kiến Sprint 5 = 30 × 0,8 = 24 SP. Sau Sprint 5, khối lượng còn lại = 144 − 24 = 120 SP. Từ Sprint 6 trở đi nhóm đạt tốc độ trung bình 30 SP/Sprint, cần thêm 120 / 30 = 4 Sprint nữa. Tổng cộng cần 1 + 4 = 5 Sprint (từ Sprint 5 đến hết Sprint 9).",
      "level": "advanced"
    },
    {
      "section": "6.2 Bài tập nâng cao · Đọc hiểu Biểu đồ Burndown (Sprint Burndown Chart)",
      "q": "Trong một Sprint kéo dài 10 ngày làm việc, đường khối lượng công việc còn lại thực tế (Actual Remaining Work) trên Sprint Burndown Chart đi ngang gần như không giảm suốt 6 ngày đầu, đột ngột tăng vọt vào ngày thứ 7, rồi tụt dốc mạnh vào ngày thứ 9–10 nhưng vẫn không chạm mức 0. Chẩn đoán kỹ nghệ chính xác nhất về các dấu hiệu này là gì?",
      "options": [
        "Nhóm làm việc cực kỳ ổn định và đều đặn theo đúng đường lý tưởng.",
        "Burndown Chart chỉ đo số giờ làm việc (hours worked) nên việc tăng lên ngày thứ 7 nghĩa là nhóm đã làm thêm giờ.",
        "Đường đi ngang 6 ngày đầu chứng tỏ Product Owner đã hủy Sprint nhưng nhóm vẫn tiếp tục làm.",
        "Các User Story quá lớn (chưa chia nhỏ theo chiều dọc) hoặc bị nghẽn tích hợp/kiểm thử nên không hoàn tất sớm trong 6 ngày đầu; cú tăng ngày thứ 7 báo hiệu phát sinh phạm vi mới (scope creep) hoặc ước lượng lại tăng thêm công việc giữa Sprint."
      ],
      "key": [
        3
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 6",
      "why": "Trên Sprint Burndown Chart, trục tung biểu diễn công việc còn lại (Remaining Work). Đường đi ngang nhiều ngày đầu thường do task/story quá to (không đạt 'Done' từng phần nhỏ) hoặc bị dồn ứ ở khâu Review/QA ('mini-waterfall' trong Sprint). Đường đi lên giữa Sprint cho thấy có thêm công việc mới (scope creep) hoặc phát hiện độ phức tạp ngoài dự kiến khiến ước lượng còn lại tăng lên.",
      "level": "advanced"
    },
    {
      "section": "6.3 Bài tập nâng cao · Xử lý thay đổi phạm vi (Scope Creep) giữa Sprint",
      "q": "Vào ngày thứ 4 của Sprint kéo dài 2 tuần, một giám đốc kinh doanh gửi email trực tiếp cho lập trình viên yêu cầu bổ sung ngay một tính năng báo cáo mới (ước lượng 8 SP) trong Sprint hiện tại. Tính năng này không nằm trong Sprint Goal hiện tại. Theo Scrum Guide, cách xử lý đúng chuẩn là gì?",
      "options": [
        "Lập trình viên âm thầm làm thêm giờ để hoàn thành cả tính năng mới lẫn Sprint Backlog cũ nhằm làm hài lòng lãnh đạo.",
        "Điều hướng yêu cầu tới Product Owner để đưa vào Product Backlog và sắp xếp ưu tiên cho Sprint sau; không tự ý nhồi thêm phạm vi làm ảnh hưởng Sprint Goal (chỉ Product Owner mới có quyền thương lượng đổi hạng mục chưa bắt đầu nếu không phá vỡ Sprint Goal, hoặc hủy Sprint khi Sprint Goal đã lỗi thời).",
        "Scrum Master lập tức hủy Sprint hiện tại và bắt đầu Sprint mới với tính năng báo cáo.",
        "Nhóm phát triển tổ chức bỏ phiếu; nếu quá bán đồng ý thì tự động tăng thời gian Sprint hiện tại thêm 1 tuần."
      ],
      "key": [
        1
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 6",
      "why": "Theo Scrum Guide: (1) Mọi yêu cầu mới phải đi qua Product Owner (người chịu trách nhiệm duy nhất về Product Backlog); (2) Thời lượng Sprint là cố định (time-boxed), không kéo dài Sprint; (3) Không thực hiện thay đổi làm nguy hại đến Sprint Goal; (4) Chỉ duy nhất Product Owner mới có thẩm quyền hủy Sprint (nếu Sprint Goal trở nên lỗi thời), không phải Scrum Master hay bên liên quan khác.",
      "level": "advanced"
    },
    {
      "section": "6.4 Bài tập nâng cao · Definition of Done (DoD) vs Acceptance Criteria (AC)",
      "q": "Một nhóm Scrum phát triển phần mềm y tế hay xảy ra tranh cãi vì một số User Story đã vượt qua kiểm thử chức năng nghiệp vụ nhưng vẫn thiếu kiểm tra bảo mật tĩnh (SAST), chưa có nhật ký kiểm toán và chưa đạt độ phủ kiểm thử đơn vị ≥ 85%, khiến phần mềm không thể phát hành. Sự nhầm lẫn cốt lõi giữa Definition of Done (DoD) và Acceptance Criteria (AC) ở đây là gì?",
      "options": [
        "DoD chỉ dành cho giai đoạn bảo trì sau khi kết thúc dự án, không dùng trong từng Sprint.",
        "Definition of Done chỉ áp dụng cho từng User Story riêng lẻ, còn Acceptance Criteria là quy định chung của toàn tổ chức.",
        "Khi một User Story đã thỏa mãn Acceptance Criteria thì mặc nhiên được tính là 'Done' và cộng vào Velocity dù chưa đạt DoD.",
        "Acceptance Criteria áp dụng riêng cho từng hạng mục Product Backlog (User Story) để kiểm chứng hành vi nghiệp vụ cụ thể; còn Definition of Done (DoD) là cam kết chất lượng chung áp dụng bắt buộc cho MỌI Increment (bao gồm tiêu chuẩn bảo mật, test coverage, tài liệu tuân thủ) để đảm bảo tính sẵn sàng phát hành."
      ],
      "key": [
        3
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 6",
      "why": "Acceptance Criteria (Tiêu chí chấp nhận) đặc thù cho từng PBI/User Story (ví dụ: người dùng lọc được đơn thuốc theo ngày). Definition of Done (DoD) là chuẩn chất lượng chung cho toàn bộ Increment (ví dụ: đã duyệt mã, unit test ≥ 85%, SAST 0 lỗi nghiêm trọng, triển khai thành công trên staging). Một hạng mục chưa đạt DoD thì KHÔNG được coi là hoàn thành và không được cộng vào Velocity.",
      "level": "advanced"
    },
    {
      "section": "6.5 Bài tập nâng cao · CI/CD, TDD, Pair Programming & Quản trị AI-Assisted SDLC",
      "q": "Khi mở rộng Agile kết hợp các thực hành kỹ nghệ hiện đại (CI/CD, TDD, Pair Programming) và công cụ lập trình hỗ trợ bởi AI (AI-Assisted SDLC) trong dự án phần mềm yêu cầu độ tin cậy cao, những nhận định nào sau đây là ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "TDD (Test-Driven Development) và CI/CD giúp rút ngắn vòng phản hồi lỗi, ngăn lỗi hồi quy (regression) và duy trì khả năng phát hành liên tục ở tốc độ cao.",
        "Pair Programming làm giảm một phần sản lượng dòng mã thô ngắn hạn nhưng giúp cải thiện chất lượng thiết kế, giảm tỷ lệ lỗi lọt ra sản phẩm và lan tỏa tri thức hệ thống (giảm rủi ro 'bus factor').",
        "Trong AI-Assisted SDLC cho hệ thống tin cậy cao, mã nguồn do AI sinh ra vẫn phải đi qua đầy đủ cổng kiểm soát tất định (CI, kiểm thử tự động, SAST/SCA, đánh giá bảo mật của con người và tuân thủ DoD) vì AI có thể sinh lỗi tinh vi hoặc lỗ hổng bảo mật.",
        "Khi đã sử dụng trợ lý lập trình AI có độ chính xác cao, nhóm Agile có thể loại bỏ hoàn toàn bước duyệt mã (Code Review) và kiểm thử tự động để tăng gấp đôi Velocity."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 6",
      "why": "Phát biểu 0, 1 và 2 phản ánh đúng bản chất kỹ nghệ phần mềm hiện đại: CI/CD + TDD bảo vệ chất lượng ở tốc độ cao (0); Pair Programming đánh đổi nỗ lực ngắn hạn để giảm lỗi và tăng chia sẻ tri thức (1); mã do AI sinh ra mang tính xác suất nên bắt buộc phải có hàng rào kiểm chứng tất định và trách nhiệm giải trình của kỹ sư (2). Phát biểu (3) cực kỳ nguy hiểm đối với hệ thống tin cậy.",
      "level": "advanced"
    }
  ]
};
