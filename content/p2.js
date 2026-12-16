/* Module 80/20 · PY — Code: đọc hiểu Python theo nguyên tắc 80/20
   Thuộc tab "80/20", nhóm "Code". Nguồn kiểm tra ngày 13/12/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn.
   Cách học: 9 bài, mỗi bài khoảng 30 phút, học theo thứ tự PY.1 → PY.9. Bài cuối là đọc trọn một script thật.
   Đáp án bài tập nằm trong khối "Xem đáp án": viết câu trả lời ra trước rồi mới mở. */
(function () {
  const L = [];
  const SOURCES = {
    "py-intro": { title: "An Informal Introduction to Python", publisher: "Python Docs (Tutorial)", url: "https://docs.python.org/3/tutorial/introduction.html" },
    "py-stdtypes": { title: "Built-in Types", publisher: "Python Docs (Library Reference)", url: "https://docs.python.org/3/library/stdtypes.html" },
    "py-float": { title: "Floating-Point Arithmetic: Issues and Limitations", publisher: "Python Docs (Tutorial)", url: "https://docs.python.org/3/tutorial/floatingpoint.html" },
    "pytutor": { title: "Python Tutor: visualize code execution", publisher: "Python Tutor (Philip Guo)", url: "https://pythontutor.com/" },
    "py-ds": { title: "Data Structures", publisher: "Python Docs (Tutorial)", url: "https://docs.python.org/3/tutorial/datastructures.html" },
    "py-faq": { title: "Programming FAQ: Why did changing list ‘y’ also change list ‘x’?", publisher: "Python Docs (FAQ)", url: "https://docs.python.org/3/faq/programming.html#why-did-changing-list-y-also-change-list-x" },
    "py-control": { title: "More Control Flow Tools", publisher: "Python Docs (Tutorial)", url: "https://docs.python.org/3/tutorial/controlflow.html" },
    "py-exec": { title: "Execution model: Naming and binding", publisher: "Python Docs (Language Reference)", url: "https://docs.python.org/3/reference/executionmodel.html" },
    "py-typing": { title: "typing — Support for type hints", publisher: "Python Docs (Library Reference)", url: "https://docs.python.org/3/library/typing.html" },
    "py-modules": { title: "Modules", publisher: "Python Docs (Tutorial)", url: "https://docs.python.org/3/tutorial/modules.html" },
    "py-builtins": { title: "Built-in Functions", publisher: "Python Docs (Library Reference)", url: "https://docs.python.org/3/library/functions.html" },
    "pandas-10min": { title: "10 minutes to pandas", publisher: "pandas documentation", url: "https://pandas.pydata.org/docs/user_guide/10min.html" },
    "py-errors": { title: "Errors and Exceptions", publisher: "Python Docs (Tutorial)", url: "https://docs.python.org/3/tutorial/errors.html" },
    "py-exceptions": { title: "Built-in Exceptions", publisher: "Python Docs (Library Reference)", url: "https://docs.python.org/3/library/exceptions.html" },
    "py-classes": { title: "Classes", publisher: "Python Docs (Tutorial)", url: "https://docs.python.org/3/tutorial/classes.html" },
    "py-io": { title: "Input and Output: Reading and Writing Files", publisher: "Python Docs (Tutorial)", url: "https://docs.python.org/3/tutorial/inputoutput.html" },
    "py-main": { title: "__main__ — Top-level code environment", publisher: "Python Docs (Library Reference)", url: "https://docs.python.org/3/library/__main__.html" },
    "py-dataclasses": { title: "dataclasses — Data Classes", publisher: "Python Docs (Library Reference)", url: "https://docs.python.org/3/library/dataclasses.html" },
    "py-pdb": { title: "pdb — The Python Debugger", publisher: "Python Docs (Library Reference)", url: "https://docs.python.org/3/library/pdb.html" },
    "pep8": { title: "PEP 8 – Style Guide for Python Code", publisher: "Python Enhancement Proposals", url: "https://peps.python.org/pep-0008/" },
    "py-venv": { title: "Virtual Environments and Packages", publisher: "Python Docs (Tutorial)", url: "https://docs.python.org/3/tutorial/venv.html" },
    "pyproject": { title: "Writing your pyproject.toml", publisher: "Python Packaging User Guide (PyPA)", url: "https://packaging.python.org/en/latest/guides/writing-pyproject-toml/" },
    "py-csv": { title: "csv — CSV File Reading and Writing", publisher: "Python Docs (Library Reference)", url: "https://docs.python.org/3/library/csv.html" },
    "py-collections": { title: "collections — Container datatypes", publisher: "Python Docs (Library Reference)", url: "https://docs.python.org/3/library/collections.html" },
    "py-decimal": { title: "decimal — Decimal fixed-point and floating-point arithmetic", publisher: "Python Docs (Library Reference)", url: "https://docs.python.org/3/library/decimal.html" }
  };

  /* ---------------------------------------------------------------- PY.1 */
  L.push({
    id: "p2-1",
    title: "Máy chạy code thế nào: biến, kiểu dữ liệu, phép tính",
    minutes: 30,
    level: "Essential",
    prereq: [],
    sources: ["py-intro", "py-stdtypes", "py-float", "pytutor"],
    keypoints: [
      "Đọc code là trace: chạy code trong đầu theo đúng đường máy đi, từ trên xuống, từng dòng, và ghi lại giá trị từng biến.",
      "Phép gán x = ... đọc là: tính vế phải trước, rồi dán nhãn x lên kết quả. Không đọc là 'x bằng'.",
      "Năm kiểu cơ bản: int, float, str, bool, None. \"5\" là chữ, 5 là số; muốn tính thì đổi bằng int() hoặc float().",
      "= là gán, == là hỏi có bằng không. Phép so sánh luôn cho ra True hoặc False.",
      "Biến không tự cập nhật như công thức Excel: giá trị được tính đúng một lần, lúc dòng đó chạy.",
      "float có sai số nhỏ (0.1 + 0.2 không đúng bằng 0.3); code tính tiền thường dùng số nguyên hoặc Decimal."
    ],
    problem: "Bạn mở một file .py do Claude Code viết. Đọc lướt thì từng chữ đều quen (if, for, print) nhưng không biết chạy xong thì kết quả là gì, và khi có lỗi thì không biết lỗi nằm ở đâu. Lý do: bạn đang đọc code như đọc văn, trong khi máy chạy code theo một thứ tự rất cứng. Muốn hiểu code, phải đọc theo đúng thứ tự đó.",
    concepts: [
      { term: "Statement", vi: "Câu lệnh", def: "Một đơn vị việc máy làm, thường là một dòng: gán, in, gọi hàm, rẽ nhánh." },
      { term: "Expression", vi: "Biểu thức", def: "Thứ tính ra được một giá trị: 2 + 3, gia * sl, x > 10." },
      { term: "Variable", vi: "Biến", def: "Một tên trỏ tới một giá trị. Trong Python, tên giống nhãn dán lên giá trị." },
      { term: "Assignment", vi: "Phép gán", def: "Câu lệnh dạng ten = bieu_thuc: tính biểu thức rồi gắn tên vào kết quả." },
      { term: "Type", vi: "Kiểu dữ liệu", def: "Loại của một giá trị (int, float, str, bool, None…), quyết định giá trị đó làm được phép tính gì." },
      { term: "Trace", vi: "Lần vết", def: "Tự chạy code trong đầu hoặc trên giấy, ghi lại giá trị các biến sau mỗi dòng." }
    ],
    body: `
<h3>Mô hình tư duy: code là một công thức nấu ăn</h3>
<p>Hình dung một người phụ bếp rất chăm chỉ nhưng không biết suy luận: làm đúng từng bước theo thứ tự, mỗi lần một bước, và chỉ nhớ những gì đã được ghi ra. Python chạy đúng như vậy:</p>
<ol>
<li><strong>Từ trên xuống dưới, mỗi lần một dòng.</strong> Sau này if, for và hàm sẽ làm máy nhảy qua lại, nhưng ở mỗi thời điểm máy vẫn chỉ làm một dòng.</li>
<li><strong>Máy chỉ biết những gì đã chạy trước đó.</strong> Dùng một tên ở dòng 5 mà dòng 8 mới tạo ra tên đó thì máy báo lỗi <code>NameError</code>.</li>
</ol>
<p>Vì vậy, kỹ năng số một của cả môn là <strong>trace</strong>: đi theo đúng đường máy đi. Công cụ Python Tutor cho bạn xem điều này tận mắt: nó chạy code trong trình duyệt và hiện từng bước, kèm giá trị các biến và cấu trúc dữ liệu ở mỗi bước [[pytutor]].</p>

<h3>Phép gán: vế phải chạy trước</h3>
<pre><code>gia = 25000
dem = 3
dem = dem + 1   # vế phải: lấy dem hiện tại (3) cộng 1 ra 4, rồi dán nhãn dem lên 4</code></pre>
<p>Dòng <code>gia = 25000</code> đọc là: <em>"tính giá trị bên phải, rồi dán nhãn gia lên giá trị đó"</em>. Thứ tự luôn là <strong>vế phải trước, vế trái sau</strong>. Nhờ vậy <code>dem = dem + 1</code> mới có nghĩa: trong toán học nó vô lý, trong Python nó nghĩa là "tăng dem thêm 1". Cách viết tắt hay gặp: <code>dem += 1</code>. Tài liệu chính thức giới thiệu dấu = là phép gán giá trị cho biến, và một biến phải được gán trước khi dùng, nếu không sẽ báo lỗi [[py-intro]].</p>

<h3>Năm kiểu dữ liệu cơ bản</h3>
<div class="table-wrap"><table><thead><tr><th>Kiểu</th><th>Ví dụ</th><th>Là gì</th></tr></thead><tbody>
<tr><td><code>int</code></td><td><code>3</code>, <code>-10</code>, <code>250000</code></td><td>Số nguyên</td></tr>
<tr><td><code>float</code></td><td><code>3.5</code>, <code>0.1</code></td><td>Số thập phân</td></tr>
<tr><td><code>str</code></td><td><code>"cam"</code>, <code>'xoài'</code>, <code>"123"</code></td><td>Chuỗi chữ, luôn nằm trong dấu nháy</td></tr>
<tr><td><code>bool</code></td><td><code>True</code>, <code>False</code></td><td>Đúng hoặc sai, viết hoa chữ đầu</td></tr>
<tr><td><code>None</code></td><td><code>None</code></td><td>"Không có gì": chưa có giá trị, hoặc hàm không trả về gì</td></tr>
</tbody></table></div>
<p><strong>Bẫy số 1:</strong> <code>"123"</code> và <code>123</code> khác nhau. Một cái là chữ in trên giấy, một cái là con số để tính. Dữ liệu đọc từ file CSV, ô nhập trên form, tin nhắn… gần như luôn là <code>str</code>, nên code thật hay có bước đổi kiểu.</p>
<pre><code>"5" + "5"     # → "55"   (nối hai chuỗi)
5 + 5         # → 10     (cộng hai số)
"5" + 5       # → lỗi TypeError: không cộng chữ với số
int("5") + 5  # → 10     (đổi chữ thành số trước)
type("5")     # → &lt;class 'str'&gt;   (hỏi một giá trị thuộc kiểu gì)</code></pre>
<p>Danh sách đầy đủ các kiểu có sẵn và phép tính của từng kiểu nằm ở trang Built-in Types [[py-stdtypes]]. Không cần học thuộc: khi gặp một phép tính lạ, tra theo kiểu của giá trị.</p>

<h3>Toán tử: cùng ký hiệu, có thể khác nghĩa</h3>
<pre><code>7 / 2     # → 3.5   chia thường, luôn ra float
7 // 2    # → 3     chia lấy phần nguyên
7 % 2     # → 1     chia lấy dư (hay dùng để kiểm tra chẵn, lẻ)
2 ** 3    # → 8     lũy thừa
"ha" * 3  # → "hahaha"   (với str, * nghĩa là lặp lại)</code></pre>
<p>So sánh và logic luôn cho ra <code>True</code> hoặc <code>False</code>:</p>
<pre><code>x = 10              # MỘT dấu = : gán
x == 10             # HAI dấu ==: hỏi "có bằng không?" → True
x != 5              # khác → True
x &gt; 3 and x &lt; 20    # cả hai đúng → True
x &lt; 3 or x == 10    # một trong hai đúng → True
not True            # → False</code></pre>
<p><strong>Bẫy số 2:</strong> <code>=</code> để gán, <code>==</code> để hỏi. Đây là chỗ đọc nhầm phổ biến nhất.</p>
<p><strong>Bẫy số 3:</strong> <code>0.1 + 0.2</code> cho ra <code>0.30000000000000004</code>. Máy lưu số thập phân dưới dạng nhị phân, và phần lớn số thập phân như 0.1 không biểu diễn chính xác được bằng nhị phân, nên có sai số rất nhỏ [[py-float]]. Đây là lý do code tính tiền thường dùng số nguyên (đơn vị đồng) hoặc kiểu <code>Decimal</code> (bài PY.9 sẽ gặp lại).</p>

<h3>Những thứ máy không chạy, và một thứ máy có đọc</h3>
<pre><code># Dòng bắt đầu bằng # là comment: ghi chú cho người, máy bỏ qua
ten = "Cam"  # comment cũng có thể đứng cuối dòng
"""Chuỗi ba dấu nháy ở đầu file hoặc đầu hàm thường là ghi chú dài (docstring)."""</code></pre>
<p>Còn <strong>thụt lề (indentation) thì máy có đọc</strong>: trong Python, thụt lề cho biết dòng nào thuộc khối nào. Bài PY.3 học kỹ; hiện chỉ cần nhớ thụt lề không phải để trang trí.</p>

<h3>f-string: cách ghép chữ gặp khắp nơi</h3>
<pre><code>ten = "Cam"
sl = 3
print(f"Bán {sl} kg {ten}")       # → Bán 3 kg Cam
print(f"Gấp đôi: {sl * 2}")       # → Gấp đôi: 6
print(f"{1250000:,} đ")           # → 1,250,000 đ  (:, thêm dấu phân cách nghìn)</code></pre>
<p>Chữ <code>f</code> trước dấu nháy nghĩa là: thứ gì nằm trong <code>{}</code> thì tính giá trị rồi chèn vào.</p>

<h3>print chỉ hiển thị, không lưu gì</h3>
<p><code>print(x)</code> chỉ hiện <code>x</code> lên màn hình. Nó không tạo, không lưu, không thay đổi giá trị nào. Người mới hay nhầm "in ra được" với "đã có kết quả để dùng tiếp". Bài PY.4 (hàm) sẽ cho thấy chỗ nhầm này gây lỗi thế nào.</p>

<h3>Kỹ thuật cốt lõi: bảng trace</h3>
<p>Khi đọc một đoạn code, kẻ bảng: mỗi biến một cột, mỗi dòng code một hàng.</p>
<pre><code>a = 5
b = a * 2
a = a + b
c = f"{a}-{b}"</code></pre>
<div class="table-wrap"><table><thead><tr><th>Dòng</th><th>a</th><th>b</th><th>c</th></tr></thead><tbody>
<tr><td>1</td><td>5</td><td></td><td></td></tr>
<tr><td>2</td><td>5</td><td>10</td><td></td></tr>
<tr><td>3</td><td>15</td><td>10</td><td></td></tr>
<tr><td>4</td><td>15</td><td>10</td><td>"15-10"</td></tr>
</tbody></table></div>
<p>Ở dòng 3, <code>b</code> vẫn là 10. Đổi <code>a</code> không làm <code>b</code> đổi theo, vì <code>b</code> đã được tính xong ở dòng 2. Không giống ô Excel có công thức, ở đây không có gì tự tính lại.</p>
<div class="practice"><p>Quy tắc bắt buộc khi làm bài: <strong>luôn đoán kết quả trước rồi mới chạy.</strong> Chạy trước rồi đọc kết quả thì não không phải làm gì, và bạn không luyện được kỹ năng trace. Chỗ đoán sai chính là chỗ cần học.</p></div>
<div class="practice"><p>Nơi thực hành: dán code vào pythontutor.com để xem từng bước; hoặc mở Terminal trên Mac, gõ <code>python3</code> để vào chế độ gõ lệnh, thử từng dòng, gõ <code>exit()</code> để thoát.</p></div>
`,
    example: `
<p><strong>Bài tập: kẻ bảng trace cho từng đoạn và đoán kết quả print trước khi chạy.</strong></p>
<h4>Bài 1</h4>
<pre><code>x = 4
y = x
x = x * 3
print(x, y)</code></pre>
<h4>Bài 2</h4>
<pre><code>gia = "12000"
sl = 3
tong = int(gia) * sl
ghi_chu = gia * 2
print(tong)
print(ghi_chu)</code></pre>
<h4>Bài 3</h4>
<pre><code>n = 17
chan = n % 2 == 0
print(chan, n // 5, n / 5)
ket_qua = n &gt; 10 and not chan
print(f"Kết quả: {ket_qua}")</code></pre>
<details><summary><strong>Xem đáp án</strong></summary>
<p><strong>Bài 1:</strong> in <code>12 4</code>. Dòng 2 gắn y vào giá trị 4; dòng 3 tính 4 × 3 = 12 rồi dán nhãn x sang 12. y vẫn trỏ vào 4.</p>
<p><strong>Bài 2:</strong> in <code>36000</code> rồi <code>1200012000</code>. <code>int(gia)</code> đổi chữ "12000" thành số 12000 nên nhân ra 36000. Còn <code>gia * 2</code> vẫn là chuỗi nhân 2, tức lặp chuỗi hai lần. Nếu bỏ <code>int(...)</code> ở dòng 3 thì <code>"12000" * 3</code> ra chuỗi "120001200012000", không báo lỗi gì: đây là loại lỗi nguy hiểm nhất vì code vẫn chạy nhưng kết quả sai.</p>
<p><strong>Bài 3:</strong> dòng 2: phép so sánh chạy sau phép %, nên là <code>(17 % 2) == 0</code> → <code>1 == 0</code> → <code>False</code>. Dòng 3 in <code>False 3 3.4</code>. Dòng 4: <code>True and not False</code> → <code>True</code>. Dòng 5 in <code>Kết quả: True</code>.</p>
</details>
`,
    mistakes: [
      "Đọc code như đọc văn, lướt cả đoạn để đoán ý, thay vì đi từng dòng theo thứ tự máy chạy.",
      "Đọc x = 5 là 'x bằng 5' rồi nhầm với ==, nhất là trong câu if.",
      "Quên rằng dữ liệu từ file, form, tin nhắn là str: \"12000\" * 3 không báo lỗi mà ra chuỗi dài, kết quả sai một cách im lặng.",
      "Nghĩ biến tự cập nhật như ô Excel có công thức.",
      "Dùng float cho tiền rồi bất ngờ vì tổng lệch vài phần tỷ.",
      "Chạy code trước rồi mới đọc kết quả, nên không luyện được kỹ năng trace."
    ],
    quiz: [
      { q: "Sau ba dòng a = 2; b = a; a = a + 5, giá trị của b là gì?", options: ["7", "2", "5", "Báo lỗi"], answer: 1, explain: "b được gắn vào giá trị 2 ở dòng 2. Dòng 3 chỉ dán nhãn a sang giá trị mới 7, b không đổi." },
      { q: "Kết quả của \"3\" + \"4\"?", options: ["7", "\"34\"", "Báo lỗi TypeError", "12"], answer: 1, explain: "Hai chuỗi cộng nhau là nối chuỗi." },
      { q: "Biểu thức 10 % 3 == 1 cho ra gì?", options: ["1", "3", "True", "False"], answer: 2, explain: "10 chia 3 dư 1, rồi so sánh 1 == 1 là True." },
      { q: "Vì sao code tính tiền nên tránh float?", options: ["Vì float chậm", "Vì float không chứa được số lớn", "Vì float lưu số thập phân dạng nhị phân nên có sai số nhỏ", "Vì float không in được dấu phẩy"], answer: 2, explain: "Phần lớn số thập phân như 0.1 không biểu diễn chính xác bằng nhị phân; tiền nên dùng số nguyên (đồng) hoặc Decimal." }
    ]
  });

  /* ---------------------------------------------------------------- PY.2 */
  L.push({
    id: "p2-2",
    title: "list và dict: dữ liệu có cấu trúc, và bẫy tên là nhãn dán",
    minutes: 30,
    level: "Essential",
    prereq: ["p2-1"],
    sources: ["py-ds", "py-faq", "py-stdtypes"],
    keypoints: [
      "list là dãy có thứ tự, đánh số từ 0; ds[-1] là phần tử cuối; ds[a:b] lấy từ a đến trước b.",
      "dict là bảng tra khóa → giá trị; d[\"k\"] báo KeyError nếu thiếu khóa, d.get(\"k\", mac_dinh) thì không.",
      "Dữ liệu thật thường lồng nhau: list các dict (một bảng nhiều dòng) hoặc dict chứa list. Đọc từ ngoài vào trong, mỗi lần một cặp ngoặc.",
      "b = a không tạo bản sao: a và b là hai nhãn trên cùng một list. Sửa qua b thì nhìn qua a cũng thấy thay đổi.",
      "list và dict sửa tại chỗ được (mutable); int, str, tuple thì không (immutable). Bẫy nhãn dán chỉ xảy ra với loại mutable."
    ],
    problem: "Dữ liệu bán hàng không bao giờ là một con số rời: một đơn hàng có mã, khách, nhiều dòng hàng; một tài liệu Firestore trong app đơn hàng là một nhóm trường có tên. Code xử lý chúng bằng list và dict, lồng nhau nhiều tầng. Nếu không đọc được don[\"hang\"][1][\"sl\"] thì gần như không đọc được code nghiệp vụ nào. Thêm một cái bẫy: có những đoạn code sửa một biến mà dữ liệu ở chỗ khác cũng đổi theo.",
    concepts: [
      { term: "list", vi: "Danh sách", def: "Dãy giá trị có thứ tự, viết trong ngoặc vuông [ ], sửa được." },
      { term: "Index", vi: "Chỉ số", def: "Vị trí của phần tử trong list, bắt đầu từ 0. Chỉ số âm đếm từ cuối." },
      { term: "Slicing", vi: "Cắt lát", def: "Lấy một đoạn của list hoặc str: ds[a:b] gồm vị trí a đến b - 1." },
      { term: "dict", vi: "Từ điển", def: "Tập các cặp khóa → giá trị, viết trong ngoặc nhọn { }. Tra bằng khóa, không bằng vị trí." },
      { term: "tuple", vi: "Bộ giá trị", def: "Giống list nhưng không sửa được, viết bằng ngoặc tròn ( ); hay dùng khi hàm trả về nhiều giá trị." },
      { term: "Mutable / immutable", vi: "Sửa được / không sửa được", def: "list, dict sửa tại chỗ được; int, str, tuple thì mọi thay đổi đều tạo giá trị mới." }
    ],
    body: `
<h3>list: dãy có thứ tự</h3>
<pre><code>hang = ["Cam", "Xoài", "Ổi", "Bơ"]
hang[0]        # → "Cam"     vị trí đầu tiên là 0, không phải 1
hang[3]        # → "Bơ"
hang[-1]       # → "Bơ"      -1 là phần tử cuối, -2 là áp cuối
hang[1:3]      # → ["Xoài", "Ổi"]   lấy vị trí 1 và 2, KHÔNG lấy 3
len(hang)      # → 4
"Ổi" in hang   # → True
hang[4]        # → lỗi IndexError: vượt quá cuối list
hang.append("Mít")   # thêm vào cuối; hang giờ có 5 phần tử</code></pre>
<p>Hình dung một dãy tủ gửi đồ ở siêu thị, đánh số từ 0. Lấy theo số tủ, và hỏi số tủ không tồn tại thì báo lỗi. Quy ước "lấy từ a đến trước b" của slicing áp dụng cho cả str: <code>"Điện Biên"[0:4]</code> là <code>"Điện"</code>. Tài liệu chính thức liệt kê các thao tác của list như <code>append</code>, <code>insert</code>, <code>remove</code>, <code>pop</code>, <code>sort</code> [[py-ds]].</p>

<h3>dict: tra theo tên, không theo vị trí</h3>
<pre><code>sp = {"ma": "CAM01", "ten": "Cam sành", "gia": 30000}
sp["ten"]                  # → "Cam sành"
sp["ton_kho"]              # → lỗi KeyError: 'ton_kho'
sp.get("ton_kho")          # → None, không lỗi
sp.get("ton_kho", 0)       # → 0, giá trị mặc định do mình chọn
sp["gia"] = 32000          # sửa giá trị của khóa đã có
sp["dvt"] = "kg"           # khóa chưa có thì thêm mới
"ma" in sp                 # → True   (in với dict là hỏi KHÓA)
sp.keys()                  # các khóa
sp.values()                # các giá trị
sp.items()                 # các cặp (khóa, giá trị); dùng nhiều trong vòng lặp</code></pre>
<p>dict giống danh bạ điện thoại: tra theo tên người, không theo số thứ tự. Mỗi khóa chỉ có một giá trị; gán lại cùng khóa thì giá trị cũ bị thay. Tài liệu Python gọi dict là tập các cặp key: value với khóa duy nhất, và tra một khóa không có sẽ báo lỗi [[py-ds]].</p>
<p>Khi đọc code, phân biệt <code>d["k"]</code> và <code>d.get("k")</code> là một câu hỏi thiết kế: <code>d["k"]</code> nghĩa là "khóa này bắt buộc phải có, thiếu là sai"; <code>d.get("k", 0)</code> nghĩa là "thiếu thì coi như 0". Chọn sai có thể giấu lỗi dữ liệu: một đơn thiếu trường tiền mà code coi là 0 đồng thì báo cáo vẫn chạy, chỉ là sai.</p>

<h3>Dữ liệu lồng nhau: đọc từ ngoài vào trong</h3>
<pre><code>don = {
    "ma": "HD001",
    "khach": "Khách lẻ",
    "hang": [
        {"ten": "Cam", "sl": 2, "gia": 30000},
        {"ten": "Ổi", "sl": 1, "gia": 15000},
    ],
}
don["hang"][1]["gia"]   # → 15000</code></pre>
<p>Đọc <code>don["hang"][1]["gia"]</code> từng bước, mỗi bước cho ra một giá trị mới rồi bước sau dùng tiếp:</p>
<ol>
<li><code>don["hang"]</code> → list hai dòng hàng.</li>
<li><code>[1]</code> → dòng thứ hai: <code>{"ten": "Ổi", ...}</code>.</li>
<li><code>["gia"]</code> → <code>15000</code>.</li>
</ol>
<p>Hai hình dạng gặp nhiều nhất: <strong>list các dict</strong> (mỗi dict là một dòng của bảng, giống một sheet Excel có tiêu đề cột) và <strong>dict chứa list</strong> (một đối tượng có nhiều dòng con, như đơn hàng). Dữ liệu JSON từ API và tài liệu Firestore khi đọc vào Python cũng thành đúng các dạng này.</p>

<h3>tuple: list không sửa được</h3>
<pre><code>diem = (21.38, 103.02)   # tọa độ: hai giá trị đi cùng nhau
lat, lng = diem          # unpacking: tách tuple thành hai biến
diem[0] = 5              # → lỗi TypeError: tuple không sửa được</code></pre>
<p>Bạn sẽ gặp tuple chủ yếu khi hàm trả về nhiều giá trị (<code>return tong, dong_loi</code>) và khi lặp qua <code>d.items()</code>.</p>

<h3>Bẫy lớn nhất: tên là nhãn dán, không phải cái hộp</h3>
<pre><code>a = ["Cam", "Ổi"]
b = a
b.append("Bơ")
print(a)    # → ['Cam', 'Ổi', 'Bơ']   a cũng đổi!</code></pre>
<p>Dòng <code>b = a</code> <strong>không</strong> chép list. Nó dán thêm nhãn <code>b</code> lên <strong>cùng một</strong> list mà <code>a</code> đang dán. Hình dung một chiếc xe có hai người cầm chìa khóa: một người lái đi đổ xăng, người kia ra xem cũng thấy bình đầy. Tài liệu FAQ của Python giải thích đúng tình huống này: phép gán không tạo bản sao, hai tên cùng trỏ tới một đối tượng [[py-faq]].</p>
<p>So sánh với bài PY.1: <code>x = 4; y = x; x = x * 3</code> thì y vẫn là 4. Khác nhau ở đâu? <code>x * 3</code> <strong>tạo giá trị mới</strong> rồi dán nhãn x sang đó. Còn <code>b.append(...)</code> <strong>sửa tại chỗ</strong> chính đối tượng mà cả hai nhãn đang trỏ. Quy tắc đọc:</p>
<ul>
<li>Dòng dạng <code>ten = ...</code> → dán lại nhãn, không ảnh hưởng tên khác.</li>
<li>Dòng dạng <code>ten.append(...)</code>, <code>ten[k] = ...</code>, <code>ten.pop()</code>, <code>ten.sort()</code> → sửa tại chỗ; <strong>mọi nhãn khác trên cùng đối tượng đều thấy</strong>.</li>
</ul>
<p>Chỉ list, dict (và set, object tự tạo) mới sửa tại chỗ được; int, float, str, tuple thì không [[py-stdtypes]]. Muốn có bản sao độc lập: <code>b = a.copy()</code> hoặc <code>b = list(a)</code>. Với dữ liệu lồng nhau, <code>.copy()</code> chỉ chép lớp ngoài cùng (shallow copy); các dict bên trong vẫn dùng chung. Muốn chép toàn bộ thì dùng <code>copy.deepcopy(a)</code>.</p>
<div class="practice"><p>Khi đọc một hàm nhận vào list hoặc dict, luôn hỏi: <em>hàm này có sửa tại chỗ dữ liệu được truyền vào không?</em> Nếu có, nơi gọi hàm sẽ thấy dữ liệu của mình bị đổi. Đây là nguồn gốc của nhiều lỗi "chạy lần hai thì số sai", và bạn sẽ gặp lại nó trong bài cuối PY.9.</p></div>
`,
    example: `
<p><strong>Bài tập: đoán từng dòng in ra.</strong></p>
<pre><code>don = {"ma": "HD01", "hang": [{"ten": "Cam", "sl": 2, "gia": 30000},
                              {"ten": "Xoài", "sl": 1, "gia": 45000}]}
print(don["hang"][1]["ten"])                    # (1)
print(len(don["hang"]))                         # (2)
ds = don["hang"]
ds.append({"ten": "Ổi", "sl": 3, "gia": 15000})
print(len(don["hang"]))                         # (3)
print(don.get("khach", "Khách lẻ"))             # (4)
cuoi = don["hang"][-1]
print(cuoi["sl"] * cuoi["gia"])                 # (5)
ma = don["ma"]
ma = ma + "-HUY"
print(don["ma"])                                # (6)</code></pre>
<details><summary><strong>Xem đáp án</strong></summary>
<ol>
<li><code>Xoài</code>: vào list hàng, lấy vị trí 1 (dòng thứ hai), lấy tên.</li>
<li><code>2</code>.</li>
<li><code>3</code>: <code>ds</code> là nhãn thứ hai trên cùng list <code>don["hang"]</code>, nên append qua ds thì đơn hàng cũng có thêm dòng Ổi.</li>
<li><code>Khách lẻ</code>: đơn không có khóa "khach", get trả về mặc định.</li>
<li><code>45000</code>: dòng cuối giờ là Ổi, 3 × 15000.</li>
<li><code>HD01</code>: str không sửa tại chỗ được. <code>ma + "-HUY"</code> tạo chuỗi mới rồi dán nhãn ma sang đó; dữ liệu trong don không đổi. Đặt cạnh câu (3) để thấy khác biệt giữa "dán lại nhãn" và "sửa tại chỗ".</li>
</ol>
</details>
`,
    mistakes: [
      "Đếm vị trí từ 1: hang[1] là phần tử thứ HAI.",
      "Nghĩ ds[1:3] lấy cả vị trí 3.",
      "Dùng d[\"k\"] với dữ liệu có thể thiếu khóa → chương trình dừng vì KeyError; hoặc ngược lại dùng d.get(\"k\", 0) làm lỗi dữ liệu bị che đi.",
      "Tưởng b = a đã tạo bản sao, rồi sửa b làm hỏng dữ liệu gốc.",
      "Dùng .copy() với dữ liệu lồng nhau và tưởng đã chép hết các tầng bên trong.",
      "Viết \"x\" in d rồi tưởng là đang tìm trong giá trị; với dict, in chỉ tìm trong khóa."
    ],
    quiz: [
      { q: "ds = [10, 20, 30, 40]. ds[-2] là gì?", options: ["20", "30", "40", "Báo lỗi"], answer: 1, explain: "-1 là phần tử cuối (40), -2 là áp cuối (30)." },
      { q: "a = {\"sl\": 1}; b = a; b[\"sl\"] = 5. a[\"sl\"] bây giờ là?", options: ["1", "5", "None", "Báo lỗi"], answer: 1, explain: "a và b là hai nhãn trên cùng một dict; sửa tại chỗ qua b thì nhìn qua a cũng thấy." },
      { q: "sp = {\"ten\": \"Cam\"}. sp.get(\"gia\", 0) trả về gì?", options: ["Báo lỗi KeyError", "None", "0", "\"gia\""], answer: 2, explain: "Khóa không có nên get trả về giá trị mặc định 0." },
      { q: "Muốn ds2 là bản sao độc lập của một list các dict, cách nào chép được cả các dict bên trong?", options: ["ds2 = ds", "ds2 = ds.copy()", "ds2 = list(ds)", "ds2 = copy.deepcopy(ds)"], answer: 3, explain: ".copy() và list() chỉ chép lớp ngoài; các dict bên trong vẫn dùng chung. deepcopy chép mọi tầng." }
    ]
  });

  /* ---------------------------------------------------------------- PY.3 */
  L.push({
    id: "p2-3",
    title: "Rẽ nhánh và vòng lặp: logic nghiệp vụ nằm ở đây",
    minutes: 30,
    level: "Essential",
    prereq: ["p2-2"],
    sources: ["py-control", "py-stdtypes", "py-ds"],
    keypoints: [
      "Thụt lề quyết định dòng nào thuộc khối if, for, def. Đọc một khối là đọc mọi dòng thụt vào sâu hơn dòng mở khối.",
      "if/elif/else: máy kiểm tra từ trên xuống, nhánh đúng ĐẦU TIÊN chạy, các nhánh sau bị bỏ qua. Thứ tự điều kiện là một phần của logic.",
      "Truthiness: 0, \"\", [], {}, None được coi là False trong if; mọi giá trị khác là True.",
      "Mẫu tích lũy: khởi tạo trước vòng lặp (tong = 0), cập nhật trong vòng lặp (tong += ...), dùng kết quả sau vòng lặp.",
      "Đọc vòng lặp: trace 2 lượt đầu và lượt cuối, chú ý continue (bỏ qua phần còn lại của lượt này) và break (thoát hẳn).",
      "range(n) cho 0 đến n - 1; enumerate cho cặp (số thứ tự, phần tử); d.items() cho cặp (khóa, giá trị)."
    ],
    problem: "Quy tắc nghiệp vụ như 'đơn trên 500 nghìn thì miễn phí giao', 'hàng bán dưới 5 đơn vị là bán chậm', 'bỏ qua dòng trả hàng' đều nằm trong if và for. Lỗi nghiệp vụ cũng nằm ở đây: điều kiện sai thứ tự, một trường hợp bị bỏ quên, một dòng bị lặp thiếu. Đọc được if/for là đọc được phần đáng kiểm tra nhất của code.",
    concepts: [
      { term: "Indentation", vi: "Thụt lề", def: "Khoảng trắng đầu dòng. Trong Python nó xác định khối lệnh, thường là 4 dấu cách." },
      { term: "Condition", vi: "Điều kiện", def: "Biểu thức cho ra True/False, đứng sau if, elif, while." },
      { term: "Truthiness", vi: "Giá trị đúng/sai ngầm định", def: "Cách Python coi một giá trị bất kỳ là đúng hay sai khi đặt vào if." },
      { term: "Loop / iteration", vi: "Vòng lặp / lượt lặp", def: "Chạy một khối nhiều lần; mỗi lần chạy là một lượt." },
      { term: "Accumulator", vi: "Biến tích lũy", def: "Biến được khởi tạo trước vòng lặp và cập nhật dần trong mỗi lượt: tổng, bộ đếm, list kết quả." },
      { term: "break / continue", vi: "Thoát / bỏ qua lượt", def: "break thoát hẳn vòng lặp; continue bỏ phần còn lại của lượt hiện tại, sang lượt sau." }
    ],
    body: `
<h3>Thụt lề là ranh giới của khối</h3>
<pre><code>if tong &gt; 500000:
    phi_giao = 0
    ghi_chu = "Miễn phí giao"
print("Xong")      # không thụt lề → KHÔNG thuộc if, luôn chạy</code></pre>
<p>Dòng kết thúc bằng dấu <code>:</code> mở một khối. Mọi dòng ngay sau đó thụt vào sâu hơn là thân khối. Dòng đầu tiên thụt lề trở lại như cũ là hết khối. Khi đọc code dài, dùng mắt dò theo cột thụt lề để biết một dòng nằm trong bao nhiêu tầng if/for.</p>

<h3>if / elif / else: nhánh đúng đầu tiên thắng</h3>
<pre><code>if sl &gt;= 20:
    nhan = "bán chạy"
elif sl &gt;= 10:
    nhan = "bán khá"
elif sl &gt; 0:
    nhan = "bán chậm"
else:
    nhan = "không bán được"</code></pre>
<p>Máy kiểm tra từ trên xuống. Gặp điều kiện đúng đầu tiên thì chạy nhánh đó rồi <strong>bỏ qua toàn bộ phần còn lại</strong>. Với sl = 25, cả điều kiện 1 và 2 đều đúng, nhưng chỉ nhánh 1 chạy. Đây là lý do thứ tự quan trọng: đảo nhánh 1 và 2 thì không có hàng nào được gọi là "bán chạy" nữa. Tài liệu Python mô tả elif là cách viết gọn cho chuỗi điều kiện, thay cho câu switch/case ở ngôn ngữ khác [[py-control]].</p>
<p><strong>Mẹo kiểm tra khi đọc:</strong> lấy vài giá trị ở biên (0, 9, 10, 19, 20, số âm) và hỏi mỗi giá trị rơi vào nhánh nào. Giá trị âm (hàng trả lại) ở đây rơi vào else với nhãn "không bán được": đúng hay sai là câu hỏi nghiệp vụ, code không tự biết.</p>

<h3>Truthiness: if không cần so sánh</h3>
<pre><code>if ds_loi:            # nghĩa là: nếu list ds_loi KHÔNG rỗng
    print("Có lỗi")
if not ten_khach:     # nghĩa là: nếu ten_khach rỗng "" hoặc None
    ten_khach = "Khách lẻ"</code></pre>
<p>Python coi các giá trị sau là sai: <code>False</code>, <code>None</code>, số 0, chuỗi rỗng, list/dict/tuple rỗng; mọi giá trị khác là đúng [[py-stdtypes]]. Bẫy hay gặp: <code>if so_luong:</code> sẽ coi số lượng 0 giống như "không có dữ liệu". Nếu 0 là một giá trị hợp lệ, code đúng phải là <code>if so_luong is not None:</code>.</p>

<h3>Vòng lặp for: làm một việc cho từng phần tử</h3>
<pre><code>gia_ban = [30000, 45000, 15000]
tong = 0                 # 1. khởi tạo TRƯỚC vòng lặp
for g in gia_ban:        # 2. mỗi lượt, g là một phần tử
    tong += g            #    cập nhật trong vòng lặp
print(tong)              # 3. dùng kết quả SAU vòng lặp → 90000</code></pre>
<p>Đây là <strong>mẫu tích lũy</strong>, chiếm phần lớn vòng lặp trong code báo cáo. Khi gặp một vòng for, tìm ba chỗ: biến nào được khởi tạo ngay trước nó, biến đó được cập nhật thế nào bên trong, và nó được dùng gì sau vòng lặp. Lỗi kinh điển là đặt dòng khởi tạo <code>tong = 0</code> vào <em>bên trong</em> vòng lặp: mỗi lượt tổng bị đặt lại về 0.</p>
<p>Các cách lặp hay gặp [[py-control]] [[py-ds]]:</p>
<pre><code>for i in range(3):                      # i = 0, 1, 2   (KHÔNG có 3)
for i in range(1, 4):                   # i = 1, 2, 3
for stt, ten in enumerate(hang, start=1):   # (1, "Cam"), (2, "Xoài")...
for ma, sl in ton_kho.items():          # từng cặp khóa, giá trị của dict
for ten, sl in [("Cam", 3), ("Ổi", 1)]: # unpacking mỗi tuple thành 2 biến</code></pre>
<p>Mẫu đếm bằng dict, gặp rất nhiều:</p>
<pre><code>dem = {}
for ten in ["Cam", "Ổi", "Cam"]:
    dem[ten] = dem.get(ten, 0) + 1
# dem → {"Cam": 2, "Ổi": 1}</code></pre>

<h3>break, continue, while</h3>
<pre><code>for dong in cac_dong:
    if dong["loai"] == "huy":
        continue          # bỏ qua dòng hủy, sang dòng tiếp theo
    if dong["ma"] == ma_can_tim:
        tim_thay = dong
        break             # đã thấy, thoát hẳn vòng lặp</code></pre>
<p><code>while dieu_kien:</code> lặp chừng nào điều kiện còn đúng. Gặp while thì luôn hỏi: <em>dòng nào làm điều kiện trở thành sai?</em> Nếu không có dòng nào như vậy, vòng lặp chạy mãi.</p>
<div class="practice"><p>Cách trace vòng lặp mà không mất cả buổi: ghi bảng cho lượt 1, lượt 2, rồi nhảy tới lượt cuối. Lỗi vòng lặp thường nằm ở lượt đầu (khởi tạo sai), lượt cuối (thiếu hoặc thừa một phần tử) hoặc ở các phần tử "lạ" (rỗng, 0, âm, trùng). Chọn dữ liệu thử có đủ các loại đó.</p></div>
`,
    example: `
<p><strong>Bài tập 1: đoán kết quả in ra.</strong></p>
<pre><code>ban = [("Cam", 12), ("Xoài", 0), ("Ổi", 7), ("Bơ", 25)]
tong = 0
cham = []
for ten, sl in ban:
    if sl == 0:
        continue
    tong += sl
    if sl &gt;= 20:
        nhan = "chạy"
    elif sl &gt;= 10:
        nhan = "khá"
    else:
        nhan = "chậm"
        cham.append(ten)
    print(ten, nhan)
print(tong, cham)</code></pre>
<p><strong>Bài tập 2: tìm lỗi logic.</strong> Đoạn này xếp loại khách theo doanh số năm (triệu đồng). Khách doanh số 150 được xếp loại gì? Sửa thế nào?</p>
<pre><code>if doanh_so &gt;= 50:
    hang_khach = "Bạc"
elif doanh_so &gt;= 100:
    hang_khach = "Vàng"
else:
    hang_khach = "Thường"</code></pre>
<details><summary><strong>Xem đáp án</strong></summary>
<p><strong>Bài 1:</strong> in ra</p>
<pre><code>Cam khá
Ổi chậm
Bơ chạy
44 ['Ổi']</code></pre>
<p>Xoài có sl = 0 nên continue bỏ qua cả phần cộng tổng lẫn phần xếp loại. Câu hỏi nghiệp vụ: hàng không bán được cái nào lẽ ra phải là hàng <em>chậm nhất</em>, vậy mà code bỏ Xoài ra khỏi danh sách bán chậm. Code chạy không lỗi, nhưng báo cáo thiếu đúng món đáng quan tâm nhất. Đây là kiểu lỗi chỉ người hiểu nghiệp vụ mới thấy.</p>
<p><strong>Bài 2:</strong> 150 ≥ 50 đúng ngay ở nhánh đầu, nên xếp "Bạc"; nhánh "Vàng" không bao giờ chạy được. Sửa: đặt điều kiện khắt khe hơn lên trước (<code>&gt;= 100</code> trước, rồi <code>&gt;= 50</code>).</p>
</details>
`,
    mistakes: [
      "Đặt sai thứ tự if/elif: điều kiện rộng đứng trước làm nhánh hẹp không bao giờ chạy.",
      "Không để ý thụt lề, đọc nhầm một dòng là thuộc khối if trong khi nó luôn chạy (hoặc ngược lại).",
      "Khởi tạo biến tích lũy bên trong vòng lặp, làm nó bị đặt lại mỗi lượt.",
      "Dùng if gia_tri: với số, quên rằng 0 bị coi là sai.",
      "Nghĩ range(5) chạy tới 5; thực ra là 0 đến 4.",
      "continue/break đặt sai chỗ làm bỏ sót dữ liệu mà không báo gì.",
      "Viết while mà không có dòng nào làm điều kiện thành sai."
    ],
    quiz: [
      { q: "x = 15. if x > 10: A, elif x > 5: B, else: C. Nhánh nào chạy?", options: ["A", "B", "Cả A và B", "C"], answer: 0, explain: "Nhánh đúng đầu tiên thắng; elif phía sau bị bỏ qua dù cũng đúng." },
      { q: "Giá trị nào được coi là True trong if?", options: ["0", "\"\"", "[0]", "None"], answer: 2, explain: "[0] là list có một phần tử nên không rỗng → True. Phần tử bên trong là 0 không quan trọng." },
      { q: "for i in range(2, 5) cho i lần lượt là?", options: ["2, 3, 4, 5", "2, 3, 4", "3, 4, 5", "0 đến 4"], answer: 1, explain: "range(a, b) bắt đầu từ a, dừng trước b." },
      { q: "Trong vòng for, continue làm gì?", options: ["Thoát hẳn vòng lặp", "Bỏ phần còn lại của lượt này, sang lượt sau", "Lặp lại lượt hiện tại", "Dừng chương trình"], answer: 1, explain: "break mới thoát hẳn; continue chỉ bỏ qua phần còn lại của lượt hiện tại." }
    ]
  });

  /* ---------------------------------------------------------------- PY.4 */
  L.push({
    id: "p2-4",
    title: "Hàm: đầu vào, đầu ra, và vì sao print không phải return",
    minutes: 30,
    level: "Essential",
    prereq: ["p2-3"],
    sources: ["py-control", "py-exec", "py-typing"],
    keypoints: [
      "def chỉ ĐỊNH NGHĨA hàm, chưa chạy gì. Thân hàm chỉ chạy khi có dòng gọi hàm: ten_ham(...).",
      "Gọi hàm = nhảy vào thân hàm với tham số đã gán giá trị, chạy tới return, rồi quay lại đúng chỗ gọi mang theo giá trị trả về.",
      "return trả kết quả cho nơi gọi và kết thúc hàm ngay. Hàm không có return trả về None. print chỉ hiển thị, không trả gì.",
      "Biến tạo bên trong hàm là biến cục bộ: biến mất khi hàm chạy xong, bên ngoài không thấy.",
      "Đọc hàm theo thứ tự: tên → tham số → docstring → các dòng return. Chỉ đọc thân hàm khi cần.",
      "Type hint (sl: int, -> float) là ghi chú cho người đọc và công cụ; Python không tự kiểm tra lúc chạy."
    ],
    problem: "Code thật không phải một khối dài từ trên xuống, mà chia thành nhiều hàm gọi lẫn nhau: main gọi doc_du_lieu, rồi tong_hop, rồi in_bao_cao. Nếu không theo được đường nhảy vào, nhảy ra của các hàm, bạn sẽ lạc ngay. Thêm một chỗ hay nhầm: hàm in ra màn hình đúng số, nhưng nơi gọi lại nhận được None.",
    concepts: [
      { term: "Function", vi: "Hàm", def: "Một khối code có tên, nhận đầu vào, làm một việc, có thể trả về kết quả." },
      { term: "Parameter", vi: "Tham số", def: "Tên đặt trong ngoặc khi định nghĩa hàm: def tinh(sl, gia)." },
      { term: "Argument", vi: "Đối số", def: "Giá trị thật truyền vào khi gọi hàm: tinh(3, 30000)." },
      { term: "Return value", vi: "Giá trị trả về", def: "Kết quả hàm gửi lại cho nơi gọi bằng return; mặc định là None." },
      { term: "Scope", vi: "Phạm vi biến", def: "Vùng code nhìn thấy một tên. Biến gán trong hàm là cục bộ của hàm đó." },
      { term: "Type hint", vi: "Gợi ý kiểu", def: "Chú thích kiểu cho tham số và kết quả, ví dụ -> int. Không được kiểm tra lúc chạy." }
    ],
    body: `
<h3>Định nghĩa và gọi là hai việc khác nhau</h3>
<pre><code>def thanh_tien(sl, gia, giam=0):        # 1. ĐỊNH NGHĨA: chưa chạy gì cả
    """Tính tiền một dòng hàng sau khi trừ giảm giá."""
    tien = sl * gia - giam
    return tien

kq = thanh_tien(3, 30000, giam=5000)   # 2. GỌI: bây giờ thân hàm mới chạy
print(kq)                              # → 85000</code></pre>
<p>Hàm giống một máy xay sinh tố: <code>def</code> là lắp máy (chưa xay gì), gọi hàm là bỏ trái cây vào và bấm nút, <code>return</code> là phần sinh tố rót ra cốc. Khi trace, gặp <code>def</code> thì ghi nhớ "có một hàm tên này" rồi <strong>nhảy qua thân hàm</strong>. Chỉ khi gặp dòng gọi hàm mới nhảy vào.</p>

<h3>Gọi hàm: nhảy vào, chạy, quay lại</h3>
<p>Khi máy gặp <code>thanh_tien(3, 30000, giam=5000)</code>:</p>
<ol>
<li>Gán đối số cho tham số: <code>sl = 3</code>, <code>gia = 30000</code>, <code>giam = 5000</code>.</li>
<li>Chạy thân hàm từ trên xuống.</li>
<li>Gặp <code>return tien</code>: hàm kết thúc ngay, giá trị 85000 được mang về <strong>đúng chỗ gọi</strong>, thay thế cả cụm <code>thanh_tien(...)</code>. Dòng gọi lúc này thành <code>kq = 85000</code>.</li>
</ol>
<p>Các cách truyền đối số [[py-control]]:</p>
<pre><code>thanh_tien(3, 30000)                 # theo vị trí; giam dùng mặc định 0
thanh_tien(3, 30000, 5000)           # theo vị trí đủ 3
thanh_tien(gia=30000, sl=3)          # theo tên: thứ tự không quan trọng
thanh_tien(3, gia=30000, giam=5000)  # trộn: vị trí trước, tên sau</code></pre>

<h3>return và print</h3>
<pre><code>def tinh_vat(tien):
    print(tien * 0.08)      # chỉ HIỂN THỊ

vat = tinh_vat(100000)      # màn hình hiện 8000.0
print(vat)                  # → None   !!!</code></pre>
<p>Hàm trên không có return, nên giá trị trả về là <code>None</code>; tài liệu Python nói rõ hàm không có return (hoặc return trống) trả về None [[py-control]]. Con số 8000.0 chỉ hiện trên màn hình, nơi gọi không nhận được gì để tính tiếp. Khi đọc code, hỏi: <em>dòng gọi hàm này có dùng kết quả không? Hàm đó có thật sự return không?</em></p>
<p>Hai điều nữa về return: nó <strong>kết thúc hàm ngay</strong>, các dòng sau không chạy; và một hàm có thể có nhiều return trong các nhánh if khác nhau, nên phải đọc hết các nhánh để biết hàm có thể trả về những gì. Hàm cũng có thể trả về nhiều giá trị cùng lúc dưới dạng tuple: <code>return tong, dong_loi</code>, và nơi gọi tách ra bằng <code>a, b = ham(...)</code>.</p>

<h3>Phạm vi biến: chuyện trong bếp ở lại trong bếp</h3>
<pre><code>THUE = 0.08                # biến cấp file (global)

def tinh(tien):
    thue = tien * THUE     # đọc THUE bên ngoài: được
    return tien + thue

tinh(100)
print(thue)                # → lỗi NameError: 'thue' chỉ tồn tại trong hàm</code></pre>
<p>Một tên được gán bên trong hàm là biến cục bộ của hàm đó, kể cả khi bên ngoài có tên trùng [[py-exec]]. Khi hàm chạy xong, các biến cục bộ biến mất. Hàm đọc được tên ở cấp file, nhưng code tốt hiếm khi sửa biến cấp file từ trong hàm (cần từ khóa <code>global</code>; gặp từ này khi đọc code thì nên đánh dấu, vì nó làm luồng dữ liệu khó theo dõi).</p>
<p>Quy ước đặt tên giúp đọc nhanh: hằng số viết HOA (<code>THUE</code>, <code>NGUONG_BAN_CHAM</code>) là giá trị cấu hình không đổi; tên thường là biến.</p>

<h3>Type hint: ghi chú, không phải luật</h3>
<pre><code>def thanh_tien(sl: int, gia: float, giam: float = 0) -&gt; float:
    ...</code></pre>
<p>Code do AI viết rất hay có dạng này. Đọc là: <em>sl nên là int, gia nên là float, hàm trả về float</em>. Đây là gợi ý cho người đọc và cho công cụ kiểm tra; bản thân Python lúc chạy không ép kiểu theo các chú thích này [[py-typing]]. Gọi <code>thanh_tien("3", 30000)</code> vẫn chạy, và cho ra kết quả sai hoặc lỗi ở dòng khác. Dấu <code>...</code> trong ví dụ là cách viết "phần thân lược bớt".</p>

<h3>Bẫy kinh điển: giá trị mặc định là list</h3>
<pre><code>def them_hang(ten, gio=[]):
    gio.append(ten)
    return gio

them_hang("Cam")    # → ['Cam']
them_hang("Ổi")     # → ['Cam', 'Ổi']   !!! không phải ['Ổi']</code></pre>
<p>Giá trị mặc định chỉ được tạo <strong>một lần</strong> lúc định nghĩa hàm, nên mọi lần gọi dùng chung một list; tài liệu Python ghi đây là cảnh báo quan trọng [[py-control]]. Đây chính là bẫy "nhãn dán" của bài PY.2. Cách viết đúng: <code>gio=None</code>, rồi trong thân hàm <code>if gio is None: gio = []</code>.</p>
<div class="practice"><p>Đọc hàm theo thứ tự <strong>tên → tham số → docstring → các dòng return</strong>. Bốn thứ đó thường đủ để biết hàm làm gì mà chưa cần đọc thân. Viết ra một câu: "Hàm X nhận ___, trả về ___". Chỉ đọc thân khi câu đó chưa rõ hoặc khi đang tìm lỗi. Với code nhiều hàm, đây là cách tiết kiệm thời gian nhất.</p></div>
`,
    example: `
<p><strong>Bài tập: đoán từng dòng in ra (có một dòng gây lỗi).</strong></p>
<pre><code>def thanh_tien(sl, gia, giam=0):
    tien = sl * gia
    tien = tien - giam
    return tien

def in_hoa_don(ten, sl, gia):
    t = thanh_tien(sl, gia)
    print(f"{ten}: {t}")

kq = in_hoa_don("Cam", 2, 30000)       # (1)
print(kq)                              # (2)
print(thanh_tien(3, 10000, giam=5000)) # (3)
print(thanh_tien(gia=20000, sl=1))     # (4)
print(tien)                            # (5)</code></pre>
<details><summary><strong>Xem đáp án</strong></summary>
<ol>
<li>In <code>Cam: 60000</code>. Trace: in_hoa_don nhảy vào thanh_tien(2, 30000), giam mặc định 0, trả 60000 về t; rồi print.</li>
<li><code>None</code>: in_hoa_don không có return. Dòng (1) hiện chữ trên màn hình nhưng kq không nhận được gì.</li>
<li><code>25000</code>: 3 × 10000 − 5000.</li>
<li><code>20000</code>: truyền theo tên nên thứ tự không quan trọng.</li>
<li>Lỗi <code>NameError: name 'tien' is not defined</code>: tien là biến cục bộ của thanh_tien, đã biến mất khi hàm chạy xong.</li>
</ol>
</details>
`,
    mistakes: [
      "Tưởng def đã chạy code; thân hàm chỉ chạy khi được gọi.",
      "Nhầm print với return: hàm in đúng số nhưng nơi gọi nhận None.",
      "Không đọc hết các nhánh return, nên không biết hàm có lúc trả về None hoặc kiểu khác.",
      "Dùng biến cục bộ của hàm ở bên ngoài hàm.",
      "Tin rằng type hint đã đảm bảo đầu vào đúng kiểu.",
      "Dùng list hoặc dict làm giá trị mặc định của tham số."
    ],
    quiz: [
      { q: "def f(x): print(x * 2). Sau y = f(5), y là gì?", options: ["10", "5", "None", "Báo lỗi"], answer: 2, explain: "Hàm chỉ print, không return, nên trả về None." },
      { q: "Dòng nào sau return trong cùng nhánh sẽ chạy?", options: ["Tất cả", "Không dòng nào: return kết thúc hàm ngay", "Chỉ dòng print", "Dòng cuối cùng"], answer: 1, explain: "return mang giá trị về nơi gọi và kết thúc hàm." },
      { q: "def tinh(a: int) -> int. Gọi tinh(\"3\") thì sao?", options: ["Python báo lỗi kiểu ngay khi gọi", "Python tự đổi \"3\" thành 3", "Python vẫn chạy; type hint không được kiểm tra lúc chạy", "Hàm trả về None"], answer: 2, explain: "Type hint là ghi chú; lỗi (nếu có) chỉ xuất hiện ở dòng làm phép tính không hợp lệ." },
      { q: "Cách nhanh nhất để hiểu một hàm lạ là đọc gì trước?", options: ["Từng dòng thân hàm", "Tên, tham số, docstring và các dòng return", "Comment cuối file", "Các hàm khác trong file"], answer: 1, explain: "Bốn thứ này thường đủ để viết được câu 'hàm nhận ___, trả về ___'." }
    ]
  });

  /* ---------------------------------------------------------------- PY.5 */
  L.push({
    id: "p2-5",
    title: "import, method và thư viện: tên này từ đâu ra?",
    minutes: 30,
    level: "Essential",
    prereq: ["p2-4"],
    sources: ["py-modules", "py-builtins", "pandas-10min"],
    keypoints: [
      "Mọi tên trong code đều có một trong ba nguồn: được tạo trong file (gán, def, class), có sẵn trong Python (built-in), hoặc được import.",
      "import x → dùng x.ten; from x import ten → dùng ten trực tiếp; import x as y → y là tên khác của x.",
      "Thư viện chuẩn có sẵn khi cài Python (csv, json, datetime…); thư viện ngoài phải cài bằng pip (pandas, requests…).",
      "len(x) là hàm; x.upper() là method: hàm gắn với kiểu của x. Kiểu khác nhau có method khác nhau.",
      "Chuỗi method a.b().c().d() đọc từ trái sang phải: mỗi bước trả về một giá trị mới, bước sau làm việc trên giá trị đó.",
      "Không biết một tên làm gì: type() để biết kiểu, help() hoặc tài liệu chính thức để biết nghĩa. Không đoán."
    ],
    problem: "Mở một script thật, bạn gặp pd.read_csv, df.groupby, Path(...).read_text, requests.get… Những tên này không được định nghĩa ở đâu trong file. Người mới hoặc bỏ qua (và không hiểu code làm gì), hoặc đoán nghĩa theo tên (và đoán sai). Kỹ năng ở đây là biết mỗi tên đến từ đâu và tra nghĩa của nó trong vài chục giây.",
    concepts: [
      { term: "Module", vi: "Mô-đun", def: "Một file .py chứa hàm, biến, class để file khác import dùng lại." },
      { term: "Package", vi: "Gói", def: "Một thư mục gồm nhiều module, ví dụ pandas." },
      { term: "Standard library", vi: "Thư viện chuẩn", def: "Các module đi kèm khi cài Python: csv, json, datetime, pathlib…" },
      { term: "Third-party library", vi: "Thư viện bên ngoài", def: "Gói do cộng đồng viết, cài bằng pip: pandas, requests…" },
      { term: "Method", vi: "Phương thức", def: "Hàm gắn với một kiểu dữ liệu, gọi bằng dấu chấm: \"cam\".upper()." },
      { term: "Method chaining", vi: "Chuỗi phương thức", def: "Gọi nhiều method nối tiếp, mỗi method làm việc trên kết quả của method trước." }
    ],
    body: `
<h3>Câu hỏi 80/20: tên này từ đâu ra?</h3>
<p>Mỗi khi gặp một tên chưa biết, nó chắc chắn thuộc một trong ba nguồn:</p>
<ol>
<li><strong>Tạo trong chính file:</strong> có dòng <code>ten = ...</code>, <code>def ten(...)</code>, <code>class Ten</code>, hoặc là tham số của hàm đang đọc. Dùng Cmd+F tìm "def ten" hoặc "ten =".</li>
<li><strong>Có sẵn trong Python (built-in):</strong> <code>print</code>, <code>len</code>, <code>int</code>, <code>sum</code>, <code>sorted</code>, <code>range</code>, <code>open</code>, <code>type</code>… Danh sách đầy đủ ở trang Built-in Functions [[py-builtins]].</li>
<li><strong>Được import:</strong> nhìn lên các dòng <code>import</code> ở đầu file.</li>
</ol>
<p>Tên nào không thuộc cả ba nguồn thì code sẽ lỗi <code>NameError</code> khi chạy tới đó.</p>

<h3>Bốn dạng import</h3>
<pre><code>import json                      # dùng: json.loads(...)
from pathlib import Path         # dùng: Path(...)  (không cần pathlib.)
import pandas as pd              # dùng: pd.read_csv(...)  (pd là tên tắt)
from datetime import date as ngay   # dùng: ngay.today()  (đổi tên khi import)</code></pre>
<p>Khi đọc, ghi nhớ bảng đổi tên: thấy <code>pd</code> thì biết là pandas, thấy <code>ngay</code> thì biết là <code>datetime.date</code>. Một module chỉ là một file .py; <code>import</code> chạy file đó một lần và cho bạn dùng các tên bên trong [[py-modules]]. Nếu thấy <code>from .doc_excel import doc_file</code> (có dấu chấm đầu) thì đó là import từ một file khác <em>trong cùng dự án</em>: mở file <code>doc_excel.py</code> để đọc tiếp.</p>
<p><strong>Thư viện chuẩn hay thư viện ngoài?</strong> csv, json, datetime, pathlib, sys, os, decimal, collections là thư viện chuẩn, có sẵn. pandas, requests, openpyxl, gspread phải cài bằng pip; nếu chưa cài sẽ báo <code>ModuleNotFoundError</code>. Danh sách thư viện ngoài của một dự án thường nằm trong <code>requirements.txt</code> hoặc <code>pyproject.toml</code> (bài PY.8).</p>

<h3>Hàm và method</h3>
<pre><code>ten = "  cam sành  "
len(ten)                # hàm: đứng trước, nhận giá trị trong ngoặc
ten.strip()             # method: đứng sau dấu chấm → "cam sành"
ten.strip().upper()     # → "CAM SÀNH"
ten.split()             # → ["cam", "sành"]   (tách theo khoảng trắng)
"Cam,Ổi".split(",")     # → ["Cam", "Ổi"]
"-".join(["a", "b"])    # → "a-b"</code></pre>
<p>Method là hàm "thuộc về" một kiểu: str có <code>.strip()</code>, <code>.upper()</code>, <code>.split()</code>; list có <code>.append()</code>, <code>.sort()</code>; dict có <code>.get()</code>, <code>.items()</code>. Muốn biết <code>x.abc()</code> làm gì, trước hết phải biết <strong>x là kiểu gì</strong>, rồi tra method đó của kiểu đó.</p>
<p>Lưu ý: method của str luôn trả về chuỗi <em>mới</em> (str không sửa tại chỗ được). Viết <code>ten.strip()</code> mà không gán lại (<code>ten = ten.strip()</code>) thì ten không đổi. Ngược lại <code>ds.sort()</code> sửa list tại chỗ và trả về None, còn <code>sorted(ds)</code> trả về list mới. Hai cặp này hay gây nhầm.</p>

<h3>Đọc chuỗi method: từng bước, mỗi bước một giá trị mới</h3>
<pre><code>import pandas as pd

df = pd.read_csv("ban_hang.csv")
df = df[df["so_luong"] &gt; 0]
top = df.groupby("ma_hang")["doanh_thu"].sum().sort_values(ascending=False)
print(top.head(5))</code></pre>
<p>Đọc dòng 4 từ trái sang phải, ghi kiểu và ý nghĩa của từng bước:</p>
<div class="table-wrap"><table><thead><tr><th>Bước</th><th>Cho ra</th></tr></thead><tbody>
<tr><td><code>df</code></td><td>Một DataFrame: bảng giống sheet Excel</td></tr>
<tr><td><code>.groupby("ma_hang")</code></td><td>Các nhóm dòng theo mã hàng</td></tr>
<tr><td><code>["doanh_thu"]</code></td><td>Chỉ giữ cột doanh thu trong mỗi nhóm</td></tr>
<tr><td><code>.sum()</code></td><td>Một Series: mỗi mã hàng một tổng doanh thu</td></tr>
<tr><td><code>.sort_values(ascending=False)</code></td><td>Series đó sắp giảm dần</td></tr>
</tbody></table></div>
<p>Dòng 3 là cách lọc dòng của pandas: <code>df["so_luong"] &gt; 0</code> cho ra một cột True/False, và <code>df[...]</code> giữ lại các dòng True. Tài liệu "10 minutes to pandas" giới thiệu đúng các thao tác này: đọc CSV, lọc bằng điều kiện, groupby rồi sum [[pandas-10min]]. Bạn không cần thuộc pandas; bạn cần biết cách tách chuỗi method thành từng bước và tra từng bước.</p>

<h3>Tra nghĩa trong 30 giây</h3>
<pre><code>type(x)          # x là kiểu gì?
help(str.strip)  # mô tả method strip của str
dir(x)           # x có những method nào?</code></pre>
<p><code>help()</code>, <code>dir()</code>, <code>type()</code> đều là hàm built-in [[py-builtins]]. Trong VS Code, rê chuột lên một tên thường hiện luôn mô tả; Cmd+click nhảy tới chỗ định nghĩa. Với thư viện ngoài, tra trang tài liệu chính thức của thư viện đó.</p>
<div class="practice"><p>Hỏi AI "dòng này làm gì" là được, nhưng hỏi kèm điều kiện: "giải thích từng bước, mỗi bước cho ra kiểu dữ liệu gì". Sau đó kiểm chứng một bước bằng cách chạy thử và in <code>type()</code> của kết quả. Mục tiêu là bạn dần tự tách được chuỗi method, không phụ thuộc vào lời giải thích.</p></div>
`,
    example: `
<p><strong>Bài tập: với mỗi tên được hỏi, nói nó từ đâu ra và cho ra kiểu gì.</strong> Giả sử file cau_hinh.json chứa một object JSON có khóa "url".</p>
<pre><code>import json
from pathlib import Path
from datetime import date as ngay
import requests

du_lieu = json.loads(Path("cau_hinh.json").read_text(encoding="utf-8"))
hom_nay = ngay.today()
r = requests.get(du_lieu["url"], timeout=10)
print(hom_nay.isoformat(), r.status_code, len(du_lieu))</code></pre>
<ol>
<li>Tên nào là thư viện chuẩn, tên nào là thư viện ngoài cần pip install?</li>
<li><code>ngay</code> thật ra là gì?</li>
<li>Tách dòng 6 thành các bước, mỗi bước cho ra kiểu gì?</li>
<li><code>len</code> và <code>print</code> từ đâu ra?</li>
<li>Dòng nào trong đoạn này gửi dữ liệu ra ngoài máy?</li>
</ol>
<details><summary><strong>Xem đáp án</strong></summary>
<ol>
<li>json, pathlib, datetime: thư viện chuẩn. requests: thư viện ngoài.</li>
<li>Class <code>date</code> trong module datetime, được đổi tên khi import.</li>
<li><code>Path("cau_hinh.json")</code> → đối tượng đường dẫn; <code>.read_text(...)</code> → str (toàn bộ nội dung file); <code>json.loads(...)</code> → dict (vì file chứa một object JSON). du_lieu là dict.</li>
<li>Built-in, có sẵn trong Python.</li>
<li>Dòng 8: <code>requests.get</code> gửi một request HTTP tới địa chỉ lấy từ file cấu hình. Khi đọc code người khác, các dòng gọi mạng, ghi file, xóa file là chỗ phải đọc kỹ nhất: chúng tác động ra ngoài chương trình.</li>
</ol>
</details>
`,
    mistakes: [
      "Đoán nghĩa một tên theo cách đặt tên thay vì tra nó từ đâu ra.",
      "Quên bảng đổi tên khi import (pd, np, ngay…) rồi tìm mãi không thấy định nghĩa.",
      "Gọi ten.strip() mà không gán lại, tưởng ten đã đổi.",
      "Viết ds = ds.sort() → ds thành None, vì sort sửa tại chỗ và trả về None.",
      "Đọc cả chuỗi method một lèo, không tách từng bước nên không biết bước nào cho ra kiểu gì.",
      "Thấy ModuleNotFoundError mà nghĩ code sai; thường chỉ là chưa cài thư viện hoặc chưa bật môi trường ảo."
    ],
    quiz: [
      { q: "Sau from pathlib import Path, cách gọi nào đúng?", options: ["pathlib.Path(\"a.txt\")", "Path(\"a.txt\")", "pathlib(\"a.txt\")", "import.Path(\"a.txt\")"], answer: 1, explain: "from ... import Path đưa tên Path vào file, dùng trực tiếp." },
      { q: "s = \" Cam \"; s.strip(); print(s) in ra gì?", options: ["\"Cam\"", "\" Cam \"", "None", "Báo lỗi"], answer: 1, explain: "str không sửa tại chỗ; strip trả về chuỗi mới nhưng không được gán lại." },
      { q: "Trong df.groupby(\"ma\")[\"tien\"].sum(), bước nào cho ra tổng theo từng mã?", options: ["df", ".groupby(\"ma\")", "[\"tien\"]", ".sum()"], answer: 3, explain: "groupby chỉ chia nhóm; sum mới tính tổng mỗi nhóm." },
      { q: "Gặp tên chưa biết, việc đầu tiên nên làm?", options: ["Đoán theo tên", "Xác định nó được tạo trong file, là built-in, hay được import", "Xóa thử xem có lỗi không", "Bỏ qua"], answer: 1, explain: "Biết nguồn gốc thì biết tra ở đâu." }
    ]
  });

  /* ---------------------------------------------------------------- PY.6 */
  L.push({
    id: "p2-6",
    title: "Lỗi: đọc traceback và hiểu try/except",
    minutes: 30,
    level: "Essential",
    prereq: ["p2-5"],
    sources: ["py-errors", "py-exceptions"],
    keypoints: [
      "Traceback đọc từ DƯỚI lên: dòng cuối là loại lỗi và thông điệp; các khối phía trên là chuỗi lời gọi, khối dưới cùng là nơi lỗi xảy ra.",
      "Tìm khối gần đáy nhất thuộc file của BẠN: đó thường là chỗ cần sửa, kể cả khi lỗi nổ trong thư viện.",
      "Sáu lỗi chiếm phần lớn: NameError, TypeError, ValueError, KeyError, IndexError, AttributeError. Tên lỗi đã nói gần hết nguyên nhân.",
      "try/except: chạy khối try, gặp lỗi khớp loại thì nhảy sang except. else chạy khi không lỗi; finally luôn chạy.",
      "except chỉ nên bắt đúng loại lỗi đã lường trước. except: pass hoặc except Exception: pass nuốt mất lỗi, cực kỳ nguy hiểm với code tiền, kho, công nợ.",
      "raise là chủ động báo lỗi: code tốt dừng lại khi dữ liệu sai, thay vì chạy tiếp và cho ra số sai."
    ],
    problem: "Script báo cáo chạy được ba tháng rồi một sáng đổ ra một khối chữ đỏ dài 20 dòng. Người mới đọc từ trên xuống, gặp toàn đường dẫn lạ, rồi dán cả khối cho AI. Thật ra câu trả lời thường nằm ở hai dòng: dòng cuối cùng và khối code của bạn gần đáy nhất. Mặt ngược lại còn nguy hiểm hơn: có code không bao giờ báo lỗi, vì lỗi đã bị nuốt im lặng trong except.",
    concepts: [
      { term: "Exception", vi: "Ngoại lệ", def: "Đối tượng Python tạo ra khi gặp lỗi lúc chạy; nếu không ai bắt, chương trình dừng." },
      { term: "Traceback", vi: "Vết gọi hàm", def: "Bản in ra khi có lỗi: chuỗi lời gọi hàm dẫn tới lỗi, kèm file, số dòng, loại lỗi." },
      { term: "SyntaxError", vi: "Lỗi cú pháp", def: "Code viết sai ngữ pháp; báo ngay trước khi chạy, không chạy dòng nào." },
      { term: "try / except", vi: "Thử / bắt lỗi", def: "Chạy khối try; nếu có lỗi khớp loại thì chạy khối except thay vì dừng chương trình." },
      { term: "finally", vi: "Khối luôn chạy", def: "Chạy sau cùng dù có lỗi hay không, dù có return; dùng để dọn dẹp." },
      { term: "raise", vi: "Ném lỗi", def: "Chủ động tạo lỗi để dừng khi điều kiện không hợp lệ." }
    ],
    body: `
<h3>Đọc traceback: từ dưới lên</h3>
<pre><code>Traceback (most recent call last):
  File "/Users/ban/bao_cao.py", line 22, in &lt;module&gt;
    main()
  File "/Users/ban/bao_cao.py", line 18, in main
    tong = tinh_tong(ds)
  File "/Users/ban/bao_cao.py", line 9, in tinh_tong
    tong += dong["thanh_tien"]
KeyError: 'thanh_tien'</code></pre>
<p>"most recent call last" nghĩa là lời gọi mới nhất nằm cuối. Đọc ngược từ đáy:</p>
<ol>
<li><strong>Dòng cuối:</strong> <code>KeyError: 'thanh_tien'</code>: tra một dict bằng khóa "thanh_tien" nhưng khóa không có.</li>
<li><strong>Khối ngay trên:</strong> lỗi nổ ở file bao_cao.py, dòng 9, trong hàm tinh_tong, tại câu <code>tong += dong["thanh_tien"]</code>.</li>
<li><strong>Các khối trên nữa:</strong> đường đi tới đó: chương trình gọi main (dòng 22), main gọi tinh_tong (dòng 18).</li>
</ol>
<p>Từ đây đặt giả thuyết: có một dòng dữ liệu thiếu cột thanh_tien, hoặc tên cột trong file là thứ khác (sai chính tả, có khoảng trắng, viết hoa). Kiểm chứng: in ra <code>dong.keys()</code> của dòng gây lỗi. Đây đúng là quy trình gỡ lỗi: đọc lỗi → tái hiện → khoanh vùng → giả thuyết → kiểm chứng.</p>
<p>Khi lỗi nổ <em>bên trong</em> thư viện (pandas, requests), traceback sẽ dài, phần dưới toàn file của thư viện. Đừng đọc chúng: tìm khối <strong>gần đáy nhất có tên file của bạn</strong>. Đó là dòng bạn đã đưa dữ liệu hoặc tham số vào thư viện; nguyên nhân thường ở đó.</p>

<h3>Sáu lỗi chiếm phần lớn</h3>
<div class="table-wrap"><table><thead><tr><th>Lỗi</th><th>Nghĩa</th><th>Nghi ngờ đầu tiên</th></tr></thead><tbody>
<tr><td><code>NameError</code></td><td>Dùng tên chưa được tạo</td><td>Gõ sai tên, dùng biến cục bộ ngoài hàm, chưa import</td></tr>
<tr><td><code>TypeError</code></td><td>Phép tính không hợp với kiểu</td><td>Số đang là str ("5" + 5); gọi hàm thiếu, thừa đối số; gọi None như hàm</td></tr>
<tr><td><code>ValueError</code></td><td>Đúng kiểu nhưng giá trị không hợp lệ</td><td><code>int("12k")</code>, dữ liệu nhập bẩn</td></tr>
<tr><td><code>KeyError</code></td><td>dict không có khóa này</td><td>Tên cột, tên trường sai hoặc thiếu</td></tr>
<tr><td><code>IndexError</code></td><td>Vị trí vượt quá list</td><td>List rỗng; lệch 1 vị trí</td></tr>
<tr><td><code>AttributeError</code></td><td>Đối tượng không có thuộc tính hay method đó</td><td>Biến đang là None hoặc kiểu khác với bạn nghĩ</td></tr>
</tbody></table></div>
<p>Thêm hai lỗi gặp khi môi trường chưa đúng: <code>ModuleNotFoundError</code> (chưa cài thư viện) và <code>FileNotFoundError</code> (sai đường dẫn file). Danh sách đầy đủ các loại lỗi có sẵn nằm ở trang Built-in Exceptions [[py-exceptions]]. Riêng <code>SyntaxError</code> khác hẳn: nó báo trước khi chạy, do code viết sai ngữ pháp (thiếu dấu <code>:</code>, ngoặc không đóng, thụt lề lệch) [[py-errors]].</p>
<p><code>AttributeError: 'NoneType' object has no attribute ...</code> đáng nhớ riêng: gần như luôn nghĩa là một hàm phía trước đã trả về None (quên return, hoặc nhánh không tìm thấy dữ liệu), rồi code gọi method trên None.</p>

<h3>try / except / else / finally</h3>
<pre><code>try:
    sl = int(o_nhap)          # có thể lỗi
except ValueError:
    print("Số lượng không hợp lệ:", o_nhap)
    sl = None
else:
    print("Đọc được", sl)     # chỉ chạy khi try KHÔNG lỗi
finally:
    print("Đã xử lý ô nhập")  # luôn chạy</code></pre>
<p>Trace try/except: chạy khối try từng dòng; nếu một dòng gây lỗi, <strong>các dòng còn lại của try bị bỏ qua</strong>, máy tìm except đầu tiên khớp loại lỗi và chạy khối đó. Nếu không except nào khớp, lỗi tiếp tục bay lên như không có try. finally luôn chạy cuối cùng trước khi rời khỏi cả câu try, kể cả khi trong try có return [[py-errors]].</p>

<h3>Câu hỏi quan trọng nhất khi đọc except</h3>
<pre><code># NGUY HIỂM
try:
    tong += dong["so_luong"] * dong["don_gia"]
except:
    pass</code></pre>
<p>Đoạn này nói: "lỗi gì cũng được, cứ im lặng bỏ qua dòng đó". Tên cột sai, dữ liệu bẩn, thậm chí lỗi gõ nhầm tên biến đều bị nuốt. Báo cáo vẫn ra, chỉ là thiếu tiền, và không ai biết. Khi đọc code, mọi <code>except</code> đều phải trả lời được ba câu:</p>
<ul>
<li>Bắt <strong>loại lỗi nào</strong>? (Cụ thể như <code>ValueError</code> là tốt; <code>except:</code> trống hoặc <code>except Exception</code> là cờ đỏ.)</li>
<li>Bắt rồi <strong>làm gì</strong>: ghi lại, báo người dùng, hay im lặng?</li>
<li>Sau đó chương trình <strong>tiếp tục với dữ liệu gì</strong>? Có chắc kết quả cuối còn đúng không?</li>
</ul>
<p>Cách làm tốt là bắt đúng lỗi đã lường trước, <strong>ghi lại dòng nào bị bỏ qua</strong> và báo ra cuối báo cáo. Bài PY.9 có ví dụ đúng kiểu này.</p>

<h3>raise: dừng còn hơn sai</h3>
<pre><code>if don_gia &lt; 0:
    raise ValueError(f"Đơn giá âm ở dòng {so_dong}: {don_gia}")</code></pre>
<p>Thấy <code>raise</code> khi đọc code là dấu hiệu tốt: người viết đã nghĩ tới trường hợp dữ liệu sai và chọn dừng lại có thông báo rõ ràng. Với dữ liệu tiền, tồn kho, công nợ, chương trình dừng với một thông báo rõ ràng luôn tốt hơn chạy tiếp và ra số sai.</p>
<div class="practice"><p>Khi nhờ AI sửa lỗi, đưa cho nó dòng cuối của traceback, khối gần đáy nhất thuộc file của bạn, đoạn code quanh dòng đó và một dòng dữ liệu mẫu đã ẩn danh. Đừng chấp nhận cách sửa là bọc try/except quanh chỗ lỗi: đó thường là giấu bệnh, không phải chữa bệnh.</p></div>
`,
    example: `
<p><strong>Bài tập 1: đoán chính xác những gì in ra, theo thứ tự.</strong></p>
<pre><code>def doc_so(chuoi):
    try:
        so = int(chuoi)
    except ValueError:
        print("Không phải số:", chuoi)
        return 0
    else:
        print("OK")
        return so
    finally:
        print("xong")

print(doc_so("12"))
print(doc_so("12k"))</code></pre>
<p><strong>Bài tập 2: đọc traceback.</strong> Lỗi ở đâu, nguyên nhân khả dĩ nhất là gì?</p>
<pre><code>Traceback (most recent call last):
  File "/Users/ban/doi_soat.py", line 30, in &lt;module&gt;
    in_ket_qua(tim_khach(ds, "KH09"))
  File "/Users/ban/doi_soat.py", line 25, in in_ket_qua
    print(khach["ten"].upper())
TypeError: 'NoneType' object is not subscriptable</code></pre>
<details><summary><strong>Xem đáp án</strong></summary>
<p><strong>Bài 1:</strong></p>
<pre><code>OK
xong
12
Không phải số: 12k
xong
0</code></pre>
<p>Lần 1: int("12") thành công → else chạy, in OK, gặp return 12; trước khi thật sự rời hàm, finally chạy và in "xong"; sau đó dòng print bên ngoài mới in 12. Lần 2: int("12k") gây ValueError → except chạy, in thông báo, gặp return 0; finally vẫn chạy, in "xong"; rồi bên ngoài in 0.</p>
<p><strong>Bài 2:</strong> nổ ở dòng 25 trong in_ket_qua: <code>khach["ten"]</code> mà khach là None ("NoneType ... not subscriptable" nghĩa là dùng [ ] trên None). khach đến từ <code>tim_khach(ds, "KH09")</code> ở dòng 30, nên giả thuyết: tim_khach không tìm thấy mã KH09 và trả về None (hoặc quên return). Lỗi biểu hiện ở dòng 25, nhưng nguyên nhân nằm ở hàm khác: dòng 25 chỉ là nơi hậu quả lộ ra. Cách sửa đúng là quyết định rõ khi không tìm thấy khách thì làm gì (báo lỗi rõ ràng, hoặc bỏ qua có ghi lại), chứ không phải bọc try/except quanh dòng 25.</p>
</details>
`,
    mistakes: [
      "Đọc traceback từ trên xuống và lạc trong các file của thư viện.",
      "Sửa ở dòng lỗi lộ ra, trong khi nguyên nhân nằm ở hàm trả về dữ liệu sai phía trước.",
      "Viết except: pass hoặc except Exception: pass, làm dữ liệu sai đi qua im lặng.",
      "Bọc try/except quanh mọi thứ để 'hết lỗi' thay vì tìm nguyên nhân.",
      "Quên rằng khi một dòng trong try lỗi, các dòng sau nó trong try không chạy.",
      "Nhầm SyntaxError (viết sai, chưa chạy gì) với lỗi lúc chạy."
    ],
    quiz: [
      { q: "Trong traceback, dòng nào cho biết loại lỗi?", options: ["Dòng đầu tiên", "Dòng cuối cùng", "Dòng có chữ main", "Không có dòng nào"], answer: 1, explain: "Dòng cuối ghi loại lỗi và thông điệp; ngay trên nó là nơi lỗi xảy ra." },
      { q: "int(\"12,5\") gây lỗi gì?", options: ["TypeError", "ValueError", "KeyError", "NameError"], answer: 1, explain: "Đúng kiểu str nhưng giá trị không đổi được thành số nguyên." },
      { q: "Khối finally chạy khi nào?", options: ["Chỉ khi có lỗi", "Chỉ khi không lỗi", "Luôn chạy, kể cả khi try có return", "Không bao giờ nếu có return"], answer: 2, explain: "finally chạy như việc cuối cùng trước khi rời câu try." },
      { q: "Vì sao except: pass nguy hiểm trong code tính tiền?", options: ["Vì làm code chạy chậm", "Vì nuốt mọi lỗi, dữ liệu sai bị bỏ qua mà không ai biết", "Vì Python không cho phép", "Vì làm file lớn hơn"], answer: 1, explain: "Báo cáo vẫn ra nhưng thiếu hoặc sai, và không có dấu vết." }
    ]
  });

  /* ---------------------------------------------------------------- PY.7 */
  L.push({
    id: "p2-7",
    title: "Class và các cách viết gọn hay gặp",
    minutes: 30,
    level: "Essential",
    prereq: ["p2-6"],
    sources: ["py-classes", "py-ds", "py-io", "py-main", "py-dataclasses"],
    keypoints: [
      "class là bản thiết kế; mỗi lần gọi TenClass(...) tạo ra một đối tượng riêng. __init__ chạy ngay lúc tạo.",
      "self là chính đối tượng đang được dùng. self.x là dữ liệu của đối tượng đó; method là hàm nhận self làm tham số đầu.",
      "List comprehension [bt for x in ds if dk] = vòng for + if + append viết trên một dòng. Đọc theo thứ tự: for → if → biểu thức.",
      "with open(...) as f: mở file, dùng, rồi tự đóng kể cả khi lỗi.",
      "a if dk else b là if/else rút gọn trả về một giá trị; lambda là hàm một dòng không tên, hay đứng trong sorted(key=...).",
      "if __name__ == \"__main__\": phần này chỉ chạy khi file được chạy trực tiếp, không chạy khi file bị import."
    ],
    problem: "Code do AI hoặc lập trình viên có kinh nghiệm viết thường dày đặc các cách viết gọn: một dòng [ma for ma, so in ... if ...], with open(...), lambda, class có self khắp nơi. Mỗi cách viết đều là thứ bạn đã học (for, if, hàm, dict), chỉ được nén lại. Bài này dạy cách mở chúng ra thành dạng dài để đọc.",
    concepts: [
      { term: "Class", vi: "Lớp", def: "Bản thiết kế gom dữ liệu và các hàm xử lý dữ liệu đó vào một chỗ." },
      { term: "Instance / object", vi: "Đối tượng", def: "Một bản cụ thể tạo từ class; mỗi đối tượng có dữ liệu riêng." },
      { term: "self", vi: "Bản thân đối tượng", def: "Tham số đầu của method, trỏ tới đối tượng đang gọi method." },
      { term: "Attribute", vi: "Thuộc tính", def: "Dữ liệu gắn với đối tượng, đọc bằng dấu chấm: gio.khach." },
      { term: "Comprehension", vi: "Biểu thức tạo list/dict", def: "Cách viết gọn tạo list hoặc dict mới từ một vòng lặp, có thể kèm điều kiện lọc." },
      { term: "Context manager", vi: "Trình quản lý ngữ cảnh", def: "Thứ dùng với with, tự lo phần mở và dọn dẹp (như đóng file)." }
    ],
    body: `
<h3>Class: bản thiết kế và các bản cụ thể</h3>
<pre><code>class GioHang:
    def __init__(self, khach):
        self.khach = khach
        self.dong = []

    def them(self, ten, sl, gia):
        self.dong.append({"ten": ten, "sl": sl, "gia": gia})

    def tong(self):
        return sum(d["sl"] * d["gia"] for d in self.dong)

g1 = GioHang("Khách lẻ")   # tạo đối tượng → __init__ chạy, self chính là g1
g1.them("Cam", 2, 30000)   # tương đương: GioHang.them(g1, "Cam", 2, 30000)
print(g1.tong())           # → 60000</code></pre>
<p>Hình dung class là khuôn làm bánh, mỗi đối tượng là một chiếc bánh. Khuôn có một, bánh nhiều, và mỗi bánh có nhân riêng. Khi đọc:</p>
<ul>
<li><code>GioHang("Khách lẻ")</code> tạo một đối tượng mới và chạy <code>__init__</code> ngay, với <code>self</code> là đối tượng vừa tạo. __init__ thường chỉ làm một việc: gán dữ liệu ban đầu vào <code>self.ten_thuoc_tinh</code>.</li>
<li><code>g1.them(...)</code>: Python tự truyền g1 vào tham số <code>self</code>. Vì vậy method luôn có self ở đầu nhưng khi gọi thì không ai truyền self [[py-classes]].</li>
<li>Thấy <code>self.x</code> ở đâu trong class thì đọc là "dữ liệu x <em>của đối tượng đang được dùng</em>". Muốn biết x có những gì, xem nó được gán ở __init__.</li>
</ul>
<p>Bạn sẽ hay gặp <code>@dataclass</code> đặt trên class: đó là cách viết gọn cho class chủ yếu chứa dữ liệu, Python tự sinh __init__ từ danh sách thuộc tính [[py-dataclasses]].</p>
<pre><code>from dataclasses import dataclass

@dataclass
class DongHang:
    ten: str
    sl: int
    gia: int

d = DongHang("Cam", 2, 30000)   # __init__ được sinh tự động
d.sl                            # → 2</code></pre>

<h3>Comprehension: mở ra thành vòng for</h3>
<pre><code>dat = [d["ten"] for d in dong if d["gia"] &gt; 20000]</code></pre>
<p>Đọc theo thứ tự <strong>for → if → biểu thức đầu</strong>, và mở ra như sau:</p>
<pre><code>dat = []
for d in dong:                  # phần for
    if d["gia"] &gt; 20000:        # phần if (lọc)
        dat.append(d["ten"])    # biểu thức đứng đầu: thứ được thêm vào</code></pre>
<p>Tài liệu Python mô tả list comprehension đúng như vậy: một cách tạo list gọn từ for và if, tương đương vòng lặp có append [[py-ds]]. Các dạng cùng họ:</p>
<pre><code>{d["ten"]: d["sl"] for d in dong}       # dict comprehension → {"Cam": 2, ...}
sum(d["sl"] * d["gia"] for d in dong)   # không có ngoặc vuông: tính dần, không tạo list</code></pre>
<p>Comprehension lồng hai, ba tầng thì đừng cố đọc một lần: mở ra thành vòng for trên giấy.</p>

<h3>Các cách viết gọn khác</h3>
<pre><code># 1. if/else trả về giá trị (conditional expression)
nhan = "chạy" if sl &gt;= 20 else "chậm"

# 2. unpacking
tong, dong_loi = doc_du_lieu("a.csv")       # hàm trả về 2 giá trị
for ma, so in theo_hang.items(): ...
for stt, (ma, so) in enumerate(top, start=1): ...   # tách lồng nhau

# 3. lambda: hàm một dòng không tên, hay dùng làm "chìa khóa sắp xếp"
sorted(ds, key=lambda d: d["gia"], reverse=True)
# đọc: sắp ds theo giá trị d["gia"] của từng phần tử, giảm dần

# 4. with: tự đóng file kể cả khi có lỗi
with open("du_lieu.csv", encoding="utf-8") as f:
    noi_dung = f.read()
# ra khỏi khối with là file đã đóng

# 5. định dạng số trong f-string
f"{1250000:,}"     # → '1,250,000'
f"{0.08567:.2%}"   # → '8.57%'</code></pre>
<p>Về <code>with</code>: tài liệu Python khuyên dùng with khi làm việc với file vì file được đóng đúng cách khi khối kết thúc, kể cả khi có lỗi giữa chừng [[py-io]]. Gặp <code>open(...)</code> khi đọc code, nhìn tham số thứ hai: <code>"r"</code> (mặc định) là đọc; <code>"w"</code> là <strong>ghi đè, xóa sạch nội dung cũ</strong>; <code>"a"</code> là ghi thêm vào cuối. Một chữ "w" đặt nhầm có thể xóa mất file dữ liệu.</p>

<h3>if __name__ == "__main__"</h3>
<pre><code>def main():
    ...

if __name__ == "__main__":
    main()</code></pre>
<p>Khi bạn chạy <code>python3 bao_cao.py</code>, Python đặt biến <code>__name__</code> của file đó là <code>"__main__"</code>, nên main() chạy. Khi file khác <code>import bao_cao</code>, <code>__name__</code> là <code>"bao_cao"</code>, nên main() không chạy, chỉ các hàm được nạp để dùng. Tài liệu chính thức giải thích công dụng: phần code chỉ dành cho lúc chạy trực tiếp sẽ không chạy khi file bị import, ví dụ bởi file test [[py-main]]. Khi đọc một file lạ, đây là <strong>điểm vào</strong>: kéo xuống cuối file, tìm khối này, xem nó gọi gì, rồi đọc theo thứ tự đó.</p>
<div class="practice"><p>Gặp <code>*args</code> hoặc <code>**kwargs</code> trong định nghĩa hàm: đọc là "nhận thêm bao nhiêu đối số vị trí (args, thành tuple) hoặc đối số theo tên (kwargs, thành dict) cũng được". Thường dùng để chuyển tiếp đối số sang hàm khác; muốn biết thực sự có gì trong đó thì xem nơi gọi hàm.</p></div>
`,
    example: `
<p><strong>Bài tập: đoán kết quả, rồi viết lại dòng comprehension thành vòng for.</strong></p>
<pre><code>class GioHang:
    def __init__(self, khach):
        self.khach = khach
        self.dong = []

    def them(self, ten, sl, gia):
        self.dong.append({"ten": ten, "sl": sl, "gia": gia})

    def tong(self):
        return sum(d["sl"] * d["gia"] for d in self.dong)

g = GioHang("Khách lẻ")
g.them("Cam", 2, 30000)
g.them("Ổi", 1, 15000)
dat = [d["ten"] for d in g.dong if d["gia"] &gt; 20000]
print(g.khach, g.tong(), dat)          # (1)
h = GioHang("Khách B")
print(len(h.dong))                     # (2)
nhan = "đơn lớn" if g.tong() &gt;= 100000 else "đơn nhỏ"
print(nhan)                            # (3)</code></pre>
<details><summary><strong>Xem đáp án</strong></summary>
<ol>
<li><code>Khách lẻ 75000 ['Cam']</code>: 2 × 30000 + 1 × 15000 = 75000; chỉ Cam có giá trên 20000.</li>
<li><code>0</code>: h là đối tượng riêng, có self.dong riêng, được tạo rỗng trong __init__.</li>
<li><code>đơn nhỏ</code>: 75000 &lt; 100000.</li>
</ol>
<p>Viết lại comprehension:</p>
<pre><code>dat = []
for d in g.dong:
    if d["gia"] &gt; 20000:
        dat.append(d["ten"])</code></pre>
</details>
`,
    mistakes: [
      "Đọc self như một biến bí ẩn; nó chỉ là đối tượng đang gọi method.",
      "Không xem __init__ nên không biết đối tượng có những thuộc tính gì.",
      "Đọc comprehension từ trái sang phải như câu văn; hãy đọc for → if → biểu thức đầu.",
      "Bỏ qua chế độ mở file: \"w\" ghi đè sạch nội dung cũ.",
      "Đọc file từ dòng đầu tới cuối thay vì tìm điểm vào if __name__ == \"__main__\".",
      "Cố đọc comprehension lồng nhiều tầng trong đầu thay vì viết lại thành vòng for."
    ],
    quiz: [
      { q: "g = GioHang(\"A\"). Lúc dòng này chạy, method nào tự động chạy?", options: ["them", "tong", "__init__", "Không method nào"], answer: 2, explain: "Tạo đối tượng thì __init__ chạy ngay, với self là đối tượng mới." },
      { q: "[x * 2 for x in [1, 2, 3] if x != 2] cho ra?", options: ["[2, 4, 6]", "[2, 6]", "[1, 3]", "[4]"], answer: 1, explain: "Lọc bỏ 2, còn 1 và 3, nhân đôi thành 2 và 6." },
      { q: "open(\"bao_cao.csv\", \"w\") làm gì với file đã có?", options: ["Đọc file", "Ghi thêm vào cuối", "Xóa nội dung cũ và ghi mới", "Báo lỗi vì file đã có"], answer: 2, explain: "\"w\" là ghi đè; ghi thêm là \"a\"." },
      { q: "File tool.py có if __name__ == \"__main__\": main(). Khi file khác import tool, main() có chạy không?", options: ["Có", "Không", "Chạy hai lần", "Báo lỗi"], answer: 1, explain: "Khi bị import, __name__ là \"tool\" chứ không phải \"__main__\"." }
    ]
  });

  /* ---------------------------------------------------------------- PY.8 */
  L.push({
    id: "p2-8",
    title: "Chiến lược đọc cả một dự án",
    minutes: 30,
    level: "Practical",
    prereq: ["p2-7"],
    sources: ["pep8", "py-pdb", "py-venv", "pyproject"],
    keypoints: [
      "Không đọc dự án từ file đầu tới file cuối. Đi theo thứ tự: mục đích → điểm vào → bản đồ → một luồng dữ liệu → chạy thử.",
      "Điểm vào: README, khối if __name__ == \"__main__\", hàm main, mục [project.scripts] trong pyproject.toml.",
      "Vẽ bản đồ trước khi đọc sâu: mỗi file làm gì, mỗi hàm 'nhận gì, trả gì', chưa đọc thân hàm.",
      "Theo MỘT luồng dữ liệu từ đầu vào tới đầu ra; đọc kỹ các chỗ dữ liệu bị biến đổi, lọc, bỏ qua.",
      "Kiểm chứng bằng cách chạy với dữ liệu nhỏ, print hoặc breakpoint(); file tests là tài liệu mô tả hành vi mong đợi.",
      "Cờ đỏ khi đọc: secrets viết thẳng trong code, except nuốt lỗi, float cho tiền, sửa dữ liệu đầu vào tại chỗ, ghi đè/xóa file, gọi mạng không giới hạn."
    ],
    problem: "Bạn nhận một repo 15 file từ khách freelance, hoặc Claude Code vừa tạo một tool 600 dòng cho bạn. Mở file đầu tiên theo thứ tự chữ cái và đọc từng dòng là cách chắc chắn để lạc sau 10 phút. Người đọc code có kinh nghiệm không đọc nhiều hơn bạn; họ đọc đúng chỗ, theo đúng thứ tự.",
    concepts: [
      { term: "Entry point", vi: "Điểm vào", def: "Chỗ chương trình bắt đầu chạy: main, khối __main__, lệnh khai báo trong pyproject.toml." },
      { term: "Data flow", vi: "Luồng dữ liệu", def: "Đường đi của dữ liệu từ đầu vào, qua các hàm biến đổi, tới đầu ra." },
      { term: "Dependency", vi: "Thư viện phụ thuộc", def: "Thư viện ngoài mà dự án cần, ghi trong requirements.txt hoặc pyproject.toml." },
      { term: "Virtual environment", vi: "Môi trường ảo", def: "Thư mục cài thư viện riêng cho từng dự án, để các dự án không xung đột phiên bản." },
      { term: "Breakpoint / debugger", vi: "Điểm dừng / trình gỡ lỗi", def: "Dừng chương trình tại một dòng để xem giá trị biến lúc đó." },
      { term: "Test", vi: "Bài kiểm thử", def: "Code gọi hàm với đầu vào cụ thể và kiểm tra đầu ra mong đợi; đọc được như tài liệu hành vi." }
    ],
    body: `
<h3>Sáu bước, theo thứ tự</h3>
<h4>1. Mục đích: dự án này giải quyết việc gì?</h4>
<p>Đọc README, docstring đầu file, mô tả trong pyproject.toml. Viết ra một câu: "Tool này nhận ___, làm ___, cho ra ___". Chưa viết được câu này thì chưa nên đọc code.</p>
<h4>2. Điểm vào: chương trình bắt đầu từ đâu?</h4>
<ul>
<li>Tìm <code>if __name__ == "__main__":</code> (Cmd+Shift+F trong VS Code để tìm cả thư mục).</li>
<li>Tìm hàm <code>main</code>, file tên <code>cli.py</code>, <code>app.py</code>, <code>main.py</code>.</li>
<li>Trong <code>pyproject.toml</code>, mục <code>[project.scripts]</code> khai báo các lệnh chạy và hàm tương ứng [[pyproject]].</li>
</ul>
<h4>3. Bản đồ: mỗi phần làm gì? (chưa đọc thân hàm)</h4>
<p>Với mỗi file, liệt kê các <code>def</code> và <code>class</code> cấp ngoài cùng, và với mỗi hàm viết một dòng "nhận ___, trả ___" (cách đọc của bài PY.4). Quy ước đặt tên giúp đoán nhanh: PEP 8 khuyên tên hàm, tên biến viết thường nối bằng dấu gạch dưới, tên class viết hoa chữ cái đầu mỗi từ (CapWords), hằng số viết HOA toàn bộ [[pep8]]. Thấy <code>NGUONG_BAN_CHAM</code> là biết cấu hình; thấy <code>DocExcel</code> là biết class; thấy <code>_ham_rieng</code> (gạch dưới đầu) là biết hàm dùng nội bộ.</p>
<h4>4. Theo một luồng dữ liệu</h4>
<p>Chọn <strong>một</strong> đầu vào cụ thể (một dòng CSV, một đơn hàng) và đi theo nó qua từng hàm tới đầu ra. Đây là lúc mới đọc thân hàm, và chỉ các hàm nằm trên đường đi. Tập trung vào các chỗ dữ liệu bị <strong>đổi kiểu, lọc bỏ, gộp, làm tròn, ghi ra ngoài</strong>: lỗi nghiệp vụ nằm ở đó.</p>
<h4>5. Kiểm chứng bằng cách chạy</h4>
<p>Hiểu trong đầu chưa chắc đúng. Chạy với một file dữ liệu nhỏ do bạn tự làm (năm dòng, có cả dòng xấu), rồi:</p>
<ul>
<li>Thêm <code>print(type(x), x)</code> ở chỗ chưa chắc.</li>
<li>Hoặc đặt <code>breakpoint()</code> vào một dòng: chương trình dừng lại ở đó và mở trình gỡ lỗi pdb, bạn gõ tên biến để xem giá trị, gõ <code>n</code> để chạy dòng tiếp theo, <code>c</code> để chạy tiếp, <code>q</code> để thoát [[py-pdb]].</li>
<li>Đọc thư mục <code>tests/</code>: mỗi test là một ví dụ "đưa vào cái này, phải ra cái kia", tức tài liệu hành vi đáng tin hơn comment.</li>
</ul>
<h4>6. Viết lại bằng lời của mình</h4>
<p>Một đoạn ngắn: luồng chính đi qua những hàm nào, mỗi hàm làm gì, giả định gì về dữ liệu, chỗ nào rủi ro. Không viết lại được là chưa hiểu, và đó là chỗ cần hỏi.</p>

<h3>Đọc file cấu hình của dự án</h3>
<div class="table-wrap"><table><thead><tr><th>File</th><th>Cho biết</th></tr></thead><tbody>
<tr><td><code>requirements.txt</code></td><td>Danh sách thư viện ngoài, thường kèm phiên bản. Cài bằng <code>pip install -r requirements.txt</code> trong môi trường ảo [[py-venv]].</td></tr>
<tr><td><code>pyproject.toml</code></td><td>Tên dự án, phiên bản Python, thư viện phụ thuộc, lệnh chạy [[pyproject]].</td></tr>
<tr><td><code>.env.example</code></td><td>Tên các biến bí mật cần có (API key, token), không chứa giá trị thật. File <code>.env</code> thật không được đưa lên Git.</td></tr>
<tr><td><code>tests/</code></td><td>Hành vi mong đợi của từng hàm.</td></tr>
<tr><td><code>.venv/</code>, <code>__pycache__/</code></td><td>Do máy tạo ra. Bỏ qua, không đọc.</td></tr>
</tbody></table></div>

<h3>Danh sách cờ đỏ khi đọc code</h3>
<div class="table-wrap"><table><thead><tr><th>Thấy</th><th>Vì sao đáng lo</th><th>Bài liên quan</th></tr></thead><tbody>
<tr><td>Mật khẩu, API key, token viết thẳng trong code</td><td>Lộ ngay khi đẩy lên Git hoặc gửi file</td><td>CS (Cybersecurity)</td></tr>
<tr><td><code>except: pass</code>, <code>except Exception: pass</code></td><td>Lỗi và dữ liệu sai bị nuốt im lặng</td><td>PY.6</td></tr>
<tr><td>float cho tiền</td><td>Sai số làm tròn, tổng lệch</td><td>PY.1</td></tr>
<tr><td>Hàm sửa tại chỗ list/dict được truyền vào</td><td>Chạy hai lần ra số khác nhau; dữ liệu gốc bị đổi</td><td>PY.2</td></tr>
<tr><td><code>d.get(k, 0)</code> cho trường bắt buộc</td><td>Dữ liệu thiếu bị coi là 0, không ai biết</td><td>PY.2</td></tr>
<tr><td><code>open(..., "w")</code>, xóa file, ghi vào dữ liệu thật</td><td>Mất dữ liệu nếu chạy nhầm; cần backup và chạy thử trước</td><td>PY.7</td></tr>
<tr><td>Vòng lặp gọi API, gửi tin, ghi database không giới hạn</td><td>Tốn tiền, bị khóa tài khoản, gửi trùng</td><td>C8</td></tr>
<tr><td>So sánh chuỗi không chuẩn hóa (hoa/thường, khoảng trắng)</td><td>Cùng một mã hàng bị tách thành hai</td><td>PY.9</td></tr>
</tbody></table></div>

<h3>Đọc code do AI viết</h3>
<div class="practice"><p>Với Claude Code, đọc <strong>diff</strong> trước khi chấp nhận: diff chỉ cho thấy dòng thêm (+) và dòng bỏ (−). Hỏi ba câu: (1) tên hàm, tham số hoặc kiểu trả về có đổi không, và những chỗ gọi hàm đó đã được sửa theo chưa; (2) luồng dữ liệu tiền, kho, chứng từ có đi qua đoạn đổi không; (3) có dòng nào mới chạm tới mạng, file, database, secrets không. Khi nhờ AI giải thích, yêu cầu: "giải thích hàm X: nhận gì, trả gì, giả định gì về dữ liệu, trường hợp biên nào chưa xử lý", rồi tự kiểm chứng một ý bằng cách chạy.</p></div>
`,
    example: `
<p><strong>Bài tập: một khách nhờ bạn sửa tool xuất hóa đơn. Repo có cấu trúc như sau.</strong></p>
<pre><code>tool_hoa_don/
├── README.md
├── pyproject.toml
├── .env.example
├── src/hoa_don/
│   ├── __init__.py
│   ├── cli.py          # cuối file có: if __name__ == "__main__": main()
│   ├── doc_excel.py
│   ├── kiem_tra.py
│   ├── xuat_vacom.py
│   └── cau_hinh.py
└── tests/
    └── test_kiem_tra.py</code></pre>
<ol>
<li>Bạn mở những file nào, theo thứ tự nào, trong 15 phút đầu?</li>
<li>Muốn biết hàm trong kiem_tra.py được kỳ vọng xử lý dòng thiếu mã số thuế ra sao, nhìn đâu?</li>
<li>Token kết nối phần mềm kế toán nên nằm ở đâu? Nếu thấy nó trong cau_hinh.py thì sao?</li>
<li>Trên luồng dữ liệu từ file Excel tới file xuất, file nào là chỗ đáng đọc kỹ nhất, vì sao?</li>
</ol>
<details><summary><strong>Xem đáp án</strong></summary>
<ol>
<li>README (mục đích, cách chạy) → pyproject.toml (thư viện, lệnh chạy) → cli.py, kéo xuống khối __main__ và hàm main để thấy thứ tự gọi → lướt danh sách def của doc_excel, kiem_tra, xuat_vacom để vẽ bản đồ. Chưa đọc thân hàm nào.</li>
<li>tests/test_kiem_tra.py: các test cho biết với đầu vào nào thì kết quả mong đợi là gì. Nếu không có test cho trường hợp đó, đây là một điểm cần hỏi khách.</li>
<li>Trong biến môi trường, file .env (không đưa lên Git); .env.example chỉ ghi tên biến. Thấy token viết thẳng trong cau_hinh.py là cờ đỏ: báo khách, đổi token đó, chuyển sang biến môi trường, và kiểm tra lịch sử Git xem token đã từng bị đẩy lên chưa.</li>
<li>kiem_tra.py (nơi quyết định dòng nào hợp lệ, dòng nào bị loại) và xuat_vacom.py (nơi đổi định dạng, làm tròn tiền và ghi ra file đưa vào phần mềm kế toán). Hai chỗ này quyết định hóa đơn đúng hay sai, và chỗ ghi file là nơi tác động ra ngoài.</li>
</ol>
</details>
`,
    mistakes: [
      "Đọc từng file theo thứ tự chữ cái từ dòng đầu.",
      "Đọc thân mọi hàm trước khi có bản đồ tổng thể.",
      "Tin comment hơn code; comment có thể đã cũ, code mới là thứ chạy.",
      "Bỏ qua thư mục tests, nơi mô tả hành vi mong đợi rõ nhất.",
      "Hiểu trong đầu rồi kết luận mà không chạy thử với dữ liệu nhỏ.",
      "Chấp nhận diff của AI chỉ vì code chạy được, không kiểm tra luồng tiền và các thao tác ghi, xóa."
    ],
    quiz: [
      { q: "Bước nào nên làm TRƯỚC khi đọc thân hàm?", options: ["Sửa lỗi chính tả", "Xác định mục đích, điểm vào và vẽ bản đồ các hàm", "Chạy toàn bộ test", "Đọc file đầu tiên theo thứ tự"], answer: 1, explain: "Biết mình đang tìm gì và mỗi phần làm gì thì mới đọc sâu có hiệu quả." },
      { q: "Theo PEP 8, tên SO_HANG_TOP nhiều khả năng là gì?", options: ["Class", "Hằng số cấu hình", "Hàm", "Module"], answer: 1, explain: "Viết HOA toàn bộ là quy ước cho hằng số." },
      { q: "breakpoint() làm gì?", options: ["Dừng hẳn chương trình", "Xóa biến", "Dừng tại dòng đó và mở trình gỡ lỗi để xem giá trị biến", "In toàn bộ biến"], answer: 2, explain: "breakpoint() mở pdb; gõ tên biến để xem, n để sang dòng tiếp." },
      { q: "File .env.example dùng để làm gì?", options: ["Chứa mật khẩu thật", "Liệt kê tên các biến bí mật cần có, không chứa giá trị thật", "Cài thư viện", "Chạy test"], answer: 1, explain: "Giá trị thật nằm ở .env và không đưa lên Git." }
    ]
  });

  /* ---------------------------------------------------------------- PY.9 */
  L.push({
    id: "p2-9",
    title: "Bài cuối: đọc trọn một script báo cáo và tìm lỗi",
    minutes: 45,
    level: "Practical",
    prereq: ["p2-8"],
    sources: ["py-csv", "py-collections", "py-decimal"],
    keypoints: [
      "Đọc được code = viết được một câu cho mỗi hàm, trace được kết quả với dữ liệu cụ thể, và chỉ ra được chỗ kết quả có thể sai.",
      "Code chạy không lỗi chưa chắc đúng: lỗi nghiệp vụ (so sánh chữ hoa/thường, thiếu mặt hàng không bán, sửa dữ liệu đầu vào) không bao giờ hiện traceback.",
      "Dữ liệu tiền dùng Decimal; dòng lỗi được ghi lại và báo ra, không nuốt im lặng.",
      "Mọi so sánh chuỗi lấy từ dữ liệu nhập tay đều cần chuẩn hóa (strip, lower/upper) trước.",
      "'Không xuất hiện' khác 'bằng 0': báo cáo dựa trên dữ liệu bán sẽ không bao giờ thấy hàng không bán được."
    ],
    problem: "Đây là bài kiểm tra cuối môn. Một script khoảng 70 dòng đọc file bán hàng, tổng hợp theo mã hàng, in hàng bán chạy và bán chậm. Script chạy được, không báo lỗi, kết quả trông hợp lý. Nhiệm vụ: đọc hiểu toàn bộ, tự trace ra kết quả, và tìm những chỗ kết quả sai mà máy không báo.",
    concepts: [
      { term: "csv.DictReader", vi: "Đọc CSV thành dict", def: "Đọc từng dòng CSV thành một dict, khóa là tên cột ở dòng tiêu đề." },
      { term: "defaultdict", vi: "dict có giá trị mặc định", def: "dict tự tạo giá trị ban đầu khi tra một khóa chưa có, thay vì báo KeyError." },
      { term: "Decimal", vi: "Số thập phân chính xác", def: "Kiểu số biểu diễn đúng số thập phân như con người viết, hợp cho tiền." },
      { term: "sys.argv", vi: "Đối số dòng lệnh", def: "List các chữ gõ sau lệnh python3; sys.argv[1] là đối số đầu tiên sau tên file." },
      { term: "Normalization", vi: "Chuẩn hóa dữ liệu", def: "Đưa dữ liệu về một dạng thống nhất trước khi so sánh: bỏ khoảng trắng, đồng nhất hoa/thường." },
      { term: "Side effect", vi: "Tác dụng phụ", def: "Việc một hàm làm thay đổi thứ bên ngoài nó (sửa dữ liệu được truyền vào, ghi file), ngoài việc trả kết quả." }
    ],
    body: `
<h3>Ba thứ mới trong script</h3>
<ul>
<li><code>csv.DictReader(f)</code> đọc từng dòng của file CSV thành một dict, khóa lấy từ dòng tiêu đề; mọi giá trị đọc ra đều là str. Tài liệu csv cũng dặn mở file với <code>newline=""</code> [[py-csv]].</li>
<li><code>defaultdict(ham_tao)</code>: khi tra một khóa chưa có, nó gọi <code>ham_tao()</code> để tạo giá trị ban đầu rồi dùng luôn, không báo KeyError [[py-collections]]. Ở đây mỗi mã hàng mới tự có <code>{"so_luong": 0, "doanh_thu": Decimal("0")}</code>.</li>
<li><code>Decimal("30000")</code>: số thập phân chính xác, hợp cho tiền. Tài liệu decimal giải thích Decimal biểu diễn số thập phân đúng như người viết, tránh sai số kiểu 0.1 + 0.2 của float [[py-decimal]]. Chuỗi không phải số (như "abc") làm Decimal báo lỗi <code>InvalidOperation</code>.</li>
</ul>

<h3>Script</h3>
<p>Script đầy đủ cũng có ở mục <strong>Template dùng ngay</strong> bên dưới để sao chép và chạy thử.</p>
<pre><code> 1  """Báo cáo bán hàng tháng: đọc file CSV, tổng hợp theo mã hàng, tìm hàng bán chạy và bán chậm."""
 2  import csv
 3  import sys
 4  from collections import defaultdict
 5  from decimal import Decimal, InvalidOperation
 6  
 7  NGUONG_BAN_CHAM = 5   # bán dưới 5 đơn vị trong tháng thì coi là bán chậm
 8  SO_HANG_TOP = 3
 9  
10  
11  def doc_du_lieu(duong_dan):
12      """Đọc file CSV. Trả về (các dòng hợp lệ, số thứ tự các dòng lỗi)."""
13      dong_hop_le = []
14      dong_loi = []
15      with open(duong_dan, encoding="utf-8", newline="") as f:
16          for so_dong, dong in enumerate(csv.DictReader(f), start=2):
17              try:
18                  dong["so_luong"] = int(dong["so_luong"])
19                  dong["don_gia"] = Decimal(dong["don_gia"])
20              except (ValueError, InvalidOperation):
21                  dong_loi.append(so_dong)
22                  continue
23              dong_hop_le.append(dong)
24      return dong_hop_le, dong_loi
25  
26  
27  def tong_hop(cac_dong):
28      """Gom theo mã hàng: tổng số lượng và tổng doanh thu."""
29      theo_hang = defaultdict(lambda: {"so_luong": 0, "doanh_thu": Decimal("0")})
30      for dong in cac_dong:
31          if dong["loai"] == "tra_hang":
32              dong["so_luong"] = -dong["so_luong"]
33          ma = dong["ma_hang"].strip().upper()
34          theo_hang[ma]["so_luong"] += dong["so_luong"]
35          theo_hang[ma]["doanh_thu"] += dong["so_luong"] * dong["don_gia"]
36      return theo_hang
37  
38  
39  def xep_hang(theo_hang):
40      """Trả về (top bán chạy, danh sách mã bán chậm), xếp theo số lượng."""
41      sap_xep = sorted(theo_hang.items(), key=lambda cap: cap[1]["so_luong"], reverse=True)
42      top = sap_xep[:SO_HANG_TOP]
43      cham = [ma for ma, so in sap_xep if so["so_luong"] &lt; NGUONG_BAN_CHAM]
44      return top, cham
45  
46  
47  def in_bao_cao(top, cham, dong_loi):
48      print("=== BÁN CHẠY ===")
49      for hang, (ma, so) in enumerate(top, start=1):
50          print(f"{hang}. {ma}: {so['so_luong']} đơn vị, {so['doanh_thu']:,} đ")
51      print("=== BÁN CHẬM ===")
52      for ma in cham:
53          print(f"- {ma}")
54      if dong_loi:
55          print(f"Bỏ qua {len(dong_loi)} dòng lỗi: {dong_loi}")
56  
57  
58  def main():
59      if len(sys.argv) &lt; 2:
60          print("Cách dùng: python3 bao_cao.py du_lieu.csv")
61          sys.exit(1)
62      cac_dong, dong_loi = doc_du_lieu(sys.argv[1])
63      theo_hang = tong_hop(cac_dong)
64      top, cham = xep_hang(theo_hang)
65      in_bao_cao(top, cham, dong_loi)
66  
67  
68  if __name__ == "__main__":
69      main()</code></pre>

<h3>Dữ liệu thử: du_lieu.csv</h3>
<pre><code>ma_hang,loai,so_luong,don_gia
cam,ban,10,30000
CAM ,ban,5,30000
oi,ban,3,15000
cam,tra_hang,2,30000
xoai,ban,abc,45000
bo,ban,8,60000
oi,Tra_hang,1,15000</code></pre>
<p>Dòng 1 là tiêu đề, nên dòng dữ liệu đầu tiên là dòng 2. Đó là lý do có <code>enumerate(..., start=2)</code>: số dòng báo lỗi khớp với số dòng khi mở file trong Excel.</p>

<h3>Cách làm bài</h3>
<ol>
<li><strong>Bản đồ (5 phút):</strong> điểm vào ở đâu? Viết một câu "nhận ___, trả ___" cho mỗi hàm trong 5 hàm.</li>
<li><strong>Trace (15 phút):</strong> kẻ bảng theo_hang (cột: mã, so_luong, doanh_thu), đi qua từng dòng dữ liệu. Ghi lại dòng nào vào dong_loi. Viết ra kết quả in.</li>
<li><strong>Tìm lỗi (15 phút):</strong> ít nhất 3 chỗ kết quả có thể sai hoặc gây hiểu nhầm, dù script không báo lỗi. Gợi ý: xem lại cờ đỏ ở PY.8.</li>
<li><strong>Đề xuất sửa (10 phút):</strong> mỗi lỗi một cách sửa bằng lời (chưa cần viết code).</li>
<li><strong>Kiểm chứng:</strong> lưu script và file CSV, chạy <code>python3 bao_cao.py du_lieu.csv</code>, so với kết quả bạn đã trace.</li>
</ol>
<div class="practice"><p>Đạt bài này nghĩa là bạn đã nắm phần 80 của môn: đọc được một script thật, trace ra số, và thấy lỗi mà máy không báo. Bước tiếp theo là làm điều tương tự với code thật của mình: chọn một file Python trong dự án đang làm, áp đúng 5 bước trên, và ghi lại những gì tìm được.</p></div>
`,
    example: `
<p><strong>Viết hết câu trả lời cho 5 bước ở trên rồi mới mở đáp án.</strong></p>
<details><summary><strong>Đáp án bước 1: bản đồ</strong></summary>
<p>Điểm vào: khối <code>if __name__ == "__main__"</code> ở cuối gọi <code>main()</code>. main kiểm tra có tên file chưa, rồi gọi lần lượt 4 hàm.</p>
<ul>
<li><code>doc_du_lieu(duong_dan)</code>: nhận đường dẫn file CSV, trả về (list các dòng đã đổi so_luong thành int và don_gia thành Decimal, list số thứ tự các dòng không đổi được).</li>
<li><code>tong_hop(cac_dong)</code>: nhận list dòng, trả về dict mã hàng → {tổng số lượng, tổng doanh thu}; dòng trả hàng tính âm.</li>
<li><code>xep_hang(theo_hang)</code>: nhận dict tổng hợp, trả về (3 mã có số lượng lớn nhất, list mã có số lượng dưới 5).</li>
<li><code>in_bao_cao(...)</code>: chỉ in, không trả gì.</li>
<li><code>main()</code>: điều phối, đọc tên file từ dòng lệnh.</li>
</ul>
</details>
<details><summary><strong>Đáp án bước 2: trace</strong></summary>
<div class="table-wrap"><table><thead><tr><th>Dòng file</th><th>Xử lý</th><th>CAM</th><th>OI</th><th>BO</th></tr></thead><tbody>
<tr><td>2: cam, ban, 10</td><td>mã → "CAM"</td><td>10 / 300.000</td><td></td><td></td></tr>
<tr><td>3: "CAM ", ban, 5</td><td>strip, upper → "CAM"</td><td>15 / 450.000</td><td></td><td></td></tr>
<tr><td>4: oi, ban, 3</td><td></td><td>15 / 450.000</td><td>3 / 45.000</td><td></td></tr>
<tr><td>5: cam, tra_hang, 2</td><td>số lượng đổi thành −2</td><td>13 / 390.000</td><td>3 / 45.000</td><td></td></tr>
<tr><td>6: xoai, ban, abc</td><td>int("abc") lỗi → dong_loi = [6]</td><td></td><td></td><td></td></tr>
<tr><td>7: bo, ban, 8</td><td></td><td>13 / 390.000</td><td>3 / 45.000</td><td>8 / 480.000</td></tr>
<tr><td>8: oi, Tra_hang, 1</td><td>"Tra_hang" ≠ "tra_hang" → tính là BÁN</td><td>13 / 390.000</td><td>4 / 60.000</td><td>8 / 480.000</td></tr>
</tbody></table></div>
<p>Sắp theo số lượng giảm dần: CAM 13, BO 8, OI 4. Bán chậm (&lt; 5): OI. Kết quả in:</p>
<pre><code>=== BÁN CHẠY ===
1. CAM: 13 đơn vị, 390,000 đ
2. BO: 8 đơn vị, 480,000 đ
3. OI: 4 đơn vị, 60,000 đ
=== BÁN CHẬM ===
- OI
Bỏ qua 1 dòng lỗi: [6]</code></pre>
</details>
<details><summary><strong>Đáp án bước 3 và 4: lỗi và cách sửa</strong></summary>
<ol>
<li><strong>So sánh loại giao dịch không chuẩn hóa.</strong> Dòng 8 ghi "Tra_hang" nên bị tính là bán: OI ra 4 thay vì đúng là 2, doanh thu 60.000 thay vì 30.000. Script đã chuẩn hóa mã hàng (strip, upper) nhưng quên chuẩn hóa cột loai. Sửa: so sánh <code>dong["loai"].strip().lower() == "tra_hang"</code>, và báo lỗi nếu loai không thuộc danh sách giá trị hợp lệ thay vì mặc định coi là bán.</li>
<li><strong>Hàm tong_hop sửa dữ liệu đầu vào tại chỗ.</strong> Dòng <code>dong["so_luong"] = -dong["so_luong"]</code> đổi dấu ngay trong list cac_dong. Gọi tong_hop lần thứ hai trên cùng dữ liệu, dòng trả hàng bị đổi dấu lại thành dương: chạy thử cho ra CAM 17 thay vì 13. Đây là bẫy "nhãn dán" của PY.2. Sửa: dùng biến cục bộ, ví dụ <code>sl = -dong["so_luong"] if ... else dong["so_luong"]</code>, không ghi đè vào dòng.</li>
<li><strong>Hàng không bán được không bao giờ xuất hiện trong danh sách bán chậm.</strong> theo_hang chỉ có các mã có trong dữ liệu bán. XOAI (dòng lỗi) và mọi mặt hàng không bán trong tháng đều vắng mặt, trong khi đó chính là hàng chậm nhất. Sửa: lấy danh mục hàng từ một nguồn riêng (danh sách sản phẩm), mã nào không có giao dịch thì tính 0.</li>
<li><strong>Dòng lỗi được báo nhưng dễ bị bỏ qua.</strong> Thiết kế này tốt hơn except: pass, nhưng báo cáo vẫn in kết quả như bình thường. Với dữ liệu tiền, nên in cảnh báo ngay đầu báo cáo, hoặc dừng hẳn nếu số dòng lỗi vượt một ngưỡng.</li>
<li><strong>"Đơn vị" bị cộng lẫn.</strong> Số lượng các mặt hàng có thể khác đơn vị tính (kg, quả, thùng), nên xếp hạng theo số lượng giữa các mặt hàng có thể không có ý nghĩa; BO bán 8 nhưng doanh thu cao nhất. Đây là câu hỏi thiết kế cần hỏi người dùng báo cáo: xếp theo số lượng hay doanh thu?</li>
</ol>
<p>Lỗi 1, 2, 3 đều không gây traceback. Chỉ người đọc hiểu code và hiểu nghiệp vụ mới tìm ra.</p>
</details>
`,
    templates: [
      { title: "bao_cao.py: script của bài cuối", text: "\"\"\"Báo cáo bán hàng tháng: đọc file CSV, tổng hợp theo mã hàng, tìm hàng bán chạy và bán chậm.\"\"\"\nimport csv\nimport sys\nfrom collections import defaultdict\nfrom decimal import Decimal, InvalidOperation\n\nNGUONG_BAN_CHAM = 5   # bán dưới 5 đơn vị trong tháng thì coi là bán chậm\nSO_HANG_TOP = 3\n\n\ndef doc_du_lieu(duong_dan):\n    \"\"\"Đọc file CSV. Trả về (các dòng hợp lệ, số thứ tự các dòng lỗi).\"\"\"\n    dong_hop_le = []\n    dong_loi = []\n    with open(duong_dan, encoding=\"utf-8\", newline=\"\") as f:\n        for so_dong, dong in enumerate(csv.DictReader(f), start=2):\n            try:\n                dong[\"so_luong\"] = int(dong[\"so_luong\"])\n                dong[\"don_gia\"] = Decimal(dong[\"don_gia\"])\n            except (ValueError, InvalidOperation):\n                dong_loi.append(so_dong)\n                continue\n            dong_hop_le.append(dong)\n    return dong_hop_le, dong_loi\n\n\ndef tong_hop(cac_dong):\n    \"\"\"Gom theo mã hàng: tổng số lượng và tổng doanh thu.\"\"\"\n    theo_hang = defaultdict(lambda: {\"so_luong\": 0, \"doanh_thu\": Decimal(\"0\")})\n    for dong in cac_dong:\n        if dong[\"loai\"] == \"tra_hang\":\n            dong[\"so_luong\"] = -dong[\"so_luong\"]\n        ma = dong[\"ma_hang\"].strip().upper()\n        theo_hang[ma][\"so_luong\"] += dong[\"so_luong\"]\n        theo_hang[ma][\"doanh_thu\"] += dong[\"so_luong\"] * dong[\"don_gia\"]\n    return theo_hang\n\n\ndef xep_hang(theo_hang):\n    \"\"\"Trả về (top bán chạy, danh sách mã bán chậm), xếp theo số lượng.\"\"\"\n    sap_xep = sorted(theo_hang.items(), key=lambda cap: cap[1][\"so_luong\"], reverse=True)\n    top = sap_xep[:SO_HANG_TOP]\n    cham = [ma for ma, so in sap_xep if so[\"so_luong\"] < NGUONG_BAN_CHAM]\n    return top, cham\n\n\ndef in_bao_cao(top, cham, dong_loi):\n    print(\"=== BÁN CHẠY ===\")\n    for hang, (ma, so) in enumerate(top, start=1):\n        print(f\"{hang}. {ma}: {so['so_luong']} đơn vị, {so['doanh_thu']:,} đ\")\n    print(\"=== BÁN CHẬM ===\")\n    for ma in cham:\n        print(f\"- {ma}\")\n    if dong_loi:\n        print(f\"Bỏ qua {len(dong_loi)} dòng lỗi: {dong_loi}\")\n\n\ndef main():\n    if len(sys.argv) < 2:\n        print(\"Cách dùng: python3 bao_cao.py du_lieu.csv\")\n        sys.exit(1)\n    cac_dong, dong_loi = doc_du_lieu(sys.argv[1])\n    theo_hang = tong_hop(cac_dong)\n    top, cham = xep_hang(theo_hang)\n    in_bao_cao(top, cham, dong_loi)\n\n\nif __name__ == \"__main__\":\n    main()\n" },
      { title: "du_lieu.csv: dữ liệu thử", text: "ma_hang,loai,so_luong,don_gia\ncam,ban,10,30000\nCAM ,ban,5,30000\noi,ban,3,15000\ncam,tra_hang,2,30000\nxoai,ban,abc,45000\nbo,ban,8,60000\noi,Tra_hang,1,15000\n" }
    ],
    mistakes: [
      "Thấy script chạy không lỗi và kết quả trông hợp lý rồi dừng, không trace với dữ liệu cụ thể.",
      "Chỉ chuẩn hóa một cột (mã hàng) mà quên các cột chữ khác cũng dùng để so sánh.",
      "Hàm vừa tính toán vừa sửa dữ liệu đầu vào, làm kết quả phụ thuộc số lần chạy.",
      "Coi 'không có trong dữ liệu' là 'không quan trọng', bỏ sót đúng nhóm cần chú ý.",
      "Báo dòng lỗi ở cuối báo cáo, nơi người đọc dễ bỏ qua."
    ],
    quiz: [
      { q: "Vì sao dòng 'oi,Tra_hang,1' bị tính là bán?", options: ["Vì số lượng là 1", "Vì so sánh chuỗi phân biệt hoa thường: \"Tra_hang\" khác \"tra_hang\"", "Vì mã hàng viết thường", "Vì DictReader đọc sai"], answer: 1, explain: "Cột loai không được chuẩn hóa trước khi so sánh." },
      { q: "Gọi tong_hop hai lần trên cùng list cac_dong thì sao?", options: ["Kết quả giống nhau", "Lần hai báo lỗi", "Lần hai số dòng trả hàng bị đổi dấu lại, kết quả sai", "Lần hai rỗng"], answer: 2, explain: "Hàm sửa dong[\"so_luong\"] tại chỗ, nên dữ liệu đầu vào đã bị thay đổi sau lần chạy đầu." },
      { q: "defaultdict khác dict thường ở điểm nào?", options: ["Không cho thêm khóa", "Tự tạo giá trị ban đầu khi tra khóa chưa có", "Luôn sắp xếp khóa", "Chỉ chứa số"], answer: 1, explain: "Thay vì KeyError, nó gọi hàm tạo giá trị mặc định." },
      { q: "Vì sao enumerate dùng start=2?", options: ["Để bỏ qua 2 dòng đầu", "Để số dòng báo lỗi khớp với số dòng trong file, vì dòng 1 là tiêu đề", "Vì Python đếm từ 2", "Không có lý do"], answer: 1, explain: "Dòng dữ liệu đầu tiên là dòng 2 của file." }
    ]
  });

  LMS.addModule({
    id: "p2",
    code: "PY",
    title: "Đọc hiểu code Python",
    intro: "Môn đầu tiên của mục Code, theo nguyên tắc 80/20: 8 cụm kiến thức chiếm phần lớn code Python ngoài thực tế (cách máy chạy code, list và dict, if và for, hàm, import và method, lỗi, class và cách viết gọn, chiến lược đọc dự án), cộng một bài cuối đọc trọn một script thật. Kỹ năng xuyên suốt là trace: chạy code trong đầu và ghi lại giá trị biến. Học theo thứ tự PY.1 → PY.9; luôn đoán kết quả trước rồi mới chạy. Module C1, C2 trong tab Bài học là phần tra cứu nhanh; môn này là phần học sâu.",
    checked: "13/12/2026",
    sources: SOURCES,
    lessons: L
  });
})();
