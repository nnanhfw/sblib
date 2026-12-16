/* Module 80/20 · JS — Đọc hiểu JavaScript, môn thứ hai của mục Code
   Thuộc tab "80/20", nhóm "Code". Nguồn kiểm tra ngày 13/12/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn.
   Học sau môn PY: bài nào cũng đối chiếu với Python và chỉ dạy chỗ khác. 9 bài, theo thứ tự JS.1 → JS.9. */
(function () {
  const L = [];
  const SOURCES = {
    "js-guide": { title: "JavaScript Guide", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide" },
    "mdn-equality": { title: "Equality comparisons and sameness", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness" },
    "mdn-falsy": { title: "Falsy", publisher: "MDN Web Docs (Glossary)", url: "https://developer.mozilla.org/en-US/docs/Glossary/Falsy" },
    "mdn-optional": { title: "Optional chaining (?.)", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining" },
    "mdn-nullish": { title: "Nullish coalescing operator (??)", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing" },
    "mdn-destructuring": { title: "Destructuring", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring" },
    "mdn-arrow": { title: "Arrow function expressions", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions" },
    "mdn-functions": { title: "Functions (JavaScript Guide)", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions" },
    "mdn-sort": { title: "Array.prototype.sort()", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort" },
    "mdn-reduce": { title: "Array.prototype.reduce()", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce" },
    "mdn-promises": { title: "Using promises", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises" },
    "mdn-fetch": { title: "Using the Fetch API", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch" },
    "mdn-modules": { title: "JavaScript modules", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules" },
    "node-esm": { title: "Modules: ECMAScript modules", publisher: "Node.js Documentation", url: "https://nodejs.org/api/esm.html" },
    "mdn-dom": { title: "Introduction to the DOM", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction" },
    "n8n-code": { title: "Using the Code node", publisher: "n8n Docs", url: "https://docs.n8n.io/code/code-node/" },
    "n8n-input": { title: "Current node input ($input)", publisher: "n8n Docs", url: "https://docs.n8n.io/code/builtin/current-node-input/" },
    "n8n-data": { title: "Understand n8n's data structure", publisher: "n8n Docs", url: "https://docs.n8n.io/data/data-structure/" },
    "gas-sheets": { title: "Extend Google Sheets", publisher: "Google Apps Script (Google for Developers)", url: "https://developers.google.com/apps-script/guides/sheets" },
    "fs-get": { title: "Get data with Cloud Firestore", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/firestore/query-data/get-data" }
  };

  /* ---------------------------------------------------------------- JS.1 */
  L.push({
    id: "p5-1",
    title: "Từ Python sang JavaScript: bản đồ đối chiếu",
    minutes: 30,
    level: "Essential",
    prereq: ["p2-9"],
    sources: ["js-guide", "node-esm"],
    keypoints: [
      "Mô hình tư duy của môn PY giữ nguyên: máy chạy từ trên xuống, phép gán vế phải trước, tên là nhãn dán, trace bằng bảng.",
      "Khối lệnh dùng { } chứ không dùng thụt lề. Thụt lề trong JS chỉ để người đọc; máy nhìn dấu ngoặc.",
      "const: tên không gán lại được (nhưng object/array bên trong vẫn sửa được); let: gán lại được; var: kiểu cũ, gặp thì đọc như let nhưng cẩn thận phạm vi.",
      "JS chạy ở nhiều nơi: trình duyệt (app đơn hàng, trang web), Node.js (script, server), Apps Script (Google Sheets), node Code của n8n. Mỗi nơi có thêm các đối tượng riêng.",
      "Bảng đối chiếu: True/False/None → true/false/null (và undefined); and/or/not → && || !; len(x) → x.length; print → console.log; # → //."
    ],
    problem: "App đơn hàng của bạn là HTML + JavaScript + Firestore. Tool hóa đơn là Apps Script, cũng là JavaScript. Node Code trong n8n viết bằng JavaScript. Bạn đã đọc được Python, nhưng mở file JS lại thấy ngoặc nhọn, dấu chấm phẩy, =>, ===, ?. khắp nơi. Tin tốt: khoảng 70% kiến thức đọc code đã có từ môn PY. Môn này chỉ dạy 30% khác biệt, và những bẫy riêng của JS.",
    concepts: [
      { term: "JavaScript (JS)", vi: "JavaScript", def: "Ngôn ngữ lập trình chạy trong trình duyệt, Node.js, Apps Script và nhiều công cụ khác." },
      { term: "Runtime", vi: "Môi trường chạy", def: "Nơi code JS được thực thi: trình duyệt, Node.js, Apps Script, n8n. Mỗi nơi cung cấp đối tượng riêng." },
      { term: "Block", vi: "Khối lệnh", def: "Nhóm câu lệnh nằm trong cặp ngoặc nhọn { }." },
      { term: "const / let / var", vi: "Khai báo biến", def: "const không gán lại được; let gán lại được; var là cách cũ, phạm vi khác." },
      { term: "Semicolon", vi: "Dấu chấm phẩy", def: "Kết thúc câu lệnh; thường có, đôi khi bị bỏ, JS tự thêm trong nhiều trường hợp." },
      { term: "console.log", vi: "In ra console", def: "Tương đương print trong Python; kết quả hiện ở console của trình duyệt hoặc terminal." }
    ],
    body: `
<h3>Cái gì giữ nguyên</h3>
<p>Mọi thứ cốt lõi của môn PY áp dụng y nguyên: máy chạy từ trên xuống, mỗi lần một dòng; phép gán tính vế phải trước; list/dict sửa tại chỗ được và bẫy "hai nhãn một đối tượng" (PY.2); hàm chỉ chạy khi được gọi, return khác print (PY.4); đọc lỗi từ chỗ cụ thể nhất (PY.6); tìm điểm vào trước khi đọc (PY.8). Hướng dẫn JavaScript của MDN trình bày ngôn ngữ theo đúng các khối này: kiểu và biến, điều khiển luồng, vòng lặp, hàm, object [[js-guide]].</p>

<h3>Bảng đối chiếu</h3>
<div class="table-wrap"><table><thead><tr><th>Python</th><th>JavaScript</th><th>Ghi chú</th></tr></thead><tbody>
<tr><td><code># comment</code></td><td><code>// comment</code>, <code>/* nhiều dòng */</code></td><td></td></tr>
<tr><td><code>x = 5</code></td><td><code>let x = 5;</code> / <code>const x = 5;</code></td><td>Lần đầu tạo tên phải có let/const</td></tr>
<tr><td><code>True, False, None</code></td><td><code>true, false, null</code></td><td>JS có thêm <code>undefined</code> (JS.2)</td></tr>
<tr><td><code>and, or, not</code></td><td><code>&amp;&amp;, ||, !</code></td><td></td></tr>
<tr><td><code>==</code></td><td><code>===</code></td><td>JS cũng có <code>==</code> nhưng nghĩa khác (JS.2)</td></tr>
<tr><td><code>f"Bán {sl} kg"</code></td><td><code>\`Bán \${sl} kg\`</code></td><td>Dấu backtick, biến trong <code>\${ }</code></td></tr>
<tr><td><code>len(ds)</code></td><td><code>ds.length</code></td><td>Thuộc tính, không có ngoặc</td></tr>
<tr><td><code>list</code>, <code>dict</code></td><td>array <code>[ ]</code>, object <code>{ }</code></td><td>JS.3</td></tr>
<tr><td><code>print(x)</code></td><td><code>console.log(x)</code></td><td></td></tr>
<tr><td><code>def ten(a):</code></td><td><code>function ten(a) { }</code> hoặc <code>const ten = (a) =&gt; { }</code></td><td>JS.4</td></tr>
<tr><td><code>elif</code></td><td><code>else if</code></td><td></td></tr>
<tr><td><code>for x in ds:</code></td><td><code>for (const x of ds) { }</code></td><td>Chữ <strong>of</strong>, không phải in (JS.5)</td></tr>
<tr><td><code>try/except</code></td><td><code>try { } catch (e) { }</code></td><td></td></tr>
</tbody></table></div>

<h3>Ngoặc nhọn thay cho thụt lề</h3>
<pre><code>if (tong &gt; 500000) {
  phiGiao = 0;
  ghiChu = "Miễn phí giao";
} else if (tong &gt; 200000) {
  phiGiao = 15000;
} else {
  phiGiao = 30000;
}</code></pre>
<p>Điều kiện nằm trong ngoặc tròn, thân khối trong ngoặc nhọn. Thụt lề chỉ giúp người đọc; máy nhìn ngoặc. Khi code bị định dạng lộn xộn (hay gặp khi copy từ nơi khác), đừng tin thụt lề: dò theo cặp ngoặc. Trình soạn thảo như VS Code tô sáng cặp ngoặc tương ứng khi đặt con trỏ vào một ngoặc.</p>
<p>Bẫy: <code>if</code> không có ngoặc nhọn chỉ áp dụng cho <strong>một</strong> câu lệnh ngay sau nó.</p>
<pre><code>if (daHuy)
  console.log("Bỏ qua");
  tong += tien;     // dòng này LUÔN chạy, dù thụt lề như thuộc if</code></pre>

<h3>const, let, var</h3>
<pre><code>const THUE = 0.08;     // không gán lại được: THUE = 0.1 → lỗi
let dem = 0;           // gán lại được
dem = dem + 1;

const gio = [];        // const chỉ khóa NHÃN, không khóa đồ bên trong
gio.push("Cam");       // được: sửa tại chỗ array
gio = [];              // lỗi: gán lại nhãn</code></pre>
<p>Quy ước hiện đại: mặc định dùng <code>const</code>, chỉ dùng <code>let</code> khi cần gán lại. Gặp <code>const</code> khi đọc là biết "tên này sẽ không trỏ sang giá trị khác", đọc nhanh hơn. <code>var</code> là cách khai báo cũ; code cũ và code Apps Script lâu năm hay có. Đọc nó gần như let, nhưng phạm vi của var là cả hàm chứ không phải khối { }, nên biến khai báo trong if vẫn thấy được bên ngoài if.</p>

<h3>JS chạy ở đâu: bốn nơi bạn sẽ gặp</h3>
<div class="table-wrap"><table><thead><tr><th>Nơi chạy</th><th>Ví dụ của bạn</th><th>Có thêm</th></tr></thead><tbody>
<tr><td>Trình duyệt</td><td>App đơn hàng (HTML + Firestore)</td><td><code>document</code>, <code>window</code>, DOM (JS.7)</td></tr>
<tr><td>Node.js</td><td>Script chạy bằng terminal, server, công cụ dòng lệnh</td><td>Đọc ghi file, <code>process.env</code>, npm (JS.7)</td></tr>
<tr><td>Google Apps Script</td><td>Tool xuất hóa đơn</td><td><code>SpreadsheetApp</code>, <code>GmailApp</code>… (JS.8)</td></tr>
<tr><td>n8n node Code</td><td>Bước biến đổi dữ liệu trong workflow</td><td><code>$input</code>, item với khóa json (JS.8)</td></tr>
</tbody></table></div>
<p>Phần ngôn ngữ (biến, if, hàm, array) giống nhau ở cả bốn nơi. Khác nhau ở các đối tượng mà môi trường cung cấp thêm. Câu hỏi "tên này từ đâu ra?" của PY.5 giờ có thêm đáp án thứ tư: <strong>do môi trường chạy cung cấp</strong>. Ngay trong Node.js cũng có hai hệ module (ES module và CommonJS), Node xác định theo đuôi file, trường "type" trong package.json, hoặc cú pháp trong file [[node-esm]]; bài JS.7 học cách đọc hai kiểu này.</p>
<div class="practice"><p>Cách thực hành nhanh nhất: mở trình duyệt, nhấn F12 (hoặc Cmd+Option+J trên Mac) để mở Console, gõ từng dòng JS và xem kết quả. Python Tutor cũng hỗ trợ JavaScript nếu bạn muốn xem từng bước như ở môn PY.</p></div>
`,
    example: `
<p><strong>Bài tập: "dịch" đoạn Python sang JavaScript, rồi đoán kết quả của đoạn JS ở dưới.</strong></p>
<pre><code># Python
tong = 0
for g in [30000, 45000, 15000]:
    if g &gt;= 20000 and not g == 45000:
        tong += g
print(f"Tổng: {tong}")</code></pre>
<pre><code>// JavaScript: đoán kết quả
const ds = ["Cam", "Ổi"];
ds.push("Bơ");
let n = ds.length;
if (n &gt; 2)
  console.log("Nhiều");
  console.log("Xong");
console.log(\`Có \${n} món\`);</code></pre>
<details><summary><strong>Xem đáp án</strong></summary>
<pre><code>let tong = 0;
for (const g of [30000, 45000, 15000]) {
  if (g &gt;= 20000 &amp;&amp; !(g === 45000)) {
    tong += g;
  }
}
console.log(\`Tổng: \${tong}\`);   // Tổng: 30000</code></pre>
<p>Đoạn JS in ra: <code>Nhiều</code>, <code>Xong</code>, <code>Có 3 món</code>. const ds vẫn push được vì const chỉ khóa nhãn. Dòng "Xong" chạy trong mọi trường hợp vì if không có ngoặc nhọn chỉ ôm một câu lệnh; ở đây n = 3 nên cả hai dòng đều in, nhưng nếu n = 1 thì "Xong" vẫn in.</p>
</details>
`,
    mistakes: [
      "Đọc khối lệnh theo thụt lề thay vì theo ngoặc nhọn.",
      "Nghĩ const nghĩa là object/array bên trong không đổi được.",
      "Viết for (x in ds) và tưởng giống Python; với array, in cho ra chỉ số (dạng chuỗi), of mới cho phần tử.",
      "Quên rằng if không ngoặc nhọn chỉ áp dụng cho một câu lệnh.",
      "Tìm định nghĩa của SpreadsheetApp, document, $input trong file; chúng do môi trường chạy cung cấp."
    ],
    quiz: [
      { q: "Python 'None' tương đương gì trong JS?", options: ["0", "null (và JS còn có undefined)", "false", "\"\""], answer: 1, explain: "JS có hai giá trị 'không có gì': null và undefined." },
      { q: "const ds = []; ds.push(1); Có lỗi không?", options: ["Có, const không đổi được", "Không, const chỉ khóa nhãn, array vẫn sửa tại chỗ được", "Có, push không tồn tại", "Tùy trình duyệt"], answer: 1, explain: "Gán lại ds = [...] mới lỗi." },
      { q: "len(ds) trong Python là gì trong JS?", options: ["len(ds)", "ds.len()", "ds.length", "ds.size()"], answer: 2, explain: "length là thuộc tính, không có ngoặc." },
      { q: "Trong JS, máy xác định khối lệnh bằng gì?", options: ["Thụt lề", "Ngoặc nhọn { }", "Dấu hai chấm", "Xuống dòng"], answer: 1, explain: "Thụt lề chỉ để người đọc." }
    ]
  });

  /* ---------------------------------------------------------------- JS.2 */
  L.push({
    id: "p5-2",
    title: "Kiểu dữ liệu và bẫy so sánh: ===, null, undefined",
    minutes: 30,
    level: "Essential",
    prereq: ["p5-1"],
    sources: ["mdn-equality", "mdn-falsy"],
    keypoints: [
      "JS tự đổi kiểu trong nhiều phép tính: \"5\" + 5 = \"55\" nhưng \"5\" * 2 = 10. Không báo lỗi như Python.",
      "Luôn đọc === (so sánh chặt, không đổi kiểu). Gặp == là cờ vàng: \"0\" == 0 là true.",
      "Hai giá trị 'không có gì': undefined (chưa gán, không có thuộc tính) và null (cố ý để trống). Đọc thuộc tính không tồn tại không lỗi mà ra undefined.",
      "Giá trị falsy: false, 0, \"\", null, undefined, NaN. Khác Python: [] và {} rỗng là TRUTHY trong JS.",
      "Chỉ có một kiểu số (number) cho cả nguyên và thập phân; có sai số như float. Chuỗi không phải số đổi sang số cho ra NaN, và NaN lan truyền âm thầm.",
      "Đổi kiểu rõ ràng: Number(\"12\"), parseInt(\"12\", 10), String(12). Kiểm tra số hợp lệ bằng Number.isFinite(x)."
    ],
    problem: "Trong app đơn hàng, tổng tiền một đơn hiện '3000045000' thay vì 75000. Trong tool khác, một đơn không có giảm giá lại bị coi là có giảm giá. Python sẽ báo lỗi TypeError ở những chỗ này; JavaScript thì lặng lẽ đổi kiểu và chạy tiếp với kết quả sai. Đây là nhóm lỗi phổ biến nhất khi đọc và sửa code JS.",
    concepts: [
      { term: "Type coercion", vi: "Tự đổi kiểu", def: "JS tự chuyển giá trị sang kiểu khác khi phép tính cần, ví dụ số thành chuỗi khi cộng với chuỗi." },
      { term: "Strict equality (===)", vi: "So sánh chặt", def: "So sánh không đổi kiểu: khác kiểu là khác nhau." },
      { term: "Loose equality (==)", vi: "So sánh lỏng", def: "Đổi về cùng kiểu rồi mới so sánh; kết quả khó đoán." },
      { term: "undefined", vi: "Chưa xác định", def: "Giá trị của biến chưa gán, thuộc tính không tồn tại, hàm không return." },
      { term: "NaN", vi: "Không phải số", def: "Kết quả của phép tính số không hợp lệ, ví dụ Number(\"abc\")." },
      { term: "Falsy / truthy", vi: "Coi là sai / đúng", def: "Giá trị bị coi là false / true khi đặt vào if." }
    ],
    body: `
<h3>Bẫy số 1: tự đổi kiểu</h3>
<pre><code>"5" + 5        // "55"   dấu + gặp chuỗi thì NỐI chuỗi
"5" - 2        // 3      dấu - không áp dụng cho chuỗi nên đổi "5" thành số
"5" * "2"      // 10
"30000" + 45000          // "3000045000"   ← lỗi tổng tiền ở app đơn hàng
Number("30000") + 45000  // 75000</code></pre>
<p>Python gặp <code>"5" + 5</code> thì dừng với TypeError (PY.1). JS thì đổi kiểu và chạy tiếp. Giá trị lấy từ ô input HTML, từ query string, từ ô Google Sheets định dạng chữ, từ JSON có số dạng chuỗi đều là chuỗi. Khi đọc một phép cộng trong JS, luôn hỏi: <em>hai vế chắc chắn là số chưa?</em></p>

<h3>Bẫy số 2: == và ===</h3>
<p>MDN giải thích: <code>==</code> đổi hai vế về cùng kiểu rồi mới so sánh, còn <code>===</code> không đổi kiểu, khác kiểu là khác nhau; và khuyên trong đa số trường hợp không dùng so sánh lỏng, vì kết quả so sánh chặt dễ đoán hơn [[mdn-equality]].</p>
<pre><code>0 == "0"         // true
0 == ""          // true
"0" == ""        // false   ← == không có tính bắc cầu
null == undefined // true
0 === "0"        // false
null === undefined // false</code></pre>
<p>Khi đọc code: <code>===</code> và <code>!==</code> là bình thường. <code>==</code> và <code>!=</code> là cờ vàng: hỏi xem người viết có cố ý không. Ngoại lệ hay gặp có chủ đích: <code>x == null</code> để bắt cả null lẫn undefined một lúc.</p>

<h3>Bẫy số 3: undefined và null</h3>
<pre><code>const sp = { ten: "Cam", gia: 30000 };
sp.ton_kho              // undefined  ← KHÔNG lỗi (Python: KeyError)
sp.ton_kho + 5          // NaN
sp.nha_cc.ten           // LỖI: Cannot read properties of undefined (reading 'ten')

let x;                  // x là undefined
function f() {}         // f() trả về undefined (Python: None)</code></pre>
<p>Đọc một thuộc tính không có trên object không báo lỗi, chỉ ra <code>undefined</code>. Lỗi chỉ xuất hiện ở tầng tiếp theo, khi đọc thuộc tính <em>của</em> undefined. Đây là thông báo lỗi bạn sẽ gặp nhiều nhất trong JS: <code>TypeError: Cannot read properties of undefined (reading 'xxx')</code>. Nó tương đương "AttributeError: 'NoneType'..." của Python (PY.6): một bước phía trước đã cho ra undefined.</p>
<p>Quy ước thường gặp: <code>undefined</code> là "chưa có, không tồn tại"; <code>null</code> là "cố ý để trống". Firestore, JSON, API trả về null cho trường trống; còn undefined thường do code đọc sai tên trường.</p>

<h3>Bẫy số 4: truthy và falsy khác Python</h3>
<p>Theo MDN, các giá trị falsy trong JS gồm: false, 0, -0, 0n, chuỗi rỗng, null, undefined và NaN [[mdn-falsy]]. Mọi giá trị khác là truthy. So với Python:</p>
<div class="table-wrap"><table><thead><tr><th>Giá trị</th><th>Python</th><th>JavaScript</th></tr></thead><tbody>
<tr><td><code>[]</code> list/array rỗng</td><td>False</td><td><strong>true</strong></td></tr>
<tr><td><code>{}</code> dict/object rỗng</td><td>False</td><td><strong>true</strong></td></tr>
<tr><td><code>"0"</code></td><td>True</td><td>true</td></tr>
<tr><td><code>0</code>, <code>""</code></td><td>False</td><td>false</td></tr>
</tbody></table></div>
<p>Hệ quả: <code>if (dsLoi) { baoLoi(); }</code> trong JS <strong>luôn</strong> báo lỗi, kể cả khi dsLoi rỗng. Code đúng: <code>if (dsLoi.length &gt; 0)</code>. Và giống Python: <code>if (soLuong)</code> coi số lượng 0 là "không có".</p>

<h3>Số trong JS</h3>
<ul>
<li>Chỉ một kiểu <code>number</code> cho cả số nguyên và số thập phân, cùng cơ chế với float của Python: <code>0.1 + 0.2</code> là <code>0.30000000000000004</code>. Tiền nên giữ bằng số nguyên đồng.</li>
<li><code>Number("12k")</code> là <code>NaN</code>; <code>NaN</code> cộng gì cũng ra NaN; và <code>NaN === NaN</code> là false. Kiểm tra số hợp lệ bằng <code>Number.isFinite(x)</code>.</li>
<li><code>parseInt("12k", 10)</code> là 12: đọc phần số ở đầu rồi bỏ phần còn lại. Tiện nhưng có thể che lỗi dữ liệu ("12k" là 12 nghìn hay lỗi gõ?).</li>
<li><code>Number("")</code> là 0, không phải NaN: ô trống bị coi như số 0.</li>
</ul>
<div class="practice"><p>Khi đọc hoặc sửa code tính tiền trong app đơn hàng, tìm mọi chỗ giá trị đi vào từ bên ngoài (ô input, Firestore, Sheets) và xem nó có được đổi sang số ngay ở cửa vào không, có kiểm tra Number.isFinite không. Đây là nơi bắt được phần lớn lỗi 'tổng tiền kỳ lạ'.</p></div>
`,
    example: `
<p><strong>Bài tập: đoán kết quả từng dòng.</strong></p>
<pre><code>const don = { sl: "2", gia: 30000, giam: 0, ghi_chu: "" };
console.log(don.sl * don.gia);              // (1)
console.log(don.sl + don.gia);              // (2)
console.log(don.giam ? "có giảm" : "không"); // (3)
console.log(don.khach);                     // (4)
console.log([] ? "có lỗi" : "sạch");        // (5)
console.log(Number("abc") + 1);             // (6)
console.log(don.sl == 2, don.sl === 2);     // (7)
console.log(don.khach.ten);                 // (8)</code></pre>
<details><summary><strong>Xem đáp án</strong></summary>
<ol>
<li><code>60000</code>: dấu * đổi "2" thành số.</li>
<li><code>"230000"</code>: dấu + gặp chuỗi nên nối.</li>
<li><code>"không"</code>: 0 là falsy. Nếu ý là "có trường giảm giá hay không" thì code sai; muốn đúng phải viết <code>don.giam !== undefined</code> hoặc <code>don.giam &gt; 0</code> tùy nghĩa nghiệp vụ.</li>
<li><code>undefined</code>, không lỗi.</li>
<li><code>"có lỗi"</code>: array rỗng là truthy trong JS.</li>
<li><code>NaN</code>.</li>
<li><code>true false</code>: == đổi kiểu, === thì không.</li>
<li>Lỗi <code>TypeError: Cannot read properties of undefined (reading 'ten')</code>: don.khach là undefined, đọc tiếp .ten thì nổ. Bài JS.3 có cách viết an toàn: <code>don.khach?.ten</code>.</li>
</ol>
</details>
`,
    mistakes: [
      "Cộng giá trị lấy từ input/Sheets/JSON mà không đổi sang số.",
      "Dùng == và bất ngờ vì 0 == \"\" là true.",
      "Nghĩ đọc thuộc tính không tồn tại sẽ báo lỗi ngay; thực ra lỗi xuất hiện ở bước sau.",
      "Viết if (danhSach) để kiểm tra rỗng; array rỗng là truthy.",
      "Dùng parseInt cho dữ liệu tiền mà không kiểm tra phần bị bỏ đi.",
      "Không kiểm tra NaN, để nó lan vào tổng."
    ],
    quiz: [
      { q: "\"10\" + 5 trong JS cho ra?", options: ["15", "\"105\"", "Lỗi", "NaN"], answer: 1, explain: "Dấu + gặp chuỗi thì nối chuỗi." },
      { q: "Giá trị nào là truthy trong JS nhưng falsy trong Python?", options: ["0", "\"\"", "[] (array rỗng)", "null/None"], answer: 2, explain: "Array và object rỗng là truthy trong JS." },
      { q: "sp.ton_kho với sp không có thuộc tính đó cho ra?", options: ["Lỗi KeyError", "null", "undefined", "0"], answer: 2, explain: "Không lỗi; lỗi chỉ xảy ra khi đọc tiếp thuộc tính của undefined." },
      { q: "Vì sao nên dùng === thay vì ==?", options: ["Nhanh hơn rất nhiều", "Không tự đổi kiểu nên kết quả dễ đoán", "Bắt buộc từ ES6", "Không khác gì"], answer: 1, explain: "MDN khuyên tránh so sánh lỏng trong đa số trường hợp." }
    ]
  });

  /* ---------------------------------------------------------------- JS.3 */
  L.push({
    id: "p5-3",
    title: "Object và array: ?. ?? destructuring spread",
    minutes: 30,
    level: "Essential",
    prereq: ["p5-2"],
    sources: ["mdn-optional", "mdn-nullish", "mdn-destructuring"],
    keypoints: [
      "Object JS giống dict Python, nhưng đọc bằng dấu chấm (sp.ten) hoặc ngoặc (sp[\"ten\"], sp[bien]). Ngoặc dùng khi tên khóa nằm trong biến.",
      "?. (optional chaining): nếu vế trái là null/undefined thì dừng và trả undefined thay vì nổ lỗi.",
      "?? trả vế phải chỉ khi vế trái là null/undefined. || trả vế phải khi vế trái falsy, nên 0 và \"\" bị thay mất.",
      "Destructuring: const { ten, gia } = sp; const [a, b] = ds; là cách viết tắt lấy nhiều giá trị ra biến.",
      "Spread ... trải nội dung ra: { ...sp, gia: 32000 } tạo object mới, chép nông (như .copy() của Python).",
      "Bẫy nhãn dán của PY.2 y nguyên: const b = a không chép; sửa b thì a đổi theo."
    ],
    problem: "Code app đơn hàng do AI viết có những dòng như const { items = [], customer } = order; const ten = customer?.name ?? \"Khách lẻ\"; const moi = { ...order, status: \"paid\" };. Viết ngắn và gọn, nhưng nếu không đọc được thì bạn không biết dòng nào có thể cho ra undefined, dòng nào sửa dữ liệu gốc. Đây là cú pháp xuất hiện dày đặc trong code JS hiện đại.",
    concepts: [
      { term: "Object", vi: "Đối tượng", def: "Tập cặp khóa → giá trị, viết { ten: \"Cam\", gia: 30000 }; tương đương dict." },
      { term: "Array", vi: "Mảng", def: "Danh sách có thứ tự, viết [1, 2, 3]; tương đương list." },
      { term: "Optional chaining (?.)", vi: "Truy cập an toàn", def: "Dừng và trả undefined nếu giá trị trước nó là null hoặc undefined." },
      { term: "Nullish coalescing (??)", vi: "Giá trị mặc định khi rỗng", def: "Trả vế phải chỉ khi vế trái là null hoặc undefined." },
      { term: "Destructuring", vi: "Tách giá trị", def: "Cú pháp lấy nhiều thuộc tính hoặc phần tử ra thành biến riêng." },
      { term: "Spread (...)", vi: "Trải", def: "Trải các phần tử hoặc thuộc tính vào array/object mới." }
    ],
    body: `
<h3>Đọc và ghi object</h3>
<pre><code>const sp = { ma: "CAM01", ten: "Cam sành", gia: 30000 };
sp.ten                 // "Cam sành"   dấu chấm: tên khóa viết thẳng
sp["ten"]              // "Cam sành"   ngoặc: tên khóa là chuỗi
const truong = "gia";
sp[truong]             // 30000        ngoặc: tên khóa nằm trong biến
sp.truong              // undefined!   tìm khóa có TÊN là "truong"
sp.dvt = "kg";         // thêm khóa mới
delete sp.dvt;         // xóa khóa
"ma" in sp             // true
Object.keys(sp)        // ["ma", "ten", "gia"]
Object.entries(sp)     // [["ma","CAM01"], ["ten","Cam sành"], ["gia",30000]]</code></pre>
<p>Một chỗ khác Python: khóa trong object luôn là chuỗi; tên khóa không có dấu nháy khi viết <code>{ ten: "Cam" }</code> nhưng vẫn là chuỗi "ten".</p>

<h3>Array</h3>
<pre><code>const ds = ["Cam", "Xoài", "Ổi"];
ds[0]            // "Cam"
ds[5]            // undefined   ← không lỗi (Python: IndexError)
ds.at(-1)        // "Ổi"        ds[-1] là undefined!
ds.length        // 3
ds.push("Bơ")    // thêm cuối, SỬA TẠI CHỖ
ds.includes("Ổi")// true
ds.slice(1, 3)   // ["Xoài", "Ổi"]   như ds[1:3] của Python</code></pre>
<p>Hai khác biệt dễ sót: vượt chỉ số không lỗi mà ra undefined, và chỉ số âm kiểu Python không hoạt động với ngoặc vuông (dùng <code>.at(-1)</code>).</p>

<h3>?. : đi tiếp nếu có, dừng nếu không</h3>
<pre><code>don.khach.ten          // lỗi nếu don.khach là undefined
don.khach?.ten         // undefined nếu don.khach là null/undefined; không lỗi
don.items?.[0]?.gia    // dùng với ngoặc vuông
don.tinhTong?.()       // gọi hàm nếu nó tồn tại</code></pre>
<p>MDN mô tả: nếu đối tượng được truy cập hoặc hàm được gọi qua <code>?.</code> là undefined hoặc null, biểu thức dừng lại và trả undefined thay vì báo lỗi [[mdn-optional]]. Khi đọc code: thấy <code>?.</code> nghĩa là người viết nghĩ giá trị đó <strong>có thể không có</strong>. Câu hỏi tiếp theo: nếu nó không có thì kết quả undefined đi đâu? Có bị cộng vào tổng thành NaN không?</p>

<h3>?? và ||: giá trị mặc định</h3>
<pre><code>const ten = don.khach?.ten ?? "Khách lẻ";
const giam = don.giam_gia ?? 0;     // chỉ thay khi null/undefined
const giam2 = don.giam_gia || 0;    // thay cả khi là 0, "", false
const sl = don.sl || 1;             // ← sl = 0 bị biến thành 1!</code></pre>
<p>Theo MDN, <code>??</code> trả vế phải khi vế trái là null hoặc undefined, khác với <code>||</code> trả vế phải khi vế trái là bất kỳ giá trị falsy nào [[mdn-nullish]]. Code cũ (trước khi có ??) dùng <code>||</code> để đặt mặc định; khi đọc, mỗi <code>||</code> mặc định là một câu hỏi: giá trị 0 hoặc chuỗi rỗng có hợp lệ không? Nếu có, <code>||</code> đang thay mất nó. Với tiền và số lượng, 0 thường hợp lệ.</p>

<h3>Destructuring: tách nhiều giá trị một lần</h3>
<pre><code>const { ma, gia } = sp;              // const ma = sp.ma; const gia = sp.gia;
const { ten: tenSP } = sp;           // lấy sp.ten, đặt tên biến là tenSP
const { dvt = "kg" } = sp;           // nếu sp.dvt là undefined thì dùng "kg"
const [dau, thuHai] = ds;            // dau = ds[0], thuHai = ds[1]
function inDon({ ma, tong }) { ... } // tách ngay ở tham số hàm</code></pre>
<p>MDN mô tả destructuring là cú pháp giải nén giá trị từ array hoặc thuộc tính từ object ra các biến riêng [[mdn-destructuring]]. Đọc bằng cách "mở" nó ra như comprehension ở PY.7: mỗi tên trong ngoặc là một biến được gán từ thuộc tính cùng tên. Destructuring ở tham số hàm rất phổ biến: <code>function inDon({ ma, tong })</code> nghĩa là hàm nhận một object và chỉ dùng hai thuộc tính đó.</p>

<h3>Spread: chép nông và gộp</h3>
<pre><code>const moi = { ...don, trang_thai: "da_tt" };  // object MỚI: chép don, ghi đè trang_thai
const tatCa = [...dsCu, ...dsMoi];             // array mới gộp hai array
const banSao = [...ds];                        // chép nông array</code></pre>
<p>Spread tạo đối tượng mới ở lớp ngoài, nên không sửa <code>don</code> gốc. Nhưng y như <code>.copy()</code> ở PY.2, nó chỉ chép nông: <code>moi.items</code> và <code>don.items</code> vẫn là <strong>cùng một</strong> array. Sửa <code>moi.items.push(...)</code> là sửa luôn đơn gốc. Muốn chép sâu: <code>structuredClone(don)</code>.</p>
<div class="practice"><p>Trong code React, Firestore, n8n, bạn sẽ thấy rất nhiều <code>{ ...x, truong: giaTri }</code>: đó là cách viết "cập nhật mà không sửa bản gốc". Khi đọc, kiểm tra xem có chỗ nào sửa tại chỗ (push, gán thuộc tính, sort) trên dữ liệu được chép nông không: đó là nơi bug "dữ liệu cũ tự đổi" nằm.</p></div>
`,
    example: `
<p><strong>Bài tập: đoán kết quả.</strong></p>
<pre><code>const don = { ma: "HD01", sl: 0, items: [{ ten: "Cam" }], khach: null };
const { ma, sl = 1, ghi_chu = "trống" } = don;
console.log(ma, sl, ghi_chu);                    // (1)
console.log(don.sl || 1, don.sl ?? 1);           // (2)
console.log(don.khach?.ten ?? "Khách lẻ");       // (3)
const moi = { ...don, ma: "HD02" };
moi.items.push({ ten: "Ổi" });
console.log(don.ma, don.items.length);           // (4)
const truong = "ma";
console.log(don.truong, don[truong]);            // (5)</code></pre>
<details><summary><strong>Xem đáp án</strong></summary>
<ol>
<li><code>HD01 0 trống</code>: giá trị mặc định trong destructuring chỉ dùng khi thuộc tính là undefined; sl là 0 nên giữ 0; ghi_chu không có nên dùng "trống".</li>
<li><code>1 0</code>: || thay 0 thành 1; ?? giữ 0.</li>
<li><code>Khách lẻ</code>: khach là null, ?. dừng và cho undefined, ?? thay bằng "Khách lẻ".</li>
<li><code>HD01 2</code>: spread tạo object mới nên ma của đơn gốc không đổi, nhưng items là cùng một array (chép nông), push qua moi thì đơn gốc cũng có 2 món.</li>
<li><code>undefined HD01</code>: dấu chấm tìm khóa tên "truong"; ngoặc vuông dùng giá trị của biến.</li>
</ol>
</details>
`,
    mistakes: [
      "Viết obj.bien khi tên khóa nằm trong biến; phải là obj[bien].",
      "Dùng ds[-1] như Python; JS cho undefined.",
      "Dùng || để đặt mặc định cho số lượng, tiền: 0 bị thay mất.",
      "Rải ?. khắp nơi để hết lỗi, rồi undefined chảy vào tổng thành NaN.",
      "Tưởng spread chép sâu; các array/object lồng bên trong vẫn dùng chung."
    ],
    quiz: [
      { q: "a?.b khi a là undefined cho ra?", options: ["Lỗi", "null", "undefined", "false"], answer: 2, explain: "Optional chaining dừng và trả undefined." },
      { q: "0 ?? 5 và 0 || 5 lần lượt là?", options: ["0 và 5", "5 và 5", "0 và 0", "5 và 0"], answer: 0, explain: "?? chỉ thay null/undefined; || thay mọi giá trị falsy." },
      { q: "const { gia } = sp; tương đương?", options: ["const gia = sp;", "const gia = sp.gia;", "sp.gia = gia;", "const sp = { gia };"], answer: 1, explain: "Destructuring lấy thuộc tính cùng tên ra biến." },
      { q: "const b = { ...a }; b.ds.push(1). a.ds có đổi không?", options: ["Không", "Có, vì spread chỉ chép nông", "Lỗi", "Tùy trình duyệt"], answer: 1, explain: "Lớp trong vẫn dùng chung." }
    ]
  });

  /* ---------------------------------------------------------------- JS.4 */
  L.push({
    id: "p5-4",
    title: "Hàm, arrow function và callback",
    minutes: 30,
    level: "Essential",
    prereq: ["p5-3"],
    sources: ["mdn-functions", "mdn-arrow"],
    keypoints: [
      "Ba cách viết hàm: function ten(a) { }, const ten = function (a) { }, const ten = (a) => { }. Đọc cả ba như def của Python.",
      "Arrow function một dòng không có ngoặc nhọn thì tự return: x => x * 2. Có ngoặc nhọn thì phải viết return, thiếu là trả undefined.",
      "Arrow trả về object phải bọc ngoặc tròn: x => ({ json: x }). Thiếu ngoặc tròn thì JS hiểu { } là thân hàm.",
      "Callback: truyền một hàm làm đối số cho hàm khác để nó gọi sau. Đây là nền của map/filter (JS.5), sự kiện (JS.7) và bất đồng bộ (JS.6).",
      "Hàm JS không kiểm tra số đối số: gọi thiếu thì tham số thiếu là undefined, gọi thừa thì phần thừa bị bỏ qua.",
      "Gặp this trong code: nó phụ thuộc cách hàm được gọi; arrow function không có this riêng. Khi lạ, đánh dấu và tra, đừng đoán."
    ],
    problem: "Code JS hiện đại đầy những dòng như items.map(x => ({ json: x })), btn.addEventListener(\"click\", () => luuDon()), setTimeout(guiLai, 2000). Hàm được truyền đi như một giá trị, viết tắt bằng mũi tên, và chạy vào lúc khác. Với kiến thức hàm của PY.4, bạn cần thêm hai thứ: đọc được cú pháp mũi tên, và hiểu 'truyền hàm cho hàm khác gọi sau'.",
    concepts: [
      { term: "Function declaration", vi: "Khai báo hàm", def: "function ten(tham_so) { ... }: tạo một hàm có tên." },
      { term: "Arrow function", vi: "Hàm mũi tên", def: "Cách viết gọn (tham_so) => bieu_thuc hoặc (tham_so) => { ... }." },
      { term: "Implicit return", vi: "Trả về ngầm", def: "Arrow function không có ngoặc nhọn tự trả về giá trị của biểu thức." },
      { term: "Callback", vi: "Hàm gọi lại", def: "Hàm được truyền làm đối số để hàm khác gọi khi cần." },
      { term: "Higher-order function", vi: "Hàm bậc cao", def: "Hàm nhận hàm khác làm đối số hoặc trả về một hàm." },
      { term: "this", vi: "Đối tượng ngữ cảnh", def: "Giá trị phụ thuộc cách hàm được gọi; arrow function lấy this của nơi bao quanh." }
    ],
    body: `
<h3>Ba cách viết, cùng một ý</h3>
<pre><code>function thanhTien(sl, gia, giam = 0) {      // 1. khai báo hàm
  return sl * gia - giam;
}
const thanhTien2 = function (sl, gia) {      // 2. biểu thức hàm gán vào biến
  return sl * gia;
};
const thanhTien3 = (sl, gia) =&gt; {            // 3. arrow function
  return sl * gia;
};
const thanhTien4 = (sl, gia) =&gt; sl * gia;    // 3b. arrow một dòng: TỰ return
const gapDoi = x =&gt; x * 2;                   // một tham số: bỏ được ngoặc tròn</code></pre>
<p>Hướng dẫn của MDN trình bày cả khai báo hàm và biểu thức hàm, kèm tham số mặc định như <code>giam = 0</code> [[mdn-functions]]. Đọc tất cả như <code>def</code> của Python: tên, tham số, return (PY.4). Khác biệt duy nhất cần để ý là cách return của arrow function.</p>

<h3>Arrow function: hai bẫy về return</h3>
<p>MDN ghi rõ: arrow function có thân là biểu thức thì tự trả về giá trị biểu thức; thân là khối trong ngoặc nhọn thì phải có return; và muốn trả về một object bằng cú pháp rút gọn thì phải bọc object trong ngoặc tròn [[mdn-arrow]].</p>
<pre><code>const a = x =&gt; x * 2;            // trả x * 2
const b = x =&gt; { x * 2 };        // trả undefined! có { } mà thiếu return
const c = x =&gt; { json: x };      // trả undefined! { } bị hiểu là thân hàm
const d = x =&gt; ({ json: x });    // trả { json: x } ✓</code></pre>
<p>Dòng <code>c</code> và <code>d</code> là lỗi kinh điển trong node Code của n8n, nơi phải trả về các object dạng <code>{ json: ... }</code> (JS.8).</p>

<h3>Callback: truyền hàm cho hàm khác gọi</h3>
<p>Trong JS, hàm là một giá trị như số hay chuỗi: gán vào biến được, truyền làm đối số được. Hình dung bạn để lại số điện thoại ở quầy sửa xe và dặn "xong thì gọi tôi": số điện thoại là callback, quầy sửa xe gọi nó khi xong việc.</p>
<pre><code>function xuLyDanhSach(ds, hamXuLy) {
  const kq = [];
  for (const x of ds) {
    kq.push(hamXuLy(x));        // gọi hàm được truyền vào
  }
  return kq;
}
xuLyDanhSach([1, 2, 3], x =&gt; x * 10);   // [10, 20, 30]

setTimeout(() =&gt; console.log("Sau 2 giây"), 2000);   // gọi sau 2 giây
nut.addEventListener("click", luuDon);               // gọi khi bấm nút</code></pre>
<p>Cách đọc: khi thấy một hàm được truyền vào (thường là arrow function trong ngoặc của lời gọi khác), hỏi <strong>"ai sẽ gọi nó, khi nào, với đối số gì?"</strong>. Với map/filter: gọi ngay, mỗi phần tử một lần (JS.5). Với addEventListener: gọi sau, mỗi lần có sự kiện (JS.7). Với setTimeout, Promise: gọi sau, một lần (JS.6).</p>
<p>Chú ý phân biệt <code>addEventListener("click", luuDon)</code> (truyền hàm, gọi sau) với <code>addEventListener("click", luuDon())</code> (gọi luuDon <strong>ngay bây giờ</strong>, rồi truyền kết quả của nó).</p>

<h3>Đối số: JS không kiểm tra</h3>
<pre><code>function tinh(sl, gia) { return sl * gia; }
tinh(3)              // NaN: gia là undefined, 3 * undefined = NaN
tinh(3, 1000, 99)    // 3000: đối số thừa bị bỏ qua</code></pre>
<p>Python báo lỗi khi gọi thiếu đối số; JS thì không, tham số thiếu có giá trị undefined và lỗi lộ ra ở chỗ khác (thường là NaN). Khi một kết quả NaN không rõ nguồn gốc, kiểm tra các lời gọi hàm có truyền đủ đối số không.</p>

<h3>this: biết để tra, không cần thuộc</h3>
<p>Trong code dùng class hoặc gắn sự kiện, bạn sẽ gặp <code>this</code>. Giá trị của nó phụ thuộc <em>cách</em> hàm được gọi, không phải nơi hàm được viết; arrow function thì không có this riêng mà dùng this của nơi bao quanh nó [[mdn-arrow]]. Với mục tiêu đọc code: trong method của class, <code>this</code> đọc như <code>self</code> của Python (PY.7). Ngoài trường hợp đó, gặp lỗi liên quan this thì đánh dấu và tra tài liệu, đừng đoán.</p>
<div class="practice"><p>Đọc một chuỗi callback lồng nhau từ trong ra ngoài khó; đọc bằng cách đặt tên. Ví dụ <code>ds.filter(x =&gt; x.sl &gt; 0).map(x =&gt; x.ten)</code>: đọc là "lọc ds giữ những x có sl &gt; 0, rồi lấy tên mỗi x". Nếu callback dài hơn hai dòng, khi sửa code nên tách nó ra thành hàm có tên.</p></div>
`,
    example: `
<p><strong>Bài tập: đoán kết quả.</strong></p>
<pre><code>const nhan = (a, b = 2) =&gt; a * b;
const tao = ten =&gt; { ten: ten };
const tao2 = ten =&gt; ({ ten });
function chay(f, x) { return f(x) + 1; }

console.log(nhan(5));              // (1)
console.log(nhan(5, 3));           // (2)
console.log(tao("Cam"));           // (3)
console.log(tao2("Cam"));          // (4)
console.log(chay(x =&gt; x * 10, 2)); // (5)
console.log(chay(nhan, 4));        // (6)</code></pre>
<details><summary><strong>Xem đáp án</strong></summary>
<ol>
<li><code>10</code>: b dùng mặc định 2.</li>
<li><code>15</code>.</li>
<li><code>undefined</code>: { } bị hiểu là thân hàm; bên trong "ten: ten" là một nhãn (label) và một biểu thức, không có return.</li>
<li><code>{ ten: "Cam" }</code>: có ngoặc tròn nên là object. <code>{ ten }</code> là viết tắt của <code>{ ten: ten }</code>.</li>
<li><code>21</code>: chay gọi f(2) = 20, rồi cộng 1.</li>
<li><code>9</code>: chay gọi nhan(4), b mặc định 2, được 8, cộng 1.</li>
</ol>
</details>
`,
    mistakes: [
      "Arrow function có ngoặc nhọn nhưng quên return.",
      "Arrow trả object mà quên bọc ngoặc tròn.",
      "Viết addEventListener(\"click\", ham()) thay vì ham: hàm chạy ngay lúc gắn.",
      "Gọi hàm thiếu đối số rồi không hiểu NaN từ đâu ra.",
      "Đoán giá trị của this thay vì tra."
    ],
    quiz: [
      { q: "x => { x + 1 } trả về gì khi gọi với 5?", options: ["6", "undefined", "Lỗi", "5"], answer: 1, explain: "Có ngoặc nhọn thì phải có return." },
      { q: "Cách viết đúng để arrow function trả về object { json: x }?", options: ["x => { json: x }", "x => ({ json: x })", "x => return { json: x }", "x => [json: x]"], answer: 1, explain: "Bọc object trong ngoặc tròn." },
      { q: "Callback là gì?", options: ["Hàm tự gọi lại chính nó", "Hàm được truyền làm đối số để hàm khác gọi khi cần", "Một loại lỗi", "Lệnh gọi điện thoại"], answer: 1, explain: "Nền tảng của map, sự kiện, bất đồng bộ." },
      { q: "function f(a, b) { return a + b } ; f(1) cho ra?", options: ["Lỗi thiếu đối số", "1", "NaN", "undefined"], answer: 2, explain: "b là undefined; 1 + undefined là NaN." }
    ]
  });

  /* ---------------------------------------------------------------- JS.5 */
  L.push({
    id: "p5-5",
    title: "Method của array: map, filter, find, reduce, sort",
    minutes: 30,
    level: "Essential",
    prereq: ["p5-4"],
    sources: ["mdn-reduce", "mdn-sort"],
    keypoints: [
      "map: biến mỗi phần tử thành một giá trị mới (số phần tử giữ nguyên). filter: giữ phần tử thỏa điều kiện. find: lấy phần tử ĐẦU TIÊN thỏa, không có thì undefined.",
      "some / every: có ít nhất một / tất cả thỏa điều kiện. includes: có chứa giá trị không.",
      "reduce: gộp cả mảng thành một giá trị (tổng, đếm, nhóm). Luôn để ý giá trị khởi tạo ở tham số thứ hai.",
      "forEach chỉ để làm việc với từng phần tử, không trả về gì. Không dùng được với await như mong đợi (JS.6).",
      "sort SỬA TẠI CHỖ và mặc định so sánh như chuỗi: [10, 9, 100].sort() ra [10, 100, 9]. Sắp số phải có hàm so sánh (a, b) => a - b.",
      "Đọc chuỗi method từ trái sang phải, mỗi bước một mảng mới, như chuỗi pandas ở PY.5."
    ],
    problem: "Gần như mọi đoạn xử lý dữ liệu trong JS (app đơn hàng, n8n, Apps Script) đều là chuỗi filter, map, reduce thay cho vòng for. Một dòng như don.items.filter(i => !i.huy).reduce((t, i) => t + i.sl * i.gia, 0) chứa cả logic tính tiền. Đọc được các method này là đọc được phần lớn logic nghiệp vụ của code JS.",
    concepts: [
      { term: "map", vi: "Ánh xạ", def: "Tạo mảng mới bằng cách áp một hàm lên từng phần tử." },
      { term: "filter", vi: "Lọc", def: "Tạo mảng mới gồm các phần tử mà hàm điều kiện trả về true." },
      { term: "find", vi: "Tìm", def: "Trả phần tử đầu tiên thỏa điều kiện, hoặc undefined." },
      { term: "reduce", vi: "Gộp", def: "Duyệt mảng, cộng dồn vào một giá trị tích lũy, trả giá trị cuối." },
      { term: "Accumulator", vi: "Biến tích lũy", def: "Giá trị được mang qua từng bước của reduce (như tong ở PY.3)." },
      { term: "Comparator", vi: "Hàm so sánh", def: "Hàm (a, b) cho sort biết thứ tự: âm thì a trước, dương thì b trước." }
    ],
    body: `
<h3>Bảng tra nhanh</h3>
<pre><code>const items = [
  { ten: "Cam", sl: 2, gia: 30000, huy: false },
  { ten: "Ổi",  sl: 1, gia: 15000, huy: true  },
  { ten: "Bơ",  sl: 3, gia: 60000, huy: false },
];
items.map(i =&gt; i.ten)                 // ["Cam", "Ổi", "Bơ"]
items.filter(i =&gt; !i.huy)             // 2 phần tử: Cam, Bơ
items.find(i =&gt; i.gia &gt; 50000)        // { ten: "Bơ", ... }
items.find(i =&gt; i.gia &gt; 99999)        // undefined
items.some(i =&gt; i.huy)                // true
items.every(i =&gt; i.sl &gt; 0)            // true
items.findIndex(i =&gt; i.ten === "Ổi")  // 1</code></pre>
<p>Mỗi method nhận một callback (JS.4) và gọi nó với từng phần tử. Mở ra thành vòng for như comprehension ở PY.7:</p>
<pre><code>// items.filter(i =&gt; !i.huy).map(i =&gt; i.ten)   tương đương:
const kq = [];
for (const i of items) {
  if (!i.huy) kq.push(i.ten);
}</code></pre>

<h3>reduce: gộp về một giá trị</h3>
<pre><code>const tong = items
  .filter(i =&gt; !i.huy)
  .reduce((t, i) =&gt; t + i.sl * i.gia, 0);     // 0 là giá trị khởi tạo
// lượt 1: t = 0,     i = Cam → 0 + 60000 = 60000
// lượt 2: t = 60000, i = Bơ  → 60000 + 180000 = 240000
// tong = 240000</code></pre>
<p>MDN mô tả reduce chạy một hàm "reducer" trên từng phần tử, truyền kết quả của lần trước vào lần sau, và trả về giá trị cuối cùng; nếu không có giá trị khởi tạo thì phần tử đầu tiên được dùng làm giá trị khởi đầu, và gọi trên mảng rỗng mà không có giá trị khởi tạo sẽ báo lỗi [[mdn-reduce]]. Khi đọc reduce: xác định ba thứ, giống mẫu tích lũy của PY.3: <strong>giá trị khởi tạo</strong> (tham số cuối), <strong>biến tích lũy</strong> (tham số đầu của callback), và <strong>cách cập nhật</strong> (thân callback). Thiếu giá trị khởi tạo là cờ đỏ.</p>
<p>reduce để nhóm, tương đương mẫu đếm bằng dict ở PY.3:</p>
<pre><code>const theoHang = dong.reduce((acc, d) =&gt; {
  acc[d.ma] = (acc[d.ma] ?? 0) + d.sl;
  return acc;                 // quên return là lượt sau acc thành undefined
}, {});</code></pre>

<h3>sort: hai bẫy</h3>
<p>MDN ghi: sort sắp xếp <strong>tại chỗ</strong> và trả về chính mảng đó; thứ tự mặc định đổi phần tử thành chuỗi rồi so sánh, nên <code>[1, 30, 4, 21, 100000]</code> được sắp thành <code>[1, 100000, 21, 30, 4]</code>; muốn sắp mà không sửa mảng gốc thì dùng <code>toSorted()</code> hoặc sắp trên bản sao [[mdn-sort]].</p>
<pre><code>[10, 9, 100].sort()                          // [10, 100, 9]   ← so như chuỗi
[10, 9, 100].sort((a, b) =&gt; a - b)           // [9, 10, 100]   tăng dần
items.sort((a, b) =&gt; b.gia - a.gia)          // giá giảm dần, SỬA items
const moi = items.toSorted((a, b) =&gt; a.gia - b.gia)   // không sửa items
["Ổi", "Cam", "Bơ"].sort((a, b) =&gt; a.localeCompare(b, "vi"))  // chữ tiếng Việt</code></pre>
<p>Đọc hàm so sánh: <code>a - b</code> là tăng dần, <code>b - a</code> là giảm dần. Và vì sort sửa tại chỗ, hỏi: mảng này có đang được dùng ở chỗ khác (hiển thị, lưu lại) không? Đây là bẫy nhãn dán (PY.2) dưới dạng khác.</p>

<h3>forEach</h3>
<pre><code>items.forEach(i =&gt; console.log(i.ten));   // làm gì đó với từng phần tử, không trả gì</code></pre>
<p>forEach giống vòng for, nhưng không dừng được bằng break và không trả kết quả. Thấy <code>const x = ds.forEach(...)</code> là lỗi: x luôn undefined. Thấy <code>forEach(async ...)</code> là cờ đỏ, bài JS.6 giải thích.</p>
<div class="practice"><p>Khi một tổng tiền tính bằng chuỗi filter/map/reduce bị sai, tách từng bước ra biến riêng và in ra (console.log) kết quả mỗi bước, như cách đọc chuỗi pandas ở PY.5. Lỗi thường nằm ở filter (giữ nhầm, bỏ nhầm) hoặc ở giá trị là chuỗi chưa đổi sang số (JS.2).</p></div>
`,
    example: `
<p><strong>Bài tập: đoán kết quả, và tìm lỗi.</strong></p>
<pre><code>const ds = [
  { ma: "C1", sl: "2", gia: 30000 },
  { ma: "O1", sl: 0,   gia: 15000 },
  { ma: "B1", sl: 3,   gia: 60000 },
];
const a = ds.map(d =&gt; d.ma);
const b = ds.filter(d =&gt; d.sl).map(d =&gt; d.ma);
const c = ds.reduce((t, d) =&gt; t + d.sl * d.gia, 0);
const e = ds.find(d =&gt; d.ma === "X9")?.gia ?? "không có";
const f = [15000, 9000, 120000].sort();
console.log(a, b, c, e, f);</code></pre>
<details><summary><strong>Xem đáp án</strong></summary>
<ul>
<li><code>a</code> = <code>["C1", "O1", "B1"]</code>.</li>
<li><code>b</code> = <code>["C1", "B1"]</code>: filter dùng truthiness, sl = 0 bị loại. Nếu ý là "bỏ dòng số lượng 0" thì đúng; nhưng "2" (chuỗi) được giữ vì chuỗi khác rỗng là truthy. Viết rõ ý: <code>Number(d.sl) &gt; 0</code>.</li>
<li><code>c</code> = 240000: 0 + "2"*30000 (dấu * đổi chuỗi thành số, được 60000) + 0 + 180000. Đúng số, nhưng nhờ may mắn: nếu công thức là <code>t + d.sl</code> thì sẽ thành nối chuỗi.</li>
<li><code>e</code> = <code>"không có"</code>: find trả undefined, ?. dừng, ?? thay.</li>
<li><code>f</code> = <code>[120000, 15000, 9000]</code>: sort mặc định so như chuỗi ("1" &lt; "9"). Sửa: <code>.sort((x, y) =&gt; x - y)</code>.</li>
</ul>
</details>
`,
    mistakes: [
      "Dùng sort() không có hàm so sánh cho số.",
      "Quên sort sửa tại chỗ, làm đổi thứ tự dữ liệu đang dùng ở chỗ khác.",
      "reduce thiếu giá trị khởi tạo, hoặc callback nhóm quên return acc.",
      "Dùng find rồi đọc thuộc tính ngay mà không xử lý trường hợp undefined.",
      "Gán kết quả của forEach vào biến.",
      "Lọc bằng truthiness (filter(d => d.sl)) khi dữ liệu có thể là chuỗi hoặc 0 hợp lệ."
    ],
    quiz: [
      { q: "[3, 20, 100].sort() cho ra?", options: ["[3, 20, 100]", "[100, 20, 3]", "[20, 3, 100]", "Báo lỗi"], answer: 1, explain: "Mặc định so như chuỗi: \"100\" < \"20\" < \"3\". Với số luôn dùng (a, b) => a - b." },
      { q: "find không thấy phần tử nào thì trả về?", options: ["null", "-1", "undefined", "[]"], answer: 2, explain: "findIndex mới trả -1." },
      { q: "Trong reduce((t, x) => t + x, 0), số 0 là gì?", options: ["Chỉ số bắt đầu", "Giá trị khởi tạo của biến tích lũy", "Bước nhảy", "Giá trị trả về khi lỗi"], answer: 1, explain: "t bắt đầu từ 0." },
      { q: "Khác biệt giữa map và forEach?", options: ["Không khác", "map trả mảng mới; forEach không trả gì", "forEach nhanh hơn", "map sửa mảng gốc"], answer: 1, explain: "Gán kết quả forEach vào biến luôn được undefined." }
    ]
  });

  /* ---------------------------------------------------------------- JS.6 */
  L.push({
    id: "p5-6",
    title: "Bất đồng bộ: Promise, async/await, fetch",
    minutes: 30,
    level: "Essential",
    prereq: ["p5-5"],
    sources: ["mdn-promises", "mdn-fetch"],
    keypoints: [
      "Việc chờ mạng, database, file không chặn chương trình: JS chạy tiếp các dòng sau, kết quả đến 'sau'. Promise là lời hứa sẽ có kết quả hoặc lỗi.",
      "await đặt trước một Promise nghĩa là 'đợi ở đây cho tới khi có kết quả'. Chỉ dùng được trong hàm async (hoặc ở cấp ngoài cùng của module).",
      "Quên await là lỗi số một: biến nhận một Promise thay vì dữ liệu, code chạy tiếp như không có gì, dữ liệu chưa kịp lưu.",
      "fetch chỉ báo lỗi khi không gửi được request; status 404, 500 vẫn 'thành công'. Phải kiểm tra response.ok.",
      "Lỗi của await bắt bằng try/catch như đồng bộ; với .then thì bắt bằng .catch. Promise không ai bắt lỗi là lỗi bị nuốt.",
      "forEach(async ...) không đợi: dùng for...of với await (tuần tự) hoặc Promise.all (song song)."
    ],
    problem: "Nút 'Lưu đơn' trong app đơn hàng: bấm xong hiện 'Đã lưu' nhưng tải lại trang thì đơn không có. Hoặc đơn được lưu nhưng số chứng từ hiện 'undefined'. Hoặc script gọi API báo thành công dù API trả 401. Ba lỗi này cùng một gốc: code bất đồng bộ được đọc và viết như code tuần tự. Đây là phần khác Python nhiều nhất, và quan trọng nhất với app đơn hàng của bạn.",
    concepts: [
      { term: "Asynchronous", vi: "Bất đồng bộ", def: "Việc bắt đầu bây giờ, kết thúc sau; chương trình không đứng chờ mà làm việc khác." },
      { term: "Promise", vi: "Lời hứa", def: "Đối tượng đại diện cho kết quả (hoặc lỗi) của một việc bất đồng bộ sẽ có sau." },
      { term: "async function", vi: "Hàm bất đồng bộ", def: "Hàm khai báo với async, luôn trả về Promise, bên trong dùng được await." },
      { term: "await", vi: "Đợi", def: "Tạm dừng hàm async cho tới khi Promise có kết quả, rồi trả kết quả đó." },
      { term: "fetch", vi: "Gọi HTTP", def: "Hàm gửi request HTTP từ JS, trả về Promise của Response." },
      { term: "Promise.all", vi: "Đợi tất cả", def: "Chạy nhiều Promise song song, đợi tất cả xong; một cái lỗi thì cả nhóm lỗi." }
    ],
    body: `
<h3>Vì sao cần bất đồng bộ</h3>
<p>Hình dung gọi món ở quán: bạn đặt món, nhận số thứ tự, về bàn ngồi nói chuyện; món xong thì quán gọi số. Bạn không đứng ở quầy chờ. Số thứ tự chính là Promise: lời hứa sẽ có món (hoặc báo hết món). Gọi Firestore, gọi API, đọc file đều mất thời gian; JS không đứng chờ mà chạy tiếp, nên giao diện không bị đơ.</p>
<p>MDN định nghĩa Promise là đối tượng đại diện cho việc hoàn thành hoặc thất bại sau này của một thao tác bất đồng bộ; bạn gắn hàm xử lý vào nó bằng <code>.then()</code> và <code>.catch()</code>, và async/await là cú pháp xây trên Promise để code bất đồng bộ đọc giống code tuần tự [[mdn-promises]].</p>

<h3>async / await: cách đọc</h3>
<pre><code>async function luuDon(don) {
  const ref = await addDoc(collection(db, "orders"), don);  // đợi lưu xong
  console.log("Đã lưu", ref.id);                             // chạy SAU khi lưu xong
  return ref.id;
}</code></pre>
<p>Đọc <code>await</code> là "<strong>đợi ở đây</strong>". Các dòng sau await trong cùng hàm chỉ chạy khi việc đợi đã xong. Nhưng: hàm <code>async</code> luôn trả về một Promise, nên nơi gọi nó cũng phải await nếu muốn đợi.</p>
<pre><code>// SAI: quên await
const id = luuDon(don);
hienThongBao(\`Đã lưu đơn \${id}\`);   // "Đã lưu đơn [object Promise]", có thể đơn còn chưa lưu
// ĐÚNG
const id = await luuDon(don);</code></pre>
<p>Dấu hiệu quên await khi đọc code: gọi một hàm async (hoặc hàm Firestore, fetch) mà không có await phía trước, và kết quả được dùng ngay. Triệu chứng khi chạy: "[object Promise]" hiện trên màn hình, undefined, hoặc thao tác "lúc được lúc không".</p>

<h3>.then: kiểu viết cũ hơn</h3>
<p>Code cũ và nhiều ví dụ trên mạng dùng chuỗi <code>.then()</code>. MDN chỉ ra lỗi phổ biến: trong một hàm <code>.then</code>, khởi động một Promise mà không return nó thì bước <code>.then</code> tiếp theo chạy sớm và nhận undefined; quy tắc là gặp Promise thì return nó để bước sau xử lý [[mdn-promises]].</p>
<pre><code>layDon()
  .then(don =&gt; tinhTong(don))      // tự return (arrow một dòng)
  .then(tong =&gt; luuTong(tong))
  .catch(loi =&gt; baoLoi(loi));      // bắt lỗi của mọi bước phía trên</code></pre>
<p>Đọc .then như các dòng await nối nhau. Thiếu <code>.catch</code> ở cuối chuỗi thì lỗi không được ai xử lý.</p>

<h3>fetch: 404 vẫn là "thành công"</h3>
<pre><code>async function layDonHang() {
  const res = await fetch("https://api.vidu.vn/v1/orders", {
    headers: { Authorization: \`Bearer \${token}\` },
  });
  if (!res.ok) {                                   // ← dòng hay bị thiếu
    throw new Error(\`API lỗi \${res.status}\`);
  }
  return await res.json();                         // đọc body cũng là bất đồng bộ
}</code></pre>
<p>MDN lưu ý: Promise của fetch chỉ bị từ chối khi có lỗi mạng (không gửi được request), còn các mã lỗi HTTP như 404, 500 vẫn trả về Response bình thường, nên phải kiểm tra <code>response.ok</code> hoặc <code>response.status</code> [[mdn-fetch]]. Đây là nơi môn API (API.2) gặp môn JS: thiếu dòng kiểm tra <code>res.ok</code> thì một lỗi 401 sẽ bị xử lý như dữ liệu.</p>

<h3>try / catch với await</h3>
<pre><code>try {
  const ds = await layDonHang();
  hienThi(ds);
} catch (loi) {
  console.error(loi);
  hienThongBao("Không tải được đơn hàng");
}</code></pre>
<p>Giống try/except của Python (PY.6), với cùng câu hỏi: bắt rồi làm gì? Nuốt lỗi bằng <code>catch (e) {}</code> rỗng là cờ đỏ như <code>except: pass</code>.</p>

<h3>Bẫy forEach + async, và Promise.all</h3>
<pre><code>// SAI: forEach không đợi các hàm async
dsDon.forEach(async d =&gt; { await luuDon(d); });
console.log("Xong");          // in NGAY, trước khi đơn nào được lưu

// Tuần tự: lưu xong đơn này mới tới đơn kia
for (const d of dsDon) {
  await luuDon(d);
}

// Song song: gửi hết cùng lúc, đợi tất cả xong
await Promise.all(dsDon.map(d =&gt; luuDon(d)));</code></pre>
<p>Tuần tự an toàn hơn với giới hạn tốc độ (API.6) và khi thứ tự quan trọng; song song nhanh hơn. Promise.all thất bại nếu một Promise thất bại, nhưng các việc khác có thể đã xong, nên cần biết cái nào đã lưu (API.7).</p>
<div class="practice"><p>Với app đơn hàng: mọi thao tác ghi Firestore (lưu đơn, cấp số chứng từ, trừ kho) phải được await trước khi báo "Đã lưu" và trước khi thao tác tiếp theo dùng kết quả. Khi đọc diff do AI tạo, tìm mọi lời gọi addDoc, setDoc, updateDoc, runTransaction, fetch và kiểm tra có await không.</p></div>
`,
    example: `
<p><strong>Bài tập: đoán thứ tự in ra, và tìm lỗi.</strong></p>
<pre><code>function cho(ms, giaTri) {
  return new Promise(resolve =&gt; setTimeout(() =&gt; resolve(giaTri), ms));
}
async function chinh() {
  console.log("1");
  const a = cho(100, "A");
  console.log("2", a);
  const b = await cho(100, "B");
  console.log("3", b);
  [1, 2].forEach(async n =&gt; {
    await cho(50);
    console.log("lưu", n);
  });
  console.log("4");
}
chinh();
console.log("5");</code></pre>
<details><summary><strong>Xem đáp án</strong></summary>
<p>Kết quả khi chạy bằng Node.js (console trình duyệt hiển thị Promise hơi khác):</p>
<pre><code>1
2 Promise { &lt;pending&gt; }
5
3 B
4
lưu 1
lưu 2</code></pre>
<ul>
<li>"1", rồi "2" với a là một Promise đang chờ, vì thiếu await.</li>
<li>Gặp <code>await cho(100, "B")</code>: hàm chinh tạm dừng, quyền điều khiển trả về nơi gọi, nên "5" in tiếp.</li>
<li>Sau 100ms: "3 B".</li>
<li>forEach khởi động hai hàm async nhưng không đợi, nên "4" in ngay; "lưu 1", "lưu 2" in sau 50ms. Nếu đây là lưu đơn thật, mọi thứ sau "4" sẽ chạy khi đơn chưa lưu xong.</li>
</ul>
</details>
`,
    mistakes: [
      "Gọi hàm async hoặc hàm Firestore mà quên await, rồi dùng kết quả ngay.",
      "Báo 'Đã lưu' trước khi thao tác lưu thật sự xong.",
      "Dùng fetch mà không kiểm tra response.ok.",
      "Chuỗi .then không return Promise ở giữa, hoặc thiếu .catch ở cuối.",
      "Dùng forEach(async ...) và tưởng code sau nó chạy khi mọi việc đã xong.",
      "catch rỗng nuốt lỗi."
    ],
    quiz: [
      { q: "const x = layDuLieu(); (hàm async, thiếu await). x là gì?", options: ["Dữ liệu", "undefined", "Một Promise", "Lỗi"], answer: 2, explain: "Hàm async luôn trả Promise; phải await mới có dữ liệu." },
      { q: "fetch tới URL trả 404. Có nhảy vào catch không?", options: ["Có", "Không; phải tự kiểm tra response.ok", "Tùy trình duyệt", "Có nếu có await"], answer: 1, explain: "fetch chỉ từ chối khi lỗi mạng." },
      { q: "Cách lưu lần lượt từng đơn và đợi xong hết?", options: ["ds.forEach(async d => await luu(d))", "for (const d of ds) { await luu(d); }", "ds.map(luu)", "setTimeout(luu, 0)"], answer: 1, explain: "for...of với await chạy tuần tự và đợi." },
      { q: "await dùng được ở đâu?", options: ["Mọi nơi", "Trong hàm async (hoặc cấp ngoài cùng của module)", "Chỉ trong vòng for", "Chỉ với fetch"], answer: 1, explain: "Hàm thường dùng await sẽ báo lỗi cú pháp." }
    ]
  });

  /* ---------------------------------------------------------------- JS.7 */
  L.push({
    id: "p5-7",
    title: "Module, npm và DOM: tên này từ đâu ra (phiên bản JS)",
    minutes: 30,
    level: "Essential",
    prereq: ["p5-6"],
    sources: ["mdn-modules", "node-esm", "mdn-dom"],
    keypoints: [
      "Hai kiểu module: ES module (import / export) và CommonJS (require / module.exports). Code mới dùng import; code Node cũ dùng require.",
      "import { a } from \"./file.js\" là lấy tên a từ file cùng dự án; import x from \"ten-goi\" là lấy từ thư viện đã cài bằng npm.",
      "package.json giống requirements.txt + pyproject.toml: tên dự án, thư viện phụ thuộc, các lệnh chạy (scripts). node_modules là nơi chứa thư viện, không đọc, không đưa lên Git.",
      "process.env.TEN là biến môi trường trong Node; trong code trình duyệt không có bí mật nào thực sự giấu được.",
      "Trong trình duyệt, document là cây DOM của trang. querySelector tìm phần tử; addEventListener gắn hàm chạy khi có sự kiện.",
      "innerHTML chèn HTML (nguy cơ XSS nếu chèn dữ liệu người dùng); textContent chèn chữ thuần (an toàn)."
    ],
    problem: "Mở repo app đơn hàng hoặc một tool tìm trên GitHub, bạn thấy import { getFirestore } from \"firebase/firestore\", require(\"dotenv\").config(), document.querySelector(\"#btnLuu\").addEventListener(...). Đây là phiên bản JavaScript của câu hỏi 'tên này từ đâu ra?' ở PY.5, cộng thêm một nguồn mới chỉ có ở trình duyệt: trang web chính là một cây đối tượng mà code đọc và sửa.",
    concepts: [
      { term: "ES module", vi: "Module chuẩn ES", def: "Hệ module chuẩn của JS, dùng import và export." },
      { term: "CommonJS", vi: "Module kiểu Node cũ", def: "Hệ module dùng require() và module.exports, phổ biến trong Node trước đây." },
      { term: "npm / package.json", vi: "Trình quản lý gói / file khai báo dự án", def: "npm cài thư viện; package.json liệt kê thư viện phụ thuộc và lệnh chạy." },
      { term: "DOM", vi: "Mô hình đối tượng tài liệu", def: "Biểu diễn trang HTML dưới dạng cây đối tượng mà JS đọc và sửa được." },
      { term: "Event listener", vi: "Bộ lắng nghe sự kiện", def: "Hàm được gắn vào phần tử, chạy khi sự kiện xảy ra (bấm, gõ, gửi form)." },
      { term: "XSS", vi: "Chèn mã độc vào trang", def: "Lỗ hổng khi dữ liệu người dùng được chèn vào trang như HTML/JS và bị chạy." }
    ],
    body: `
<h3>import / export</h3>
<pre><code>// tinh_tien.js
export function thanhTien(sl, gia) { return sl * gia; }
export const THUE = 0.08;
export default function tongDon(don) { ... }

// main.js
import tongDon, { thanhTien, THUE } from "./tinh_tien.js";   // file trong dự án
import { getFirestore, collection } from "firebase/firestore"; // thư viện npm
import * as tien from "./tinh_tien.js";                        // tien.thanhTien(...)</code></pre>
<p>MDN mô tả module là cách chia chương trình JS thành các file riêng, mỗi file export những gì muốn chia sẻ và file khác import để dùng [[mdn-modules]]. Đọc như PY.5:</p>
<ul>
<li>Đường dẫn bắt đầu bằng <code>./</code> hoặc <code>../</code>: file trong cùng dự án, mở file đó để đọc tiếp.</li>
<li>Tên trần như <code>"firebase/firestore"</code>: thư viện cài bằng npm, tra tài liệu của thư viện.</li>
<li>Tên trong <code>{ }</code>: lấy đúng các tên được export. Tên không có ngoặc: lấy phần <code>export default</code> của file đó, và người import tự đặt tên.</li>
</ul>

<h3>require: kiểu cũ của Node</h3>
<pre><code>const fs = require("fs");
const { thanhTien } = require("./tinh_tien");
require("dotenv").config();          // nạp file .env vào process.env
module.exports = { thanhTien };      // tương đương export</code></pre>
<p>Tài liệu Node.js cho biết Node phân biệt hai hệ theo đuôi file (.mjs là ES module, .cjs là CommonJS), theo trường "type" trong package.json, hoặc tự nhận diện cú pháp khi không có dấu hiệu nào; và câu lệnh import chỉ dùng được trong ES module [[node-esm]]. Khi đọc, bạn chỉ cần nhận ra hai kiểu là cùng một ý; khi sửa, đừng trộn hai kiểu trong một file.</p>

<h3>package.json và node_modules</h3>
<pre><code>{
  "name": "app-don-hang",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "test": "vitest",
    "deploy": "firebase deploy"
  },
  "dependencies": { "firebase": "^11.0.0" },
  "devDependencies": { "vite": "^6.0.0" }
}</code></pre>
<ul>
<li><strong>scripts</strong>: các lệnh của dự án, chạy bằng <code>npm run dev</code>, <code>npm test</code>. Đây là chỗ tìm "chạy dự án thế nào" (điểm vào, PY.8).</li>
<li><strong>dependencies</strong>: thư viện cần khi chạy; <strong>devDependencies</strong>: chỉ cần khi phát triển. Dấu <code>^</code> nghĩa là chấp nhận bản cập nhật nhỏ.</li>
<li><code>npm install</code> đọc file này và tải thư viện vào <code>node_modules/</code>. Thư mục đó rất lớn, do máy tạo, không đọc và không đưa lên Git. <code>package-lock.json</code> ghi chính xác phiên bản đã cài; để nguyên, đưa lên Git.</li>
</ul>

<h3>Biến môi trường và bí mật</h3>
<p>Trong Node: <code>process.env.API_KEY</code> đọc biến môi trường, thường nạp từ file <code>.env</code> (không đưa lên Git, API.4). Trong <strong>trình duyệt</strong> thì khác hẳn: mọi thứ gửi xuống trình duyệt, kể cả "biến môi trường" được công cụ build chèn vào, đều đọc được bằng công cụ của trình duyệt. Code chạy trên trình duyệt không giữ được bí mật; cấu hình Firebase phía web là thông tin định danh dự án, việc bảo vệ dữ liệu nằm ở Security Rules (môn CS, bài C2.6).</p>

<h3>DOM: trang web là một cây đối tượng</h3>
<p>MDN giải thích DOM biểu diễn trang web dưới dạng các nút và đối tượng có cấu trúc cây, để ngôn ngữ lập trình đọc và thay đổi được cấu trúc, nội dung, kiểu dáng của trang [[mdn-dom]]. Năm thao tác gặp nhiều nhất:</p>
<pre><code>const nut = document.querySelector("#btnLuu");       // tìm theo id
const o = document.querySelectorAll(".dong-hang");   // tìm mọi phần tử có class
const sl = document.querySelector("#soLuong").value; // giá trị ô input: LUÔN là chuỗi
nut.addEventListener("click", luuDon);              // gắn hàm chạy khi bấm
document.querySelector("#tong").textContent = "75.000 đ";  // ghi chữ</code></pre>
<p>Đọc một file JS của trang: tìm các <code>addEventListener</code> trước. Mỗi cái là một điểm vào: "khi người dùng làm X thì hàm Y chạy". Đó là bản đồ của trang.</p>

<h3>innerHTML và textContent</h3>
<pre><code>o.textContent = tenKhach;    // chèn chữ thuần: an toàn
o.innerHTML = tenKhach;      // chèn như HTML: nếu tenKhach chứa thẻ script hoặc thuộc tính sự kiện, nó có thể bị chạy</code></pre>
<p>Khi đọc code giao diện, mọi <code>innerHTML</code> nhận dữ liệu do người dùng hoặc khách nhập (tên khách, ghi chú) là cờ đỏ XSS (môn CS, bài ranh giới tin cậy). Dữ liệu chỉ để hiển thị thì dùng textContent.</p>
<div class="practice"><p>Khi nhận một repo JS lạ: đọc README → package.json (scripts, dependencies) → file được trỏ tới bởi script "dev"/"start" hoặc thẻ script trong index.html → danh sách addEventListener (với trang) hoặc các route (với server). Đây là PY.8 phiên bản JS.</p></div>
`,
    example: `
<p><strong>Bài tập: trả lời các câu hỏi về đoạn code sau (file app.js của một trang của app đơn hàng).</strong></p>
<pre><code>import { db } from "./firebase-config.js";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { tinhTong } from "./tinh-tien.js";

document.querySelector("#btnLuu").addEventListener("click", async () =&gt; {
  const sl = document.querySelector("#sl").value;
  const gia = document.querySelector("#gia").value;
  const ghiChu = document.querySelector("#ghiChu").value;
  const tong = tinhTong(sl, gia);
  await addDoc(collection(db, "orders"), { sl, gia, tong, ghiChu, createdAt: serverTimestamp() });
  document.querySelector("#thongBao").innerHTML = "Đã lưu: " + ghiChu;
});</code></pre>
<ol>
<li>Những tên nào đến từ file trong dự án, tên nào từ thư viện, tên nào do môi trường trình duyệt cung cấp?</li>
<li>Điểm vào của đoạn code này là gì?</li>
<li>sl và gia có kiểu gì? Hệ quả?</li>
<li>Dòng cuối có vấn đề gì?</li>
</ol>
<details><summary><strong>Xem đáp án</strong></summary>
<ol>
<li>Trong dự án: db (firebase-config.js), tinhTong (tinh-tien.js). Thư viện: collection, addDoc, serverTimestamp (firebase/firestore). Môi trường trình duyệt: document.</li>
<li>Sự kiện click trên nút #btnLuu.</li>
<li>Chuỗi (giá trị ô input luôn là chuỗi). Nếu tinhTong dùng dấu + ở đâu đó sẽ nối chuỗi; và sl, gia được lưu vào Firestore dưới dạng chuỗi, làm báo cáo và truy vấn số về sau sai. Cần Number(...) và kiểm tra Number.isFinite ngay ở cửa vào (JS.2).</li>
<li>innerHTML với ghiChu do người dùng nhập: nguy cơ XSS. Dùng textContent. Ngoài ra không có try/catch: nếu addDoc lỗi (mất mạng, bị rules chặn), người dùng không được báo gì.</li>
</ol>
</details>
`,
    mistakes: [
      "Tìm định nghĩa của tên import từ thư viện trong dự án, thay vì tra tài liệu thư viện.",
      "Trộn import và require trong cùng một file.",
      "Đưa node_modules hoặc .env lên Git.",
      "Nghĩ có thể giấu khóa bí mật trong code chạy trên trình duyệt.",
      "Quên rằng giá trị ô input luôn là chuỗi.",
      "Dùng innerHTML để hiển thị dữ liệu người dùng nhập."
    ],
    quiz: [
      { q: "import { a } from \"./tien.js\" nghĩa là?", options: ["Tải thư viện tien từ npm", "Lấy tên a được export từ file tien.js trong dự án", "Tạo file mới", "Xóa a"], answer: 1, explain: "Đường dẫn ./ là file trong dự án." },
      { q: "Nên tìm cách chạy dự án JS ở đâu?", options: ["node_modules", "Mục scripts trong package.json", "package-lock.json", ".gitignore"], answer: 1, explain: "scripts liệt kê các lệnh như dev, test, deploy." },
      { q: "document.querySelector(\"#sl\").value trả về kiểu gì?", options: ["number", "string", "Tùy giá trị nhập", "boolean"], answer: 1, explain: "Giá trị ô input luôn là chuỗi." },
      { q: "Để hiển thị tên khách do người dùng nhập, dùng gì?", options: ["innerHTML", "textContent", "eval", "document.write"], answer: 1, explain: "textContent chèn chữ thuần, không chạy mã." }
    ]
  });

  /* ---------------------------------------------------------------- JS.8 */
  L.push({
    id: "p5-8",
    title: "JavaScript ở ba nơi bạn dùng: n8n, Apps Script, Firestore",
    minutes: 30,
    level: "Practical",
    prereq: ["p5-7"],
    sources: ["n8n-code", "n8n-input", "n8n-data", "gas-sheets", "fs-get"],
    keypoints: [
      "n8n Code node: chế độ 'Run Once for All Items' chạy một lần cho cả danh sách; 'Run Once for Each Item' chạy mỗi item một lần. Đọc chế độ trước khi đọc code.",
      "n8n: $input.all() là mảng item, mỗi item có dữ liệu trong khóa json; code phải trả về mảng các object dạng { json: ... }.",
      "Apps Script: getValues() trả mảng hai chiều data[dòng][cột], chỉ số từ 0; còn getRange(dòng, cột) đánh số từ 1. Lệch 1 là lỗi kinh điển.",
      "Apps Script: dòng tiêu đề nằm trong data[0]; vòng lặp từ 0 là xử lý cả tiêu đề.",
      "Firestore web: getDoc/getDocs/addDoc đều trả Promise, phải await; docSnap.exists() trước khi dùng docSnap.data().",
      "Ba nơi cùng một ngôn ngữ; khác nhau ở đối tượng môi trường cung cấp. Lỗi phần lớn vẫn là các bẫy của JS.2–JS.6."
    ],
    problem: "Đây là ba nơi bạn thật sự sẽ đọc JS trong công việc: node Code trong workflow n8n, tool hóa đơn Apps Script trên Google Sheets, và code Firestore trong app đơn hàng. Mỗi nơi có vài quy ước riêng mà không biết thì đọc sai: n8n bọc dữ liệu trong json, Sheets đánh số chỗ từ 0 chỗ từ 1, Firestore trả về 'ảnh chụp' chứ không phải dữ liệu.",
    concepts: [
      { term: "n8n item", vi: "Item của n8n", def: "Một đơn vị dữ liệu đi qua workflow, dạng { json: {...}, binary?: {...} }." },
      { term: "$input", vi: "Đầu vào của node", def: "Đối tượng n8n cung cấp để đọc các item đầu vào của node hiện tại." },
      { term: "Range / getValues", vi: "Vùng ô / lấy giá trị", def: "Vùng ô trong Sheets; getValues trả mảng hai chiều các giá trị." },
      { term: "0-based / 1-based", vi: "Đếm từ 0 / từ 1", def: "Mảng JS đếm từ 0; số dòng, cột trong Sheets đếm từ 1." },
      { term: "DocumentSnapshot", vi: "Ảnh chụp tài liệu", def: "Kết quả đọc Firestore; dùng .exists() và .data() để lấy dữ liệu." },
      { term: "QuerySnapshot", vi: "Ảnh chụp kết quả truy vấn", def: "Kết quả của getDocs, chứa danh sách DocumentSnapshot." }
    ],
    body: `
<h3>n8n: node Code</h3>
<p>Tài liệu n8n mô tả hai chế độ của node Code: <strong>Run Once for All Items</strong> (mặc định) chạy code một lần dù có bao nhiêu item đầu vào, và <strong>Run Once for Each Item</strong> chạy code một lần cho mỗi item; các biến và hàm có sẵn của n8n có tiền tố <code>$</code> [[n8n-code]]. Đọc chế độ trước, vì cùng một đoạn code nghĩa sẽ khác.</p>
<p>Đầu vào: <code>$input.all()</code> trả về mảng các item đầu vào của node, <code>$input.first()</code> là item đầu tiên, <code>$input.item</code> là item đang xử lý (chế độ từng item) [[n8n-input]]. Dữ liệu giữa các node là một mảng item, mỗi item có nội dung chính nằm trong khóa <code>json</code> [[n8n-data]].</p>
<pre><code>// Run Once for All Items
const items = $input.all();               // [{ json: {...} }, { json: {...} }, ...]
const ketQua = items
  .filter(it =&gt; it.json.trang_thai !== "huy")
  .map(it =&gt; ({
    json: {
      ma: it.json.ma_don,
      tong: Number(it.json.so_luong) * Number(it.json.don_gia),
    },
  }));
return ketQua;                            // phải là mảng các { json: ... }</code></pre>
<p>Hai lỗi hay gặp: quên <code>.json</code> (đọc <code>it.ma_don</code> ra undefined), và trả về object thường thay vì bọc trong <code>{ json: ... }</code>, hoặc quên ngoặc tròn quanh object trong arrow function (JS.4).</p>

<h3>Apps Script: mảng hai chiều và lệch 1</h3>
<p>Tài liệu Google mô tả dịch vụ Spreadsheet làm việc với Sheets như một lưới, thao tác bằng mảng hai chiều; ví dụ chính thức đọc <code>getDataRange().getValues()</code> rồi truy cập <code>data[i][0]</code>, <code>data[i][1]</code> [[gas-sheets]].</p>
<pre><code>const sh = SpreadsheetApp.getActive().getSheetByName("BanHang");
const data = sh.getDataRange().getValues();   // mảng 2 chiều, gồm CẢ dòng tiêu đề
// data[0]    = ["Ngày", "Mã hàng", "Số lượng"]   ← tiêu đề
// data[1][2] = số lượng ở dòng 2 trên sheet, cột C

for (let i = 1; i &lt; data.length; i++) {        // bắt đầu từ 1 để bỏ tiêu đề
  const [ngay, ma, sl] = data[i];             // destructuring (JS.3)
  ...
}
sh.getRange(2, 4).setValue("đã xử lý");       // dòng 2, cột D: ĐẾM TỪ 1</code></pre>
<div class="table-wrap"><table><thead><tr><th>Thứ</th><th>Đếm từ</th><th>Ví dụ</th></tr></thead><tbody>
<tr><td>Chỉ số mảng <code>data[i][j]</code></td><td>0</td><td>data[0] là dòng 1 trên sheet</td></tr>
<tr><td><code>getRange(dong, cot)</code></td><td>1</td><td>getRange(1, 1) là ô A1</td></tr>
<tr><td>Số dòng trên giao diện Sheets</td><td>1</td><td>Dòng 2 = data[1]</td></tr>
</tbody></table></div>
<p>Khi đọc code Apps Script ghi ngược kết quả về sheet, luôn kiểm tra công thức đổi chỉ số: dòng trên sheet = i + 1. Viết sai là ghi lệch một dòng, sang dữ liệu của đơn khác.</p>
<p>Kiểu dữ liệu: ô định dạng số trả về number, ô ngày trả về đối tượng Date, ô định dạng chữ (hoặc số gõ dạng chữ) trả về string. Cột số lượng trộn cả hai là nguồn của lỗi nối chuỗi (JS.2).</p>

<h3>Firestore phía web</h3>
<p>Ví dụ chính thức của Firebase cho API web dạng module [[fs-get]]:</p>
<pre><code>import { doc, getDoc, collection, query, where, getDocs } from "firebase/firestore";

const docSnap = await getDoc(doc(db, "cities", "SF"));
if (docSnap.exists()) {
  console.log(docSnap.data());        // object dữ liệu
} else {
  // không có tài liệu: docSnap.data() là undefined
}

const q = query(collection(db, "cities"), where("capital", "==", true));
const snap = await getDocs(q);
snap.forEach(d =&gt; console.log(d.id, d.data()));</code></pre>
<p>Đọc code Firestore trong app đơn hàng theo ba câu hỏi:</p>
<ul>
<li><strong>Có await không?</strong> Mọi getDoc, getDocs, addDoc, setDoc, updateDoc, runTransaction đều trả Promise (JS.6).</li>
<li><strong>Có kiểm tra exists() không?</strong> Thiếu thì <code>docSnap.data().ten</code> sẽ nổ "Cannot read properties of undefined" khi tài liệu không có.</li>
<li><strong>Có đọc rồi ghi trên dữ liệu dùng chung không?</strong> Đọc số chứng từ, cộng 1, ghi lại mà không dùng transaction thì hai người bấm cùng lúc sẽ ra trùng số (môn CS, bài B7.4). Thấy mẫu "đọc – tính – ghi" trên counters mà không có <code>runTransaction</code> là cờ đỏ.</li>
</ul>
<div class="practice"><p>Lưu ý <code>where("capital", "==", true)</code> trong Firestore là cú pháp truy vấn của thư viện, chuỗi "==" ở đây không phải toán tử so sánh lỏng của JS. Đừng "sửa" nó thành "===".</p></div>
`,
    example: `
<p><strong>Bài tập: tìm lỗi trong từng đoạn.</strong></p>
<pre><code>// (A) n8n, Run Once for All Items
const items = $input.all();
return items.map(it =&gt; { ma: it.ma_don, tong: it.json.tong });

// (B) Apps Script: đánh dấu "đã xuất" vào cột E cho các đơn có số lượng &gt; 0
const data = sh.getDataRange().getValues();
for (let i = 1; i &lt; data.length; i++) {
  if (data[i][2] &gt; 0) sh.getRange(i, 5).setValue("đã xuất");
}

// (C) app đơn hàng: lấy tên khách của đơn
const snap = getDoc(doc(db, "orders", maDon));
document.querySelector("#khach").textContent = snap.data().khach;</code></pre>
<details><summary><strong>Xem đáp án</strong></summary>
<ul>
<li><strong>(A)</strong> Hai lỗi: thân arrow là { } nên hiểu là khối lệnh và trả undefined (cần <code>({ json: {...} })</code>); và <code>it.ma_don</code> thiếu <code>.json</code>. Sửa: <code>items.map(it =&gt; ({ json: { ma: it.json.ma_don, tong: it.json.tong } }))</code>.</li>
<li><strong>(B)</strong> Lệch 1: data[i] là dòng i + 1 trên sheet, nhưng getRange(i, 5) ghi vào dòng i. Kết quả: đánh dấu nhầm sang dòng phía trên (với i = 1 là đè lên tiêu đề). Sửa: <code>getRange(i + 1, 5)</code>. Ngoài ra gọi setValue trong vòng lặp chậm với nhiều dòng; cách tốt hơn là tính cả cột rồi setValues một lần.</li>
<li><strong>(C)</strong> Thiếu await nên snap là Promise, .data() không tồn tại trên Promise. Thiếu kiểm tra exists(). Sửa: <code>const snap = await getDoc(...); if (!snap.exists()) { ...báo không có đơn... } else { ... }</code>.</li>
</ul>
</details>
`,
    mistakes: [
      "n8n: quên .json khi đọc item, hoặc trả về object không bọc { json }.",
      "n8n: đọc code mà không xem node đang ở chế độ nào.",
      "Apps Script: lặp từ 0 và xử lý cả dòng tiêu đề.",
      "Apps Script: nhầm chỉ số mảng (từ 0) với số dòng getRange (từ 1).",
      "Firestore: quên await, quên kiểm tra exists().",
      "Firestore: đọc – tính – ghi trên counters không dùng transaction."
    ],
    quiz: [
      { q: "Trong n8n, dữ liệu của một item nằm ở đâu?", options: ["item.data", "item.json", "item.value", "item trực tiếp"], answer: 1, explain: "Mỗi item có nội dung chính trong khóa json." },
      { q: "Trong Apps Script, data[3] (từ getValues của toàn sheet) là dòng mấy trên sheet?", options: ["Dòng 3", "Dòng 4", "Dòng 2", "Tùy sheet"], answer: 1, explain: "Mảng đếm từ 0; dòng sheet đếm từ 1." },
      { q: "getDoc trả về gì?", options: ["Dữ liệu tài liệu", "Một Promise của DocumentSnapshot", "Một mảng", "true/false"], answer: 1, explain: "Phải await, rồi exists() và data()." },
      { q: "Chế độ 'Run Once for Each Item' trong n8n nghĩa là?", options: ["Code chạy một lần cho cả danh sách", "Code chạy một lần cho mỗi item", "Code chạy mỗi phút", "Code chạy khi có lỗi"], answer: 1, explain: "Theo tài liệu n8n về node Code." }
    ]
  });

  /* ---------------------------------------------------------------- JS.9 */
  L.push({
    id: "p5-9",
    title: "Bài cuối: đọc và tìm lỗi trong code n8n và Apps Script",
    minutes: 45,
    level: "Practical",
    prereq: ["p5-8"],
    sources: ["n8n-code", "gas-sheets", "mdn-sort", "mdn-nullish"],
    keypoints: [
      "Đọc được JS = trace được kết quả với dữ liệu cụ thể và chỉ ra chỗ sai mà máy không báo, giống bài cuối môn PY.",
      "Các lỗi im lặng đặc trưng của JS: == và so sánh chuỗi không chuẩn hóa, || thay mất số 0, undefined × số = NaN, sort mặc định theo chuỗi, + nối chuỗi.",
      "Lỗi lệch dòng, lẫn tiêu đề, dữ liệu cũ không xóa là lỗi đặc trưng khi ghi Google Sheets.",
      "Mỗi lỗi viết theo dạng: dòng nào → với dữ liệu nào → ra gì → nên ra gì → sửa thế nào."
    ],
    problem: "Bài kiểm tra cuối môn. Hai đoạn code ngắn, chạy không báo lỗi: một node Code trong n8n tính thành tiền các đơn bán buôn, và một hàm Apps Script tổng hợp số lượng theo mã hàng. Với dữ liệu thử cho sẵn, hãy trace ra kết quả, rồi tìm mọi chỗ kết quả sai.",
    concepts: [
      { term: "Silent failure", vi: "Lỗi im lặng", def: "Code chạy hết không báo lỗi nhưng cho kết quả sai." },
      { term: "NaN propagation", vi: "NaN lan truyền", def: "Một phép tính ra NaN làm mọi phép tính dùng nó cũng ra NaN." },
      { term: "Stale data", vi: "Dữ liệu cũ sót lại", def: "Dữ liệu của lần chạy trước không bị xóa, nằm lẫn với kết quả mới." }
    ],
    body: `
<h3>Phần A: node Code trong n8n</h3>
<p>Chế độ Run Once for All Items: code chạy một lần cho toàn bộ item đầu vào [[n8n-code]].</p>
<pre><code> 1  // Node Code trong n8n, chế độ "Run Once for All Items"
 2  // Đầu vào: mỗi item là một đơn bán buôn lấy từ API phần mềm bán hàng
 3  const items = $input.all();
 4  const ketQua = [];
 5  let tong = 0;
 6  
 7  for (const item of items) {
 8    const don = item.json;
 9    if (don.trang_thai == "huy") continue;
10  
11    const thanhTien = don.so_luong * don.don_gia;
12    const giam = don.giam_gia || 10000;   // mặc định giảm 10.000đ cho khách buôn
13    tong += thanhTien - giam;
14  
15    ketQua.push({
16      ma: don.ma_don,
17      khach: don.khach?.ten ?? "Khách lẻ",
18      thanh_tien: thanhTien - giam,
19    });
20  }
21  
22  ketQua.sort((a, b) =&gt; b.thanh_tien - a.thanh_tien);
23  ketQua.push({ ma: "TONG", khach: "", thanh_tien: tong });
24  return ketQua.map(x =&gt; ({ json: x }));</code></pre>
<p><strong>Dữ liệu thử</strong> (json của 4 item đầu vào):</p>
<pre><code>{ ma_don: "BB01", trang_thai: "moi", so_luong: 10,  don_gia: 30000, giam_gia: 0,    khach: { ten: "Cửa hàng A" } }
{ ma_don: "BB02", trang_thai: "Huy", so_luong: 5,   don_gia: 20000, giam_gia: 5000, khach: { ten: "Cửa hàng B" } }
{ ma_don: "BB03", trang_thai: "moi", so_luong: "4", don_gia: 60000,                 khach: null }
{ ma_don: "BB04", trang_thai: "moi",                don_gia: 15000, giam_gia: 2000, khach: { ten: "Cửa hàng C" } }</code></pre>

<h3>Phần B: Apps Script</h3>
<p>Dịch vụ Spreadsheet làm việc với Sheets như một lưới bằng mảng hai chiều [[gas-sheets]].</p>
<pre><code> 1  // Apps Script gắn với file Google Sheets "Bán hàng"
 2  // Sheet BanHang: cột A Ngày, B Mã hàng, C Số lượng; dòng 1 là tiêu đề
 3  function tongHopTheoHang() {
 4    const ss = SpreadsheetApp.getActive();
 5    const data = ss.getSheetByName("BanHang").getDataRange().getValues();
 6    const tong = {};
 7  
 8    for (let i = 0; i &lt; data.length; i++) {
 9      const [ngay, maHang, soLuong] = data[i];
10      tong[maHang] = (tong[maHang] || 0) + soLuong;
11    }
12  
13    const mang = Object.entries(tong).sort();
14    const out = ss.getSheetByName("TongHop");
15    out.getRange(1, 1, mang.length, 2).setValues(mang);
16  }</code></pre>
<p><strong>Dữ liệu thử</strong> trên sheet BanHang (dòng 1 là tiêu đề; ô "3" ở dòng 3 được gõ dạng chữ):</p>
<pre><code>Ngày        | Mã hàng | Số lượng
01/12/2026  | CAM     | 10
01/12/2026  | OI      | "3"
02/12/2026  | CAM     | 5
02/12/2026  | BO      | 8
03/12/2026  | OI      | 2</code></pre>
<p>Sheet TongHop trước khi chạy đang có 6 dòng kết quả của tháng trước.</p>

<h3>Cách làm bài</h3>
<ol>
<li><strong>Trace phần A</strong>: kẻ bảng cho từng item: có bị bỏ qua không, thanhTien, giam, tong sau item đó. Viết ra mảng kết quả cuối cùng.</li>
<li><strong>Trace phần B</strong>: kẻ bảng object tong sau mỗi lượt lặp; viết ra mảng mang và những gì xuất hiện trên sheet TongHop.</li>
<li><strong>Tìm lỗi</strong>: ít nhất 4 lỗi ở phần A và 4 lỗi ở phần B.</li>
<li><strong>Sửa</strong>: viết lại hai đoạn code.</li>
<li><strong>Kiểm chứng</strong>: sao chép code ở mục Template, chạy thử (phần A dán vào node Code với dữ liệu giả; phần B chạy trên một bản sao file Sheets).</li>
</ol>
<p>Gợi ý: xem lại JS.2 (==, NaN, nối chuỗi), JS.3 (|| và ??, theo MDN thì ?? chỉ thay null/undefined còn || thay mọi giá trị falsy [[mdn-nullish]]), JS.5 (sort mặc định so sánh như chuỗi [[mdn-sort]]), JS.8 (tiêu đề, lệch dòng).</p>
<div class="practice"><p>Làm xong bài này, áp đúng quy trình vào code thật: tool hóa đơn Apps Script của bạn và một node Code trong workflow đang làm. Ghi lại từng lỗi tìm được theo mẫu 4 dòng (triệu chứng, nguyên nhân gốc, cách sửa, cách phòng tránh): đó là bằng chứng cho portfolio.</p></div>
`,
    example: `
<p><strong>Viết hết kết quả trace và danh sách lỗi trước, rồi mới mở đáp án.</strong></p>
<details><summary><strong>Đáp án phần A</strong></summary>
<div class="table-wrap"><table><thead><tr><th>Item</th><th>Xử lý</th><th>thanhTien</th><th>giam</th><th>tong sau</th></tr></thead><tbody>
<tr><td>BB01</td><td>giam_gia = 0 là falsy → || cho 10000</td><td>300000</td><td>10000</td><td>290000</td></tr>
<tr><td>BB02</td><td>"Huy" == "huy" là false → KHÔNG bị bỏ qua</td><td>100000</td><td>5000</td><td>385000</td></tr>
<tr><td>BB03</td><td>"4" * 60000 = 240000 (dấu * đổi kiểu); giam_gia undefined → 10000</td><td>240000</td><td>10000</td><td>615000</td></tr>
<tr><td>BB04</td><td>so_luong undefined → undefined * 15000 = NaN</td><td>NaN</td><td>2000</td><td>NaN</td></tr>
</tbody></table></div>
<p>Kết quả trả về (n8n hiển thị NaN thành null khi chuyển sang JSON): BB01 290000, BB03 230000, BB02 95000, BB04 NaN (vị trí sau khi sort có thể bất thường vì so sánh với NaN), dòng TONG: NaN.</p>
<p><strong>Lỗi:</strong></p>
<ol>
<li><code>don.giam_gia || 10000</code>: đơn giảm giá 0 bị áp giảm 10.000đ. Dùng <code>??</code> nếu ý là "không có thông tin thì mặc định", và hỏi lại nghiệp vụ có nên tự giảm không.</li>
<li><code>trang_thai == "huy"</code>: không chuẩn hóa hoa thường, đơn "Huy" bị tính. Dùng <code>String(don.trang_thai).trim().toLowerCase() === "huy"</code>.</li>
<li>Không kiểm tra số: so_luong thiếu cho ra NaN, làm hỏng cả dòng TONG mà không báo lỗi. Đổi sang số và kiểm tra <code>Number.isFinite</code>; đơn không hợp lệ thì đưa vào danh sách lỗi (API.8).</li>
<li>so_luong là chuỗi "4": lần này phép * cứu, nhưng chỉ cần sửa công thức có dấu + là thành nối chuỗi. Đổi kiểu ở cửa vào.</li>
<li>Thiết kế: đẩy dòng TONG vào cùng mảng với các đơn làm bước sau phải biết để loại nó ra (ví dụ khi ghi vào Sheets hoặc tạo hóa đơn, "TONG" sẽ thành một đơn). Tổng nên là một output riêng hoặc tính ở bước sau.</li>
</ol>
</details>
<details><summary><strong>Đáp án phần B</strong></summary>
<p>Trace: vòng lặp bắt đầu từ i = 0 nên xử lý cả tiêu đề.</p>
<pre><code>i=0: tong["Mã hàng"] = (0) + "Số lượng"  → "0Số lượng"
i=1: tong["CAM"] = 0 + 10                → 10
i=2: tong["OI"]  = 0 + "3"               → "03"   (nối chuỗi)
i=3: tong["CAM"] = 10 + 5                → 15
i=4: tong["BO"]  = 0 + 8                 → 8
i=5: tong["OI"]  = "03" + 2              → "032"
mang (sort mặc định theo chuỗi) = [["BO",8], ["CAM",15], ["Mã hàng","0Số lượng"], ["OI","032"]]</code></pre>
<p>Ghi vào TongHop dòng 1–4; <strong>dòng 5–6 của tháng trước vẫn còn</strong>.</p>
<p><strong>Lỗi:</strong></p>
<ol>
<li>Lặp từ 0, xử lý cả dòng tiêu đề. Sửa: bắt đầu từ i = 1.</li>
<li>Số lượng dạng chữ làm phép + thành nối chuỗi ("032"). Sửa: <code>Number(soLuong)</code> và kiểm tra hợp lệ; dòng không hợp lệ ghi ra danh sách lỗi.</li>
<li><code>.sort()</code> không có hàm so sánh: sắp theo chuỗi của cả cặp, tức theo mã hàng; nếu ý là xếp theo số lượng giảm dần thì phải <code>.sort((a, b) =&gt; b[1] - a[1])</code>.</li>
<li>Không xóa dữ liệu cũ trên TongHop: 2 dòng tháng trước nằm lẫn với kết quả mới. Sửa: <code>out.clearContents()</code> (hoặc xóa đúng vùng) trước khi ghi.</li>
<li>Không có dòng tiêu đề cho TongHop, và khi không có dữ liệu (mang rỗng) thì <code>getRange(1, 1, 0, 2)</code> báo lỗi. Thêm tiêu đề và kiểm tra mảng rỗng.</li>
<li>Mã hàng không chuẩn hóa: "cam" và "CAM " sẽ thành hai mã (như bài PY.9). Sửa: <code>String(maHang).trim().toUpperCase()</code>.</li>
</ol>
</details>
`,
    templates: [
      { title: "Phần A: node Code n8n", text: "// Node Code trong n8n, chế độ \"Run Once for All Items\"\n// Đầu vào: mỗi item là một đơn bán buôn lấy từ API phần mềm bán hàng\nconst items = $input.all();\nconst ketQua = [];\nlet tong = 0;\n\nfor (const item of items) {\n  const don = item.json;\n  if (don.trang_thai == \"huy\") continue;\n\n  const thanhTien = don.so_luong * don.don_gia;\n  const giam = don.giam_gia || 10000;   // mặc định giảm 10.000đ cho khách buôn\n  tong += thanhTien - giam;\n\n  ketQua.push({\n    ma: don.ma_don,\n    khach: don.khach?.ten ?? \"Khách lẻ\",\n    thanh_tien: thanhTien - giam,\n  });\n}\n\nketQua.sort((a, b) => b.thanh_tien - a.thanh_tien);\nketQua.push({ ma: \"TONG\", khach: \"\", thanh_tien: tong });\nreturn ketQua.map(x => ({ json: x }));\n" },
      { title: "Phần B: Apps Script", text: "// Apps Script gắn với file Google Sheets \"Bán hàng\"\n// Sheet BanHang: cột A Ngày, B Mã hàng, C Số lượng; dòng 1 là tiêu đề\nfunction tongHopTheoHang() {\n  const ss = SpreadsheetApp.getActive();\n  const data = ss.getSheetByName(\"BanHang\").getDataRange().getValues();\n  const tong = {};\n\n  for (let i = 0; i < data.length; i++) {\n    const [ngay, maHang, soLuong] = data[i];\n    tong[maHang] = (tong[maHang] || 0) + soLuong;\n  }\n\n  const mang = Object.entries(tong).sort();\n  const out = ss.getSheetByName(\"TongHop\");\n  out.getRange(1, 1, mang.length, 2).setValues(mang);\n}\n" }
    ],
    mistakes: [
      "Thấy code chạy không lỗi và dừng ở đó, không trace với dữ liệu có ca lạ.",
      "Chỉ thử với dữ liệu sạch (số là số, đủ trường, chữ thường).",
      "Sửa bằng cách bọc try/catch thay vì sửa nguyên nhân.",
      "Quên dữ liệu cũ trên sheet đích khi ghi đè một vùng nhỏ hơn."
    ],
    quiz: [
      { q: "Vì sao đơn BB01 bị trừ 10.000đ dù giam_gia là 0?", options: ["Vì giá sai", "Vì 0 là falsy nên || lấy giá trị mặc định", "Vì sort", "Vì thiếu await"], answer: 1, explain: "Dùng ?? để chỉ thay khi null/undefined." },
      { q: "Vì sao dòng TONG là NaN?", options: ["Vì có đơn bị hủy", "Vì một đơn thiếu so_luong, undefined × số = NaN, và NaN lan vào tổng", "Vì sort", "Vì n8n lỗi"], answer: 1, explain: "Thiếu kiểm tra số ở cửa vào." },
      { q: "Vì sao tong[\"OI\"] thành \"032\"?", options: ["Vì có 3 đơn", "Vì một ô số lượng là chuỗi, + nối chuỗi", "Vì sort", "Vì tiêu đề"], answer: 1, explain: "0 + \"3\" = \"03\", rồi \"03\" + 2 = \"032\"." },
      { q: "Vì sao dữ liệu tháng trước còn trên TongHop?", options: ["Vì setValues lỗi", "Vì chỉ ghi đè 4 dòng đầu, không xóa vùng cũ", "Vì sort", "Vì getValues"], answer: 1, explain: "Phải xóa vùng đích trước khi ghi." }
    ]
  });

  LMS.addModule({
    id: "p5",
    code: "JS",
    title: "Đọc hiểu code JavaScript",
    intro: "Môn thứ hai của mục Code, học sau môn PY. Không học lại từ đầu: mọi bài đối chiếu với Python và chỉ dạy phần khác (ngoặc nhọn và const/let, == và tự đổi kiểu, undefined, ?. và ??, arrow function và callback, map/filter/reduce/sort, Promise và async/await, module và DOM), rồi áp vào ba nơi bạn thật sự gặp JavaScript: node Code của n8n, Apps Script trên Google Sheets, và Firestore trong app đơn hàng. Bài cuối đọc và tìm lỗi trong code n8n và Apps Script chạy được nhưng cho kết quả sai. Học theo thứ tự JS.1 → JS.9.",
    checked: "13/12/2026",
    sources: SOURCES,
    lessons: L
  });
})();
