/* Module B1 — Kiến trúc hệ thống: Frontend, Backend, Database
   Nguồn kiểm tra ngày 18/11/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn. */
LMS.addModule({
  id: "b1",
  code: "B1",
  title: "Kiến trúc hệ thống: Frontend, Backend, Database",
  intro: "Module này giúp bạn nhìn một ứng dụng như một bản đồ: phần nào chạy trên máy người dùng, phần nào chạy trên server, dữ liệu nằm ở đâu, và chúng nói chuyện với nhau bằng gì. Học xong, bạn đọc được sơ đồ kiến trúc, mở được tab Network để xem một request thật, và biết vì sao app đơn hàng (dự án mẫu dùng xuyên suốt sblib: một web app quản lý đơn hàng cho shop nhỏ, viết bằng HTML + JavaScript + Firestore, có chủ shop và nhân viên; bạn có thể tự làm nó để đưa vào portfolio) chạy thẳng vào Firestore thì Security Rules chính là \"người gác cổng\".",
  checked: "18/11/2026",

  sources: {
    "mdn-web": { title: "How the web works", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works" },
    "mdn-http": { title: "Overview of HTTP", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview" },
    "mdn-methods": { title: "HTTP request methods", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods" },
    "mdn-status": { title: "HTTP response status codes", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status" },
    "mdn-api": { title: "API (glossary)", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Glossary/API" },
    "mdn-json": { title: "Working with JSON", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON" },
    "mdn-server": { title: "Introduction to the server side", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction" },
    "ibm-3tier": { title: "What is three-tier architecture?", publisher: "IBM", url: "https://www.ibm.com/think/topics/three-tier-architecture" },
    "chrome-network": { title: "Inspect network activity", publisher: "Chrome for Developers", url: "https://developer.chrome.com/docs/devtools/network" },
    "fowler-ms": { title: "Microservices (Lewis & Fowler, 2014)", publisher: "martinfowler.com", url: "https://martinfowler.com/articles/microservices.html" },
    "fowler-first": { title: "MonolithFirst (2015)", publisher: "Martin Fowler", url: "https://martinfowler.com/bliki/MonolithFirst.html" },
    "fowler-premium": { title: "MicroservicePremium (2015)", publisher: "Martin Fowler", url: "https://martinfowler.com/bliki/MicroservicePremium.html" },
    "shopify": { title: "Deconstructing the Monolith (2019)", publisher: "Shopify Engineering", url: "https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity" },
    "gcloud-serverless": { title: "What is serverless computing?", publisher: "Google Cloud", url: "https://cloud.google.com/discover/what-is-serverless-computing" },
    "firebase-rules": { title: "Get started with Cloud Firestore Security Rules", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/firestore/security/get-started" },
    "supabase-rls": { title: "Row Level Security", publisher: "Supabase Docs", url: "https://supabase.com/docs/guides/database/postgres/row-level-security" }
  },

  lessons: [
    /* ---------------------------------------------------------------- B1.1 */
    {
      id: "b1-1",
      keypoints: [
        "Client là thiết bị và phần mềm của người dùng (thường là trình duyệt); server là máy lưu và trả về trang, dữ liệu. Request luôn do client khởi xướng.",
        "HTTP là ngôn ngữ chung giữa client và server: client gửi request (method, đường dẫn, header, body), server trả response (status code, header, body).",
        "Method hay gặp: GET lấy, POST gửi/tạo, PUT thay toàn bộ, PATCH sửa một phần, DELETE xóa. GET an toàn; GET, PUT, DELETE idempotent; POST, PATCH thì không.",
        "Status code: 2xx thành công, 3xx chuyển hướng, 4xx lỗi phía client, 5xx lỗi phía server. 401 = chưa xác thực, 403 = biết bạn là ai nhưng không có quyền.",
        "API là hợp đồng để phần mềm nói chuyện với phần mềm. JSON là định dạng văn bản để gửi dữ liệu có cấu trúc: key luôn trong ngoặc kép; JSON.parse đọc vào, JSON.stringify xuất ra.",
        "HTTP tự nó không nhớ gì giữa các request (stateless); cookie là cách thêm \"trí nhớ\" như trạng thái đăng nhập."
      ],
      title: "Client-server, HTTP, API, JSON",
      minutes: 30,
      level: "Essential",
      prereq: [],
      sources: ["mdn-web", "mdn-http", "mdn-methods", "mdn-status", "mdn-api", "mdn-json"],
      problem: "Đọc tài liệu của bất kỳ công cụ nào (Facebook, KiotViet, n8n, Firebase) bạn sẽ gặp ngay các chữ API, endpoint, GET/POST, JSON, lỗi 401/403. Không hiểu mấy chữ này thì không đọc được log lỗi, không báo giá được việc tích hợp, và không biết lỗi nằm ở phía mình hay phía người khác.",
      concepts: [
        { term: "Client", vi: "Máy khách", def: "Thiết bị và phần mềm phía người dùng, thường là trình duyệt, gửi yêu cầu đi." },
        { term: "Server", vi: "Máy chủ", def: "Máy lưu trang, dữ liệu, ứng dụng và trả lời yêu cầu." },
        { term: "HTTP", vi: "Giao thức HTTP", def: "Quy ước để client và server trao đổi request và response trên web." },
        { term: "Request / Response", vi: "Yêu cầu / Phản hồi", def: "Thông điệp client gửi đi / thông điệp server trả về." },
        { term: "Method", vi: "Phương thức", def: "Động từ của request: GET, POST, PUT, PATCH, DELETE…" },
        { term: "Status code", vi: "Mã trạng thái", def: "Số 3 chữ số cho biết request thành công hay lỗi, và lỗi kiểu gì." },
        { term: "Header", vi: "Phần đầu thông điệp", def: "Thông tin kèm theo như loại dữ liệu, ngôn ngữ, token đăng nhập." },
        { term: "API", vi: "Giao diện lập trình", def: "Tập tính năng và quy tắc cho phép phần mềm khác tương tác với một ứng dụng." },
        { term: "Endpoint", vi: "Điểm cuối", def: "Một địa chỉ cụ thể của API, ví dụ /orders, nhận một loại request." },
        { term: "JSON", vi: "Định dạng JSON", def: "Định dạng văn bản để biểu diễn dữ liệu có cấu trúc, dễ gửi qua mạng." }
      ],
      body: `
<p>Hãy hình dung <strong>gọi món ở nhà hàng</strong>. Bạn (client) không vào bếp. Bạn đưa phiếu gọi món cho nhân viên theo mẫu có sẵn (API), ghi rõ món và số lượng (request). Bếp (server) làm rồi trả lại món hoặc báo \"hết món\" (response kèm status). Thực đơn và mẫu phiếu là thứ hai bên đã thống nhất, nên ai cũng gọi món được mà không cần biết bếp nấu thế nào.</p>

<h3>Client và server</h3>
<p>Theo MDN, client là các thiết bị có kết nối internet của người dùng cùng phần mềm truy cập web trên đó, thường là trình duyệt. Server là máy tính lưu trang, website hoặc ứng dụng; khi client yêu cầu, một bản sao mã trang được tải về và trình duyệt hiển thị [[mdn-web]].</p>
<p>Trong HTTP, <strong>request luôn do client khởi xướng</strong>, không phải server. Phía client gọi là user-agent: thường là trình duyệt, nhưng cũng có thể là bất kỳ phần mềm nào thay mặt người dùng [[mdn-http]]. Một script Python gọi API, hay một workflow n8n, cũng là client.</p>

<h3>HTTP: request và response</h3>
<p>HTTP là giao thức để lấy tài nguyên như tài liệu HTML và là nền tảng trao đổi dữ liệu trên web. Client và server trao đổi các thông điệp riêng lẻ: request từ client và response từ server [[mdn-http]].</p>
<div class="table-wrap"><table>
<thead><tr><th>Request gồm</th><th>Response gồm</th></tr></thead>
<tbody>
<tr><td><strong>Method</strong>: thao tác muốn làm (GET, POST…)</td><td><strong>Status code</strong>: thành công hay không, vì sao</td></tr>
<tr><td><strong>Path</strong>: đường dẫn tới tài nguyên</td><td><strong>Status message</strong>: mô tả ngắn của mã</td></tr>
<tr><td><strong>Headers</strong>: thông tin kèm cho server</td><td><strong>Headers</strong>: thông tin kèm</td></tr>
<tr><td><strong>Body</strong> (tùy chọn): dữ liệu gửi đi, ví dụ với POST</td><td><strong>Body</strong> (tùy chọn): tài nguyên trả về</td></tr>
</tbody></table></div>
<p>Bảng tổng hợp theo mô tả cấu trúc thông điệp của MDN [[mdn-http]].</p>
<p>HTTP là <strong>stateless</strong>: tự nó không giữ liên kết giữa các request liên tiếp. Nhưng không phải là \"không có phiên\": cookie thêm trạng thái, cho phép các phiên như giỏ hàng hay đăng nhập [[mdn-http]].</p>

<h3>Method</h3>
<p>Theo MDN [[mdn-methods]]:</p>
<ul>
  <li><strong>GET</strong>: lấy dữ liệu của một tài nguyên. An toàn (không đổi dữ liệu) và idempotent.</li>
  <li><strong>POST</strong>: gửi dữ liệu tới tài nguyên, thường làm thay đổi trạng thái trên server. Không an toàn, không idempotent.</li>
  <li><strong>PUT</strong>: thay toàn bộ tài nguyên bằng nội dung gửi lên. Idempotent.</li>
  <li><strong>PATCH</strong>: sửa một phần tài nguyên. Không idempotent.</li>
  <li><strong>DELETE</strong>: xóa tài nguyên. Idempotent.</li>
</ul>
<p><strong>Idempotent</strong> nghĩa là gửi cùng một request nhiều lần thì kết quả cuối giống như gửi một lần. Ví dụ đời thường: bấm nút gọi thang máy 5 lần thì vẫn chỉ có một thang tới. Còn POST giống bỏ tiền vào máy bán nước: bấm 2 lần là mua 2 chai. Điều này cực kỳ quan trọng khi tự động hóa có cơ chế \"thử lại khi lỗi\" (học kỹ ở B7).</p>

<h3>Status code</h3>
<p>Mã trạng thái chia 5 nhóm: 1xx thông tin, 2xx thành công, 3xx chuyển hướng, 4xx lỗi phía client, 5xx lỗi phía server [[mdn-status]]. Những mã hay gặp nhất:</p>
<ul>
  <li><strong>200 OK</strong>: thành công. <strong>201 Created</strong>: thành công và đã tạo tài nguyên mới, thường sau POST [[mdn-status]].</li>
  <li><strong>400 Bad Request</strong>: request sai, ví dụ cú pháp hỏng [[mdn-status]].</li>
  <li><strong>401 Unauthorized</strong>: tên gọi dễ nhầm, thực chất là <em>chưa xác thực</em>, client phải đăng nhập. <strong>403 Forbidden</strong>: server biết bạn là ai nhưng bạn <em>không có quyền</em> [[mdn-status]].</li>
  <li><strong>404 Not Found</strong>: không tìm thấy tài nguyên. <strong>500 Internal Server Error</strong>: server gặp tình huống không biết xử lý [[mdn-status]].</li>
</ul>
<div class="practice"><p>Mẹo khoanh vùng lỗi: thấy 4xx thì xem lại request của mình (thiếu đăng nhập, sai dữ liệu, sai quyền). Thấy 5xx thì vấn đề nằm ở server; nếu server là của bên thứ ba, chờ và thử lại có kiểm soát, đồng thời báo cho họ.</p></div>

<h3>API và JSON</h3>
<p>MDN định nghĩa API là tập tính năng và quy tắc bên trong một phần mềm cho phép phần mềm khác tương tác với nó, khác với giao diện dành cho người dùng. API là một <strong>hợp đồng</strong> giữa ứng dụng cung cấp và bên sử dụng [[mdn-api]].</p>
<p>JSON là định dạng văn bản theo cú pháp object của JavaScript, biểu diễn dữ liệu có cấu trúc dưới dạng chuỗi, nên tiện gửi qua mạng [[mdn-json]]. JSON dùng được độc lập với JavaScript; nhiều ngôn ngữ đọc và tạo được JSON [[mdn-json]]. Quy tắc dễ sai nhất: tên thuộc tính phải là chuỗi trong <strong>ngoặc kép</strong> [[mdn-json]]. Trong JavaScript, <code>JSON.parse()</code> biến chuỗi JSON thành object, <code>JSON.stringify()</code> làm ngược lại [[mdn-json]].</p>
`,
      example: `
<p><strong>Một request tạo đơn hàng qua API (ví dụ minh họa, không phải API thật):</strong></p>
<pre><code>POST /api/orders HTTP/1.1
Host: shop.example.com
Content-Type: application/json
Authorization: Bearer &lt;token&gt;

{ "customerId": "C001", "items": [ { "sku": "CAM-01", "qty": 5, "price": 30000 } ] }</code></pre>
<p><strong>Response khi thành công:</strong></p>
<pre><code>HTTP/1.1 201 Created
Content-Type: application/json

{ "id": "HD-2026-00123", "total": 150000, "status": "draft" }</code></pre>
<p><strong>Đọc nó thế nào:</strong> method POST vì đang tạo mới; header Authorization mang token đăng nhập; body là JSON. Server trả 201 kèm mã đơn. Nếu thiếu token sẽ nhận 401; có token nhưng tài khoản không được tạo đơn sẽ nhận 403. Nếu mạng chập chờn và script tự gửi lại POST này, có thể sinh ra <strong>2 đơn</strong> vì POST không idempotent.</p>
`,
      mistakes: [
        "Coi 401 và 403 là một. 401 là chưa đăng nhập (hoặc token hết hạn); 403 là đã đăng nhập nhưng không có quyền.",
        "Viết JSON bằng ngoặc đơn hoặc để key không có ngoặc kép, nên bên kia đọc không được.",
        "Cho script tự gửi lại POST khi lỗi mạng mà không có cách chống trùng, dẫn đến tạo đơn hoặc chứng từ hai lần.",
        "Nghĩ server tự \"nhớ\" người dùng. HTTP không nhớ; phải có cookie hoặc token đi kèm mỗi request."
      ],
      quiz: [
        { q: "Trong HTTP, ai khởi xướng request?", options: ["Server", "Client", "Cả hai luân phiên", "Database"], answer: 1, explain: "Theo MDN, request luôn do client khởi xướng." },
        { q: "Server trả 403. Nghĩa là gì?", options: ["Chưa đăng nhập", "Server biết bạn là ai nhưng bạn không có quyền", "Không tìm thấy", "Server bị lỗi"], answer: 1, explain: "401 là chưa xác thực; 403 là đã biết danh tính nhưng không có quyền truy cập." },
        { q: "Method nào KHÔNG idempotent?", options: ["GET", "PUT", "DELETE", "POST"], answer: 3, explain: "POST không idempotent: gửi hai lần có thể tạo hai bản ghi." },
        { q: "Chuỗi nào là JSON hợp lệ?", options: ["{name: 'Cam'}", "{'name': 'Cam'}", "{\"name\": \"Cam\"}", "{name: \"Cam\"}"], answer: 2, explain: "JSON yêu cầu tên thuộc tính và chuỗi đều nằm trong ngoặc kép." }
      ]
    },

    /* ---------------------------------------------------------------- B1.2 */
    {
      id: "b1-2",
      keypoints: [
        "Frontend (client-side) chạy trong trình duyệt, lo giao diện và hành vi trang: bố cục, kiểu dáng, điều hướng, kiểm tra form.",
        "Backend (server-side) chạy trên server, quyết định trả nội dung gì: kiểm tra dữ liệu, truy vấn database, phân quyền, phiên đăng nhập, gửi thông báo.",
        "Database lưu dữ liệu tập trung để nhiều nơi cùng dùng và cập nhật.",
        "Three-tier: presentation – application – data. Mọi giao tiếp đi qua tầng giữa; giao diện không nói chuyện thẳng với database.",
        "Quy tắc nghiệp vụ quan trọng (giá, tồn kho, công nợ, phân quyền) không được chỉ nằm ở frontend, vì code frontend chạy trên máy người dùng và có thể bị sửa."
      ],
      title: "Frontend, backend, database: mỗi phần làm gì",
      minutes: 25,
      level: "Essential",
      prereq: ["b1-1"],
      sources: ["mdn-server", "ibm-3tier"],
      problem: "Khi app đơn hàng báo sai tổng tiền, lỗi nằm ở giao diện, ở logic tính, hay ở dữ liệu? Khi khách hỏi \"làm cái web này mất bao lâu\", phần nào tốn công nhất? Không chia được hệ thống thành từng phần thì không khoanh vùng lỗi và không ước lượng được.",
      concepts: [
        { term: "Frontend / Client-side", vi: "Phía giao diện", def: "Code chạy trong trình duyệt: HTML, CSS, JavaScript." },
        { term: "Backend / Server-side", vi: "Phía máy chủ", def: "Code chạy trên server, xử lý dữ liệu, quyền, logic nghiệp vụ." },
        { term: "Database", vi: "Cơ sở dữ liệu", def: "Nơi lưu trữ và quản lý dữ liệu của ứng dụng." },
        { term: "Business logic", vi: "Logic nghiệp vụ", def: "Các quy tắc của doanh nghiệp: cách tính tiền, trừ kho, ghi công nợ." },
        { term: "Three-tier architecture", vi: "Kiến trúc ba tầng", def: "Chia ứng dụng thành tầng trình bày, tầng ứng dụng và tầng dữ liệu." },
        { term: "Static / Dynamic site", vi: "Trang tĩnh / động", def: "Trang tĩnh trả nội dung cố định; trang động tạo nội dung theo yêu cầu, thường từ database." }
      ],
      body: `
<p>Một quán cafe có ba khu: <strong>quầy order</strong> nơi khách nhìn menu và gọi món (frontend), <strong>pha chế</strong> nơi làm theo công thức và kiểm tra còn nguyên liệu không (backend), và <strong>kho</strong> chứa nguyên liệu (database). Khách không được tự vào kho lấy đồ: mọi thứ đi qua pha chế.</p>

<h3>Frontend và backend</h3>
<p>MDN so sánh hai phía như sau [[mdn-server]]:</p>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Client-side (frontend)</th><th>Server-side (backend)</th></tr></thead>
<tbody>
<tr><td>Chạy ở đâu</td><td>Trình duyệt</td><td>Web server, toàn quyền với hệ điều hành của server</td></tr>
<tr><td>Lo việc gì</td><td>Giao diện và hành vi trang: bố cục, kiểu dáng, điều hướng, kiểm tra form</td><td>Trả nội dung gì cho request: kiểm tra dữ liệu, truy vấn database, gửi đúng dữ liệu</td></tr>
<tr><td>Ngôn ngữ</td><td>HTML, CSS, JavaScript</td><td>Nhiều lựa chọn: PHP, Python, Ruby, C#, JavaScript (Node.js)…</td></tr>
</tbody></table></div>
<p>Những việc backend thường làm, theo MDN: lưu và trả dữ liệu hiệu quả, làm việc với database, <strong>kiểm soát truy cập</strong> (chỉ trả cho mỗi người phần họ được xem), giữ phiên và trạng thái người dùng, gửi thông báo qua email hoặc SMS [[mdn-server]].</p>
<p>MDN cũng phân biệt trang tĩnh (trả cùng một nội dung cố định) và trang động (tạo nội dung khi cần, thường bằng cách lấy dữ liệu từ database đưa vào khuôn HTML) [[mdn-server]].</p>

<h3>Kiến trúc ba tầng</h3>
<p>IBM mô tả kiến trúc ba tầng gồm [[ibm-3tier]]:</p>
<ul>
  <li><strong>Presentation tier:</strong> giao diện, nơi người dùng xem và nhập thông tin.</li>
  <li><strong>Application tier:</strong> lõi của ứng dụng, áp quy tắc nghiệp vụ lên dữ liệu nhập vào, thêm, sửa, xóa dữ liệu.</li>
  <li><strong>Data tier:</strong> lưu và quản lý dữ liệu, thường bằng database quan hệ hoặc NoSQL.</li>
</ul>
<p>Điểm mấu chốt: <strong>mọi giao tiếp đi qua tầng giữa</strong>; tầng trình bày và tầng dữ liệu không nói chuyện trực tiếp. Nhờ đó tầng giữa là hàng rào bảo vệ dữ liệu, mỗi tầng phát triển và mở rộng độc lập, lỗi ở một tầng ít ảnh hưởng tầng khác [[ibm-3tier]].</p>

<div class="practice">
<h4>Quy tắc vàng cho hệ thống có tiền và chứng từ</h4>
<p>Code frontend chạy trên máy người dùng, nên người dùng có thể xem và sửa nó. Vì vậy kiểm tra ở frontend chỉ để <em>tiện</em> (báo lỗi sớm), còn kiểm tra để <em>an toàn</em> phải nằm ở phía server hoặc ở lớp bảo vệ của database. Ví dụ: \"không được bán âm kho\", \"nhân viên quầy không được sửa giá\", \"không được xóa chứng từ\" phải được chặn ở phía sau, không chỉ bằng cách ẩn nút trên giao diện.</p>
</div>
`,
      example: `
<p><strong>Tách app đơn hàng thành ba phần:</strong></p>
<div class="table-wrap"><table>
<thead><tr><th>Phần</th><th>Trong app đơn hàng</th><th>Lỗi điển hình ở phần này</th></tr></thead>
<tbody>
<tr><td>Frontend</td><td>File HTML: màn hình bán hàng, ô nhập số lượng, nút Lưu</td><td>Hiển thị sai, nút không bấm được, định dạng số tiền lệch</td></tr>
<tr><td>Logic nghiệp vụ</td><td>Tính tổng, cấp số hóa đơn, trừ kho, ghi công nợ</td><td>Tổng sai, số hóa đơn trùng, tồn kho lệch</td></tr>
<tr><td>Database</td><td>Firestore: products, orders, inventoryTx, counters…</td><td>Thiếu trường, dữ liệu cũ sai định dạng, quyền ghi quá rộng</td></tr>
</tbody></table></div>
<p>App đơn hàng hiện tại không có backend riêng: trình duyệt nói chuyện thẳng với Firestore. Điều này khác kiến trúc ba tầng cổ điển, và bài B1.5 giải thích vì sao khi đó Security Rules phải gánh vai trò \"tầng giữa\".</p>
`,
      mistakes: [
        "Chỉ ẩn nút trên giao diện để \"phân quyền\". Người dùng rành máy vẫn gửi request được; phải chặn ở phía sau.",
        "Đặt logic tính tiền quan trọng chỉ trong JavaScript ở trình duyệt mà không kiểm tra lại khi ghi.",
        "Báo giá một \"web app\" mà quên phần backend và database, vốn thường tốn công hơn giao diện.",
        "Khi gặp lỗi, sửa mò ở giao diện trong khi nguyên nhân nằm ở dữ liệu."
      ],
      quiz: [
        { q: "Theo IBM, trong kiến trúc ba tầng, tầng trình bày nói chuyện với tầng dữ liệu thế nào?", options: ["Trực tiếp", "Qua tầng ứng dụng ở giữa", "Qua email", "Không cần nói chuyện"], answer: 1, explain: "Mọi giao tiếp đi qua tầng ứng dụng; tầng trình bày và tầng dữ liệu không nói chuyện trực tiếp." },
        { q: "Việc nào là của backend theo MDN?", options: ["Bố cục trang", "Màu nút bấm", "Kiểm soát truy cập, chỉ trả dữ liệu người dùng được xem", "Hiệu ứng cuộn"], answer: 2, explain: "Kiểm soát truy cập là việc điển hình của phía server." },
        { q: "Vì sao không được chỉ chặn \"sửa giá\" bằng cách ẩn nút trên giao diện?", options: ["Vì ẩn nút xấu", "Vì code frontend chạy trên máy người dùng và có thể bị sửa hoặc bỏ qua", "Vì nút tốn bộ nhớ", "Vì luật cấm"], answer: 1, explain: "Kiểm tra ở frontend chỉ để tiện; kiểm tra an toàn phải nằm phía sau." }
      ]
    },

    /* ---------------------------------------------------------------- B1.3 */
    {
      id: "b1-3",
      keypoints: [
        "Gõ địa chỉ web: DNS đổi tên miền thành địa chỉ IP → trình duyệt gửi HTTP request → server trả response kèm status → trình duyệt ghép các gói dữ liệu và hiển thị.",
        "Một trang thường gồm nhiều request: trình duyệt lấy HTML trước rồi gửi tiếp request cho CSS, script, ảnh.",
        "Tab Network của DevTools liệt kê mọi request; bấm vào một dòng để xem Headers, Preview, Response, Initiator, Timing.",
        "Khoanh vùng lỗi bằng Network: không có request → lỗi frontend; request 4xx → request sai hoặc thiếu quyền; 5xx → server; 200 nhưng dữ liệu sai → logic hoặc dữ liệu.",
        "DevTools mở bằng Cmd+Option+J (Mac) hoặc Ctrl+Shift+J (Windows), rồi chọn tab Network."
      ],
      title: "Đi theo một request: từ lúc bấm nút đến lúc dữ liệu được lưu",
      minutes: 30,
      level: "Practical",
      prereq: ["b1-1", "b1-2"],
      sources: ["mdn-web", "mdn-http", "chrome-network", "mdn-status"],
      problem: "Nhân viên báo \"bấm Lưu không được\". Nếu chỉ nhìn màn hình, bạn đoán mò. Nếu biết một request đi qua những đâu và mở được tab Network, bạn biết ngay lỗi nằm ở giao diện, ở mạng, ở quyền hay ở server, trong vài phút.",
      concepts: [
        { term: "DNS", vi: "Hệ thống tên miền", def: "\"Danh bạ\" đổi tên miền như example.com thành địa chỉ IP." },
        { term: "IP address", vi: "Địa chỉ IP", def: "Địa chỉ số của một máy trên internet." },
        { term: "TCP/IP", vi: "Bộ giao thức TCP/IP", def: "Quy ước dữ liệu di chuyển qua internet, chia thành các gói (packet)." },
        { term: "DevTools", vi: "Công cụ nhà phát triển", def: "Bộ công cụ có sẵn trong trình duyệt để xem code, request, lỗi." },
        { term: "Network panel", vi: "Tab Network", def: "Nơi liệt kê mọi request trang đã gửi, kèm status, kích thước, thời gian." },
        { term: "Initiator", vi: "Nơi khởi tạo", def: "Đoạn code hoặc tài nguyên đã gây ra request đó." }
      ],
      body: `
<p>Giống <strong>gửi một bưu kiện</strong>: bạn biết tên người nhận, tra sổ địa chỉ để ra số nhà (DNS), gửi đi qua bưu điện (TCP/IP), người nhận ký nhận hoặc báo \"không có người này\" (status code), và gói hàng lớn có thể được chia nhiều thùng rồi ghép lại.</p>

<h3>Điều gì xảy ra khi gõ một địa chỉ web</h3>
<p>Theo MDN [[mdn-web]]:</p>
<ol>
  <li><strong>DNS:</strong> trình duyệt hỏi hệ thống DNS địa chỉ IP của server chứa website. DNS giống một \"sổ địa chỉ\" đổi tên miền thành địa chỉ IP.</li>
  <li><strong>HTTP request:</strong> trình duyệt gửi request tới server đó, dữ liệu đi qua internet bằng TCP/IP.</li>
  <li><strong>HTTP response:</strong> nếu chấp nhận, server trả mã trạng thái như 200 rồi gửi file theo từng gói nhỏ (packet). Gói có thể đi đường khác nhau và đến lệch thứ tự; client dùng phần đầu gói để ghép lại.</li>
  <li><strong>Ghép và hiển thị:</strong> trình duyệt ghép thành file hoàn chỉnh và hiển thị trang.</li>
</ol>
<p>Một trang không chỉ là một request. Trình duyệt lấy tài liệu HTML trước, đọc nó, rồi gửi thêm request cho script, CSS, ảnh và các tài nguyên khác, sau đó ghép thành trang cuối cùng [[mdn-http]].</p>

<h3>Xem request thật bằng tab Network</h3>
<p>Theo tài liệu Chrome DevTools [[chrome-network]]:</p>
<ul>
  <li>Mở DevTools bằng <strong>Command+Option+J</strong> (Mac) hoặc <strong>Control+Shift+J</strong> (Windows/Linux), rồi bấm tab <strong>Network</strong>.</li>
  <li>Mỗi dòng là một tài nguyên. Các cột mặc định gồm Status, Type, Initiator, Size, Time.</li>
  <li>Bấm vào một dòng để xem: <strong>Headers</strong> (header HTTP), <strong>Preview</strong> (bản hiển thị đơn giản), <strong>Response</strong> (nội dung gốc), <strong>Initiator</strong> (cái gì gây ra request), <strong>Timing</strong> (thời gian từng giai đoạn).</li>
  <li>Ô <strong>Filter</strong> lọc theo chuỗi; các nút loại tài nguyên (CSS, JS…) lọc theo loại file.</li>
</ul>

<div class="practice">
<h4>Bảng khoanh vùng lỗi bằng tab Network</h4>
<div class="table-wrap"><table>
<thead><tr><th>Quan sát khi bấm nút</th><th>Lỗi có khả năng nằm ở</th><th>Xem tiếp ở đâu</th></tr></thead>
<tbody>
<tr><td>Không có request nào mới xuất hiện</td><td>Frontend: nút không gắn sự kiện, JavaScript lỗi trước khi gửi</td><td>Tab Console</td></tr>
<tr><td>Request báo 400</td><td>Dữ liệu gửi lên sai định dạng</td><td>Headers, phần payload gửi đi</td></tr>
<tr><td>Request báo 401 / 403</td><td>Hết phiên đăng nhập / thiếu quyền</td><td>Tài khoản, rules phân quyền</td></tr>
<tr><td>Request báo 5xx</td><td>Server hoặc dịch vụ bên ngoài</td><td>Log server, trang trạng thái của nhà cung cấp</td></tr>
<tr><td>200 nhưng dữ liệu hiển thị sai</td><td>Logic xử lý hoặc dữ liệu gốc</td><td>Response, so với dữ liệu trong database</td></tr>
<tr><td>Request rất lâu (cột Time lớn)</td><td>Mạng chậm, server chậm, dữ liệu quá nhiều</td><td>Timing</td></tr>
</tbody></table></div>
<p>Đây chính là bước \"khoanh vùng\" trong quy trình gỡ lỗi: đọc lỗi → tái hiện → khoanh vùng (dữ liệu, code, cấu hình, quyền) → giả thuyết → kiểm chứng.</p>
</div>

<h3>Ý nghĩa mã trạng thái khi đọc tab Network</h3>
<p>2xx thành công, 3xx chuyển hướng, 4xx lỗi phía client, 5xx lỗi phía server [[mdn-status]]. Xem lại bài B1.1 cho các mã cụ thể.</p>
`,
      example: `
<p><strong>Bài tập 15 phút (làm trên trang bất kỳ, không cần dữ liệu thật):</strong></p>
<ol>
  <li>Mở một trang tin tức, mở DevTools, chọn tab Network, rồi tải lại trang.</li>
  <li>Tìm dòng đầu tiên (tài liệu HTML). Xem cột Status, rồi mở tab Headers của dòng đó: tìm method, status code, Content-Type.</li>
  <li>Bấm nút lọc <strong>Img</strong>: trang có bao nhiêu ảnh? Ảnh nào nặng nhất (cột Size)?</li>
  <li>Gõ một đường dẫn không tồn tại trên cùng trang web (thêm /abc-xyz vào cuối địa chỉ). Xem status code của request đầu tiên.</li>
  <li>Ghi vào Sổ tay: 3 điều bạn thấy, và một câu hỏi chưa hiểu.</li>
</ol>
<p><strong>Áp dụng cho app đơn hàng:</strong> khi nhân viên báo \"bấm Lưu không được\", việc đầu tiên là mở Console và Network trên máy đó, bấm lại nút Lưu, và chụp màn hình dòng request lỗi cùng thông báo đỏ trong Console. Chụp như vậy đáng giá hơn mười câu mô tả.</p>
`,
      mistakes: [
        "Mở DevTools sau khi lỗi đã xảy ra rồi không thấy gì. Phải mở Network trước, rồi mới thao tác lại.",
        "Chỉ đọc thông báo trên giao diện (\"Có lỗi xảy ra\") thay vì xem status code và nội dung response.",
        "Dán nguyên ảnh chụp Headers có token đăng nhập hoặc dữ liệu khách vào chat hay nhóm. Che các phần đó trước khi gửi.",
        "Thấy 200 rồi kết luận \"không lỗi\". 200 chỉ nói request thành công, không đảm bảo dữ liệu đúng."
      ],
      quiz: [
        { q: "Bước đầu tiên khi bạn gõ một tên miền vào trình duyệt là gì?", options: ["Gửi HTTP request", "Tra DNS để lấy địa chỉ IP", "Hiển thị trang", "Tải ảnh"], answer: 1, explain: "Trình duyệt cần địa chỉ IP của server trước, nên hỏi DNS." },
        { q: "Bấm Lưu mà tab Network không có request mới nào. Lỗi nhiều khả năng nằm ở đâu?", options: ["Server", "Database", "Frontend, trước khi request được gửi", "DNS"], answer: 2, explain: "Không có request nghĩa là code phía trình duyệt chưa gửi được; xem tiếp ở Console." },
        { q: "Muốn biết đoạn code nào gây ra một request, xem tab nào?", options: ["Preview", "Timing", "Initiator", "Response"], answer: 2, explain: "Initiator hiển thị cây những gì đã gây ra request." }
      ]
    },

    /* ---------------------------------------------------------------- B1.4 */
    {
      id: "b1-4",
      keypoints: [
        "Monolith: một ứng dụng chạy như một khối; sửa gì cũng phải build và triển khai lại cả khối.",
        "Microservices: nhiều dịch vụ nhỏ, triển khai độc lập, mỗi cái chạy tiến trình riêng, nói chuyện qua cơ chế nhẹ như HTTP API, chia theo năng lực nghiệp vụ.",
        "Modular monolith: một codebase, một ứng dụng, nhưng ranh giới giữa các module được định nghĩa và tôn trọng nghiêm ngặt (cách Shopify chọn).",
        "Microservices có \"phí\" phức tạp riêng: triển khai tự động, giám sát, xử lý lỗi, nhất quán dữ liệu. Chỉ đáng khi hệ thống quá phức tạp để quản lý như một khối.",
        "MonolithFirst (Fowler): bắt đầu bằng monolith, tìm đúng ranh giới trước, tách dần khi thật cần."
      ],
      title: "Monolith, modular monolith, microservices",
      minutes: 25,
      level: "Practical",
      prereq: ["b1-2"],
      sources: ["fowler-ms", "fowler-first", "fowler-premium", "shopify"],
      problem: "Đọc về kiến trúc, bạn sẽ thấy microservices được nhắc như \"chuẩn của công ty lớn\". Nếu đem nó vào một hệ thống quản lý cho doanh nghiệp vài chục nhân viên, bạn sẽ tốn gấp nhiều lần công sức vận hành mà không được lợi gì. Cần biết khi nào chọn cái nào và giải thích được cho khách.",
      concepts: [
        { term: "Monolith", vi: "Ứng dụng nguyên khối", def: "Một ứng dụng được build và triển khai như một khối duy nhất." },
        { term: "Microservices", vi: "Vi dịch vụ", def: "Ứng dụng gồm nhiều dịch vụ nhỏ triển khai độc lập, giao tiếp qua mạng." },
        { term: "Modular monolith", vi: "Nguyên khối chia module", def: "Một codebase, một ứng dụng, nhưng chia module với ranh giới rõ ràng." },
        { term: "Deploy", vi: "Triển khai", def: "Đưa phiên bản code mới lên môi trường chạy thật." },
        { term: "Bounded context / Boundary", vi: "Ranh giới", def: "Đường phân chia trách nhiệm giữa các phần, ví dụ Bán hàng, Kho, Công nợ." },
        { term: "Eventual consistency", vi: "Nhất quán sau cùng", def: "Dữ liệu giữa các phần có thể lệch nhau tạm thời rồi mới khớp." }
      ],
      body: `
<p>So sánh với tổ chức một doanh nghiệp: <strong>monolith</strong> là một cửa hàng nhỏ, mọi việc trong một phòng. <strong>Modular monolith</strong> vẫn một tòa nhà nhưng chia phòng rõ ràng, có quy định phòng nào được làm gì. <strong>Microservices</strong> là tách thành nhiều công ty con, mỗi công ty có kho, sổ sách, nhân sự riêng, làm việc với nhau qua hợp đồng. Mô hình công ty con chỉ đáng khi quy mô đủ lớn; với cửa hàng nhỏ nó chỉ thêm giấy tờ.</p>

<h3>Định nghĩa</h3>
<p>Theo bài \"Microservices\" của James Lewis và Martin Fowler (2014) [[fowler-ms]]:</p>
<ul>
  <li><strong>Microservices</strong> là cách xây một ứng dụng thành tập các dịch vụ nhỏ, <strong>triển khai độc lập</strong>; mỗi dịch vụ chạy tiến trình riêng, giao tiếp qua cơ chế nhẹ (thường là HTTP API), và được tổ chức theo năng lực nghiệp vụ.</li>
  <li><strong>Monolith</strong> là ứng dụng phía server được build như một khối: nhận request, chạy logic, đọc ghi dữ liệu, tạo giao diện. Thay đổi bất kỳ phần nào cũng phải build và triển khai lại cả ứng dụng.</li>
</ul>
<p>Shopify mô tả <strong>modular monolith</strong> là hệ thống mà toàn bộ code chạy một ứng dụng duy nhất, nhưng có <strong>ranh giới được thực thi nghiêm ngặt</strong> giữa các miền nghiệp vụ. Họ chọn giữ toàn bộ code trong một codebase nhưng đảm bảo ranh giới giữa các thành phần được định nghĩa và tôn trọng [[shopify]].</p>

<h3>Microservices có \"phí\"</h3>
<p>Fowler (2015) gọi đây là <strong>microservice premium</strong>: bản thân microservices sinh ra độ phức tạp riêng, làm tăng chi phí và rủi ro [[fowler-premium]]. Phần việc thêm gồm triển khai tự động, giám sát, xử lý lỗi và nhất quán sau cùng [[fowler-premium]]. Lời khuyên của ông: đừng tính tới microservices trừ khi hệ thống quá phức tạp để quản lý như một khối; phần lớn hệ thống nên là một ứng dụng duy nhất với module hóa nội bộ tốt [[fowler-premium]].</p>

<h3>MonolithFirst</h3>
<p>Fowler quan sát rằng các câu chuyện microservices thành công thường bắt đầu từ một monolith lớn dần rồi mới tách, còn hệ thống xây microservices ngay từ đầu thường gặp rắc rối nghiêm trọng [[fowler-first]]. Hai lý do [[fowler-first]]:</p>
<ul>
  <li><strong>Chi phí:</strong> microservices làm chậm đội ngũ, trong khi lúc đầu cần nhất là tốc độ và phản hồi nhanh.</li>
  <li><strong>Ranh giới:</strong> microservices chỉ tốt khi ranh giới dịch vụ ổn định, mà ranh giới rất khó đúng ngay từ đầu. Sửa ranh giới trong một monolith dễ hơn nhiều so với giữa các dịch vụ.</li>
</ul>
<p>Một cách áp dụng ông nêu là xây modular monolith với ranh giới rõ ở cả API lẫn lưu trữ dữ liệu, để sau này tách được, dù ông lưu ý làm tốt việc này không dễ [[fowler-first]].</p>

<div class="practice">
<h4>Áp dụng cho hệ thống quản lý doanh nghiệp nhỏ</h4>
<p>Với doanh nghiệp vài chục nhân viên và vài trăm giao dịch mỗi ngày, lựa chọn hợp lý gần như luôn là <strong>modular monolith</strong> hoặc một dịch vụ có sẵn (BaaS, bài B1.5). Chia module theo nghiệp vụ: Danh mục, Bán hàng, Kho, Công nợ – Quỹ, Báo cáo. Quy tắc: module Bán hàng không tự sửa dữ liệu kho mà gọi chức năng của module Kho, để sau này tìm lỗi tồn kho chỉ cần xem một nơi.</p>
</div>
`,
      example: `
<p><strong>Ranh giới module cho hệ thống của 8 mảng kinh doanh:</strong></p>
<div class="table-wrap"><table>
<thead><tr><th>Module</th><th>Sở hữu dữ liệu</th><th>Module khác dùng qua</th></tr></thead>
<tbody>
<tr><td>Danh mục</td><td>Sản phẩm, đơn vị tính, giá</td><td>Hàm \"lấy giá bán theo ngày\"</td></tr>
<tr><td>Bán hàng</td><td>Đơn hàng, dòng hàng</td><td>Sự kiện \"đơn đã chốt\"</td></tr>
<tr><td>Kho</td><td>Phiếu nhập, xuất, điều chỉnh tồn</td><td>Hàm \"xuất kho cho đơn X\"</td></tr>
<tr><td>Công nợ – Quỹ</td><td>Thu, chi, công nợ</td><td>Hàm \"ghi nhận thanh toán\"</td></tr>
<tr><td>Báo cáo</td><td>Không sở hữu, chỉ đọc</td><td>Đọc dữ liệu các module khác</td></tr>
</tbody></table></div>
<p>Tất cả vẫn nằm trong một ứng dụng và một database; chỉ có quy tắc ai được ghi vào đâu. Đến khi một mảng (ví dụ trang trại) lớn đến mức cần đội riêng và nhịp phát hành riêng, mới cân nhắc tách.</p>
`,
      mistakes: [
        "Chọn microservices cho dự án nhỏ vì \"công ty lớn dùng\". Fowler khuyên phần lớn hệ thống nên là một khối có module hóa tốt.",
        "Monolith không chia module: mọi file sửa trực tiếp dữ liệu của nhau, sau này không biết ai làm lệch tồn kho.",
        "Tách dịch vụ trước khi hiểu rõ ranh giới nghiệp vụ, rồi phải gộp lại.",
        "Nghĩ \"monolith\" là xấu. Vấn đề là thiếu ranh giới, không phải việc chạy chung một khối."
      ],
      quiz: [
        { q: "Theo Lewis & Fowler, đặc điểm then chốt của microservices là gì?", options: ["Dùng chung một database", "Các dịch vụ nhỏ triển khai độc lập, giao tiếp qua cơ chế nhẹ", "Không cần mạng", "Chỉ viết bằng một ngôn ngữ"], answer: 1, explain: "Mỗi dịch vụ chạy tiến trình riêng, triển khai độc lập, giao tiếp qua HTTP API hoặc tương tự." },
        { q: "Shopify định nghĩa modular monolith là gì?", options: ["Nhiều ứng dụng riêng", "Một ứng dụng duy nhất với ranh giới giữa các miền được thực thi nghiêm ngặt", "Ứng dụng không có module", "Một loại database"], answer: 1, explain: "Toàn bộ code chạy một ứng dụng, nhưng ranh giới giữa các miền được định nghĩa và tôn trọng." },
        { q: "Vì sao Fowler khuyên bắt đầu bằng monolith?", options: ["Vì monolith luôn nhanh hơn", "Vì ranh giới dịch vụ khó đúng từ đầu và microservices làm chậm lúc mới bắt đầu", "Vì microservices bị cấm", "Vì monolith rẻ hơn về phần cứng"], answer: 1, explain: "Chi phí và khó khăn tìm đúng ranh giới là hai lý do chính." }
      ]
    },

    /* ---------------------------------------------------------------- B1.5 */
    {
      id: "b1-5",
      keypoints: [
        "Serverless vẫn có server, chỉ là nhà cung cấp lo cấp phát và mở rộng; trả tiền theo mức dùng. Nhược điểm: cold start (chạy lần đầu chậm) và khó chuyển nhà cung cấp.",
        "BaaS (Backend-as-a-Service) như Firebase, Supabase cho sẵn database, đăng nhập, lưu file; frontend nói chuyện thẳng với database.",
        "Khi trình duyệt nói thẳng với database, lớp luật của database (Firestore Security Rules, Supabase Row Level Security) chính là \"người gác cổng\" thay cho backend.",
        "Firestore: mọi request từ thư viện web/mobile bị kiểm tra bằng Security Rules; Admin SDK phía server bỏ qua Rules và dùng IAM.",
        "Supabase: bật RLS cho mọi bảng được mở ra ngoài; khóa public chỉ thấy những gì policy cho phép; secret key bỏ qua RLS nên chỉ để phía server.",
        "Rules không chỉ là quyền đọc/ghi mà còn kiểm tra dữ liệu: đó là nơi chặn xóa chứng từ, chặn sửa counters, bắt ghi createdBy."
      ],
      title: "Serverless và BaaS (Firebase, Supabase)",
      minutes: 30,
      level: "Essential",
      prereq: ["b1-2"],
      sources: ["gcloud-serverless", "firebase-rules", "supabase-rls"],
      problem: "App đơn hàng của bạn là một file HTML nói chuyện thẳng với Firestore, không có backend riêng. Cách này nhanh và rẻ, nhưng nếu không hiểu ai đang \"gác cổng\" dữ liệu thì bất kỳ ai đăng nhập được đều có thể sửa, xóa chứng từ. Đây là kiến trúc bạn sẽ gặp rất nhiều khi làm tool cho doanh nghiệp nhỏ.",
      concepts: [
        { term: "Serverless", vi: "Phi máy chủ", def: "Mô hình đám mây trong đó nhà cung cấp tự cấp phát và mở rộng tài nguyên; bạn không quản lý server." },
        { term: "BaaS (Backend-as-a-Service)", vi: "Backend dạng dịch vụ", def: "Dịch vụ cho sẵn các phần backend như database, đăng nhập, lưu file qua thư viện và API." },
        { term: "Cold start", vi: "Khởi động lạnh", def: "Độ trễ khi một hàm serverless chạy lần đầu sau thời gian không dùng." },
        { term: "Vendor lock-in", vi: "Phụ thuộc nhà cung cấp", def: "Khó chuyển sang nhà cung cấp khác vì API và cấu hình khác nhau." },
        { term: "Security Rules", vi: "Luật bảo mật Firestore", def: "Luật chạy trên server của Firebase, kiểm tra mọi đọc ghi từ client." },
        { term: "Row Level Security (RLS)", vi: "Bảo mật theo dòng", def: "Tính năng của Postgres áp luật truy cập cho từng dòng dữ liệu." },
        { term: "Admin SDK / Secret key", vi: "Quyền quản trị phía server", def: "Cách truy cập toàn quyền, bỏ qua Rules hoặc RLS; chỉ được dùng ở server." }
      ],
      body: `
<p>Thuê <strong>nhà nguyên căn</strong> (tự quản server) thì bạn lo điện nước, sửa chữa. Ở <strong>khách sạn</strong> (serverless, BaaS) thì khách sạn lo hết, bạn trả theo đêm. Nhưng ở khách sạn, <strong>khóa cửa phòng</strong> là thứ bạn phải tự cài đúng: lễ tân không biết đồ nào trong phòng bạn là quan trọng.</p>

<h3>Serverless</h3>
<p>Google Cloud định nghĩa serverless là mô hình thực thi trên đám mây, trong đó nhà cung cấp tự động cấp phát và mở rộng tài nguyên theo nhu cầu; lập trình viên triển khai code, container, database hay workflow mà không phải chuẩn bị hoặc quản lý server [[gcloud-serverless]]. Ba ý chính [[gcloud-serverless]]:</p>
<ul>
  <li><strong>Server vẫn tồn tại</strong>, chỉ là bạn không phải thấy và quản lý chúng.</li>
  <li><strong>Trả theo mức dùng</strong>, không trả cho lúc rảnh.</li>
  <li><strong>Tự mở rộng</strong> từ 0 lên lúc cao điểm rồi về 0.</li>
</ul>
<p>Nhược điểm được nêu: <strong>cold start</strong> (lần chạy đầu có độ trễ) và <strong>vendor lock-in</strong> (chuyển nhà cung cấp phức tạp vì API và cấu hình khác nhau) [[gcloud-serverless]].</p>

<h3>BaaS: trình duyệt nói thẳng với database</h3>
<p>Firebase và Supabase cho phép code trong trình duyệt đọc ghi database trực tiếp. Vì không có tầng giữa như kiến trúc ba tầng (bài B1.2), phải có thứ gì đó thực thi \"ai được làm gì\". Đó là lớp luật của chính database.</p>

<h4>Firestore Security Rules</h4>
<p>Theo tài liệu Firebase [[firebase-rules]]:</p>
<ul>
  <li>Mọi request từ thư viện web/mobile được <strong>kiểm tra bằng Security Rules trước khi đọc hoặc ghi</strong>. Nếu rules từ chối bất kỳ đường dẫn nào, cả request thất bại.</li>
  <li>Vì client kết nối thẳng database, rules cung cấp kiểm soát truy cập và <strong>kiểm tra dữ liệu</strong> do server thực thi, nên bạn không phải tự viết code xác thực và phân quyền phía server cho các thao tác này.</li>
  <li>Muốn phân quyền theo người dùng hoặc vai trò, phải kết hợp rules với Firebase Authentication.</li>
  <li>Thư viện phía server (Admin SDK) <strong>bỏ qua Security Rules</strong>, dùng IAM của Google Cloud để kiểm soát.</li>
</ul>

<h4>Supabase Row Level Security</h4>
<p>Theo tài liệu Supabase [[supabase-rls]]:</p>
<ul>
  <li>RLS là tính năng của Postgres thực thi luật truy cập ngay trong database. Mỗi policy gắn vào một bảng và chạy ở mọi lần truy cập, giống như tự thêm điều kiện WHERE vào từng câu truy vấn.</li>
  <li>Nên bật RLS cho mọi bảng trong schema được mở ra ngoài. Policy có thể dùng <code>auth.uid()</code> để giới hạn mỗi người dùng chỉ thấy dòng của mình.</li>
  <li>Khi RLS đã bật, dùng publishable key sẽ không truy cập được dữ liệu nào cho tới khi tạo policy. <strong>Secret key bỏ qua RLS</strong> nên phải giữ ở phía server.</li>
</ul>

<div class="practice">
<h4>Hệ quả cho app đơn hàng và mọi tool dùng BaaS</h4>
<ul>
  <li>Rules kiểu \"đăng nhập là đọc ghi được tất cả\" tương đương không có phân quyền: mọi tài khoản đều xóa được chứng từ.</li>
  <li>Đăng nhập (authentication) chỉ trả lời \"bạn là ai\". Phân quyền (authorization) trả lời \"bạn được làm gì\" và phải viết trong rules, ví dụ theo UID hoặc vai trò.</li>
  <li>Rules là nơi thực thi nguyên tắc kế toán: cho tạo chứng từ, không cho xóa; chỉ cho sửa trường trạng thái sang \"đã hủy\"; bắt buộc có createdBy trùng với người đang đăng nhập.</li>
  <li>Không bao giờ đặt khóa quản trị (service account, secret key) trong file HTML hay repo công khai.</li>
</ul>
<p>Cú pháp viết rules cụ thể học ở B7 và trong task app đơn hàng của sổ tiến độ.</p>
</div>
`,
      example: `
<p><strong>So sánh ba cách dựng cùng một tool \"sổ bán hàng\":</strong></p>
<div class="table-wrap"><table>
<thead><tr><th></th><th>HTML + Firestore (BaaS)</th><th>HTML + backend riêng + database</th><th>Google Sheets + Apps Script</th></tr></thead>
<tbody>
<tr><td>Người gác cổng dữ liệu</td><td>Security Rules</td><td>Code backend</td><td>Quyền chia sẻ file và code script</td></tr>
<tr><td>Tốc độ làm MVP</td><td>Nhanh</td><td>Chậm hơn</td><td>Rất nhanh</td></tr>
<tr><td>Phải quản lý server</td><td>Không</td><td>Có (trừ khi dùng serverless)</td><td>Không</td></tr>
<tr><td>Rủi ro lớn nhất</td><td>Rules quá rộng</td><td>Tốn công vận hành</td><td>Ai sửa được file là sửa được dữ liệu</td></tr>
<tr><td>Hợp với</td><td>Vài người dùng, cần đồng bộ thời gian thực</td><td>Logic phức tạp, nhiều tích hợp</td><td>Một hai người, quy trình đơn giản</td></tr>
</tbody></table></div>
<p>Bảng này là so sánh thực hành, không phải trích nguồn.</p>
`,
      mistakes: [
        "Để rules \"chỉ cần đăng nhập là đọc ghi được\". Đăng nhập không phải phân quyền.",
        "Nghĩ \"serverless\" nghĩa là không có server, nên không cần lo bảo mật hay chi phí.",
        "Đưa service account, secret key của Supabase hoặc khóa Admin vào code chạy trong trình duyệt.",
        "Tưởng chặn ở giao diện là đủ. Với BaaS, ai có tài khoản đều gửi request thẳng tới database được nếu rules cho phép."
      ],
      quiz: [
        { q: "Theo Google Cloud, câu nào đúng về serverless?", options: ["Không có server nào cả", "Server vẫn tồn tại nhưng nhà cung cấp quản lý; trả theo mức dùng", "Luôn miễn phí", "Không bao giờ có độ trễ"], answer: 1, explain: "Serverless không xóa bỏ server, chỉ ẩn chúng đi; tính tiền theo mức dùng thực tế." },
        { q: "Với Firestore, request từ thư viện web bị kiểm tra bởi gì?", options: ["Không bị kiểm tra", "Security Rules", "IAM", "Trình duyệt"], answer: 1, explain: "Request từ thư viện web/mobile được kiểm tra bằng Security Rules; Admin SDK phía server mới dùng IAM." },
        { q: "Khóa nào của Supabase bỏ qua RLS và phải giữ ở phía server?", options: ["Publishable key", "Secret key", "Khóa nào cũng vậy", "Không có khóa nào bỏ qua RLS"], answer: 1, explain: "Secret key bỏ qua RLS nên không được đưa vào code trình duyệt." },
        { q: "Rules \"đăng nhập là đọc ghi được mọi collection\" có vấn đề gì?", options: ["Không có vấn đề", "Mọi tài khoản đều có toàn quyền, kể cả xóa chứng từ", "Chậm hơn", "Tốn tiền hơn"], answer: 1, explain: "Đăng nhập chỉ xác định danh tính; thiếu phân quyền nghĩa là ai cũng làm được mọi thứ." }
      ]
    }
  ]
});
