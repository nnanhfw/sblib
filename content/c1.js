/* Module C1 — Nền tảng đọc code (cho người chưa học lập trình)
   Nguồn kiểm tra ngày 18/11/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn. */
LMS.addModule({
  id: "c1",
  code: "C1",
  title: "Nền tảng đọc code",
  intro: "Module cho người chưa học lập trình. Mục tiêu không phải viết code từ đầu, mà là đọc được code do AI hoặc người khác viết: biết từng dòng làm gì, đoán được kết quả, và nhận ra chỗ đáng ngờ. Mỗi khái niệm có JavaScript (dùng trong app đơn hàng, Apps Script, n8n) và Python (dùng cho dữ liệu) đặt cạnh nhau, vì hai ngôn ngữ giống nhau ở ý tưởng, chỉ khác cách viết. Cách học: đọc ví dụ, tự đoán kết quả trước, rồi mới xem đáp án. Ví dụ trong các bài dùng \"app đơn hàng\": dự án mẫu xuyên suốt sblib, một web app quản lý đơn hàng cho shop nhỏ (HTML + JavaScript + Firestore, có chủ shop và nhân viên). Bạn có thể tự làm nó để đưa vào portfolio.",
  checked: "18/11/2026",

  sources: {
    "mdn-whatjs": { title: "What is JavaScript?", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript" },
    "mdn-grammar": { title: "Grammar and types (JavaScript Guide)", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types" },
    "mdn-eq": { title: "Strict equality (===)", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality" },
    "mdn-control": { title: "Control flow and error handling (JavaScript Guide)", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling" },
    "mdn-loops": { title: "Loops and iteration (JavaScript Guide)", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration" },
    "mdn-func": { title: "Functions (JavaScript Guide)", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions" },
    "mdn-arrays": { title: "Arrays (Learn web development)", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Arrays" },
    "mdn-json": { title: "Working with JSON", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON" },
    "mdn-wrong": { title: "What went wrong? Troubleshooting JavaScript", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_went_wrong" },
    "py-intro": { title: "An Informal Introduction to Python", publisher: "Python Software Foundation", url: "https://docs.python.org/3/tutorial/introduction.html" },
    "py-control": { title: "More Control Flow Tools", publisher: "Python Software Foundation", url: "https://docs.python.org/3/tutorial/controlflow.html" },
    "py-ds": { title: "Data Structures", publisher: "Python Software Foundation", url: "https://docs.python.org/3/tutorial/datastructures.html" },
    "py-errors": { title: "Errors and Exceptions", publisher: "Python Software Foundation", url: "https://docs.python.org/3/tutorial/errors.html" },
    "py-float": { title: "Floating-Point Arithmetic: Issues and Limitations", publisher: "Python Software Foundation", url: "https://docs.python.org/3/tutorial/floatingpoint.html" }
  },

  lessons: [
    /* ---------------------------------------------------------------- C1.1 */
    {
      id: "c1-1",
      keypoints: [
        "Code là danh sách mệnh lệnh; máy chạy lần lượt từ trên xuống, nên thứ tự quan trọng: phải định nghĩa trước rồi mới dùng.",
        "Client-side chạy trên máy người dùng (trình duyệt); server-side chạy trên server rồi gửi kết quả về. Code chạy ở trình duyệt thì người dùng xem và sửa được.",
        "Chú thích (comment) máy bỏ qua: JavaScript dùng // và /* */; Python dùng #.",
        "Python gom lệnh thành khối bằng thụt lề; JavaScript gom bằng dấu ngoặc nhọn { }.",
        "Đọc code lạ: tìm điểm bắt đầu → đọc tên hàm, tên biến trước → đi theo đường đi của dữ liệu → viết lại từng khối bằng lời → chạy thử và in giá trị ra để kiểm."
      ],
      title: "Code là gì, chạy thế nào, đọc từ đâu",
      minutes: 30,
      level: "Essential",
      prereq: [],
      sources: ["mdn-whatjs", "py-intro"],
      problem: "Claude Code vừa sửa 3 file, mỗi file vài trăm dòng. Bạn chưa học lập trình nên nhìn vào chỉ thấy chữ. Bài đầu tiên không dạy cú pháp; nó dạy cách nhìn một file code: cái gì chạy trước, cái gì chỉ là chú thích, và đọc theo thứ tự nào để hiểu nhanh nhất.",
      concepts: [
        { term: "Program / Code", vi: "Chương trình / Mã nguồn", def: "Danh sách mệnh lệnh viết bằng một ngôn ngữ mà máy hiểu được." },
        { term: "Statement", vi: "Câu lệnh", def: "Một mệnh lệnh hoàn chỉnh, thường là một dòng." },
        { term: "Comment", vi: "Chú thích", def: "Dòng ghi chú cho người đọc; máy bỏ qua khi chạy." },
        { term: "Block", vi: "Khối lệnh", def: "Nhóm câu lệnh đi cùng nhau, ví dụ thân của một hàm hay một điều kiện." },
        { term: "Interpreted language", vi: "Ngôn ngữ thông dịch", def: "Ngôn ngữ chạy trực tiếp từ văn bản code, không cần biên dịch trước. JavaScript và Python thuộc loại này." },
        { term: "Client-side / Server-side", vi: "Phía máy người dùng / Phía server", def: "Nơi code thực sự chạy: trình duyệt của người dùng hay máy chủ." }
      ],
      body: `
<p>Code giống một <strong>công thức nấu ăn</strong>: các bước ghi theo thứ tự, người nấu làm lần lượt từ trên xuống. Nếu bước 3 bảo \"cho hành đã phi vào\" mà hành chưa phi thì hỏng món. Những dòng ghi trong ngoặc như \"(có thể thay bằng tỏi)\" là chú thích: người nấu đọc, nhưng không phải bước làm.</p>

<h3>Máy chạy code thế nào</h3>
<ul>
  <li>Khi gặp một khối JavaScript, trình duyệt <strong>thường chạy theo thứ tự từ trên xuống</strong>, nên phải cẩn thận thứ tự. Ví dụ dùng một biến <code>button</code> trước dòng tạo ra nó sẽ báo lỗi <code>Cannot access 'button' before initialization</code>. MDN lưu ý không phải lúc nào cũng đúng tuyệt đối từ trên xuống, nhưng nhìn chung <strong>phải định nghĩa trước khi dùng</strong> [[mdn-whatjs]].</li>
  <li>JavaScript là ngôn ngữ <strong>thông dịch</strong>: code chạy trực tiếp từ dạng văn bản và trả kết quả ngay; khác với ngôn ngữ biên dịch như C/C++ phải chuyển sang dạng khác trước khi chạy [[mdn-whatjs]].</li>
  <li><strong>Client-side</strong>: code tải về và chạy trên máy người dùng khi mở trang. <strong>Server-side</strong>: code chạy trên server, chỉ kết quả được gửi về trình duyệt [[mdn-whatjs]].</li>
</ul>

<h3>Ba lớp của một trang web</h3>
<p>MDN mô tả HTML là cấu trúc và ý nghĩa nội dung, CSS là quy tắc trình bày, JavaScript là lớp thứ ba tạo hành vi: ví dụ HTML tạo nút, CSS tô màu nút, JavaScript làm nút phản hồi khi bấm [[mdn-whatjs]]. Khi đọc app đơn hàng, mỗi lỗi thường nằm gọn ở một lớp: sai chữ, sai bố cục, hay sai hành vi.</p>

<h3>Chú thích và khối lệnh</h3>
<div class="table-wrap"><table>
<thead><tr><th></th><th>JavaScript</th><th>Python</th></tr></thead>
<tbody>
<tr><td>Chú thích một dòng</td><td><code>// ghi chú</code></td><td><code># ghi chú</code></td></tr>
<tr><td>Chú thích nhiều dòng</td><td><code>/* ... */</code></td><td>Mỗi dòng một dấu <code>#</code></td></tr>
<tr><td>Gom khối lệnh</td><td>Dấu ngoặc nhọn <code>{ ... }</code></td><td><strong>Thụt lề</strong> (các dòng cùng khối thụt vào bằng nhau)</td></tr>
</tbody></table></div>
<p>Nguồn: MDN về chú thích JavaScript [[mdn-whatjs]]; Python tutorial: dấu <code>#</code> bắt đầu chú thích tới cuối dòng, <code>#</code> nằm trong chuỗi chữ thì không phải chú thích; thụt lề là cách Python gom câu lệnh [[py-intro]].</p>
<pre><code>// JavaScript
if (total &gt; 1000000) {
  applyDiscount();   // nằm trong khối: chỉ chạy khi điều kiện đúng
}
printReceipt();      // ngoài khối: luôn chạy

# Python
if total &gt; 1000000:
    apply_discount()   # thụt vào: nằm trong khối
print_receipt()        # không thụt: ngoài khối</code></pre>

<div class="practice">
<h4>Năm bước đọc một file code lạ</h4>
<ol>
  <li><strong>Đọc lướt tên</strong>: tên file, tên hàm, tên biến. Code viết tốt thì tên đã kể phần lớn câu chuyện (<code>calcDebtBalance</code>, <code>cancelOrder</code>).</li>
  <li><strong>Tìm điểm bắt đầu</strong>: cái gì khiến code chạy? Người bấm nút, trang vừa mở, trigger theo giờ, request gửi tới.</li>
  <li><strong>Đi theo dữ liệu</strong>: dữ liệu vào từ đâu (form, database), bị biến đổi ở đâu, ghi ra đâu. Với tiền, tồn kho, công nợ: đánh dấu mọi dòng <em>ghi</em> dữ liệu.</li>
  <li><strong>Viết lại bằng lời</strong> từng khối, ngắn gọn: \"khối này lấy đơn chưa thanh toán của khách X rồi cộng tổng\". Chỗ nào không viết được thành lời là chỗ cần hỏi.</li>
  <li><strong>Kiểm bằng chạy thử</strong> trên dữ liệu thử: in giá trị ra (console.log, print) xem có đúng như mình đoán.</li>
</ol>
<p>Khi nhờ AI giải thích, hỏi cụ thể từng khối và yêu cầu nó dẫn số dòng. Sau đó tự viết lại bằng lời của mình; không viết lại được nghĩa là chưa hiểu.</p>
</div>
`,
      example: `
<p><strong>Bài tập đọc: đoán trước, rồi mới xem đáp án ở cuối.</strong></p>
<pre><code>// 1
let discount = 0;
// 2
const total = 1200000;
// 3
if (total &gt;= 1000000) {
  discount = 50000;
}
// 4
console.log(total - discount);
// console.log(total);</code></pre>
<ol>
  <li>Dòng nào chỉ là chú thích?</li>
  <li>Dòng nào chỉ chạy khi điều kiện đúng?</li>
  <li>Màn hình in ra số nào?</li>
</ol>
<p><em>Đáp án:</em> các dòng bắt đầu bằng <code>//</code> là chú thích, kể cả dòng <code>// console.log(total);</code> cuối cùng nên nó không chạy. Dòng <code>discount = 50000;</code> nằm trong khối <code>{ }</code> của <code>if</code>. Vì 1.200.000 ≥ 1.000.000 nên giảm 50.000, in ra <strong>1150000</strong>.</p>
`,
      mistakes: [
        "Đọc từ dòng 1 tới dòng cuối như đọc truyện, thay vì tìm điểm bắt đầu và đi theo dữ liệu.",
        "Bỏ qua tên biến, tên hàm; chúng thường kể câu chuyện rõ nhất.",
        "Tưởng dòng bị chú thích (//, #) vẫn chạy.",
        "Trong Python, lệch thụt lề một dòng làm nó rơi ra ngoài khối mà vẫn không báo lỗi.",
        "Tin rằng code chạy ở trình duyệt là bí mật với người dùng."
      ],
      quiz: [
        { q: "Trình duyệt thường chạy JavaScript theo thứ tự nào?", options: ["Ngẫu nhiên", "Từ trên xuống", "Từ dưới lên", "Theo tên hàm A-Z"], answer: 1, explain: "Vì vậy phải định nghĩa trước rồi mới dùng." },
        { q: "Python gom các câu lệnh thành khối bằng gì?", options: ["Dấu ngoặc nhọn", "Thụt lề", "Dấu chấm phẩy", "Chú thích"], answer: 1, explain: "Các dòng cùng khối phải thụt vào bằng nhau." },
        { q: "Code client-side chạy ở đâu?", options: ["Trên server", "Trên máy người dùng, trong trình duyệt", "Trong database", "Không chạy"], answer: 1, explain: "Nó được tải về và chạy trên máy người dùng, nên người dùng xem được." }
      ]
    },

    /* ---------------------------------------------------------------- C1.2 */
    {
      id: "c1-2",
      keypoints: [
        "Biến là cái nhãn gắn với một giá trị. JS: let (gán lại được), const (không gán lại được, nhưng nội dung object/mảng bên trong vẫn sửa được), var (kiểu cũ). Python: chỉ cần ten = gia_tri.",
        "Kiểu cơ bản: số, chuỗi chữ, true/false, rỗng (JS: null, undefined; Python: None), cùng mảng/list và object/dict.",
        "JS tự đổi kiểu: \"37\" + 7 thành \"377\" (nối chữ), \"37\" - 7 thành 30. Python không tự đổi: '2' + 2 báo TypeError.",
        "So sánh trong JS: dùng === (không đổi kiểu); == tự đổi kiểu nên \"1\" == 1 là true. Một dấu = là GÁN, không phải so sánh.",
        "Số thực máy tính không chính xác tuyệt đối: 0.1 + 0.1 + 0.1 không bằng 0.3. Tiền tệ: dùng số nguyên (đồng) hoặc kiểu thập phân chính xác (Python: decimal)."
      ],
      title: "Biến, kiểu dữ liệu và phép tính",
      minutes: 30,
      level: "Essential",
      prereq: ["c1-1"],
      sources: ["mdn-grammar", "mdn-eq", "mdn-wrong", "py-intro", "py-errors", "py-float"],
      problem: "Màn hình app đơn hàng hiện tổng tiền \"150000200000\" thay vì 350.000. Hoặc báo cáo lệch 1 đồng sau khi cộng 300 dòng. Cả hai lỗi đều đến từ kiểu dữ liệu: máy coi số là chữ, hoặc số thập phân không chính xác. Đọc được kiểu dữ liệu là bắt được loại lỗi phổ biến nhất trong code liên quan tới tiền.",
      concepts: [
        { term: "Variable", vi: "Biến", def: "Tên đặt cho một giá trị để dùng lại." },
        { term: "Assignment", vi: "Phép gán", def: "Đặt giá trị cho biến bằng dấu =." },
        { term: "Data type", vi: "Kiểu dữ liệu", def: "Loại giá trị: số, chuỗi, đúng/sai, rỗng, mảng, object." },
        { term: "String", vi: "Chuỗi", def: "Dữ liệu dạng chữ, viết trong dấu nháy." },
        { term: "Boolean", vi: "Giá trị đúng/sai", def: "true/false (JS) hoặc True/False (Python)." },
        { term: "Type coercion", vi: "Tự đổi kiểu", def: "Ngôn ngữ tự chuyển kiểu khi tính hoặc so sánh hai giá trị khác kiểu." },
        { term: "Floating-point", vi: "Số thực dấu phẩy động", def: "Cách máy lưu số có phần thập phân; chỉ xấp xỉ." }
      ],
      body: `
<p>Biến giống <strong>nhãn dán trên hộp</strong>: hộp chứa một thứ, nhãn để gọi tên. <code>let tongTien = 350000</code> nghĩa là \"dán nhãn tongTien lên hộp chứa số 350000\". Kiểu dữ liệu là loại đồ trong hộp: số đếm được, chữ thì chỉ đọc được. Lỗi xảy ra khi hộp ghi \"150000\" bằng chữ mà bạn tưởng là số.</p>

<h3>Khai báo biến</h3>
<div class="table-wrap"><table>
<thead><tr><th>Ý nghĩa</th><th>JavaScript</th><th>Python</th></tr></thead>
<tbody>
<tr><td>Biến gán lại được</td><td><code>let qty = 5;</code></td><td><code>qty = 5</code></td></tr>
<tr><td>Hằng (không gán lại)</td><td><code>const VAT = 0.08;</code></td><td>Không có; quy ước viết HOA <code>VAT = 0.08</code></td></tr>
<tr><td>Phân biệt hoa thường</td><td>Có: <code>total</code> khác <code>Total</code></td><td>Có</td></tr>
</tbody></table></div>
<p>Theo MDN: JavaScript <strong>phân biệt chữ hoa, thường</strong>; <code>let</code> khai báo biến trong phạm vi khối; <code>const</code> khai báo biến <strong>không gán lại được</strong> và phải có giá trị ngay; <code>var</code> là cách cũ, không giới hạn trong khối. Lưu ý quan trọng: <code>const</code> chỉ cấm <em>gán lại</em>, <strong>không cấm sửa bên trong</strong>, ví dụ vẫn thêm được phần tử vào một mảng khai báo bằng const [[mdn-grammar]].</p>

<h3>Các kiểu dữ liệu</h3>
<p>Chuẩn JavaScript hiện có <strong>8 kiểu</strong>: 7 kiểu nguyên thủy (Boolean, null, undefined, Number, BigInt, String, Symbol) và Object. JavaScript là ngôn ngữ <strong>kiểu động</strong>: không cần khai kiểu, một biến đang là số có thể bị gán thành chữ mà không báo lỗi [[mdn-grammar]].</p>
<div class="table-wrap"><table>
<thead><tr><th>Loại</th><th>JavaScript</th><th>Python</th></tr></thead>
<tbody>
<tr><td>Số</td><td><code>350000</code>, <code>1.5</code> (đều là Number)</td><td><code>350000</code> (int), <code>1.5</code> (float)</td></tr>
<tr><td>Chữ</td><td><code>"Cam"</code> hoặc <code>'Cam'</code></td><td><code>"Cam"</code> hoặc <code>'Cam'</code></td></tr>
<tr><td>Đúng/sai</td><td><code>true</code>, <code>false</code></td><td><code>True</code>, <code>False</code></td></tr>
<tr><td>Rỗng</td><td><code>null</code>, <code>undefined</code></td><td><code>None</code></td></tr>
</tbody></table></div>
<p>Python: <code>/</code> luôn ra số thực (<code>8 / 5</code> → <code>1.6</code>); <code>//</code> chia lấy phần nguyên (<code>17 // 3</code> → <code>5</code>); <code>%</code> lấy dư (<code>17 % 3</code> → <code>2</code>). Chuỗi đánh số từ <strong>0</strong>; số âm đếm từ cuối (<code>word[-1]</code> là ký tự cuối) [[py-intro]].</p>

<h3>Bẫy 1: chữ trông như số</h3>
<p>Với dấu <code>+</code>, JavaScript đổi số thành chữ rồi <strong>nối</strong>: <code>"37" + 7</code> ra <code>"377"</code>. Với phép khác thì đổi chữ thành số: <code>"37" - 7</code> ra <code>30</code> [[mdn-grammar]]. Python không tự đổi: <code>'2' + 2</code> báo <code>TypeError</code> [[py-errors]].</p>
<p>Đây chính là lỗi \"150000200000\": giá trị đọc từ ô nhập (input) trên web luôn là chữ, cộng hai ô bằng <code>+</code> sẽ nối chữ. Cách sửa: đổi sang số trước (<code>Number(x)</code>) và kiểm tra kết quả có hợp lệ không.</p>

<h3>Bẫy 2: == và = và ===</h3>
<ul>
  <li><code>===</code> chỉ đúng khi <strong>cùng kiểu và cùng giá trị</strong>: <code>"1" === 1</code> là false. <code>==</code> đổi kiểu trước khi so: <code>"1" == 1</code> là true, <code>0 == false</code> là true. <code>NaN</code> (\"không phải số\") không bằng chính nó [[mdn-eq]].</li>
  <li>Một dấu <code>=</code> là <strong>gán</strong>. Viết <code>if (count = 10)</code> là gán 10 cho count, điều kiện luôn đúng: một lỗi logic MDN nêu làm ví dụ [[mdn-wrong]].</li>
</ul>

<h3>Bẫy 3: số thập phân không chính xác</h3>
<p>Tài liệu Python giải thích phần lớn số thập phân không biểu diễn chính xác được trong máy, nên <code>0.1 + 0.1 + 0.1 == 0.3</code> ra <code>False</code>; làm tròn trước cũng không cứu được. Cần chính xác tuyệt đối thì dùng module <code>decimal</code>, \"phù hợp cho ứng dụng kế toán\" [[py-float]]. JavaScript dùng cùng kiểu số thực này nên gặp cùng vấn đề.</p>

<div class="practice">
<h4>Quy tắc cho code liên quan đến tiền</h4>
<ul>
  <li>Tiền VND: lưu và tính bằng <strong>số nguyên đồng</strong>; tránh nhân chia số lẻ liên tiếp rồi mới làm tròn.</li>
  <li>Thuế, chiết khấu có phần trăm lẻ: làm tròn <strong>một lần</strong>, ở bước quy định, đúng quy tắc làm tròn của hóa đơn.</li>
  <li>Thấy <code>parseFloat</code>, phép chia, hay <code>toFixed</code> trong code tính tiền: dừng lại đọc kỹ.</li>
  <li>Thấy dữ liệu từ ô nhập được cộng thẳng bằng <code>+</code>: nghi ngay lỗi nối chữ.</li>
</ul>
</div>
`,
      example: `
<p><strong>Bài tập đọc: đoán kết quả từng dòng.</strong></p>
<pre><code>const a = "150000";      // giá trị đọc từ ô nhập
const b = 200000;
console.log(a + b);       // (1)
console.log(Number(a) + b); // (2)
console.log(a == 150000); // (3)
console.log(a === 150000); // (4)
const items = ["Cam"];
items.push("Bưởi");       // (5) có lỗi không?</code></pre>
<p><em>Đáp án:</em> (1) <code>"150000200000"</code> vì nối chữ. (2) <code>350000</code>. (3) <code>true</code> vì <code>==</code> đổi kiểu. (4) <code>false</code> vì khác kiểu. (5) Không lỗi: <code>const</code> chỉ cấm gán lại, vẫn thêm phần tử được.</p>
`,
      mistakes: [
        "Cộng giá trị từ ô nhập bằng + mà không đổi sang số.",
        "Dùng == thay vì === trong JavaScript.",
        "Viết = trong điều kiện if.",
        "Tưởng const nghĩa là không ai sửa được nội dung.",
        "Tính tiền bằng số thực rồi so sánh bằng nhau tuyệt đối."
      ],
      quiz: [
        { q: "Trong JavaScript, \"37\" + 7 cho kết quả gì?", options: ["44", "\"377\"", "30", "Lỗi"], answer: 1, explain: "Dấu + với chữ thì nối chữ." },
        { q: "\"1\" === 1 trong JavaScript là gì?", options: ["true", "false", "Lỗi", "undefined"], answer: 1, explain: "=== không đổi kiểu; chữ khác số." },
        { q: "const MY_LIST = []; MY_LIST.push(1); có lỗi không?", options: ["Có, const không đổi được", "Không, const chỉ cấm gán lại, vẫn sửa nội dung được", "Có, vì push sai cú pháp", "Tùy trình duyệt"], answer: 1, explain: "Theo MDN: const chặn gán lại, không chặn sửa bên trong." },
        { q: "Tài liệu Python khuyên dùng gì khi cần số thập phân chính xác cho kế toán?", options: ["float", "Module decimal", "round() trước khi cộng", "Chuỗi chữ"], answer: 1, explain: "round trước cũng không giải quyết được." }
      ]
    },

    /* ---------------------------------------------------------------- C1.3 */
    {
      id: "c1-3",
      keypoints: [
        "if / else if (Python: elif) / else: chạy nhánh đầu tiên có điều kiện đúng, bỏ qua các nhánh còn lại.",
        "Giá trị \"falsy\" trong JS (bị coi là sai): false, undefined, null, 0, NaN, chuỗi rỗng \"\". Mọi giá trị khác, kể cả object, là đúng. Số 0 bị coi là sai: cẩn thận khi kiểm tra số lượng, số tiền.",
        "switch trong JS: thiếu break thì chạy tràn sang case sau.",
        "Vòng lặp: for đếm số lần; for...of (JS) / for x in list (Python) duyệt từng phần tử; while lặp tới khi điều kiện sai. Điều kiện không bao giờ sai = lặp vô hạn.",
        "range(5) trong Python là 0,1,2,3,4 (không gồm 5); vòng for (let i = 0; i < n; i++) cũng chạy từ 0 tới n-1. Lệch một (off-by-one) là lỗi kinh điển."
      ],
      title: "Điều kiện và vòng lặp",
      minutes: 30,
      level: "Essential",
      prereq: ["c1-2"],
      sources: ["mdn-control", "mdn-loops", "py-control"],
      problem: "Code kiểm tra \"nếu chưa nhập số lượng thì báo lỗi\" nhưng khách mua 0 kg (hàng tặng) cũng bị chặn. Hoặc vòng lặp tính tổng bỏ sót dòng cuối. Phần lớn lỗi logic nằm ở điều kiện và vòng lặp, và không có thông báo lỗi nào chỉ ra chúng.",
      concepts: [
        { term: "Condition", vi: "Điều kiện", def: "Biểu thức cho ra đúng hoặc sai để quyết định chạy nhánh nào." },
        { term: "Branch", vi: "Nhánh", def: "Một trong các đường đi của if/else." },
        { term: "Falsy / Truthy", vi: "Bị coi là sai / đúng", def: "Giá trị không phải true/false nhưng được hiểu là sai/đúng trong điều kiện." },
        { term: "Loop", vi: "Vòng lặp", def: "Lặp lại một khối lệnh nhiều lần." },
        { term: "Iteration", vi: "Lượt lặp", def: "Một lần chạy của thân vòng lặp." },
        { term: "Off-by-one", vi: "Lệch một", def: "Lặp thừa hoặc thiếu đúng một lần do sai mốc đầu, cuối." },
        { term: "Infinite loop", vi: "Vòng lặp vô hạn", def: "Vòng lặp không bao giờ dừng vì điều kiện luôn đúng." }
      ],
      body: `
<p>Điều kiện giống <strong>biển chỉ đường ở ngã ba</strong>: \"đơn trên 1 triệu đi lối A, còn lại đi lối B\". Vòng lặp giống <strong>thu ngân quét từng món trong giỏ</strong>: lặp lại cùng một việc cho tới khi hết món.</p>

<h3>Điều kiện</h3>
<div class="table-wrap"><table>
<thead><tr><th>JavaScript</th><th>Python</th></tr></thead>
<tbody><tr>
<td><pre><code>if (x &lt; 0) {
  label = "Âm";
} else if (x === 0) {
  label = "Không";
} else {
  label = "Dương";
}</code></pre></td>
<td><pre><code>if x &lt; 0:
    label = "Âm"
elif x == 0:
    label = "Không"
else:
    label = "Dương"</code></pre></td>
</tr></tbody></table></div>
<p>Chỉ nhánh <strong>đầu tiên</strong> có điều kiện đúng được chạy [[mdn-control]] [[py-control]]. Python dùng <code>==</code> để so sánh (không có <code>===</code>) và không tự đổi kiểu như JS.</p>

<h3>Giá trị bị coi là sai (falsy)</h3>
<p>Theo MDN, trong điều kiện JavaScript các giá trị sau bị coi là sai: <code>false</code>, <code>undefined</code>, <code>null</code>, <code>0</code>, <code>NaN</code>, và chuỗi rỗng <code>\"\"</code>; mọi giá trị khác, kể cả mọi object, đều là đúng [[mdn-control]].</p>
<p>Hệ quả: <code>if (!qty) showError()</code> sẽ chặn cả <strong>qty = 0</strong>, dù 0 có thể hợp lệ (hàng tặng, điều chỉnh). Muốn kiểm \"chưa nhập\" thì kiểm đúng điều đó: <code>qty === null || qty === undefined || qty === \"\"</code>.</p>

<h3>switch và break</h3>
<p><code>switch</code> so một giá trị với từng <code>case</code>; <strong>thiếu <code>break</code> thì chạy tràn</strong> sang các case phía sau [[mdn-control]]. Khi đọc switch, kiểm từng case có break hoặc return.</p>

<h3>Vòng lặp</h3>
<div class="table-wrap"><table>
<thead><tr><th>Ý nghĩa</th><th>JavaScript</th><th>Python</th></tr></thead>
<tbody>
<tr><td>Lặp 5 lần (0 tới 4)</td><td><code>for (let i = 0; i &lt; 5; i++) { ... }</code></td><td><code>for i in range(5):</code></td></tr>
<tr><td>Duyệt từng phần tử</td><td><code>for (const item of items) { ... }</code></td><td><code>for item in items:</code></td></tr>
<tr><td>Lặp khi còn đúng</td><td><code>while (cond) { ... }</code></td><td><code>while cond:</code></td></tr>
<tr><td>Thoát vòng / bỏ qua lượt</td><td><code>break</code> / <code>continue</code></td><td><code>break</code> / <code>continue</code></td></tr>
</tbody></table></div>
<ul>
  <li>Vòng <code>for</code> của JS có 3 phần: khởi tạo; điều kiện (đúng thì chạy tiếp); bước cập nhật sau mỗi lượt. <code>for (let step = 0; step &lt; 5; step++)</code> chạy 5 lần với step từ 0 tới 4 [[mdn-loops]].</li>
  <li>MDN cảnh báo: phải chắc điều kiện của vòng lặp <strong>cuối cùng sẽ sai</strong>, nếu không vòng lặp không bao giờ dừng [[mdn-loops]].</li>
  <li><code>for...in</code> duyệt <strong>tên</strong> thuộc tính, <code>for...of</code> duyệt <strong>giá trị</strong>; với mảng nên dùng for...of hoặc for có chỉ số [[mdn-loops]].</li>
  <li>Python: <code>for</code> duyệt từng phần tử của một dãy theo thứ tự; <code>range(5)</code> cho 0 tới 4, <strong>không gồm 5</strong>; <code>range(5, 10)</code> cho 5 tới 9 [[py-control]].</li>
</ul>

<div class="practice">
<h4>Khi đọc điều kiện và vòng lặp, tự hỏi</h4>
<ul>
  <li>Giá trị 0, chuỗi rỗng, null đi vào nhánh nào? Có đúng ý nghiệp vụ không?</li>
  <li>Mốc đầu và mốc cuối: có bỏ sót phần tử đầu, phần tử cuối không? Dùng <code>&lt;</code> hay <code>&lt;=</code>?</li>
  <li>Vòng lặp có ghi dữ liệu không (ghi database, gửi tin)? Nếu chạy lại thì có ghi trùng không (B7.4)?</li>
  <li>Vòng lặp while: cái gì làm điều kiện thành sai?</li>
</ul>
</div>
`,
      example: `
<p><strong>Bài tập đọc: tìm hai lỗi.</strong></p>
<pre><code>// Tính tổng tiền các dòng hàng
function sumLines(lines) {
  let total = 0;
  for (let i = 0; i &lt; lines.length - 1; i++) {
    if (!lines[i].qty) {
      continue;          // bỏ qua dòng "chưa nhập số lượng"
    }
    total = total + lines[i].qty * lines[i].price;
  }
  return total;
}</code></pre>
<p><em>Đáp án:</em></p>
<ol>
  <li><code>i &lt; lines.length - 1</code> làm vòng lặp <strong>bỏ sót dòng cuối</strong> (off-by-one). Đúng là <code>i &lt; lines.length</code>.</li>
  <li><code>!lines[i].qty</code> coi cả <code>qty = 0</code> là \"chưa nhập\". Ở đây kết quả tổng không đổi (0 × giá = 0) nên lỗi \"vô hại\", nhưng nếu cùng điều kiện đó dùng để <em>chặn lưu đơn</em> thì đơn hàng tặng 0 đồng sẽ không lưu được. Đọc theo ý nghiệp vụ, không chỉ theo cú pháp.</li>
</ol>
`,
      mistakes: [
        "Dùng if (!x) để kiểm \"chưa nhập\" với dữ liệu số.",
        "Quên break trong switch.",
        "Dùng <= thay vì < (hoặc ngược lại) ở mốc cuối vòng lặp.",
        "Vòng while không có gì làm điều kiện thành sai.",
        "Dùng for...in để duyệt mảng trong JavaScript."
      ],
      quiz: [
        { q: "Giá trị nào KHÔNG bị coi là sai (falsy) trong JavaScript?", options: ["0", "\"\" (chuỗi rỗng)", "\"0\" (chữ số 0)", "null"], answer: 2, explain: "Chuỗi \"0\" không rỗng nên được coi là đúng." },
        { q: "range(5) trong Python cho những số nào?", options: ["1 tới 5", "0 tới 5", "0 tới 4", "5 số ngẫu nhiên"], answer: 2, explain: "Không gồm mốc cuối." },
        { q: "Trong switch của JavaScript, thiếu break thì sao?", options: ["Báo lỗi", "Chạy tràn sang các case phía sau", "Dừng chương trình", "Không sao"], answer: 1, explain: "Fall-through." }
      ]
    },

    /* ---------------------------------------------------------------- C1.4 */
    {
      id: "c1-4",
      keypoints: [
        "Hàm = một đoạn việc có tên, nhận đầu vào (tham số), trả đầu ra (return). Định nghĩa hàm không chạy nó; phải gọi hàm mới chạy.",
        "JS: function ten(a, b) { return ... } hoặc dạng mũi tên (a, b) => ...; Python: def ten(a, b): rồi thân hàm thụt lề.",
        "Hàm không có return: JS trả undefined, Python trả None. Thấy kết quả \"undefined\"/\"None\" bất ngờ: kiểm return.",
        "Phạm vi (scope): biến khai báo trong hàm không dùng được ở ngoài; hàm thì đọc được biến bên ngoài.",
        "Đọc hàm: tên nói gì → nhận gì → trả gì → có \"tác dụng phụ\" không (ghi database, gửi tin, sửa biến bên ngoài). Hàm có tác dụng phụ với tiền, kho phải đọc kỹ nhất."
      ],
      title: "Hàm: đầu vào, đầu ra và phạm vi",
      minutes: 30,
      level: "Essential",
      prereq: ["c1-3"],
      sources: ["mdn-func", "py-control"],
      problem: "File app đơn hàng có hàng chục hàm: calcTotal, saveOrder, cancelOrder, renderTable. Bạn không cần đọc hết thân từng hàm; nếu đọc đúng tên, đầu vào, đầu ra và tác dụng phụ, bạn biết hàm nào vô hại (chỉ hiển thị) và hàm nào đụng tới tiền, kho, công nợ.",
      concepts: [
        { term: "Function", vi: "Hàm", def: "Đoạn code có tên, thực hiện một việc, gọi được nhiều lần." },
        { term: "Parameter / Argument", vi: "Tham số / Đối số", def: "Tên đầu vào khi định nghĩa / giá trị thật truyền vào khi gọi." },
        { term: "Return value", vi: "Giá trị trả về", def: "Kết quả hàm gửi lại cho nơi gọi." },
        { term: "Call", vi: "Gọi hàm", def: "Ra lệnh chạy hàm, viết tên hàm kèm dấu ngoặc ()." },
        { term: "Scope", vi: "Phạm vi", def: "Vùng code nơi một biến được nhìn thấy." },
        { term: "Side effect", vi: "Tác dụng phụ", def: "Việc hàm làm ngoài trả kết quả: ghi database, sửa biến ngoài, gửi tin, đổi giao diện." }
      ],
      body: `
<p>Hàm giống <strong>máy xay sinh tố</strong>: cho trái cây vào (đầu vào), bấm nút (gọi hàm), ra ly sinh tố (đầu ra). Mua máy về để trên kệ (định nghĩa hàm) thì chưa ra ly nào. Có máy còn \"tác dụng phụ\": vừa xay vừa tự trừ trái cây trong kho. Loại đó phải xem kỹ.</p>

<h3>Định nghĩa và gọi</h3>
<div class="table-wrap"><table>
<thead><tr><th>JavaScript</th><th>Python</th></tr></thead>
<tbody><tr>
<td><pre><code>function lineTotal(qty, price) {
  return qty * price;
}
// dạng mũi tên, cùng ý nghĩa
const lineTotal2 = (qty, price) =&gt; qty * price;

lineTotal(3, 25000); // 75000</code></pre></td>
<td><pre><code>def line_total(qty, price):
    return qty * price



line_total(3, 25000)  # 75000</code></pre></td>
</tr></tbody></table></div>
<ul>
  <li>Hàm JS gồm từ khóa <code>function</code>, tên, danh sách tham số trong ngoặc, thân trong ngoặc nhọn; <code>return</code> quy định giá trị trả về. <strong>Định nghĩa hàm không chạy nó</strong>; gọi hàm mới chạy thân hàm với đối số truyền vào [[mdn-func]].</li>
  <li>Hàm mũi tên <code>(s) =&gt; s.length</code> là cách viết ngắn [[mdn-func]]. Bạn sẽ gặp nhiều trong code hiện đại và code AI viết.</li>
  <li>Python dùng <code>def</code>, tên, tham số, dấu hai chấm; <strong>thân hàm phải thụt lề</strong>. Hàm không có <code>return</code> (hoặc chạy hết mà không gặp return) trả về <code>None</code> [[py-control]].</li>
</ul>

<h3>Giá trị mặc định</h3>
<p>Thiếu đối số thì tham số JS là <code>undefined</code>, trừ khi có giá trị mặc định: <code>function multiply(a, b = 1)</code> [[mdn-func]]. Python cũng có giá trị mặc định; tài liệu cảnh báo giá trị mặc định chỉ tính <strong>một lần</strong>, nên mặc định là danh sách rỗng <code>[]</code> sẽ bị dùng chung giữa các lần gọi; dùng <code>None</code> rồi tạo mới bên trong [[py-control]].</p>

<h3>Phạm vi</h3>
<p>Biến khai báo <strong>trong</strong> hàm không truy cập được từ bên ngoài; hàm thì đọc được biến ở phạm vi bao quanh, không có chiều ngược lại. Gọi tên biến không tồn tại ở phạm vi hiện tại sẽ báo <code>ReferenceError: ... is not defined</code> [[mdn-func]].</p>

<div class="practice">
<h4>Bốn câu hỏi khi đọc một hàm</h4>
<ol>
  <li><strong>Tên nói gì?</strong> <code>getX</code>, <code>calcX</code> thường chỉ đọc, tính; <code>saveX</code>, <code>updateX</code>, <code>deleteX</code>, <code>cancelX</code> thường ghi.</li>
  <li><strong>Nhận gì?</strong> Đầu vào đến từ đâu: người dùng nhập (không tin được), database, hay hàm khác.</li>
  <li><strong>Trả gì?</strong> Mọi nhánh đều có return chưa? Nhánh lỗi trả gì?</li>
  <li><strong>Tác dụng phụ?</strong> Có ghi database, đổi biến toàn cục, gửi tin, xóa dữ liệu không? Hàm \"calc\" mà lại ghi database là dấu hiệu đáng ngờ.</li>
</ol>
<p>Hàm tốt thường làm <strong>một việc</strong> và tên đúng với việc đó. Hàm dài hàng trăm dòng làm nhiều việc là chỗ lỗi hay trốn.</p>
</div>
`,
      example: `
<p><strong>Bài tập đọc: hàm này có vấn đề gì?</strong></p>
<pre><code>let currentStock = 100;

function calcRemaining(qtySold) {
  currentStock = currentStock - qtySold;
  if (currentStock &lt; 0) {
    return "Âm kho";
  }
}

const result = calcRemaining(30);
console.log(result);</code></pre>
<p><em>Đáp án:</em></p>
<ol>
  <li>Tên \"calc\" (tính) nhưng hàm <strong>sửa biến bên ngoài</strong> <code>currentStock</code>: gọi hai lần là trừ kho hai lần.</li>
  <li>Nhánh không âm kho <strong>không có return</strong> nên <code>result</code> là <code>undefined</code>; màn hình in ra <code>undefined</code>.</li>
  <li>Hàm trả về chữ \"Âm kho\" ở một nhánh và không gì ở nhánh khác: nơi gọi khó xử lý. Nên tách: một hàm tính số còn lại (không sửa gì), một chỗ riêng ghi kho trong transaction (B3.3).</li>
</ol>
`,
      mistakes: [
        "Đọc tên hàm mà không xem nó có ghi dữ liệu hay không.",
        "Quên return ở một nhánh, nhận về undefined/None.",
        "Viết tên hàm nhưng quên dấu (), hàm không chạy.",
        "Python: dùng [] làm giá trị mặc định của tham số.",
        "Hàm tính toán mà sửa biến toàn cục."
      ],
      quiz: [
        { q: "Định nghĩa một hàm có làm nó chạy không?", options: ["Có, chạy ngay", "Không, phải gọi hàm mới chạy", "Chỉ chạy trong Python", "Chạy khi lưu file"], answer: 1, explain: "Defining a function doesn't run it." },
        { q: "Hàm Python không có câu return trả về gì?", options: ["0", "\"\"", "None", "Lỗi"], answer: 2, explain: "Theo Python tutorial." },
        { q: "Biến khai báo bên trong hàm có dùng được ở ngoài hàm không?", options: ["Có", "Không, sẽ báo ReferenceError (JS)", "Chỉ khi dùng const", "Chỉ trong Python"], answer: 1, explain: "Function scope." }
      ]
    },

    /* ---------------------------------------------------------------- C1.5 */
    {
      id: "c1-5",
      keypoints: [
        "Mảng (JS) / list (Python): danh sách có thứ tự, đánh số từ 0. Phần tử cuối là arr[arr.length - 1] (JS) hoặc lst[-1] (Python).",
        "Object (JS) / dict (Python): tập cặp khóa: giá trị, ví dụ {\"code\": \"SP01\", \"price\": 25000}. Đọc bằng obj.price, obj[\"price\"] (JS) hoặc d[\"price\"] (Python).",
        "Python: d[\"khoa_khong_co\"] báo KeyError; d.get(\"khoa\") trả None. JS: đọc khóa không có trả undefined, không báo lỗi, nên lỗi dễ đi xa.",
        "map tạo mảng mới bằng cách biến đổi từng phần tử; filter giữ phần tử thỏa điều kiện.",
        "JSON là dạng chữ của object/mảng để gửi qua mạng: chuỗi và tên trường dùng nháy kép, không dấu phẩy thừa, không chú thích. JSON.parse: chữ → object; JSON.stringify: object → chữ."
      ],
      title: "Danh sách, object và JSON",
      minutes: 30,
      level: "Essential",
      prereq: ["c1-4"],
      sources: ["mdn-arrays", "mdn-json", "mdn-eq", "py-ds", "py-intro"],
      problem: "Mọi dữ liệu trong app đơn hàng là danh sách các object: đơn hàng có danh sách dòng hàng, mỗi dòng có mã, số lượng, đơn giá. Firestore, API, n8n, AI structured output đều trao đổi JSON. Đọc được dữ liệu lồng nhau như order.lines[0].price là đọc được nửa số code nghiệp vụ.",
      concepts: [
        { term: "Array / List", vi: "Mảng / Danh sách", def: "Dãy giá trị có thứ tự, truy cập theo số thứ tự (chỉ số)." },
        { term: "Index", vi: "Chỉ số", def: "Số thứ tự của phần tử, bắt đầu từ 0." },
        { term: "Object / Dictionary", vi: "Đối tượng / Từ điển", def: "Tập cặp khóa: giá trị, truy cập theo tên khóa." },
        { term: "Key / Value", vi: "Khóa / Giá trị", def: "Tên trường / dữ liệu của trường đó." },
        { term: "JSON", vi: "Định dạng dữ liệu JSON", def: "Dạng văn bản của object và mảng, dùng để lưu và gửi dữ liệu." },
        { term: "Parse / Serialize", vi: "Phân tích / Tuần tự hóa", def: "Chữ JSON → dữ liệu dùng được / dữ liệu → chữ JSON." }
      ],
      body: `
<p>Mảng giống <strong>dãy ngăn tủ đánh số</strong> 0, 1, 2…: lấy đồ theo số ngăn. Object giống <strong>phiếu thông tin</strong> có các ô có tên: \"Mã\", \"Tên\", \"Giá\": lấy theo tên ô. JSON là phiếu đó được <strong>chép thành chữ</strong> để gửi qua bưu điện; bên nhận chép ngược lại thành phiếu.</p>

<h3>Mảng / list</h3>
<div class="table-wrap"><table>
<thead><tr><th>Ý nghĩa</th><th>JavaScript</th><th>Python</th></tr></thead>
<tbody>
<tr><td>Tạo</td><td><code>const fruits = ["Cam", "Bưởi", "Xoài"];</code></td><td><code>fruits = ["Cam", "Bưởi", "Xoài"]</code></td></tr>
<tr><td>Phần tử đầu</td><td><code>fruits[0]</code> → \"Cam\"</td><td><code>fruits[0]</code></td></tr>
<tr><td>Phần tử cuối</td><td><code>fruits[fruits.length - 1]</code></td><td><code>fruits[-1]</code></td></tr>
<tr><td>Số phần tử</td><td><code>fruits.length</code></td><td><code>len(fruits)</code></td></tr>
<tr><td>Thêm vào cuối</td><td><code>fruits.push("Ổi")</code></td><td><code>fruits.append("Ổi")</code></td></tr>
</tbody></table></div>
<p>MDN: phần tử mảng đánh số <strong>từ 0</strong>; số phần tử lấy bằng <code>length</code>; <code>push()</code> thêm vào cuối. <code>map()</code> gọi một hàm cho từng phần tử và gom kết quả thành <strong>mảng mới</strong>; <code>filter()</code> giữ những phần tử mà hàm trả <code>true</code> [[mdn-arrays]]. Python: list sửa được nội dung, có chỉ số, cắt lát, <code>append()</code> [[py-intro]]; <code>len()</code> trả số phần tử [[py-ds]].</p>
<pre><code>// JS: tổng tiền các dòng có số lượng &gt; 0
const total = lines
  .filter(l =&gt; l.qty &gt; 0)        // giữ dòng có số lượng
  .map(l =&gt; l.qty * l.price)     // đổi mỗi dòng thành thành tiền
  .reduce((sum, x) =&gt; sum + x, 0); // cộng dồn, bắt đầu từ 0</code></pre>

<h3>Object / dict</h3>
<div class="table-wrap"><table>
<thead><tr><th>Ý nghĩa</th><th>JavaScript</th><th>Python</th></tr></thead>
<tbody>
<tr><td>Tạo</td><td><code>const p = { code: "SP01", price: 25000 };</code></td><td><code>p = {"code": "SP01", "price": 25000}</code></td></tr>
<tr><td>Đọc</td><td><code>p.price</code> hoặc <code>p["price"]</code></td><td><code>p["price"]</code></td></tr>
<tr><td>Đọc khóa có thể không có</td><td><code>p.discount</code> → <code>undefined</code></td><td><code>p.get("discount")</code> → <code>None</code></td></tr>
<tr><td>Gán, thêm khóa</td><td><code>p.price = 27000;</code></td><td><code>p["price"] = 27000</code></td></tr>
</tbody></table></div>
<p>Python mô tả dict là tập cặp <strong>khóa: giá trị</strong> với khóa duy nhất; gán vào khóa đã có thì giá trị cũ bị thay; đọc khóa không tồn tại bằng <code>d[key]</code> báo <code>KeyError</code>, còn <code>get()</code> trả <code>None</code> hoặc giá trị mặc định; <code>for k, v in d.items()</code> duyệt cả khóa và giá trị [[py-ds]].</p>

<h3>JSON</h3>
<p>Theo MDN [[mdn-json]]:</p>
<ul>
  <li>JSON là định dạng dữ liệu dạng văn bản theo cú pháp object JavaScript, dùng để <strong>gửi dữ liệu qua mạng</strong>.</li>
  <li>Quy tắc: chuỗi và tên thuộc tính dùng <strong>nháy kép</strong>; không có <strong>dấu phẩy thừa</strong> cuối danh sách; <strong>không có chú thích</strong>; chỉ chứa chuỗi, số, <code>true</code>, <code>false</code>, <code>null</code>, object, mảng (không có hàm, ngày tháng dạng Date). Một dấu phẩy hay hai chấm đặt sai cũng làm JSON hỏng.</li>
  <li><code>JSON.parse()</code>: chữ JSON → object; <code>JSON.stringify()</code>: object → chữ JSON. Khi dùng <code>fetch</code>, <code>response.json()</code> trả thẳng object.</li>
  <li>Dữ liệu lồng nhau đọc bằng chấm và ngoặc vuông, ví dụ <code>superHeroes.members[1].powers[2]</code>: phần tử thứ hai của members, rồi phần tử thứ ba của powers.</li>
</ul>
<pre><code>{
  "orderNo": "HD-0105",
  "customerCode": "KH-A01",
  "lines": [
    { "sku": "CAM-VINH", "qty": 3, "price": 25000 },
    { "sku": "BUOI-DIEN", "qty": 2, "price": 45000 }
  ],
  "status": "posted"
}</code></pre>
<p>Đọc: <code>order.lines[1].sku</code> là <code>\"BUOI-DIEN\"</code>; <code>order.lines.length</code> là 2.</p>

<div class="practice">
<h4>Bẫy hay gặp khi đọc dữ liệu</h4>
<ul>
  <li>Đọc <code>order.lines[0].price</code> khi <code>lines</code> rỗng: <code>lines[0]</code> là <code>undefined</code>, đọc tiếp <code>.price</code> sẽ báo lỗi \"cannot read properties of undefined\" (C1.6).</li>
  <li>Gõ sai tên khóa (<code>prcie</code>) trong JS không báo lỗi, chỉ ra <code>undefined</code>, rồi phép tính ra <code>NaN</code>.</li>
  <li>Hai object giống hệt nội dung vẫn không \"bằng nhau\" khi so sánh bằng <code>===</code>, vì JS so object theo tham chiếu [[mdn-eq]].</li>
</ul>
</div>
`,
      example: `
<p><strong>Bài tập đọc: dùng JSON đơn hàng ở trên.</strong></p>
<pre><code>const order = JSON.parse(text);         // text là chuỗi JSON ở trên
const skus = order.lines.map(l =&gt; l.sku);
const big = order.lines.filter(l =&gt; l.qty * l.price &gt; 80000);
console.log(skus);           // (1)
console.log(big.length);     // (2)
console.log(order.discount); // (3)
console.log(order.lines[2].sku); // (4)</code></pre>
<p><em>Đáp án:</em> (1) <code>[\"CAM-VINH\", \"BUOI-DIEN\"]</code>. (2) <code>1</code>: dòng 1 là 75.000, dòng 2 là 90.000. (3) <code>undefined</code>: không có khóa discount, không báo lỗi. (4) <strong>Lỗi</strong>: chỉ có 2 dòng (chỉ số 0 và 1), <code>lines[2]</code> là undefined nên đọc <code>.sku</code> báo TypeError.</p>
`,
      mistakes: [
        "Quên chỉ số bắt đầu từ 0, lấy nhầm phần tử.",
        "Gõ sai tên khóa trong JS, nhận undefined thay vì lỗi.",
        "Viết JSON bằng nháy đơn, có dấu phẩy thừa, hoặc có chú thích.",
        "Đọc sâu vào dữ liệu lồng nhau mà không kiểm phần tử có tồn tại.",
        "Python: dùng d[key] cho khóa có thể thiếu thay vì d.get(key)."
      ],
      quiz: [
        { q: "Phần tử đầu tiên của mảng JavaScript có chỉ số bao nhiêu?", options: ["1", "0", "-1", "Tùy mảng"], answer: 1, explain: "Indexing starts at zero." },
        { q: "Trong Python, d[\"khong_co\"] với khóa không tồn tại thì sao?", options: ["Trả None", "Báo KeyError", "Trả chuỗi rỗng", "Tạo khóa mới"], answer: 1, explain: "Muốn trả None thì dùng d.get()." },
        { q: "Điều nào KHÔNG hợp lệ trong JSON?", options: ["Tên trường trong nháy kép", "Giá trị null", "Dấu phẩy thừa sau phần tử cuối", "Mảng lồng trong object"], answer: 2, explain: "JSON không cho phép trailing comma." },
        { q: "filter() trả về gì?", options: ["Một số", "Mảng mới gồm các phần tử thỏa điều kiện", "Sửa mảng gốc", "true/false"], answer: 1, explain: "Theo MDN Arrays." }
      ]
    },

    /* ---------------------------------------------------------------- C1.6 */
    {
      id: "c1-6",
      keypoints: [
        "Ba loại lỗi: cú pháp (viết sai, code không chạy), lỗi khi chạy (đang chạy thì hỏng), lỗi logic (chạy êm nhưng kết quả sai, không có thông báo nào).",
        "Thông báo lỗi JS ở Console: phần đầu nói chuyện gì (TypeError, ReferenceError, SyntaxError…), phần sau là file:dòng:cột.",
        "Traceback Python: đọc DÒNG CUỐI trước (loại lỗi + mô tả), rồi đọc ngược lên để thấy chuỗi hàm đã gọi tới chỗ lỗi.",
        "Chỗ báo lỗi chưa chắc là chỗ cần sửa; dò ngược xem giá trị sai bắt đầu từ đâu.",
        "try/catch (JS), try/except (Python) bắt lỗi để xử lý; bắt lỗi rồi im lặng bỏ qua là giấu bệnh. Lỗi logic: in giá trị ra (console.log, print) để so với điều mình nghĩ."
      ],
      title: "Đọc thông báo lỗi và stack trace",
      minutes: 30,
      level: "Essential",
      prereq: ["c1-5", "b1-3"],
      sources: ["mdn-wrong", "py-errors", "mdn-control"],
      problem: "Màn hình trắng, Console báo một dòng đỏ dài. Phản xạ thường là chép nguyên khối gửi AI. Đọc được thông báo lỗi giúp bạn tự sửa phần lớn lỗi đơn giản, và khi phải nhờ AI thì gửi đúng thông tin, nhận lời giải đúng hơn.",
      concepts: [
        { term: "Syntax error", vi: "Lỗi cú pháp", def: "Viết sai quy tắc ngôn ngữ; code không chạy hoặc dừng giữa chừng." },
        { term: "Runtime error / Exception", vi: "Lỗi khi chạy / Ngoại lệ", def: "Cú pháp đúng nhưng có sự cố trong lúc chạy." },
        { term: "Logic error", vi: "Lỗi logic", def: "Chạy được, không báo gì, nhưng kết quả sai." },
        { term: "Stack trace / Traceback", vi: "Dấu vết ngăn xếp", def: "Danh sách các hàm đang gọi nhau tại thời điểm lỗi, chỉ ra đường đi tới chỗ lỗi." },
        { term: "try / catch / except", vi: "Bắt lỗi", def: "Khối thử chạy và khối xử lý khi có lỗi." },
        { term: "finally", vi: "Khối luôn chạy", def: "Chạy dù có lỗi hay không, thường để dọn dẹp." }
      ],
      body: `
<p>Thông báo lỗi giống <strong>đèn báo trên xe máy</strong>: nó cho biết loại sự cố (hết xăng, thiếu nhớt) và nơi phát hiện. Nhưng đèn \"thiếu nhớt\" sáng không có nghĩa lỗi nằm ở đèn; nguyên nhân có thể là ron bị rò ở chỗ khác. Lỗi logic thì như xe chạy êm nhưng đồng hồ km chạy sai: không đèn nào báo.</p>

<h3>Ba loại lỗi</h3>
<p>MDN chia lỗi thành [[mdn-wrong]]:</p>
<ul>
  <li><strong>Lỗi cú pháp</strong>: viết sai, chương trình không chạy hoặc dừng giữa chừng, thường có thông báo.</li>
  <li><strong>Lỗi khi chạy</strong>: cú pháp đúng nên bắt đầu chạy được, nhưng có sự cố trong lúc chạy, ví dụ gọi thứ không phải hàm.</li>
  <li><strong>Lỗi logic</strong>: chạy thành công nhưng kết quả sai; thường khó sửa hơn vì không có thông báo nào dẫn đường.</li>
</ul>
<p>Python cũng phân biệt <strong>lỗi cú pháp</strong> (phát hiện trước khi chạy) và <strong>ngoại lệ</strong> (phát hiện trong khi chạy) [[py-errors]].</p>

<h3>Đọc lỗi JavaScript trong Console</h3>
<pre><code>Uncaught TypeError: guessSubmit.addeventListener is not a function
    number-game-errors.html:87:19</code></pre>
<p>Phần đầu nói <strong>chuyện gì</strong>; phần sau là <strong>vị trí</strong>: dòng 87, ký tự 19 của file. Nguyên nhân ở đây là viết <code>addeventListener</code> thay vì <code>addEventListener</code>, vì JavaScript phân biệt hoa thường [[mdn-wrong]]. Một ví dụ khác: <code>can't access property \"textContent\", lowOrHi is null</code> (Chrome viết khác: <code>Cannot set properties of null</code>), do <code>querySelector</code> không tìm thấy phần tử vì thiếu dấu chấm trước tên class. Mỗi trình duyệt diễn đạt lỗi hơi khác nhau [[mdn-wrong]].</p>
<div class="table-wrap"><table>
<thead><tr><th>Thông báo hay gặp (JS)</th><th>Thường có nghĩa</th><th>Kiểm gì</th></tr></thead>
<tbody>
<tr><td><code>X is not defined</code> (ReferenceError)</td><td>Dùng tên chưa khai báo, gõ sai tên, ngoài phạm vi</td><td>Chính tả, hoa thường, nơi khai báo (C1.4)</td></tr>
<tr><td><code>X is not a function</code> (TypeError)</td><td>Gọi () trên thứ không phải hàm</td><td>Tên hàm, hoa thường, thư viện đã tải chưa</td></tr>
<tr><td><code>Cannot read properties of undefined/null</code></td><td>Đọc .tên trên giá trị rỗng</td><td>Dữ liệu có về chưa, phần tử có tồn tại (C1.5)</td></tr>
<tr><td><code>Unexpected token</code>, <code>missing ) after argument list</code> (SyntaxError)</td><td>Thiếu, thừa ngoặc, dấu phẩy, nháy</td><td>Dòng báo lỗi và dòng ngay trước</td></tr>
</tbody></table></div>

<h3>Đọc traceback Python</h3>
<pre><code>Traceback (most recent call last):
  File "report.py", line 12, in &lt;module&gt;
    total = sum_lines(rows)
  File "report.py", line 5, in sum_lines
    total += row["qty"] * row["price"]
KeyError: 'price'</code></pre>
<ul>
  <li><strong>Dòng cuối cho biết chuyện gì xảy ra</strong>: loại ngoại lệ và chi tiết [[py-errors]]. Ở đây: thiếu khóa <code>'price'</code>.</li>
  <li>Các dòng phía trên là <strong>bối cảnh</strong> nơi lỗi xảy ra, mỗi khung gồm file, số dòng, dòng code [[py-errors]]. Đọc từ dưới lên: lỗi ở dòng 5 trong <code>sum_lines</code>, được gọi từ dòng 12.</li>
  <li>Các ví dụ trong tài liệu: <code>ZeroDivisionError: division by zero</code>, <code>NameError: name 'spam' is not defined</code>, <code>TypeError: can only concatenate str (not \"int\") to str</code> [[py-errors]].</li>
  <li>Với lỗi cú pháp, mũi tên chỉ chỗ phát hiện lỗi, <strong>nhưng chỗ đó không phải lúc nào cũng là chỗ cần sửa</strong> [[py-errors]]. MDN cũng nói lỗi không nhất thiết nằm ở dòng được báo [[mdn-wrong]].</li>
</ul>

<h3>Bắt lỗi trong code</h3>
<p>JS: code trong <code>try</code> chạy bình thường; có lỗi thì nhảy ngay sang <code>catch</code>; <code>finally</code> chạy dù có lỗi hay không, hợp để dọn dẹp [[mdn-control]]. Python: <code>try/except/else/finally</code>; tài liệu khuyên bắt lỗi <strong>càng cụ thể càng tốt</strong> và để lỗi không lường trước được đi tiếp lên trên [[py-errors]].</p>

<h3>Lỗi logic: in ra để xem</h3>
<p>Lỗi logic không có thông báo, nên MDN gợi ý in giá trị bằng <code>console.log()</code> để xem code thực sự làm gì; ví dụ <code>Math.floor(Math.random()) + 1</code> luôn ra 1 vì làm tròn xuống số từ 0 tới dưới 1 luôn được 0 [[mdn-wrong]].</p>

<div class="practice">
<h4>Quy trình 5 bước (khớp nguyên tắc gỡ lỗi của dự án)</h4>
<ol>
  <li><strong>Đọc lỗi</strong>: loại lỗi + mô tả + file:dòng.</li>
  <li><strong>Tái hiện</strong>: làm lại đúng thao tác, có ra lỗi lại không.</li>
  <li><strong>Khoanh vùng</strong>: dữ liệu, code, cấu hình, hay quyền? (lỗi <code>permission-denied</code> của Firestore là quyền, không phải code).</li>
  <li><strong>Giả thuyết</strong>: \"lines rỗng nên lines[0] undefined\".</li>
  <li><strong>Kiểm chứng</strong>: in giá trị ra, hoặc thử với dữ liệu khác.</li>
</ol>
<h4>Khi nhờ AI sửa lỗi, gửi kèm</h4>
<p>Thông báo lỗi đầy đủ, đoạn code quanh dòng lỗi, bạn đã làm thao tác gì, kết quả mong đợi và kết quả thật. <strong>Ẩn danh</strong> tên khách, số điện thoại, khóa API có trong log trước khi dán.</p>
<h4>Dấu hiệu đáng ngờ khi đọc code</h4>
<p><code>catch (e) {}</code> rỗng, hoặc <code>except: pass</code>: lỗi bị nuốt im lặng, dữ liệu có thể đã ghi dở mà không ai biết.</p>
</div>
`,
      example: `
<p><strong>Bài tập đọc: đọc lỗi và đoán nguyên nhân.</strong></p>
<pre><code>Uncaught TypeError: Cannot read properties of undefined (reading 'price')
    at calcTotal (orders.js:142:31)
    at HTMLButtonElement.onCheckout (orders.js:210:5)</code></pre>
<ol>
  <li>Loại lỗi gì, đang đọc thuộc tính nào?</li>
  <li>Lỗi xảy ra trong hàm nào, dòng nào? Ai gọi hàm đó?</li>
  <li>Giả thuyết hợp lý nhất?</li>
</ol>
<p><em>Đáp án:</em> (1) TypeError: đọc <code>price</code> trên một giá trị <code>undefined</code>. (2) Trong <code>calcTotal</code> ở orders.js dòng 142; được gọi từ <code>onCheckout</code> dòng 210, tức khi bấm nút thanh toán. (3) Có một dòng hàng (hoặc sản phẩm tra theo mã) không tồn tại, ví dụ giỏ có dòng trống hoặc mã sản phẩm đã đổi. Kiểm chứng: in giỏ hàng ra ngay trước dòng 142.</p>
`,
      mistakes: [
        "Chỉ đọc chữ đỏ đầu tiên, bỏ qua tên file và số dòng.",
        "Đọc traceback Python từ trên xuống thay vì đọc dòng cuối trước.",
        "Sửa đúng dòng được báo trong khi nguyên nhân ở dữ liệu truyền vào từ trước.",
        "Bắt lỗi rồi bỏ trống catch/except.",
        "Dán log có dữ liệu khách thật vào AI."
      ],
      quiz: [
        { q: "Traceback Python: nên đọc dòng nào trước?", options: ["Dòng đầu tiên", "Dòng cuối cùng: loại lỗi và mô tả", "Dòng giữa", "Không cần đọc"], answer: 1, explain: "The last line of the error message indicates what happened." },
        { q: "Lỗi logic khác lỗi cú pháp ở điểm nào?", options: ["Lỗi logic luôn có thông báo đỏ", "Chương trình chạy được nhưng kết quả sai, thường không có thông báo", "Lỗi logic chỉ có trong Python", "Không khác"], answer: 1, explain: "Theo MDN What went wrong." },
        { q: "Dòng mà thông báo lỗi chỉ tới có chắc là dòng cần sửa?", options: ["Luôn luôn", "Không nhất thiết; cần dò ngược nguồn gốc giá trị sai", "Chỉ với JavaScript", "Chỉ với Python"], answer: 1, explain: "Cả MDN và Python tutorial đều lưu ý điều này." }
      ]
    }
  ]
});
