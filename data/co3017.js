// Auto-generated quiz data for CO3017 - Kiến trúc phần mềm
window.QUIZ_SUBJECTS = window.QUIZ_SUBJECTS || {};
window.QUIZ_SUBJECTS["CO3017"] = {
  "code": "CO3017",
  "shortName": "KTPM",
  "title": "Kiến trúc phần mềm",
  "titles": {
    "0": "Tất cả chương",
    "1": "Nhập môn",
    "2": "Nguyên lý SOLID",
    "3": "Tư duy kiến trúc",
    "4": "Đặc tính kiến trúc",
    "5": "Phong cách kiến trúc",
    "7": "Quyết định kiến trúc"
  },
  "bank": [
    {
      "section": "1.1 Overview of Design",
      "q": "Khi nhu cầu khách hàng tiếp tục thay đổi, dấu hiệu nào cho thấy thiết kế duy trì chất lượng tốt?",
      "options": [
        "Công sức đáp ứng nhu cầu duy trì ở mức thấp suốt vòng đời.",
        "Công sức xây dựng ban đầu thấp dù chi phí bảo trì tăng dần.",
        "Chi phí đáp ứng thay đổi giảm ở riêng giai đoạn nghiệm thu.",
        "Số thành phần giữ nguyên qua mọi lần thay đổi yêu cầu."
      ],
      "key": [
        0
      ],
      "source": "Chapter1_SA_2025.pdf · Chương 1. Introduction · Mục 1.1 Overview of Design · trang PDF 11",
      "why": "Thước đo là công sức cần để đáp ứng nhu cầu khách hàng theo thời gian. Một lần triển khai ít tốn công chưa đủ để kết luận."
    },
    {
      "section": "1.1 Overview of Design",
      "q": "Theo quan điểm của Fowler được trích dẫn, điều gì làm cho hiểu biết về thiết kế trở thành kiến trúc của dự án?",
      "options": [
        "Mỗi lập trình viên hiểu sâu phần mã do riêng mình viết.",
        "Các lập trình viên có chuyên môn cùng chia sẻ hiểu biết đó.",
        "Người phụ trách vận hành chọn một cách triển khai chung.",
        "Kiến trúc sư nắm toàn bộ thiết kế trước khi giao việc."
      ],
      "key": [
        1
      ],
      "source": "Chapter1_SA_2025.pdf · Chương 1. Introduction · Mục 1.1 Overview of Design · trang PDF 12",
      "why": "Điểm nhấn của định nghĩa là sự hiểu biết chung của những người phát triển có chuyên môn."
    },
    {
      "section": "1.2 Defining Software Architecture",
      "q": "Những cặp nào nêu đúng hai trong bốn chiều mô tả kiến trúc?",
      "options": [
        "Quyết định kiến trúc và nguyên tắc thiết kế.",
        "Cấu trúc hệ thống và quy trình phát triển.",
        "Nguyên tắc thiết kế và kế hoạch nhân sự.",
        "Cấu trúc hệ thống và đặc tính kiến trúc."
      ],
      "key": [
        0,
        3
      ],
      "source": "Chapter1_SA_2025.pdf · Chương 1. Introduction · Mục 1.2 Defining Software Architecture · trang PDF 13–17",
      "why": "Bốn chiều trả lời hệ thống tổ chức thế nào, cần đạt đặc tính gì, chịu quy tắc nào và có hướng dẫn thiết kế nào."
    },
    {
      "section": "1.2 Defining Software Architecture",
      "q": "Quy định chỉ một tầng được truy cập cơ sở dữ liệu không thể áp dụng cho một trường hợp cụ thể. Cách xử lý nào phù hợp?",
      "options": [
        "Xem quy định là gợi ý rồi tự chọn cách khác.",
        "Chuyển quy định thành tiêu chí đo hiệu năng.",
        "Đề nghị xét ngoại lệ cho quyết định hiện hành.",
        "Đổi phong cách kiến trúc cho toàn bộ hệ thống."
      ],
      "key": [
        2
      ],
      "source": "Chapter1_SA_2025.pdf · Chương 1. Introduction · Mục 1.2 Defining Software Architecture · trang PDF 16–18",
      "why": "Một quyết định đặt ra ràng buộc. Cơ chế variance cho phép xét ngoại lệ khi có lý do cụ thể, trong khi nguyên tắc thiết kế vốn mang tính hướng dẫn."
    },
    {
      "section": "1.3 Expectations of an Architect",
      "q": "Những việc nào thuộc kỳ vọng đối với kiến trúc sư?",
      "options": [
        "Theo dõi việc tuân thủ các quyết định đã thống nhất.",
        "Phân tích định kỳ kiến trúc và đề xuất cải tiến.",
        "Giao toàn bộ việc hiểu miền nghiệp vụ cho nhóm phát triển.",
        "Quy định tên framework cụ thể thay cho định hướng kỹ thuật trong mọi dự án."
      ],
      "key": [
        0,
        1
      ],
      "source": "Chapter1_SA_2025.pdf · Chương 1. Introduction · Mục 1.3 Expectations of an Architect · trang PDF 19",
      "why": "Bài giảng yêu cầu kiến trúc sư hiểu nghiệp vụ, theo dõi công nghệ, định hướng và kiểm tra sự tuân thủ. Ví dụ frontend cho phép nhóm chọn framework phù hợp."
    },
    {
      "section": "1.3 Expectations of an Architect",
      "q": "Nhóm cho rằng một lựa chọn chỉ có lợi ích. Theo hai định luật kiến trúc, cần hỏi gì trước tiên?",
      "options": [
        "Đã chốt cách cài đặt đủ chi tiết để bỏ qua các phương án khác chưa?",
        "Có thể áp dụng cùng cách cài đặt cho bao nhiêu nhóm?",
        "Đã chọn công nghệ mới nhất để loại bỏ các đánh đổi chưa?",
        "Đánh đổi nào chưa được nhận diện và vì sao vẫn chọn phương án này?"
      ],
      "key": [
        3
      ],
      "source": "Chapter1_SA_2025.pdf · Chương 1. Introduction · Mục 1.3 Expectations of an Architect · trang PDF 20",
      "why": "Định luật thứ nhất yêu cầu tìm đánh đổi. Định luật thứ hai đặt lý do của lựa chọn lên trước cách thực hiện."
    },
    {
      "section": "1.4 Separation of Concerns",
      "q": "Khi tách quy tắc nghiệp vụ khỏi giao diện người dùng và hệ thống ngoài, có thể kỳ vọng kết quả nào?",
      "options": [
        "Có thể kiểm thử các quy tắc nghiệp vụ độc lập hơn.",
        "Mỗi quy tắc nghiệp vụ phải triển khai thành dịch vụ riêng.",
        "Mỗi giao diện phải sở hữu một bản sao quy tắc nghiệp vụ.",
        "Nghiệp vụ có thể độc lập với giao diện và cơ sở dữ liệu."
      ],
      "key": [
        0,
        3
      ],
      "source": "Chapter1_SA_2025.pdf · Chương 1. Introduction · Mục 1.4 Separation of Concerns · trang PDF 21–22",
      "why": "Tách mối quan tâm bằng các tầng nhằm đạt tính độc lập và khả năng kiểm thử. Số đơn vị triển khai và việc sao chép quy tắc không phải hệ quả của cách tách này."
    },
    {
      "section": "1.5 The Intersection of Software Architecture with DevOps, Processes, and Data",
      "q": "Nhận xét nào phù hợp về quan hệ giữa kiến trúc, DevOps và quy trình phát triển?",
      "options": [
        "Quy trình có thể ảnh hưởng đến công việc kiến trúc dù ít quyết định cấu trúc.",
        "Các quyết định vận hành luôn nằm ngoài phạm vi thiết kế kiến trúc.",
        "Chọn quy trình Agile đồng nghĩa với chọn kiến trúc microservices.",
        "Một số kiến trúc đưa các mối quan tâm vận hành vào thiết kế."
      ],
      "key": [
        0,
        3
      ],
      "source": "Chapter1_SA_2025.pdf · Chương 1. Introduction · Mục 1.5 The Intersection of Software Architecture with DevOps, Processes, and Data · trang PDF 24–25",
      "why": "Bài giảng dùng DevOps để minh họa sự giao thoa với vận hành và phân biệt cách xây dựng phần mềm với cấu trúc của nó."
    },
    {
      "section": "1.5 The Intersection of Software Architecture with DevOps, Processes, and Data",
      "q": "Khi xây dựng kiến trúc dữ liệu cho nhiều ứng dụng, kiến trúc sư và quản trị cơ sở dữ liệu cùng phân tích điều gì?",
      "options": [
        "Số framework cần chuẩn hóa trong mỗi chu kỳ phát triển.",
        "Ảnh hưởng của quan hệ dữ liệu và việc tái sử dụng giữa các ứng dụng.",
        "Số tầng giao diện cần có trong từng ứng dụng khách.",
        "Thứ tự phê duyệt các nguyên tắc giao tiếp của nhóm."
      ],
      "key": [
        1
      ],
      "source": "Chapter1_SA_2025.pdf · Chương 1. Introduction · Mục 1.5 The Intersection of Software Architecture with DevOps, Processes, and Data · trang PDF 26",
      "why": "Ở phạm vi danh mục ứng dụng, quan hệ dữ liệu và khả năng dùng lại ảnh hưởng đến thiết kế kho dữ liệu bên ngoài."
    },
    {
      "section": "1.5 The Intersection of Software Architecture with DevOps, Processes, and Data",
      "q": "Trong hình tổng hợp cuối chương, cặp nào ghép đúng phong cách với các thành phần được vẽ?",
      "options": [
        "MVC — view, controller và model.",
        "Primary-replica — các peer ngang hàng liên lạc trực tiếp với nhau.",
        "Peer-to-peer — một primary phân phối các cập nhật cho replica.",
        "Pipe-Filter — các filter nối tiếp từ input đến output."
      ],
      "key": [
        0,
        3
      ],
      "source": "Chapter1_SA_2025.pdf · Chương 1. Introduction · hình tổng hợp các phong cách sau mục 1.5 · trang PDF 27",
      "why": "Hai sơ đồ dữ liệu primary-replica và peer-to-peer có quan hệ giữa các nút khác nhau. Hình MVC nhấn mạnh các vai trò, còn Pipe-Filter thể hiện luồng qua các bộ lọc."
    },
    {
      "section": "1.1 Bài tập nâng cao · Kiến trúc và Thiết kế",
      "q": "Trong dự án tái cấu trúc hệ thống lõi thanh toán ngân hàng số, nhóm kỹ thuật đang cân nhắc bốn thay đổi sau. Thay đổi nào mang tính **quyết định kiến trúc (Architecture Decision)** rõ rệt nhất thay vì chỉ là quyết định thiết kế (Design Decision)?",
      "options": [
        "Áp dụng Strategy Pattern để tách thuật toán tính phí giao dịch theo hạng thẻ thành các lớp riêng.",
        "Chuyển giao tiếp giữa dịch vụ Thanh toán và dịch vụ Sổ cái từ REST đồng bộ sang hàng đợi bất đồng bộ (Kafka) với cơ chế Outbox nhằm đảm bảo tính sẵn sàng cao và cô lập lỗi.",
        "Đổi tên các lớp DTO và chuẩn hóa quy ước đặt tên package trong module thanh toán theo chuẩn nội bộ.",
        "Tối ưu hàm tính tổng giao dịch trong ngày bằng cách thay vòng lặp lồng nhau bằng HashMap."
      ],
      "key": [
        1
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 1",
      "why": "Quyết định chuyển từ REST đồng bộ sang bất đồng bộ qua Kafka + Outbox có chi phí thay đổi rất cao, ảnh hưởng trực tiếp đến cấu trúc hệ thống và các đặc tính kiến trúc (Availability, Fault Tolerance, Eventual Consistency). Các lựa chọn còn lại mang phạm vi cục bộ, dễ đảo ngược nên thuộc quyết định thiết kế (Design) hoặc cài đặt.",
      "level": "advanced"
    },
    {
      "section": "1.2 Bài tập nâng cao · Định luật thứ nhất của Kiến trúc",
      "q": "Một sàn thương mại điện tử cần chia sẻ dữ liệu sản phẩm giữa dịch vụ Catalog và dịch vụ Order. Kiến trúc sư trưởng từ chối tuyên bố 'Event-Driven Replication luôn là best practice tốt hơn Shared Database hay gọi REST đồng bộ'. Lập luận nào sau đây phản ánh đúng nhất **Định luật thứ nhất của Kiến trúc phần mềm**?",
      "options": [
        "Mọi lựa chọn kiến trúc đều là một sự đánh đổi (trade-off): Event-Driven tăng tính sẵn sàng và tách rời nhưng đánh đổi bằng tính nhất quán tức thời (eventual consistency), độ phức tạp vận hành và chi phí đồng bộ dữ liệu.",
        "Vì kiến trúc phần mềm luôn thay đổi theo công nghệ mới nên không cần phân tích ưu nhược điểm của từng phương án.",
        "Shared Database luôn có hiệu năng cao hơn mọi mô hình phân tán nên cần ưu tiên trong mọi hệ thống lớn.",
        "REST đồng bộ vi phạm nguyên tắc đóng gói nên bị cấm sử dụng trong các hệ thống hiện đại."
      ],
      "key": [
        0
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 1",
      "why": "Định luật thứ nhất của Mark Richards & Neal Ford nêu rõ: 'Everything in software architecture is a trade-off'. Không tồn tại 'best practice' tuyệt đối; kiến trúc sư phải đánh giá sự đánh đổi giữa các đặc tính (Consistency vs Availability, Simplicity vs Decoupling) dựa trên bối cảnh nghiệp vụ thực tế.",
      "level": "advanced"
    },
    {
      "section": "1.3 Bài tập nâng cao · Định luật thứ hai của Kiến trúc",
      "q": "Khi tiếp nhận một hệ thống Fintech đang vận hành trên production, kỹ sư mới phát hiện dịch vụ Rủi ro (Risk) và dịch vụ Thanh toán (Payment) dùng chung một bảng dữ liệu thay vì tách CSDL độc lập. Theo **Định luật thứ hai của Kiến trúc phần mềm ('Why is more important than how')**, hành động chuyên nghiệp nhất kỹ sư này cần làm trước tiên là gì?",
      "options": [
        "Lập tức viết script tách bảng dữ liệu sang hai CSDL riêng ngay trong sprint tới để tuân thủ sách giáo khoa Microservices.",
        "Truy cứu ADR, lịch sử dự án và trao đổi với kiến trúc sư/nhóm liên quan để hiểu lý do (Why) quyết định đó được đưa ra (ví dụ: ràng buộc ACID, thời hạn pháp lý, độ trễ) và kiểm tra xem các giả định đó hiện còn đúng hay không.",
        "Sao chép mô hình dùng chung bảng này cho tất cả các service mới để đảm bảo tính đồng nhất.",
        "Đề xuất viết lại toàn bộ hệ thống từ đầu bằng ngôn ngữ lập trình khác."
      ],
      "key": [
        1
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 1",
      "why": "Định luật thứ hai nhấn mạnh: biết 'tại sao' (Why) quan trọng hơn biết 'như thế nào' (How). Nhìn vào mã nguồn có thể thấy cấu trúc hiện tại (How), nhưng nếu không hiểu ngữ cảnh và các đánh đổi ban đầu (Why), việc tái cấu trúc vội vàng có thể phá vỡ yêu cầu nghiệp vụ hoặc đặc tính kiến trúc quan trọng.",
      "level": "advanced"
    },
    {
      "section": "1.4 Bài tập nâng cao · Giao thoa Kiến trúc, DevOps và Quy trình",
      "q": "Một ngân hàng muốn tăng tần suất phát hành từ 1 lần/quý lên nhiều lần/ngày bằng CI/CD, nhưng hệ thống vẫn là một Monolith có kết nối chặt chẽ, mọi thay đổi schema phải chờ nhóm DBA tập trung duyệt thủ công, và các đội phát triển vẫn chia theo tầng kỹ thuật (UI, Backend, DBA). Những nhận định nào sau đây là ĐÚNG về nguyên nhân cản trở mục tiêu trên? (Chọn tất cả đáp án đúng)",
      "options": [
        "Cấu trúc tổ chức chia theo tầng kỹ thuật tạo ra sự lệ thuộc chéo theo Định luật Conway, làm chậm chu kỳ phát hành độc lập.",
        "Kiến trúc nguyên khối chặt chẽ và quy trình duyệt schema tập trung làm mất khả năng triển khai độc lập (deployability), dù công cụ CI/CD có hiện đại đến đâu.",
        "Chỉ cần nâng cấp máy chủ Jenkins và tăng số lượng kỹ sư DevOps là có thể phát hành nhiều lần/ngày mà không cần điều chỉnh kiến trúc hay quy trình dữ liệu.",
        "Áp dụng Reverse Conway Maneuver (tổ chức lại đội liên chức năng theo miền nghiệp vụ) kết hợp tách ranh giới mô-đun và tự động hóa kiểm thử/migration dữ liệu là hướng giải quyết đồng bộ."
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 1",
      "why": "Kiến trúc phần mềm giao thoa chặt chẽ với DevOps, Kỹ thuật dữ liệu và Quy trình phát triển. Theo Conway's Law, tổ chức chia theo tầng kỹ thuật và nút thắt DBA tập trung sẽ cản trở CI/CD. Để đạt deployability cao cần kết hợp tái cấu trúc kiến trúc (giảm coupling), tự động hóa dữ liệu và tổ chức lại đội ngũ (Reverse Conway Maneuver).",
      "level": "advanced"
    },
    {
      "section": "1.5 Bài tập nâng cao · Vai trò và Kỳ vọng của Kiến trúc sư",
      "q": "Trong giai đoạn cao điểm cuối năm, Giám đốc Kinh doanh yêu cầu ra mắt gấp tính năng khuyến mãi mới trong 1 tuần bằng cách bỏ qua hàng đợi kiểm soát tải, trong khi nhóm Vận hành cảnh báo hệ thống sẽ quá tải và sập CSDL. Theo 8 kỳ vọng cốt lõi của một Software Architect, cách xử lý nào thể hiện đúng vai trò của kiến trúc sư?",
      "options": [
        "Đứng hoàn toàn về phía nhóm Vận hành và từ chối mọi yêu cầu từ phía Kinh doanh mà không đề xuất phương án thay thế.",
        "Đồng ý bỏ qua mọi kiểm soát kỹ thuật để chiều lòng Kinh doanh vì doanh thu luôn là ưu tiên duy nhất.",
        "Định lượng rủi ro kỹ thuật sang tác động kinh doanh (downtime, mất doanh thu), chủ động đàm phán (navigate politics) và đề xuất phương án đánh đổi khả thi (ví dụ: giới hạn lưu lượng bằng rate limiting/feature flag hoặc triển khai theo từng phân khúc khách hàng).",
        "Giao toàn bộ cuộc tranh luận lại cho lập trình viên junior tự xử lý vì kiến trúc sư chỉ làm việc trên sơ đồ thiết kế."
      ],
      "key": [
        2
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 1",
      "why": "Software Architect cần đáp ứng đồng thời các kỳ vọng: hiểu biết miền nghiệp vụ, phân tích đánh đổi, điều hướng chính trị tổ chức (navigate politics) và giữ vững năng lực kỹ thuật để đưa ra phương án dung hòa tối ưu thay vì cực đoan hoặc né tránh.",
      "level": "advanced"
    },
    {
      "section": "2.1 Single Responsibility Principle",
      "q": "Hai phòng ban có quyền yêu cầu thay đổi độc lập đối với cùng một module. Câu hỏi nào kiểm tra trực tiếp việc tuân thủ SRP?",
      "options": [
        "Module chịu trách nhiệm trước bao nhiêu tác nhân có lý do thay đổi khác nhau?",
        "Module có bao nhiêu lớp cụ thể cùng cài đặt một interface?",
        "Module cần bao nhiêu tiến trình để thực thi các chức năng?",
        "Module có bao nhiêu phương thức công khai được gọi mỗi ngày?"
      ],
      "key": [
        0
      ],
      "source": "Chapter2_SA_2025.pdf · Chương 2. SOLID Principles · Mục 2.1 Single Responsibility Principle · trang PDF 3–4",
      "why": "SRP xác định trách nhiệm theo tác nhân và lý do thay đổi. Đếm phương thức hoặc tiến trình không đo được điều đó."
    },
    {
      "section": "2.1 Single Responsibility Principle",
      "q": "Trong sơ đồ Employee, vì sao việc calculatePay và reportHours cùng dùng regularHours có thể tạo vấn đề?",
      "options": [
        "Số phương thức của Employee vượt một ngưỡng cố định do SRP quy định.",
        "Trả về cùng loại dữ liệu khiến hai phương thức bắt buộc phải kế thừa nhau.",
        "Sửa cách tính giờ theo yêu cầu của một tác nhân có thể làm đổi kết quả cho tác nhân khác.",
        "Dùng cùng hàm khiến cả hai phương thức luôn chịu trách nhiệm trước một tác nhân."
      ],
      "key": [
        2
      ],
      "source": "Chapter2_SA_2025.pdf · Chương 2. SOLID Principles · Mục 2.1 Single Responsibility Principle · trang PDF 4–6",
      "why": "Sơ đồ đặt các trách nhiệm phục vụ CFO, COO và CTO vào cùng lớp. Dùng chung cách tính giờ nối các lý do thay đổi vốn khác nhau."
    },
    {
      "section": "2.1 Single Responsibility Principle",
      "q": "Sau khi tách trách nhiệm thành ba lớp, mã phía gọi phải tạo và theo dõi cả ba. Giải pháp nào được nêu?",
      "options": [
        "Buộc ba lớp triển khai cùng một interface gồm mọi thao tác.",
        "Chuyển ba trách nhiệm trở về một lớp để tiện khởi tạo.",
        "Đưa cả ba lớp vào chuỗi kế thừa để dùng chung dữ liệu.",
        "Cung cấp một Facade để phía gọi làm việc qua một đầu mối."
      ],
      "key": [
        3
      ],
      "source": "Chapter2_SA_2025.pdf · Chương 2. SOLID Principles · Mục 2.1 Single Responsibility Principle · trang PDF 6–9",
      "why": "Facade giảm gánh nặng sử dụng các lớp đã tách mà vẫn giữ ranh giới trách nhiệm."
    },
    {
      "section": "2.1 Single Responsibility Principle",
      "q": "SRP biểu hiện như thế nào ở các cấp cao hơn?",
      "options": [
        "Ở cấp kiến trúc, các trục thay đổi giúp xác lập ranh giới.",
        "Ở cấp component, nguyên tắc tương ứng là Common Closure Principle.",
        "Ở cấp kiến trúc, mỗi phương thức trở thành một đơn vị triển khai.",
        "Ở cấp component, nguyên tắc tương ứng là thay thế lớp con."
      ],
      "key": [
        0,
        1
      ],
      "source": "Chapter2_SA_2025.pdf · Chương 2. SOLID Principles · Mục 2.1 Single Responsibility Principle · trang PDF 9",
      "why": "Bài giảng liên hệ lý do thay đổi với việc nhóm component và xác định ranh giới kiến trúc."
    },
    {
      "section": "2.2 Open-Closed Principle",
      "q": "Báo cáo tài chính đang hiển thị trên web. Khi bổ sung bản in đen trắng, thiết kế nào phù hợp nhất với OCP?",
      "options": [
        "Tách quy tắc trình bày để bổ sung bản in mà vẫn dùng phép tổng hợp hiện có.",
        "Sao chép cả phép tổng hợp vào từng phiên bản hiển thị và bản in.",
        "Đưa điều kiện chọn máy in vào từng bước tính số liệu tài chính.",
        "Sửa quy tắc tổng hợp mỗi khi thêm một định dạng xuất báo cáo."
      ],
      "key": [
        0
      ],
      "source": "Chapter2_SA_2025.pdf · Chương 2. SOLID Principles · Mục 2.2 Open-Closed Principle · trang PDF 14–20",
      "why": "Dữ liệu nghiệp vụ và cách trình bày thay đổi vì những lý do khác nhau. Tách chúng giúp mở rộng định dạng với ít thay đổi ở phần đang hoạt động."
    },
    {
      "section": "2.2 Open-Closed Principle",
      "q": "Nếu cần bảo vệ thành phần A trước thay đổi của B, quan hệ phụ thuộc nào phù hợp với ví dụ OCP?",
      "options": [
        "A phụ thuộc vào B.",
        "B phụ thuộc vào A.",
        "A và B phụ thuộc lẫn nhau.",
        "A và B phải có cùng các phụ thuộc đi ra."
      ],
      "key": [
        1
      ],
      "source": "Chapter2_SA_2025.pdf · Chương 2. SOLID Principles · Mục 2.2 Open-Closed Principle · trang PDF 18–19",
      "why": "Hướng phụ thuộc về phía cần được bảo vệ giúp tránh kéo thay đổi của B vào A."
    },
    {
      "section": "2.3 Liskov Substitution Principle",
      "q": "Điều kiện nào quyết định một lớp con có thể dùng thay lớp cha theo LSP?",
      "options": [
        "Hai lớp có cùng số thuộc tính và cùng kiểu dữ liệu của các thuộc tính.",
        "Lớp con có thể biểu diễn cùng một đối tượng ngoài đời với lớp cha.",
        "Lớp con giữ tên các phương thức dù thay đổi ý nghĩa của thao tác.",
        "Chương trình dùng lớp cha vẫn cho hành vi đúng khi nhận đối tượng lớp con."
      ],
      "key": [
        3
      ],
      "source": "Chapter2_SA_2025.pdf · Chương 2. SOLID Principles · Mục 2.3 Liskov Substitution Principle · trang PDF 24–25",
      "why": "LSP xét tính đúng đắn quan sát được ở phía sử dụng. Quan hệ khái niệm như hình vuông và hình chữ nhật chưa đủ chứng minh khả năng thay thế."
    },
    {
      "section": "2.3 Liskov Substitution Principle",
      "q": "Trong ví dụ Rectangle và Square, mã gọi lần lượt đặt chiều rộng bằng 5 và chiều cao bằng 10. Vì sao Square làm lộ lỗi thay thế?",
      "options": [
        "Phép tính diện tích của Square chuyển từ phép nhân sang phép cộng.",
        "Square không có phương thức tính diện tích mà Rectangle cung cấp.",
        "Lệnh đặt chiều cao cũng đổi chiều rộng, khiến diện tích thành 100 thay vì 50.",
        "Rectangle bắt buộc hai chiều bằng nhau, còn Square cho hai chiều độc lập."
      ],
      "key": [
        2
      ],
      "source": "Chapter2_SA_2025.pdf · Chương 2. SOLID Principles · Mục 2.3 Liskov Substitution Principle · trang PDF 24–25",
      "why": "Square cập nhật cả hai chiều trong mỗi setter. Phía gọi dựa trên hành vi thay đổi độc lập của Rectangle nên nhận kết quả khác."
    },
    {
      "section": "2.4 Interface Segregation Principle",
      "q": "Trong sơ đồ User1, User2, User3 và OPS, việc tách U1Ops, U2Ops, U3Ops đem lại điều gì?",
      "options": [
        "Mỗi phía dùng phải phụ thuộc cả ba giao diện để tìm đúng thao tác.",
        "Mỗi thao tác phải chạy ở một tiến trình độc lập với các thao tác kia.",
        "OPS chỉ có thể hiện thực một trong ba thao tác tại một thời điểm.",
        "Mỗi phía dùng chỉ cần phụ thuộc giao diện chứa thao tác nó cần."
      ],
      "key": [
        3
      ],
      "source": "Chapter2_SA_2025.pdf · Chương 2. SOLID Principles · Mục 2.4 Interface Segregation Principle · trang PDF 27",
      "why": "Sơ đồ giữ một OPS hiện thực nhiều thao tác và chia giao diện theo nhu cầu của từng user. Sự phân tách diễn ra ở quan hệ phụ thuộc."
    },
    {
      "section": "2.4 Interface Segregation Principle",
      "q": "Một lớp chỉ cần một thao tác nhưng phải phụ thuộc khai báo của nhiều thao tác không liên quan. Các nhận xét nào phù hợp?",
      "options": [
        "Chỉ cần giữ nguyên mã máy khách thì mọi thay đổi interface đều vô hại.",
        "Trong ngôn ngữ định kiểu tĩnh, khai báo được dùng có thể tạo phụ thuộc biên dịch.",
        "Nên thêm mọi thao tác còn thiếu vào cùng interface để giảm phụ thuộc.",
        "Có thể tách interface thành các nhóm thao tác chuyên biệt."
      ],
      "key": [
        1,
        3
      ],
      "source": "Chapter2_SA_2025.pdf · Chương 2. SOLID Principles · Mục 2.4 Interface Segregation Principle · trang PDF 31–33",
      "why": "ISP thu hẹp giao diện theo nhu cầu phía dùng. Các khai báo được import có thể kéo theo việc biên dịch và triển khai lại."
    },
    {
      "section": "2.5 Dependency Inversion Principle",
      "q": "Quan hệ nào thể hiện đúng DIP giữa chính sách cấp cao và chi tiết cấp thấp?",
      "options": [
        "Trừu tượng phụ thuộc vào chi tiết, còn chính sách gọi trực tiếp chi tiết.",
        "Cả hai phụ thuộc vào trừu tượng, còn chi tiết triển khai phụ thuộc vào trừu tượng đó.",
        "Chính sách kế thừa chi tiết để tránh phải khai báo trừu tượng.",
        "Chính sách phụ thuộc vào chi tiết, còn chi tiết chọn trừu tượng phù hợp."
      ],
      "key": [
        1
      ],
      "source": "Chapter2_SA_2025.pdf · Chương 2. SOLID Principles · Mục 2.5 Dependency Inversion Principle · trang PDF 34",
      "why": "DIP định hướng phụ thuộc mã nguồn về phía trừu tượng, nhờ vậy chính sách cấp cao ít bị ràng buộc vào một triển khai."
    },
    {
      "section": "2.5 Dependency Inversion Principle",
      "q": "Vì sao phần tạo đối tượng cụ thể dễ thay đổi thường được tách qua factory?",
      "options": [
        "Lệnh tạo đối tượng thường phải biết định nghĩa cụ thể của lớp.",
        "Lệnh tạo đối tượng làm thay đổi hợp đồng của mọi lớp con.",
        "Factory chuyển phụ thuộc biên dịch thành quan hệ kế thừa.",
        "Factory làm cho tất cả các lớp cụ thể có cùng trách nhiệm."
      ],
      "key": [
        0
      ],
      "source": "Chapter2_SA_2025.pdf · Chương 2. SOLID Principles · Mục 2.5 Dependency Inversion Principle · trang PDF 37",
      "why": "Factory cô lập vị trí phải biết lớp cụ thể, giúp mã nghiệp vụ tiếp tục làm việc với trừu tượng."
    },
    {
      "section": "2.1 Bài tập nâng cao · Tái cấu trúc vi phạm SRP",
      "q": "Trong hệ thống thương mại điện tử, lớp `OrderProcessor` hiện đảm nhiệm đồng thời: (1) tính thuế VAT và chiết khấu theo chính sách của phòng Kế toán; (2) lưu bản ghi đơn hàng vào PostgreSQL theo yêu cầu đội Hạ tầng dữ liệu; (3) tạo file PDF hóa đơn và gửi email theo mẫu của phòng CSKH. Khi phòng CSKH đổi mẫu email, việc sửa `OrderProcessor` vô tình gây lỗi tính thuế. Giải pháp tái cấu trúc nào tuân thủ đúng **Nguyên lý Trách nhiệm Đơn lẻ (SRP)** nhất?",
      "options": [
        "Giữ nguyên lớp `OrderProcessor` nhưng chia thành 3 hàm `private` dài 50 dòng thay vì 1 hàm 150 dòng.",
        "Tách thành các thành phần độc lập theo từng tác nhân thay đổi (actor): `PricingTaxCalculator` (Kế toán), `OrderRepository` (Hạ tầng dữ liệu), `InvoiceNotificationService` (CSKH), và dùng một lớp điều phối mỏng `OrderFacade`.",
        "Tạo một lớp cha `BaseProcessor` chứa cả 3 nhóm hàm và cho `OrderProcessor` kế thừa lại.",
        "Chuyển toàn bộ các phương thức trong `OrderProcessor` thành hàm `static` để dễ gọi từ mọi nơi."
      ],
      "key": [
        1
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 2",
      "why": "SRP phát biểu: 'Một module chỉ nên có một và chỉ một tác nhân (actor / reason to change) làm nó thay đổi'. Chia nhỏ hàm private trong cùng một lớp không giải quyết việc nhiều actor cùng sửa một lớp. Tách theo 3 nhóm trách nhiệm ứng với 3 actor giúp cô lập thay đổi và giảm rủi ro hồi quy.",
      "level": "advanced"
    },
    {
      "section": "2.2 Bài tập nâng cao · Áp dụng OCP trong cổng thanh toán",
      "q": "Lớp `PaymentService` trong ứng dụng đặt xe có hàm `pay(String method, Order order)` dùng chuỗi `if/else if` cho `'VNPAY'`, `'MOMO'`, `'STRIPE'`. Mỗi khi tích hợp ví điện tử mới, nhóm phải sửa trực tiếp mã nguồn `PaymentService` và chạy lại toàn bộ kiểm thử hồi quy cho các cổng cũ. Cách tái cấu trúc nào áp dụng đúng **Open/Closed Principle (OCP)**?",
      "options": [
        "Thay chuỗi `if/else if` bằng câu lệnh `switch-case` trong `PaymentService` để mã nguồn gọn hơn.",
        "Định nghĩa giao diện `PaymentGateway` (với phương thức `charge(Order)`), cài đặt từng cổng thành lớp riêng (`VnPayGateway`, `MoMoGateway`, `StripeGateway`) và đăng ký vào một Registry/Factory để `PaymentService` gọi qua tính đa hình mà không cần sửa mã lõi khi thêm cổng mới.",
        "Tạo thêm các tham số boolean `isVnPay`, `isMoMo`, `isStripe` trong chữ ký hàm `pay()`.",
        "Tách mỗi cổng thanh toán thành một nhánh Git riêng biệt thay vì hợp nhất vào nhánh chính."
      ],
      "key": [
        1
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 2",
      "why": "OCP yêu cầu thành phần phần mềm 'mở để mở rộng, đóng để sửa đổi'. Dùng `switch-case` vẫn buộc phải sửa `PaymentService` mỗi khi thêm cổng mới. Đưa ra abstraction `PaymentGateway` kết hợp đa hình (Strategy/Registry) cho phép thêm cổng thanh toán mới bằng cách thêm lớp mới mà không động vào mã lõi đã kiểm thử.",
      "level": "advanced"
    },
    {
      "section": "2.3 Bài tập nâng cao · Khắc phục vi phạm LSP trong ngân hàng",
      "q": "Hệ thống ngân hàng thiết kế lớp cha `BankAccount` với phương thức `deposit(amount)` và `withdraw(amount)`. Sau đó, nhóm bổ sung tài khoản tiết kiệm có kỳ hạn `FixedTermDepositAccount extends BankAccount` nhưng ghi đè `withdraw()` bằng cách ném `UnsupportedOperationException` nếu chưa đáo hạn. Hậu quả là hàm duyệt danh sách `List<BankAccount>` để trích nợ tự động bị sập trên production. Phương án sửa đổi nào tuân thủ **Liskov Substitution Principle (LSP)**?",
      "options": [
        "Giữ nguyên kế thừa và thêm câu lệnh `if (!(acc instanceof FixedTermDepositAccount))` ở mọi nơi gọi `withdraw()`.",
        "Đổi `withdraw()` của `FixedTermDepositAccount` thành hàm rỗng (không làm gì cả) thay vì ném ngoại lệ.",
        "Tái cấu trúc phân cấp: `BankAccount` chỉ chứa hành vi chung (`deposit`, `getBalance`), tách giao diện/lớp con `WithdrawableAccount` (có `withdraw`) cho tài khoản thanh toán, còn `FixedTermDepositAccount` chỉ kế thừa `BankAccount` và có hành vi đáo hạn riêng.",
        "Khai báo phương thức `withdraw()` là `final` ở lớp cha và ẩn nó ở lớp con."
      ],
      "key": [
        2
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 2",
      "why": "LSP yêu cầu đối tượng lớp con phải thay thế được lớp cha mà không làm phá vỡ tính đúng đắn hay hợp đồng hành vi của chương trình. Ném ngoại lệ bất ngờ, làm rỗng hàm (vi phạm hậu điều kiện) hay phải kiểm tra `instanceof` đều là dấu hiệu vi phạm LSP. Tách hợp đồng `WithdrawableAccount` đảm bảo kiểu dữ liệu phản ánh đúng khả năng thực tế.",
      "level": "advanced"
    },
    {
      "section": "2.4 Bài tập nâng cao · Tái cấu trúc vi phạm ISP",
      "q": "Một nền tảng giao vận định nghĩa interface `LogisticsPartner` gồm 12 phương thức: tạo vận đơn nội địa, theo dõi xe máy, khai báo hải quan quốc tế, giám sát nhiệt độ container lạnh, đặt chuyến bay cargo... Các đối tác giao hàng nội thành chỉ hỗ trợ 2 phương thức đầu nhưng buộc phải implement 10 phương thức còn lại bằng cách ném lỗi, đồng thời phải biên dịch/kiểm thử lại mỗi khi chữ ký hàm hải quan thay đổi. Giải pháp đúng theo **Interface Segregation Principle (ISP)** là gì?",
      "options": [
        "Gộp thêm các phương thức mới vào `LogisticsPartner` nhưng cung cấp default implementation rỗng cho tất cả 12 phương thức.",
        "Chia nhỏ `LogisticsPartner` thành các role interface chuyên biệt gắn kết cao (như `DomesticDelivery`, `CustomsClearance`, `ColdChainMonitor`, `AirCargoBooking`) để mỗi đối tác chỉ cài đặt đúng giao diện họ thực sự hỗ trợ.",
        "Chuyển `LogisticsPartner` thành một lớp `abstract` duy nhất thay vì `interface`.",
        "Sử dụng duy nhất một phương thức `execute(String action, Map<String, Object> payload)` cho mọi loại dịch vụ."
      ],
      "key": [
        1
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 2",
      "why": "ISP nêu rằng client không nên bị ép phụ thuộc vào những phương thức mà nó không sử dụng. Việc chia nhỏ 'fat interface' thành các role interface gọn nhẹ giúp loại bỏ phụ thuộc thừa, tránh biên dịch/triển khai lại không cần thiết và làm rõ năng lực của từng đối tác.",
      "level": "advanced"
    },
    {
      "section": "2.5 Bài tập nâng cao · Áp dụng DIP và kiểm thử hệ thống",
      "q": "Trong dịch vụ phát hiện gian lận thẻ, lớp nghiệp vụ cốt lõi `FraudDetectionService` viết `private MySqlTransactionRepo repo = new MySqlTransactionRepo();` và `private SmtpEmailSender mailer = new SmtpEmailSender();` ngay trong constructor. Khi cần chuyển sang đọc dữ liệu từ Kafka/Redis và viết unit test tự động, đội ngũ gặp bế tắc. Những nhận định/giải pháp nào sau đây là ĐÚNG theo **Dependency Inversion Principle (DIP)**? (Chọn tất cả đáp án đúng)",
      "options": [
        "Hiện trạng vi phạm DIP vì module chính sách cấp cao (`FraudDetectionService`) đang phụ thuộc trực tiếp vào chi tiết cài đặt cấp thấp (`MySqlTransactionRepo`, `SmtpEmailSender`).",
        "Nên định nghĩa các abstraction (`TransactionRepository`, `AlertNotifier`) thuộc về tầng/gói của chính sách cấp cao, để các lớp hạ tầng MySQL/Redis/SMTP cài đặt (implement) các abstraction này.",
        "Truyền các phụ thuộc vào `FraudDetectionService` thông qua Constructor Injection giúp dễ dàng thay thế bằng Mock/Stub khi viết unit test hoặc đổi công nghệ lưu trữ mà không sửa logic phát hiện gian lận.",
        "Để tuân thủ DIP, chỉ cần đặt các interface `TransactionRepository` vào cùng package với driver MySQL và giữ nguyên từ khóa `new` bên trong `FraudDetectionService`."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 2",
      "why": "DIP yêu cầu module cấp cao và cấp thấp đều phụ thuộc vào abstraction, và abstraction nên thuộc sở hữu của module cấp cao (đảo ngược chiều phụ thuộc mã nguồn). Kết hợp Constructor Injection giúp tách rời chính sách nghiệp vụ khỏi chi tiết hạ tầng và nâng cao khả năng kiểm thử (testability).",
      "level": "advanced"
    },
    {
      "section": "3.1 Architecture vs Design",
      "q": "Nhóm lập trình nhiều lần phát hiện quyết định kiến trúc không phù hợp khi triển khai. Thay đổi nào xử lý đúng vấn đề của mô hình truyền đạt một chiều?",
      "options": [
        "Tăng số tài liệu bàn giao nhưng giữ nguyên hướng truyền đạt.",
        "Giao riêng việc giải thích quyết định cho nhóm vận hành.",
        "Thiết lập phản hồi hai chiều giữa kiến trúc sư và nhóm phát triển.",
        "Hoàn tất toàn bộ quyết định trước khi nhóm phát triển tham gia."
      ],
      "key": [
        2
      ],
      "source": "Chapter3_SA_2025.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.1 Architecture vs Design · trang PDF 5–7",
      "why": "Phản hồi từ người triển khai giúp điều chỉnh quyết định. Tăng lượng thông tin theo một chiều vẫn giữ nguyên rào cản."
    },
    {
      "section": "3.1 Architecture vs Design",
      "q": "Kiến trúc sư từng nghe về một công nghệ nhưng chưa thành thạo. Vì sao phần kiến thức này vẫn có giá trị?",
      "options": [
        "Nó chứng minh kiến trúc sư có thể triển khai công nghệ ngay.",
        "Nó thuộc phần kiến thức được sử dụng thành thạo hằng ngày.",
        "Nó thay thế nhu cầu tìm hiểu yêu cầu khi chọn giải pháp.",
        "Nó mở rộng tập phương án mà kiến trúc sư biết để cân nhắc."
      ],
      "key": [
        3
      ],
      "source": "Chapter3_SA_2025.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.1 Architecture vs Design · trang PDF 8–10",
      "why": "Tam giác kiến thức phân biệt mức biết có tồn tại với mức có chuyên môn. Chiều rộng giúp tìm giải pháp phù hợp yêu cầu."
    },
    {
      "section": "3.2 Analyzing Trade-Offs",
      "q": "Các yếu tố nào có thể khiến hai nhóm chọn hai kiến trúc khác nhau cho cùng loại ứng dụng?",
      "options": [
        "Thứ tự tên các phong cách trong danh mục tham khảo.",
        "Động lực kinh doanh, ngân sách và thời hạn.",
        "Môi trường triển khai và kỹ năng của nhóm.",
        "Thứ tự trình bày các lợi ích trong cùng một bản thiết kế."
      ],
      "key": [
        1,
        2
      ],
      "source": "Chapter3_SA_2025.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.2 Analyzing Trade-Offs · trang PDF 11–14",
      "why": "Đánh đổi phụ thuộc bối cảnh triển khai và mục tiêu kinh doanh. Tối ưu hiệu năng cũng có thể khiến mã khó bảo trì hơn."
    },
    {
      "section": "3.2 Analyzing Trade-Offs",
      "q": "Khi bổ sung cân bằng tải để tăng khả năng mở rộng, nhóm cần đánh giá cặp đánh đổi trực tiếp nào trong ví dụ?",
      "options": [
        "Performance và maintainability.",
        "Scalability và simplicity.",
        "Cohesion và abstractness.",
        "Security và usability."
      ],
      "key": [
        1
      ],
      "source": "Chapter3_SA_2025.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.2 Analyzing Trade-Offs · trang PDF 13–14",
      "why": "Cân bằng tải có thể giúp phục vụ tải lớn hơn nhưng bổ sung thành phần và phối hợp. Đó là sự đánh đổi giữa mở rộng và đơn giản."
    },
    {
      "section": "3.2 Analyzing Trade-Offs",
      "q": "Lưu lượng truy cập trực tuyến là một động lực kinh doanh. Kiến trúc sư dùng thông tin này như thế nào?",
      "options": [
        "Cùng bên nghiệp vụ suy ra đặc tính cần ưu tiên như scalability hoặc availability.",
        "Chọn ngay một phong cách kiến trúc chỉ từ tên của chỉ số.",
        "Dùng trực tiếp số lượt truy cập làm số lượng dịch vụ cần triển khai.",
        "Thay thế toàn bộ yêu cầu chất lượng bằng mục tiêu tăng doanh số."
      ],
      "key": [
        0
      ],
      "source": "Chapter3_SA_2025.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.2 Analyzing Trade-Offs · trang PDF 14",
      "why": "Business driver là đầu vào cho phân tích. Cần hiểu mục tiêu miền để chuyển nó thành đặc tính có ý nghĩa cho hệ thống."
    },
    {
      "section": "3.2 Analyzing Trade-Offs",
      "q": "Trong ví dụ đấu giá, nhóm cần hợp đồng dữ liệu riêng và theo dõi riêng từng bên nhận. Lựa chọn nào đáp ứng cả hai?",
      "options": [
        "Một topic chung, các bên nhận dùng cùng hợp đồng dữ liệu.",
        "Một queue duy nhất được coi là ba queue khi thống kê tiến độ.",
        "Một queue cho mỗi bên nhận, producer kết nối các queue tương ứng.",
        "Một topic chung, producer duy trì một kết nối cho mỗi bên nhận."
      ],
      "key": [
        2
      ],
      "source": "Chapter3_SA_hk251.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.2 Analyzing Trade-Offs · trang PDF 10–13",
      "why": "Mỗi queue có thể có hợp đồng riêng và được giám sát riêng. Đổi lại, producer phải biết và kết nối đến các đích."
    },
    {
      "section": "3.2 Analyzing Trade-Offs",
      "q": "Khi dùng topic trong ví dụ Bid Producer, những nhận định nào đúng?",
      "options": [
        "Producer theo dõi từng bên nhận bằng queue riêng của nó.",
        "Producer không cần biết dịch vụ nào sẽ dùng thông tin đấu giá.",
        "Producer chỉ cần một kết nối đến topic.",
        "Mỗi bên nhận có một hợp đồng riêng trên cùng topic theo ví dụ."
      ],
      "key": [
        1,
        2
      ],
      "source": "Chapter3_SA_hk251.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.2 Analyzing Trade-Offs · trang PDF 11–12",
      "why": "Topic tách producer khỏi danh sách consumer nhưng ví dụ yêu cầu hợp đồng đồng nhất. Hợp đồng riêng và giám sát riêng là lợi thế của phương án nhiều queue."
    },
    {
      "section": "3.3 Balancing Architecture and Hands-On Coding",
      "q": "Kiến trúc sư chỉ có ít thời gian lập trình. Những việc nào giúp duy trì kỹ năng mà giảm nguy cơ chặn tiến độ nhóm?",
      "options": [
        "Viết proof of concept để kiểm tra một quyết định.",
        "Nhận độc quyền phần mã nằm trên đường găng của dự án.",
        "Yêu cầu mọi story nghiệp vụ đợi kiến trúc sư hoàn thành phần mã chính.",
        "Sửa lỗi trong iteration hoặc viết công cụ tự động hóa cho nhóm."
      ],
      "key": [
        0,
        3
      ],
      "source": "Chapter3_SA_hk251.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.3 Balancing Architecture and Hands-On Coding · trang PDF 16–17",
      "why": "Nút thắt xuất hiện khi nhóm phải đợi người sở hữu mã trên đường găng. POC, sửa lỗi, công cụ và story nợ kỹ thuật cho phép kiến trúc sư vẫn trực tiếp viết mã."
    },
    {
      "section": "3.4 Modularity",
      "q": "Một nhóm lớp thực hiện các phần việc gắn chặt với nhau. Chỉ số khái niệm nào đánh giá việc đặt chúng chung một module có hợp lý không?",
      "options": [
        "Instability.",
        "Abstractness.",
        "Afferent coupling.",
        "Cohesion."
      ],
      "key": [
        3
      ],
      "source": "Chapter3_SA_2025.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.4 Modularity · trang PDF 16–18",
      "why": "Module nhóm mã có liên quan. Cohesion xét mức liên quan bên trong nhóm, còn coupling xét phụ thuộc giữa các đơn vị."
    },
    {
      "section": "3.4 Modularity",
      "q": "Các thao tác khởi tạo không liên quan nghiệp vụ nhưng đều phải chạy khi hệ thống khởi động. Chúng có kiểu cohesion nào?",
      "options": [
        "Functional.",
        "Temporal.",
        "Communicational.",
        "Sequential."
      ],
      "key": [
        1
      ],
      "source": "Chapter3_SA_2025.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.4 Modularity · trang PDF 19–20",
      "why": "Điểm chung là thời điểm chạy. Sequential cần đầu ra của bước trước trở thành đầu vào của bước sau."
    },
    {
      "section": "3.4 Modularity",
      "q": "Các cặp tình huống và loại cohesion nào khớp với bài giảng?",
      "options": [
        "Các thao tác phải chạy theo thứ tự — coincidental.",
        "Các hàm xử lý chuỗi chỉ liên quan về loại dữ liệu — logical.",
        "Đầu ra thao tác trước là đầu vào thao tác sau — sequential.",
        "Các thao tác chỉ tình cờ nằm cùng tệp — functional."
      ],
      "key": [
        1,
        2
      ],
      "source": "Chapter3_SA_2025.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.4 Modularity · trang PDF 19–20",
      "why": "Trùng vị trí tệp là coincidental. Yêu cầu thứ tự thực hiện là procedural nếu chưa có quan hệ truyền dữ liệu."
    },
    {
      "section": "3.4 Modularity",
      "q": "Bốn phương thức tạo sáu cặp. Chỉ một cặp dùng chung thuộc tính. LCOM1 bằng bao nhiêu?",
      "options": [
        "5.",
        "1.",
        "2.",
        "4."
      ],
      "key": [
        0
      ],
      "source": "Chapter3_SA_2025.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.4 Modularity · trang PDF 21–23",
      "why": "LCOM1 đếm cặp không dùng chung thuộc tính. Lấy sáu cặp trừ một cặp dùng chung được năm. Giá trị bốn trong ví dụ thuộc LCOM2."
    },
    {
      "section": "3.4 Modularity",
      "q": "Hai nhóm phương thức không dùng chung thuộc tính giữa hai nhóm, nhưng có lời gọi nối chúng. Biến thể nào tính cả cạnh do lời gọi này tạo ra?",
      "options": [
        "LCOM1.",
        "LCOM3.",
        "LCOM4.",
        "LCOM5."
      ],
      "key": [
        2
      ],
      "source": "Chapter3_SA_2025.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.4 Modularity · trang PDF 21–23",
      "why": "LCOM3 nối các phương thức dùng chung thuộc tính. LCOM4 thêm cạnh cho lời gọi rồi đếm các thành phần liên thông."
    },
    {
      "section": "3.4 Modularity",
      "q": "Cặp nào mô tả đúng cách đọc hoặc hỗ trợ đo cohesion?",
      "options": [
        "LCOM4 bằng 1 — đồ thị các phương thức có một nhóm liên thông.",
        "JArchitect và CK — các công cụ được liệt kê cho việc đo cohesion.",
        "LCOM5 — chỉ đếm số cặp phương thức không dùng chung thuộc tính.",
        "LCOM4 bằng 0 — lớp có nhiều phương thức gắn kết chặt nhất."
      ],
      "key": [
        0,
        1
      ],
      "source": "Chapter3_SA_2025.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.4 Modularity · trang PDF 21–25",
      "why": "LCOM4 bằng 0 ứng với lớp không có phương thức. Cách đếm cặp thuộc LCOM1, còn LCOM5 xét mức truy cập thuộc tính của các phương thức."
    },
    {
      "section": "3.4 Modularity",
      "q": "Trong ví dụ C1, có 4 thuộc tính, 4 phương thức và tổng lượt thuộc tính phân biệt được truy cập theo từng phương thức là 5. LCOM5 bằng bao nhiêu?",
      "options": [
        "5/12.",
        "11/12.",
        "5/6.",
        "1/12."
      ],
      "key": [
        1
      ],
      "source": "Chapter3_SA_2025.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.4 Modularity · trang PDF 21–22",
      "why": "Thay vào công thức LCOM5 được (5 − 4 × 4)/(4 − 4 × 4) = 11/12. Giá trị 5/6 là kết quả của C2 và C3 trong bảng."
    },
    {
      "section": "3.4 Modularity",
      "q": "Ba thành phần khác phụ thuộc X, còn X phụ thuộc vào hai thành phần. Cặp số nào mô tả đúng X?",
      "options": [
        "Ca = 5, Ce = 2.",
        "Ca = 3, Ce = 5.",
        "Ca = 2, Ce = 3.",
        "Ca = 3, Ce = 2."
      ],
      "key": [
        3
      ],
      "source": "Chapter3_SA_2025.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.4 Modularity · trang PDF 26–28",
      "why": "Ca đếm phụ thuộc đi vào X và Ce đếm phụ thuộc đi ra. Hai hướng được đếm riêng."
    },
    {
      "section": "3.4 Modularity",
      "q": "Khi đọc biểu đồ main sequence, những nhận định nào có căn cứ?",
      "options": [
        "Abstractness gần 1 cho thấy module gần như chỉ gồm lớp cụ thể.",
        "Khoảng cách tới đường chuẩn phụ thuộc cả abstractness và instability.",
        "Một số đo cấu trúc đủ để kết luận chất lượng của toàn bộ hệ thống.",
        "Điểm gần đường chuẩn biểu thị sự cân bằng tốt hơn giữa hai đại lượng."
      ],
      "key": [
        1,
        3
      ],
      "source": "Chapter3_SA_2025.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.4 Modularity · trang PDF 30–34",
      "why": "A cao biểu thị nhiều trừu tượng. Đường chuẩn giúp xem xét cân bằng, còn giới hạn của phép đo đòi hỏi diễn giải theo bối cảnh."
    },
    {
      "section": "3.4 Modularity",
      "q": "Một lớp ở góc dưới bên trái biểu đồ main sequence. Bài giảng liên hệ vùng này với vấn đề nào?",
      "options": [
        "Zone of uselessness, nhiều hiện thực cụ thể nên dễ vỡ.",
        "Zone of uselessness, quá nhiều trừu tượng nên khó dùng.",
        "Zone of pain, nhiều hiện thực cụ thể và thiếu trừu tượng nên mã khó bảo trì.",
        "Zone of pain, quá nhiều trừu tượng nên thiếu chỗ hiện thực."
      ],
      "key": [
        2
      ],
      "source": "Chapter3_SA_2025.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.4 Modularity · trang PDF 32–34",
      "why": "Góc dưới trái được gọi là zone of pain. Góc trên phải gắn với code quá trừu tượng và được gọi là zone of uselessness."
    },
    {
      "section": "3.4 Modularity",
      "q": "Hai tham số name và seatLocation cùng kiểu chuỗi. Đảo vị trí đối số vẫn biên dịch nhưng gán sai chỗ. Đây là connascence nào?",
      "options": [
        "Position.",
        "Algorithm.",
        "Type.",
        "Name."
      ],
      "key": [
        0
      ],
      "source": "Chapter3_SA_2025.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.4 Modularity · trang PDF 35–37",
      "why": "Kiểu vẫn đúng. Điều phía gọi và phía nhận phải thống nhất là thứ tự của các giá trị."
    },
    {
      "section": "3.4 Modularity",
      "q": "Các cặp nào phân loại đúng connascence?",
      "options": [
        "Hai thành phần phải trỏ đến cùng thực thể khi chạy — dynamic, identity.",
        "Thống nhất cùng thuật toán — dynamic, execution.",
        "Hai luồng cho kết quả khác nhau tùy thời điểm — static, position.",
        "Thống nhất ý nghĩa của một mã số — static, meaning."
      ],
      "key": [
        0,
        3
      ],
      "source": "Chapter3_SA_2025.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.4 Modularity · trang PDF 35–38",
      "why": "Cùng thuật toán là phụ thuộc tĩnh về algorithm. Sự phụ thuộc vào thời điểm chạy thuộc dynamic timing."
    },
    {
      "section": "3.4 Modularity",
      "q": "Ngoài hướng phụ thuộc đi vào hoặc đi ra, phân tích connascence bổ sung thông tin gì?",
      "options": [
        "Khoảng cách của thành phần đến đường main sequence.",
        "Số lượng cặp phương thức có dùng chung thuộc tính.",
        "Số lượng lớp trừu tượng và lớp cụ thể trong mỗi thành phần.",
        "Cách các thành phần ràng buộc nhau, xét cả strength, locality và degree."
      ],
      "key": [
        3
      ],
      "source": "Chapter3_SA_2025.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.4 Modularity · trang PDF 38–40",
      "why": "Hướng phụ thuộc không nói rõ hai bên phải thống nhất điều gì. Connascence mô tả bản chất của ràng buộc đó."
    },
    {
      "section": "3.4 Modularity",
      "q": "Các cặp nào phân biệt đúng bốn dạng connascence động?",
      "options": [
        "Phải thực hiện các bước theo thứ tự — execution. Nhiều giá trị phải đổi cùng nhau — values.",
        "Phải thực hiện các bước theo thứ tự — timing. Nhiều giá trị phải đổi cùng nhau — identity.",
        "Phụ thuộc thời điểm thực thi — timing. Phải tham chiếu cùng thực thể — identity.",
        "Phụ thuộc thời điểm thực thi — execution. Phải tham chiếu cùng thực thể — values."
      ],
      "key": [
        0,
        2
      ],
      "source": "Chapter3_SA_2025.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.4 Modularity · trang PDF 38",
      "why": "Thứ tự và thời điểm là hai ràng buộc khác nhau. Cùng biến đổi nhiều giá trị cũng khác với việc phải giữ cùng một định danh thực thể."
    },
    {
      "section": "3.4 Modularity",
      "q": "Ví dụ trên slide có Ce = 3 và Ca = 1. Instability của thành phần bằng bao nhiêu?",
      "options": [
        "3,00.",
        "0,75.",
        "0,25.",
        "0,50."
      ],
      "key": [
        1
      ],
      "source": "Chapter3_SA_hk251.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.4 Modularity · trang PDF 27–28",
      "why": "I = Ce/(Ce + Ca) = 3/4. Lấy Ca làm tử số cho 0,25 và đảo ý nghĩa phụ thuộc."
    },
    {
      "section": "3.4 Modularity",
      "q": "Nếu một thành phần có nhiều phụ thuộc đi ra và rất ít phụ thuộc đi vào, chỉ số instability có xu hướng nào?",
      "options": [
        "Tiến gần 0 vì chỉ các phụ thuộc đi vào tạo biến động.",
        "Tiến gần 1 vì Ca lớn hơn Ce trong trường hợp này.",
        "Tiến gần 1 vì Ce chiếm phần lớn tổng Ca và Ce.",
        "Tiến gần 0 vì Ca chiếm phần nhỏ tổng Ca và Ce."
      ],
      "key": [
        2
      ],
      "source": "Chapter3_SA_hk251.pdf · Chương 3. Architectural Thinking & Modularity · Mục 3.4 Modularity · trang PDF 28–29",
      "why": "Theo công thức I = Ce/(Ca + Ce), khi Ce chiếm ưu thế thì I tiến gần 1. Bản HK251 cũng diễn giải theo chiều này."
    },
    {
      "section": "3.1 Bài tập nâng cao · Tính toán LCOM1 và LCOM2",
      "q": "Xét lớp `CustomerManager` gồm 4 phương thức $M_1, M_2, M_3, M_4$ và 3 thuộc tính $a, b, c$ với tập thuộc tính mà mỗi phương thức truy cập như sau: $M_1 \\to \\{a, b\\}$, $M_2 \\to \\{a\\}$, $M_3 \\to \\{c\\}$, $M_4 \\to \\{c\\}$. Biết $P$ là số cặp phương thức **không** dùng chung thuộc tính nào, $Q$ là số cặp phương thức dùng chung ít nhất một thuộc tính, $LCOM1 = P$, $LCOM2 = \\max(0, P - Q)$. Giá trị $(P, Q, LCOM1, LCOM2)$ và đánh giá đúng nhất là gì?",
      "options": [
        "P = 4, Q = 2, LCOM1 = 4, LCOM2 = 2 — lớp có độ gắn kết thấp, có dấu hiệu tách thành 2 nhóm trách nhiệm ({M1, M2} và {M3, M4}).",
        "P = 2, Q = 4, LCOM1 = 2, LCOM2 = 0 — lớp có độ gắn kết hoàn hảo, không cần tái cấu trúc.",
        "P = 3, Q = 3, LCOM1 = 3, LCOM2 = 0 — lớp đạt mức gắn kết trung bình.",
        "P = 6, Q = 0, LCOM1 = 6, LCOM2 = 6 — mọi phương thức đều hoàn toàn độc lập."
      ],
      "key": [
        0
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 3",
      "why": "Với 4 phương thức, tổng số cặp là C(4,2) = 6 cặp: (M1,M2) dùng chung {a}; (M3,M4) dùng chung {c} => Q = 2. Bốn cặp còn lại (M1,M3), (M1,M4), (M2,M3), (M2,M4) không dùng chung thuộc tính nào => P = 4. Do đó LCOM1 = P = 4 và LCOM2 = max(0, 4 - 2) = 2, cho thấy lớp bị phân rã rõ thành 2 cụm chức năng độc lập.",
      "level": "advanced"
    },
    {
      "section": "3.2 Bài tập nâng cao · Tính toán LCOM4 và LCOM5",
      "q": "Xét lớp `BillingEngine` có $m = 5$ phương thức ($M_1 \\dots M_5$) và $a = 4$ thuộc tính ($x, y, z, w$), không có lời gọi nội bộ giữa các phương thức. Tập thuộc tính truy cập: $M_1 \\to \\{x\\}$, $M_2 \\to \\{x, y\\}$, $M_3 \\to \\{z\\}$, $M_4 \\to \\{w\\}$, $M_5 \\to \\{z, w\\}$. Dùng công thức $LCOM5 = \\frac{m - \\frac{1}{a}\\sum_{j=1}^{a} m(a_j)}{m - 1}$ (với $m(a_j)$ là số phương thức truy cập thuộc tính $a_j$) và định nghĩa $LCOM4$ (số thành phần liên thông của đồ thị phương thức). Kết quả đúng là gì?",
      "options": [
        "LCOM4 = 3 và LCOM5 = 0.75 — nên tách lớp thành 3 lớp nhỏ.",
        "LCOM4 = 2 và LCOM5 = 0.8125 — độ gắn kết kém, nên cân nhắc tách thành 2 lớp tương ứng với {M1, M2} và {M3, M4, M5}.",
        "LCOM4 = 1 và LCOM5 = 0.5625 — lớp gắn kết tốt, không cần tách.",
        "LCOM4 = 2 và LCOM5 = 0.625 — độ gắn kết ở mức chấp nhận được."
      ],
      "key": [
        1
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 3",
      "why": "1) Đồ thị LCOM4: M1 nối M2 (chung x); M3 nối M5 (chung z) và M4 nối M5 (chung w). Có đúng 2 thành phần liên thông: {M1, M2} và {M3, M4, M5} => LCOM4 = 2.\n2) Tính LCOM5: m(x)=2, m(y)=1, m(z)=2, m(w)=2 => tổng = 7; trung bình = 7/4 = 1.75. Suy ra LCOM5 = (5 - 1.75)/(5 - 1) = 3.25/4 = 0.8125 (rất gần 1, chứng tỏ thiếu gắn kết nghiêm trọng).",
      "level": "advanced"
    },
    {
      "section": "3.3 Bài tập nâng cao · Coupling, Instability và Zone of Pain",
      "q": "Thành phần `CorePricingUtil` có tổng cộng 10 lớp (trong đó có 1 interface và 9 lớp cụ thể). Thống kê phụ thuộc cho thấy có 16 lớp bên ngoài phụ thuộc vào thành phần này ($C_a = 16$), còn `CorePricingUtil` chỉ phụ thuộc ra ngoài 4 lớp ($C_e = 4$). Hãy tính Instability $I = \\frac{C_e}{C_a + C_e}$, Abstractness $A$, khoảng cách tới Main Sequence $D = |A + I - 1|$ và xác định vị trí của thành phần trên biểu đồ A–I.",
      "options": [
        "I = 0.20, A = 0.10, D = 0.70 — nằm trong Zone of Pain (quá cụ thể và quá ổn định, rất cứng nhắc và khó thay đổi).",
        "I = 0.80, A = 0.10, D = 0.10 — nằm rất gần Main Sequence, cân bằng tốt.",
        "I = 0.20, A = 0.90, D = 0.10 — nằm gần Main Sequence nhờ mức độ trừu tượng cao.",
        "I = 0.20, A = 0.10, D = 0.70 — nằm trong Zone of Uselessness (quá trừu tượng nhưng ít được sử dụng)."
      ],
      "key": [
        0
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 3",
      "why": "Ta có:\n- Instability: I = Ce / (Ca + Ce) = 4 / (16 + 4) = 4 / 20 = 0.20 (rất ổn định, nhiều thành phần phụ thuộc vào).\n- Abstractness: A = Na / Nc = 1 / 10 = 0.10 (rất cụ thể).\n- Distance from Main Sequence: D = |A + I - 1| = |0.10 + 0.20 - 1| = |-0.70| = 0.70.\nVới I thấp và A thấp (gần gốc tọa độ (0,0)), thành phần rơi vào Zone of Pain: mọi sửa đổi đều có nguy cơ gây hiệu ứng domino diện rộng.",
      "level": "advanced"
    },
    {
      "section": "3.4 Bài tập nâng cao · Phân tích Zone of Uselessness",
      "q": "Một gói thư viện nội bộ `LegacyAdapterAbstractions` gồm 8 lớp, trong đó có 7 lớp trừu tượng/interface và 1 lớp cụ thể. Chỉ có 1 lớp bên ngoài phụ thuộc vào gói này ($C_a = 1$), trong khi bản thân gói phụ thuộc ra ngoài 9 lớp ($C_e = 9$). Giá trị $(I, A, D)$ và hướng xử lý kiến trúc phù hợp nhất là gì?",
      "options": [
        "I = 0.10, A = 0.875, D = 0.025 — nằm trên Main Sequence, là thiết kế mẫu mực.",
        "I = 0.90, A = 0.875, D = 0.775 — nằm trong Zone of Uselessness; cần rà soát loại bỏ các abstraction dư thừa/chết hoặc hợp nhất để tránh thiết kế quá đà (over-engineering).",
        "I = 0.90, A = 0.125, D = 0.025 — nằm gần Main Sequence, không cần chỉnh sửa.",
        "I = 0.90, A = 0.875, D = 0.775 — nằm trong Zone of Pain; cần bổ sung thêm nhiều interface hơn nữa."
      ],
      "key": [
        1
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 3",
      "why": "Ta có:\n- I = Ce / (Ca + Ce) = 9 / (1 + 9) = 0.90 (rất không ổn định, hầu như không ai phụ thuộc vào).\n- A = 7 / 8 = 0.875 (rất trừu tượng).\n- D = |0.875 + 0.90 - 1| = |0.775| = 0.775.\nCả A và I đều gần 1 đưa thành phần vào Zone of Uselessness: trừu tượng hóa quá mức nhưng hầu như không được tái sử dụng, gây tốn chi phí bảo trì.",
      "level": "advanced"
    },
    {
      "section": "3.5 Bài tập nâng cao · Tái cấu trúc Connascence",
      "q": "Hệ thống đặt vé máy bay đang gặp hai vấn đề: (1) hàm `bookFlight(String a, String b, String c, String d, String e)` yêu cầu truyền đúng thứ tự 5 chuỗi (mã chuyến, họ tên, số hộ chiếu, hạng ghế, mã giảm giá) và đang được gọi từ 40 module khác nhau; (2) dịch vụ Xuất vé phải chờ đúng 2 giây sau khi dịch vụ Thanh toán phát sự kiện mới đọc CSDL nếu không sẽ gặp lỗi thiếu bản ghi. Theo lý thuyết **Connascence** (Meilir Page-Jones), những giải pháp cải thiện nào sau đây là ĐÚNG? (Chọn tất cả đáp án đúng)",
      "options": [
        "Chuyển hàm `bookFlight` sang nhận một đối tượng `BookingRequest` có tên trường và kiểu dữ liệu rõ ràng để hạ từ Connascence of Position (CoP) xuống Connascence of Name (CoN) / Type (CoT).",
        "Vấn đề (1) có Degree (bậc) lớn (40 module gọi) và Locality rộng (xuyên module), nên việc giảm cường độ Connascence ở đây mang lại lợi ích bảo trì rất cao.",
        "Vấn đề (2) là Connascence of Timing (một dạng Dynamic Connascence rất nguy hiểm); cần thay bằng cơ chế bất đồng bộ dựa trên sự kiện hoàn tất hoặc giao dịch đảm bảo thay vì phụ thuộc độ trễ thời gian.",
        "Nên tăng thời gian chờ ở vấn đề (2) từ 2 giây lên 10 giây vì Connascence of Timing là dạng Static Connascence an toàn và dễ phát hiện lúc biên dịch."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 3",
      "why": "Ba nguyên tắc vàng của Connascence: (1) chuyển Dynamic Connascence (như Timing, Execution) sang Static Connascence (Name, Type); (2) giảm cường độ (Position -> Name); (3) khi Locality rộng (xuyên module/service) và Degree cao (40 nơi gọi), chỉ nên giữ các dạng Connascence yếu nhất. Connascence of Timing là Dynamic, khó phát hiện lúc biên dịch và cực kỳ mong manh trên production.",
      "level": "advanced"
    },
    {
      "section": "4.1 Architecture characteristics defined",
      "q": "Một yêu cầu ngoài nghiệp vụ cần thỏa thêm những điều kiện nào để được coi là đặc tính kiến trúc?",
      "options": [
        "Có một chức năng giao diện tương ứng để người dùng kích hoạt.",
        "Có vai trò quan trọng đối với thành công của ứng dụng.",
        "Được ghi thành một user story riêng cho từng component.",
        "Ảnh hưởng đến ít nhất một khía cạnh cấu trúc của thiết kế."
      ],
      "key": [
        1,
        3
      ],
      "source": "Chapter4_SA_2025.pdf · Chương 4. Architecture Characteristics & Component-Based Thinking · Mục 4.1 Architecture characteristics defined · trang PDF 3–4",
      "why": "Ba tiêu chí gồm cân nhắc ngoài miền nghiệp vụ, ảnh hưởng cấu trúc và tầm quan trọng đối với thành công của ứng dụng."
    },
    {
      "section": "4.1 Architecture characteristics defined",
      "q": "Theo ba bảng phân nhóm operational, structural và cross-cutting, những cặp nào được xếp đúng?",
      "options": [
        "Localization — structural.",
        "Scalability — operational.",
        "Continuity — cross-cutting.",
        "Authentication — operational."
      ],
      "key": [
        0,
        1
      ],
      "source": "Chapter4_SA_2025.pdf · Chương 4. Architecture Characteristics & Component-Based Thinking · Mục 4.1 Architecture characteristics defined · trang PDF 5–7",
      "why": "Bảng operational có scalability và continuity. Localization thuộc structural, còn authentication có trong bảng cross-cutting."
    },
    {
      "section": "4.1 Architecture characteristics defined",
      "q": "Hai hệ thống cùng chạy tốt trên một máy nhưng chưa trao đổi được dữ liệu. Khả năng nào đã được thể hiện?",
      "options": [
        "Coexistence.",
        "Recoverability.",
        "Interoperability.",
        "Capacity."
      ],
      "key": [
        0
      ],
      "source": "Chapter4_SA_2025.pdf · Chương 4. Architecture Characteristics & Component-Based Thinking · Mục 4.1 Architecture characteristics defined · trang PDF 9–10",
      "why": "Coexistence là cùng thực hiện chức năng khi chia sẻ môi trường. Interoperability còn đòi hỏi trao đổi và sử dụng được thông tin."
    },
    {
      "section": "4.1 Architecture characteristics defined",
      "q": "Những cặp nào gán đúng phép đánh giá vào nhóm đặc tính?",
      "options": [
        "Đánh giá mức dễ học thao tác — usability.",
        "Đo thời gian phản hồi — performance efficiency.",
        "Đánh giá khả năng bảo vệ người dùng khỏi thao tác sai — reliability.",
        "Đo loại tài nguyên đã dùng — compatibility."
      ],
      "key": [
        0,
        1
      ],
      "source": "Chapter4_SA_2025.pdf · Chương 4. Architecture Characteristics & Component-Based Thinking · Mục 4.1 Architecture characteristics defined · trang PDF 9–11",
      "why": "Time behavior và resource utilization thuộc hiệu quả hiệu năng. Learnability và user error protection thuộc tính dễ sử dụng."
    },
    {
      "section": "4.1 Architecture characteristics defined",
      "q": "Nhóm cần truy vết thao tác đến người đã thực hiện. Thuộc tính bảo mật nào được kiểm tra trực tiếp?",
      "options": [
        "Accountability.",
        "Confidentiality.",
        "Nonrepudiation.",
        "Authenticity."
      ],
      "key": [
        0
      ],
      "source": "Chapter4_SA_2025.pdf · Chương 4. Architecture Characteristics & Component-Based Thinking · Mục 4.1 Architecture characteristics defined · trang PDF 12",
      "why": "Accountability nhấn mạnh truy vết hành động. Authenticity xác minh danh tính, confidentiality giới hạn quyền đọc, còn nonrepudiation liên quan khả năng chứng minh sự kiện đã xảy ra."
    },
    {
      "section": "4.1 Architecture characteristics defined",
      "q": "Một hệ thống vẫn phục vụ đúng trong lúc phần cứng gặp lỗi. Thuộc tính nào mô tả chính xác nhất?",
      "options": [
        "Installability.",
        "Maturity.",
        "Recoverability.",
        "Fault tolerance."
      ],
      "key": [
        3
      ],
      "source": "Chapter4_SA_2025.pdf · Chương 4. Architecture Characteristics & Component-Based Thinking · Mục 4.1 Architecture characteristics defined · trang PDF 13",
      "why": "Fault tolerance xét khả năng hoạt động khi có lỗi. Recoverability xét việc khôi phục dữ liệu và trạng thái mong muốn sau sự cố."
    },
    {
      "section": "4.1 Architecture characteristics defined",
      "q": "Những cặp nào ghép đúng đặc tính con và nhóm đặc tính?",
      "options": [
        "Testability — maintainability.",
        "Reusability — portability.",
        "Replaceability — maintainability.",
        "Installability — portability."
      ],
      "key": [
        0,
        3
      ],
      "source": "Chapter4_SA_2025.pdf · Chương 4. Architecture Characteristics & Component-Based Thinking · Mục 4.1 Architecture characteristics defined · trang PDF 14–15",
      "why": "Dùng lại, phân tích, sửa đổi và kiểm thử thuộc maintainability. Thích ứng, cài đặt và thay thế thuộc portability."
    },
    {
      "section": "4.1 Architecture characteristics defined",
      "q": "Hai kịch bản được xếp hạng thấp, trung bình hoặc cao. Ai đánh giá hai trục ưu tiên?",
      "options": [
        "Kiến trúc sư xét cả hai trục dựa trên công sức phát triển.",
        "Khách hàng xét độ khó, kiến trúc sư xét tầm quan trọng nghiệp vụ.",
        "Khách hàng hoặc BA xét tầm quan trọng, kiến trúc sư xét độ khó.",
        "BA xét cả hai trục dựa trên số chức năng liên quan."
      ],
      "key": [
        2
      ],
      "source": "Chapter4_SA_2025.pdf · Chương 4. Architecture Characteristics & Component-Based Thinking · Mục 4.1 Architecture characteristics defined · trang PDF 16–17",
      "why": "Cách làm giữ riêng giá trị đối với thành công và khó khăn kỹ thuật. Các đặc tính có thể đánh đổi, như bảo mật và hiệu năng."
    },
    {
      "section": "4.2 Identifying architectural characteristics",
      "q": "Với 1.000 sinh viên và 10 giờ đăng ký, vì sao thiết kế cho đúng 100 lượt mỗi giờ có thể thiếu căn cứ?",
      "options": [
        "Một yêu cầu ngầm định chỉ có hiệu lực khi được ghi trong tài liệu.",
        "Trung bình không cho biết sinh viên có tập trung đăng ký vào cùng thời điểm hay không.",
        "Số sinh viên chỉ liên quan chức năng nên không ảnh hưởng cấu trúc.",
        "Tổng số người dùng đủ để suy ra chính xác mức tải cao nhất theo giờ."
      ],
      "key": [
        1
      ],
      "source": "Chapter4_SA_2025.pdf · Chương 4. Architecture Characteristics & Component-Based Thinking · Mục 4.2 Identifying architectural characteristics · trang PDF 18–22",
      "why": "Tri thức miền giúp nhận ra tải có thể dồn vào một thời điểm. Kiến trúc sư chuyển mối quan tâm đó thành đặc tính cần xem xét."
    },
    {
      "section": "4.2 Identifying architectural characteristics",
      "q": "Khi dùng architecture kata để xác định đặc tính, nhóm nên làm gì?",
      "options": [
        "Chuyển mọi thuật ngữ nghiệp vụ thành một đặc tính ưu tiên cao.",
        "Giữ danh sách đặc tính trọng yếu đủ ngắn để giải thích từng lựa chọn.",
        "Bỏ những yếu tố chưa xuất hiện nguyên văn trong phần yêu cầu.",
        "Đọc cả người dùng, yêu cầu và bối cảnh bổ sung của bài toán."
      ],
      "key": [
        1,
        3
      ],
      "source": "Chapter4_SA_2025.pdf · Chương 4. Architecture Characteristics & Component-Based Thinking · Mục 4.2 Identifying architectural characteristics · trang PDF 19–24",
      "why": "Kata cung cấp mô tả miền và bối cảnh ngầm. Chọn quá nhiều đặc tính làm tăng độ phức tạp trước khi giải quyết nghiệp vụ."
    },
    {
      "section": "4.2 Identifying architectural characteristics",
      "q": "Trong worksheet Going Going Gone!, bộ ba nào được đánh dấu Top 3 cho hệ thống đấu giá?",
      "options": [
        "Performance, security, scalability.",
        "Reliability, scalability, security.",
        "Availability, reliability, concurrency.",
        "Availability, performance, elasticity."
      ],
      "key": [
        3
      ],
      "source": "Chapter4_SA_2025.pdf · Chương 4. Architecture Characteristics & Component-Based Thinking · Mục 4.2 Identifying architectural characteristics · trang PDF 25–27",
      "why": "Worksheet phân biệt danh sách đặc tính đã xem xét với ba ô được đánh dấu. Ví dụ đặt trọng tâm vào sẵn sàng, hiệu năng và co giãn."
    },
    {
      "section": "4.2 Identifying architectural characteristics",
      "q": "Trong kata Silicon Sandwiches, dữ kiện nào được xếp vào bối cảnh bổ sung thay vì yêu cầu chức năng trực tiếp?",
      "options": [
        "Ứng dụng hỗ trợ khuyến mãi riêng của từng địa phương.",
        "Chuỗi cửa hàng nhượng quyền và có kế hoạch mở rộng ra nước ngoài.",
        "Khách có thể thanh toán trực tuyến hoặc khi nhận hàng.",
        "Hệ thống đưa chỉ dẫn đến cửa hàng bằng dịch vụ bản đồ."
      ],
      "key": [
        1
      ],
      "source": "Chapter4_SA_2025.pdf · Chương 4. Architecture Characteristics & Component-Based Thinking · Mục 4.2 Identifying architectural characteristics · trang PDF 28–29",
      "why": "Mô hình sở hữu và kế hoạch mở rộng nằm trong Additional Context. Các chi tiết thanh toán, bản đồ và khuyến mãi nằm trong Requirements."
    },
    {
      "section": "4.3 Component-based thinking",
      "q": "Thư viện chạy cùng không gian địa chỉ với bên gọi, còn dịch vụ chạy ở không gian riêng. Phân biệt nào giải thích ví dụ này?",
      "options": [
        "Module là đơn vị hiện thực, component là thực thể lúc chạy và đơn vị triển khai.",
        "Module phải dùng mạng, còn component chỉ dùng lời gọi hàm nội bộ.",
        "Module là đơn vị triển khai, component chỉ là nhóm mã nguồn liên quan.",
        "Module và component phải ánh xạ một đối một khi hệ thống chạy."
      ],
      "key": [
        0
      ],
      "source": "Chapter4_SA_2025.pdf · Chương 4. Architecture Characteristics & Component-Based Thinking · Mục 4.3 Component-based thinking · trang PDF 30",
      "why": "Cách nhóm mã và số thực thể triển khai có thể khác nhau. Dịch vụ và thư viện cũng khác nhau về không gian địa chỉ và cách gọi."
    },
    {
      "section": "4.3 Component-based thinking",
      "q": "Sau khi gán user story vào các component ban đầu, một component có quá nhiều trách nhiệm. Những bước nào phù hợp?",
      "options": [
        "Đánh giá lại vai trò và độ hạt của component.",
        "Giữ nguyên phân rã ban đầu để tránh thay đổi sơ đồ.",
        "Tách hoặc tái tổ chức component, rồi kiểm tra lại với các đặc tính kiến trúc.",
        "Tách mỗi phương thức thành một component để tối đa hóa độ hạt."
      ],
      "key": [
        0,
        2
      ],
      "source": "Chapter4_SA_2025.pdf · Chương 4. Architecture Characteristics & Component-Based Thinking · Mục 4.3 Component-based thinking · trang PDF 31–34",
      "why": "Quá thô làm tăng liên kết nội bộ và khó kiểm thử. Quá mịn làm tăng giao tiếp, nên quy trình nhận diện cần lặp."
    },
    {
      "section": "4.3 Component-based thinking",
      "q": "Lấy mỗi thực thể dữ liệu rồi sinh một component có hậu tố Manager gây ra vấn đề gì?",
      "options": [
        "Mỗi component chỉ còn phục vụ đúng một hành động của một tác nhân.",
        "Ranh giới phản ánh quá sát từng bước trong workflow nghiệp vụ.",
        "Ranh giới phản ánh bảng dữ liệu và dễ gom những hành vi không liên quan.",
        "Mỗi component trở nên độc lập triển khai và khó ánh xạ vào bảng."
      ],
      "key": [
        2
      ],
      "source": "Chapter4_SA_2025.pdf · Chương 4. Architecture Characteristics & Component-Based Thinking · Mục 4.3 Component-based thinking · trang PDF 35–43",
      "why": "Đây là entity trap. Hai cách khám phá khác trong bài xuất phát từ tác nhân và hành động, hoặc từ quy trình nghiệp vụ."
    },
    {
      "section": "4.3 Component-based thinking",
      "q": "Tổ hợp nào mô tả một architecture quantum?",
      "options": [
        "Triển khai đồng thời, gắn kết chức năng cao, chỉ giao tiếp bất đồng bộ.",
        "Triển khai độc lập, gắn kết chức năng cao, có liên kết động đồng bộ trong phạm vi quantum.",
        "Triển khai đồng thời, gắn kết theo tầng, dùng chung giao diện người dùng.",
        "Triển khai độc lập, gắn kết theo thời điểm, chỉ có liên kết tĩnh trong mã."
      ],
      "key": [
        1
      ],
      "source": "Chapter4_SA_2025.pdf · Chương 4. Architecture Characteristics & Component-Based Thinking · Mục 4.3 Component-based thinking · trang PDF 48",
      "why": "Định nghĩa kết hợp ranh giới triển khai, functional cohesion và synchronous dynamic coupling."
    },
    {
      "section": "4.3 Component-based thinking",
      "q": "Trong các hình Sysops Squad, cụm Operations Reporting được vẽ cùng những gì bên trong ranh giới riêng?",
      "options": [
        "Ứng dụng chuyên gia và cơ sở dữ liệu câu trả lời.",
        "Ứng dụng iPhone và các thành phần định tuyến ticket.",
        "Giao diện khách hàng và cơ sở dữ liệu hồ sơ.",
        "Giao diện dành cho quản lý và kho dữ liệu báo cáo."
      ],
      "key": [
        3
      ],
      "source": "Chapter4_SA_2025.pdf · Chương 4. Architecture Characteristics & Component-Based Thinking · Mục 4.3 Component-based thinking · trang PDF 49–55",
      "why": "Các hình đặt Manager ở phía sử dụng, còn UI, Operations Reporting và kho dữ liệu nằm trong nhóm báo cáo. Những cụm xử lý ticket được xem xét riêng."
    },
    {
      "section": "4.3 Component-based thinking",
      "q": "Nhóm đã xác định các component logic. Bước nào giúp ánh xạ chúng sang kiến trúc vật lý theo chuỗi minh họa?",
      "options": [
        "Ánh xạ mỗi thực thể dữ liệu thành một máy chủ riêng.",
        "Coi mỗi thành phần logic là một tiến trình triển khai độc lập.",
        "Chọn phong cách kiến trúc phù hợp để xác định cách tổ chức triển khai.",
        "Thay sơ đồ logic bằng danh sách các yêu cầu chức năng."
      ],
      "key": [
        2
      ],
      "source": "Chapter4_SA_2025.pdf · Chương 4. Architecture Characteristics & Component-Based Thinking · Mục 4.3 Component-based thinking · trang PDF 56–64",
      "why": "Các hình đi từ kiến trúc logic đến các cách bố trí vật lý. Việc chọn style giúp quyết định cách nhóm và triển khai component."
    },
    {
      "section": "4.1 Bài tập nâng cao · Đặc tính ẩn và tường minh (Flash Sale)",
      "q": "Một sàn thương mại điện tử công bố bài toán nghiệp vụ: 'Chiến dịch Flash Sale dự kiến tăng đột biến từ 2.000 lên 150.000 người dùng đồng thời trong 5 phút; người dùng phải xem được số lượng tồn kho cập nhật nhanh và thanh toán thành công không bị trừ tiền hai lần'. Yêu cầu nghiệp vụ không nhắc trực tiếp tới bảo mật hay sao lưu dữ liệu. Những nhận định nào sau đây là ĐÚNG khi phân tích đặc tính kiến trúc? (Chọn tất cả đáp án đúng)",
      "options": [
        "Elasticity (co giãn theo tải đột biến) và Scalability (mở rộng năng lực) là các đặc tính tường minh (explicit) xuất phát trực tiếp từ kịch bản 2.000 -> 150.000 người dùng trong 5 phút.",
        "Security (bảo mật thông tin thanh toán/dữ liệu cá nhân) và Recoverability (khả năng phục hồi sau sự cố) là các đặc tính ẩn (implicit) bắt buộc phải bảo đảm dù tài liệu nghiệp vụ không ghi rõ.",
        "Data Integrity / Idempotency (chống trừ tiền hai lần, giữ tính toàn vẹn tồn kho) cần được đưa vào nhóm đặc tính cốt lõi ngay từ giai đoạn thiết kế.",
        "Vì tài liệu nghiệp vụ không đề cập đến Security, nhóm kiến trúc có thể bỏ qua hoàn toàn cơ chế mã hóa và xác thực để tối ưu tốc độ phản hồi."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 4",
      "why": "Đặc tính tường minh (Explicit) được suy ra trực tiếp từ bài toán nghiệp vụ (Elasticity cho tải đột biến ngắn hạn, Scalability, Performance, Idempotency/Data Integrity). Đặc tính ẩn (Implicit) như Security, Availability, Recoverability tuy không ghi rõ trong bản yêu cầu nhưng là điều kiện sống còn để hệ thống thanh toán vận hành hợp pháp và tin cậy.",
      "level": "advanced"
    },
    {
      "section": "4.2 Bài tập nâng cao · Phân loại Architectural Fitness Functions",
      "q": "Trong nền tảng Fintech, đội kiến trúc triển khai hai cơ chế kiểm chứng tự động:\n(a) Một bài kiểm tra `ArchUnit` chạy tự động trong pipeline CI mỗi khi có Pull Request để chặn tuyệt đối lớp `Controller` gọi trực tiếp `Repository` (bỏ qua tầng `Service`).\n(b) Một công cụ Chaos Engineering chạy liên tục trên production, định kỳ tắt ngẫu nhiên một pod để đo đồng thời khả năng tự phục hồi, độ trễ P99 và không mất giao dịch.\nPhân loại chính xác của (a) và (b) theo hai trục phạm vi (Atomic vs Holistic) và nhịp độ (Triggered vs Continual) là gì?",
      "options": [
        "(a) Holistic & Continual; (b) Atomic & Triggered.",
        "(a) Atomic & Triggered; (b) Holistic & Continual.",
        "(a) Atomic & Continual; (b) Holistic & Triggered.",
        "(a) Holistic & Triggered; (b) Atomic & Continual."
      ],
      "key": [
        1
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 4",
      "why": "(a) chỉ kiểm tra một khía cạnh kiến trúc đơn lẻ (quy tắc phụ thuộc tầng) và chỉ kích hoạt khi có sự kiện (Pull Request/CI build) => Atomic & Triggered.\n(b) kiểm chứng sự tương tác đồng thời của nhiều đặc tính (Resilience, Performance, Data Integrity) và chạy liên tục trên môi trường vận hành => Holistic & Continual.",
      "level": "advanced"
    },
    {
      "section": "4.3 Bài tập nâng cao · Domain vs Technical Partitioning",
      "q": "Hệ thống Hồ sơ Bệnh án Điện tử (EMR) của một chuỗi bệnh viện có tần suất thay đổi nghiệp vụ rất cao theo từng chuyên khoa (Khám ngoại trú, Dược, Xét nghiệm, Thanh toán BHYT), và mỗi thay đổi thường đòi hỏi sửa đồng bộ cả giao diện, xử lý nghiệp vụ và lược đồ dữ liệu của riêng khoa đó. Nếu chuyển từ **Technical Partitioning** (phân tầng Presentation / Business / Persistence) sang **Domain Partitioning** (phân vùng theo từng khoa), hệ quả chính xác nhất là gì?",
      "options": [
        "Giảm mạnh sự phối hợp liên nhóm khi thay đổi quy trình một chuyên khoa vì mã nguồn nghiệp vụ liên quan nằm gọn trong một ranh giới miền, nhưng đánh đổi bằng việc có thể trùng lặp một số tiện ích kỹ thuật giữa các miền.",
        "Loại bỏ hoàn toàn nhu cầu thiết kế cơ sở dữ liệu và bảo mật vì mỗi khoa tự quản lý.",
        "Tăng sự phụ thuộc giữa tầng UI của khoa Dược và tầng DB của khoa Xét nghiệm.",
        "Bắt buộc phải viết lại toàn bộ hệ thống bằng kiến trúc Microservices mới có thể áp dụng Domain Partitioning."
      ],
      "key": [
        0
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 4",
      "why": "Domain Partitioning gom các thành phần theo luồng công việc/miền nghiệp vụ (có thể triển khai ngay trong Modular Monolith chứ không bắt buộc phải là Microservices). Khi thay đổi tập trung theo từng miền, Domain Partitioning giúp tăng tính gắn kết miền và tốc độ thay đổi, đánh đổi bằng việc cần kiểm soát sự lặp lại logic kỹ thuật chung.",
      "level": "advanced"
    },
    {
      "section": "4.4 Bài tập nâng cao · 'Least Worst Architecture' và giới hạn đặc tính",
      "q": "Ban lãnh đạo một startup y tế yêu cầu bản thiết kế kiến trúc phải đạt mức tối đa (5/5) cho tất cả 12 đặc tính: độ trễ cực thấp (<15ms), nhất quán mạnh toàn cầu, mã hóa đầu-cuối đa lớp, khả năng mở rộng vô hạn, chi phí hạ tầng tối thiểu, cực kỳ dễ bảo trì và triển khai. Dựa trên nguyên lý thiết kế đặc tính kiến trúc của Mark Richards & Neal Ford, phản hồi chuyên môn đúng đắn nhất là gì?",
      "options": [
        "Cam kết đáp ứng 5/5 cho cả 12 đặc tính bằng cách mua gói cloud đắt nhất để mọi vấn đề tự được giải quyết.",
        "Giải thích rằng các đặc tính thường mâu thuẫn nhau (ví dụ: bảo mật/mã hóa sâu làm tăng độ trễ, nhất quán mạnh cản trở tính sẵn sàng/độ trễ toàn cầu), do đó cần cùng các bên liên quan chọn ra nhóm nhỏ (thường 3–7) đặc tính quan trọng nhất để thiết kế 'kiến trúc ít tệ nhất' (least worst architecture).",
        "Chỉ chọn duy nhất 1 đặc tính (Chi phí thấp) và bỏ qua tất cả các đặc tính còn lại.",
        "Tự ý loại bỏ 8 đặc tính mà không cần thảo luận với các bên liên quan nghiệp vụ."
      ],
      "key": [
        1
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 4",
      "why": "Mỗi đặc tính kiến trúc được hỗ trợ đều làm tăng độ phức tạp và thường xung đột trực tiếp với đặc tính khác. Kiến trúc sư không bao giờ tìm được 'kiến trúc tốt nhất cho mọi tiêu chí', mà phải ưu tiên một tập nhỏ (thường tối đa ~7 đặc tính cốt lõi) để xây dựng 'least worst architecture' phù hợp nhất với mục tiêu kinh doanh.",
      "level": "advanced"
    },
    {
      "section": "4.5 Bài tập nâng cao · Thiết kế Fitness Functions định lượng",
      "q": "Để ngăn hiện tượng suy thoái kiến trúc (architectural erosion) theo thời gian trên một hệ thống thương mại điện tử đang phát triển nhanh, những tiêu chí nào sau đây là **Architectural Fitness Function** hợp lệ, khách quan và có thể tự động hóa? (Chọn tất cả đáp án đúng)",
      "options": [
        "Kiểm tra tự động bằng JDepend/ArchUnit trong CI: không tồn tại phụ thuộc vòng (cyclic dependencies) giữa các package miền và khoảng cách D của các gói lõi không vượt quá 0.30.",
        "Định kỳ mỗi phút chạy giao dịch giả lập (synthetic transaction) trên production để xác nhận độ trễ P99 của luồng đặt hàng luôn dưới 300ms.",
        "Mã nguồn của toàn hệ thống phải luôn sạch đẹp, dễ đọc và mang lại trải nghiệm tốt cho lập trình viên.",
        "Quét tự động trong pipeline build để đảm bảo 100% endpoint công khai đều có cấu hình xác thực/phân quyền và không có thư viện chứa lỗ hổng CVE mức Critical."
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 4",
      "why": "Một Fitness Function đúng chuẩn phải đưa ra đánh giá khách quan (objective integrity assessment) về một hoặc nhiều đặc tính kiến trúc (Modularity, Performance, Security) và lý tưởng nhất là đo lường/tự động hóa được. Phát biểu 'mã nguồn sạch đẹp, dễ đọc' mang tính cảm tính, không có ngưỡng đo lường khách quan.",
      "level": "advanced"
    },
    {
      "section": "5.1 Fundamental Patterns",
      "q": "Kiến trúc nào có dấu hiệu Big Ball of Mud?",
      "options": [
        "Hệ thống lớn dần qua các bản vá cục bộ đến mức khó nhận ra cấu trúc.",
        "Hệ thống tổ chức theo một lõi và các phần mở rộng độc lập.",
        "Hệ thống có một đơn vị triển khai nhưng ranh giới module rõ ràng.",
        "Hệ thống chia theo các tầng ngang có trách nhiệm xác định."
      ],
      "key": [
        0
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.1 Fundamental Patterns · trang PDF 3–4 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.1 Fundamental Patterns · trang PDF 3–4",
      "why": "Dấu hiệu quyết định là cấu trúc hỗn loạn do tăng trưởng và chỉnh sửa tùy tiện. Một hệ thống nguyên khối vẫn có thể được tổ chức tốt."
    },
    {
      "section": "5.1 Fundamental Patterns",
      "q": "Một nhóm chọn cấu trúc tổng thể, rồi chọn giải pháp cục bộ để tăng khả năng mở rộng của vài thao tác. Hai lựa chọn lần lượt là gì?",
      "options": [
        "Architecture style và architecture pattern.",
        "Architecture pattern và architecture quantum.",
        "Architecture quantum và architecture style.",
        "Architecture pattern và architecture style."
      ],
      "key": [
        0
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.1 Fundamental Patterns · trang PDF 3 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.1 Fundamental Patterns · trang PDF 3",
      "why": "Style mô tả cách tổ chức tổng thể và tương tác với kho dữ liệu. Pattern giải quyết vấn đề cụ thể bên trong cấu trúc đó."
    },
    {
      "section": "5.1 Fundamental Patterns",
      "q": "Ví dụ nào thể hiện bước chuyển từ unitary sang client/server?",
      "options": [
        "Ứng dụng desktop tách hai hàm trong cùng một tiến trình.",
        "Ứng dụng chạy trên một máy và tổ chức mã theo nghiệp vụ.",
        "Ứng dụng nguyên khối đổi tên một tầng thành tầng dữ liệu.",
        "Ứng dụng desktop giao tác vụ dữ liệu cho một máy chủ riêng qua mạng."
      ],
      "key": [
        3
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.1 Fundamental Patterns · trang PDF 5–6 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.1 Fundamental Patterns · trang PDF 5–6",
      "why": "Unitary gắn phần cứng và phần mềm trong cùng hệ thống. Client/server phân vai cho các bên giao tiếp, như desktop và database server."
    },
    {
      "section": "5.2 Monolithic Versus Distributed Architectures",
      "q": "Dấu hiệu trực tiếp để nhận biết kiến trúc phân tán trong bài giảng là gì?",
      "options": [
        "Nhiều module biên dịch cùng tạo thành một đơn vị triển khai.",
        "Nhiều đơn vị triển khai giao tiếp qua cơ chế truy cập từ xa.",
        "Nhiều lớp nghiệp vụ gọi nhau trong một không gian địa chỉ.",
        "Nhiều tầng logic được đóng gói cùng một ứng dụng."
      ],
      "key": [
        1
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.2 Monolithic Versus Distributed Architectures · trang PDF 7–10 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.2 Monolithic Versus Distributed Architectures · trang PDF 7–10",
      "why": "Ranh giới triển khai và lời gọi từ xa tạo khác biệt. Vì vậy độ tin cậy và độ trễ mạng trở thành vấn đề thiết kế."
    },
    {
      "section": "5.2 Monolithic Versus Distributed Architectures",
      "q": "Những cách suy luận nào mắc ngộ nhận về mạng phân tán?",
      "options": [
        "Khi mạng gián đoạn, cần cân nhắc timeout hoặc circuit breaker.",
        "Đã có VPN nên có thể mặc định mọi trao đổi nội bộ đều an toàn.",
        "Dữ liệu truyền giữa các dịch vụ cần được giới hạn để tiết kiệm băng thông.",
        "Lời gọi từ xa có thể thay cho lời gọi nội bộ mà không cần xét độ trễ."
      ],
      "key": [
        1,
        3
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.2 Monolithic Versus Distributed Architectures · trang PDF 9–12 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.2 Monolithic Versus Distributed Architectures · trang PDF 9–12",
      "why": "Hai ngộ nhận là mạng an toàn và độ trễ bằng không. Hai biện pháp còn lại thừa nhận giới hạn băng thông và độ tin cậy."
    },
    {
      "section": "5.2 Monolithic Versus Distributed Architectures",
      "q": "Hai nhận định nào phân biệt đúng các ngộ nhận thường bị nhầm lẫn?",
      "options": [
        "Xem cấu hình đường truyền luôn cố định liên quan đến giả định topology bất biến.",
        "Xem thiết bị từ nhiều nhà cung cấp là giống nhau liên quan đến giả định một quản trị viên.",
        "Coi chi phí vận chuyển bằng không đồng nghĩa với coi độ trễ bằng không.",
        "Gửi dư dữ liệu liên quan đến giả định băng thông vô hạn."
      ],
      "key": [
        0,
        3
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.2 Monolithic Versus Distributed Architectures · trang PDF 9–16 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.2 Monolithic Versus Distributed Architectures · trang PDF 9–16",
      "why": "Băng thông, topology, tính đồng nhất, số quản trị viên, độ trễ và chi phí là các khía cạnh riêng của mạng phân tán."
    },
    {
      "section": "5.2 Monolithic Versus Distributed Architectures",
      "q": "Những giả định nào cần được xem xét lại khi một ứng dụng chạy trên hạ tầng của nhiều nhà cung cấp?",
      "options": [
        "Chi phí vận chuyển dữ liệu cần được xem xét riêng với độ trễ.",
        "Thay đổi topology có thể làm một số dịch vụ bị timeout.",
        "Các thiết bị mạng có đặc tính đồng nhất.",
        "Chỉ cần phối hợp với một quản trị viên mạng."
      ],
      "key": [
        2,
        3
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.2 Monolithic Versus Distributed Architectures · trang PDF 13–16 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.2 Monolithic Versus Distributed Architectures · trang PDF 13–16",
      "why": "Tính đồng nhất và một quản trị viên duy nhất là hai ngộ nhận. Topology thay đổi và chi phí truyền là các vấn đề có thực cần tính đến."
    },
    {
      "section": "5.2 Monolithic Versus Distributed Architectures",
      "q": "Một yêu cầu lỗi sau khi đi qua nhiều dịch vụ. Vì sao phân tích nguyên nhân khó hơn ở hệ thống nguyên khối?",
      "options": [
        "Giao dịch phân tán tự động loại bỏ thông tin phiên bản hợp đồng.",
        "Mỗi lời gọi từ xa luôn tạo ra cùng một lỗi ở mọi dịch vụ.",
        "Dấu vết nằm rải rác trong log của nhiều đơn vị chạy.",
        "Mọi dịch vụ ghi chung một log nên mất ranh giới giao dịch."
      ],
      "key": [
        2
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.2 Monolithic Versus Distributed Architectures · trang PDF 17–18 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.2 Monolithic Versus Distributed Architectures · trang PDF 17–18",
      "why": "Distributed logging làm việc lần theo cùng một yêu cầu khó hơn. Giao dịch phân tán và quản lý phiên bản hợp đồng là những vấn đề khác được liệt kê riêng."
    },
    {
      "section": "5.3 Layered Architecture Style",
      "q": "Khi một thay đổi nghiệp vụ phải sửa cả presentation, business và persistence, hiện tượng này phù hợp với cách phân hoạch nào?",
      "options": [
        "Phân hoạch miền, mỗi tầng sở hữu trọn một miền nghiệp vụ.",
        "Phân hoạch kỹ thuật, mỗi tầng nhóm mã cùng vai trò.",
        "Phân hoạch dữ liệu, mỗi tầng tương đương một bảng.",
        "Phân hoạch vật lý, mỗi tầng bắt buộc có một máy riêng."
      ],
      "key": [
        1
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.3 Layered Architecture Style · trang PDF 19–24 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.3 Layered Architecture Style · trang PDF 19–24",
      "why": "Trong layered architecture, một miền nghiệp vụ có thể trải qua nhiều tầng kỹ thuật. Các tầng logic cũng có thể được gộp khi triển khai."
    },
    {
      "section": "5.3 Layered Architecture Style",
      "q": "Phát biểu nào phân biệt chính xác closed layer với architecture sinkhole?",
      "options": [
        "Closed layer nói về máy triển khai, còn sinkhole nói về số tầng logic.",
        "Closed layer chỉ chuyển tiếp, còn sinkhole yêu cầu xử lý ở từng tầng.",
        "Closed layer cho bỏ qua tầng, còn sinkhole bắt buộc tách cơ sở dữ liệu.",
        "Closed layer quy định đường đi, còn sinkhole xuất hiện khi nhiều tầng chỉ chuyển tiếp."
      ],
      "key": [
        3
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.3 Layered Architecture Style · trang PDF 25–29 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.3 Layered Architecture Style · trang PDF 25–29",
      "why": "Ràng buộc đi qua tầng hỗ trợ cô lập. Vấn đề sinkhole nằm ở việc đi qua nhiều tầng mà thiếu xử lý có ý nghĩa."
    },
    {
      "section": "5.3 Layered Architecture Style",
      "q": "Trong hình mở rộng kiến trúc tầng, nhóm xử lý các đối tượng dùng chung ở tầng business theo cách nào?",
      "options": [
        "Thay mỗi đối tượng dùng chung bằng một pipe một chiều.",
        "Triển khai riêng một cơ sở dữ liệu cho mỗi đối tượng.",
        "Bổ sung một tầng services để tổ chức phần dùng chung.",
        "Chuyển mọi đối tượng dùng chung sang tầng presentation."
      ],
      "key": [
        2
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.3 Layered Architecture Style · trang PDF 27–30 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.3 Layered Architecture Style · trang PDF 27–30",
      "why": "Hình so sánh cách đặt đối tượng dùng chung trong business với việc thêm services layer. Đây là điều chỉnh ranh giới tầng."
    },
    {
      "section": "5.4 Pipeline Architecture Style",
      "q": "Theo hai bảng xếp hạng của bài giảng, đặc tính nào pipeline được đánh giá cao hơn layered?",
      "options": [
        "Modularity.",
        "Scalability.",
        "Simplicity.",
        "Elasticity."
      ],
      "key": [
        0
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.3 và 5.4, bảng Architecture Characteristics Ratings · trang PDF 30 và 35 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.3 và 4.4, bảng Architecture Characteristics Ratings · trang PDF 30 và 35",
      "why": "Pipeline đạt 3 sao modularity, layered 1 sao. Hai bảng cho cùng mức ở elasticity, simplicity và scalability."
    },
    {
      "section": "5.4 Pipeline Architecture Style",
      "q": "Trong pipeline, đâu là các đặc điểm của pipe điển hình?",
      "options": [
        "Pipe kết thúc luồng bằng cách lưu kết quả vào cơ sở dữ liệu.",
        "Dữ liệu truyền theo một chiều giữa hai filter.",
        "Pipe quyết định dữ liệu có đạt tiêu chí lọc hay không.",
        "Kết nối thường là điểm đến điểm để hỗ trợ hiệu năng."
      ],
      "key": [
        1,
        3
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.4 Pipeline Architecture Style · trang PDF 31–33 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.4 Pipeline Architecture Style · trang PDF 31–33",
      "why": "Pipe vận chuyển dữ liệu. Kiểm tra tiêu chí thuộc tester, còn lưu hoặc hiển thị kết quả ở cuối luồng thuộc consumer."
    },
    {
      "section": "5.4 Pipeline Architecture Style",
      "q": "Một bước đọc dữ liệu, kiểm tra điều kiện rồi chỉ chuyển tiếp bản ghi đạt điều kiện. Nó đóng vai trò nào?",
      "options": [
        "Tester.",
        "Transformer.",
        "Consumer.",
        "Producer."
      ],
      "key": [
        0
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.4 Pipeline Architecture Style · trang PDF 33–34 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.4 Pipeline Architecture Style · trang PDF 33–34",
      "why": "Tester quyết định có xuất dữ liệu dựa trên điều kiện. Transformer thiên về biến đổi, producer mở đầu và consumer kết thúc luồng."
    },
    {
      "section": "5.4 Pipeline Architecture Style",
      "q": "Trong một chuỗi shell kiểu Unix, bước đầu chỉ phát dữ liệu, bước giữa đổi dạng và bước cuối hiển thị kết quả. Dãy vai trò tương ứng là gì?",
      "options": [
        "Consumer → tester → producer.",
        "Producer → consumer → transformer.",
        "Tester → transformer → producer.",
        "Producer → transformer → consumer."
      ],
      "key": [
        3
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.4 Pipeline Architecture Style · trang PDF 33–34 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.4 Pipeline Architecture Style · trang PDF 33–34",
      "why": "Producer mở luồng, transformer chuyển đổi dữ liệu và consumer kết thúc luồng. Shell Unix là ví dụ pipeline của bài giảng."
    },
    {
      "section": "5.5 Microkernel Architecture Style",
      "q": "Trong microkernel, chức năng xử lý chuyên biệt cần bổ sung mà ít tác động lõi nên đặt ở đâu?",
      "options": [
        "Một bản sao của core system cho mỗi tính năng.",
        "Một lớp trong giao diện dùng chung cho mọi plug-in.",
        "Một plug-in thành phần, giao tiếp với core system.",
        "Một phần bắt buộc của cơ sở dữ liệu trung tâm."
      ],
      "key": [
        2
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.5 Microkernel Architecture Style · trang PDF 36–42 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.5 Microkernel Architecture Style · trang PDF 36–42",
      "why": "Plug-in đóng gói xử lý chuyên biệt hoặc tùy chỉnh. Lõi cung cấp phần chung và có thể được tổ chức theo nhiều cách."
    },
    {
      "section": "5.5 Microkernel Architecture Style",
      "q": "Những lựa chọn triển khai nào được nêu cho microkernel?",
      "options": [
        "Đóng gói plug-in dưới dạng thư viện như JAR hoặc DLL.",
        "Tổ chức core system theo layered architecture.",
        "Bắt buộc mỗi plug-in có một REST endpoint công khai.",
        "Bắt buộc triển khai UI trong cùng tiến trình với lõi."
      ],
      "key": [
        0,
        1
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.5 Microkernel Architecture Style · trang PDF 38–42 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.5 Microkernel Architecture Style · trang PDF 38–42",
      "why": "Cấu trúc bên trong lõi và cách đóng gói plug-in có nhiều biến thể. Bài còn nêu UI riêng và giao tiếp qua lời gọi trực tiếp."
    },
    {
      "section": "5.5 Microkernel Architecture Style",
      "q": "Thay lời gọi trực tiếp đến plug-in bằng REST hoặc messaging có thể dẫn đến những hệ quả nào?",
      "options": [
        "Tăng độ phức tạp và chi phí triển khai.",
        "Tăng khả năng tách rời và mở rộng thành phần.",
        "Buộc mọi thay đổi cơ sở dữ liệu trung tâm phải sửa từng plug-in.",
        "Buộc phần mở rộng và lõi chạy chung một không gian địa chỉ."
      ],
      "key": [
        0,
        1
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.5 Microkernel Architecture Style · trang PDF 41–45 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.5 Microkernel Architecture Style · trang PDF 41–45",
      "why": "Truy cập từ xa có thể hỗ trợ mở rộng và giao tiếp bất đồng bộ, nhưng gây khó khăn khi triển khai sản phẩm tại chỗ. Thay đổi kho trung tâm nên được cô lập tại lõi."
    },
    {
      "section": "5.5 Microkernel Architecture Style",
      "q": "Lõi cần tìm plug-in, sau đó xác định dữ liệu gửi vào và nhận lại. Hai cơ chế nào phục vụ hai nhu cầu theo đúng thứ tự?",
      "options": [
        "Data store rồi registry.",
        "Registry rồi contract.",
        "Registry rồi data store.",
        "Contract rồi registry."
      ],
      "key": [
        1
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.5 Microkernel Architecture Style · trang PDF 46–48 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.5 Microkernel Architecture Style · trang PDF 46–48",
      "why": "Registry chỉ ra plug-in có sẵn và cách tiếp cận. Contract quy định hành vi cùng dữ liệu đầu vào, đầu ra."
    },
    {
      "section": "5.5 Microkernel Architecture Style",
      "q": "Theo bảng xếp hạng microkernel, nhận xét nào đúng?",
      "options": [
        "Có nhiều quantum và đạt mức cao nhất về fault tolerance.",
        "Có một quantum và đạt mức cao nhất về elasticity.",
        "Có nhiều quantum và chỉ phân hoạch theo kỹ thuật.",
        "Có một quantum và có thể phân hoạch theo miền lẫn kỹ thuật."
      ],
      "key": [
        3
      ],
      "source": "Chapter5-1_2025.pdf · Chương 5. Architectural Styles · Mục 5.5 Microkernel Architecture Style · trang PDF 49 Đối chiếu: Chapter4_2025.pdf · Chương 4. Architectural Styles · Mục 4.5 Microkernel Architecture Style · trang PDF 49",
      "why": "Bảng ghi một quantum, kiểu phân hoạch domain and technical. Elasticity và fault tolerance đều được chấm một sao."
    },
    {
      "section": "5.6 Introduction to Services Computing",
      "q": "Trong hai khái niệm service và microservice, điều kiện nào đặc trưng hơn cho microservice theo định nghĩa ở đây?",
      "options": [
        "Được triển khai riêng để thực hiện bất kỳ chức năng hạ tầng nào.",
        "Phục vụ một mục đích và sở hữu dữ liệu trong bounded context.",
        "Bao trùm phần lớn chức năng miền và thường dùng chung dữ liệu.",
        "Chỉ cung cấp một giao diện từ xa cho nhiều miền nghiệp vụ."
      ],
      "key": [
        1
      ],
      "source": "Chapter5-2_2025.pdf · Chương 5. Architectural Styles · Mục 5.6 Introduction to Services Computing · trang PDF 3–5",
      "why": "Đơn vị triển khai riêng là đặc điểm chung của service. Phạm vi một mục đích và quyền sở hữu dữ liệu làm rõ định nghĩa microservice."
    },
    {
      "section": "5.6 Introduction to Services Computing",
      "q": "Những cặp nào ghép đúng kiểu dịch vụ với đặc điểm trong bài?",
      "options": [
        "Enterprise/business service trong SOA — hạt thô, hướng đến tích hợp toàn doanh nghiệp.",
        "Domain service trong service-based — thường rất nhỏ và liên tục gọi dịch vụ miền khác.",
        "Microservice — bao trùm phần lớn miền và mặc định chia sẻ dữ liệu với miền khác.",
        "Event processor — phát hoặc phản ứng với sự kiện, thường giao tiếp bất đồng bộ."
      ],
      "key": [
        0,
        3
      ],
      "source": "Chapter5-2_2025.pdf · Chương 5. Architectural Styles · Mục 5.6 Introduction to Services Computing · trang PDF 5–6",
      "why": "Hai mô tả sai đã đổi đặc điểm của microservice và domain service. Slide đồng thời phân biệt hai kiểu này với event processor và enterprise service."
    },
    {
      "section": "5.7 Service-based Architecture Style",
      "q": "Topology cơ bản của service-based architecture trong bài giảng gồm những gì?",
      "options": [
        "Một pipeline các dịch vụ, mỗi dịch vụ sở hữu riêng cơ sở dữ liệu.",
        "Một UI nguyên khối, các dịch vụ cùng tiến trình và một kho dữ liệu cho mỗi lớp.",
        "UI triển khai riêng, các dịch vụ miền hạt thô truy cập từ xa và cơ sở dữ liệu chung.",
        "UI gắn vào từng plug-in, một lõi trung tâm và registry cho dịch vụ."
      ],
      "key": [
        2
      ],
      "source": "Chapter5-2_2025.pdf · Chương 5. Architectural Styles · Mục 5.7 Service-based Architecture Style · trang PDF 8–13",
      "why": "Mô hình cơ bản dùng các đơn vị dịch vụ miền triển khai riêng với database thường được chia sẻ. Có thể thêm gateway hoặc biến đổi cách phân chia UI và database."
    },
    {
      "section": "5.7 Service-based Architecture Style",
      "q": "Khi một domain service cần nhiều instance, nhận xét nào đúng?",
      "options": [
        "Thường cần cân bằng tải giữa giao diện và các instance.",
        "Bổ sung instance yêu cầu thay REST bằng SOAP cho mọi lời gọi.",
        "Bản sao dịch vụ khiến cấu trúc chuyển thành nguyên khối.",
        "Số instance buộc phải bằng số cơ sở dữ liệu riêng của dịch vụ."
      ],
      "key": [
        0
      ],
      "source": "Chapter5-2_2025.pdf · Chương 5. Architectural Styles · Mục 5.7 Service-based Architecture Style · trang PDF 9–10",
      "why": "Số instance có thể tăng vì tải, thông lượng hoặc chịu lỗi. Cách phân phối yêu cầu là vấn đề trực tiếp phát sinh."
    },
    {
      "section": "5.7 Service-based Architecture Style",
      "q": "Các lựa chọn nào xuất hiện trong thiết kế giao dịch và truy cập dữ liệu của service-based architecture?",
      "options": [
        "Dùng giao dịch ACID bên trong một domain service hạt thô.",
        "Mọi giao dịch trong một domain service phải thực hiện dưới dạng saga.",
        "Mỗi thao tác trên thực thể phải được triển khai thành dịch vụ độc lập.",
        "Chia các lớp thực thể dữ liệu vào nhiều thư viện dùng chung."
      ],
      "key": [
        0,
        3
      ],
      "source": "Chapter5-2_2025.pdf · Chương 5. Architectural Styles · Mục 5.7 Service-based Architecture Style · trang PDF 15–17",
      "why": "Ranh giới miền hạt thô giúp giữ giao dịch cục bộ. Hai hình so sánh một thư viện thực thể chung với nhiều thư viện chia nhỏ."
    },
    {
      "section": "5.7 Service-based Architecture Style",
      "q": "Hệ thống tái chế thiết bị điện tử đã áp dụng biến thể nào?",
      "options": [
        "Tách một database cho mỗi yêu cầu tái chế và dùng cùng một dịch vụ xử lý.",
        "Dùng một dịch vụ cho mọi miền và một database riêng cho từng giao diện.",
        "Giữ tất cả dịch vụ trong một tiến trình và chỉ tách giao diện bên ngoài.",
        "Tách dịch vụ và giao diện theo miền, dùng hai cơ sở dữ liệu cho hoạt động ngoài và nội bộ."
      ],
      "key": [
        3
      ],
      "source": "Chapter5-2_2025.pdf · Chương 5. Architectural Styles · Mục 5.7 Service-based Architecture Style · trang PDF 18–23",
      "why": "Trường hợp minh họa cho thấy UI và database có thể phân chia khác topology cơ bản trong khi dịch vụ vẫn bám theo miền."
    },
    {
      "section": "5.7 Service-based Architecture Style",
      "q": "Vì sao service-based phù hợp khi nhóm muốn giữ giao dịch ACID trong miền và giảm phức tạp giao tiếp?",
      "options": [
        "Dịch vụ miền hạt thô gom được các thao tác cần phối hợp.",
        "Toàn bộ dữ liệu bắt buộc nằm trong bộ nhớ của mỗi dịch vụ.",
        "Mọi chức năng cùng chạy trong một tiến trình với giao diện.",
        "Mỗi thao tác nhỏ có thể triển khai và cam kết ở một miền riêng."
      ],
      "key": [
        0
      ],
      "source": "Chapter5-2_2025.pdf · Chương 5. Architectural Styles · Mục 5.7 Service-based Architecture Style · trang PDF 22–24",
      "why": "Cách chia hạt thô hỗ trợ tính mô-đun mà hạn chế giao tiếp giữa quá nhiều dịch vụ nhỏ. Đổi lại, khả năng co giãn từng phần có thể thấp hơn."
    },
    {
      "section": "5.8 Microservices Architecture Style",
      "q": "Khi tách một microservice quá nhỏ, dấu hiệu nào gợi ý cần xem lại ranh giới?",
      "options": [
        "Dịch vụ có một hành vi nghiệp vụ rõ và tự sở hữu dữ liệu.",
        "Phải thêm nhiều liên kết để nối lại các phần cùng thực hiện một hành vi nghiệp vụ.",
        "Dịch vụ chạy trong tiến trình riêng bằng container.",
        "Nhóm nhận diện được các thực thể thường cùng tham gia giao dịch."
      ],
      "key": [
        1
      ],
      "source": "Chapter5-2_2025.pdf · Chương 5. Architectural Styles · Mục 5.8 Microservices Architecture Style · trang PDF 25–31",
      "why": "Ranh giới nên xét mục đích, giao dịch và nhu cầu phối hợp thực tế. Tách nhỏ rồi nối lại có thể tạo chi phí giao tiếp không cần thiết."
    },
    {
      "section": "5.8 Microservices Architecture Style",
      "q": "Những lựa chọn nào phù hợp với bounded context của microservice?",
      "options": [
        "Bắt buộc có API gateway thì dữ liệu của dịch vụ mới được cô lập.",
        "Dùng chung bảng dữ liệu để dịch vụ khác ghi trực tiếp khi cần.",
        "Tránh dùng schema chung làm điểm tích hợp giữa các dịch vụ.",
        "Đưa các lớp, thành phần con và dữ liệu cần thiết vào phạm vi dịch vụ."
      ],
      "key": [
        2,
        3
      ],
      "source": "Chapter5-2_2025.pdf · Chương 5. Architectural Styles · Mục 5.8 Microservices Architecture Style · trang PDF 28–32",
      "why": "Data isolation hạn chế coupling qua dữ liệu. API layer thường hữu ích nhưng là thành phần tùy chọn."
    },
    {
      "section": "5.8 Microservices Architecture Style",
      "q": "Mục tiêu chính của sidecar kết hợp service mesh trong các hình minh họa là gì?",
      "options": [
        "Chuyển các quy tắc miền của từng dịch vụ vào gateway.",
        "Gom dữ liệu nghiệp vụ của các dịch vụ vào một schema chung.",
        "Tách xử lý vận hành khỏi nghiệp vụ và cung cấp góc nhìn vận hành trên nhiều dịch vụ.",
        "Thay mọi dịch vụ bằng một mediator sở hữu toàn bộ workflow."
      ],
      "key": [
        2
      ],
      "source": "Chapter5-2_2025.pdf · Chương 5. Architectural Styles · Mục 5.8 Microservices Architecture Style · trang PDF 33–38",
      "why": "Sidecar chứa phần vận hành dùng chung. Các sidecar tạo thành mesh, hỗ trợ quản lý thống nhất những việc như logging và monitoring."
    },
    {
      "section": "5.8 Microservices Architecture Style",
      "q": "Nhận xét nào đúng về giao diện và giao tiếp trong microservices?",
      "options": [
        "Chọn microservices đồng nghĩa mọi UI phải nằm trong từng bounded context.",
        "Dùng nhiều stack công nghệ khiến các dịch vụ chỉ có thể trao đổi qua database.",
        "Có thể dùng UI nguyên khối hoặc micro-frontend.",
        "Các dịch vụ có thể dùng stack khác nhau nhưng phải biết hoặc khám phá giao thức gọi."
      ],
      "key": [
        2,
        3
      ],
      "source": "Chapter5-2_2025.pdf · Chương 5. Architectural Styles · Mục 5.8 Microservices Architecture Style · trang PDF 39–42",
      "why": "Bài giảng tách cách tổ chức frontend khỏi khả năng liên tác. Heterogeneous nói về stack, protocol-aware nói về giao thức."
    },
    {
      "section": "5.8 Microservices Architecture Style",
      "q": "Khi cần một đầu mối điều phối một workflow cụ thể qua nhiều dịch vụ, lựa chọn nào phù hợp?",
      "options": [
        "Dùng chung schema để thay cho việc điều phối trình tự.",
        "Dùng choreography rồi giao mọi quyết định cho một trung tâm toàn cục.",
        "Dùng mediator cục bộ cho workflow cần orchestration.",
        "Đặt sidecar làm chủ mọi quyết định nghiệp vụ của hệ thống."
      ],
      "key": [
        2
      ],
      "source": "Chapter5-2_2025.pdf · Chương 5. Architectural Styles · Mục 5.8 Microservices Architecture Style · trang PDF 43–45",
      "why": "Choreography để các dịch vụ tự phối hợp và khiến xử lý lỗi phức tạp hơn. Orchestration có thể dùng mediator cục bộ."
    },
    {
      "section": "5.8 Microservices Architecture Style",
      "q": "Trong saga ở ví dụ, bước đầu đã thành công nhưng bước sau thất bại. Mediator cần làm gì?",
      "options": [
        "Đánh dấu toàn bộ giao dịch hoàn thành vì bước đầu đã thành công.",
        "Gửi yêu cầu bù trừ đến những phần đã hoàn thành thành công.",
        "Chờ cơ sở dữ liệu chung tự rollback mọi dịch vụ.",
        "Gửi yêu cầu bù trừ chỉ đến bước chưa thực hiện."
      ],
      "key": [
        1
      ],
      "source": "Chapter5-2_2025.pdf · Chương 5. Architectural Styles · Mục 5.8 Microservices Architecture Style · trang PDF 48–51",
      "why": "Các dịch vụ đã hoàn tất phần giao dịch riêng. Mediator phối hợp hành động bù trừ để xử lý kết quả dở dang."
    },
    {
      "section": "5.8 Microservices Architecture Style",
      "q": "Trong bảng xếp hạng microservices, cặp nào cùng đạt 5 sao?",
      "options": [
        "Simplicity và scalability.",
        "Performance và reliability.",
        "Deployability và testability.",
        "Elasticity và modularity."
      ],
      "key": [
        3
      ],
      "source": "Chapter5-2_2025.pdf · Chương 5. Architectural Styles · Mục 5.8 Microservices Architecture Style · trang PDF 52",
      "why": "Elasticity, modularity, scalability và evolutionary đạt 5 sao. Deployability và testability đạt 4 sao, performance 2 sao, simplicity 1 sao."
    },
    {
      "section": "5.8 Event-Driven Architecture Style",
      "q": "Một quy trình sự kiện cần một thành phần quyết định thứ tự và chỉ đạo các bước xử lý. Topology nào phù hợp nhất?",
      "options": [
        "Mediator với một event mediator điều phối workflow.",
        "Broker với bộ định tuyến chỉ phát sự kiện cho bên đăng ký.",
        "Broker với các processor tự thông báo kết quả.",
        "Pipeline với mỗi filter tự chọn toàn bộ workflow."
      ],
      "key": [
        0
      ],
      "source": "Chapter5-3_2025.pdf · Chương 5. Architectural Styles · Mục 5.8 Event-Driven Architecture Style · trang PDF 3–5",
      "why": "Mediator tập trung quyền điều phối quy trình. Broker phân tán phản ứng cho các processor."
    },
    {
      "section": "5.8 Event-Driven Architecture Style",
      "q": "Những nhận định nào đúng với broker topology?",
      "options": [
        "Xử lý lỗi toàn quy trình khó vì thiếu đầu mối điều khiển chung.",
        "Processor bắt buộc biết mọi bên sẽ tiếp tục xử lý sự kiện.",
        "Các event processor có thể độc lập và ít phụ thuộc nhau.",
        "Broker phải ra lệnh chi tiết cho từng bước của quy trình."
      ],
      "key": [
        0,
        2
      ],
      "source": "Chapter5-3_2025.pdf · Chương 5. Architectural Styles · Mục 5.8 Event-Driven Architecture Style · trang PDF 11–13",
      "why": "Broker phân phối sự kiện, còn processor phản ứng và phát sự kiện tiếp. Tính tách rời đánh đổi với khả năng kiểm soát luồng tổng thể."
    },
    {
      "section": "5.8 Event-Driven Architecture Style",
      "q": "Một workflow bất đồng bộ cần xử lý lỗi mà vẫn duy trì luồng sự kiện. Thành phần nào được nêu trong workflow event pattern?",
      "options": [
        "Data reader.",
        "Workflow processor.",
        "Plug-in registry.",
        "Deployment manager."
      ],
      "key": [
        1
      ],
      "source": "Chapter5-3_2025.pdf · Chương 5. Architectural Styles · Mục 5.8 Event-Driven Architecture Style · trang PDF 15–18",
      "why": "Workflow processor tham gia xử lý tình huống lỗi trong luồng bất đồng bộ. Registry, deployment manager và data reader đảm nhận nhiệm vụ khác."
    },
    {
      "section": "5.8 Event-Driven Architecture Style",
      "q": "Producer phát thông báo mà không biết có ai nhận. Sau đó một chức năng khác cần chờ phản hồi tương ứng. Hai cơ chế phù hợp lần lượt là gì?",
      "options": [
        "Client acknowledge và persistent queue.",
        "Temporary reply queue và fire-and-forget.",
        "Request–reply và broadcast.",
        "Broadcast và request–reply."
      ],
      "key": [
        3
      ],
      "source": "Chapter5-3_2025.pdf · Chương 5. Architectural Styles · Mục 5.8 Event-Driven Architecture Style · trang PDF 15–24",
      "why": "Broadcast không yêu cầu biết người nhận. Request–reply đáp ứng nhu cầu nhận kết quả dù việc vận chuyển từng thông điệp là bất đồng bộ."
    },
    {
      "section": "5.8 Event-Driven Architecture Style",
      "q": "Theo sơ đồ phòng mất dữ liệu, những cặp vị trí và biện pháp nào đúng?",
      "options": [
        "Phía nhận từ kênh — dùng client acknowledge mode.",
        "Kênh sự kiện — dùng persistent queue.",
        "Phía gửi vào kênh — dùng correlation ID thay cho xác nhận gửi.",
        "Cơ sở dữ liệu đích — dùng temporary reply queue."
      ],
      "key": [
        0,
        1
      ],
      "source": "Chapter5-3_2025.pdf · Chương 5. Architectural Styles · Mục 5.8 Event-Driven Architecture Style · trang PDF 19–20",
      "why": "Sơ đồ còn đặt synchronous send ở phía gửi và ACID transactions ở database. Correlation ID và temporary queue phục vụ ghép yêu cầu với phản hồi."
    },
    {
      "section": "5.8 Event-Driven Architecture Style",
      "q": "Một request có ID 124. Nhiều reply nằm chung trong một queue. Theo kỹ thuật correlation ID, bên chờ chọn reply nào?",
      "options": [
        "Reply có ID lớn nhất trong queue, không cần xét CID.",
        "Reply có ID riêng bằng 124, dù CID khác 124.",
        "Reply có CID bằng 124, dù ID riêng của reply khác 124.",
        "Reply ở đầu queue, vì thứ tự đến quyết định quan hệ với request."
      ],
      "key": [
        2
      ],
      "source": "Chapter5-3_2025.pdf · Chương 5. Architectural Styles · Mục 5.8 Event-Driven Architecture Style · trang PDF 23–24",
      "why": "CID liên kết reply với ID của request ban đầu. Kỹ thuật còn lại dùng địa chỉ reply-to của một queue tạm."
    },
    {
      "section": "5.8 Event-Driven Architecture Style",
      "q": "Những đánh đổi nào được nêu khi so event-based với request-based?",
      "options": [
        "Dễ áp đặt nhất quán tức thời lên mọi bên nhận hơn.",
        "Ít kiểm soát được luồng và khó chắc chắn về kết quả cuối.",
        "Giảm khả năng thích ứng khi thêm xử lý sự kiện.",
        "Khó kiểm thử và gỡ lỗi luồng xử lý hơn."
      ],
      "key": [
        1,
        3
      ],
      "source": "Chapter5-3_2025.pdf · Chương 5. Architectural Styles · Mục 5.8 Event-Driven Architecture Style · trang PDF 25–26",
      "why": "Bảng ghi nhận lợi ích về thích ứng, mở rộng và đáp ứng, đồng thời nêu eventual consistency cùng khó khăn trong kiểm soát và kiểm thử."
    },
    {
      "section": "5.9 Space-Based Architecture Style",
      "q": "Cơ chế nào giúp space-based architecture đáp ứng tải tăng đột biến?",
      "options": [
        "Cho các processing unit hoạt động song song trên dữ liệu trong bộ nhớ và thay đổi số instance.",
        "Tạo cố định một processing unit cho mỗi bảng trong cơ sở dữ liệu.",
        "Cho các processing unit chuyển tiếp tuần tự qua một pipeline duy nhất.",
        "Đưa mọi yêu cầu qua một giao dịch đồng bộ của database trung tâm."
      ],
      "key": [
        0
      ],
      "source": "Chapter5-3_2025.pdf · Chương 5. Architectural Styles · Mục 5.9 Space-Based Architecture Style · trang PDF 27–30",
      "why": "Ý tưởng tuple space dùng bộ nhớ chia sẻ phân tán. Đơn vị xử lý có thể khởi động hoặc dừng động, còn middleware điều phối chúng."
    },
    {
      "section": "5.9 Space-Based Architecture Style",
      "q": "Các cặp thành phần và trách nhiệm nào khớp với kiến trúc space-based?",
      "options": [
        "Deployment manager — khởi động hoặc dừng instance theo tải.",
        "Data grid — quyết định số instance cần khởi động theo tải.",
        "Messaging grid — chuyển yêu cầu đến processing unit đang sẵn sàng.",
        "Data writer — chọn processing unit nhận yêu cầu của người dùng."
      ],
      "key": [
        0,
        2
      ],
      "source": "Chapter5-3_2025.pdf · Chương 5. Architectural Styles · Mục 5.9 Space-Based Architecture Style · trang PDF 29–34",
      "why": "Data grid đồng bộ dữ liệu giữa các unit. Data writer nhận thông điệp cập nhật database. Điều phối yêu cầu và vòng đời instance thuộc hai thành phần khác."
    },
    {
      "section": "5.9 Space-Based Architecture Style",
      "q": "Bộ nào liệt kê đúng bốn thành phần của virtualized middleware?",
      "options": [
        "Data pump, data grid, processing grid, data reader.",
        "Messaging grid, data reader, processing grid, deployment manager.",
        "Messaging grid, data grid, processing grid, deployment manager.",
        "Messaging grid, data grid, processing unit, data writer."
      ],
      "key": [
        2
      ],
      "source": "Chapter5-3_2025.pdf · Chương 5. Architectural Styles · Mục 5.9 Space-Based Architecture Style · trang PDF 30–33",
      "why": "Ba grid và deployment manager hợp thành middleware. Processing unit chứa ứng dụng, còn reader, writer và pump phục vụ đường dữ liệu."
    },
    {
      "section": "5.9 Space-Based Architecture Style",
      "q": "Hai instance cập nhật cùng named cache trước khi bản sao kịp đồng bộ. Những yếu tố nào được liệt kê khi xét khả năng xung đột?",
      "options": [
        "Kích thước cache và độ trễ sao chép.",
        "Số instance dùng cùng cache và tốc độ cập nhật.",
        "Số hợp đồng plug-in và số tầng logic của UI.",
        "Độ dài ID của reply và kích thước queue tạm."
      ],
      "key": [
        0,
        1
      ],
      "source": "Chapter5-3_2025.pdf · Chương 5. Architectural Styles · Mục 5.9 Space-Based Architecture Style · trang PDF 32–42",
      "why": "Xung đột phát sinh trong replicated caching active/active vì cập nhật có thể chồng lấn trong thời gian sao chép. Bốn đại lượng ở hai phương án đúng là đầu vào của mô hình trên slide."
    },
    {
      "section": "5.9 Space-Based Architecture Style",
      "q": "Khi dùng distributed cache hoặc replicated cache cần controller ngoài, phần data grid có thể nằm ở đâu?",
      "options": [
        "Chỉ trong data writer ở phía cơ sở dữ liệu.",
        "Cả trong processing unit và trong virtualized middleware.",
        "Chỉ trong deployment manager quản lý vòng đời instance.",
        "Chỉ trong reverse data pump đưa dữ liệu đã lưu về cache."
      ],
      "key": [
        1
      ],
      "source": "Chapter5-3_2025.pdf · Chương 5. Architectural Styles · Mục 5.9 Space-Based Architecture Style · trang PDF 32–42",
      "why": "Với replicated cache thông thường, data grid có thể nằm trong các unit. Nhu cầu controller ngoài hoặc distributed cache làm thay đổi vị trí của chức năng này."
    },
    {
      "section": "5.9 Space-Based Architecture Style",
      "q": "Đường ghi từ processing unit đến database trong sơ đồ đi theo thứ tự nào?",
      "options": [
        "Processing unit → data pump bất đồng bộ → data writer → database.",
        "Processing unit → database → data pump → data writer.",
        "Processing unit → data reader → reverse data pump → database.",
        "Processing unit → deployment manager → data reader → database."
      ],
      "key": [
        0
      ],
      "source": "Chapter5-3_2025.pdf · Chương 5. Architectural Styles · Mục 5.9 Space-Based Architecture Style · trang PDF 35–37",
      "why": "Pump gửi dữ liệu cập nhật và writer ghi vào database. Độ trễ của đường bất đồng bộ dẫn tới nhất quán cuối giữa cache và database."
    },
    {
      "section": "5.9 Space-Based Architecture Style",
      "q": "Khi nào cần data reader đưa dữ liệu qua reverse data pump về processing unit?",
      "options": [
        "Khi toàn bộ instance của cùng named cache bị sự cố.",
        "Mỗi lần writer hoàn tất bất kỳ cập nhật nào vào database.",
        "Khi cần đọc dữ liệu lưu trữ chưa có trong replicated cache.",
        "Mỗi lần messaging grid chọn một instance sẵn sàng."
      ],
      "key": [
        0,
        2
      ],
      "source": "Chapter5-3_2025.pdf · Chương 5. Architectural Styles · Mục 5.9 Space-Based Architecture Style · trang PDF 37",
      "why": "Reader còn được gọi khi triển khai lại toàn bộ unit của cùng cache. Nó đưa dữ liệu từ database về unit khi bản trong bộ nhớ không sẵn có."
    },
    {
      "section": "5.9 Space-Based Architecture Style",
      "q": "Nhận định nào phù hợp với phạm vi sử dụng và bảng đánh giá của space-based architecture?",
      "options": [
        "Phù hợp nhất với tải cố định vì các processing unit phải giữ nguyên số lượng.",
        "Chỉ dùng được on-premises vì cache không thể nằm trong topology lai.",
        "Được chấm cao nhất về simplicity nhờ có nhiều lớp middleware.",
        "Phù hợp với tải tăng vọt, được chấm cao về elasticity và scalability."
      ],
      "key": [
        3
      ],
      "source": "Chapter5-3_2025.pdf · Chương 5. Architectural Styles · Mục 5.9 Space-Based Architecture Style · trang PDF 38–44",
      "why": "Bài giảng minh họa cả topology lai cloud/on-premises. Bảng chấm elasticity và scalability 5 sao, còn simplicity 1 sao."
    },
    {
      "section": "5.1 Bài tập nâng cao · Lựa chọn Microkernel Architecture",
      "q": "Một công ty phần mềm kế toán toàn cầu xây dựng hệ thống tính thuế thu nhập và bảo hiểm cho 50 quốc gia. Quy trình lõi (nhập chứng từ, kiểm tra hợp lệ, xuất báo cáo) rất ổn định, nhưng bộ quy tắc tính thuế của từng quốc gia thay đổi liên tục theo luật địa phương và khách hàng ở nước nào chỉ cần kích hoạt bộ quy tắc nước đó mà không muốn sửa đổi nhân hệ thống. Phong cách kiến trúc nào phù hợp nhất?",
      "options": [
        "Layered Architecture (Kiến trúc phân tầng cổ điển) với toàn bộ quy tắc 50 quốc gia nằm chung trong tầng Business.",
        "Microkernel Architecture (Kiến trúc vi nhân / Plug-in): đặt quy trình lõi ổn định trong Core System và đóng gói bộ quy tắc thuế của từng quốc gia thành các Plug-in độc lập gắn vào qua hợp đồng giao tiếp chuẩn.",
        "Space-Based Architecture với In-Memory Data Grid phân tán toàn cầu.",
        "Pipeline Architecture (Pipe-and-Filter) nối tiếp tuần tự cả 50 quốc gia cho mỗi hóa đơn."
      ],
      "key": [
        1
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 5",
      "why": "Microkernel (Plug-in) được thiết kế đặc biệt cho các ứng dụng có nhân cốt lõi ổn định nhưng tập quy tắc/tính năng mở rộng biến thiên mạnh theo vùng địa lý hoặc khách hàng (ví dụ: phần mềm thuế, bảo hiểm, IDE). Các plug-in độc lập giúp cập nhật luật từng quốc gia mà không chạm vào Core System.",
      "level": "advanced"
    },
    {
      "section": "5.2 Bài tập nâng cao · Event-Driven: Mediator vs Broker & Xử lý lỗi",
      "q": "Quy trình xử lý đơn hàng thương mại điện tử gồm chuỗi bước có điều kiện rẽ nhánh chặt chẽ: Kiểm tra tồn kho -> Giữ hạn mức thanh toán -> Tạo vận đơn -> Gửi hóa đơn; nếu bước Tạo vận đơn thất bại thì bắt buộc phải hoàn hạn mức thanh toán rồi mới nhả tồn kho theo đúng thứ tự. Khi chọn **Event-Driven Architecture**, nhận định nào sau đây là chính xác nhất?",
      "options": [
        "Nên ưu tiên Mediator Topology vì cần một bộ điều phối trung tâm kiểm soát trạng thái quy trình, thứ tự thực thi và cơ chế xử lý lỗi/bù trừ phức tạp, dù phải đánh đổi phần nào độ ghép nối và khả năng mở rộng so với Broker Topology.",
        "Nên ưu tiên Broker Topology vì Broker luôn có bộ điều phối trạng thái giao dịch tập trung mạnh hơn Mediator.",
        "Event-Driven Architecture không thể xử lý lỗi bất đồng bộ nên bắt buộc phải chuyển toàn bộ sang gọi REST đồng bộ.",
        "Chỉ cần cấu hình hàng đợi tự động xóa mọi thông điệp lỗi để hệ thống không bị tắc nghẽn."
      ],
      "key": [
        0
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 5",
      "why": "Broker Topology tối ưu cho luồng sự kiện đơn giản, tách rời cao và thông lượng lớn nhưng rất khó kiểm soát quy trình nhiều bước có rẽ nhánh và xử lý lỗi phức tạp. Mediator Topology bổ sung thành phần Event Mediator để quản lý trạng thái, thứ tự và điều phối xử lý lỗi (hoặc kết hợp Workflow Event Pattern / Dead Letter Queue), đánh đổi một phần hiệu năng và decoupling.",
      "level": "advanced"
    },
    {
      "section": "5.3 Bài tập nâng cao · Space-Based Architecture cho tải đột biến",
      "q": "Hệ thống bán vé concert quốc tế thường xuyên ghi nhận lưu lượng tăng vọt từ 500 lên 250.000 yêu cầu/giây trong 30 giây mở bán. Dù đã auto-scale hàng trăm máy chủ web, hệ thống vẫn sập vì cơ sở dữ liệu quan hệ (RDBMS) trung tâm trở thành nút thắt cổ chai ở các thao tác khóa dòng và ghi đồng thời. **Space-Based Architecture** giải quyết nút thắt này bằng cơ chế cốt lõi nào?",
      "options": [
        "Loại bỏ hoàn toàn mọi bộ nhớ đệm và tăng kích thước ổ cứng SSD của RDBMS trung tâm.",
        "Đưa trạng thái dữ liệu nóng vào bộ nhớ phân tán (In-Memory Data Grid) bên trong các Processing Unit có khả năng co giãn tức thời, tách hẳn việc đọc/ghi trực tiếp vào RDBMS và đồng bộ bất đồng bộ xuống CSDL thông qua Messaging Grid, Data Pump và Data Writer.",
        "Chuyển toàn bộ ứng dụng sang kiến trúc 3 tầng truyền thống để dễ quản lý kết nối CSDL.",
        "Ép tất cả người dùng chờ đợi tuần tự trong một luồng xử lý đơn (single-threaded) trên một máy chủ duy nhất."
      ],
      "key": [
        1
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 5",
      "why": "Space-Based Architecture loại bỏ nút thắt CSDL trung tâm bằng mô hình Tuple Space: mỗi Processing Unit chứa cả logic ứng dụng lẫn dữ liệu trong In-Memory Data Grid (được nhân bản đồng bộ giữa các node), còn dữ liệu được đẩy bất đồng bộ xuống CSDL bền vững qua Data Pump và Data Writer. Nhờ đó hệ thống đạt Elasticity và Scalability cực cao.",
      "level": "advanced"
    },
    {
      "section": "5.4 Bài tập nâng cao · Microservices: Saga Pattern & Dữ liệu phân tán",
      "q": "Một nền tảng đặt tour du lịch áp dụng Microservices gồm `FlightService`, `HotelService` và `PaymentService`, mỗi service sở hữu CSDL riêng. Khi khách đặt gói vé máy bay + khách sạn, `PaymentService` đã trừ tiền và `FlightService` đã giữ chỗ, nhưng `HotelService` báo hết phòng. Những khẳng định nào sau đây là ĐÚNG về cách xử lý giao dịch phân tán trong Microservices? (Chọn tất cả đáp án đúng)",
      "options": [
        "Nên tránh dùng giao dịch phân tán 2-Phase Commit (2PC/XA) diện rộng vì gây khóa tài nguyên, giảm tính sẵn sàng và tạo ghép nối chặt giữa các microservices.",
        "Áp dụng Saga Pattern (theo kiểu Choreography hoặc Orchestration): khi `HotelService` thất bại, hệ thống kích hoạt các giao dịch bù trừ (Compensating Transactions) như hủy chỗ bay và hoàn tiền để đạt tính nhất quán cuối cùng (Eventual Consistency).",
        "Để đơn giản hóa rollback, nên gộp cả 3 dịch vụ dùng chung một schema CSDL duy nhất và giữ nguyên kiến trúc Microservices.",
        "Khi thiết kế Compensating Transactions trong Saga, cần lưu ý bài toán ngữ nghĩa nghiệp vụ (ví dụ: hoàn tiền có thể cần xử lý idempotency hoặc ghi nhận trạng thái thất bại nếu cổng thanh toán tạm thời gián đoạn)."
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 5",
      "why": "Trong Microservices, mỗi service quản lý bounded context và dữ liệu riêng (chia sẻ chung schema là Shared Database anti-pattern phá vỡ tính tự trị và khả năng triển khai độc lập). Thay vì 2PC gây nghẽn, Saga Pattern sử dụng chuỗi giao dịch cục bộ kết hợp Compensating Transactions để đảm bảo Eventual Consistency, đồng thời phải thiết kế kỹ idempotency và xử lý lỗi bù trừ.",
      "level": "advanced"
    },
    {
      "section": "5.5 Bài tập nâng cao · Service-Based Architecture vs Microservices",
      "q": "Một công ty logistics có đội ngũ 15 kỹ sư đang muốn cải tổ hệ thống Monolith cũ (300 bảng dữ liệu) nhằm tăng tốc độ triển khai độc lập và cô lập lỗi giữa 5 mảng nghiệp vụ lớn (Kho bãi, Vận chuyển, Đơn hàng, Kế toán, Khách hàng). Công ty không có đội ngũ SRE chuyên sâu để vận hành service mesh, distributed tracing hay 40 microservices tách CSDL hoàn toàn. Những lý do nào khiến **Service-Based Architecture** là lựa chọn thực dụng hơn Microservices thuần túy trong bối cảnh này? (Chọn tất cả đáp án đúng)",
      "options": [
        "Service-Based chỉ chia thành khoảng 4–12 dịch vụ miền hạt thô (coarse-grained domain services), giảm mạnh độ phức tạp vận hành và chi phí giao tiếp mạng so với hàng chục microservices hạt mịn.",
        "Cho phép dùng chung một CSDL trung tâm (có thể phân vùng logic theo schema/bảng) trong giai đoạn chuyển đổi, tránh ngay lập tức phải giải quyết hàng loạt giao dịch phân tán phức tạp và nhân bản dữ liệu.",
        "Vẫn đạt được cải thiện đáng kể về khả năng triển khai độc lập (deployability), khả năng kiểm thử và cô lập lỗi giữa các miền lớn so với Monolith truyền thống.",
        "Service-Based Architecture tự động mang lại độ co giãn tức thời (Elasticity) ở mức 5/5 cao hơn cả Space-Based Architecture và Microservices."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 5",
      "why": "Service-Based Architecture là phương án lai thực dụng giữa Monolith và Microservices: 4–12 domain services triển khai độc lập nhưng có thể dùng chung CSDL được phân vùng hợp lý, giữ chi phí và độ phức tạp ở mức phù hợp với đội 15 kỹ sư. Tuy nhiên, nó không có Elasticity tối đa (5/5) do vẫn có thể gặp giới hạn ở CSDL dùng chung.",
      "level": "advanced"
    },
    {
      "section": "7.1 Architecture Decision Anti-Patterns",
      "q": "Kiến trúc sư sợ chọn sai nên trì hoãn đến mức nhóm không thể tiếp tục. Cách xử lý nào phù hợp nhất?",
      "options": [
        "Chốt ngay khi nhận yêu cầu đầu tiên dù chưa có thông tin xác minh.",
        "Để mỗi nhóm tự chọn rồi thống nhất sau khi đã triển khai.",
        "Tiếp tục phân tích cho đến khi loại trừ được mọi khả năng sai.",
        "Chốt khi đủ căn cứ để kiểm chứng và trước khi cản tiến độ của nhóm."
      ],
      "key": [
        3
      ],
      "source": "Chapter7_SA_2025.pdf · Chương 7. Architecture Decision · Mục 7.1 Architecture Decision Anti-Patterns · trang PDF 4",
      "why": "Covering Your Assets xuất phát từ nỗi sợ quyết định sai. Last responsible moment cân bằng nhu cầu có thông tin với tiến độ phát triển."
    },
    {
      "section": "7.1 Architecture Decision Anti-Patterns",
      "q": "Quyết định tách nguyên khối bị đem ra tranh luận lại vì không ai nhớ lý do. Những việc nào giải quyết đúng vấn đề?",
      "options": [
        "Chỉ ghi danh sách các đơn vị triển khai sau khi tách.",
        "Ghi cả lý do kỹ thuật lẫn giá trị nghiệp vụ của lựa chọn.",
        "Liên hệ lợi ích kỳ vọng với số đo như thời gian từ phát triển đến phát hành.",
        "Mỗi lần có tranh luận lại tổ chức biểu quyết mà bỏ qua lý do cũ."
      ],
      "key": [
        1,
        2
      ],
      "source": "Chapter7_SA_2025.pdf · Chương 7. Architecture Decision · Mục 7.1 Architecture Decision Anti-Patterns · trang PDF 5–12",
      "why": "Groundhog Day phát sinh khi thiếu căn cứ cho quyết định. Số đo giúp kiểm tra giá trị nghiệp vụ mà lý do kỹ thuật hướng tới."
    },
    {
      "section": "7.1 Architecture Decision Anti-Patterns",
      "q": "Nhóm triển khai sai vì thành viên mới không tìm thấy quyết định trong chuỗi email. Cách khắc phục nào đúng?",
      "options": [
        "Chỉ thông báo miệng để mọi bên có cơ hội hỏi lại.",
        "Ghi quyết định vào hồ sơ có thể tra cứu và báo cho bên liên quan.",
        "Gửi lại nguyên chuỗi email cho toàn tổ chức mỗi khi tuyển người.",
        "Ghi quyết định trong tiêu đề email để thay cho hồ sơ riêng."
      ],
      "key": [
        1
      ],
      "source": "Chapter7_SA_2025.pdf · Chương 7. Architecture Decision · Mục 7.1 Architecture Decision Anti-Patterns · trang PDF 13",
      "why": "Email thích hợp để thông báo. Một nguồn lưu quyết định bên ngoài email giúp người tham gia sau truy lại nội dung."
    },
    {
      "section": "7.2 Architecturally Significant",
      "q": "Khi nào việc chọn một công nghệ cụ thể là quyết định có ý nghĩa kiến trúc?",
      "options": [
        "Khi công nghệ lần đầu được dùng, bất kể ảnh hưởng cấu trúc.",
        "Khi nhiều người quen dùng nó, dù không tác động thuộc tính chất lượng.",
        "Khi nó tác động trực tiếp đến đặc tính trọng yếu, chẳng hạn hiệu năng.",
        "Khi tên công nghệ xuất hiện trong danh mục tham khảo của nhóm."
      ],
      "key": [
        2
      ],
      "source": "Chapter7_SA_2025.pdf · Chương 7. Architecture Decision · Mục 7.2 Architecturally Significant · trang PDF 14–15",
      "why": "Tiêu chí là tác động đến cấu trúc, đặc tính, phụ thuộc, giao diện hoặc kỹ thuật xây dựng. Nhãn “công nghệ” không tự quyết định mức độ quan trọng."
    },
    {
      "section": "7.3 Architecture Decision Records (ADRs)",
      "q": "ADR trong ví dụ tách hub phải giúp người đọc trả lời được những câu hỏi nào?",
      "options": [
        "Mỗi bước cài đặt broker được giao cho lập trình viên nào?",
        "Mọi email trao đổi đã được sao chép đầy đủ theo thứ tự chưa?",
        "Nhóm đứng trước những lựa chọn nào và đã chọn phương án nào?",
        "Vì sao phương án phù hợp và điều gì thay đổi sau quyết định?"
      ],
      "key": [
        2,
        3
      ],
      "source": "Chapter7_SA_2025.pdf · Chương 7. Architecture Decision · Mục 7.3 Architecture Decision Records (ADRs) · trang PDF 16–20",
      "why": "ADR là hồ sơ ngắn cho một quyết định. Ví dụ trình bày trạng thái, bối cảnh, quyết định có lý do và các hệ quả."
    },
    {
      "section": "7.3 Architecture Decision Records (ADRs)",
      "q": "Trong ví dụ ba gateway hub, căn cứ nào trực tiếp ủng hộ dùng broker tập trung?",
      "options": [
        "Lưu lượng khoảng 200 yêu cầu/giây và được dự kiến ổn định.",
        "Ứng dụng thông tin khách hàng phải biết yêu cầu đến từ hub nào.",
        "Nhóm đã loại bỏ mọi hình thức clustering và failover.",
        "Mỗi hub phải dùng một giao thức khác và một broker riêng."
      ],
      "key": [
        0
      ],
      "source": "Chapter7_SA_2025.pdf · Chương 7. Architecture Decision · Mục 7.3 Architecture Decision Records (ADRs) · trang PDF 19",
      "why": "Nhóm đánh giá tải hiện tại chưa tạo nút thắt và dùng failover với các instance theo cụm để xử lý nguy cơ điểm lỗi đơn."
    },
    {
      "section": "7.4 Incorporating ADRs into Existing Systems",
      "q": "Khi rà soát hệ thống cũ, nhóm không biết vì sao dịch vụ chống gian lận được tách khỏi đăng nhập. Trình tự nào phù hợp?",
      "options": [
        "Tìm lý do cũ, nếu thiếu thì đánh giá và ghi ADR, lập architecture story khi cần đổi.",
        "Ghi ngay rằng phương án cũ đã được chứng minh, sau đó mới tìm bằng chứng.",
        "Gộp dịch vụ trước, tìm lý do tách sau rồi cập nhật sơ đồ.",
        "Lưu sơ đồ hiện trạng, xem hình vẽ là lời giải thích đầy đủ cho quyết định."
      ],
      "key": [
        0
      ],
      "source": "Chapter7_SA_2025.pdf · Chương 7. Architecture Decision · Mục 7.4 Incorporating ADRs into Existing Systems · trang PDF 21–22",
      "why": "Slide đề nghị tìm nguyên nhân trước. Nếu chưa tìm được, nhóm có thể biện minh hoặc chất vấn quyết định và ghi lại, rồi tạo công việc thay đổi nếu cần."
    },
    {
      "section": "7.5 Managing ADRs",
      "q": "Một ADR có trạng thái “RFC by June 22”. Ý nghĩa phù hợp là gì?",
      "options": [
        "Đã bị thay thế và phải xóa khỏi hệ thống vào ngày đó.",
        "Đang lấy ý kiến trước khi quyết định, có hạn kết thúc phản hồi.",
        "Đã bị từ chối và chỉ được đề xuất lại sau ngày đó.",
        "Đã chấp thuận và bắt buộc triển khai xong trước ngày 22 tháng 6."
      ],
      "key": [
        1
      ],
      "source": "Chapter7_SA_2025.pdf · Chương 7. Architecture Decision · Mục 7.5 Managing ADRs · trang PDF 23",
      "why": "RFC là request for comments. Ngày kèm theo giới hạn giai đoạn nhận ý kiến, khác trạng thái Accepted."
    },
    {
      "section": "7.5 Managing ADRs",
      "q": "ADR 82 được chấp thuận để thay thế ADR 67. Cách ghi nào duy trì khả năng lần theo lịch sử?",
      "options": [
        "Xóa ADR 67 rồi dùng lại số 67 cho nội dung quyết định mới.",
        "Cả hai ADR ghi “Accepted” và bỏ quan hệ giữa hai quyết định.",
        "ADR 67 ghi “Supersedes 82”, ADR 82 ghi “Superseded by 67”.",
        "ADR 67 ghi “Superseded by 82”, ADR 82 ghi “Accepted, Supersedes 67”."
      ],
      "key": [
        3
      ],
      "source": "Chapter7_SA_2025.pdf · Chương 7. Architecture Decision · Mục 7.5 Managing ADRs · trang PDF 24",
      "why": "Hai trạng thái ghi hai chiều của cùng quan hệ thay thế. Nhờ đó người đọc tìm được cả quyết định hiện hành lẫn tiền lệ."
    },
    {
      "section": "7.6 Architecture Stories",
      "q": "Câu nào phù hợp nhất để đưa quyết định tách dịch vụ thanh toán vào iteration dưới dạng architecture story?",
      "options": [
        "Là khách hàng, tôi muốn thanh toán đơn hàng để nhận hàng sau khi giao dịch thành công.",
        "Là lập trình viên, tôi muốn liệt kê các dịch vụ trên sơ đồ để biết hệ thống có bao nhiêu dịch vụ.",
        "Là kiến trúc sư, tôi muốn tách dịch vụ theo loại thanh toán để dễ bổ sung loại mới, tham chiếu ADR 33.",
        "Là kiến trúc sư, tôi xác nhận ADR 33 đã được chấp thuận và ghi nhận trạng thái của tài liệu."
      ],
      "key": [
        2
      ],
      "source": "Chapter7_SA_2025.pdf · Chương 7. Architecture Decision · Mục 7.6 Architecture Stories · trang PDF 25–29",
      "why": "Story chuyển quyết định thành công việc có mục tiêu và lý do, đồng thời liên kết ADR. Hình minh họa đưa architecture story vào iteration cùng các loại story khác."
    },
    {
      "section": "7.6 Architecture Stories",
      "q": "Những cặp nào ghép đúng thay đổi và mục tiêu chất lượng trong các story minh họa?",
      "options": [
        "Tách Payment Service — buộc mọi cách thanh toán dùng chung đơn vị triển khai.",
        "Tách lớp TicketRouting — thay đổi thời hạn RFC của một ADR.",
        "Tách lớp TicketRouting — cải thiện maintainability của chức năng định tuyến.",
        "Tách Payment Service — tăng extensibility khi thêm cách thanh toán."
      ],
      "key": [
        2,
        3
      ],
      "source": "Chapter7_SA_2025.pdf · Chương 7. Architecture Decision · Mục 7.6 Architecture Stories · trang PDF 26–29",
      "why": "Hai story chỉ rõ tác động chất lượng mong muốn. Ví dụ thanh toán còn liên kết công việc thực hiện với quyết định ADR 33."
    },
    {
      "section": "7.1 Bài tập nâng cao · Nhận diện Anti-Pattern quyết định kiến trúc",
      "q": "Trong một dự án chuyển đổi số, ban quản lý ghi nhận 3 hiện tượng:\n(1) Kiến trúc sư sợ chọn sai công nghệ cơ sở dữ liệu nên liên tục yêu cầu nghiên cứu thêm suốt 6 tuần mà không dám chốt quyết định.\n(2) Nhóm kỹ thuật tranh luận lặp đi lặp lại về việc dùng GraphQL hay REST trong 4 cuộc họp liên tiếp vì không ai nhớ lý do quyết định cũ.\n(3) Quyết định chuyển đổi thư viện xác thực chỉ được trao đổi rải rác trong chuỗi 35 email khiến thành viên mới không hề biết và cài đặt sai.\nThứ tự gọi tên chính xác 3 **Architecture Decision Anti-Patterns** tương ứng là gì?",
      "options": [
        "(1) Groundhog Day; (2) Email-Driven Architecture; (3) Covering Your Assets.",
        "(1) Covering Your Assets; (2) Groundhog Day; (3) Email-Driven Architecture.",
        "(1) Email-Driven Architecture; (2) Covering Your Assets; (3) Groundhog Day.",
        "(1) Covering Your Assets; (2) Email-Driven Architecture; (3) Groundhog Day."
      ],
      "key": [
        1
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 7",
      "why": "Theo Mark Richards & Neal Ford:\n- Covering Your Assets (CYA): trì hoãn hoặc đưa ra quyết định quá chung chung vì sợ sai.\n- Groundhog Day: thảo luận đi thảo luận lại cùng một quyết định vì không ghi chép lý do (justification).\n- Email-Driven Architecture: truyền đạt quyết định qua email khiến thông tin thất lạc, khó tra cứu và dễ có nhiều phiên bản mâu thuẫn.",
      "level": "advanced"
    },
    {
      "section": "7.2 Bài tập nâng cao · Quản trị vòng đời ADR (Superseding)",
      "q": "Một năm trước, nhóm đã phê duyệt `ADR-004: Sử dụng RabbitMQ làm message broker cho hệ thống đơn hàng`. Hiện tại lưu lượng tăng gấp 20 lần kèm yêu cầu lưu vết phát lại sự kiện (event replay), nên đội kiến trúc thống nhất chuyển sang Apache Kafka. Theo chuẩn quản trị **Architecture Decision Records (ADR)**, cách cập nhật tài liệu nào là ĐÚNG?",
      "options": [
        "Xóa bỏ hoàn toàn file `ADR-004` khỏi kho mã nguồn để tránh gây nhầm lẫn cho lập trình viên mới.",
        "Sửa trực tiếp nội dung của `ADR-004` thành Apache Kafka và ghi đè ngày tháng cũ.",
        "Giữ nguyên nội dung lịch sử của `ADR-004`, đổi trạng thái của nó thành `Superseded by ADR-019`, đồng thời tạo mới `ADR-019` ghi rõ ngữ cảnh mới, quyết định dùng Kafka, hệ quả đánh đổi và liên kết `Supersedes ADR-004`.",
        "Chỉ gửi thông báo trên kênh Slack chung của công ty và không cần viết thêm ADR nào nữa."
      ],
      "key": [
        2
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 7",
      "why": "ADR là nhật ký lịch sử bất biến (append-only) giải thích 'Why' đằng sau sự tiến hóa của hệ thống. Không được xóa hay ghi đè ADR cũ; thay vào đó phải tạo ADR mới thay thế (Supersedes) và cập nhật trạng thái ADR cũ sang Superseded kèm liên kết hai chiều.",
      "level": "advanced"
    },
    {
      "section": "7.3 Bài tập nâng cao · Tiêu chí Architecturally Significant",
      "q": "Trong danh sách các quyết định kỹ thuật tại một công ty ví điện tử, những quyết định nào mang tính **Architecturally Significant** (cần lập ADR chính thức) theo tiêu chí cấu trúc, đặc tính kiến trúc, phụ thuộc lớn và chi phí đảo ngược cao? (Chọn tất cả đáp án đúng)",
      "options": [
        "Lựa chọn chiến lược tách dữ liệu đa vùng (multi-region active-active vs active-passive) để đáp ứng mục tiêu RTO < 5 phút và RPO = 0.",
        "Chọn chuẩn giao tiếp liên dịch vụ giữa các microservices cốt lõi (gRPC nội bộ vs REST/JSON vs Event Streaming qua Kafka).",
        "Chọn quy tắc định dạng dấu ngoặc nhọn bằng Prettier (2 spaces vs 4 spaces) trong repo frontend.",
        "Quyết định sử dụng mô hình xác thực OAuth2/OIDC kết hợp tập trung quản lý khóa ký JWT cho toàn bộ hệ sinh thái."
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 7",
      "why": "Các quyết định về chiến lược đa vùng (Availability/Disaster Recovery), giao thức liên dịch vụ (Coupling/Performance/Contract) và mô hình bảo mật toàn hệ thống (Security) đều có tác động cấu trúc sâu rộng và chi phí thay đổi rất lớn => cần viết ADR. Quy ước format code bằng Prettier là chi tiết triển khai dễ đổi, không mang tính kiến trúc.",
      "level": "advanced"
    },
    {
      "section": "7.4 Bài tập nâng cao · Chất lượng mục Consequences và Compliance trong ADR",
      "q": "Một kỹ sư viết `ADR-012` chọn áp dụng Saga Pattern và Eventual Consistency cho hệ thống đặt phòng, nhưng trong mục `Consequences` chỉ viết đúng một câu: 'Hệ thống sẽ mở rộng tốt hơn và không còn bị khóa CSDL'. Điểm yếu nghiêm trọng nhất của ADR này là gì?",
      "options": [
        "ADR không đính kèm toàn bộ mã nguồn cài đặt chi tiết của từng microservice.",
        "Mục `Consequences` mang tính một chiều, thiếu phân tích các đánh đổi/hệ quả tiêu cực (như độ phức tạp viết giao dịch bù trừ, khó debug chuỗi bất đồng bộ, ảnh hưởng trải nghiệm người dùng khi dữ liệu chưa đồng bộ tức thời) và thiếu cơ chế `Compliance` (ví dụ: Fitness Function/kiểm tra tự động) để đảm bảo tuân thủ.",
        "ADR sử dụng tiếng Việt thay vì viết hoàn toàn bằng sơ đồ UML.",
        "ADR không liệt kê tên đầy đủ của tất cả các lập trình viên trong công ty."
      ],
      "key": [
        1
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 7",
      "why": "Mục `Consequences` là linh hồn của ADR: nó phải ghi nhận trung thực cả lợi ích lẫn mặt trái/đánh đổi (trade-offs) và tác động dài hạn (theo Định luật thứ nhất). Bên cạnh đó, mục `Compliance` giúp xác định cách kiểm chứng tự động hoặc thủ công để quyết định thực sự được tuân thủ trong mã nguồn.",
      "level": "advanced"
    },
    {
      "section": "7.5 Bài tập nâng cao · Architecture Stories và thương lượng Backlog",
      "q": "Tại một công ty SaaS, Product Owner liên tục ưu tiên 100% năng lực sprint cho các User Story tính năng mới và gạt bỏ mọi đề xuất cải thiện kiến trúc (như tách bảng dùng chung, thêm Circuit Breaker, xây dựng Fitness Function kiểm tra hiệu năng) vì cho rằng 'không mang lại giá trị cho khách hàng'. Cách tiếp cận chuyên nghiệp nhất bằng **Architecture Stories** là gì?",
      "options": [
        "Âm thầm tái cấu trúc kiến trúc ngoài kế hoạch mà không thông báo cho Product Owner và quản lý dự án.",
        "Viết các Architecture Stories (Enabler Stories) rõ ràng, gắn trực tiếp từng hạng mục kỹ thuật với rủi ro/giá trị nghiệp vụ đo lường được (ví dụ: giảm rủi ro sập hệ thống giờ cao điểm, rút ngắn thời gian ra mắt tính năng mới) và có tiêu chí hoàn thành (Acceptance Criteria) định lượng để thương lượng ưu tiên minh bạch trong Backlog.",
        "Dừng toàn bộ việc phát triển tính năng trong 6 tháng mà không cần giải trình với bộ phận kinh doanh.",
        "Chấp nhận bỏ qua hoàn toàn nợ kỹ thuật cho đến khi hệ thống ngừng hoạt động hoàn toàn mới báo cáo."
      ],
      "key": [
        1
      ],
      "source": "CO3017 · Bài tập nâng cao · Chương 7",
      "why": "Architecture Stories giúp chuyển hóa các hạng mục kỹ thuật trừu tượng thành đơn vị công việc minh bạch trong Backlog, có tiêu chí kiểm chứng rõ ràng và liên kết trực tiếp với rủi ro hoặc giá trị kinh doanh (như giảm downtime, tăng tốc độ release), giúp Product Owner đưa ra quyết định ưu tiên dựa trên dữ liệu thay vì cảm tính.",
      "level": "advanced"
    }
  ]
};
