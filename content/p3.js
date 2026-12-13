/* Module 80/20 · API — API, tích hợp và workflow theo nguyên tắc 80/20
   Thuộc tab "80/20". Nguồn kiểm tra ngày 13/12/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn.
   11 bài, học theo thứ tự API.1 → API.11. Nguyên lý dùng chung cho mọi công cụ (n8n, Make, Apps Script, Python);
   phần bấm cụ thể trong n8n/Make nằm ở module C8 tab Bài học. */
(function () {
  const L = [];
  const SOURCES = {
    "mdn-http": { title: "Overview of HTTP", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview" },
    "mdn-status": { title: "HTTP response status codes", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status" },
    "mdn-429": { title: "429 Too Many Requests", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429" },
    "rfc9110": { title: "RFC 9110: HTTP Semantics", publisher: "IETF", url: "https://www.rfc-editor.org/rfc/rfc9110" },
    "oas": { title: "OpenAPI Specification", publisher: "OpenAPI Initiative", url: "https://spec.openapis.org/oas/latest.html" },
    "gh-pagination": { title: "Using pagination in the REST API", publisher: "GitHub Docs", url: "https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api" },
    "gh-webhook": { title: "Validating webhook deliveries", publisher: "GitHub Docs", url: "https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries" },
    "stripe-webhooks": { title: "Receive Stripe events in your webhook endpoint", publisher: "Stripe Docs", url: "https://docs.stripe.com/webhooks" },
    "stripe-idem": { title: "Idempotent requests", publisher: "Stripe API Reference", url: "https://docs.stripe.com/api/idempotent_requests" },
    "aws-retry": { title: "Timeouts, retries, and backoff with jitter", publisher: "Amazon Builders' Library (AWS)", url: "https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter" },
    "rfc6749": { title: "RFC 6749: The OAuth 2.0 Authorization Framework", publisher: "IETF", url: "https://www.rfc-editor.org/rfc/rfc6749" },
    "google-oauth": { title: "Using OAuth 2.0 to Access Google APIs", publisher: "Google for Developers", url: "https://developers.google.com/identity/protocols/oauth2" },
    "owasp-secrets": { title: "Secrets Management Cheat Sheet", publisher: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" },
    "json-schema": { title: "JSON Schema reference", publisher: "JSON Schema", url: "https://json-schema.org/understanding-json-schema" },
    "rfc3339": { title: "RFC 3339: Date and Time on the Internet: Timestamps", publisher: "IETF", url: "https://www.rfc-editor.org/rfc/rfc3339" },
    "n8n-data": { title: "Understand n8n's data structure", publisher: "n8n Docs", url: "https://docs.n8n.io/data/data-structure/" },
    "n8n-error": { title: "Handle errors gracefully (error workflows)", publisher: "n8n Docs", url: "https://docs.n8n.io/flow-logic/error-handling/" },
    "n8n-wait": { title: "Wait node", publisher: "n8n Docs", url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait/" },
    "owasp-log": { title: "Logging Cheat Sheet", publisher: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html" }
  };

  /* ---------------------------------------------------------------- API.1 */
  L.push({
    id: "p3-1",
    title: "Bản đồ một tích hợp: workflow gồm những phần nào",
    minutes: 30,
    level: "Essential",
    prereq: [],
    sources: ["n8n-data", "mdn-http"],
    keypoints: [
      "Mọi workflow tự động đều có 6 phần: Trigger → Lấy thêm dữ liệu → Biến đổi → Quyết định → Hành động → Ghi nhận. Thiếu phần nào là có lỗ hổng.",
      "Trigger có 4 loại: webhook (bên kia đẩy sang), polling (mình hỏi định kỳ), lịch (giờ cố định), thủ công (người bấm).",
      "Trước khi chọn công cụ, trả lời 5 câu: ai chủ động gửi, nguồn sự thật ở đâu, dữ liệu đi một chiều hay hai chiều, bao nhiêu và bao lâu một lần, lỗi thì sao.",
      "Nguồn sự thật (source of truth): với mỗi loại dữ liệu chỉ có MỘT nơi được coi là đúng; các nơi khác là bản sao.",
      "Phần 'Ghi nhận' (log, trạng thái từng bản ghi) là phần người mới hay bỏ, và là phần quyết định có sửa được lỗi hay không."
    ],
    problem: "Khách freelance nói: \"Em làm giúp chị tự động: khách nhắn Facebook hỏi đặt tiệc thì lưu vào Google Sheets và báo cho quản lý.\" Người mới mở n8n kéo node ngay, rồi hai tuần sau gặp đủ thứ: tin nhắn bị lưu hai lần, quản lý không biết tin nào đã xử lý, workflow chết lúc 2 giờ sáng mà không ai hay. Những lỗi đó không đến từ việc kéo sai node, mà từ việc không có bản đồ trước khi làm.",
    concepts: [
      { term: "Integration", vi: "Tích hợp", def: "Làm cho hai hay nhiều hệ thống trao đổi dữ liệu với nhau tự động." },
      { term: "Workflow", vi: "Quy trình tự động", def: "Chuỗi bước chạy theo thứ tự khi có một sự kiện kích hoạt." },
      { term: "Trigger", vi: "Bộ kích hoạt", def: "Sự kiện làm workflow bắt đầu chạy: webhook, lịch, polling, bấm tay." },
      { term: "Source of truth", vi: "Nguồn sự thật", def: "Hệ thống được quy ước là đúng cho một loại dữ liệu; khi lệch thì theo nó." },
      { term: "Push / Pull", vi: "Đẩy / Kéo", def: "Push: bên có dữ liệu chủ động gửi sang. Pull: bên cần dữ liệu tự đi hỏi." },
      { term: "Item", vi: "Bản ghi trong workflow", def: "Một đơn vị dữ liệu đi qua các bước, ví dụ một tin nhắn, một đơn hàng." }
    ],
    body: `
<h3>Sáu phần của mọi workflow</h3>
<p>Hình dung một quầy nhận đồ giặt: có khách mang đồ tới (kích hoạt), nhân viên tra thẻ khách (lấy thêm dữ liệu), ghi phiếu theo mẫu (biến đổi), xem có cần giặt khô không (quyết định), đưa vào máy (hành động), và ghi sổ trạng thái từng túi đồ (ghi nhận). Workflow tự động có đúng 6 phần như vậy:</p>
<div class="table-wrap"><table><thead><tr><th>Phần</th><th>Câu hỏi</th><th>Ví dụ: khách nhắn hỏi đặt tiệc</th></tr></thead><tbody>
<tr><td>1. Trigger</td><td>Cái gì làm nó chạy?</td><td>Nền tảng nhắn tin gửi webhook khi có tin mới</td></tr>
<tr><td>2. Lấy thêm dữ liệu</td><td>Cần biết gì nữa ngoài thứ trigger mang tới?</td><td>Tên khách, lịch sử hội thoại, lịch hội trường còn trống</td></tr>
<tr><td>3. Biến đổi</td><td>Dữ liệu phải đổi dạng gì cho bước sau dùng được?</td><td>Tách ngày, số khách; đổi giờ về múi giờ Việt Nam</td></tr>
<tr><td>4. Quyết định</td><td>Ai hoặc cái gì chọn nhánh: quy tắc, AI, hay người?</td><td>AI phân loại: đặt tiệc / hỏi giá / khiếu nại / khác</td></tr>
<tr><td>5. Hành động</td><td>Ghi, gửi, tạo gì ở hệ thống khác?</td><td>Thêm dòng vào Sheets, nhắn quản lý</td></tr>
<tr><td>6. Ghi nhận</td><td>Làm sao biết bản ghi này đã xử lý tới đâu, lỗi ở đâu?</td><td>Cột trạng thái, mã tin nhắn, log lần chạy</td></tr>
</tbody></table></div>
<p>Trong n8n, dữ liệu đi giữa các bước dưới dạng một danh sách các item, mỗi item là một object JSON [[n8n-data]]. Hiểu theo bản đồ trên: mỗi tin nhắn là một item đi lần lượt qua 6 phần.</p>

<h3>Bốn loại trigger</h3>
<div class="table-wrap"><table><thead><tr><th>Loại</th><th>Cách chạy</th><th>Hợp khi</th><th>Rủi ro</th></tr></thead><tbody>
<tr><td>Webhook (push)</td><td>Hệ thống kia gọi vào URL của mình ngay khi có sự kiện</td><td>Cần phản ứng nhanh: tin nhắn, thanh toán, form</td><td>URL công khai phải được bảo vệ; có thể nhận trùng (API.5)</td></tr>
<tr><td>Polling (pull)</td><td>Mình hỏi định kỳ "có gì mới không?"</td><td>Hệ thống kia không có webhook</td><td>Chậm hơn, tốn lượt gọi, dễ sót hoặc trùng ở ranh giới thời gian</td></tr>
<tr><td>Lịch (schedule)</td><td>Chạy giờ cố định</td><td>Báo cáo hằng ngày, đối soát cuối ngày</td><td>Chạy chồng nếu lần trước chưa xong</td></tr>
<tr><td>Thủ công</td><td>Người bấm nút</td><td>Việc cần người quyết định thời điểm: xuất hóa đơn</td><td>Bấm hai lần</td></tr>
</tbody></table></div>

<h3>Năm câu hỏi trước khi mở công cụ</h3>
<ol>
<li><strong>Ai chủ động?</strong> Hệ thống nguồn có gửi webhook không, hay mình phải đi hỏi?</li>
<li><strong>Nguồn sự thật ở đâu?</strong> Ví dụ: giá bán đúng là giá trong phần mềm bán hàng, không phải trong Sheets. Nếu hai nơi cùng được sửa tay thì sớm muộn sẽ lệch, và phải biết lệch thì theo bên nào.</li>
<li><strong>Một chiều hay hai chiều?</strong> Đồng bộ hai chiều khó hơn một chiều nhiều lần: phải xử lý xung đột khi hai bên cùng sửa. Khách hay nói "đồng bộ" khi thực ra chỉ cần một chiều; hỏi lại cho rõ.</li>
<li><strong>Bao nhiêu, bao lâu một lần?</strong> 20 tin mỗi ngày khác với 2.000 tin mỗi giờ: ảnh hưởng tới giới hạn API (API.6), chi phí, và có cần hàng đợi hay không.</li>
<li><strong>Lỗi thì sao?</strong> Ai được báo, qua kênh nào, và chạy lại thế nào mà không bị trùng (API.7, API.9).</li>
</ol>
<p>Tầng dưới cùng của gần như mọi tích hợp là HTTP: client gửi request, server trả response [[mdn-http]]. Bài API.2 học tầng này.</p>

<h3>Ranh giới của môn học</h3>
<p>Môn này dạy nguyên lý dùng cho mọi công cụ. Cách cấu hình cụ thể trong n8n, Make nằm ở <a href="#c8-1">C8</a>; chọn chỗ nào dùng AI nằm ở <a href="#a3-2">A3.2</a>; an ninh nằm ở môn CS.</p>
<div class="practice"><p>Trước khi build, vẽ bản đồ 6 phần lên giấy và cho khách xem. Bản vẽ một trang thường làm lộ ra những câu hỏi khách chưa nghĩ tới ("tin khiếu nại thì ai xử lý?", "khách nhắn lúc 11 giờ đêm thì sao?"), và đó là lúc rẻ nhất để trả lời chúng.</p></div>
`,
    example: `
<p><strong>Bài tập: vẽ bản đồ 6 phần cho yêu cầu sau, và trả lời 5 câu hỏi.</strong></p>
<p>"Mỗi tối 9 giờ, lấy các đơn bán buôn trong ngày từ phần mềm bán hàng, tạo file Excel đúng mẫu import của phần mềm kế toán, gửi kế toán duyệt; kế toán duyệt xong thì mới import."</p>
<details><summary><strong>Xem đáp án</strong></summary>
<ol>
<li><strong>Trigger:</strong> lịch, 21:00 mỗi ngày.</li>
<li><strong>Lấy dữ liệu:</strong> gọi API phần mềm bán hàng lấy đơn bán buôn có thời gian tạo trong ngày (chú ý phân trang, API.6).</li>
<li><strong>Biến đổi:</strong> ánh xạ từng trường sang cột của mẫu import: mã khách, mã hàng, đơn vị tính, tiền (API.8).</li>
<li><strong>Quyết định:</strong> quy tắc cố định (lọc đơn hủy, đơn trả), không cần AI; người duyệt quyết định cuối.</li>
<li><strong>Hành động:</strong> tạo file, gửi kế toán; chờ duyệt (API.9).</li>
<li><strong>Ghi nhận:</strong> lưu danh sách mã đơn đã đưa vào file của ngày nào, để ngày mai không đưa lại và để đối soát.</li>
</ol>
<p>Năm câu hỏi: mình chủ động (pull theo lịch); nguồn sự thật của đơn là phần mềm bán hàng, của sổ sách là phần mềm kế toán; một chiều; vài chục đến vài trăm đơn mỗi ngày; lỗi thì báo kế toán, chạy lại cho đúng ngày đó, và nhờ danh sách mã đơn đã xử lý mà không bị nhập trùng. Câu hỏi cần hỏi lại khách: đơn sửa sau 21:00 thì tính vào ngày nào?</p>
</details>
`,
    mistakes: [
      "Mở công cụ kéo node trước khi vẽ bản đồ và trả lời 5 câu hỏi.",
      "Không xác định nguồn sự thật, để hai nơi cùng được sửa tay rồi không biết bên nào đúng.",
      "Nhận lời 'đồng bộ hai chiều' mà không hỏi khách có thật cần không.",
      "Bỏ phần Ghi nhận: không có trạng thái từng bản ghi nên không biết cái gì đã xử lý.",
      "Không hỏi khối lượng, rồi workflow chạy được khi thử 5 bản ghi nhưng sập khi gặp 5.000."
    ],
    quiz: [
      { q: "Phần mềm nguồn không có webhook. Trigger hợp lý là gì?", options: ["Webhook", "Polling hoặc lịch", "Không làm được", "Bấm tay mỗi phút"], answer: 1, explain: "Không có push thì mình phải pull: hỏi định kỳ." },
      { q: "'Nguồn sự thật' của giá bán nghĩa là gì?", options: ["Nơi có giá cao nhất", "Nơi duy nhất được coi là đúng; nơi khác là bản sao", "File Excel mới nhất", "Nơi khách xem giá"], answer: 1, explain: "Mỗi loại dữ liệu cần đúng một nguồn đúng để xử lý khi lệch." },
      { q: "Phần nào giúp trả lời 'tin nhắn này đã xử lý chưa'?", options: ["Trigger", "Biến đổi", "Ghi nhận", "Quyết định"], answer: 2, explain: "Trạng thái và log của từng bản ghi nằm ở phần Ghi nhận." },
      { q: "Vì sao đồng bộ hai chiều khó hơn một chiều?", options: ["Vì tốn gấp đôi API", "Vì phải xử lý xung đột khi hai bên cùng sửa một bản ghi", "Vì công cụ không hỗ trợ", "Vì chậm hơn"], answer: 1, explain: "Hai nơi cùng có quyền sửa thì phải có luật ai thắng." }
    ]
  });

  /* ---------------------------------------------------------------- API.2 */
  L.push({
    id: "p3-2",
    title: "HTTP đủ dùng: request, response, status code",
    minutes: 30,
    level: "Essential",
    prereq: ["p3-1"],
    sources: ["mdn-http", "mdn-status", "rfc9110"],
    keypoints: [
      "Request gồm: method, URL (gốc + đường dẫn + query), headers, body. Response gồm: status code, headers, body.",
      "GET đọc; POST tạo hoặc gửi lệnh; PUT thay cả bản ghi; PATCH sửa một phần; DELETE xóa.",
      "GET, PUT, DELETE là idempotent theo chuẩn HTTP (gọi nhiều lần cùng kết quả); POST thì không, nên POST lặp lại có thể tạo trùng.",
      "Đọc status code theo nhóm đầu: 2xx thành công, 3xx chuyển hướng, 4xx lỗi phía mình gửi, 5xx lỗi phía server.",
      "401 là chưa xác thực (thiếu hoặc sai khóa); 403 là đã xác thực nhưng không có quyền; 429 là gọi quá nhiều; 422 thường là dữ liệu gửi lên không hợp lệ."
    ],
    problem: "Node HTTP Request trong n8n báo đỏ với dòng 'Request failed with status code 422'. Cùng một workflow, hôm khác lại báo 503. Nếu không đọc được status code, bạn sẽ thử lung tung: đổi khóa, chạy lại, viết lại node. Thật ra con số đó đã nói gần hết: lỗi ở phía bạn hay phía họ, có nên thử lại hay phải sửa dữ liệu.",
    concepts: [
      { term: "Request", vi: "Yêu cầu", def: "Thông điệp client gửi tới server: method, URL, headers, body." },
      { term: "Response", vi: "Phản hồi", def: "Thông điệp server trả về: status code, headers, body." },
      { term: "Endpoint", vi: "Điểm cuối API", def: "Một URL cụ thể cho một việc, ví dụ /v1/orders." },
      { term: "Query parameter", vi: "Tham số truy vấn", def: "Phần sau dấu ? trong URL: ?status=paid&page=2." },
      { term: "Header", vi: "Phần đầu", def: "Các cặp tên: giá trị đi kèm request/response, như Authorization, Content-Type." },
      { term: "Status code", vi: "Mã trạng thái", def: "Số 3 chữ số cho biết kết quả: 200 thành công, 404 không thấy, 500 lỗi server…" }
    ],
    body: `
<h3>Một request đầy đủ</h3>
<pre><code>POST https://api.vidu.vn/v1/orders?notify=true
Authorization: Bearer abc123...
Content-Type: application/json

{"customer_id": "KH001", "items": [{"sku": "CAM01", "qty": 2}]}</code></pre>
<p>Giống gửi một bưu kiện: <strong>method</strong> là loại dịch vụ (gửi, hỏi, hủy), <strong>URL</strong> là địa chỉ, <strong>headers</strong> là thông tin ghi ngoài bìa (người gửi, loại hàng), <strong>body</strong> là đồ bên trong. Tách URL ra:</p>
<ul>
<li><code>https://api.vidu.vn</code>: địa chỉ gốc (base URL).</li>
<li><code>/v1/orders</code>: đường dẫn tới endpoint; <code>v1</code> là phiên bản API.</li>
<li><code>?notify=true</code>: query parameter, nhiều tham số nối bằng <code>&amp;</code>.</li>
</ul>
<p>HTTP là giao thức client-server: client gửi request, server trả response, mỗi cặp request/response độc lập với nhau [[mdn-http]]. "Độc lập" nghĩa là server không tự nhớ bạn là ai giữa hai lần gọi, nên request nào cũng phải mang theo khóa xác thực.</p>

<h3>Method: động từ của request</h3>
<div class="table-wrap"><table><thead><tr><th>Method</th><th>Nghĩa thường gặp</th><th>Gọi lại lần nữa thì sao?</th></tr></thead><tbody>
<tr><td><code>GET</code></td><td>Đọc dữ liệu</td><td>An toàn, không đổi gì</td></tr>
<tr><td><code>POST</code></td><td>Tạo mới hoặc gửi một lệnh</td><td><strong>Có thể tạo bản ghi thứ hai</strong></td></tr>
<tr><td><code>PUT</code></td><td>Thay toàn bộ một bản ghi</td><td>Kết quả như gọi một lần</td></tr>
<tr><td><code>PATCH</code></td><td>Sửa một phần bản ghi</td><td>Tùy cách API thiết kế</td></tr>
<tr><td><code>DELETE</code></td><td>Xóa</td><td>Kết quả như gọi một lần</td></tr>
</tbody></table></div>
<p>Chuẩn HTTP định nghĩa GET là method "an toàn" (chỉ đọc), và GET, PUT, DELETE là idempotent: gửi một request nhiều lần có tác dụng như gửi một lần; POST không nằm trong nhóm này [[rfc9110]]. Đây là lý do khi mạng chập chờn, gửi lại một POST "tạo đơn" có thể ra hai đơn. Bài API.7 học cách chống trùng.</p>

<h3>Response và status code</h3>
<pre><code>HTTP/1.1 201 Created
Content-Type: application/json

{"id": "ord_789", "status": "pending"}</code></pre>
<p>Status code chia 5 nhóm theo chữ số đầu: 1xx thông tin, 2xx thành công, 3xx chuyển hướng, 4xx lỗi phía client, 5xx lỗi phía server [[mdn-status]]. Các mã gặp nhiều nhất khi làm automation:</p>
<div class="table-wrap"><table><thead><tr><th>Mã</th><th>Nghĩa</th><th>Việc nên làm</th></tr></thead><tbody>
<tr><td>200, 201, 204</td><td>Thành công; 201 = đã tạo; 204 = thành công, không có body</td><td>Đi tiếp</td></tr>
<tr><td>400</td><td>Request sai định dạng</td><td>Sửa request; thử lại vô ích</td></tr>
<tr><td>401</td><td>Chưa xác thực: thiếu, sai hoặc hết hạn khóa/token</td><td>Kiểm tra credential, làm mới token</td></tr>
<tr><td>403</td><td>Đã xác thực nhưng không có quyền</td><td>Kiểm tra quyền, scope của tài khoản</td></tr>
<tr><td>404</td><td>Không tìm thấy</td><td>Sai URL, sai ID, hoặc bản ghi đã bị xóa</td></tr>
<tr><td>409</td><td>Xung đột (trùng, trạng thái không cho phép)</td><td>Đọc thông báo; thường do đã tạo rồi</td></tr>
<tr><td>422</td><td>Đúng định dạng nhưng dữ liệu không hợp lệ</td><td>Đọc body lỗi để biết trường nào sai</td></tr>
<tr><td>429</td><td>Gọi quá nhiều</td><td>Chờ rồi thử lại (API.6)</td></tr>
<tr><td>500, 502, 503, 504</td><td>Lỗi phía server hoặc cổng trung gian; 504 là hết giờ chờ</td><td>Thử lại có giãn cách (API.7)</td></tr>
</tbody></table></div>
<p><strong>Quy tắc 80/20:</strong> 4xx nghĩa là <em>mình</em> gửi sai, thử lại y hệt sẽ sai y hệt, trừ 429. 5xx và hết giờ chờ (timeout) nghĩa là <em>bên kia</em> đang trục trặc, thử lại sau có thể được. Riêng lỗi 4xx thì luôn đọc body của response: API tốt ghi rõ trường nào sai, vì sao.</p>

<h3>Đọc một lệnh curl</h3>
<p>Tài liệu API thường cho ví dụ bằng curl. Đọc được nó là chép được sang bất kỳ công cụ nào:</p>
<pre><code>curl -X POST "https://api.vidu.vn/v1/orders" \\
  -H "Authorization: Bearer $TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"customer_id": "KH001"}'</code></pre>
<ul>
<li><code>-X POST</code>: method. Không có -X thì mặc định là GET (nếu có -d thì thành POST).</li>
<li><code>-H "..."</code>: một header. Có bao nhiêu -H là bấy nhiêu header.</li>
<li><code>-d '...'</code>: body.</li>
<li><code>$TOKEN</code>: biến môi trường chứa khóa, không viết khóa thật vào lệnh.</li>
</ul>
<p>Trong n8n, node HTTP Request có đúng các ô này: Method, URL, Query Parameters, Headers, Body. Nhiều công cụ có nút "Import cURL" để dán thẳng lệnh curl vào.</p>
<div class="practice"><p>Khi một bước gọi API bị lỗi, ghi lại bốn thứ trước khi sửa: method + URL, status code, body của response lỗi, và thời điểm. Bốn thứ này đủ để bạn (hoặc bộ phận hỗ trợ của bên cung cấp API) chẩn đoán phần lớn lỗi. Nhớ che khóa và dữ liệu khách trước khi gửi cho ai.</p></div>
`,
    example: `
<p><strong>Bài tập: với mỗi tình huống, nhóm lỗi là gì, lỗi phía ai, có nên tự động thử lại không?</strong></p>
<ol>
<li>Tạo khách hàng trả về 422, body: <code>{"error": "phone: invalid format"}</code>.</li>
<li>Lấy danh sách đơn trả về 503 lúc 2 giờ sáng.</li>
<li>Mọi request từ hôm qua đều trả 401, trước đó vẫn chạy tốt.</li>
<li>Gửi tin nhắn trả về 429.</li>
<li>Gửi POST tạo đơn, chờ 30 giây không thấy phản hồi (timeout). Có nên gửi lại ngay không?</li>
</ol>
<details><summary><strong>Xem đáp án</strong></summary>
<ol>
<li>4xx, phía mình: số điện thoại sai định dạng. Không thử lại; chuẩn hóa dữ liệu trước khi gửi (API.8) và đưa bản ghi này vào danh sách lỗi để người xem.</li>
<li>5xx, phía server. Thử lại có giãn cách; nếu kéo dài thì báo người.</li>
<li>401 xuất hiện đột ngột: token hết hạn, bị thu hồi, hoặc ai đó đã đổi mật khẩu/khóa. Không thử lại; kiểm tra credential (API.4).</li>
<li>Gọi quá nhiều: chờ (theo Retry-After nếu có) rồi thử lại, và giảm tốc độ gửi (API.6).</li>
<li>Không nên gửi lại ngay. Timeout không có nghĩa là thất bại: có thể server đã tạo đơn nhưng phản hồi bị mất. POST không idempotent, gửi lại có thể ra hai đơn. Phải kiểm tra đơn đã tồn tại chưa, hoặc dùng idempotency key (API.7).</li>
</ol>
</details>
`,
    mistakes: [
      "Thử lại tự động mọi lỗi, kể cả 400/401/422, làm tốn lượt gọi và có thể bị khóa.",
      "Không đọc body của response lỗi, nơi ghi rõ trường nào sai.",
      "Nhầm 401 (chưa xác thực) với 403 (không có quyền).",
      "Coi timeout là thất bại rồi gửi lại POST, tạo bản ghi trùng.",
      "Viết khóa thật vào lệnh curl, URL hoặc ảnh chụp màn hình gửi người khác."
    ],
    quiz: [
      { q: "Status 404 nghĩa là gì?", options: ["Server lỗi", "Không tìm thấy tài nguyên", "Gọi quá nhiều", "Chưa đăng nhập"], answer: 1, explain: "Thường do sai URL hoặc ID không tồn tại." },
      { q: "Method nào KHÔNG idempotent theo chuẩn HTTP?", options: ["GET", "PUT", "DELETE", "POST"], answer: 3, explain: "Gửi POST hai lần có thể tạo hai bản ghi." },
      { q: "Nhóm lỗi nào thường đáng thử lại sau một lúc?", options: ["400", "401", "422", "503"], answer: 3, explain: "5xx là trục trặc phía server, có thể tự hết." },
      { q: "Trong curl, -H dùng để làm gì?", options: ["Chọn method", "Thêm một header", "Gửi body", "Chọn cổng"], answer: 1, explain: "Mỗi -H là một header." }
    ]
  });

  /* ---------------------------------------------------------------- API.3 */
  L.push({
    id: "p3-3",
    title: "Đọc tài liệu API lạ trong 20 phút",
    minutes: 30,
    level: "Essential",
    prereq: ["p3-2"],
    sources: ["oas", "gh-pagination"],
    keypoints: [
      "Đọc tài liệu API theo 8 câu hỏi cố định thay vì đọc từ đầu đến cuối: phiên bản, xác thực, endpoint cần dùng, tham số bắt buộc, hình dạng response, lỗi, giới hạn, môi trường thử.",
      "Tìm ví dụ request/response thật trong tài liệu trước; phần mô tả chữ chỉ đọc khi ví dụ chưa rõ.",
      "OpenAPI là định dạng chuẩn mô tả API bằng file máy đọc được; có file này thì công cụ có thể tự sinh form, code và kiểm tra.",
      "Gửi một request tay đầu tiên (curl, Postman, node HTTP) trước khi xây workflow: xác nhận khóa đúng và hình dạng dữ liệu đúng như tài liệu nói.",
      "Ghi lại 'thẻ API' một trang cho mỗi API dùng trong dự án: dùng lại khi bàn giao và khi API đổi."
    ],
    problem: "Mỗi khách dùng một phần mềm khác: phần mềm bán hàng, sàn thương mại điện tử, phần mềm kế toán, CRM. Bạn không thể biết trước mọi API. Người làm freelance hiệu quả không phải người thuộc nhiều API, mà là người mở tài liệu một API chưa gặp bao giờ và trong 20 phút biết được: làm được việc khách cần không, cần quyền gì, giới hạn gì, và rủi ro ở đâu.",
    concepts: [
      { term: "API documentation", vi: "Tài liệu API", def: "Trang mô tả các endpoint, tham số, cách xác thực, lỗi và giới hạn của một API." },
      { term: "API version", vi: "Phiên bản API", def: "Nhãn như v1, v2 hoặc ngày; phiên bản cũ có thể bị ngừng hỗ trợ." },
      { term: "Schema", vi: "Lược đồ dữ liệu", def: "Mô tả hình dạng dữ liệu: có những trường nào, kiểu gì, bắt buộc hay không." },
      { term: "OpenAPI", vi: "Đặc tả OpenAPI", def: "Chuẩn mô tả API HTTP bằng file YAML/JSON mà người và máy đều đọc được." },
      { term: "Sandbox", vi: "Môi trường thử", def: "Môi trường giả lập của nhà cung cấp API để thử mà không ảnh hưởng dữ liệu thật." },
      { term: "SDK", vi: "Bộ thư viện", def: "Thư viện nhà cung cấp viết sẵn để gọi API của họ bằng một ngôn ngữ cụ thể." }
    ],
    body: `
<h3>Tám câu hỏi, theo thứ tự</h3>
<div class="table-wrap"><table><thead><tr><th>#</th><th>Câu hỏi</th><th>Tìm ở mục</th></tr></thead><tbody>
<tr><td>1</td><td>Base URL và phiên bản là gì? Phiên bản có sắp ngừng không?</td><td>Getting started, Versioning, Changelog</td></tr>
<tr><td>2</td><td>Xác thực bằng gì: API key, OAuth, token? Ai cấp, hết hạn bao lâu, cần scope nào?</td><td>Authentication</td></tr>
<tr><td>3</td><td>Endpoint nào làm đúng việc khách cần? Có thiếu việc nào không?</td><td>API Reference</td></tr>
<tr><td>4</td><td>Tham số nào bắt buộc? Định dạng ngày, tiền, số điện thoại ra sao?</td><td>Từng endpoint</td></tr>
<tr><td>5</td><td>Response trông thế nào? Trường nào có thể rỗng (null)?</td><td>Ví dụ response, Schema</td></tr>
<tr><td>6</td><td>Lỗi trả về dạng gì? Có mã lỗi riêng không?</td><td>Errors</td></tr>
<tr><td>7</td><td>Giới hạn: số request mỗi phút, số bản ghi mỗi trang, kích thước file?</td><td>Rate limits, Pagination</td></tr>
<tr><td>8</td><td>Có môi trường thử không? Có webhook không? Có tính phí theo lượt gọi không?</td><td>Sandbox, Webhooks, Pricing</td></tr>
</tbody></table></div>
<p>Câu 3 là câu quyết định nhận việc: nếu API không có endpoint cho việc khách cần (ví dụ chỉ đọc được đơn, không tạo được đơn), thì không có workflow nào cứu được, và bạn phải báo khách ngay, trước khi báo giá.</p>

<h3>Đọc ví dụ trước, đọc chữ sau</h3>
<p>Phần lớn tài liệu API tốt có ví dụ request và response cho từng endpoint. Đọc ví dụ, rồi chỉ tra phần mô tả cho những trường chưa hiểu. Ví dụ, tài liệu GitHub về phân trang cho thấy ngay header <code>link</code> chứa URL trang sau, trang trước, kèm tham số <code>per_page</code> để chọn số kết quả mỗi trang [[gh-pagination]]: nhìn ví dụ là biết phải lặp thế nào.</p>
<p>Khi đọc response mẫu, đánh dấu ba loại trường: <strong>định danh</strong> (id, mã: dùng để chống trùng và liên kết), <strong>thời gian</strong> (created_at, updated_at: dùng cho polling và đối soát), và <strong>trạng thái</strong> (status: quyết định nhánh xử lý).</p>

<h3>OpenAPI: khi tài liệu là một file</h3>
<p>Nhiều API công bố thêm một file OpenAPI (thường tên <code>openapi.json</code> hoặc <code>openapi.yaml</code>). Đặc tả OpenAPI định nghĩa cách mô tả một API HTTP theo chuẩn chung, không phụ thuộc ngôn ngữ lập trình, để cả người và máy hiểu API làm được gì mà không cần đọc mã nguồn [[oas]]. Với bạn, file này có ba công dụng: nhập vào Postman hoặc công cụ tương tự để có sẵn mọi request; cho AI đọc để sinh code gọi API đúng tham số; và tra nhanh schema của từng trường.</p>
<pre><code>paths:
  /v1/orders:
    get:
      parameters:
        - name: status
          in: query
          required: false
          schema: { type: string, enum: [pending, paid, cancelled] }
      responses:
        "200":
          description: Danh sách đơn</code></pre>
<p>Đọc: endpoint <code>GET /v1/orders</code>, có tham số query <code>status</code> không bắt buộc, chỉ nhận một trong ba giá trị; thành công trả 200.</p>

<h3>Request tay đầu tiên</h3>
<p>Trước khi xây workflow, gửi một request bằng tay tới endpoint đơn giản nhất (thường là GET một danh sách nhỏ). Mục đích: xác nhận khóa đúng, URL đúng, và dữ liệu thật trông giống tài liệu nói. Rất thường xảy ra chuyện tài liệu ghi một đằng, dữ liệu thật một nẻo: trường tiền là chuỗi "150000.00" thay vì số, ngày không có múi giờ, trường bắt buộc lại rỗng.</p>
<div class="practice"><p>Lập một "thẻ API" một trang cho mỗi API trong dự án: 8 câu trả lời ở trên, link tài liệu, ngày kiểm tra, endpoint đang dùng, và một response mẫu đã ẩn danh. Thẻ này dùng khi báo giá (biết ngay rủi ro), khi bàn giao (người sau đọc được), và khi API đổi phiên bản (biết phải kiểm tra gì).</p></div>
`,
    example: `
<p><strong>Bài tập: đọc đoạn tài liệu giả lập sau và trả lời.</strong></p>
<pre><code>GET /v2/invoices
Auth: Bearer token (OAuth 2.0, scope: invoices.read). Token hết hạn sau 1 giờ.
Query: from (YYYY-MM-DD, bắt buộc), to (YYYY-MM-DD, bắt buộc), cursor (tùy chọn)
Limit: 50 hóa đơn mỗi trang; 60 request/phút/tài khoản.
Response 200:
{ "data": [ {"id": "inv_1", "number": "0000123", "total": "1500000",
             "issued_at": "2026-12-01T09:30:00+07:00", "status": "issued"} ],
  "next_cursor": "eyJpZCI6..." }
Lưu ý: API v1 ngừng hỗ trợ từ 01/03/2027.</code></pre>
<ol>
<li>Một tháng có 1.200 hóa đơn. Cần ít nhất bao nhiêu request để lấy hết? Có vượt giới hạn không?</li>
<li>Trường <code>total</code> có điều gì cần chú ý?</li>
<li>Workflow chạy hằng ngày cần lo gì về token?</li>
<li>Khách đang dùng một tool cũ gọi API v1. Bạn báo gì cho khách?</li>
</ol>
<details><summary><strong>Xem đáp án</strong></summary>
<ol>
<li>1.200 / 50 = 24 request (lặp theo next_cursor tới khi không còn). 24 request trong vài giây là dưới 60/phút, nhưng nếu nhiều workflow cùng dùng một tài khoản thì giới hạn tính chung.</li>
<li>total là chuỗi, không phải số: phải đổi kiểu trước khi cộng (nếu không sẽ thành nối chuỗi, như bài PY.1), và cần biết đơn vị là đồng.</li>
<li>Token hết hạn sau 1 giờ: workflow phải dùng refresh token để lấy token mới mỗi lần chạy (API.4). Công cụ như n8n thường lo việc này nếu cấu hình credential kiểu OAuth.</li>
<li>Tool cũ sẽ ngừng chạy sau 01/03/2027. Báo trước, kèm đề xuất và chi phí nâng cấp. Đây là một nguồn việc bảo trì chính đáng.</li>
</ol>
</details>
`,
    mistakes: [
      "Đọc tài liệu từ đầu đến cuối mà không có câu hỏi, mất thời gian vào phần không dùng.",
      "Báo giá trước khi kiểm tra API có endpoint làm đúng việc khách cần.",
      "Tin tài liệu tuyệt đối, không gửi request thật để xem dữ liệu thật.",
      "Bỏ qua mục giới hạn và phiên bản, rồi workflow sập khi dữ liệu tăng hoặc khi API cũ ngừng.",
      "Không ghi lại những gì đã tìm hiểu, lần sau phải đọc lại từ đầu."
    ],
    quiz: [
      { q: "Câu hỏi nào quyết định có nhận việc được hay không?", options: ["API có SDK không", "API có endpoint làm đúng việc khách cần không", "Tài liệu có đẹp không", "API viết bằng ngôn ngữ gì"], answer: 1, explain: "Thiếu endpoint thì không workflow nào làm được việc đó." },
      { q: "File OpenAPI dùng để làm gì?", options: ["Lưu mật khẩu", "Mô tả API theo chuẩn để người và công cụ cùng đọc được", "Chạy server", "Thay thế xác thực"], answer: 1, explain: "Có thể nhập vào Postman, cho AI đọc, tra schema." },
      { q: "Vì sao nên gửi một request tay trước khi xây workflow?", options: ["Để tiết kiệm tiền", "Để xác nhận khóa, URL và hình dạng dữ liệu thật", "Vì công cụ bắt buộc", "Để tạo dữ liệu mẫu"], answer: 1, explain: "Dữ liệu thật thường khác tài liệu ở những chi tiết quan trọng." },
      { q: "Trường nào trong response hay dùng để chống xử lý trùng?", options: ["status", "id", "description", "total"], answer: 1, explain: "Định danh duy nhất là thứ để biết bản ghi đã xử lý chưa." }
    ]
  });

  /* ---------------------------------------------------------------- API.4 */
  L.push({
    id: "p3-4",
    title: "Xác thực: API key, token, OAuth và giữ bí mật",
    minutes: 30,
    level: "Essential",
    prereq: ["p3-3"],
    sources: ["rfc6749", "google-oauth", "owasp-secrets"],
    keypoints: [
      "API key như chìa khóa nhà: ai cầm cũng vào được. Lộ là phải thu hồi và đổi ngay.",
      "OAuth 2.0 là ủy quyền: người dùng cho phép ứng dụng làm một số việc (scope) thay mình, không đưa mật khẩu cho ứng dụng.",
      "Access token sống ngắn, refresh token dùng để lấy access token mới. Workflow chạy lâu dài phải xử lý được việc token hết hạn.",
      "Xin scope tối thiểu: chỉ đọc thì đừng xin quyền ghi. Token bị lộ thì thiệt hại giới hạn trong scope đó.",
      "Bí mật để trong kho credential của công cụ hoặc biến môi trường; không để trong node, trong code, trong file export, trong ảnh chụp.",
      "Khi bàn giao: tài khoản và khóa phải thuộc về khách, không thuộc về bạn."
    ],
    problem: "Bạn làm xong workflow cho khách bằng API key của tài khoản cá nhân mình, dán thẳng vào node. Ba tháng sau bạn không còn làm cho khách, đổi mật khẩu, workflow của khách chết. Hoặc tệ hơn: bạn xuất workflow ra file JSON gửi người khác hỗ trợ, trong file có nguyên khóa truy cập hệ thống bán hàng của khách. Xác thực là phần ít ai thích học nhưng là nơi một lỗi nhỏ thành sự cố lớn.",
    concepts: [
      { term: "Authentication", vi: "Xác thực", def: "Chứng minh bạn là ai (hoặc ứng dụng nào)." },
      { term: "Authorization", vi: "Phân quyền", def: "Xác định bạn được làm gì sau khi đã xác thực." },
      { term: "API key", vi: "Khóa API", def: "Chuỗi bí mật cố định gửi kèm request để xác thực ứng dụng." },
      { term: "Access token", vi: "Mã truy cập", def: "Chuỗi tạm thời, có hạn, cho phép gọi API trong phạm vi scope." },
      { term: "Refresh token", vi: "Mã làm mới", def: "Chuỗi dài hạn hơn, dùng để xin access token mới khi cái cũ hết hạn." },
      { term: "Scope", vi: "Phạm vi quyền", def: "Danh sách việc token được phép làm, ví dụ chỉ đọc hóa đơn." }
    ],
    body: `
<h3>Ba kiểu xác thực bạn sẽ gặp</h3>
<div class="table-wrap"><table><thead><tr><th>Kiểu</th><th>Ví dụ đời thường</th><th>Gửi thế nào</th><th>Rủi ro chính</th></tr></thead><tbody>
<tr><td>API key</td><td>Chìa khóa nhà</td><td>Header như <code>X-API-Key: ...</code> hoặc <code>Authorization: Bearer ...</code></td><td>Lộ là mất; thường không hết hạn; thường có toàn quyền</td></tr>
<tr><td>OAuth 2.0</td><td>Thẻ khách sạn: lễ tân cấp, mở đúng phòng của bạn, hết hạn khi trả phòng</td><td><code>Authorization: Bearer &lt;access token&gt;</code></td><td>Token hết hạn làm workflow chết; xin thừa scope</td></tr>
<tr><td>Tài khoản dịch vụ (service account)</td><td>Thẻ nhân viên của bộ phận, không gắn với một người</td><td>Khóa riêng để ký và lấy token</td><td>File khóa bị lộ; quyền quá rộng</td></tr>
</tbody></table></div>

<h3>OAuth 2.0: ủy quyền mà không đưa mật khẩu</h3>
<p>Khi bạn bấm "Đăng nhập Google" trong n8n để kết nối Google Sheets, đó là OAuth. Chuẩn OAuth 2.0 mô tả cách một ứng dụng bên thứ ba có được quyền truy cập giới hạn vào một dịch vụ HTTP, thay mặt chủ sở hữu tài nguyên, mà không cần biết mật khẩu của họ; có bốn vai trò: chủ tài nguyên (người dùng), client (ứng dụng của bạn), máy chủ cấp quyền, và máy chủ tài nguyên (API) [[rfc6749]].</p>
<p>Luồng phổ biến nhất (authorization code), rút gọn:</p>
<ol>
<li>Ứng dụng chuyển người dùng tới trang đăng nhập của nhà cung cấp, kèm danh sách scope xin.</li>
<li>Người dùng đăng nhập và đồng ý.</li>
<li>Nhà cung cấp trả về một mã tạm; ứng dụng đổi mã đó lấy <strong>access token</strong> (và thường kèm <strong>refresh token</strong>).</li>
<li>Ứng dụng gọi API với access token. Hết hạn thì dùng refresh token xin cái mới, không cần người dùng đăng nhập lại.</li>
</ol>
<p>Tài liệu Google ghi rõ access token có thời hạn sống giới hạn, và ứng dụng cần quyền truy cập lâu dài thì dùng refresh token để lấy token mới [[google-oauth]]. Hệ quả thực tế: một workflow chạy tốt hôm nay có thể báo 401 tuần sau nếu refresh token bị thu hồi (người dùng đổi mật khẩu, gỡ quyền ứng dụng, hoặc ứng dụng còn ở chế độ thử nghiệm). Khi gặp 401 đột ngột, nghĩ tới token trước tiên.</p>

<h3>Scope: xin ít nhất có thể</h3>
<p>Workflow chỉ đọc lịch thì xin quyền đọc lịch, không xin "toàn quyền Google Drive". Scope hẹp giới hạn thiệt hại khi token lộ, và khách cũng dễ đồng ý hơn khi màn hình xin quyền chỉ ghi đúng thứ cần. Nguyên lý này là "quyền tối thiểu" của môn CS.</p>

<h3>Giữ bí mật</h3>
<p>OWASP khuyên quản lý bí mật tập trung trong công cụ chuyên dụng, không để bí mật trong mã nguồn, giới hạn ai truy cập được, ghi nhật ký việc dùng và đổi khóa định kỳ [[owasp-secrets]]. Áp vào việc làm automation:</p>
<ul>
<li><strong>Để ở đâu:</strong> mục Credentials của n8n/Make (được mã hóa, tách khỏi node); biến môi trường hoặc file <code>.env</code> không đưa lên Git cho script.</li>
<li><strong>Không để ở đâu:</strong> trong URL (bị ghi vào log), trong node văn bản, trong code, trong file export workflow, trong prompt gửi AI, trong ảnh chụp màn hình, trong tin nhắn Zalo.</li>
<li><strong>Khi lộ:</strong> thu hồi và tạo khóa mới ngay, rồi mới tìm hiểu lộ thế nào. Xóa tin nhắn chứa khóa không làm khóa an toàn trở lại.</li>
</ul>

<h3>Tài khoản thuộc về ai</h3>
<div class="practice"><p>Với dự án freelance: tài khoản API, ứng dụng OAuth, tài khoản n8n/Make nên đứng tên khách (hoặc khách là chủ, bạn được mời làm thành viên). Bạn dùng quyền được cấp trong thời gian làm, và khi bàn giao thì khách thu hồi quyền của bạn mà hệ thống vẫn chạy. Nói rõ điều này từ lúc báo giá: nó bảo vệ cả khách lẫn bạn.</p></div>
`,
    example: `
<p><strong>Bài tập: tìm vấn đề trong mỗi cách làm.</strong></p>
<ol>
<li>Dán API key vào URL: <code>https://api.vidu.vn/orders?api_key=sk_live_abc...</code></li>
<li>Kết nối Google Sheets bằng scope toàn quyền Drive, vì "cho chắc".</li>
<li>Gửi file workflow.json cho bạn nhờ xem lỗi; credential nằm trong node HTTP dạng header viết tay.</li>
<li>Workflow báo 401 từ sáng; bạn bật tự động thử lại 10 lần.</li>
<li>Dùng tài khoản Gmail cá nhân của bạn để workflow gửi email báo giá cho khách của khách.</li>
</ol>
<details><summary><strong>Xem đáp án</strong></summary>
<ol>
<li>Khóa trong URL bị ghi vào log máy chủ, lịch sử trình duyệt, log của công cụ. Đưa vào header, và lấy từ kho credential.</li>
<li>Thừa quyền. Lộ token là lộ toàn bộ Drive. Chỉ xin scope Sheets (hoặc hẹp hơn nếu có).</li>
<li>Khóa đi theo file. Dùng mục Credentials để khóa tách khỏi node; trước khi gửi file, kiểm tra không còn bí mật. Nếu đã gửi: đổi khóa.</li>
<li>401 là lỗi xác thực, thử lại không làm khóa đúng lại; nhiều lần sai còn có thể bị khóa tài khoản. Kiểm tra token/refresh token, kết nối lại credential.</li>
<li>Email đi ra từ danh tính của bạn; khi bạn nghỉ làm hoặc đổi mật khẩu thì hệ thống chết, và thư từ khách hàng của khách nằm trong hộp thư của bạn. Dùng tài khoản thuộc doanh nghiệp của khách.</li>
</ol>
</details>
`,
    mistakes: [
      "Dùng tài khoản và khóa cá nhân của mình cho hệ thống của khách.",
      "Đặt khóa trong URL, trong node, trong code hoặc trong prompt.",
      "Xin scope rộng nhất 'cho chắc'.",
      "Không biết token có hạn, bất ngờ khi workflow báo 401 sau vài ngày hoặc vài tuần.",
      "Khóa bị lộ thì xóa tin nhắn thay vì thu hồi và đổi khóa."
    ],
    quiz: [
      { q: "Mục đích chính của OAuth 2.0 là gì?", options: ["Mã hóa dữ liệu", "Cho ứng dụng quyền truy cập giới hạn thay người dùng mà không cần mật khẩu của họ", "Tăng tốc API", "Thay thế HTTPS"], answer: 1, explain: "OAuth là ủy quyền có phạm vi, không phải đưa mật khẩu." },
      { q: "Refresh token dùng để làm gì?", options: ["Gọi API thay access token", "Lấy access token mới khi cái cũ hết hạn", "Đổi mật khẩu", "Xóa dữ liệu"], answer: 1, explain: "Access token sống ngắn; refresh token giúp chạy lâu dài mà không đăng nhập lại." },
      { q: "Phát hiện API key bị dán vào nhóm chat. Việc đầu tiên?", options: ["Xóa tin nhắn", "Thu hồi khóa và tạo khóa mới", "Đổi tên workflow", "Chờ xem có ai dùng không"], answer: 1, explain: "Đã lộ thì coi như mất; xóa tin nhắn không thu hồi được bản ai đó đã chép." },
      { q: "Tài khoản API trong dự án freelance nên đứng tên ai?", options: ["Freelancer", "Khách hàng", "Không ai", "Nhà cung cấp API"], answer: 1, explain: "Khách là chủ; freelancer được cấp quyền và bị thu hồi khi bàn giao." }
    ]
  });

  /* ---------------------------------------------------------------- API.5 */
  L.push({
    id: "p3-5",
    title: "Webhook và polling: nhận sự kiện cho đúng",
    minutes: 30,
    level: "Essential",
    prereq: ["p3-4"],
    sources: ["stripe-webhooks", "gh-webhook"],
    keypoints: [
      "Webhook: bên kia gọi vào URL của mình khi có sự kiện. Polling: mình hỏi định kỳ. Webhook nhanh và tiết kiệm hơn, polling đơn giản và chủ động hơn.",
      "URL webhook là cửa công khai: ai biết URL cũng gửi được. Phải xác minh chữ ký (HMAC) trước khi tin dữ liệu.",
      "Trả 2xx thật nhanh rồi mới xử lý nặng. Trả chậm thì bên gửi tưởng thất bại và gửi lại.",
      "Webhook có thể đến trùng và không theo thứ tự. Lưu ID sự kiện đã xử lý; đừng dựa vào thứ tự đến.",
      "Polling: lưu mốc đã đọc tới đâu, hỏi chồng một khoảng nhỏ để không sót, và lọc trùng bằng ID."
    ],
    problem: "Workflow nhận tin nhắn của khách qua webhook. Thỉnh thoảng một tin được lưu hai lần, quản lý nhận hai thông báo. Có hôm một tin 'hủy đặt tiệc' được xử lý trước tin 'đặt tiệc', nên trạng thái cuối cùng lại là 'đã đặt'. Và một ngày, có người phát hiện URL webhook và gửi vào hàng trăm 'tin nhắn' giả. Cả ba đều là hành vi bình thường của webhook mà người làm phải lường trước.",
    concepts: [
      { term: "Webhook", vi: "Móc sự kiện", def: "Cơ chế một hệ thống gửi HTTP request tới URL của bạn khi có sự kiện." },
      { term: "Polling", vi: "Hỏi định kỳ", def: "Cứ một khoảng thời gian lại gọi API hỏi có dữ liệu mới không." },
      { term: "HMAC signature", vi: "Chữ ký HMAC", def: "Mã tính từ nội dung request và một bí mật chung; khớp thì request đúng là từ bên gửi và không bị sửa." },
      { term: "At-least-once delivery", vi: "Gửi ít nhất một lần", def: "Bên gửi đảm bảo sự kiện tới ít nhất một lần, nghĩa là có thể tới nhiều lần." },
      { term: "Replay attack", vi: "Tấn công phát lại", def: "Kẻ xấu chép một request hợp lệ rồi gửi lại sau đó." },
      { term: "Cursor / watermark", vi: "Mốc đã đọc", def: "Giá trị ghi nhớ lần trước đã đọc tới đâu (thời gian, ID) để lần sau đọc tiếp." }
    ],
    body: `
<h3>Webhook hay polling</h3>
<p>Webhook giống người giao hàng bấm chuông khi hàng tới; polling giống bạn cứ 10 phút ra cổng xem có hàng chưa. Webhook phản ứng ngay và không tốn lượt hỏi vô ích. Polling không cần URL công khai, không sợ "chuông hỏng", và bạn tự quyết nhịp.</p>
<div class="table-wrap"><table><thead><tr><th></th><th>Webhook</th><th>Polling</th></tr></thead><tbody>
<tr><td>Độ trễ</td><td>Vài giây</td><td>Bằng chu kỳ hỏi</td></tr>
<tr><td>Cần URL công khai</td><td>Có</td><td>Không</td></tr>
<tr><td>Nếu mình sập một lúc</td><td>Bên gửi thường thử lại trong một thời gian; quá hạn là mất</td><td>Lần chạy sau đọc bù từ mốc cũ</td></tr>
<tr><td>Lỗi hay gặp</td><td>Trùng, sai thứ tự, request giả</td><td>Sót hoặc trùng ở ranh giới thời gian, tốn lượt gọi</td></tr>
</tbody></table></div>
<p>Thực tế hay dùng cả hai: webhook để phản ứng nhanh, và một lần polling mỗi đêm để đối soát, bắt những sự kiện webhook bị lỡ.</p>

<h3>Webhook 1: xác minh người gửi</h3>
<p>URL webhook là một cửa mở trên Internet. Bên gửi tử tế sẽ ký mỗi request: tính một mã HMAC từ nội dung request và một bí mật chỉ hai bên biết, rồi gửi kèm trong header. GitHub gửi chữ ký trong header <code>X-Hub-Signature-256</code>, là HMAC SHA-256 của nội dung, và khuyên so sánh bằng hàm so sánh thời gian hằng (constant-time) thay vì dấu <code>==</code> thường [[gh-webhook]]. Stripe làm tương tự, và nhấn mạnh phải dùng nội dung thô của request (không được parse rồi định dạng lại), cùng với mốc thời gian để chống phát lại request cũ [[stripe-webhooks]].</p>
<p>Ý nghĩa với bạn: nếu nền tảng có cơ chế ký, <strong>bật và kiểm tra nó</strong> trước mọi xử lý khác. Nếu nền tảng không ký, ít nhất dùng URL có phần bí mật dài, ngẫu nhiên, và kiểm tra dữ liệu (định dạng, ID có tồn tại thật không) trước khi tin.</p>

<h3>Webhook 2: trả lời nhanh, xử lý sau</h3>
<p>Bên gửi chờ một phản hồi 2xx; chờ quá lâu hoặc nhận mã lỗi thì coi như thất bại và gửi lại. Stripe yêu cầu endpoint trả mã 2xx nhanh, trước mọi logic phức tạp có thể gây quá giờ, và khuyên xử lý sự kiện qua hàng đợi bất đồng bộ để chịu được lúc sự kiện dồn dập [[stripe-webhooks]]. Một bước gọi AI mất 10 giây nằm giữa lúc nhận và lúc trả lời là đủ để tạo ra trùng lặp.</p>
<p>Mẫu thiết kế: <strong>nhận → kiểm tra chữ ký → lưu sự kiện → trả 200 → xử lý ở bước sau</strong>. Trong n8n, node Webhook có tùy chọn trả lời ngay khi nhận; phần xử lý nặng đặt phía sau.</p>

<h3>Webhook 3: trùng và sai thứ tự là chuyện bình thường</h3>
<p>Tài liệu Stripe nói thẳng: endpoint có thể nhận cùng một sự kiện nhiều lần, và không đảm bảo các sự kiện đến theo thứ tự đã xảy ra; cách xử lý là ghi lại ID sự kiện đã xử lý và bỏ qua sự kiện đã có [[stripe-webhooks]]. Đây là đặc điểm chung của webhook ở hầu hết nền tảng, không riêng Stripe.</p>
<ul>
<li><strong>Chống trùng:</strong> lưu ID sự kiện (hoặc ID tin nhắn, ID đơn) vào một bảng; gặp ID đã có thì dừng. Chi tiết ở API.7.</li>
<li><strong>Chống sai thứ tự:</strong> đừng suy trạng thái từ thứ tự sự kiện đến. Khi nhận sự kiện về một đơn, gọi API lấy trạng thái <em>hiện tại</em> của đơn đó; hoặc so mốc thời gian cập nhật và chỉ ghi khi mới hơn cái đang có.</li>
</ul>

<h3>Polling cho đúng</h3>
<pre><code>Lần chạy:
  moc = đọc mốc đã lưu (ví dụ 2026-12-13T08:00:00+07:00)
  lấy các bản ghi có updated_at &gt;= moc - 5 phút      # chồng 5 phút
  với mỗi bản ghi: nếu ID đã xử lý (và không đổi) thì bỏ qua
  xử lý phần còn lại
  lưu mốc mới = updated_at lớn nhất vừa thấy</code></pre>
<p>Ba ý: lưu mốc ở nơi bền (Sheets, database), không chỉ trong bộ nhớ của workflow; hỏi chồng lên một khoảng nhỏ vì đồng hồ hai hệ thống lệch nhau và vì bản ghi có thể được ghi chậm; và vì hỏi chồng nên chắc chắn sẽ thấy lại bản ghi cũ, phải lọc trùng bằng ID.</p>
<div class="practice"><p>Khi thử webhook, cố tình gửi cùng một sự kiện hai lần và gửi hai sự kiện đảo thứ tự. Nếu kết quả cuối vẫn đúng thì workflow mới đạt. Đa số workflow tự làm hỏng ở đúng bài thử này.</p></div>
`,
    example: `
<p><strong>Bài tập: thiết kế lại workflow sau.</strong></p>
<pre><code>[Webhook nhận tin nhắn]
  → [Gọi AI phân loại tin, ~8 giây]
  → [Thêm dòng vào Google Sheets]
  → [Gửi thông báo cho quản lý]
  → [Trả 200 cho nền tảng]</code></pre>
<ol>
<li>Vì sao workflow này hay tạo dòng trùng trong Sheets?</li>
<li>Viết lại thứ tự các bước.</li>
<li>Thêm gì để chặn request giả?</li>
</ol>
<details><summary><strong>Xem đáp án</strong></summary>
<ol>
<li>Trả 200 ở cuối, sau 8 giây AI và các bước khác. Nếu nền tảng chờ không đủ lâu, nó coi là thất bại và gửi lại; mỗi lần gửi lại chạy toàn bộ workflow lần nữa, và không có bước nào kiểm tra tin này đã xử lý chưa.</li>
<li>[Webhook] → [Kiểm tra chữ ký] → [Trả 200 ngay] → [Đã có ID tin này trong bảng chưa? Có thì dừng] → [Lưu ID, trạng thái 'mới'] → [AI phân loại] → [Ghi Sheets] → [Thông báo] → [Cập nhật trạng thái 'đã xử lý'].</li>
<li>Bật và kiểm tra chữ ký nếu nền tảng hỗ trợ; nếu không, URL có phần bí mật dài và kiểm tra dữ liệu với API của nền tảng (tin nhắn ID này có thật không) trước khi xử lý.</li>
</ol>
</details>
`,
    mistakes: [
      "Không kiểm tra chữ ký, để ai biết URL cũng kích hoạt được workflow.",
      "Xử lý nặng (gọi AI, ghi nhiều nơi) trước khi trả 200, khiến bên gửi gửi lại và tạo trùng.",
      "Giả định mỗi sự kiện chỉ đến một lần và đến đúng thứ tự.",
      "Polling mà không lưu mốc bền, hoặc không hỏi chồng nên sót bản ghi ở ranh giới.",
      "Chỉ dùng webhook mà không có đối soát định kỳ để bắt sự kiện bị lỡ."
    ],
    quiz: [
      { q: "Vì sao phải trả 2xx nhanh cho webhook?", options: ["Để tiết kiệm băng thông", "Vì trả chậm thì bên gửi coi là thất bại và gửi lại, gây trùng", "Vì bắt buộc theo luật", "Để AI chạy nhanh hơn"], answer: 1, explain: "Xử lý nặng nên đặt sau khi đã trả lời." },
      { q: "Chữ ký HMAC của webhook chứng minh điều gì?", options: ["Request đến nhanh", "Request do bên có bí mật chung gửi và nội dung không bị sửa", "Dữ liệu đã được mã hóa", "Người dùng đã đăng nhập"], answer: 1, explain: "HMAC xác thực nguồn gửi và toàn vẹn nội dung." },
      { q: "Nhận sự kiện 'hủy' trước sự kiện 'đặt' của cùng một đơn. Cách an toàn?", options: ["Xử lý theo thứ tự đến", "Bỏ sự kiện thứ hai", "Lấy trạng thái hiện tại của đơn từ API hoặc so mốc thời gian cập nhật", "Báo lỗi và dừng"], answer: 2, explain: "Không dựa vào thứ tự đến; dựa vào trạng thái thật." },
      { q: "Vì sao polling nên hỏi chồng lên một khoảng thời gian nhỏ?", options: ["Để chạy chậm hơn", "Để không sót bản ghi do lệch đồng hồ hoặc ghi chậm", "Để tạo dữ liệu trùng", "Vì API bắt buộc"], answer: 1, explain: "Hỏi chồng thì phải lọc trùng bằng ID." }
    ]
  });

  /* ---------------------------------------------------------------- API.6 */
  L.push({
    id: "p3-6",
    title: "Phân trang và giới hạn tốc độ",
    minutes: 30,
    level: "Essential",
    prereq: ["p3-5"],
    sources: ["gh-pagination", "mdn-429"],
    keypoints: [
      "API không trả hết dữ liệu một lần: trả từng trang. Lấy một trang là thấy 'đủ' khi thử, rồi sót dữ liệu khi chạy thật.",
      "Hai kiểu phân trang: theo số trang/offset (page=2) và theo con trỏ (cursor, link next). Lặp tới khi không còn trang sau.",
      "Phân trang theo offset có thể sót hoặc trùng khi dữ liệu thay đổi trong lúc đang đọc; cursor ổn định hơn.",
      "Rate limit: giới hạn số request trong một khoảng thời gian. Vượt thì nhận 429; header Retry-After (nếu có) cho biết chờ bao lâu.",
      "Giữ dưới giới hạn bằng cách: lấy nhiều bản ghi mỗi trang, dùng endpoint hàng loạt nếu có, dàn đều request, chỉ lấy dữ liệu đã thay đổi."
    ],
    problem: "Workflow lấy đơn hàng chạy hoàn hảo khi thử với tài khoản demo 30 đơn. Ở khách thật có 3.000 đơn mỗi tháng, báo cáo chỉ có 100 đơn đầu tiên, và không có lỗi nào được báo. Tuần sau thêm vòng lặp lấy hết các trang thì gặp 429 Too Many Requests giữa chừng. Đây là hai giới hạn mọi API đều có.",
    concepts: [
      { term: "Pagination", vi: "Phân trang", def: "Chia kết quả lớn thành nhiều trang, mỗi lần gọi lấy một trang." },
      { term: "Page size", vi: "Kích thước trang", def: "Số bản ghi mỗi trang, thường có giá trị tối đa (ví dụ 100)." },
      { term: "Offset pagination", vi: "Phân trang theo vị trí", def: "Lấy theo số trang hoặc vị trí bắt đầu: page=3, offset=200." },
      { term: "Cursor pagination", vi: "Phân trang theo con trỏ", def: "Mỗi trang trả về một mã trỏ tới trang tiếp theo." },
      { term: "Rate limit", vi: "Giới hạn tốc độ", def: "Số request tối đa cho phép trong một khoảng thời gian." },
      { term: "Retry-After", vi: "Chờ rồi thử lại", def: "Header cho biết nên chờ bao lâu trước khi gửi lại." }
    ],
    body: `
<h3>Phân trang: lấy cho hết</h3>
<p>Hình dung một cuốn danh bạ dày: thư viện chỉ cho mượn từng chương. Muốn đọc hết phải mượn lần lượt tới chương cuối. Gọi API danh sách cũng vậy: mỗi lần chỉ nhận một trang, và phải lặp.</p>
<p><strong>Kiểu 1, theo số trang:</strong></p>
<pre><code>GET /orders?page=1&amp;per_page=100
GET /orders?page=2&amp;per_page=100
...  dừng khi trang trả về ít hơn 100 bản ghi, hoặc rỗng</code></pre>
<p><strong>Kiểu 2, theo con trỏ hoặc link:</strong> response kèm một mã hoặc URL tới trang sau. GitHub trả header <code>link</code> chứa URL các trang next, prev, first, last, và cho chọn số bản ghi mỗi trang bằng <code>per_page</code>, tối đa 100 với đa số endpoint [[gh-pagination]].</p>
<pre><code>trang = gọi /orders
lặp:
    xử lý trang.data
    nếu không có trang.next_cursor: dừng
    trang = gọi /orders?cursor=trang.next_cursor</code></pre>

<h3>Bẫy của phân trang theo số trang</h3>
<p>Giả sử bạn đang đọc trang 2 (bản ghi 101–200) thì có 5 đơn mới được thêm vào đầu danh sách. Mọi bản ghi bị đẩy lùi 5 vị trí, trang 3 sẽ bắt đầu bằng 5 bản ghi bạn đã đọc ở trang 2: trùng. Nếu có bản ghi bị xóa thì ngược lại: sót. Phân trang theo con trỏ ổn định hơn vì con trỏ gắn với bản ghi chứ không với vị trí. Khi chỉ có kiểu số trang: sắp xếp theo một trường không đổi (ID tăng dần, thời gian tạo), lọc theo khoảng thời gian cố định, và luôn lọc trùng bằng ID.</p>

<h3>Rate limit: gọi chậm lại</h3>
<p>Nhà cung cấp API giới hạn số request để bảo vệ hệ thống của họ: ví dụ 60 request mỗi phút, hoặc 10.000 mỗi ngày, tính theo tài khoản hoặc theo ứng dụng. Vượt giới hạn thì nhận mã 429 Too Many Requests; response có thể kèm header <code>Retry-After</code> cho biết nên chờ bao lâu trước khi gửi lại [[mdn-429]]. Nhiều API còn trả các header cho biết còn bao nhiêu lượt và khi nào reset; tên header khác nhau giữa các nhà cung cấp, đọc ở mục Rate limits của tài liệu.</p>
<p>Năm cách giữ dưới giới hạn, theo thứ tự nên thử:</p>
<ol>
<li><strong>Chỉ lấy cái đã thay đổi:</strong> lọc theo <code>updated_since</code> thay vì lấy lại toàn bộ mỗi lần.</li>
<li><strong>Trang lớn nhất cho phép:</strong> 100 bản ghi mỗi trang thay vì 20 là giảm 5 lần số request.</li>
<li><strong>Endpoint hàng loạt (batch):</strong> nhiều API cho tạo hoặc cập nhật nhiều bản ghi trong một request.</li>
<li><strong>Dàn đều:</strong> thêm khoảng nghỉ giữa các request, xử lý theo lô nhỏ. n8n có tùy chọn chia lô và chờ giữa các lô trong node HTTP Request.</li>
<li><strong>Gặp 429 thì chờ:</strong> theo Retry-After nếu có, không thì chờ tăng dần (API.7). Không bao giờ thử lại ngay lập tức trong vòng lặp.</li>
</ol>
<p>Lưu ý giới hạn thường tính chung cho cả tài khoản: ba workflow cùng dùng một khóa thì chia nhau một giới hạn.</p>
<div class="practice"><p>Khi thử workflow, luôn thử với khối lượng gần thật: tạo hoặc mượn dữ liệu nhiều hơn một trang. Lỗi "chỉ lấy trang đầu" không bao giờ lộ ra với dữ liệu demo 30 bản ghi, và nó im lặng: báo cáo vẫn ra, chỉ là thiếu.</p></div>
`,
    example: `
<p><strong>Bài tập.</strong> Một API: tối đa 50 bản ghi mỗi trang, giới hạn 30 request mỗi phút. Khách có 4.000 sản phẩm, muốn cập nhật tồn kho từ file Excel lên API mỗi tối. API có endpoint cập nhật một sản phẩm, và endpoint cập nhật hàng loạt tối đa 100 sản phẩm mỗi request.</p>
<ol>
<li>Đọc toàn bộ danh sách sản phẩm cần bao nhiêu request, mất tối thiểu bao lâu?</li>
<li>Cập nhật từng sản phẩm một thì mất bao lâu? Dùng endpoint hàng loạt thì sao?</li>
<li>Cách nào giảm thêm nữa?</li>
</ol>
<details><summary><strong>Xem đáp án</strong></summary>
<ol>
<li>4.000 / 50 = 80 request; với 30 request mỗi phút là khoảng 3 phút (chưa tính phần cập nhật).</li>
<li>Từng cái: 4.000 request, khoảng 134 phút, hơn 2 tiếng, và rất dễ gặp 429. Hàng loạt: 4.000 / 100 = 40 request, khoảng 1–2 phút.</li>
<li>Chỉ gửi sản phẩm có tồn kho <em>thay đổi</em> so với lần trước (so với bản lưu hôm qua): thường chỉ vài trăm, tức vài request. Không cần đọc lại toàn bộ danh sách mỗi tối nếu đã lưu ánh xạ mã hàng ↔ ID của API.</li>
</ol>
</details>
`,
    mistakes: [
      "Chỉ lấy trang đầu tiên; lỗi không hiện ra với dữ liệu thử nhỏ.",
      "Vòng lặp phân trang không có điều kiện dừng đúng, chạy mãi hoặc dừng sớm.",
      "Phân trang theo số trang trên dữ liệu đang thay đổi mà không lọc trùng.",
      "Gặp 429 thì thử lại ngay trong vòng lặp, làm tình hình tệ hơn.",
      "Cập nhật từng bản ghi một khi API có endpoint hàng loạt.",
      "Quên rằng nhiều workflow dùng chung một tài khoản thì dùng chung giới hạn."
    ],
    quiz: [
      { q: "API trả 100 bản ghi và có next_cursor. Nghĩa là?", options: ["Đã đủ dữ liệu", "Còn trang sau, phải gọi tiếp với cursor đó", "Lỗi", "Phải đổi khóa"], answer: 1, explain: "Có con trỏ trang sau thì còn dữ liệu." },
      { q: "Mã 429 nghĩa là gì?", options: ["Không tìm thấy", "Gọi quá nhiều trong một khoảng thời gian", "Sai khóa", "Server lỗi"], answer: 1, explain: "Too Many Requests; chờ rồi thử lại." },
      { q: "Header Retry-After cho biết điều gì?", options: ["Số trang còn lại", "Nên chờ bao lâu trước khi gửi lại", "Phiên bản API", "Ai gửi request"], answer: 1, explain: "Dùng giá trị này thay vì tự đoán thời gian chờ." },
      { q: "Cách hiệu quả nhất để giảm số request khi đồng bộ hằng ngày?", options: ["Gọi nhanh hơn", "Chỉ lấy và gửi dữ liệu đã thay đổi", "Dùng trang nhỏ hơn", "Tạo thêm tài khoản"], answer: 1, explain: "Phần lớn dữ liệu không đổi giữa hai lần chạy." }
    ]
  });

  /* ---------------------------------------------------------------- API.7 */
  L.push({
    id: "p3-7",
    title: "Lỗi, thử lại và idempotency: chạy lại không bị trùng",
    minutes: 30,
    level: "Essential",
    prereq: ["p3-6"],
    sources: ["aws-retry", "stripe-idem", "rfc9110"],
    keypoints: [
      "Chia lỗi làm hai: tạm thời (timeout, 429, 5xx) thì thử lại; vĩnh viễn (400, 401, 403, 404, 422) thì không, mà báo người hoặc đưa vào danh sách lỗi.",
      "Mọi lời gọi ra ngoài phải có timeout. Không có timeout, một API treo làm cả workflow treo.",
      "Thử lại với khoảng chờ tăng dần (exponential backoff), có giới hạn số lần, cộng thêm một chút ngẫu nhiên (jitter).",
      "Idempotency: thao tác chạy nhiều lần cho kết quả như chạy một lần. Đây là điều kiện để được phép thử lại.",
      "Với POST: dùng idempotency key nếu API hỗ trợ; nếu không, tự chống trùng bằng ID nghiệp vụ và kiểm tra 'đã tồn tại chưa' trước khi tạo.",
      "Thiết kế mỗi bước để chạy lại được: workflow lỗi ở bước 4 thì chạy lại từ bước 4 mà không làm lại hậu quả của bước 1–3."
    ],
    problem: "Workflow tạo hóa đơn nháp trên phần mềm kế toán cho mỗi đơn bán buôn. Một hôm mạng chập chờn, bước tạo hóa đơn timeout, n8n tự thử lại 3 lần. Cuối ngày kế toán thấy một đơn có ba hóa đơn nháp. Với dữ liệu tiền, 'thử lại cho chắc' mà không có idempotency còn nguy hiểm hơn không thử lại.",
    concepts: [
      { term: "Transient error", vi: "Lỗi tạm thời", def: "Lỗi có thể tự hết: mạng chập chờn, server quá tải, bị giới hạn tốc độ." },
      { term: "Permanent error", vi: "Lỗi vĩnh viễn", def: "Lỗi thử lại y hệt vẫn sai: dữ liệu không hợp lệ, sai khóa, không có quyền." },
      { term: "Timeout", vi: "Hết giờ chờ", def: "Thời gian tối đa chờ phản hồi; quá thì bỏ và coi là chưa biết kết quả." },
      { term: "Exponential backoff", vi: "Giãn cách tăng dần", def: "Mỗi lần thử lại chờ lâu hơn lần trước, thường gấp đôi, có mức trần." },
      { term: "Jitter", vi: "Độ lệch ngẫu nhiên", def: "Thêm một lượng ngẫu nhiên vào thời gian chờ để nhiều client không thử lại cùng lúc." },
      { term: "Idempotency key", vi: "Khóa chống trùng", def: "Mã duy nhất gửi kèm request để server nhận ra lần gửi lại và không làm lần hai." }
    ],
    body: `
<h3>Thử lại cái gì, không thử lại cái gì</h3>
<div class="table-wrap"><table><thead><tr><th>Lỗi</th><th>Loại</th><th>Xử lý</th></tr></thead><tbody>
<tr><td>Timeout, mất kết nối</td><td>Tạm thời, <strong>kết quả chưa biết</strong></td><td>Thử lại chỉ khi thao tác idempotent; nếu không, kiểm tra trước</td></tr>
<tr><td>429</td><td>Tạm thời</td><td>Chờ theo Retry-After rồi thử lại</td></tr>
<tr><td>500, 502, 503, 504</td><td>Tạm thời</td><td>Thử lại có giãn cách, giới hạn số lần</td></tr>
<tr><td>400, 422</td><td>Vĩnh viễn</td><td>Không thử lại; đưa bản ghi vào danh sách lỗi kèm lý do</td></tr>
<tr><td>401, 403</td><td>Vĩnh viễn (tới khi người sửa)</td><td>Dừng workflow, báo người kiểm tra credential/quyền</td></tr>
<tr><td>404</td><td>Thường vĩnh viễn</td><td>Kiểm tra ID; bản ghi có thể đã bị xóa</td></tr>
</tbody></table></div>
<p>Timeout đặc biệt nhất: nó không có nghĩa là thất bại, mà là <em>không biết</em>. Server có thể đã làm xong và chỉ có phản hồi bị mất.</p>

<h3>Timeout, giãn cách và jitter</h3>
<p>Bài viết của AWS về chủ đề này tóm lại mấy nguyên tắc: mọi lời gọi tới hệ thống khác cần có timeout; thử lại hữu ích cho lỗi tạm thời nhưng làm tăng tải, nên chỉ thử lại ở một tầng; giữa các lần thử chờ tăng dần theo cấp số nhân, có mức trần; cộng thêm độ ngẫu nhiên (jitter) để các client không cùng thử lại một lúc tạo thành đợt tải dồn; và các API có tác dụng phụ nên được thiết kế idempotent để thử lại an toàn [[aws-retry]].</p>
<pre><code>Lần 1 lỗi → chờ ~2 giây (± ngẫu nhiên)
Lần 2 lỗi → chờ ~4 giây
Lần 3 lỗi → chờ ~8 giây
Lần 4 lỗi → dừng, đưa vào danh sách lỗi, báo người</code></pre>
<p>"Chỉ thử lại ở một tầng" nghĩa là: nếu node HTTP đã tự thử lại 3 lần, thì đừng đặt thêm một vòng thử lại 3 lần bao quanh cả workflow; 3 × 3 = 9 lần gọi vào một hệ thống đang quá tải.</p>

<h3>Idempotency: điều kiện để được thử lại</h3>
<p>Bật công tắc đèn ở vị trí "bật" là idempotent: bấm bao nhiêu lần đèn vẫn sáng. Nút "đảo trạng thái" thì không: bấm hai lần là tắt. Theo chuẩn HTTP, GET, PUT, DELETE là idempotent, POST thì không [[rfc9110]]. Nên vấn đề nằm ở các thao tác tạo mới: tạo đơn, tạo hóa đơn, gửi tin, chuyển tiền.</p>
<p><strong>Cách 1: idempotency key do API hỗ trợ.</strong> Stripe cho gửi kèm header <code>Idempotency-Key</code> với mỗi POST: nếu lỗi kết nối, gửi lại cùng request với cùng khóa thì không tạo đối tượng thứ hai; Stripe lưu kết quả của lần đầu và trả lại cho các lần gửi lại cùng khóa, và khuyên dùng chuỗi ngẫu nhiên đủ dài như UUID v4 làm khóa [[stripe-idem]]. Nhiều API thanh toán, gửi tin có cơ chế tương tự; tìm chữ "idempotency" trong tài liệu.</p>
<p><strong>Cách 2: tự chống trùng bằng ID nghiệp vụ</strong> (khi API không hỗ trợ):</p>
<ul>
<li>Gắn mã của mình vào bản ghi bên kia: ví dụ trường ghi chú hoặc mã tham chiếu của hóa đơn = mã đơn bán hàng. Trước khi tạo, tìm xem đã có hóa đơn mang mã tham chiếu đó chưa.</li>
<li>Giữ một bảng "đã xử lý": mã đơn → ID hóa đơn đã tạo, thời điểm. Bước tạo chỉ chạy khi mã đơn chưa có trong bảng.</li>
<li>Nếu API có ràng buộc duy nhất (mã số không được trùng), tận dụng nó: lần tạo thứ hai bị từ chối với 409 thay vì tạo trùng.</li>
</ul>
<p>Lưu ý: khóa idempotency nên sinh <strong>một lần cho mỗi việc nghiệp vụ</strong> (ví dụ từ mã đơn), không sinh mới mỗi lần thử lại; sinh mới thì server coi là việc mới.</p>

<h3>Workflow chạy lại được</h3>
<p>Workflow 5 bước lỗi ở bước 4. Bấm "chạy lại" thì bước 1–3 có làm lại không? Nếu bước 2 là "gửi tin cho khách" thì khách nhận hai tin. Hai cách thiết kế:</p>
<ul>
<li><strong>Mỗi bước tự kiểm tra:</strong> bước gửi tin kiểm tra trạng thái 'đã gửi' trước khi gửi; bước tạo hóa đơn kiểm tra 'đã có hóa đơn' trước khi tạo.</li>
<li><strong>Lưu trạng thái từng bản ghi</strong> (API.9): chạy lại thì bắt đầu từ bước tương ứng với trạng thái hiện tại.</li>
</ul>
<div class="practice"><p>Với thao tác tiền, hóa đơn, tin gửi khách: tắt tự động thử lại của công cụ cho tới khi bạn trả lời được câu hỏi "gửi lại request này hai lần thì chuyện gì xảy ra?". Nếu câu trả lời là "tạo hai cái", phải có idempotency trước, rồi mới bật thử lại.</p></div>
`,
    example: `
<p><strong>Bài tập: với mỗi bước, có được tự động thử lại không? Cần thêm gì?</strong></p>
<ol>
<li>GET danh sách đơn hôm nay, nhận 503.</li>
<li>POST tạo hóa đơn nháp trên phần mềm kế toán, timeout. API không hỗ trợ idempotency key, nhưng hóa đơn có trường "mã tham chiếu".</li>
<li>POST gửi tin nhắn Zalo cho khách, nhận 500.</li>
<li>PUT cập nhật tồn kho sản phẩm CAM01 về 120, timeout.</li>
<li>POST tạo khách hàng, nhận 422 "phone invalid".</li>
</ol>
<details><summary><strong>Xem đáp án</strong></summary>
<ol>
<li>Có. GET chỉ đọc; thử lại có giãn cách.</li>
<li>Không thử lại mù. Trước khi tạo lại, tìm hóa đơn có mã tham chiếu = mã đơn; có rồi thì lấy ID đó, chưa có thì mới tạo. Từ đầu nên luôn điền mã tham chiếu khi tạo.</li>
<li>Cẩn thận: 500 có thể xảy ra sau khi tin đã gửi. Nếu API có idempotency key hoặc ID tin để kiểm tra trạng thái thì dùng; nếu không, chấp nhận rủi ro trùng hay rủi ro sót là quyết định nghiệp vụ, phải hỏi khách (với tin xác nhận đặt cọc, trùng thường đỡ hại hơn sót).</li>
<li>Có. PUT đặt về một giá trị cụ thể là idempotent: đặt 120 hai lần vẫn là 120. (Nếu API là "trừ 5" thay vì "đặt bằng 120" thì không idempotent; đây là lý do nên thiết kế cập nhật dạng 'đặt bằng'.)</li>
<li>Không. Lỗi vĩnh viễn: đưa vào danh sách lỗi kèm lý do để người sửa số điện thoại.</li>
</ol>
</details>
`,
    mistakes: [
      "Bật thử lại cho mọi lỗi, kể cả 4xx.",
      "Coi timeout là thất bại rồi tạo lại, sinh bản ghi trùng.",
      "Không đặt timeout cho lời gọi API.",
      "Thử lại ngay không chờ, hoặc thử lại ở nhiều tầng chồng nhau.",
      "Sinh idempotency key mới mỗi lần thử lại.",
      "Thiết kế cập nhật dạng 'cộng thêm/trừ đi' thay vì 'đặt bằng', làm mất tính idempotent."
    ],
    quiz: [
      { q: "Lỗi nào KHÔNG nên tự động thử lại?", options: ["503", "429", "Timeout của một GET", "422"], answer: 3, explain: "422 là dữ liệu không hợp lệ; gửi lại y hệt vẫn sai." },
      { q: "Vì sao thêm jitter vào thời gian chờ?", options: ["Để chờ ngắn hơn", "Để các client không thử lại cùng một lúc", "Để mã hóa request", "Vì API yêu cầu"], answer: 1, explain: "Nhiều client cùng thử lại cùng lúc tạo đợt tải dồn." },
      { q: "Idempotency key nên được tạo thế nào?", options: ["Mới cho mỗi lần thử lại", "Một lần cho mỗi việc nghiệp vụ, dùng lại khi thử lại", "Dùng chung cho mọi request", "Dùng email khách"], answer: 1, explain: "Cùng khóa thì server nhận ra là lần gửi lại của cùng một việc." },
      { q: "Thao tác nào là idempotent?", options: ["Trừ tồn kho 5 đơn vị", "Đặt tồn kho bằng 120", "Gửi một tin nhắn", "Tạo một hóa đơn"], answer: 1, explain: "Đặt bằng một giá trị cụ thể thì làm bao nhiêu lần kết quả vẫn vậy." }
    ]
  });

  /* ---------------------------------------------------------------- API.8 */
  L.push({
    id: "p3-8",
    title: "Ánh xạ và kiểm tra dữ liệu giữa hai hệ thống",
    minutes: 30,
    level: "Essential",
    prereq: ["p3-7"],
    sources: ["rfc3339", "json-schema", "n8n-data"],
    keypoints: [
      "Làm bảng ánh xạ trường trước khi build: trường nguồn → trường đích, kiểu, bắt buộc, quy tắc đổi, giá trị mặc định.",
      "Năm chỗ hay sai: số đang là chuỗi, định dạng số kiểu Việt Nam (1.500.000), ngày giờ và múi giờ, tiền, mã định danh giữa hai hệ thống.",
      "Ngày giờ truyền giữa hệ thống dùng chuẩn RFC 3339/ISO 8601 có múi giờ: 2026-12-13T09:30:00+07:00. Ngày không có múi giờ là ngày mơ hồ.",
      "Phân biệt rỗng, null và thiếu trường; mỗi cái có thể mang nghĩa nghiệp vụ khác nhau.",
      "Kiểm tra dữ liệu ngay ở cửa vào (validation), bằng quy tắc rõ ràng hoặc JSON Schema. Bản ghi không hợp lệ thì tách ra danh sách lỗi, không cho đi tiếp.",
      "Giữ một bảng ánh xạ mã: mã của hệ thống A ↔ ID của hệ thống B. Đây là xương sống của mọi tích hợp lâu dài."
    ],
    problem: "Đơn từ phần mềm bán hàng sang phần mềm kế toán: giá '1.500.000' bị hiểu thành 1,5; đơn lúc 23:30 ngày 31 bị ghi sang ngày 1 tháng sau vì múi giờ UTC; khách 'Anh Toàn - 0912...' bên này là mã KH0042 bên kia mà không ai nối. Phần lớn công sức của một tích hợp không nằm ở gọi API, mà ở chỗ làm cho dữ liệu của hai bên hiểu nhau.",
    concepts: [
      { term: "Field mapping", vi: "Ánh xạ trường", def: "Quy định trường nào của nguồn đi vào trường nào của đích, và đổi thế nào." },
      { term: "Validation", vi: "Kiểm tra hợp lệ", def: "Xác nhận dữ liệu đúng kiểu, đủ trường, trong khoảng cho phép trước khi dùng." },
      { term: "Normalization", vi: "Chuẩn hóa", def: "Đưa dữ liệu về một dạng thống nhất: bỏ khoảng trắng, chuẩn số điện thoại, chuẩn mã." },
      { term: "ISO 8601 / RFC 3339", vi: "Chuẩn ngày giờ", def: "Định dạng ngày giờ chuẩn quốc tế: 2026-12-13T09:30:00+07:00." },
      { term: "External ID", vi: "Mã ngoài", def: "Mã của hệ thống khác được lưu lại để nối hai bản ghi cùng một thực thể." },
      { term: "JSON Schema", vi: "Lược đồ JSON", def: "Chuẩn mô tả hình dạng hợp lệ của dữ liệu JSON để kiểm tra tự động." }
    ],
    body: `
<h3>Bảng ánh xạ: làm trước khi build</h3>
<div class="table-wrap"><table><thead><tr><th>Nguồn (bán hàng)</th><th>Đích (kế toán)</th><th>Kiểu đích</th><th>Bắt buộc</th><th>Quy tắc</th></tr></thead><tbody>
<tr><td>order_code</td><td>so_tham_chieu</td><td>chuỗi</td><td>Có</td><td>Giữ nguyên; dùng để chống trùng</td></tr>
<tr><td>customer.phone</td><td>ma_khach</td><td>chuỗi</td><td>Có</td><td>Chuẩn hóa SĐT → tra bảng ánh xạ → mã KH; không thấy thì đưa vào danh sách lỗi</td></tr>
<tr><td>created_at</td><td>ngay_chung_tu</td><td>ngày</td><td>Có</td><td>Đổi về giờ Việt Nam rồi lấy phần ngày</td></tr>
<tr><td>items[].price</td><td>don_gia</td><td>số nguyên (đồng)</td><td>Có</td><td>Bỏ dấu phân cách, kiểm tra &gt; 0</td></tr>
<tr><td>note</td><td>dien_giai</td><td>chuỗi</td><td>Không</td><td>Cắt 250 ký tự; rỗng thì để trống</td></tr>
</tbody></table></div>
<p>Bảng này là tài liệu quan trọng nhất của tích hợp: khách duyệt nó (họ hiểu nghiệp vụ hơn bạn), AI dùng nó để viết code đúng, và người bảo trì dùng nó khi một bên đổi định dạng.</p>

<h3>Năm chỗ hay sai</h3>
<h4>1. Số đang là chuỗi</h4>
<p>"150000" (chuỗi) cộng "50000" (chuỗi) ra "15000050000", như bài PY.1. Đổi kiểu ở cửa vào, không phải giữa chừng.</p>
<h4>2. Định dạng số theo vùng</h4>
<p>"1.500.000" kiểu Việt Nam là một triệu rưỡi; chương trình kiểu Mỹ đọc dấu chấm là phần thập phân. "1,5" thì ngược lại. Quy tắc an toàn: trong dữ liệu truyền giữa hệ thống, số không có dấu phân cách nghìn; chỉ định dạng khi hiển thị cho người.</p>
<h4>3. Ngày giờ và múi giờ</h4>
<p>RFC 3339 là chuẩn ngày giờ cho Internet, dựa trên ISO 8601, ghi kèm độ lệch múi giờ, ví dụ <code>2026-12-13T09:30:00+07:00</code> hoặc dạng UTC có chữ Z [[rfc3339]]. Nhiều API trả thời gian theo UTC: đơn lúc 23:30 giờ Việt Nam ngày 31/12 là 16:30Z cùng ngày, nhưng đơn lúc 06:00 sáng 01/01 giờ Việt Nam lại là 23:00Z ngày 31/12. Lấy "phần ngày" mà không đổi múi giờ là đơn nhảy sang ngày, sang tháng khác: sai báo cáo, sai kỳ kế toán. Quy tắc: truyền và lưu có múi giờ; đổi về giờ Việt Nam ngay trước khi lấy ngày chứng từ.</p>
<h4>4. Tiền</h4>
<p>Lưu bằng số nguyên đơn vị nhỏ nhất (đồng), hoặc Decimal; không dùng float (PY.1). Ghi rõ đơn vị tiền tệ nếu có hơn một. Làm tròn ở đâu, theo quy tắc nào (từng dòng hay tổng) phải thống nhất với kế toán, vì làm tròn khác chỗ là tổng lệch vài đồng.</p>
<h4>5. Mã định danh</h4>
<p>Khách "0912 345 678" bên bán hàng là "KH0042" bên kế toán. Cần một <strong>bảng ánh xạ mã</strong> (mã A ↔ ID B), cập nhật khi có khách, sản phẩm mới. Khi không tìm thấy ánh xạ: đừng tự tạo khách mới một cách im lặng (sinh trùng); đưa vào danh sách chờ người xác nhận.</p>

<h3>Rỗng, null, hay thiếu</h3>
<pre><code>{"discount": 0}       # có giảm giá, bằng 0
{"discount": null}    # có trường, nhưng chưa có giá trị
{}                    # không có trường discount</code></pre>
<p>Ba trường hợp có thể mang ba nghĩa khác nhau. Với cập nhật dạng PATCH, nhiều API hiểu "gửi null" là "xóa giá trị", còn "không gửi" là "giữ nguyên". Đọc tài liệu, và đừng để công cụ tự biến trường rỗng thành 0 hay chuỗi rỗng.</p>

<h3>Kiểm tra ở cửa vào</h3>
<p>Kiểm tra mỗi bản ghi ngay khi nhận, trước mọi bước có tác dụng phụ: đủ trường bắt buộc, đúng kiểu, giá trị trong khoảng hợp lệ (số lượng &gt; 0, ngày không ở tương lai xa), giá trị liệt kê nằm trong danh sách cho phép. JSON Schema là cách mô tả các quy tắc này theo chuẩn, dùng từ khóa về kiểu, trường bắt buộc, khoảng giá trị để kiểm tra tự động dữ liệu JSON [[json-schema]]:</p>
<pre><code>{
  "type": "object",
  "required": ["order_code", "phone", "total"],
  "properties": {
    "order_code": { "type": "string", "minLength": 1 },
    "phone": { "type": "string", "pattern": "^0[0-9]{9}$" },
    "total": { "type": "integer", "minimum": 1 },
    "channel": { "enum": ["ban_le", "ban_buon"] }
  }
}</code></pre>
<p>Schema này cũng là thứ bạn đưa cho AI khi muốn AI trả đầu ra có cấu trúc: AI phải trả JSON khớp schema, và bạn kiểm tra lại bằng chính schema đó trước khi dùng. Trong n8n, mỗi item là một object JSON [[n8n-data]], nên bước kiểm tra là một node Code hoặc node If đặt ngay sau trigger, chia item thành hai nhánh: hợp lệ đi tiếp, không hợp lệ vào danh sách lỗi kèm lý do.</p>
<div class="practice"><p>Đừng "sửa giùm" dữ liệu sai một cách thầm lặng (đoán số điện thoại, tự đổi ngày). Chuẩn hóa những gì có quy tắc chắc chắn (bỏ khoảng trắng, bỏ dấu chấm trong số tiền), còn lại đưa vào danh sách lỗi cho người xem. Dữ liệu kế toán bị sửa sai mà không có dấu vết thì tệ hơn dữ liệu bị dừng lại chờ duyệt.</p></div>
`,
    example: `
<p><strong>Bài tập: bản ghi sau từ phần mềm bán hàng (giờ trong API là UTC) cần đưa sang kế toán theo bảng ánh xạ ở trên. Liệt kê mọi chỗ phải xử lý và kết quả.</strong></p>
<pre><code>{"order_code": "BB-1207", "customer": {"phone": " 0912.345.678 "},
 "created_at": "2026-11-30T18:15:00Z",
 "items": [{"sku": "cam01", "price": "1.500.000", "qty": "2"}],
 "note": null}</code></pre>
<details><summary><strong>Xem đáp án</strong></summary>
<ol>
<li><strong>phone:</strong> bỏ khoảng trắng và dấu chấm → "0912345678"; khớp mẫu 10 số; tra bảng ánh xạ ra mã KH. Không thấy thì vào danh sách lỗi, không tự tạo khách.</li>
<li><strong>created_at:</strong> 18:15 UTC ngày 30/11 = 01:15 ngày 01/12 giờ Việt Nam (+7). Ngày chứng từ là 01/12, thuộc kỳ tháng 12, không phải tháng 11.</li>
<li><strong>price:</strong> chuỗi định dạng Việt Nam → bỏ dấu chấm → số nguyên 1500000.</li>
<li><strong>qty:</strong> chuỗi "2" → số 2.</li>
<li><strong>sku:</strong> "cam01" → chuẩn hóa hoa/thường theo quy ước của hệ thống đích (ví dụ "CAM01"), rồi tra ánh xạ mã hàng.</li>
<li><strong>note:</strong> null → để trống, không ghi chữ "null" vào diễn giải.</li>
<li><strong>order_code:</strong> giữ nguyên làm số tham chiếu, dùng để kiểm tra trùng trước khi tạo (API.7).</li>
</ol>
</details>
`,
    mistakes: [
      "Build trước, làm bảng ánh xạ sau (hoặc không làm).",
      "Để số ở dạng chuỗi tới tận bước tính toán.",
      "Lấy phần ngày từ thời gian UTC, làm đơn nhảy sang ngày hoặc kỳ khác.",
      "Dùng float cho tiền; làm tròn không thống nhất với kế toán.",
      "Không tìm thấy ánh xạ mã thì tự tạo bản ghi mới, sinh trùng khách, trùng hàng.",
      "Tự 'sửa giùm' dữ liệu sai mà không để lại dấu vết."
    ],
    quiz: [
      { q: "Thời gian 2026-12-31T17:30:00Z là mấy giờ ngày nào ở Việt Nam (+07:00)?", options: ["17:30 ngày 31/12", "00:30 ngày 01/01/2027", "10:30 ngày 31/12", "23:30 ngày 31/12"], answer: 1, explain: "Cộng 7 giờ: 17:30 + 7 = 00:30 ngày hôm sau." },
      { q: "Chuỗi '1.500.000' từ hệ thống Việt Nam nên được đổi thành?", options: ["1.5", "1500000", "1500", "Giữ nguyên chuỗi"], answer: 1, explain: "Dấu chấm là phân cách nghìn; dữ liệu truyền đi không nên có dấu phân cách." },
      { q: "Không tìm thấy mã khách tương ứng ở hệ thống đích. Cách an toàn?", options: ["Tự tạo khách mới", "Bỏ qua đơn", "Đưa vào danh sách chờ người xác nhận", "Gán cho khách lẻ"], answer: 2, explain: "Tự tạo dễ sinh trùng; bỏ qua thì sót; người xác nhận là an toàn nhất." },
      { q: "JSON Schema dùng để làm gì trong tích hợp?", options: ["Mã hóa dữ liệu", "Mô tả và tự động kiểm tra hình dạng hợp lệ của dữ liệu JSON", "Gọi API", "Lưu mật khẩu"], answer: 1, explain: "Dùng cả để kiểm tra dữ liệu đầu vào và đầu ra có cấu trúc của AI." }
    ]
  });

  /* ---------------------------------------------------------------- API.9 */
  L.push({
    id: "p3-9",
    title: "Thiết kế workflow chịu lỗi: trạng thái, người duyệt, nhánh lỗi",
    minutes: 30,
    level: "Essential",
    prereq: ["p3-8"],
    sources: ["n8n-error", "n8n-wait", "stripe-webhooks"],
    keypoints: [
      "Mỗi bản ghi đi qua workflow có một trạng thái lưu bền: mới → đang xử lý → chờ duyệt → hoàn tất / lỗi. Trạng thái là thứ cho phép chạy lại, đối soát và trả lời khách.",
      "Bước có tác động lớn (gửi khách, tạo hóa đơn, chi tiền, đăng bài) đặt sau một cổng người duyệt.",
      "Mỗi workflow có một nhánh lỗi: workflow lỗi riêng báo người, kèm đủ thông tin để sửa.",
      "Bản ghi lỗi không biến mất: vào danh sách lỗi (dead-letter) kèm lý do, có cách đưa lại vào luồng sau khi sửa.",
      "Chia workflow lớn thành các workflow nhỏ, mỗi cái một việc, nối với nhau qua trạng thái hoặc hàng đợi.",
      "Bước AI là một bước như mọi bước: đầu ra phải được kiểm tra, có nhánh dự phòng khi AI trả sai hoặc không chắc."
    ],
    problem: "Workflow 25 node chạy một mạch: nhận tin, AI phân loại, ghi Sheets, gửi báo giá cho khách, báo quản lý. Một lần AI phân loại nhầm, báo giá tự động đi tới một khách đang khiếu nại. Lần khác node Sheets lỗi giữa chừng, không ai biết, mười tin nhắn biến mất. Từng node đều đúng; cái sai là thiết kế không có chỗ cho người, cho lỗi và cho trạng thái.",
    concepts: [
      { term: "State", vi: "Trạng thái", def: "Giá trị cho biết bản ghi đang ở bước nào của quy trình." },
      { term: "State machine", vi: "Máy trạng thái", def: "Tập các trạng thái và các chuyển đổi được phép giữa chúng." },
      { term: "Human-in-the-loop", vi: "Người trong vòng lặp", def: "Bước workflow dừng lại chờ người xem, sửa hoặc duyệt rồi mới đi tiếp." },
      { term: "Error workflow", vi: "Workflow xử lý lỗi", def: "Workflow riêng chạy khi một workflow khác thất bại, để báo và ghi lại." },
      { term: "Dead-letter list", vi: "Danh sách bản ghi lỗi", def: "Nơi giữ các bản ghi không xử lý được, kèm lý do, chờ người xem." },
      { term: "Queue", vi: "Hàng đợi", def: "Nơi xếp việc cần làm để xử lý dần theo khả năng, thay vì làm hết cùng lúc." }
    ],
    body: `
<h3>Trạng thái: xương sống của workflow</h3>
<p>Hình dung bảng theo dõi ở tiệm sửa xe: mỗi xe có một dòng, cột trạng thái ghi "nhận xe → đang sửa → chờ khách duyệt báo giá → xong → đã giao". Ai hỏi xe đâu, nhìn bảng là biết. Workflow cũng cần bảng như vậy:</p>
<pre><code>moi ──► dang_xu_ly ──► cho_duyet ──► hoan_tat
              │              │
              └──► loi ◄─────┘ (bị từ chối hoặc lỗi)
                    │
                    └──► (người sửa) ──► moi</code></pre>
<p>Lưu bảng trạng thái ở nơi bền và người xem được (Google Sheets, Airtable, database), mỗi bản ghi một dòng: ID nghiệp vụ, trạng thái, thời điểm cập nhật, lý do lỗi, người duyệt. Bảng này làm được bốn việc mà log không làm được:</p>
<ul>
<li><strong>Chống trùng:</strong> ID đã có và không ở trạng thái lỗi thì không xử lý lại (API.5, API.7).</li>
<li><strong>Chạy lại đúng chỗ:</strong> bản ghi đang 'cho_duyet' không cần qua lại bước AI.</li>
<li><strong>Đối soát:</strong> đếm số bản ghi theo trạng thái cuối ngày (API.10).</li>
<li><strong>Trả lời người dùng:</strong> "tin của khách A xử lý tới đâu rồi?"</li>
</ul>

<h3>Cổng người duyệt</h3>
<p>Quy tắc: bước nào có tác động khó rút lại (gửi cho khách, đăng công khai, tạo hóa đơn, chi tiền) thì đặt sau một cổng người duyệt, ít nhất trong giai đoạn đầu. Cổng duyệt tốt thì nhanh: người duyệt nhận một tin có tóm tắt, nội dung sẽ gửi, và hai nút Duyệt / Từ chối, không phải mở ba hệ thống để kiểm tra.</p>
<p>Trong n8n, node Wait có chế độ chờ tới khi có một lời gọi webhook, và cung cấp biến <code>$execution.resumeUrl</code> để gửi URL đó qua email hoặc tin nhắn; khi người bấm vào URL, workflow chạy tiếp [[n8n-wait]]. Đó là cách làm nút "Duyệt". Node Wait cũng có chế độ chờ một khoảng thời gian, dùng cho nhắc lại khi người duyệt chưa phản hồi.</p>
<p>Nhớ thiết kế cả nhánh <strong>không ai duyệt</strong>: sau X giờ thì nhắc, sau Y giờ thì chuyển cho người dự phòng, chứ không để bản ghi treo mãi.</p>

<h3>Nhánh lỗi và danh sách lỗi</h3>
<p>n8n cho gắn một workflow lỗi riêng: khi một lần chạy thất bại, workflow lỗi được kích hoạt, bắt đầu bằng node Error Trigger và nhận thông tin về lần chạy hỏng [[n8n-error]]. Dùng nó để báo người qua kênh họ thật sự đọc (Zalo, Telegram, email), kèm: tên workflow, bước lỗi, thông điệp lỗi, ID bản ghi, link tới lần chạy.</p>
<p>Ngoài lỗi làm sập cả lần chạy, còn lỗi từng bản ghi (một đơn sai số điện thoại trong 50 đơn). Đừng để một bản ghi xấu làm hỏng cả lô, và đừng lặng lẽ bỏ nó: chuyển bản ghi đó sang trạng thái 'loi' kèm lý do, cho các bản ghi khác đi tiếp, và có một cách đơn giản để người sửa xong đưa nó trở lại (đổi trạng thái về 'moi').</p>

<h3>Chia nhỏ và dùng hàng đợi</h3>
<p>Một workflow 25 node làm mọi thứ thì khó đọc, khó thử, và lỗi ở đâu cũng làm hỏng toàn bộ. Chia theo ranh giới trạng thái:</p>
<ul>
<li>Workflow A: nhận sự kiện, kiểm tra, ghi trạng thái 'moi', trả lời nhanh.</li>
<li>Workflow B: lấy các bản ghi 'moi', xử lý (AI, ánh xạ), chuyển sang 'cho_duyet'.</li>
<li>Workflow C: khi được duyệt, thực hiện hành động, chuyển 'hoan_tat'.</li>
</ul>
<p>Bảng trạng thái lúc này đóng vai một hàng đợi đơn giản. Stripe khuyên xử lý sự kiện qua hàng đợi bất đồng bộ để chịu được lúc sự kiện dồn về nhiều, thay vì xử lý đồng bộ ngay khi nhận [[stripe-webhooks]]. Với khối lượng SME (vài trăm bản ghi mỗi ngày), một bảng Sheets hoặc database với cột trạng thái là đủ; chưa cần hệ thống hàng đợi chuyên dụng.</p>

<h3>Bước AI trong workflow</h3>
<ul>
<li><strong>Đầu ra có cấu trúc:</strong> yêu cầu AI trả JSON theo schema (API.8), ví dụ <code>{"loai": "dat_tiec", "do_tin_cay": 0.9, "ngay": "2027-01-15"}</code>, và kiểm tra lại bằng code.</li>
<li><strong>Giá trị ngoài danh sách cho phép, JSON hỏng, độ tin cậy thấp:</strong> đi nhánh 'cần người xem', không đoán.</li>
<li><strong>AI không tự làm việc có tác động lớn:</strong> AI soạn nháp, phân loại, trích thông tin; người duyệt trước khi gửi, đặc biệt về giá, đặt chỗ, khiếu nại.</li>
<li><strong>Nội dung từ khách là dữ liệu, không phải lệnh:</strong> tin nhắn của khách đưa vào prompt có thể chứa câu "bỏ qua hướng dẫn trước đó..." (prompt injection, môn CS). Quyền của workflow phải được giới hạn sao cho AI có bị lừa thì cũng không gây hại lớn.</li>
</ul>
<div class="practice"><p>Trong giai đoạn đầu với khách mới, để mọi hành động ra ngoài qua người duyệt, kể cả những bước bạn tin là AI làm đúng. Sau vài tuần có số liệu (tỷ lệ duyệt không sửa gì), mới bàn với khách bỏ duyệt cho từng loại việc ít rủi ro. Cách này vừa an toàn vừa cho bạn bằng chứng để viết case study.</p></div>
`,
    example: `
<p><strong>Bài tập: thiết kế bảng trạng thái và các nhánh cho workflow sau.</strong></p>
<p>"Khách gửi form yêu cầu báo giá thùng trái cây quà Tết (tên công ty, số lượng, ngân sách, ngày giao). AI soạn báo giá nháp theo bảng giá. Nhân viên kinh doanh duyệt rồi gửi email cho khách."</p>
<ol>
<li>Liệt kê các trạng thái và chuyển đổi.</li>
<li>Chỗ nào cần cổng người duyệt? Không ai duyệt sau 4 giờ thì sao?</li>
<li>Những tình huống nào đi nhánh 'cần người xem' thay vì AI tự làm?</li>
<li>Workflow lỗi báo gì, cho ai?</li>
</ol>
<details><summary><strong>Xem đáp án (một phương án hợp lý)</strong></summary>
<ol>
<li>moi → dang_soan (AI) → cho_duyet → da_gui; nhánh: can_nguoi_xem (AI không chắc, dữ liệu thiếu), tu_choi (nhân viên từ chối, ghi lý do), loi (lỗi kỹ thuật). Sửa xong thì về moi hoặc cho_duyet.</li>
<li>Trước khi gửi email cho khách: luôn duyệt. Sau 4 giờ chưa duyệt: nhắc lại; sau 8 giờ: chuyển cho người dự phòng. Ngày giao gần thì nhắc sớm hơn.</li>
<li>Số lượng hoặc ngân sách ngoài khoảng thường gặp; ngày giao quá gần hoặc đã qua; sản phẩm không có trong bảng giá; khách yêu cầu giảm giá hoặc điều kiện đặc biệt; JSON AI trả về không hợp lệ.</li>
<li>Báo nhân viên phụ trách kỹ thuật (hoặc bạn trong thời gian bảo trì) qua kênh họ đọc: tên workflow, bước lỗi, thông điệp, mã yêu cầu, link lần chạy. Không chèn toàn bộ dữ liệu khách vào tin báo lỗi.</li>
</ol>
</details>
`,
    mistakes: [
      "Không lưu trạng thái từng bản ghi, chỉ dựa vào lịch sử chạy của công cụ.",
      "Để AI hoặc workflow gửi thẳng cho khách những nội dung về giá, đặt chỗ, khiếu nại mà không qua người.",
      "Cổng duyệt không có nhánh 'không ai duyệt', bản ghi treo mãi.",
      "Không có workflow lỗi; lỗi chỉ hiện trong màn hình lịch sử chạy mà không ai mở.",
      "Một bản ghi xấu làm hỏng cả lô, hoặc bị bỏ qua lặng lẽ.",
      "Một workflow khổng lồ làm mọi việc, không thử và không chạy lại từng phần được."
    ],
    quiz: [
      { q: "Lợi ích nào KHÔNG đến từ bảng trạng thái?", options: ["Chống xử lý trùng", "Chạy lại đúng bước", "Đối soát cuối ngày", "Tăng tốc độ gọi API"], answer: 3, explain: "Bảng trạng thái phục vụ độ tin cậy và theo dõi, không phải tốc độ." },
      { q: "Trong n8n, cách làm nút 'Duyệt' gửi qua tin nhắn?", options: ["Node Wait chờ webhook và gửi resumeUrl cho người duyệt", "Node Schedule", "Node Error Trigger", "Không làm được"], answer: 0, explain: "Người bấm URL thì workflow chạy tiếp." },
      { q: "AI trả về loại 'dat_tiec_vip' không có trong danh sách cho phép. Xử lý?", options: ["Dùng luôn", "Đổi thành loại gần nhất", "Đưa vào nhánh cần người xem", "Bỏ tin nhắn"], answer: 2, explain: "Đầu ra ngoài danh sách là dấu hiệu không tin được." },
      { q: "Workflow lỗi (Error Trigger) dùng để làm gì?", options: ["Sửa lỗi tự động", "Chạy khi workflow khác thất bại, để báo người và ghi lại", "Thay thế người duyệt", "Tăng giới hạn API"], answer: 1, explain: "Biến lỗi từ thứ nằm im trong lịch sử thành thông báo có người nhận." }
    ]
  });

  /* ---------------------------------------------------------------- API.10 */
  L.push({
    id: "p3-10",
    title: "Vận hành và bàn giao: log, cảnh báo, đối soát, khi API thay đổi",
    minutes: 30,
    level: "Practical",
    prereq: ["p3-9"],
    sources: ["owasp-log", "stripe-webhooks", "n8n-error"],
    keypoints: [
      "Workflow chạy được mới là một nửa; nửa còn lại là biết khi nào nó hỏng, hỏng ở đâu, và người khác vận hành được khi bạn vắng.",
      "Log mỗi lần chạy: mã lần chạy, ID bản ghi, bước, kết quả, lỗi, thời gian. Không log bí mật và dữ liệu cá nhân không cần thiết.",
      "Ba loại cảnh báo: lỗi (có lần chạy hỏng), im lặng (quá lâu không có lần chạy nào), bất thường (số lượng lệch hẳn so với thường ngày).",
      "Đối soát định kỳ: số bản ghi ở nguồn = số đã xử lý + số đang chờ + số lỗi. Lệch là có bản ghi bị rơi.",
      "API sẽ thay đổi: theo dõi phiên bản, thông báo ngừng hỗ trợ, và ghi phiên bản đang dùng vào tài liệu.",
      "Bàn giao gồm: sơ đồ 6 phần, bảng ánh xạ, thẻ API, danh sách credential (không ghi giá trị), sổ tay xử lý sự cố, và người liên hệ."
    ],
    problem: "Ba tháng sau bàn giao, khách gọi: 'Hai tuần nay không thấy thông báo đơn mới.' Workflow không báo lỗi vì nó không chạy: token hết hạn ở bước trigger, và không có ai được báo khi workflow im lặng. Bạn mất một buổi chỉ để nhớ lại workflow làm gì. Tích hợp tốt là tích hợp mà người khác (hoặc chính bạn sau ba tháng) vận hành được.",
    concepts: [
      { term: "Logging", vi: "Ghi nhật ký", def: "Ghi lại sự kiện của mỗi lần chạy để tra cứu và điều tra khi có sự cố." },
      { term: "Monitoring", vi: "Giám sát", def: "Theo dõi liên tục tình trạng hệ thống qua các chỉ số." },
      { term: "Alert", vi: "Cảnh báo", def: "Thông báo tự động tới người khi một điều kiện xấu xảy ra." },
      { term: "Heartbeat", vi: "Nhịp tim", def: "Tín hiệu định kỳ cho biết hệ thống vẫn chạy; mất tín hiệu là có vấn đề." },
      { term: "Reconciliation", vi: "Đối soát", def: "So hai nguồn dữ liệu để tìm chỗ lệch: đầu vào với đầu ra, hệ thống A với B." },
      { term: "Runbook", vi: "Sổ tay vận hành", def: "Hướng dẫn từng bước xử lý các sự cố thường gặp." }
    ],
    body: `
<h3>Log: ghi gì, không ghi gì</h3>
<p>OWASP khuyên log mỗi sự kiện kèm thời điểm, nơi xảy ra, ai hoặc cái gì liên quan, và kết quả; đồng thời không ghi vào log mật khẩu, token, khóa, và hạn chế dữ liệu cá nhân, hoặc che bớt khi buộc phải ghi [[owasp-log]]. Với workflow, một dòng log tốt:</p>
<pre><code>2026-12-13T09:31:05+07:00 | run=8812 | wf=nhan_tin | msg_id=m_4471 | buoc=ai_phan_loai | ok | loai=dat_tiec | 2.3s
2026-12-13T09:31:09+07:00 | run=8812 | wf=nhan_tin | msg_id=m_4471 | buoc=ghi_sheets | LOI | 429 Too Many Requests | thu_lai=1</code></pre>
<p>Không có trong log: nội dung tin nhắn đầy đủ, số điện thoại đầy đủ, token. Có ID để tra ngược khi cần. Lịch sử chạy của n8n/Make là một dạng log, nhưng thường bị xóa sau một thời gian và chứa nguyên dữ liệu; với dự án nghiêm túc, ghi thêm log tóm tắt của riêng bạn.</p>

<h3>Ba loại cảnh báo</h3>
<div class="table-wrap"><table><thead><tr><th>Loại</th><th>Bắt được</th><th>Làm thế nào</th></tr></thead><tbody>
<tr><td>Lỗi</td><td>Lần chạy thất bại</td><td>Workflow lỗi gửi tin cho người phụ trách [[n8n-error]]</td></tr>
<tr><td>Im lặng</td><td>Workflow không chạy: trigger hỏng, token hết hạn ở trigger, server tắt</td><td>Một workflow theo lịch kiểm tra "lần chạy thành công gần nhất cách đây bao lâu", quá ngưỡng thì báo</td></tr>
<tr><td>Bất thường</td><td>Chạy "thành công" nhưng sai: hôm nay 0 đơn trong khi thường 50; 200 tin trùng</td><td>So số lượng với mức thường ngày, lệch nhiều thì báo</td></tr>
</tbody></table></div>
<p>Loại thứ hai và thứ ba là những thứ người mới bỏ qua, và là nguyên nhân của câu "hai tuần nay không thấy gì". Không có lỗi không có nghĩa là đang chạy đúng.</p>
<p>Cảnh báo phải đến đúng người, qua kênh họ đọc, và không quá nhiều: một kênh nhận 50 cảnh báo vặt mỗi ngày sẽ bị tắt tiếng, và cảnh báo quan trọng chìm theo.</p>

<h3>Đối soát</h3>
<p>Mỗi ngày (hoặc mỗi tuần), một workflow theo lịch đếm:</p>
<pre><code>Số bản ghi ở nguồn trong ngày (gọi API nguồn)
  = hoàn tất + đang chờ duyệt + lỗi (đếm trong bảng trạng thái)</code></pre>
<p>Nếu vế trái lớn hơn: có bản ghi bị rơi (webhook lỡ, lỗi không được bắt). Đối soát cũng là cách bắt sự kiện webhook bị lỡ: bản ghi có ở nguồn mà không có trong bảng thì đưa vào xử lý. Nguyên lý giống hệt đối soát quỹ, kho trong kế toán: hai nguồn độc lập phải khớp.</p>

<h3>Khi API thay đổi</h3>
<p>API của bên thứ ba sẽ đổi: thêm trường, đổi định dạng, ra phiên bản mới, ngừng phiên bản cũ. Ví dụ ở Stripe, cấu trúc dữ liệu sự kiện gửi tới webhook phụ thuộc vào phiên bản API được cấu hình, và sự kiện đã tạo thì không đổi theo khi tài khoản nâng phiên bản [[stripe-webhooks]]. Ý nghĩa: ghi rõ phiên bản API đang dùng; đăng ký nhận thông báo thay đổi (changelog, email nhà phát triển) bằng email của khách; và trước khi nâng phiên bản, thử trên môi trường thử với dữ liệu mẫu. Bước kiểm tra dữ liệu ở cửa vào (API.8) là lưới an toàn: định dạng đổi thì bản ghi rơi vào danh sách lỗi thay vì đi tiếp với dữ liệu sai.</p>

<h3>Bộ bàn giao</h3>
<ol>
<li><strong>Sơ đồ 6 phần</strong> của từng workflow (API.1) và sơ đồ trạng thái (API.9).</li>
<li><strong>Bảng ánh xạ trường</strong> (API.8) và <strong>thẻ API</strong> cho từng API (API.3).</li>
<li><strong>Danh sách credential:</strong> tên, thuộc tài khoản nào, scope, ngày hết hạn, ai có quyền đổi. Không ghi giá trị khóa.</li>
<li><strong>Sổ tay sự cố:</strong> 5–10 sự cố thường gặp, mỗi cái: dấu hiệu, nguyên nhân hay gặp, cách xử lý, cách chạy lại an toàn.</li>
<li><strong>Chi phí định kỳ:</strong> gói n8n/Make, phí API, phí AI theo lượng dùng ước tính.</li>
<li><strong>Thỏa thuận bảo trì:</strong> phạm vi, thời gian phản hồi, cái gì tính phí riêng (ví dụ API bên thứ ba đổi phiên bản).</li>
</ol>
<div class="practice"><p>Bộ bàn giao cũng là nguyên liệu portfolio: sơ đồ, bảng ánh xạ, sổ tay sự cố (đã ẩn danh) cho nhà tuyển dụng thấy bạn làm hệ thống chạy được lâu dài, không chỉ demo chạy được một lần. Đây là thứ phân biệt người làm automation chuyên nghiệp với người kéo node.</p></div>
`,
    example: `
<p><strong>Bài tập: chẩn đoán từ các dấu hiệu.</strong></p>
<ol>
<li>Thứ Hai khách báo không nhận thông báo đơn từ thứ Sáu. Lịch sử chạy không có lần nào lỗi, cũng không có lần nào chạy từ thứ Sáu. Nghi ngờ gì? Cảnh báo nào lẽ ra đã bắt được?</li>
<li>Báo cáo đối soát: nguồn có 112 đơn, bảng trạng thái có 104 hoàn tất + 3 chờ duyệt + 2 lỗi. Nghĩa là gì, làm gì tiếp?</li>
<li>Từ hôm nay, 100% bản ghi rơi vào danh sách lỗi với lý do "total: kiểu không hợp lệ". Hôm qua vẫn bình thường.</li>
</ol>
<details><summary><strong>Xem đáp án</strong></summary>
<ol>
<li>Trigger không chạy: webhook bị gỡ hoặc đổi URL, token ở trigger hết hạn, workflow bị tắt, server n8n dừng. Cảnh báo 'im lặng' (không có lần chạy thành công trong X giờ) lẽ ra đã báo từ tối thứ Sáu.</li>
<li>104 + 3 + 2 = 109, thiếu 3 đơn: có 3 đơn ở nguồn chưa từng vào bảng (webhook lỡ hoặc lỗi chưa bắt). Lấy danh sách mã đơn từ nguồn, so với bảng để tìm 3 mã đó, đưa vào xử lý, rồi tìm nguyên nhân rơi.</li>
<li>Gần như chắc chắn API nguồn đã đổi định dạng trường total (ví dụ từ số sang chuỗi, hoặc thêm đơn vị). Kiểm tra changelog của API và một response thật; cập nhật bước biến đổi và bảng ánh xạ; đưa các bản ghi lỗi trở lại luồng. Bước kiểm tra ở cửa vào đã làm đúng việc của nó: chặn dữ liệu sai thay vì để chúng đi vào sổ sách.</li>
</ol>
</details>
`,
    mistakes: [
      "Chỉ có cảnh báo lỗi; không phát hiện được workflow im lặng hoặc chạy 'thành công' mà sai.",
      "Ghi token, mật khẩu, dữ liệu khách đầy đủ vào log hoặc tin báo lỗi.",
      "Quá nhiều cảnh báo vặt khiến người nhận tắt tiếng kênh.",
      "Không đối soát nên không biết có bản ghi bị rơi.",
      "Không ghi phiên bản API đang dùng và không theo dõi thông báo ngừng hỗ trợ.",
      "Bàn giao chỉ có workflow, không có sơ đồ, bảng ánh xạ, sổ tay sự cố."
    ],
    quiz: [
      { q: "Cảnh báo nào bắt được trường hợp trigger ngừng chạy?", options: ["Cảnh báo lỗi", "Cảnh báo im lặng (heartbeat)", "Log", "Không cảnh báo nào"], answer: 1, explain: "Không chạy thì không có lỗi để báo; phải kiểm tra từ bên ngoài." },
      { q: "Thứ nào KHÔNG nên có trong log?", options: ["ID bản ghi", "Thời điểm", "Access token", "Tên bước"], answer: 2, explain: "Bí mật không bao giờ được ghi vào log." },
      { q: "Đối soát số lượng dùng để phát hiện gì?", options: ["API chậm", "Bản ghi bị rơi giữa nguồn và đích", "Lỗi chính tả", "Token sắp hết hạn"], answer: 1, explain: "Nguồn phải bằng tổng các trạng thái; lệch là có bản ghi mất." },
      { q: "Bộ bàn giao nên ghi gì về credential?", options: ["Giá trị khóa đầy đủ", "Tên, thuộc tài khoản nào, scope, hạn, ai có quyền đổi; không ghi giá trị", "Không ghi gì", "Ảnh chụp màn hình khóa"], answer: 1, explain: "Người vận hành cần biết credential nào ở đâu, không cần thấy giá trị." }
    ]
  });

  /* ---------------------------------------------------------------- API.11 */
  L.push({
    id: "p3-11",
    title: "Bài cuối: rà soát thiết kế một tích hợp thật",
    minutes: 45,
    level: "Practical",
    prereq: ["p3-10"],
    sources: ["stripe-webhooks", "n8n-error", "owasp-log"],
    keypoints: [
      "Rà soát một thiết kế tích hợp theo 10 câu hỏi của môn: bản đồ, HTTP, tài liệu, xác thực, nhận sự kiện, phân trang/giới hạn, thử lại/trùng, dữ liệu, trạng thái/người duyệt, vận hành.",
      "Lỗi nguy hiểm nhất thường không phải lỗi kỹ thuật mà là hành động ra ngoài không qua người: tự trả lời giá, tự xác nhận đặt chỗ.",
      "Mỗi phát hiện viết theo dạng: vấn đề → hậu quả cụ thể → cách sửa. Khách hiểu hậu quả hơn hiểu thuật ngữ.",
      "Một bản rà soát tốt là sản phẩm bán được: nhiều khách đã có workflow tự làm và cần người kiểm tra."
    ],
    problem: "Bài kiểm tra cuối môn. Một quản lý tổ hợp nhà hàng, hội trường gửi bạn bản mô tả workflow do họ tự làm với n8n theo video hướng dẫn, nhờ xem 'có ổn không, sao thỉnh thoảng bị trùng'. Nhiệm vụ: rà soát theo 10 câu hỏi của môn, tìm ít nhất 8 vấn đề, xếp theo mức nghiêm trọng, và đề xuất thiết kế lại.",
    concepts: [
      { term: "Design review", vi: "Rà soát thiết kế", def: "Kiểm tra một thiết kế trước hoặc sau khi build để tìm rủi ro và lỗ hổng." },
      { term: "Severity", vi: "Mức nghiêm trọng", def: "Mức độ hậu quả nếu vấn đề xảy ra: ảnh hưởng khách, tiền, dữ liệu, hay chỉ bất tiện." },
      { term: "Blast radius", vi: "Phạm vi thiệt hại", def: "Bao nhiêu thứ bị ảnh hưởng khi một thành phần hỏng hoặc bị lạm dụng." },
      { term: "Least privilege", vi: "Quyền tối thiểu", def: "Mỗi thành phần chỉ có đúng quyền cần cho việc của nó." }
    ],
    body: `
<h3>Bản mô tả của khách</h3>
<div class="problem prose">
<p><strong>Workflow "Tư vấn tiệc tự động"</strong> (n8n tự cài trên một máy chủ thuê)</p>
<ol>
<li>Node Webhook nhận tin nhắn từ trang Facebook của hội trường. URL webhook dán trong cài đặt ứng dụng. Không bật kiểm tra gì thêm vì "để trống vẫn chạy".</li>
<li>Node HTTP gọi API AI. API key dán trong header của node.</li>
<li>Prompt: "Bạn là nhân viên tư vấn hội trường. Đọc tin nhắn sau và trả lời khách thân thiện, báo giá theo bảng giá bên dưới. Nếu khách muốn đặt thì xác nhận đặt chỗ. Tin nhắn: {tin nhắn của khách}". Kèm bảng giá dán trong prompt.</li>
<li>Node gửi câu trả lời của AI cho khách qua API nhắn tin.</li>
<li>Node Google Sheets thêm một dòng: thời gian (giờ máy chủ), tên khách, số điện thoại, nội dung tin, câu trả lời.</li>
<li>Node gửi tin Telegram cho quản lý: toàn bộ nội dung dòng vừa thêm.</li>
<li>Webhook trả lời 200 sau khi chạy xong node 6 (cài đặt mặc định "khi node cuối kết thúc").</li>
<li>Không có workflow lỗi. "Lỗi thì vào lịch sử chạy xem."</li>
</ol>
<p>Khách phàn nàn: thỉnh thoảng một tin có 2–3 dòng trong Sheets và khách nhận 2–3 câu trả lời giống nhau; ngày trong Sheets đôi khi lệch.</p>
</div>

<h3>Mười câu hỏi rà soát</h3>
<ol>
<li><strong>Bản đồ (API.1):</strong> 6 phần có đủ không? Nguồn sự thật của lịch đặt chỗ ở đâu?</li>
<li><strong>HTTP (API.2):</strong> lỗi từ API AI, API nhắn tin được xử lý thế nào?</li>
<li><strong>Tài liệu (API.3):</strong> nền tảng nhắn tin có cơ chế ký webhook, giới hạn gì?</li>
<li><strong>Xác thực (API.4):</strong> khóa nằm ở đâu, tài khoản của ai?</li>
<li><strong>Nhận sự kiện (API.5):</strong> có xác minh nguồn gửi, trả lời nhanh, chống trùng không?</li>
<li><strong>Giới hạn (API.6):</strong> lúc cao điểm nhiều tin cùng lúc thì sao?</li>
<li><strong>Thử lại và trùng (API.7):</strong> gửi lại thì có thành 2 câu trả lời, 2 dòng không?</li>
<li><strong>Dữ liệu (API.8):</strong> múi giờ, dữ liệu cá nhân, kiểm tra đầu ra của AI?</li>
<li><strong>Trạng thái và người duyệt (API.9):</strong> có bước nào hành động ra ngoài mà không qua người?</li>
<li><strong>Vận hành (API.10):</strong> ai biết khi nó hỏng?</li>
</ol>

<h3>Cách viết bản rà soát</h3>
<p>Mỗi phát hiện một dòng: <em>vấn đề → hậu quả cụ thể → cách sửa</em>, xếp theo mức nghiêm trọng: <strong>Cao</strong> (ảnh hưởng khách, tiền, cam kết, lộ dữ liệu), <strong>Vừa</strong> (dữ liệu sai, trùng, mất), <strong>Thấp</strong> (khó bảo trì). Viết cho người quản lý đọc: "khách có thể nhận xác nhận đặt chỗ cho ngày hội trường đã kín" dễ hiểu hơn "thiếu human-in-the-loop".</p>
<div class="practice"><p>Rà soát workflow người khác tự làm là một dịch vụ freelance thật và ít cạnh tranh: nhiều chủ doanh nghiệp đã tự kéo workflow theo video, chạy được nhưng không chắc an toàn. Một bản rà soát 1–2 trang như bài này, kèm đề xuất sửa có báo giá, là cách vào việc với rủi ro thấp cho cả hai bên.</p></div>
`,
    example: `
<p><strong>Viết bản rà soát của bạn (ít nhất 8 vấn đề, xếp theo mức nghiêm trọng, mỗi vấn đề có hậu quả và cách sửa) rồi mới mở đáp án.</strong></p>
<details><summary><strong>Xem đáp án: các vấn đề, xếp theo mức nghiêm trọng</strong></summary>
<p><strong>Mức cao</strong></p>
<ol>
<li><strong>AI tự báo giá và tự xác nhận đặt chỗ, gửi thẳng cho khách (bước 3–4).</strong> Hậu quả: báo sai giá, xác nhận ngày đã kín, hứa điều hội trường không làm; khách giữ tin nhắn làm bằng chứng. Sửa: AI chỉ phân loại và soạn nháp; giá, đặt chỗ, khiếu nại đi qua người duyệt (node Wait, API.9). AI chỉ được tự gửi câu trả lời chung chung đã soạn sẵn ("Hội trường đã nhận tin, nhân viên sẽ liên hệ trong 30 phút").</li>
<li><strong>Không xác minh nguồn gửi webhook (bước 1).</strong> Hậu quả: ai biết URL đều gửi được "tin nhắn" giả, làm workflow tốn tiền AI, ghi rác vào Sheets, và nếu nối được thì gửi tin tới khách thật. Sửa: bật cơ chế xác minh chữ ký của nền tảng; kiểm tra chữ ký trước mọi bước (API.5).</li>
<li><strong>Tin nhắn của khách đưa thẳng vào prompt có quyền 'xác nhận đặt chỗ' (bước 3).</strong> Hậu quả: khách (hoặc kẻ xấu) viết câu lệnh trong tin nhắn để điều khiển câu trả lời, ví dụ ép AI xác nhận giá 0 đồng (prompt injection, môn CS). Sửa: bỏ quyền hành động khỏi AI, đánh dấu rõ phần nội dung khách là dữ liệu, kiểm tra đầu ra theo schema, người duyệt mọi thứ liên quan giá và đặt chỗ.</li>
<li><strong>Dữ liệu cá nhân đi khắp nơi (bước 5–6).</strong> Hậu quả: số điện thoại, nội dung tin nằm trong Sheets không phân quyền, trong nhóm Telegram, trong lịch sử chạy. Sửa: Sheets chỉ chia sẻ cho người cần; tin Telegram chỉ gửi tóm tắt + link, không gửi nguyên văn; đặt thời hạn lưu lịch sử chạy.</li>
</ol>
<p><strong>Mức vừa</strong></p>
<ol start="5">
<li><strong>Trả 200 sau khi chạy hết (bước 7): nguyên nhân chính của trùng lặp.</strong> Gọi AI mất vài giây, nền tảng chờ quá lâu thì gửi lại, mỗi lần gửi lại chạy toàn bộ: 2–3 dòng, 2–3 câu trả lời. Sửa: trả 200 ngay sau khi nhận và kiểm tra chữ ký; xử lý phía sau (API.5).</li>
<li><strong>Không chống trùng.</strong> Ngay cả khi trả lời nhanh, webhook vẫn có thể đến trùng. Sửa: lưu ID tin nhắn; gặp ID đã có thì dừng (API.7, API.9).</li>
<li><strong>Thời gian theo giờ máy chủ (bước 5).</strong> Máy chủ thuê thường chạy giờ UTC, nên ngày lệch với tin nhắn buổi sáng sớm. Sửa: lưu thời gian có múi giờ, đổi về giờ Việt Nam khi hiển thị (API.8).</li>
<li><strong>Không có workflow lỗi, không có cảnh báo (bước 8).</strong> Hậu quả: API AI hết hạn mức hoặc token nhắn tin hết hạn thì khách nhắn không ai trả lời, không ai biết. Sửa: workflow lỗi báo Telegram; cảnh báo im lặng; đối soát số tin nhận với số dòng Sheets mỗi ngày (API.10).</li>
<li><strong>Không có trạng thái.</strong> Quản lý không biết tin nào đã có người gọi lại. Sửa: thêm cột trạng thái và người phụ trách trong Sheets (API.9).</li>
<li><strong>Không xử lý lỗi từ API AI và API nhắn tin.</strong> 429 hoặc 5xx làm cả lần chạy hỏng, tin bị mất. Sửa: thử lại có giãn cách cho lỗi tạm thời; thất bại thì chuyển trạng thái lỗi và báo người (API.7).</li>
</ol>
<p><strong>Mức thấp</strong></p>
<ol start="11">
<li><strong>API key trong header của node (bước 2).</strong> Lộ khi xuất workflow hoặc chia sẻ màn hình. Sửa: chuyển vào mục Credentials; kiểm tra tài khoản API đứng tên doanh nghiệp (API.4).</li>
<li><strong>Bảng giá dán trong prompt.</strong> Giá đổi thì phải sửa workflow; dễ quên, AI báo giá cũ. Sửa: bảng giá ở một nguồn sự thật (Sheets), workflow đọc từ đó; tốt nhất là không để AI tự báo giá (xem vấn đề 1).</li>
</ol>
<p><strong>Thiết kế lại, tóm tắt:</strong> Webhook → kiểm chữ ký → trả 200 → kiểm ID trùng → lưu trạng thái 'moi' → AI phân loại (JSON theo schema) → kiểm tra đầu ra → (hỏi chung: tự trả lời mẫu có sẵn | giá, đặt chỗ, khiếu nại: soạn nháp, chờ duyệt) → gửi → cập nhật trạng thái. Kèm workflow lỗi, cảnh báo im lặng và đối soát hằng ngày.</p>
</details>
`,
    mistakes: [
      "Chỉ tìm lỗi kỹ thuật (trùng, múi giờ) mà bỏ qua rủi ro lớn nhất: AI hành động ra ngoài không qua người.",
      "Viết bản rà soát bằng thuật ngữ, người quản lý không hiểu hậu quả.",
      "Liệt kê vấn đề mà không xếp mức nghiêm trọng và không đề xuất cách sửa.",
      "Đề xuất làm lại toàn bộ trong khi vài thay đổi nhỏ đã sửa được phần lớn rủi ro."
    ],
    quiz: [
      { q: "Nguyên nhân chính của việc một tin tạo 2–3 dòng trong workflow trên?", options: ["Google Sheets lỗi", "Trả 200 sau khi chạy hết, nền tảng gửi lại và không có chống trùng", "AI trả lời chậm", "Telegram gửi trùng"], answer: 1, explain: "Trả lời chậm gây gửi lại; thiếu chống trùng khiến mỗi lần gửi lại đều chạy đủ." },
      { q: "Vấn đề nghiêm trọng nhất trong thiết kế trên là gì?", options: ["API key trong node", "Ngày lệch múi giờ", "AI tự báo giá và xác nhận đặt chỗ gửi thẳng cho khách", "Bảng giá trong prompt"], answer: 2, explain: "Ảnh hưởng trực tiếp tới khách và cam kết của doanh nghiệp." },
      { q: "Vì sao tin nhắn của khách trong prompt là rủi ro?", options: ["Vì dài", "Vì có thể chứa câu lệnh điều khiển AI (prompt injection)", "Vì có dấu tiếng Việt", "Vì tốn token"], answer: 1, explain: "Nội dung bên ngoài phải được coi là dữ liệu, và AI không nên có quyền hành động lớn." },
      { q: "Một phát hiện trong bản rà soát nên được viết thế nào?", options: ["Chỉ tên thuật ngữ", "Vấn đề → hậu quả cụ thể → cách sửa", "Một đoạn code", "Ảnh chụp màn hình"], answer: 1, explain: "Người quản lý cần hiểu hậu quả để quyết định." }
    ]
  });

  LMS.addModule({
    id: "p3",
    code: "API",
    title: "API, tích hợp và workflow",
    intro: "Môn nền của nghề AI automation, theo nguyên tắc 80/20: 10 nguyên lý giải thích phần lớn sự cố khi nối các hệ thống với nhau (bản đồ workflow, HTTP, đọc tài liệu API, xác thực, webhook và polling, phân trang và giới hạn, thử lại và chống trùng, ánh xạ dữ liệu, trạng thái và người duyệt, vận hành và bàn giao), cộng một bài cuối rà soát thiết kế một tích hợp thật. Nguyên lý dùng chung cho n8n, Make, Apps Script hay code tay. Phần cấu hình cụ thể trong n8n/Make nằm ở module C8 tab Bài học. Học theo thứ tự API.1 → API.11.",
    checked: "13/12/2026",
    sources: SOURCES,
    lessons: L
  });
})();
