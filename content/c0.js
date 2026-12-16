/* Module C0 — Bản đồ công cụ
   Nguồn kiểm tra ngày 18/11/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn.
   Các cấp L1–L3 là khung do sblib đề xuất để tự đánh giá, không phải chuẩn của nhà cung cấp nào. */
LMS.addModule({
  id: "c0",
  code: "C0",
  title: "Bản đồ công cụ",
  intro: "Mảng A và B dạy cách nghĩ; mảng C trả lời \"dùng công cụ gì, học tới đâu là đủ nhận việc\". Mỗi bài là một công cụ: nó làm được gì, khi nào nên và không nên dùng, ba cấp L1–L3 để tự đánh giá, và tài liệu chính thức để học. Cấp L1–L3 là khung của sblib, không phải chứng chỉ: L1 = đọc hiểu và sửa được, L2 = tự làm một việc trọn vẹn, L3 = làm cho khách với đủ an toàn, kiểm thử, bàn giao.",
  checked: "18/11/2026",

  sources: {
    "pg-tutorial": { title: "PostgreSQL Documentation, Part I: Tutorial", publisher: "PostgreSQL Global Development Group", url: "https://www.postgresql.org/docs/current/tutorial.html" },
    "mdn-learn": { title: "Learn web development", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development" },
    "mdn-jsguide": { title: "JavaScript Guide", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide" },
    "py-tutorial": { title: "The Python Tutorial", publisher: "Python Software Foundation", url: "https://docs.python.org/3/tutorial/index.html" },
    "pandas-start": { title: "pandas: Getting started", publisher: "pandas (PyData)", url: "https://pandas.pydata.org/docs/getting_started/index.html" },
    "gas-overview": { title: "Apps Script overview", publisher: "Google for Developers", url: "https://developers.google.com/apps-script/overview" },
    "gas-quotas": { title: "Quotas for Google Services (Apps Script)", publisher: "Google for Developers", url: "https://developers.google.com/apps-script/guides/services/quotas" },
    "gas-triggers": { title: "Installable triggers", publisher: "Google for Developers", url: "https://developers.google.com/apps-script/guides/triggers/installable" },
    "fs-rules": { title: "Get started with Cloud Firestore Security Rules", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/firestore/security/get-started" },
    "fb-emu": { title: "Introduction to Firebase Local Emulator Suite", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/emulator-suite" },
    "n8n-choose": { title: "Choose your n8n", publisher: "n8n Docs", url: "https://docs.n8n.io/choose-n8n/" },
    "n8n-hosting": { title: "Self-hosting n8n", publisher: "n8n Docs", url: "https://docs.n8n.io/hosting/" },
    "n8n-code": { title: "Code node", publisher: "n8n Docs", url: "https://docs.n8n.io/code/code-node/" },
    "claude-tools": { title: "Tool use with Claude (overview)", publisher: "Anthropic, Claude Developer Platform", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview" },
    "claude-so": { title: "Structured outputs", publisher: "Anthropic, Claude Developer Platform", url: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs" },
    "ms-xlookup": { title: "XLOOKUP function", publisher: "Microsoft Support", url: "https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929" },
    "ms-filter": { title: "FILTER function", publisher: "Microsoft Support", url: "https://support.microsoft.com/en-us/office/filter-function-f4f7cb66-82eb-4767-8f7c-4877ad80c759" },
    "ms-sumifs": { title: "SUMIFS function", publisher: "Microsoft Support", url: "https://support.microsoft.com/en-us/office/sumifs-function-c9e748f5-7ea7-455d-9406-611cebce642b" },
    "gs-xlookup": { title: "XLOOKUP function (Google Sheets)", publisher: "Google Docs Editors Help", url: "https://support.google.com/docs/answer/12405947" },
    "gs-filter": { title: "FILTER function (Google Sheets)", publisher: "Google Docs Editors Help", url: "https://support.google.com/docs/answer/3093197" },
    "gs-query": { title: "QUERY function", publisher: "Google Docs Editors Help", url: "https://support.google.com/docs/answer/3093343" },
    "gs-arrayformula": { title: "ARRAYFORMULA function", publisher: "Google Docs Editors Help", url: "https://support.google.com/docs/answer/3093275" },
    "gs-importrange": { title: "IMPORTRANGE function", publisher: "Google Docs Editors Help", url: "https://support.google.com/docs/answer/3093340" }
  },

  lessons: [
    /* ---------------------------------------------------------------- C0.1 */
    {
      id: "c0-1",
      keypoints: [
        "SQL là ngôn ngữ chung của database quan hệ; học một lần dùng được ở PostgreSQL, MySQL, SQLite, BigQuery (cú pháp khác nhau chút ít).",
        "L1: SELECT, WHERE, ORDER BY, JOIN, GROUP BY + hàm tổng hợp. L2: thiết kế bảng có khóa, transaction, view, window function. L3: index + EXPLAIN, phân quyền, backup, migration.",
        "Tài liệu học chính thức: phần Tutorial của PostgreSQL (Getting Started → The SQL Language → Advanced Features).",
        "Với Firestore không có SQL, nhưng tư duy bảng, khóa, tổng hợp vẫn dùng để thiết kế dữ liệu và báo cáo.",
        "SQL là lợi thế sẵn có của dân kế toán, data: đầu tư lên L2 trước các công cụ khác."
      ],
      title: "SQL",
      minutes: 25,
      level: "Essential",
      prereq: ["b3-1", "b3-2"],
      sources: ["pg-tutorial"],
      problem: "Hầu hết dự án quản lý, báo cáo, dashboard đều có một database ở dưới. Khách hỏi \"doanh thu theo khách tháng này\", \"hàng nào tồn quá 60 ngày\": người trả lời được trong 5 phút là người viết được SQL.",
      concepts: [
        { term: "SQL", vi: "Ngôn ngữ truy vấn có cấu trúc", def: "Ngôn ngữ để tạo bảng, thêm, sửa, đọc dữ liệu trong database quan hệ." },
        { term: "JOIN", vi: "Nối bảng", def: "Ghép dòng của hai bảng theo cột chung." },
        { term: "Aggregate", vi: "Hàm tổng hợp", def: "SUM, COUNT, AVG… gom nhiều dòng thành một số." },
        { term: "Window function", vi: "Hàm cửa sổ", def: "Tính trên một nhóm dòng liên quan mà không gộp dòng, ví dụ lũy kế, xếp hạng." },
        { term: "Migration", vi: "Kịch bản đổi cấu trúc", def: "File ghi lại từng thay đổi cấu trúc database để áp dụng lặp lại được." }
      ],
      body: `
<p>SQL giống cách bạn hỏi một thủ kho rất ngoan: \"Đưa tôi danh sách hàng nhóm Trái cây, tồn trên 50, xếp theo ngày nhập\". Bạn nói <em>muốn gì</em>, database tự lo <em>tìm thế nào</em>.</p>

<h3>Học từ đâu</h3>
<p>Phần Tutorial trong tài liệu PostgreSQL dành cho người mới với database quan hệ và SQL, không đòi kinh nghiệm lập trình. Gồm ba chương: <strong>Getting Started</strong> (cài đặt, tạo database), <strong>The SQL Language</strong> (tạo bảng, thêm dòng, truy vấn, nối bảng, hàm tổng hợp, cập nhật, xóa), <strong>Advanced Features</strong> (view, khóa ngoại, transaction, window function). Tài liệu nói rõ nó không đi sâu toàn bộ; muốn sâu hơn xem Part II (The SQL Language), làm ứng dụng xem Part IV (Client Interfaces) [[pg-tutorial]].</p>

<div class="practice">
<h4>Ba cấp tự đánh giá</h4>
<div class="table-wrap"><table>
<thead><tr><th>Cấp</th><th>Làm được</th><th>Bài liên quan</th></tr></thead>
<tbody>
<tr><td>L1</td><td>Đọc và viết SELECT có WHERE, ORDER BY, JOIN hai bảng, GROUP BY với SUM/COUNT; giải thích được kết quả.</td><td>B3.1</td></tr>
<tr><td>L2</td><td>Thiết kế bảng có khóa chính, khóa ngoại, kiểu số tiền đúng; dùng transaction; viết view báo cáo; dùng window function cho lũy kế, xếp hạng.</td><td>B3.2, B3.3</td></tr>
<tr><td>L3</td><td>Đọc EXPLAIN, đặt index; phân quyền theo vai trò; backup và restore thử; đổi cấu trúc bằng migration có thể quay lui.</td><td>B4.4, B6.4, B7.1</td></tr>
</tbody></table></div>
<h4>Chọn database nào để tập</h4>
<ul>
  <li>Tự học trên máy: SQLite hoặc PostgreSQL cài trên máy. Đừng tập trên dữ liệu thật của công ty.</li>
  <li>Dự án cho khách: thường là PostgreSQL (tự chạy hoặc qua dịch vụ như Supabase), hoặc database có sẵn của phần mềm khách đang dùng.</li>
</ul>
</div>
`,
      example: `
<p><strong>Bài tập L2 gắn với việc thật (dùng dữ liệu đã ẩn danh):</strong></p>
<pre><code>-- Công nợ lũy kế theo khách, theo ngày
SELECT customer_code, tx_date, amount,
       SUM(amount) OVER (PARTITION BY customer_code ORDER BY tx_date, id) AS running_balance
FROM debt_tx
WHERE status = 'posted'
ORDER BY customer_code, tx_date, id;</code></pre>
<p>Đối chiếu số cuối với sổ công nợ hiện có. Khớp thì bạn đã hiểu window function; lệch thì dò lại thứ tự sắp xếp và trạng thái chứng từ.</p>
`,
      mistakes: [
        "Học SQL qua video mà không gõ truy vấn trên dữ liệu thật đã ẩn danh.",
        "Tập UPDATE, DELETE trên database công ty.",
        "Lưu số tiền bằng kiểu số thực (float) thay vì numeric.",
        "Dừng ở L1, trong khi nghề data, báo cáo cần L2."
      ],
      quiz: [
        { q: "Phần Tutorial của PostgreSQL dành cho ai?", options: ["Chuyên gia quản trị server", "Người mới với database quan hệ và SQL", "Lập trình viên C", "Chỉ người dùng Unix"], answer: 1, explain: "Không đòi kinh nghiệm Unix hay lập trình." },
        { q: "Hàm nào tính số dư lũy kế mà không gộp dòng?", options: ["GROUP BY", "Window function như SUM() OVER (…)", "DISTINCT", "LIMIT"], answer: 1, explain: "Window function tính trên nhóm dòng liên quan, giữ nguyên từng dòng." },
        { q: "Việc nào thuộc cấp L3 trong khung sblib?", options: ["Viết SELECT có WHERE", "Đọc EXPLAIN, đặt index, backup và restore thử", "JOIN hai bảng", "Đếm số dòng"], answer: 1, explain: "L3 là mức làm cho khách với đủ vận hành và an toàn." }
      ]
    },

    /* ---------------------------------------------------------------- C0.2 */
    {
      id: "c0-2",
      keypoints: [
        "HTML = khung nội dung, CSS = trình bày, JavaScript = hành vi. Web app nào cũng có ba lớp này.",
        "MDN \"Learn web development\" là khóa có cấu trúc: Core (HTML, CSS, JS, framework, accessibility, version control) rồi Extension (async JS, web API, form, server-side, hiệu năng, kiểm thử).",
        "JavaScript Guide của MDN để học ngôn ngữ; JavaScript Reference để tra chi tiết.",
        "Học bất đồng bộ (Promise, async/await) sớm: gọi API, đọc ghi Firestore đều bất đồng bộ.",
        "Apps Script, n8n Code node, Firebase SDK đều dùng JavaScript: một ngôn ngữ, nhiều chỗ dùng."
      ],
      title: "HTML, CSS và JavaScript",
      minutes: 25,
      level: "Essential",
      prereq: ["b1-1", "b1-2"],
      sources: ["mdn-learn", "mdn-jsguide"],
      problem: "App đơn hàng của bạn là HTML + JavaScript; Apps Script xuất hóa đơn là JavaScript; Code node trong n8n cũng là JavaScript. Đây là ngôn ngữ bạn đang dùng hằng ngày qua AI, nhưng nếu không tự đọc được thì không tự gỡ lỗi được.",
      concepts: [
        { term: "HTML", vi: "Ngôn ngữ đánh dấu", def: "Mô tả cấu trúc và nội dung trang: tiêu đề, bảng, form, nút." },
        { term: "CSS", vi: "Bảng định kiểu", def: "Mô tả cách trình bày: màu, cỡ chữ, bố cục." },
        { term: "DOM", vi: "Mô hình đối tượng tài liệu", def: "Cây các phần tử của trang mà JavaScript đọc và sửa được." },
        { term: "Asynchronous / Promise", vi: "Bất đồng bộ / Lời hứa", def: "Cách xử lý việc mất thời gian (gọi mạng) mà không đứng cả trang." },
        { term: "Framework", vi: "Khung ứng dụng", def: "Thư viện lớn quy định cách tổ chức app, ví dụ React." }
      ],
      body: `
<p>Một căn nhà: HTML là tường và phòng, CSS là sơn và nội thất, JavaScript là điện nước, công tắc, thứ làm cho nhà \"hoạt động\".</p>

<h3>Học từ đâu</h3>
<p><strong>MDN Learn web development</strong> là khóa có cấu trúc để trở thành front-end developer, đưa người học từ mới bắt đầu tới mức \"thoải mái\", chưa phải chuyên gia [[mdn-learn]]:</p>
<ul>
  <li><strong>Core:</strong> HTML, CSS cơ bản, chữ, bố cục; JavaScript động; framework (React); accessibility; thiết kế cho developer; version control.</li>
  <li><strong>Extension</strong> (sau Core): object nâng cao, web API phía trình duyệt, <strong>JavaScript bất đồng bộ</strong>, form, công cụ phía client, server-side (Django, Express/Node.js), hiệu năng web, kiểm thử.</li>
</ul>
<p><strong>JavaScript Guide</strong> của MDN giới thiệu cách dùng và tổng quan ngôn ngữ (kiểu dữ liệu, điều khiển luồng và xử lý lỗi, hàm, object, class, Promise, module…); chi tiết từng tính năng tra ở JavaScript Reference [[mdn-jsguide]].</p>

<div class="practice">
<h4>Ba cấp tự đánh giá</h4>
<div class="table-wrap"><table>
<thead><tr><th>Cấp</th><th>Làm được</th></tr></thead>
<tbody>
<tr><td>L1</td><td>Đọc một file HTML/JS và chỉ ra đoạn nào làm gì; sửa chữ, màu, bố cục; dùng DevTools xem lỗi Console và request Network (B1.3).</td></tr>
<tr><td>L2</td><td>Viết form có kiểm tra dữ liệu, gọi API bằng fetch/async-await, xử lý lỗi và trạng thái đang tải (B5.5); chia code thành module (B4.2).</td></tr>
<tr><td>L3</td><td>Làm app nhiều màn hình có phân quyền, kiểm thử chức năng chính, build và phát hành có phiên bản, accessibility cơ bản (B5.6).</td></tr>
</tbody></table></div>
<p>React hay framework khác: học khi đã vững L2 JavaScript thuần. Nhiều tool nội bộ nhỏ không cần framework.</p>
</div>
`,
      example: `
<p><strong>Đọc hiểu một đoạn bất đồng bộ (mức L2):</strong></p>
<pre><code>async function loadProducts() {
  showLoading(true);
  try {
    const res = await fetch("/api/products");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const items = await res.json();
    renderTable(items);
  } catch (err) {
    showError("Không tải được danh mục. Thử lại sau.");
    console.error(err);
  } finally {
    showLoading(false);
  }
}</code></pre>
<p>Tự trả lời: dòng nào chờ mạng? Nếu server trả 500 thì người dùng thấy gì? Vì sao <code>finally</code> cần thiết?</p>
`,
      mistakes: [
        "Nhảy vào React trước khi hiểu DOM và async.",
        "Quên await, dùng dữ liệu khi nó chưa về.",
        "Không có catch, lỗi mạng làm trắng màn hình.",
        "Chép code AI mà không đọc được từng dòng."
      ],
      quiz: [
        { q: "Khóa MDN Learn web development nhắm tới mức nào?", options: ["Chuyên gia", "Từ mới bắt đầu tới mức thoải mái, chưa phải chuyên gia", "Chỉ trẻ em", "Chỉ back-end"], answer: 1, explain: "Theo trang giới thiệu của MDN." },
        { q: "Vì sao nên học JavaScript bất đồng bộ sớm?", options: ["Vì khó", "Vì gọi API, đọc ghi database qua mạng đều bất đồng bộ", "Vì bắt buộc dùng React", "Không cần"], answer: 1, explain: "Fetch, Firestore SDK đều trả Promise." },
        { q: "Muốn tra chi tiết một hàm JavaScript, xem ở đâu theo MDN?", options: ["JavaScript Guide", "JavaScript Reference", "Diễn đàn", "Video"], answer: 1, explain: "Guide để học tổng quan; Reference để tra chi tiết." }
      ]
    },

    /* ---------------------------------------------------------------- C0.3 */
    {
      id: "c0-3",
      keypoints: [
        "Python mạnh ở xử lý dữ liệu, script tự động, gọi API; pandas là thư viện chuẩn cho dữ liệu dạng bảng (DataFrame).",
        "Tutorial chính thức của Python dành cho người đã biết lập trình cơ bản; người mới hoàn toàn nên học song song với một khóa nhập môn.",
        "pandas getting started: đọc/ghi CSV, Excel, SQL; lọc; thêm cột; thống kê và groupby; pivot/melt; nối bảng; thời gian; chuỗi.",
        "Luôn dùng virtual environment cho từng dự án (chương 12 của tutorial).",
        "Với data: Python + pandas thay được nhiều thao tác Excel lặp lại, và chạy lại được y hệt mỗi tháng."
      ],
      title: "Python và pandas",
      minutes: 25,
      level: "Practical",
      prereq: ["c0-1"],
      sources: ["py-tutorial", "pandas-start"],
      problem: "Mỗi tháng bạn gộp nhiều file Excel, làm sạch, đối chiếu, ra báo cáo; mất nửa ngày và dễ sai một bước. Một script Python làm việc đó trong vài giây, chạy lại y hệt, và là bằng chứng kỹ năng data cho hồ sơ.",
      concepts: [
        { term: "Script", vi: "Kịch bản chạy", def: "File code chạy từ đầu tới cuối để làm một việc." },
        { term: "Virtual environment", vi: "Môi trường ảo", def: "Thư mục riêng chứa phiên bản thư viện cho từng dự án." },
        { term: "DataFrame", vi: "Bảng dữ liệu", def: "Cấu trúc bảng của pandas, giống một sheet có tên cột." },
        { term: "groupby", vi: "Gom nhóm", def: "Chia dữ liệu theo nhóm, tính tổng hợp từng nhóm, rồi gộp kết quả." },
        { term: "Jupyter Notebook", vi: "Sổ tay chạy code", def: "Môi trường chạy code từng ô, xem kết quả ngay; tiện để khám phá dữ liệu." }
      ],
      body: `
<p>Excel giống làm bếp bằng tay: linh hoạt nhưng mỗi lần làm lại một kiểu. Script Python giống công thức có máy nấu: ghi một lần, mỗi tháng bỏ nguyên liệu vào là ra món y hệt.</p>

<h3>Học từ đâu</h3>
<p><strong>The Python Tutorial</strong> giới thiệu khái niệm và tính năng cơ bản, không đầy đủ toàn bộ; đọc xong có thể đọc và viết module, chương trình Python. Lưu ý: nó dành cho <strong>người đã biết lập trình</strong>, mới với Python, chứ không phải người mới với lập trình. Các chương gồm cấu trúc dữ liệu, module, nhập xuất, lỗi và ngoại lệ, class, thư viện chuẩn, <strong>virtual environments và packages</strong> [[py-tutorial]].</p>
<p><strong>pandas</strong> là công cụ cho dữ liệu dạng bảng như trong spreadsheet hay database: khám phá, làm sạch, xử lý. Bảng gọi là <code>DataFrame</code>. Loạt bài nhập môn: đọc/ghi dữ liệu (CSV, Excel, SQL, JSON…), chọn và lọc dòng, cột, vẽ biểu đồ, tạo cột mới không cần vòng lặp, thống kê và <code>groupby</code>, đổi hình dạng bảng (<code>melt</code>, <code>pivot</code>), nối bảng, chuỗi thời gian, xử lý chữ [[pandas-start]].</p>

<div class="practice">
<h4>Ba cấp tự đánh giá</h4>
<div class="table-wrap"><table>
<thead><tr><th>Cấp</th><th>Làm được</th></tr></thead>
<tbody>
<tr><td>L1</td><td>Chạy script có sẵn trong virtual environment; đọc được biến, if, for, hàm; đọc một file Excel bằng pandas và xem vài dòng.</td></tr>
<tr><td>L2</td><td>Viết script gộp nhiều file, làm sạch, groupby, xuất Excel; xử lý lỗi file thiếu cột; cấu hình đường dẫn không ghi cứng (B4.2).</td></tr>
<tr><td>L3</td><td>Đóng gói thành công cụ chạy định kỳ có log, kiểm thử với dữ liệu mẫu, gọi API có retry (A3.3), hướng dẫn bàn giao.</td></tr>
</tbody></table></div>
<p>Người mới hoàn toàn với lập trình: học song song một khóa nhập môn Python bất kỳ của trường đại học hoặc nền tảng uy tín, rồi dùng tutorial chính thức để tra cứu.</p>
</div>
`,
      example: `
<p><strong>Bài tập L2: báo cáo bán hàng theo nhóm hàng (dữ liệu đã ẩn danh)</strong></p>
<pre><code>import pandas as pd
from pathlib import Path

files = sorted(Path("data/2026-11").glob("ban_hang_*.xlsx"))
df = pd.concat([pd.read_excel(f) for f in files], ignore_index=True)

df = df.dropna(subset=["ma_hang", "so_luong"])
bao_cao = (df.groupby("nhom_hang", as_index=False)
             .agg(so_luong=("so_luong", "sum"), doanh_thu=("thanh_tien", "sum"))
             .sort_values("doanh_thu", ascending=False))
bao_cao.to_excel("output/bao_cao_nhom_hang_2026-11.xlsx", index=False)</code></pre>
<p>Kiểm: tổng doanh thu trong file xuất phải bằng tổng từ hệ thống bán hàng cùng kỳ.</p>
`,
      mistakes: [
        "Cài thư viện thẳng vào Python của máy, các dự án xung đột phiên bản.",
        "Chạy script trên file gốc của kế toán thay vì bản sao.",
        "Không đối chiếu tổng sau khi xử lý.",
        "Bỏ dở tutorial chính thức vì nó viết cho người đã biết lập trình, thay vì học kèm khóa nhập môn."
      ],
      quiz: [
        { q: "The Python Tutorial chính thức dành cho ai?", options: ["Người chưa từng lập trình", "Người đã biết lập trình, mới với Python", "Chỉ chuyên gia", "Trẻ em"], answer: 1, explain: "Tài liệu nói rõ không dành cho người mới với lập trình." },
        { q: "Trong pandas, bảng dữ liệu gọi là gì?", options: ["Sheet", "DataFrame", "Table", "Matrix"], answer: 1, explain: "Theo pandas getting started." },
        { q: "Vì sao dùng virtual environment?", options: ["Chạy nhanh hơn", "Mỗi dự án có bộ thư viện riêng, không xung đột phiên bản", "Bảo mật mật khẩu", "Bắt buộc với pandas"], answer: 1, explain: "Chương Virtual Environments and Packages." }
      ]
    },

    /* ---------------------------------------------------------------- C0.4 */
    {
      id: "c0-4",
      keypoints: [
        "Apps Script: nền tảng JavaScript chạy trên server Google, gắn với Sheets, Docs, Forms, Gmail, Drive; không cần cài, viết trong trình duyệt.",
        "Hạn mức chính: mỗi lần chạy tối đa 6 phút; tổng thời gian trigger/ngày 90 phút (tài khoản gmail) hoặc 6 giờ (Workspace). Hạn mức có thể đổi: kiểm trang chính thức.",
        "Trigger cài đặt chạy bằng tài khoản người tạo; trigger theo giờ có thể chạy lệch trong vòng một giờ sau giờ đặt.",
        "Hợp: tự động hóa quanh Google Sheets cho nhóm nhỏ. Không hợp: xử lý khối lượng lớn, việc chạy lâu, nhiều người dùng đồng thời.",
        "Việc dài: chia lô, lưu vị trí đã xử lý, chạy tiếp ở lần sau."
      ],
      title: "Google Apps Script",
      minutes: 25,
      level: "Practical",
      prereq: ["c0-2"],
      sources: ["gas-overview", "gas-quotas", "gas-triggers"],
      problem: "Tool xuất hóa đơn của bạn chạy trên Apps Script. Một ngày nó báo \"Exceeded maximum execution time\" khi xử lý dữ liệu cuối tháng, hoặc trigger 8 giờ sáng lại chạy lúc 8 giờ 40. Không phải lỗi code mà là giới hạn của nền tảng; biết trước thì thiết kế được.",
      concepts: [
        { term: "Bound script", vi: "Script gắn file", def: "Script nằm trong một file Sheets/Docs cụ thể." },
        { term: "Trigger", vi: "Bộ kích hoạt", def: "Cơ chế tự chạy hàm khi có sự kiện: theo giờ, khi sửa, khi gửi form." },
        { term: "Quota", vi: "Hạn mức", def: "Giới hạn sử dụng do Google đặt: thời gian chạy, số lần gọi, số email." },
        { term: "Web app", vi: "Ứng dụng web", def: "Script phát hành thành trang web có URL riêng." }
      ],
      body: `
<p>Apps Script giống một nhân viên ảo ngồi sẵn trong Google Sheets: làm nhanh, không cần thuê văn phòng, nhưng mỗi ca chỉ làm tối đa 6 phút và mỗi ngày có giới hạn giờ công.</p>

<h3>Nó là gì</h3>
<p>Theo Google, Apps Script là nền tảng để nhanh chóng xây ứng dụng kết nối Google Workspace: menu, hộp thoại, thanh bên trong Docs, Sheets, Forms; hàm tùy biến và macro cho Sheets; web app; kết nối Calendar, Drive, Gmail, Maps. Viết bằng JavaScript hiện đại, chạy trên server Google, soạn trong trình duyệt, <strong>không cần cài gì</strong> [[gas-overview]].</p>

<h3>Hạn mức cần thuộc</h3>
<p>Theo bảng hạn mức chính thức tại ngày kiểm tra [[gas-quotas]]:</p>
<div class="table-wrap"><table>
<thead><tr><th>Giới hạn</th><th>Tài khoản thường (gmail.com)</th><th>Google Workspace</th></tr></thead>
<tbody>
<tr><td>Thời gian chạy mỗi lần</td><td>6 phút</td><td>6 phút</td></tr>
<tr><td>Tổng thời gian trigger mỗi ngày</td><td>90 phút</td><td>6 giờ</td></tr>
<tr><td>Số lần chạy đồng thời mỗi người</td><td>30</td><td>30</td></tr>
<tr><td>Lần gọi URL Fetch mỗi ngày</td><td>20.000</td><td>100.000</td></tr>
</tbody></table></div>
<p>Google có thể đổi hạn mức; trước khi thiết kế cho khách, mở lại trang chính thức.</p>

<h3>Trigger cài đặt</h3>
<p>Theo tài liệu trigger [[gas-triggers]]:</p>
<ul>
  <li>Loại: theo thời gian (từ mỗi phút tới mỗi tháng), khi mở file, khi sửa, khi đổi cấu trúc, khi gửi form, sự kiện lịch.</li>
  <li><strong>Chạy bằng tài khoản người tạo</strong>, kể cả khi người khác gây ra sự kiện. Nhân viên nghỉ việc, tài khoản bị khóa thì trigger của họ có thể ngừng.</li>
  <li>Trigger đặt lúc 9 giờ có thể chạy vào <strong>thời điểm ngẫu nhiên trong giờ kế tiếp</strong>, nhưng cố định giữa các ngày.</li>
  <li>Thao tác bằng code (như gửi form qua script) không kích hoạt trigger.</li>
</ul>

<div class="practice">
<h4>Ba cấp tự đánh giá</h4>
<div class="table-wrap"><table>
<thead><tr><th>Cấp</th><th>Làm được</th></tr></thead>
<tbody>
<tr><td>L1</td><td>Đọc script có sẵn, xem log thực thi, sửa ô nguồn, tên sheet; chạy thủ công một hàm.</td></tr>
<tr><td>L2</td><td>Đọc/ghi Sheets theo khối (getValues/setValues) thay vì từng ô; tạo menu, trigger; xử lý lỗi và ghi log ra sheet riêng.</td></tr>
<tr><td>L3</td><td>Thiết kế cho hạn mức: chia lô, lưu vị trí, chống chạy trùng; tài khoản sở hữu trigger là tài khoản dùng chung của công ty; tài liệu bàn giao.</td></tr>
</tbody></table></div>
<h4>Khi nào nên chuyển khỏi Apps Script</h4>
<p>Khi dữ liệu và người dùng tăng tới mức thường xuyên chạm 6 phút, cần nhiều người ghi cùng lúc có kiểm soát (transaction), hoặc cần phân quyền chi tiết: cân nhắc database thật (B3) và backend hoặc n8n.</p>
</div>
`,
      example: `
<p><strong>Mẫu chia lô để tránh giới hạn 6 phút (khung):</strong></p>
<pre><code>function processBatch() {
  const props = PropertiesService.getScriptProperties();
  const start = Number(props.getProperty("nextRow") || 2);
  const sheet = SpreadsheetApp.getActive().getSheetByName("queue");
  const last = sheet.getLastRow();
  const t0 = Date.now();
  let row = start;
  while (row &lt;= last &amp;&amp; Date.now() - t0 &lt; 4.5 * 60 * 1000) {
    handleRow(sheet, row);   // xử lý một dòng, có chống trùng
    row++;
  }
  props.setProperty("nextRow", String(row));
}</code></pre>
<p>Dừng an toàn trước 6 phút, lưu vị trí; trigger theo giờ chạy tiếp ở lần sau.</p>
`,
      mistakes: [
        "Đọc ghi từng ô trong vòng lặp, rất chậm và nhanh chạm hạn mức.",
        "Trigger tạo bằng tài khoản cá nhân của một nhân viên.",
        "Thiết kế việc cần chạy đúng 8:00 bằng trigger theo giờ.",
        "Dùng Sheets làm database cho nhiều người ghi đồng thời."
      ],
      quiz: [
        { q: "Mỗi lần chạy Apps Script tối đa bao lâu (theo bảng hạn mức tại ngày kiểm tra)?", options: ["1 phút", "6 phút", "30 phút", "Không giới hạn"], answer: 1, explain: "Cả tài khoản thường và Workspace đều 6 phút." },
        { q: "Trigger cài đặt chạy bằng tài khoản nào?", options: ["Người gây ra sự kiện", "Người tạo trigger", "Tài khoản Google hệ thống", "Ngẫu nhiên"], answer: 1, explain: "Runs as the creator." },
        { q: "Trigger theo giờ đặt lúc 9:00 sẽ chạy khi nào?", options: ["Đúng 9:00:00", "Một thời điểm trong giờ kế tiếp, cố định giữa các ngày", "Bất kỳ lúc nào trong ngày", "Chỉ khi mở file"], answer: 1, explain: "Theo tài liệu installable triggers." }
      ]
    },

    /* ---------------------------------------------------------------- C0.5 */
    {
      id: "c0-5",
      keypoints: [
        "Firebase = bộ dịch vụ backend có sẵn: Authentication, Firestore, Storage, Hosting, Functions.",
        "Security Rules là lớp kiểm soát truy cập và kiểm tra dữ liệu khi client gọi thẳng database; mẫu \"cho phép tất cả\" tuyệt đối không dùng cho dữ liệu thật.",
        "Thư viện phía server (Admin SDK) bỏ qua mọi Security Rules; bảo vệ bằng IAM và giữ khóa ở server.",
        "Local Emulator Suite chạy Firestore, Auth, Storage, Hosting, Functions trên máy để thử và test rules mà không đụng dữ liệu thật.",
        "Emulator dành cho phát triển, không dùng làm server chạy thật."
      ],
      title: "Firebase",
      minutes: 25,
      level: "Practical",
      prereq: ["b1-5", "b7-1"],
      sources: ["fs-rules", "fb-emu"],
      problem: "App đơn hàng đang chạy trên Firebase và chưa có môi trường thử: mỗi lần thử là ghi vào dữ liệu thật. Đây là công cụ bạn dùng nhiều nhất, nên cần biết rõ hai thứ: rules bảo vệ cái gì và không bảo vệ cái gì, và cách thử an toàn trên máy.",
      concepts: [
        { term: "BaaS", vi: "Backend dạng dịch vụ", def: "Dịch vụ cung cấp sẵn đăng nhập, database, lưu file, không phải tự viết server." },
        { term: "Security Rules", vi: "Quy tắc bảo mật", def: "Luật quyết định request nào từ client được đọc, ghi dữ liệu nào." },
        { term: "Admin SDK", vi: "Thư viện quản trị", def: "Thư viện chạy phía server, có toàn quyền, không qua Security Rules." },
        { term: "Emulator", vi: "Trình giả lập", def: "Bản chạy trên máy của dịch vụ, dùng để thử." },
        { term: "IAM", vi: "Quản lý danh tính và quyền", def: "Hệ thống phân quyền của Google Cloud cho tài khoản dịch vụ, người quản trị." }
      ],
      body: `
<p>Firebase giống thuê một tòa nhà văn phòng có sẵn bảo vệ, kho, thang máy. Security Rules là danh sách bảo vệ cầm ở cửa: ai vào phòng nào. Nhưng người có chìa khóa tổng (Admin SDK) đi thẳng, bảo vệ không hỏi.</p>

<h3>Security Rules bảo vệ gì</h3>
<p>Theo Firebase [[fs-rules]]:</p>
<ul>
  <li>Rules cung cấp <strong>kiểm soát truy cập và kiểm tra dữ liệu</strong> mà không phải tự viết code xác thực phía server. Muốn phân quyền theo người, vai trò thì kết hợp với Firebase Authentication.</li>
  <li>Các mẫu đơn giản như \"cho phép tất cả\" chỉ là ví dụ, <strong>không dùng cho ứng dụng thật</strong>; mẫu \"cho phép tất cả\" cho phép bất kỳ ai ghi đè toàn bộ database.</li>
  <li><strong>Thư viện phía server bỏ qua mọi Security Rules</strong>; khi dùng chúng hoặc REST/RPC API, phân quyền bằng IAM.</li>
</ul>

<h3>Thử trên máy bằng Emulator Suite</h3>
<p>Local Emulator Suite giả lập Firestore, Realtime Database, Storage, Authentication, Hosting, và Functions, Pub/Sub, Extensions (bản beta) [[fb-emu]]. Lợi ích nêu trong tài liệu: thử <strong>không đụng dữ liệu thật</strong>; viết test đơn vị, tích hợp, thủ công mà không cần dự án thử riêng; làm mẫu nhanh. Lưu ý: emulator được làm để <strong>chính xác</strong>, không tối ưu hiệu năng hay bảo mật, nên không dùng làm server chạy thật [[fb-emu]].</p>

<div class="practice">
<h4>Ba cấp tự đánh giá</h4>
<div class="table-wrap"><table>
<thead><tr><th>Cấp</th><th>Làm được</th></tr></thead>
<tbody>
<tr><td>L1</td><td>Đọc/ghi Firestore bằng SDK web; hiểu collection, document; đọc được một file rules và nói nó cho ai làm gì.</td></tr>
<tr><td>L2</td><td>Viết rules theo vai trò (B7.1), chặn xóa chứng từ (B4.5), cấp số bằng transaction (B3.3, B7.4); chạy emulator và thử rules.</td></tr>
<tr><td>L3</td><td>Tách dự án thử và dự án thật; test rules tự động; backup theo lịch (B4.4); cảnh báo ngân sách (B6.5); quy trình phát hành rules có duyệt.</td></tr>
</tbody></table></div>
<h4>Gắn với app đơn hàng</h4>
<p>Mục \"có staging\" trong cổng an toàn: bước rẻ nhất là chạy emulator cho Firestore + Auth trên máy, trỏ app vào emulator khi phát triển. Bước tiếp theo là một dự án Firebase riêng cho thử nghiệm.</p>
</div>
`,
      example: `
<p><strong>Trỏ app web vào emulator khi chạy trên máy (khung, SDK web dạng module):</strong></p>
<pre><code>import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getAuth, connectAuthEmulator } from "firebase/auth";

const db = getFirestore(app);
const auth = getAuth(app);
if (location.hostname === "localhost") {
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
  connectAuthEmulator(auth, "http://127.0.0.1:9099");
}</code></pre>
<p>Cổng (8080, 9099) là mặc định thường gặp; kiểm cấu hình trong <code>firebase.json</code> của dự án. Điều kiện <code>localhost</code> đảm bảo bản phát hành vẫn dùng dữ liệu thật như cũ.</p>
`,
      mistakes: [
        "Để rules \"cho phép tất cả\" vì đang thử.",
        "Nghĩ rules bảo vệ cả script chạy bằng Admin SDK.",
        "Thử tính năng mới trên dữ liệu thật vì chưa có môi trường thử.",
        "Dùng emulator làm server chạy thật."
      ],
      quiz: [
        { q: "Thư viện phía server (Admin SDK) và Security Rules quan hệ thế nào?", options: ["Admin SDK cũng phải qua rules", "Admin SDK bỏ qua mọi Security Rules; phân quyền bằng IAM", "Rules chặn Admin SDK", "Không liên quan gì"], answer: 1, explain: "Theo Get started with Security Rules." },
        { q: "Lợi ích chính của Emulator Suite là gì?", options: ["Chạy nhanh hơn bản thật", "Thử và test mà không đụng dữ liệu thật", "Thay thế server thật", "Miễn phí vĩnh viễn"], answer: 1, explain: "Protects production data." },
        { q: "Mẫu rules \"cho phép tất cả\" nguy hiểm vì sao?", options: ["Chậm", "Bất kỳ ai cũng ghi đè được toàn bộ database", "Tốn phí", "Không có"], answer: 1, explain: "Firebase cảnh báo không bao giờ dùng cho sản phẩm thật." }
      ]
    },

    /* ---------------------------------------------------------------- C0.6 */
    {
      id: "c0-6",
      keypoints: [
        "n8n là công cụ workflow automation dạng kéo thả có thể chèn code; có hai cách dùng: n8n Cloud (n8n quản lý) hoặc tự host.",
        "Tự host mất thời gian cài, bạn tự lo hạ tầng và bảo trì; Docker Compose là cách tài liệu gợi ý cho chạy thật.",
        "Code node chạy JavaScript hoặc Python; trên n8n Cloud không import được thư viện Python, thư viện npm ngoài cũng bị hạn chế.",
        "License n8n (Sustainable Use License) có điều kiện cho dùng thương mại: kiểm kỹ trước khi bán dịch vụ dựa trên n8n (A2.4).",
        "Hợp: nối nhiều dịch vụ, phân luồng, thử lại, có người duyệt. Không hợp: thay database, chứa logic kế toán cốt lõi."
      ],
      title: "n8n",
      minutes: 25,
      level: "Practical",
      prereq: ["a3-3", "c0-2"],
      sources: ["n8n-choose", "n8n-hosting", "n8n-code"],
      problem: "Nhiều việc tự động hóa là \"khi có X ở đây thì làm Y ở kia\": bài đăng được duyệt thì lên lịch Facebook; đơn mới thì gửi tin cho kế toán. Viết code riêng cho mỗi luồng tốn công; n8n cho phép ghép luồng nhanh, nhưng phải chọn cách host và hiểu giới hạn.",
      concepts: [
        { term: "Workflow", vi: "Luồng công việc", def: "Chuỗi bước tự động nối với nhau." },
        { term: "Node", vi: "Nút", def: "Một bước trong workflow: nhận dữ liệu, gọi dịch vụ, rẽ nhánh, chạy code." },
        { term: "Trigger node", vi: "Nút khởi động", def: "Nút bắt đầu workflow: theo lịch, webhook, sự kiện ứng dụng." },
        { term: "Self-host", vi: "Tự vận hành", def: "Chạy phần mềm trên server của mình thay vì dịch vụ của nhà cung cấp." },
        { term: "Credentials", vi: "Thông tin xác thực", def: "Khóa, token để n8n gọi dịch vụ khác; n8n lưu riêng, không nằm trong workflow." }
      ],
      body: `
<p>n8n giống bảng nối dây điện: mỗi ổ cắm là một dịch vụ (Sheets, Facebook, email), bạn nối dây theo luồng muốn đi, chỗ nào cần xử lý riêng thì gắn thêm một mạch nhỏ (Code node).</p>

<h3>Cloud hay tự host</h3>
<p>Theo tài liệu n8n: có <strong>n8n Cloud</strong> do n8n quản lý, và <strong>tự host</strong> trên hạ tầng của bạn với các bản Community (miễn phí), Registered Community, Business, Enterprise. Bảng so sánh ghi tự host <strong>mất nhiều thời gian cài đặt hơn</strong>; bạn cần kỹ thuật cài và cấu hình, tự cung cấp và bảo trì hạ tầng [[n8n-choose]]. Trang hướng dẫn tự host liệt kê Docker Compose (hợp chạy thật), cài một dòng lệnh (thử nhanh), npm (phát triển, thử nghiệm) [[n8n-hosting]].</p>

<h3>Code node</h3>
<p>Theo tài liệu Code node [[n8n-code]]:</p>
<ul>
  <li>Chạy <strong>JavaScript</strong> hoặc <strong>Python</strong>; hai chế độ: chạy một lần cho tất cả item (mặc định), hoặc một lần cho mỗi item.</li>
  <li>Trên <strong>n8n Cloud không import được thư viện Python</strong> nào; JavaScript chỉ có <code>crypto</code> và <code>moment</code>, không dùng npm ngoài.</li>
  <li>Tự host: dùng được module npm ngoài sau khi bật; thư viện Python phải có trong image runner và được cho phép.</li>
</ul>

<div class="practice">
<h4>Ba cấp tự đánh giá</h4>
<div class="table-wrap"><table>
<thead><tr><th>Cấp</th><th>Làm được</th></tr></thead>
<tbody>
<tr><td>L1</td><td>Nhập một template, đổi credentials, chạy thử; đọc từng node làm gì; xem lịch sử chạy.</td></tr>
<tr><td>L2</td><td>Tự dựng luồng có rẽ nhánh, Code node đơn giản, bước người duyệt, error workflow và thử lại (A3.3); chống chạy trùng (B7.4).</td></tr>
<tr><td>L3</td><td>Chọn Cloud hay tự host có lập luận chi phí, bảo trì, license; backup workflow và credentials; giám sát (B6.5); tài liệu bàn giao.</td></tr>
</tbody></table></div>
<p>Với tool marketing Facebook (dự án 2): bắt đầu ở L1 bằng template, mục tiêu L2 cho luồng \"duyệt bài → lên lịch\".</p>
</div>
`,
      example: `
<p><strong>Luồng mẫu: bài đăng đã duyệt → lên lịch</strong></p>
<ol>
  <li><strong>Trigger:</strong> theo lịch mỗi 15 phút.</li>
  <li><strong>Đọc:</strong> các dòng trạng thái <code>approved</code> chưa có <code>scheduled_id</code>.</li>
  <li><strong>Kiểm (Code node):</strong> đủ nội dung, ảnh, thời gian đăng hợp lệ; thiếu thì đánh dấu <code>needs_fix</code>.</li>
  <li><strong>Gọi API</strong> lên lịch bài (A2.6); lưu ID trả về vào <code>scheduled_id</code> để lần sau không đăng lại.</li>
  <li><strong>Lỗi:</strong> error workflow gửi tin cho người phụ trách kèm link dòng lỗi.</li>
</ol>
`,
      mistakes: [
        "Tự host trên máy cá nhân rồi tắt máy, workflow ngừng.",
        "Viết Code node dùng thư viện Python rồi mới biết Cloud không cho import.",
        "Dán token thẳng vào node thay vì dùng Credentials.",
        "Bán dịch vụ dựa trên n8n mà chưa đọc license.",
        "Để workflow ghi trực tiếp chứng từ kế toán không qua người duyệt."
      ],
      quiz: [
        { q: "Theo n8n, điểm trừ của tự host là gì?", options: ["Không có workflow", "Mất nhiều thời gian cài; tự lo hạ tầng và bảo trì", "Không chạy được JavaScript", "Không có node"], answer: 1, explain: "Takes longer to set up." },
        { q: "Trên n8n Cloud, Code node Python import được thư viện không?", options: ["Có, mọi thư viện", "Không import được thư viện Python nào", "Chỉ pandas", "Chỉ khi trả thêm phí"], answer: 1, explain: "Theo tài liệu Code node." },
        { q: "Cách cài nào tài liệu n8n gợi ý cho chạy thật khi tự host?", options: ["npm", "Docker Compose", "Chạy trong trình duyệt", "Apps Script"], answer: 1, explain: "Docker Compose suited to production." }
      ]
    },

    /* ---------------------------------------------------------------- C0.7 */
    {
      id: "c0-7",
      keypoints: [
        "Gọi AI qua API: gửi tin nhắn, nhận câu trả lời; tính phí theo token. Giá và tên model đổi thường xuyên: luôn xem trang chính thức.",
        "Tool use: khai báo công cụ (tên, mô tả, input_schema) → model trả tool_use → app của bạn chạy → gửi tool_result → model trả lời.",
        "Structured outputs: ép câu trả lời theo JSON schema, đảm bảo JSON hợp lệ, đúng kiểu, đủ trường bắt buộc.",
        "Vẫn phải xử lý: model từ chối, bị cắt do hết max_tokens, giá trị enum khác hoa thường; và kiểm tra nghiệp vụ (số tiền, mã khách) bằng code.",
        "Không gửi dữ liệu thật chưa ẩn danh; khóa API là secret, chỉ để ở server (B4.3)."
      ],
      title: "AI API: gọi model, tool use, đầu ra có cấu trúc",
      minutes: 30,
      level: "Practical",
      prereq: ["a3-6", "a3-7", "c0-2"],
      sources: ["claude-tools", "claude-so"],
      problem: "Chat với AI trên web khác với đưa AI vào một hệ thống: hệ thống cần đầu ra đọc được bằng máy (JSON), cần AI gọi được dữ liệu của mình (tool), và cần xử lý khi AI trả về thứ không dùng được. Bài này dùng tài liệu của Anthropic làm ví dụ; các nhà cung cấp lớn khác có khái niệm tương tự với tên tham số khác.",
      concepts: [
        { term: "Token", vi: "Đơn vị văn bản", def: "Mẩu chữ mà model đọc và sinh; phí tính theo số token vào và ra." },
        { term: "Tool use / Function calling", vi: "Gọi công cụ", def: "Model yêu cầu app chạy một hàm đã khai báo rồi dùng kết quả." },
        { term: "JSON Schema", vi: "Lược đồ JSON", def: "Mô tả hình dạng JSON: trường nào, kiểu gì, bắt buộc hay không." },
        { term: "Structured outputs", vi: "Đầu ra có cấu trúc", def: "Tính năng ép câu trả lời khớp một JSON schema." },
        { term: "stop_reason", vi: "Lý do dừng", def: "Trường cho biết model dừng vì xong, vì gọi tool, vì hết giới hạn token, hay vì từ chối." }
      ],
      body: `
<p>Gọi AI qua API giống thuê một trợ lý qua email: bạn gửi yêu cầu, họ gửi lại kết quả. Muốn kết quả nhập thẳng vào sổ thì phải đưa họ <strong>mẫu điền sẵn</strong> (schema). Muốn họ tra kho thì phải đưa họ <strong>số điện thoại thủ kho</strong> (tool), và chính bạn là người gọi điện rồi báo lại.</p>

<h3>Tool use hoạt động thế nào</h3>
<p>Theo tài liệu Claude [[claude-tools]]:</p>
<ol>
  <li><strong>Khai báo tool:</strong> mỗi tool có <code>name</code>, <code>description</code>, <code>input_schema</code> (JSON Schema cho tham số).</li>
  <li>Khi yêu cầu khớp, model trả về khối <code>tool_use</code> với tên tool và tham số, <code>stop_reason</code> là <code>tool_use</code>.</li>
  <li><strong>App của bạn chạy tool</strong> (đọc database, gọi API khác).</li>
  <li>Gửi lại <code>tool_result</code> kèm <code>tool_use_id</code>; model dùng kết quả để trả lời.</li>
</ol>
<p>Có <strong>client tool</strong> (chạy trong app của bạn) và <strong>server tool</strong> (chạy ở hạ tầng Anthropic như tìm web, chạy code; tính phí thêm theo lượt dùng) [[claude-tools]].</p>

<h3>Đầu ra có cấu trúc</h3>
<p>Theo tài liệu Structured outputs [[claude-so]]:</p>
<ul>
  <li>Gửi JSON schema trong <code>output_config.format</code> với <code>type: "json_schema"</code>; tham số cũ <code>output_format</code> đã ngừng khuyến nghị.</li>
  <li>Đảm bảo: JSON luôn hợp lệ, đúng kiểu, đủ trường bắt buộc.</li>
  <li>Vẫn phải xử lý: <code>stop_reason: "refusal"</code> có thể trả đầu ra không khớp schema; <code>"max_tokens"</code> nghĩa là có thể bị cắt dở; hoa thường của giá trị <code>enum</code> không được đảm bảo, nên so sánh không phân biệt hoa thường; schema quá phức tạp bị từ chối.</li>
</ul>

<div class="practice">
<h4>Schema đúng chưa đủ</h4>
<p>JSON đúng hình dạng vẫn có thể sai nghiệp vụ: số tiền đọc nhầm, mã khách không tồn tại. Code của bạn phải kiểm: mã có trong danh mục không, tổng dòng có bằng tổng hóa đơn không, rồi mới đưa vào hàng chờ người duyệt (A3.2, A3.7).</p>
<h4>Ba cấp tự đánh giá</h4>
<div class="table-wrap"><table>
<thead><tr><th>Cấp</th><th>Làm được</th></tr></thead>
<tbody>
<tr><td>L1</td><td>Gọi API bằng ví dụ trong tài liệu với khóa để ở biến môi trường; đọc được cấu trúc phản hồi và stop_reason.</td></tr>
<tr><td>L2</td><td>Dùng structured outputs cho trích xuất; một tool đơn giản đọc dữ liệu; xử lý refusal, max_tokens, lỗi mạng có retry; ghi log token để ước chi phí.</td></tr>
<tr><td>L3</td><td>Bộ dữ liệu đánh giá (A3.7), rào chắn và người duyệt, giới hạn chi phí, ẩn danh dữ liệu trước khi gửi, so sánh model/nhà cung cấp bằng số liệu.</td></tr>
</tbody></table></div>
</div>
`,
      example: `
<p><strong>Trích thông tin từ tin nhắn đặt tiệc (dữ liệu giả lập), khung Python:</strong></p>
<pre><code>schema = {
  "type": "object",
  "properties": {
    "event_date": {"type": "string", "description": "YYYY-MM-DD"},
    "guest_count": {"type": "integer"},
    "event_type": {"type": "string", "enum": ["wedding", "birthday", "company", "other"]},
    "needs_human": {"type": "boolean"}
  },
  "required": ["event_date", "guest_count", "event_type", "needs_human"],
  "additionalProperties": False
}
resp = client.messages.create(
    model=MODEL,               # lấy tên model hiện hành từ tài liệu chính thức
    max_tokens=512,
    messages=[{"role": "user", "content": "Trích thông tin: " + anonymized_text}],
    output_config={"format": {"type": "json_schema", "schema": schema}},
)
if resp.stop_reason in ("refusal", "max_tokens"):
    send_to_human_queue(anonymized_text)
else:
    data = json.loads(next(b.text for b in resp.content if b.type == "text"))
    validate_business_rules(data)   # ngày hợp lệ, số khách trong sức chứa…</code></pre>
<p>AI chỉ trích thông tin; báo giá, xác nhận đặt chỗ vẫn do người làm (nguyên tắc marketing của dự án).</p>
`,
      mistakes: [
        "Để khóa API trong code phía trình duyệt hoặc Apps Script công khai.",
        "Tin JSON đúng schema là đúng nghiệp vụ.",
        "Bỏ qua stop_reason, dùng đầu ra bị cắt dở.",
        "Ghi cứng tên model và giá từ một bài blog cũ.",
        "Gửi tên, số điện thoại khách thật vào API khi chưa ẩn danh."
      ],
      quiz: [
        { q: "Trong tool use, ai thực sự chạy client tool?", options: ["Model", "App của bạn", "Trình duyệt người dùng tự động", "Không ai"], answer: 1, explain: "Model chỉ trả về yêu cầu tool_use; app chạy rồi gửi tool_result." },
        { q: "Structured outputs đảm bảo điều gì?", options: ["Thông tin đúng sự thật", "JSON hợp lệ, đúng kiểu, đủ trường bắt buộc", "Không bao giờ từ chối", "Miễn phí"], answer: 1, explain: "Đúng hình dạng, không đảm bảo đúng nghiệp vụ." },
        { q: "stop_reason là max_tokens nghĩa là gì?", options: ["Thành công", "Đầu ra có thể bị cắt dở, cần xử lý", "Model gọi tool", "Model từ chối"], answer: 1, explain: "Retry với giới hạn cao hơn hoặc chuyển người xử lý." }
      ]
    },

    /* ---------------------------------------------------------------- C0.8 */
    {
      id: "c0-8",
      keypoints: [
        "Chọn công cụ theo việc, không theo sở thích: Sheets + Apps Script cho nhóm nhỏ quanh Google; Firebase/Supabase cho app nhiều người ghi; n8n cho nối dịch vụ; Python cho xử lý dữ liệu; SQL cho báo cáo.",
        "Ranh giới đổi công cụ: chạm hạn mức thường xuyên, nhiều người ghi đồng thời, cần phân quyền chi tiết, cần audit trail.",
        "Thứ tự học gợi ý cho mục tiêu nghề: SQL L2 → JavaScript L2 → Firebase L2 → n8n L2 → AI API L2 → Python L2 → nâng dần lên L3 qua dự án thật.",
        "L3 không học riêng được: chỉ đạt khi làm trọn một dự án có an toàn, kiểm thử, bàn giao.",
        "Mỗi công cụ ghi lại bằng chứng: repo, ảnh chụp, mô tả bài toán và kết quả, cho portfolio freelance."
      ],
      title: "Chọn công cụ theo việc và lộ trình L1–L3",
      minutes: 25,
      level: "Essential",
      prereq: ["c0-1", "c0-4", "c0-5", "c0-6"],
      sources: ["gas-quotas", "n8n-choose", "n8n-code", "fs-rules", "fb-emu"],
      problem: "Khách mô tả bài toán; bạn phải chọn công cụ trong buổi đầu. Chọn quá nhẹ (Sheets cho 10 người ghi đồng thời) thì vài tháng sau vỡ; chọn quá nặng (backend riêng cho một báo cáo tháng) thì tốn tiền khách. Bài này gom bảy bài trước thành một bảng tra.",
      concepts: [
        { term: "Fit-for-purpose", vi: "Vừa với mục đích", def: "Công cụ đủ cho nhu cầu hiện tại và gần, không thừa không thiếu." },
        { term: "Migration path", vi: "Đường chuyển đổi", def: "Kế hoạch chuyển sang công cụ mạnh hơn khi vượt ngưỡng." },
        { term: "Portfolio", vi: "Hồ sơ năng lực", def: "Tập dự án có mô tả bài toán, cách làm, kết quả để chứng minh kỹ năng." }
      ],
      body: `
<p>Đi chợ thì xe máy, chở hàng thì xe tải, không ai lấy xe tải đi chợ hay chở 2 tấn hàng bằng xe máy. Và khi việc buôn lớn lên, người ta biết lúc nào phải đổi xe.</p>

<h3>Những ràng buộc đã kiểm chứng</h3>
<ul>
  <li>Apps Script: mỗi lần chạy tối đa 6 phút; tổng thời gian trigger mỗi ngày có hạn (90 phút với tài khoản thường) [[gas-quotas]].</li>
  <li>n8n: tự host mất thời gian cài và tự bảo trì [[n8n-choose]]; Cloud không import được thư viện Python trong Code node [[n8n-code]].</li>
  <li>Firebase: rules lo kiểm soát truy cập khi client gọi thẳng; Admin SDK bỏ qua rules [[fs-rules]]; có emulator để thử an toàn [[fb-emu]].</li>
</ul>

<div class="practice">
<h4>Bảng chọn công cụ theo loại việc</h4>
<div class="table-wrap"><table>
<thead><tr><th>Loại việc</th><th>Bắt đầu với</th><th>Đổi khi</th><th>Đổi sang</th></tr></thead>
<tbody>
<tr><td>Bảng tính dùng chung, tự động hóa nhỏ quanh Google</td><td>Sheets + Apps Script</td><td>Chạm 6 phút thường xuyên; nhiều người ghi cùng lúc; cần phân quyền theo dòng</td><td>Database + app (Firebase/Supabase)</td></tr>
<tr><td>App nghiệp vụ nhiều người dùng (app đơn hàng, kho, công nợ)</td><td>Firebase hoặc Supabase</td><td>Logic phức tạp phía server; tích hợp nhiều hệ thống</td><td>Thêm backend/Functions</td></tr>
<tr><td>Nối nhiều dịch vụ, lên lịch, thông báo</td><td>n8n Cloud hoặc tự host</td><td>Luồng thành nghiệp vụ cốt lõi, cần kiểm thử chặt</td><td>Code backend có test</td></tr>
<tr><td>Làm sạch, gộp, phân tích dữ liệu</td><td>Python + pandas</td><td>Chạy định kỳ cho nhiều người</td><td>Lên lịch chạy + database</td></tr>
<tr><td>Báo cáo, dashboard</td><td>SQL + công cụ báo cáo</td><td>Dữ liệu từ nhiều nguồn lớn dần</td><td>Kho dữ liệu riêng cho báo cáo</td></tr>
<tr><td>Đọc hiểu văn bản, phân loại, trích xuất</td><td>AI API + structured outputs + người duyệt</td><td>Quy tắc đã ổn định, đếm được</td><td>Quy tắc cố định (rẻ, chắc hơn)</td></tr>
</tbody></table></div>

<h4>Lộ trình gợi ý cho mục tiêu AI product / automation</h4>
<ol>
  <li><strong>SQL L2:</strong> lợi thế sẵn có; báo cáo cho doanh nghiệp gia đình.</li>
  <li><strong>JavaScript L2:</strong> tự đọc và sửa app đơn hàng, Apps Script.</li>
  <li><strong>Firebase L2:</strong> rules, transaction, emulator, hoàn thành cổng an toàn của app đơn hàng.</li>
  <li><strong>n8n L2:</strong> luồng marketing duyệt → lên lịch.</li>
  <li><strong>AI API L2:</strong> trích xuất có schema + người duyệt.</li>
  <li><strong>Python L2:</strong> báo cáo, đối soát tự động.</li>
  <li><strong>L3:</strong> đạt dần qua từng dự án hoàn chỉnh; ghi thành case study.</li>
</ol>
<p>Học just-in-time: công cụ nào phục vụ task đang làm trong sổ tiến độ thì học công cụ đó trước, lộ trình trên chỉ là thứ tự mặc định.</p>

<h4>Bằng chứng cho portfolio</h4>
<p>Mỗi lần đạt L2 một công cụ: một trang ngắn gồm bài toán, vì sao chọn công cụ này, kiến trúc một hình, kết quả đo được (ví dụ thời gian xuất hóa đơn giảm từ X xuống Y), điều sẽ làm khác. Dữ liệu trong ảnh chụp phải ẩn danh.</p>
</div>
`,
      example: `
<p><strong>Ba bài toán, ba lựa chọn:</strong></p>
<ul>
  <li><strong>Quán cafe 2 nhân viên muốn tổng hợp doanh thu cuối ngày gửi chủ:</strong> Google Form/Sheets + Apps Script gửi email tổng hợp. Rẻ, đủ.</li>
  <li><strong>Đại lý nông sản 8 người cùng nhập đơn, cần công nợ chính xác:</strong> app trên Firebase/Supabase có rules, transaction, soft delete. Sheets sẽ vỡ khi nhiều người ghi.</li>
  <li><strong>Hội trường tiệc cưới muốn gom tin nhắn hỏi giá từ nhiều kênh:</strong> n8n gom tin + AI trích ngày, số khách theo schema + người trả lời khách. AI không tự báo giá.</li>
</ul>
`,
      templates: [
        { title: "Phiếu tự đánh giá công cụ L1–L3", text: `Công cụ: ____________   Ngày đánh giá: ____/____/______

Cấp hiện tại: L1 / L2 / L3
Bằng chứng (repo, ảnh chụp đã ẩn danh, link):
-
Việc làm được không cần AI viết hộ:
-
Việc còn phải nhờ AI và chưa tự giải thích được:
-
Bài trong sblib cần ôn:
Task trong sổ tiến độ sẽ dùng công cụ này:
Mục tiêu cấp tiếp theo + ngày dự kiến: ` },
        { title: "Ghi chú chọn công cụ cho một dự án", text: `Dự án: ____________

Bài toán (1 câu):
Số người dùng / số người ghi đồng thời:
Khối lượng (giao dịch/ngày, file/tháng):
Dữ liệu nhạy cảm? (tiền, công nợ, thông tin khách):
Khách đang dùng công cụ gì:

Chọn: ____________
Vì sao (gắn với các số ở trên):
Giới hạn đã kiểm trên tài liệu chính thức (ghi link + ngày kiểm):
Ngưỡng phải đổi công cụ:
Đổi sang gì nếu vượt ngưỡng:
Chi phí ước tính hằng tháng (nguồn giá + ngày kiểm):` }
      ],
      mistakes: [
        "Chọn công cụ quen tay thay vì vừa với bài toán.",
        "Không nói trước với khách ngưỡng phải đổi công cụ.",
        "Học dàn trải cả bảy công cụ cùng lúc.",
        "Nghĩ L3 đạt được bằng khóa học, không cần dự án."
      ],
      quiz: [
        { q: "Dấu hiệu nên chuyển từ Sheets + Apps Script sang database + app là gì?", options: ["Có hơn 1 sheet", "Thường xuyên chạm giới hạn 6 phút, nhiều người ghi cùng lúc, cần phân quyền chi tiết", "Muốn đổi màu", "Có biểu đồ"], answer: 1, explain: "Đó là các ngưỡng vượt khả năng của nền tảng." },
        { q: "Khi một bài toán AI đã có quy tắc ổn định, đếm được, nên làm gì?", options: ["Dùng model lớn hơn", "Chuyển sang quy tắc cố định", "Bỏ người duyệt", "Thêm agent"], answer: 1, explain: "Quy tắc cố định rẻ và chắc hơn (A3.2)." },
        { q: "Cấp L3 đạt được thế nào?", options: ["Học xong một khóa", "Làm trọn dự án có an toàn, kiểm thử, bàn giao", "Đọc tài liệu", "Xem video"], answer: 1, explain: "L3 là năng lực làm cho khách, chỉ chứng minh qua dự án." }
      ]
    },
    /* ---------------------------------------------------------------- C0.9 */
    {
      id: "c0-9",
      keypoints: [
        "Excel và Google Sheets chung phần lớn hàm (SUMIFS, COUNTIFS, XLOOKUP, FILTER, SORT, UNIQUE), nhưng khác ở chi tiết: một công thức chép qua lại có thể ra kết quả khác hoặc lỗi.",
        "XLOOKUP thay VLOOKUP: chọn cột tìm và cột trả riêng, có sẵn giá trị khi không tìm thấy, mặc định khớp chính xác. Excel 2016/2019 không có XLOOKUP.",
        "FILTER: Excel có tham số thứ 3 là giá trị khi rỗng (thiếu thì #CALC!); Sheets coi tham số thứ 3 trở đi là điều kiện tiếp theo và trả #N/A khi rỗng.",
        "Chỉ Sheets có: QUERY (truy vấn kiểu SQL), IMPORTRANGE (lấy dữ liệu file khác, phải cho phép truy cập lần đầu), ARRAYFORMULA.",
        "SUMIFS đặt cột cần cộng ở ĐẦU, SUMIF đặt ở CUỐI: lỗi chép công thức hay gặp."
      ],
      title: "Excel và Google Sheets",
      minutes: 30,
      level: "Essential",
      prereq: ["c0-1"],
      sources: ["ms-xlookup", "gs-xlookup", "ms-filter", "gs-filter", "ms-sumifs", "gs-query", "gs-arrayformula", "gs-importrange"],
      problem: "Kế toán làm việc bằng Excel và nhập vào Vacom; tool hóa đơn chạy trên Google Sheets với Apps Script. Bạn sẽ liên tục chép công thức qua lại giữa hai bên. Phần lớn hàm giống nhau, nhưng vài chỗ khác nhỏ đủ làm báo cáo sai mà không báo lỗi. Bài này tập trung vào các hàm dùng nhiều nhất cho báo cáo bán hàng, công nợ và các chỗ hai bên khác nhau.",
      concepts: [
        { term: "Lookup", vi: "Tra cứu", def: "Tìm một giá trị trong bảng và trả giá trị tương ứng ở cột khác." },
        { term: "Criteria", vi: "Điều kiện", def: "Quy tắc chọn dòng trong SUMIFS, COUNTIFS…" },
        { term: "Dynamic array / Spill", vi: "Mảng động / Tràn", def: "Một công thức trả nhiều ô, kết quả tự tràn xuống các ô bên dưới." },
        { term: "Wildcard", vi: "Ký tự đại diện", def: "* thay cho nhiều ký tự, ? thay cho một ký tự trong điều kiện." },
        { term: "Locale", vi: "Cài đặt vùng", def: "Quy định dấu thập phân, dấu ngăn tham số, định dạng ngày theo quốc gia." }
      ],
      body: `
<p>Excel và Google Sheets giống <strong>hai chiếc xe cùng hãng khác đời</strong>: lái được cả hai, phần lớn nút ở cùng chỗ, nhưng vài nút đổi vị trí hoặc đổi chức năng. Lái quen xe này sang xe kia, chính mấy nút đó gây sự cố.</p>

<h3>Tra cứu: XLOOKUP</h3>
<ul>
  <li>Excel: <code>XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])</code>. Không tìm thấy mặc định trả <code>#N/A</code>; <code>match_mode</code> mặc định 0 là khớp chính xác. Có trong Excel cho Microsoft 365, 2024, 2021; <strong>không có trong Excel 2016 và 2019</strong>. So với VLOOKUP: cột trả có thể nằm bên trái cột tìm, có sẵn tham số khi không tìm thấy, không phụ thuộc số thứ tự cột nên chèn, xóa cột ít làm hỏng công thức [[ms-xlookup]].</li>
  <li>Sheets: <code>XLOOKUP(search_key, lookup_range, result_range, missing_value, match_mode, search_mode)</code>; vùng tìm phải là <strong>một hàng hoặc một cột</strong>; mặc định khớp chính xác và trả <code>#N/A</code> khi không thấy [[gs-xlookup]].</li>
</ul>
<pre><code>=XLOOKUP(A2, DanhMuc!A:A, DanhMuc!C:C, "Chưa có mã")</code></pre>
<p>Đọc: tìm mã hàng ở A2 trong cột A của sheet DanhMuc, trả giá ở cột C; không có thì hiện "Chưa có mã".</p>

<h3>Tổng có điều kiện: SUMIFS</h3>
<p><code>SUMIFS(sum_range, criteria_range1, criteria1, ...)</code>: vùng cần cộng đứng <strong>đầu</strong>, rồi tới từng cặp vùng điều kiện và điều kiện. Microsoft cảnh báo: trong SUMIFS <code>sum_range</code> là tham số đầu tiên, còn trong SUMIF nó là tham số thứ ba. Ký tự đại diện: <code>?</code> một ký tự, <code>*</code> chuỗi ký tự bất kỳ, <code>~</code> đặt trước để tìm đúng dấu ? hoặc * [[ms-sumifs]].</p>
<pre><code>=SUMIFS(BanHang!F:F, BanHang!B:B, "KH01", BanHang!E:E, "posted")</code></pre>
<p>Đọc: cộng cột F (thành tiền) của các dòng có mã khách KH01 và trạng thái posted (chứng từ đã ghi).</p>

<h3>Lọc: FILTER (chỗ khác nhau quan trọng)</h3>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Excel</th><th>Google Sheets</th></tr></thead>
<tbody>
<tr><td>Cú pháp</td><td><code>FILTER(array, include, [if_empty])</code></td><td><code>FILTER(range, condition1, [condition2, ...])</code></td></tr>
<tr><td>Tham số thứ 3</td><td>Giá trị trả khi không có dòng nào</td><td>Điều kiện thứ hai</td></tr>
<tr><td>Không có dòng nào thỏa</td><td><code>#CALC!</code> nếu không ghi if_empty</td><td><code>#N/A</code></td></tr>
<tr><td>Kết quả</td><td>Tràn ra các ô lân cận, tự đổi kích thước</td><td>Tràn ra các ô lân cận</td></tr>
</tbody></table></div>
<p>Nguồn: Microsoft [[ms-filter]]; Google: điều kiện phải dài bằng đúng vùng dữ liệu, chỉ lọc theo hàng hoặc theo cột mỗi lần, không thấy giá trị nào thì trả #N/A [[gs-filter]]. Hệ quả: <code>=FILTER(A2:E, E2:E=\"posted\", \"Không có\")</code> chạy đúng trong Excel nhưng sai trong Sheets.</p>

<h3>Chỉ có ở Google Sheets</h3>
<ul>
  <li><strong>QUERY</strong>: <code>QUERY(data, query, [headers])</code>, viết truy vấn bằng Google Visualization API Query Language với các mệnh đề như <code>select</code>, <code>where</code>, <code>group by</code>, <code>pivot</code>, <code>order by</code>. Mỗi cột nên chứa một kiểu dữ liệu; cột trộn kiểu thì kiểu chiếm đa số thắng, giá trị kiểu khác bị coi là rỗng [[gs-query]]. Đây là chỗ báo cáo \"thiếu số\" hay gặp khi cột số có lẫn chữ.</li>
  <li><strong>ARRAYFORMULA</strong>: cho một công thức trả kết quả trên nhiều hàng, cột, và cho hàm thường làm việc trên mảng, ví dụ <code>ARRAYFORMULA(A1:C1+A2:C2)</code> [[gs-arrayformula]].</li>
  <li><strong>IMPORTRANGE</strong>: <code>IMPORTRANGE(spreadsheet_url, range_string)</code>. Lần đầu phải cấp quyền (bấm Allow Access, hoặc xin quyền chủ file nguồn). Sau khi cấp, <strong>bất kỳ người sửa nào của file đích</strong> đều lấy được mọi phần của file nguồn; mỗi lần lấy tối đa 10MB; nên giới hạn vùng lấy hoặc tóm tắt ở file nguồn [[gs-importrange]].</li>
</ul>

<div class="practice">
<h4>Ba cấp tự đánh giá</h4>
<div class="table-wrap"><table>
<thead><tr><th>Cấp</th><th>Làm được</th></tr></thead>
<tbody>
<tr><td>L1</td><td>SUMIFS, COUNTIFS, XLOOKUP, IFERROR có chủ đích; PivotTable; định dạng số, ngày đúng.</td></tr>
<tr><td>L2</td><td>Bảng dữ liệu sạch (một dòng một giao dịch, mỗi cột một kiểu); FILTER, SORT, UNIQUE; QUERY trong Sheets; đối chiếu tổng giữa các sheet; biết chỗ công thức không chuyển được giữa hai bên.</td></tr>
<tr><td>L3</td><td>Thiết kế file nhập liệu cho người khác dùng (khóa ô, kiểm tra dữ liệu nhập); file xuất đúng mẫu import của phần mềm kế toán; biết khi nào chuyển sang database (C0.8).</td></tr>
</tbody></table></div>
<h4>Lỗi chép công thức qua lại hay gặp</h4>
<ul>
  <li>Dấu ngăn tham số: tùy cài đặt vùng, có máy dùng dấu phẩy, có máy dùng dấu chấm phẩy.</li>
  <li>Dấu thập phân và định dạng ngày khác nhau theo cài đặt vùng: \"01/11\" là 1 tháng 11 hay 11 tháng 1.</li>
  <li>Số lưu dạng chữ (có khoảng trắng, dấu chấm phân cách): SUMIFS bỏ qua, XLOOKUP không thấy.</li>
  <li>Mở file Excel có XLOOKUP trên máy Excel 2016/2019: công thức lỗi.</li>
</ul>
<p>Cú pháp nhanh của các hàm trên có trong <a href="#bang-tra/sheets">Bảng tra công cụ › Excel và Google Sheets</a>.</p>
</div>
`,
      example: `
<p><strong>Bài tập đọc: báo cáo công nợ trên Google Sheets, có 3 vấn đề.</strong></p>
<pre><code>B2: =SUMIF(GiaoDich!F:F, A2, GiaoDich!B:B)
C2: =VLOOKUP(A2, KhachHang!B:D, 1, TRUE)
D2: =FILTER(GiaoDich!A:G, GiaoDich!B:B=A2, "Không có giao dịch")</code></pre>
<p><em>Đáp án:</em> (1) SUMIF: vùng điều kiện đứng đầu, vùng cộng đứng cuối. Ở đây đang tìm mã khách trong cột F (tiền) và cộng cột B (mã): sai thứ tự. Dùng <code>=SUMIFS(GiaoDich!F:F, GiaoDich!B:B, A2)</code>, thêm điều kiện chỉ lấy chứng từ đã ghi. (2) VLOOKUP với <code>TRUE</code> là khớp gần đúng, trả nhầm khách; và chỉ số cột 1 trả lại chính mã. Dùng XLOOKUP. (3) Trong Sheets, \"Không có giao dịch\" bị hiểu là điều kiện thứ hai, không phải giá trị khi rỗng; bọc <code>IFERROR(FILTER(...), \"Không có giao dịch\")</code> nếu muốn.</p>
`,
      mistakes: [
        "Chép công thức FILTER từ Excel sang Sheets giữ nguyên tham số thứ 3.",
        "Nhầm thứ tự tham số giữa SUMIF và SUMIFS.",
        "VLOOKUP thiếu FALSE, khớp gần đúng.",
        "Cột số có lẫn chữ, QUERY và SUMIFS bỏ qua.",
        "Dùng IMPORTRANGE từ file chứa dữ liệu nhạy cảm mà không nghĩ ai sửa được file đích."
      ],
      quiz: [
        { q: "Excel 2019 có hàm XLOOKUP không?", options: ["Có", "Không; có từ Excel 2021, 2024 và Microsoft 365", "Chỉ trên Mac", "Chỉ khi bật add-in"], answer: 1, explain: "XLOOKUP is not available in Excel 2016 and Excel 2019." },
        { q: "Trong Google Sheets, =FILTER(A2:E, E2:E=\"posted\", \"Không có\") làm gì với \"Không có\"?", options: ["Trả khi rỗng", "Coi là điều kiện thứ hai, gây lỗi hoặc sai", "Bỏ qua", "Đổi tên cột"], answer: 1, explain: "Sheets: tham số thứ 3 trở đi là condition." },
        { q: "Trong SUMIFS, vùng cần cộng ở vị trí nào?", options: ["Cuối cùng", "Đầu tiên", "Thứ hai", "Tùy ý"], answer: 1, explain: "Ngược với SUMIF." },
        { q: "Hàm nào chỉ có ở Google Sheets?", options: ["SUMIFS", "XLOOKUP", "QUERY", "FILTER"], answer: 2, explain: "QUERY, IMPORTRANGE, ARRAYFORMULA là của Sheets." }
      ]
    }
  ]
});
