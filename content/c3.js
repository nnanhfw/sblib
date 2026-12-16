/* Module C3 — Tìm lỗi và lỗ hổng khi đọc code
   Nguồn kiểm tra ngày 18/11/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn. */
LMS.addModule({
  id: "c3",
  code: "C3",
  title: "Tìm lỗi và lỗ hổng khi đọc code",
  intro: "C1 và C2 dạy đọc để hiểu. C3 dạy đọc để bắt lỗi: những lỗi logic lặp đi lặp lại trong code nghiệp vụ (ngày tháng, tiền, null, bấm hai lần), những lỗ hổng bảo mật phổ biến nhất (chèn mã, chèn SQL, kiểm quyền ở trình duyệt, lộ khóa), và một quy trình đọc diff trước khi chấp nhận code do Claude Code viết.",
  checked: "18/11/2026",

  sources: {
    "mdn-date": { title: "Date (JavaScript reference)", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" },
    "py-datetime": { title: "datetime: Basic date and time types", publisher: "Python Software Foundation", url: "https://docs.python.org/3/library/datetime.html" },
    "py-float": { title: "Floating-Point Arithmetic: Issues and Limitations", publisher: "Python Software Foundation", url: "https://docs.python.org/3/tutorial/floatingpoint.html" },
    "mdn-promises": { title: "How to use promises", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Promises" },
    "owasp-xss": { title: "Cross Site Scripting Prevention Cheat Sheet", publisher: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html" },
    "owasp-sqli": { title: "SQL Injection Prevention Cheat Sheet", publisher: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html" },
    "owasp-authz": { title: "Authorization Cheat Sheet", publisher: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html" },
    "owasp-secrets": { title: "Secrets Management Cheat Sheet", publisher: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" },
    "git-diff": { title: "git-diff Documentation", publisher: "Git (git-scm.com)", url: "https://git-scm.com/docs/git-diff" },
    "google-review": { title: "What to look for in a code review", publisher: "Google Engineering Practices", url: "https://google.github.io/eng-practices/review/reviewer/looking-for.html" }
  },

  lessons: [
    /* ---------------------------------------------------------------- C3.1 */
    {
      id: "c3-1",
      keypoints: [
        "Ngày tháng JS: tháng đánh số từ 0 (tháng 11 là 10); chuỗi chỉ có ngày \"2026-11-30\" được hiểu là giờ UTC, chuỗi có giờ mà không ghi múi giờ được hiểu là giờ địa phương.",
        "Việt Nam là UTC+7: nửa đêm giờ VN là 17:00 hôm trước theo UTC; cắt ngày từ toISOString() có thể ra NGÀY HÔM TRƯỚC.",
        "Python: datetime \"naive\" không có múi giờ, ý nghĩa tùy chương trình; so sánh naive với aware báo lỗi. Thống nhất một quy ước lưu thời gian.",
        "Tiền: số thực không chính xác; cộng dồn và làm tròn nhiều lần làm lệch đồng. Tiền VND dùng số nguyên; làm tròn một lần ở bước quy định.",
        "Các mẫu lỗi khác: lệch một ở vòng lặp, coi 0 là \"chưa nhập\", quên await, bấm hai lần, sửa chung một object, JOIN nhân dòng, quên lọc chứng từ đã hủy."
      ],
      title: "Lỗi logic hay gặp trong code nghiệp vụ",
      minutes: 30,
      level: "Essential",
      prereq: ["c1-6", "c2-3", "c2-5"],
      sources: ["mdn-date", "py-datetime", "py-float", "mdn-promises"],
      problem: "Lỗi logic không có chữ đỏ nào báo. Báo cáo doanh thu ngày 30 thiếu vài đơn, công nợ lệch 1 đồng, đơn bị ghi hai lần: tất cả chạy \"bình thường\". Cách bắt hiệu quả nhất là thuộc một danh sách các mẫu lỗi lặp lại và chủ động soi chúng khi đọc code.",
      concepts: [
        { term: "Logic error", vi: "Lỗi logic", def: "Code chạy được nhưng cho kết quả sai." },
        { term: "UTC", vi: "Giờ phối hợp quốc tế", def: "Mốc giờ chuẩn không theo múi giờ; giờ Việt Nam = UTC + 7 giờ." },
        { term: "Time zone", vi: "Múi giờ", def: "Độ lệch giờ địa phương so với UTC." },
        { term: "Naive / Aware datetime", vi: "Thời gian không / có múi giờ", def: "Giá trị thời gian không mang / có mang thông tin múi giờ." },
        { term: "Edge case", vi: "Trường hợp biên", def: "Giá trị ở mép: 0, rỗng, ngày cuối tháng, số rất lớn, danh sách một phần tử." },
        { term: "Race condition", vi: "Tranh chấp", def: "Kết quả phụ thuộc thứ tự hai việc chạy gần như cùng lúc." }
      ],
      body: `
<p>Lỗi logic giống <strong>cân bị lệch</strong>: cân vẫn hiện số, khách vẫn trả tiền, không ai kêu, cho tới cuối tháng kiểm kho thấy hụt. Muốn phát hiện thì phải biết cân thường lệch ở đâu và kiểm đúng chỗ đó.</p>

<h3>Ngày tháng: nguồn lỗi số một</h3>
<ul>
  <li>Trong JavaScript, <strong>tháng đánh số từ 0</strong>: <code>new Date(1995, 11, 17)</code> là ngày 17 tháng <strong>12</strong> [[mdn-date]].</li>
  <li>Khi chuỗi không ghi múi giờ, <strong>dạng chỉ có ngày được hiểu là UTC</strong>, còn <strong>dạng có ngày và giờ được hiểu là giờ địa phương</strong> [[mdn-date]].</li>
  <li><code>Date</code> lưu thời điểm dưới dạng số mili giây kể từ mốc, không lưu múi giờ; múi giờ lấy từ thiết bị của người dùng. Có hai nhóm hàm: nhóm theo giờ địa phương (<code>getDate()</code>) và nhóm theo UTC (<code>getUTCDate()</code>) [[mdn-date]].</li>
  <li>Python: đối tượng <strong>naive</strong> không đủ thông tin để định vị chính xác; nó là UTC hay giờ địa phương hoàn toàn do chương trình quy ước. Đối tượng <strong>aware</strong> là một thời điểm cụ thể không mơ hồ [[py-datetime]]. So sánh thứ tự giữa naive và aware báo <code>TypeError</code> [[py-datetime]].</li>
</ul>
<div class="practice">
<h4>Bẫy cụ thể cho múi giờ Việt Nam (UTC+7)</h4>
<pre><code>const d = new Date(2026, 10, 30);  // 00:00 ngày 30/11 giờ VN (tháng 10 = tháng 11)
d.toISOString();                    // "2026-11-29T17:00:00.000Z"  ← đổi sang UTC
d.toISOString().slice(0, 10);       // "2026-11-29"  ← SAI NGÀY nếu dùng làm ngày chứng từ</code></pre>
<p>Đơn tạo lúc 0h–7h sáng giờ VN, nếu lấy ngày bằng cách cắt chuỗi UTC, sẽ rơi vào ngày hôm trước, và báo cáo ngày, tháng bị lệch. Quy ước an toàn: lưu thời điểm đầy đủ (timestamp), tính \"ngày chứng từ\" theo giờ Việt Nam ở một hàm duy nhất, dùng lại mọi nơi.</p>
</div>

<h3>Tiền và số thực</h3>
<p>Số thập phân phần lớn không biểu diễn chính xác được trong máy, nên cộng nhiều lần có thể lệch; làm tròn trước khi cộng cũng không cứu được. Cần chính xác cho kế toán thì Python có module <code>decimal</code> [[py-float]]. Thấy code tính tiền có phép chia, phần trăm, <code>parseFloat</code>, <code>toFixed</code> ở nhiều bước: đọc kỹ thứ tự làm tròn.</p>

<h3>Bất đồng bộ</h3>
<p>Quên <code>await</code> nghĩa là dùng một Promise như thể đó là dữ liệu; và <code>fetch</code> vẫn \"thành công\" khi server trả lỗi 404/500 nếu không kiểm <code>response.ok</code> [[mdn-promises]]. Trong app đơn hàng, hậu quả là thông báo \"Đã lưu\" khi chưa lưu, hoặc màn hình vẽ lại trước khi dữ liệu mới về.</p>

<div class="practice">
<h4>Bảng mẫu lỗi để soi khi đọc code</h4>
<div class="table-wrap"><table>
<thead><tr><th>Mẫu</th><th>Dấu hiệu trong code</th><th>Hậu quả</th><th>Bài</th></tr></thead>
<tbody>
<tr><td>Tháng từ 0</td><td><code>new Date(y, m, d)</code>, <code>getMonth()</code></td><td>Lệch một tháng</td><td>C3.1</td></tr>
<tr><td>Múi giờ</td><td><code>toISOString().slice(0,10)</code>, chuỗi ngày không múi giờ, datetime naive</td><td>Đơn rơi sang ngày khác</td><td>C3.1</td></tr>
<tr><td>Khoảng ngày</td><td><code>&lt;= '...-30'</code> với cột có giờ</td><td>Bỏ sót đơn ngày cuối</td><td>C2.5</td></tr>
<tr><td>Số thực tiền</td><td>Chia, %, làm tròn nhiều bước</td><td>Lệch đồng</td><td>C1.2</td></tr>
<tr><td>Nối chữ</td><td>Cộng giá trị từ ô nhập bằng <code>+</code></td><td>\"150000200000\"</td><td>C1.2</td></tr>
<tr><td>0 là sai</td><td><code>if (!qty)</code>, <code>qty || 1</code></td><td>Chặn hoặc đổi giá trị 0 hợp lệ</td><td>C1.3</td></tr>
<tr><td>Lệch một</td><td><code>&lt; length - 1</code>, <code>&lt;=</code> ở mốc cuối</td><td>Bỏ sót/thừa một dòng</td><td>C1.3</td></tr>
<tr><td>Quên await</td><td>Ghi database không có await</td><td>Báo thành công sai</td><td>C2.3</td></tr>
<tr><td>Bấm hai lần</td><td>Nút lưu không khóa, không có khóa chống trùng</td><td>Chứng từ trùng</td><td>B7.4</td></tr>
<tr><td>Đọc rồi ghi không có transaction</td><td>Đọc tồn/số đếm, cộng trừ, ghi lại</td><td>Mất cập nhật khi hai người cùng làm</td><td>B3.3</td></tr>
<tr><td>Sửa chung object</td><td>Gán object cho biến khác rồi sửa</td><td>Sửa nhầm dữ liệu gốc</td><td>C1.2</td></tr>
<tr><td>JOIN nhân dòng</td><td>Nối hai bảng một-nhiều rồi SUM</td><td>Tổng gấp đôi</td><td>C2.5</td></tr>
<tr><td>Quên trạng thái</td><td>Báo cáo không lọc <code>status</code></td><td>Tính cả chứng từ đã hủy</td><td>B4.5</td></tr>
<tr><td>NULL</td><td><code>= NULL</code>, <code>&lt;&gt;</code> trên cột có NULL</td><td>Mất dòng</td><td>C2.5</td></tr>
</tbody></table></div>
<h4>Cách thử nhanh: bộ giá trị biên</h4>
<p>Với mỗi hàm nghiệp vụ, thử tay hoặc nhờ AI viết test với: 0; số âm; ô trống; một phần tử; rất nhiều phần tử; ngày đầu tháng và cuối tháng; giờ 0h–7h sáng; khách trùng tên; chứng từ đã hủy; bấm hai lần liên tiếp.</p>
</div>
`,
      example: `
<p><strong>Bài tập đọc: hàm lấy doanh thu \"hôm nay\" có mấy lỗi?</strong></p>
<pre><code>function todayRevenue(orders) {
  const today = new Date().toISOString().slice(0, 10);   // "YYYY-MM-DD"
  let sum = 0;
  for (const o of orders) {
    if (o.createdAt.toISOString().slice(0, 10) == today) {
      sum += parseFloat(o.total);
    }
  }
  return sum;
}</code></pre>
<p><em>Đáp án:</em></p>
<ol>
  <li><strong>Múi giờ</strong>: cả \"hôm nay\" và ngày của đơn đều cắt từ chuỗi UTC. Từ 0h tới 7h sáng giờ VN, \"hôm nay\" lại là hôm qua, đơn bán buổi sáng sớm bị tính sai ngày.</li>
  <li><strong>Không lọc đơn đã hủy</strong>.</li>
  <li><code>parseFloat</code> trên tiền: nếu total lưu dạng chữ có dấu chấm phân cách (\"1.200.000\") thì ra 1.2. Tiền nên lưu là số nguyên.</li>
  <li><code>==</code> thay vì <code>===</code> (ở đây không gây sai vì cùng là chữ, nhưng nên sửa theo thói quen).</li>
</ol>
`,
      mistakes: [
        "Cắt ngày từ toISOString() để làm ngày chứng từ.",
        "Quên tháng trong JavaScript đánh số từ 0.",
        "Trộn datetime có và không có múi giờ trong Python.",
        "Làm tròn tiền ở nhiều bước.",
        "Chỉ thử với dữ liệu \"đẹp\", không thử giá trị biên."
      ],
      quiz: [
        { q: "new Date(2026, 11, 1) là ngày nào?", options: ["1/11/2026", "1/12/2026", "11/1/2026", "Lỗi"], answer: 1, explain: "Tháng đánh số từ 0: 11 là tháng 12." },
        { q: "Ở Việt Nam (UTC+7), 03:00 sáng ngày 30/11 khi đổi sang UTC là?", options: ["03:00 ngày 30/11", "20:00 ngày 29/11", "10:00 ngày 30/11", "00:00 ngày 30/11"], answer: 1, explain: "Trừ 7 giờ: rơi về ngày hôm trước." },
        { q: "Datetime \"naive\" trong Python là gì?", options: ["Thời gian sai", "Thời gian không mang thông tin múi giờ; ý nghĩa do chương trình quy ước", "Thời gian UTC", "Ngày không có giờ"], answer: 1, explain: "Theo tài liệu datetime." }
      ]
    },

    /* ---------------------------------------------------------------- C3.2 */
    {
      id: "c3-2",
      keypoints: [
        "XSS: dữ liệu không tin cậy được đưa vào trang theo cách trình duyệt chạy nó như code. Soi innerHTML, dangerouslySetInnerHTML; dùng textContent; HTML do người dùng soạn thì phải làm sạch (sanitize).",
        "SQL injection: dữ liệu người dùng thành một phần cú pháp SQL, thường do nối chuỗi. Dùng truy vấn tham số (placeholder); không tự escape.",
        "Kiểm quyền phải ở server/rules, không bao giờ chỉ ở trình duyệt; từ chối mặc định; kiểm trên mọi request.",
        "IDOR: đổi ID trên đường dẫn hoặc tham số là xem được dữ liệu người khác. Kiểm quyền với từng đối tượng cụ thể; giấu ID không đủ.",
        "Secret (khóa API, mật khẩu) không nằm trong code; lỡ lộ thì thu hồi ngay và tạo khóa mới, xóa khỏi code và log."
      ],
      title: "Lỗ hổng bảo mật nhìn thấy được trong code",
      minutes: 30,
      level: "Essential",
      prereq: ["c2-3", "c2-6", "b7-2"],
      sources: ["owasp-xss", "owasp-sqli", "owasp-authz", "owasp-secrets"],
      problem: "B7 dạy bảo mật ở mức hệ thống. Bài này dạy nhận ra lỗ hổng bằng mắt khi đọc từng dòng code do AI viết. Năm mẫu dưới đây chiếm phần lớn lỗ hổng trong các app nhỏ như app đơn hàng, và mỗi mẫu có dấu hiệu nhận biết rõ ràng.",
      concepts: [
        { term: "Untrusted data", vi: "Dữ liệu không tin cậy", def: "Bất kỳ dữ liệu nào người dùng hoặc hệ thống ngoài kiểm soát được: ô nhập, URL, file, dữ liệu đã lưu từ người dùng." },
        { term: "Sink", vi: "Điểm tiêu thụ nguy hiểm", def: "Chỗ dữ liệu được chèn vào và có thể bị hiểu thành code: innerHTML, câu SQL, lệnh shell." },
        { term: "Sanitization / Encoding", vi: "Làm sạch / Mã hóa đầu ra", def: "Loại bỏ phần nguy hiểm / chuyển ký tự đặc biệt thành dạng chỉ hiển thị." },
        { term: "Parameterized query", vi: "Truy vấn tham số", def: "Câu SQL có chỗ trống (?, $1) và giá trị được truyền riêng, không ghép vào chuỗi." },
        { term: "IDOR", vi: "Tham chiếu trực tiếp không an toàn", def: "Đổi mã định danh là truy cập được đối tượng không thuộc quyền mình." },
        { term: "Deny by default", vi: "Từ chối mặc định", def: "Mọi truy cập bị cấm trừ khi có quy tắc cho phép rõ ràng." }
      ],
      body: `
<p>Lỗ hổng trong code giống <strong>cửa kho không khóa</strong>: kho vẫn hoạt động bình thường mỗi ngày, không ai thấy vấn đề, cho tới khi có người thử đẩy cửa. Việc của người đọc code là đi một vòng thử đẩy từng cửa.</p>

<h3>1. Chèn mã vào trang (XSS)</h3>
<p>XSS xảy ra khi ứng dụng đưa dữ liệu không tin cậy vào trang theo cách trình duyệt coi nó là code; hậu quả có thể là mạo danh tài khoản và đánh cắp dữ liệu. OWASP khuyên bỏ các điểm nguy hiểm như <code>innerHTML</code>, dùng <code>textContent</code> hoặc <code>value</code>. Framework hiện đại tự mã hóa đầu ra nhưng có \"lối thoát\" như <code>dangerouslySetInnerHTML</code> của React. Khi người dùng thật sự cần soạn HTML thì phải làm sạch bằng thư viện như DOMPurify và cập nhật thư viện thường xuyên [[owasp-xss]].</p>
<p><strong>Dấu hiệu</strong>: <code>innerHTML</code>, <code>outerHTML</code>, <code>insertAdjacentHTML</code>, <code>document.write</code>, <code>dangerouslySetInnerHTML</code> có dính tới tên khách, ghi chú, mô tả, hoặc bất cứ gì đọc từ database.</p>

<h3>2. Chèn SQL (SQL injection)</h3>
<p>Xảy ra khi dữ liệu không tin cậy trở thành một phần <strong>cú pháp</strong> của câu SQL, thường do nối chuỗi. Phòng thủ chính: định nghĩa cấu trúc SQL riêng rồi <strong>gắn giá trị qua API của database</strong> (truy vấn tham số). Tên bảng, tên cột, chiều sắp xếp không tham số hóa được, thì ánh xạ lựa chọn của người dùng vào danh sách giá trị cố định. Tự escape bằng tay dễ sai và <strong>bị khuyên tránh</strong>. OWASP lưu ý: truy vấn tham số chặn chèn SQL nhưng không quyết định người gọi có quyền xem tài khoản đó hay không [[owasp-sqli]].</p>
<pre><code>// NGUY HIỂM: ghép chuỗi
const sql = "SELECT * FROM customers WHERE phone = '" + input + "'";

// AN TOÀN: tham số (cú pháp $1 của thư viện node-postgres; mỗi thư viện có ký hiệu riêng)
const result = await db.query("SELECT * FROM customers WHERE phone = $1", [input]);</code></pre>
<p>Firestore không dùng SQL nên không có SQL injection theo nghĩa này, nhưng cùng nguyên tắc vẫn áp cho Apps Script ghi công thức vào Sheets, hoặc code dựng câu lệnh từ chuỗi.</p>

<h3>3. Kiểm quyền ở sai chỗ</h3>
<p>OWASP: cấp <strong>quyền tối thiểu</strong>; <strong>từ chối mặc định</strong>; <strong>kiểm quyền trên mọi request</strong>; và <strong>không bao giờ dựa vào kiểm quyền phía trình duyệt</strong>; kiểm ở trình duyệt chỉ để trải nghiệm tốt hơn, quyết định thật phải ở server hoặc hàm serverless [[owasp-authz]].</p>
<pre><code>// Chỉ ẩn nút ở giao diện: KHÔNG phải bảo mật
if (user.role !== "manager") cancelBtn.style.display = "none";
// Người dùng mở DevTools gọi thẳng updateDoc(...) vẫn hủy được đơn
// nếu Security Rules không chặn (C2.6).</code></pre>

<h3>4. Đổi ID là xem được của người khác (IDOR)</h3>
<p>ID lộ ra trong tham số (ví dụ <code>acct_id</code>) cho phép người dùng đổi giá trị để truy cập đối tượng của người khác. Cách chặn: kiểm quyền với <strong>chính đối tượng đó</strong> ở mỗi request; làm ID khó đoán thôi là không đủ [[owasp-authz]]. Trong Firestore: rules phải kiểm document đó thuộc về ai hoặc người đọc có vai trò gì, không chỉ \"đã đăng nhập\".</p>

<h3>5. Lộ khóa bí mật</h3>
<p>OWASP ghi nhận nhiều tổ chức để secret dạng chữ thường ngay trong mã nguồn. Khuyến nghị: bật phát hiện secret trước khi commit (ví dụ bằng pre-commit hook); khóa đã lộ phải <strong>thu hồi ngay</strong> và thay khóa mới nhanh chóng; xóa khỏi code và log; xoay vòng định kỳ để khóa bị đánh cắp chỉ dùng được ít thời gian [[owasp-secrets]]. Khóa Firebase web config không phải secret, còn khóa AI API thì là secret (B4.3).</p>

<div class="practice">
<h4>Vòng \"đẩy cửa\" khi đọc code</h4>
<div class="table-wrap"><table>
<thead><tr><th>Tìm chữ này</th><th>Hỏi</th></tr></thead>
<tbody>
<tr><td><code>innerHTML</code>, <code>dangerouslySetInnerHTML</code>, <code>document.write</code></td><td>Chuỗi có đến từ người dùng hoặc database không?</td></tr>
<tr><td><code>\"SELECT</code>, <code>\"UPDATE</code>, <code>+ \"'\"</code></td><td>Có ghép giá trị vào câu SQL không?</td></tr>
<tr><td><code>role</code>, <code>isAdmin</code>, <code>display = \"none\"</code>, <code>disabled</code></td><td>Kiểm quyền chỉ ở giao diện, hay rules/server cũng chặn?</td></tr>
<tr><td><code>doc(db, \"orders\", id)</code> với id từ URL</td><td>Rules có kiểm người này được xem đơn này không?</td></tr>
<tr><td><code>apiKey</code>, <code>secret</code>, <code>token</code>, <code>password</code>, <code>sk-</code></td><td>Có phải secret thật nằm trong code hoặc log không?</td></tr>
<tr><td><code>console.log(</code> kèm dữ liệu khách</td><td>Log có in SĐT, số tài khoản, token không?</td></tr>
<tr><td><code>eval(</code>, <code>new Function(</code></td><td>Có chạy chuỗi như code không? Gần như luôn là dấu hiệu xấu.</td></tr>
</tbody></table></div>
<p>Tìm nhanh trong cả dự án: <code>grep -rn \"innerHTML\" .</code> hoặc ô tìm kiếm của trình soạn code. Mỗi chỗ tìm thấy ghi vào sổ, kèm kết luận an toàn hay phải sửa.</p>
</div>
`,
      example: `
<p><strong>Bài tập đọc: tìm 4 lỗ hổng trong đoạn này (code giả lập).</strong></p>
<pre><code>const GEMINI_KEY = "AIza...thật...";              // (a)

async function showOrder() {
  const id = new URLSearchParams(location.search).get("id");
  const snap = await getDoc(doc(db, "orders", id));  // (b)
  const o = snap.data();
  document.querySelector("#detail").innerHTML =
    "&lt;h2&gt;" + o.customerName + "&lt;/h2&gt;&lt;p&gt;" + o.note + "&lt;/p&gt;"; // (c)
  if (currentUser.role === "manager") {
    document.querySelector("#cancel").hidden = false;   // (d)
  }
}</code></pre>
<p><em>Đáp án:</em> (a) Khóa AI API là secret nằm trong code chạy ở trình duyệt: ai cũng xem được. Thu hồi, chuyển gọi AI về server/hàm serverless. (b) Lấy đơn theo id trên URL: nếu rules chỉ kiểm \"đã đăng nhập\" thì đổi id là xem được đơn bất kỳ (IDOR). (c) innerHTML với tên khách và ghi chú: XSS. (d) Chỉ ẩn nút hủy ở giao diện; rules phải chặn hủy với người không phải quản lý.</p>
`,
      mistakes: [
        "Coi ẩn nút là phân quyền.",
        "Ghép chuỗi để tạo câu SQL.",
        "Dùng innerHTML vì \"tiện chèn thẻ\".",
        "Rules chỉ kiểm đăng nhập, không kiểm quyền với từng document.",
        "Để khóa AI API trong code trình duyệt hoặc file đã commit.",
        "Lộ khóa rồi chỉ xóa khỏi code mà không thu hồi khóa."
      ],
      quiz: [
        { q: "Theo OWASP, cách phòng SQL injection chính là gì?", options: ["Tự escape dấu nháy", "Truy vấn tham số: cấu trúc SQL tách riêng, giá trị gắn qua API", "Giấu tên bảng", "Kiểm ở trình duyệt"], answer: 1, explain: "Tự escape bị khuyên tránh vì dễ sai." },
        { q: "Ẩn nút \"Hủy đơn\" với nhân viên có đủ bảo mật không?", options: ["Đủ", "Không; kiểm quyền thật phải ở server hoặc Security Rules", "Đủ nếu dùng CSS", "Chỉ cần với điện thoại"], answer: 1, explain: "Never rely on client-side access control checks." },
        { q: "Lỡ commit khóa API, việc đầu tiên?", options: ["Xóa dòng đó, commit lại", "Thu hồi khóa ngay và tạo khóa mới", "Đổi tên biến", "Đặt repo private"], answer: 1, explain: "Khóa đã lộ phải revoke ngay; xóa khỏi code chỉ là bước sau." },
        { q: "IDOR là gì?", options: ["Lỗi giao diện", "Đổi ID là truy cập được đối tượng không thuộc quyền mình", "Lỗi cú pháp", "Một loại cache"], answer: 1, explain: "Chặn bằng kiểm quyền với từng đối tượng." }
      ]
    },

    /* ---------------------------------------------------------------- C3.3 */
    {
      id: "c3-3",
      keypoints: [
        "Diff: dòng bắt đầu bằng - là bị xóa, + là được thêm, dấu cách là ngữ cảnh không đổi. --- a/ là bản cũ, +++ b/ là bản mới; @@ đánh dấu vị trí đoạn thay đổi.",
        "git diff --stat xem tổng quan file nào đổi bao nhiêu dòng; git diff --staged xem đúng những gì sắp commit.",
        "Đọc diff theo thứ tự: phạm vi (có đúng thứ đã yêu cầu?) → vùng nhạy cảm (rules, tiền, kho, counters, xóa/hủy) → từng dòng → ngữ cảnh ngoài diff.",
        "Mỗi dòng phải hiểu được; không hiểu thì hỏi lại trước khi chấp nhận. Cảnh giác với thay đổi \"tiện tay\" ngoài yêu cầu và code thừa cho nhu cầu tương lai.",
        "Commit nhỏ, gom 3–5 lỗi cùng loại mỗi lần, thử ở emulator/dữ liệu thử trước khi merge."
      ],
      title: "Checklist đọc diff do AI tạo",
      minutes: 30,
      level: "Essential",
      prereq: ["b4-1", "c3-1", "c3-2"],
      sources: ["git-diff", "google-review"],
      templates: [
        { title: "Checklist đọc diff trước khi merge", text: `Yêu cầu đã giao cho AI (1 câu):
Nhánh / commit:

1. PHẠM VI  (git diff --stat)
[ ] Chỉ những file liên quan tới yêu cầu bị đổi
[ ] Không có file lạ: .env, khóa, file build, file dữ liệu
[ ] Số dòng thay đổi hợp lý với độ lớn yêu cầu

2. VÙNG NHẠY CẢM  (đọc trước, đọc kỹ nhất)
[ ] firestore.rules / phân quyền
[ ] Tính tiền, công nợ, tồn kho, counters, cấp số chứng từ
[ ] Hủy, sửa, xóa chứng từ (không có delete thật)
[ ] Gọi API ngoài, khóa, secret
Với mỗi mục có đổi: tự viết 2–3 câu "đoạn này làm gì, rủi ro gì"

3. TỪNG DÒNG
[ ] Hiểu mọi dòng + ; dòng nào không hiểu đã hỏi lại
[ ] Dòng - có xóa mất kiểm tra, xử lý lỗi, await, điều kiện nào không
[ ] Không có innerHTML với dữ liệu người dùng, không ghép chuỗi SQL
[ ] Giá trị biên: 0, rỗng, ngày cuối tháng, giờ 0–7h, bấm hai lần
[ ] Không có thay đổi "tiện tay" ngoài yêu cầu, không code thừa cho tương lai

4. NGỮ CẢNH
[ ] Hàm bị sửa còn được gọi ở đâu khác; chỗ đó có bị ảnh hưởng
[ ] Tài liệu, ghi chú, sổ tiến độ cần cập nhật

5. THỬ
[ ] Chạy trên emulator / dữ liệu thử, không phải dữ liệu thật
[ ] Thử đúng kịch bản lỗi ban đầu + 2 giá trị biên
[ ] Có cách quay lui (commit trước đó, backup)

Kết luận: Merge / Sửa lại / Hỏi thêm
Nhật ký: triệu chứng – nguyên nhân gốc – cách sửa – cách phòng tránh` }
      ],
      problem: "Claude Code vừa đổi 4 file, 180 dòng. Nút \"Accept\" ở ngay đó. Theo nguyên tắc dự án, bạn phải đọc diff trước khi merge và tự giải thích được phần nhạy cảm. Bài này biến việc đó thành một quy trình 15–20 phút thay vì đọc mò.",
      concepts: [
        { term: "Diff", vi: "Bản khác biệt", def: "Danh sách dòng bị thêm, xóa giữa hai phiên bản code." },
        { term: "Hunk", vi: "Đoạn thay đổi", def: "Một cụm dòng thay đổi liền nhau trong diff, bắt đầu bằng @@." },
        { term: "Staged", vi: "Đã đưa vào hàng chờ commit", def: "Thay đổi đã git add, sẽ vào commit tiếp theo." },
        { term: "Code review", vi: "Đọc duyệt code", def: "Đọc thay đổi của người khác trước khi chấp nhận." },
        { term: "Scope creep", vi: "Lan phạm vi", def: "Thay đổi vượt ra ngoài yêu cầu ban đầu." },
        { term: "Over-engineering", vi: "Làm phức tạp quá mức", def: "Thêm cấu trúc, tính năng cho nhu cầu tương lai chưa có." }
      ],
      body: `
<p>Đọc diff giống <strong>kiểm hàng nhập kho theo phiếu</strong>: không mở từng thùng ngẫu nhiên, mà đối chiếu phiếu (yêu cầu) với hàng thực nhận (diff): có thừa hàng lạ không, hàng giá trị cao (vùng nhạy cảm) kiểm kỹ từng món, rồi mới ký nhận (merge).</p>

<h3>Đọc ký hiệu diff</h3>
<pre><code>diff --git a/src/orders.js b/src/orders.js
index 3b18e51..a9c4f2e 100644
--- a/src/orders.js
+++ b/src/orders.js
@@ -140,7 +140,9 @@ function calcTotal(lines) {
   let total = 0;
-  for (let i = 0; i &lt; lines.length - 1; i++) {
+  for (let i = 0; i &lt; lines.length; i++) {
+    if (lines[i].status === "void") continue;
     total += lines[i].qty * lines[i].price;
   }</code></pre>
<ul>
  <li>Mỗi file bắt đầu bằng dòng <code>diff --git a/... b/...</code>; dòng <code>index</code> ghi mã phiên bản trước và sau; <code>---</code> và <code>+++</code> là phần đầu chuẩn của diff, dùng <code>/dev/null</code> khi file được tạo mới hoặc bị xóa [[git-diff]].</li>
  <li>Các dòng nội dung bắt đầu bằng <code>+</code> (thêm), <code>-</code> (xóa) hoặc dấu cách (ngữ cảnh không đổi). Phần đầu của mỗi đoạn có thể ghi tên hàm chứa đoạn đó [[git-diff]].</li>
  <li><code>git diff --stat</code> cho bảng tổng quan số dòng thay đổi theo file; <code>git diff --staged</code> (tương đương <code>--cached</code>) cho thấy những gì sẽ vào commit tiếp theo [[git-diff]].</li>
</ul>
<div class="practice"><p>Đọc dòng <code>@@ -140,7 +140,9 @@</code>: đoạn này ở bản cũ bắt đầu từ dòng 140, dài 7 dòng; ở bản mới bắt đầu từ dòng 140, dài 9 dòng (thêm 2 dòng). Đây là quy ước chung của định dạng unified diff.</p></div>

<h3>Người duyệt code nhìn gì</h3>
<p>Theo hướng dẫn duyệt code của Google [[google-review]]:</p>
<ul>
  <li><strong>Thiết kế</strong> là điều quan trọng nhất: các phần có hợp nhau, thay đổi có thuộc về chỗ này không.</li>
  <li><strong>Chức năng</strong>: làm đúng ý định; chú ý trường hợp biên và lỗi chạy đồng thời (khó thấy bằng mắt).</li>
  <li><strong>Độ phức tạp</strong>: \"quá phức tạp\" là người đọc không hiểu nhanh được; đặc biệt cảnh giác với <strong>làm phức tạp quá mức</strong>, giải quyết vấn đề <em>hiện tại</em>, không phải nhu cầu tưởng tượng.</li>
  <li><strong>Test</strong>: test phải hỏng khi code hỏng; \"test không tự test chính nó\".</li>
  <li><strong>Đặt tên, chú thích</strong>: chú thích nên giải thích <em>vì sao</em>, không phải <em>làm gì</em>.</li>
  <li><strong>Từng dòng</strong>: hiểu tất cả code được giao duyệt; không hiểu thì hỏi lại trước khi đi tiếp; phần nào không đủ chuyên môn (như bảo mật) thì cần người có chuyên môn xem.</li>
  <li><strong>Ngữ cảnh</strong>: nhìn ra ngoài diff, cả file và cả hệ thống; hệ thống thường phức tạp dần qua nhiều thay đổi nhỏ.</li>
</ul>

<div class="practice">
<h4>Quy trình 4 lượt cho diff do AI tạo</h4>
<ol>
  <li><strong>Lượt phạm vi (2 phút)</strong>: <code>git diff --stat</code>. So với yêu cầu: file nào không nên đổi mà đổi? Có file <code>.env</code>, khóa, dữ liệu không?</li>
  <li><strong>Lượt nhạy cảm (5–10 phút)</strong>: mở trước các file rules, tính tiền, kho, counters, hủy/sửa chứng từ. Với mỗi thay đổi ở đây, tự viết 2–3 câu: làm gì, rủi ro gì (đúng yêu cầu \"tự giải thích lại\" của dự án).</li>
  <li><strong>Lượt từng dòng</strong>: đọc dòng <code>-</code> kỹ như dòng <code>+</code>; AI hay \"dọn dẹp\" mất một câu kiểm tra, một <code>await</code>, một <code>try/catch</code>. Soi bảng mẫu lỗi (C3.1) và vòng \"đẩy cửa\" (C3.2).</li>
  <li><strong>Lượt thử</strong>: chạy trên emulator hoặc dữ liệu thử, đúng kịch bản lỗi ban đầu và 2 giá trị biên.</li>
</ol>
<h4>Dấu hiệu nên yêu cầu AI làm lại</h4>
<ul>
  <li>Đổi nhiều file ngoài phạm vi, đổi tên, định dạng lại hàng loạt kèm thay đổi logic (khó đọc diff). Tách làm hai lần.</li>
  <li>Thêm thư viện mới cho việc nhỏ.</li>
  <li>Sửa lỗi bằng cách bọc <code>try/catch</code> rỗng, thêm <code>!important</code>, hoặc nới rules.</li>
  <li>Bạn hỏi \"đoạn này làm gì\" mà câu trả lời vẫn không giúp bạn tự viết lại được bằng lời.</li>
</ul>
<h4>Cách giao việc giúp diff dễ đọc</h4>
<p>Gom 3–5 lỗi cùng loại thành một yêu cầu; yêu cầu AI không đổi định dạng code ngoài phạm vi; mỗi yêu cầu một commit nhỏ có thông điệp rõ.</p>
</div>
`,
      example: `
<p><strong>Bài tập đọc: AI được yêu cầu \"sửa lỗi tổng tiền bỏ sót dòng cuối\". Diff có vấn đề gì?</strong></p>
<pre><code>--- a/src/orders.js
+++ b/src/orders.js
@@ -140,9 +140,8 @@ function calcTotal(lines) {
   let total = 0;
-  for (let i = 0; i &lt; lines.length - 1; i++) {
-    if (lines[i].status === "void") continue;
+  for (let i = 0; i &lt; lines.length; i++) {
     total += lines[i].qty * lines[i].price;
   }
--- a/firestore.rules
+++ b/firestore.rules
@@ -12,7 +12,7 @@
     match /orders/{orderId} {
-      allow update: if hasRole('manager');
+      allow update: if request.auth != null;</code></pre>
<p><em>Đáp án:</em> (1) Sửa đúng lỗi lệch một, nhưng <strong>xóa mất dòng bỏ qua dòng hàng đã hủy</strong>: tổng tiền giờ tính cả dòng void. Dòng <code>-</code> quan trọng không kém dòng <code>+</code>. (2) Đổi <code>firestore.rules</code> <strong>ngoài phạm vi yêu cầu</strong> và nới quyền: mọi người đã đăng nhập đều sửa được đơn. Có thể AI nới rules để \"hết lỗi permission-denied\" khi thử. Từ chối diff, yêu cầu làm lại chỉ với phần vòng lặp.</p>
`,
      mistakes: [
        "Bấm chấp nhận khi chưa xem --stat.",
        "Chỉ đọc dòng +, bỏ qua dòng - bị xóa.",
        "Chấp nhận thay đổi rules \"để hết lỗi\".",
        "Để AI vừa định dạng lại vừa sửa logic trong một lần.",
        "Merge rồi mới thử, và thử trên dữ liệu thật."
      ],
      quiz: [
        { q: "Trong diff, dòng bắt đầu bằng dấu - nghĩa là gì?", options: ["Dòng được thêm", "Dòng bị xóa", "Dòng ngữ cảnh", "Dòng lỗi"], answer: 1, explain: "+ thêm, - xóa, dấu cách là ngữ cảnh." },
        { q: "Lệnh nào xem tổng quan file nào thay đổi bao nhiêu dòng?", options: ["git log", "git diff --stat", "git status --short", "git push"], answer: 1, explain: "--stat tạo diffstat." },
        { q: "Theo Google, điều quan trọng nhất khi duyệt code là gì?", options: ["Định dạng", "Thiết kế tổng thể của thay đổi", "Số dòng", "Tên biến"], answer: 1, explain: "The most important thing to cover in a review is the overall design." },
        { q: "AI sửa một lỗi vòng lặp nhưng diff có đổi cả firestore.rules. Nên làm gì?", options: ["Chấp nhận vì đã hết lỗi", "Từ chối phần ngoài phạm vi, yêu cầu làm lại đúng yêu cầu", "Merge rồi sửa sau", "Bỏ qua"], answer: 1, explain: "Thay đổi rules ngoài phạm vi là vùng nhạy cảm nhất." }
      ]
    }
  ]
});
