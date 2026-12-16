/* Module C2 — Đọc từng ngôn ngữ
   Nguồn kiểm tra ngày 18/11/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn. */
LMS.addModule({
  id: "c2",
  code: "C2",
  title: "Đọc từng ngôn ngữ",
  intro: "C1 dạy ý tưởng chung; C2 đi vào từng ngôn ngữ bạn gặp trong dự án: HTML, CSS, JavaScript trên trình duyệt, Python cho dữ liệu, SQL và Firestore Security Rules. Mỗi bài: đọc cấu trúc cơ bản, các mẫu hay gặp trong code app đơn hàng hoặc báo cáo, và những chỗ thường sai hoặc nguy hiểm khi đọc lại code do AI viết.",
  checked: "18/11/2026",

  sources: {
    "mdn-html": { title: "Basic HTML syntax", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax" },
    "mdn-formval": { title: "Client-side form validation", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation" },
    "mdn-css": { title: "What is CSS?", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/What_is_CSS" },
    "mdn-cascade": { title: "Handling conflicts (cascade, specificity, inheritance)", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Handling_conflicts" },
    "mdn-box": { title: "The box model", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model" },
    "mdn-dom": { title: "DOM scripting introduction", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting" },
    "mdn-events": { title: "Introduction to events", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events" },
    "mdn-promises": { title: "How to use promises", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Promises" },
    "mdn-innerhtml": { title: "Element: innerHTML property", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML" },
    "py-io": { title: "Input and Output", publisher: "Python Software Foundation", url: "https://docs.python.org/3/tutorial/inputoutput.html" },
    "pandas-start": { title: "pandas: Getting started", publisher: "pandas (PyData)", url: "https://pandas.pydata.org/docs/getting_started/index.html" },
    "pg-select": { title: "SELECT", publisher: "PostgreSQL Documentation", url: "https://www.postgresql.org/docs/current/sql-select.html" },
    "pg-join": { title: "Joins Between Tables", publisher: "PostgreSQL Documentation", url: "https://www.postgresql.org/docs/current/tutorial-join.html" },
    "pg-agg": { title: "Aggregate Functions", publisher: "PostgreSQL Documentation", url: "https://www.postgresql.org/docs/current/tutorial-agg.html" },
    "pg-null": { title: "Comparison Functions and Operators", publisher: "PostgreSQL Documentation", url: "https://www.postgresql.org/docs/current/functions-comparison.html" },
    "pg-delete": { title: "Deletions", publisher: "PostgreSQL Documentation", url: "https://www.postgresql.org/docs/current/tutorial-delete.html" },
    "fs-structure": { title: "Structuring Cloud Firestore Security Rules", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/firestore/security/rules-structure" },
    "fs-conditions": { title: "Writing conditions for Cloud Firestore Security Rules", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/firestore/security/rules-conditions" }
  },

  lessons: [
    /* ---------------------------------------------------------------- C2.1 */
    {
      id: "c2-1",
      keypoints: [
        "Phần tử HTML = thẻ mở + nội dung + thẻ đóng: <p>Chữ</p>. Thuộc tính viết trong thẻ mở dạng ten=\"gia_tri\": class, id, href, type.",
        "Thẻ phải đóng đúng thứ tự, không được chồng chéo; thẻ rỗng như <img>, <br>, <input> không có thẻ đóng.",
        "Khung trang: <!doctype html>, <html>, <head> (thông tin, CSS, tiêu đề; người dùng không thấy), <body> (mọi thứ hiển thị).",
        "Form: required, min, max, pattern, type=\"number\"… cho trình duyệt kiểm tra; nhưng kiểm tra phía trình duyệt rất dễ vượt qua, không phải biện pháp bảo mật.",
        "Ký tự đặc biệt < > & \" ' hiển thị dưới dạng chữ phải viết bằng mã (&lt; &gt; &amp;…)."
      ],
      title: "HTML: đọc cấu trúc trang và form",
      minutes: 30,
      level: "Essential",
      prereq: ["c1-1"],
      sources: ["mdn-html", "mdn-formval"],
      problem: "App đơn hàng là một file HTML. Lỗi \"bấm nút không có gì xảy ra\", \"ô số lượng cho nhập chữ\", \"màn hình vỡ bố cục\" thường bắt đầu từ HTML: thiếu thẻ đóng, sai id, form thiếu ràng buộc. Đây là phần dễ đọc nhất và là chỗ bạn tự sửa được lỗi hiển thị đơn giản.",
      concepts: [
        { term: "Element / Tag", vi: "Phần tử / Thẻ", def: "Một khối nội dung có thẻ mở và thẻ đóng, ví dụ <p>…</p>." },
        { term: "Attribute", vi: "Thuộc tính", def: "Thông tin bổ sung trong thẻ mở, dạng ten=\"gia_tri\"." },
        { term: "id / class", vi: "Định danh / Lớp", def: "id đặt tên duy nhất cho một phần tử; class gán nhóm cho nhiều phần tử, để CSS và JavaScript tìm tới." },
        { term: "Nesting", vi: "Lồng nhau", def: "Phần tử nằm trong phần tử khác." },
        { term: "Void element", vi: "Phần tử rỗng", def: "Thẻ đơn không chứa nội dung: <img>, <br>, <input>." },
        { term: "Form validation", vi: "Kiểm tra dữ liệu form", def: "Kiểm tra giá trị nhập trước khi gửi." }
      ],
      body: `
<p>HTML giống <strong>bộ khung nhà và các phòng có biển tên</strong>: \"Phòng khách\", \"Bếp\". Biển tên (id, class) để thợ sơn (CSS) và thợ điện (JavaScript) biết làm việc ở phòng nào. Đặt sai biển tên thì thợ đi nhầm phòng.</p>

<h3>Giải phẫu một phần tử</h3>
<pre><code>&lt;p class="note" id="total-label"&gt;Tổng tiền&lt;/p&gt;
 │   └──── thuộc tính ────────┘  └ nội dung ┘ └ thẻ đóng</code></pre>
<ul>
  <li>Phần tử gồm thẻ mở, nội dung, thẻ đóng (thêm dấu <code>/</code>). <strong>Quên thẻ đóng</strong> là lỗi người mới hay gặp và gây kết quả lạ [[mdn-html]].</li>
  <li>Thuộc tính thêm thông tin, dạng <code>ten=\"gia_tri\"</code>. <code>class</code> là tên để CSS hoặc JavaScript nhắm tới. Luôn đặt giá trị trong nháy: <code>title=The Mozilla homepage</code> không có nháy sẽ bị hiểu sai [[mdn-html]].</li>
  <li>Thẻ phải <strong>đóng theo thứ tự ngược lúc mở</strong>, không được chồng chéo; nếu sai, trình duyệt phải đoán ý bạn [[mdn-html]].</li>
  <li>Phần tử rỗng như <code>&lt;br&gt;</code>, <code>&lt;img&gt;</code> không chứa nội dung, không có thẻ đóng. Thuộc tính đúng/sai như <code>disabled</code>: có mặt là bật [[mdn-html]].</li>
</ul>

<h3>Khung một trang</h3>
<pre><code>&lt;!doctype html&gt;
&lt;html lang="vi"&gt;
  &lt;head&gt;
    &lt;meta charset="utf-8" /&gt;
    &lt;title&gt;Sổ bán hàng&lt;/title&gt;
    &lt;link rel="stylesheet" href="style.css" /&gt;
  &lt;/head&gt;
  &lt;body&gt;
    ... mọi thứ hiển thị ...
    &lt;script src="app.js"&gt;&lt;/script&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre>
<p><code>&lt;head&gt;</code> chứa thông tin người dùng không thấy như metadata, CSS, tiêu đề; <code>&lt;meta charset=\"utf-8\"&gt;</code> đặt bảng mã (không có lý do gì để bỏ); <code>&lt;body&gt;</code> chứa <em>toàn bộ</em> nội dung hiển thị [[mdn-html]]. Tiếng Việt bị lỗi font hiển thị kiểu \"Ã¡\": kiểm dòng charset đầu tiên.</p>
<p>Ký tự <code>&lt;</code>, <code>&gt;</code>, <code>\"</code>, <code>'</code>, <code>&amp;</code> là một phần cú pháp HTML; muốn hiện chúng dưới dạng chữ phải dùng mã bắt đầu bằng <code>&amp;</code> và kết thúc bằng <code>;</code>, ví dụ <code>&amp;lt;</code> [[mdn-html]].</p>

<h3>Form và kiểm tra dữ liệu</h3>
<pre><code>&lt;form id="order-form"&gt;
  &lt;label for="qty"&gt;Số lượng (kg)&lt;/label&gt;
  &lt;input id="qty" name="qty" type="number" min="0" step="0.1" required /&gt;
  &lt;label for="phone"&gt;SĐT&lt;/label&gt;
  &lt;input id="phone" name="phone" pattern="0[0-9]{9}" /&gt;
  &lt;button type="submit"&gt;Lưu đơn&lt;/button&gt;
&lt;/form&gt;</code></pre>
<ul>
  <li>Thuộc tính kiểm tra có sẵn: <code>required</code> (bắt buộc), <code>minlength/maxlength</code>, <code>min/max/step</code> cho số, <code>type</code> (email, number…), <code>pattern</code> (biểu thức mẫu). <code>step</code> mặc định là 1, nên số lẻ như 3.2 sẽ bị coi là sai nếu không đặt step [[mdn-formval]].</li>
  <li><strong>Cảnh báo của MDN</strong>: kiểm tra phía trình duyệt <strong>không phải biện pháp bảo mật đầy đủ</strong>, vì quá dễ vượt qua; phải kiểm tra lại phía server; không bao giờ tin dữ liệu từ trình duyệt gửi lên, kẻ xấu có thể sửa request [[mdn-formval]].</li>
</ul>

<div class="practice">
<h4>Với app đơn hàng dùng Firestore</h4>
<p>\"Phía server\" ở đây chính là <strong>Security Rules</strong> (C2.6): rules phải chặn số âm, sai kiểu, sai người tạo, dù form đã chặn rồi. Form chỉ để người dùng nhập đúng dễ hơn.</p>
<h4>Khi đọc HTML, kiểm nhanh</h4>
<ul>
  <li>id có bị trùng không (hai phần tử cùng id, JavaScript chỉ lấy được cái đầu).</li>
  <li><code>label for</code> khớp <code>id</code> của ô nhập chưa (B5.6 accessibility).</li>
  <li>Ô số tiền, số lượng có <code>type=\"number\"</code>, <code>min</code>, <code>step</code> hợp nghiệp vụ chưa (cân lẻ thì step 0.1 hoặc 0.01).</li>
  <li>Nút trong form mặc định là nút gửi form: nút không định gửi phải có <code>type=\"button\"</code>.</li>
</ul>
</div>
`,
      example: `
<p><strong>Bài tập đọc: tìm 4 chỗ sai.</strong></p>
<pre><code>&lt;div class="cart"&gt;
  &lt;p&gt;Khách: &lt;strong&gt;Khách lẻ&lt;/p&gt;&lt;/strong&gt;
  &lt;input id="qty" type="number" min="0"&gt;
  &lt;input id="qty" type="number" min="0"&gt;
  &lt;button&gt;Xóa dòng&lt;/button&gt;
&lt;/div&gt;</code></pre>
<p><em>Đáp án:</em> (1) <code>&lt;/p&gt;&lt;/strong&gt;</code> đóng sai thứ tự, phải là <code>&lt;/strong&gt;&lt;/p&gt;</code>. (2) Hai ô cùng <code>id=\"qty\"</code>. (3) Ô số lượng không có <code>step</code>: nhập 1.5 kg bị coi là không hợp lệ. (4) Nếu khối này nằm trong một form, nút \"Xóa dòng\" không có <code>type=\"button\"</code> sẽ gửi form. Thêm nữa: không có <code>label</code> cho ô nhập.</p>
`,
      mistakes: [
        "Quên thẻ đóng hoặc đóng sai thứ tự.",
        "Trùng id giữa các phần tử.",
        "Tin rằng required/min/pattern trên form là đủ bảo vệ dữ liệu.",
        "Ô số lượng cân ký không đặt step.",
        "Nút trong form quên type=\"button\"."
      ],
      quiz: [
        { q: "Phần nào chứa mọi nội dung hiển thị trên trang?", options: ["<head>", "<body>", "<meta>", "<title>"], answer: 1, explain: "<head> là thông tin người dùng không thấy." },
        { q: "Kiểm tra dữ liệu bằng thuộc tính form (required, min…) có đủ bảo mật không?", options: ["Đủ", "Không; dễ vượt qua, phải kiểm tra lại phía server (với Firestore: rules)", "Đủ nếu có pattern", "Chỉ cần với số"], answer: 1, explain: "MDN: never trust data passed from the client." },
        { q: "<input type=\"number\" min=\"0\"> có nhận 2.5 không?", options: ["Có", "Không, vì step mặc định là 1", "Chỉ trên điện thoại", "Tùy CSS"], answer: 1, explain: "Cần step=\"0.1\" hoặc phù hợp." }
      ]
    },

    /* ---------------------------------------------------------------- C2.2 */
    {
      id: "c2-2",
      keypoints: [
        "Quy tắc CSS = bộ chọn (selector) + khối khai báo { thuộc_tính: giá_trị; }.",
        "Bộ chọn: thẻ (p), class (.total), id (#cart). Hai quy tắc xung đột: cái cụ thể hơn thắng (id > class > thẻ); cụ thể bằng nhau thì cái viết sau thắng.",
        "style=\"…\" viết thẳng trong thẻ thắng mọi bộ chọn thường; !important đảo luật cascade, làm khó gỡ lỗi, chỉ dùng khi bắt buộc.",
        "Mô hình hộp: nội dung → padding → border → margin. Mặc định width chỉ tính phần nội dung; box-sizing: border-box tính cả padding và border.",
        "Phần tử block xuống dòng mới, nhận width/height; inline nằm trên dòng, bỏ qua width/height."
      ],
      title: "CSS: vì sao giao diện hiện như vậy",
      minutes: 25,
      level: "Practical",
      prereq: ["c2-1"],
      sources: ["mdn-css", "mdn-cascade", "mdn-box"],
      problem: "Bạn sửa màu nút \"Lưu đơn\" trong CSS mà nút vẫn không đổi màu; hoặc bảng tràn khỏi màn hình điện thoại. CSS hiếm khi gây mất dữ liệu, nhưng là nguồn của phần lớn \"lỗi hiển thị nhỏ\" trong app đơn hàng. Hiểu luật thắng thua của CSS là tự sửa được.",
      concepts: [
        { term: "Selector", vi: "Bộ chọn", def: "Phần chọn phần tử nào được áp kiểu." },
        { term: "Declaration", vi: "Khai báo", def: "Cặp thuộc_tính: giá_trị, ví dụ color: red." },
        { term: "Cascade", vi: "Luật xếp tầng", def: "Cách trình duyệt chọn quy tắc thắng khi nhiều quy tắc cùng áp vào một phần tử." },
        { term: "Specificity", vi: "Độ cụ thể", def: "Điểm đo mức cụ thể của bộ chọn; điểm cao thắng." },
        { term: "Inheritance", vi: "Kế thừa", def: "Một số thuộc tính (màu chữ) truyền từ phần tử cha xuống con." },
        { term: "Box model", vi: "Mô hình hộp", def: "Mỗi phần tử là một hộp gồm nội dung, padding, border, margin." }
      ],
      body: `
<p>CSS giống <strong>quy định trang phục</strong>: \"toàn công ty mặc áo xanh\" (thẻ), \"phòng kế toán mặc áo trắng\" (class), \"giám đốc mặc vest\" (id). Quy định càng cụ thể càng được ưu tiên. Hai quy định cùng mức thì cái ban hành sau có hiệu lực.</p>

<h3>Giải phẫu một quy tắc</h3>
<pre><code>.btn-save {            /* bộ chọn: mọi phần tử có class="btn-save" */
  background: #0b6e4f; /* khai báo: thuộc tính: giá trị; */
  color: white;
  padding: 8px 16px;
}</code></pre>
<p>Một quy tắc gồm <strong>bộ chọn</strong> và <strong>khối khai báo</strong> trong ngoặc nhọn; mỗi khai báo là cặp thuộc tính và giá trị, ngăn bằng dấu hai chấm. CSS có thể viết thẳng trong HTML hoặc trong file .css riêng [[mdn-css]].</p>

<h3>Ai thắng khi xung đột</h3>
<ul>
  <li><strong>Cùng độ cụ thể thì quy tắc viết sau thắng</strong> [[mdn-cascade]].</li>
  <li><strong>Độ cụ thể</strong> tính theo ba cột: id (cao nhất), class/thuộc tính/pseudo-class, thẻ. Một bộ chọn class thắng bộ chọn thẻ dù viết trước; MDN nói một triệu class cũng không thắng được một id [[mdn-cascade]].</li>
  <li>Thuộc tính <code>style=\"…\"</code> viết trong thẻ thắng mọi bộ chọn thường [[mdn-cascade]].</li>
  <li><code>!important</code> làm đảo cách cascade hoạt động; MDN khuyên đừng dùng trừ khi bắt buộc vì nó làm việc gỡ lỗi CSS rất khó [[mdn-cascade]].</li>
  <li><strong>Kế thừa</strong>: một số thuộc tính đặt ở phần tử cha truyền xuống con (như <code>color</code>), một số thì không (<code>width</code>, <code>margin</code>, <code>padding</code>, <code>border</code>) [[mdn-cascade]].</li>
</ul>

<h3>Mô hình hộp</h3>
<p>Từ trong ra ngoài: <strong>nội dung</strong> (width, height) → <strong>padding</strong> (khoảng đệm bên trong viền) → <strong>border</strong> (viền) → <strong>margin</strong> (khoảng cách với phần tử khác). Mặc định <code>width</code> chỉ tính phần nội dung, padding và viền cộng thêm vào; <code>box-sizing: border-box</code> làm width tính cả padding và viền. Phần tử <strong>block</strong> (p, h1, div) xuống dòng mới và nhận width/height; <strong>inline</strong> (span, a) nằm trên dòng, width/height không có tác dụng [[mdn-box]].</p>

<div class="practice">
<h4>Gỡ lỗi \"sửa CSS mà không thấy đổi\"</h4>
<ol>
  <li>Mở DevTools, chọn phần tử, xem tab Styles: quy tắc nào đang áp, quy tắc nào bị gạch ngang (bị thắng).</li>
  <li>Kiểm bộ chọn có trúng phần tử không (gõ đúng class? có dấu chấm?).</li>
  <li>Kiểm có quy tắc cụ thể hơn, viết sau, hoặc style trong thẻ, hoặc !important đang thắng.</li>
  <li>Kiểm cache trình duyệt (B6.2): tải lại bỏ cache.</li>
</ol>
<p>Không \"sửa\" bằng cách thêm !important khắp nơi; nhờ AI sửa lỗi CSS thì yêu cầu nó không dùng !important.</p>
</div>
`,
      example: `
<p><strong>Bài tập đọc: nút có màu gì?</strong></p>
<pre><code>&lt;button id="save" class="btn btn-save"&gt;Lưu đơn&lt;/button&gt;

button      { background: gray; }
.btn-save   { background: green; }
.btn        { background: blue; }
#save       { background: orange; }</code></pre>
<p><em>Đáp án:</em> <strong>cam</strong>: bộ chọn id cụ thể nhất. Nếu bỏ quy tắc <code>#save</code>: hai quy tắc class cùng độ cụ thể, cái viết sau (<code>.btn</code>) thắng, nút màu <strong>xanh dương</strong> dù bạn vừa sửa <code>.btn-save</code> thành xanh lá. Đây đúng là tình huống \"sửa mà không đổi\".</p>
`,
      mistakes: [
        "Sửa một quy tắc nhưng quy tắc khác cụ thể hơn hoặc viết sau đang thắng.",
        "Rải !important để ép kiểu.",
        "Quên dấu chấm trước tên class trong bộ chọn.",
        "Đặt width cho thẻ inline như span và thắc mắc vì sao không có tác dụng.",
        "Không biết width mặc định chưa gồm padding và border, bảng bị tràn."
      ],
      quiz: [
        { q: "Hai quy tắc class cùng áp vào một phần tử, cùng độ cụ thể. Cái nào thắng?", options: ["Cái viết trước", "Cái viết sau", "Ngẫu nhiên", "Cái dài hơn"], answer: 1, explain: "Equal specificity: the last one wins." },
        { q: "Bộ chọn nào cụ thể nhất?", options: ["p", ".total", "#cart", "*"], answer: 2, explain: "id > class > thẻ." },
        { q: "Mặc định, width của một hộp tính phần nào?", options: ["Cả margin", "Chỉ phần nội dung; padding và viền cộng thêm", "Nội dung + padding", "Toàn màn hình"], answer: 1, explain: "Muốn tính cả padding và viền thì dùng box-sizing: border-box." }
      ]
    },

    /* ---------------------------------------------------------------- C2.3 */
    {
      id: "c2-3",
      keypoints: [
        "DOM là cây các phần tử trang do trình duyệt tạo; JavaScript tìm phần tử bằng document.querySelector(\"bộ chọn CSS\") rồi đọc, sửa nó.",
        "Sự kiện: el.addEventListener(\"click\", hàm). Đối tượng sự kiện e: e.target là phần tử xảy ra sự kiện; e.preventDefault() chặn hành động mặc định (như gửi form).",
        "textContent đặt chữ thuần (an toàn); innerHTML phân tích chuỗi thành HTML, là đường phổ biến nhất cho tấn công XSS nếu chuỗi đến từ người dùng.",
        "Việc chờ mạng (fetch, Firestore) là bất đồng bộ: dùng await trong hàm async; quên await thì nhận Promise thay vì dữ liệu.",
        "fetch không báo lỗi khi server trả 404/500; phải tự kiểm response.ok."
      ],
      title: "JavaScript trên trình duyệt: DOM, sự kiện, bất đồng bộ",
      minutes: 30,
      level: "Essential",
      prereq: ["c2-1", "c1-6"],
      sources: ["mdn-dom", "mdn-events", "mdn-innerhtml", "mdn-promises"],
      problem: "Phần lớn code app đơn hàng có dạng: \"khi bấm nút này → đọc các ô nhập → gửi lên Firestore → vẽ lại bảng\". Đọc được ba mẫu DOM, sự kiện, bất đồng bộ là đọc được phần lớn file app.js, và nhận ra hai lỗi nguy hiểm nhất: innerHTML với dữ liệu người dùng, và quên chờ kết quả ghi.",
      concepts: [
        { term: "DOM", vi: "Mô hình đối tượng tài liệu", def: "Cây các nút (phần tử, chữ) đại diện cho trang, để JavaScript đọc và sửa." },
        { term: "querySelector", vi: "Hàm tìm phần tử", def: "Tìm phần tử đầu tiên khớp bộ chọn CSS." },
        { term: "Event listener / handler", vi: "Bộ lắng nghe / xử lý sự kiện", def: "Hàm được gọi khi sự kiện (bấm, gửi form, gõ phím) xảy ra." },
        { term: "XSS (Cross-site scripting)", vi: "Tấn công chèn mã", def: "Kẻ xấu chèn mã chạy trong trang của người khác qua dữ liệu không được làm sạch." },
        { term: "Promise", vi: "Lời hứa", def: "Đối tượng đại diện cho kết quả sẽ có trong tương lai: đang chờ, thành công, hoặc thất bại." },
        { term: "async / await", vi: "Hàm bất đồng bộ / chờ", def: "Cách viết để chờ Promise trông như code chạy tuần tự." }
      ],
      body: `
<p>DOM giống <strong>sơ đồ tổ chức</strong> của trang: html là giám đốc, body là phòng ban, mỗi nút, ô nhập là nhân viên. Sự kiện giống <strong>chuông cửa</strong>: gắn một người trực (listener), chuông reo thì người đó làm việc. Bất đồng bộ giống <strong>gọi món ở quán</strong>: gọi xong bạn không đứng chờ ở bếp, quán đưa thẻ rung (Promise), rung thì ra lấy món.</p>

<h3>DOM: tìm và sửa phần tử</h3>
<p>DOM là cấu trúc cây do trình duyệt tạo, giúp ngôn ngữ lập trình truy cập cấu trúc HTML; mỗi mục trong cây là một nút [[mdn-dom]].</p>
<pre><code>const totalEl = document.querySelector("#total");     // phần tử có id="total"
const rows = document.querySelectorAll(".cart-row");  // mọi phần tử class="cart-row"
totalEl.textContent = "350.000 đ";                    // đặt chữ
const p = document.createElement("p");                // tạo phần tử mới
p.textContent = "Đã lưu";
document.querySelector("#msg").appendChild(p);         // gắn vào trang
p.classList.add("success");                            // thêm class để CSS tô màu</code></pre>
<p><code>querySelector()</code> là cách hiện đại được khuyến nghị, dùng bộ chọn CSS; <code>querySelectorAll()</code> trả danh sách mọi phần tử khớp. MDN ưu tiên đổi kiểu qua <code>classList</code> để CSS và JavaScript tách bạch [[mdn-dom]]. Nếu không tìm thấy, querySelector trả <code>null</code>, và đọc tiếp sẽ ra lỗi \"... is null\" như ở C1.6.</p>

<h3>Sự kiện</h3>
<pre><code>const form = document.querySelector("#order-form");
form.addEventListener("submit", (e) =&gt; {
  e.preventDefault();             // chặn trình duyệt tự gửi form, tải lại trang
  saveOrder();
});</code></pre>
<ul>
  <li><code>addEventListener(loại, hàm)</code> là cách được khuyến nghị; MDN khuyên <strong>không dùng</strong> thuộc tính kiểu <code>&lt;button onclick=\"...\"&gt;</code> trong HTML vì lỗi thời [[mdn-events]].</li>
  <li>Tham số <code>e</code> (hoặc <code>event</code>, <code>evt</code>) là <strong>đối tượng sự kiện</strong>; <code>e.target</code> luôn là phần tử nơi sự kiện xảy ra; <code>preventDefault()</code> chặn hành động mặc định như gửi form [[mdn-events]].</li>
  <li>Loại sự kiện hay gặp: <code>click</code>, <code>submit</code>, <code>keydown</code>, <code>focus</code>/<code>blur</code> [[mdn-events]].</li>
</ul>

<h3>innerHTML và textContent: chỗ nguy hiểm</h3>
<p>MDN cảnh báo <code>innerHTML</code> phân tích chuỗi thành HTML, là <strong>\"injection sink\"</strong> và có lẽ là <strong>đường phổ biến nhất cho tấn công XSS</strong> khi chuỗi từ người dùng được chèn mà không làm sạch. Nó chặn thẻ <code>&lt;script&gt;</code> nhưng kẻ xấu có cách khác, ví dụ ảnh lỗi kèm <code>onerror</code> chạy mã. Khi nội dung chỉ là chữ, dùng <code>textContent</code> để nó không bị hiểu thành HTML [[mdn-innerhtml]].</p>
<pre><code>// NGUY HIỂM nếu customer.name do người dùng nhập
row.innerHTML = "&lt;td&gt;" + customer.name + "&lt;/td&gt;";

// AN TOÀN: tạo ô rồi đặt chữ
const td = document.createElement("td");
td.textContent = customer.name;
row.appendChild(td);</code></pre>

<h3>Bất đồng bộ: Promise, async, await</h3>
<ul>
  <li><code>fetch()</code> trả về ngay khi request còn đang chạy, để trang không bị đứng. Promise có ba trạng thái: <strong>đang chờ</strong>, <strong>thành công</strong> (chạy <code>.then</code>), <strong>thất bại</strong> (chạy <code>.catch</code>) [[mdn-promises]].</li>
  <li><code>await</code> dừng hàm async tới khi Promise xong, nên code đọc như tuần tự; <code>await</code> chỉ dùng trong hàm <code>async</code> (trừ khi file là module); hàm async luôn trả về Promise [[mdn-promises]].</li>
  <li><strong>Lỗi hay gặp 1</strong>: quên await, coi Promise như dữ liệu. <strong>Lỗi hay gặp 2</strong>: không kiểm <code>response.ok</code>; <code>fetch()</code> chỉ thất bại khi lỗi mạng, còn server trả 404 hay 500 vẫn tính là thành công [[mdn-promises]].</li>
</ul>
<pre><code>async function loadCustomers() {
  try {
    const res = await fetch("/api/customers");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const list = await res.json();
    renderCustomers(list);
  } catch (err) {
    showError("Không tải được danh sách khách.");
  }
}</code></pre>

<div class="practice">
<h4>Mẫu cần soi khi đọc code app đơn hàng</h4>
<ul>
  <li><code>innerHTML</code> + dữ liệu từ người dùng hoặc database (tên khách, ghi chú) → nghi XSS.</li>
  <li>Ghi Firestore (<code>addDoc</code>, <code>setDoc</code>, <code>updateDoc</code>, <code>runTransaction</code>) không có <code>await</code> → báo \"Đã lưu\" trước khi lưu xong, hoặc không biết lưu thất bại.</li>
  <li>Nút lưu không bị khóa (<code>disabled</code>) trong lúc đang ghi → bấm hai lần ra hai đơn (B7.4).</li>
  <li><code>catch</code> rỗng → lỗi bị nuốt.</li>
</ul>
</div>
`,
      example: `
<p><strong>Bài tập đọc: tìm 3 vấn đề.</strong></p>
<pre><code>document.querySelector("#save").addEventListener("click", () =&gt; {
  const note = document.querySelector("#note").value;
  addDoc(collection(db, "orders"), { note: note, total: calcTotal() });
  document.querySelector("#msg").innerHTML = "Đã lưu đơn: " + note;
});</code></pre>
<p><em>Đáp án:</em> (1) <code>addDoc</code> không có <code>await</code> và không có xử lý lỗi: \"Đã lưu đơn\" hiện ra kể cả khi ghi thất bại (ví dụ bị rules từ chối). (2) <code>innerHTML</code> chèn ghi chú do người dùng gõ → XSS; dùng <code>textContent</code>. (3) Nút không bị khóa khi đang lưu → bấm nhanh hai lần tạo hai đơn. Sửa: hàm <code>async</code>, khóa nút, <code>try { await addDoc(...) } catch</code>, mở khóa trong <code>finally</code>.</p>
`,
      mistakes: [
        "Dùng innerHTML để hiển thị dữ liệu do người dùng nhập.",
        "Quên await khi ghi database, báo thành công quá sớm.",
        "Không kiểm response.ok sau fetch.",
        "Dùng onclick=\"...\" trong HTML thay vì addEventListener.",
        "Quên e.preventDefault() khi xử lý submit, trang tải lại mất dữ liệu đang nhập."
      ],
      quiz: [
        { q: "Hiển thị tên khách do người dùng nhập, nên dùng gì?", options: ["innerHTML", "textContent", "document.write", "eval"], answer: 1, explain: "textContent không phân tích HTML, tránh XSS." },
        { q: "fetch() gặp server trả 404 thì Promise thế nào?", options: ["Thất bại (reject)", "Vẫn thành công; phải tự kiểm response.ok", "Treo mãi", "Báo lỗi cú pháp"], answer: 1, explain: "fetch chỉ reject khi lỗi mạng." },
        { q: "e.target trong hàm xử lý sự kiện là gì?", options: ["Trang web", "Phần tử nơi sự kiện xảy ra", "Server", "Biến toàn cục"], answer: 1, explain: "Theo MDN Events." },
        { q: "Quên await trước một hàm async thì nhận được gì?", options: ["Dữ liệu", "Một Promise, chưa phải dữ liệu", "Lỗi cú pháp", "null"], answer: 1, explain: "Lỗi hay gặp số 1 trong MDN." }
      ]
    },

    /* ---------------------------------------------------------------- C2.4 */
    {
      id: "c2-4",
      keypoints: [
        "Script dữ liệu thường theo mạch: import → đọc file → làm sạch → biến đổi, tổng hợp → ghi file. Đọc theo đúng mạch đó.",
        "pandas: df[\"cot\"] lấy một cột; df[df[\"qty\"] > 0] lọc dòng; groupby + agg tổng hợp; merge nối bảng như JOIN; to_excel ghi file.",
        "open(file, \"w\") XÓA nội dung file có sẵn; \"a\" ghi nối; nên dùng with open(...) để file được đóng đúng kể cả khi lỗi; ghi rõ encoding=\"utf-8\" cho tiếng Việt.",
        "f-string: f\"Tổng {total:,}\" chèn giá trị vào chuỗi; :, thêm dấu phân cách hàng nghìn.",
        "Khi đọc script: soi dòng ghi đè file, dòng xóa dữ liệu, đường dẫn ghi cứng, và chỗ bỏ dòng (dropna) có làm mất dữ liệu thật không."
      ],
      title: "Python cho dữ liệu: đọc một script báo cáo",
      minutes: 30,
      level: "Practical",
      prereq: ["c1-5", "c0-3"],
      sources: ["py-io", "pandas-start"],
      problem: "AI viết cho bạn script gộp file bán hàng tháng thành báo cáo. Nó chạy ra file Excel đẹp. Nhưng nó có bỏ sót dòng nào không, có ghi đè file gốc không, tổng có khớp không? Bài này dạy đọc một script pandas theo từng bước.",
      concepts: [
        { term: "import", vi: "Nạp thư viện", def: "Đưa thư viện (pandas, pathlib…) vào để dùng." },
        { term: "DataFrame / Series", vi: "Bảng / Cột", def: "Bảng dữ liệu của pandas / một cột của bảng." },
        { term: "Boolean indexing", vi: "Lọc bằng điều kiện", def: "Chọn các dòng thỏa điều kiện, ví dụ df[df[\"qty\"] > 0]." },
        { term: "groupby / agg", vi: "Gom nhóm / Tổng hợp", def: "Chia theo nhóm rồi tính tổng, đếm… cho từng nhóm." },
        { term: "merge", vi: "Nối bảng", def: "Ghép hai bảng theo cột chung, như JOIN trong SQL." },
        { term: "File mode", vi: "Chế độ mở file", def: "\"r\" đọc, \"w\" ghi (xóa cũ), \"a\" ghi nối." }
      ],
      body: `
<p>Một script dữ liệu giống <strong>dây chuyền sơ chế trái cây</strong>: nhận hàng (đọc file) → loại quả hỏng (làm sạch) → phân loại, cân theo nhóm (tổng hợp) → đóng thùng (ghi file). Đọc script là đi dọc dây chuyền và hỏi ở mỗi trạm: có quả tốt nào bị loại nhầm không?</p>

<h3>Đọc và ghi file</h3>
<ul>
  <li><code>open()</code> nhận tên file và chế độ: <code>'r'</code> chỉ đọc (mặc định), <code>'w'</code> chỉ ghi và <strong>file cùng tên có sẵn sẽ bị xóa</strong>, <code>'a'</code> ghi nối vào cuối [[py-io]].</li>
  <li>Nên dùng <code>with</code>: file được đóng đúng sau khi khối kết thúc, kể cả khi có lỗi; không dùng with và không đóng file thì dữ liệu ghi có thể không ghi hết xuống đĩa [[py-io]].</li>
  <li>Chế độ văn bản dùng một bảng mã; không ghi thì mặc định UTF-8 [[py-io]]. Ghi rõ <code>encoding=\"utf-8\"</code> vẫn là thói quen tốt khi có tiếng Việt.</li>
  <li><strong>f-string</strong>: thêm <code>f</code> trước chuỗi và viết biểu thức trong <code>{}</code>; có thể thêm định dạng sau dấu hai chấm, ví dụ <code>{math.pi:.3f}</code> [[py-io]].</li>
</ul>

<h3>Đọc code pandas</h3>
<p>pandas dùng cho dữ liệu dạng bảng như spreadsheet, database; bảng gọi là <code>DataFrame</code>; có hàm <code>read_*</code> để nhập (CSV, Excel, SQL…) và <code>to_*</code> để xuất; chọn, lọc dòng và cột theo điều kiện; tạo cột mới mà không cần vòng lặp; thống kê và <code>groupby</code>; nối bảng kiểu database [[pandas-start]].</p>
<div class="table-wrap"><table>
<thead><tr><th>Đoạn code</th><th>Đọc thành lời</th><th>Tương đương SQL / Excel</th></tr></thead>
<tbody>
<tr><td><code>df = pd.read_excel(\"ban_hang.xlsx\")</code></td><td>Đọc file Excel thành bảng df</td><td>Mở file</td></tr>
<tr><td><code>df[\"thanh_tien\"]</code></td><td>Lấy cột thành tiền</td><td>Chọn cột</td></tr>
<tr><td><code>df[df[\"so_luong\"] &gt; 0]</code></td><td>Giữ dòng có số lượng lớn hơn 0</td><td>WHERE so_luong &gt; 0 / Filter</td></tr>
<tr><td><code>df[\"tt\"] = df[\"sl\"] * df[\"gia\"]</code></td><td>Tạo cột mới = số lượng × giá, cho mọi dòng</td><td>Cột công thức</td></tr>
<tr><td><code>df.groupby(\"nhom\").agg(dt=(\"tt\", \"sum\"))</code></td><td>Tổng thành tiền theo từng nhóm</td><td>GROUP BY / PivotTable</td></tr>
<tr><td><code>df.merge(dm, on=\"ma_hang\", how=\"left\")</code></td><td>Nối danh mục vào theo mã hàng, giữ mọi dòng của df</td><td>LEFT JOIN / XLOOKUP</td></tr>
<tr><td><code>df.dropna(subset=[\"ma_hang\"])</code></td><td>Bỏ dòng trống mã hàng</td><td>Xóa dòng trống</td></tr>
<tr><td><code>out.to_excel(\"bao_cao.xlsx\", index=False)</code></td><td>Ghi ra file Excel (ghi đè nếu đã có)</td><td>Lưu file</td></tr>
</tbody></table></div>

<div class="practice">
<h4>Năm câu hỏi khi đọc script dữ liệu</h4>
<ol>
  <li><strong>Đọc từ đâu, ghi ra đâu?</strong> File ghi ra có trùng tên file gốc không?</li>
  <li><strong>Bỏ dòng ở đâu?</strong> (<code>dropna</code>, lọc điều kiện, <code>drop_duplicates</code>). Dòng bị bỏ có phải dữ liệu thật không? Nên in số dòng trước và sau mỗi bước.</li>
  <li><strong>Nối bảng kiểu gì?</strong> <code>how=\"inner\"</code> làm mất dòng không khớp; khóa nối trùng làm <strong>nhân dòng</strong>, tổng tiền phình to.</li>
  <li><strong>Kiểu dữ liệu đúng chưa?</strong> Cột số đọc từ Excel có thể là chữ (có dấu chấm phân cách, khoảng trắng).</li>
  <li><strong>Có bước đối chiếu không?</strong> Tổng sau xử lý = tổng nguồn?</li>
</ol>
</div>
`,
      example: `
<p><strong>Bài tập đọc: script này có 3 rủi ro.</strong></p>
<pre><code>import pandas as pd

df = pd.read_excel("data/ban_hang_t11.xlsx")
dm = pd.read_excel("data/danh_muc.xlsx")
df = df.dropna()
df = df.merge(dm, on="ma_hang")
df["thanh_tien"] = df["so_luong"] * df["don_gia"]
out = df.groupby("nhom_hang", as_index=False)["thanh_tien"].sum()
out.to_excel("data/ban_hang_t11.xlsx", index=False)
print(f"Tổng: {out['thanh_tien'].sum():,}")</code></pre>
<p><em>Đáp án:</em></p>
<ol>
  <li><code>dropna()</code> không có <code>subset</code>: bỏ mọi dòng có <em>bất kỳ</em> ô trống nào, kể cả cột ghi chú → mất dòng bán hàng thật.</li>
  <li><code>merge</code> mặc định là inner: hàng bán ra có mã chưa có trong danh mục bị mất khỏi báo cáo, không báo gì. Nếu danh mục có mã trùng thì dòng bị nhân đôi.</li>
  <li><strong>Ghi đè chính file nguồn</strong> <code>ban_hang_t11.xlsx</code>: dữ liệu chi tiết bị thay bằng bảng tổng hợp.</li>
</ol>
<p>Sửa: <code>dropna(subset=[\"ma_hang\", \"so_luong\"])</code>, <code>how=\"left\"</code> rồi liệt kê dòng thiếu danh mục, ghi ra thư mục <code>output/</code>, in tổng trước và sau để đối chiếu.</p>
`,
      mistakes: [
        "Ghi kết quả đè lên file nguồn.",
        "dropna() không chỉ định cột.",
        "merge inner làm mất dòng mà không báo.",
        "Không đối chiếu tổng trước và sau xử lý.",
        "Đường dẫn ghi cứng tới máy một người."
      ],
      quiz: [
        { q: "open(\"bao_cao.txt\", \"w\") với file đã tồn tại thì sao?", options: ["Ghi nối vào cuối", "Nội dung cũ bị xóa", "Báo lỗi", "Chỉ đọc"], answer: 1, explain: "'w' erases an existing file." },
        { q: "df[df[\"so_luong\"] > 0] làm gì?", options: ["Xóa cột so_luong", "Giữ các dòng có số lượng lớn hơn 0", "Cộng số lượng", "Sắp xếp"], answer: 1, explain: "Lọc dòng theo điều kiện, như WHERE." },
        { q: "Vì sao nên dùng with open(...)?", options: ["Chạy nhanh hơn", "File được đóng đúng kể cả khi có lỗi", "Bắt buộc với Excel", "Tự sao lưu"], answer: 1, explain: "Theo Python tutorial." }
      ]
    },

    /* ---------------------------------------------------------------- C2.5 */
    {
      id: "c2-5",
      keypoints: [
        "Thứ tự database xử lý SELECT: FROM (và JOIN) → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT. Đọc theo thứ tự này, không theo thứ tự viết.",
        "WHERE lọc dòng TRƯỚC khi gom nhóm; HAVING lọc nhóm SAU khi tính tổng. Không dùng hàm tổng hợp trong WHERE.",
        "JOIN (inner) bỏ dòng không khớp; LEFT JOIN giữ mọi dòng bảng trái, cột bảng phải để NULL khi không khớp. Khóa nối không duy nhất làm nhân dòng.",
        "So sánh với NULL bằng = luôn ra \"không biết\"; dùng IS NULL / IS NOT NULL. Không có ORDER BY thì thứ tự kết quả không được đảm bảo.",
        "DELETE / UPDATE không có WHERE tác động TOÀN BỘ bảng, không hỏi xác nhận."
      ],
      title: "SQL: đọc một truy vấn",
      minutes: 30,
      level: "Essential",
      prereq: ["c0-1", "b3-2"],
      sources: ["pg-select", "pg-agg", "pg-join", "pg-null", "pg-delete"],
      problem: "AI viết truy vấn \"doanh thu theo khách tháng 11\". Kết quả ra số, nhưng đúng không? Truy vấn SQL sai hiếm khi báo lỗi; nó trả về con số sai một cách tự tin. Đọc SQL đúng thứ tự xử lý là cách kiểm nhanh nhất.",
      concepts: [
        { term: "Clause", vi: "Mệnh đề", def: "Một phần của câu lệnh SQL: SELECT, FROM, WHERE…" },
        { term: "Logical processing order", vi: "Thứ tự xử lý logic", def: "Thứ tự database thực hiện các mệnh đề, khác thứ tự viết." },
        { term: "HAVING", vi: "Điều kiện nhóm", def: "Lọc nhóm sau khi đã tính tổng hợp." },
        { term: "LEFT JOIN", vi: "Nối trái", def: "Giữ mọi dòng bảng bên trái, kể cả không có dòng khớp bên phải." },
        { term: "NULL", vi: "Giá trị không xác định", def: "Đánh dấu dữ liệu thiếu/không biết; không bằng bất kỳ giá trị nào, kể cả NULL." },
        { term: "Alias", vi: "Bí danh", def: "Tên ngắn cho bảng hoặc cột, ví dụ orders o." }
      ],
      body: `
<p>Viết SQL giống <strong>viết phiếu yêu cầu kho</strong>: \"Lấy (SELECT) tên và tổng tiền, từ (FROM) sổ đơn, chỉ đơn tháng 11 (WHERE), gom theo khách (GROUP BY)…\". Nhưng thủ kho làm theo thứ tự khác: mở sổ trước, lọc đơn, gom nhóm, rồi mới chép ra cột bạn cần.</p>

<h3>Thứ tự xử lý</h3>
<p>Theo tài liệu PostgreSQL, SELECT được xử lý: <strong>FROM</strong> (tính các bảng, nối) → <strong>WHERE</strong> (loại dòng không thỏa) → <strong>GROUP BY / HAVING</strong> (gom nhóm, loại nhóm) → tính các cột <strong>SELECT</strong> → <strong>DISTINCT</strong> → <strong>ORDER BY</strong> → <strong>LIMIT</strong>. Không có ORDER BY thì dòng trả về theo thứ tự nào nhanh nhất với hệ thống [[pg-select]].</p>
<pre><code>SELECT   c.code, SUM(o.total) AS revenue      -- 5. chọn cột, tính tổng
FROM     orders o                              -- 1. lấy bảng đơn
JOIN     customers c ON c.id = o.customer_id   -- 1. nối bảng khách
WHERE    o.status = 'posted'                   -- 2. chỉ đơn đã ghi sổ
  AND    o.created_at &gt;= '2026-11-01'
  AND    o.created_at &lt;  '2026-12-01'
GROUP BY c.code                                -- 3. gom theo khách
HAVING   SUM(o.total) &gt; 10000000               -- 4. chỉ giữ khách trên 10 triệu
ORDER BY revenue DESC                          -- 7. xếp giảm dần
LIMIT    20;                                   -- 8. lấy 20 dòng đầu</code></pre>

<h3>WHERE khác HAVING</h3>
<p>WHERE chọn <strong>dòng đầu vào trước</strong> khi gom nhóm và tính tổng hợp (quyết định dòng nào được cộng); HAVING chọn <strong>nhóm sau</strong> khi đã tính. Vì vậy WHERE không được chứa hàm tổng hợp như <code>max()</code>; cần thì dùng truy vấn con [[pg-agg]].</p>

<h3>JOIN và LEFT JOIN</h3>
<ul>
  <li><code>JOIN</code> (inner) <strong>bỏ các dòng không khớp</strong>; <code>LEFT JOIN</code> giữ mọi dòng của bảng bên trái ít nhất một lần, và điền NULL vào cột của bảng phải khi không khớp [[pg-join]].</li>
  <li>Nên ghi rõ tên bảng hoặc bí danh trước cột (<code>o.total</code>, <code>c.code</code>) để truy vấn không hỏng khi sau này thêm cột trùng tên [[pg-join]].</li>
</ul>

<h3>NULL</h3>
<p>So sánh thường với NULL cho ra NULL (\"không biết\"), không phải đúng/sai: <code>7 = NULL</code> ra NULL. <strong>Đừng viết <code>x = NULL</code></strong>; dùng <code>x IS NULL</code> hoặc <code>IS NOT NULL</code> [[pg-null]]. Hệ quả: <code>WHERE discount = NULL</code> không bao giờ ra dòng nào; <code>WHERE status &lt;&gt; 'cancelled'</code> cũng bỏ qua dòng có status là NULL.</p>

<h3>Câu lệnh sửa dữ liệu</h3>
<p>PostgreSQL cảnh báo: <code>DELETE FROM tablename;</code> không có điều kiện sẽ <strong>xóa toàn bộ dòng</strong> và hệ thống không hỏi xác nhận [[pg-delete]]. Điều tương tự xảy ra với <code>UPDATE</code> thiếu <code>WHERE</code>.</p>

<div class="practice">
<h4>Checklist đọc một truy vấn báo cáo</h4>
<ol>
  <li><strong>FROM/JOIN</strong>: nối theo cột nào? Khóa bên phải có duy nhất không (nếu không: nhân dòng)? Inner có làm mất dòng cần giữ không?</li>
  <li><strong>WHERE</strong>: lọc trạng thái (bỏ chứng từ đã hủy chưa)? Khoảng ngày dùng <code>&gt;=</code> đầu kỳ và <code>&lt;</code> đầu kỳ sau (không bỏ sót ngày cuối có giờ)?</li>
  <li><strong>NULL</strong>: có so sánh = NULL không? Cột có thể NULL có làm mất dòng không?</li>
  <li><strong>GROUP BY</strong>: gom đúng mức chưa (theo khách hay theo khách + ngày)?</li>
  <li><strong>Đối chiếu</strong>: tổng các nhóm = tổng không gom nhóm với cùng điều kiện?</li>
  <li><strong>Lệnh sửa</strong>: UPDATE/DELETE có WHERE? Chạy SELECT với cùng WHERE trước để xem số dòng bị ảnh hưởng; chạy trong transaction để quay lui được.</li>
</ol>
</div>
`,
      example: `
<p><strong>Bài tập đọc: truy vấn công nợ này sai ở đâu?</strong></p>
<pre><code>SELECT c.name, SUM(p.amount) AS paid, SUM(o.total) AS sold
FROM customers c
JOIN orders o   ON o.customer_id = c.id
JOIN payments p ON p.customer_id = c.id
WHERE o.created_at &lt;= '2026-11-30'
GROUP BY c.name;</code></pre>
<p><em>Đáp án:</em></p>
<ol>
  <li><strong>Nhân dòng</strong>: một khách có 3 đơn và 2 phiếu thu → nối ra 3 × 2 = 6 dòng; <code>SUM(o.total)</code> gấp đôi, <code>SUM(p.amount)</code> gấp ba. Phải tính tổng đơn và tổng thu riêng (truy vấn con hoặc CTE) rồi mới nối.</li>
  <li><strong>JOIN inner</strong>: khách chưa có phiếu thu nào bị mất khỏi báo cáo công nợ, đúng là những khách cần xem nhất. Dùng LEFT JOIN.</li>
  <li><code>&lt;= '2026-11-30'</code> với cột có giờ bỏ sót đơn trong ngày 30 sau 00:00. Dùng <code>&lt; '2026-12-01'</code>.</li>
  <li>Không lọc chứng từ đã hủy.</li>
  <li><code>GROUP BY c.name</code>: hai khách trùng tên bị gộp. Gom theo mã/ID.</li>
</ol>
`,
      mistakes: [
        "Nối nhiều bảng một-nhiều cùng lúc rồi SUM: nhân dòng.",
        "Dùng JOIN inner làm mất khách, hàng không có dữ liệu bên kia.",
        "Viết = NULL thay vì IS NULL.",
        "Lọc ngày bằng <= ngày cuối với cột có giờ.",
        "Chạy UPDATE/DELETE không có WHERE, không trong transaction."
      ],
      quiz: [
        { q: "Mệnh đề nào được database xử lý trước?", options: ["SELECT", "WHERE", "FROM", "ORDER BY"], answer: 2, explain: "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT." },
        { q: "Muốn giữ khách chưa có đơn nào trong kết quả, dùng gì?", options: ["JOIN", "LEFT JOIN từ bảng khách", "WHERE", "DISTINCT"], answer: 1, explain: "LEFT JOIN giữ mọi dòng bảng trái." },
        { q: "WHERE discount = NULL trả về gì?", options: ["Các dòng có discount rỗng", "Không dòng nào", "Mọi dòng", "Lỗi"], answer: 1, explain: "So sánh với NULL ra \"không biết\"; dùng IS NULL." },
        { q: "Lọc theo tổng doanh thu mỗi khách > 10 triệu đặt ở đâu?", options: ["WHERE", "HAVING", "FROM", "LIMIT"], answer: 1, explain: "Điều kiện trên kết quả tổng hợp dùng HAVING." }
      ]
    },

    /* ---------------------------------------------------------------- C2.6 */
    {
      id: "c2-6",
      keypoints: [
        "Cấu trúc: rules_version = '2'; service cloud.firestore { match /databases/{database}/documents { match /orders/{orderId} { allow ...: if điều_kiện; } } }.",
        "allow read gồm get (đọc một) và list (truy vấn); allow write gồm create, update, delete. Tách nhỏ để kiểm soát từng loại.",
        "Nhiều match cùng khớp một document: CHỈ CẦN MỘT điều kiện cho phép là được. Một rule rộng (như {document=**} allow if true) mở toang mọi rule chặt.",
        "Rules chỉ áp tại đường dẫn được match, không tự áp xuống subcollection; mỗi subcollection cần match riêng.",
        "request.auth: người đang gọi (null nếu chưa đăng nhập); resource.data: dữ liệu hiện có; request.resource.data: dữ liệu sau khi ghi. get()/exists() đọc document khác và tính phí đọc."
      ],
      title: "Firestore Security Rules: đọc quyền truy cập",
      minutes: 30,
      level: "Essential",
      prereq: ["c0-5", "b7-1"],
      sources: ["fs-structure", "fs-conditions"],
      problem: "Đây là file quan trọng nhất trong app đơn hàng: nó quyết định ai được đọc, tạo, sửa, xóa đơn hàng, công nợ, tồn kho. Theo nguyên tắc dự án, trước khi rules lên dữ liệu thật bạn phải tự giải thích được từng dòng. Bài này dạy đọc rules và nhận ra lỗ hổng phổ biến nhất: một dòng rộng mở cả database.",
      concepts: [
        { term: "match", vi: "Khớp đường dẫn", def: "Chọn document (theo đường dẫn) mà các rule bên trong áp dụng." },
        { term: "Wildcard {id}", vi: "Ký tự đại diện", def: "Biến thay cho mọi ID trong một collection, ví dụ {orderId}." },
        { term: "Recursive wildcard {document=**}", vi: "Đại diện đệ quy", def: "Khớp mọi document ở mọi cấp bên dưới." },
        { term: "allow", vi: "Cho phép", def: "Câu cho phép một loại thao tác nếu điều kiện đúng." },
        { term: "request.auth", vi: "Thông tin đăng nhập", def: "Thông tin người gửi request; null nếu chưa đăng nhập." },
        { term: "resource / request.resource", vi: "Dữ liệu hiện tại / sau khi ghi", def: "Document như đang lưu / như sẽ lưu nếu ghi được cho phép." }
      ],
      body: `
<p>Rules giống <strong>nội quy kho có nhiều cửa</strong>: mỗi cửa (match) có bảng \"ai được vào làm gì\". Điểm dễ quên: nếu người đó vào được <em>bất kỳ</em> cửa nào dẫn tới cùng một kệ hàng thì họ lấy được hàng. Một cửa sau mở toang là đủ mất hàng, dù cửa chính khóa chặt.</p>

<h3>Cấu trúc</h3>
<pre><code>rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    match /orders/{orderId} {
      allow get, list: if isSignedIn();
      allow create:    if isSignedIn()
                       &amp;&amp; request.resource.data.createdBy == request.auth.uid;
      allow update:    if hasRole('manager');
      allow delete:    if false;      // chứng từ không xóa, chỉ hủy
    }

    function isSignedIn() { return request.auth != null; }
    function hasRole(r) {
      return get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == r;
    }
  }
}</code></pre>
<ul>
  <li>Phiên bản 2 phải khai báo bằng <code>rules_version = '2';</code> ở đầu; mọi bộ rules bắt đầu bằng <code>service cloud.firestore</code>; <code>match /databases/{database}/documents</code> áp cho database trong dự án [[fs-structure]].</li>
  <li><code>match</code> nên trỏ tới <strong>document, không phải collection</strong>; <code>{orderId}</code> là ký tự đại diện cho mọi document trong collection; <code>{document=**}</code> khớp đệ quy mọi cấp bên dưới [[fs-structure]].</li>
  <li><code>read</code> tách được thành <code>get</code> và <code>list</code>; <code>write</code> tách thành <code>create</code>, <code>update</code>, <code>delete</code> [[fs-structure]].</li>
  <li>Rules <strong>chỉ áp tại đường dẫn được match</strong>; subcollection cần match riêng [[fs-structure]].</li>
  <li>Khi một document khớp nhiều match và nhiều allow cùng áp, <strong>truy cập được cho phép nếu bất kỳ điều kiện nào đúng</strong>. Ví dụ trong tài liệu: rule chặn mọi truy cập vào <code>cities</code> bị một rule rộng hơn cho phép ghi đè [[fs-structure]].</li>
</ul>

<h3>Điều kiện: ai, dữ liệu cũ, dữ liệu mới</h3>
<ul>
  <li><code>request.auth</code> chứa thông tin xác thực của người gọi, là null khi chưa đăng nhập; dùng để kiểm đăng nhập và <code>uid</code> [[fs-conditions]].</li>
  <li><code>resource.data</code>: document <strong>như đang lưu</strong>. <code>request.resource.data</code>: trạng thái <strong>tương lai</strong> nếu ghi được cho phép (với update một phần, là document sau khi sửa). So sánh hai cái để chặn thay đổi không hợp lệ [[fs-conditions]].</li>
  <li><code>get()</code> và <code>exists()</code> đọc document khác (ví dụ hồ sơ người dùng có vai trò admin). Mỗi lần gọi <strong>tính một lượt đọc có phí, kể cả khi rule từ chối</strong>; có giới hạn số lần gọi mỗi lần đánh giá (10 với request một document và truy vấn), vượt thì bị từ chối [[fs-conditions]].</li>
</ul>

<div class="practice">
<h4>Bảy câu hỏi khi đọc rules</h4>
<ol>
  <li>Có dòng nào dùng <code>{document=**}</code> với điều kiện rộng (<code>if true</code>, <code>if request.auth != null</code>) không? Dòng đó thắng mọi rule chặt.</li>
  <li>Mỗi collection nhạy cảm (orders, debtTx, cashTx, inventoryTx, counters) có match riêng chưa? Subcollection có match riêng chưa?</li>
  <li><code>delete</code> của chứng từ có là <code>if false</code> không (B4.5)?</li>
  <li><code>create</code> có ép <code>createdBy == request.auth.uid</code> không, để không ai ghi thay tên người khác?</li>
  <li><code>update</code> có chặn sửa trường không được sửa (số tiền, ngày, người tạo) bằng cách so <code>request.resource.data</code> với <code>resource.data</code> không?</li>
  <li>Có kiểm kiểu và miền giá trị không (số tiền là số, không âm)?</li>
  <li>\"Đã đăng nhập\" có được coi là đủ quyền không? Nếu đăng ký tài khoản đang mở, ai cũng tự tạo tài khoản và đăng nhập được (cổng an toàn của app đơn hàng).</li>
</ol>
<p>Thử từng câu bằng emulator (C0.5) với tài khoản thử của từng vai trò trước khi đưa lên dữ liệu thật.</p>
</div>
`,
      example: `
<p><strong>Bài tập đọc: rules này để lộ gì?</strong></p>
<pre><code>rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /orders/{orderId} {
      allow read, create: if request.auth != null;
      allow update, delete: if false;
    }
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}</code></pre>
<p><em>Đáp án:</em> Dòng <code>match /{document=**}</code> khớp <strong>mọi document</strong>, kể cả orders. Vì chỉ cần một rule cho phép, mọi người đã đăng nhập đều <strong>sửa và xóa được đơn hàng</strong>, bất chấp <code>allow update, delete: if false</code> phía trên. Họ cũng sửa được <code>counters</code>, công nợ, quỹ. Nếu đăng ký tài khoản còn mở, \"đã đăng nhập\" nghĩa là bất kỳ ai. Sửa: xóa rule đệ quy, viết match riêng cho từng collection, kèm vai trò và kiểm dữ liệu.</p>
`,
      mistakes: [
        "Để rule {document=**} rộng \"cho tiện\" bên cạnh các rule chặt.",
        "Coi \"đã đăng nhập\" là đủ quyền.",
        "Dùng allow write gộp, không tách create/update/delete.",
        "Quên match cho subcollection.",
        "Không so request.resource.data với resource.data khi cho phép update.",
        "Lạm dụng get() trong rules, tăng phí đọc và có thể chạm giới hạn."
      ],
      quiz: [
        { q: "Hai match cùng khớp một document, một cái cấm, một cái cho phép. Kết quả?", options: ["Bị cấm", "Được phép, vì chỉ cần một điều kiện đúng", "Lỗi", "Tùy thứ tự viết"], answer: 1, explain: "Access is allowed if any of the conditions is true." },
        { q: "request.resource.data là gì?", options: ["Dữ liệu đang lưu", "Dữ liệu sau khi ghi nếu được cho phép", "Thông tin đăng nhập", "Danh sách collection"], answer: 1, explain: "resource.data mới là dữ liệu hiện tại." },
        { q: "Rule ở /orders/{orderId} có tự áp cho subcollection /orders/{id}/lines không?", options: ["Có", "Không, phải match riêng", "Chỉ khi dùng version 2", "Chỉ cho read"], answer: 1, explain: "Security rules apply only at the matched path." },
        { q: "Gọi get() trong rules có tốn phí không?", options: ["Không", "Có, mỗi lần là một lượt đọc, kể cả khi bị từ chối", "Chỉ khi thành công", "Chỉ trên emulator"], answer: 1, explain: "Theo Writing conditions." }
      ]
    }
  ]
});
