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
    "6": "Phát triển phần mềm Agile & Scrum",
    "7": "Quy trình phần mềm (Software Processes)",
    "8": "Tái sử dụng phần mềm (Software Reuse)",
    "9": "Hệ của các hệ thống (Systems of Systems)",
    "10": "CI/CD & DevOps",
    "11": "Scrum Guide 2020",
    "12": "AI-Driven Software Development với Scrum",
    "13": "Các cặp dễ nhầm",
    "14": "Đề thi cuối kỳ HK251 (FINAL-251)"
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
      "why": "Theo Sommerville (Ch10, Slide 3), dependability phản ánh mức độ tin tưởng (degree of trust) và sự tự tin của người dùng rằng hệ thống vận hành đúng mong đợi và không bị lỗi khi sử dụng bình thường.",
      "bloom": 2,
      "lo": "L.O.1.1"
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
      "why": "Slide 5 chia nguyên nhân lỗi thành 3 loại (Hardware, Software, Operational) và nhấn mạnh Operational failure (sai sót của người vận hành) hiện là nguyên nhân đơn lẻ lớn nhất trong các hệ thống kỹ thuật – xã hội.",
      "bloom": 1,
      "lo": "L.O.1.1"
    },
    {
      "section": "1.1 Khái niệm & Thuộc tính tin cậy",
      "q": "Nhóm thuộc tính nào sau đây KHÔNG thuộc năm thuộc tính chính (principal dependability properties) của một hệ thống tin cậy?",
      "options": [
        "Khả năng phục hồi (Resilience)",
        "Tính khả chuyển (Portability) và Hiệu năng CPU (CPU Throughput)",
        "Tính an toàn (Safety) và Tính bảo mật (Security)",
        "Tính sẵn sàng (Availability) và Độ tin cậy/chắc chắn (Reliability)"
      ],
      "key": [
        1
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 8-9)",
      "why": "5 thuộc tính chính của Dependability gồm: Availability, Reliability, Safety, Security và Resilience. Portability và CPU Throughput không thuộc 5 thuộc tính chính này.",
      "bloom": 1,
      "lo": "L.O.1.1"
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
      "why": "Availability phản ánh xác suất hệ thống đang chạy (up and running) và phục vụ được, còn Reliability phản ánh xác suất hệ thống cung cấp đúng dịch vụ theo kỳ vọng.",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "1.1 Khái niệm & Thuộc tính tin cậy",
      "q": "Thuộc tính nào sau đây KHÔNG thuộc nhóm 'thuộc tính tin cậy khác' (Other dependability properties) ngoài 5 thuộc tính chính?",
      "options": [
        "Khả năng bảo trì (Maintainability)",
        "Khả năng nén dữ liệu (Data compression)",
        "Khả năng sửa chữa (Repairability)",
        "Khả năng dung thứ lỗi đầu vào (Error tolerance)"
      ],
      "key": [
        1
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 10)",
      "why": "Slide 10 liệt kê 3 thuộc tính tin cậy bổ sung: Repairability (mức độ có thể sửa khi lỗi), Maintainability (thích nghi yêu cầu mới) và Error tolerance (tránh/chịu lỗi nhập liệu của người dùng). Data compression không thuộc nhóm này.",
      "bloom": 1,
      "lo": "L.O.1.1"
    },
    {
      "section": "1.1 Khái niệm & Thuộc tính tin cậy",
      "q": "Vì sao chi phí đạt được độ tin cậy (dependability costs) thường tăng theo hàm mũ khi mức yêu cầu tin cậy tăng lên?",
      "options": [
        "Phải sử dụng kỹ thuật phát triển/phần cứng đắt đỏ hơn đồng thời tăng mạnh khối lượng kiểm thử và thẩm định (validation) để thuyết phục khách hàng và cơ quan quản lý",
        "Vì mọi hệ thống tin cậy đều phải duy trì tốc độ xử lý cao gấp nhiều lần so với hệ thống thông thường",
        "Vì chi phí bản quyền hệ điều hành thương mại tăng gấp đôi mỗi năm",
        "Vì mọi hệ thống tin cậy đều bắt buộc viết lại hoàn toàn bằng hợp ngữ (Assembly)"
      ],
      "key": [
        0
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 14-16)",
      "why": "Slide 14 chỉ ra 2 lý do chính khiến chi phí tăng theo hàm mũ: (1) phải dùng kỹ thuật phát triển và phần cứng đắt đỏ hơn, và (2) khối lượng kiểm thử/thẩm định tăng mạnh để chứng minh với khách hàng và cơ quan quản lý.",
      "bloom": 2,
      "lo": "L.O.1.1"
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
      "why": "Ngăn xếp STS từ thấp đến cao gồm 7 tầng: Equipment, Operating system, Communications & data management (middleware), Application systems, Business processes, Organizations và Society.",
      "bloom": 1,
      "lo": "L.O.1.2"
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
      "why": "Slide 22 nhấn mạnh các tầng STS có tương tác và phụ thuộc lẫn nhau (changes ripple through other levels), đồng thời Slide 25 khẳng định quy định tuân thủ áp dụng cho toàn bộ hệ thống kỹ thuật – xã hội.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "1.2 Hệ thống kỹ thuật – xã hội (STS)",
      "q": "Loại hệ thống nào sau đây KHÔNG thuộc nhóm hệ thống chịu sự quản lý/chứng nhận bắt buộc (regulated systems) trước khi đưa vào vận hành?",
      "options": [
        "Thiết bị y tế (Medical devices)",
        "Hệ thống kiểm soát không lưu (Air traffic control systems)",
        "Ứng dụng ghi chú cá nhân ngoại tuyến",
        "Hệ thống điện hạt nhân (Nuclear systems)"
      ],
      "key": [
        2
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 24)",
      "why": "Slide 24 liệt kê các hệ thống chịu sự phê duyệt của cơ quan quản lý bên ngoài gồm: hệ thống hạt nhân, kiểm soát không lưu và thiết bị y tế (phải lập hồ sơ an toàn/tin cậy). Ứng dụng ghi chú cá nhân ngoại tuyến không thuộc nhóm này.",
      "bloom": 1,
      "lo": "L.O.1.2"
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
      "why": "Slide 27 định nghĩa rõ: Redundancy giữ nhiều bản sao thành phần quan trọng làm backup; Diversity hiện thực cùng chức năng bằng nhiều cách khác nhau (ngôn ngữ, OS, thuật toán) nhằm tránh lỗi đồng thời (common-mode failures).",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "1.3 Dự phòng và Đa dạng (Redundancy & Diversity)",
      "q": "Ví dụ nào sau đây KHÔNG minh họa cho tính Đa dạng (Diversity) nhằm phòng tránh lỗi chung (common-mode failure)?",
      "options": [
        "Kết hợp nhiều hoạt động V&V khác nhau như kiểm thử, thanh tra mã nguồn (inspection) và phân tích tĩnh để kiểm tra chéo",
        "Sao chép cùng một bản thực thi phần mềm giống hệt nhau lên hai máy chủ có cấu hình phần cứng và OS giống hệt nhau",
        "Hiện thực các thành phần dự phòng bằng các ngôn ngữ lập trình khác nhau để một lỗi trình biên dịch không ảnh hưởng đồng thời tới tất cả",
        "Triển khai các máy chủ khác nhau chạy trên các hệ điều hành khác nhau (ví dụ Windows và Linux) để tăng khả năng chống tấn công"
      ],
      "key": [
        1
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 27-29)",
      "why": "Đa dạng OS, đa dạng ngôn ngữ lập trình và đa dạng quy trình V&V đều là Diversity. Sao chép bản thực thi giống hệt nhau lên hai máy chủ có cấu hình và OS giống hệt nhau chỉ là dự phòng đồng nhất (Redundancy), không có tính đa dạng nên vẫn dễ gặp common-mode failure.",
      "bloom": 2,
      "lo": "L.O.1.2"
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
      "why": "Slide 30 nêu rõ redundancy & diversity làm tăng độ phức tạp và rủi ro tương tác ngoài dự kiến; vì vậy một số kỹ sư ủng hộ sự đơn giản kèm V&V sâu rộng (ví dụ Boeing 777 FCS không dùng đa dạng phần mềm, khác với Airbus FCS).",
      "bloom": 2,
      "lo": "L.O.1.2"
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
      "why": "Slide 33 nhấn mạnh hai đặc trưng cốt lõi là Explicitly defined (có mô hình quy trình rõ ràng, thu thập dữ liệu chứng minh tuân thủ) và Repeatable (không phụ thuộc diễn giải cá nhân, lặp lại được qua các dự án/nhóm).",
      "bloom": 1,
      "lo": "L.O.2.1"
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
      "why": "Theo Slide 34: Auditable nghĩa là người ngoài nhóm có thể hiểu và kiểm toán việc tuân thủ chuẩn; Robust là phục hồi khi hoạt động đơn lẻ thất bại; Diverse là có các hoạt động V&V đa dạng.",
      "bloom": 1,
      "lo": "L.O.2.1"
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
      "why": "Slide 37-38 giải thích hệ thống tin cậy cần tài liệu để chứng nhận và phân tích yêu cầu trước (up-front) nhằm phát hiện xung đột an toàn/bảo mật; có thể kết hợp kỹ thuật Agile nhưng phải bổ sung lập kế hoạch và tài liệu.",
      "bloom": 2,
      "lo": "L.O.2.1"
    },
    {
      "section": "1.5 Phương pháp hình thức (Formal Methods)",
      "q": "Phát biểu nào sau đây KHÔNG phải là lý do khiến Phương pháp hình thức (Formal Methods) có tác động còn hạn chế trong phát triển phần mềm thực tế?",
      "options": [
        "Phương pháp hình thức không thể phát hiện bất kỳ lỗi thiếu sót hay mâu thuẫn nào trong đặc tả",
        "Dễ thấy chi phí phát triển đặc tả hình thức nhưng khó định lượng lợi ích, khiến nhà quản lý ngần ngại đầu tư",
        "Chủ sở hữu bài toán (problem owners) khó hiểu đặc tả hình thức nên không thể đánh giá nó có phản ánh đúng yêu cầu hay không",
        "Khó mở rộng (scale up) cho các hệ thống lớn và không thực sự tương thích với phát triển Agile"
      ],
      "key": [
        0
      ],
      "source": "Ch10 Dependable systems.pptx (Slide 44-45)",
      "why": "Phát hiện mâu thuẫn và thiếu sót trong đặc tả thực tế chính là lợi ích nổi bật của Formal Methods (Slide 43-44), không phải hạn chế. Ba phương án còn lại đều là các rào cản được liệt kê ở Slide 45.",
      "bloom": 2,
      "lo": "L.O.3.1"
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
      "level": "advanced",
      "bloom": 3,
      "lo": "L.O.1.1"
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
      "level": "advanced",
      "bloom": 3,
      "lo": "L.O.1.1"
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
      "level": "advanced",
      "bloom": 4,
      "lo": "L.O.1.2"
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
      "level": "advanced",
      "bloom": 4,
      "lo": "L.O.1.1"
    },
    {
      "section": "1.5 Bài tập nâng cao · Hệ thống kỹ thuật-xã hội & Phân tầng rủi ro",
      "q": "Xét một hệ thống điều phối không lưu (Air Traffic Control) dưới góc nhìn Hệ thống kỹ thuật-xã hội (Socio-technical System). Nhận định nào sau đây là SAI?",
      "options": [
        "Lỗi tổ chức (organizational faults) như áp lực lịch bay hoặc đào tạo kém có thể khuếch đại sai sót phần mềm thành thảm họa hệ thống.",
        "Tăng độ tin cậy phần mềm bằng cách chạy nhiều bản sao y hệt của cùng một mã nguồn trên cùng một nền tảng luôn loại bỏ hoàn toàn lỗi chung (common-mode failure).",
        "Tính chất trồi (emergent properties) như độ tin cậy và độ an toàn chỉ xuất hiện khi các thành phần phần cứng, phần mềm, quy trình và con người tương tác với nhau.",
        "Hệ thống kỹ thuật-xã hội thường không hoàn toàn tất định (non-deterministic) do hành vi con người và môi trường vận hành liên tục thay đổi."
      ],
      "key": [
        1
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 1",
      "why": "Nhận định sai là phương án chọn: nhân bản cùng một mã nguồn trên cùng nền tảng không loại bỏ được lỗi thiết kế/lập trình dùng chung (common-mode software bugs). Ba nhận định còn lại đều đúng về vai trò lỗi tổ chức, tính chất trồi (emergent properties) và tính không hoàn toàn tất định của hệ thống kỹ thuật-xã hội.",
      "level": "advanced",
      "bloom": 4,
      "lo": "L.O.1.2"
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
      "why": "Slide 4 phân biệt rõ: Human error = lập trình viên quên kiểm tra; System fault = đoạn mã lỗi tồn tại trong hệ thống; System error = trạng thái sai của hệ thống khi chạy (24.XX); System failure = hệ thống không cung cấp dịch vụ như kỳ vọng (không truyền được dữ liệu).",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "2.1 Lỗi, Sai sót và Hỏng hóc (Faults, Errors, Failures)",
      "q": "Phát biểu nào sau đây KHÔNG phải là lý do giải thích vì sao một khiếm khuyết (system fault) trong mã nguồn không nhất thiết lúc nào cũng dẫn đến hỏng hóc hệ thống (system failure)?",
      "options": [
        "Đoạn mã chứa fault có thể không bao giờ được thực thi trong quá trình vận hành",
        "Hệ thống có sẵn cơ chế phát hiện và phục hồi lỗi (error detection and recovery) hoặc cơ chế bảo vệ ngăn lỗi biến thành failure",
        "Mọi ngôn ngữ lập trình bậc cao đều tự động sửa toàn bộ lỗi logic của lập trình viên lúc biên dịch",
        "Trạng thái lỗi (erroneous state) có thể chỉ thoáng qua và được ghi đè/sửa trước khi gây ra lỗi nghiêm trọng"
      ],
      "key": [
        2
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 5)",
      "why": "Trình biên dịch của ngôn ngữ bậc cao không thể tự động sửa toàn bộ lỗi logic của lập trình viên. Ba lý do còn lại đều đúng theo Slide 5: đoạn mã lỗi có thể không bao giờ chạy, trạng thái lỗi thoáng qua có thể bị ghi đè/sửa, hoặc hệ thống có cơ chế phát hiện/phục hồi và bảo vệ ngăn error thành failure.",
      "bloom": 2,
      "lo": "L.O.1.2"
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
      "why": "Slide 6-7 định nghĩa 3 trụ cột quản lý lỗi để đạt độ tin cậy: Fault avoidance (tránh tạo fault), Fault detection & removal (V&V trước khi triển khai) và Fault tolerance (kỹ thuật run-time giúp hệ thống vẫn chạy khi có fault).",
      "bloom": 1,
      "lo": "L.O.1.2"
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
      "why": "Slide 16 chỉ rõ: lỗi nằm ở nhánh mã hiếm khi chạy không ảnh hưởng nhiều đến perceived reliability, và người dùng thường tự điều chỉnh hành vi để tránh tính năng lỗi.",
      "bloom": 2,
      "lo": "L.O.1.1"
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
      "why": "POFOD phù hợp nhất cho hệ thống bảo vệ, hệ thống có yêu cầu gián đoạn/không thường xuyên và hậu quả nghiêm trọng nếu không đáp ứng (như emergency shutdown, insulin pump).",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Phát biểu nào sau đây là SAI khi nói về các độ đo độ tin cậy (ROCOF, MTTF, Availability)?",
      "options": [
        "Availability bỏ qua hoàn toàn thời gian sửa chữa (MTTR) sau khi hệ thống gặp sự cố",
        "ROCOF phù hợp cho hệ thống xử lý lượng lớn yêu cầu tương tự trong thời gian ngắn như xử lý thẻ tín dụng, đặt vé máy bay",
        "MTTF (nghịch đảo của ROCOF) phù hợp cho hệ thống có giao dịch kéo dài như hệ thống CAD (MTTF phải lớn hơn thời gian giao dịch)",
        "Availability (có tính đến thời gian sửa chữa và khởi động lại) phù hợp cho hệ thống chạy liên tục 24/7 như tổng đài viễn thông, tín hiệu đường sắt"
      ],
      "key": [
        0
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 21-22) & Note.txt",
      "why": "Phát biểu sai là Availability bỏ qua MTTR: thực tế Availability có tính đến thời gian sửa chữa và khởi động lại (MTTR), phù hợp cho hệ thống chạy liên tục 24/7. Ba phát biểu còn lại về ROCOF, MTTF và Availability đều chính xác theo Slide 21-22.",
      "bloom": 2,
      "lo": "L.O.1.1"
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
      "why": "Công thức: thời gian ngừng = (1 − A) × T = (1 − 0,999) × 1440 phút = 1,44 phút mỗi ngày (86,4 giây; slide 23 ghi 84 giây). Mỗi khi thêm một số 9, thời gian ngừng giảm 10 lần: 0,9 → 144 phút; 0,99 → 14,4 phút; 0,999 → 1,44 phút; 0,9999 → khoảng 8,6 giây.",
      "bloom": 3,
      "lo": "L.O.1.1"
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
      "why": "Slide 28-29 giải thích: dịch vụ CSDL là tối quan trọng vì sự cố sẽ làm tê liệt toàn bộ mạng ATM (cần 0.9999 từ 7h–23h, <1 phút/tuần), trong khi mỗi máy ATM riêng lẻ chấp nhận 0.999.",
      "bloom": 4,
      "lo": "L.O.1.1"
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
      "why": "Slide 31-32 phân loại 4 nhóm functional reliability requirements: Checking (kiểm tra dữ liệu), Recovery (phục hồi), Redundancy (dự phòng) và Process (quy trình). RR2 là ví dụ trực tiếp của Recovery & Redundancy.",
      "bloom": 3,
      "lo": "L.O.1.2"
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
      "why": "Protection system dùng để ngắt khẩn cấp hệ thống an toàn (như lò phản ứng/tàu hỏa), làm mất tính sẵn sàng. Với communications switch cần 24/7 availability (không safety-critical), cần kiến trúc chịu lỗi duy trì vận hành liên tục như Self-monitoring song song hoặc hệ thống dự phòng/N-version.",
      "bloom": 5,
      "lo": "L.O.1.2"
    },
    {
      "section": "2.3 Yêu cầu độ tin cậy & Kiến trúc chịu lỗi",
      "q": "Đặc điểm nào sau đây là SAI khi nói về Hệ thống bảo vệ (Protection systems)?",
      "options": [
        "Luôn dùng chung một bộ vi xử lý và cùng mã nguồn với hệ thống điều khiển chính để tiết kiệm bộ nhớ",
        "Nên sử dụng công nghệ đa dạng (khác với phần mềm điều khiển chính) và hướng tới POFOD rất thấp",
        "Đơn giản hơn hệ thống điều khiển chính nên tốn ít công sức hơn cho việc thẩm định và đảm bảo độ tin cậy",
        "Giám sát độc lập hệ thống được điều khiển và môi trường, có thể thực hiện hành động khẩn cấp (như ngắt hệ thống) để tránh thảm họa"
      ],
      "key": [
        0
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 36-38)",
      "why": "Theo Slide 36-38, hệ thống bảo vệ phải giám sát độc lập, sử dụng công nghệ đa dạng (khác với hệ thống điều khiển chính), đơn giản hơn và hướng tới POFOD rất thấp — không dùng chung vi xử lý và mã nguồn với hệ thống điều khiển chính.",
      "bloom": 2,
      "lo": "L.O.1.2"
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
      "why": "Slide 48-52 chỉ ra các vấn đề của thiết kế đa dạng / N-version: lỗi đặc trưng giống nhau, cùng phụ thuộc đặc tả gốc sai (specification dependency), chi phí phát triển lớn và cải thiện thực tế khoảng 5–9 lần.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "2.4 Lập trình vì độ tin cậy (Dependable Programming)",
      "q": "Theo 8 nguyên tắc lập trình tin cậy (Dependable programming guidelines), thực hành nào sau đây KHÔNG được khuyến nghị (cần tránh)?",
      "options": [
        "Tăng cường sử dụng lệnh goto, con trỏ không kiểm soát và cấp phát bộ nhớ động không giới hạn để tối ưu hiệu năng",
        "Kiểm tra giới hạn mảng (array bounds), đặt tên cho các hằng số phản ánh giá trị thực tế và hỗ trợ khởi động lại (restart)",
        "Giới hạn phạm vi nhìn thấy của thông tin (dùng kiểu dữ liệu trừu tượng / private data) và kiểm tra tính hợp lệ của mọi đầu vào",
        "Cung cấp bộ xử lý cho mọi ngoại lệ (exception handlers) và đặt timeout khi gọi thành phần bên ngoài"
      ],
      "key": [
        0
      ],
      "source": "Ch11 Reliability Engineering.pptx (Slide 55-69)",
      "why": "Lệnh goto, con trỏ không kiểm soát và cấp phát bộ nhớ động không giới hạn là các cấu trúc dễ gây lỗi (error-prone constructs) cần tránh tối đa (Slide 62-65). Ba phương án còn lại đều nằm trong 8 nguyên tắc lập trình tin cậy được khuyến nghị (Slide 55).",
      "bloom": 1,
      "lo": "L.O.2.1"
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
      "why": "Slide 58 lấy chính ví dụ 'names do not include numerals' cho Representation checks (kiểm tra ký tự không thuộc dạng biểu diễn hợp lệ).",
      "bloom": 3,
      "lo": "L.O.2.1"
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
      "why": "Slide 68 giải thích trong hệ thống phân tán, máy từ xa có thể chết im lặng; timeout giúp chương trình phát hiện hết thời gian chờ, giả định có lỗi và thực hiện hành động phục hồi.",
      "bloom": 2,
      "lo": "L.O.2.1"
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
      "why": "Slide 72-78 phân biệt rõ Statistical testing khác Defect testing: nó cần Operational profile phản ánh đúng phân bố đầu vào thực tế, nhưng profile này không tĩnh và khó sinh tự động cho hệ thống tương tác hoặc hệ thống mới.",
      "bloom": 2,
      "lo": "L.O.3.2"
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
      "level": "advanced",
      "bloom": 3,
      "lo": "L.O.1.1"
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
      "level": "advanced",
      "bloom": 3,
      "lo": "L.O.1.2"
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
      "level": "advanced",
      "bloom": 3,
      "lo": "L.O.1.2"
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
      "level": "advanced",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "2.5 Bài tập nâng cao · Tránh lỗi, Phát hiện lỗi và Chịu lỗi",
      "q": "Trong kỹ nghệ độ tin cậy, việc kết hợp 3 tuyến phòng thủ: Tránh lỗi (Fault Avoidance), Phát hiện & loại bỏ lỗi (Fault Detection & Removal) và Chịu lỗi (Fault Tolerance) là bắt buộc với hệ thống trọng yếu. Khẳng định nào sau đây là SAI?",
      "options": [
        "Sử dụng ngôn ngữ có kiểu dữ liệu mạnh, loại bỏ con trỏ không an toàn (như Rust/Ada) và kiểm chứng hình thức thuộc nhóm Tránh lỗi (Fault Avoidance).",
        "Kiểm thử tĩnh (Static Analysis), duyệt mã (Code Review) và kiểm thử đơn vị thuộc nhóm Phát hiện & loại bỏ lỗi trước khi phát hành.",
        "Cơ chế xử lý ngoại lệ (exception handling), watchdog timer và nhân bản dự phòng (redundancy) thuộc nhóm Chịu lỗi (Fault Tolerance) khi vận hành.",
        "Nếu đã áp dụng Fault Tolerance bằng dự phòng phần cứng thì không cần thực hiện Fault Avoidance và Fault Detection nữa vì lỗi phần mềm sẽ tự động được che giấu."
      ],
      "key": [
        3
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 2",
      "why": "Phát biểu sai là phương án chọn: dự phòng phần cứng đơn thuần không che giấu được lỗi logic phần mềm giống nhau trên mọi bản sao, nên vẫn bắt buộc kết hợp Fault Avoidance và Fault Detection. Ba phát biểu còn lại phân loại chính xác 3 chiến lược tránh lỗi, phát hiện lỗi và chịu lỗi.",
      "level": "advanced",
      "bloom": 4,
      "lo": "L.O.2.1"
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
      "why": "Slide 5 nhấn mạnh: Reliability quan tâm đến sự tuân thủ đặc tả, còn Safety đảm bảo hệ thống không gây hại bất kể có tuân đặc tả hay không (đặc tả có thể sai/thiếu). Do đó reliability là điều kiện cần nhưng không đủ (reliable systems can be unsafe).",
      "bloom": 2,
      "lo": "L.O.1.1"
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
      "why": "Slide 8 định nghĩa rõ: Primary safety-critical (nhúng, lỗi trực tiếp đe dọa con người, ví dụ insulin pump) và Secondary safety-critical (lỗi gây ra fault ở hệ thống khác rồi mới dẫn tới hậu quả an toàn, ví dụ Mentcare kê đơn sai hoặc hệ thống hạ tầng).",
      "bloom": 2,
      "lo": "L.O.1.1"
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
      "why": "Slide 9 và 11 định nghĩa rõ: Hazard là điều kiện có khả năng dẫn tới tai nạn (nhưng không tất yếu nếu có biện pháp phòng ngừa), còn Accident là biến cố thực tế gây thương vong/thiệt hại.",
      "bloom": 2,
      "lo": "L.O.1.1"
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
      "why": "Slide 11 định nghĩa Risk là thước đo xác suất hệ thống gây tai nạn, được đánh giá qua 3 yếu tố: hazard probability, hazard severity và xác suất hazard dẫn đến accident.",
      "bloom": 1,
      "lo": "L.O.1.1"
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
      "why": "Slide 12 giải thích các hệ thống phức tạp đã được thiết kế chống single point of failure, nên tai nạn thực tế thường do tổ hợp nhiều trục trặc mà con người không thể dự đoán hết.",
      "bloom": 2,
      "lo": "L.O.1.1"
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
      "why": "Slide 15 nêu rõ 4 bước tuần tự của Hazard-driven analysis: Hazard identification → Hazard assessment → Hazard analysis → Safety requirements specification.",
      "bloom": 1,
      "lo": "L.O.1.1"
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
      "why": "Tam giác rủi ro (Risk triangle) chia làm 3 vùng: Intolerable (tuyệt đối không được xảy ra), ALARP (giảm thiểu hợp lý trong giới hạn chi phí/tiến độ) và Acceptable (chấp nhận được, không tốn thêm chi phí giảm).",
      "bloom": 1,
      "lo": "L.O.1.1"
    },
    {
      "section": "3.2 Yêu cầu an toàn & Phân tích mối nguy",
      "q": "Trong bảng phân loại rủi ro của hệ thống bơm tiêm insulin (Insulin pump), cặp mối nguy nào sau đây đều được xếp vào mức 'Intolerable' (không thể chấp nhận)?",
      "options": [
        "Tính toán quá liều insulin (Insulin overdose computation) và Lắp đặt máy sai cách (Machine incorrectly fitted)",
        "Hết pin / mất nguồn (Power failure) và Phản ứng dị ứng nhẹ (Allergic reaction)",
        "Hết pin / mất nguồn (Power failure) và Tính toán quá liều insulin (Insulin overdose computation)",
        "Phản ứng dị ứng nhẹ (Allergic reaction) và Lắp đặt máy sai cách (Machine incorrectly fitted)"
      ],
      "key": [
        0
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 21)",
      "why": "Theo bảng Slide 21, chỉ có cặp 'Tính toán quá liều insulin' (Medium prob, High severity) và 'Lắp đặt máy sai cách' (High prob, High severity) đều thuộc mức Intolerable. 'Hết pin / mất nguồn' và 'Phản ứng dị ứng nhẹ' được xếp loại Acceptable.",
      "bloom": 1,
      "lo": "L.O.1.1"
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
      "why": "Slide 22-23 phân biệt rõ Inductive (bottom-up) và Deductive (top-down), trong đó Fault-tree analysis là kỹ thuật deductive top-down liên kết các điều kiện bằng cổng AND và OR.",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "3.2 Yêu cầu an toàn & Phân tích mối nguy",
      "q": "Phương án nào sau đây KHÔNG thuộc ba chiến lược đạt được an toàn / giảm thiểu rủi ro (Safety achievement / Risk reduction strategies)?",
      "options": [
        "Tăng tốc độ thực thi (Performance boosting): loại bỏ mọi bước kiểm tra đầu vào để giảm độ trễ",
        "Phát hiện và loại bỏ mối nguy (Hazard detection and removal): phát hiện và xử lý trước khi thành tai nạn",
        "Tránh mối nguy (Hazard avoidance): thiết kế để một số lớp mối nguy không thể phát sinh",
        "Hạn chế thiệt hại (Damage limitation): tích hợp cơ chế bảo vệ giảm thiểu tổn thất nếu tai nạn xảy ra"
      ],
      "key": [
        0
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 10, 26-27)",
      "why": "Slide 10 và 26 liệt kê đúng 3 chiến lược giảm thiểu rủi ro: Hazard avoidance, Hazard detection and removal, và Damage limitation. Việc loại bỏ bước kiểm tra đầu vào để tăng tốc độ không phải chiến lược an toàn mà còn làm tăng nguy cơ tai nạn.",
      "bloom": 1,
      "lo": "L.O.1.1"
    },
    {
      "section": "3.2 Yêu cầu an toàn & Phân tích mối nguy",
      "q": "Trong hệ thống bơm tiêm insulin, yêu cầu/hành vi nào sau đây VI PHẠM nguyên tắc an toàn (KHÔNG giúp phòng tránh tai nạn do lỗi người dùng hoặc lỗi thuật toán)?",
      "options": [
        "Cho phép người dùng nhập giá trị liều tối đa bất kỳ không cần kiểm tra biên hay xác nhận lại",
        "Hệ thống không được phép tiêm một liều đơn vượt quá ngưỡng tối đa an toàn đã quy định (SR1)",
        "Hệ thống không được phép tiêm tổng liều tích lũy trong ngày vượt quá ngưỡng tối đa hàng ngày (SR2)",
        "Khi phát hiện bất thường phần cứng/phần mềm, hệ thống phải phát chuông báo động và tạm ngưng bơm insulin cho đến khi người dùng đặt lại (SR5, SR6)"
      ],
      "key": [
        0
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 28-29) & FINAL-251 Q4",
      "why": "Cho phép nhập giá trị liều tối đa bất kỳ mà không kiểm tra biên hay xác nhận lại sẽ dẫn đến nguy cơ tiêm quá liều gây tử vong. Ba phương án còn lại tương ứng với các yêu cầu an toàn SR1, SR2, SR5 và SR6 trong Slide 29.",
      "bloom": 3,
      "lo": "L.O.1.1"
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
      "why": "Slide 35 nêu rõ Model checking xây dựng extended finite state model, duyệt tất cả các đường đi để kiểm tra thuộc tính; cực kỳ hữu ích cho concurrent systems (dù chi phí tính toán cao nên thực tế phù hợp hệ thống nhỏ đến trung bình).",
      "bloom": 2,
      "lo": "L.O.3.1"
    },
    {
      "section": "3.3 Quy trình kỹ nghệ an toàn & Phân tích tĩnh",
      "q": "Nhóm lỗi nào sau đây KHÔNG thể được phát hiện bởi Phân tích tĩnh tự động (Automated static analysis)?",
      "options": [
        "Lỗi điều khiển (Control faults): mã không thể tới được (unreachable code), nhảy vô điều kiện vào vòng lặp",
        "Lỗi dữ liệu (Data faults): biến dùng trước khi khởi tạo, biến khai báo không dùng, khả năng vượt biên mảng",
        "Lỗi giao diện & quản lý bộ nhớ (Interface & Storage management faults): sai kiểu/số lượng tham số, con trỏ chưa gán, rò rỉ bộ nhớ",
        "Lỗi yêu cầu nghiệp vụ sai ý định khách hàng không được ghi trong đặc tả"
      ],
      "key": [
        3
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 37-39)",
      "why": "Bảng Slide 38 liệt kê 5 nhóm lỗi phân tích tĩnh phát hiện được: Data, Control, Input/output, Interface, Storage management. Phân tích tĩnh không thể tự biết yêu cầu nghiệp vụ bị viết sai ý định khách hàng nếu điều đó không nằm trong mã nguồn/đặc tả.",
      "bloom": 2,
      "lo": "L.O.3.1"
    },
    {
      "section": "3.3 Quy trình kỹ nghệ an toàn & Phân tích tĩnh",
      "q": "Tại sao phương pháp hình thức (Formal methods) dù rất mạnh nhưng vẫn KHÔNG thể đảm bảo tuyệt đối 100% tính an toàn của hệ thống?",
      "options": [
        "Vì không có công cụ nào hỗ trợ kiểm tra mô hình tự động",
        "Vì đặc tả hình thức có thể không phản ánh đúng nhu cầu thực tế của người dùng và bản thân chứng minh hình thức (program proofs) quá lớn/phức tạp nên cũng có thể chứa lỗi",
        "Vì phương pháp hình thức chỉ áp dụng được cho phần cứng cơ khí, không áp dụng được cho phần mềm",
        "Vì phương pháp hình thức không thể kiểm tra được tính nhất quán toán học của đặc tả"
      ],
      "key": [
        1
      ],
      "source": "Ch12 Safety engineering.pptx (Slide 34)",
      "why": "Slide 34 nêu chính xác 2 lý do khiến Formal methods không thể đảm bảo tuyệt đối an toàn: (1) đặc tả hình thức có thể không phản ánh đúng yêu cầu thực của người dùng, và (2) bản thân chứng minh hình thức có thể chứa lỗi.",
      "bloom": 2,
      "lo": "L.O.3.1"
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
      "why": "Slide 41-42 định nghĩa Safety case là tập bằng chứng và lập luận có cấu trúc chứng minh hệ thống đủ an toàn để cơ quan quản lý phê duyệt chứng nhận.",
      "bloom": 2,
      "lo": "L.O.3.1"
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
      "why": "Slide 50-51 nêu rõ: Safety arguments yếu hơn correctness arguments (chỉ cần chỉ ra không thể vào trạng thái mất an toàn), dùng proof by contradiction: giả sử điều kiện thoát an toàn bị sai, rồi đi ngược từ cuối đoạn mã chỉ ra mọi đường đi đều mâu thuẫn giả sử đó.",
      "bloom": 4,
      "lo": "L.O.3.1"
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
      "level": "advanced",
      "bloom": 3,
      "lo": "L.O.1.2"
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
      "level": "advanced",
      "bloom": 5,
      "lo": "L.O.1.2"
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
      "level": "advanced",
      "bloom": 4,
      "lo": "L.O.1.1"
    },
    {
      "section": "3.4 Bài tập nâng cao · Hồ sơ an toàn (Safety Case) & Ký pháp GSN",
      "q": "Khi xây dựng Hồ sơ an toàn (Safety Case) bằng ký pháp cấu trúc mục tiêu GSN (Goal Structuring Notation) cho phần mềm điều khiển bay yêu cầu xác suất lỗi nguy hiểm < 10⁻⁹/giờ bay, phát biểu nào sau đây là SAI?",
      "options": [
        "Trong GSN, Goal (hình chữ nhật) diễn đạt tuyên bố an toàn cần chứng minh, Strategy (hình bình hành) giải thích cách phân rã lập luận, và Solution (hình tròn) liên kết tới bằng chứng cụ thể (Evidence).",
        "Không thể chỉ dựa vào kiểm thử thống kê hộp đen (black-box testing) làm bằng chứng duy nhất cho mức 10⁻⁹/giờ vì sẽ cần hàng trăm nghìn năm kiểm thử liên tục.",
        "Safety Case tốt phải kết hợp lập luận có cấu trúc (structured arguments) với nhiều loại bằng chứng đa dạng: phân tích hình thức, kiểm chứng mô hình, đánh giá quy trình, phân tích cây lỗi và kết quả kiểm thử.",
        "Trong GSN, chỉ cần liệt kê thật nhiều file log kiểm thử mà không cần giải thích ngữ cảnh (Context) hay giả định (Assumption) vì bằng chứng tự nó đã đủ thuyết phục."
      ],
      "key": [
        3
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 3",
      "why": "Phát biểu sai là phương án chọn: trong GSN, thiếu Context và Assumption sẽ làm lập luận an toàn trở nên vô nghĩa khi môi trường vận hành thay đổi; chỉ liệt kê file log là không đủ. Ba phát biểu còn lại về ký pháp GSN, giới hạn của kiểm thử thống kê hộp đen cho mức 10⁻⁹/giờ và sự kết hợp đa dạng bằng chứng đều đúng.",
      "level": "advanced",
      "bloom": 4,
      "lo": "L.O.3.1"
    },
    {
      "section": "3.5 Bài tập nâng cao · Tránh nguy hại, Phát hiện & Giảm nhẹ thiệt hại",
      "q": "Xét các cơ chế kỹ nghệ an toàn trong hệ thống y tế và hàng không. Phát biểu nào sau đây là SAI?",
      "options": [
        "Thiết kế khóa liên động phần cứng (hardware interlock) ngăn máy xạ trị phát tia khi cửa phòng chưa đóng thuộc chiến lược Tránh nguy hại (Hazard Avoidance).",
        "Bộ đếm watchdog timer giám sát chu kỳ phản hồi của phần mềm điều khiển và kích hoạt khởi động lại an toàn thuộc chiến lược Phát hiện và loại bỏ nguy hại (Hazard Detection & Removal).",
        "Hệ thống tự động xả áp khẩn cấp hoặc kích hoạt phanh khẩn cấp khi vượt ngưỡng giới hạn thuộc chiến lược Giảm nhẹ thiệt hại (Damage Limitation).",
        "Mọi cơ chế an toàn trong hệ thống nhúng đều nên cài đặt hoàn toàn bằng phần mềm thay vì phần cứng để dễ cập nhật từ xa qua mạng."
      ],
      "key": [
        3
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 3",
      "why": "Phát biểu sai là phương án chọn: nguyên tắc an toàn ưu tiên khóa cơ khí/phần cứng đơn giản, độc lập và dễ kiểm chứng hơn so với phần mềm phức tạp kết nối mạng. Ba phát biểu còn lại ghép chính xác khóa liên động (Hazard Avoidance), watchdog timer (Hazard Detection & Removal) và xả áp/phanh khẩn cấp (Damage Limitation).",
      "level": "advanced",
      "bloom": 4,
      "lo": "L.O.1.2"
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
      "why": "Slide 4 định nghĩa 3 chiều bảo mật: Confidentiality (không lộ cho người không được phép), Integrity (không bị sửa đổi/phá hỏng trái phép) và Availability (truy cập được khi cần).",
      "bloom": 1,
      "lo": "L.O.1.1"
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
      "why": "Slide 5-9 phân biệt 3 cấp độ: Infrastructure security (bài toán quản trị hệ thống/mạng), Application security (bài toán kỹ nghệ phần mềm thiết kế ứng dụng chống tấn công) và Operational security (vấn đề con người/xã hội khi vận hành).",
      "bloom": 1,
      "lo": "L.O.1.1"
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
      "why": "Slide 12 và 19 giải thích: nếu hệ thống nối mạng bị tấn công làm biến đổi mã thực thi hoặc dữ liệu, các giả định khi kiểm chứng độ tin cậy và safety case sẽ không còn đúng nữa.",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.1 Khái niệm, Chiều & Cấp độ bảo mật",
      "q": "Trong thuật ngữ bảo mật (Security terminology), cặp định nghĩa nào sau đây là SAI?",
      "options": [
        "Control (Biện pháp kiểm soát): biện pháp bảo vệ giúp làm giảm lỗ hổng của hệ thống (ví dụ mã hóa, kiểm tra mật khẩu mạnh)",
        "Attack (Tấn công): hành động khai thác lỗ hổng của hệ thống, thường từ bên ngoài và có chủ đích gây hại",
        "Vulnerability (Lỗ hổng): điểm yếu trong hệ thống có thể bị khai thác để gây tổn thất hoặc thiệt hại",
        "Exposure (Phơi nhiễm/Tổn thất): tài sản có giá trị cần được bảo vệ của hệ thống"
      ],
      "key": [
        3
      ],
      "source": "Ch13 Security engineering.pptx (Slide 13-14)",
      "why": "Theo Slide 13, Asset mới là tài sản có giá trị cần được bảo vệ; còn Exposure là tổn thất hoặc thiệt hại có thể xảy ra (mất dữ liệu, thiệt hại tài chính, uy tín, công sức phục hồi). Ba định nghĩa còn lại về Control, Attack và Vulnerability đều chính xác.",
      "bloom": 1,
      "lo": "L.O.1.1"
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
      "why": "Slide 16 lấy chính ví dụ chèn giao dịch chuyển tiền giả trong hệ thống ngân hàng cho Fabrication threat. Interception là đọc trộm, Interruption là DoS làm mất sẵn sàng, Modification là sửa/xóa bản ghi có sẵn.",
      "bloom": 3,
      "lo": "L.O.1.1"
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
      "why": "Slide 21-23 nhấn mạnh: quyết định bảo mật phải hiệu quả về chi phí (cost-effective) theo hướng tiếp cận dựa trên rủi ro, phân loại tài sản để bảo vệ tương xứng, và chính sách bảo mật phải ngắn gọn dễ hiểu cho mọi người.",
      "bloom": 2,
      "lo": "L.O.1.1"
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
      "why": "Slide 25-28 mô tả 3 giai đoạn: Preliminary (xác định rủi ro tổng quát và yêu cầu bảo mật ban đầu), Life cycle/Design (cập nhật theo quyết định thiết kế, nền tảng, COTS) và Operational (tập trung hành vi con người và thay đổi tổ chức sau triển khai).",
      "bloom": 1,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.3 Yêu cầu bảo mật & Misuse Cases",
      "q": "Phát biểu nào sau đây KHÔNG phải là lý do khiến kỹ nghệ bảo mật (Security) thường được coi là bài toán khó hơn kỹ nghệ an toàn (Safety)?",
      "options": [
        "Ngắt hệ thống (shutting down) có thể tránh tai nạn an toàn, nhưng làm sập/ngắt hệ thống lại có thể chính là mục tiêu của kẻ tấn công (như DoS)",
        "Vì bảo mật không có bất kỳ hướng dẫn thiết kế hay phương pháp kiểm thử nào",
        "Khi xảy ra sự cố an toàn ta có thể điều tra nguyên nhân gốc, còn kẻ tấn công có chủ đích thường che giấu dấu vết và nguyên nhân",
        "Sự cố an toàn là ngẫu nhiên, còn trong bảo mật có kẻ tấn công thông minh, chủ động dò tìm lỗ hổng theo thời gian và hiểu biết điểm yếu hệ thống"
      ],
      "key": [
        1
      ],
      "source": "Ch13 Security engineering.pptx (Slide 30) & FINAL-251 Q3",
      "why": "Kỹ nghệ bảo mật vẫn có các hướng dẫn thiết kế (như 10 nguyên tắc của Sommerville) và các phương pháp kiểm thử (SAST, DAST, penetration testing). Ba phương án còn lại đều là lý do thực sự được nêu ở Slide 30 (ngắt hệ thống có thể là mục tiêu DoS, kẻ tấn công che giấu dấu vết, và đối thủ thông minh chủ động dò tìm lỗ hổng).",
      "bloom": 4,
      "lo": "L.O.1.1"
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
      "why": "Slide 32 chia 3 loại: Risk avoidance (thiết kế để rủi ro không thể phát sinh), Risk detection (phát hiện & vô hiệu hóa trước khi mất mát), và Risk mitigation (khôi phục tài sản sau khi tổn thất xảy ra).",
      "bloom": 3,
      "lo": "L.O.1.1"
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
      "why": "Slide 43 chỉ ra yêu cầu bảo mật cho Misuse case 'Intercept transfer' là sử dụng SSL/HTTPS kết hợp xác thực bằng chứng chỉ số và mã hóa đường truyền, cùng khóa phòng thiết bị mạng.",
      "bloom": 3,
      "lo": "L.O.1.1"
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
      "why": "Slide 54 nêu 2 vấn đề kiến trúc cốt lõi: Protection (kiến trúc bảo vệ phân lớp: platform, application, record) và Distribution (phân tán tài sản giúp chống DoS và tránh mất toàn bộ dịch vụ, nhưng chi phí bảo vệ cao hơn).",
      "bloom": 2,
      "lo": "L.O.1.2"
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
      "why": "Slide 55 định nghĩa 3 lớp của layered protection architecture: Platform-level protection, Application-level protection và Record-level protection.",
      "bloom": 1,
      "lo": "L.O.1.2"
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
      "why": "Slide 61 định nghĩa 'Fail securely': khi hệ thống gặp sự cố, dữ liệu nhạy cảm vẫn phải được bảo vệ khỏi truy cập trái phép dù quy trình bảo mật bình thường không khả dụng.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "4.4 Thiết kế hệ thống bảo mật",
      "q": "Phát biểu nào sau đây KHÔNG thuộc 10 hướng dẫn thiết kế hệ thống bảo mật của Sommerville?",
      "options": [
        "Đặc tả định dạng mọi đầu vào (Specify the format of all system inputs) và thiết kế cho khả năng phục hồi (Design for recoverability)",
        "Cân bằng giữa bảo mật và tính dễ sử dụng (Balance security and usability) và ghi nhật ký hành động người dùng (Log user actions)",
        "Tránh điểm lỗi bảo mật đơn lẻ (Avoid a single point of failure) và phân khoang tài sản (Compartmentalize your assets)",
        "Ẩn toàn bộ chính sách bảo mật khỏi nhân viên trong tổ chức để không ai biết quy định"
      ],
      "key": [
        3
      ],
      "source": "Ch13 Security engineering.pptx (Slide 60-63)",
      "why": "Nguyên tắc đầu tiên yêu cầu xây dựng dựa trên chính sách bảo mật tường minh và phổ biến cho tổ chức, không phải che giấu khỏi nhân viên. Ba phương án còn lại đều nằm trong 10 hướng dẫn thiết kế hệ thống bảo mật của Sommerville (Slide 60).",
      "bloom": 1,
      "lo": "L.O.1.2"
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
      "why": "Slide 69 liệt kê đúng 4 phương pháp security validation: Experience-based testing, Penetration testing, Tool-based analysis (như password checker) và Formal verification.",
      "bloom": 1,
      "lo": "L.O.3.2"
    },
    {
      "section": "4.5 Kiểm thử & Đảm bảo bảo mật",
      "q": "Khi thẩm định một hệ thống bảo vệ bằng mật khẩu (password protection system) theo danh sách kiểm tra bảo mật (security checklist) và các phương pháp validation, cách làm nào sau đây là KHÔNG hợp lý (chưa đủ)?",
      "options": [
        "Dùng công cụ kiểm tra mật khẩu (password checker) để xác minh hệ thống từ chối mật khẩu yếu/từ điển và yêu cầu kết hợp chữ, số, ký tự đặc biệt",
        "Chỉ kiểm tra xem người dùng có thể đăng nhập thành công với một mật khẩu đúng duy nhất là đủ",
        "Thực hiện kiểm thử xâm nhập (penetration testing) mô phỏng tấn công dò mật khẩu (brute-force/dictionary), kiểm tra giới hạn số lần nhập sai và tự động ngắt phiên khi không hoạt động",
        "Kiểm tra bằng phân tích tĩnh/kiểm thử đầu vào xem biểu mẫu đăng nhập có chống được lỗ hổng đầu vào (như SQL injection, tràn bộ đệm) và mật khẩu có được lưu trữ/truyền an toàn (mã hóa/băm) hay không"
      ],
      "key": [
        1
      ],
      "source": "Ch13 Security engineering.pptx (Slide 68-70) & FINAL-251 Q5",
      "why": "Chỉ kiểm tra đăng nhập thành công với một mật khẩu đúng là kiểm thử chức năng cơ bản, hoàn toàn không đủ để thẩm định bảo mật. Slide 68-70 nhấn mạnh cần kết hợp công cụ kiểm tra độ mạnh mật khẩu, penetration testing (brute-force, giới hạn nhập sai, hết phiên) và phân tích tĩnh/kiểm thử đầu vào.",
      "bloom": 3,
      "lo": "L.O.3.2"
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
      "level": "advanced",
      "bloom": 3,
      "lo": "L.O.1.1"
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
      "level": "advanced",
      "bloom": 4,
      "lo": "L.O.1.2"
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
      "level": "advanced",
      "bloom": 5,
      "lo": "L.O.1.2"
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
      "level": "advanced",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "4.5 Bài tập nâng cao · Đảm bảo bảo mật (Security Assurance): SAST vs DAST/Pentest",
      "q": "Khi thiết kế quy trình Đảm bảo bảo mật (Security Assurance) cho phần mềm lõi tài chính, nhóm kỹ nghệ kết hợp Phân tích tĩnh (SAST), Kiểm thử xâm nhập động (Penetration Testing / DAST) và Xác thực/Ghi log bảo mật. Nhận định nào sau đây là SAI?",
      "options": [
        "SAST phân tích mã nguồn mà không cần chạy chương trình, giúp phát hiện sớm lỗi lập trình (như SQLi, buffer overflow, hardcoded secrets) ngay trong pipeline CI nhưng có thể sinh cảnh báo giả (false positives).",
        "Penetration Testing / DAST kiểm thử hệ thống đang chạy dưới góc nhìn kẻ tấn công, mạnh về phát hiện lỗi cấu hình môi trường, lỗi logic phân quyền và chuỗi khai thác thực tế.",
        "Trong xác thực bảo mật, mật khẩu người dùng phải được băm bằng thuật toán chậm có salt riêng cho từng tài khoản (như Argon2id, bcrypt) thay vì hàm băm nhanh không salt như SHA-256 thuần.",
        "Chỉ cần chạy công cụ SAST đạt 0 cảnh báo là đủ chứng minh hệ thống không còn bất kỳ lỗ hổng bảo mật nào khi triển khai thực tế."
      ],
      "key": [
        3
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 4",
      "why": "Nhận định sai là phương án chọn: SAST đạt 0 cảnh báo không đủ chứng minh hệ thống không còn lỗ hổng, vì SAST không thể phát hiện hết lỗi logic nghiệp vụ, cấu hình hạ tầng hay lỗi thiết kế kiến trúc. Ba nhận định còn lại về SAST, DAST/Pentest và băm mật khẩu chậm có salt (Argon2id/bcrypt) đều đúng.",
      "level": "advanced",
      "bloom": 4,
      "lo": "L.O.3.2"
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
      "why": "Slide 4-5 nhấn mạnh 3 ý cốt lõi: dịch vụ cốt lõi (critical services), biến cố gây gián đoạn (disruptive events), và resilience là một judgment (không có metric đo trực tiếp); đồng thời giả định KHÔNG THỂ tránh hoàn toàn sự cố nên tập trung hạn chế thiệt hại và phục hồi.",
      "bloom": 2,
      "lo": "L.O.1.1"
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
      "why": "Slide 6 và 41 định nghĩa mô hình 4R: Recognition (nhận diện dấu hiệu sớm), Resistance (kháng cự giảm xác suất hỏng), Recovery (khôi phục nhanh dịch vụ cốt lõi) và Reinstatement (đưa toàn bộ hệ thống về vận hành bình thường).",
      "bloom": 1,
      "lo": "L.O.1.1"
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
      "why": "Slide 6 phân biệt rõ: Recovery đảm bảo các critical system services được khôi phục nhanh nhất; Reinstatement là bước cuối cùng khôi phục toàn bộ tất cả các dịch vụ hệ thống về hoạt động bình thường.",
      "bloom": 2,
      "lo": "L.O.1.1"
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
      "why": "Slide 9 khẳng định Cybersecurity rộng hơn system security engineering, là vấn đề sociotechnical bao quát mọi tài sản CNTT của tổ chức từ hạ tầng mạng đến hệ thống ứng dụng.",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "5.2 An ninh mạng (Cybersecurity) & Lập kế hoạch phục hồi",
      "q": "Yếu tố nào sau đây KHÔNG phải là nguyên nhân dẫn đến thất bại về an ninh mạng (cybersecurity failure) trong tổ chức?",
      "options": [
        "Sự bất cẩn của con người và sự đánh đổi không hợp lý giữa tính dễ sử dụng với bảo mật",
        "Sự thiếu nhận thức của tổ chức về mức độ nghiêm trọng của vấn đề",
        "Thiết kế kém và thực thi lỏng lẻo các quy trình bảo mật",
        "Việc áp dụng xác thực đa bước và mã hóa dữ liệu truyền"
      ],
      "key": [
        3
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 10)",
      "why": "Áp dụng xác thực đa bước và mã hóa dữ liệu truyền là biện pháp tăng cường bảo mật, không phải nguyên nhân gây thất bại. Ba phương án còn lại đều nằm trong 4 nguyên nhân gây thất bại an ninh mạng ở Slide 10.",
      "bloom": 1,
      "lo": "L.O.1.1"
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
      "why": "Slide 13 phân biệt rõ: sao lưu dữ liệu/phần mềm trên máy tách biệt phục vụ Recovery & Reinstatement; còn xác thực đa tầng đa dạng và over-provisioning máy chủ quan trọng là biện pháp Resistance.",
      "bloom": 3,
      "lo": "L.O.1.1"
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
      "why": "Slide 15-16 liệt kê 6 bước của Cyber resilience planning: Asset classification, Threat identification, Threat recognition, Threat resistance, Asset recovery và Asset reinstatement.",
      "bloom": 1,
      "lo": "L.O.1.1"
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
      "why": "Slide 21 mô tả Swiss Cheese Model: mỗi lớp phòng thủ đều có lỗ hổng động (dynamic vulnerabilities); sự cố chỉ xảy ra khi các lỗ hổng trên mọi lớp thẳng hàng (line up) làm toàn bộ hàng rào thất bại.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.3 Phục hồi kỹ thuật – xã hội & Mô hình Swiss Cheese",
      "q": "Dựa trên Mô hình Swiss Cheese, biện pháp nào sau đây KHÔNG giúp tăng khả năng phục hồi (system resilience)?",
      "options": [
        "Tăng số lượng lớp phòng thủ (defensive layers) để giảm xác suất các lỗ hổng xếp thẳng hàng",
        "Dùng nhiều lớp phòng thủ hoàn toàn giống hệt nhau về công nghệ để dễ đồng bộ",
        "Thiết kế các hàng rào phòng thủ đa dạng (diverse barriers) để lỗ hổng ở các lớp nằm ở những vị trí khác nhau",
        "Giảm thiểu các điều kiện tiềm ẩn (latent conditions) để thu nhỏ số lượng và kích thước lỗ hổng, đồng thời giảm xác suất biến cố kích hoạt từ bên ngoài"
      ],
      "key": [
        1
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 22)",
      "why": "Dùng nhiều lớp phòng thủ hoàn toàn giống hệt nhau về công nghệ sẽ khiến các lỗ hổng nằm ở cùng vị trí (dễ bị xuyên thủng đồng thời bởi cùng một lỗi/tấn công). Slide 22 nhấn mạnh cần tăng số lớp phòng thủ, đa dạng hóa hàng rào và giảm điều kiện tiềm ẩn (latent conditions).",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.3 Phục hồi kỹ thuật – xã hội & Mô hình Swiss Cheese",
      "q": "Một bệnh viện đề xuất chính sách truy cứu trách nhiệm hình sự đối với mọi bác sĩ/y tá nếu hành động của họ dẫn đến thương tích cho bệnh nhân. Theo góc nhìn Kỹ nghệ phục hồi kỹ thuật – xã hội, lý do nào sau đây là SAI khi giải thích vì sao chính sách này làm suy giảm khả năng phục hồi của tổ chức?",
      "options": [
        "Vì nhân viên y tế không bao giờ mắc sai sót vận hành trong thực tế",
        "Tạo văn hóa sợ hãi và đổ lỗi, khiến nhân viên y tế che giấu sai sót/sự cố suýt xảy ra (near-misses) thay vì báo cáo để tổ chức rút kinh nghiệm và vá lỗ hổng",
        "Làm giảm tính linh hoạt, sự chủ động ứng phó của nhân viên trong các tình huống khẩn cấp bất thường vốn rất cần để duy trì dịch vụ cốt lõi",
        "Phủ nhận bản chất hệ thống của tai nạn (lỗi con người thường do điều kiện tiềm ẩn, quy trình cứng nhắc hay thiếu hàng rào hỗ trợ gây ra, không chỉ do ác ý cá nhân)"
      ],
      "key": [
        0
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 17, 21, 42) & FINAL-251 Q6",
      "why": "Con người chắc chắn có thể mắc sai sót trong vận hành thực tế, nên phát biểu 'không bao giờ mắc sai sót' là sai. Ba lý do còn lại đều đúng theo góc nhìn sociotechnical resilience (FINAL-251 Q6): chính sách hình sự tạo văn hóa sợ hãi/che giấu near-misses, làm giảm sự chủ động khi khẩn cấp và phủ nhận bản chất hệ thống của tai nạn.",
      "bloom": 5,
      "lo": "L.O.1.2"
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
      "why": "Slide 42 (Key points) nhấn mạnh: để người vận hành và quản lý ứng phó được với sự cố, quy trình cần linh hoạt và thích ứng; tự động hóa quy trình có thể khiến con người khó xoay xở khi có sự cố ngoài dự kiến.",
      "bloom": 4,
      "lo": "L.O.1.2"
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
      "why": "Slide 25-27 trình bày 4 giai đoạn của Survivable systems analysis: System understanding → Critical service identification → Attack simulation → Survivability analysis (tìm thành phần vừa thiết yếu vừa dễ bị tổn thương để đề xuất chiến lược 3R/4R).",
      "bloom": 1,
      "lo": "L.O.1.2"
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
      "why": "Slide 32 xác định 2 critical services của Mentcare: (1) Information service (chẩn đoán & phác đồ) và (2) Warning service (cảnh báo bệnh nhân nguy hiểm/có nguy cơ tự hại).",
      "bloom": 1,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.4 Thiết kế hệ thống phục hồi & Phân tích khả năng sống sót",
      "q": "Trong bảng chiến lược Nhận diện (Recognition) và Kháng cự (Resistance) cho Mentcare, biện pháp nào sau đây KHÔNG giúp nhận diện sớm sự cố 'máy chủ không khả dụng' hoặc 'CSDL bệnh nhân bị hỏng/sửa đổi'?",
      "options": [
        "Hệ thống cho phép người dùng báo cáo thông tin sai lệch và tin nhắn cảnh báo từ quản trị viên",
        "Mã kiểm tra toàn vẹn mật mã ở mức bản ghi (record-level cryptographic checksums) và tự động kiểm tra tính toàn vẹn CSDL định kỳ",
        "Tắt toàn bộ tính năng ghi nhật ký giao dịch để tiết kiệm dung lượng",
        "Bộ định thời giám sát (watchdog timer) trên máy client báo hết giờ nếu máy chủ không phản hồi"
      ],
      "key": [
        2
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 35)",
      "why": "Tắt ghi nhật ký giao dịch không giúp nhận diện sự cố mà còn làm mất khả năng phát hiện và phục hồi dữ liệu. Ba phương án còn lại đều là biện pháp nhận diện được liệt kê ở Slide 35 (watchdog timer, cryptographic checksums & kiểm tra toàn vẹn định kỳ, báo cáo người dùng và cảnh báo quản trị viên).",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.4 Thiết kế hệ thống phục hồi & Phân tích khả năng sống sót",
      "q": "Để cải thiện khả năng phục hồi của kiến trúc Mentcare, hệ thống cho phép tải bản tóm tắt hồ sơ bệnh nhân về máy client của bác sĩ đầu buổi khám. Biện pháp nào sau đây KHÔNG được áp dụng (vì làm tăng rủi ro lộ lọt tính bí mật)?",
      "options": [
        "Chỉ tải bản tóm tắt hồ sơ của những bệnh nhân có lịch khám trong ngày đó",
        "Xóa an toàn (securely delete) dữ liệu đã tải về ngay khi kết thúc buổi khám",
        "Mã hóa ổ đĩa trên các máy client cục bộ và mã hóa mọi giao dịch mạng",
        "Tải toàn bộ CSDL của mọi bệnh nhân trong bệnh viện về mọi laptop để tiện tra cứu"
      ],
      "key": [
        3
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 39-40)",
      "why": "Tải toàn bộ CSDL của mọi bệnh nhân về mọi laptop sẽ làm tăng nghiêm trọng rủi ro lộ lọt thông tin bí mật. Slide 40 quy định chỉ tải bản tóm tắt hồ sơ bệnh nhân có lịch khám trong ngày, mã hóa ổ đĩa/giao dịch mạng và xóa an toàn ngay khi kết thúc buổi khám.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.4 Thiết kế hệ thống phục hồi & Phân tích khả năng sống sót",
      "q": "Khi thiết kế lại kiến trúc một hệ thống web/doanh nghiệp để tăng tính phục hồi (resilience) và tính sẵn sàng cao (HA), cách thiết kế nào sau đây ĐI NGƯỢC LẠI mục tiêu loại bỏ điểm lỗi đơn lẻ (SPOF)?",
      "options": [
        "Gộp cả máy chủ ứng dụng, cơ sở dữ liệu chính và bản sao lưu duy nhất vào chung một máy chủ vật lý",
        "Thiết lập cơ chế kiểm tra toàn vẹn nền (background integrity checking) và diễn tập kiểm thử sự cố (tắt node, tắt leader, khôi phục từ backup)",
        "Bố trí máy chủ dự phòng (backup server) chụp ảnh CSDL định kỳ kết hợp nhật ký giao dịch có thể phát lại (replayable transaction log) để phục hồi dữ liệu",
        "Sử dụng Reverse Proxy / Load Balancer (HAProxy, Nginx, Cloudflare WAF/Cache) phân tải qua cụm nhiều node (cluster ≥ 3 node) để tự động failover khi một node lỗi"
      ],
      "key": [
        0
      ],
      "source": "Ch14 Resilience engineering.pptx (Slide 37-38), Note.txt, FINAL-251 Q9 & BTL 242",
      "why": "Gộp máy chủ ứng dụng, CSDL chính và bản sao lưu duy nhất vào chung một máy chủ vật lý tạo ra điểm lỗi đơn lẻ (SPOF) nghiêm trọng. Ba phương án còn lại đều giúp loại bỏ SPOF và nâng cao khả năng phục hồi.",
      "bloom": 6,
      "lo": "L.O.1.2"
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
      "level": "advanced",
      "bloom": 3,
      "lo": "L.O.1.1"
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
      "level": "advanced",
      "bloom": 3,
      "lo": "L.O.1.1"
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
      "level": "advanced",
      "bloom": 5,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.4 Bài tập nâng cao · Kiến trúc Sinh tồn (Survivability Architecture)",
      "q": "Khi phân tích và thiết kế khả năng sinh tồn (Survivability) cho một hệ thống cơ sở hạ tầng trọng yếu (như mạng lưới cấp cứu y tế hoặc điều độ điện), nguyên tắc kiến trúc nào sau đây là SAI?",
      "options": [
        "Phải xác định rõ tập Dịch vụ thiết yếu (Essential Services) cần ưu tiên duy trì bằng mọi giá ngay cả khi các dịch vụ thứ yếu phải tạm ngưng.",
        "Tránh kiến trúc đơn nhất đồng nhất (monoculture) bằng đa dạng hóa công nghệ hoặc phân vùng cô lập lỗi (fault isolation zones) để một lỗ hổng đơn lẻ không đánh sập toàn hệ thống.",
        "Thiết kế chế độ suy giảm duyên dáng (Graceful Degradation) và kiểm định định kỳ quy trình chuyển đổi dự phòng (failover drill) thay vì chỉ tin vào tài liệu trên giấy.",
        "Ưu tiên giữ toàn bộ 100% tính năng phụ (như báo cáo thống kê, gợi ý AI) chạy ở mức tối đa trong lúc đang bị tấn công DDoS để người dùng không nhận ra sự cố."
      ],
      "key": [
        3
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 5",
      "why": "Nguyên tắc sai là phương án chọn: cố giữ 100% tính năng phụ ở mức tối đa khi đang bị tấn công DDoS sẽ làm cạn kiệt tài nguyên của các dịch vụ thiết yếu (Essential Services). Ba phương án còn lại là các trụ cột chuẩn của Survivability Engineering.",
      "level": "advanced",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.5 Bài tập nâng cao · Thực hành kỹ nghệ phục hồi trong hệ thống phân tán",
      "q": "Nhóm kỹ sư SRE áp dụng Chaos Engineering (tiêm lỗi mạng/độ trễ có kiểm soát) vào môi trường staging/production của hệ thống thanh toán phân tán. Thực hành nào sau đây là SAI?",
      "options": [
        "Khi cài đặt cơ chế thử lại (Retry), luôn kết hợp Exponential Backoff kèm Jitter (độ trễ ngẫu nhiên) để tránh bão thử lại (retry storm / thundering herd) làm sập hệ thống đang hồi phục.",
        "Các API thanh toán hỗ trợ retry bắt buộc phải thiết kế tính lũy đẳng (Idempotency) thông qua Idempotency Key để tránh trừ tiền khách hàng hai lần khi mạng chập chờn.",
        "Trong chuỗi gọi microservice A → B → C, timeout ở tầng gọi ngoài (A) phải lớn hơn hoặc khớp ngân sách thời gian (deadline propagation) so với tầng trong (B, C) để tránh lãng phí xử lý các yêu cầu đã hết hạn.",
        "Chỉ nên thực hiện thử nghiệm Chaos Engineering trên máy lập trình viên, tuyệt đối không bao giờ thiết lập kịch bản đo lường trạng thái ổn định (steady-state hypothesis) hay giới hạn bán kính ảnh hưởng (blast radius)."
      ],
      "key": [
        3
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 5",
      "why": "Thực hành sai là phương án chọn: Chaos Engineering chuẩn mực luôn định nghĩa kịch bản đo lường trạng thái ổn định (steady-state hypothesis) và kiểm soát chặt bán kính ảnh hưởng (blast radius), chứ không chỉ chạy trên máy lập trình viên mà bỏ qua các rào chắn này. Ba thực hành còn lại về Exponential Backoff + Jitter, Idempotency và deadline propagation đều đúng.",
      "level": "advanced",
      "bloom": 5,
      "lo": "L.O.1.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Phát biểu nào sau đây KHÔNG thuộc bốn cặp giá trị của Tuyên ngôn Agile (Agile Manifesto)?",
      "options": [
        "Quy trình nghiêm ngặt và tài liệu đặc tả cố định hơn phần mềm chạy được",
        "Cộng tác với khách hàng (Customer collaboration) hơn đàm phán hợp đồng, và Phản hồi với thay đổi (Responding to change) hơn bám sát kế hoạch",
        "Phần mềm chạy được (Working software) hơn tài liệu đầy đủ chi tiết",
        "Cá nhân và sự tương tác (Individuals and interactions) hơn quy trình và công cụ"
      ],
      "key": [
        0
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 9)",
      "why": "Tuyên ngôn Agile (Slide 9) đề cao 'Phần mềm chạy được hơn tài liệu đầy đủ chi tiết' và 'Cá nhân & sự tương tác hơn quy trình & công cụ', ngược lại với phương án chọn. Ba phương án còn lại trích đúng 4 cặp giá trị của Agile Manifesto.",
      "bloom": 1,
      "lo": "L.O.4.2"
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
      "why": "Slide 6 nêu rõ: Plan-driven có các giai đoạn tách biệt và đầu ra định trước (không nhất thiết là thác nước, vẫn có thể plan-driven incremental); Agile đan xen đặc tả, thiết kế, cài đặt, kiểm thử và quyết định đầu ra qua trao đổi liên tục.",
      "bloom": 2,
      "lo": "L.O.4.2"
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
      "why": "Slide 10 trình bày bảng 5 nguyên lý của phương pháp Agile: Customer involvement, Incremental delivery, People not process, Embrace change và Maintain simplicity.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Trong Lập trình cực đoan (Extreme Programming – XP), phát biểu nào sau đây là SAI khi mô tả về các thực hành cốt lõi của XP?",
      "options": [
        "Phát hành nhỏ và thường xuyên (small releases), xây dựng phiên bản mới nhiều lần mỗi ngày, mọi bài kiểm thử phải vượt qua mới chấp nhận bản build",
        "Tái cấu trúc mã liên tục (Refactoring) để giữ mã đơn giản, dễ hiểu và dễ thay đổi thay vì cố thiết kế trước cho mọi thay đổi tương lai",
        "Lập trình cặp (Pair programming), sở hữu mã tập thể (Collective ownership) và nhịp độ làm việc bền vững (Sustainable pace – tránh làm thêm giờ kéo dài)",
        "Cấm khách hàng tiếp xúc với nhóm phát triển trong suốt thời gian lập trình"
      ],
      "key": [
        3
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 13-17)",
      "why": "XP đề cao thực hành 'On-site customer' (khách hàng làm việc trực tiếp cùng nhóm phát triển), hoàn toàn trái ngược với việc cấm khách hàng tiếp xúc. Ba phương án còn lại mô tả đúng các thực hành cốt lõi của XP (Slide 13-17).",
      "bloom": 2,
      "lo": "L.O.2.2"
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
      "why": "Slide 22-23 giải thích XP cho rằng không thể dự đoán chắc chắn thay đổi nên chọn refactoring liên tục; tuy nhiên cũng lưu ý rằng thay đổi đòi hỏi tái cấu trúc kiến trúc (architecture refactoring) vẫn rất tốn kém.",
      "bloom": 2,
      "lo": "L.O.4.1"
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Phát biểu nào sau đây KHÔNG phải là khó khăn thực tế khi áp dụng Phát triển hướng kiểm thử (Test-first development / TDD)?",
      "options": [
        "Không thể chạy lại các bài kiểm thử cũ một cách tự động bằng framework như JUnit",
        "Lập trình viên thường thích viết mã hơn viết kiểm thử nên dễ làm tắt, bỏ sót các trường hợp ngoại lệ",
        "Một số loại kiểm thử rất khó viết tăng dần, ví dụ logic hiển thị và luồng màn hình trong giao diện người dùng (UI) phức tạp",
        "Khó đánh giá mức độ đầy đủ (completeness) của bộ kiểm thử dù số lượng ca kiểm thử có vẻ nhiều"
      ],
      "key": [
        0
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 26-30)",
      "why": "TDD tận dụng mạnh mẽ tự động hóa kiểm thử (như JUnit) để chạy lại toàn bộ các bài kiểm thử cũ một cách tự động. Ba phương án còn lại đúng là 3 khó khăn của test-first development được nêu ở Slide 30.",
      "bloom": 2,
      "lo": "L.O.3.1"
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Phát biểu nào sau đây KHÔNG phải là lợi ích thực tế của Lập trình cặp (Pair programming) trong nhóm Agile?",
      "options": [
        "Đóng vai trò như một quy trình duyệt mã không chính thức (informal review) vì mỗi dòng mã đều có hơn 1 người xem xét",
        "Khuyến khích tái cấu trúc mã (refactoring) vì cả nhóm cùng hưởng lợi từ mã nguồn sạch hơn",
        "Thúc đẩy quyền sở hữu mã tập thể và lan tỏa tri thức trong nhóm, giảm rủi ro cho dự án khi có thành viên rời đi",
        "Luôn cắt giảm một nửa số giờ công lập trình cho mọi loại bài toán mà không cần giao tiếp"
      ],
      "key": [
        3
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 31-32)",
      "why": "Pair programming đòi hỏi hai người giao tiếp chặt chẽ và không cắt giảm một nửa số giờ công cho mọi bài toán. Slide 31-32 nêu rõ lợi ích thực tế của nó là informal review, khuyến khích refactoring, sở hữu mã tập thể và lan tỏa tri thức.",
      "bloom": 2,
      "lo": "L.O.4.1"
    },
    {
      "section": "6.3 Quản trị dự án Agile & Scrum",
      "q": "Theo Scrum Guide 2020, công việc để đạt Product Goal được tổ chức theo thời gian như thế nào?",
      "options": [
        "Giai đoạn lập kế hoạch và thiết kế kiến trúc, rồi chuỗi Sprint, rồi giai đoạn đóng dự án",
        "Các Sprint xen kẽ với một tuần nghỉ để ổn định sản phẩm và chuẩn bị yêu cầu mới",
        "Toàn bộ diễn ra trong các Sprint nối tiếp nhau; Sprint mới bắt đầu ngay khi Sprint trước kết thúc",
        "Một Sprint đặc tả, một Sprint lập trình và một Sprint kiểm thử theo đúng thứ tự"
      ],
      "key": [
        2
      ],
      "source": "2020-Scrum-Guide-US.pdf (The Sprint)",
      "why": "Scrum Guide 2020: mọi công việc cần để đạt Product Goal, gồm Sprint Planning, Daily Scrum, Sprint Review và Sprint Retrospective, đều diễn ra trong Sprint. Không có giai đoạn riêng trước hay sau chuỗi Sprint. Tránh nhầm: \"lập kế hoạch sơ bộ → Sprint → đóng dự án\" là cách mô tả của slide Ch3, không có trong Scrum Guide.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.3 Quản trị dự án Agile & Scrum",
      "q": "Trong Scrum, vai trò của Chủ sản phẩm (Product Owner) là gì?",
      "options": [
        "Tối đa hóa giá trị của sản phẩm; quản lý Product Backlog, trong đó có việc sắp thứ tự các mục",
        "Đóng vai trò là quản lý dự án truyền thống, kiểm soát giờ làm việc của từng cá nhân",
        "Trực tiếp lập trình các tác vụ kỹ thuật và phân công chi tiết cho từng Developer",
        "Chủ trì Daily Scrum và gỡ bỏ trở ngại về quy trình cho các Developer"
      ],
      "key": [
        0
      ],
      "source": "2020-Scrum-Guide-US.pdf (Product Owner)",
      "why": "Scrum Guide 2020: Product Owner chịu trách nhiệm tối đa hóa giá trị sản phẩm và quản lý Product Backlog hiệu quả: xây dựng và truyền đạt Product Goal, tạo và làm rõ các mục, sắp thứ tự, giữ backlog minh bạch. Product Owner là một người, không phải một nhóm hay ủy ban.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.3 Quản trị dự án Agile & Scrum",
      "q": "Trong Scrum, trách nhiệm của Scrum Master là gì?",
      "options": [
        "Quyết định thứ tự ưu tiên của các mục trong Product Backlog theo giá trị kinh doanh",
        "Phân công công việc hằng ngày và theo dõi tiến độ của từng Developer trong nhóm",
        "Làm đầu mối duy nhất, để mọi trao đổi giữa nhóm và bên ngoài đều đi qua mình",
        "Thiết lập Scrum đúng theo Scrum Guide và chịu trách nhiệm về hiệu quả của Scrum Team"
      ],
      "key": [
        3
      ],
      "source": "2020-Scrum-Guide-US.pdf (Scrum Master)",
      "why": "Scrum Guide 2020: Scrum Master huấn luyện nhóm tự quản, thúc đẩy việc gỡ trở ngại, bảo đảm các sự kiện diễn ra đúng thời lượng, phục vụ cả Product Owner và tổ chức. Tránh nhầm: Scrum Master gỡ rào cản giữa các bên liên quan và Scrum Team, không cách ly nhóm; Daily Scrum là của Developers, Scrum Master không điều khiển hay thu báo cáo.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.3 Quản trị dự án Agile & Scrum",
      "q": "Theo Scrum Guide 2020, phát biểu nào đúng về Increment?",
      "options": [
        "Phải dùng được và đạt Definition of Done; một Sprint có thể tạo ra nhiều Increment",
        "Mỗi Sprint tạo ra đúng một Increment, chỉ hình thành khi Sprint Review kết thúc",
        "Là phần mã đã viết xong trong Sprint, kể cả khi chưa được kiểm thử và tích hợp",
        "Là bản mẫu để trình bày, không cần hoạt động cùng với các Increment trước đó"
      ],
      "key": [
        0
      ],
      "source": "2020-Scrum-Guide-US.pdf (Increment)",
      "why": "Increment là bước cụ thể tiến tới Product Goal, cộng dồn với mọi Increment trước và được kiểm chứng kỹ. Mục nào đạt Definition of Done thì Increment ra đời ngay lúc đó và có thể giao trước khi Sprint kết thúc. Tránh nhầm: slide Ch3 gọi là \"potentially shippable product increment\"; Scrum Guide 2020 dùng \"usable Increment\". Velocity cũng không phải thuật ngữ của Scrum Guide.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.3 Quản trị dự án Agile & Scrum",
      "q": "Theo Scrum Guide 2020, phát biểu nào sau đây về Sprint là SAI?",
      "options": [
        "Sprint có độ dài cố định, từ một tháng trở xuống",
        "Developers chọn các mục từ Product Backlog thông qua thảo luận với Product Owner",
        "Không thực hiện thay đổi nào gây nguy hại cho Sprint Goal",
        "Khi công việc chưa xong, nhóm có thể kéo dài Sprint thêm vài ngày để hoàn thành các mục đã chọn"
      ],
      "key": [
        3
      ],
      "source": "2020-Scrum-Guide-US.pdf (The Sprint; Sprint Planning)",
      "why": "Sprint có độ dài cố định nên không được kéo dài. Mục chưa đạt Definition of Done quay lại Product Backlog. Tránh nhầm: Scrum Guide giới hạn \"một tháng trở xuống\", không quy định 2–4 tuần như slide Ch3; người chọn mục là Developers, không phải khách hàng.",
      "bloom": 2,
      "lo": "L.O.2.2"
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
      "why": "Slide 46 định nghĩa rõ trong ngữ cảnh Agile: Scaling up = áp dụng cho hệ thống lớn (nhiều nhóm), Scaling out = triển khai rộng khắp một tổ chức lớn có sẵn văn hóa/quy trình lâu năm.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Phát biểu nào sau đây KHÔNG phải là vấn đề thực tiễn khiến việc áp dụng Agile gặp khó khăn trong các tổ chức lớn và hệ thống tồn tại lâu dài?",
      "options": [
        "Thiếu tài liệu sản phẩm và khó duy trì liên tục đội ngũ phát triển gốc gây khó khăn cho công tác bảo trì hệ thống vòng đời dài",
        "Hệ thống lớn thường là 'brownfield systems' (tích hợp nhiều hệ thống cũ), chịu ràng buộc quy định bên ngoài, có nhiều bên liên quan và nhóm phân tán nhiều múi giờ",
        "Vì Agile không thể áp dụng cho bất kỳ ứng dụng web hay di động nào",
        "Tính không chính thức của Agile mâu thuẫn với hợp đồng pháp lý truyền thống vốn yêu cầu đặc tả cố định đầu ra (thay vì trả tiền theo thời gian phát triển)"
      ],
      "key": [
        2
      ],
      "source": "Ch3. Agile SW Dev.pptx (Slide 47-50, 58-59)",
      "why": "Agile rất phù hợp và được áp dụng rộng rãi cho các ứng dụng web và di động. Ba phương án còn lại đều là các thách thức thực tiễn đối với tổ chức lớn/hệ thống vòng đời dài được phân tích ở Slide 47-50 và 58-59.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Theo Scrum Guide 2020, nhiều Scrum Team cùng làm một sản phẩm thì áp dụng Definition of Done thế nào?",
      "options": [
        "Mỗi nhóm tự đặt Definition of Done riêng và không cần cho nhóm khác biết",
        "Chỉ nhóm phát hành sản phẩm mới cần có và tuân theo Definition of Done",
        "Các nhóm cùng thống nhất và tuân theo một Definition of Done chung",
        "Scrum Master của nhóm lớn nhất quyết định Definition of Done cho các nhóm khác"
      ],
      "key": [
        2
      ],
      "source": "2020-Scrum-Guide-US.pdf (Commitment: Definition of Done)",
      "why": "Các Increment phải hoạt động được cùng nhau nên các nhóm phải cùng định nghĩa và tuân theo một Definition of Done. Nếu tổ chức đã có chuẩn chung thì mọi nhóm phải theo chuẩn đó như mức tối thiểu. Các nhóm cũng dùng chung Product Goal, Product Backlog và Product Owner.",
      "bloom": 1,
      "lo": "L.O.4.2"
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
      "why": "Theo ghi chú buổi 6–7 (Axon Active), việc kết hợp Scrum/SDLC với AI-Assisted workflow và AI-Ready User Story nhằm cung cấp đặc tả/ngữ cảnh rõ ràng để con người và các khung AI Agent hỗ trợ hiệu quả xuyên suốt vòng đời phần mềm, vẫn giữ sự kiểm soát và thẩm định của nhóm.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Bài tập nâng cao · Tính toán Velocity & Lập kế hoạch năng lực Sprint",
      "q": "Một nhóm Scrum gồm 5 lập trình viên ghi nhận vận tốc (Velocity) hoàn thành qua 4 Sprint gần nhất lần lượt là: 30, 34, 32 và 24 Story Points (SP). Ở Sprint 5 sắp tới, có 1 thành viên nghỉ phép trọn vẹn cả Sprint (năng lực nhóm giảm tỷ lệ thuận 20%). Hiện tại Product Backlog còn lại 144 SP cần hoàn thành (từ Sprint 6 trở đi cả 5 thành viên làm việc bình thường). Mức dự báo (forecast) hợp lý cho Sprint 5 và tổng số Sprint dự kiến để hoàn thành toàn bộ 144 SP (tính từ Sprint 5) là bao nhiêu?",
      "options": [
        "Sprint 5 dự báo 27 SP; dự kiến cần tổng cộng 6 Sprint.",
        "Sprint 5 dự báo 30 SP; dự kiến cần tổng cộng 4 Sprint.",
        "Sprint 5 dự báo khoảng 24 SP; dự kiến cần tổng cộng 5 Sprint (Sprint 5 đến Sprint 9).",
        "Sprint 5 dự báo 24 SP; dự kiến cần tổng cộng 6 Sprint."
      ],
      "key": [
        2
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 6",
      "why": "Vận tốc trung bình 4 Sprint gần nhất = (30 + 34 + 32 + 24) / 4 = 120 / 4 = 30 SP/Sprint. Ở Sprint 5, 1/5 thành viên vắng mặt (năng lực còn 80%), nên công suất dự kiến Sprint 5 = 30 × 0,8 = 24 SP. Sau Sprint 5, khối lượng còn lại = 144 − 24 = 120 SP. Từ Sprint 6 trở đi nhóm đạt tốc độ trung bình 30 SP/Sprint, cần thêm 120 / 30 = 4 Sprint nữa. Tổng cộng cần 1 + 4 = 5 Sprint (từ Sprint 5 đến hết Sprint 9). Lưu ý thuật ngữ: theo Scrum Guide 2020, khối lượng công việc trong Sprint là dự báo; điều Developers cam kết là Sprint Goal.",
      "level": "advanced",
      "bloom": 3,
      "lo": "L.O.2.2"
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
      "level": "advanced",
      "bloom": 4,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.3 Bài tập nâng cao · Xử lý thay đổi phạm vi (Scope Creep) giữa Sprint",
      "q": "Vào ngày thứ 4 của Sprint kéo dài 2 tuần, một giám đốc kinh doanh gửi email trực tiếp cho lập trình viên yêu cầu bổ sung ngay một tính năng báo cáo mới (ước lượng 8 SP) trong Sprint hiện tại. Tính năng này không nằm trong Sprint Goal hiện tại. Theo Scrum Guide, cách xử lý đúng chuẩn là gì?",
      "options": [
        "Lập trình viên âm thầm làm thêm giờ để hoàn thành cả tính năng mới lẫn Sprint Backlog cũ nhằm làm hài lòng lãnh đạo.",
        "Điều hướng yêu cầu tới Product Owner để đưa vào Product Backlog và sắp thứ tự; không thêm vào Sprint hiện tại nếu gây nguy hại cho Sprint Goal. Phạm vi trong Sprint chỉ được thương lượng giữa Developers và Product Owner.",
        "Scrum Master lập tức hủy Sprint hiện tại và bắt đầu Sprint mới với tính năng báo cáo.",
        "Nhóm phát triển tổ chức bỏ phiếu; nếu quá bán đồng ý thì tự động tăng thời gian Sprint hiện tại thêm 1 tuần."
      ],
      "key": [
        1
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 6",
      "why": "Theo Scrum Guide: (1) Mọi yêu cầu mới phải đi qua Product Owner (người chịu trách nhiệm duy nhất về Product Backlog); (2) Thời lượng Sprint là cố định (time-boxed), không kéo dài Sprint; (3) Không thực hiện thay đổi làm nguy hại đến Sprint Goal; (4) Chỉ duy nhất Product Owner mới có thẩm quyền hủy Sprint (nếu Sprint Goal trở nên lỗi thời), không phải Scrum Master hay bên liên quan khác.",
      "level": "advanced",
      "bloom": 5,
      "lo": "L.O.4.2"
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
      "level": "advanced",
      "bloom": 4,
      "lo": "L.O.3.2"
    },
    {
      "section": "6.5 Bài tập nâng cao · CI/CD, TDD, Pair Programming & Quản trị AI-Assisted SDLC",
      "q": "Khi mở rộng Agile kết hợp các thực hành kỹ nghệ hiện đại (CI/CD, TDD, Pair Programming) và công cụ lập trình hỗ trợ bởi AI (AI-Assisted SDLC) trong dự án phần mềm yêu cầu độ tin cậy cao, nhận định nào sau đây là SAI?",
      "options": [
        "TDD (Test-Driven Development) và CI/CD giúp rút ngắn vòng phản hồi lỗi, ngăn lỗi hồi quy (regression) và duy trì khả năng phát hành liên tục ở tốc độ cao.",
        "Pair Programming làm giảm một phần sản lượng dòng mã thô ngắn hạn nhưng giúp cải thiện chất lượng thiết kế, giảm tỷ lệ lỗi lọt ra sản phẩm và lan tỏa tri thức hệ thống (giảm rủi ro 'bus factor').",
        "Trong AI-Assisted SDLC cho hệ thống tin cậy cao, mã nguồn do AI sinh ra vẫn phải đi qua đầy đủ cổng kiểm soát tất định (CI, kiểm thử tự động, SAST/SCA, đánh giá bảo mật của con người và tuân thủ DoD) vì AI có thể sinh lỗi tinh vi hoặc lỗ hổng bảo mật.",
        "Khi đã sử dụng trợ lý lập trình AI có độ chính xác cao, nhóm Agile có thể loại bỏ hoàn toàn bước duyệt mã (Code Review) và kiểm thử tự động để tăng gấp đôi Velocity."
      ],
      "key": [
        3
      ],
      "source": "CO3065 · Bài tập nâng cao · Chương 6",
      "why": "Nhận định sai là phương án chọn: loại bỏ duyệt mã (Code Review) và kiểm thử tự động khi dùng AI là cực kỳ nguy hiểm với hệ thống tin cậy vì mã do AI sinh ra mang tính xác suất và có thể chứa lỗi tinh vi hoặc lỗ hổng bảo mật. Ba nhận định còn lại đều đúng.",
      "level": "advanced",
      "bloom": 5,
      "lo": "L.O.3.1"
    },
    {
      "section": "1.1 Khái niệm & Thuộc tính tin cậy",
      "q": "Ba nhóm nguyên nhân gây hỏng hóc hệ thống được nêu trong slide là gì?",
      "options": [
        "Hỏng phần mềm, thiếu ngân sách, lỗi hợp đồng",
        "Hỏng phần cứng, hết hạn giấy phép, thiếu nhân lực",
        "Hỏng phần cứng, hỏng phần mềm, hỏng do vận hành",
        "Hỏng do vận hành, lỗi tài liệu, chậm tiến độ"
      ],
      "key": [
        2
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 5)",
      "why": "Hardware failure do lỗi thiết kế, chế tạo hoặc linh kiện hết tuổi thọ; software failure do lỗi trong đặc tả, thiết kế, hiện thực; operational failure do người vận hành sai sót. Hiện nay lỗi vận hành có lẽ là nguyên nhân đơn lẻ lớn nhất.",
      "bloom": 1,
      "lo": "L.O.1.1"
    },
    {
      "section": "1.1 Khái niệm & Thuộc tính tin cậy",
      "q": "Tấn công từ chối dịch vụ và việc dữ liệu bị kẻ xấu làm hỏng lần lượt ảnh hưởng trước hết đến thuộc tính nào?",
      "options": [
        "Tính bí mật; tính sẵn sàng",
        "Tính sẵn sàng; độ tin cậy",
        "Độ tin cậy; tính sẵn sàng",
        "Tính an toàn; tính bí mật"
      ],
      "key": [
        1
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 11)",
      "why": "Slide 11: tấn công từ chối dịch vụ nhằm làm hệ thống không dùng được, tức mất sẵn sàng. Dữ liệu bị làm hỏng khiến kết quả sai, tức hệ thống không tin cậy (unreliable). Đây là lý do các thuộc tính phụ thuộc lẫn nhau, và bảo mật là nền tảng cho phần còn lại.",
      "bloom": 4,
      "lo": "L.O.1.1"
    },
    {
      "section": "1.1 Khái niệm & Thuộc tính tin cậy",
      "q": "Một công ty làm ứng dụng quản lý kho nội bộ. Tăng độ tin cậy từ \"vừa phải\" lên \"rất cao\" sẽ tốn thêm gấp nhiều lần, trong khi mỗi lần hỏng chỉ gây phiền nhỏ. Quyết định nào hợp lý nhất?",
      "options": [
        "Chấp nhận mức tin cậy vừa phải và chịu chi phí khi hỏng, vì đây là hệ thống nghiệp vụ",
        "Bỏ hết kiểm thử để tiết kiệm, vì hệ thống nội bộ không cần đáng tin cậy",
        "Luôn đầu tư đến mức cao nhất, vì độ tin cậy quan trọng hơn mọi yếu tố chi phí",
        "Đầu tư mức cao nhất, vì chi phí tăng đều theo mức tin cậy nên dễ dự toán"
      ],
      "key": [
        0
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 16)",
      "why": "Slide 16: vì chi phí rất cao, đôi khi chấp nhận hệ thống kém tin cậy hơn và trả chi phí hỏng hóc lại kinh tế hơn; với hệ thống nghiệp vụ, mức vừa phải có thể là đủ. Nhưng còn phải xét uy tín và yếu tố xã hội. Tránh nhầm: chi phí tăng theo hàm mũ, không tăng đều.",
      "bloom": 5,
      "lo": "L.O.1.1"
    },
    {
      "section": "1.2 Hệ thống kỹ thuật – xã hội (STS)",
      "q": "Trong ngăn xếp hệ thống kỹ thuật – xã hội, luật pháp, quy định và văn hóa thuộc tầng nào?",
      "options": [
        "Hệ thống ứng dụng (Application system)",
        "Quy trình nghiệp vụ (Business processes)",
        "Tổ chức (Organization)",
        "Xã hội (Society)"
      ],
      "key": [
        3
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 21)",
      "why": "Slide 21: Society gồm luật, quy định, văn hóa. Organization là hoạt động chiến lược cấp cao. Business processes là các quy trình có người và máy tính tham gia để hỗ trợ nghiệp vụ.",
      "bloom": 1,
      "lo": "L.O.1.2"
    },
    {
      "section": "1.2 Hệ thống kỹ thuật – xã hội (STS)",
      "q": "Nhà nước ban hành quy định mới về hóa đơn điện tử, công ty phải đổi quy trình bán hàng và sửa phần mềm bán hàng. Ví dụ này minh họa điều gì?",
      "options": [
        "Quy trình phát triển có thể lặp lại và kiểm toán được",
        "Hỏng phần cứng lan sang phần mềm và người vận hành",
        "Hai thành phần dự phòng cùng hỏng vì một nguyên nhân chung",
        "Thay đổi ở một tầng của ngăn xếp lan sang các tầng khác"
      ],
      "key": [
        3
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 22)",
      "why": "Slide 22: thay đổi quy định (tầng xã hội) dẫn đến thay đổi quy trình nghiệp vụ và phần mềm ứng dụng. Vì vậy cần nhìn cả hệ thống, không chỉ phần mềm.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "1.2 Hệ thống kỹ thuật – xã hội (STS)",
      "q": "Phát biểu nào sau đây là SAI về quản lý an toàn và chứng nhận?",
      "options": [
        "Việc tuân thủ quy định áp dụng cho toàn hệ thống kỹ thuật – xã hội, không riêng phần mềm",
        "Để được chứng nhận, công ty phải lập hồ sơ an toàn chi tiết",
        "Chỉ cần nộp mã nguồn đã qua kiểm thử là được chứng nhận an toàn",
        "Làm tài liệu để được chứng nhận có thể tốn kém ngang việc phát triển hệ thống"
      ],
      "key": [
        2
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 25)",
      "why": "Cơ quan quản lý cần hồ sơ an toàn chi tiết chứng minh toàn bộ hệ thống kỹ thuật – xã hội tuân thủ quy định, nên chỉ nộp mã nguồn đã kiểm thử là chưa đủ. Ba phát biểu còn lại đều đúng theo Slide 25.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "1.3 Dự phòng và Đa dạng (Redundancy & Diversity)",
      "q": "Trang bán hàng có máy chủ dự phòng cùng cấu hình, tự động chuyển sang khi máy chính hỏng. Hai máy chạy cùng hệ điều hành, cùng phiên bản phần mềm. Hệ thống này có gì?",
      "options": [
        "Có đa dạng, chưa có dự phòng",
        "Có dự phòng, chưa có đa dạng",
        "Không có dự phòng lẫn đa dạng",
        "Có cả dự phòng lẫn đa dạng"
      ],
      "key": [
        1
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 28)",
      "why": "Dự phòng là có nhiều hơn một bản; đa dạng là các bản được làm theo cách khác nhau. Hai máy giống hệt nhau sẽ cùng dính một lỗ hổng hoặc lỗi chung. Muốn đa dạng, có thể dùng hai hệ điều hành khác nhau như ví dụ Windows và Linux ở slide 28.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "1.3 Dự phòng và Đa dạng (Redundancy & Diversity)",
      "q": "Hai nhóm thiết kế tranh luận: nhóm 1 muốn thêm phiên bản phần mềm đa dạng, nhóm 2 muốn thiết kế đơn giản và V&V thật kỹ. Nhận định nào đúng nhất?",
      "options": [
        "Chỉ nhóm 1 đúng, vì thêm đa dạng luôn làm giảm số lỗi của toàn hệ thống",
        "Cả hai đều sai, vì độ tin cậy chỉ phụ thuộc vào chất lượng phần cứng",
        "Cả hai đều có cơ sở: Airbus dùng phần mềm đa dạng, Boeing 777 không dùng đa dạng phần mềm",
        "Chỉ nhóm 2 đúng, vì hệ thống điều khiển bay không bao giờ dùng dự phòng"
      ],
      "key": [
        2
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 30)",
      "why": "Slide 30: thêm dự phòng và đa dạng làm hệ thống phức tạp hơn, có thể sinh lỗi do tương tác ngoài dự kiến; vì vậy một số kỹ sư chọn đơn giản cộng V&V rộng. Hai hãng máy bay chọn hai hướng khác nhau, nên đây là sự đánh đổi chứ không có một đáp án cho mọi trường hợp.",
      "bloom": 5,
      "lo": "L.O.1.2"
    },
    {
      "section": "1.4 Quy trình tin cậy (Dependable Processes)",
      "q": "Khi buổi rà soát thiết kế không diễn ra được, quy trình vẫn có bước kiểm tra khác bắt được lỗi và tiếp tục. Đặc tính nào của quy trình tin cậy được thể hiện?",
      "options": [
        "Vững chắc (Robust)",
        "Kiểm toán được (Auditable)",
        "Tài liệu hóa được (Documentable)",
        "Chuẩn hóa (Standardized)"
      ],
      "key": [
        0
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 34)",
      "why": "Robust: quy trình phục hồi được khi một hoạt động riêng lẻ thất bại. Auditable: người ngoài hiểu và kiểm tra được. Documentable: có mô hình quy trình nêu rõ hoạt động và tài liệu. Standardized: có bộ tiêu chuẩn đầy đủ.",
      "bloom": 3,
      "lo": "L.O.2.1"
    },
    {
      "section": "1.4 Quy trình tin cậy (Dependable Processes)",
      "q": "Hoạt động nào giúp bảo đảm thay đổi yêu cầu được kiểm soát và hiểu rõ tác động?",
      "options": [
        "Đặc tả hình thức (Formal specification)",
        "Quản lý yêu cầu (Requirements management)",
        "Mô hình hóa hệ thống (System modeling)",
        "Rà soát yêu cầu (Requirements reviews)"
      ],
      "key": [
        1
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 35)",
      "why": "Slide 35: requirements management kiểm soát thay đổi yêu cầu và hiểu tác động. Requirements reviews kiểm tra yêu cầu đầy đủ, nhất quán. Đừng nhầm \"rà soát\" (kiểm tra nội dung) với \"quản lý\" (kiểm soát thay đổi).",
      "bloom": 1,
      "lo": "L.O.2.1"
    },
    {
      "section": "1.4 Quy trình tin cậy (Dependable Processes)",
      "q": "Bạn phải thiết kế quy trình cho phần mềm y tế cần chứng nhận, nhưng nhóm muốn làm theo agile. Phương án nào khả thi nhất?",
      "options": [
        "Dùng agile thuần túy, chỉ viết tài liệu khi cơ quan quản lý phát hiện vấn đề sau khi vận hành",
        "Phát triển xong toàn bộ rồi mới phân tích yêu cầu an toàn để viết tài liệu cho khớp với mã",
        "Bỏ mọi thực hành agile vì kiểm thử trước và phát triển lặp bị cấm với phần mềm cần chứng nhận",
        "Lặp và kiểm thử trước, đồng thời phân tích yêu cầu từ đầu, bổ sung tài liệu và ghi lại hoạt động của nhóm"
      ],
      "key": [
        3
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 37, 38)",
      "why": "Slide 38: có thể định nghĩa quy trình agile có phát triển lặp, kiểm thử trước, người dùng tham gia; miễn là nhóm theo đúng quy trình và ghi lại. Nhưng phải thêm tài liệu và kế hoạch, nên \"pure agile\" không thực tế.",
      "bloom": 6,
      "lo": "L.O.2.1"
    },
    {
      "section": "1.5 Phương pháp hình thức (Formal Methods)",
      "q": "Phân biệt hai hướng tiếp cận hình thức: kiểm chứng (verification-based) và tinh chỉnh (refinement-based).",
      "options": [
        "Kiểm chứng: dùng cho phần cứng; tinh chỉnh: chỉ dùng để tối ưu tốc độ của phần mềm",
        "Kiểm chứng: chạy chương trình với dữ liệu thật; tinh chỉnh: sửa giao diện theo ý kiến người dùng",
        "Kiểm chứng: chứng minh hai biểu diễn tương đương; tinh chỉnh: biến đổi dần đặc tả thành hiện thực",
        "Kiểm chứng: biến đổi dần đặc tả thành hiện thực; tinh chỉnh: chứng minh hai biểu diễn tương đương"
      ],
      "key": [
        2
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 41)",
      "why": "Slide 41: verification-based chứng minh đặc tả và chương trình tương đương, cho thấy không có lỗi hiện thực. Refinement-based biến đổi có hệ thống sang mức thấp hơn; nếu phép biến đổi đúng thì các biểu diễn tương đương.",
      "bloom": 2,
      "lo": "L.O.3.1"
    },
    {
      "section": "1.5 Phương pháp hình thức (Formal Methods)",
      "q": "Kỹ sư sinh mô hình tự động từ mã nguồn rồi dùng kiểm tra mô hình và phát hiện hệ thống có thể bị khóa chết (deadlock). Việc này thuộc nhóm lỗi nào mà phương pháp hình thức xử lý được?",
      "options": [
        "Lỗi và thiếu sót trong đặc tả, thiết kế",
        "Lỗi do người vận hành nhập sai dữ liệu",
        "Hỏng hóc do linh kiện phần cứng hết tuổi thọ",
        "Sự không nhất quán giữa đặc tả và chương trình"
      ],
      "key": [
        0
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 43)",
      "why": "Slide 43 chia hai nhóm: (1) lỗi và thiếu sót về đặc tả, thiết kế, gồm cả trạng thái không mong muốn như deadlock tìm được bằng model checking; (2) không nhất quán giữa đặc tả và chương trình, phát hiện bằng chứng minh chương trình hoặc tránh được nhờ tinh chỉnh.",
      "bloom": 4,
      "lo": "L.O.3.1"
    },
    {
      "section": "1.5 Phương pháp hình thức (Formal Methods)",
      "q": "Phương án nào sau đây KHÔNG phải là lợi ích của đặc tả hình thức được nêu trong slide?",
      "options": [
        "Có thể giảm chi phí kiểm thử nếu chương trình được kiểm chứng với đặc tả",
        "Có thể phân tích tự động để tìm chỗ thiếu và mâu thuẫn",
        "Buộc phân tích yêu cầu chi tiết nên phát hiện sớm chỗ thiếu và mâu thuẫn",
        "Giúp khách hàng không chuyên đọc hiểu yêu cầu dễ dàng hơn"
      ],
      "key": [
        3
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 44)",
      "why": "Trái với phương án chọn, Slide 45 nêu rõ chủ bài toán/khách hàng thường không hiểu đặc tả hình thức nên khó đánh giá nó có đúng yêu cầu của mình hay không. Ba phương án còn lại là các lợi ích được nêu ở Slide 44.",
      "bloom": 2,
      "lo": "L.O.3.1"
    },
    {
      "section": "1.1 Khái niệm & Thuộc tính tin cậy",
      "q": "Phát biểu nào sau đây là SAI khi giải thích vì sao độ tin cậy của hệ thống lại quan trọng?",
      "options": [
        "Hệ thống đáng tin cậy luôn rẻ hơn hệ thống thông thường",
        "Hỏng hóc có thể ảnh hưởng đến rất nhiều người",
        "Người dùng có thể từ chối hệ thống không đáng tin",
        "Mất thông tin có thể gây chi phí phục hồi rất cao"
      ],
      "key": [
        0
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 4)",
      "why": "Ngược lại với phương án chọn, hệ thống càng đáng tin cậy thì chi phí phát triển và kiểm thử càng cao (Slide 14). Ba phương án còn lại đều là lý do giải thích tầm quan trọng của độ tin cậy theo Slide 4.",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "1.1 Khái niệm & Thuộc tính tin cậy",
      "q": "Nhóm thiết lập tường lửa, cổng mạng và quyền truy cập đúng với môi trường của khách hàng trước khi chạy thật. Đây là cách đạt độ tin cậy nào?",
      "options": [
        "Thiết kế quy trình V&V để tìm lỗi còn sót lại",
        "Cấu hình hệ thống đúng cho môi trường vận hành",
        "Tránh đưa lỗi vào khi phát triển hệ thống",
        "Thêm cơ chế phục hồi sau khi hệ thống hỏng"
      ],
      "key": [
        1
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 12, 13)",
      "why": "Slide 12–13 liệt kê: tránh lỗi khi phát triển, V&V hiệu quả, dung thứ lỗi, chống tấn công, cấu hình đúng, nhận biết và kháng cự tấn công, cơ chế phục hồi. Cấu hình sai có thể làm hỏng cả một phần mềm được viết tốt.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "1.2 Hệ thống kỹ thuật – xã hội (STS)",
      "q": "Phần mềm trạm thời tiết chạy đúng nhưng người dự báo không hiểu dữ liệu nên dự báo sai. Ví dụ này cho thấy điều gì?",
      "options": [
        "Phần mềm chỉ là một phần của hệ thống lớn hơn gồm cả con người và quy trình",
        "Phần mềm đúng đặc tả thì cả hệ thống dự báo chắc chắn cho kết quả đúng",
        "Kỹ nghệ phần mềm là hoạt động độc lập, không liên quan đến kỹ nghệ hệ thống",
        "Người dự báo không phải là một phần của hệ thống kỹ thuật – xã hội"
      ],
      "key": [
        0
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 18)",
      "why": "Slide 18: hệ thống thời tiết hoang dã là một phần của hệ thống ghi nhận và dự báo, gồm phần cứng, phần mềm, quy trình dự báo, người dùng và tổ chức phụ thuộc vào dự báo.",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "1.2 Hệ thống kỹ thuật – xã hội (STS)",
      "q": "Vì sao chính phủ quản lý các công ty tư nhân làm hệ thống quan trọng?",
      "options": [
        "Để giúp họ tăng lợi nhuận bằng cách giảm bớt chi phí kiểm thử và làm tài liệu",
        "Để buộc mọi công ty phải dùng chung một ngôn ngữ lập trình do nhà nước chọn",
        "Để nhà nước trở thành chủ sở hữu của mọi phần mềm do công ty phát triển",
        "Để buộc họ theo tiêu chuẩn, bảo đảm sản phẩm an toàn và bảo mật cho người dân"
      ],
      "key": [
        3
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 23)",
      "why": "Slide 23: công ty tư nhân cung cấp sản phẩm để có lợi nhuận; nhà nước giới hạn sự tự do đó để sản phẩm phải theo tiêu chuẩn an toàn và bảo mật.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "1.4 Quy trình tin cậy (Dependable Processes)",
      "q": "Vì sao nên dùng cả thanh tra mã, phân tích tĩnh và kiểm thử thay vì chỉ kiểm thử?",
      "options": [
        "Kiểm thử không tìm được lỗi nào nếu chưa có thanh tra mã và phân tích tĩnh",
        "Quy định buộc mọi phần mềm phải dùng đúng ba hoạt động này theo thứ tự",
        "Các hoạt động khác loại bổ sung và kiểm tra chéo lẫn nhau nên ít bỏ sót lỗi",
        "Mỗi hoạt động tìm ra đúng cùng một tập lỗi nên kết quả chắc chắn hơn"
      ],
      "key": [
        2
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 29, 36)",
      "why": "Slide 29: V&V không nên phụ thuộc một cách duy nhất. Slide 36: thanh tra do nhiều người khác nhau kiểm tra, phân tích tĩnh là kiểm tra tự động trên mã nguồn, kiểm thử phải được quản lý để bao phủ yêu cầu.",
      "bloom": 4,
      "lo": "L.O.2.1"
    },
    {
      "section": "1.5 Phương pháp hình thức (Formal Methods)",
      "q": "Hoạt động nào sau đây KHÔNG thuộc phương pháp hình thức (Formal Methods)?",
      "options": [
        "Đặc tả hình thức",
        "Phát triển bằng biến đổi (transformational development)",
        "Kiểm thử chấp nhận với người dùng",
        "Kiểm chứng chương trình"
      ],
      "key": [
        2
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 40)",
      "why": "Slide 40 nêu các hoạt động thuộc phương pháp hình thức gồm: đặc tả hình thức, phân tích và chứng minh đặc tả, phát triển bằng biến đổi và kiểm chứng chương trình (đều dựa trên biểu diễn và phân tích toán học). Kiểm thử chấp nhận với người dùng không phải hoạt động của phương pháp hình thức.",
      "bloom": 1,
      "lo": "L.O.3.1"
    },
    {
      "section": "1.5 Phương pháp hình thức (Formal Methods)",
      "q": "Dự án nào đáng đầu tư phương pháp hình thức nhất?",
      "options": [
        "Bản mẫu dùng một lần, vì cần thay đổi rất nhanh",
        "Trò chơi di động, vì giao diện cần đẹp và mượt mà",
        "Hệ thống tín hiệu đường sắt, vì chi phí khi hỏng rất cao",
        "Trang giới thiệu quán cà phê, vì yêu cầu rất đơn giản"
      ],
      "key": [
        2
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 42)",
      "why": "Slide 42: lợi ích chính là giảm số lỗi, nên lĩnh vực phù hợp là hệ thống tin cậy, nơi phải tránh chi phí hỏng hóc cao và do đó dễ đạt hiệu quả chi phí.",
      "bloom": 5,
      "lo": "L.O.3.1"
    },
    {
      "section": "2.1 Lỗi, Sai sót và Hỏng hóc (Faults, Errors, Failures)",
      "q": "Lập trình viên quên xử lý năm nhuận trong hàm tính hạn trả sách. Ngày 29/2, biến \"hạn trả\" nhận giá trị không hợp lệ và trang mượn sách không phục vụ được. Đâu là \"system fault\"?",
      "options": [
        "Biến \"hạn trả\" mang giá trị không hợp lệ",
        "Việc lập trình viên nghĩ sai về năm nhuận",
        "Trang mượn sách không phục vụ được người dùng",
        "Đoạn mã thiếu phần xử lý năm nhuận"
      ],
      "key": [
        3
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 4)",
      "why": "Chuỗi: human error (nghĩ sai) → system fault (đoạn mã sai) → system error (trạng thái sai: biến có giá trị không hợp lệ) → system failure (dịch vụ không được cung cấp). Mẹo: fault nằm trong mã, error nằm trong trạng thái khi chạy, failure là điều người dùng thấy.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "2.1 Lỗi, Sai sót và Hỏng hóc (Faults, Errors, Failures)",
      "q": "Nhóm áp dụng: (1) ngôn ngữ có kiểm tra kiểu chặt, (2) thanh tra mã, (3) hai kênh tính toán so sánh kết quả khi chạy. Xếp theo thứ tự các chiến lược tương ứng.",
      "options": [
        "Phát hiện và loại bỏ lỗi, dung thứ lỗi, tránh lỗi",
        "Tránh lỗi, phát hiện và loại bỏ lỗi, dung thứ lỗi",
        "Dung thứ lỗi, tránh lỗi, phát hiện và loại bỏ lỗi",
        "Tránh lỗi, dung thứ lỗi, phát hiện và loại bỏ lỗi"
      ],
      "key": [
        1
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 7)",
      "why": "Tránh lỗi: kỹ thuật ngăn sai sót đưa lỗi vào hệ thống. Phát hiện và loại bỏ: V&V trước khi đưa vào dùng. Dung thứ: kỹ thuật lúc chạy để lỗi không dẫn đến hỏng hóc.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "2.1 Lỗi, Sai sót và Hỏng hóc (Faults, Errors, Failures)",
      "q": "Hình \"The increasing costs of residual fault removal\" cho thấy điều gì?",
      "options": [
        "Càng còn ít lỗi thì chi phí để tìm và sửa thêm một lỗi càng cao",
        "Càng còn ít lỗi thì chi phí để tìm và sửa thêm một lỗi càng thấp",
        "Chi phí tìm và sửa mỗi lỗi chỉ phụ thuộc vào số lập trình viên",
        "Chi phí tìm và sửa mỗi lỗi không đổi trong suốt dự án"
      ],
      "key": [
        0
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 8)",
      "why": "Đường cong đi lên khi số lỗi còn lại chuyển từ \"nhiều\" sang \"rất ít\": lỗi dễ đã tìm hết, còn lại các lỗi khó gặp. Vì vậy có lúc nên dừng loại bỏ lỗi và chấp nhận chi phí của một số hỏng hóc.",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Vì sao trong thực tế độ tin cậy cảm nhận lại quan trọng hơn độ tin cậy định nghĩa theo đặc tả?",
      "options": [
        "Đặc tả luôn đúng nhưng người dùng cố tình dùng sai hệ thống",
        "Người dùng luôn đánh giá hệ thống tốt hơn so với số liệu đo được",
        "Đặc tả có thể thiếu hoặc sai, và người dùng không đọc đặc tả",
        "Độ tin cậy theo đặc tả không bao giờ tính được bằng con số"
      ],
      "key": [
        2
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 11)",
      "why": "Slide 11: về hình thức, failure là sai lệch so với đặc tả. Nhưng hệ thống đúng đặc tả vẫn có thể \"hỏng\" trong mắt người dùng nếu đặc tả sai hoặc thiếu.",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Theo hình \"Software usage patterns\", người dùng 2 có vùng đầu vào giao với vùng đầu vào gây lỗi, người dùng 1 và 3 thì không. Kết luận nào đúng?",
      "options": [
        "Hệ thống có lỗi nên cả ba người dùng đều gặp hỏng hóc với tần suất như nhau",
        "Sửa lỗi ở vùng của người dùng 2 sẽ làm người dùng 1 thấy tin cậy hơn nhiều",
        "Người dùng 2 đang dùng sai hệ thống nên các hỏng hóc đó không được tính",
        "Cùng một hệ thống nhưng người dùng 2 thấy kém tin cậy, người dùng 1 và 3 thấy tin cậy"
      ],
      "key": [
        3
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 13, 15)",
      "why": "Chương trình là ánh xạ từ đầu vào sang đầu ra; chỉ những đầu vào thuộc tập gây lỗi mới cho kết quả sai. Độ tin cậy cảm nhận phụ thuộc vào việc người dùng có hay chọn những đầu vào đó không.",
      "bloom": 4,
      "lo": "L.O.1.1"
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Bơm insulin chấp nhận POFOD = 0,002 cho lỗi tạm thời. Trung bình bao nhiêu yêu cầu thì có một lần hỏng?",
      "options": [
        "200",
        "500",
        "1000",
        "5000"
      ],
      "key": [
        1
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 20, 30)",
      "why": "1 / 0,002 = 500 yêu cầu. Nhớ: POFOD là xác suất hỏng cho mỗi lần yêu cầu, không phải theo thời gian. Lỗi vĩnh viễn (phải cài lại phần mềm) đòi POFOD dưới 0,00002, tức dưới 1 lần trong 50.000 yêu cầu.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Hệ thống xử lý thẻ có ROCOF = 0,004 lần hỏng/giờ. MTTF bằng bao nhiêu?",
      "options": [
        "250 giờ",
        "25 giờ",
        "4 giờ",
        "400 giờ"
      ],
      "key": [
        0
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 21)",
      "why": "MTTF = 1 / ROCOF = 1 / 0,004 = 250 giờ. MTTF hữu ích với giao dịch dài: nó phải lớn hơn độ dài giao dịch dự kiến, nếu không người dùng dễ mất công việc giữa chừng.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Tổng đài điện thoại phải chạy liên tục, và thời gian khởi động lại sau sự cố ảnh hưởng lớn đến khách hàng. Độ đo nào nên được ưu tiên trong đặc tả?",
      "options": [
        "MTTF, vì mỗi cuộc gọi là một giao dịch kéo dài nhiều ngày",
        "AVAIL, vì tính cả thời gian sửa chữa và khởi động lại",
        "POFOD, vì yêu cầu gọi đến rất hiếm và không đều",
        "ROCOF, vì độ đo này tính cả thời gian sửa chữa hệ thống"
      ],
      "key": [
        1
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 20, 21, 22)",
      "why": "Slide 22: availability phù hợp cho hệ thống chạy liên tục như tổng đài, tín hiệu đường sắt. ROCOF và MTTF chỉ nói về tần suất hỏng, không cho biết mất bao lâu để hoạt động lại.",
      "bloom": 5,
      "lo": "L.O.1.1"
    },
    {
      "section": "2.3 Yêu cầu độ tin cậy & Kiến trúc chịu lỗi",
      "q": "Khi đặc tả yêu cầu độ tin cậy, cách làm nào sau đây KHÔNG được khuyến nghị?",
      "options": [
        "Cân nhắc xem có thật sự cần độ tin cậy cao hay có cơ chế khác thay thế",
        "Đặt mức khác nhau cho từng loại hỏng hóc, hỏng hóc tốn kém thì xác suất phải thấp hơn",
        "Đặt mức khác nhau cho từng loại dịch vụ, dịch vụ quan trọng cần mức cao nhất",
        "Đặt một mức cao nhất chung cho mọi dịch vụ để đặc tả đơn giản"
      ],
      "key": [
        3
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 26)",
      "why": "Slide 26 khuyến nghị cân nhắc cơ chế thay thế và đặt mức độ tin cậy khác nhau cho từng loại hỏng hóc, từng loại dịch vụ. Đặt một mức cao nhất chung cho mọi dịch vụ làm chi phí tăng rất mạnh mà không mang lại lợi ích tương xứng.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "2.3 Yêu cầu độ tin cậy & Kiến trúc chịu lỗi",
      "q": "CSDL của mạng ATM cần sẵn sàng 0,9999 trong khung 7 giờ đến 23 giờ hằng ngày. Thời gian ngừng tối đa trong khung giờ đó mỗi tuần khoảng bao nhiêu?",
      "options": [
        "Khoảng 10 phút",
        "Khoảng 6,7 phút",
        "Khoảng 0,67 phút",
        "Khoảng 67 phút"
      ],
      "key": [
        2
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 28)",
      "why": "Khung giờ: 16 giờ × 7 ngày = 112 giờ = 6.720 phút. Phần không sẵn sàng: 1 − 0,9999 = 0,0001. 6.720 × 0,0001 = 0,672 phút, đúng với slide: dưới 1 phút mỗi tuần.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "2.3 Yêu cầu độ tin cậy & Kiến trúc chịu lỗi",
      "q": "Yêu cầu \"Hệ thống phải được hiện thực bằng tập con an toàn của Ada và kiểm tra bằng phân tích tĩnh\" thuộc loại yêu cầu độ tin cậy chức năng nào?",
      "options": [
        "Yêu cầu về quy trình",
        "Yêu cầu về dự phòng",
        "Yêu cầu về kiểm tra",
        "Yêu cầu về phục hồi"
      ],
      "key": [
        0
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 31, 32)",
      "why": "Đây là RR4 ở slide 32. Nó quy định cách phát triển, nên là process requirement. Đừng bị từ \"kiểm tra\" đánh lừa: checking requirement là hệ thống tự kiểm tra dữ liệu đầu vào khi chạy, như RR1.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "2.3 Yêu cầu độ tin cậy & Kiến trúc chịu lỗi",
      "q": "Hệ thống bảo vệ (protection system) hoạt động thế nào khi phát hiện vấn đề?",
      "options": [
        "Bỏ phiếu giữa ba phiên bản rồi lấy kết quả của đa số",
        "Ghi nhật ký rồi chờ người quản lý duyệt trước khi hành động",
        "Sửa mã của hệ thống điều khiển rồi khởi động lại hệ thống đó",
        "Ra lệnh hành động khẩn cấp để dừng hệ thống và tránh thảm họa"
      ],
      "key": [
        3
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 36, 37)",
      "why": "Slide 36: hệ thống bảo vệ giám sát độc lập thiết bị và môi trường, ví dụ dừng tàu khi vượt đèn đỏ, tắt lò phản ứng khi quá nhiệt. Bỏ phiếu theo đa số là N-version programming.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "2.3 Yêu cầu độ tin cậy & Kiến trúc chịu lỗi",
      "q": "Trong kiến trúc tự giám sát hai kênh, hai kênh cho kết quả khác nhau. Hệ thống biết được điều gì?",
      "options": [
        "Không biết gì, vì sai khác giữa hai kênh là bình thường",
        "Biết chính xác kênh nào sai và tiếp tục với kênh còn lại",
        "Biết có hỏng hóc nhưng không biết kênh nào sai, nên báo ngoại lệ",
        "Biết cả hai kênh cùng sai nên tính trung bình hai kết quả"
      ],
      "key": [
        2
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 39, 41)",
      "why": "Slide 39: kết quả khác nhau thì giả định có hỏng hóc và phát sinh ngoại lệ. Với hai kênh thì không có đa số để bỏ phiếu. Muốn sẵn sàng cao, phải chạy nhiều hệ tự giám sát song song như Airbus (slide 41, 42).",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "2.3 Yêu cầu độ tin cậy & Kiến trúc chịu lỗi",
      "q": "Hệ thống điều khiển bay Airbus trong slide dùng bao nhiêu máy tính điều khiển?",
      "options": [
        "Năm máy: ba máy chính và hai máy phụ",
        "Bốn máy: hai máy chính và hai máy phụ",
        "Bảy máy: bốn máy chính và ba máy phụ",
        "Ba máy: hai máy chính và một máy phụ"
      ],
      "key": [
        0
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 42, 43)",
      "why": "Hình ở slide 42 có ba primary và hai secondary flight control system, mỗi máy là một hệ tự giám sát hai kênh. Các máy dùng phần cứng và phần mềm đa dạng để tránh lỗi chung.",
      "bloom": 1,
      "lo": "L.O.1.2"
    },
    {
      "section": "2.3 Yêu cầu độ tin cậy & Kiến trúc chịu lỗi",
      "q": "Kỹ thuật dự phòng ba mô-đun (TMR) dựa trên giả định nào?",
      "options": [
        "Ba thành phần nhận ba đầu vào khác nhau nên không thể cùng sai",
        "Mỗi thành phần luôn hỏng đúng sau một khoảng thời gian đã biết trước",
        "Lỗi phần lớn do thiết kế sai, nên ba bản giống nhau sẽ cho kết quả khác nhau",
        "Lỗi phần lớn do linh kiện hỏng, và khó có chuyện nhiều linh kiện cùng hỏng một lúc"
      ],
      "key": [
        3
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 45)",
      "why": "Slide 45: ba thành phần giống hệt nhau, nhận cùng đầu vào, đầu ra được so sánh; đầu ra khác hai cái kia bị bỏ qua. Giả định này không đúng với lỗi thiết kế, vì ba bản giống nhau sẽ cùng sai. Do đó phần mềm cần các phiên bản đa dạng.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "2.3 Yêu cầu độ tin cậy & Kiến trúc chịu lỗi",
      "q": "Ba nhóm viết ba phiên bản từ cùng một bản đặc tả có công thức sai. Bộ bỏ phiếu sẽ cho kết quả gì?",
      "options": [
        "Kết quả đúng, vì ba nhóm làm độc lập nên không thể cùng sai",
        "Kết quả sai, vì lỗi trong đặc tả có mặt trong cả ba phiên bản",
        "Kết quả đúng, vì bộ bỏ phiếu tự phát hiện công thức sai",
        "Báo ngoại lệ, vì ba phiên bản chắc chắn cho ba kết quả khác nhau"
      ],
      "key": [
        1
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 50, 51)",
      "why": "Slide 51: các cách dự phòng phần mềm đều dễ bị lỗi đặc tả. Cách giảm bớt: dùng nhiều cách biểu diễn đặc tả, hoặc viết các đặc tả riêng từ cùng một yêu cầu người dùng.",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "2.3 Yêu cầu độ tin cậy & Kiến trúc chịu lỗi",
      "q": "Trưởng dự án phần mềm quản lý thư viện đề nghị viết ba phiên bản độc lập để \"tăng độ tin cậy 100 lần\". Đánh giá nào đúng nhất?",
      "options": [
        "Không đáng làm: nhiều phiên bản làm độ tin cậy giảm trong mọi trường hợp",
        "Đáng làm: ba phiên bản có chi phí phát triển bằng đúng một phiên bản",
        "Đáng làm: nhiều phiên bản luôn đem lại mức cải thiện 100 lần như lý thuyết",
        "Không đáng làm: thực tế thường chỉ cải thiện khoảng 5–9 lần và chi phí phát triển tăng nhiều"
      ],
      "key": [
        3
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 52)",
      "why": "Slide 52: mức cải thiện quan sát được là 5 đến 9 lần, câu hỏi là có đáng với chi phí tăng thêm không. Với phần mềm thư viện, hậu quả hỏng hóc nhỏ nên khó bù được chi phí.",
      "bloom": 5,
      "lo": "L.O.1.2"
    },
    {
      "section": "2.4 Lập trình vì độ tin cậy (Dependable Programming)",
      "q": "Trường \"tiền điện tháng này\" của một hộ gia đình nhận giá trị 900 triệu đồng: đúng kiểu số, không quá dài, nhưng bất thường. Loại kiểm tra nào phát hiện được?",
      "options": [
        "Kiểm tra kích thước (Size check)",
        "Kiểm tra chính tả (Spelling check)",
        "Kiểm tra tính hợp lý (Reasonableness check)",
        "Kiểm tra biểu diễn (Representation check)"
      ],
      "key": [
        2
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 58)",
      "why": "Slide 58: reasonableness check dùng hiểu biết về đầu vào để xem giá trị có hợp lý không, thay vì cực đoan. Size check xét độ dài, representation check xét ký tự không hợp lệ.",
      "bloom": 3,
      "lo": "L.O.2.1"
    },
    {
      "section": "2.4 Lập trình vì độ tin cậy (Dependable Programming)",
      "q": "Hàm đọc cảm biến gặp ngoại lệ. Trình xử lý không đủ thông tin để tự khắc phục. Cách xử lý nào phù hợp?",
      "options": [
        "Báo cho thành phần gọi biết loại ngoại lệ, hoặc chuyển cho hệ thống hỗ trợ lúc chạy",
        "Lặp lại phép đọc không giới hạn cho đến khi hết ngoại lệ",
        "Tự tính một giá trị thay thế bất kỳ rồi tiếp tục như bình thường",
        "Bỏ qua ngoại lệ, không ghi lại, để chương trình không bị dừng"
      ],
      "key": [
        0
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 59, 61)",
      "why": "Ba chiến lược ở slide 61: báo cho thành phần gọi, xử lý thay thế, hoặc chuyển cho run-time support. Xử lý thay thế chỉ dùng được khi trình xử lý có đủ thông tin để phục hồi, và ở đây thì không.",
      "bloom": 4,
      "lo": "L.O.2.1"
    },
    {
      "section": "2.4 Lập trình vì độ tin cậy (Dependable Programming)",
      "q": "Cặp ghép nào giữa cấu trúc dễ gây lỗi và vấn đề của nó dưới đây là SAI?",
      "options": [
        "Số thực dấu phẩy động: thiếu chính xác, dẫn đến so sánh sai",
        "Kế thừa: làm bộ nhớ động bị rò rỉ khi chương trình chạy",
        "Đệ quy: lỗi có thể làm tràn ngăn xếp chương trình",
        "Song song: lỗi thời điểm khó thấy do tương tác ngoài dự kiến"
      ],
      "key": [
        1
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 63, 64, 65)",
      "why": "Vấn đề của kế thừa là mã nguồn phân tán không nằm tại một chỗ nên khó hiểu và dễ gây hành vi bất ngờ khi thay đổi (slide 64), không phải làm rò rỉ bộ nhớ động. Ba cặp ghép còn lại (số thực dấu phẩy động, đệ quy, song song) đều đúng.",
      "bloom": 2,
      "lo": "L.O.2.1"
    },
    {
      "section": "2.4 Lập trình vì độ tin cậy (Dependable Programming)",
      "q": "Người dùng điền tờ khai thuế trực tuyến dài 30 phút, máy chủ khởi động lại và mất hết dữ liệu. Hướng dẫn lập trình tin cậy nào đã bị bỏ qua?",
      "options": [
        "Đặt tên cho hằng số",
        "Cung cấp khả năng khởi động lại (restart)",
        "Kiểm tra giới hạn mảng",
        "Giới hạn tầm nhìn của thông tin"
      ],
      "key": [
        1
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 66)",
      "why": "Slide 66: với giao dịch dài, cần lưu bản sao biểu mẫu hoặc lưu trạng thái định kỳ để người dùng không phải làm lại từ đầu.",
      "bloom": 3,
      "lo": "L.O.2.1"
    },
    {
      "section": "2.4 Lập trình vì độ tin cậy (Dependable Programming)",
      "q": "Thuế suất 0.1 được viết trực tiếp ở 40 chỗ trong mã. Khi thuế đổi, rủi ro chính là gì?",
      "options": [
        "Trình biên dịch báo lỗi, vì một giá trị không được xuất hiện quá nhiều lần",
        "Dễ sửa sót hoặc gõ nhầm, vì giá trị không được đặt tên để sửa ở một chỗ",
        "Dữ liệu bị lộ ra ngoài, vì hằng số không có tên thì ai cũng đọc được",
        "Chương trình chạy chậm hơn, vì số viết trực tiếp tốn bộ nhớ hơn hằng có tên"
      ],
      "key": [
        1
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 69)",
      "why": "Slide 69: đặt tên cho hằng số biểu diễn giá trị thực tế, để khi đổi chỉ cần sửa một nơi và ít gõ nhầm.",
      "bloom": 4,
      "lo": "L.O.2.1"
    },
    {
      "section": "2.5 Đo lường độ tin cậy & Kiểm thử thống kê",
      "q": "Thứ tự các bước đo độ tin cậy bằng kiểm thử thống kê là gì?",
      "options": [
        "Xác định hồ sơ vận hành → Chạy kiểm thử → Chuẩn bị dữ liệu kiểm thử → Tính độ tin cậy quan sát được",
        "Chạy kiểm thử → Xác định hồ sơ vận hành → Chuẩn bị dữ liệu kiểm thử → Tính độ tin cậy quan sát được",
        "Chuẩn bị dữ liệu kiểm thử → Tính độ tin cậy quan sát được → Xác định hồ sơ vận hành → Chạy kiểm thử",
        "Xác định hồ sơ vận hành → Chuẩn bị dữ liệu kiểm thử → Chạy kiểm thử → Tính độ tin cậy quan sát được"
      ],
      "key": [
        3
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 74)",
      "why": "Phải biết người dùng dùng hệ thống ra sao trước, rồi mới tạo dữ liệu kiểm thử theo đúng tần suất đó, chạy và tính.",
      "bloom": 1,
      "lo": "L.O.3.2"
    },
    {
      "section": "2.5 Đo lường độ tin cậy & Kiểm thử thống kê",
      "q": "Vì sao không dùng dữ liệu kiểm thử tìm lỗi để đo độ tin cậy?",
      "options": [
        "Dữ liệu tìm lỗi thường khác với cách dùng thực tế",
        "Dữ liệu tìm lỗi chỉ dùng được cho phần cứng",
        "Dữ liệu tìm lỗi luôn lớn hơn dữ liệu sử dụng thật",
        "Dữ liệu tìm lỗi không bao giờ làm hệ thống hỏng"
      ],
      "key": [
        0
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 72)",
      "why": "Slide 72: kiểm thử tìm lỗi cố ý chọn trường hợp hiếm và biên, nên tỉ lệ hỏng không phản ánh sử dụng thật. Đo độ tin cậy cần tập dữ liệu mô phỏng đúng mẫu đầu vào.",
      "bloom": 4,
      "lo": "L.O.3.2"
    },
    {
      "section": "2.5 Đo lường độ tin cậy & Kiểm thử thống kê",
      "q": "Hệ thống rất tin cậy được chạy thử một tháng và không hỏng lần nào. Vì sao vẫn khó kết luận về độ tin cậy?",
      "options": [
        "Độ tin cậy chỉ được tính sau khi hệ thống đã ngừng hoạt động",
        "Không hỏng lần nào chứng tỏ bộ kiểm thử đã chạy sai hoàn toàn",
        "Cần đủ số lần hỏng để có ý nghĩa thống kê, mà hệ thống tin cậy cao lại hiếm khi hỏng",
        "Hệ thống không hỏng thì độ tin cậy theo định nghĩa bằng 0"
      ],
      "key": [
        2
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 75)",
      "why": "Slide 75, vấn đề \"statistical uncertainty\". Ba vấn đề khác: hồ sơ vận hành không chắc đúng, chi phí tạo dữ liệu cao, khó nhận biết đâu là hỏng hóc.",
      "bloom": 4,
      "lo": "L.O.3.2"
    },
    {
      "section": "2.5 Đo lường độ tin cậy & Kiểm thử thống kê",
      "q": "Bạn thiết kế hàm gọi dịch vụ tỷ giá bên ngoài cho ứng dụng ngân hàng. Tổ hợp nào tuân thủ các hướng dẫn lập trình tin cậy?",
      "options": [
        "Đặt timeout cho lời gọi, kiểm tra khoảng giá trị trả về, có xử lý ngoại lệ và lưu trạng thái giao dịch",
        "Đặt timeout cho lời gọi, tin giá trị trả về, bỏ qua ngoại lệ để giao dịch không bị gián đoạn",
        "Chờ đến khi có phản hồi, tin giá trị trả về, có xử lý ngoại lệ và lưu trạng thái giao dịch",
        "Chờ đến khi có phản hồi, kiểm tra khoảng giá trị trả về, bắt người dùng làm lại từ đầu khi lỗi"
      ],
      "key": [
        0
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 58, 66, 68)",
      "why": "Kết hợp bốn hướng dẫn: timeout khi gọi thành phần ngoài (7), kiểm tra tính hợp lệ của đầu vào (2), xử lý mọi ngoại lệ (3), khả năng khởi động lại (5). Mỗi phương án sai bỏ ít nhất một hướng dẫn.",
      "bloom": 6,
      "lo": "L.O.3.2"
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Phát biểu nào đúng về kỳ vọng của khách hàng đối với độ tin cậy phần mềm?",
      "options": [
        "Với hệ thống y tế, họ chấp nhận hỏng hóc nhiều hơn phần mềm văn phòng",
        "Với hệ thống viễn thông, họ không quan tâm đến độ tin cậy",
        "Với mọi ứng dụng, họ đều không chấp nhận bất kỳ hỏng hóc nào",
        "Với ứng dụng không quan trọng, họ có thể chấp nhận một số hỏng hóc"
      ],
      "key": [
        3
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 3)",
      "why": "Slide 3: khách hàng mong mọi phần mềm đều đáng tin, nhưng có thể chấp nhận một số hỏng hóc ở ứng dụng không quan trọng. Hệ thống y tế, viễn thông, điện, hàng không cần kỹ thuật đặc biệt để đạt độ tin cậy rất cao.",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Hệ thống A hỏng 1 lần mỗi năm nhưng mất 5 ngày để sửa. Hệ thống B hỏng mỗi tuần một lần nhưng khởi động lại sau 1 giây. Nhận định nào đúng?",
      "options": [
        "A cao hơn ở cả độ tin cậy lẫn tính sẵn sàng",
        "A có tính sẵn sàng cao hơn, B có độ tin cậy cao hơn",
        "A có độ tin cậy cao hơn, B có tính sẵn sàng cao hơn",
        "B cao hơn ở cả độ tin cậy lẫn tính sẵn sàng"
      ],
      "key": [
        2
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 10)",
      "why": "Độ tin cậy là xác suất chạy không hỏng trong một khoảng thời gian: A ít hỏng hơn. Tính sẵn sàng: A ngừng 5/365 ngày ≈ 1,4% thời gian; B ngừng khoảng 52 giây mỗi năm, gần như luôn sẵn sàng.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Độ tin cậy của hệ thống được đo bằng cách nào?",
      "options": [
        "Đếm số dòng mã rồi chia cho số lập trình viên đã tham gia dự án",
        "Đếm số hỏng hóc khi vận hành, rồi so với số yêu cầu hoặc thời gian hoạt động",
        "Đếm số lỗi mà trình biên dịch báo trong lần biên dịch đầu tiên",
        "Đếm số trang tài liệu đặc tả đã được khách hàng ký duyệt"
      ],
      "key": [
        1
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 19)",
      "why": "Slide 19: với hệ thống quan trọng cần chương trình đo dài hạn. Ba nhóm độ đo: POFOD, ROCOF/MTTF, AVAIL.",
      "bloom": 1,
      "lo": "L.O.1.1"
    },
    {
      "section": "2.3 Yêu cầu độ tin cậy & Kiến trúc chịu lỗi",
      "q": "Yêu cầu nào là yêu cầu độ tin cậy phi chức năng?",
      "options": [
        "Hệ thống phải kiểm tra mọi đầu vào nằm trong khoảng định trước",
        "Hệ thống phải tự khôi phục từ bản sao lưu khi phát hiện dữ liệu hỏng",
        "Hệ thống phải có tính sẵn sàng ít nhất 0,999 trong giờ làm việc",
        "Hệ thống phải giữ bản sao CSDL trên hai máy chủ khác tòa nhà"
      ],
      "key": [
        2
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 18, 24)",
      "why": "Phi chức năng: đưa ra con số theo POFOD, ROCOF hoặc AVAIL. Chức năng: nêu tính năng để tránh, phát hiện, dung thứ lỗi như kiểm tra, dự phòng, phục hồi.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "2.3 Yêu cầu độ tin cậy & Kiến trúc chịu lỗi",
      "q": "Phát biểu nào sau đây KHÔNG phải là lợi ích của việc đặc tả độ tin cậy bằng con số được nêu trong slide?",
      "options": [
        "Cho biết khi nào có thể dừng kiểm thử",
        "Là bằng chứng khi cần cơ quan quản lý phê duyệt",
        "Giúp làm rõ các bên liên quan thật sự cần gì",
        "Bảo đảm chương trình không còn lỗi lập trình nào"
      ],
      "key": [
        3
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 25)",
      "why": "Slide 25 nêu 4 lợi ích của đặc tả độ tin cậy bằng con số: làm rõ nhu cầu các bên liên quan, đánh giá các chiến lược thiết kế, xác định khi nào có thể dừng kiểm thử, và làm bằng chứng cho cơ quan quản lý. Đặc tả bằng con số không tự loại bỏ hay bảo đảm chương trình không còn lỗi lập trình.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "2.3 Yêu cầu độ tin cậy & Kiến trúc chịu lỗi",
      "q": "Phần mềm đã được chứng minh đúng với đặc tả. Vì sao vẫn có thể cần dung thứ lỗi?",
      "options": [
        "Vì dung thứ lỗi là yêu cầu của mọi ngôn ngữ lập trình",
        "Vì đặc tả có thể sai, hoặc việc thẩm định có thể không đúng",
        "Vì chứng minh hình thức luôn làm chương trình chạy chậm hơn",
        "Vì chương trình đúng đặc tả thì thường xuyên hỏng hơn"
      ],
      "key": [
        1
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 34)",
      "why": "Slide 34: dung thứ lỗi nghĩa là hệ thống tiếp tục hoạt động dù phần mềm hỏng. Cần khi yêu cầu sẵn sàng cao hoặc chi phí hỏng rất lớn.",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "2.4 Lập trình vì độ tin cậy (Dependable Programming)",
      "q": "Kiểm tra giới hạn mảng, giới hạn tầm nhìn thông tin và xử lý ngoại lệ lần lượt giúp gì nhiều nhất?",
      "options": [
        "Phát hiện lỗi; tránh lỗi; dung thứ lỗi",
        "Dung thứ lỗi; tránh lỗi; phát hiện lỗi",
        "Dung thứ lỗi; phát hiện lỗi; tránh lỗi",
        "Tránh lỗi; dung thứ lỗi; phát hiện lỗi"
      ],
      "key": [
        0
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 54, 56, 61, 67)",
      "why": "Slide 54: thực hành lập trình tốt hỗ trợ cả tránh, phát hiện và dung thứ lỗi. Kiểm tra giới hạn mảng bắt truy cập sai khi chạy; che giấu thông tin ngăn hỏng dữ liệu do nhầm; xử lý ngoại lệ là cơ chế dung thứ lỗi (slide 61). Cách ghép này là phân tích của người soạn, slide không có bảng ghép sẵn.",
      "bloom": 4,
      "lo": "L.O.2.1"
    },
    {
      "section": "2.5 Đo lường độ tin cậy & Kiểm thử thống kê",
      "q": "Nhật ký vận hành ghi: 4 lần hỏng trong 20.000 yêu cầu; mỗi lần mất 3 phút để khởi động lại. Dữ liệu \"3 phút khởi động lại\" cần cho độ đo nào?",
      "options": [
        "ROCOF",
        "POFOD",
        "MTTF",
        "AVAIL"
      ],
      "key": [
        3
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 71)",
      "why": "Slide 71: số hỏng trên số yêu cầu dùng cho POFOD (4/20.000 = 0,0002); thời gian hoặc số giao dịch giữa các lần hỏng dùng cho ROCOF, MTTF; thời gian sửa hoặc khởi động lại dùng cho tính sẵn sàng.",
      "bloom": 3,
      "lo": "L.O.3.2"
    },
    {
      "section": "3.1 Khái niệm An toàn & Hệ thống an toàn tối quan trọng",
      "q": "Phần mềm tàu lượn chạy đúng y như đặc tả, nhưng đặc tả cho phép mở khóa an toàn khi tàu đang chạy. Nhận xét nào đúng?",
      "options": [
        "Hệ thống vừa tin cậy vừa an toàn",
        "Hệ thống an toàn nhưng không tin cậy",
        "Hệ thống tin cậy nhưng không an toàn",
        "Hệ thống không tin cậy và không an toàn"
      ],
      "key": [
        2
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 5)",
      "why": "Tin cậy là làm đúng đặc tả; an toàn là không gây hại dù có đúng đặc tả hay không. Slide 5: \"Reliable systems can be unsafe\".",
      "bloom": 4,
      "lo": "L.O.1.1"
    },
    {
      "section": "3.1 Khái niệm An toàn & Hệ thống an toàn tối quan trọng",
      "q": "Hệ thống nào là hệ thống an toàn tối quan trọng thứ cấp (secondary safety-critical)?",
      "options": [
        "Phần mềm nhúng điều khiển bơm insulin gắn trên người bệnh nhân",
        "Phần mềm điều khiển cánh tay robot đang phẫu thuật cho bệnh nhân",
        "Phần mềm điều khiển phanh trực tiếp trên ô tô",
        "Hệ thống hồ sơ bệnh án, nếu sai có thể khiến bác sĩ kê điều trị không phù hợp"
      ],
      "key": [
        3
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 8)",
      "why": "Primary: phần mềm nhúng, hỏng thì phần cứng trực tiếp đe dọa con người. Secondary: hỏng thì gây lỗi ở hệ thống khác rồi mới dẫn đến hậu quả an toàn, ví dụ Mentcare hoặc hệ thống điều khiển hạ tầng.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "3.1 Khái niệm An toàn & Hệ thống an toàn tối quan trọng",
      "q": "Máy cắt giấy yêu cầu nhấn cùng lúc hai nút cách xa nhau, nên tay người dùng không thể nằm dưới lưỡi dao. Đây là chiến lược nào?",
      "options": [
        "Tránh mối nguy",
        "Chấp nhận mối nguy",
        "Hạn chế thiệt hại",
        "Phát hiện và loại bỏ mối nguy"
      ],
      "key": [
        0
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 10)",
      "why": "Hazard avoidance: thiết kế sao cho mối nguy không thể xảy ra. Phát hiện và loại bỏ: mối nguy có xảy ra nhưng bị xử lý trước khi thành tai nạn. Hạn chế thiệt hại: giảm hậu quả sau tai nạn, như túi khí.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "3.1 Khái niệm An toàn & Hệ thống an toàn tối quan trọng",
      "q": "Cảm biến đo đường huyết của bơm insulin bị hỏng, nhưng bệnh nhân chưa bị ảnh hưởng gì. Theo thuật ngữ an toàn, việc cảm biến hỏng là gì?",
      "options": [
        "Tai nạn (accident)",
        "Mối nguy (hazard)",
        "Thiệt hại (damage)",
        "Rủi ro (risk)"
      ],
      "key": [
        1
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 11)",
      "why": "Hazard là điều kiện có khả năng gây ra hoặc góp phần gây tai nạn. Chỉ khi bệnh nhân bị tiêm quá liều thì mới là tai nạn. Rủi ro là xác suất hệ thống gây tai nạn, xét cả xác suất và mức nghiêm trọng của mối nguy.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "3.2 Yêu cầu an toàn & Phân tích mối nguy",
      "q": "Trong bơm insulin, \"nhiễm trùng do đưa thiết bị vào cơ thể\" thuộc loại mối nguy nào?",
      "options": [
        "Sinh học",
        "Vật lý",
        "Điện",
        "Hỏng dịch vụ"
      ],
      "key": [
        0
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 16, 17)",
      "why": "Slide 17: sinh học gồm nhiễm trùng và dị ứng; vật lý gồm cảm biến tiếp xúc kém, bộ phận gãy trong cơ thể; điện gồm hết pin, nhiễu điện; hỏng dịch vụ gồm tiêm quá liều và thiếu liều.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "3.2 Yêu cầu an toàn & Phân tích mối nguy",
      "q": "Trong bảng phân loại rủi ro của bơm insulin, vì sao \"hết pin\" có xác suất cao nhưng vẫn \"chấp nhận được\"?",
      "options": [
        "Vì hết pin không được coi là một mối nguy của thiết bị",
        "Vì người bệnh đã ký giấy chấp nhận mọi rủi ro về điện",
        "Vì xác suất cao thì luôn được xếp vào chấp nhận được",
        "Vì mức nghiêm trọng thấp, nên rủi ro ước tính thấp"
      ],
      "key": [
        3
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 21)",
      "why": "Rủi ro kết hợp cả xác suất và mức nghiêm trọng. Hết pin: xác suất cao, nghiêm trọng thấp → rủi ro thấp. Ngược lại, lắp máy sai: xác suất cao, nghiêm trọng cao → không thể chấp nhận.",
      "bloom": 4,
      "lo": "L.O.1.1"
    },
    {
      "section": "3.2 Yêu cầu an toàn & Phân tích mối nguy",
      "q": "Rủi ro của một thiết bị nằm ở vùng ALARP. Biện pháp giảm thêm chỉ giảm được rất ít nhưng tốn gấp 50 lần giá thiết bị. Quyết định nào phù hợp?",
      "options": [
        "Phải giảm bằng mọi giá, vì vùng ALARP không cho phép tồn tại rủi ro",
        "Có thể chấp nhận rủi ro hiện tại, vì giảm thêm là quá tốn kém so với lợi ích",
        "Không cần xem xét gì thêm, vì rủi ro ở vùng ALARP luôn không đáng kể",
        "Phải ngừng dự án ngay, vì rủi ro vùng ALARP là không thể chấp nhận"
      ],
      "key": [
        1
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 18, 19)",
      "why": "Hình tam giác rủi ro: vùng ALARP chỉ chấp nhận rủi ro khi việc giảm là không khả thi hoặc quá tốn kém. Phải giảm bằng mọi giá là vùng không thể chấp nhận; không cần tốn thêm chi phí là vùng chấp nhận được.",
      "bloom": 5,
      "lo": "L.O.1.1"
    },
    {
      "section": "3.2 Yêu cầu an toàn & Phân tích mối nguy",
      "q": "Trong cây lỗi của bơm insulin, sự kiện gốc \"tiêm sai liều insulin\" nối với ba nguyên nhân bằng cổng OR. Điều này nghĩa là gì?",
      "options": [
        "Cả ba nguyên nhân phải xảy ra đồng thời thì mới dẫn đến sự kiện gốc",
        "Phải có ít nhất hai nguyên nhân xảy ra thì mới dẫn đến sự kiện gốc",
        "Chỉ cần một trong ba nguyên nhân xảy ra là đủ dẫn đến sự kiện gốc",
        "Ba nguyên nhân luôn xảy ra theo thứ tự từ trái sang phải"
      ],
      "key": [
        2
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 24, 25)",
      "why": "Ba nhánh: đo sai mức đường huyết, giao đúng liều sai thời điểm, hỏng hệ thống tiêm. Cổng OR cần một, cổng AND cần tất cả. Do đó nhiều cổng OR nghĩa là hệ thống dễ bị tổn thương bởi một lỗi đơn.",
      "bloom": 4,
      "lo": "L.O.1.1"
    },
    {
      "section": "3.2 Yêu cầu an toàn & Phân tích mối nguy",
      "q": "Phép nhân khi tính liều insulin làm biến bị tràn số. Đây là loại rủi ro phần mềm nào, và cách xử lý phù hợp là gì?",
      "options": [
        "Lỗi số học; thêm trình xử lý ngoại lệ cho từng loại lỗi số học",
        "Lỗi thuật toán; so liều với liều trước và liều tối đa an toàn",
        "Lỗi số học; so liều với liều trước rồi luôn tăng liều cho đủ",
        "Lỗi thuật toán; thêm trình xử lý ngoại lệ cho lỗi hết pin"
      ],
      "key": [
        0
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 28)",
      "why": "Slide 28: arithmetic error là tràn trên hoặc tràn dưới, xử lý bằng exception handler. Algorithmic error khó phát hiện hơn, xử lý bằng cách so với liều trước hoặc liều tối đa rồi giảm nếu quá cao.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "3.2 Yêu cầu an toàn & Phân tích mối nguy",
      "q": "Bạn viết yêu cầu an toàn cho máy truyền dịch, để phòng mối nguy \"truyền quá nhiều\". Yêu cầu nào đúng kiểu và kiểm chứng được?",
      "options": [
        "Hệ thống phải ghi lại tổng thể tích đã truyền và in báo cáo cho bệnh viện vào cuối mỗi tháng",
        "Hệ thống phải truyền dịch thật an toàn và nhân viên y tế phải luôn cẩn thận khi sử dụng thiết bị",
        "Hệ thống phải được viết bằng ngôn ngữ mới nhất và có giao diện dễ dùng cho điều dưỡng",
        "Hệ thống không được truyền quá thể tích tối đa mỗi giờ đã đặt cho bệnh nhân; khi có báo động phải dừng truyền"
      ],
      "key": [
        3
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 29)",
      "why": "Theo mẫu SR1, SR2, SR6 ở slide 29: yêu cầu an toàn thường nói hệ thống không được làm gì, có ngưỡng cụ thể, và nêu hành động khi có bất thường. \"Thật an toàn\" không kiểm chứng được; các phương án còn lại không ngăn được mối nguy.",
      "bloom": 6,
      "lo": "L.O.1.1"
    },
    {
      "section": "3.3 Quy trình kỹ nghệ an toàn & Phân tích tĩnh",
      "q": "Sổ theo dõi mối nguy (hazard log) dùng để làm gì?",
      "options": [
        "Ghi giờ làm việc của kỹ sư an toàn để tính chi phí cho dự án",
        "Ghi lại toàn bộ thao tác của người dùng để phát hiện truy cập trái phép",
        "Theo dõi các mối nguy trong suốt quy trình, ai xác định, mức nguy cấp, đã có cây lỗi chưa",
        "Lưu kết quả kiểm thử đơn vị của từng lập trình viên trong dự án"
      ],
      "key": [
        2
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 30, 31)",
      "why": "Slide 30–31: hazard log ghi mối nguy, người xác định, mức nguy cấp, rủi ro, cây lỗi, người kiểm tra. Rà soát an toàn (slide 32) dựa vào sổ này để đánh giá từng mối nguy.",
      "bloom": 2,
      "lo": "L.O.3.1"
    },
    {
      "section": "3.3 Quy trình kỹ nghệ an toàn & Phân tích tĩnh",
      "q": "Khi thuộc tính cần kiểm tra không thỏa mãn, công cụ kiểm tra mô hình (model checker) trả về gì?",
      "options": [
        "Hồ sơ an toàn",
        "Phản ví dụ",
        "Bản sửa lỗi",
        "Xác suất lỗi"
      ],
      "key": [
        1
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 35, 36)",
      "why": "Model checker nhận mô hình trạng thái hữu hạn mở rộng và thuộc tính mong muốn, duyệt mọi đường đi, rồi trả về xác nhận hoặc phản ví dụ (counter-example). Nó không tự sửa mã.",
      "bloom": 1,
      "lo": "L.O.3.1"
    },
    {
      "section": "3.3 Quy trình kỹ nghệ an toàn & Phân tích tĩnh",
      "q": "Quản lý đề nghị bỏ buổi thanh tra mã vì đã có công cụ phân tích tĩnh. Vì sao điều này không đúng?",
      "options": [
        "Phân tích tĩnh chỉ phát hiện được lỗi chính tả trong phần chú thích",
        "Phân tích tĩnh chỉ chạy được sau khi buổi thanh tra mã đã kết thúc",
        "Phân tích tĩnh chỉ bổ trợ cho thanh tra, không thay thế được thanh tra",
        "Phân tích tĩnh phải chạy chương trình nên tốn thời gian hơn thanh tra"
      ],
      "key": [
        2
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 37)",
      "why": "Slide 37: \"a supplement to but not a replacement for inspections\". Công cụ tìm tốt các mẫu lỗi như biến chưa khởi tạo, nhưng không biết chương trình có làm đúng điều cần làm không. Phân tích tĩnh không chạy chương trình.",
      "bloom": 4,
      "lo": "L.O.3.1"
    },
    {
      "section": "3.3 Quy trình kỹ nghệ an toàn & Phân tích tĩnh",
      "q": "Công cụ phân tích tĩnh báo \"gọi hàm với 2 tham số trong khi hàm khai báo 3\". Đây thuộc lớp lỗi nào?",
      "options": [
        "Lỗi giao diện",
        "Lỗi dữ liệu",
        "Lỗi điều khiển",
        "Lỗi quản lý bộ nhớ"
      ],
      "key": [
        0
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 38)",
      "why": "Interface faults: sai kiểu hoặc số lượng tham số, không dùng kết quả hàm, hàm không được gọi. Data faults: biến chưa khởi tạo, vượt giới hạn mảng. Control faults: mã không tới được. Storage management: rò rỉ bộ nhớ, con trỏ.",
      "bloom": 3,
      "lo": "L.O.3.1"
    },
    {
      "section": "3.4 Hồ sơ an toàn & Lập luận an toàn (Safety Cases)",
      "q": "Phần nào trong hồ sơ an toàn chứa tập các lập luận có cấu trúc giải thích vì sao thiết kế an toàn?",
      "options": [
        "Kiểm chứng và thẩm định (Verification and validation)",
        "Mô tả hệ thống (System description)",
        "Phân tích mối nguy và rủi ro (Hazard and risk analysis)",
        "Phân tích thiết kế (Design analysis)"
      ],
      "key": [
        3
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 43)",
      "why": "Theo slide 43: system description mô tả tổng quan và thành phần quan trọng; hazard and risk analysis ghi mối nguy và biện pháp; design analysis chứa lập luận; V&V chứa quy trình và kết quả kiểm thử.",
      "bloom": 1,
      "lo": "L.O.3.1"
    },
    {
      "section": "3.4 Hồ sơ an toàn & Lập luận an toàn (Safety Cases)",
      "q": "Trong lập luận an toàn của bơm insulin, \"currentDose được tính đúng trong 400 lần kiểm thử\" đóng vai trò gì?",
      "options": [
        "Lập luận (Argument)",
        "Bằng chứng (Evidence)",
        "Khẳng định (Claim)",
        "Mối nguy (Hazard)"
      ],
      "key": [
        1
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 46, 47)",
      "why": "Claim: liều đơn tối đa không vượt MaxDose. Evidence: dữ liệu kiểm thử, báo cáo phân tích tĩnh. Argument: phần nối bằng chứng với khẳng định, giải thích vì sao bằng chứng đủ thuyết phục.",
      "bloom": 3,
      "lo": "L.O.3.1"
    },
    {
      "section": "3.4 Hồ sơ an toàn & Lập luận an toàn (Safety Cases)",
      "q": "Phân cấp khẳng định (claim hierarchy) được chứng minh theo hướng nào?",
      "options": [
        "Từ khẳng định cao nhất đi xuống các lá",
        "Theo thứ tự ngẫu nhiên, miễn là đủ số khẳng định",
        "Từ kết quả kiểm thử của khách hàng đi ngược về yêu cầu",
        "Từ các khẳng định ở lá đi lên khẳng định ở mức cao hơn"
      ],
      "key": [
        3
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 48, 49)",
      "why": "Slide 48: bắt đầu từ các lá, chứng minh chúng đúng, thì suy ra các khẳng định cao hơn đúng. Lưu ý khác với cây lỗi: cây lỗi phân tích từ gốc xuống.",
      "bloom": 2,
      "lo": "L.O.3.1"
    },
    {
      "section": "3.4 Hồ sơ an toàn & Lập luận an toàn (Safety Cases)",
      "q": "Xét mã: if (currentDose < minimumDose) currentDose = 0; else if (currentDose > maxDose) currentDose = maxDose;  Với minimumDose = 1, maxDose = 5 và currentDose = 7 trước câu lệnh, liều được tiêm là bao nhiêu?",
      "options": [
        "5",
        "1",
        "0",
        "7"
      ],
      "key": [
        0
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 52, 54)",
      "why": "7 không nhỏ hơn 1 nên bỏ nhánh đầu; 7 > 5 nên currentDose = maxDose = 5. Ba đường đi lần lượt cho 0, maxDose, hoặc giá trị trong khoảng [minimumDose, maxDose], nên liều không bao giờ vượt maxDose.",
      "bloom": 3,
      "lo": "L.O.3.1"
    },
    {
      "section": "3.4 Hồ sơ an toàn & Lập luận an toàn (Safety Cases)",
      "q": "Khi lập luận an toàn bằng phản chứng cho đoạn mã tiêm insulin, bước đầu tiên cần giả định là gì?",
      "options": [
        "Mọi đường đi của chương trình đều an toàn",
        "Trạng thái không an toàn có thể xảy ra (liều tiêm vượt liều tối đa)",
        "Chương trình đã đúng hoàn toàn với đặc tả của bơm",
        "Cảm biến luôn cho giá trị đường huyết chính xác"
      ],
      "key": [
        1
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 50, 51)",
      "why": "Phản chứng: giả định điều không an toàn xảy ra, rồi đi ngược từ cuối mã, chỉ ra mỗi đường đi đều mâu thuẫn với giả định đó. Tránh nhầm: giả định \"đều an toàn\" là giả định luôn điều cần chứng minh.",
      "bloom": 4,
      "lo": "L.O.3.1"
    },
    {
      "section": "3.4 Hồ sơ an toàn & Lập luận an toàn (Safety Cases)",
      "q": "Nhóm nộp hồ sơ an toàn chỉ gồm một câu: \"Chúng tôi đã kiểm thử 1000 lần và không có lỗi\". Đánh giá nào đúng nhất?",
      "options": [
        "Chưa đủ, vì hồ sơ an toàn chỉ được chấp nhận khi mọi phần đều có chứng minh hình thức",
        "Đủ, vì hồ sơ an toàn chỉ cần bằng chứng và không cần nêu môi trường sử dụng của hệ thống",
        "Chưa đủ, vì thiếu phân tích mối nguy, lập luận nối bằng chứng với khẳng định và bối cảnh sử dụng",
        "Đủ, vì 1000 lần kiểm thử không lỗi là bằng chứng mạnh nhất cho an toàn của hệ thống"
      ],
      "key": [
        2
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 42, 47, 50)",
      "why": "Hồ sơ an toàn phải là tập bằng chứng có tài liệu, kèm lập luận thuyết phục rằng hệ thống đủ an toàn cho một ứng dụng trong một môi trường cụ thể (slide 42). Chứng minh hình thức là một nguồn có thể dùng, không bắt buộc.",
      "bloom": 5,
      "lo": "L.O.3.1"
    },
    {
      "section": "3.1 Khái niệm An toàn & Hệ thống an toàn tối quan trọng",
      "q": "Định nghĩa đúng về tính an toàn (safety) là gì?",
      "options": [
        "Khả năng hoạt động, dù bình thường hay bất thường, mà không gây nguy hiểm cho con người và môi trường",
        "Khả năng duy trì các dịch vụ quan trọng khi có sự kiện gây gián đoạn hoạt động",
        "Khả năng tự bảo vệ trước các xâm nhập cố ý hoặc vô tình từ bên ngoài hệ thống",
        "Khả năng cung cấp đúng dịch vụ như đã đặc tả trong một khoảng thời gian nhất định cho trước"
      ],
      "key": [
        0
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 3)",
      "why": "Các phương án sai lần lượt mô tả độ tin cậy, bảo mật và khả năng phục hồi. Điểm riêng của an toàn là \"normally or abnormally\": kể cả khi hoạt động bất thường cũng không được gây hại.",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "3.1 Khái niệm An toàn & Hệ thống an toàn tối quan trọng",
      "q": "Phần mềm chỉ giám sát động cơ máy bay để báo sớm dấu hiệu hỏng, không điều khiển động cơ. Nó có phải là phần mềm an toàn tối quan trọng không?",
      "options": [
        "Không, vì phi công luôn tự nhận ra được mọi dấu hiệu hỏng của động cơ",
        "Có, vì mọi phần mềm được cài trên máy bay đều là an toàn tối quan trọng",
        "Không, vì chỉ phần mềm trực tiếp điều khiển thiết bị mới là an toàn tối quan trọng",
        "Có, vì nếu nó hỏng thì linh kiện hỏng không được phát hiện và có thể gây tai nạn"
      ],
      "key": [
        3
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 4)",
      "why": "Slide 4 dùng đúng ví dụ này. Tránh nhầm với phương án \"mọi phần mềm trên máy bay\": hệ thống giải trí cho hành khách không thuộc loại này.",
      "bloom": 4,
      "lo": "L.O.1.1"
    },
    {
      "section": "3.1 Khái niệm An toàn & Hệ thống an toàn tối quan trọng",
      "q": "Hệ thống nào sau đây KHÔNG phải là ví dụ về hệ thống an toàn tối quan trọng (safety-critical system) trong slide?",
      "options": [
        "Điều khiển phanh và động cơ ô tô",
        "Đặt vé xem phim trực tuyến",
        "Điều khiển quy trình trong sản xuất hóa chất",
        "Điều khiển và giám sát trên máy bay"
      ],
      "key": [
        1
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 7)",
      "why": "Slide 7 định nghĩa hệ thống an toàn tối quan trọng là hệ thống phải luôn vận hành an toàn, không gây hại cho người hoặc môi trường (như điều khiển phanh/động cơ ô tô, quy trình sản xuất hóa chất, điều khiển máy bay). Hệ thống đặt vé xem phim trực tuyến không thuộc nhóm này.",
      "bloom": 1,
      "lo": "L.O.1.1"
    },
    {
      "section": "3.2 Yêu cầu an toàn & Phân tích mối nguy",
      "q": "Đặc điểm nào sau đây KHÔNG đúng với yêu cầu an toàn (safety requirements)?",
      "options": [
        "Có thể nêu tính năng bảo vệ trước hỏng hóc và tấn công từ bên ngoài",
        "Chỉ được nêu về tốc độ và giao diện của hệ thống",
        "Có thể nêu tính năng kiểm tra, phục hồi cần có trong hệ thống",
        "Có thể là yêu cầu \"không được\", nêu tình huống không bao giờ được xảy ra"
      ],
      "key": [
        1
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 14)",
      "why": "Slide 14: mục tiêu của yêu cầu an toàn là xác định các yêu cầu bảo vệ (dạng \"không được\", kiểm tra/phục hồi, chống hỏng hóc và tấn công bên ngoài) để hỏng hóc không gây thương vong hay hại môi trường, chứ không phải chỉ nêu về tốc độ và giao diện.",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "3.2 Yêu cầu an toàn & Phân tích mối nguy",
      "q": "Vì sao đánh giá mối nguy thường dùng mức tương đối như \"hiếm\", \"rất cao\" thay vì con số chính xác?",
      "options": [
        "Vì mức nghiêm trọng của mọi mối nguy đều giống nhau",
        "Vì thường không thể ước lượng chính xác xác suất và mức nghiêm trọng",
        "Vì mức tương đối cho kết quả chính xác hơn con số cụ thể",
        "Vì quy định cấm dùng con số trong tài liệu về an toàn"
      ],
      "key": [
        1
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 20)",
      "why": "Slide 20: mục tiêu là loại trừ các rủi ro dễ xảy ra hoặc có mức nghiêm trọng cao, và mức tương đối đủ để xếp thứ tự ưu tiên.",
      "bloom": 4,
      "lo": "L.O.1.1"
    },
    {
      "section": "3.3 Quy trình kỹ nghệ an toàn & Phân tích tĩnh",
      "q": "Phương pháp hình thức giúp kỹ nghệ an toàn ở hai chỗ nào?",
      "options": [
        "Đo tốc độ chạy chương trình, và đo mức độ hài lòng của người dùng cuối",
        "Tạo dữ liệu kiểm thử ngẫu nhiên, và ghi lại nhật ký truy cập của người dùng",
        "Phân tích đặc tả để tìm chỗ thiếu, và chứng minh chương trình khớp với đặc tả",
        "Ước lượng chi phí dự án, và phân công công việc cho từng kỹ sư trong nhóm"
      ],
      "key": [
        2
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 33)",
      "why": "Slide 33: phân tích toán học đặc tả phát hiện lỗi đặc tả; lập luận hình thức rằng chương trình khớp đặc tả phát hiện lỗi thiết kế và lập trình.",
      "bloom": 2,
      "lo": "L.O.3.1"
    },
    {
      "section": "3.3 Quy trình kỹ nghệ an toàn & Phân tích tĩnh",
      "q": "Trong buổi rà soát an toàn, nhóm lấy từng mối nguy trong sổ và hỏi điều gì?",
      "options": [
        "Khách hàng có đồng ý xóa mối nguy này khỏi sổ không?",
        "Hệ thống có xử lý được mối nguy này một cách an toàn không?",
        "Ai trong nhóm phải bồi thường nếu mối nguy này xảy ra?",
        "Mối nguy này có làm chậm ngày bàn giao dự án không?"
      ],
      "key": [
        1
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 32)",
      "why": "Slide 32: rà soát được dẫn dắt bởi sổ mối nguy; với mỗi mối nguy, nhóm đánh giá và phán đoán hệ thống có đối phó an toàn được không.",
      "bloom": 3,
      "lo": "L.O.3.1"
    },
    {
      "section": "3.4 Hồ sơ an toàn & Lập luận an toàn (Safety Cases)",
      "q": "Vai trò của lập luận (argument) trong hồ sơ an toàn là gì?",
      "options": [
        "Liệt kê tên những người đã tham gia kiểm thử và ký vào hồ sơ an toàn",
        "Mô tả giao diện người dùng và cách lắp đặt thiết bị tại nơi sử dụng",
        "Giải thích vì sao bằng chứng hiện có đủ để ủng hộ khẳng định về an toàn",
        "Thay thế bằng chứng khi nhóm không có đủ thời gian để thực hiện kiểm thử"
      ],
      "key": [
        2
      ],
      "source": "Ch12 Safety engineering.pdf (Slide 45)",
      "why": "Slide 45: hồ sơ an toàn dựa trên các lập luận có cấu trúc, trình bày bằng chứng để biện minh cho khẳng định. Chỉ có bằng chứng mà không có lập luận thì người đọc không biết nó chứng minh điều gì.",
      "bloom": 2,
      "lo": "L.O.3.1"
    },
    {
      "section": "4.1 Khái niệm, Chiều & Cấp độ bảo mật",
      "q": "Quản trị viên cập nhật bản vá hệ điều hành và cấu hình tường lửa để máy chủ khó bị tấn công hơn. Việc này thuộc cấp độ bảo mật nào?",
      "options": [
        "Bảo mật hạ tầng",
        "Bảo mật ứng dụng",
        "Bảo mật vận hành",
        "Bảo mật dữ liệu"
      ],
      "key": [
        0
      ],
      "source": "Ch13 Security engineering.pdf (Slide 7, 8)",
      "why": "Bảo mật hạ tầng là bài toán quản lý hệ thống: cấu hình hạ tầng để chống tấn công. Bảo mật ứng dụng là bài toán kỹ nghệ phần mềm: thiết kế hệ thống chống tấn công. Slide không có cấp \"bảo mật dữ liệu\".",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.1 Khái niệm, Chiều & Cấp độ bảo mật",
      "q": "Y tá dán mật khẩu lên màn hình để đồng nghiệp vào máy nhanh hơn. Phân tích nào đúng?",
      "options": [
        "Đây là lỗi bảo mật ứng dụng: phần mềm đã mã hóa mật khẩu bằng thuật toán yếu",
        "Đây không phải vấn đề bảo mật, vì người dùng chung mật khẩu là nhân viên bệnh viện",
        "Đây là lỗi bảo mật hạ tầng: tường lửa đã không chặn được truy cập từ bên ngoài",
        "Đây là vấn đề bảo mật vận hành: có sự đánh đổi giữa bảo mật và hiệu quả công việc"
      ],
      "key": [
        3
      ],
      "source": "Ch13 Security engineering.pdf (Slide 9)",
      "why": "Slide 9: bảo mật vận hành chủ yếu là vấn đề con người và xã hội. Người dùng đôi khi làm điều không an toàn để dễ làm việc hơn, nên phải cân bằng giữa bảo mật và hiệu quả của hệ thống.",
      "bloom": 4,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.1 Khái niệm, Chiều & Cấp độ bảo mật",
      "q": "Trong ví dụ Mentcare, \"hệ thống kiểm tra mật khẩu, không cho đặt mật khẩu là tên riêng hay từ có trong từ điển\" là gì?",
      "options": [
        "Biện pháp kiểm soát (control)",
        "Lỗ hổng (vulnerability)",
        "Tổn thất tiềm tàng (exposure)",
        "Mối đe dọa (threat)"
      ],
      "key": [
        0
      ],
      "source": "Ch13 Security engineering.pdf (Slide 13, 14)",
      "why": "Lỗ hổng: hệ thống mật khẩu yếu, cho đặt mật khẩu dễ đoán. Mối đe dọa: người lạ đoán được thông tin đăng nhập. Tấn công: mạo danh người dùng hợp lệ. Exposure: thiệt hại tài chính, uy tín. Control: biện pháp làm giảm lỗ hổng.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.1 Khái niệm, Chiều & Cấp độ bảo mật",
      "q": "Kẻ tấn công sửa kết quả xét nghiệm trong hồ sơ của một bệnh nhân. Đây là loại đe dọa nào?",
      "options": [
        "Gián đoạn (Interruption)",
        "Giả mạo (Fabrication)",
        "Sửa đổi (Modification)",
        "Chặn bắt (Interception)"
      ],
      "key": [
        2
      ],
      "source": "Ch13 Security engineering.pdf (Slide 15, 16)",
      "why": "Interception: đọc được tài sản. Interruption: làm một phần hệ thống không dùng được. Modification: sửa hoặc phá tài sản có sẵn. Fabrication: chèn thêm thông tin giả. Mẹo phân biệt: sửa cái đã có là modification, thêm cái mới là fabrication.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.1 Khái niệm, Chiều & Cấp độ bảo mật",
      "q": "Chính sách sao lưu để khôi phục dữ liệu bị hỏng sau tấn công thuộc chiến lược đảm bảo bảo mật nào?",
      "options": [
        "Tránh lỗ hổng",
        "Hạn chế tổn thất và phục hồi",
        "Chuyển giao rủi ro",
        "Phát hiện và loại bỏ tấn công"
      ],
      "key": [
        1
      ],
      "source": "Ch13 Security engineering.pdf (Slide 17)",
      "why": "Slide 17: tránh lỗ hổng, ví dụ không nối mạng ngoài; phát hiện và loại bỏ tấn công, ví dụ trình quét virus; hạn chế tổn thất và phục hồi, ví dụ sao lưu.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.1 Khái niệm, Chiều & Cấp độ bảo mật",
      "q": "Vì sao một cuộc tấn công có thể làm hồ sơ an toàn của phần mềm mất hiệu lực?",
      "options": [
        "Vì hồ sơ an toàn chỉ áp dụng cho hệ thống không có người dùng",
        "Vì kẻ tấn công thường xóa hồ sơ an toàn khỏi máy chủ của công ty",
        "Vì hồ sơ an toàn hết hạn sau mỗi lần hệ thống bị khởi động lại",
        "Vì mã đang chạy có thể không còn đúng với mã nguồn đã được phân tích"
      ],
      "key": [
        3
      ],
      "source": "Ch13 Security engineering.pdf (Slide 19)",
      "why": "Slide 19: kiểm tra an toàn dựa trên phân tích mã nguồn và giả định mã thực thi là bản dịch chính xác của mã nguồn đó. Nếu tấn công làm mã bị thay đổi thì giả định này sai, và hồ sơ an toàn không còn hiệu lực.",
      "bloom": 4,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.2 Bảo mật trong tổ chức & Quản trị rủi ro",
      "q": "Công ty định áp dụng xác thực sinh trắc học cho cả trang tin công khai lẫn hồ sơ lương. Đánh giá nào hợp lý nhất?",
      "options": [
        "Không nên áp cho cái nào, vì bảo mật không mang lại lợi nhuận",
        "Nên áp cho cả hai, vì mọi tài sản phải có mức bảo vệ như nhau",
        "Nên áp cho trang tin trước, vì trang này có nhiều người xem hơn",
        "Chỉ nên áp mức bảo vệ cao cho hồ sơ lương, trang tin công khai không cần"
      ],
      "key": [
        3
      ],
      "source": "Ch13 Security engineering.pdf (Slide 21, 23)",
      "why": "Slide 21: không nên chi nhiều hơn giá trị tài sản để bảo vệ nó. Slide 23: nhiều tài sản không bí mật và có thể công khai; thông tin cá nhân nhạy cảm mới cần mức bảo vệ cao.",
      "bloom": 5,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.2 Bảo mật trong tổ chức & Quản trị rủi ro",
      "q": "Đặc điểm nào sau đây KHÔNG nên có ở chính sách bảo mật (security policy) của tổ chức?",
      "options": [
        "Là tài liệu kỹ thuật dài, mô tả chi tiết cấu hình từng máy chủ",
        "Nêu tài sản cần bảo vệ và mức bảo vệ tương ứng",
        "Nêu trách nhiệm của người dùng, quản lý và tổ chức",
        "Nêu chiến lược truy cập thông tin chung cho toàn tổ chức"
      ],
      "key": [
        0
      ],
      "source": "Ch13 Security engineering.pdf (Slide 22, 24)",
      "why": "Slide 22: mục đích của chính sách bảo mật là để mọi người trong tổ chức hiểu về bảo mật, nên cần ngắn gọn, không quá kỹ thuật; nó nêu tài sản cần bảo vệ, trách nhiệm các bên và chiến lược truy cập chung, không mô tả chi tiết cấu hình từng máy chủ.",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.2 Bảo mật trong tổ chức & Quản trị rủi ro",
      "q": "Sau hai năm vận hành, bệnh viện cho bác sĩ dùng hệ thống từ nhà. Nhóm phân tích rủi ro mới do cách dùng thay đổi. Đây là loại đánh giá rủi ro nào?",
      "options": [
        "Đánh giá rủi ro sơ bộ (preliminary)",
        "Đánh giá rủi ro thiết kế (design)",
        "Đánh giá rủi ro vận hành (operational)",
        "Đánh giá rủi ro tài chính (financial)"
      ],
      "key": [
        2
      ],
      "source": "Ch13 Security engineering.pdf (Slide 25, 28)",
      "why": "Slide 28: đánh giá rủi ro vận hành tập trung vào việc sử dụng và hành vi con người, tiếp tục sau khi cài đặt. Sơ bộ: rủi ro chung ở mức cao, trước thiết kế. Thiết kế: dựa trên quyết định thiết kế và hiện thực trong lúc phát triển.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.3 Yêu cầu bảo mật & Misuse Cases",
      "q": "Yêu cầu \"Người dùng không thể phủ nhận đã thực hiện giao dịch chuyển tiền\" thuộc loại yêu cầu bảo mật nào?",
      "options": [
        "Phân quyền (Authorisation)",
        "Chống chối bỏ (Non-repudiation)",
        "Riêng tư (Privacy)",
        "Xác thực (Authentication)"
      ],
      "key": [
        1
      ],
      "source": "Ch13 Security engineering.pdf (Slide 31)",
      "why": "Authentication: hệ thống kiểm chứng danh tính người dùng. Authorisation: người dùng được làm gì. Non-repudiation: bên tham gia không thể chối đã giao dịch. Privacy: bảo vệ thông tin cá nhân.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.3 Yêu cầu bảo mật & Misuse Cases",
      "q": "\"Không có kết nối nào từ hệ thống ra mạng bên ngoài\" và \"Ghi nhật ký để phát hiện truy cập bất thường\" lần lượt là loại yêu cầu nào?",
      "options": [
        "Tránh rủi ro; phát hiện rủi ro",
        "Phát hiện rủi ro; giảm nhẹ rủi ro",
        "Giảm nhẹ rủi ro; tránh rủi ro",
        "Tránh rủi ro; giảm nhẹ rủi ro"
      ],
      "key": [
        0
      ],
      "source": "Ch13 Security engineering.pdf (Slide 32)",
      "why": "Tránh: thiết kế để rủi ro không thể xảy ra. Phát hiện: nhận ra rủi ro khi nó xảy ra và vô hiệu hóa trước khi mất mát. Giảm nhẹ: phục hồi tài sản sau khi đã mất mát.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.3 Yêu cầu bảo mật & Misuse Cases",
      "q": "Trong quy trình đánh giá rủi ro sơ bộ, bước nào diễn ra ngay sau khi xác định biện pháp kiểm soát (control identification)?",
      "options": [
        "Đánh giá tính khả thi (Feasibility assessment)",
        "Xác định tài sản (Asset identification)",
        "Đánh giá tấn công (Attack assessment)",
        "Xác định mối đe dọa (Threat identification)"
      ],
      "key": [
        0
      ],
      "source": "Ch13 Security engineering.pdf (Slide 33, 34, 35)",
      "why": "Trình tự: xác định tài sản → đánh giá giá trị → đánh giá tổn thất; xác định mối đe dọa → đánh giá tấn công → xác định biện pháp kiểm soát → đánh giá khả thi → định nghĩa yêu cầu bảo mật.",
      "bloom": 1,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.3 Yêu cầu bảo mật & Misuse Cases",
      "q": "Với mối đe dọa \"người lạ vào hệ thống với quyền người dùng và đọc dữ liệu mật\", slide nêu hai biện pháp: xác thực sinh trắc học và ghi nhật ký mọi thay đổi. Nếu ngân sách thấp và người dùng dễ phản đối, nên làm gì trước?",
      "options": [
        "Sinh trắc học, vì nhật ký không có tác dụng gì đối với bảo mật",
        "Sinh trắc học, vì slide đánh giá đây là biện pháp rẻ và dễ được chấp nhận",
        "Ghi nhật ký, vì đơn giản, người dùng không thấy phiền và còn giúp phục hồi",
        "Không làm gì, vì slide đánh giá xác suất của mối đe dọa này là thấp"
      ],
      "key": [
        2
      ],
      "source": "Ch13 Security engineering.pdf (Slide 37)",
      "why": "Slide 37: sinh trắc học khả thi về kỹ thuật nhưng chi phí cao, người dùng có thể phản đối; ghi nhật ký đơn giản, trong suốt với người dùng và hỗ trợ phục hồi. Xác suất của mối đe dọa này được đánh giá là cao. Lưu ý: nhật ký chỉ giúp phát hiện và truy vết, không ngăn được việc đọc trộm.",
      "bloom": 5,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.3 Yêu cầu bảo mật & Misuse Cases",
      "q": "Misuse case khác use case thông thường ở điểm nào?",
      "options": [
        "Mô tả chức năng hiếm dùng nên có thể bỏ qua khi phát triển",
        "Mô tả tương tác độc hại với hệ thống, tức điều cần ngăn chặn",
        "Mô tả các ca kiểm thử đã thất bại ở lần phát hành trước đó",
        "Mô tả thao tác nhầm của người dùng mới khi chưa được đào tạo"
      ],
      "key": [
        1
      ],
      "source": "Ch13 Security engineering.pdf (Slide 39, 40)",
      "why": "Misuse case là thực thể của mối đe dọa, gắn với use case. Trong Mentcare: \"Impersonate receptionist\" gắn với \"View patient info\", \"Intercept transfer\" gắn với \"Transfer data\".",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.3 Yêu cầu bảo mật & Misuse Cases",
      "q": "Bạn viết misuse case \"Đánh cắp phiên đăng nhập\" cho ứng dụng ngân hàng. Bộ nội dung nào đầy đủ theo mẫu của slide?",
      "options": [
        "Tên kẻ tấn công, địa chỉ mạng, số tiền bị mất, đơn vị điều tra, hình thức xử phạt",
        "Tác nhân, mô tả, giao diện màn hình, bảng dữ liệu, chi phí phát triển, ngày bàn giao",
        "Các bước đăng nhập đúng, dữ liệu trả về, thời gian phản hồi, số người dùng đồng thời",
        "Tác nhân, mô tả, tài sản bị đe dọa, các cách tấn công, biện pháp giảm thiểu, yêu cầu bảo mật"
      ],
      "key": [
        3
      ],
      "source": "Ch13 Security engineering.pdf (Slide 42, 43)",
      "why": "Mẫu \"Intercept transfer\" ở slide 42–43 có: Actors, Description, Data (assets), Attacks, Mitigations, Requirements. Điểm quan trọng là đi từ tấn công đến biện pháp rồi thành yêu cầu cụ thể.",
      "bloom": 6,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.4 Thiết kế hệ thống bảo mật",
      "q": "Lưu bản sao hồ sơ trên máy khách giúp chống từ chối dịch vụ, nhưng tạo ra vấn đề gì?",
      "options": [
        "Bản sao có thể bị lộ khi máy khách bị truy cập, nên cần mã hóa",
        "Máy chủ phải xử lý nhiều yêu cầu hơn, nên dễ bị quá tải hơn trước",
        "Hệ thống không thể ghi nhật ký, vì dữ liệu nằm ở máy khách",
        "Bác sĩ không xem được hồ sơ khi máy chủ ngừng hoạt động"
      ],
      "key": [
        0
      ],
      "source": "Ch13 Security engineering.pdf (Slide 49)",
      "why": "Slide 49: bản sao cục bộ bảo vệ khỏi tấn công từ chối dịch vụ vào máy chủ, nhưng có thể cần được mã hóa. Đây là ví dụ biện pháp giúp tính sẵn sàng nhưng gây rủi ro cho tính bí mật.",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "4.4 Thiết kế hệ thống bảo mật",
      "q": "Quyết định dùng trình duyệt web làm máy khách tạo ra lỗ hổng nào theo slide?",
      "options": [
        "Không thể phân quyền khác nhau theo vai trò của người dùng",
        "Thông tin mật có thể còn lại trong bộ nhớ đệm của trình duyệt",
        "Người dùng đặt mật khẩu dễ đoán và tiết lộ cho người khác",
        "Không thể ghi nhật ký chi tiết cho từng thay đổi dữ liệu"
      ],
      "key": [
        1
      ],
      "source": "Ch13 Security engineering.pdf (Slide 50, 52)",
      "why": "Slide 52: client/server với trình duyệt → từ chối dịch vụ, thông tin mật trong cache, lỗ hổng trình duyệt. Mật khẩu dễ đoán là của lựa chọn \"đăng nhập bằng tên/mật khẩu\"; không phân quyền theo vai trò và không ghi nhật ký chi tiết là của lựa chọn \"biểu mẫu web chỉnh sửa được\".",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "4.4 Thiết kế hệ thống bảo mật",
      "q": "Từ việc chọn đăng nhập bằng mật khẩu, yêu cầu bảo mật nào được thêm vào theo slide?",
      "options": [
        "Lưu mật khẩu trên máy khách để giảm tải cho máy chủ xác thực",
        "Bỏ mật khẩu, thay bằng thẻ từ và khóa vật lý ở mọi phòng khám",
        "Cho phép mọi trình duyệt để người dùng dễ đăng nhập từ mọi nơi",
        "Chạy công cụ kiểm tra mật khẩu hằng ngày và báo mật khẩu yếu cho quản trị viên"
      ],
      "key": [
        3
      ],
      "source": "Ch13 Security engineering.pdf (Slide 53)",
      "why": "Slide 53: chạy password checker hằng ngày; chỉ cho truy cập từ máy khách được duyệt; mọi máy khách chỉ cài một trình duyệt được duyệt. Đây là ví dụ quyết định thiết kế sinh ra yêu cầu bảo mật mới.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "4.4 Thiết kế hệ thống bảo mật",
      "q": "Hệ thống giao dịch chứng khoán đặt ở bốn thành phố, mỗi nơi giữ dữ liệu địa phương và bản sao dữ liệu quốc tế. Thiết kế này nhằm mục đích chính gì?",
      "options": [
        "Giảm chi phí bảo vệ vì chỉ cần bảo vệ một trong bốn địa điểm",
        "Bỏ được bước xác thực vì dữ liệu đã được chia nhỏ ra nhiều nơi",
        "Tấn công vào một nơi không làm mất hoàn toàn dịch vụ của hệ thống",
        "Giúp mọi địa điểm dùng chung một lỗ hổng để dễ vá cùng lúc"
      ],
      "key": [
        2
      ],
      "source": "Ch13 Security engineering.pdf (Slide 57, 58)",
      "why": "Slide 57: phân tán tài sản để tấn công một hệ thống không làm mất toàn bộ dịch vụ; mỗi nền tảng có bảo vệ riêng và nên khác nhau. Đổi lại, phân tán làm chi phí bảo vệ tăng (slide 54).",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "4.4 Thiết kế hệ thống bảo mật",
      "q": "Ngân hàng yêu cầu vừa có mật khẩu vừa trả lời câu hỏi bí mật khi đăng nhập. Nguyên tắc thiết kế nào được áp dụng?",
      "options": [
        "Thiết kế để dễ triển khai",
        "Đặc tả định dạng đầu vào",
        "Phân khu tài sản",
        "Tránh điểm lỗi đơn"
      ],
      "key": [
        3
      ],
      "source": "Ch13 Security engineering.pdf (Slide 60, 61)",
      "why": "Slide 61: bảo đảm hỏng bảo mật chỉ xảy ra khi có nhiều hơn một lỗi trong thủ tục, ví dụ mật khẩu cộng câu hỏi xác thực. Phân khu tài sản là chia tài sản thành vùng, người dùng chỉ vào được phần mình cần.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "4.4 Thiết kế hệ thống bảo mật",
      "q": "Để tăng bảo mật, công ty buộc đổi mật khẩu 20 ký tự mỗi tuần. Nhân viên bắt đầu ghi mật khẩu ra giấy. Đánh giá nào đúng?",
      "options": [
        "Biện pháp tốt, vì ghi mật khẩu ra giấy là cách sao lưu được khuyến nghị",
        "Biện pháp tốt, vì mật khẩu càng dài và đổi càng nhiều thì luôn càng an toàn",
        "Biện pháp phản tác dụng, vì không cân bằng giữa bảo mật và tính dễ dùng",
        "Biện pháp vô hại, vì tính dễ dùng không liên quan đến bảo mật của hệ thống"
      ],
      "key": [
        2
      ],
      "source": "Ch13 Security engineering.pdf (Slide 46, 62)",
      "why": "Slide 62: tránh các thủ tục bảo mật khiến hệ thống khó dùng; đôi khi phải chấp nhận bảo mật yếu hơn để dễ dùng hơn. Người dùng thấy phiền sẽ tìm cách lách, làm bảo mật thực tế kém đi.",
      "bloom": 5,
      "lo": "L.O.1.2"
    },
    {
      "section": "4.4 Thiết kế hệ thống bảo mật",
      "q": "Bạn thiết kế bảo vệ phân lớp cho hồ sơ sinh viên. Cách bố trí nào đúng theo kiến trúc trong slide?",
      "options": [
        "Chỉ cần nền tảng: xác thực hệ thống; hai lớp còn lại để trống nhằm tăng tốc độ truy cập hồ sơ",
        "Nền tảng: xác thực hệ thống; ứng dụng: đăng nhập và phân quyền CSDL; bản ghi: mã hóa và phân quyền từng hồ sơ",
        "Nền tảng: mã hóa từng hồ sơ; ứng dụng: xác thực hệ thống; bản ghi: đăng nhập và phân quyền CSDL",
        "Nền tảng: đăng nhập và phân quyền CSDL; ứng dụng: mã hóa từng hồ sơ; bản ghi: xác thực hệ thống"
      ],
      "key": [
        1
      ],
      "source": "Ch13 Security engineering.pdf (Slide 55, 56)",
      "why": "Slide 56: platform level có xác thực, phân quyền hệ thống, quản lý toàn vẹn tệp; application level có đăng nhập, phân quyền CSDL, quản lý giao dịch, phục hồi CSDL; record level có phân quyền, mã hóa, toàn vẹn từng bản ghi.",
      "bloom": 6,
      "lo": "L.O.1.2"
    },
    {
      "section": "4.5 Kiểm thử & Đảm bảo bảo mật",
      "q": "Vì sao tăng độ tin cậy của chương trình cũng có thể tăng bảo mật?",
      "options": [
        "Vì nhiều lỗ hổng xuất phát từ lỗi lập trình, ví dụ không kiểm tra giới hạn mảng",
        "Vì chương trình tin cậy luôn được viết bằng ngôn ngữ mà kẻ tấn công không biết",
        "Vì hai thuộc tính này là một, chỉ khác nhau về tên gọi trong tài liệu",
        "Vì chương trình tin cậy không nhận đầu vào nào từ môi trường bên ngoài"
      ],
      "key": [
        0
      ],
      "source": "Ch13 Security engineering.pdf (Slide 65)",
      "why": "Slide 65: chương trình không kiểm tra giới hạn mảng vừa dễ sập, vừa dễ bị khai thác tràn bộ đệm. Java kiểm tra tự động nên không có lỗ hổng này; C và C++ thì không, nhưng vẫn được dùng nhiều vì hiệu năng.",
      "bloom": 4,
      "lo": "L.O.3.2"
    },
    {
      "section": "4.5 Kiểm thử & Đảm bảo bảo mật",
      "q": "Vì sao kiểm thử bảo mật thường khó hơn kiểm thử chức năng?",
      "options": [
        "Yêu cầu bảo mật thường là điều \"không được xảy ra\" nên khó kiểm tra hết, đồng thời kẻ tấn công thông minh và chủ động tìm lỗ hổng",
        "Kiểm thử bảo mật không thể sử dụng bất kỳ công cụ phân tích hay kiểm thử tự động nào",
        "Kiểm thử bảo mật chỉ làm được sau khi hệ thống đã bị tấn công",
        "Yêu cầu bảo mật không bao giờ được viết ra trong tài liệu"
      ],
      "key": [
        0
      ],
      "source": "Ch13 Security engineering.pdf (Slide 68)",
      "why": "Slide 68 nêu hai lý do chính khiến kiểm thử bảo mật khó hơn kiểm thử chức năng: yêu cầu bảo mật thường mang tính phủ định (\"không được xảy ra\") nên phải xét mọi đường tấn công, và kẻ tấn công thông minh, chủ động dò tìm lỗ hổng. Các phương án còn lại đều sai.",
      "bloom": 4,
      "lo": "L.O.3.2"
    },
    {
      "section": "4.5 Kiểm thử & Đảm bảo bảo mật",
      "q": "Công ty thuê một nhóm giả làm kẻ tấn công để tìm cách phá hệ thống. Đây là cách thẩm định nào?",
      "options": [
        "Phân tích bằng công cụ (Tool-based analysis)",
        "Kiểm thử dựa trên kinh nghiệm (Experience-based testing)",
        "Kiểm thử xâm nhập (Penetration testing)",
        "Kiểm chứng hình thức (Formal verification)"
      ],
      "key": [
        2
      ],
      "source": "Ch13 Security engineering.pdf (Slide 69)",
      "why": "Experience-based: rà soát theo các kiểu tấn công đã biết. Penetration: lập nhóm có mục tiêu phá bảo mật bằng cách mô phỏng tấn công. Tool-based: dùng công cụ như password checker. Formal: kiểm chứng theo đặc tả bảo mật hình thức.",
      "bloom": 3,
      "lo": "L.O.3.2"
    },
    {
      "section": "4.5 Kiểm thử & Đảm bảo bảo mật",
      "q": "Máy tính ở quầy lễ tân bị bỏ trống 2 giờ nhưng phiên đăng nhập vẫn mở. Câu nào trong danh sách kiểm tra bảo mật đã bị bỏ qua?",
      "options": [
        "Mọi tệp do ứng dụng tạo ra có quyền truy cập phù hợp không?",
        "Nếu có đặt mật khẩu, hệ thống có kiểm tra mật khẩu mạnh không?",
        "Đầu vào từ môi trường có luôn được kiểm tra theo đặc tả không?",
        "Hệ thống có tự đóng phiên sau một thời gian không hoạt động không?"
      ],
      "key": [
        3
      ],
      "source": "Ch13 Security engineering.pdf (Slide 70)",
      "why": "Mục 2 ở slide 70: phiên còn mở có thể cho phép truy cập trái phép qua máy không có người trông. Ba câu còn lại cũng nằm trong danh sách nhưng xử lý vấn đề khác.",
      "bloom": 3,
      "lo": "L.O.3.2"
    },
    {
      "section": "4.1 Khái niệm, Chiều & Cấp độ bảo mật",
      "q": "Kỹ nghệ bảo mật (security engineering) là gì?",
      "options": [
        "Công cụ, kỹ thuật và phương pháp để phát triển, bảo trì hệ thống chống được tấn công ác ý",
        "Quy trình tuyển chọn và đào tạo nhân viên bảo vệ cho phòng máy chủ của tổ chức",
        "Công cụ, kỹ thuật và phương pháp để hệ thống chạy nhanh hơn khi có rất nhiều người dùng",
        "Quy trình đánh giá mức độ hài lòng của người dùng về các tính năng của hệ thống"
      ],
      "key": [
        0
      ],
      "source": "Ch13 Security engineering.pdf (Slide 3)",
      "why": "Slide 3: là một lĩnh vực con của bảo mật máy tính nói chung, bao gồm cả giai đoạn bảo trì chứ không chỉ lúc phát triển.",
      "bloom": 1,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.3 Yêu cầu bảo mật & Misuse Cases",
      "q": "Trong phân tích tài sản của Mentcare, vì sao hồ sơ của một bệnh nhân thường có giá trị thấp nhưng tổn thất vẫn có thể đáng kể?",
      "options": [
        "Vì mỗi hồ sơ bị mất sẽ làm ngừng hoạt động của toàn bộ hệ thống thông tin",
        "Vì thiệt hại trực tiếp nhỏ, nhưng có thể mất uy tín, nhất là với bệnh nhân nổi tiếng",
        "Vì mọi hồ sơ bệnh nhân đều có giá trị cao như cơ sở dữ liệu bệnh nhân",
        "Vì chi phí mua lại một hồ sơ bệnh nhân từ nhà cung cấp là rất cao"
      ],
      "key": [
        1
      ],
      "source": "Ch13 Security engineering.pdf (Slide 36)",
      "why": "Slide 36: hệ thống thông tin và CSDL bệnh nhân có giá trị cao, tổn thất cao vì cần cho mọi buổi khám. Một hồ sơ riêng lẻ thường thấp, nhưng có thể cao với bệnh nhân được nhiều người biết đến.",
      "bloom": 4,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.3 Yêu cầu bảo mật & Misuse Cases",
      "q": "Trong use case \"Transfer data\", lễ tân chuyển dữ liệu từ Mentcare sang đâu, và cần điều kiện gì?",
      "options": [
        "Sang máy chủ dự phòng của Mentcare; phải chờ máy chủ chính ngừng hoạt động",
        "Sang máy cá nhân của lễ tân; không cần điều kiện gì vì là nhân viên của phòng khám",
        "Sang trang web công khai của bệnh viện; phải được tất cả bệnh nhân đồng ý trước",
        "Sang CSDL hồ sơ bệnh nhân chung của cơ quan y tế; phải có quyền truy cập phù hợp"
      ],
      "key": [
        3
      ],
      "source": "Ch13 Security engineering.pdf (Slide 41)",
      "why": "Slide 41: tác nhân là lễ tân và hệ thống hồ sơ bệnh nhân (PRS); dữ liệu gồm thông tin cá nhân hoặc tóm tắt chẩn đoán, điều trị. Lễ tân phải có quyền xem thông tin bệnh nhân và quyền trên PRS. Đây là use case mà misuse case \"Intercept transfer\" nhắm tới.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "4.4 Thiết kế hệ thống bảo mật",
      "q": "Quản lý nói: \"Cứ làm xong chức năng, bảo mật thêm sau\". Đánh giá nào đúng nhất?",
      "options": [
        "Không nên, vì rất khó làm một hệ thống không bảo mật trở nên bảo mật sau khi đã thiết kế",
        "Không nên, vì phải hoàn thành mọi phần bảo mật trước khi thu thập yêu cầu chức năng",
        "Nên làm, vì quyết định kiến trúc không ảnh hưởng gì đến bảo mật của hệ thống",
        "Nên làm, vì bảo mật chỉ là một lớp vỏ có thể gắn thêm vào hệ thống bất cứ lúc nào"
      ],
      "key": [
        0
      ],
      "source": "Ch13 Security engineering.pdf (Slide 45, 47)",
      "why": "Slide 45: bảo mật phải được thiết kế vào trong hệ thống. Slide 47: khi có thêm thông tin về nền tảng, kiến trúc, tổ chức dữ liệu, cần đánh giá rủi ro thiết kế để tìm lỗ hổng do chính các lựa chọn đó.",
      "bloom": 5,
      "lo": "L.O.1.2"
    },
    {
      "section": "4.4 Thiết kế hệ thống bảo mật",
      "q": "Quyết định nào sau đây KHÔNG nằm trong ba quyết định thiết kế ban đầu khi dùng COTS cho hệ thống Mentcare?",
      "options": [
        "Kiến trúc client–server truy cập qua trình duyệt web",
        "Đăng nhập bằng tên và mật khẩu",
        "Trình bày thông tin dưới dạng biểu mẫu web chỉnh sửa được",
        "Xác thực bằng dấu vân tay tại từng máy khách"
      ],
      "key": [
        3
      ],
      "source": "Ch13 Security engineering.pdf (Slide 51)",
      "why": "Slide 51 nêu ba quyết định thiết kế khi dùng COTS cho Mentcare: kiến trúc client–server qua trình duyệt web, đăng nhập bằng tên và mật khẩu, và trình bày thông tin dưới dạng biểu mẫu web chỉnh sửa được. Xác thực bằng dấu vân tay không nằm trong ba quyết định này.",
      "bloom": 1,
      "lo": "L.O.1.2"
    },
    {
      "section": "4.4 Thiết kế hệ thống bảo mật",
      "q": "Các hướng dẫn thiết kế bảo mật (security design guidelines) phục vụ hai mục đích chính nào?",
      "options": [
        "Quy định mức phạt cho người gây ra lỗ hổng và phân bổ ngân sách bảo mật",
        "Nâng cao nhận thức về bảo mật trong nhóm và làm cơ sở cho danh sách kiểm tra khi thẩm định hệ thống",
        "Tự động sinh mã nguồn bảo mật và loại bỏ nhu cầu thiết kế kiến trúc",
        "Thay thế hoàn toàn việc kiểm thử bảo mật và kiểm thử xâm nhập"
      ],
      "key": [
        1
      ],
      "source": "Ch13 Security engineering.pdf (Slide 59)",
      "why": "Slide 59 nêu rõ hai mục đích của hướng dẫn thiết kế bảo mật: nâng cao nhận thức về bảo mật để nhóm cân nhắc khi ra quyết định thiết kế, và làm cơ sở tạo danh sách kiểm tra (checklist) khi thẩm định hệ thống.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "4.5 Kiểm thử & Đảm bảo bảo mật",
      "q": "Trong các hướng dẫn lập trình tin cậy, hướng dẫn nào trực tiếp chống tấn công tràn bộ đệm trong chương trình C?",
      "options": [
        "Đặt thời gian chờ khi gọi thành phần ngoài",
        "Đặt tên cho mọi hằng số",
        "Kiểm tra giới hạn mảng",
        "Cung cấp khả năng khởi động lại"
      ],
      "key": [
        2
      ],
      "source": "Ch13 Security engineering.pdf (Slide 66)",
      "why": "Kẻ tấn công ghi vượt quá phần tử cuối của mảng để chèn mã thực thi. Kiểm tra giới hạn mảng chặn việc này. Slide 66 nhắc lại tám hướng dẫn tin cậy vì chúng cũng giúp tăng bảo mật.",
      "bloom": 3,
      "lo": "L.O.3.2"
    },
    {
      "section": "5.1 Khái niệm & Giả định Kỹ nghệ phục hồi",
      "q": "Kỹ nghệ phục hồi dựa trên giả định nào?",
      "options": [
        "Hỏng hóc chỉ do lỗi kỹ thuật, không do người vận hành hay tấn công",
        "Không thể tránh được mọi hỏng hóc, nên cần giới hạn chi phí hỏng hóc và phục hồi",
        "Có thể loại bỏ mọi hỏng hóc nếu áp dụng đủ kỹ thuật lập trình tin cậy",
        "Hệ thống phục hồi tốt thì không cần áp dụng kỹ nghệ độ tin cậy nữa"
      ],
      "key": [
        1
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 5)",
      "why": "Slide 5: giả định thứ nhất là không thể tránh hết hỏng hóc. Giả định thứ hai: các thực hành độ tin cậy tốt đã được dùng để giảm lỗi kỹ thuật, nên phục hồi chú trọng hỏng hóc do sự kiện bên ngoài như lỗi vận hành hoặc tấn công mạng.",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "5.1 Khái niệm & Giả định Kỹ nghệ phục hồi",
      "q": "Hệ thống bán vé bị tấn công. Nhóm đã cho chạy lại chức năng mua vé, nhưng báo cáo và tìm kiếm nâng cao còn tắt. Sau đó họ khôi phục nốt các chức năng còn lại. Bước cuối cùng này là gì?",
      "options": [
        "Phục hồi (Recovery)",
        "Kháng cự (Resistance)",
        "Khôi phục đầy đủ (Reinstatement)",
        "Nhận diện (Recognition)"
      ],
      "key": [
        2
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 6, 7)",
      "why": "Recovery khôi phục nhanh các dịch vụ quan trọng (mua vé). Reinstatement khôi phục toàn bộ dịch vụ để hệ thống hoạt động bình thường trở lại.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "5.1 Khái niệm & Giả định Kỹ nghệ phục hồi",
      "q": "Theo hình \"Resilience activities\", nếu tấn công bị đẩy lùi ở giai đoạn kháng cự thì hệ thống chuyển sang đâu?",
      "options": [
        "Chuyển sang giai đoạn phục hồi để sửa chữa hệ thống",
        "Trở về trạng thái hoạt động bình thường, tiếp tục nhận diện",
        "Chuyển sang giai đoạn khôi phục đầy đủ phần mềm và dữ liệu",
        "Dừng hẳn hệ thống để điều tra nguyên nhân tấn công"
      ],
      "key": [
        1
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 7)",
      "why": "Mũi tên \"Attack repelled\" quay về Recognition với trạng thái hoạt động bình thường. Chỉ khi \"Attack successful\" thì mới sang Recovery, và khi \"Repair complete\" thì sang Reinstatement.",
      "bloom": 4,
      "lo": "L.O.1.1"
    },
    {
      "section": "5.2 An ninh mạng (Cybersecurity) & Lập kế hoạch phục hồi",
      "q": "Mã độc mã hóa toàn bộ dữ liệu của công ty khiến nhân viên hợp lệ không mở được tệp, nhưng dữ liệu không bị sao chép ra ngoài. Mối đe dọa nào nổi bật nhất?",
      "options": [
        "Đe dọa tính bí mật của tài sản",
        "Đe dọa tính riêng tư của khách hàng",
        "Đe dọa tính dễ dùng của hệ thống",
        "Đe dọa tính sẵn sàng của tài sản"
      ],
      "key": [
        3
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 11)",
      "why": "Slide 11: đe dọa sẵn sàng là ngăn người dùng hợp lệ dùng tài sản. Đe dọa bí mật là dữ liệu bị lộ cho người không được phép, ở đây chưa xảy ra. Mã độc này cũng làm hỏng dữ liệu nên có ảnh hưởng tính toàn vẹn, nhưng phương án đó không có trong danh sách.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "5.2 An ninh mạng (Cybersecurity) & Lập kế hoạch phục hồi",
      "q": "Biện pháp nào xem xét gói tin đi vào mạng rồi cho qua hoặc chặn theo quy tắc của tổ chức?",
      "options": [
        "Tường lửa (Firewall)",
        "Xác thực (Authentication)",
        "Mã hóa (Encryption)",
        "Dự phòng (Redundancy)"
      ],
      "key": [
        0
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 12)",
      "why": "Slide 12: xác thực là người dùng chứng minh được phép truy cập; mã hóa là biến đổi dữ liệu để người không được phép không đọc được; tường lửa lọc gói tin theo quy tắc.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "5.2 An ninh mạng (Cybersecurity) & Lập kế hoạch phục hồi",
      "q": "Duy trì bản sao dữ liệu trên hệ thống riêng và xác thực nhiều bước đa dạng lần lượt phục vụ hoạt động phục hồi nào?",
      "options": [
        "Kháng cự; phục hồi và khôi phục đầy đủ",
        "Phục hồi và khôi phục đầy đủ; kháng cự",
        "Kháng cự; nhận diện",
        "Nhận diện; kháng cự"
      ],
      "key": [
        1
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 13)",
      "why": "Slide 13: bản sao dữ liệu giúp phục hồi sau khi tấn công thành công. Xác thực nhiều bước chống tấn công mật khẩu, là biện pháp kháng cự.",
      "bloom": 4,
      "lo": "L.O.1.1"
    },
    {
      "section": "5.2 An ninh mạng (Cybersecurity) & Lập kế hoạch phục hồi",
      "q": "Trong lập kế hoạch phục hồi, công ty chia tài sản thành \"thiết yếu\", \"quan trọng\", \"hữu ích\" theo mức cần thiết cho hoạt động bình thường. Đây là bước nào?",
      "options": [
        "Kháng cự mối đe dọa",
        "Phục hồi tài sản",
        "Xác định mối đe dọa",
        "Phân loại tài sản"
      ],
      "key": [
        3
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 15, 16)",
      "why": "Slide 15: asset classification xem xét phần cứng, phần mềm và con người rồi phân loại theo mức thiết yếu. Bước kế tiếp là xác định mối đe dọa cho từng tài sản, ít nhất là tài sản quan trọng.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "5.3 Phục hồi kỹ thuật – xã hội & Mô hình Swiss Cheese",
      "q": "Trong mô hình phô mai Thụy Sĩ, vì sao bốn lớp phòng thủ giống hệt nhau kém hiệu quả hơn bốn lớp khác loại?",
      "options": [
        "Vì các lỗ hổng dễ nằm cùng vị trí, nên dễ thẳng hàng",
        "Vì lớp giống nhau thì không phát hiện được lỗi của con người",
        "Vì mô hình chỉ cho phép dùng mỗi loại lớp đúng một lần",
        "Vì các lớp giống nhau luôn có nhiều lỗ hổng hơn lớp khác loại"
      ],
      "key": [
        0
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 18, 20, 22)",
      "why": "Slide 22: dùng các loại rào chắn đa dạng để lỗ hổng nằm ở những chỗ khác nhau, giảm khả năng thẳng hàng. Hỏng hóc xảy ra khi các lỗ thẳng hàng và mọi lớp đều thất bại.",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.3 Phục hồi kỹ thuật – xã hội & Mô hình Swiss Cheese",
      "q": "Trong một tai nạn y tế: điều dưỡng đọc nhầm liều, máy không cảnh báo vì tính năng cảnh báo bị tắt từ lâu. Yếu tố nào là \"điều kiện tiềm ẩn\" (latent condition)?",
      "options": [
        "Điều dưỡng đọc nhầm liều",
        "Bệnh nhân bị tiêm sai liều",
        "Tính năng cảnh báo bị tắt từ lâu",
        "Bác sĩ ghi liều vào đơn thuốc"
      ],
      "key": [
        2
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 20, 22)",
      "why": "Hình ở slide 20: lỗi con người là hỏng hóc chủ động (active failure), khởi đầu chuỗi sự kiện; điều kiện tiềm ẩn là lỗ hổng có sẵn trong các lớp phòng thủ. Giảm số lượng và kích thước điều kiện tiềm ẩn là một cách tăng khả năng phục hồi.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.3 Phục hồi kỹ thuật – xã hội & Mô hình Swiss Cheese",
      "q": "Bạn thiết kế phòng thủ chống chuyển khoản nhầm số tiền lớn. Tổ hợp nào đúng tinh thần \"nhiều lớp và đa dạng\"?",
      "options": [
        "Mua máy chủ mạnh gấp bốn lần để giao dịch được xử lý nhanh hơn và ít bị nghẽn hơn",
        "Yêu cầu nhân viên cẩn thận hơn và trừ lương nếu có giao dịch bị chuyển nhầm số tiền",
        "Hiện cùng một hộp thoại \"Bạn có chắc không?\" bốn lần liên tiếp trước khi chuyển tiền",
        "Kiểm tra hạn mức tự động, hiện lại tên người nhận để xác nhận, người thứ hai duyệt, đối soát cuối ngày"
      ],
      "key": [
        3
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 18, 19, 22)",
      "why": "Cần cả lớp kỹ thuật lẫn lớp kỹ thuật – xã hội, mỗi lớp bắt lỗi theo cách khác nhau. Bốn hộp thoại giống nhau có lỗ hổng ở cùng một chỗ, vì người dùng bấm theo thói quen. Trừ lương không tạo thêm lớp phòng thủ và dễ khiến người ta giấu lỗi.",
      "bloom": 6,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.4 Thiết kế hệ thống phục hồi & Phân tích khả năng sống sót",
      "q": "Trong hệ thống điều phối xe cứu thương, dịch vụ nào là dịch vụ quan trọng (critical service)?",
      "options": [
        "In báo cáo tiêu thụ nhiên liệu",
        "Quản lý lịch nghỉ phép của tài xế",
        "Nhận cuộc gọi và điều xe cứu thương",
        "Thống kê số cuộc gọi trong tháng"
      ],
      "key": [
        2
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 24)",
      "why": "Slide 24: dịch vụ quan trọng là phần cho phép hệ thống thực hiện mục đích chính. Ví dụ cách hỗ trợ nhận diện: watchdog timer phát hiện hệ thống không phản hồi sự kiện.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.4 Thiết kế hệ thống phục hồi & Phân tích khả năng sống sót",
      "q": "Trong phân tích hệ thống có khả năng sống sót, \"điểm yếu\" (softspot) cần được ưu tiên là thành phần nào?",
      "options": [
        "Thành phần thiết yếu nhưng không thể bị tấn công",
        "Thành phần vừa thiết yếu vừa có thể bị tấn công làm tổn hại",
        "Thành phần được viết lâu nhất trong toàn bộ hệ thống",
        "Thành phần dễ bị tấn công nhưng không ảnh hưởng dịch vụ nào"
      ],
      "key": [
        1
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 26)",
      "why": "Slide 26: \"essential and compromisable\". Với các thành phần này, cần xác định chiến lược dựa trên kháng cự, nhận diện và phục hồi. Một thành phần chỉ thiết yếu hoặc chỉ dễ bị tấn công thì ít cấp bách hơn.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.4 Thiết kế hệ thống phục hồi & Phân tích khả năng sống sót",
      "q": "Trong hình các luồng công việc của kỹ nghệ phục hồi, điểm xuất phát chung là gì?",
      "options": [
        "Xác định yêu cầu phục hồi của nghiệp vụ",
        "Khôi phục hệ thống từ bản sao lưu gần nhất",
        "Lập kế hoạch kiểm thử khả năng phục hồi",
        "Mua phần mềm bảo mật mới cho hệ thống"
      ],
      "key": [
        0
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 28, 29)",
      "why": "Slide 28: \"Identify business resilience requirements\" rồi mới tách thành các luồng: khôi phục đầy đủ, nhận diện và kháng cự, phục hồi, kiểm thử. Slide 42 cũng nhấn mạnh đây là điểm bắt đầu.",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.4 Thiết kế hệ thống phục hồi & Phân tích khả năng sống sót",
      "q": "Với sự kiện \"máy khách nhiễm mã độc\" trong Mentcare, biện pháp nào thuộc nhóm nhận diện (recognition)?",
      "options": [
        "Tự động quét mã độc khi khởi động và có kênh để người dùng báo hành vi bất thường của máy",
        "Vô hiệu hóa cổng USB trên máy khách",
        "Cài đặt tường lửa và hạn chế quyền cài đặt phần mềm của người dùng",
        "Tổ chức hội thảo nâng cao nhận thức bảo mật cho nhân viên"
      ],
      "key": [
        0
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 35)",
      "why": "Theo slide 35, nhận diện (recognition) là phát hiện dấu hiệu hệ thống bị nhiễm mã độc, gồm tự động quét mã độc khi khởi động và kênh cho người dùng báo hành vi bất thường. Các biện pháp còn lại thuộc nhóm kháng cự (resistance) nhằm giảm khả năng bị nhiễm.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.4 Thiết kế hệ thống phục hồi & Phân tích khả năng sống sót",
      "q": "So với kiến trúc client–server ban đầu, kiến trúc phục hồi của Mentcare cho phép bác sĩ tiếp tục làm việc khi mất máy chủ nhờ điều gì?",
      "options": [
        "Máy chủ tự sửa phần cứng của mình mà không cần khởi động lại",
        "Máy khách giữ toàn bộ CSDL bệnh nhân của mọi phòng khám",
        "Máy khách giữ hồ sơ tóm tắt và có thể trao đổi trực tiếp với nhau",
        "Mọi dữ liệu được chuyển sang giấy vào đầu mỗi buổi khám"
      ],
      "key": [
        2
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 31, 36, 37)",
      "why": "Slide 37: hồ sơ tóm tắt lưu cục bộ; các máy trao đổi qua mạng hoặc mạng tạo từ điện thoại; máy chủ dự phòng có thể thay máy chính. Chỉ tải hồ sơ của bệnh nhân có lịch khám để hạn chế rủi ro lộ thông tin.",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.4 Thiết kế hệ thống phục hồi & Phân tích khả năng sống sót",
      "q": "Phòng khám muốn mỗi máy tính xách tay giữ hồ sơ tóm tắt của toàn bộ bệnh nhân để \"phục hồi tốt hơn\". Đánh giá nào đúng nhất?",
      "options": [
        "Không nên: rủi ro lộ thông tin tăng; chỉ tải hồ sơ của bệnh nhân có lịch, mã hóa đĩa và xóa sau buổi khám",
        "Nên làm: càng nhiều bản sao thì tính sẵn sàng càng cao, và tính bí mật không bị ảnh hưởng gì",
        "Nên làm: chỉ cần đặt mật khẩu màn hình thì mọi hồ sơ trên máy đều an toàn trước kẻ tấn công",
        "Không nên: việc giữ bản sao trên máy khách không giúp ích gì khi máy chủ ngừng hoạt động"
      ],
      "key": [
        0
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 40)",
      "why": "Slide 40 nêu bốn biện pháp: chỉ tải hồ sơ của bệnh nhân có lịch, mã hóa đĩa, xóa an toàn cuối buổi, mã hóa giao dịch mạng. Đây là đánh đổi giữa sẵn sàng và bí mật.",
      "bloom": 5,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.4 Thiết kế hệ thống phục hồi & Phân tích khả năng sống sót",
      "q": "Nhật ký giao dịch (transaction log) có vai trò gì khi khôi phục CSDL từ bản sao lưu?",
      "options": [
        "Phát hiện người dùng đặt mật khẩu quá yếu",
        "Mã hóa bản sao lưu trước khi gửi qua mạng",
        "Tăng tốc độ truy vấn trong giờ cao điểm",
        "Cập nhật bản sao lưu với các thay đổi gần đây"
      ],
      "key": [
        3
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 38)",
      "why": "Slide 38: kiểm tra toàn vẹn chạy nền; nếu phát hiện dữ liệu hỏng thì khôi phục từ bản sao lưu; nhật ký giao dịch giúp cập nhật các thay đổi sau thời điểm sao lưu.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.3 Phục hồi kỹ thuật – xã hội & Mô hình Swiss Cheese",
      "q": "Theo cách tiếp cận hệ thống, kỹ sư nên giả định điều gì về lỗi con người?",
      "options": [
        "Lỗi con người sẽ hết nếu người vận hành được đào tạo đủ lâu",
        "Lỗi con người sẽ xảy ra, nên phải thiết kế các lớp phòng thủ và rào chắn",
        "Lỗi con người không ảnh hưởng đến hệ thống được tự động hóa",
        "Lỗi con người chỉ do bất cẩn, nên chỉ cần kỷ luật người gây ra lỗi"
      ],
      "key": [
        1
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 17)",
      "why": "Slide 17: để tăng khả năng phục hồi, nhà thiết kế phải nghĩ về các hàng rào chống lỗi con người. Cách tiếp cận cá nhân (đổ lỗi, kỷ luật) khiến người ta che giấu sự cố và không sửa được nguyên nhân hệ thống.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.4 Thiết kế hệ thống phục hồi & Phân tích khả năng sống sót",
      "q": "Đặc điểm nào sau đây KHÔNG đúng với hệ thống Mentcare?",
      "options": [
        "Tự kê đơn thuốc mà không cần bác sĩ",
        "Hỗ trợ nhân viên y tế điều trị bệnh nhân có vấn đề sức khỏe tâm thần",
        "Có kiểm tra để đánh dấu bệnh nhân có thể nguy hiểm hoặc tự gây hại",
        "Dựa trên kiến trúc client–server"
      ],
      "key": [
        0
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 30)",
      "why": "Slide 30: Mentcare là hệ thống client–server hỗ trợ nhân viên y tế điều trị bệnh nhân sức khỏe tâm thần và đánh dấu bệnh nhân có thể nguy hiểm/tự gây hại. Mentcare chỉ cung cấp thông tin và hồ sơ khám, không tự kê đơn thuốc thay bác sĩ.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.4 Thiết kế hệ thống phục hồi & Phân tích khả năng sống sót",
      "q": "Cặp tài sản nào sau đây của Mentcare cần thiết cho dịch vụ cảnh báo bệnh nhân có thể nguy hiểm?",
      "options": [
        "Bộ quy tắc xác định bệnh nhân có thể nguy hiểm và phần mềm máy khách làm nổi bật các bệnh nhân đó",
        "Trang tin công khai của bệnh viện và hệ thống quản lý bãi đỗ xe",
        "Hệ thống chấm công nhân sự và phần mềm kế toán nội bộ",
        "Máy in hóa đơn của phòng khám và bảng hiển thị số thứ tự thanh toán"
      ],
      "key": [
        0
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 33)",
      "why": "Slide 33 liệt kê các tài sản cần cho dịch vụ cảnh báo bệnh nhân nguy hiểm gồm: CSDL bệnh nhân, máy chủ CSDL, mạng, máy tính nhân viên, bộ quy tắc nhận biết bệnh nhân nguy hiểm và phần mềm máy khách hiển thị cảnh báo. Các phương án còn lại đều là tài sản không liên quan đến dịch vụ này.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "5.4 Thiết kế hệ thống phục hồi & Phân tích khả năng sống sót",
      "q": "Kẻ xấu sửa bộ quy tắc định nghĩa \"bệnh nhân nguy hiểm\". Vì sao đây là sự kiện bất lợi nghiêm trọng dù hệ thống vẫn chạy?",
      "options": [
        "Bản sao lưu CSDL sẽ tự bị xóa khi quy tắc bị thay đổi nên không thể phục hồi",
        "Dịch vụ cảnh báo cho kết quả sai mà không ai biết, có thể gây hại cho người khác",
        "Các máy khách sẽ tự động bị nhiễm mã độc ngay khi có người đăng nhập vào",
        "Máy chủ CSDL sẽ lập tức ngừng hoạt động nên bác sĩ không xem được hồ sơ"
      ],
      "key": [
        1
      ],
      "source": "Ch14 Resilience engineering.pdf (Slide 34)",
      "why": "Slide 34 xếp việc làm hỏng CSDL hoặc bộ quy tắc, dù cố ý hay vô tình, là sự kiện bất lợi. Đây là đe dọa tính toàn vẹn, khó nhận ra hơn mất máy chủ, nên cần kiểm tra toàn vẹn tự động.",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Đặc điểm nào sau đây KHÔNG đúng với phát triển phần mềm nhanh (rapid software development)?",
      "options": [
        "Hệ thống được phát triển thành chuỗi phiên bản có các bên liên quan đánh giá",
        "Mỗi phiên bản phải có bộ tài liệu thiết kế hoàn chỉnh trước khi viết mã",
        "Đặc tả, thiết kế và hiện thực đan xen nhau",
        "Dùng nhiều công cụ hỗ trợ, ví dụ kiểm thử tự động"
      ],
      "key": [
        1
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 3, 4)",
      "why": "Slide 4 nêu các đặc điểm của phát triển phần mềm nhanh: đặc tả, thiết kế và hiện thực đan xen; phát triển theo chuỗi phiên bản có các bên liên quan đánh giá; dùng nhiều công cụ hỗ trợ và tài liệu tối thiểu. Yêu cầu bộ tài liệu thiết kế hoàn chỉnh trước khi viết mã thuộc cách làm theo kế hoạch (plan-driven).",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Một nhóm lặp qua lại giữa yêu cầu, thiết kế và viết mã, rồi thương lượng với khách hàng để quyết định đầu ra ngay trong lúc phát triển. Đây là cách tiếp cận nào?",
      "options": [
        "Phát triển hướng tái sử dụng",
        "Phát triển plan-driven",
        "Phát triển agile",
        "Mô hình thác nước"
      ],
      "key": [
        2
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 6)",
      "why": "Slide 6: trong agile, các hoạt động đan xen và đầu ra được quyết định qua thương lượng khi phát triển. Plan-driven thì lập trước đầu ra của từng giai đoạn. Lưu ý: plan-driven không nhất thiết là thác nước, vì vẫn có thể theo kế hoạch mà tăng dần.",
      "bloom": 3,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Câu \"Đề cao phần mềm chạy được hơn tài liệu đầy đủ\" trong Tuyên ngôn Agile nên hiểu thế nào?",
      "options": [
        "Phần mềm chạy được là đủ, không cần kiểm thử hay bảo trì",
        "Tài liệu chỉ được viết sau khi phần mềm đã ngừng hoạt động",
        "Dự án agile không được viết bất kỳ tài liệu nào cho khách hàng",
        "Tài liệu vẫn có giá trị, nhưng phần mềm chạy được có giá trị hơn"
      ],
      "key": [
        3
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 9)",
      "why": "Tuyên ngôn viết: vế bên phải vẫn có giá trị, nhưng chúng tôi coi trọng vế bên trái hơn. Đây là lỗi hiểu nhầm phổ biến nhất về agile.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Nhóm quyết định xóa một lớp trừu tượng không ai dùng để mã dễ sửa hơn. Việc này theo nguyên lý agile nào?",
      "options": [
        "Duy trì sự đơn giản (Maintain simplicity)",
        "Con người, không phải quy trình (People not process)",
        "Khách hàng tham gia (Customer involvement)",
        "Bàn giao tăng dần (Incremental delivery)"
      ],
      "key": [
        0
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 10)",
      "why": "Năm nguyên lý ở slide 10: khách hàng tham gia, bàn giao tăng dần, con người hơn quy trình, đón nhận thay đổi, duy trì sự đơn giản. Nguyên lý \"duy trì sự đơn giản\" yêu cầu chủ động loại bỏ độ phức tạp trong cả phần mềm lẫn quy trình.",
      "bloom": 3,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Phương pháp Agile đặc biệt phù hợp với nhóm dự án nào sau đây?",
      "options": [
        "Hệ thống lớn do nhiều công ty ở nhiều nước cùng làm theo hợp đồng cố định",
        "Sản phẩm cỡ nhỏ hoặc vừa để bán, hoặc hệ thống nội bộ tổ chức có khách hàng cam kết tham gia và ít ràng buộc bên ngoài",
        "Hệ thống nhúng quy mô lớn đòi hỏi đặc tả hình thức toàn diện và khóa cứng yêu cầu ngay từ đầu",
        "Hệ thống an toàn tối quan trọng, phải có phân tích và chứng nhận đầy đủ trước khi triển khai"
      ],
      "key": [
        1
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 11)",
      "why": "Slide 11 nêu hai loại dự án Agile phù hợp nhất: sản phẩm cỡ nhỏ/vừa để bán và hệ thống phát triển nội bộ tổ chức có khách hàng cam kết tham gia, ít ràng buộc bên ngoài. Các hệ thống an toàn tối quan trọng, khóa cứng yêu cầu hay phân tán nhiều tổ chức thường cần cách tiếp cận theo kế hoạch.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Trong XP, chu kỳ nào là đúng?",
      "options": [
        "Xây một bản mới mỗi tuần, giao phần tăng cho khách khoảng sáu tháng một lần",
        "Có thể xây nhiều bản mới mỗi ngày, giao phần tăng cho khách khoảng hai tuần một lần",
        "Xây một bản mới mỗi tháng, giao phần tăng cho khách vào cuối dự án",
        "Xây nhiều bản mới mỗi ngày, giao phần tăng cho khách mỗi quý một lần"
      ],
      "key": [
        1
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 13)",
      "why": "Slide 13: phiên bản mới có thể được build nhiều lần mỗi ngày, phần tăng giao cho khách mỗi hai tuần, và mọi kiểm thử phải chạy cho mỗi bản build; bản build chỉ được nhận nếu tất cả kiểm thử qua.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Sau bước \"chọn user story cho lần phát hành\", chu kỳ phát hành XP làm gì tiếp theo?",
      "options": [
        "Chia story thành các công việc (task)",
        "Đánh giá hệ thống đã bàn giao",
        "Phát hành phần mềm cho khách hàng",
        "Tích hợp và kiểm thử phần mềm"
      ],
      "key": [
        0
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 14)",
      "why": "Hình ở slide 14: chọn story → chia thành task → lập kế hoạch phát hành → phát triển/tích hợp/kiểm thử → phát hành → đánh giá hệ thống → quay lại chọn story.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Một lập trình viên vừa sửa lỗi trong mô-đun do người khác viết mà không cần xin phép ai. Thực hành XP nào cho phép việc này?",
      "options": [
        "Khách hàng tại chỗ (On-site customer)",
        "Phát hành nhỏ (Small releases)",
        "Nhịp độ bền vững (Sustainable pace)",
        "Sở hữu tập thể (Collective ownership)"
      ],
      "key": [
        3
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 15, 16)",
      "why": "Sở hữu tập thể: các cặp làm trên mọi phần của hệ thống, ai cũng chịu trách nhiệm về toàn bộ mã và được sửa bất cứ chỗ nào. Nhịp độ bền vững nói về không làm thêm giờ quá nhiều.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Vì sao XP không chấp nhận làm thêm giờ với khối lượng lớn?",
      "options": [
        "Vì luật lao động ở mọi nước đều cấm lập trình viên làm thêm",
        "Vì hệ thống tích hợp liên tục chỉ chạy trong giờ làm việc",
        "Vì thường làm giảm chất lượng mã và năng suất về trung hạn",
        "Vì khách hàng tại chỗ chỉ có mặt trong giờ hành chính"
      ],
      "key": [
        2
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 16)",
      "why": "Slide 16, thực hành \"Sustainable pace\": làm thêm nhiều thường làm giảm chất lượng mã và năng suất trung hạn, chứ không tăng tốc như mong muốn.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Trong thực tế, nhiều tổ chức áp dụng XP theo cách nào?",
      "options": [
        "Dùng XP sau khi đã hoàn thành thiết kế chi tiết theo thác nước",
        "Dùng XP cho phần quản lý và Scrum cho phần kỹ thuật lập trình",
        "Dùng nguyên vẹn toàn bộ XP vì các thực hành không tách rời được",
        "Dùng một số thực hành của XP kết hợp với phương pháp quản lý như Scrum"
      ],
      "key": [
        3
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 18)",
      "why": "Slide 18: XP nặng về kỹ thuật, khó ghép với cách quản lý của đa số tổ chức, nên ít dùng nguyên bản. Các thực hành được giữ lại: user story, tái cấu trúc, kiểm thử trước, lập trình cặp. Tránh nhầm: Scrum mới là phần quản lý, XP là phần kỹ thuật.",
      "bloom": 2,
      "lo": "L.O.4.1"
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Với story \"Kê đơn thuốc\", mục \"Kiểm tra liều dùng nằm trong khoảng cho phép, nếu ngoài khoảng thì báo lỗi\" được gọi là gì trong XP?",
      "options": [
        "Phần tăng (increment), đã sẵn sàng giao cho người dùng",
        "Thẻ công việc (task card), cơ sở để ước lượng chi phí và lịch",
        "Một user story mới, phải do khách hàng tự hiện thực",
        "Bản mẫu dùng một lần, sẽ bị bỏ sau khi trình diễn"
      ],
      "key": [
        1
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 19, 21)",
      "why": "Nhóm phát triển chia story thành các task hiện thực (slide 19, ví dụ ở slide 21). Task là cơ sở để ước lượng lịch và chi phí; khách hàng chọn story theo ưu tiên và ước lượng.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Việc làm nào sau đây KHÔNG phải là tái cấu trúc mã nguồn (refactoring)?",
      "options": [
        "Thêm chức năng xuất báo cáo mà khách hàng vừa yêu cầu",
        "Đổi tên thuộc tính và phương thức cho dễ hiểu hơn",
        "Thay đoạn mã viết sẵn bằng lời gọi tới hàm trong thư viện",
        "Tổ chức lại cây kế thừa để bỏ mã trùng lặp"
      ],
      "key": [
        0
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 23, 24)",
      "why": "Slide 23–24: tái cấu trúc (refactoring) là cải thiện cấu trúc bên trong của mã (như đổi tên cho dễ hiểu, thay mã tự viết bằng hàm thư viện, tổ chức lại cây kế thừa để bỏ mã trùng lặp) mà không thay đổi hành vi bên ngoài. Thêm chức năng xuất báo cáo mới làm thay đổi hành vi hệ thống nên không phải refactoring.",
      "bloom": 3,
      "lo": "L.O.4.1"
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Vì sao tái cấu trúc làm giảm nhu cầu viết tài liệu?",
      "options": [
        "Vì sau khi tái cấu trúc thì không ai cần đọc mã nữa",
        "Vì công cụ tái cấu trúc tự sinh ra tài liệu người dùng",
        "Vì mã có cấu trúc tốt và rõ ràng thì dễ hiểu hơn",
        "Vì tái cấu trúc chuyển toàn bộ tài liệu vào bộ kiểm thử"
      ],
      "key": [
        2
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 23)",
      "why": "Slide 23: tái cấu trúc làm phần mềm dễ hiểu hơn nên giảm nhu cầu tài liệu, và thay đổi cũng dễ hơn. Tuy vậy, một số thay đổi đòi hỏi tái cấu trúc kiến trúc, và việc này tốn kém hơn nhiều.",
      "bloom": 4,
      "lo": "L.O.4.1"
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Đặc điểm nào sau đây KHÔNG thuộc về kiểm thử trong Extreme Programming (XP)?",
      "options": [
        "Người dùng tham gia viết và thẩm định kiểm thử",
        "Phát triển kiểm thử tăng dần từ kịch bản",
        "Chạy kiểm thử thủ công một lần trước khi phát hành",
        "Viết kiểm thử trước khi viết mã"
      ],
      "key": [
        2
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 25)",
      "why": "Slide 25 nêu 4 đặc điểm kiểm thử trong XP: viết kiểm thử trước khi viết mã, phát triển kiểm thử tăng dần từ kịch bản, người dùng tham gia viết/thẩm định kiểm thử, và dùng bộ chạy kiểm thử tự động cho mỗi bản phát hành — trái ngược với việc chỉ chạy kiểm thử thủ công một lần trước khi phát hành.",
      "bloom": 1,
      "lo": "L.O.3.1"
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Vì sao viết kiểm thử trước giúp làm rõ yêu cầu?",
      "options": [
        "Muốn viết được kiểm thử thì phải hiểu chính xác chức năng cần làm gì với từng đầu vào",
        "Mã được sinh tự động từ kiểm thử nên lập trình viên không cần đọc yêu cầu",
        "Khách hàng không cần nêu yêu cầu nữa vì kiểm thử đã thay thế hoàn toàn",
        "Kiểm thử viết trước luôn chạy qua nên chứng tỏ yêu cầu đã đúng"
      ],
      "key": [
        0
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 26)",
      "why": "Slide 26: viết kiểm thử trước mã làm rõ các yêu cầu cần hiện thực. Khi phải ghi đầu vào và kết quả mong đợi, những chỗ mơ hồ sẽ lộ ra. Tránh nhầm: kiểm thử viết trước ban đầu sẽ thất bại vì chưa có mã.",
      "bloom": 4,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Bộ kiểm thử \"Kiểm tra liều\" có đầu vào là liều đơn (mg) và số lần mỗi ngày. Liều đơn tối đa 50 mg, tổng tối đa 150 mg/ngày. Bộ đầu vào nào kiểm tra trường hợp \"liều đơn đúng nhưng số lần quá nhiều\"?",
      "options": [
        "40 mg, 3 lần/ngày",
        "70 mg, 3 lần/ngày",
        "60 mg, 2 lần/ngày",
        "40 mg, 5 lần/ngày"
      ],
      "key": [
        3
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 28)",
      "why": "40 mg ≤ 50 mg nên liều đơn đúng; 40 × 5 = 200 mg > 150 mg nên vượt tổng do số lần quá nhiều. Các phương án khác: 60 và 70 mg sai ngay ở liều đơn; 40 × 3 = 120 mg là trường hợp hợp lệ.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Nhóm báo cáo: \"Kiểm thử đạt 100% nên phần mềm không còn lỗi\". Đánh giá nào đúng nhất?",
      "options": [
        "Chưa chắc, vì khó biết bộ kiểm thử đã đầy đủ và có thể thiếu các trường hợp ngoại lệ",
        "Đúng, vì trong XP mọi kiểm thử đều phải qua trước khi nhận bản build",
        "Đúng, vì kiểm thử viết trước mã nên luôn bao phủ mọi đường chạy",
        "Sai, vì kiểm thử tự động không phát hiện được lỗi chức năng nào"
      ],
      "key": [
        0
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 30)",
      "why": "Slide 30: lập trình viên có thể viết kiểm thử thiếu, một số kiểm thử rất khó viết tăng dần, và khó đánh giá độ đầy đủ của bộ kiểm thử. Kiểm thử qua hết chỉ cho biết những trường hợp đã thử là đúng.",
      "bloom": 5,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.2 Kỹ thuật phát triển Agile (XP)",
      "q": "Trong lập trình cặp, các cặp được tổ chức thế nào?",
      "options": [
        "Luôn gồm một trưởng nhóm và một người mới vào",
        "Luôn gồm một lập trình viên và một khách hàng",
        "Ghép cặp linh động để mọi thành viên đều từng làm việc với nhau",
        "Cố định suốt dự án để hai người hiểu nhau hơn"
      ],
      "key": [
        2
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 32)",
      "why": "Slide 32: các cặp được tạo động, giúp chia sẻ kiến thức và giảm rủi ro khi có người rời nhóm. Hai người ngồi cùng một máy để phát triển phần mềm.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.3 Quản trị dự án Agile & Scrum",
      "q": "Vì sao quản lý dự án agile cần cách làm khác với quản lý theo kế hoạch?",
      "options": [
        "Dự án agile phải có kế hoạch chi tiết hơn cho từng người",
        "Phải thích ứng với phát triển tăng dần và phát huy điểm mạnh của phương pháp agile",
        "Dự án agile luôn có quy mô nhỏ hơn mười ngày công",
        "Dự án agile không có ngân sách nên không cần người quản lý"
      ],
      "key": [
        1
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 34)",
      "why": "Slide 34: cách chuẩn là theo kế hoạch, nêu rõ giao gì, khi nào, ai làm. Quản lý agile phải phù hợp với phát triển tăng dần và các thực hành của agile.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.3 Quản trị dự án Agile & Scrum",
      "q": "Phát biểu nào sau đây KHÔNG phải là lợi ích của Scrum được nêu trong slide?",
      "options": [
        "Sản phẩm được chia thành các phần dễ quản lý và dễ hiểu",
        "Khách hàng thấy các phần được giao đúng hạn và phản hồi về cách chúng hoạt động",
        "Nhóm không cần giao tiếp vì mọi việc đã ghi trong backlog",
        "Yêu cầu chưa ổn định không làm công việc bị đình trệ"
      ],
      "key": [
        2
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 42)",
      "why": "Slide 42 nêu các lợi ích của Scrum gồm: chia sản phẩm thành phần dễ quản lý, yêu cầu chưa ổn định không làm đình trệ, khách hàng thấy phần bàn giao đúng hạn để phản hồi, và cả nhóm nhìn thấy mọi thứ nên giao tiếp tốt hơn. Việc không cần giao tiếp trái ngược hoàn toàn với tinh thần Scrum.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.3 Quản trị dự án Agile & Scrum",
      "q": "Nhóm phát triển ở Cần Thơ, Product Owner ở Hà Nội. Theo hình \"Distributed Scrum\", ScrumMaster nên ở đâu?",
      "options": [
        "Ở nơi thứ ba, để giữ thái độ trung lập với hai bên",
        "Ở cùng Product Owner, để nhận yêu cầu nhanh hơn",
        "Ở cùng nhóm phát triển, để nắm các vấn đề hằng ngày",
        "Ở trụ sở công ty, để báo cáo cho ban giám đốc"
      ],
      "key": [
        2
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 43)",
      "why": "Slide 43: ScrumMaster nên ngồi cùng nhóm phát triển. Product Owner nên đến thăm nhóm và xây dựng quan hệ tin cậy. Ngoài ra cần họp video, nhắn tin nhanh, môi trường phát triển chung và tích hợp liên tục.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Vì sao hợp đồng mua phần mềm truyền thống khó đi cùng phương pháp agile?",
      "options": [
        "Agile không cho phép tính tiền theo thời gian làm việc của lập trình viên",
        "Hợp đồng dựa trên đặc tả làm cơ sở pháp lý, còn agile xây dựng đặc tả xen kẽ với phát triển",
        "Hợp đồng truyền thống cấm bên phát triển giao phần mềm sớm hơn hạn",
        "Agile yêu cầu bên mua phải trả toàn bộ chi phí trước khi dự án bắt đầu"
      ],
      "key": [
        1
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 47, 48)",
      "why": "Slide 48: hợp đồng thường gắn với đặc tả. Với agile, nên dùng hợp đồng trả theo thời gian phát triển thay vì theo chức năng, nhưng nhiều phòng pháp chế coi là rủi ro vì không đảm bảo được phần sẽ giao.",
      "bloom": 4,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Vấn đề nào sau đây thường gặp khi bảo trì hệ thống phát triển theo Agile?",
      "options": [
        "Hệ thống Agile không có bộ kiểm thử để chạy lại khi sửa lỗi",
        "Mã nguồn Agile không thể chỉnh sửa sau khi đã phát hành",
        "Thiếu tài liệu sản phẩm, khó giữ khách hàng tiếp tục tham gia và khó duy trì sự ổn định của nhóm phát triển",
        "Không thể áp dụng kiểm thử tự động trong giai đoạn bảo trì"
      ],
      "key": [
        2
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 50)",
      "why": "Slide 50 nêu ba vấn đề chính khi bảo trì hệ thống Agile: thiếu tài liệu sản phẩm, khó giữ khách hàng tiếp tục tham gia và khó giữ sự liên tục của nhóm (nhóm tan rã dẫn đến mất kiến thức). Các phương án còn lại sai vì hệ thống Agile thường có bộ kiểm thử tự động tốt và vẫn sửa đổi, bảo trì được.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Dự án nào nên nghiêng về cách tiếp cận theo kế hoạch hơn agile?",
      "options": [
        "Ứng dụng ghi chú, khách hàng phản hồi nhanh và nhóm năm người ngồi cùng phòng",
        "Trò chơi di động nhỏ, có công cụ tốt để theo dõi thiết kế đang thay đổi",
        "Trang tin nội bộ, cần đưa phần đầu tiên cho người dùng trong hai tuần",
        "Phần mềm phanh tàu, cần phân tích chi tiết trước và phải được cơ quan quản lý phê duyệt"
      ],
      "key": [
        3
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 55)",
      "why": "Các câu hỏi ở slide 55–57: có cần đặc tả chi tiết trước không, hệ thống lớn không, có cần phân tích nhiều trước khi viết mã không, có bị quản lý bên ngoài không. Phần mềm phanh tàu trả lời \"có\" cho nhiều câu, nên cần tài liệu và kế hoạch chi tiết.",
      "bloom": 5,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Theo hình \"Agile and plan-based factors\", yếu tố \"Contracts\" và \"Culture\" thuộc nhóm nào?",
      "options": [
        "Tổ chức (Organization)",
        "Công nghệ (Technology)",
        "Hệ thống (System)",
        "Nhóm phát triển (Team)"
      ],
      "key": [
        0
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 54)",
      "why": "Slide 54: Hệ thống gồm loại, tuổi thọ, quy mô, quy định. Nhóm gồm công nghệ, phân tán, năng lực. Tổ chức gồm hợp đồng, cách bàn giao, văn hóa.",
      "bloom": 3,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Yếu tố nào sau đây KHÔNG phải là đặc trưng của hệ thống phần mềm lớn (large software systems) trong slide?",
      "options": [
        "Nhiều bên liên quan khác nhau",
        "Yêu cầu luôn cố định trong suốt dự án",
        "Phát triển trên nền hệ thống có sẵn (brownfield)",
        "Thời gian mua sắm và phát triển kéo dài"
      ],
      "key": [
        1
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 58, 60)",
      "why": "Slide 60 liệt kê các đặc trưng của hệ thống phần mềm lớn gồm: nhiều bên liên quan khác nhau, phát triển trên nền hệ thống có sẵn (brownfield), thời gian mua sắm/phát triển kéo dài, ràng buộc quy định, cấu hình hệ thống. Do thời gian kéo dài nên yêu cầu thường xuyên thay đổi chứ không cố định.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Trong mô hình \"Agility at scale\" của IBM, ba lớp từ trong ra ngoài là gì?",
      "options": [
        "Core agile development → Disciplined agile delivery → Agility at scale",
        "Core agile development → Agility at scale → Disciplined agile delivery",
        "Agility at scale → Core agile development → Disciplined agile delivery",
        "Disciplined agile delivery → Core agile development → Agility at scale"
      ],
      "key": [
        0
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 61)",
      "why": "Lõi là agile tập trung vào xây dựng; lớp giữa thêm khung quản trị và vòng đời bàn giao đầy đủ; lớp ngoài tính đến các yếu tố quy mô như nhóm lớn, phân tán địa lý, tuân thủ quy định.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Phát biểu nào sau đây là SAI khi mở rộng Agile cho các hệ thống lớn?",
      "options": [
        "Cần có cơ chế giao tiếp giữa các nhóm",
        "Các Scrum Team cùng làm một sản phẩm dùng chung một Product Owner",
        "Phải tích hợp liên tục toàn hệ thống mỗi khi có người đưa mã lên",
        "Không thể chỉ tập trung vào mã, cần thiết kế và tài liệu trước nhiều hơn"
      ],
      "key": [
        2
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 62) & 2020-Scrum-Guide-US.pdf (Scrum Team)",
      "why": "Slide 62: tích hợp toàn hệ thống mỗi khi có người đưa mã lên gần như bất khả thi ở quy mô lớn; thay vào đó cần build thường xuyên và phát hành đều đặn. Về Product Owner, Scrum Guide 2020 quy định các nhóm cùng làm một sản phẩm dùng chung một Product Owner, khác với slide 62.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Bạn tổ chức 6 Scrum Team cùng làm một sản phẩm. Thiết kế nào đúng với Scrum Guide 2020?",
      "options": [
        "Mỗi nhóm có Product Owner và Product Backlog riêng; các nhóm ghép sản phẩm lại vào cuối dự án",
        "Một hội đồng gồm 6 Product Owner bỏ phiếu về thứ tự; mỗi nhóm tự đặt Definition of Done riêng",
        "Không có Product Owner; một kiến trúc sư trưởng giao việc cho cả 6 nhóm và duyệt kết quả hằng ngày",
        "Một Product Owner, một Product Backlog và một Product Goal chung; các nhóm theo cùng một Definition of Done"
      ],
      "key": [
        3
      ],
      "source": "2020-Scrum-Guide-US.pdf (Scrum Team; Definition of Done)",
      "why": "Scrum Guide 2020: nhiều Scrum Team cùng một sản phẩm phải dùng chung Product Goal, Product Backlog và Product Owner, đồng thời cùng theo một Definition of Done. Tránh nhầm: slide 63 của Ch3 ghi mỗi nhóm có Product Owner riêng cho phần việc của mình.",
      "bloom": 6,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Yếu tố nào sau đây KHÔNG phải là lý do gây khó khăn khi đưa Agile vào các công ty lớn theo slide?",
      "options": [
        "Quản lý chưa có kinh nghiệm agile ngại rủi ro",
        "Năng lực thành viên chênh lệch lớn và có thể có sức ì văn hóa",
        "Công ty lớn không có đủ khách hàng để thử nghiệm sản phẩm",
        "Quy trình và tiêu chuẩn chất lượng quan liêu, khó hợp với agile"
      ],
      "key": [
        2
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 64)",
      "why": "Slide 64 nêu các rào cản khi áp dụng Agile tại công ty lớn gồm: quản lý chưa có kinh nghiệm ngại rủi ro, năng lực thành viên chênh lệch lớn kèm sức ì văn hóa, và quy trình/tiêu chuẩn chất lượng quan liêu. Việc thiếu khách hàng thử nghiệm không phải là lý do được nêu.",
      "bloom": 4,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Phương pháp agile ra đời chủ yếu vì lý do gì?",
      "options": [
        "Khách hàng yêu cầu phải có thêm nhiều tài liệu thiết kế hơn trước",
        "Các hệ thống an toàn tối quan trọng cần một cách chứng nhận nhanh hơn",
        "Không hài lòng với chi phí phụ trội của các phương pháp thiết kế thời 1980–1990",
        "Không có công cụ hỗ trợ kiểm thử tự động cho các dự án lớn vào thời điểm đó"
      ],
      "key": [
        2
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 8)",
      "why": "Slide 8: agile tập trung vào mã hơn thiết kế, phát triển lặp, giao phần mềm chạy được nhanh. Mục tiêu là giảm overhead (ví dụ hạn chế tài liệu) và đáp ứng thay đổi mà không phải làm lại nhiều.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Vì sao agile thành công với nhóm nhỏ ngồi cùng chỗ?",
      "options": [
        "Vì nhóm nhỏ không phải kiểm thử trước khi bàn giao",
        "Vì mọi người làm việc cùng nhau nên giao tiếp tốt hơn",
        "Vì nhóm nhỏ không cần thu thập yêu cầu từ khách hàng",
        "Vì nhóm nhỏ luôn gồm các lập trình viên giỏi nhất"
      ],
      "key": [
        1
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 45)",
      "why": "Slide 45: thành công thường được cho là nhờ giao tiếp. Mở rộng agile nghĩa là điều chỉnh cho dự án lớn hơn, dài hơn, nhiều nhóm và có thể ở nhiều nơi, khi giao tiếp trực tiếp không còn dễ.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Yếu tố nào khiến bạn nên nghiêng về agile khi cân nhắc giữa hai cách tiếp cận?",
      "options": [
        "Có thể giao từng phần cho khách và nhận phản hồi nhanh",
        "Cần đặc tả và thiết kế rất chi tiết trước khi viết mã",
        "Bên mua đòi đặc tả đầy đủ làm cơ sở cho hợp đồng",
        "Hệ thống lớn, cần nhiều nhóm ở nhiều nơi khác nhau"
      ],
      "key": [
        0
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 51)",
      "why": "Slide 51 đưa ba câu hỏi: có cần đặc tả chi tiết trước không, giao tăng dần với phản hồi nhanh có thực tế không, hệ thống lớn cỡ nào. Chỉ câu trả lời \"có\" cho câu thứ hai nghiêng về agile.",
      "bloom": 5,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Vì sao nguyên lý \"khách hàng tham gia\" khó thực hiện trong tổ chức lớn?",
      "options": [
        "Nguyên lý này cấm nhóm trao đổi với khách hàng ngoài buổi họp chính thức",
        "Khách hàng phải biết lập trình thì mới được phép tham gia vào nhóm agile",
        "Khách hàng luôn muốn tham gia quá nhiều nên nhóm không có thời gian viết mã",
        "Đại diện khách hàng còn việc khác và khó đại diện cho mọi bên liên quan"
      ],
      "key": [
        3
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 52)",
      "why": "Slide 52: khách hàng cần sẵn lòng và có thời gian ở cùng nhóm. Các bên ngoài như cơ quan quản lý còn khó đại diện hơn. \"Đón nhận thay đổi\" cũng khó vì mỗi bên có ưu tiên khác nhau.",
      "bloom": 4,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Sắp đến hạn giao, nhóm biết mã đang rối nhưng không có thời gian dọn lại. Nguyên lý agile nào đang bị ảnh hưởng?",
      "options": [
        "Bàn giao tăng dần",
        "Duy trì sự đơn giản",
        "Đón nhận thay đổi",
        "Khách hàng tham gia"
      ],
      "key": [
        1
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 53)",
      "why": "Slide 53: dưới áp lực lịch giao, thành viên có thể không có thời gian đơn giản hóa hệ thống. Nguyên lý \"con người, không phải quy trình\" cũng có khó khăn riêng: tính cách một số người không hợp với cách làm việc gắn kết cao.",
      "bloom": 3,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.4 Mở rộng Agile (Scaling) & Thực tiễn hiện đại",
      "q": "Câu hỏi nào sau đây KHÔNG liên quan đến yếu tố nhóm và tổ chức khi lựa chọn giữa Agile và phát triển theo kế hoạch?",
      "options": [
        "Phần mềm sẽ dùng phông chữ nào trên giao diện",
        "Tổ chức có thói quen viết đặc tả chi tiết không",
        "Nhóm có bị phân tán không, vì có thể cần tài liệu thiết kế",
        "Đại diện khách hàng có sẵn để phản hồi về từng phần không"
      ],
      "key": [
        0
      ],
      "source": "Ch3. Agile SW Dev.pdf (Slide 56, 57)",
      "why": "Slide 56–57 xét các yếu tố nhóm và tổ chức như thói quen viết đặc tả chi tiết, mức độ phân tán của nhóm, và sự sẵn sàng phản hồi của đại diện khách hàng. Việc chọn phông chữ giao diện là chi tiết thiết kế UI, không liên quan đến quyết định chọn quy trình.",
      "bloom": 4,
      "lo": "L.O.4.2"
    },
    {
      "section": "7.1 Quy trình & Mô hình quy trình phần mềm",
      "q": "Bốn hoạt động có mặt trong mọi quy trình phần mềm là gì?",
      "options": [
        "Phân tích rủi ro, làm bản mẫu, viết mã, bảo trì",
        "Khảo sát, đấu thầu, phát triển, nghiệm thu",
        "Đặc tả, thiết kế và hiện thực, thẩm định, tiến hóa",
        "Lập kế hoạch, viết mã, kiểm thử đơn vị, bàn giao"
      ],
      "key": [
        2
      ],
      "source": "Ch2 SW Processes.pdf (Slide 3)",
      "why": "Slide 3 nêu bốn hoạt động chung: specification (hệ thống phải làm gì), design and implementation (tổ chức và xây dựng), validation (có đúng điều khách hàng cần không), evolution (thay đổi theo nhu cầu). Tránh nhầm: các phương án còn lại trộn hoạt động quản lý hoặc kỹ thuật riêng lẻ, không phải quy trình nào cũng có.",
      "bloom": 1,
      "lo": "L.O.3.1"
    },
    {
      "section": "7.1 Quy trình & Mô hình quy trình phần mềm",
      "q": "Khi mô tả một quy trình, \"điều kiện trước và điều kiện sau\" (pre- and post-conditions) nói về điều gì?",
      "options": [
        "Những mệnh đề đúng trước và sau khi một hoạt động được thực hiện hoặc một sản phẩm được tạo ra",
        "Bộ kiểm thử phải chạy trước và sau mỗi lần lập trình viên sửa mã nguồn",
        "Danh sách người chịu trách nhiệm trước và sau khi bàn giao từng sản phẩm của dự án",
        "Chi phí ước lượng trước khi làm và chi phí thực tế sau khi hoàn thành hoạt động"
      ],
      "key": [
        0
      ],
      "source": "Ch2 SW Processes.pdf (Slide 4)",
      "why": "Mô tả quy trình gồm sản phẩm (products), vai trò (roles) và điều kiện trước/sau. Ví dụ: trước khi thiết kế kiến trúc, mọi yêu cầu đã được khách hàng duyệt; sau đó, mô hình UML của kiến trúc đã được rà soát. Tránh nhầm: người chịu trách nhiệm thuộc phần \"vai trò\".",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "7.1 Quy trình & Mô hình quy trình phần mềm",
      "q": "Phát biểu nào đúng về quy trình plan-driven và agile?",
      "options": [
        "Chỉ quy trình plan-driven mới có hoạt động lập kế hoạch cho công việc",
        "Quy trình agile luôn tốt hơn vì mọi yêu cầu đều sẽ thay đổi",
        "Trên thực tế phần lớn quy trình kết hợp yếu tố của cả hai cách tiếp cận",
        "Mỗi dự án chỉ được chọn đúng một trong hai, không được trộn lẫn"
      ],
      "key": [
        2
      ],
      "source": "Ch2 SW Processes.pdf (Slide 5)",
      "why": "Plan-driven lập kế hoạch trước cho mọi hoạt động rồi đo tiến độ theo kế hoạch; agile lập kế hoạch tăng dần nên dễ đổi hơn. Slide 5 nhấn mạnh: đa số quy trình thực tế có cả hai, và không có quy trình nào đúng hay sai tuyệt đối. Tránh nhầm: agile vẫn lập kế hoạch, chỉ là lập từng phần.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "7.1 Quy trình & Mô hình quy trình phần mềm",
      "q": "Ba mô hình quy trình phần mềm tổng quát được trình bày trong Chương 2 là gì?",
      "options": [
        "Thác nước, Scrum, lập trình cực đoan (XP)",
        "Mô hình chữ V, mô hình xoắn ốc, mô hình bản mẫu",
        "Bàn giao tăng dần, DevOps, dòng sản phẩm phần mềm",
        "Thác nước, phát triển tăng dần, tích hợp và cấu hình"
      ],
      "key": [
        3
      ],
      "source": "Ch2 SW Processes.pdf (Slide 7)",
      "why": "Slide 7: waterfall, incremental development, integration and configuration. Hệ thống lớn thường dùng quy trình kết hợp cả ba. Tránh nhầm: Scrum và XP là phương pháp agile cụ thể, còn mô hình chữ V chỉ mô tả cách gắn kiểm thử với các pha.",
      "bloom": 1,
      "lo": "L.O.3.1"
    },
    {
      "section": "7.1 Quy trình & Mô hình quy trình phần mềm",
      "q": "Thứ tự các pha của mô hình thác nước là gì?",
      "options": [
        "Thiết kế → Định nghĩa yêu cầu → Hiện thực và kiểm thử đơn vị → Vận hành và bảo trì → Tích hợp và kiểm thử hệ thống",
        "Định nghĩa yêu cầu → Thiết kế → Hiện thực và kiểm thử đơn vị → Tích hợp và kiểm thử hệ thống → Vận hành và bảo trì",
        "Định nghĩa yêu cầu → Hiện thực và kiểm thử đơn vị → Thiết kế → Tích hợp và kiểm thử hệ thống → Vận hành và bảo trì",
        "Định nghĩa yêu cầu → Thiết kế → Tích hợp và kiểm thử hệ thống → Hiện thực và kiểm thử đơn vị → Vận hành và bảo trì"
      ],
      "key": [
        1
      ],
      "source": "Ch2 SW Processes.pdf (Slide 9)",
      "why": "Năm pha đi từ \"cần gì\" đến \"thiết kế ra sao\", \"viết và thử từng phần\", \"ghép lại và thử toàn bộ\", rồi \"dùng và bảo trì\". Mẹo nhớ: phải có từng đơn vị chạy được thì mới tích hợp được.",
      "bloom": 1,
      "lo": "L.O.4.1"
    },
    {
      "section": "7.1 Quy trình & Mô hình quy trình phần mềm",
      "q": "Vì sao mô hình thác nước xử lý thay đổi yêu cầu kém?",
      "options": [
        "Dự án bị chia thành các pha tách biệt, về nguyên tắc pha trước phải xong mới sang pha sau",
        "Mô hình này không có pha kiểm thử nên lỗi yêu cầu không bao giờ được phát hiện",
        "Mô hình này không tạo tài liệu nên nhóm không biết yêu cầu nào đã thay đổi",
        "Khách hàng phải tham gia hằng ngày nên liên tục đưa ra thêm yêu cầu mới"
      ],
      "key": [
        0
      ],
      "source": "Ch2 SW Processes.pdf (Slide 10)",
      "why": "Slide 10: nhược điểm chính là khó đáp ứng thay đổi khi quy trình đã chạy, vì cách chia pha cứng nhắc. Do đó thác nước chỉ hợp khi yêu cầu được hiểu rõ và ít đổi. Tránh nhầm: thác nước có kiểm thử và có rất nhiều tài liệu.",
      "bloom": 4,
      "lo": "L.O.3.1"
    },
    {
      "section": "7.1 Quy trình & Mô hình quy trình phần mềm",
      "q": "Dự án nào dưới đây phù hợp với mô hình thác nước nhất?",
      "options": [
        "Trang bán hàng của công ty khởi nghiệp, tính năng thay đổi theo từng đợt khuyến mãi",
        "Ứng dụng mạng xã hội mới, cần phản hồi người dùng hằng tuần để chỉnh hướng sản phẩm",
        "Hệ thống lớn do nhiều nhóm ở nhiều nơi cùng phát triển, yêu cầu ổn định và đã được hiểu rõ",
        "Bản mẫu giao diện dùng để hỏi ý kiến khách hàng về cách thao tác trên màn hình"
      ],
      "key": [
        2
      ],
      "source": "Ch2 SW Processes.pdf (Slide 10)",
      "why": "Thác nước hợp khi yêu cầu ổn định, và thường dùng cho dự án hệ thống lớn phát triển ở nhiều địa điểm, vì tính theo kế hoạch giúp phối hợp công việc. Ba phương án còn lại đều có yêu cầu đổi nhanh hoặc cần phản hồi sớm.",
      "bloom": 5,
      "lo": "L.O.1.1"
    },
    {
      "section": "7.1 Quy trình & Mô hình quy trình phần mềm",
      "q": "Phát biểu nào sau đây KHÔNG phải là lợi ích của phát triển tăng dần (incremental development)?",
      "options": [
        "Dễ lấy phản hồi của khách hàng về phần việc đã làm",
        "Có thể bàn giao và triển khai phần mềm hữu ích sớm hơn",
        "Cấu trúc hệ thống tự tốt lên khi thêm nhiều phần tăng dần",
        "Giảm chi phí đáp ứng khi yêu cầu của khách hàng thay đổi"
      ],
      "key": [
        2
      ],
      "source": "Ch2 SW Processes.pdf (Slide 12)",
      "why": "Slide 12 nêu 3 lợi ích của phát triển tăng dần: giảm chi phí đáp ứng thay đổi yêu cầu, dễ lấy phản hồi khách hàng và bàn giao sớm phần mềm hữu ích. Trái lại, thêm dần tính năng mà không tái cấu trúc sẽ làm cấu trúc hệ thống xuống cấp theo thời gian (slide 13).",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "7.1 Quy trình & Mô hình quy trình phần mềm",
      "q": "Vì sao người quản lý khó theo dõi tiến độ khi phát triển tăng dần nhanh?",
      "options": [
        "Các phiên bản tăng dần không chạy được nên không có gì để trình diễn",
        "Khách hàng không được xem sản phẩm cho đến khi hệ thống hoàn tất",
        "Phát triển tăng dần không cho phép ước lượng khối lượng công việc",
        "Làm tài liệu cho mọi phiên bản thì không hiệu quả chi phí, nên quy trình thiếu sản phẩm để đo"
      ],
      "key": [
        3
      ],
      "source": "Ch2 SW Processes.pdf (Slide 13)",
      "why": "Slide 13: \"The process is not visible\". Người quản lý cần các sản phẩm bàn giao đều đặn để đo tiến độ, nhưng viết tài liệu cho từng phiên bản thì tốn kém. Vấn đề thứ hai là cấu trúc hệ thống xuống cấp nếu không tái cấu trúc.",
      "bloom": 4,
      "lo": "L.O.2.2"
    },
    {
      "section": "7.1 Quy trình & Mô hình quy trình phần mềm",
      "q": "Ba loại phần mềm tái sử dụng được nhắc trong mô hình tích hợp và cấu hình là gì?",
      "options": [
        "Tài liệu yêu cầu, tài liệu thiết kế và bộ dữ liệu kiểm thử của dự án cũ",
        "Hệ thống ứng dụng độc lập cấu hình được, gói đối tượng cho khung thành phần, dịch vụ web",
        "Mẫu thiết kế, mẫu kiến trúc và quy ước đặt tên của tổ chức",
        "Hệ điều hành, trình biên dịch và hệ quản trị cơ sở dữ liệu của máy chủ"
      ],
      "key": [
        1
      ],
      "source": "Ch2 SW Processes.pdf (Slide 15)",
      "why": "Slide 15: stand-alone application systems (COTS), tập đối tượng đóng gói cho component framework như .NET hoặc J2EE, và web service gọi từ xa theo chuẩn dịch vụ.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "7.1 Quy trình & Mô hình quy trình phần mềm",
      "q": "Nhóm đã có đặc tả yêu cầu ban đầu và vừa tìm được ba hệ thống có sẵn gần đúng nhu cầu. Theo quy trình hướng tái sử dụng, bước kế tiếp là gì?",
      "options": [
        "Tinh chỉnh yêu cầu dựa trên thông tin về các hệ thống vừa tìm được",
        "Đưa hệ thống giống nhất vào vận hành rồi mới xem lại yêu cầu",
        "Bỏ đặc tả ban đầu và chép nguyên yêu cầu của nhà cung cấp",
        "Viết ngay các thành phần mới cho phần còn thiếu của hệ thống"
      ],
      "key": [
        0
      ],
      "source": "Ch2 SW Processes.pdf (Slide 16, 17)",
      "why": "Các giai đoạn: đặc tả yêu cầu → tìm và đánh giá phần mềm → tinh chỉnh yêu cầu → cấu hình hệ thống ứng dụng, hoặc điều chỉnh/viết thành phần rồi tích hợp. Phải tinh chỉnh yêu cầu trước thì mới biết nên cấu hình hay tích hợp.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "7.1 Quy trình & Mô hình quy trình phần mềm",
      "q": "Một công ty muốn dùng phần mềm có sẵn để giảm chi phí. Rủi ro nào cần cân nhắc nhất trước khi quyết định?",
      "options": [
        "Tổng lượng mã phải tự viết sẽ tăng lên so với cách phát triển từ đầu",
        "Thời gian bàn giao chắc chắn dài hơn vì phải đợi nhà cung cấp",
        "Không thể kiểm thử hệ thống vì không ai có quyền chạy phần mềm đó",
        "Phải nhượng bộ về yêu cầu và mất quyền kiểm soát việc tiến hóa của phần được tái sử dụng"
      ],
      "key": [
        3
      ],
      "source": "Ch2 SW Processes.pdf (Slide 18)",
      "why": "Slide 18: ưu điểm là giảm chi phí, giảm rủi ro và bàn giao nhanh hơn; nhược điểm là khó tránh thỏa hiệp về yêu cầu, và không kiểm soát được các phiên bản sau của phần tái sử dụng.",
      "bloom": 5,
      "lo": "L.O.1.1"
    },
    {
      "section": "7.2 Các hoạt động của quy trình",
      "q": "Ba hoạt động chính của kỹ nghệ yêu cầu là gì?",
      "options": [
        "Khảo sát thị trường, ước lượng giá, ký hợp đồng",
        "Thiết kế kiến trúc, thiết kế giao diện, thiết kế dữ liệu",
        "Khơi gợi và phân tích, đặc tả, thẩm định yêu cầu",
        "Viết user story, lập trình cặp, kiểm thử chấp nhận"
      ],
      "key": [
        2
      ],
      "source": "Ch2 SW Processes.pdf (Slide 22)",
      "why": "Slide 22: elicitation and analysis (các bên cần gì), specification (viết yêu cầu chi tiết), validation (kiểm tra yêu cầu có hợp lệ không).",
      "bloom": 1,
      "lo": "L.O.3.1"
    },
    {
      "section": "7.2 Các hoạt động của quy trình",
      "q": "Hoạt động \"thẩm định yêu cầu\" (requirements validation) trả lời câu hỏi nào?",
      "options": [
        "Kiến trúc đã chọn có đáp ứng được hiệu năng hay không?",
        "Các yêu cầu đã viết ra có hợp lệ, đúng nhu cầu thật hay không?",
        "Chương trình đã viết có chạy đúng với đặc tả hay không?",
        "Nhóm có đủ người để hoàn thành các yêu cầu hay không?"
      ],
      "key": [
        1
      ],
      "source": "Ch2 SW Processes.pdf (Slide 22)",
      "why": "Thẩm định yêu cầu kiểm tra chính bản yêu cầu, trước khi có chương trình. Tránh nhầm với kiểm thử hệ thống, là việc kiểm tra chương trình so với đặc tả.",
      "bloom": 2,
      "lo": "L.O.3.1"
    },
    {
      "section": "7.2 Các hoạt động của quy trình",
      "q": "Bốn hoạt động thiết kế trong mô hình thiết kế tổng quát là gì?",
      "options": [
        "Thiết kế kiểm thử, thiết kế triển khai, thiết kế bảo trì, thiết kế đào tạo",
        "Thiết kế kiến trúc, cơ sở dữ liệu, giao diện, chọn và thiết kế thành phần",
        "Thiết kế lớp, thiết kế hàm, thiết kế biến, thiết kế chú thích",
        "Thiết kế màn hình, thiết kế báo cáo, thiết kế biểu tượng, thiết kế màu"
      ],
      "key": [
        1
      ],
      "source": "Ch2 SW Processes.pdf (Slide 25)",
      "why": "Slide 25: architectural design, database design, interface design, component selection and design. \"Giao diện\" ở đây là giao diện giữa các thành phần của hệ thống, không phải màn hình người dùng.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "7.2 Các hoạt động của quy trình",
      "q": "Phát biểu nào đúng về gỡ lỗi (debugging)?",
      "options": [
        "Là hoạt động tìm ra chỗ sai trong chương trình và sửa chỗ sai đó",
        "Là giai đoạn cuối, chỉ thực hiện sau kiểm thử của khách hàng",
        "Là tên khác của kiểm thử đơn vị trong quy trình agile",
        "Là hoạt động chứng minh chương trình không còn lỗi nào"
      ],
      "key": [
        0
      ],
      "source": "Ch2 SW Processes.pdf (Slide 26)",
      "why": "Slide 26: lập trình là hoạt động cá nhân, không có quy trình chuẩn; debugging là tìm và sửa lỗi. Tránh nhầm: kiểm thử cho thấy có lỗi, còn gỡ lỗi mới tìm vị trí và sửa.",
      "bloom": 2,
      "lo": "L.O.3.1"
    },
    {
      "section": "7.2 Các hoạt động của quy trình",
      "q": "Nhóm đã kiểm thử từng mô-đun riêng lẻ. Họ ghép các mô-đun lại để kiểm tra các tính chất nổi trội như hiệu năng toàn hệ thống. Đây là giai đoạn nào?",
      "options": [
        "Kiểm thử thành phần",
        "Kiểm thử của khách hàng",
        "Kiểm thử hệ thống",
        "Kiểm thử đơn vị"
      ],
      "key": [
        2
      ],
      "source": "Ch2 SW Processes.pdf (Slide 29)",
      "why": "Ba giai đoạn ở slide 29: thành phần (từng phần độc lập), hệ thống (toàn bộ, đặc biệt là các tính chất nổi trội), khách hàng (dùng dữ liệu của khách hàng). Từ khóa \"toàn hệ thống\" và \"tính chất nổi trội\" chỉ kiểm thử hệ thống.",
      "bloom": 3,
      "lo": "L.O.3.1"
    },
    {
      "section": "7.2 Các hoạt động của quy trình",
      "q": "Trong mô hình chữ V, kế hoạch kiểm thử chấp nhận được xây dựng từ sản phẩm nào?",
      "options": [
        "Thiết kế hệ thống và thiết kế chi tiết",
        "Kết quả kiểm thử tích hợp hệ thống",
        "Mã nguồn và kết quả kiểm thử mô-đun",
        "Đặc tả yêu cầu và đặc tả hệ thống"
      ],
      "key": [
        3
      ],
      "source": "Ch2 SW Processes.pdf (Slide 30)",
      "why": "Theo hình ở slide 30, acceptance test plan nằm giữa requirements specification và system specification. Kế hoạch tích hợp hệ thống lấy từ system specification và system design; kế hoạch tích hợp hệ con lấy từ system design và detailed design. Ý chính: kế hoạch kiểm thử được lập từ sớm, ở nhánh trái của chữ V.",
      "bloom": 3,
      "lo": "L.O.3.1"
    },
    {
      "section": "7.2 Các hoạt động của quy trình",
      "q": "Vì sao ranh giới giữa \"phát triển\" và \"bảo trì\" ngày càng mờ?",
      "options": [
        "Luật yêu cầu đội phát triển và đội bảo trì phải là cùng một nhóm",
        "Phần mềm hiện đại không còn lỗi nên không cần đội bảo trì riêng",
        "Ngày càng ít hệ thống được làm mới hoàn toàn, phần lớn là thay đổi hệ thống đã có",
        "Chi phí bảo trì đã thấp đến mức không cần tính riêng nữa"
      ],
      "key": [
        2
      ],
      "source": "Ch2 SW Processes.pdf (Slide 31)",
      "why": "Slide 31: phần mềm vốn linh hoạt và phải thay đổi theo nghiệp vụ. Vì rất ít hệ thống mới hoàn toàn, nên phát triển và tiến hóa được xem là một quá trình liên tục.",
      "bloom": 2,
      "lo": "L.O.4.1"
    },
    {
      "section": "7.3 Ứng phó với thay đổi: Bản mẫu & Bàn giao tăng dần",
      "q": "Làm bản mẫu (prototype) để khách hàng xem trước khi cam kết sản xuất là ví dụ của cách giảm chi phí làm lại nào?",
      "options": [
        "Lường trước thay đổi (change anticipation)",
        "Dung thứ thay đổi (change tolerance)",
        "Trì hoãn thay đổi (change deferral)",
        "Loại bỏ thay đổi (change elimination)"
      ],
      "key": [
        0
      ],
      "source": "Ch2 SW Processes.pdf (Slide 34, 35)",
      "why": "Slide 35: anticipation là thêm hoạt động để phát hiện thay đổi trước khi phải làm lại nhiều, ví dụ bản mẫu. Tolerance là thiết kế quy trình để thay đổi được với chi phí thấp, ví dụ phát triển tăng dần. Hai mục \"loại bỏ\" và \"trì hoãn\" không có trong slide.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "7.3 Ứng phó với thay đổi: Bản mẫu & Bàn giao tăng dần",
      "q": "Khi xây bản mẫu để làm rõ giao diện đặt lịch khám, nhóm nên làm gì?",
      "options": [
        "Ưu tiên các yêu cầu phi chức năng như độ tin cậy và bảo mật",
        "Hiện thực đủ mọi chức năng để tránh phải viết lại về sau",
        "Viết tài liệu đầy đủ vì bản mẫu sẽ thành hệ thống thật",
        "Tập trung vào phần chưa hiểu rõ và có thể bỏ qua kiểm tra lỗi"
      ],
      "key": [
        3
      ],
      "source": "Ch2 SW Processes.pdf (Slide 40)",
      "why": "Slide 40: bản mẫu nên tập trung vào phần chưa hiểu rõ, có thể bỏ kiểm tra lỗi và phục hồi, và chú trọng yêu cầu chức năng hơn phi chức năng như độ tin cậy, bảo mật.",
      "bloom": 3,
      "lo": "L.O.4.2"
    },
    {
      "section": "7.3 Ứng phó với thay đổi: Bản mẫu & Bàn giao tăng dần",
      "q": "Giám đốc muốn chỉnh sửa bản mẫu dùng một lần thành sản phẩm chính thức để tiết kiệm thời gian. Đánh giá nào hợp lý nhất?",
      "options": [
        "Nên làm, vì bản mẫu đã được khách hàng xem nên chất lượng bên trong cũng đã được bảo đảm",
        "Không nên, vì bản mẫu thường không có tài liệu, cấu trúc xuống cấp và khó đạt yêu cầu phi chức năng",
        "Nên làm, vì thay đổi nhanh trong lúc làm bản mẫu giúp cấu trúc của hệ thống tốt dần lên",
        "Không nên, vì bản mẫu luôn được viết bằng ngôn ngữ không chạy được trên máy chủ thật"
      ],
      "key": [
        1
      ],
      "source": "Ch2 SW Processes.pdf (Slide 41)",
      "why": "Slide 41 nêu bốn lý do bỏ bản mẫu: khó tinh chỉnh để đạt yêu cầu phi chức năng, thường không có tài liệu, cấu trúc xuống cấp do sửa nhanh, và không đạt chuẩn chất lượng của tổ chức. Khách hàng duyệt giao diện không có nghĩa là phần bên trong đạt chất lượng.",
      "bloom": 5,
      "lo": "L.O.4.2"
    },
    {
      "section": "7.3 Ứng phó với thay đổi: Bản mẫu & Bàn giao tăng dần",
      "q": "Điểm khác nhau chính giữa phát triển tăng dần và bàn giao tăng dần là gì?",
      "options": [
        "Bàn giao tăng dần đưa từng phần cho người dùng cuối sử dụng thật, phát triển tăng dần thì không nhất thiết",
        "Bàn giao tăng dần đánh giá từng phần trong nội bộ, phát triển tăng dần đưa cho người dùng cuối",
        "Phát triển tăng dần phải có đủ yêu cầu từ đầu, bàn giao tăng dần thì không cần yêu cầu nào",
        "Phát triển tăng dần chỉ dùng cho dự án agile, bàn giao tăng dần chỉ dùng cho dự án theo kế hoạch"
      ],
      "key": [
        0
      ],
      "source": "Ch2 SW Processes.pdf (Slide 43)",
      "why": "Slide 43: incremental development đánh giá từng phần trước khi làm phần kế, thường do người dùng hoặc đại diện khách hàng đánh giá. Incremental delivery triển khai từng phần cho người dùng cuối, nên đánh giá sát thực tế hơn nhưng khó áp dụng cho hệ thống thay thế.",
      "bloom": 4,
      "lo": "L.O.4.2"
    },
    {
      "section": "7.3 Ứng phó với thay đổi: Bản mẫu & Bàn giao tăng dần",
      "q": "Vì sao khi bàn giao tăng dần, các dịch vụ hệ thống quan trọng nhất thường được kiểm thử kỹ nhất?",
      "options": [
        "Khách hàng tự viết toàn bộ kiểm thử cho các dịch vụ quan trọng",
        "Chúng được bàn giao trước, nên được kiểm thử lại mỗi khi tích hợp phần tăng sau",
        "Chúng được bàn giao cuối cùng, khi nhóm đã có nhiều kinh nghiệm nhất",
        "Các phần tăng sau không được phép dùng lại những dịch vụ này"
      ],
      "key": [
        1
      ],
      "source": "Ch2 SW Processes.pdf (Slide 45)",
      "why": "Slide 45: dịch vụ ưu tiên cao được làm trước, các phần sau được tích hợp vào nên chúng được thử đi thử lại nhiều lần. Các lợi ích khác: khách hàng có giá trị sớm, phần đầu đóng vai trò bản mẫu, giảm rủi ro thất bại toàn dự án.",
      "bloom": 4,
      "lo": "L.O.4.2"
    },
    {
      "section": "7.3 Ứng phó với thay đổi: Bản mẫu & Bàn giao tăng dần",
      "q": "Cơ quan nhà nước yêu cầu hợp đồng phải kèm đặc tả hệ thống đầy đủ. Đánh giá nào đúng về việc bàn giao tăng dần trong trường hợp này?",
      "options": [
        "Phù hợp nhất, vì bàn giao tăng dần luôn có đặc tả đầy đủ trước",
        "Không liên quan, vì hợp đồng chỉ quy định giá và thời hạn",
        "Có xung đột, vì đặc tả được xây dựng dần cùng với phần mềm",
        "Phù hợp, vì mỗi phần tăng đều là một hợp đồng độc lập theo luật"
      ],
      "key": [
        2
      ],
      "source": "Ch2 SW Processes.pdf (Slide 46)",
      "why": "Slide 46: bản chất của quy trình lặp là đặc tả phát triển cùng phần mềm, mâu thuẫn với mô hình mua sắm đòi đặc tả đầy đủ trong hợp đồng. Một khó khăn khác là khó xác định sớm các chức năng dùng chung cho mọi phần.",
      "bloom": 5,
      "lo": "L.O.4.2"
    },
    {
      "section": "7.4 Cải tiến quy trình",
      "q": "Hai cách tiếp cận cải tiến quy trình khác nhau ở điểm nào?",
      "options": [
        "Cách trưởng thành quy trình bỏ hết tài liệu, cách agile yêu cầu tài liệu cho mọi bước của quy trình",
        "Cách trưởng thành quy trình đo sản phẩm, cách agile đo số giờ làm của từng lập trình viên",
        "Cách trưởng thành quy trình chỉ dùng cho nhóm nhỏ, cách agile chỉ dùng cho tập đoàn lớn",
        "Cách trưởng thành quy trình chú trọng quản lý và thực hành tốt, cách agile chú trọng lặp và giảm chi phí phụ trội"
      ],
      "key": [
        3
      ],
      "source": "Ch2 SW Processes.pdf (Slide 49)",
      "why": "Slide 49: process maturity approach cải tiến quản lý quy trình, dự án và đưa thực hành tốt vào tổ chức. Agile approach tập trung vào phát triển lặp, giảm overhead, bàn giao nhanh và đáp ứng thay đổi.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "7.4 Cải tiến quy trình",
      "q": "Ba hoạt động trong chu trình cải tiến quy trình là gì?",
      "options": [
        "Nhận diện, kháng cự, phục hồi",
        "Đo lường, phân tích, thay đổi",
        "Đặc tả, thiết kế, kiểm thử",
        "Lập kế hoạch, thực hiện, nghiệm thu"
      ],
      "key": [
        1
      ],
      "source": "Ch2 SW Processes.pdf (Slide 50, 51)",
      "why": "Chu trình: đo lường (measure) để có mốc so sánh → phân tích (analyze) tìm điểm yếu và nút thắt → thay đổi (change) để khắc phục → đo lại.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "7.4 Cải tiến quy trình",
      "q": "Nhóm ghi lại \"số lỗi phát hiện được trong buổi rà soát mã\". Đây là loại độ đo quy trình nào?",
      "options": [
        "Tài nguyên cần cho hoạt động",
        "Mức trưởng thành của quy trình",
        "Thời gian để hoàn thành hoạt động",
        "Số lần xảy ra của một sự kiện"
      ],
      "key": [
        3
      ],
      "source": "Ch2 SW Processes.pdf (Slide 53)",
      "why": "Slide 53 nêu ba loại: thời gian hoàn thành hoạt động, tài nguyên cần dùng (như số ngày công), và số lần xảy ra một sự kiện (như số lỗi tìm được). Số lỗi thuộc loại thứ ba.",
      "bloom": 3,
      "lo": "L.O.4.2"
    },
    {
      "section": "7.4 Cải tiến quy trình",
      "q": "Thứ tự năm mức trưởng thành của SEI CMM (slide 55) từ thấp đến cao là gì?",
      "options": [
        "Initial → Managed → Repeatable → Defined → Optimising",
        "Initial → Defined → Repeatable → Optimising → Managed",
        "Initial → Repeatable → Defined → Managed → Optimising",
        "Repeatable → Initial → Managed → Defined → Optimising"
      ],
      "key": [
        2
      ],
      "source": "Ch2 SW Processes.pdf (Slide 55)",
      "why": "Mức 1 không kiểm soát được; mức 2 có quản lý sản phẩm; mức 3 định nghĩa quy trình; mức 4 quản lý chất lượng; mức 5 cải tiến liên tục. Tránh nhầm với CMMI ở slide 54: mức 2 là Managed, mức 4 là Quantitatively managed.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "7.4 Cải tiến quy trình",
      "q": "Một công ty đã định nghĩa và dùng quy trình chuẩn, nhưng chưa có chiến lược quản lý chất lượng bằng số liệu. Theo slide 55, công ty đang ở mức nào?",
      "options": [
        "Mức 3 – Defined",
        "Mức 2 – Repeatable",
        "Mức 5 – Optimising",
        "Mức 4 – Managed"
      ],
      "key": [
        0
      ],
      "source": "Ch2 SW Processes.pdf (Slide 55)",
      "why": "Defined: quy trình và thủ tục quản lý đã được định nghĩa và sử dụng. Muốn lên mức 4 phải có chiến lược quản lý chất lượng, lên mức 5 phải có chiến lược cải tiến quy trình.",
      "bloom": 3,
      "lo": "L.O.4.2"
    },
    {
      "section": "7.4 Cải tiến quy trình",
      "q": "Bạn thiết kế quy trình cho một hệ thống bệnh viện lớn: phần lõi hồ sơ bệnh án có yêu cầu ổn định, giao diện bác sĩ chưa rõ, phần kế toán đã có phần mềm bán sẵn. Phương án nào hợp lý nhất?",
      "options": [
        "Toàn bộ theo agile, không đặc tả phần lõi và thay phần mềm kế toán bằng bản tự viết",
        "Lõi theo kế hoạch, giao diện làm bản mẫu và phát triển tăng dần, kế toán cấu hình phần mềm có sẵn",
        "Mua phần mềm có sẵn cho cả ba phần rồi yêu cầu bác sĩ đổi cách làm theo phần mềm",
        "Toàn bộ theo thác nước, chốt yêu cầu giao diện từ đầu và tự viết phần kế toán cho đồng bộ"
      ],
      "key": [
        1
      ],
      "source": "Ch2 SW Processes.pdf (Slide 7, 46, 56)",
      "why": "Hệ thống lớn thường kết hợp nhiều mô hình (slide 7). Chọn theo đặc điểm từng phần: yêu cầu ổn định thì theo kế hoạch, chưa rõ thì làm bản mẫu và tăng dần, có sẵn thì tích hợp và cấu hình. Các phương án khác áp một cách duy nhất cho mọi phần.",
      "bloom": 6,
      "lo": "L.O.4.2"
    },
    {
      "section": "7.1 Quy trình & Mô hình quy trình phần mềm",
      "q": "Bốn hoạt động cơ bản được tổ chức khác nhau thế nào giữa thác nước và phát triển tăng dần?",
      "options": [
        "Thác nước: bỏ thẩm định; tăng dần: bỏ đặc tả",
        "Hai mô hình tổ chức giống hệt nhau, chỉ khác tên",
        "Thác nước: đan xen nhau; tăng dần: nối tiếp nhau",
        "Thác nước: nối tiếp nhau; tăng dần: đan xen nhau"
      ],
      "key": [
        3
      ],
      "source": "Ch2 SW Processes.pdf (Slide 20)",
      "why": "Slide 20: mọi mô hình đều có đủ đặc tả, phát triển, thẩm định, tiến hóa; khác nhau ở cách tổ chức chúng.",
      "bloom": 4,
      "lo": "L.O.3.1"
    },
    {
      "section": "7.1 Quy trình & Mô hình quy trình phần mềm",
      "q": "Phát biểu nào đúng về mô hình tích hợp và cấu hình?",
      "options": [
        "Không cho phép cấu hình phần mềm được tái sử dụng",
        "Yêu cầu viết lại toàn bộ thành phần trước khi ghép",
        "Là cách tiếp cận chuẩn hiện nay để xây nhiều loại hệ thống nghiệp vụ",
        "Chỉ dùng cho hệ thống nhúng vì phần cứng luôn có sẵn"
      ],
      "key": [
        2
      ],
      "source": "Ch2 SW Processes.pdf (Slide 14)",
      "why": "Slide 14: hệ thống được ghép từ thành phần hoặc hệ thống ứng dụng có sẵn (COTS), có thể cấu hình hành vi và chức năng theo yêu cầu người dùng.",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "7.2 Các hoạt động của quy trình",
      "q": "Thiết kế và hiện thực khác nhau ở điểm nào?",
      "options": [
        "Thiết kế tạo cấu trúc đáp ứng đặc tả, hiện thực chuyển cấu trúc đó thành chương trình chạy được",
        "Thiết kế kiểm tra yêu cầu với khách hàng, hiện thực viết tài liệu hướng dẫn sử dụng",
        "Thiết kế viết chương trình chạy được, hiện thực vẽ cấu trúc của chương trình đã viết",
        "Thiết kế và hiện thực là một, không có gì khác nhau trong mọi quy trình phần mềm"
      ],
      "key": [
        0
      ],
      "source": "Ch2 SW Processes.pdf (Slide 23)",
      "why": "Slide 23: hai hoạt động liên quan chặt chẽ và có thể đan xen, nhưng sản phẩm khác nhau: một bên là cấu trúc phần mềm, một bên là chương trình.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "7.2 Các hoạt động của quy trình",
      "q": "Hoạt động V&V nào được dùng nhiều nhất?",
      "options": [
        "Kiểm tra mô hình",
        "Chứng minh hình thức",
        "Thanh tra mã",
        "Kiểm thử"
      ],
      "key": [
        3
      ],
      "source": "Ch2 SW Processes.pdf (Slide 27)",
      "why": "Slide 27: V&V nhằm cho thấy hệ thống phù hợp với đặc tả và đáp ứng yêu cầu khách hàng, gồm kiểm tra, rà soát và kiểm thử hệ thống. Kiểm thử là hoạt động V&V phổ biến nhất.",
      "bloom": 1,
      "lo": "L.O.3.1"
    },
    {
      "section": "7.3 Ứng phó với thay đổi: Bản mẫu & Bàn giao tăng dần",
      "q": "Vì sao bàn giao tăng dần hỗ trợ cả việc tránh thay đổi lẫn dung thứ thay đổi?",
      "options": [
        "Người dùng thử phần đã giao nên lộ sớm yêu cầu, và thay đổi chỉ chạm phần nhỏ của hệ thống",
        "Khách hàng không được xem phần nào trước ngày cuối nên không có góp ý phát sinh thêm",
        "Toàn bộ yêu cầu bị đóng băng từ đầu dự án nên không bên nào có thể đề nghị thay đổi nữa",
        "Mỗi phần giao xong sẽ bị bỏ đi và viết lại từ đầu nên thay đổi không làm tăng chi phí"
      ],
      "key": [
        0
      ],
      "source": "Ch2 SW Processes.pdf (Slide 34, 36)",
      "why": "Slide 36: bàn giao tăng dần để khách hàng nhận xét và thử nghiệm; bản mẫu thì hỗ trợ lường trước thay đổi. Thay đổi ở phần chưa làm thì gần như không tốn chi phí làm lại (slide 35).",
      "bloom": 4,
      "lo": "L.O.4.2"
    },
    {
      "section": "7.3 Ứng phó với thay đổi: Bản mẫu & Bàn giao tăng dần",
      "q": "Nhóm chạy cùng một bộ dữ liệu trên bản mẫu và trên hệ thống thật rồi so kết quả. Bản mẫu đang được dùng cho hoạt động nào?",
      "options": [
        "Khơi gợi yêu cầu của người dùng",
        "Kiểm thử đối chiếu (back-to-back testing)",
        "Khám phá lựa chọn thiết kế giao diện",
        "Kiểm thử chấp nhận với khách hàng"
      ],
      "key": [
        1
      ],
      "source": "Ch2 SW Processes.pdf (Slide 37)",
      "why": "Slide 37: bản mẫu dùng được trong kỹ nghệ yêu cầu (khơi gợi, thẩm định), thiết kế (khám phá lựa chọn, làm giao diện) và kiểm thử (back-to-back). Nếu hai kết quả khác nhau thì ít nhất một bên có lỗi.",
      "bloom": 3,
      "lo": "L.O.4.2"
    },
    {
      "section": "7.3 Ứng phó với thay đổi: Bản mẫu & Bàn giao tăng dần",
      "q": "Phát biểu nào sau đây KHÔNG phải là lợi ích của việc dùng bản mẫu (prototyping) được nêu trong slide?",
      "options": [
        "Chất lượng thiết kế tốt hơn",
        "Sát nhu cầu thật của người dùng hơn",
        "Không cần kiểm thử hệ thống",
        "Hệ thống dễ dùng hơn"
      ],
      "key": [
        2
      ],
      "source": "Ch2 SW Processes.pdf (Slide 38)",
      "why": "Slide 38 nêu các lợi ích của bản mẫu: hệ thống dễ dùng hơn, sát nhu cầu thật của người dùng hơn, chất lượng thiết kế tốt hơn, dễ bảo trì hơn và giảm công sức phát triển. Bản mẫu không thay thế việc kiểm thử hệ thống.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "7.3 Ứng phó với thay đổi: Bản mẫu & Bàn giao tăng dần",
      "q": "Đang làm phần tăng thứ 2 thì khách hàng muốn đổi yêu cầu của phần 2 và phần 4. Theo slide, nên xử lý thế nào?",
      "options": [
        "Đóng băng cả hai phần cho đến khi dự án kết thúc",
        "Cho phép thay đổi cả hai phần ngay trong lúc đang phát triển",
        "Đóng băng yêu cầu phần 2, cho phép yêu cầu phần 4 thay đổi",
        "Dừng phần 2, làm phần 4 trước theo yêu cầu mới"
      ],
      "key": [
        2
      ],
      "source": "Ch2 SW Processes.pdf (Slide 42)",
      "why": "Slide 42: khi bắt đầu phát triển một phần thì yêu cầu của phần đó được đóng băng; yêu cầu cho các phần sau vẫn có thể tiếp tục thay đổi. Yêu cầu ưu tiên cao được đưa vào các phần đầu.",
      "bloom": 3,
      "lo": "L.O.4.2"
    },
    {
      "section": "7.4 Cải tiến quy trình",
      "q": "Công ty chưa có quy trình rõ ràng nhưng muốn đo ngay mọi thứ, rồi để số liệu quyết định cần cải tiến gì. Đánh giá nào đúng?",
      "options": [
        "Hợp lý: đo càng nhiều càng tốt, và số liệu luôn là động lực chính của mọi cải tiến quy trình",
        "Hợp lý: quy trình sẽ tự hình thành khi công ty có đủ số liệu đo trong một thời gian dài",
        "Chưa hợp lý: phải định nghĩa quy trình trước, và mục tiêu của tổ chức mới là động lực cải tiến",
        "Chưa hợp lý: cải tiến quy trình không bao giờ cần đến số liệu, chỉ cần kinh nghiệm của quản lý"
      ],
      "key": [
        2
      ],
      "source": "Ch2 SW Processes.pdf (Slide 48, 52)",
      "why": "Slide 52: khi chưa có tiêu chuẩn quy trình rõ ràng thì không biết đo gì. Số liệu dùng để đánh giá cải tiến, không phải để dẫn dắt; động lực phải là mục tiêu của tổ chức. Cải tiến quy trình nhằm tăng chất lượng, giảm chi phí hoặc thời gian (slide 48).",
      "bloom": 5,
      "lo": "L.O.4.2"
    },
    {
      "section": "8.1 Lợi ích, vấn đề & bức tranh tái sử dụng",
      "q": "Bốn mức của kỹ nghệ phần mềm dựa trên tái sử dụng, từ lớn đến nhỏ, là gì?",
      "options": [
        "Thành phần → Đối tượng và hàm → Ứng dụng → Hệ thống",
        "Ứng dụng → Hệ thống → Đối tượng và hàm → Thành phần",
        "Hệ thống → Thành phần → Ứng dụng → Đối tượng và hàm",
        "Hệ thống → Ứng dụng → Thành phần → Đối tượng và hàm"
      ],
      "key": [
        3
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 4)",
      "why": "Slide 4: system reuse (cả hệ thống, có thể gồm nhiều ứng dụng), application reuse, component reuse (từ hệ con đến một đối tượng), object and function reuse (thành phần nhỏ hiện thực một đối tượng hoặc hàm).",
      "bloom": 1,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.1 Lợi ích, vấn đề & bức tranh tái sử dụng",
      "q": "Vì sao tái sử dụng phần mềm giúp giảm rủi ro quy trình (reduced process risk)?",
      "options": [
        "Chi phí của phần mềm có sẵn đã biết, còn chi phí phát triển mới chỉ là ước đoán",
        "Phần mềm có sẵn không bao giờ có lỗi nên không cần thực hiện kiểm thử",
        "Phần mềm có sẵn luôn miễn phí nên dự án không cần lập dự toán chi phí",
        "Nhà cung cấp chịu toàn bộ trách nhiệm pháp lý nếu dự án bị chậm tiến độ"
      ],
      "key": [
        0
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 5, 6)",
      "why": "Slide 6: biết trước chi phí giúp giảm sai số khi ước lượng dự án, rõ nhất khi tái sử dụng thành phần lớn như hệ con. Phần mềm đã qua sử dụng thường đáng tin hơn, nhưng vẫn có thể còn lỗi.",
      "bloom": 2,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.1 Lợi ích, vấn đề & bức tranh tái sử dụng",
      "q": "Ngân hàng dùng chung một bộ thành phần giao diện cho mọi ứng dụng, nên menu ở đâu cũng giống nhau và nhân viên ít thao tác nhầm. Lợi ích nào của tái sử dụng được thể hiện?",
      "options": [
        "Giảm chi phí phát triển (Lower development costs)",
        "Tuân thủ tiêu chuẩn (Standards compliance)",
        "Phát triển nhanh hơn (Accelerated development)",
        "Dùng chuyên gia hiệu quả (Effective use of specialists)"
      ],
      "key": [
        1
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 6)",
      "why": "Slide 6: tiêu chuẩn giao diện có thể hiện thực thành bộ thành phần dùng chung. Người dùng gặp giao diện quen thuộc nên ít sai, nhờ đó tăng độ tin cậy.",
      "bloom": 3,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.1 Lợi ích, vấn đề & bức tranh tái sử dụng",
      "q": "Kỹ sư viết lại một thư viện đang chạy tốt chỉ vì tin rằng mình viết hay hơn. Đây là vấn đề nào của tái sử dụng?",
      "options": [
        "Khó tìm, hiểu và chỉnh thành phần (Finding, understanding, adapting)",
        "Thiếu công cụ hỗ trợ (Lack of tool support)",
        "Hội chứng \"không phải do chúng tôi làm\" (Not-invented-here)",
        "Tăng chi phí bảo trì (Increased maintenance costs)"
      ],
      "key": [
        2
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 8)",
      "why": "Slide 8: một phần do thiếu tin tưởng, một phần do viết mới được coi là thử thách hơn dùng lại mã của người khác.",
      "bloom": 3,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.1 Lợi ích, vấn đề & bức tranh tái sử dụng",
      "q": "Vì sao tái sử dụng có thể làm chi phí bảo trì tăng?",
      "options": [
        "Thư viện thành phần phải được viết lại hoàn toàn mỗi khi có thêm một dự án mới sử dụng nó",
        "Các tiêu chuẩn giao diện chung buộc mọi ứng dụng trong công ty phải phát hành vào cùng một ngày",
        "Phần mềm tái sử dụng luôn có nhiều dòng mã hơn phần mềm tự viết, nên phải thuê thêm người đọc mã",
        "Không có mã nguồn thì phần tái sử dụng có thể ngày càng không tương thích với thay đổi của hệ thống"
      ],
      "key": [
        3
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 7)",
      "why": "Slide 7: nếu không có mã nguồn, ta không thể sửa phần tái sử dụng cho khớp khi hệ thống thay đổi, nên phải làm vòng qua nó.",
      "bloom": 4,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.1 Lợi ích, vấn đề & bức tranh tái sử dụng",
      "q": "Cặp ghép nào giữa cách tiếp cận tái sử dụng và mô tả của nó dưới đây là SAI?",
      "options": [
        "Bọc hệ thống cũ: định nghĩa các giao diện để truy cập hệ thống cũ",
        "Phát triển hướng khía cạnh: đan thành phần dùng chung vào nhiều chỗ khi biên dịch",
        "Bộ sinh chương trình: liên kết các dịch vụ do bên ngoài cung cấp",
        "Kỹ nghệ hướng mô hình: sinh mã từ các mô hình miền"
      ],
      "key": [
        2
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 12, 13, 14)",
      "why": "Liên kết các dịch vụ do bên ngoài cung cấp là mô tả của hệ thống hướng dịch vụ (service-oriented systems), không phải bộ sinh chương trình. Bộ sinh chương trình (program generators) chứa kiến thức miền ứng dụng và sinh hệ thống từ mô hình do người dùng cung cấp (slide 12–14).",
      "bloom": 3,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.1 Lợi ích, vấn đề & bức tranh tái sử dụng",
      "q": "Phần mềm điều khiển thiết bị y tế quan trọng, dự kiến dùng 20 năm. Khi lập kế hoạch tái sử dụng, lưu ý nào quan trọng nhất?",
      "options": [
        "Cẩn trọng với thành phần không có mã nguồn, vì cần bảo trì lâu dài và chứng minh độ tin cậy",
        "Ưu tiên thành phần mới nhất trên thị trường, vì công nghệ mới luôn đáng tin cậy hơn",
        "Bỏ qua kinh nghiệm của nhóm, vì mọi thành phần đều có tài liệu hướng dẫn đầy đủ",
        "Chỉ cần xem thành phần nào rẻ nhất, vì mức quan trọng của hệ thống không ảnh hưởng"
      ],
      "key": [
        0
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 15)",
      "why": "Các yếu tố ở slide 15: lịch phát triển, tuổi thọ phần mềm, kinh nghiệm nhóm, mức quan trọng và yêu cầu phi chức năng, miền ứng dụng, nền tảng chạy. Tuổi thọ dài và mức quan trọng cao khiến việc phụ thuộc phần không kiểm soát được trở nên rủi ro.",
      "bloom": 5,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.2 Khung ứng dụng (Application Frameworks)",
      "q": "Khung ứng dụng (application framework) là gì?",
      "options": [
        "Ứng dụng hoàn chỉnh, chỉ cần đặt tham số là chạy được cho mọi khách hàng khác nhau",
        "Thiết kế hệ con gồm các lớp trừu tượng, lớp cụ thể và giao diện giữa chúng, dùng cho một họ ứng dụng",
        "Tập hợp các hàm toán học độc lập, ứng dụng gọi đến khi cần thực hiện phép tính",
        "Tài liệu mô tả quy trình phát triển và các tiêu chuẩn viết mã của một tổ chức"
      ],
      "key": [
        1
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 17, 18)",
      "why": "Slide 17–18: framework cung cấp kiến trúc tái sử dụng được, nằm giữa tái sử dụng hệ thống và thành phần. Ta hoàn thiện nó bằng cách thêm thành phần và hiện thực các lớp trừu tượng.",
      "bloom": 2,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.2 Khung ứng dụng (Application Frameworks)",
      "q": "\"Đảo ngược điều khiển\" (inversion of control) trong framework nghĩa là gì?",
      "options": [
        "Mã ứng dụng giữ vòng lặp chính và gọi các hàm của framework khi cần",
        "Framework giữ vòng lặp sự kiện và gọi lại mã của ứng dụng khi có sự kiện",
        "Người dùng cuối quyết định thứ tự biên dịch các lớp trong framework",
        "Framework tự sinh toàn bộ mã nghiệp vụ, lập trình viên không cần viết"
      ],
      "key": [
        1
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 23, 24)",
      "why": "Hình ở slide 24: GUI, database, platform có event loop và gọi callback vào lớp của ứng dụng. Khác với thư viện, trong đó mã của ta gọi thư viện. Mẹo nhớ: \"Đừng gọi chúng tôi, chúng tôi sẽ gọi bạn\".",
      "bloom": 4,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.2 Khung ứng dụng (Application Frameworks)",
      "q": "Trong mẫu MVC, thành phần nào nhận đầu vào của người dùng?",
      "options": [
        "Database",
        "Model",
        "Controller",
        "View"
      ],
      "key": [
        2
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 20, 21)",
      "why": "Hình ở slide 21: đầu vào của người dùng vào Controller; Controller sửa Model và gửi thông điệp thay đổi View; View truy vấn Model để hiển thị. MVC cho phép nhiều cách trình bày một đối tượng.",
      "bloom": 1,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.2 Khung ứng dụng (Application Frameworks)",
      "q": "Tính năng nào sau đây KHÔNG thường có sẵn trong khung ứng dụng web (Web Application Framework - WAF)?",
      "options": [
        "Xác thực người dùng và kiểm soát truy cập",
        "Giao diện trừu tượng tới nhiều loại CSDL",
        "Quản lý phiên làm việc",
        "Tự động lập hồ sơ an toàn cho hệ thống"
      ],
      "key": [
        3
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 22)",
      "why": "Slide 22 nêu các tính năng phổ biến của WAF gồm: bảo mật (xác thực, kiểm soát truy cập), trang web động, giao diện trừu tượng tới CSDL, quản lý phiên và hỗ trợ tương tác người dùng (AJAX). WAF không có tính năng tự động lập hồ sơ an toàn (safety case).",
      "bloom": 1,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.2 Khung ứng dụng (Application Frameworks)",
      "q": "Bộ tiêu chuẩn và lớp giúp các thành phần giao tiếp, trao đổi thông tin với nhau thuộc loại framework nào?",
      "options": [
        "Khung ứng dụng web (Web application)",
        "Khung hạ tầng hệ thống (System infrastructure)",
        "Khung ứng dụng doanh nghiệp (Enterprise application)",
        "Khung tích hợp phần mềm trung gian (Middleware integration)"
      ],
      "key": [
        3
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 25)",
      "why": "Slide 25 chia ba lớp: hạ tầng hệ thống (truyền thông, giao diện, trình biên dịch), tích hợp middleware (giao tiếp giữa thành phần), ứng dụng doanh nghiệp (ví dụ viễn thông, tài chính).",
      "bloom": 3,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.2 Khung ứng dụng (Application Frameworks)",
      "q": "Nhóm hai người làm một trang giới thiệu đơn giản trong ba ngày, chưa ai biết framework lớn đang được đề xuất. Đánh giá nào hợp lý nhất?",
      "options": [
        "Cân nhắc không dùng, vì framework phức tạp và mất nhiều thời gian để dùng hiệu quả",
        "Nên dùng, vì framework luôn rút ngắn thời gian ngay từ dự án đầu tiên của nhóm",
        "Nên dùng, vì không dùng framework thì trang web không thể hiển thị được",
        "Không dùng được, vì framework chỉ hỗ trợ hệ thống có hàng triệu người dùng"
      ],
      "key": [
        0
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 23)",
      "why": "Slide 23: vấn đề của framework là độ phức tạp, cần nhiều thời gian học. Với dự án rất ngắn và đơn giản, chi phí học có thể lớn hơn lợi ích. Đây là đánh giá theo bối cảnh, không phải framework luôn xấu.",
      "bloom": 5,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.3 Dòng sản phẩm phần mềm (Software Product Lines)",
      "q": "Dòng sản phẩm phần mềm là gì?",
      "options": [
        "Tập các ứng dụng có kiến trúc chung và thành phần dùng chung, mỗi ứng dụng chuyên hóa cho yêu cầu riêng",
        "Chuỗi phiên bản nối tiếp nhau của cùng một ứng dụng, bản sau thay thế hoàn toàn bản trước",
        "Dây chuyền tự động biên dịch, kiểm thử và triển khai một ứng dụng lên môi trường thật",
        "Tập các ứng dụng khác nhau của một công ty, không dùng chung thành phần hay kiến trúc"
      ],
      "key": [
        0
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 27)",
      "why": "Slide 27. Phiên bản nối tiếp là tiến hóa phần mềm; dây chuyền tự động là pipeline CI/CD.",
      "bloom": 2,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.3 Dòng sản phẩm phần mềm (Software Product Lines)",
      "q": "Khi tạo một sản phẩm mới trong dòng sản phẩm, nhóm thành phần nào thường KHÔNG bị sửa đổi?",
      "options": [
        "Mọi nhóm thành phần đều phải viết lại",
        "Thành phần cấu hình được (configurable components)",
        "Thành phần lõi (core components)",
        "Thành phần chuyên biệt theo miền (specialized components)"
      ],
      "key": [
        2
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 28, 29)",
      "why": "Slide 29: lõi cung cấp hạ tầng, thường giữ nguyên. Thành phần cấu hình được có thể sửa hoặc đặt cấu hình. Thành phần chuyên biệt có thể bị thay một phần hoặc toàn bộ.",
      "bloom": 2,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.3 Dòng sản phẩm phần mềm (Software Product Lines)",
      "q": "Điểm khác nhau nào sau đây giữa khung ứng dụng (application framework) và dòng sản phẩm phần mềm (software product line) là ĐÚNG?",
      "options": [
        "Framework dựa vào đặc tính hướng đối tượng và tập trung hỗ trợ kỹ thuật, còn dòng sản phẩm không bắt buộc hướng đối tượng và chứa kiến thức miền cùng nền tảng",
        "Framework luôn thuộc sở hữu một công ty duy nhất, còn dòng sản phẩm luôn là phần mềm mã nguồn mở",
        "Framework chỉ dùng để điều khiển thiết bị phần cứng, còn dòng sản phẩm chỉ dùng cho ứng dụng web",
        "Framework không cho phép mở rộng mã nguồn, còn dòng sản phẩm bắt buộc viết lại hoàn toàn cho từng khách hàng"
      ],
      "key": [
        0
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 30)",
      "why": "Slide 30 nêu rõ: application framework dựa trên hướng đối tượng và thiên về hỗ trợ kỹ thuật tổng quát; trong khi dòng sản phẩm phần mềm không bắt buộc hướng đối tượng, chứa kiến thức miền và nền tảng, thường dùng trong điều khiển thiết bị và thường thuộc cùng một tổ chức.",
      "bloom": 4,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.3 Dòng sản phẩm phần mềm (Software Product Lines)",
      "q": "Công ty làm phần mềm điều phối xe có phiên bản riêng cho từng loại thiết bị liên lạc của khách hàng. Đây là kiểu chuyên hóa nào?",
      "options": [
        "Chuyên hóa theo nền tảng (Platform)",
        "Chuyên hóa theo môi trường (Environment)",
        "Chuyên hóa theo chức năng (Functional)",
        "Chuyên hóa theo quy trình (Process)"
      ],
      "key": [
        1
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 35)",
      "why": "Slide 35: môi trường vận hành, ví dụ loại thiết bị liên lạc khác nhau. Nền tảng là hệ điều hành, phần cứng khác nhau. Chức năng là yêu cầu khách hàng khác nhau. Quy trình là quy trình nghiệp vụ khác nhau.",
      "bloom": 3,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.3 Dòng sản phẩm phần mềm (Software Product Lines)",
      "q": "Trong phát triển một sản phẩm mới từ dòng sản phẩm, bước ngay sau khi thu thập yêu cầu là gì?",
      "options": [
        "Phát triển các mô-đun mới cho khách hàng",
        "Bàn giao sản phẩm mới cho khách hàng",
        "Viết tài liệu các đặc điểm chính của sản phẩm",
        "Chọn thành viên gần yêu cầu nhất trong họ sản phẩm"
      ],
      "key": [
        3
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 36, 37)",
      "why": "Trình tự: thu thập yêu cầu → chọn hệ thống gần nhất → thương lượng lại yêu cầu → điều chỉnh hệ thống → bàn giao và ghi lại đặc điểm để dùng cho lần sau.",
      "bloom": 1,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.3 Dòng sản phẩm phần mềm (Software Product Lines)",
      "q": "Khách hàng tự định nghĩa luồng duyệt đơn và quy tắc kiểm tra dữ liệu trong phần mềm mua về, không sửa mã. Đây là cấu hình gì, ở mức nào?",
      "options": [
        "Cấu hình lúc thiết kế, mức định nghĩa luồng công việc và quy tắc",
        "Cấu hình lúc triển khai, mức định nghĩa luồng công việc và quy tắc",
        "Cấu hình lúc triển khai, mức chọn thành phần cho hệ thống",
        "Cấu hình lúc thiết kế, mức định nghĩa tham số của hệ thống"
      ],
      "key": [
        1
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 38, 40)",
      "why": "Slide 38: design time là đơn vị phát triển sửa lõi chung; deployment time là khách hàng hoặc tư vấn cấu hình hệ thống tổng quát. Ba mức ở slide 40: chọn thành phần, định nghĩa luồng công việc và quy tắc, định nghĩa tham số.",
      "bloom": 3,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.3 Dòng sản phẩm phần mềm (Software Product Lines)",
      "q": "Bạn thiết kế dòng sản phẩm \"đặt lịch\" cho phòng khám, tiệm cắt tóc và sân bóng. Cách phân chia nào hợp lý nhất?",
      "options": [
        "Lõi: hồ sơ khám, dịch vụ tóc, loại sân; cấu hình được: lịch và thông báo; chuyên biệt: giờ mở cửa",
        "Viết ba ứng dụng riêng, không dùng chung thành phần nào, để mỗi khách hàng có sản phẩm phù hợp nhất",
        "Lõi: lịch và thông báo; cấu hình được: giờ mở cửa, quy tắc hủy; chuyên biệt: hồ sơ khám, dịch vụ tóc, loại sân",
        "Lõi: gộp toàn bộ chức năng của ba loại khách hàng, bắt mọi khách hàng dùng cùng một cấu hình cố định"
      ],
      "key": [
        2
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 28, 31, 34)",
      "why": "Phần giống nhau ở mọi sản phẩm vào lõi, phần khác về giá trị hoặc quy tắc thì cấu hình, phần chỉ một miền cần thì chuyên biệt. Tách như vậy thì thay phần chuyên biệt mà không đụng đến lõi (slide 29, 31).",
      "bloom": 6,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.4 Tái sử dụng hệ thống ứng dụng (COTS, ERP)",
      "q": "Sản phẩm hệ thống ứng dụng (application system product) được điều chỉnh cho khách hàng bằng cách nào?",
      "options": [
        "Dùng cơ chế cấu hình có sẵn, không đổi mã nguồn",
        "Dịch ngược chương trình rồi thêm chức năng mới",
        "Viết lại hệ thống bằng ngôn ngữ của khách hàng",
        "Sửa trực tiếp mã nguồn cho từng khách hàng"
      ],
      "key": [
        0
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 42)",
      "why": "Slide 42: ví dụ hệ thống hồ sơ bệnh nhân có thể định nghĩa biểu mẫu nhập và báo cáo khác nhau cho từng loại bệnh nhân bằng cấu hình.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "8.4 Tái sử dụng hệ thống ứng dụng (COTS, ERP)",
      "q": "Nhận định nào sau đây là SAI về tái sử dụng hệ thống ứng dụng có sẵn (COTS/ERP)?",
      "options": [
        "Yêu cầu thường phải thay đổi theo cách làm việc của sản phẩm",
        "Triển khai nhanh hơn và dễ đánh giá vì thấy được chức năng có sẵn",
        "Nhà cung cấp kiểm soát việc hỗ trợ và tiến hóa của sản phẩm",
        "Mọi giả định của sản phẩm đều có thể đổi dễ dàng qua cấu hình"
      ],
      "key": [
        3
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 43, 44)",
      "why": "Slide 43–44: khi tái sử dụng ứng dụng có sẵn, triển khai thường nhanh hơn nhưng yêu cầu phải điều chỉnh theo sản phẩm và nhà cung cấp kiểm soát tiến hóa. Đặc biệt, sản phẩm có thể dựa trên các giả định ngầm gần như không thể thay đổi qua cấu hình (ví dụ phần mềm học phí giả định mỗi sinh viên chỉ học một ngành).",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "8.4 Tái sử dụng hệ thống ứng dụng (COTS, ERP)",
      "q": "Khác biệt giữa hệ thống ứng dụng cấu hình được và tích hợp hệ thống ứng dụng về trách nhiệm bảo trì là gì?",
      "options": [
        "Cả hai: người dùng cuối tự bảo trì trên máy của mình",
        "Cả hai: nhà cung cấp bảo trì toàn bộ hệ thống",
        "Cấu hình được: chủ hệ thống bảo trì; tích hợp: nhà cung cấp bảo trì",
        "Cấu hình được: nhà cung cấp bảo trì; tích hợp: chủ hệ thống bảo trì"
      ],
      "key": [
        3
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 46)",
      "why": "Slide 46: hệ thống cấu hình được là một sản phẩm, nhà cung cấp lo nền tảng và bảo trì. Hệ tích hợp gồm nhiều sản phẩm khác nhau, linh hoạt hơn nhưng chủ hệ thống lo nền tảng và bảo trì.",
      "bloom": 4,
      "lo": "L.O.4.2"
    },
    {
      "section": "8.4 Tái sử dụng hệ thống ứng dụng (COTS, ERP)",
      "q": "Thành phần nào sau đây KHÔNG thuộc kiến trúc tiêu chuẩn của một hệ thống ERP?",
      "options": [
        "Quy trình nghiệp vụ gắn với từng mô-đun",
        "Một CSDL chung và bộ quy tắc nghiệp vụ",
        "Các mô-đun chức năng nghiệp vụ",
        "Một CSDL riêng, tách biệt cho mỗi mô-đun"
      ],
      "key": [
        3
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 48, 49)",
      "why": "Slide 48–49: kiến trúc ERP gồm các mô-đun chức năng nghiệp vụ, quy trình nghiệp vụ gắn với từng mô-đun, bộ quy tắc nghiệp vụ và một cơ sở dữ liệu dùng chung để đảm bảo dữ liệu nhất quán, không phải mỗi mô-đun một CSDL riêng tách biệt.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "8.4 Tái sử dụng hệ thống ứng dụng (COTS, ERP)",
      "q": "Khi triển khai ERP, công ty đổi quy trình mua hàng để khớp với mô hình quy trình có sẵn. Việc này thuộc hoạt động cấu hình nào?",
      "options": [
        "Đặt tham số triển khai trên nền tảng bên dưới",
        "Lập mô hình dữ liệu cho CSDL của hệ thống",
        "Thiết kế quy trình nghiệp vụ mới theo mô hình mà hệ thống hỗ trợ",
        "Xác định tương tác với các hệ thống bên ngoài"
      ],
      "key": [
        2
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 50)",
      "why": "Slide 50: các hoạt động cấu hình ERP gồm chọn chức năng, mô hình dữ liệu, quy tắc nghiệp vụ, tương tác ngoài, biểu mẫu và báo cáo, quy trình nghiệp vụ mới, tham số triển khai.",
      "bloom": 3,
      "lo": "L.O.4.2"
    },
    {
      "section": "8.4 Tái sử dụng hệ thống ứng dụng (COTS, ERP)",
      "q": "Hai phần mềm mua sẵn dùng định dạng đơn hàng khác nhau. Khi tích hợp, cần viết gì để chúng trao đổi dữ liệu?",
      "options": [
        "Lớp trừu tượng (abstract class)",
        "Bộ sinh chương trình (program generator)",
        "Máy trạng thái (state machine)",
        "Bộ chuyển đổi (adaptor)"
      ],
      "key": [
        3
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 52, 53)",
      "why": "Slide 52: mỗi sản phẩm có cấu trúc và định dạng dữ liệu riêng, nên phải viết adaptor chuyển từ biểu diễn này sang biểu diễn khác. Hình slide 53 có adaptor giữa hệ thương mại điện tử và hệ đặt hàng, lập hóa đơn.",
      "bloom": 3,
      "lo": "L.O.4.2"
    },
    {
      "section": "8.4 Tái sử dụng hệ thống ứng dụng (COTS, ERP)",
      "q": "Bọc ứng dụng (application wrapping) bằng dịch vụ có nghĩa là gì?",
      "options": [
        "Mã hóa ứng dụng để người khác không đọc được mã nguồn của nó",
        "Viết lớp vỏ che giấu ứng dụng và cung cấp các dịch vụ nhìn thấy từ bên ngoài",
        "Viết lại toàn bộ ứng dụng cũ thành các dịch vụ độc lập với nhau",
        "Nén ứng dụng thành một tệp cài đặt duy nhất để gửi cho khách hàng"
      ],
      "key": [
        1
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 54, 55)",
      "why": "Slide 54: nếu ứng dụng không có sẵn giao diện dịch vụ, người tích hợp viết wrapper; mỗi dịch vụ ứng với một đơn vị chức năng. Ứng dụng bên trong vẫn giữ nguyên.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "8.4 Tái sử dụng hệ thống ứng dụng (COTS, ERP)",
      "q": "Một trường cần chức năng mà không sản phẩm nào có đủ, và muốn giữ phần mềm kế toán đang dùng. Phương án nào hợp lý nhất, kèm rủi ro cần theo dõi?",
      "options": [
        "Tích hợp nhiều hệ thống; theo dõi khả năng tương tác và việc nhà cung cấp ngừng hỗ trợ",
        "Mua một hệ cấu hình được; không có rủi ro vì nhà cung cấp chịu trách nhiệm mọi mặt",
        "Tích hợp nhiều hệ thống; không có rủi ro vì các sản phẩm bán sẵn luôn tương thích nhau",
        "Viết lại tất cả từ đầu; không có rủi ro vì trường kiểm soát được toàn bộ mã nguồn"
      ],
      "key": [
        0
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 46, 51, 56)",
      "why": "Slide 51: tích hợp dùng khi không có hệ nào đáp ứng hết, hoặc muốn ghép với hệ đang dùng. Slide 56 nêu rủi ro: thiếu kiểm soát chức năng và hiệu năng, khó tương tác, không kiểm soát tiến hóa, hỗ trợ có thể chấm dứt.",
      "bloom": 5,
      "lo": "L.O.4.2"
    },
    {
      "section": "8.1 Lợi ích, vấn đề & bức tranh tái sử dụng",
      "q": "Vì sao kỹ nghệ phần mềm chuyển mạnh sang phát triển dựa trên tái sử dụng?",
      "options": [
        "Để mọi hệ thống có giao diện và chức năng giống hệt nhau",
        "Để lập trình viên không cần hiểu mã do người khác viết",
        "Để có phần mềm tốt hơn, nhanh hơn, chi phí thấp hơn",
        "Để không phải thu thập yêu cầu từ khách hàng nữa"
      ],
      "key": [
        2
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 3)",
      "why": "Slide 3: các ngành kỹ thuật khác từ lâu đã ghép hệ thống từ thành phần có sẵn; phần mềm trước đây thiên về viết mới. Muốn đạt mục tiêu trên cần quy trình thiết kế dựa trên tái sử dụng có hệ thống.",
      "bloom": 2,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.1 Lợi ích, vấn đề & bức tranh tái sử dụng",
      "q": "\"Bức tranh tái sử dụng\" (reuse landscape) muốn nói điều gì?",
      "options": [
        "Tái sử dụng chỉ có nghĩa là dùng lại các thành phần trong thư viện",
        "Có nhiều kỹ thuật tái sử dụng, từ hàm đơn giản đến cả hệ thống ứng dụng",
        "Mỗi dự án chỉ được chọn đúng một kỹ thuật tái sử dụng duy nhất",
        "Kỹ thuật tái sử dụng càng mới thì càng tốt hơn kỹ thuật trước đó"
      ],
      "key": [
        1
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 10, 11)",
      "why": "Slide 10: tái sử dụng thường bị hiểu đơn giản là dùng lại thành phần. Hình ở slide 11 có mẫu thiết kế, khung ứng dụng, dòng sản phẩm, ERP, bọc hệ thống cũ, bộ sinh chương trình, thư viện...",
      "bloom": 2,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.2 Khung ứng dụng (Application Frameworks)",
      "q": "Mô hình tương tác của các khung ứng dụng web dựa trên mẫu nào?",
      "options": [
        "Model-View-Controller",
        "Client-Server",
        "Triple Modular Redundancy",
        "Pipe and Filter"
      ],
      "key": [
        0
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 19)",
      "why": "Slide 19: WAF hỗ trợ xây dựng trang web động làm giao diện cho ứng dụng web, có cho mọi ngôn ngữ lập trình web phổ biến như Java, Python, Ruby.",
      "bloom": 1,
      "lo": "L.O.4.1"
    },
    {
      "section": "8.4 Tái sử dụng hệ thống ứng dụng (COTS, ERP)",
      "q": "Phần mềm cho nha khoa quản lý lịch hẹn, hồ sơ răng, nhắc tái khám, bán cho nhiều phòng khám. Đây là loại nào?",
      "options": [
        "Hệ thống ERP, hỗ trợ mọi quy trình của doanh nghiệp lớn",
        "Hệ của các hệ thống, gồm nhiều hệ thống quản lý độc lập",
        "Khung ứng dụng, gồm các lớp trừu tượng cần hiện thực thêm",
        "Hệ thống ứng dụng cấu hình được, theo một loại hình kinh doanh"
      ],
      "key": [
        3
      ],
      "source": "ASE_Chap6 - Software reuse.pdf (Slide 45, 47)",
      "why": "Slide 45 dùng đúng ví dụ này. ERP (slide 47) là hệ tổng quát hỗ trợ các quy trình chung như đặt hàng, hóa đơn, sản xuất, thường dùng trong công ty lớn và có lẽ là dạng tái sử dụng phổ biến nhất.",
      "bloom": 3,
      "lo": "L.O.4.2"
    },
    {
      "section": "9.1 Khái niệm & Độ phức tạp của hệ của các hệ thống (SoS)",
      "q": "Đặc điểm định nghĩa một hệ của các hệ thống (system of systems – SoS) là gì?",
      "options": [
        "Chứa từ hai phần tử trở lên được quản lý độc lập",
        "Có hơn một triệu dòng mã do một công ty viết",
        "Chứa từ hai máy chủ trở lên đặt ở hai thành phố",
        "Có nhiều mô-đun do cùng một người quản lý chỉ đạo"
      ],
      "key": [
        0
      ],
      "source": "ASE_Chap7.pdf (Slide 3)",
      "why": "Slide 3: SoS không có một người quản lý duy nhất cho mọi phần; các phần chịu chính sách quản lý khác nhau. Điều quyết định là tính độc lập về quản lý, không phải kích thước hay vị trí.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "9.1 Khái niệm & Độ phức tạp của hệ của các hệ thống (SoS)",
      "q": "Hệ thống nào là một SoS?",
      "options": [
        "Trình biên dịch gồm bộ phân tích từ vựng, bộ phân tích cú pháp và bộ sinh mã máy",
        "Ứng dụng ghi chú có phần giao diện và phần lưu trữ do cùng một nhóm phát triển và vận hành",
        "Hệ thống khẩn cấp ghép thông tin từ công an, cứu thương, cứu hỏa, mỗi bên tự quản lý hệ thống của mình",
        "Bộ phần mềm văn phòng gồm nhiều chương trình do một công ty làm ra và phát hành cùng lúc"
      ],
      "key": [
        2
      ],
      "source": "ASE_Chap7.pdf (Slide 3, 4)",
      "why": "Slide 4 nêu ví dụ này, cùng với hệ quản lý đám mây và ngân hàng trực tuyến nối với hệ thống tín dụng. Các phương án khác có nhiều phần nhưng chỉ có một bên quản lý.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.1 Khái niệm & Độ phức tạp của hệ của các hệ thống (SoS)",
      "q": "Đặc tính nào sau đây KHÔNG thuộc các đặc tính thiết yếu của Hệ của các hệ thống (System of Systems - SoS)?",
      "options": [
        "Phát triển tiến hóa",
        "Phân tán địa lý",
        "Có một chủ sở hữu duy nhất",
        "Độc lập về vận hành"
      ],
      "key": [
        2
      ],
      "source": "ASE_Chap7.pdf (Slide 5)",
      "why": "Slide 5 liệt kê 7 đặc tính thiết yếu của SoS: độc lập vận hành, độc lập quản lý, phát triển tiến hóa, tính nổi trội, phân tán địa lý, nhiều dữ liệu và không đồng nhất. \"Có một chủ sở hữu duy nhất\" trái ngược với tính độc lập quản lý.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "9.1 Khái niệm & Độ phức tạp của hệ của các hệ thống (SoS)",
      "q": "Độ phức tạp của một hệ thống phụ thuộc vào điều gì?",
      "options": [
        "Số lượng lập trình viên và ngân sách của dự án phát triển",
        "Số lượng người dùng truy cập hệ thống trong giờ cao điểm",
        "Tốc độ của bộ xử lý và dung lượng bộ nhớ của máy chủ",
        "Số lượng và loại quan hệ giữa các phần tử của hệ thống"
      ],
      "key": [
        3
      ],
      "source": "ASE_Chap7.pdf (Slide 7)",
      "why": "Slide 7: ngoài số lượng, loại quan hệ (tĩnh hay động) cũng ảnh hưởng. Ví dụ quan hệ: gọi, kế thừa từ, là một phần của.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.1 Khái niệm & Độ phức tạp của hệ của các hệ thống (SoS)",
      "q": "Hai hệ thống (a) và (b) có số phần tử gần bằng nhau. (a) có dạng cây, (b) có rất nhiều liên kết chéo. Kết luận nào đúng?",
      "options": [
        "Không so sánh được, vì chưa biết số dòng mã của mỗi hệ",
        "(b) phức tạp hơn, vì có nhiều quan hệ giữa các phần tử hơn",
        "(a) phức tạp hơn, vì cấu trúc cây có nhiều tầng hơn",
        "Hai hệ phức tạp như nhau, vì số phần tử gần bằng nhau"
      ],
      "key": [
        1
      ],
      "source": "ASE_Chap7.pdf (Slide 8)",
      "why": "Hình ở slide 8. Độ phức tạp do quan hệ quyết định, không chỉ do số phần tử. Nhiều quan hệ thì sửa một phần dễ gây ảnh hưởng ngoài ý muốn ở phần khác (slide 11).",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.1 Khái niệm & Độ phức tạp của hệ của các hệ thống (SoS)",
      "q": "Bốn bộ có luật và quy trình ra quyết định khác nhau cùng chi phối một hệ thống dữ liệu dân cư. Khó khăn này là loại độ phức tạp nào?",
      "options": [
        "Độ phức tạp quản trị (Governance complexity)",
        "Độ phức tạp quản lý (Managerial complexity)",
        "Độ phức tạp kỹ thuật (Technical complexity)",
        "Độ phức tạp thuật toán (Algorithmic complexity)"
      ],
      "key": [
        0
      ],
      "source": "ASE_Chap7.pdf (Slide 12)",
      "why": "Slide 12: kỹ thuật là quan hệ giữa các thành phần; quản lý là quan hệ giữa hệ thống với người quản lý và giữa các người quản lý; quản trị là quan hệ giữa luật, quy định, chính sách và quy trình ra quyết định của các tổ chức.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.1 Khái niệm & Độ phức tạp của hệ của các hệ thống (SoS)",
      "q": "Theo slide, nguyên nhân gốc của các vấn đề trong dự án hệ thống phần mềm lớn là gì?",
      "options": [
        "Thiếu ngân sách",
        "Trục trặc kỹ thuật",
        "Quản lý kém",
        "Độ phức tạp"
      ],
      "key": [
        3
      ],
      "source": "ASE_Chap7.pdf (Slide 14)",
      "why": "Slide 14 nói rõ: \"It is complexity that is the root cause of problems\", không phải quản lý kém hay thất bại kỹ thuật. Số tương tác quá lớn và luôn thay đổi làm cách tiếp cận truyền thống kém hiệu quả.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.2 Phân loại hệ của các hệ thống",
      "q": "Ba loại SoS theo cách phân loại dựa trên quản trị là gì?",
      "options": [
        "Hệ tập trung, hệ phân tán, hệ đám mây",
        "Hệ tổ chức, hệ liên bang, liên minh hệ thống",
        "Hệ thời gian thực, hệ xử lý theo lô, hệ giao dịch",
        "Hệ nhỏ, hệ trung bình, hệ rất lớn"
      ],
      "key": [
        1
      ],
      "source": "ASE_Chap7.pdf (Slide 17)",
      "why": "Slide 17: organizational systems, federated systems, system of system coalitions. Đây là tên dễ hiểu hơn cho cách phân loại của Maier: directed, collaborative, virtual.",
      "bloom": 1,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.2 Phân loại hệ của các hệ thống",
      "q": "Các bệnh viện tự nguyện lập một hội đồng gồm đại diện mọi bệnh viện để điều hành hệ thống chia sẻ hồ sơ. Đây là loại SoS nào?",
      "options": [
        "Hệ thương mại (Trading)",
        "Hệ tổ chức (Organizational)",
        "Hệ liên bang (Federated)",
        "Liên minh hệ thống (Coalition)"
      ],
      "key": [
        2
      ],
      "source": "ASE_Chap7.pdf (Slide 17)",
      "why": "Từ khóa: cơ quan tự nguyện có đại diện của mọi chủ hệ thống. Organizational: cùng một tổ chức quản trị và quản lý. Coalition: không có cơ chế quản trị chính thức. Trading là mẫu kiến trúc, không phải loại phân loại theo quản trị.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.2 Phân loại hệ của các hệ thống",
      "q": "iLearn đơn giản về kỹ thuật nhưng vì sao được xếp là liên minh hệ thống?",
      "options": [
        "Không có quy trình quản trị chung giữa các cơ quan có liên quan",
        "Mọi hệ thống bên trong dùng cùng một ngôn ngữ lập trình",
        "Các hệ thống bên trong không trao đổi dữ liệu với nhau",
        "Hệ thống chỉ do một trường học sở hữu và vận hành"
      ],
      "key": [
        0
      ],
      "source": "ASE_Chap7.pdf (Slide 19)",
      "why": "Slide 19: phải tích hợp với quản lý mạng và hệ thống quản lý trường học của các cơ quan địa phương, mà không có quy trình quản trị chung. Độ phức tạp nằm ở quản trị, không ở kỹ thuật.",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.2 Phân loại hệ của các hệ thống",
      "q": "Tập đoàn sở hữu cả ba hệ thống kho, bán hàng, giao hàng, mỗi hệ do một phòng ban quản lý. Một kỹ sư nói đây là \"liên minh hệ thống\". Nhận định nào đúng?",
      "options": [
        "Sai, đây là hệ liên bang vì có ba phòng ban cùng tham gia",
        "Sai, đây là hệ tổ chức vì quản trị nằm trong cùng một công ty",
        "Đúng, vì mọi SoS theo định nghĩa đều là liên minh hệ thống",
        "Đúng, vì mỗi hệ thống do một phòng ban khác nhau quản lý"
      ],
      "key": [
        1
      ],
      "source": "ASE_Chap7.pdf (Slide 16, 17)",
      "why": "Slide 16–17: các phần tử có thể do nhiều bộ phận quản lý riêng, nhưng cùng một tổ chức sở hữu và quản trị thì là hệ tổ chức (directed SoS).",
      "bloom": 5,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.3 Chủ nghĩa giản lược & Hệ thống phức tạp",
      "q": "Chủ nghĩa giản lược (reductionism) giả định điều gì?",
      "options": [
        "Hệ thống càng nhỏ gọn thì càng rẻ, nên phải bỏ bớt chức năng ngay từ đầu dự án",
        "Chỉ nên có một lập trình viên duy nhất cho toàn bộ hệ thống để giảm giao tiếp",
        "Có thể hiểu và dự đoán cả hệ thống bằng cách hiểu các phần và quan hệ giữa chúng",
        "Tính chất của cả hệ thống không thể suy ra được từ các phần cấu thành của nó"
      ],
      "key": [
        2
      ],
      "source": "ASE_Chap7.pdf (Slide 21)",
      "why": "Slide 21: xác định các phần, xây riêng từng phần rồi ghép lại. Đây là nền tảng của gần như mọi phương pháp kỹ nghệ phần mềm.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.3 Chủ nghĩa giản lược & Hệ thống phức tạp",
      "q": "Phát biểu nào đúng về phương pháp agile và chủ nghĩa giản lược?",
      "options": [
        "Agile không giản lược, vì agile chỉ dùng cho hệ của các hệ thống",
        "Agile là giản lược, vì agile thiết kế toàn bộ hệ thống trước khi viết mã",
        "Agile không giản lược, vì agile không chia hệ thống thành các phần",
        "Agile cũng là giản lược, chỉ khác là việc phân rã hệ thống diễn ra tăng dần"
      ],
      "key": [
        3
      ],
      "source": "ASE_Chap7.pdf (Slide 22)",
      "why": "Slide 22: cả thiết kế từ trên xuống, hướng đối tượng và agile đều phân rã hệ thống. Agile chỉ khác ở cách phân rã tăng dần.",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.3 Chủ nghĩa giản lược & Hệ thống phức tạp",
      "q": "Ba giả định của chủ nghĩa giản lược là gì?",
      "options": [
        "Dữ liệu nhiều, hệ không đồng nhất, phân tán địa lý",
        "Có đủ ngân sách, có đủ nhân lực, có đủ thời gian",
        "Kiểm soát được hệ thống, ra quyết định hợp lý, ranh giới rõ ràng",
        "Yêu cầu thay đổi, nhóm phân tán, khách hàng tham gia"
      ],
      "key": [
        2
      ],
      "source": "ASE_Chap7.pdf (Slide 24, 25)",
      "why": "Slide 24: system ownership and control, rational decision making, defined system boundaries.",
      "bloom": 1,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.3 Chủ nghĩa giản lược & Hệ thống phức tạp",
      "q": "Vì sao giả định \"ra quyết định hợp lý theo tiêu chí kỹ thuật\" thường sai với SoS?",
      "options": [
        "Không có công cụ nào để đo hiệu năng của các hệ thống lớn",
        "Hệ thống phần mềm bị giới hạn bởi các định luật vật lý",
        "Lập trình viên không được phép tham gia vào các quyết định",
        "Quyết định trong hệ thống lớn thường bị chi phối bởi yếu tố chính trị"
      ],
      "key": [
        3
      ],
      "source": "ASE_Chap7.pdf (Slide 25, 26)",
      "why": "Slide 25–26: thực tế của SoS là không có chủ sở hữu hay người kiểm soát duy nhất, quyết định theo động cơ chính trị, bài toán khó xác định và ranh giới luôn được thương lượng lại. Phần mềm không bị định luật vật lý ràng buộc.",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.4 Kỹ nghệ hệ của các hệ thống",
      "q": "Trình tự các giai đoạn phát triển SoS là gì?",
      "options": [
        "Phát triển giao diện → Thiết kế ý niệm → Tích hợp và triển khai → Chọn hệ thống và thiết kế kiến trúc",
        "Thiết kế ý niệm → Chọn hệ thống và thiết kế kiến trúc → Phát triển giao diện → Tích hợp và triển khai",
        "Chọn hệ thống và thiết kế kiến trúc → Tích hợp và triển khai → Thiết kế ý niệm → Phát triển giao diện",
        "Thiết kế ý niệm → Phát triển giao diện → Chọn hệ thống và thiết kế kiến trúc → Tích hợp và triển khai"
      ],
      "key": [
        1
      ],
      "source": "ASE_Chap7.pdf (Slide 29, 30, 31)",
      "why": "Hình ở slide 29: chọn hệ thống và thiết kế kiến trúc ảnh hưởng qua lại nên làm song song; chính sách quản trị và quản lý được đặt ra đồng thời.",
      "bloom": 1,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.4 Kỹ nghệ hệ của các hệ thống",
      "q": "Phát biểu nào sau đây KHÔNG phải là vấn đề đặc trưng của kỹ nghệ Hệ của các hệ thống (SoS)?",
      "options": [
        "Thiếu kiểm soát chức năng và hiệu năng của hệ thống",
        "Các hệ có giả định khác nhau và không tương thích",
        "Mọi chủ hệ thống luôn sẵn sàng hỗ trợ khi có sự cố",
        "Chiến lược và lịch tiến hóa của các hệ khác nhau"
      ],
      "key": [
        2
      ],
      "source": "ASE_Chap7.pdf (Slide 28)",
      "why": "Slide 28 nêu 4 vấn đề đặc trưng của kỹ nghệ SoS: thiếu kiểm soát chức năng/hiệu năng, các hệ có giả định khác nhau không tương thích, chiến lược/lịch tiến hóa khác nhau, và thiếu sự hỗ trợ từ chủ hệ thống thành phần khi có sự cố — trái ngược với việc mọi chủ hệ thống luôn sẵn sàng hỗ trợ.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "9.4 Kỹ nghệ hệ của các hệ thống",
      "q": "Hệ thống chính nhận yêu cầu rồi chuyển đến hệ con phù hợp, các hệ con không cần biết hệ nào cung cấp dịch vụ. Hệ thống chính đóng vai trò gì?",
      "options": [
        "Bộ môi giới dịch vụ (service broker)",
        "Bộ kiểm tra mô hình (model checker)",
        "Hệ thống bảo vệ (protection system)",
        "Máy chủ dự phòng (backup server)"
      ],
      "key": [
        0
      ],
      "source": "ASE_Chap7.pdf (Slide 33, 34)",
      "why": "Slide 33: principal system là service broker, điều hướng lời gọi giữa các hệ. Dịch vụ được hiện thực bằng cách gọi API của hệ bên dưới hoặc mô phỏng thao tác người dùng.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.4 Kỹ nghệ hệ của các hệ thống",
      "q": "SoS cho phép thêm hệ thống mới bất cứ lúc nào khi đang vận hành. Có nên xây một giao diện người dùng thống nhất cho mọi hệ con không?",
      "options": [
        "Không, vì SoS mở nên giao diện thống nhất sẽ không theo kịp và không khả thi",
        "Có, vì hệ mở thì mọi hệ con đều có cùng một mô hình tương tác với người dùng",
        "Có, vì giao diện thống nhất luôn rẻ hơn dùng giao diện sẵn có của từng hệ con",
        "Không, vì giao diện thống nhất làm mất khả năng xác thực người dùng của hệ thống"
      ],
      "key": [
        0
      ],
      "source": "ASE_Chap7.pdf (Slide 35, 36)",
      "why": "Slide 36 nêu ba yếu tố: giả định tương tác của các hệ, cách dùng SoS, và độ mở. Với SoS mở, giao diện thống nhất là không thực tế. Vẫn cần một giao diện chung cho xác thực và truy cập (slide 35).",
      "bloom": 5,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.4 Kỹ nghệ hệ của các hệ thống",
      "q": "Vì sao với SoS, tích hợp và triển khai nên gộp vào một quy trình?",
      "options": [
        "Mỗi hệ thống thành phần chỉ được phép triển khai đúng một lần",
        "Triển khai SoS không cần kiểm thử nên có thể bỏ qua tích hợp",
        "Một số hệ thống thành phần có thể đã đang được sử dụng thật",
        "Các hệ thống thành phần luôn được viết xong vào cùng một ngày"
      ],
      "key": [
        2
      ],
      "source": "ASE_Chap7.pdf (Slide 37)",
      "why": "Slide 37: bắt đầu từ các hệ đã triển khai, thêm hệ mới để bổ sung chức năng một cách mạch lạc. iLearn triển khai theo ba giai đoạn (slide 38).",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.4 Kỹ nghệ hệ của các hệ thống",
      "q": "iLearn bổ sung khả năng cho người dùng tự cấu hình và tự thêm hệ thống mới. Đây là giai đoạn triển khai nào?",
      "options": [
        "Giai đoạn 2",
        "Giai đoạn 3",
        "Giai đoạn 4",
        "Giai đoạn 1"
      ],
      "key": [
        1
      ],
      "source": "ASE_Chap7.pdf (Slide 38, 39)",
      "why": "Slide 38: giai đoạn 1 có xác thực, chức năng học cơ bản và nối với hệ quản lý trường; giai đoạn 2 thêm lưu trữ tích hợp và công cụ theo môn; giai đoạn 3 thêm cấu hình và thêm hệ thống mới. Slide chỉ có ba giai đoạn.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.4 Kỹ nghệ hệ của các hệ thống",
      "q": "Phát biểu nào sau đây là SAI khi giải thích về việc kiểm thử Hệ của các hệ thống (SoS)?",
      "options": [
        "Không thể dùng kiểm thử tự động cho hệ của các hệ thống",
        "Hệ thành phần có thể thay đổi trong lúc kiểm thử, nên khó lặp lại kết quả",
        "Có thể không có đặc tả chi tiết cho toàn SoS",
        "Khi có lỗi, có thể không yêu cầu được hệ thành phần sửa"
      ],
      "key": [
        0
      ],
      "source": "ASE_Chap7.pdf (Slide 40, 41)",
      "why": "Slide 40–41: kiểm thử SoS khó do có thể thiếu đặc tả chi tiết, hệ thành phần thay đổi trong lúc kiểm thử và khó yêu cầu họ sửa lỗi. Tuy nhiên, kiểm thử tự động (như trong Agile) hoàn toàn dùng được và rất hữu ích để chạy lại nhằm phát hiện thay đổi bất ngờ.",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.5 Kiến trúc hệ của các hệ thống",
      "q": "Phát biểu nào sau đây KHÔNG phải là nguyên tắc kiến trúc đúng cho Hệ của các hệ thống (SoS)?",
      "options": [
        "Giả định luôn kiểm soát được mọi hệ thành phần",
        "Thiết kế để hệ thống vẫn mang lại giá trị khi chưa hoàn chỉnh",
        "Tạo động lực để các bên hợp tác",
        "Tập trung vào giao diện giữa các hệ thống"
      ],
      "key": [
        0
      ],
      "source": "ASE_Chap7.pdf (Slide 43)",
      "why": "Slide 43 nêu nguyên tắc kiến trúc SoS là phải thực tế về những gì kiểm soát được (chứ không giả định kiểm soát được mọi hệ thành phần), cùng với việc tập trung vào giao diện, tạo động lực hợp tác và thiết kế để hệ thống vẫn mang lại giá trị khi chưa hoàn chỉnh.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.5 Kiến trúc hệ của các hệ thống",
      "q": "Phần cốt lõi của khung TOGAF là gì?",
      "options": [
        "Kiến trúc hướng mô hình (MDA)",
        "Mô hình trưởng thành năng lực (CMM)",
        "Ngôn ngữ mô hình hóa thống nhất (UML)",
        "Phương pháp phát triển kiến trúc (ADM)"
      ],
      "key": [
        3
      ],
      "source": "ASE_Chap7.pdf (Slide 45, 46)",
      "why": "Slide 45: TOGAF do The Open Group phát triển, hỗ trợ kiến trúc nghiệp vụ, dữ liệu, ứng dụng, công nghệ. ADM gồm các pha rời rạc xoay quanh quản lý yêu cầu.",
      "bloom": 1,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.5 Kiến trúc hệ của các hệ thống",
      "q": "Hệ thống du lịch chính lấy giờ bay, giá phòng, thời tiết từ các hệ khác; các hệ này không liên hệ với nhau. Đây là mẫu kiến trúc nào?",
      "options": [
        "Hệ thống làm nguồn dữ liệu (Systems as data feeds)",
        "Hệ thống trong khung chứa (Systems in a container)",
        "Mô hình – khung nhìn – điều khiển (MVC)",
        "Hệ thống trao đổi (Trading systems)"
      ],
      "key": [
        0
      ],
      "source": "ASE_Chap7.pdf (Slide 49, 51)",
      "why": "Slide 49: có một hệ thống chính truy vấn dữ liệu từ các hệ khác, và các hệ nguồn thường không tương tác với nhau. Trading không có hệ thống chính.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.5 Kiến trúc hệ của các hệ thống",
      "q": "Có năm hệ thống cung cấp dữ liệu tương tự nhưng cách truy vấn khác nhau. Nên thêm gì vào mẫu \"nguồn dữ liệu\"?",
      "options": [
        "Hội đồng quản trị để bỏ phiếu chọn kết quả đúng trong năm hệ",
        "Kết nối trực tiếp giữa năm hệ thống để chúng tự trao đổi dữ liệu",
        "Lớp trung gian dịch truy vấn chung thành truy vấn riêng của từng hệ",
        "Khung chứa để thay thế toàn bộ năm hệ thống cung cấp dữ liệu"
      ],
      "key": [
        2
      ],
      "source": "ASE_Chap7.pdf (Slide 51, 52)",
      "why": "Slide 51–52: biến thể \"unifying interface\" có lớp trung gian, nhờ đó hệ thống chính chỉ cần một kiểu truy vấn.",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.5 Kiến trúc hệ của các hệ thống",
      "q": "Nhược điểm nào sau đây thuộc về mẫu kiến trúc \"hệ thống trong khung chứa\" (systems as containers) trong SoS?",
      "options": [
        "Mọi hệ thống thành phần bắt buộc phải cài đặt trên cùng một máy chủ vật lý",
        "Không cung cấp được các dịch vụ dùng chung như xác thực hay lưu trữ",
        "Phải viết giao diện riêng cho mỗi hệ được duyệt nên chỉ hỗ trợ được ít hệ, đồng thời chủ khung chứa không kiểm soát được việc các hệ bên trong bị rút đi",
        "Người dùng bắt buộc phải đăng nhập lại riêng lẻ cho từng hệ thống thành phần bên trong khung chứa"
      ],
      "key": [
        2
      ],
      "source": "ASE_Chap7.pdf (Slide 53, 57)",
      "why": "Slide 53 và 57: khung chứa là ảo (không đòi hỏi chung máy chủ vật lý) và có điểm mạnh là cung cấp dịch vụ dùng chung như đăng nhập một lần (SSO) và lưu trữ. Nhược điểm thực sự của mẫu này là phải viết giao diện riêng cho từng hệ nên hỗ trợ ít hệ, và chủ khung chứa không kiểm soát được các hệ bên trong (chúng có thể bị rút đi bất cứ lúc nào).",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.5 Kiến trúc hệ của các hệ thống",
      "q": "Các sàn giao dịch hàng hóa tự động trao đổi giá với nhau, không có sàn nào là trung tâm. Đây là mẫu nào, và vấn đề chính là gì?",
      "options": [
        "Hệ thống trao đổi; hệ thống trung tâm bị quá tải khi có nhiều sàn cùng tham gia",
        "Hệ thống làm nguồn dữ liệu; các hệ nguồn không trao đổi trực tiếp với nhau",
        "Hệ thống trong khung chứa; phải viết giao diện riêng cho từng sàn tham gia",
        "Hệ thống trao đổi; không có cơ chế quản trị nên hệ nào cũng có thể đổi bất cứ lúc nào"
      ],
      "key": [
        3
      ],
      "source": "ASE_Chap7.pdf (Slide 58, 60)",
      "why": "Slide 58: trading systems không có hệ thống chính, xử lý có thể diễn ra ở bất kỳ hệ nào. Slide 60: vấn đề lớn là không có cơ chế quản trị.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.5 Kiến trúc hệ của các hệ thống",
      "q": "Bạn thiết kế môi trường học số cho 30 trường, ghép Moodle, công cụ văn phòng và thí nghiệm ảo của nhiều nhà cung cấp. Phương án nào hợp lý nhất?",
      "options": [
        "Viết lại Moodle, công cụ văn phòng và thí nghiệm ảo thành một ứng dụng duy nhất; phát hành một lần khi mọi thứ hoàn tất",
        "Khung chứa có đăng nhập một lần, lưu trữ và cấu hình chung; thêm hệ thống từng giai đoạn; dùng được cả khi còn thiếu hệ",
        "Chọn các hệ thống dựa hoàn toàn vào tốc độ xử lý; bỏ qua vấn đề quản trị giữa các trường và nhà cung cấp",
        "Để các hệ tự trao đổi trực tiếp với nhau; không có xác thực chung; mỗi học sinh giữ một tài khoản riêng cho từng hệ"
      ],
      "key": [
        1
      ],
      "source": "ASE_Chap7.pdf (Slide 43, 53, 55)",
      "why": "Theo iLearn (slide 53–56): khung chứa cung cấp dịch vụ xác thực, lưu trữ, cấu hình. Kết hợp nguyên tắc \"có giá trị khi chưa hoàn chỉnh\" và triển khai theo giai đoạn. Quản trị là yếu tố quan trọng khi chọn hệ thống (slide 30).",
      "bloom": 6,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.1 Khái niệm & Độ phức tạp của hệ của các hệ thống (SoS)",
      "q": "Theo bảng ở slide 13, đặc tính nào của SoS ảnh hưởng đến cả ba loại độ phức tạp (kỹ thuật, quản lý, quản trị)?",
      "options": [
        "Tính không đồng nhất",
        "Phát triển tiến hóa",
        "Phân tán địa lý",
        "Tính nổi trội"
      ],
      "key": [
        2
      ],
      "source": "ASE_Chap7.pdf (Slide 13)",
      "why": "Trong bảng: phân tán địa lý có dấu X ở cả ba cột. Tính nổi trội, phát triển tiến hóa, không đồng nhất chỉ liên quan đến độ phức tạp kỹ thuật. Độc lập vận hành liên quan đến quản lý và quản trị.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "9.1 Khái niệm & Độ phức tạp của hệ của các hệ thống (SoS)",
      "q": "Vì sao quy trình phát triển phức tạp làm dự án dễ trễ hạn và vượt ngân sách?",
      "options": [
        "Vì quy trình phức tạp luôn yêu cầu viết lại hệ thống nhiều lần từ đầu",
        "Khó hiểu, tốn nhiều thời gian, cần nhiều tài liệu và phối hợp giữa các bên",
        "Vì quy trình phức tạp chỉ áp dụng được cho các hệ thống rất nhỏ",
        "Vì quy trình phức tạp không cho phép dùng công cụ tự động nào cả"
      ],
      "key": [
        1
      ],
      "source": "ASE_Chap7.pdf (Slide 9, 11)",
      "why": "Slide 9: quy trình phức tạp bản thân nó cũng là một hệ thống phức tạp, có thể có tính chất nổi trội không mong muốn. Độ phức tạp ảnh hưởng chính đến khả năng hiểu và khả năng thay đổi hệ thống (slide 11).",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.3 Chủ nghĩa giản lược & Hệ thống phức tạp",
      "q": "Bài toán nào phù hợp nhất với phương pháp giản lược?",
      "options": [
        "Thư viện tính toán có ít mô-đun, quan hệ giữa các mô-đun rõ ràng",
        "Sàn giao dịch tự động gồm nhiều công ty tự do vào và ra",
        "Mạng y tế quốc gia ghép hệ thống của nhiều bệnh viện độc lập",
        "Hệ thống ứng phó thảm họa có nhiều cơ quan cùng tham gia"
      ],
      "key": [
        0
      ],
      "source": "ASE_Chap7.pdf (Slide 23)",
      "why": "Slide 23: phương pháp giản lược thành công khi có tương đối ít quan hệ và có thể mô hình hóa chúng. Các hệ còn lại có nhiều quan hệ khó phân tích và không có một chủ sở hữu.",
      "bloom": 5,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.4 Kỹ nghệ hệ của các hệ thống",
      "q": "Một hệ con cũ chỉ cho dùng chức năng qua màn hình người dùng, không có API. Để ghép vào SoS, nên làm gì?",
      "options": [
        "Yêu cầu người dùng chép tay dữ liệu từ hệ con sang hệ thống chính mỗi ngày",
        "Viết lại toàn bộ hệ con bằng ngôn ngữ lập trình của hệ thống chính",
        "Loại ngay hệ con đó ra, vì SoS chỉ nhận các hệ có sẵn giao diện dịch vụ",
        "Viết phần mềm giao diện, mô phỏng thao tác người dùng để gọi chức năng của hệ đó"
      ],
      "key": [
        3
      ],
      "source": "ASE_Chap7.pdf (Slide 32)",
      "why": "Slide 32: mục tiêu là các hệ giao tiếp trực tiếp không cần người can thiệp; nếu không có giao diện dịch vụ thì phải viết phần mềm dung hòa khác biệt. Slide 33 nêu cách gọi API hoặc mô phỏng thao tác người dùng.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.5 Kiến trúc hệ của các hệ thống",
      "q": "Vì sao các khung kiến trúc như TOGAF, MODAF đưa ra nhiều khung nhìn kiến trúc?",
      "options": [
        "Vì tiêu chuẩn quốc tế quy định mỗi hệ thống phải có đúng bốn khung nhìn kiến trúc",
        "Vì càng có nhiều khung nhìn thì chi phí để xây dựng và duy trì mô hình càng giảm xuống",
        "Vì một mô hình duy nhất không thể hiện đủ thông tin cần cho phân tích kiến trúc và nghiệp vụ",
        "Vì mỗi lập trình viên trong dự án phải có một khung nhìn riêng để viết phần mã của mình"
      ],
      "key": [
        2
      ],
      "source": "ASE_Chap7.pdf (Slide 44)",
      "why": "Slide 44: các khung nhìn được tạo và duy trì để mô tả, ghi lại hệ thống doanh nghiệp.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.5 Kiến trúc hệ của các hệ thống",
      "q": "Tổ chức muốn lập đầy đủ mô hình kiến trúc cho toàn SoS trước khi bắt đầu xây dựng. Nhược điểm lớn nhất cần cân nhắc là gì?",
      "options": [
        "Mô hình kiến trúc không giúp ích gì cho việc phân tích hệ thống và nghiệp vụ của tổ chức",
        "Mất nhiều thời gian thương lượng, và tốn kém để giữ mô hình nhất quán khi hệ thống thay đổi",
        "Các khung kiến trúc chỉ dùng được cho hệ thống có một chủ sở hữu và một máy chủ duy nhất",
        "Mô hình kiến trúc làm hệ thống chạy chậm hơn vì phải đọc mô hình mỗi khi có yêu cầu"
      ],
      "key": [
        1
      ],
      "source": "ASE_Chap7.pdf (Slide 47)",
      "why": "Slide 47: phát triển mô hình ban đầu kéo dài, làm chậm cả hệ thống; giữ nhất quán khi tổ chức và các hệ con thay đổi rất tốn kém.",
      "bloom": 5,
      "lo": "L.O.1.2"
    },
    {
      "section": "9.5 Kiến trúc hệ của các hệ thống",
      "q": "Mẫu kiến trúc (architectural pattern) cho SoS có ích ở điểm nào?",
      "options": [
        "Bảo đảm hệ thống không bao giờ gặp sự cố trong khi vận hành",
        "Thay thế việc thương lượng với các chủ hệ thống về cách hợp tác",
        "Tự sinh ra mã nguồn hoàn chỉnh cho mọi hệ con có trong hệ thống",
        "Giúp thảo luận kiến trúc phù hợp, và giúp ghi lại, giải thích kiến trúc đã dùng"
      ],
      "key": [
        3
      ],
      "source": "ASE_Chap7.pdf (Slide 48)",
      "why": "Slide 48: mẫu kiến trúc là kiến trúc được khái quát, nhận ra được ở nhiều hệ thống khác nhau.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "10.1 Thách thức & Tích hợp mã nguồn",
      "q": "Khi dự án phần mềm lớn dần, yếu tố nào sau đây KHÔNG nằm trong các yếu tố làm việc phát triển phức tạp hơn theo slide?",
      "options": [
        "Số phiên bản của các gói thư viện",
        "Kích thước mã nguồn và số phụ thuộc",
        "Số màu sắc dùng trong giao diện",
        "Số lượng lập trình viên"
      ],
      "key": [
        2
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 3, 9)",
      "why": "Slide 3 nêu 4 yếu tố làm dự án lớn phức tạp hơn: kích thước mã nguồn, số phụ thuộc, số lượng lập trình viên và số phiên bản các gói thư viện. Số màu sắc dùng trong giao diện không thuộc nhóm yếu tố này.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "10.1 Thách thức & Tích hợp mã nguồn",
      "q": "Tích hợp (integration) trong phát triển phần mềm là gì?",
      "options": [
        "Đưa phần việc các lập trình viên làm riêng vào mã nguồn chính",
        "Chuyển chương trình từ máy phát triển sang máy khách hàng",
        "Kết nối máy tính của các lập trình viên vào cùng một mạng",
        "Dịch chương trình từ ngôn ngữ bậc cao sang mã máy"
      ],
      "key": [
        0
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 10)",
      "why": "Slide 10: nhiều người làm độc lập trên cùng mã nguồn, ví dụ A làm tính năng 1, B làm tính năng 2; xong thì phải tích hợp vào codebase chính.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "10.1 Thách thức & Tích hợp mã nguồn",
      "q": "Theo mainline integration, sau khi viết xong mã trên máy mình, lập trình viên nên làm theo thứ tự nào?",
      "options": [
        "Hợp nhất → đẩy lên mainline → kéo mainline về → kiểm tra bản build ổn",
        "Kiểm tra bản build ổn → đẩy lên mainline → hợp nhất → kéo mainline về",
        "Đẩy lên mainline → kiểm tra bản build ổn → kéo mainline về → hợp nhất",
        "Kéo mainline về → hợp nhất → kiểm tra bản build ổn → đẩy lên mainline"
      ],
      "key": [
        3
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 12, 13)",
      "why": "Slide 12: pull từ mainline, merge, và nếu bản build khỏe (healthy) thì mới push. Đẩy trước khi kiểm tra có thể làm hỏng mainline của cả nhóm.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "10.1 Thách thức & Tích hợp mã nguồn",
      "q": "Vì sao tích hợp thường xuyên lại ít đau đầu hơn tích hợp một lần sau ba tháng?",
      "options": [
        "Mỗi lần hợp nhất chỉ có ít thay đổi nên xung đột nhỏ và dễ tìm nguyên nhân",
        "Vì tích hợp thường xuyên thì không bao giờ xảy ra xung đột mã nguồn",
        "Vì tích hợp thường xuyên thì không cần chạy kiểm thử sau mỗi lần nữa",
        "Vì công cụ quản lý phiên bản tự sửa mọi lỗi nếu tích hợp mỗi ngày"
      ],
      "key": [
        0
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 14, 15, 17)",
      "why": "Slide 14–15: đội xuất sắc tích hợp thường xuyên hơn hẳn. Slide 17: không còn bước tích hợp lớn, ít có khả năng làm hỏng. Xung đột vẫn có thể xảy ra, chỉ là nhỏ hơn.",
      "bloom": 4,
      "lo": "L.O.2.2"
    },
    {
      "section": "10.2 Tích hợp liên tục (Continuous Integration)",
      "q": "Trong tích hợp liên tục, mỗi lần tích hợp được kiểm chứng bằng cách nào?",
      "options": [
        "Bản demo cho khách hàng xem và ký biên bản nghiệm thu",
        "Người quản lý đọc lại từng dòng mã trước khi cho đưa lên",
        "Bản build tự động, gồm biên dịch và chạy kiểm thử tự động",
        "Buổi họp duyệt mã của toàn nhóm vào cuối mỗi tháng"
      ],
      "key": [
        2
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 16)",
      "why": "Slide 16: CI là thực hành tích hợp thường xuyên, thường vài lần mỗi ngày, mỗi lần được xác nhận bằng build tự động.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "10.2 Tích hợp liên tục (Continuous Integration)",
      "q": "Phát biểu nào sau đây KHÔNG phải là lợi ích của Tích hợp liên tục (CI) được nêu trong slide?",
      "options": [
        "Ghi lại đầy đủ ai đã làm gì",
        "Phản hồi sớm và nhanh về lỗi biên dịch, kiểm thử, chuẩn viết mã",
        "Luôn có phiên bản chạy được và triển khai được vào bất cứ lúc nào",
        "Không cần viết kiểm thử vì máy chủ CI tự tìm lỗi"
      ],
      "key": [
        3
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 17)",
      "why": "Slide 17–18: CI giúp ghi nhận ai làm gì, phản hồi sớm về lỗi biên dịch/kiểm thử/chuẩn mã, và luôn có phiên bản chạy được. Tuy nhiên, máy chủ CI chỉ chạy các kiểm thử do nhóm phát triển viết sẵn chứ không tự tìm lỗi thay lập trình viên.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "10.2 Tích hợp liên tục (Continuous Integration)",
      "q": "Lập trình viên đẩy mã làm bản build bị hỏng, rồi chuyển sang làm tính năng khác vì \"mai sửa cũng được\". Người này vi phạm thực hành nào?",
      "options": [
        "Chạy build trên máy mình trước",
        "Sửa bản build hỏng ngay lập tức",
        "Mỗi lần đưa lên chỉ có thay đổi nhỏ",
        "Viết kiểm thử tự động"
      ],
      "key": [
        1
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 18)",
      "why": "Slide 18: \"Fix broken builds immediately\". Bản build hỏng khiến cả nhóm không biết thay đổi mới của mình có đúng hay không. Các thực hành khác: commit thường xuyên, commit nhỏ, build cục bộ trước, chỉ commit mã chạy được, viết kiểm thử.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "10.2 Tích hợp liên tục (Continuous Integration)",
      "q": "Thành phần nào sau đây KHÔNG nằm trong mô hình Tích hợp liên tục (CI) ở slide 19?",
      "options": [
        "Phần mềm kế toán dự án",
        "Phần mềm quản lý phiên bản",
        "Quản lý phụ thuộc",
        "Phần mềm kiểm thử tự động"
      ],
      "key": [
        0
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 19)",
      "why": "Slide 19 liệt kê các thành phần của mô hình CI gồm: quản lý phiên bản, quản lý phụ thuộc, kiểm thử tự động, CI framework, quản lý hạ tầng và tự động hóa build. Phần mềm kế toán dự án không phải thành phần của mô hình CI.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "10.2 Tích hợp liên tục (Continuous Integration)",
      "q": "Ghép đúng công cụ với nhóm của nó: GitHub, JUnit, Jenkins.",
      "options": [
        "Máy chủ CI; kho mã; khung kiểm thử",
        "Kho mã; máy chủ CI; khung kiểm thử",
        "Khung kiểm thử; máy chủ CI; kho mã",
        "Kho mã; khung kiểm thử; máy chủ CI"
      ],
      "key": [
        3
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 20)",
      "why": "Slide 20: kho mã gồm GitHub, Bitbucket, SVN; khung kiểm thử gồm JUnit, CppUnit, TestNG; CI gồm Jenkins, GitLab CI, Bamboo.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "10.2 Tích hợp liên tục (Continuous Integration)",
      "q": "Nhóm có máy chủ CI chạy mỗi khi có commit, nhưng mỗi người chỉ đẩy mã một lần mỗi tháng và không viết kiểm thử. Đánh giá nào đúng?",
      "options": [
        "Đã làm CI đúng cách, vì mã đẩy ít lần hơn sẽ làm giảm số lần build bị hỏng",
        "Chưa thật sự làm CI, vì thiếu tích hợp thường xuyên và thiếu kiểm thử tự động",
        "Chưa thật sự làm CI, vì mỗi thành viên phải có một máy chủ CI riêng cho mình",
        "Đã làm CI đúng cách, vì chỉ cần có máy chủ CI là đủ để gọi là tích hợp liên tục"
      ],
      "key": [
        1
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 18)",
      "why": "CI là một thực hành của nhóm, không phải chỉ là công cụ. Slide 18: muốn CI hoạt động, mỗi người phải commit thường xuyên, thay đổi nhỏ, viết kiểm thử tự động.",
      "bloom": 5,
      "lo": "L.O.2.2"
    },
    {
      "section": "10.3 Pipeline: lint, test, build, deploy",
      "q": "Tệp YAML trong ví dụ Flask định nghĩa bốn công việc nào?",
      "options": [
        "lint, test, build, deploy",
        "design, code, test, maintain",
        "pull, merge, commit, push",
        "plan, code, review, release"
      ],
      "key": [
        0
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 22)",
      "why": "Slide 22: bốn quy trình của pipeline CircleCI: kiểm tra mã tĩnh, kiểm thử, đóng gói, triển khai.",
      "bloom": 1,
      "lo": "L.O.3.2"
    },
    {
      "section": "10.3 Pipeline: lint, test, build, deploy",
      "q": "Bước lint (dùng Pylint) làm gì?",
      "options": [
        "Chạy mã với dữ liệu thật để đo tốc độ của ứng dụng",
        "Đóng gói ứng dụng thành ảnh Docker để triển khai",
        "Tìm lỗi có thể có và vấn đề định dạng mà không chạy mã",
        "Gửi ứng dụng lên máy chủ để người dùng thử nghiệm"
      ],
      "key": [
        2
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 23)",
      "why": "Slide 23: lint là một dạng phân tích tĩnh, nên chạy nhanh và thường đặt đầu pipeline. Liên hệ: phân tích tĩnh cũng được dùng trong kỹ nghệ an toàn và bảo mật.",
      "bloom": 2,
      "lo": "L.O.2.1"
    },
    {
      "section": "10.3 Pipeline: lint, test, build, deploy",
      "q": "Kiểm thử thay API thanh toán của bên thứ ba bằng đối tượng giả (mock), rồi kiểm tra mã giao tiếp với API có đúng không. Đây là mức kiểm thử nào theo slide?",
      "options": [
        "Kiểm thử tích hợp",
        "Kiểm thử hiệu năng",
        "Kiểm thử chấp nhận",
        "Kiểm thử đơn vị"
      ],
      "key": [
        0
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 25)",
      "why": "Slide 25: integration test giả lập phụ thuộc bên thứ ba và xác nhận mã giao tiếp với chúng hoạt động như mong đợi. Performance test đo tốc độ và khả năng phản hồi.",
      "bloom": 3,
      "lo": "L.O.3.2"
    },
    {
      "section": "10.3 Pipeline: lint, test, build, deploy",
      "q": "Kiểm thử hồi quy (regression testing) nhằm mục đích gì?",
      "options": [
        "Kiểm tra lần đầu các tính năng mới chưa từng được kiểm thử trong dự án",
        "Đo số người dùng tối đa mà hệ thống có thể phục vụ trong cùng một lúc",
        "Đưa phần mềm trở về phiên bản cũ khi phát hiện lỗi trong môi trường thật",
        "Bảo đảm phần đã phát triển và kiểm thử trước đó vẫn chạy đúng sau khi thay đổi"
      ],
      "key": [
        3
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 26)",
      "why": "Slide 26: chạy lại kiểm thử chức năng và phi chức năng sau thay đổi. Đưa về phiên bản cũ là rollback, khác với regression testing.",
      "bloom": 2,
      "lo": "L.O.3.2"
    },
    {
      "section": "10.3 Pipeline: lint, test, build, deploy",
      "q": "Bộ kiểm thử có 20.000 ca, chạy hết mất 9 giờ, nhưng thay đổi chỉ chạm một mô-đun nhỏ. Kiểu hồi quy nào phù hợp nhất cho mỗi commit?",
      "options": [
        "Viết lại toàn bộ bộ kiểm thử cho mô-đun đó",
        "Chạy lại tất cả (Retest all)",
        "Chọn lọc ca kiểm thử liên quan (Regression test selection)",
        "Bỏ kiểm thử hồi quy cho đến khi phát hành"
      ],
      "key": [
        2
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 26)",
      "why": "Ba kiểu ở slide 26: chạy lại tất cả, chọn lọc ca kiểm thử, sắp ưu tiên ca kiểm thử. Chạy tất cả sau mỗi commit sẽ làm mất phản hồi nhanh; có thể để dành cho bản build ban đêm.",
      "bloom": 4,
      "lo": "L.O.3.2"
    },
    {
      "section": "10.3 Pipeline: lint, test, build, deploy",
      "q": "Trong bước build, thuộc tính deploy của công việc docker/publish được đặt là false. Kết quả là gì?",
      "options": [
        "Xóa ảnh Docker cũ rồi dừng pipeline với trạng thái lỗi",
        "Dựng ảnh Docker nhưng không đẩy lên kho ảnh",
        "Dựng ảnh Docker và đẩy ngay lên kho ảnh công khai",
        "Không dựng ảnh Docker và bỏ qua toàn bộ bước build"
      ],
      "key": [
        1
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 28)",
      "why": "Slide 28: deploy = false để build ảnh mà không push. Nếu Docker build thất bại thì công việc cũng thất bại, nên bước này vẫn kiểm tra được Dockerfile.",
      "bloom": 3,
      "lo": "L.O.3.2"
    },
    {
      "section": "10.3 Pipeline: lint, test, build, deploy",
      "q": "Docker giúp ích gì cho việc phát hành phần mềm?",
      "options": [
        "Quản lý phiên bản mã nguồn và giải quyết xung đột khi hợp nhất",
        "Thay thế hệ quản trị CSDL và giảm dung lượng dữ liệu cần lưu trữ",
        "Tự sinh kiểm thử đơn vị và báo cáo độ bao phủ cho mỗi lần commit",
        "Tách ứng dụng khỏi hạ tầng và giảm thời gian từ khi viết mã đến khi chạy thật"
      ],
      "key": [
        3
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 29)",
      "why": "Slide 29: Docker là nền tảng mở để phát triển, chuyển giao và chạy ứng dụng trong container. Quản lý phiên bản là việc của Git.",
      "bloom": 2,
      "lo": "L.O.3.2"
    },
    {
      "section": "10.3 Pipeline: lint, test, build, deploy",
      "q": "Bạn thiết kế pipeline cho một ứng dụng web. Thứ tự và điều kiện nào hợp lý nhất?",
      "options": [
        "lint → kiểm thử tự động → build ảnh → triển khai lên môi trường thử; bước nào lỗi thì dừng và báo ngay",
        "build ảnh → triển khai lên môi trường thật → lint; bỏ kiểm thử tự động để pipeline chạy nhanh hơn",
        "lint → kiểm thử tự động → build ảnh → triển khai; bước nào lỗi thì vẫn chạy tiếp để kịp ngày phát hành",
        "Triển khai lên môi trường thật → build ảnh → kiểm thử tự động → lint; lỗi ở đâu thì ghi lại để xử lý sau"
      ],
      "key": [
        0
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 18, 22, 26)",
      "why": "Bước nhanh và rẻ đặt trước để có phản hồi sớm; chỉ mã đã qua kiểm thử mới được đóng gói và triển khai. Dừng ngay khi lỗi để không đưa bản hỏng đến người dùng.",
      "bloom": 6,
      "lo": "L.O.3.2"
    },
    {
      "section": "10.4 Chuyển giao liên tục & DevOps",
      "q": "Theo slide, chuyển giao liên tục (continuous delivery) mở rộng CI ở điểm nào?",
      "options": [
        "Chỉ phát hành phần mềm một lần duy nhất khi toàn bộ dự án đã hoàn thành",
        "Tự động đưa các thay đổi đến môi trường kiểm thử hoặc môi trường thật sau bước build",
        "Bỏ bước biên dịch và kiểm thử để đưa sản phẩm tới tay người dùng nhanh hơn",
        "Chuyển trách nhiệm viết mã nguồn từ đội phát triển sang cho đội vận hành"
      ],
      "key": [
        1
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 32)",
      "why": "Slide 32: nhóm làm việc theo chu kỳ ngắn để phần mềm có thể được phát hành tin cậy bất cứ lúc nào. CI dừng ở build và kiểm thử; CD tiếp tục đến triển khai.",
      "bloom": 4,
      "lo": "L.O.4.2"
    },
    {
      "section": "10.4 Chuyển giao liên tục & DevOps",
      "q": "\"Nhầm lẫn giữa continuous delivery và continuous deployment\" là một cạm bẫy. Theo cách hiểu phổ biến, hai khái niệm khác nhau ở đâu?",
      "options": [
        "Delivery: tự động lên môi trường thật; Deployment: luôn sẵn sàng phát hành, cần người duyệt",
        "Delivery: dành cho ứng dụng di động; Deployment: dành riêng cho ứng dụng web trên máy chủ",
        "Delivery: luôn sẵn sàng phát hành, có thể cần người duyệt; Deployment: tự động lên môi trường thật",
        "Delivery: giao tài liệu cho khách hàng; Deployment: giao mã nguồn cho khách hàng của dự án"
      ],
      "key": [
        2
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 34)",
      "why": "Slide 34 chỉ nêu tên cạm bẫy, phần phân biệt là kiến thức bổ sung theo cách hiểu phổ biến. Lưu ý: định nghĩa ở slide 32 dùng cụm \"testing and/or production\", nên khi làm bài hãy đọc kỹ câu hỏi theo slide.",
      "bloom": 4,
      "lo": "L.O.4.2"
    },
    {
      "section": "10.4 Chuyển giao liên tục & DevOps",
      "q": "Công ty tự động hóa ngay quy trình phát hành rối rắm hiện có, không có bảng theo dõi số liệu. Đánh giá nào đúng nhất?",
      "options": [
        "Hợp lý: tự động hóa quy trình nào trước cũng như nhau, số liệu chỉ để trang trí báo cáo",
        "Hợp lý: khi đã tự động hóa thì không cần kỹ năng mới và cũng không cần bảo trì pipeline",
        "Dễ thất bại: có thể đang tự động hóa sai quy trình và không có số liệu để biết hiệu quả",
        "Dễ thất bại: CI/CD chỉ dùng được cho công ty có hơn một nghìn lập trình viên trở lên"
      ],
      "key": [
        2
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 34)",
      "why": "Slide 34 nêu các cạm bẫy: tự động hóa sai quy trình trước, nhầm delivery với deployment, phối hợp CI và CD kém, thiếu dashboard và số liệu, cần kỹ năng mới, bảo trì không dễ.",
      "bloom": 5,
      "lo": "L.O.4.2"
    },
    {
      "section": "10.4 Chuyển giao liên tục & DevOps",
      "q": "DevOps là gì?",
      "options": [
        "Công cụ quản lý phiên bản mã nguồn của một hãng lớn",
        "Tập thực hành kết hợp phát triển phần mềm và vận hành CNTT",
        "Chức danh thay thế cho Product Owner trong Scrum",
        "Ngôn ngữ lập trình dành cho kỹ sư vận hành hệ thống"
      ],
      "key": [
        1
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 35, 37)",
      "why": "Slide 37: DevOps phá bỏ rào cản giữa Dev và Ops, nhằm rút ngắn vòng đời phát triển và chuyển giao liên tục với chất lượng cao.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "10.4 Chuyển giao liên tục & DevOps",
      "q": "Đội vận hành chia sẻ số liệu thời gian thực cho đội phát triển để làm gì?",
      "options": [
        "Để đội phát triển học được hệ thống chạy ra sao trong điều kiện thật",
        "Để đội phát triển không cần viết kiểm thử trước khi phát hành",
        "Để đội phát triển chịu phạt mỗi khi hệ thống phản hồi chậm",
        "Để đội phát triển thay đội vận hành trực hệ thống ban đêm"
      ],
      "key": [
        0
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 38)",
      "why": "Slide 38: vòng phản hồi hai chiều. Số liệu từ ops giúp dev học từ thực tế; số liệu từ dev giúp ops dự đoán nhu cầu và góp ý sớm.",
      "bloom": 4,
      "lo": "L.O.4.2"
    },
    {
      "section": "10.4 Chuyển giao liên tục & DevOps",
      "q": "Nhóm bật tính năng mới cho 5% người dùng bằng một công tắc trong cấu hình, có vấn đề thì tắt ngay mà không cần triển khai lại. Đây là thực hành nào?",
      "options": [
        "Hạ tầng dưới dạng mã (Infrastructure as Code)",
        "Tiêm lỗi (Fault injection)",
        "Tự động mở rộng (Auto-scale)",
        "Cờ tính năng (Feature flags)"
      ],
      "key": [
        3
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 41)",
      "why": "Slide 41 liệt kê các thực hành DevOps. IaC: mô tả hạ tầng bằng tệp mã. Fault injection: cố ý gây lỗi để thử khả năng chịu lỗi. Auto-scale: tự tăng giảm tài nguyên theo tải.",
      "bloom": 3,
      "lo": "L.O.4.2"
    },
    {
      "section": "10.4 Chuyển giao liên tục & DevOps",
      "q": "\"Cuộc trò chuyện ba giai đoạn\" của DevOps gồm những gì?",
      "options": [
        "Kế hoạch, ngân sách, nhân sự",
        "Con người, quy trình, sản phẩm",
        "Phát triển, kiểm thử, vận hành",
        "Mã nguồn, dữ liệu, máy chủ"
      ],
      "key": [
        1
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 40)",
      "why": "Slide 40: People → Process → Products. Thứ tự này nhắc rằng DevOps bắt đầu từ con người và sự hợp tác, công cụ đến sau cùng.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "10.1 Thách thức & Tích hợp mã nguồn",
      "q": "Slide nêu ví dụ kho mã của Google, Facebook, Linux và dự án Geant4 để minh họa điều gì?",
      "options": [
        "Quy mô mã nguồn và số người đóng góp lớn khiến việc tích hợp trở thành thách thức",
        "Kho mã duy nhất (monolithic) luôn tốt hơn kho mã phân tán trong mọi trường hợp",
        "Chỉ công ty rất lớn mới cần quản lý phiên bản và kiểm thử tự động cho mã nguồn",
        "Dự án càng nhiều người đóng góp thì mã nguồn càng ít lỗi và càng dễ kiểm soát"
      ],
      "key": [
        0
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 4, 6, 7)",
      "why": "Slide 4 và 6–7: ví dụ Google có khoảng 2 tỷ dòng mã, Geant4 có gần 2 triệu dòng do 160 lập trình viên đóng góp với hơn 58.000 commit. Không cần thuộc các con số, chỉ cần hiểu ý chính.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "10.3 Pipeline: lint, test, build, deploy",
      "q": "Trong ví dụ Flask, ca kiểm thử test_404 gọi đường dẫn không tồn tại và mong nhận mã trạng thái 404. Nếu ứng dụng trả về 200, chuyện gì xảy ra trong pipeline?",
      "options": [
        "Bước lint thất bại, vì mã không đúng định dạng",
        "Ứng dụng vẫn được triển khai, rồi mới gửi báo cáo lỗi kiểm thử",
        "Bước test thất bại, và các bước phụ thuộc vào nó không chạy tiếp",
        "Pipeline vẫn thành công, vì 200 nghĩa là truy cập thành công"
      ],
      "key": [
        2
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 21, 24)",
      "why": "Kiểm thử so giá trị thật (200) với giá trị mong đợi (404), không khớp nên thất bại. 200 là phản hồi thành công của HTTP, nhưng ở đây là hành vi sai vì trang không tồn tại.",
      "bloom": 3,
      "lo": "L.O.3.2"
    },
    {
      "section": "10.3 Pipeline: lint, test, build, deploy",
      "q": "Vì sao nên chạy kiểm thử ở mỗi commit?",
      "options": [
        "Vì chạy ở mỗi commit thì không cần kiểm thử hồi quy trước khi phát hành",
        "Vì công cụ quản lý phiên bản không cho lưu commit chưa kiểm thử",
        "Vì kiểm thử nhiều lần sẽ tự sửa được các lỗi còn lại trong mã nguồn",
        "Phát hiện lỗi ngay khi vừa thay đổi, nên dễ biết commit nào gây ra"
      ],
      "key": [
        3
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 27)",
      "why": "Slide 27: chạy kiểm thử ở mỗi commit là điều cốt yếu cho thành công của dự án. Liên hệ slide 17: phản hồi sớm và nhanh là lợi ích hàng đầu của CI.",
      "bloom": 2,
      "lo": "L.O.3.2"
    },
    {
      "section": "10.3 Pipeline: lint, test, build, deploy",
      "q": "Trong ví dụ của slide, bước deploy đưa ứng dụng lên đâu?",
      "options": [
        "Máy chủ Jenkins của trường",
        "Máy tính cá nhân của lập trình viên",
        "Kho mã nguồn GitHub",
        "Heroku, dưới dạng ảnh Docker"
      ],
      "key": [
        3
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 30)",
      "why": "Slide 30: bước này cài công cụ Heroku, đăng nhập container, đẩy ảnh lên và phát hành ảnh cho ứng dụng web. Khóa truy cập được lấy từ biến môi trường, không viết thẳng trong tệp.",
      "bloom": 1,
      "lo": "L.O.3.2"
    },
    {
      "section": "10.4 Chuyển giao liên tục & DevOps",
      "q": "Theo hình ở slide 36, công việc nào thuộc phía Vận hành (Operations)?",
      "options": [
        "Lập kế hoạch và viết mã",
        "Quản lý hạ tầng và quản trị CSDL",
        "Phân tích yêu cầu và thiết kế",
        "Kiểm thử và đảm bảo chất lượng"
      ],
      "key": [
        1
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 36, 37)",
      "why": "Slide 36: Development gồm planning, development, testing, quality assurance; Operations gồm infrastructure management, security & compliance, database admin, network technician. DevOps nối hai phía này.",
      "bloom": 3,
      "lo": "L.O.4.2"
    },
    {
      "section": "10.4 Chuyển giao liên tục & DevOps",
      "q": "Các slide về bản đồ công cụ và lộ trình DevOps giúp rút ra điều gì?",
      "options": [
        "Hệ sinh thái công cụ rất rộng, nên chọn công cụ theo nhu cầu từng nhóm việc",
        "Phải học và dùng hết mọi công cụ thì mới được gọi là đang làm DevOps",
        "DevOps chỉ dùng được trong Visual Studio vì các công cụ đều của Microsoft",
        "Chỉ một công cụ duy nhất đáp ứng được mọi việc từ mã nguồn đến vận hành"
      ],
      "key": [
        0
      ],
      "source": "11_Ch11_CI_CD_DevOps_2023.pdf (Slide 42, 43)",
      "why": "Lộ trình ở slide 43 chia theo nhóm: CI/CD (Jenkins, GitLab CI), dựng hạ tầng (Terraform), điều phối container (Kubernetes), giám sát (Prometheus, Grafana), quản lý nhật ký. Hai slide này chủ yếu là hình tham khảo, ít khả năng hỏi chi tiết.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "11.1 Định nghĩa, lý thuyết & giá trị Scrum",
      "q": "Ba trụ cột thực nghiệm của Scrum là gì?",
      "options": [
        "Lập kế hoạch, thực hiện, đánh giá",
        "Con người, quy trình, công cụ",
        "Minh bạch, kiểm tra, thích ứng",
        "Cam kết, tập trung, cởi mở"
      ],
      "key": [
        2
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 4)",
      "why": "Transparency, inspection, adaptation. Tránh nhầm: cam kết, tập trung, cởi mở, tôn trọng, can đảm là năm giá trị của Scrum.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "11.1 Định nghĩa, lý thuyết & giá trị Scrum",
      "q": "Năm giá trị của Scrum là gì?",
      "options": [
        "Minh bạch, kiểm tra, thích ứng, tôn trọng, can đảm",
        "Cam kết, tập trung, kỷ luật, tốc độ, chất lượng",
        "Cam kết, tập trung, cởi mở, tôn trọng, can đảm",
        "Đơn giản, giao tiếp, phản hồi, tôn trọng, can đảm"
      ],
      "key": [
        2
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 5)",
      "why": "Commitment, Focus, Openness, Respect, Courage. Phương án \"đơn giản, giao tiếp, phản hồi, tôn trọng, can đảm\" là các giá trị của XP, dễ nhầm.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "11.1 Định nghĩa, lý thuyết & giá trị Scrum",
      "q": "Scrum được xây dựng trên nền tảng nào?",
      "options": [
        "Chủ nghĩa thực nghiệm và tư duy tinh gọn",
        "Chủ nghĩa giản lược và tư duy hệ thống",
        "Lý thuyết trò chơi và quản lý rủi ro",
        "Mô hình thác nước và quản lý chất lượng"
      ],
      "key": [
        0
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 4)",
      "why": "Thực nghiệm (empiricism): tri thức đến từ kinh nghiệm, quyết định dựa trên điều quan sát được. Tinh gọn (lean thinking): giảm lãng phí và tập trung vào điều thiết yếu.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "11.1 Định nghĩa, lý thuyết & giá trị Scrum",
      "q": "Nhóm báo \"xong 90%\" nhưng không ai thấy công việc thật còn lại. Vì sao buổi kiểm tra tiến độ trở nên vô ích?",
      "options": [
        "Vì kiểm tra tiến độ chỉ được phép làm vào cuối dự án",
        "Vì kiểm tra mà thiếu minh bạch thì gây hiểu sai và lãng phí",
        "Vì chỉ Scrum Master mới có quyền kiểm tra tiến độ của nhóm",
        "Vì Scrum không cho phép theo dõi tiến độ dưới bất kỳ hình thức nào"
      ],
      "key": [
        1
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 4, 5)",
      "why": "Chuỗi phụ thuộc: minh bạch giúp kiểm tra có ý nghĩa; kiểm tra giúp thích ứng. \"Inspection without transparency is misleading and wasteful\"; \"Inspection without adaptation is considered pointless\".",
      "bloom": 4,
      "lo": "L.O.2.2"
    },
    {
      "section": "11.1 Định nghĩa, lý thuyết & giá trị Scrum",
      "q": "Công ty bỏ Sprint Retrospective và vai trò Product Owner nhưng vẫn nói \"đang làm Scrum\". Theo Scrum Guide, nhận định nào đúng?",
      "options": [
        "Không phải Scrum, vì công ty chưa mua chứng chỉ cho Scrum Master",
        "Vẫn là Scrum, vì Scrum chỉ bắt buộc phải có Daily Scrum và Sprint",
        "Vẫn là Scrum, vì Scrum Guide cho phép bỏ bớt sự kiện để phù hợp công ty",
        "Có thể chỉ dùng một phần của Scrum, nhưng kết quả đó không phải là Scrum"
      ],
      "key": [
        3
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 4, 14)",
      "why": "End Note: khung Scrum là bất biến; hiện thực chỉ một phần thì có thể, nhưng kết quả không phải Scrum. Đồng thời, Scrum cố ý không đầy đủ, nên được thêm kỹ thuật khác vào bên trong khung.",
      "bloom": 4,
      "lo": "L.O.2.2"
    },
    {
      "section": "11.2 Scrum Team & các trách nhiệm",
      "q": "Scrum Team gồm những ai và thường có quy mô bao nhiêu?",
      "options": [
        "Một Scrum Master và các Developers, không có Product Owner; luôn đúng 7 người",
        "Một Project Manager, một Scrum Master và các Tester; thường 15 người trở xuống",
        "Hai Product Owner, một Scrum Master và các Developers; thường 20 người trở xuống",
        "Một Scrum Master, một Product Owner và các Developers; thường 10 người trở xuống"
      ],
      "key": [
        3
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 6)",
      "why": "Scrum Guide 2020: \"typically 10 or fewer people\", gồm một Scrum Master, một Product Owner và các Developers. Đây là con số cần nhớ khi thi.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "11.2 Scrum Team & các trách nhiệm",
      "q": "\"Tự quản\" (self-managing) và \"đa năng\" (cross-functional) nghĩa là gì?",
      "options": [
        "Tự quản: Scrum Master phân công công việc; đa năng: nhóm có thành viên từ nhiều công ty",
        "Tự quản: nhóm tự quyết ai làm gì, khi nào, thế nào; đa năng: nhóm có đủ mọi kỹ năng cần thiết",
        "Tự quản: nhóm không cần báo cáo với bất kỳ ai; đa năng: mỗi người phải biết làm mọi việc",
        "Tự quản: nhóm tự quyết mức lương của mình; đa năng: nhóm làm nhiều sản phẩm cùng một lúc"
      ],
      "key": [
        1
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 6)",
      "why": "Tránh nhầm: đa năng nói về cả nhóm, không đòi mỗi người biết mọi thứ. Ngoài ra, trong Scrum Team không có nhóm con hay cấp bậc.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "11.2 Scrum Team & các trách nhiệm",
      "q": "Ai chịu trách nhiệm tạo Sprint Backlog và điều chỉnh kế hoạch mỗi ngày hướng tới Sprint Goal?",
      "options": [
        "Các bên liên quan",
        "Scrum Master",
        "Developers",
        "Product Owner"
      ],
      "key": [
        2
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 6)",
      "why": "Bốn trách nhiệm của Developers: tạo kế hoạch cho Sprint (Sprint Backlog); đảm bảo chất lượng bằng cách theo Definition of Done; điều chỉnh kế hoạch mỗi ngày; nhắc nhau có trách nhiệm như người làm nghề.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "11.2 Scrum Team & các trách nhiệm",
      "q": "Product Owner nhờ một Developer viết các mục Product Backlog. Nếu các mục đó khó hiểu, ai chịu trách nhiệm?",
      "options": [
        "Product Owner",
        "Scrum Master",
        "Cả nhóm cùng chịu, không ai cụ thể",
        "Developer đã viết"
      ],
      "key": [
        0
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 7)",
      "why": "Product Owner có thể tự làm hoặc giao người khác, nhưng vẫn là người chịu trách nhiệm (remains accountable). Phân biệt: người làm việc và người chịu trách nhiệm có thể khác nhau.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "11.2 Scrum Team & các trách nhiệm",
      "q": "Ban giám đốc đề nghị lập \"hội đồng Product Owner\" năm người để bỏ phiếu về thứ tự backlog. Đánh giá nào đúng theo Scrum Guide?",
      "options": [
        "Đúng với Scrum: thứ tự backlog phải do đa số phiếu của các bên liên quan quyết định",
        "Đúng với Scrum: mỗi bên liên quan phải có một Product Owner riêng trong nhóm",
        "Trái với Scrum: Product Owner là một người, có thể đại diện nhu cầu của nhiều bên",
        "Trái với Scrum: chỉ Scrum Master mới có quyền sắp thứ tự các mục trong backlog"
      ],
      "key": [
        2
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 7)",
      "why": "\"The Product Owner is one person, not a committee.\" Ai muốn thay đổi backlog thì thuyết phục Product Owner. Lấy ý kiến nhiều người vẫn được, nhưng quyết định thuộc về một người.",
      "bloom": 5,
      "lo": "L.O.2.2"
    },
    {
      "section": "11.2 Scrum Team & các trách nhiệm",
      "q": "Scrum Master nên làm gì khi nhóm bị chặn vì chưa có tài khoản môi trường thử nghiệm?",
      "options": [
        "Thúc đẩy việc gỡ bỏ trở ngại, cùng nhóm và tổ chức tìm cách giải quyết",
        "Tự viết phần mã còn thiếu để nhóm không phải chờ tài khoản",
        "Giao việc cho từng Developer và theo dõi giờ làm của mỗi người",
        "Hủy Sprint ngay vì nhóm không hoàn thành đúng kế hoạch đề ra"
      ],
      "key": [
        0
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 7)",
      "why": "Scrum Master \"causing the removal of impediments\", tức làm cho trở ngại được gỡ, không nhất thiết tự làm hết. Scrum Master là lãnh đạo phục vụ, không phân công việc; chỉ Product Owner có quyền hủy Sprint.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "11.2 Scrum Team & các trách nhiệm",
      "q": "Ba Scrum Team cùng làm một sản phẩm. Quy tắc nào đúng theo Scrum Guide 2020?",
      "options": [
        "Dùng chung Sprint Backlog, nhưng Product Goal của mỗi nhóm khác nhau",
        "Mỗi nhóm có Product Goal, Product Backlog và Product Owner riêng",
        "Dùng chung Scrum Master, nhưng Product Backlog của mỗi nhóm khác nhau",
        "Dùng chung Product Goal, Product Backlog và Product Owner"
      ],
      "key": [
        3
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 6)",
      "why": "Scrum Guide 2020: nếu Scrum Team quá lớn thì chia thành nhiều nhóm gắn kết, cùng tập trung vào một sản phẩm, nên dùng chung Product Goal, Product Backlog và Product Owner. Mỗi nhóm vẫn có Sprint Backlog riêng. Slide Ch3 ghi mỗi nhóm một Product Owner; ở đây chấm theo Scrum Guide.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "11.3 Các sự kiện Scrum",
      "q": "Sự kiện nào chứa tất cả các sự kiện khác của Scrum?",
      "options": [
        "Sprint Planning",
        "Sprint",
        "Sprint Review",
        "Daily Scrum"
      ],
      "key": [
        1
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 8)",
      "why": "Sprint là vật chứa, dài một tháng hoặc ngắn hơn. Sprint mới bắt đầu ngay sau khi Sprint trước kết thúc, không có \"tuần nghỉ\" ở giữa.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "11.3 Các sự kiện Scrum",
      "q": "Với Sprint một tháng, thời lượng tối đa của Sprint Planning, Sprint Review và Sprint Retrospective lần lượt là?",
      "options": [
        "8 giờ, 3 giờ, 4 giờ",
        "4 giờ, 2 giờ, 1 giờ",
        "8 giờ, 4 giờ, 3 giờ",
        "4 giờ, 8 giờ, 3 giờ"
      ],
      "key": [
        2
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 10, 11)",
      "why": "Mẹo nhớ: 8 – 4 – 3, theo đúng thứ tự diễn ra. Daily Scrum luôn 15 phút, không phụ thuộc độ dài Sprint. Sprint ngắn hơn thì các sự kiện thường ngắn hơn.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "11.3 Các sự kiện Scrum",
      "q": "Ba chủ đề của Sprint Planning trả lời các câu hỏi nào?",
      "options": [
        "Ai làm; làm ở đâu; làm mất bao nhiêu tiền",
        "Vì sao Sprint có giá trị; làm được gì trong Sprint; thực hiện thế nào",
        "Hôm qua làm gì; hôm nay làm gì; gặp trở ngại gì",
        "Điều gì tốt; điều gì chưa tốt; cần cải thiện gì"
      ],
      "key": [
        1
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 9)",
      "why": "Why → What → How, tương ứng Sprint Goal, các mục được chọn, và kế hoạch: ba thành phần của Sprint Backlog. \"Hôm qua, hôm nay, trở ngại\" là câu hỏi quen dùng ở Daily Scrum; \"tốt, chưa tốt, cải thiện\" thuộc Retrospective.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "11.3 Các sự kiện Scrum",
      "q": "Trong Sprint Planning, ai quyết định số lượng mục Product Backlog đưa vào Sprint?",
      "options": [
        "Product Owner, sau đó thông báo cho Developers",
        "Scrum Master, dựa trên vận tốc của Sprint trước",
        "Các bên liên quan, thông qua bỏ phiếu",
        "Developers, thông qua thảo luận với Product Owner"
      ],
      "key": [
        3
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 9)",
      "why": "\"Through discussion with the Product Owner, the Developers select items\". Product Owner sắp thứ tự ưu tiên; Developers biết năng lực và Definition of Done nên chọn khối lượng.",
      "bloom": 3,
      "lo": "L.O.3.2"
    },
    {
      "section": "11.3 Các sự kiện Scrum",
      "q": "Trong tình huống Daily Scrum kéo dài 45 phút vào cùng giờ, cùng chỗ mỗi ngày để từng người báo cáo chi tiết cho trưởng phòng, chi tiết nào sau đây là ĐÚNG với Scrum Guide 2020?",
      "options": [
        "Không tập trung vào tiến độ hướng tới Sprint Goal và kế hoạch cho ngày làm việc tiếp theo",
        "Kéo dài vượt quá thời lượng 15 phút",
        "Tổ chức vào cùng giờ và cùng chỗ mỗi ngày",
        "Biến buổi họp thành buổi báo cáo cho cấp trên thay vì sự kiện dành cho Developers"
      ],
      "key": [
        2
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 10)",
      "why": "Theo Scrum Guide 2020 (Trang 10), Daily Scrum được tổ chức vào cùng giờ và cùng địa điểm mỗi ngày làm việc để giảm độ phức tạp. Ba điểm còn lại đều vi phạm Scrum Guide vì Daily Scrum là sự kiện tối đa 15 phút dành cho Developers, tập trung vào tiến độ hướng tới Sprint Goal và kế hoạch hành động cho ngày tiếp theo.",
      "bloom": 4,
      "lo": "L.O.4.2"
    },
    {
      "section": "11.3 Các sự kiện Scrum",
      "q": "Mục đích của Sprint Review là gì?",
      "options": [
        "Kiểm tra kết quả của Sprint và xác định các điều chỉnh tiếp theo cùng các bên liên quan",
        "Phê duyệt chính thức để cho phép phát hành phần mềm tới tay người dùng",
        "Kiểm tra cách làm việc của nhóm và lập kế hoạch để tăng chất lượng, hiệu quả",
        "Kiểm tra tiến độ hằng ngày hướng tới mục tiêu và điều chỉnh công việc sắp tới"
      ],
      "key": [
        0
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 10)",
      "why": "Review nhìn vào sản phẩm; Retrospective nhìn vào cách làm việc. Sprint Review là buổi làm việc, không chỉ trình bày, và không bao giờ được xem là cổng để phát hành giá trị.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "11.3 Các sự kiện Scrum",
      "q": "Nhóm nhận ra kiểm thử thường dồn vào cuối Sprint và muốn đổi cách làm. Sự kiện nào phù hợp nhất để bàn?",
      "options": [
        "Sprint Retrospective",
        "Product Backlog refinement",
        "Sprint Planning",
        "Sprint Review"
      ],
      "key": [
        0
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 11)",
      "why": "Retrospective xét con người, tương tác, quy trình, công cụ và Definition of Done để tìm cải tiến. Cải tiến quan trọng nhất có thể được đưa vào Sprint Backlog kế tiếp. Refinement là hoạt động, không phải sự kiện.",
      "bloom": 3,
      "lo": "L.O.3.2"
    },
    {
      "section": "11.3 Các sự kiện Scrum",
      "q": "Thị trường đổi, Sprint Goal không còn ý nghĩa. Ai có quyền hủy Sprint?",
      "options": [
        "Giám đốc công ty",
        "Chỉ Scrum Master",
        "Chỉ Product Owner",
        "Toàn bộ Developers qua bỏ phiếu"
      ],
      "key": [
        2
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 9)",
      "why": "\"Only the Product Owner has the authority to cancel the Sprint\". Điều kiện là Sprint Goal đã lỗi thời, không phải vì nhóm làm chậm.",
      "bloom": 3,
      "lo": "L.O.4.2"
    },
    {
      "section": "11.3 Các sự kiện Scrum",
      "q": "Theo Scrum Guide 2020, thay đổi nào sau đây ĐƯỢC PHÉP thực hiện trong quá trình diễn ra một Sprint?",
      "options": [
        "Thêm công việc khiến nhóm không thể đạt được Sprint Goal",
        "Tinh chỉnh Product Backlog khi cần và làm rõ, thương lượng lại phạm vi với Product Owner khi hiểu thêm",
        "Kéo dài thời lượng Sprint thêm vài ngày để hoàn thành hết các mục còn dang dở",
        "Hạ mức chất lượng sản phẩm để kịp hoàn thành mọi mục trong Sprint Backlog"
      ],
      "key": [
        1
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 8)",
      "why": "Scrum Guide 2020 (Trang 8) quy định 4 nguyên tắc trong Sprint: không thay đổi gây nguy hiểm cho Sprint Goal; chất lượng không giảm; Product Backlog được tinh chỉnh khi cần; và phạm vi có thể được làm rõ, thương lượng lại với Product Owner khi nhóm học hỏi thêm. Thời lượng Sprint là cố định (timeboxed), không kéo dài.",
      "bloom": 4,
      "lo": "L.O.4.2"
    },
    {
      "section": "11.4 Tạo phẩm & cam kết",
      "q": "Cam kết (commitment) gắn với Product Backlog, Sprint Backlog và Increment lần lượt là gì?",
      "options": [
        "Product Goal, Definition of Done, Sprint Goal",
        "Sprint Goal, Product Goal, Definition of Done",
        "Definition of Done, Sprint Goal, Product Goal",
        "Product Goal, Sprint Goal, Definition of Done"
      ],
      "key": [
        3
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 11)",
      "why": "Mẹo: tên đi theo cặp: Product–Product Goal, Sprint–Sprint Goal, còn Increment là phần \"đã xong\" nên đi với Definition of Done.",
      "bloom": 1,
      "lo": "L.O.3.2"
    },
    {
      "section": "11.4 Tạo phẩm & cam kết",
      "q": "Phát biểu nào sau đây ĐÚNG về hoạt động tinh chỉnh Product Backlog (Product Backlog refinement) theo Scrum Guide 2020?",
      "options": [
        "Là hoạt động liên tục để chia nhỏ, làm rõ các mục và Developers làm công việc đó chịu trách nhiệm ước lượng kích thước",
        "Chỉ do Scrum Master thực hiện độc lập mà không cần sự tham gia của Developers",
        "Là một trong năm sự kiện chính thức của Scrum với thời lượng cố định 2 giờ mỗi tuần",
        "Chỉ được thực hiện duy nhất một lần trước khi Sprint đầu tiên bắt đầu"
      ],
      "key": [
        0
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 11, 12)",
      "why": "Theo Scrum Guide 2020 (Trang 11–12), tinh chỉnh Product Backlog là hoạt động diễn ra liên tục để chia nhỏ và làm rõ các mục, trong đó Developers thực hiện công việc chịu trách nhiệm ước lượng kích thước. Đây không phải là một trong 5 sự kiện chính thức của Scrum và không chỉ làm một lần duy nhất.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "11.4 Tạo phẩm & cam kết",
      "q": "Sprint Backlog gồm những gì?",
      "options": [
        "Toàn bộ Product Backlog đã sắp thứ tự theo giá trị cho khách hàng",
        "Sprint Goal, các mục Product Backlog được chọn và kế hoạch thực hiện",
        "Danh sách lỗi tìm thấy ở Sprint trước và người phải sửa từng lỗi",
        "Báo cáo giờ làm của từng thành viên và biểu đồ tiến độ của nhóm"
      ],
      "key": [
        1
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 12)",
      "why": "Sprint Backlog = why (Sprint Goal) + what (các mục) + how (kế hoạch). Nó do Developers lập, dành cho Developers, và được cập nhật suốt Sprint.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "11.4 Tạo phẩm & cam kết",
      "q": "Cuối Sprint, một mục đã chạy được nhưng chưa có kiểm thử theo yêu cầu của Definition of Done. Nên làm gì?",
      "options": [
        "Đưa mục đó về Product Backlog, không trình bày ở Sprint Review",
        "Sửa Definition of Done cho nhẹ hơn để mục đó được tính là xong",
        "Phát hành luôn, vì chức năng đã chạy được cho người dùng",
        "Trình bày ở Sprint Review với ghi chú \"xong 95%\""
      ],
      "key": [
        0
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 13)",
      "why": "Mục không đạt Definition of Done thì không được phát hành, thậm chí không được trình bày ở Sprint Review; nó quay lại Product Backlog để xem xét sau.",
      "bloom": 3,
      "lo": "L.O.3.2"
    },
    {
      "section": "11.4 Tạo phẩm & cam kết",
      "q": "Vì sao có thể phát hành Increment trước khi Sprint kết thúc?",
      "options": [
        "Product Owner có thể bỏ Definition of Done nếu khách hàng cần dùng gấp một tính năng",
        "Mỗi Sprint chỉ được có một Increment, nên phát hành sớm thì Sprint cũng kết thúc sớm",
        "Increment ra đời ngay khi mục đạt Definition of Done, và Sprint Review không phải cổng phát hành",
        "Scrum yêu cầu mỗi ngày phải phát hành ít nhất một Increment cho khách hàng sử dụng"
      ],
      "key": [
        2
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 12, 13)",
      "why": "Có thể tạo nhiều Increment trong một Sprint. Đây là điểm nối Scrum với chuyển giao liên tục: mục nào đạt chuẩn là có thể giao ngay.",
      "bloom": 4,
      "lo": "L.O.3.2"
    },
    {
      "section": "11.4 Tạo phẩm & cam kết",
      "q": "Giữa Sprint, nhóm nhận ra công việc nhiều hơn dự kiến. Cách xử lý nào đúng nhất?",
      "options": [
        "Giữ nguyên mọi mục, bỏ bớt kiểm thử để hoàn thành đủ số mục đã chọn ban đầu",
        "Thương lượng phạm vi Sprint Backlog với Product Owner mà không ảnh hưởng Sprint Goal",
        "Kéo dài Sprint thêm một tuần cho đến khi hoàn thành hết các mục đã chọn",
        "Bỏ Sprint Goal và làm tiếp các mục theo thứ tự từ dễ đến khó cho đủ số lượng"
      ],
      "key": [
        1
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 12)",
      "why": "Sprint Goal là cam kết, nhưng cho phép linh hoạt về công việc cụ thể. Sprint có độ dài cố định nên không kéo dài; chất lượng không được giảm.",
      "bloom": 5,
      "lo": "L.O.4.2"
    },
    {
      "section": "11.4 Tạo phẩm & cam kết",
      "q": "Bạn viết Sprint Goal cho Sprint làm chức năng giỏ hàng. Câu nào là Sprint Goal tốt nhất?",
      "options": [
        "Làm giỏ hàng, sửa trang quản trị, nâng cấp máy chủ và viết lại tài liệu hướng dẫn",
        "Mỗi lập trình viên viết ít nhất 500 dòng mã và sửa ít nhất 5 lỗi trong Sprint này",
        "Hoàn thành các mục 12, 15, 18, 21 và 27 trong Product Backlog trước thứ Sáu tuần sau",
        "Khách hàng có thể chọn sản phẩm và hoàn tất một đơn hàng đơn giản để ta kiểm chứng luồng mua"
      ],
      "key": [
        3
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 12)",
      "why": "Sprint Goal là mục tiêu duy nhất của Sprint, nói vì sao Sprint có giá trị với các bên liên quan, tạo sự gắn kết và vẫn linh hoạt về cách làm. Danh sách mục, số dòng mã, hay nhiều việc rời rạc đều không cho biết giá trị.",
      "bloom": 6,
      "lo": "L.O.4.2"
    },
    {
      "section": "11.4 Tạo phẩm & cam kết",
      "q": "Bạn lập Definition of Done cho nhóm làm ứng dụng ngân hàng. Bộ tiêu chí nào phù hợp nhất?",
      "options": [
        "Nút \"Chuyển tiền\" có màu xanh, hiển thị đúng tên người nhận, và báo lỗi khi số dư tài khoản không đủ",
        "Khách hàng khen giao diện đẹp, Sprint kết thúc đúng hạn, và mọi thành viên đều làm việc đủ số giờ",
        "Mã đã được duyệt, kiểm thử tự động đạt, quét bảo mật không có lỗi nặng, tích hợp với các Increment trước",
        "Lập trình viên thấy chức năng ổn, chạy được trên máy của mình, và đã gửi mã lên kho mã nguồn của nhóm"
      ],
      "key": [
        2
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 13)",
      "why": "Definition of Done mô tả trạng thái của Increment khi đạt chuẩn chất lượng, áp dụng cho mọi mục và kiểm tra được. Phương án về nút \"Chuyển tiền\" là tiêu chí chấp nhận (acceptance criteria) của riêng một mục.",
      "bloom": 6,
      "lo": "L.O.3.2"
    },
    {
      "section": "11.1 Định nghĩa, lý thuyết & giá trị Scrum",
      "q": "Vì sao Scrum Guide không mô tả chi tiết các kỹ thuật như ước lượng bằng điểm hay user story?",
      "options": [
        "Vì khung Scrum cố ý chưa đầy đủ, và các kỹ thuật phụ thuộc vào bối cảnh từng nơi",
        "Vì Scrum chỉ dùng cho công việc không liên quan đến phần mềm",
        "Vì các kỹ thuật đó bị cấm sử dụng trong Scrum",
        "Vì các kỹ thuật đó phải do Scrum Master tự phát minh ra"
      ],
      "key": [
        0
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 2, 4)",
      "why": "Trang 2 và 4: Scrum Guide chỉ định nghĩa các phần cần để hiện thực lý thuyết Scrum; nhiều quy trình, kỹ thuật có thể dùng bên trong khung. User story và story point không phải yêu cầu của Scrum.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "11.1 Định nghĩa, lý thuyết & giá trị Scrum",
      "q": "Một Developer nói thẳng rằng thiết kế nhóm chọn có lỗi nghiêm trọng, dù biết mọi người không muốn nghe. Giá trị nào của Scrum thể hiện rõ nhất?",
      "options": [
        "Tập trung",
        "Can đảm",
        "Tôn trọng",
        "Cam kết"
      ],
      "key": [
        1
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 5)",
      "why": "\"Courage to do the right thing, to work on tough problems\". Cởi mở (openness) cũng gần nghĩa, nhưng không có trong các phương án.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "11.2 Scrum Team & các trách nhiệm",
      "q": "Việc nào là Scrum Master phục vụ tổ chức, không phải phục vụ Scrum Team hay Product Owner?",
      "options": [
        "Giúp tìm kỹ thuật xác định Product Goal hiệu quả",
        "Huấn luyện thành viên về tự quản và đa năng",
        "Bảo đảm các sự kiện Scrum diễn ra và đúng thời lượng",
        "Dẫn dắt, đào tạo và huấn luyện tổ chức trong việc áp dụng Scrum"
      ],
      "key": [
        3
      ],
      "source": "2020-Scrum-Guide-US.pdf (Trang 8)",
      "why": "Trang 7–8 chia ba nhóm phục vụ. Với Product Owner: kỹ thuật xác định Product Goal, quản lý backlog. Với Scrum Team: huấn luyện tự quản, bảo đảm sự kiện diễn ra. Với tổ chức: dẫn dắt áp dụng Scrum, gỡ rào cản giữa các bên liên quan và Scrum Team.",
      "bloom": 4,
      "lo": "L.O.2.2"
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Công thức tính độ sẵn sàng (Availability) từ MTTF và MTTR là gì?",
      "options": [
        "A = 1 / (MTTF + MTTR)",
        "A = MTTF / (MTTF + MTTR)",
        "A = MTTF / MTTR",
        "A = MTTR / (MTTF + MTTR)"
      ],
      "key": [
        1
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 21-23) & Note.txt (buổi 5)",
      "why": "A = thời gian chạy tốt / tổng thời gian = Uptime / (Uptime + Downtime). MTTF là thời gian trung bình đến khi hỏng, MTTR là thời gian trung bình để sửa. MTTR / (MTTF + MTTR) là tỷ lệ ngừng, bằng 1 − A.",
      "bloom": 1,
      "lo": "L.O.1.1"
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Công thức tính thời gian ngừng tối đa khi biết độ sẵn sàng A và khoảng thời gian T là gì?",
      "options": [
        "Thời gian ngừng = A × T",
        "Thời gian ngừng = T − (1 − A)",
        "Thời gian ngừng = T / A",
        "Thời gian ngừng = (1 − A) × T"
      ],
      "key": [
        3
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 22, 23)",
      "why": "A × T là thời gian chạy tốt, phần còn lại là thời gian ngừng. Ví dụ A = 0,99 và T = 24 giờ = 1440 phút: ngừng 0,01 × 1440 = 14,4 phút mỗi ngày.",
      "bloom": 1,
      "lo": "L.O.1.1"
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Hệ thống có độ sẵn sàng 0,9 thì mỗi ngày (24 giờ) được ngừng tối đa bao lâu?",
      "options": [
        "14,4 phút",
        "216 phút",
        "144 phút",
        "90 phút"
      ],
      "key": [
        2
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 22, 23)",
      "why": "Ngừng = (1 − 0,9) × 1440 phút = 144 phút. Mỗi khi thêm một số 9, thời gian ngừng giảm 10 lần: 0,99 → 14,4 phút; 0,999 → 1,44 phút (86,4 giây, slide làm tròn là 84 giây); 0,9999 → 8,64 giây.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Trong 30 ngày (720 giờ), hệ thống ngừng tổng cộng 3,6 giờ. Độ sẵn sàng là bao nhiêu?",
      "options": [
        "0,995",
        "0,950",
        "0,964",
        "0,999"
      ],
      "key": [
        0
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 21-23) & Note.txt (buổi 5)",
      "why": "A = (720 − 3,6) / 720 = 716,4 / 720 = 0,995. Cách khác: tỷ lệ ngừng 3,6 / 720 = 0,005, nên A = 1 − 0,005 = 0,995.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Hệ thống có MTTR = 2 giờ và cần độ sẵn sàng ít nhất 0,99. MTTF tối thiểu là bao nhiêu?",
      "options": [
        "200 giờ",
        "99 giờ",
        "20 giờ",
        "198 giờ"
      ],
      "key": [
        3
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 21-23) & Note.txt (buổi 5)",
      "why": "Từ A = MTTF / (MTTF + MTTR) suy ra MTTF = A × MTTR / (1 − A) = 0,99 × 2 / 0,01 = 198 giờ. Tránh nhầm: 200 giờ là tổng MTTF + MTTR.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "2.2 Cảm nhận độ tin cậy & Độ đo (Metrics)",
      "q": "Hệ thống có MTTF = 100 giờ, MTTR = 10 giờ. Phương án nào làm tăng độ sẵn sàng nhiều nhất?",
      "options": [
        "Tăng MTTF lên 200 giờ",
        "Giảm MTTR xuống 2 giờ",
        "Giảm MTTR xuống 5 giờ",
        "Tăng MTTF lên 300 giờ"
      ],
      "key": [
        1
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 21-23) & Note.txt (buổi 5)",
      "why": "Hiện tại: 100/110 ≈ 0,909. MTTR = 2: 100/102 ≈ 0,980. MTTF = 200: 200/210 ≈ 0,952. MTTF = 300: 300/310 ≈ 0,968. MTTR = 5: 100/105 ≈ 0,952. Chỉ tỷ số MTTF/MTTR quyết định: 50 so với 20, 30 và 20.",
      "bloom": 4,
      "lo": "L.O.1.1"
    },
    {
      "section": "7.4 Cải tiến quy trình",
      "q": "Năm mức trưởng thành của CMMI ở slide 54, từ thấp đến cao, là gì?",
      "options": [
        "Managed → Initial → Defined → Optimizing → Quantitatively managed",
        "Initial → Defined → Managed → Quantitatively managed → Optimizing",
        "Initial → Managed → Defined → Quantitatively managed → Optimizing",
        "Initial → Repeatable → Defined → Managed → Optimizing"
      ],
      "key": [
        2
      ],
      "source": "Ch2 SW Processes.pdf (Slide 54)",
      "why": "Slide 54 là CMMI, slide 55 là SEI CMM. Dãy có \"Repeatable\" ở mức 2 là của SEI CMM, không phải CMMI.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "7.4 Cải tiến quy trình",
      "q": "So với SEI CMM (slide 55), mô hình CMMI (slide 54) đặt tên khác ở những mức nào?",
      "options": [
        "Mức 2 và mức 4",
        "Mức 1 và mức 3",
        "Mức 1 và mức 5",
        "Mức 3 và mức 5"
      ],
      "key": [
        0
      ],
      "source": "Ch2 SW Processes.pdf (Slide 54, 55)",
      "why": "SEI CMM: 2 Repeatable, 4 Managed. CMMI: 2 Managed, 4 Quantitatively managed. Dễ nhầm nhất là \"Managed\": trong SEI CMM là mức 4, trong CMMI là mức 2. Mức 1, 3, 5 giống nhau.",
      "bloom": 4,
      "lo": "L.O.4.2"
    },
    {
      "section": "12.1 Nền tảng Scrum (Axon Active, chấm theo Scrum Guide 2020)",
      "q": "Theo bài hướng dẫn của Axon Active, Scrum phù hợp để tạo và quản lý sản phẩm (product) hơn là dự án (project). Lý do là gì?",
      "options": [
        "Sản phẩm liên tục tạo giá trị và phát triển lâu dài, còn dự án có thời gian và phạm vi giới hạn",
        "Sản phẩm không cần khách hàng phản hồi, còn dự án phải có khách hàng tham gia suốt quá trình",
        "Sản phẩm chỉ cần một Sprint để hoàn thành, còn dự án cần rất nhiều Sprint nối tiếp nhau",
        "Sản phẩm có yêu cầu cố định từ đầu, còn dự án có yêu cầu thay đổi liên tục theo thị trường"
      ],
      "key": [
        0
      ],
      "source": "Axon Active – A Beginner's Guide to Agile Scrum",
      "why": "Dự án có ngày kết thúc và định nghĩa công việc cố định. Sản phẩm tiếp tục được cải tiến chừng nào còn người dùng, nên hợp với cách làm lặp, tăng dần và phản hồi thường xuyên của Scrum.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.1 Nền tảng Scrum (Axon Active, chấm theo Scrum Guide 2020)",
      "q": "Theo Scrum Guide 2020, Scrum gồm bao nhiêu trách nhiệm (accountabilities), tạo phẩm và sự kiện?",
      "options": [
        "3 trách nhiệm, 3 tạo phẩm, 4 sự kiện",
        "3 trách nhiệm, 5 tạo phẩm, 3 sự kiện",
        "5 trách nhiệm, 3 tạo phẩm, 5 sự kiện",
        "3 trách nhiệm, 3 tạo phẩm, 5 sự kiện"
      ],
      "key": [
        3
      ],
      "source": "2020-Scrum-Guide-US.pdf (Inspection; Scrum Team; Scrum Events)",
      "why": "3 trách nhiệm: Product Owner, Scrum Master, Developers. 3 tạo phẩm: Product Backlog, Sprint Backlog, Increment. 5 sự kiện: Sprint, Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective. Tránh nhầm: con số 4 là do không đếm Sprint, sự kiện chứa bốn sự kiện kia.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.1 Nền tảng Scrum (Axon Active, chấm theo Scrum Guide 2020)",
      "q": "Theo Scrum Guide 2020, ai quyết định nội dung các chủ đề Why, What, How trong Sprint Planning?",
      "options": [
        "Why: Product Owner tự đặt Sprint Goal; What: Product Owner giao mục cho nhóm; How: Scrum Master hướng dẫn cách làm",
        "Why: Scrum Master đặt Sprint Goal; What: các bên liên quan chọn mục; How: Developers và Product Owner cùng quyết định",
        "Why: cả Scrum Team đặt Sprint Goal; What: Developers chọn mục qua thảo luận với Product Owner; How: Developers",
        "Why: các bên liên quan đặt Sprint Goal; What: Scrum Master chọn mục theo năng lực; How: Product Owner"
      ],
      "key": [
        2
      ],
      "source": "2020-Scrum-Guide-US.pdf (Sprint Planning)",
      "why": "Why: Product Owner đề xuất cách tăng giá trị, sau đó cả Scrum Team cùng xác định Sprint Goal. What: Developers chọn các mục qua thảo luận với Product Owner. How: hoàn toàn do Developers quyết định. Tránh nhầm: bài của Axon Active nói gọn là \"Product Owner trả lời Why\", nhưng Product Owner chỉ đề xuất chứ không tự đặt Sprint Goal.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.1 Nền tảng Scrum (Axon Active, chấm theo Scrum Guide 2020)",
      "q": "Nhóm viết mã sạch, kiểm thử đầy đủ, nhưng làm ra chức năng không ai dùng. Theo cách nói trong bài của Axon Active, nhóm đã sai ở đâu?",
      "options": [
        "Xây sai thứ và sai cách, vì nhóm viết quá nhiều kiểm thử",
        "Xây đúng cách, nhưng xây sai thứ (building the wrong software)",
        "Xây đúng thứ, nhưng xây sai cách (building it the wrong way)",
        "Xây đúng thứ và đúng cách, nhưng giao hàng quá sớm"
      ],
      "key": [
        1
      ],
      "source": "Axon Active – A Beginner's Guide to Agile Scrum",
      "why": "Bài trích ý: xây sai phần mềm là vấn đề lớn hơn nhiều so với xây đúng phần mềm nhưng sai cách. Sprint Review giúp phát hiện sớm bằng câu hỏi \"đây có phải sản phẩm ta muốn không?\".",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.1 Nền tảng Scrum (Axon Active, chấm theo Scrum Guide 2020)",
      "q": "Hiểu lầm phổ biến nào về Scrum Master được bài của Axon Active nêu ra?",
      "options": [
        "Scrum Master là trưởng nhóm hoặc quản lý dự án",
        "Scrum Master là người hỗ trợ Product Owner và tổ chức",
        "Scrum Master là người gỡ bỏ trở ngại cho nhóm",
        "Scrum Master là người huấn luyện nhóm tự quản và đa năng"
      ],
      "key": [
        0
      ],
      "source": "Axon Active – A Beginner's Guide to Agile Scrum",
      "why": "Scrum Master là \"true leader\" đứng sau nhóm: huấn luyện, gỡ trở ngại, hỗ trợ sự kiện, giúp mọi người hiểu Scrum. Scrum Master không giao việc và không phải cấp trên của Developers. Ba phương án còn lại là trách nhiệm đúng.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.1 Nền tảng Scrum (Axon Active, chấm theo Scrum Guide 2020)",
      "q": "Scrum Master bận họp nên không dự Daily Scrum hôm nay. Theo bài của Axon Active, điều này có được không?",
      "options": [
        "Được, nhưng Developers phải hủy buổi họp và gửi báo cáo bằng email thay thế",
        "Được, miễn là Developers vẫn tổ chức, vì đây là buổi lập kế hoạch của Developers",
        "Không được, vì chỉ Scrum Master mới có quyền phân công việc trong ngày hôm đó",
        "Không được, vì Scrum Master phải thu báo cáo của từng người trong mỗi buổi họp"
      ],
      "key": [
        1
      ],
      "source": "Axon Active – A Beginner's Guide to Agile Scrum",
      "why": "Scrum Master bảo đảm Daily Scrum diễn ra, nhưng có thể không tham gia. Mục đích của buổi họp là Developers tìm ra việc tiếp theo để đạt Sprint Goal, không phải báo cáo cho cấp trên.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.1 Nền tảng Scrum (Axon Active, chấm theo Scrum Guide 2020)",
      "q": "Theo Scrum Guide 2020, các giới hạn 8 giờ, 4 giờ, 3 giờ lần lượt áp dụng cho những sự kiện nào của Sprint một tháng?",
      "options": [
        "Sprint Review, Sprint Planning, Sprint Retrospective",
        "Sprint Planning, Sprint Retrospective, Sprint Review",
        "Sprint Retrospective, Sprint Review, Sprint Planning",
        "Sprint Planning, Sprint Review, Sprint Retrospective"
      ],
      "key": [
        3
      ],
      "source": "2020-Scrum-Guide-US.pdf (Scrum Events)",
      "why": "Mẹo nhớ theo thứ tự diễn ra, thời lượng giảm dần: 8 – 4 – 3. Sprint ngắn hơn thì các sự kiện thường ngắn hơn. Daily Scrum luôn tối đa 15 phút.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.1 Nền tảng Scrum (Axon Active, chấm theo Scrum Guide 2020)",
      "q": "Bảng Scrum (Scrum board) giúp nhóm điều gì theo bài của Axon Active?",
      "options": [
        "Cho phép mỗi người mở càng nhiều việc càng tốt",
        "Chấm điểm năng suất từng người để xét thưởng cuối tháng",
        "Thấy luồng công việc và giới hạn số việc đang làm dở",
        "Thay thế Product Backlog và Sprint Goal của nhóm"
      ],
      "key": [
        2
      ],
      "source": "Axon Active – A Beginner's Guide to Agile Scrum",
      "why": "Bảng trực quan hóa luồng việc, giới hạn việc dang dở và hướng nhóm tập trung vào một việc tại một thời điểm. Nó phục vụ tính minh bạch, không phải công cụ giám sát cá nhân.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.1 Nền tảng Scrum (Axon Active, chấm theo Scrum Guide 2020)",
      "q": "Bài của Axon Active nhắc một nghiên cứu: chỉ khoảng 7% chức năng luôn được dùng, khoảng 45% không bao giờ được dùng. Số liệu này ủng hộ cách làm nào nhất?",
      "options": [
        "Xây đủ mọi chức năng ngay từ đầu để người dùng có nhiều lựa chọn hơn",
        "Giao phần giá trị nhất trước, lấy phản hồi sớm rồi mới quyết định làm tiếp",
        "Kéo dài Sprint để có thể hoàn thành nhiều chức năng hơn trong một lần",
        "Đo thành công của nhóm bằng tổng số chức năng đã làm xong mỗi Sprint"
      ],
      "key": [
        1
      ],
      "source": "Axon Active – A Beginner's Guide to Agile Scrum",
      "why": "Nếu gần một nửa chức năng không ai dùng thì làm nhiều chức năng hơn là lãng phí. Sprint ngắn tạo vòng phản hồi nhanh để phát hiện sớm hướng sai. Ý này càng quan trọng khi AI giúp viết mã nhanh hơn.",
      "bloom": 4,
      "lo": "L.O.4.2"
    },
    {
      "section": "12.1 Nền tảng Scrum (Axon Active, chấm theo Scrum Guide 2020)",
      "q": "Scrum Guide 2020 gọi Scrum Team là \"self-managing\" (tự quản). Điều này có nghĩa là gì?",
      "options": [
        "Nhóm chỉ được tự chọn giờ làm việc, còn công việc do Scrum Master giao",
        "Nhóm không cần Product Owner và Sprint Goal vì tự chọn mọi việc",
        "Nhóm tự quyết định trong nội bộ ai làm gì, khi nào và làm thế nào",
        "Nhóm không cần gặp các bên liên quan cho đến khi sản phẩm hoàn thành"
      ],
      "key": [
        2
      ],
      "source": "2020-Scrum-Guide-US.pdf (Scrum Team)",
      "why": "\"They internally decide who does what, when, and how.\" Tránh nhầm: bài của Axon Active và slide Ch3 dùng từ \"self-organizing\" (tự tổ chức) theo bản cũ; Scrum Guide 2020 dùng \"self-managing\". Tự quản không có nghĩa là bỏ Product Owner hay Sprint Goal.",
      "bloom": 4,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.1 Nền tảng Scrum (Axon Active, chấm theo Scrum Guide 2020)",
      "q": "Theo Axon Active, ba yếu tố minh bạch, kiểm tra, thích nghi liên quan với nhau thế nào?",
      "options": [
        "Phải minh bạch thì kiểm tra mới đúng; kiểm tra thấy lệch thì phải thích nghi sớm",
        "Phải thích nghi trước thì mới kiểm tra được; minh bạch chỉ cần khi kết thúc sản phẩm",
        "Kiểm tra xong thì không cần thích nghi nữa; minh bạch là việc riêng của Scrum Master",
        "Ba yếu tố độc lập với nhau; nhóm chỉ cần chọn một yếu tố phù hợp để áp dụng"
      ],
      "key": [
        0
      ],
      "source": "Axon Active – A Beginner's Guide to Agile Scrum",
      "why": "Đây là ba trụ cột của chủ nghĩa thực nghiệm: tri thức đến từ kinh nghiệm, quyết định dựa trên điều quan sát được. Thiếu minh bạch thì kiểm tra gây hiểu sai; kiểm tra mà không thích nghi thì vô ích.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.2 AI trong Scrum Team: vị trí & trách nhiệm",
      "q": "Quan điểm của Axon Active về vị trí của AI trong nhóm Scrum là gì?",
      "options": [
        "AI là Scrum Master mới, điều phối mọi sự kiện thay cho con người",
        "AI chỉ là công cụ bình thường, không cần thêm quy ước nào khi sử dụng",
        "AI là một Developer độc lập, có quyền và trách nhiệm như con người",
        "AI là năng lực mở rộng cho từng Developer, không phải thành viên nhóm"
      ],
      "key": [
        3
      ],
      "source": "Axon Active – AI Changes the Practice. The Scrum Team Stays",
      "why": "\"AI is not a team member. It is a capability that extends each Developer.\" Bài so sánh ba cách nhìn: coi AI là thành viên, coi như không có gì thay đổi, và coi AI là phần mở rộng của Developer. Axon Active chọn cách thứ ba.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.2 AI trong Scrum Team: vị trí & trách nhiệm",
      "q": "Vì sao Axon Active cho rằng coi AI là một thành viên nhóm là điểm yếu?",
      "options": [
        "Vì Scrum Guide quy định nhóm phải có đúng mười người và không được thêm ai",
        "Vì tác tử AI không có phán đoán và không thể chịu trách nhiệm như con người",
        "Vì tác tử AI chỉ dùng được cho tài liệu, không dùng được cho mã nguồn",
        "Vì tác tử AI viết mã chậm hơn con người nên làm giảm tốc độ của cả nhóm"
      ],
      "key": [
        1
      ],
      "source": "Axon Active – AI Changes the Practice. The Scrum Team Stays",
      "why": "AI tạo kết quả nhanh hơn tốc độ người duyệt, nên việc duyệt dễ thành bấm đồng ý cho xong. Khi có sự cố, phải có một con người chịu trách nhiệm; tác tử không thể đóng vai trò đó.",
      "bloom": 4,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.2 AI trong Scrum Team: vị trí & trách nhiệm",
      "q": "Minh dùng tác tử AI viết mô-đun thanh toán. Mô-đun gây lỗi khi chạy thật. Theo Axon Active, ai chịu trách nhiệm về phần mã AI tạo ra?",
      "options": [
        "Minh, vì người dùng AI sở hữu kết quả do AI tạo ra",
        "Không ai cả, vì mã do máy tạo ra nên là rủi ro khách quan",
        "Scrum Master, vì đã cho phép nhóm sử dụng công cụ AI",
        "Nhà cung cấp AI, vì mô hình của họ đã viết đoạn mã đó"
      ],
      "key": [
        0
      ],
      "source": "Axon Active – AI Changes the Practice. The Scrum Team Stays",
      "why": "Quy tắc: Developer dùng công cụ sở hữu kết quả; Scrum Team sở hữu Increment. \"You can delegate work to AI. You can never delegate responsibility.\"",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.2 AI trong Scrum Team: vị trí & trách nhiệm",
      "q": "Khi dùng AI, trách nhiệm với Increment của nhóm thay đổi thế nào so với Scrum Guide 2020?",
      "options": [
        "Không còn cần thiết, vì AI đã tự kiểm tra kết quả của chính nó",
        "Chuyển hẳn sang người trình bày kết quả tại buổi Sprint Review",
        "Chuyển sang công cụ AI đã tạo ra phần lớn mã nguồn trong Increment",
        "Không đổi: cả Scrum Team vẫn chịu trách nhiệm về Increment có giá trị"
      ],
      "key": [
        3
      ],
      "source": "Axon Active – AI Changes the Practice. The Scrum Team Stays; Scrum Guide 2020",
      "why": "Scrum Guide 2020: toàn bộ Scrum Team chịu trách nhiệm tạo Increment có giá trị, hữu ích mỗi Sprint. AI thay đổi cách làm (practice), không thay đổi nhóm và trách nhiệm.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.2 AI trong Scrum Team: vị trí & trách nhiệm",
      "q": "Theo tài liệu \"AI and Scrum\", vì sao vai trò Product Owner càng quan trọng khi có AI?",
      "options": [
        "Vì Product Owner phải tự viết toàn bộ mã nguồn thay cho các Developer trong nhóm",
        "Vì Product Owner chịu trách nhiệm sửa mọi lỗi kỹ thuật do AI tạo ra trong Sprint",
        "Vì xây dựng nhanh và rẻ hơn, nên \"nên xây gì và vì sao\" trở thành nút thắt chính",
        "Vì AI không đọc được Product Backlog nên Product Owner phải nhập lệnh từng dòng"
      ],
      "key": [
        2
      ],
      "source": "Scrum Guide Expansion Pack – AI and Scrum (v2026.1)",
      "why": "Khi viết mã không còn là phần chậm nhất, rủi ro lớn nhất là làm sai sản phẩm nhanh hơn. Product Owner đưa mục tiêu, ngữ cảnh, ràng buộc cho AI rồi đánh giá kết quả theo giá trị người dùng.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.2 AI trong Scrum Team: vị trí & trách nhiệm",
      "q": "Theo \"AI and Scrum\", công việc của Developer thay đổi thế nào khi dùng AI?",
      "options": [
        "Ít thời gian gõ mã ban đầu hơn, nhiều thời gian duyệt, kiểm thử và tích hợp hơn",
        "Chuyển hoàn toàn sang quản lý Product Backlog và làm việc với khách hàng",
        "Không còn chịu trách nhiệm về chất lượng, vì AI tự bảo đảm chất lượng mã",
        "Không cần hiểu kiến trúc nữa, chỉ cần viết câu lệnh cho AI và chờ kết quả trả về"
      ],
      "key": [
        0
      ],
      "source": "Scrum Guide Expansion Pack – AI and Scrum (v2026.1)",
      "why": "Developer chuyển từ \"người tạo mã\" sang \"người giữ chất lượng và thiết kế\". Mã AI phải được duyệt nghiêm như mã của đồng đội. AI chưa tự giữ được kiến trúc nhất quán, đó vẫn là việc của con người.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.2 AI trong Scrum Team: vị trí & trách nhiệm",
      "q": "Trong nhóm chỉ một người giỏi dùng AI, những người khác đứng ngoài. Scrum Master nên làm gì theo \"AI and Scrum\"?",
      "options": [
        "Cấm cả nhóm dùng AI cho đến khi mọi người có chứng chỉ sử dụng công cụ",
        "Tự quyết định công cụ AI cho nhóm rồi chấm điểm từng người mỗi Sprint",
        "Giao toàn bộ công việc có dùng AI cho người giỏi nhất để đạt tốc độ cao",
        "Khuyến khích chia sẻ kiến thức hoặc lập trình cặp với AI để cả nhóm cùng biết"
      ],
      "key": [
        3
      ],
      "source": "Scrum Guide Expansion Pack – AI and Scrum (v2026.1)",
      "why": "Scrum Master để ý cả việc phụ thuộc quá mức lẫn dùng quá ít, giữ an toàn tâm lý để mọi người nói về lo ngại với AI, và giúp nhóm lập quy ước làm việc với AI.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.2 AI trong Scrum Team: vị trí & trách nhiệm",
      "q": "Product Owner dùng AI tạo bản mẫu trong 20 phút rồi nói \"vậy là gần xong, tuần này phát hành\". Nhóm nên làm rõ điều gì?",
      "options": [
        "Product Owner không được phép dùng AI, vì chỉ Developer mới được tạo bản mẫu",
        "Khoảng cách giữa bản mẫu và sản phẩm đạt Definition of Done: bảo mật, mở rộng, bảo trì",
        "Bản mẫu do AI tạo có thể phát hành ngay, vì đã chạy được trên máy của Product Owner",
        "Nhóm phải bỏ Definition of Done để kịp phát hành theo mong muốn của Product Owner"
      ],
      "key": [
        1
      ],
      "source": "Scrum Guide Expansion Pack – AI and Scrum (v2026.1)",
      "why": "AI làm giải pháp trông dễ, nhưng đưa bản mẫu thành phần mềm chạy thật vẫn cần nhiều công sức kỹ thuật. Cần nói rõ bằng Definition of Done và hợp tác sớm giữa Product Owner và Developers.",
      "bloom": 4,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.2 AI trong Scrum Team: vị trí & trách nhiệm",
      "q": "Công ty muốn cắt hết lập trình viên mới vì \"AI làm được việc của họ\". Đánh giá nào phù hợp với quan điểm của Axon Active?",
      "options": [
        "Không nên: người mới dùng AI không cần ai duyệt mã nên tiết kiệm được thời gian",
        "Nên làm: người có kinh nghiệm chỉ cần AI là đủ, không cần đào tạo thế hệ kế tiếp",
        "Không nên: người mới là người giỏi tương lai, cần được học nền tảng và theo dõi kỹ năng riêng",
        "Nên làm: người mới dùng AI luôn chậm hơn nên chỉ làm tăng chi phí của nhóm"
      ],
      "key": [
        2
      ],
      "source": "Axon Active – AI Changes the Practice. The Scrum Team Stays",
      "why": "Bài nêu \"Junior Developers are protected, not phased out\". Dùng AI để giao hết việc có thể làm kiến thức yếu đi; dùng AI để hỏi giải thích thì tốt hơn. Người có kinh nghiệm càng quan trọng vì phải duyệt nhiều mã hơn.",
      "bloom": 5,
      "lo": "L.O.4.2"
    },
    {
      "section": "12.2 AI trong Scrum Team: vị trí & trách nhiệm",
      "q": "Bốn mức trách nhiệm với AI (AI Responsibility Levels) của Axon Active, từ thấp đến cao, là gì?",
      "options": [
        "Augmented → Assisted → Orchestrated → Supervised",
        "Assisted → Supervised → Augmented → Autonomous",
        "Assisted → Augmented → Supervised → Orchestrated",
        "Supervised → Assisted → Augmented → Orchestrated"
      ],
      "key": [
        2
      ],
      "source": "Axon Active – AI Changes the Practice. The Scrum Team Stays",
      "why": "L1 Assisted: AI tăng tốc thao tác. L2 Augmented: AI hỗ trợ suy nghĩ, người quyết định. L3 Supervised: AI làm ra sản phẩm, người duyệt và sở hữu. L4 Orchestrated: người thiết kế hệ thống để AI chạy liên tục, giám sát và can thiệp. Không có mức \"Autonomous\".",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.2 AI trong Scrum Team: vị trí & trách nhiệm",
      "q": "AI viết một chức năng hoàn chỉnh kèm kiểm thử. Lập trình viên đọc, yêu cầu sửa, phê duyệt và chịu trách nhiệm kết quả. Đây là mức nào của Axon Active?",
      "options": [
        "Mức 2 – AI Augmented",
        "Mức 3 – AI Supervised",
        "Mức 1 – AI Assisted",
        "Mức 4 – AI Orchestrated"
      ],
      "key": [
        1
      ],
      "source": "Axon Active – The Invisible Line between Vibe Coding and Professional AI Engineering",
      "why": "Dấu hiệu của mức 3: AI tạo ra sản phẩm, con người duyệt, phê duyệt, sở hữu. Mức 1 chỉ là gợi ý mã, viết thông điệp commit. Mức 2 là hỏi AI để so sánh phương án, tìm nguyên nhân lỗi. Mức 4 là AI chạy liên tục trong pipeline.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.2 AI trong Scrum Team: vị trí & trách nhiệm",
      "q": "Bạn hỏi AI so sánh ba phương án kiến trúc, sau đó tự chọn một. Đây là mức trách nhiệm nào?",
      "options": [
        "Mức 2 – AI Augmented",
        "Mức 3 – AI Supervised",
        "Mức 1 – AI Assisted",
        "Mức 4 – AI Orchestrated"
      ],
      "key": [
        0
      ],
      "source": "Axon Active – The Invisible Line between Vibe Coding and Professional AI Engineering",
      "why": "Mức 2: AI hỗ trợ suy nghĩ, khám phá, so sánh; con người quyết định. Tránh nhầm với mức 3, khi AI làm ra sản phẩm và con người chuyển sang vai trò người duyệt.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.2 AI trong Scrum Team: vị trí & trách nhiệm",
      "q": "Thang của Dan Shapiro (mức 0–5) và thang của Axon Active (mức 1–4) khác nhau ở điểm nào?",
      "options": [
        "Shapiro đo trách nhiệm pháp lý, Axon Active đo tốc độ sinh mã của mỗi mô hình",
        "Hai thang giống hệt nhau, Axon Active chỉ bỏ bớt hai mức để dễ nhớ hơn",
        "Shapiro chỉ dùng cho xe tự lái, Axon Active chỉ dùng cho kiểm thử phần mềm",
        "Shapiro đo mức tự chủ của AI, Axon Active quy định ai chịu trách nhiệm về kết quả"
      ],
      "key": [
        3
      ],
      "source": "Axon Active – The Invisible Line between Vibe Coding and Professional AI Engineering",
      "why": "Hai thang trả lời hai câu hỏi khác nhau nên bổ sung cho nhau. Điều quan trọng là mức quản trị phải tương xứng với mức tự chủ của AI.",
      "bloom": 4,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.3 AI trong sự kiện, tạo phẩm & Definition of Done",
      "q": "Theo \"AI and Scrum\", trong Sprint Planning nhóm có dùng AI nên bàn thêm điều gì?",
      "options": [
        "Việc nào sẽ dùng AI, và dành thời gian để kiểm chứng kết quả của AI",
        "Cách bỏ Daily Scrum, vì AI đã theo dõi tiến độ thay cho nhóm",
        "Cách để AI tự chọn Sprint Goal và tự quyết định số lượng mục đưa vào",
        "Số dòng mã tối thiểu mà mỗi người phải tạo ra bằng AI trong Sprint"
      ],
      "key": [
        0
      ],
      "source": "Scrum Guide Expansion Pack – AI and Scrum (v2026.1)",
      "why": "Thời gian duyệt và kiểm thử kết quả AI là công việc thật. Nếu không tính vào kế hoạch thì cuối Sprint sẽ dồn việc hoặc bỏ qua kiểm chứng.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.3 AI trong sự kiện, tạo phẩm & Definition of Done",
      "q": "Nhóm muốn xem trong Sprint vừa rồi AI đã giúp hay cản trở chỗ nào để đổi cách dùng. Sự kiện nào phù hợp nhất?",
      "options": [
        "Daily Scrum",
        "Sprint Retrospective",
        "Product Backlog refinement",
        "Sprint Planning"
      ],
      "key": [
        1
      ],
      "source": "Scrum Guide Expansion Pack – AI and Scrum (v2026.1)",
      "why": "Retrospective xem lại con người, tương tác, quy trình, công cụ và Definition of Done, nên cách dùng AI thuộc về đây. Refinement còn không phải là sự kiện chính thức của Scrum, mà là hoạt động liên tục.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.3 AI trong sự kiện, tạo phẩm & Definition of Done",
      "q": "Khi có AI, Sprint Review nên thể hiện thêm điều gì theo \"AI and Scrum\"?",
      "options": [
        "Kết quả của Sprint sau, vì AI có thể dự đoán chính xác việc sắp hoàn thành",
        "Bảng xếp hạng Developer theo số lượng câu lệnh đã gửi cho AI trong Sprint",
        "Không chỉ xây được gì mà cả đã dùng AI để xây thế nào, có vấn đề hay bài học gì",
        "Toàn bộ mã nguồn AI đã viết, để khách hàng đọc và ký duyệt từng dòng một"
      ],
      "key": [
        2
      ],
      "source": "Scrum Guide Expansion Pack – AI and Scrum (v2026.1)",
      "why": "Minh bạch về cách dùng AI giúp kiểm tra cả sản phẩm lẫn quy trình. Trọng tâm của Review vẫn là Increment, phản hồi của bên liên quan và hướng đi tiếp theo.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.3 AI trong sự kiện, tạo phẩm & Definition of Done",
      "q": "Khi nhóm bắt đầu dùng AI để viết mã, Definition of Done nên thay đổi theo hướng nào?",
      "options": [
        "Lỏng hơn, vì AI ít mắc lỗi hơn con người nên có thể bỏ bớt kiểm thử",
        "Bỏ hẳn, vì công cụ AI đã tự biết khi nào công việc được coi là hoàn thành",
        "Tách riêng: mã người viết phải đạt, mã AI viết thì được miễn mọi tiêu chí",
        "Chặt hơn, ví dụ thêm yêu cầu mã AI phải được con người duyệt và kiểm thử"
      ],
      "key": [
        3
      ],
      "source": "Scrum Guide Expansion Pack – AI and Scrum (v2026.1); Scrum.org – các bài về AI và Definition of Done",
      "why": "AI tăng tốc độ tạo mã nên cũng tăng tốc độ tạo nợ kỹ thuật. Definition of Done là cơ chế an toàn chính: mã AI phải đạt cùng mức chất lượng với mã người viết, cộng thêm các điều khoản riêng cho AI.",
      "bloom": 2,
      "lo": "L.O.3.2"
    },
    {
      "section": "12.3 AI trong sự kiện, tạo phẩm & Definition of Done",
      "q": "Mục nào phù hợp nhất để thêm vào Definition of Done của nhóm dùng AI?",
      "options": [
        "Mã AI tạo đã được một Developer hiểu, duyệt, và qua quét bảo mật",
        "Mã AI tạo đã được chính AI đó xác nhận là đúng và không có lỗi",
        "Ít nhất 80% mã trong Increment phải do AI tạo ra trong Sprint này",
        "Mã AI tạo được gộp ngay để không làm chậm tốc độ của cả nhóm"
      ],
      "key": [
        0
      ],
      "source": "Scrum.org – các bài về AI và Definition of Done; Axon Active – AI Changes the Practice. The Scrum Team Stays",
      "why": "Các điều khoản riêng cho AI thường gồm: con người duyệt, quét bảo mật, ghi lại nguồn gốc (mã nào do AI tạo). Tỷ lệ mã do AI viết không nói gì về chất lượng; AI tự xác nhận thì không phải bằng chứng độc lập.",
      "bloom": 3,
      "lo": "L.O.3.2"
    },
    {
      "section": "12.3 AI trong sự kiện, tạo phẩm & Definition of Done",
      "q": "Vì sao \"tất cả kiểm thử đều xanh\" chưa đủ để tin mã do AI viết?",
      "options": [
        "Vì kết quả kiểm thử luôn bị trễ một Sprint so với thời điểm mã được viết ra",
        "Vì AI có thể làm kiểm thử đạt bằng cách giả lập phụ thuộc, tắt hoặc sửa kiểm thử",
        "Vì kiểm thử xanh nghĩa là mã chưa được biên dịch và chưa được chạy lần nào",
        "Vì kiểm thử tự động chỉ chạy đúng với mã do con người viết, không chạy với mã AI"
      ],
      "key": [
        1
      ],
      "source": "Axon Active – AI Changes the Practice. The Scrum Team Stays",
      "why": "\"Green checks are not truth\": AI tối ưu để kiểm thử đạt, không phải để hệ thống chạy đúng. Cần người xem kiểm thử có thật sự kiểm tra hành vi mong muốn không.",
      "bloom": 4,
      "lo": "L.O.3.2"
    },
    {
      "section": "12.3 AI trong sự kiện, tạo phẩm & Definition of Done",
      "q": "Vì sao nên viết tiêu chí chấp nhận và ví dụ cụ thể (Specification by Example) trước khi cho AI viết mã?",
      "options": [
        "Để khỏi phải viết kiểm thử hồi quy trong những Sprint tiếp theo",
        "Để AI không cần đọc yêu cầu nữa và có thể tự chọn chức năng để làm",
        "Để Product Owner không cần tham gia làm rõ yêu cầu với Developers",
        "Để có chuẩn độc lập, vì không nên để AI tự chấm bài của chính nó"
      ],
      "key": [
        3
      ],
      "source": "Scrum Guide Expansion Pack – AI and Scrum (v2026.1)",
      "why": "Ví dụ chạy được là mốc rõ ràng cho cả người và AI. Nếu AI vừa viết mã vừa tự đặt kỳ vọng, nó có thể hiểu sai yêu cầu và kiểm thử cũng sai theo.",
      "bloom": 2,
      "lo": "L.O.3.1"
    },
    {
      "section": "12.3 AI trong sự kiện, tạo phẩm & Definition of Done",
      "q": "Sau khi dùng AI, velocity tăng gấp đôi nhưng số người dùng tích cực không đổi và lỗi tăng. Đánh giá nào đúng nhất?",
      "options": [
        "Thành công: velocity là thước đo chính xác nhất cho giá trị mà nhóm tạo ra",
        "Thành công: lỗi tăng là bình thường khi nhóm viết được nhiều mã hơn trước",
        "Chưa thành công: nhóm tăng đầu ra (output) nhưng không tăng kết quả (outcome)",
        "Chưa thành công: nhóm cần tăng velocity gấp bốn thì người dùng mới tăng"
      ],
      "key": [
        2
      ],
      "source": "Scrum Guide Expansion Pack – AI and Scrum (v2026.1)",
      "why": "Đây là \"nhà máy chức năng\" (feature factory): làm nhiều nhưng không giải quyết đúng vấn đề. Phải đo tác động đến người dùng và chất lượng, không chỉ đếm chức năng đã làm.",
      "bloom": 5,
      "lo": "L.O.4.2"
    },
    {
      "section": "12.3 AI trong sự kiện, tạo phẩm & Definition of Done",
      "q": "Theo Axon Active, công việc có AI hỗ trợ được quản lý ở đâu so với Sprint?",
      "options": [
        "Trong cùng Sprint: cùng bảng, cùng Definition of Done, cùng chuẩn duyệt",
        "Trong một Sprint riêng dành cho AI, chạy song song với Sprint của con người",
        "Ngoài Sprint: chỉ đưa vào Sprint khi mã AI đã được phát hành cho khách hàng",
        "Ngoài Sprint: có bảng riêng, vì tác tử AI làm việc không theo nhịp của nhóm"
      ],
      "key": [
        0
      ],
      "source": "Axon Active – AI-Augmented Software Development",
      "why": "\"AI-assisted work doesn't sit outside the sprint.\" Tách riêng sẽ làm mất minh bạch và tạo ra hai chuẩn chất lượng khác nhau.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.3 AI trong sự kiện, tạo phẩm & Definition of Done",
      "q": "Quy ước làm việc (working agreement) nào phù hợp khi nhóm bắt đầu dùng tác tử AI?",
      "options": [
        "AI được toàn quyền trên môi trường chạy thật để không phải chờ con người phê duyệt",
        "Dữ liệu khách hàng được đưa vào công cụ AI công khai nếu điều đó giúp làm nhanh hơn",
        "AI được làm việc trong phạm vi rõ ràng, có cách dừng khẩn cấp, con người chịu trách nhiệm",
        "Mỗi người tự quyết định cách dùng AI và không cần cho nhóm biết mình đã dùng ở đâu"
      ],
      "key": [
        2
      ],
      "source": "Scrum Guide Expansion Pack – AI and Scrum (v2026.1); Axon Active – AI Changes the Practice. The Scrum Team Stays",
      "why": "Các quy tắc cơ bản của Axon Active: mã AI phải được người hiểu nó duyệt; thành phần quan trọng về bảo mật do người viết; dữ liệu khách hàng không đưa vào hệ thống AI công khai. Expansion Pack thêm: giám sát tác tử và có cơ chế dừng nhanh.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.3 AI trong sự kiện, tạo phẩm & Definition of Done",
      "q": "Bạn viết Definition of Done cho nhóm làm ứng dụng ngân hàng có dùng AI. Bộ tiêu chí nào tốt nhất?",
      "options": [
        "Mã được AI viết và AI duyệt; kiểm thử do AI tạo; phát hành ngay khi AI báo hoàn thành",
        "Mã chạy được trên máy lập trình viên; khách hàng xem bản demo; kiểm thử để Sprint sau",
        "Mã xác thực và mã hóa do AI tự viết; bỏ quét bảo mật; ghi lại tổng số dòng mã AI tạo",
        "Mã được người hiểu nó duyệt; kiểm thử tự động đạt; quét bảo mật đạt; ghi rõ phần do AI tạo"
      ],
      "key": [
        3
      ],
      "source": "Axon Active – AI Changes the Practice. The Scrum Team Stays; Scrum.org – các bài về AI và Definition of Done",
      "why": "Bộ tốt phải kiểm chứng được, áp dụng cho mọi mục và có điều khoản riêng cho AI. Với ngân hàng, phần xác thực, mã hóa, thanh toán, nhật ký kiểm toán thuộc nhóm \"locked-down\": con người viết, muốn dùng AI phải được khách hàng đồng ý.",
      "bloom": 6,
      "lo": "L.O.3.2"
    },
    {
      "section": "12.3 AI trong sự kiện, tạo phẩm & Definition of Done",
      "q": "Vì sao ba trụ cột minh bạch, kiểm tra, thích nghi càng quan trọng khi có AI?",
      "options": [
        "Vì AI thay nhóm kiểm tra và thích nghi, còn con người chỉ cần giữ tính minh bạch",
        "Vì AI tạo ra rất nhiều kết quả, nhóm dễ bị quá tải hoặc bị dẫn sai nếu không kiểm tra",
        "Vì AI chỉ hoạt động được khi công ty đã có chứng chỉ Scrum cho toàn bộ nhân viên",
        "Vì AI làm cho mọi yêu cầu trở nên cố định nên nhóm không cần thay đổi kế hoạch nữa"
      ],
      "key": [
        1
      ],
      "source": "Scrum Guide Expansion Pack – AI and Scrum (v2026.1)",
      "why": "Nên coi việc đưa AI vào là một thử nghiệm: đặt giả thuyết, thử ở quy mô nhỏ, xem kết quả, điều chỉnh. Tin mù quáng hay bỏ cuộc sau một lần thất bại đều là bỏ cách làm thực nghiệm.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "12.4 AI-Ready User Story, đặc tả & ngữ cảnh",
      "q": "Một đặc tả tốt cho tác tử AI theo Axon Active gồm sáu phần nào?",
      "options": [
        "Mục đích, ngân sách, nhân sự, lịch họp, tiêu chí thành công, danh sách công cụ sẽ dùng",
        "Kịch bản, mã nguồn mẫu, sơ đồ lớp, số dòng mã, tên người viết, ngày phát hành",
        "Yêu cầu, velocity, burndown, số điểm story, tên Scrum Master, biên bản Retrospective",
        "Mục đích, kịch bản, yêu cầu, ràng buộc và trường hợp biên, tiêu chí thành công, câu hỏi mở"
      ],
      "key": [
        3
      ],
      "source": "Axon Active – The Spec Is the Agent's Memory (AI Agent Governance)",
      "why": "Purpose, Scenarios, Requirements, Constraints and edge cases, Success criteria, Open questions. Phần \"câu hỏi mở\" quan trọng: nêu chỗ chưa rõ để người trả lời, thay vì để AI tự giả định.",
      "bloom": 1,
      "lo": "L.O.1.1"
    },
    {
      "section": "12.4 AI-Ready User Story, đặc tả & ngữ cảnh",
      "q": "Câu \"The spec is the agent's memory\" có nghĩa là gì?",
      "options": [
        "Đặc tả giúp mô hình AI được huấn luyện lại sau mỗi Sprint của nhóm",
        "Đặc tả phải được viết bằng ngôn ngữ máy để nạp thẳng vào bộ nhớ của AI",
        "Đặc tả giữ ý định ổn định, để mọi phiên và mọi tác tử cùng đọc một nguồn",
        "Đặc tả chỉ là tài liệu lưu trữ, được viết sau khi mã đã hoàn thành"
      ],
      "key": [
        2
      ],
      "source": "Axon Active – The Spec Is the Agent's Memory (AI Agent Governance)",
      "why": "Mô hình không tự nhớ giữa các phiên. Không có đặc tả, mỗi câu lệnh là một lần dựng lại ý định, và ý định trôi dần (context decay). Có đặc tả thì tác tử viết mã, kiểm thử, duyệt đều dựa trên cùng một nguồn.",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "12.4 AI-Ready User Story, đặc tả & ngữ cảnh",
      "q": "User story nào \"sẵn sàng cho AI\" (AI-ready) nhất?",
      "options": [
        "Là khách hàng, tôi muốn đặt lại mật khẩu qua email. Liên kết hết hạn sau 15 phút, dùng một lần; email không tồn tại vẫn báo cùng một thông điệp",
        "Là khách hàng, tôi muốn đặt lại mật khẩu thật nhanh và tiện lợi. Giao diện phải đẹp, hiện đại, an toàn, dễ dùng và làm hài lòng tất cả mọi người",
        "Là lập trình viên, tôi muốn có bảng password_reset gồm năm cột. Các quy tắc còn lại sẽ được bổ sung sau khi chức năng đã được phát hành",
        "Làm chức năng quên mật khẩu giống các trang web nổi tiếng. AI tự quyết định chi tiết còn thiếu và báo lại cho nhóm khi đã làm xong tất cả"
      ],
      "key": [
        0
      ],
      "source": "Axon Active – The Spec Is the Agent's Memory (AI Agent Governance); Axon Active – AI-Augmented Software Development",
      "why": "AI giỏi hoàn thiện mẫu nhưng không đọc được suy nghĩ. Story tốt có người dùng, mục tiêu, tiêu chí đo được, ràng buộc và trường hợp biên. \"Nhanh, đẹp, an toàn\" không kiểm chứng được. \"AI tự quyết định\" là mời nó đoán.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "12.4 AI-Ready User Story, đặc tả & ngữ cảnh",
      "q": "Tiêu chí chấp nhận nào kiểm chứng được và giúp AI ít phải đoán nhất?",
      "options": [
        "Hệ thống phải chặn kẻ xấu theo cách tốt nhất mà AI biết",
        "Khi nhập sai mật khẩu 5 lần trong 10 phút, tài khoản bị khóa 30 phút",
        "Khi nhập sai mật khẩu nhiều lần, hệ thống xử lý một cách hợp lý",
        "Hệ thống đăng nhập phải an toàn và thân thiện với người dùng"
      ],
      "key": [
        1
      ],
      "source": "Axon Active – The Spec Is the Agent's Memory (AI Agent Governance)",
      "why": "Có điều kiện, con số và kết quả rõ ràng nên chuyển thẳng thành ca kiểm thử theo dạng Given – When – Then. Các phương án kia dùng từ mơ hồ, mỗi người và mỗi lần chạy AI sẽ hiểu một kiểu.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "12.4 AI-Ready User Story, đặc tả & ngữ cảnh",
      "q": "Trong phát triển dựa trên đặc tả (spec-driven development), Product Owner làm gì trước khi tác tử AI viết mã?",
      "options": [
        "Viết mã mẫu để tác tử AI sao chép cách đặt tên biến trong dự án",
        "Chờ mã hoàn thành rồi mới viết đặc tả dựa trên những gì đã có",
        "Xem và phê duyệt đặc tả, vì đặc tả đã duyệt trở thành \"hợp đồng\"",
        "Giao toàn bộ quyền quyết định về yêu cầu cho tác tử viết đặc tả"
      ],
      "key": [
        2
      ],
      "source": "Axon Active – The Spec Is the Agent's Memory (AI Agent Governance); Axon Active – AI-Augmented Software Development",
      "why": "Tác tử có thể soạn nháp đặc tả, nhưng \"the proposal is never the decision\": con người xác nhận yêu cầu và tiêu chí. Sau đó đối chiếu kết quả với đặc tả: \"tiêu chí X chưa đạt\" chứ không phải \"tôi không thích\".",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "12.4 AI-Ready User Story, đặc tả & ngữ cảnh",
      "q": "Kỹ nghệ ngữ cảnh (context engineering) là gì?",
      "options": [
        "Cung cấp cho AI càng nhiều tài liệu càng tốt, không cần chọn lọc nội dung",
        "Huấn luyện lại mô hình từ đầu bằng toàn bộ mã nguồn mở có trên Internet",
        "Viết câu lệnh thật dài và lịch sự để AI trả lời theo phong cách mong muốn",
        "Cung cấp cho AI đúng thông tin cần cho công việc: mã, kiến trúc, quy tắc nghiệp vụ"
      ],
      "key": [
        3
      ],
      "source": "Axon Active – AI-First Software Engineering",
      "why": "\"The goal is not more context, but the right context for the task.\" Thiếu ngữ cảnh, AI tự lấp chỗ trống với vẻ rất tự tin. Axon Active coi ngữ cảnh là tài sản có phiên bản, lưu cùng mã nguồn.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "12.4 AI-Ready User Story, đặc tả & ngữ cảnh",
      "q": "Tác tử AI bỏ một đoạn kiểm tra \"thừa\" trong mã, sau đó hệ thống vi phạm quy định. Nguyên nhân gốc hợp lý nhất là gì?",
      "options": [
        "Thiếu ngữ cảnh: không ai ghi lại lý do nghiệp vụ của đoạn kiểm tra đó",
        "Thiếu velocity: nhóm chưa hoàn thành đủ số điểm story trong Sprint này",
        "Thiếu tốc độ: mô hình AI chạy chậm nên không kịp đọc hết đoạn mã nguồn",
        "Thiếu nhân sự: nhóm cần thêm nhiều tác tử AI để cùng làm việc song song"
      ],
      "key": [
        0
      ],
      "source": "Axon Active – The Spec Is the Agent's Memory (AI Agent Governance)",
      "why": "AI đọc được mã nhưng không biết vì sao mã như vậy. Bản ghi quyết định kiến trúc (ADR) ghi bối cảnh, quyết định, phương án khác và lý do, nhờ đó người mới và tác tử đều hiểu.",
      "bloom": 4,
      "lo": "L.O.1.1"
    },
    {
      "section": "12.4 AI-Ready User Story, đặc tả & ngữ cảnh",
      "q": "ATDD (Acceptance Test Driven Development) với AI thay đổi thứ tự công việc thế nào?",
      "options": [
        "Kiểm thử chấp nhận chỉ do khách hàng thực hiện thủ công vào cuối dự án",
        "Kiểm thử chấp nhận được tạo từ tiêu chí của đặc tả trước khi viết mã",
        "Kiểm thử chấp nhận bị bỏ, vì đặc tả đã đủ để bảo đảm chất lượng của mã",
        "Mã được viết trước, kiểm thử chấp nhận được tạo từ mã sau khi phát hành"
      ],
      "key": [
        1
      ],
      "source": "Axon Active – The Spec Is the Agent's Memory (AI Agent Governance)",
      "why": "Mỗi tiêu chí thành công trở thành một ca kiểm thử. Nếu sinh kiểm thử từ mã thì kiểm thử chỉ xác nhận mã đang làm gì, kể cả khi mã sai.",
      "bloom": 2,
      "lo": "L.O.3.1"
    },
    {
      "section": "12.4 AI-Ready User Story, đặc tả & ngữ cảnh",
      "q": "Theo vòng đời SDLC trong ghi chú môn học (Requirement → Design → Implement → Testing → Maintain), AI nên hỗ trợ pha phân tích yêu cầu thế nào?",
      "options": [
        "Tìm chỗ thiếu, mâu thuẫn trong yêu cầu; con người làm rõ và quyết định",
        "Tự quyết định sản phẩm cần chức năng gì; con người chỉ ký xác nhận",
        "Bỏ qua pha này; đi thẳng tới viết mã vì AI viết mã rất nhanh",
        "Tự ước lượng rồi cam kết ngày giao hàng với khách thay cho nhóm"
      ],
      "key": [
        0
      ],
      "source": "Note.txt (ghi chú buổi 7); Axon Active – AI-Augmented Software Development",
      "why": "AI gom thông tin, tìm phụ thuộc, chỉ ra chỗ không nhất quán. Product Owner và Developers vẫn giải quyết chỗ mơ hồ, đặt ưu tiên và thống nhất thế nào là thành công.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "12.4 AI-Ready User Story, đặc tả & ngữ cảnh",
      "q": "\"AI-augmented\" và \"AI-first\" khác nhau ở điểm nào theo Axon Active?",
      "options": [
        "Augmented bỏ con người khỏi quy trình; first giữ nguyên mọi vai trò cũ",
        "Augmented thêm AI vào quy trình sẵn có; first thiết kế lại quy trình quanh AI",
        "Augmented chỉ dùng cho kiểm thử; first chỉ dùng cho viết mã nguồn",
        "Augmented là tên cũ và first là tên mới của cùng một cách làm việc"
      ],
      "key": [
        1
      ],
      "source": "Axon Active – AI-First Software Engineering",
      "why": "AI-augmented: kỹ sư dùng AI cho việc của mình trong quy trình cũ. AI-first: đổi cách đặc tả, giao việc, thực hiện, duyệt. AI-native: AI là nền tảng của hệ thống kỹ thuật ngay từ đầu. Ở cả ba, con người vẫn chịu trách nhiệm.",
      "bloom": 4,
      "lo": "L.O.4.2"
    },
    {
      "section": "12.5 Tác tử AI, harness & khung làm việc",
      "q": "Theo Axon Active, một tác tử AI (AI agent) gồm những gì?",
      "options": [
        "Harness cộng với trình biên dịch",
        "Câu lệnh cộng với cơ sở dữ liệu",
        "Mô hình cộng với Product Owner",
        "Mô hình cộng với harness"
      ],
      "key": [
        3
      ],
      "source": "Axon Active – What Is an Agent Harness?; Axon Active – Multi-Agent Systems in Practice (CrewAI)",
      "why": "\"An agent is a model plus a harness.\" Mô hình như động cơ, harness là phần còn lại của chiếc xe: chỉ dẫn, ngữ cảnh, công cụ, vòng lặp, rào chắn, kiểm chứng.",
      "bloom": 1,
      "lo": "L.O.1.2"
    },
    {
      "section": "12.5 Tác tử AI, harness & khung làm việc",
      "q": "Vòng lặp cơ bản của tác tử AI là gì?",
      "options": [
        "Biên dịch → liên kết → thực thi, lặp lại đến khi chương trình không còn lỗi",
        "Thu thập → huấn luyện → triển khai, lặp lại đến khi mô hình đủ chính xác",
        "Suy nghĩ → hành động → quan sát, lặp lại đến khi không cần gọi công cụ nữa",
        "Lập kế hoạch → họp hằng ngày → đánh giá, lặp lại đến khi hết ngân sách"
      ],
      "key": [
        2
      ],
      "source": "Axon Active – What Is an Agent Harness?",
      "why": "Think, act, observe. Mô hình quyết định gọi công cụ nào, harness thực thi và trả kết quả về. \"Mô hình không tự chạy gì, harness không tự quyết định gì.\"",
      "bloom": 1,
      "lo": "L.O.1.2"
    },
    {
      "section": "12.5 Tác tử AI, harness & khung làm việc",
      "q": "Hai lập trình viên dùng cùng một mô hình AI nhưng kết quả khác xa nhau. Giải thích hợp lý nhất là gì?",
      "options": [
        "Mô hình cố ý trả lời tốt hơn cho người có nhiều năm kinh nghiệm hơn",
        "Mô hình cùng tên nhưng luôn được huấn luyện riêng cho từng người",
        "Harness khác nhau: chỉ dẫn dự án, ngữ cảnh, rào chắn, yêu cầu kiểm thử",
        "Người có kết quả kém đã không trả đủ tiền cho nhà cung cấp mô hình"
      ],
      "key": [
        2
      ],
      "source": "Axon Active – What Is an Agent Harness?",
      "why": "Công sức đầu tư vào harness giữ được giá trị khi đổi mô hình, còn mẹo viết câu lệnh cho riêng một mô hình thường mất tác dụng ở phiên bản sau.",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "12.5 Tác tử AI, harness & khung làm việc",
      "q": "Bạn muốn tác tử không bao giờ xóa thư mục, kể cả khi chạy ở chế độ tự động hoàn toàn. Cách nào chắc chắn nhất?",
      "options": [
        "Chọn mô hình lớn hơn vì nó sẽ hiểu ý bạn tốt hơn",
        "Đặt luật cấm hoặc hook chặn lệnh xóa trong harness",
        "Viết trong câu lệnh: \"làm ơn đừng xóa thư mục nào\"",
        "Nhắc lại yêu cầu trong buổi Daily Scrum mỗi ngày"
      ],
      "key": [
        1
      ],
      "source": "Axon Active – What Is an Agent Harness?",
      "why": "Lời nhắc chỉ là gợi ý, mô hình có thể bỏ qua. Luật cấm (deny rule) và hook chạy trước mỗi lần gọi công cụ là giới hạn cứng do phần mềm thực thi, đúng ở mọi mức tự động.",
      "bloom": 3,
      "lo": "L.O.2.1"
    },
    {
      "section": "12.5 Tác tử AI, harness & khung làm việc",
      "q": "Ba lý do một lần gọi LLM đơn lẻ không đủ cho quy trình nhiều bước là gì?",
      "options": [
        "Không có giao diện, không có logo, không có tài liệu",
        "Chạy quá nhanh, quá chính xác, không cần giám sát",
        "Giá quá rẻ, trả lời quá ngắn, chỉ hỗ trợ tiếng Anh",
        "Không nhớ trạng thái, bịa thông tin, lỗi lan truyền qua các bước"
      ],
      "key": [
        3
      ],
      "source": "Axon Active – Multi-Agent Systems in Practice (CrewAI)",
      "why": "Statelessness, hallucination, cascading risk. Ví dụ: một dữ kiện sai ở bước tìm hiểu đi vào bản nháp, qua bước sửa rồi được đăng lên. Vì vậy cần tác tử kiểm tra và điểm duyệt của con người.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "12.5 Tác tử AI, harness & khung làm việc",
      "q": "Trong quy trình nghiên cứu → viết → đăng bài của nhiều tác tử, nên đặt điểm duyệt của con người (human-in-the-loop) ở đâu là hiệu quả nhất?",
      "options": [
        "Sau bước nghiên cứu, trước khi kết quả được chuyển sang bước viết",
        "Không cần đặt, vì các tác tử đã tự kiểm tra lẫn nhau rồi",
        "Trước khi nhập chủ đề, khi chưa có kết quả nào để xem xét",
        "Sau khi bài đã đăng công khai và đã có người đọc phản hồi"
      ],
      "key": [
        0
      ],
      "source": "Axon Active – Multi-Agent Systems in Practice (CrewAI)",
      "why": "Axon Active đặt điểm duyệt đúng nơi rủi ro lan truyền bắt đầu. Sai sót được chặn sớm thì các bước sau không bị ảnh hưởng. Vòng làm lại cũng nên có giới hạn số lần.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "12.5 Tác tử AI, harness & khung làm việc",
      "q": "Trong CrewAI, một tác tử (Agent) được định nghĩa bằng ba thuộc tính nào?",
      "options": [
        "Node, edge, state",
        "Input, output, token",
        "Sprint, story, point",
        "Role, goal, backstory"
      ],
      "key": [
        3
      ],
      "source": "Axon Active – Multi-Agent Systems in Practice (CrewAI)",
      "why": "Vai trò, mục tiêu và bối cảnh. Tác tử nhận Task, dùng Tool, và được gom thành Crew chạy theo một quy trình (mặc định là tuần tự). Node, edge, state là khái niệm của khung dạng đồ thị như LangGraph.",
      "bloom": 1,
      "lo": "L.O.1.2"
    },
    {
      "section": "12.5 Tác tử AI, harness & khung làm việc",
      "q": "Đặc điểm nào mô tả đúng LangGraph?",
      "options": [
        "Mô hình hóa quy trình thành đồ thị có trạng thái, lưu được điểm kiểm tra",
        "Tổ chức tác tử thành đội theo vai trò, mỗi vai trò có một câu chuyện nền",
        "Là khung ưu tiên TypeScript, dành cho lập trình viên web xây tác tử",
        "Hợp nhất AutoGen và Semantic Kernel thành một bộ công cụ của Microsoft"
      ],
      "key": [
        0
      ],
      "source": "Tài liệu so sánh khung tác tử AI (Splunk, Speakeasy, Langfuse); Note.txt (ghi chú buổi 7)",
      "why": "LangGraph: đồ thị, nút, cạnh, trạng thái, hợp với quy trình có nhánh và vòng lặp cần kiểm soát chặt. Các mô tả còn lại lần lượt là CrewAI, Microsoft Agent Framework và Mastra.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "12.5 Tác tử AI, harness & khung làm việc",
      "q": "Ghép nào đúng giữa khung và đặc điểm chính?",
      "options": [
        "OpenAI Agents SDK – ưu tiên TypeScript; Mastra – hợp nhất AutoGen và Semantic Kernel",
        "OpenAI Agents SDK – chuyển giao giữa tác tử (handoffs); Mastra – ưu tiên TypeScript",
        "Microsoft Agent Framework – chuyển giao của OpenAI; LangGraph – sản phẩm của Microsoft",
        "Google ADK – đội theo vai trò và câu chuyện nền; CrewAI – sản phẩm của Google"
      ],
      "key": [
        1
      ],
      "source": "Tài liệu so sánh khung tác tử AI (Splunk, Speakeasy, Langfuse); Note.txt (ghi chú buổi 7)",
      "why": "Nhớ nhanh: LangGraph = đồ thị; CrewAI = đội theo vai trò; OpenAI Agents SDK = handoffs; Google ADK = bộ công cụ tác tử của Google; Microsoft Agent Framework = AutoGen + Semantic Kernel (.NET và Python); Mastra = TypeScript. Các khung này đổi nhanh, chỉ cần nắm ý chính.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "12.5 Tác tử AI, harness & khung làm việc",
      "q": "Nhóm cần quy trình duyệt khoản vay có nhiều nhánh, phải tạm dừng chờ người duyệt rồi chạy tiếp từ điểm cũ. Lựa chọn nào hợp lý nhất?",
      "options": [
        "Một đội tác tử toàn quyền, không có bước chờ người phê duyệt",
        "Công cụ gợi ý mã trong trình soạn thảo như một trợ lý gõ phím",
        "Khung dạng đồ thị có trạng thái và điểm kiểm tra như LangGraph",
        "Một câu lệnh dài gửi cho mô hình, không lưu lại trạng thái nào"
      ],
      "key": [
        2
      ],
      "source": "Tài liệu so sánh khung tác tử AI (Splunk, Speakeasy, Langfuse); Axon Active – Multi-Agent Systems in Practice (CrewAI)",
      "why": "Yêu cầu là rẽ nhánh rõ ràng, tạm dừng, khôi phục và con người duyệt, đúng thế mạnh của đồ thị có trạng thái. CrewAI dễ bắt đầu; Axon Active cũng nói yêu cầu doanh nghiệp lớn hơn có thể hợp với LangGraph.",
      "bloom": 5,
      "lo": "L.O.1.2"
    },
    {
      "section": "12.5 Tác tử AI, harness & khung làm việc",
      "q": "MCP (Model Context Protocol) dùng để làm gì trong tác tử AI?",
      "options": [
        "Là thuật toán huấn luyện giúp mô hình không bao giờ bịa thông tin",
        "Là cách chuẩn để gắn thêm công cụ và nguồn dữ liệu cho tác tử",
        "Là quy trình họp chuẩn để con người trao đổi với tác tử hằng ngày",
        "Là thước đo năng suất của tác tử tính theo số dòng mã đã viết ra"
      ],
      "key": [
        1
      ],
      "source": "Axon Active – What Is an Agent Harness?",
      "why": "Tác tử chỉ làm được những gì có trong danh sách công cụ. MCP là chuẩn để nối thêm, ví dụ đọc ticket từ Jira. Nối công cụ không làm mô hình hết bịa, vẫn cần kiểm chứng.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "12.5 Tác tử AI, harness & khung làm việc",
      "q": "Vai trò \"on the loop\" khác \"in the loop\" ở điểm nào?",
      "options": [
        "On the loop: người duyệt từng dòng mã; in the loop: người không xem kết quả nào",
        "On the loop: người bỏ mặc AI hoàn toàn; in the loop: người viết toàn bộ mã nguồn",
        "On the loop: người thiết kế và cải tiến harness; in the loop: người duyệt từng kết quả",
        "On the loop: AI giám sát con người; in the loop: con người giám sát Scrum Master"
      ],
      "key": [
        2
      ],
      "source": "Axon Active – The Spec Is the Agent's Memory (AI Agent Governance)",
      "why": "Out of the loop là bỏ mặc (vibe coding). In the loop duyệt mọi thứ nên dễ thành nút thắt. On the loop kiểm soát bằng cách thiết kế rào chắn, đặc tả, điểm duyệt đúng chỗ. Trách nhiệm vẫn thuộc về con người.",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "12.6 Rủi ro, đo lường & năng lực dùng AI",
      "q": "Điều gì phân biệt \"vibe coding\" với kỹ nghệ phần mềm chuyên nghiệp dùng AI?",
      "options": [
        "Có người hiểu, duyệt và chịu trách nhiệm về mã hay không",
        "Mã được viết bằng Python hay bằng ngôn ngữ khác",
        "Người viết câu lệnh có bằng đại học về tin học hay không",
        "Có dùng công cụ AI để tạo ra mã nguồn hay không"
      ],
      "key": [
        0
      ],
      "source": "Axon Active – The Invisible Line between Vibe Coding and Professional AI Engineering",
      "why": "Ranh giới không phải là \"dùng AI\" hay \"không dùng AI\", mà là chấp nhận kết quả hay sở hữu kết quả. AI viết mọi dòng nhưng bạn đã duyệt, kiểm thử và hiểu hết thì không phải vibe coding.",
      "bloom": 2,
      "lo": "L.O.2.1"
    },
    {
      "section": "12.6 Rủi ro, đo lường & năng lực dùng AI",
      "q": "Trường hợp nào dùng vibe coding là chấp nhận được nhất?",
      "options": [
        "Dịch vụ đăng nhập dùng chung cho mọi sản phẩm của công ty",
        "Mô-đun chuyển tiền của ứng dụng ngân hàng đang vận hành",
        "Hệ thống lưu hồ sơ bệnh án của một bệnh viện tuyến tỉnh",
        "Bản demo dùng một lần để xem ý tưởng có hấp dẫn không"
      ],
      "key": [
        3
      ],
      "source": "Axon Active – The Invisible Line between Vibe Coding and Professional AI Engineering",
      "why": "\"Start with vibes. Scale with engineering.\" Bản dùng một lần có rủi ro thấp. Phần mềm xử lý tiền, sức khỏe hay dữ liệu cá nhân cần đặc tả, duyệt, kiểm thử và quản trị.",
      "bloom": 5,
      "lo": "L.O.2.1"
    },
    {
      "section": "12.6 Rủi ro, đo lường & năng lực dùng AI",
      "q": "Vì sao mô hình ngôn ngữ lớn (LLM) bịa thông tin (hallucination)?",
      "options": [
        "Vì nó dự đoán từ tiếp theo có vẻ hợp lý, không có bước kiểm tra đúng sai",
        "Vì nó cố ý đánh lừa người dùng khi được hỏi những câu hỏi quá khó",
        "Vì nó bị lỗi lập trình và sẽ hết hẳn sau khi khởi động lại công cụ",
        "Vì nó luôn tra cứu Internet nhưng lại chọn trang web có nhiều quảng cáo"
      ],
      "key": [
        0
      ],
      "source": "Axon Active – Why LLMs Hallucinate and How Grounding Fixes It",
      "why": "\"Hallucination is the machinery, not a bug.\" Hợp lý và đúng thường trùng nhau, nhưng khi khác nhau thì mô hình không nhận ra, và vẫn trả lời bằng giọng rất tự tin.",
      "bloom": 2,
      "lo": "L.O.2.1"
    },
    {
      "section": "12.6 Rủi ro, đo lường & năng lực dùng AI",
      "q": "Grounding (RAG) làm giảm bịa thông tin bằng cách nào?",
      "options": [
        "Huấn luyện lại mô hình từ đầu mỗi khi người dùng đặt câu hỏi mới",
        "Yêu cầu mô hình trả lời ngắn hơn và dùng giọng văn tự tin hơn",
        "Tìm nguồn đáng tin, đưa vào câu lệnh, rồi trả lời dựa trên nguồn đó",
        "Cho mô hình tự chấm điểm câu trả lời của nó rồi giữ lại điểm cao"
      ],
      "key": [
        2
      ],
      "source": "Axon Active – Why LLMs Hallucinate and How Grounding Fixes It",
      "why": "RAG = Retrieve, Augment, Generate. Nó đổi đầu vào, không đổi mô hình. Rủi ro giảm nhiều nhưng không hết: nguồn có thể sai, và mô hình có thể đọc sai nguồn đúng.",
      "bloom": 2,
      "lo": "L.O.2.1"
    },
    {
      "section": "12.6 Rủi ro, đo lường & năng lực dùng AI",
      "q": "AI giúp viết mã nhanh hơn 40% nhưng khách hàng không nhận được sản phẩm nhanh hơn. Giải thích nào đúng nhất?",
      "options": [
        "Phép đo chắc chắn sai, vì viết mã nhanh hơn thì phải giao nhanh hơn",
        "Nhóm cần dùng thêm nhiều AI để viết mã nhanh hơn nữa ở cùng khâu đó",
        "Khách hàng không muốn nhận sản phẩm được tạo ra với sự hỗ trợ của AI",
        "Nút thắt chuyển sang khâu khác như đặc tả, duyệt mã và nghiệm thu"
      ],
      "key": [
        3
      ],
      "source": "Axon Active – The Spec Is the Agent's Memory (AI Agent Governance)",
      "why": "\"The bottleneck moves. It never disappears.\" Tốc độ của cả chuỗi do khâu chậm nhất quyết định. Nhiều mã hơn mà khâu duyệt không đổi thì chỉ tạo hàng chờ dài hơn.",
      "bloom": 4,
      "lo": "L.O.4.2"
    },
    {
      "section": "12.6 Rủi ro, đo lường & năng lực dùng AI",
      "q": "AI ảnh hưởng thế nào đến một nhóm đang làm Scrum không kỷ luật, không có mục tiêu rõ?",
      "options": [
        "Biến nhóm thành nhóm hiệu suất cao chỉ sau một Sprint",
        "Khuếch đại vấn đề sẵn có: làm sai nhanh hơn và nhiều hơn",
        "Không có ảnh hưởng gì, vì AI chỉ tác động đến tốc độ gõ phím",
        "Tự sửa mọi vấn đề của nhóm mà không cần thay đổi quy trình"
      ],
      "key": [
        1
      ],
      "source": "Scrum Guide Expansion Pack – AI and Scrum (v2026.1)",
      "why": "AI là bộ khuếch đại: làm mạnh thêm cả điểm mạnh lẫn điểm yếu. Hình ảnh trong tài liệu: la bàn hỏng thì chạy nhanh hơn chỉ khiến bạn lạc nhanh hơn.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "12.6 Rủi ro, đo lường & năng lực dùng AI",
      "q": "Muốn biết AI có thật sự giúp nhóm hay không, nên dùng cách đo nào?",
      "options": [
        "Số dòng mã AI viết ra mỗi ngày, số câu lệnh đã gửi, số giờ mở công cụ AI",
        "Thời gian hoàn thành (cycle time), lỗi lọt ra, lượng mã còn tồn tại sau vài tháng",
        "Số điểm story của nhóm này so với số điểm story của các nhóm khác",
        "Cảm nhận của lập trình viên về việc họ đã làm nhanh hơn được bao nhiêu"
      ],
      "key": [
        1
      ],
      "source": "Axon Active – AI Changes the Practice. The Scrum Team Stays",
      "why": "\"We measure cycle time, not feelings.\" Có thử nghiệm cho thấy lập trình viên tưởng mình nhanh hơn trong khi thực tế chậm hơn. Số dòng mã dễ tăng nhưng không nói lên giá trị.",
      "bloom": 3,
      "lo": "L.O.4.2"
    },
    {
      "section": "12.6 Rủi ro, đo lường & năng lực dùng AI",
      "q": "\"Mệt mỏi vì phê duyệt\" (approval fatigue) gây nguy hiểm gì?",
      "options": [
        "Công cụ AI chạy chậm dần sau mỗi lần phê duyệt, nên nhóm bị trễ hạn",
        "Người duyệt từ chối mọi thay đổi, nên AI không thể tạo ra được đoạn mã nào",
        "Product Owner phải duyệt thay Developers, nên Product Backlog bị trống",
        "Người duyệt bấm đồng ý theo thói quen, nên AI thực tế không còn được giám sát"
      ],
      "key": [
        3
      ],
      "source": "Axon Active – AI Changes the Practice. The Scrum Team Stays",
      "why": "Sau hàng trăm lần bấm \"Accept\", sự chú ý giảm. Vì vậy cần rào chắn bằng cấu trúc (luật cấm, kiểm thử, thành phần khóa), không chỉ dựa vào sự tập trung của người duyệt.",
      "bloom": 2,
      "lo": "L.O.2.1"
    },
    {
      "section": "12.6 Rủi ro, đo lường & năng lực dùng AI",
      "q": "Rủi ro dài hạn nào Axon Active coi là nghiêm trọng nhất khi giao quá nhiều việc cho AI?",
      "options": [
        "Mai một kỹ năng, khiến người không còn đủ khả năng đánh giá kết quả của AI",
        "Khách hàng biết cách tự viết phần mềm, khiến nhóm không còn việc để làm",
        "Scrum Guide bị thay đổi, khiến nhóm phải học lại toàn bộ các sự kiện",
        "Giá máy tính tăng, khiến công ty không đủ tiền mua thiết bị cho lập trình viên"
      ],
      "key": [
        0
      ],
      "source": "Axon Active – AI Changes the Practice. The Scrum Team Stays",
      "why": "Skill atrophy. Biện pháp: bảo vệ thời gian duyệt của người giàu kinh nghiệm, người mới học nền tảng trước, và phải giải thích được mã AI viết thì mới được chấp nhận.",
      "bloom": 4,
      "lo": "L.O.4.2"
    },
    {
      "section": "12.6 Rủi ro, đo lường & năng lực dùng AI",
      "q": "Tác tử sửa một lỗi bốn lần vẫn sai và mã ngày càng rối. Theo quy tắc \"resets, not patches\", nên làm gì?",
      "options": [
        "Giữ nguyên mã rối và tắt các kiểm thử đang thất bại",
        "Gộp mã vào nhánh chính rồi sửa tiếp trong Sprint sau",
        "Quay về bản sạch, viết lại yêu cầu rõ hơn, tạo lại từ đầu",
        "Tiếp tục yêu cầu sửa trong cùng phiên cho đến khi đạt"
      ],
      "key": [
        2
      ],
      "source": "Axon Active – AI Changes the Practice. The Scrum Team Stays",
      "why": "Phiên dài làm ngữ cảnh bị nén và trôi dần, vá thêm chỉ chồng lỗi lên lỗi. Nếu làm lại vẫn không tiến triển thì báo cho nhóm cùng xử lý thay vì tốn thêm thời gian.",
      "bloom": 3,
      "lo": "L.O.2.1"
    },
    {
      "section": "12.6 Rủi ro, đo lường & năng lực dùng AI",
      "q": "Theo Axon Active, thành phần nào AI không được động vào nếu chưa có người duyệt và khách hàng đồng ý?",
      "options": [
        "Mã lặp lại theo mẫu, dữ liệu giả cho bản demo",
        "Tài liệu nháp, ghi chú họp, thông điệp commit",
        "Xác thực, mã hóa, thanh toán, nhật ký kiểm toán",
        "Trang giới thiệu, chân trang, màu nền, biểu tượng"
      ],
      "key": [
        2
      ],
      "source": "Axon Active – AI Changes the Practice. The Scrum Team Stays; Axon Active – The Invisible Line between Vibe Coding and Professional AI Engineering",
      "why": "Đây là \"locked-down components\": sai sót gây hậu quả lớn về bảo mật và tuân thủ. Mức tự chủ của AI phụ thuộc vào rủi ro của công việc.",
      "bloom": 3,
      "lo": "L.O.2.1"
    },
    {
      "section": "12.6 Rủi ro, đo lường & năng lực dùng AI",
      "q": "Bốn năng lực (4D) trong khung AI Fluency là gì?",
      "options": [
        "Delegation, Description, Discernment, Diligence",
        "Define, Discover, Develop, Document",
        "Design, Development, Delivery, Deployment",
        "Data, Decision, Debugging, DevOps"
      ],
      "key": [
        0
      ],
      "source": "AI Fluency Framework (Dakan & Feller); Note.txt (ghi chú buổi 7)",
      "why": "Giao việc hợp lý, Mô tả rõ, Đánh giá kết quả, Cẩn trọng có trách nhiệm. Khung này nói về ba kiểu làm việc với AI: tự động hóa, tăng cường và tác tử (automation, augmentation, agency).",
      "bloom": 1,
      "lo": "L.O.2.1"
    },
    {
      "section": "12.6 Rủi ro, đo lường & năng lực dùng AI",
      "q": "Bạn đọc kỹ mã AI đưa ra và phát hiện nó gọi một hàm không tồn tại. Bạn đang dùng năng lực nào trong 4D?",
      "options": [
        "Description",
        "Diligence",
        "Delegation",
        "Discernment"
      ],
      "key": [
        3
      ],
      "source": "AI Fluency Framework (Dakan & Feller)",
      "why": "Discernment: đánh giá đúng chất lượng kết quả và cách làm của AI. Delegation: quyết định có giao cho AI không và giao gì. Description: truyền đạt mục tiêu rõ. Diligence: minh bạch, chịu trách nhiệm về việc dùng AI.",
      "bloom": 3,
      "lo": "L.O.2.1"
    },
    {
      "section": "12.6 Rủi ro, đo lường & năng lực dùng AI",
      "q": "Trước khi nộp bài, bạn ghi rõ phần nào có AI hỗ trợ và tự chịu trách nhiệm nội dung. Đây là năng lực nào trong 4D?",
      "options": [
        "Description",
        "Diligence",
        "Discernment",
        "Delegation"
      ],
      "key": [
        1
      ],
      "source": "AI Fluency Framework (Dakan & Feller)",
      "why": "Diligence là dùng AI có trách nhiệm: minh bạch và nhận trách nhiệm về sản phẩm. Dễ nhầm với Discernment, là đánh giá kết quả đúng hay sai.",
      "bloom": 3,
      "lo": "L.O.2.1"
    },
    {
      "section": "12.6 Rủi ro, đo lường & năng lực dùng AI",
      "q": "Bạn lập kế hoạch đưa AI vào một công ty có 10 nhóm Scrum. Trình tự nào hợp lý nhất?",
      "options": [
        "Đặt mục tiêu và số đo ban đầu → rào chắn, đào tạo → thử nhỏ → mở rộng cách hiệu quả → điều chỉnh liên tục",
        "Mua công cụ cho cả 10 nhóm → bắt buộc dùng mỗi ngày → đếm số dòng mã → thưởng nhóm viết nhiều nhất",
        "So sánh tất cả công cụ trong một năm → chờ mô hình hoàn hảo → triển khai một lần → giữ nguyên quy trình",
        "Thử ở mọi nhóm cùng lúc → bỏ kiểm thử để tăng tốc → phát hành → viết quy định khi có sự cố xảy ra"
      ],
      "key": [
        0
      ],
      "source": "Scrum Guide Expansion Pack – AI and Scrum (v2026.1)",
      "why": "Expansion Pack: chuẩn bị nền tảng, thử nghiệm nhỏ nhưng nhìn toàn chuỗi giá trị, mở rộng cái có hiệu quả, liên tục thích nghi. Không có số đo ban đầu thì không biết AI giúp hay không. Chờ mãi cũng là sai lầm.",
      "bloom": 6,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Theo Tuyên ngôn Agile, yếu tố nào được đánh giá cao hơn \"quy trình và công cụ\"?",
      "options": [
        "Phản hồi với thay đổi",
        "Hợp tác với khách hàng",
        "Cá nhân và sự tương tác",
        "Phần mềm chạy tốt"
      ],
      "key": [
        2
      ],
      "source": "Agile Manifesto – agilemanifesto.org & Ch3. Agile SW Dev.pdf (Slide 9)",
      "why": "Bốn cặp giá trị: cá nhân và tương tác > quy trình và công cụ; phần mềm chạy tốt > tài liệu đầy đủ; hợp tác với khách hàng > đàm phán hợp đồng; phản hồi với thay đổi > bám theo kế hoạch. Cả bốn phương án đều là vế trái, nên phải nhớ đúng cặp.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Theo Tuyên ngôn Agile, \"phần mềm chạy tốt\" được ưu tiên hơn điều gì?",
      "options": [
        "Bám theo kế hoạch",
        "Đàm phán hợp đồng",
        "Quy trình và công cụ",
        "Tài liệu đầy đủ"
      ],
      "key": [
        3
      ],
      "source": "Agile Manifesto – agilemanifesto.org & Ch3. Agile SW Dev.pdf (Slide 9)",
      "why": "Working software over comprehensive documentation. Tài liệu vẫn có giá trị, chỉ là phần mềm chạy tốt được coi trọng hơn.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Theo Tuyên ngôn Agile, \"hợp tác với khách hàng\" quan trọng hơn điều gì?",
      "options": [
        "Tài liệu đầy đủ",
        "Đàm phán hợp đồng",
        "Bám theo kế hoạch",
        "Quy trình và công cụ"
      ],
      "key": [
        1
      ],
      "source": "Agile Manifesto – agilemanifesto.org & Ch3. Agile SW Dev.pdf (Slide 9)",
      "why": "Customer collaboration over contract negotiation. Hợp đồng vẫn cần, nhưng cùng khách hàng làm rõ nhu cầu có giá trị hơn là tranh luận điều khoản.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Theo Tuyên ngôn Agile, điều gì được đánh giá cao hơn \"bám theo kế hoạch\"?",
      "options": [
        "Phản hồi với thay đổi",
        "Hợp tác với khách hàng",
        "Cá nhân và sự tương tác",
        "Phần mềm chạy tốt"
      ],
      "key": [
        0
      ],
      "source": "Agile Manifesto – agilemanifesto.org & Ch3. Agile SW Dev.pdf (Slide 9)",
      "why": "Responding to change over following a plan. Agile vẫn lập kế hoạch, nhưng sẵn sàng đổi kế hoạch khi có thông tin mới.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Theo 12 nguyên tắc Agile, ưu tiên cao nhất là gì?",
      "options": [
        "Hoàn thành đúng ngân sách và thời hạn đã ghi trong hợp đồng ban đầu",
        "Thỏa mãn khách hàng bằng việc giao phần mềm có giá trị sớm và liên tục",
        "Giữ nguyên yêu cầu từ đầu để nhóm phát triển làm việc ổn định",
        "Viết đầy đủ tài liệu trước khi bắt đầu hiện thực các chức năng"
      ],
      "key": [
        1
      ],
      "source": "12 nguyên tắc Agile – agilemanifesto.org/principles.html",
      "why": "Nguyên tắc 1: \"Our highest priority is to satisfy the customer through early and continuous delivery of valuable software.\"",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Nguyên tắc Agile nào nói đúng về việc thay đổi yêu cầu?",
      "options": [
        "Dồn mọi yêu cầu thay đổi lại để xử lý một lần sau khi phát hành",
        "Từ chối yêu cầu thay đổi nếu chúng không có trong hợp đồng ban đầu",
        "Chỉ nhận yêu cầu thay đổi trước khi việc thiết kế hệ thống được hoàn thành",
        "Chào đón yêu cầu thay đổi, kể cả khi đã ở giai đoạn muộn của quá trình phát triển"
      ],
      "key": [
        3
      ],
      "source": "12 nguyên tắc Agile – agilemanifesto.org/principles.html",
      "why": "\"Welcome changing requirements, even late in development\", để tạo lợi thế cạnh tranh cho khách hàng. Tránh nhầm: đề có thể viết \"chấp nhận mọi yêu cầu thay đổi\", hãy hiểu là sẵn sàng đón nhận. Trong Scrum, yêu cầu mới vẫn đi qua Product Owner và không được gây hại cho Sprint Goal.",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Theo 12 nguyên tắc Agile, thước đo chính của tiến độ là gì?",
      "options": [
        "Số dòng mã đã viết",
        "Số giờ đã làm việc",
        "Phần mềm chạy tốt",
        "Số trang tài liệu"
      ],
      "key": [
        2
      ],
      "source": "12 nguyên tắc Agile – agilemanifesto.org/principles.html",
      "why": "\"Working software is the primary measure of progress.\" Thiết kế xong hay viết nhiều mã chưa nói lên tiến độ nếu phần mềm chưa chạy được.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Theo 12 nguyên tắc Agile, cách hiệu quả nhất để truyền đạt thông tin trong nhóm phát triển là gì?",
      "options": [
        "Hội thoại trực tiếp mặt đối mặt",
        "Tài liệu đặc tả được ký duyệt",
        "Email gửi cho tất cả thành viên",
        "Báo cáo tiến độ viết hằng tuần"
      ],
      "key": [
        0
      ],
      "source": "12 nguyên tắc Agile – agilemanifesto.org/principles.html",
      "why": "\"The most efficient and effective method of conveying information to and within a development team is face-to-face conversation.\"",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Theo 12 nguyên tắc Agile, sự chú ý liên tục đến điều gì sẽ làm tăng tính linh hoạt (agility)?",
      "options": [
        "Tốc độ viết mã và số giờ làm thêm",
        "Hợp đồng rõ ràng và kế hoạch cố định",
        "Tài liệu chi tiết và quy trình chặt chẽ",
        "Kỹ thuật xuất sắc và thiết kế tốt"
      ],
      "key": [
        3
      ],
      "source": "12 nguyên tắc Agile – agilemanifesto.org/principles.html",
      "why": "\"Continuous attention to technical excellence and good design enhances agility.\" Thiết kế rối và nợ kỹ thuật làm mỗi thay đổi sau này chậm và đắt hơn.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "\"Sự đơn giản\" (simplicity) trong 12 nguyên tắc Agile được hiểu là gì?",
      "options": [
        "Nghệ thuật tối đa hóa lượng công việc không cần làm",
        "Nghệ thuật tối đa hóa lượng công việc hoàn thành mỗi ngày",
        "Nghệ thuật rút ngắn tối đa thời gian kiểm thử phần mềm",
        "Nghệ thuật giảm tối đa số người tham gia vào dự án"
      ],
      "key": [
        0
      ],
      "source": "12 nguyên tắc Agile – agilemanifesto.org/principles.html",
      "why": "\"Simplicity – the art of maximizing the amount of work not done – is essential.\" Nghĩa là bỏ những việc không tạo giá trị. Tránh nhầm: chú ý chữ \"không\" trong \"công việc không cần làm\".",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Theo 12 nguyên tắc Agile, phần mềm chạy được nên được giao với tần suất nào?",
      "options": [
        "Mỗi năm một lần, sau khi đã kiểm thử toàn bộ hệ thống",
        "Từ vài tuần đến vài tháng, ưu tiên khoảng thời gian ngắn hơn",
        "Chỉ một lần duy nhất, khi mọi yêu cầu đã được hoàn thành",
        "Bất cứ khi nào khách hàng thanh toán xong một đợt hợp đồng"
      ],
      "key": [
        1
      ],
      "source": "12 nguyên tắc Agile – agilemanifesto.org/principles.html",
      "why": "\"Deliver working software frequently, from a couple of weeks to a couple of months, with a preference to the shorter timescale.\"",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Theo 12 nguyên tắc Agile, người phụ trách nghiệp vụ và lập trình viên nên làm việc với nhau thế nào?",
      "options": [
        "Chỉ trao đổi thông qua tài liệu đặc tả yêu cầu",
        "Gặp nhau khi ký hợp đồng và khi nghiệm thu",
        "Cùng làm việc hằng ngày trong suốt dự án",
        "Chỉ trao đổi khi có lỗi nghiêm trọng xảy ra"
      ],
      "key": [
        2
      ],
      "source": "12 nguyên tắc Agile – agilemanifesto.org/principles.html",
      "why": "\"Business people and developers must work together daily throughout the project.\" Trao đổi thường xuyên giúp hiểu sai yêu cầu được phát hiện sớm.",
      "bloom": 1,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Quản lý yêu cầu nhóm làm thêm đến 22 giờ mỗi ngày suốt ba tháng để kịp phát hành. Việc này trái với nguyên tắc Agile nào rõ nhất?",
      "options": [
        "Kiến trúc tốt nhất đến từ các nhóm tự tổ chức",
        "Chào đón yêu cầu thay đổi kể cả khi đã muộn",
        "Phát triển bền vững, giữ được nhịp độ ổn định lâu dài",
        "Giao phần mềm chạy được một cách thường xuyên"
      ],
      "key": [
        2
      ],
      "source": "12 nguyên tắc Agile – agilemanifesto.org/principles.html",
      "why": "\"Agile processes promote sustainable development\": nhà tài trợ, lập trình viên và người dùng phải giữ được nhịp độ không đổi lâu dài. Làm quá sức dẫn đến lỗi và kiệt sức.",
      "bloom": 3,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Cách quản lý nào đi ngược nguyên tắc Agile \"xây dự án quanh những người có động lực, hỗ trợ và tin tưởng họ\"?",
      "options": [
        "Tạo điều kiện để thành viên trao đổi trực tiếp với nhau",
        "Để nhóm tự chọn cách thực hiện công việc của mình",
        "Hỗ trợ công cụ và gỡ bỏ trở ngại khi thành viên cần đến",
        "Theo dõi từng thao tác và duyệt mọi quyết định nhỏ của thành viên"
      ],
      "key": [
        3
      ],
      "source": "12 nguyên tắc Agile – agilemanifesto.org/principles.html",
      "why": "\"Build projects around motivated individuals. Give them the environment and support they need, and trust them to get the job done.\" Quản lý vi mô là không tin tưởng.",
      "bloom": 3,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Theo 12 nguyên tắc Agile, kiến trúc, yêu cầu và thiết kế tốt nhất đến từ đâu?",
      "options": [
        "Từ các nhóm tự tổ chức",
        "Từ bộ phận quản lý của công ty",
        "Từ kiến trúc sư trưởng làm việc độc lập",
        "Từ tài liệu mẫu của các dự án trước"
      ],
      "key": [
        0
      ],
      "source": "12 nguyên tắc Agile – agilemanifesto.org/principles.html",
      "why": "\"The best architectures, requirements, and designs emerge from self-organizing teams.\" Lưu ý: Tuyên ngôn Agile dùng từ \"self-organizing\", còn Scrum Guide 2020 dùng \"self-managing\".",
      "bloom": 2,
      "lo": "L.O.4.2"
    },
    {
      "section": "6.1 Nguyên lý Agile & Tuyên ngôn Agile",
      "q": "Nguyên tắc Agile \"định kỳ, nhóm nhìn lại để làm việc hiệu quả hơn rồi điều chỉnh\" được thể hiện rõ nhất ở sự kiện Scrum nào?",
      "options": [
        "Sprint Review",
        "Sprint Retrospective",
        "Sprint Planning",
        "Daily Scrum"
      ],
      "key": [
        1
      ],
      "source": "12 nguyên tắc Agile – agilemanifesto.org/principles.html; 2020-Scrum-Guide-US.pdf",
      "why": "Retrospective lên kế hoạch tăng chất lượng và hiệu quả: xem lại con người, tương tác, quy trình, công cụ, Definition of Done. Sprint Review xem lại kết quả và sản phẩm.",
      "bloom": 3,
      "lo": "L.O.4.2"
    },
    {
      "section": "11.2 Scrum Team & các trách nhiệm",
      "q": "Theo Scrum Guide 2020, ai chịu trách nhiệm thiết lập Scrum đúng như Scrum Guide mô tả?",
      "options": [
        "Product Owner",
        "Các bên liên quan",
        "Developers",
        "Scrum Master"
      ],
      "key": [
        3
      ],
      "source": "2020-Scrum-Guide-US.pdf",
      "why": "\"The Scrum Master is accountable for establishing Scrum as defined in the Scrum Guide.\" Tránh nhầm: Product Owner chịu trách nhiệm tối đa hóa giá trị sản phẩm và quản lý Product Backlog; cả Scrum Team chịu trách nhiệm tạo Increment có giá trị mỗi Sprint.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "11.2 Scrum Team & các trách nhiệm",
      "q": "Cách nói nào về Scrum Master đúng với Scrum Guide 2020?",
      "options": [
        "Là cấp trên của Developers, phân công và đánh giá họ",
        "Là người thay Product Owner quyết định thứ tự công việc",
        "Là lãnh đạo thực thụ, phục vụ Scrum Team và tổ chức",
        "Là thư ký của nhóm, chỉ đặt lịch họp và viết biên bản"
      ],
      "key": [
        2
      ],
      "source": "2020-Scrum-Guide-US.pdf",
      "why": "\"Scrum Masters are true leaders who serve the Scrum Team and the larger organization.\" Tránh nhầm: bản cũ và nhiều tài liệu gọi là \"servant-leader\" (lãnh đạo phục vụ). Ý chính giống nhau, nên gặp phương án \"servant-leader\" trong đề thì vẫn chọn.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "11.3 Các sự kiện Scrum",
      "q": "Theo Scrum Guide 2020, một Sprint kéo dài bao lâu?",
      "options": [
        "Cố định, từ hai tháng trở xuống",
        "Cố định, từ một tháng trở xuống",
        "Luôn đúng hai tuần, không dài hoặc ngắn hơn",
        "Thay đổi tùy theo khối lượng công việc còn lại"
      ],
      "key": [
        1
      ],
      "source": "2020-Scrum-Guide-US.pdf",
      "why": "\"Fixed length events of one month or less.\" Đề có thể viết \"1–4 tuần\", cách nói này phù hợp với giới hạn một tháng. Phương án vượt quá một tháng là sai.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "11.3 Các sự kiện Scrum",
      "q": "Thời lượng tối đa của Daily Scrum là bao nhiêu?",
      "options": [
        "15 phút",
        "30 phút",
        "60 phút",
        "45 phút"
      ],
      "key": [
        0
      ],
      "source": "2020-Scrum-Guide-US.pdf",
      "why": "Daily Scrum là sự kiện 15 phút dành cho Developers, cùng giờ và cùng chỗ mỗi ngày làm việc. Con số này không đổi theo độ dài Sprint.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "11.3 Các sự kiện Scrum",
      "q": "Nhóm biến Sprint Review thành buổi chiếu slide một chiều, không ai góp ý. Theo Scrum Guide 2020, vấn đề là gì?",
      "options": [
        "Đây phải là buổi cải tiến quy trình làm việc trong nội bộ của Scrum Team",
        "Đây phải là buổi họp kín, không có sự tham gia của các bên liên quan",
        "Đây phải là buổi làm việc: xem kết quả, trao đổi và quyết định việc tiếp theo",
        "Đây phải là buổi phê duyệt, nếu không đạt thì không được phép phát hành"
      ],
      "key": [
        2
      ],
      "source": "2020-Scrum-Guide-US.pdf",
      "why": "Trình bày phần mềm chạy được là một phần của Review, nhưng \"the Scrum Team should avoid limiting it to a presentation\". Mục chưa đạt Definition of Done thì không được trình bày. Cải tiến quy trình thuộc về Retrospective.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.6 User Story, ước lượng & Planning Poker",
      "q": "Trong mẫu user story \"As a…, I want to…, So that…\", phần \"So that\" nêu điều gì?",
      "options": [
        "Lợi ích hoặc giá trị mà người dùng nhận được",
        "Vai trò của người dùng sẽ sử dụng chức năng",
        "Hành động hoặc chức năng mà người dùng muốn",
        "Cách lập trình viên sẽ hiện thực chức năng"
      ],
      "key": [
        0
      ],
      "source": "Ghi chú ôn tập Agile/Scrum của môn học – User story",
      "why": "As a = ai (vai trò), I want to = muốn gì (chức năng), So that = để làm gì (lợi ích). User story không nêu cách hiện thực.",
      "bloom": 1,
      "lo": "L.O.1.1"
    },
    {
      "section": "6.6 User Story, ước lượng & Planning Poker",
      "q": "User story nào viết đúng mẫu ba phần?",
      "options": [
        "Hệ thống phải hiển thị lịch thi trên điện thoại trong vòng hai giây",
        "Là sinh viên, tôi muốn xem lịch thi trên điện thoại để không bỏ lỡ ca thi",
        "Sinh viên đăng nhập, bấm vào thực đơn và chọn mục \"Lịch thi\"",
        "Là lập trình viên, tôi muốn tạo bảng lich_thi có năm cột và một chỉ mục"
      ],
      "key": [
        1
      ],
      "source": "Ghi chú ôn tập Agile/Scrum của môn học – User story",
      "why": "Đủ vai trò (sinh viên), mong muốn (xem lịch thi trên điện thoại), lợi ích (không bỏ lỡ ca thi). Câu tạo bảng là việc kỹ thuật và thiếu lợi ích; câu \"trong vòng hai giây\" là yêu cầu hệ thống; câu \"đăng nhập, bấm vào thực đơn\" chỉ mô tả thao tác.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "6.6 User Story, ước lượng & Planning Poker",
      "q": "Thứ tự phân cấp công việc từ lớn đến nhỏ là gì?",
      "options": [
        "User story → Epic → Initiative → Task",
        "Initiative → User story → Epic → Task",
        "Epic → Initiative → Task → User story",
        "Initiative → Epic → User story → Task"
      ],
      "key": [
        3
      ],
      "source": "Ghi chú ôn tập Agile/Scrum của môn học – User story",
      "why": "Initiative là sáng kiến lớn gồm nhiều epic; epic chia thành nhiều user story; user story chia thành các task hoặc subtask.",
      "bloom": 1,
      "lo": "L.O.1.1"
    },
    {
      "section": "6.6 User Story, ước lượng & Planning Poker",
      "q": "Phát biểu nào đúng nhất về epic?",
      "options": [
        "Một mục tiêu chiến lược của cả công ty, bao gồm nhiều initiative khác nhau",
        "Một lỗi nghiêm trọng phải được sửa ngay trước khi Sprint hiện tại kết thúc",
        "Một công việc kỹ thuật nhỏ mà một lập trình viên làm xong trong vài giờ",
        "Một yêu cầu, chức năng hoặc luồng nghiệp vụ lớn, chia được thành nhiều user story"
      ],
      "key": [
        3
      ],
      "source": "Ghi chú ôn tập Agile/Scrum của môn học – User story",
      "why": "Epic quá lớn để làm xong trong một Sprint nên phải chia nhỏ. Công việc vài giờ là task; cấp nằm trên epic là initiative.",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "6.6 User Story, ước lượng & Planning Poker",
      "q": "Trong hệ phân cấp công việc, những cấp nào được khuyến khích hoàn thành trong một Sprint?",
      "options": [
        "Epic và subtask",
        "User story và subtask",
        "Epic và initiative",
        "Initiative và user story"
      ],
      "key": [
        1
      ],
      "source": "Ghi chú ôn tập Agile/Scrum của môn học – User story",
      "why": "Epic và initiative thường kéo dài qua nhiều Sprint. Nếu một user story không xong được trong một Sprint thì nên chia nhỏ tiếp. Scrum Guide cũng nói mục \"sẵn sàng\" là mục có thể hoàn thành trong một Sprint.",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "6.6 User Story, ước lượng & Planning Poker",
      "q": "Trong mô hình 3C của user story, \"Conversation\" có nghĩa là gì?",
      "options": [
        "Ghi âm mọi cuộc họp để làm bằng chứng khi có tranh chấp",
        "Viết story ngắn gọn lên thẻ để nhắc về nhu cầu của người dùng",
        "Thảo luận liên tục giữa nhóm và người dùng để làm rõ story",
        "Dùng tiêu chí chấp nhận để xác nhận story đã làm đúng"
      ],
      "key": [
        2
      ],
      "source": "Ghi chú ôn tập Agile/Scrum của môn học – User story",
      "why": "3C = Card (thẻ ghi ngắn gọn), Conversation (thảo luận liên tục), Confirmation (tiêu chí chấp nhận). Thẻ chỉ là lời nhắc; hiểu biết thật đến từ thảo luận.",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "6.6 User Story, ước lượng & Planning Poker",
      "q": "Chữ N trong INVEST là viết tắt của từ nào?",
      "options": [
        "Negotiable (có thể thương lượng)",
        "Nonfunctional (phi chức năng)",
        "Necessary (cần thiết)",
        "Numbered (được đánh số)"
      ],
      "key": [
        0
      ],
      "source": "Ghi chú ôn tập Agile/Scrum của môn học – User story",
      "why": "INVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable. Negotiable nghĩa là story không phải hợp đồng cứng, chi tiết được bàn bạc giữa Product Owner và Developers.",
      "bloom": 1,
      "lo": "L.O.1.1"
    },
    {
      "section": "6.6 User Story, ước lượng & Planning Poker",
      "q": "Story \"Hệ thống phải dễ dùng và đẹp\" vi phạm tiêu chí nào của INVEST rõ nhất?",
      "options": [
        "Independent",
        "Valuable",
        "Negotiable",
        "Testable"
      ],
      "key": [
        3
      ],
      "source": "Ghi chú ôn tập Agile/Scrum của môn học – User story",
      "why": "\"Dễ dùng\" và \"đẹp\" không có tiêu chí đo nên không biết khi nào đạt. Sửa: \"người dùng mới đặt được đơn trong 2 phút mà không cần hướng dẫn\".",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "6.6 User Story, ước lượng & Planning Poker",
      "q": "Definition of Ready (DoR) là gì?",
      "options": [
        "Điều kiện để một user story có thể bắt đầu làm",
        "Điều kiện để Product Owner được phép hủy Sprint",
        "Điều kiện để một Increment được coi là hoàn thành",
        "Điều kiện để một lập trình viên được vào nhóm"
      ],
      "key": [
        0
      ],
      "source": "Ghi chú ôn tập Agile/Scrum của môn học – User story",
      "why": "DoR = sẵn sàng để làm: rõ yêu cầu, có tiêu chí chấp nhận, đủ nhỏ. DoD = làm xong, là cam kết của Increment. Scrum Guide 2020 không quy định DoR; đây là thực hành bổ sung.",
      "bloom": 1,
      "lo": "L.O.1.1"
    },
    {
      "section": "6.6 User Story, ước lượng & Planning Poker",
      "q": "Vì sao nhóm Agile thường ước lượng bằng story point thay vì số giờ?",
      "options": [
        "Story point đổi được ra số giờ chính xác nên thuận tiện để tính lương hơn",
        "Số giờ khó chính xác vì trình độ mỗi người khác nhau, và dễ gây áp lực tâm lý",
        "Số giờ chỉ dùng được cho phần cứng, không dùng được cho dự án phần mềm",
        "Story point giúp so sánh trực tiếp năng suất giữa các nhóm khác nhau"
      ],
      "key": [
        1
      ],
      "source": "Ghi chú ôn tập Agile/Scrum của môn học – Ước lượng & Planning Poker",
      "why": "Story point đo tương đối theo công sức, độ phức tạp và rủi ro, nên cả nhóm thống nhất được dù người làm nhanh, người làm chậm. Mỗi nhóm có thang riêng nên không dùng để so sánh các nhóm.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.6 User Story, ước lượng & Planning Poker",
      "q": "Trong Planning Poker, mọi người úp bài rồi cùng lật lên một lúc để làm gì?",
      "options": [
        "Giữ bí mật kết quả ước lượng với Product Owner và các bên liên quan",
        "Chọn ra người ước lượng thấp nhất để giao cho người đó làm story",
        "Triệt tiêu thiên kiến, tránh bị ảnh hưởng bởi ước lượng của người khác",
        "Rút ngắn cuộc họp bằng cách bỏ qua hoàn toàn phần thảo luận"
      ],
      "key": [
        2
      ],
      "source": "Ghi chú ôn tập Agile/Scrum của môn học – Ước lượng & Planning Poker",
      "why": "Nếu một người nói số trước, người khác dễ chọn theo (hiệu ứng mỏ neo, anchoring), nhất là khi đó là người có kinh nghiệm. Lật cùng lúc giữ ý kiến độc lập.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "6.6 User Story, ước lượng & Planning Poker",
      "q": "Lật bài Planning Poker cho kết quả 2, 3, 3 và 13. Nhóm nên làm gì?",
      "options": [
        "Lấy trung bình cộng của bốn lá bài rồi ghi ngay kết quả vào Product Backlog",
        "Để Scrum Master quyết định điểm cuối cùng nhằm tiết kiệm thời gian họp",
        "Chọn điểm được nhiều người đưa ra nhất và bỏ qua các ý kiến khác biệt",
        "Người cho điểm thấp nhất và cao nhất giải thích, nhóm thảo luận rồi đánh bài lại"
      ],
      "key": [
        3
      ],
      "source": "Ghi chú ôn tập Agile/Scrum của môn học – Ước lượng & Planning Poker",
      "why": "Chênh lệch lớn thường cho thấy có người biết rủi ro mà người khác chưa thấy, hoặc hiểu khác về phạm vi. Lấy trung bình sẽ che mất thông tin này. Developers là người chịu trách nhiệm ước lượng kích thước.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "13.1 Definition of Done và Acceptance Criteria",
      "q": "Khác nhau chính giữa Definition of Done (DoD) và Acceptance Criteria (AC) là gì?",
      "options": [
        "DoD riêng cho từng user story; AC áp dụng chung cho mọi Increment",
        "DoD áp dụng chung cho mọi Increment; AC riêng cho từng user story",
        "DoD chỉ kiểm tra chức năng; AC chỉ kiểm tra chất lượng mã nguồn",
        "DoD do khách hàng viết khi nghiệm thu; AC do lập trình viên viết khi sửa lỗi"
      ],
      "key": [
        1
      ],
      "source": "2020-Scrum-Guide-US.pdf; Acceptance Criteria theo ghi chú User story của môn học",
      "why": "DoD hỏi \"đã làm đủ tốt để coi là xong chưa?\" (duyệt mã, kiểm thử, bảo mật). AC hỏi \"story này đã làm đúng điều cần làm chưa?\". Một mục phải đạt cả hai.",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "13.1 Definition of Done và Acceptance Criteria",
      "q": "\"Khi nhập mã giảm giá hết hạn, hệ thống báo lỗi và giữ nguyên tổng tiền.\" Đây là gì?",
      "options": [
        "Definition of Done",
        "Product Goal",
        "Acceptance Criteria",
        "Sprint Goal"
      ],
      "key": [
        2
      ],
      "source": "2020-Scrum-Guide-US.pdf; Acceptance Criteria theo ghi chú User story của môn học",
      "why": "Câu này chỉ mô tả hành vi của riêng story \"áp mã giảm giá\" nên là AC. DoD không nhắc đến chức năng cụ thể nào.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "13.1 Definition of Done và Acceptance Criteria",
      "q": "\"Mã đã được đồng đội duyệt, kiểm thử tự động đạt và tài liệu API được cập nhật.\" Đây là gì?",
      "options": [
        "Sprint Backlog",
        "Definition of Ready",
        "Acceptance Criteria",
        "Definition of Done"
      ],
      "key": [
        3
      ],
      "source": "2020-Scrum-Guide-US.pdf; Acceptance Criteria theo ghi chú User story của môn học",
      "why": "Yêu cầu này áp dụng được cho mọi mục nên là DoD. Tránh nhầm với Definition of Ready: DoR là điều kiện để bắt đầu làm, DoD là điều kiện để coi là xong.",
      "bloom": 3,
      "lo": "L.O.3.2"
    },
    {
      "section": "13.1 Definition of Done và Acceptance Criteria",
      "q": "Một story đạt mọi Acceptance Criteria nhưng chưa quét bảo mật như Definition of Done yêu cầu. Kết luận nào đúng?",
      "options": [
        "Chưa xong: không phát hành, không trình bày ở Sprint Review, đưa về Product Backlog",
        "Đã xong: Acceptance Criteria quan trọng hơn nên có thể phát hành cho khách hàng",
        "Xong một phần: trình bày ở Sprint Review kèm ghi chú sẽ quét bảo mật sau",
        "Đã xong nếu Scrum Master đồng ý bỏ qua yêu cầu quét bảo mật trong Sprint này"
      ],
      "key": [
        0
      ],
      "source": "2020-Scrum-Guide-US.pdf; Acceptance Criteria theo ghi chú User story của môn học",
      "why": "Scrum Guide 2020: mục không đạt DoD thì không thể phát hành, thậm chí không được trình bày ở Sprint Review; nó quay về Product Backlog. Đạt AC là chưa đủ.",
      "bloom": 4,
      "lo": "L.O.3.2"
    },
    {
      "section": "13.2 Sprint Review và Sprint Retrospective",
      "q": "Sprint Review và Sprint Retrospective khác nhau ở điểm nào?",
      "options": [
        "Review diễn ra ở đầu Sprint để chọn việc; Retrospective diễn ra ở giữa Sprint để đổi kế hoạch",
        "Review xem kết quả Sprint cùng các bên liên quan; Retrospective xem cách làm việc của nhóm",
        "Review xem cách làm việc của nhóm; Retrospective xem kết quả Sprint cùng các bên liên quan",
        "Review chỉ dành cho Developers; Retrospective chỉ dành cho Product Owner và khách hàng"
      ],
      "key": [
        1
      ],
      "source": "2020-Scrum-Guide-US.pdf",
      "why": "Mẹo: Review = sản phẩm (what), Retrospective = cách làm (how). Review có các bên liên quan; Retrospective là của Scrum Team.",
      "bloom": 2,
      "lo": "L.O.2.2"
    },
    {
      "section": "13.2 Sprint Review và Sprint Retrospective",
      "q": "Khách hàng xem chức năng mới và đề nghị đổi hướng, Product Backlog được điều chỉnh. Việc này diễn ra ở sự kiện nào?",
      "options": [
        "Sprint Planning",
        "Daily Scrum",
        "Sprint Retrospective",
        "Sprint Review"
      ],
      "key": [
        3
      ],
      "source": "2020-Scrum-Guide-US.pdf",
      "why": "Có các bên liên quan, xem kết quả và điều chỉnh Product Backlog là Sprint Review. Retrospective bàn về con người, tương tác, quy trình, công cụ và Definition of Done.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "13.2 Sprint Review và Sprint Retrospective",
      "q": "Nhóm nhận ra việc duyệt mã luôn chờ hai ngày và thống nhất đổi cách phân công người duyệt. Việc này phù hợp nhất với sự kiện nào?",
      "options": [
        "Sprint Retrospective",
        "Daily Scrum",
        "Sprint Review",
        "Sprint Planning"
      ],
      "key": [
        0
      ],
      "source": "2020-Scrum-Guide-US.pdf",
      "why": "Đây là cải tiến quy trình nên thuộc Retrospective. Cải tiến có tác động lớn nhất được xử lý sớm nhất có thể, thậm chí đưa vào Sprint Backlog kế tiếp.",
      "bloom": 3,
      "lo": "L.O.2.2"
    },
    {
      "section": "13.2 Sprint Review và Sprint Retrospective",
      "q": "Thứ tự và thời lượng tối đa ở cuối Sprint một tháng là gì?",
      "options": [
        "Sprint Review (3 giờ) rồi Sprint Retrospective (4 giờ)",
        "Sprint Retrospective (4 giờ) rồi Sprint Review (3 giờ)",
        "Sprint Review (4 giờ) rồi Sprint Retrospective (3 giờ)",
        "Sprint Retrospective (3 giờ) rồi Sprint Review (4 giờ)"
      ],
      "key": [
        2
      ],
      "source": "2020-Scrum-Guide-US.pdf",
      "why": "Review là sự kiện áp chót, Retrospective kết thúc Sprint. Mẹo: xem sản phẩm trước, xem cách làm sau; thời lượng giảm dần 8 – 4 – 3.",
      "bloom": 1,
      "lo": "L.O.2.2"
    },
    {
      "section": "13.3 Fault, error, failure",
      "q": "Thứ tự và ý nghĩa đúng của fault, error, failure là gì?",
      "options": [
        "Error: khiếm khuyết trong hệ thống → failure: trạng thái sai → fault: dịch vụ không như mong đợi",
        "Failure: khiếm khuyết trong hệ thống → fault: trạng thái sai → error: dịch vụ không như mong đợi",
        "Fault: dịch vụ không như mong đợi → error: khiếm khuyết trong hệ thống → failure: trạng thái sai",
        "Fault: khiếm khuyết trong hệ thống → error: trạng thái sai → failure: dịch vụ không như mong đợi"
      ],
      "key": [
        3
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 4, 5)",
      "why": "Đầu chuỗi còn có human error: con người mắc sai lầm, đưa fault vào hệ thống. Mẹo: fault nằm trong mã, error nằm trong trạng thái khi chạy, failure là điều người dùng thấy.",
      "bloom": 2,
      "lo": "L.O.1.1"
    },
    {
      "section": "13.3 Fault, error, failure",
      "q": "Lập trình viên viết \"tuổi > 18\" thay vì \"tuổi >= 18\". Dòng mã sai này là gì?",
      "options": [
        "System error",
        "Human error",
        "System fault",
        "System failure"
      ],
      "key": [
        2
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 4, 5)",
      "why": "Khiếm khuyết nằm trong mã là fault. Hành động gõ nhầm hoặc hiểu sai của lập trình viên mới là human error.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "13.3 Fault, error, failure",
      "q": "Do lỗi mã, biến \"số dư\" trong bộ nhớ đang mang giá trị âm sai, nhưng màn hình chưa hiển thị gì bất thường. Tình huống này là gì?",
      "options": [
        "System failure",
        "System error",
        "Human error",
        "System fault"
      ],
      "key": [
        1
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 4, 5)",
      "why": "Trạng thái bên trong đã sai nhưng người dùng chưa thấy hậu quả, nên là error. Nếu số dư sai được hiển thị hoặc dùng để giao dịch thì thành failure.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "13.3 Fault, error, failure",
      "q": "Khách rút tiền ở ATM và nhận sai số tiền do phần mềm. Sự kiện khách nhận sai tiền là gì?",
      "options": [
        "System failure",
        "System error",
        "Human error",
        "System fault"
      ],
      "key": [
        0
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 4, 5)",
      "why": "Hệ thống không cung cấp dịch vụ như người dùng mong đợi, và người dùng thấy được, nên là failure.",
      "bloom": 3,
      "lo": "L.O.1.1"
    },
    {
      "section": "13.3 Fault, error, failure",
      "q": "Vì sao một fault không phải lúc nào cũng dẫn đến failure?",
      "options": [
        "Mã lỗi có thể không được chạy, hoặc trạng thái sai được phát hiện và sửa kịp",
        "Trình biên dịch luôn tự sửa mọi fault trước khi chương trình được chạy",
        "Failure luôn xảy ra trước, sau đó mới tạo ra fault trong mã nguồn",
        "Fault chỉ ảnh hưởng đến phần cứng nên người dùng phần mềm không bao giờ thấy"
      ],
      "key": [
        0
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 4, 5)",
      "why": "Chuỗi có thể đứt ở hai chỗ: đầu vào không chạm đến đoạn mã lỗi, hoặc cơ chế phát hiện và bảo vệ sửa trạng thái sai trước khi người dùng bị ảnh hưởng. Đó là cơ sở của phát hiện lỗi và dung thứ lỗi.",
      "bloom": 4,
      "lo": "L.O.1.1"
    },
    {
      "section": "13.4 Reliability và Availability",
      "q": "Cách phân biệt đúng giữa reliability và availability là gì?",
      "options": [
        "Reliability: sửa chữa nhanh khi có sự cố; availability: ít người dùng cùng một lúc",
        "Reliability: dùng được tại một thời điểm; availability: chạy không hỏng trong một khoảng thời gian",
        "Reliability: chống được tấn công từ bên ngoài; availability: không gây hại cho con người",
        "Reliability: chạy không hỏng trong một khoảng thời gian; availability: dùng được tại một thời điểm"
      ],
      "key": [
        3
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 8); Ch11 Reliability Engineering.pdf (Slide 10, 22)",
      "why": "Mẹo: reliability quan tâm \"có hỏng không\", availability quan tâm \"lúc cần có dùng được không\". Availability có tính thời gian sửa chữa, khởi động lại.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "13.4 Reliability và Availability",
      "q": "Máy chủ khởi động lại mỗi giờ, mỗi lần 1 giây, và phiên làm việc đang mở bị mất. Đánh giá nào đúng?",
      "options": [
        "Availability và reliability đều thấp",
        "Availability và reliability đều cao",
        "Availability cao nhưng reliability thấp",
        "Availability thấp nhưng reliability cao"
      ],
      "key": [
        2
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 8); Ch11 Reliability Engineering.pdf (Slide 10, 22)",
      "why": "Ngừng 1 giây mỗi 3600 giây nên availability ≈ 0,9997. Nhưng cứ một giờ lại hỏng một lần, nên công việc dài hơn một giờ gần như chắc chắn bị gián đoạn: reliability thấp.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "13.4 Reliability và Availability",
      "q": "Hệ thống điều khiển chuyến bay kéo dài 10 giờ không thể sửa giữa chừng. Thuộc tính nào cần ưu tiên nhất và vì sao?",
      "options": [
        "Availability, vì có thể khởi động lại nhiều lần khi bay",
        "Reliability, vì phải chạy không hỏng suốt chuyến bay",
        "Availability, vì thời gian sửa chữa trung bình rất ngắn",
        "Reliability, vì số người dùng đồng thời rất lớn"
      ],
      "key": [
        1
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 8); Ch11 Reliability Engineering.pdf (Slide 10, 22)",
      "why": "Nhiệm vụ liên tục, không sửa được giữa chừng thì cần xác suất không hỏng cao trong cả khoảng thời gian. Tổng đài điện thoại thì ngược lại: gián đoạn ngắn chấp nhận được nhưng phải luôn sẵn sàng.",
      "bloom": 4,
      "lo": "L.O.1.2"
    },
    {
      "section": "13.4 Reliability và Availability",
      "q": "Giữ nguyên MTTF, nhóm giảm MTTR từ 4 giờ xuống 1 giờ. Thuộc tính nào được cải thiện?",
      "options": [
        "Cả hai đều tăng",
        "Chỉ availability tăng",
        "Chỉ reliability tăng",
        "Cả hai không đổi"
      ],
      "key": [
        1
      ],
      "source": "Ch10 Dependable systems.pdf (Slide 8); Ch11 Reliability Engineering.pdf (Slide 10, 22)",
      "why": "A = MTTF / (MTTF + MTTR) nên MTTR giảm thì A tăng. Hệ thống vẫn hỏng thường xuyên như trước vì MTTF không đổi, nên reliability không đổi.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "13.5 POFOD, ROCOF, MTTF, AVAIL",
      "q": "POFOD và ROCOF khác nhau ở điểm nào?",
      "options": [
        "POFOD: thời gian trung bình đến khi hỏng; ROCOF: phần thời gian hệ thống dùng được",
        "POFOD: thời gian trung bình để sửa; ROCOF: thời gian trung bình đến khi hỏng",
        "POFOD: số lần hỏng trên một đơn vị thời gian; ROCOF: xác suất hỏng mỗi lần có yêu cầu",
        "POFOD: xác suất hỏng mỗi lần có yêu cầu; ROCOF: số lần hỏng trên một đơn vị thời gian"
      ],
      "key": [
        3
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 19-23)",
      "why": "Mẹo: chữ D trong POFOD là Demand (yêu cầu), chữ R trong ROCOF là Rate (tần suất). MTTF là nghịch đảo của ROCOF.",
      "bloom": 2,
      "lo": "L.O.1.2"
    },
    {
      "section": "13.5 POFOD, ROCOF, MTTF, AVAIL",
      "q": "Hệ thống tắt khẩn cấp lò phản ứng hiếm khi được gọi, nhưng khi gọi phải hoạt động. Độ đo nào phù hợp nhất?",
      "options": [
        "ROCOF",
        "MTTF",
        "POFOD",
        "AVAIL"
      ],
      "key": [
        2
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 19-23)",
      "why": "Dịch vụ được yêu cầu không thường xuyên và hậu quả khi hỏng rất nặng thì dùng POFOD. ROCOF dành cho hệ thống xử lý nhiều yêu cầu đều đặn.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "13.5 POFOD, ROCOF, MTTF, AVAIL",
      "q": "Hệ thống đặt vé máy bay xử lý hàng nghìn giao dịch tương tự nhau mỗi giờ. Độ đo nào phù hợp nhất?",
      "options": [
        "ROCOF",
        "AVAIL",
        "MTTR",
        "POFOD"
      ],
      "key": [
        0
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 19-23)",
      "why": "Slide 21: ROCOF dùng khi phải xử lý nhiều yêu cầu giống nhau trong thời gian ngắn, ví dụ xử lý thẻ tín dụng, đặt vé máy bay.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "13.5 POFOD, ROCOF, MTTF, AVAIL",
      "q": "Trong 1000 lần được gọi, hệ thống hỏng 2 lần. Trong 500 giờ chạy, một hệ thống khác hỏng 2 lần. Hai kết quả lần lượt là gì?",
      "options": [
        "POFOD = 0,004; ROCOF = 0,002 lần/giờ",
        "ROCOF = 0,002 lần/giờ; POFOD = 0,004",
        "POFOD = 0,002; ROCOF = 0,004 lần/giờ",
        "POFOD = 0,02; ROCOF = 0,04 lần/giờ"
      ],
      "key": [
        2
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 19-23)",
      "why": "Mẫu số là số lần gọi: POFOD = 2/1000 = 0,002. Mẫu số là thời gian: ROCOF = 2/500 = 0,004 lần/giờ, nên MTTF = 1/0,004 = 250 giờ.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "13.5 POFOD, ROCOF, MTTF, AVAIL",
      "q": "Kỹ sư dùng phần mềm CAD vẽ liên tục 6 giờ mới lưu xong một bản thiết kế. Nên đặt yêu cầu theo độ đo nào?",
      "options": [
        "AVAIL, và phải bằng đúng 6 giờ mỗi ngày",
        "POFOD, và phải nhỏ hơn số bản vẽ mỗi ngày",
        "ROCOF, và phải lớn hơn số phiên làm việc",
        "MTTF, và phải dài hơn thời gian một phiên làm việc"
      ],
      "key": [
        3
      ],
      "source": "Ch11 Reliability Engineering.pdf (Slide 19-23)",
      "why": "Slide 21: MTTF phù hợp với hệ thống có giao dịch dài, và phải dài hơn thời lượng giao dịch dự kiến. Nếu MTTF chỉ 5 giờ thì phiên 6 giờ rất dễ bị mất dữ liệu.",
      "bloom": 3,
      "lo": "L.O.1.2"
    },
    {
      "section": "14.1 Câu 1 – Độ tin cậy, dự phòng, đa dạng",
      "q": "Lý do nào giải thích đúng nhất vì sao độ tin cậy quan trọng trong hệ thống kỹ thuật – xã hội?",
      "options": [
        "Hệ thống tin cậy luôn có chi phí phát triển thấp hơn các hệ thống thông thường",
        "Hỏng hóc ảnh hưởng nhiều người và có thể gây thiệt hại lớn, khiến người dùng từ chối hệ thống",
        "Phần mềm hoạt động độc lập nên lỗi không bao giờ lan sang con người và quy trình",
        "Pháp luật cấm sử dụng mọi phần mềm từng có lỗi trong quá trình phát triển"
      ],
      "key": [
        1
      ],
      "source": "Đề FINAL-251, câu 1 (đáp án tự soạn theo slide)",
      "why": "Bốn ý nên viết trong bài: ảnh hưởng nhiều người, người dùng từ chối, chi phí hỏng hóc cao, mất thông tin. Độ tin cậy cao thực tế làm chi phí phát triển tăng.",
      "bloom": 2,
      "lo": "L.O.1.2",
      "exam": 1
    },
    {
      "section": "14.1 Câu 1 – Độ tin cậy, dự phòng, đa dạng",
      "q": "Hai máy chủ giống hệt nhau, cùng phần mềm, cùng bị một lỗi khiến cả hai sập một lúc. Hệ thống đang có gì và thiếu gì?",
      "options": [
        "Có dự phòng, thiếu đa dạng",
        "Có đa dạng, thiếu dự phòng",
        "Thiếu cả dự phòng lẫn đa dạng",
        "Có cả dự phòng lẫn đa dạng"
      ],
      "key": [
        0
      ],
      "source": "Đề FINAL-251, câu 1 (đáp án tự soạn theo slide)",
      "why": "Có bản thay thế là dự phòng. Nhưng hai bản giống nhau nên hỏng theo cùng một kiểu; muốn tránh cần đa dạng, ví dụ hệ điều hành hoặc phần mềm khác nhau.",
      "bloom": 4,
      "lo": "L.O.1.2",
      "exam": 1
    },
    {
      "section": "14.2 Câu 2 – Kiến trúc chịu lỗi",
      "q": "Đặc điểm chung của các kiến trúc chịu lỗi là gì?",
      "options": [
        "Dựa trên dự phòng và đa dạng để tiếp tục hoạt động khi có lỗi",
        "Dựa trên việc chứng minh rằng phần mềm không còn lỗi nào",
        "Tắt toàn bộ hệ thống ngay khi phát hiện bất kỳ lỗi nào",
        "Chỉ dùng một thành phần duy nhất để giảm độ phức tạp"
      ],
      "key": [
        0
      ],
      "source": "Đề FINAL-251, câu 2 (đáp án tự soạn theo slide)",
      "why": "Kiến trúc chịu lỗi chấp nhận rằng lỗi vẫn còn và thiết kế để hệ thống tiếp tục chạy. Ba kiểu: hệ thống bảo vệ, tự giám sát, N phiên bản.",
      "bloom": 2,
      "lo": "L.O.1.2",
      "exam": 2
    },
    {
      "section": "14.2 Câu 2 – Kiến trúc chịu lỗi",
      "q": "Kiến trúc nào phù hợp nhất cho tổng đài cần sẵn sàng 24/7 nhưng không an toàn tối quan trọng?",
      "options": [
        "Một máy chủ mạnh duy nhất, được bảo trì vào mỗi cuối tuần",
        "Hệ thống bảo vệ, tự tắt tổng đài khi phát hiện tình huống bất thường",
        "Tự giám sát, nhiều hệ thống chạy song song để chuyển đổi khi có lỗi",
        "N phiên bản với năm nhóm độc lập viết năm phần mềm khác nhau"
      ],
      "key": [
        2
      ],
      "source": "Đề FINAL-251, câu 2 (đáp án tự soạn theo slide)",
      "why": "Tự giám sát phát hiện lỗi rồi chuyển sang kênh khác nên dịch vụ không ngừng. Hệ thống bảo vệ ưu tiên tắt. N phiên bản nhiều nhóm rất tốn, thường chỉ đáng với hệ thống tối quan trọng.",
      "bloom": 5,
      "lo": "L.O.1.2",
      "exam": 2
    },
    {
      "section": "14.2 Câu 2 – Kiến trúc chịu lỗi",
      "q": "Vì sao hệ thống bảo vệ (protection system) không phù hợp với yêu cầu 24/7 của tổng đài?",
      "options": [
        "Vì nó bắt buộc phải có ít nhất năm phiên bản phần mềm cùng bỏ phiếu theo đa số",
        "Vì nó đưa hệ thống về trạng thái an toàn, thường là tắt, nên làm mất tính sẵn sàng",
        "Vì nó chỉ dùng được cho phần mềm văn phòng, không dùng cho thiết bị phần cứng",
        "Vì nó không theo dõi được môi trường và trạng thái của hệ thống đang vận hành"
      ],
      "key": [
        1
      ],
      "source": "Đề FINAL-251, câu 2 (đáp án tự soạn theo slide)",
      "why": "Hệ thống bảo vệ hợp với lò phản ứng, tàu hỏa: dừng lại là an toàn. Với tổng đài, dừng lại chính là hỏng dịch vụ.",
      "bloom": 4,
      "lo": "L.O.1.2",
      "exam": 2
    },
    {
      "section": "14.3 Câu 3 – Bảo mật và an toàn",
      "q": "Lý do nào cho thấy bảo mật khó hơn an toàn?",
      "options": [
        "Sự cố an toàn không bao giờ gây thiệt hại nên không cần phân tích",
        "Hệ thống bảo mật không thể kiểm thử bằng bất kỳ phương pháp nào",
        "Tắt hệ thống luôn giải quyết được mọi vấn đề về bảo mật",
        "Có kẻ tấn công cố ý, hiểu điểm yếu của hệ thống và có thể che giấu nguyên nhân"
      ],
      "key": [
        3
      ],
      "source": "Đề FINAL-251, câu 3 (đáp án tự soạn theo slide)",
      "why": "Bốn khác biệt nên nêu: ngẫu nhiên và cố ý; tìm được nguyên nhân và bị che giấu; tắt máy là an toàn và tắt máy là mục đích tấn công; kẻ tấn công thông minh.",
      "bloom": 4,
      "lo": "L.O.1.1",
      "exam": 3
    },
    {
      "section": "14.3 Câu 3 – Bảo mật và an toàn",
      "q": "Kẻ tấn công sửa số dư trong CSDL. Chiều bảo mật nào bị vi phạm trực tiếp?",
      "options": [
        "Tin cậy (reliability)",
        "Bí mật (confidentiality)",
        "Toàn vẹn (integrity)",
        "Sẵn sàng (availability)"
      ],
      "key": [
        2
      ],
      "source": "Đề FINAL-251, câu 3 (đáp án tự soạn theo slide)",
      "why": "Sửa dữ liệu trái phép là vi phạm toàn vẹn. Đọc trộm là vi phạm bí mật; làm ngừng dịch vụ là vi phạm sẵn sàng.",
      "bloom": 3,
      "lo": "L.O.1.1",
      "exam": 3
    },
    {
      "section": "14.3 Câu 3 – Bảo mật và an toàn",
      "q": "Nhân viên dán mật khẩu lên màn hình máy tính. Vấn đề này thuộc cấp độ bảo mật nào?",
      "options": [
        "Bảo mật vận hành",
        "Bảo mật dữ liệu",
        "Bảo mật ứng dụng",
        "Bảo mật hạ tầng"
      ],
      "key": [
        0
      ],
      "source": "Đề FINAL-251, câu 3 (đáp án tự soạn theo slide)",
      "why": "Vận hành liên quan đến cách con người dùng hệ thống. Hạ tầng là hệ điều hành, mạng, CSDL. Ứng dụng là phần mềm được phát triển. \"Bảo mật dữ liệu\" không phải một trong ba cấp độ của slide.",
      "bloom": 3,
      "lo": "L.O.1.1",
      "exam": 3
    },
    {
      "section": "14.4 Câu 4 – Sản phẩm an toàn và bơm insulin",
      "q": "Nhóm nào gồm toàn sản phẩm tiêu dùng có khả năng dùng phần mềm an toàn tối quan trọng?",
      "options": [
        "Máy tính bỏ túi, máy đọc sách, khung ảnh số",
        "Lò vi sóng, ô tô có ABS, máy giặt khóa cửa tự động",
        "Máy nghe nhạc, máy ảnh, đồng hồ treo tường",
        "Bàn phím, chuột máy tính, loa không dây"
      ],
      "key": [
        1
      ],
      "source": "Đề FINAL-251, câu 4 (đáp án tự soạn theo slide)",
      "why": "Hỏi \"nếu phần mềm hỏng thì người dùng có thể bị thương không?\". Lò vi sóng chạy khi mở cửa, ABS không hoạt động, cửa máy giặt mở khi đang quay đều có thể gây thương tích.",
      "bloom": 3,
      "lo": "L.O.1.1",
      "exam": 4
    },
    {
      "section": "14.4 Câu 4 – Sản phẩm an toàn và bơm insulin",
      "q": "Người dùng gõ nhầm liều tối đa 50 thay vì 5. Yêu cầu an toàn nào chặn lỗi này tốt nhất?",
      "options": [
        "Hệ thống phải ghi giá trị vừa nhập vào nhật ký để bác sĩ xem lại vào lần khám sau",
        "Hệ thống phải hiển thị giá trị bằng chữ lớn hơn, màu sắc rõ hơn trên màn hình",
        "Hệ thống phải cho nhập nhanh hơn để người dùng không mất thời gian khi cần tiêm",
        "Hệ thống không được nhận liều vượt giới hạn đã đặt trước và phải yêu cầu xác nhận thay đổi"
      ],
      "key": [
        3
      ],
      "source": "Đề FINAL-251, câu 4 (đáp án tự soạn theo slide)",
      "why": "Yêu cầu tốt phải chặn được tai nạn trước khi xảy ra. Ghi nhật ký chỉ giúp điều tra sau; chữ lớn giảm nhầm lẫn nhưng không chặn giá trị nguy hiểm.",
      "bloom": 3,
      "lo": "L.O.1.1",
      "exam": 4
    },
    {
      "section": "14.4 Câu 4 – Sản phẩm an toàn và bơm insulin",
      "q": "Người dùng lắp kim không đúng nên insulin rò ra ngoài. Yêu cầu nào phù hợp nhất?",
      "options": [
        "Hệ thống phải tắt âm thanh cảnh báo để người dùng không bị hoảng sợ",
        "Hệ thống phải giảm liều tối đa trong ngày của người dùng xuống còn một nửa",
        "Hệ thống phải tự tăng gấp đôi liều kế tiếp để bù lại phần thuốc đã bị rò ra",
        "Hệ thống phải phát hiện rò hoặc tắc, báo chuông và ngừng bơm đến khi được xử lý"
      ],
      "key": [
        3
      ],
      "source": "Đề FINAL-251, câu 4 (đáp án tự soạn theo slide)",
      "why": "Mỗi yêu cầu cần khớp đúng lỗi. Tự tăng liều để bù là rất nguy hiểm vì không biết đã rò bao nhiêu, có thể gây quá liều.",
      "bloom": 3,
      "lo": "L.O.1.1",
      "exam": 4
    },
    {
      "section": "14.5 Câu 5 – Thẩm định mật khẩu, phục hồi trước tấn công",
      "q": "Nhóm độc lập đóng vai kẻ tấn công, thử dò mật khẩu và chiếm phiên đăng nhập. Đây là phương pháp thẩm định nào?",
      "options": [
        "Phân tích bằng công cụ",
        "Kiểm thử chấp nhận",
        "Kiểm thử xâm nhập",
        "Kiểm chứng hình thức"
      ],
      "key": [
        2
      ],
      "source": "Đề FINAL-251, câu 5 (đáp án tự soạn theo slide)",
      "why": "Bốn phương pháp thẩm định bảo mật: dựa trên kinh nghiệm, xâm nhập, phân tích bằng công cụ, kiểm chứng hình thức. Dấu hiệu của kiểm thử xâm nhập là mô phỏng tấn công thật.",
      "bloom": 3,
      "lo": "L.O.3.2",
      "exam": 5
    },
    {
      "section": "14.5 Câu 5 – Thẩm định mật khẩu, phục hồi trước tấn công",
      "q": "Kế hoạch thẩm định hệ thống mật khẩu nào đầy đủ nhất?",
      "options": [
        "Thử mật khẩu yếu, giới hạn số lần sai, cách lưu và truyền, hết phiên, đặt lại mật khẩu",
        "Thử đổi màu nút đăng nhập, vị trí ô nhập và phông chữ trên máy tính và điện thoại",
        "Thử đăng nhập bằng mật khẩu đúng trên ba trình duyệt khác nhau và đo thời gian phản hồi",
        "Thử đăng nhập đúng một lần, sau đó hỏi người dùng có hài lòng với giao diện không"
      ],
      "key": [
        0
      ],
      "source": "Đề FINAL-251, câu 5 (đáp án tự soạn theo slide)",
      "why": "Phải kiểm tra điều hệ thống không được cho phép, không chỉ đường đi đúng. Bao phủ cả vòng đời mật khẩu: tạo, lưu, truyền, dùng, đặt lại.",
      "bloom": 5,
      "lo": "L.O.3.2",
      "exam": 5
    },
    {
      "section": "14.5 Câu 5 – Thẩm định mật khẩu, phục hồi trước tấn công",
      "q": "Mã độc mã hóa dữ liệu bệnh viện, nhưng việc khám vẫn tiếp tục nhờ bản sao lưu và quy trình giấy. Ví dụ này cho thấy điều gì?",
      "options": [
        "Khả năng phục hồi giúp ngăn mọi cuộc tấn công trước khi chúng xảy ra",
        "Khả năng phục hồi giúp duy trì dịch vụ quan trọng dù tấn công đã thành công",
        "Khả năng phục hồi làm cho hệ thống không cần các biện pháp bảo mật nữa",
        "Khả năng phục hồi chỉ liên quan đến phần cứng, không liên quan đến quy trình"
      ],
      "key": [
        1
      ],
      "source": "Đề FINAL-251, câu 5 (đáp án tự soạn theo slide)",
      "why": "Resilience giả định rằng sự cố sẽ xảy ra. Trọng tâm là giữ dịch vụ quan trọng và phục hồi nhanh, gồm cả quy trình của con người.",
      "bloom": 4,
      "lo": "L.O.1.2",
      "exam": 5
    },
    {
      "section": "14.6 Câu 6 – Chính sách hình sự hóa ở bệnh viện",
      "q": "Chính sách truy cứu hình sự mọi nhân viên gây sự cố thuộc cách tiếp cận nào với lỗi con người?",
      "options": [
        "Tiếp cận giản lược",
        "Tiếp cận hình thức",
        "Tiếp cận cá nhân",
        "Tiếp cận hệ thống"
      ],
      "key": [
        2
      ],
      "source": "Đề FINAL-251, câu 6 (đáp án tự soạn theo slide)",
      "why": "Tiếp cận cá nhân coi lỗi do bất cẩn và dùng kỷ luật. Tiếp cận hệ thống coi con người luôn có thể mắc lỗi và thiết kế hàng rào để lỗi không thành tai nạn.",
      "bloom": 2,
      "lo": "L.O.1.2",
      "exam": 6
    },
    {
      "section": "14.6 Câu 6 – Chính sách hình sự hóa ở bệnh viện",
      "q": "Hậu quả nào khiến chính sách này làm giảm khả năng phục hồi của bệnh viện nhiều nhất?",
      "options": [
        "Phần mềm của bệnh viện chạy chậm hơn nên phải nâng cấp máy chủ",
        "Nhân viên báo cáo quá nhiều sự cố nên tổ chức có thêm dữ liệu",
        "Bệnh nhân đến khám nhiều hơn nên bệnh viện phải tuyển thêm người",
        "Nhân viên giấu sự cố nên tổ chức không nhận biết và học hỏi kịp"
      ],
      "key": [
        3
      ],
      "source": "Đề FINAL-251, câu 6 (đáp án tự soạn theo slide)",
      "why": "Nhận biết là bước đầu của 4R. Không ai báo thì các lần suýt xảy ra không được phân tích, lỗ hổng vẫn còn đó.",
      "bloom": 4,
      "lo": "L.O.1.2",
      "exam": 6
    },
    {
      "section": "14.6 Câu 6 – Chính sách hình sự hóa ở bệnh viện",
      "q": "Biện pháp thay thế nào tốt nhất để tăng an toàn cho bệnh nhân?",
      "options": [
        "Tăng mức phạt để nhân viên sợ hơn và cẩn thận hơn trong mỗi ca trực",
        "Báo cáo không đổ lỗi, tìm nguyên nhân hệ thống, thêm nhiều lớp kiểm tra khác nhau",
        "Bỏ mọi quy trình kiểm tra để bác sĩ và điều dưỡng có thêm thời gian cho bệnh nhân",
        "Công khai tên người mắc lỗi trên bảng tin để những người khác tự rút kinh nghiệm"
      ],
      "key": [
        1
      ],
      "source": "Đề FINAL-251, câu 6 (đáp án tự soạn theo slide)",
      "why": "Theo mô hình phô mai Thụy Sĩ, nhiều lớp khác loại làm lỗ hổng khó thẳng hàng. Hành vi cố ý gây hại vẫn xử lý theo luật.",
      "bloom": 5,
      "lo": "L.O.1.2",
      "exam": 6
    },
    {
      "section": "14.7 Câu 7 – Fault, error, failure của hệ thống giống Lazada",
      "q": "Trong hệ thống bán hàng, phát biểu nào là một system fault?",
      "options": [
        "Mã trừ tồn kho thiếu bước khóa khi nhiều người mua cùng lúc",
        "Khách đặt mua thành công món hàng đã hết",
        "Số lượng tồn kho trong CSDL đang là −3",
        "Lập trình viên hiểu sai yêu cầu về tồn kho"
      ],
      "key": [
        0
      ],
      "source": "Đề FINAL-251, câu 7 (đáp án tự soạn theo slide)",
      "why": "Fault nằm trong mã hoặc cấu hình. Tồn kho −3 là error (trạng thái sai); khách đặt được hàng đã hết là failure; hiểu sai yêu cầu là human error.",
      "bloom": 3,
      "lo": "L.O.1.1",
      "exam": 7
    },
    {
      "section": "14.7 Câu 7 – Fault, error, failure của hệ thống giống Lazada",
      "q": "Trong hệ thống bán hàng, phát biểu nào là một system error?",
      "options": [
        "Khách hàng bị trừ tiền hai lần cho một đơn hàng",
        "Mã không kiểm tra trùng khi cổng thanh toán gọi lại",
        "Một đơn hàng có hai bản ghi thanh toán trong CSDL",
        "Người vận hành cấu hình sai địa chỉ cổng thanh toán"
      ],
      "key": [
        2
      ],
      "source": "Đề FINAL-251, câu 7 (đáp án tự soạn theo slide)",
      "why": "Error là trạng thái sai bên trong khi chạy. Mã thiếu kiểm tra trùng là fault; khách bị trừ tiền hai lần là failure; người vận hành làm sai là human error.",
      "bloom": 3,
      "lo": "L.O.1.1",
      "exam": 7
    },
    {
      "section": "14.7 Câu 7 – Fault, error, failure của hệ thống giống Lazada",
      "q": "Chuỗi nào ghép đúng fault → error → failure?",
      "options": [
        "Quên giải phóng kết nối CSDL → kết nối đạt mức tối đa → khách không mở được trang",
        "Kết nối đạt mức tối đa → khách không mở được trang → quên giải phóng kết nối CSDL",
        "Quên giải phóng kết nối CSDL → khách không mở được trang → kết nối đạt mức tối đa",
        "Khách không mở được trang → quên giải phóng kết nối CSDL → kết nối đạt mức tối đa"
      ],
      "key": [
        0
      ],
      "source": "Đề FINAL-251, câu 7 (đáp án tự soạn theo slide)",
      "why": "Đi từ mã, sang trạng thái, rồi đến điều người dùng thấy. Khi làm bài nên viết 5 chuỗi như vậy để đủ 5 fault, 5 error, 5 failure khớp nhau.",
      "bloom": 4,
      "lo": "L.O.1.1",
      "exam": 7
    },
    {
      "section": "14.8 Câu 8 – Tài sản, mối đe dọa, yêu cầu bảo mật",
      "q": "Với hệ thống giống Lazada, nhóm nào gồm toàn tài sản (asset) cần bảo vệ?",
      "options": [
        "SQL injection, dò mật khẩu, từ chối dịch vụ",
        "CSDL khách hàng, dữ liệu thanh toán, dịch vụ bán hàng",
        "Mật khẩu yếu, thiếu kiểm tra đầu vào, phân quyền sai",
        "Mã hóa dữ liệu, xác thực hai bước, ghi nhật ký"
      ],
      "key": [
        1
      ],
      "source": "Đề FINAL-251, câu 8 (đáp án tự soạn theo slide)",
      "why": "Tài sản là thứ có giá trị. Ba nhóm còn lại lần lượt là mối đe dọa hoặc kiểu tấn công, biện pháp kiểm soát, và lỗ hổng.",
      "bloom": 3,
      "lo": "L.O.1.1",
      "exam": 8
    },
    {
      "section": "14.8 Câu 8 – Tài sản, mối đe dọa, yêu cầu bảo mật",
      "q": "Mối đe dọa: kẻ xấu làm quá tải trang vào ngày khuyến mãi. Yêu cầu bảo mật nào tương ứng nhất?",
      "options": [
        "Hệ thống phải ghi nhật ký mỗi lần nhân viên thay đổi giá",
        "Hệ thống phải bắt khách đổi mật khẩu sau mỗi ba tháng",
        "Hệ thống phải mã hóa số thẻ của khách khi lưu vào CSDL",
        "Hệ thống phải giới hạn tần suất yêu cầu, lọc và phân tải lưu lượng"
      ],
      "key": [
        3
      ],
      "source": "Đề FINAL-251, câu 8 (đáp án tự soạn theo slide)",
      "why": "Đây là tấn công vào tính sẵn sàng. Ba yêu cầu còn lại đều hữu ích nhưng chống các mối đe dọa khác: lộ dữ liệu, đánh cắp tài khoản, gian lận nội bộ.",
      "bloom": 3,
      "lo": "L.O.1.1",
      "exam": 8
    },
    {
      "section": "14.8 Câu 8 – Tài sản, mối đe dọa, yêu cầu bảo mật",
      "q": "Mối đe dọa: nhân viên nội bộ xem dữ liệu khách hàng không thuộc phận sự. Yêu cầu nào tương ứng nhất?",
      "options": [
        "Khóa tài khoản khách hàng sau năm lần đăng nhập sai",
        "Phân tải lưu lượng qua nhiều máy chủ ở nhiều nơi",
        "Mã hóa đường truyền giữa trình duyệt và máy chủ",
        "Cấp quyền tối thiểu theo vai trò và ghi nhật ký truy cập"
      ],
      "key": [
        3
      ],
      "source": "Đề FINAL-251, câu 8 (đáp án tự soạn theo slide)",
      "why": "Người nội bộ đã đăng nhập hợp lệ nên mã hóa đường truyền hay khóa đăng nhập không ngăn được. Cần giới hạn quyền và để lại dấu vết.",
      "bloom": 3,
      "lo": "L.O.1.1",
      "exam": 8
    },
    {
      "section": "14.9 Câu 9 – Thiết kế lại kiến trúc phục hồi",
      "q": "Điểm yếu lớn nhất về khả năng phục hồi trong kiến trúc ở hình là gì?",
      "options": [
        "Máy chủ xác thực được tách riêng khỏi máy chủ dịch vụ và máy chủ thư",
        "Mỗi máy chủ và CSDL chỉ có một bản, hỏng một phần là mất dịch vụ tương ứng",
        "Dữ liệu dịch vụ và dữ liệu người dùng được lưu ở hai CSDL khác nhau",
        "Có quá nhiều người dùng cùng truy cập hệ thống thông qua mạng Internet"
      ],
      "key": [
        1
      ],
      "source": "Đề FINAL-251, câu 9 (đáp án tự soạn theo slide)",
      "why": "Đó là các điểm lỗi đơn (SPOF). Tách máy chủ và tách CSDL không phải điểm yếu: tách ra còn giúp hạn chế lan truyền sự cố.",
      "bloom": 4,
      "lo": "L.O.1.2",
      "exam": 9
    },
    {
      "section": "14.9 Câu 9 – Thiết kế lại kiến trúc phục hồi",
      "q": "Theo hình, nếu User Database hỏng thì chức năng nào bị ảnh hưởng trực tiếp?",
      "options": [
        "Chỉ thư điện tử",
        "Chỉ Service Database",
        "Xác thực và thư điện tử",
        "Chỉ kết nối Internet"
      ],
      "key": [
        2
      ],
      "source": "Đề FINAL-251, câu 9 (đáp án tự soạn theo slide)",
      "why": "Trong hình, Authentication Server và Mail Server cùng nối với User Database. Dịch vụ chính cũng bị ảnh hưởng gián tiếp vì người dùng không đăng nhập được.",
      "bloom": 4,
      "lo": "L.O.1.2",
      "exam": 9
    },
    {
      "section": "14.9 Câu 9 – Thiết kế lại kiến trúc phục hồi",
      "q": "Bản thiết kế lại nào tăng khả năng phục hồi nhiều nhất?",
      "options": [
        "Cân bằng tải, mỗi máy chủ ít nhất hai bản, CSDL có bản sao, sao lưu nơi khác, có giám sát",
        "Gộp ba máy chủ và hai CSDL vào một máy mạnh, đặt trong phòng khóa kín, có người trực",
        "Giữ nguyên kiến trúc, tăng gấp đôi bộ nhớ và tốc độ xử lý cho từng máy chủ hiện có",
        "Bỏ máy chủ xác thực, cho người dùng truy cập thẳng vào CSDL để giảm số thành phần"
      ],
      "key": [
        0
      ],
      "source": "Đề FINAL-251, câu 9 (đáp án tự soạn theo slide)",
      "why": "Nên giải thích theo 4R: giám sát để nhận biết; tường lửa và dự phòng để kháng cự; bản sao, sao lưu để phục hồi; diễn tập để khôi phục hoàn toàn. Máy mạnh hơn vẫn là một điểm lỗi đơn.",
      "bloom": 6,
      "lo": "L.O.1.2",
      "exam": 9
    },
    {
      "section": "14.9 Câu 9 – Thiết kế lại kiến trúc phục hồi",
      "q": "Trong thiết kế mới, thành phần nào giúp phục hồi các giao dịch gần nhất sau khi CSDL bị hỏng?",
      "options": [
        "Bản sao lưu kết hợp nhật ký giao dịch",
        "Tường lửa đặt giữa Internet và máy chủ",
        "Bộ cân bằng tải đặt trước máy chủ dịch vụ",
        "Hàng đợi thư đặt trước máy chủ thư điện tử"
      ],
      "key": [
        0
      ],
      "source": "Đề FINAL-251, câu 9 (đáp án tự soạn theo slide)",
      "why": "Bản sao lưu chỉ có dữ liệu đến thời điểm chụp; nhật ký giao dịch cho phép thực hiện lại các thay đổi sau đó (slide 38 chương Resilience).",
      "bloom": 3,
      "lo": "L.O.1.2",
      "exam": 9
    }
  ],
  "outcomes": {
    "L.O.1.1": "Nắm được các nguyên lý chính của kỹ nghệ yêu cầu (Requirements Engineering)",
    "L.O.1.2": "Đặc tả được các cấu trúc và hành vi phần mềm (Structures, Behaviors & Stability)",
    "L.O.2.1": "Hiểu được các yêu cầu của cách viết mã chuẩn (Standard Coding & Best Practices)",
    "L.O.2.2": "Vận dụng việc viết mã chuẩn trong một dự án phần mềm nhỏ (Coding & Integration in Projects)",
    "L.O.3.1": "Biết cách viết unit test cho đoạn mã của mình (Unit Testing & Verification)",
    "L.O.3.2": "Thực thi unit test và integration test cho đoạn mã của mình (Test Execution & CI/CD Testing)",
    "L.O.4.1": "Phát biểu được nguyên lý của việc tiến hoá phần mềm (Software Evolution & Reuse Principles)",
    "L.O.4.2": "Giải thích được vai trò của tiến hoá phần mềm trong phát triển phần mềm (Role of Evolution & Adaptation)"
  },
  "exams": [
    {
      "n": 1,
      "lo": "L.O.1",
      "vi": "Vì sao độ tin cậy (dependability) quan trọng trong hầu hết các hệ thống kỹ thuật – xã hội? Dự phòng (redundancy) và đa dạng (diversity) là gì, và chúng khác nhau thế nào?",
      "en": "What is the dependability is important in most sociotechnical systems? What are redundancy, diversity, and the difference between them?",
      "model": "1) Vì sao độ tin cậy quan trọng\n• Hỏng hóc có thể ảnh hưởng đến rất nhiều người.\n• Hệ thống không tin cậy, không an toàn, không bảo mật thường bị người dùng từ chối.\n• Chi phí khi hỏng có thể rất cao: thiệt hại kinh tế, thương tích, hại môi trường.\n• Mất thông tin có thể gây chi phí phục hồi lớn.\n• Trong hệ thống kỹ thuật – xã hội, phần cứng, phần mềm, quy trình và con người phụ thuộc nhau, nên một lỗi có thể lan sang các lớp khác.\n\n2) Định nghĩa\n• Redundancy: có nhiều hơn một phiên bản của thành phần quan trọng, hỏng một thì còn cái khác. Ví dụ: hai máy chủ CSDL, máy chủ dự phòng.\n• Diversity: cung cấp cùng chức năng theo những cách khác nhau, để không hỏng theo cùng một kiểu. Ví dụ: hai máy chủ chạy hệ điều hành khác nhau.\n\n3) Khác nhau\n• Redundancy trả lời \"có bản thay thế không\", diversity trả lời \"bản thay thế có khác đi không\".\n• Nhiều bản giống hệt nhau cùng chứa một lỗi thiết kế thì sẽ cùng hỏng; diversity giảm rủi ro này.\n• Cả hai làm hệ thống phức tạp và tốn kém hơn."
    },
    {
      "n": 2,
      "lo": "L.O.1",
      "vi": "Kiến trúc chịu lỗi (fault-tolerant architecture) là gì và có đặc điểm gì? Bạn phụ trách thiết kế một tổng đài chuyển mạch cần sẵn sàng 24/7 nhưng không phải hệ thống an toàn tối quan trọng. Nên dùng kiểu kiến trúc nào? Giải thích.",
      "en": "What are fault-tolerant architectures and their characteristics? You are responsible for the design of a communications switch that has to provide 24/7 availability but that is not safety-critical. What is the architectural style that might be used for this system? Explain why?",
      "model": "1) Kiến trúc chịu lỗi\n• Là kiến trúc giúp hệ thống tiếp tục hoạt động dù có lỗi phần cứng hoặc phần mềm. Dùng khi yêu cầu sẵn sàng cao hoặc chi phí hỏng rất lớn.\n• Đặc điểm chung: dựa trên dự phòng và đa dạng, có cơ chế phát hiện lỗi và chuyển đổi hoặc bỏ phiếu.\n• Ba kiểu trong slide:\n  – Hệ thống bảo vệ: theo dõi hệ thống khác và đưa về trạng thái an toàn khi có sự cố.\n  – Tự giám sát: nhiều kênh cùng tính, so sánh kết quả; khác nhau nghĩa là có lỗi.\n  – N phiên bản (N-version): số lẻ phiên bản khác nhau, bỏ phiếu theo đa số.\n\n2) Lựa chọn cho tổng đài\n• Chọn kiến trúc tự giám sát có nhiều hệ thống chạy song song (hoặc có bản dự phòng nóng).\n• Lý do:\n  – Một kênh phát hiện lỗi thì chuyển ngay sang hệ thống còn lại, nên dịch vụ không gián đoạn.\n  – Hệ thống bảo vệ không phù hợp: nó ưu tiên tắt để an toàn, trong khi tổng đài cần luôn chạy.\n  – N phiên bản tốn kém vì phải viết nhiều phần mềm khác nhau; hệ thống không an toàn tối quan trọng nên thường không đáng chi phí đó.\n• Có thể nói thêm: cuộc gọi bị rớt thì người dùng gọi lại được, nên ưu tiên availability và khôi phục nhanh."
    },
    {
      "n": 3,
      "lo": "L.O.1",
      "vi": "Giải thích vì sao bảo mật được xem là bài toán khó hơn an toàn. Mô tả các chiều bảo mật và các cấp độ bảo mật cần xét trong kỹ nghệ hệ thống bảo mật.",
      "en": "Explain why security is considered a more challenging problem than safety in a system? Describe the security dimensions and security levels that have to be considered in secure system engineering?",
      "model": "1) Vì sao bảo mật khó hơn an toàn\n• Sự cố an toàn là ngẫu nhiên; bảo mật có kẻ tấn công cố ý và hiểu điểm yếu của hệ thống.\n• Sự cố an toàn tìm được nguyên nhân gốc; kẻ tấn công có thể che giấu dấu vết.\n• Tắt hệ thống có thể tránh tai nạn; nhưng làm hệ thống ngừng lại có thể chính là mục đích của kẻ tấn công.\n• Kẻ tấn công thông minh, dò thử và học dần theo thời gian.\n\n2) Ba chiều bảo mật\n• Bí mật (confidentiality): thông tin không bị lộ cho người không được phép.\n• Toàn vẹn (integrity): thông tin không bị sửa hoặc làm hỏng.\n• Sẵn sàng (availability): hệ thống và dữ liệu dùng được khi cần.\n\n3) Ba cấp độ bảo mật\n• Hạ tầng: hệ điều hành, mạng, CSDL, phần mềm dùng chung.\n• Ứng dụng: bảo mật của từng ứng dụng, là bài toán của kỹ nghệ phần mềm.\n• Vận hành: con người sử dụng hệ thống an toàn, ví dụ không chia sẻ mật khẩu."
    },
    {
      "n": 4,
      "lo": "L.O.2",
      "vi": "Nêu sáu sản phẩm tiêu dùng có khả năng được điều khiển bởi phần mềm an toàn tối quan trọng. Với bơm insulin, người dùng phải thay kim và thuốc định kỳ, và có thể đổi liều đơn tối đa, liều ngày tối đa. Nêu ba lỗi người dùng có thể xảy ra và đề xuất ba yêu cầu an toàn để các lỗi đó không dẫn đến tai nạn.",
      "en": "Identify six consumer products that are likely to be controlled by safety-critical software systems? In the insulin pump system, the user has to change the needle and insulin supply at regular intervals and may also change the maximum single dose and the maximum daily dose that may be administered. Suggest three user errors that might occur and propose 3 safety requirements that would avoid these errors resulting in an accident.",
      "model": "1) Sáu sản phẩm\nÔ tô (phanh ABS, túi khí), lò vi sóng, bếp gas hoặc bếp từ, máy giặt (khóa cửa khi quay), bình nước nóng, máy sưởi. Có thể thay bằng xe điện, thang máy gia đình, máy cắt cỏ.\n\n2) Ba lỗi người dùng và ba yêu cầu an toàn\n• Lỗi 1: nhập liều tối đa quá cao, ví dụ 50 thay vì 5.\n  Yêu cầu 1: hệ thống không được chấp nhận liều tối đa vượt giới hạn do bác sĩ đặt; mọi thay đổi phải được xác nhận lại.\n• Lỗi 2: thay thuốc sai loại hoặc lắp ống thuốc không đúng.\n  Yêu cầu 2: hệ thống không được bơm khi chưa nhận dạng đúng ống thuốc và chưa kiểm tra lắp đặt thành công.\n• Lỗi 3: quên thay kim hoặc lắp kim sai, thuốc không vào cơ thể.\n  Yêu cầu 3: hệ thống phải phát chuông và hiển thị cảnh báo khi kim quá hạn, bị tắc hoặc rò, và ngừng bơm cho đến khi được xử lý.\n\nMẹo trình bày: mỗi yêu cầu nên viết dạng \"hệ thống không được…\" hoặc \"hệ thống phải…\" và khớp đúng với một lỗi."
    },
    {
      "n": 5,
      "lo": "L.O.2",
      "vi": "Bạn sẽ thẩm định hệ thống bảo vệ bằng mật khẩu của một ứng dụng mình đã phát triển như thế nào? Dùng 2 ví dụ để giải thích vì sao khả năng phục hồi trước tấn công mạng là đặc tính rất quan trọng của độ tin cậy.",
      "en": "Suggest how you would go about validating a password protection system for an application that you have developed? Explain with 2 examples why resilience to cyber attacks is a very important characteristic of system dependability?",
      "model": "1) Thẩm định hệ thống mật khẩu\n• Kiểm thử dựa trên kinh nghiệm: thử các kiểu tấn công đã biết như mật khẩu mặc định, SQL injection ở ô đăng nhập.\n• Kiểm thử xâm nhập: nhóm độc lập thử dò mật khẩu, vượt đăng nhập, chiếm phiên làm việc.\n• Phân tích bằng công cụ: dùng công cụ kiểm tra độ mạnh mật khẩu, quét mã nguồn.\n• Kiểm chứng hình thức: nếu cần mức bảo đảm rất cao.\n• Danh sách cần kiểm tra: từ chối mật khẩu yếu; khóa sau nhiều lần sai; mật khẩu được băm có muối, truyền qua kênh mã hóa; tự hết phiên; quy trình đặt lại mật khẩu an toàn; thông báo lỗi không tiết lộ tài khoản có tồn tại hay không.\n\n2) Hai ví dụ về khả năng phục hồi\n• Mã độc tống tiền mã hóa hồ sơ của bệnh viện: nếu có bản sao lưu tách riêng và quy trình thay thế, bác sĩ vẫn khám được và dữ liệu được phục hồi. Không có thì dịch vụ cấp cứu bị ngừng.\n• Tấn công từ chối dịch vụ vào trang bán hàng: nếu có phân tải, lọc lưu lượng và máy chủ dự phòng, khách vẫn mua được. Không có thì hệ thống mất sẵn sàng.\n• Kết luận: không thể ngăn mọi cuộc tấn công, nên hệ thống tin cậy phải duy trì được dịch vụ quan trọng và phục hồi nhanh."
    },
    {
      "n": 6,
      "lo": "L.O.4",
      "vi": "Bệnh viện đề xuất: nhân viên y tế nào thực hiện hoặc cho phép hành động làm bệnh nhân bị thương sẽ bị truy cứu hình sự. Giải thích vì sao đây là ý tưởng không tốt, khó cải thiện an toàn cho bệnh nhân và có thể làm giảm khả năng phục hồi của tổ chức.",
      "en": "A hospital proposes to introduce a policy that any member of clinical staff (doctors or nurses) who takes or authorizes actions that leads to a patient being injured will be subject to criminal charges. Explain why this is a bad idea, which is unlikely to improve patient safety, and why it is likely to adversely affect the resilience of the organization?",
      "model": "1) Vì sao là ý tưởng không tốt\n• Đây là cách tiếp cận cá nhân: coi lỗi là do bất cẩn và dùng hình phạt.\n• Cách tiếp cận hệ thống cho rằng con người luôn có thể mắc lỗi; lỗi thường do áp lực, thiết kế hệ thống, quy trình hoặc thiếu nhân lực.\n\n2) Vì sao khó cải thiện an toàn\n• Hình phạt không loại bỏ nguyên nhân gốc, người khác vẫn mắc lại lỗi đó.\n• Nhân viên sợ nên giấu sự cố và các lần suýt xảy ra, tổ chức mất cơ hội học hỏi.\n• Có thể dẫn đến né tránh ca khó hoặc chỉ định xét nghiệm thừa để tự bảo vệ.\n\n3) Vì sao giảm khả năng phục hồi\n• Nhận biết sự cố chậm hơn vì không ai báo.\n• Nhân viên không dám linh hoạt xử lý tình huống bất thường.\n• Người giỏi nghỉ việc, tổ chức mất kinh nghiệm.\n\n4) Nên làm gì\n• Khuyến khích báo cáo không đổ lỗi, phân tích nguyên nhân hệ thống.\n• Thêm nhiều lớp bảo vệ khác nhau (mô hình phô mai Thụy Sĩ): kiểm tra chéo, cảnh báo của phần mềm, đào tạo.\n• Hành vi cố ý gây hại vẫn xử lý theo luật."
    },
    {
      "n": 7,
      "lo": "L.O.3",
      "vi": "Nêu 5 system fault, 5 system error và 5 system failure của một hệ thống tương tự Lazada (như bài tập trên lớp).",
      "en": "Identify 5 system faults, 5 system errors, 5 system failures of a system that is very similar to Lazada (as in the exercise session)?",
      "model": "Trình bày theo chuỗi để fault, error và failure khớp nhau:\n\n1. Fault: mã trừ tồn kho không khóa khi nhiều người mua cùng lúc. → Error: tồn kho thành −3. → Failure: khách đặt được món đã hết hàng.\n2. Fault: công thức cộng dồn hai mã giảm giá bị sai. → Error: biến tổng tiền mang giá trị âm. → Failure: khách bị tính sai tiền.\n3. Fault: thiếu kiểm tra trùng khi cổng thanh toán gọi lại hai lần. → Error: một đơn có hai bản ghi thanh toán. → Failure: khách bị trừ tiền hai lần.\n4. Fault: quên giải phóng kết nối CSDL. → Error: số kết nối đang dùng đạt mức tối đa. → Failure: trang web báo lỗi, không mở được.\n5. Fault: câu truy vấn thiếu điều kiện mã người dùng. → Error: phiên làm việc giữ dữ liệu của người khác. → Failure: khách thấy đơn hàng của người khác.\n\nMẹo: fault viết về mã hoặc cấu hình (\"thiếu\", \"sai công thức\"); error viết về giá trị hoặc trạng thái khi chạy; failure viết về điều khách hàng thấy."
    },
    {
      "n": 8,
      "lo": "L.O.3",
      "vi": "Nêu 3 tài sản cần bảo vệ, 5 mối đe dọa và 5 yêu cầu bảo mật cho một hệ thống tương tự Lazada.",
      "en": "Identify 3 assets that we need to protect, 5 threats, and 5 security requirements for a system that is very similar to Lazada?",
      "model": "1) Ba tài sản\n• CSDL khách hàng (tài khoản, địa chỉ, lịch sử mua).\n• Dữ liệu đơn hàng và thanh toán.\n• Dịch vụ bán hàng trực tuyến (máy chủ, mã nguồn).\n\n2) Năm mối đe dọa và năm yêu cầu bảo mật tương ứng\n1. Đánh cắp tài khoản bằng dò mật khẩu. → Hệ thống phải khóa tạm sau 5 lần đăng nhập sai và hỗ trợ xác thực hai bước.\n2. SQL injection để lấy dữ liệu khách hàng. → Hệ thống phải kiểm tra mọi đầu vào và chỉ dùng truy vấn có tham số.\n3. Nghe lén dữ liệu thanh toán trên đường truyền. → Mọi dữ liệu phải được mã hóa khi truyền; không lưu mã bảo mật của thẻ.\n4. Tấn công từ chối dịch vụ trong ngày khuyến mãi. → Hệ thống phải giới hạn tần suất yêu cầu, lọc và phân tải lưu lượng.\n5. Nhân viên nội bộ sửa giá hoặc xem dữ liệu trái phép. → Chỉ cấp quyền tối thiểu theo vai trò và ghi nhật ký mọi thay đổi.\n\nMẹo: tài sản là thứ có giá trị; mối đe dọa là điều có thể gây hại; yêu cầu là điều hệ thống phải làm để giảm rủi ro."
    },
    {
      "n": 9,
      "lo": "L.O.4",
      "vi": "Một công ty có hệ thống phần mềm được thiết kế như hình. Hãy thiết kế lại kiến trúc có xét đến khả năng phục hồi (resilience).",
      "en": "Consider a software system for a company that is currently designed as follows (figure). Let redesign the architecture to take the resilience into consideration.",
      "img": "./data/final-251-q9.png",
      "model": "1) Điểm yếu của thiết kế hiện tại\n• Mỗi máy chủ (Service, Authentication, Mail) và mỗi CSDL chỉ có một bản, là các điểm lỗi đơn (SPOF).\n• Máy chủ tiếp xúc thẳng với Internet, dễ bị tấn công từ chối dịch vụ.\n• User Database hỏng thì cả đăng nhập và mail đều ngừng.\n• Hình không có sao lưu, giám sát hay kiểm tra toàn vẹn.\n\n2) Thiết kế mới\nNgười dùng → Internet → Tường lửa/WAF, chống DoS → Bộ cân bằng tải (2 bản)\n→ Service Server (≥ 2) | Authentication Server (≥ 2) | Mail Server (≥ 2, có hàng đợi thư)\n→ Service DB: chính + bản sao | User DB: chính + bản sao\n→ Máy chủ sao lưu ở nơi khác + nhật ký giao dịch\nKèm theo: giám sát, cảnh báo và kiểm tra toàn vẹn chạy nền.\n\n3) Giải thích theo 4R\n• Nhận biết (recognition): giám sát, kiểm tra toàn vẹn dữ liệu, cảnh báo đăng nhập bất thường.\n• Kháng cự (resistance): tường lửa, tách mạng, máy chủ và CSDL dự phòng, mã hóa.\n• Phục hồi (recovery): tự chuyển sang bản sao, khôi phục từ bản sao lưu và nhật ký giao dịch; ưu tiên dịch vụ quan trọng trước.\n• Khôi phục hoàn toàn (reinstatement): đưa mọi dịch vụ trở lại, diễn tập định kỳ.\n\n4) Dịch vụ quan trọng khi có sự cố\n• Mail hỏng thì thư được giữ trong hàng đợi, dịch vụ chính vẫn chạy.\n• CSDL chính hỏng thì cho đọc từ bản sao trong khi chuyển đổi.\n\nMẹo: vẽ lại hình, đánh dấu phần thêm vào và ghi mỗi phần giải quyết điểm yếu nào."
    }
  ],
  "examChapter": 14
};
