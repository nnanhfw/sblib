/* Module C6 — Python thực hành
   Nguồn kiểm tra ngày 19/11/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn. */
LMS.addModule({
  id: "c6",
  code: "C6",
  title: "Python thực hành",
  intro: "C1 và C2.4 dạy đọc Python. C6 dạy tự viết: chạy script trong môi trường ảo, đọc ghi CSV/JSON/Excel, chia code thành hàm và module, gọi API, rồi ghép lại thành một script báo cáo hoàn chỉnh có log và bước đối chiếu. Mục tiêu cuối module: tự viết (có AI hỗ trợ nhưng hiểu từng dòng) một công cụ báo cáo chạy lại được mỗi tháng.",
  checked: "19/11/2026",

  sources: {
    "py-venv": { title: "venv: Creation of virtual environments", publisher: "Python Software Foundation", url: "https://docs.python.org/3/library/venv.html" },
    "pip-guide": { title: "pip User Guide: Requirements Files", publisher: "Python Packaging Authority", url: "https://pip.pypa.io/en/stable/user_guide/" },
    "py-io": { title: "Input and Output", publisher: "Python Software Foundation", url: "https://docs.python.org/3/tutorial/inputoutput.html" },
    "py-csv": { title: "csv: CSV File Reading and Writing", publisher: "Python Software Foundation", url: "https://docs.python.org/3/library/csv.html" },
    "py-json": { title: "json: JSON encoder and decoder", publisher: "Python Software Foundation", url: "https://docs.python.org/3/library/json.html" },
    "pd-readexcel": { title: "pandas.read_excel", publisher: "pandas (PyData)", url: "https://pandas.pydata.org/docs/reference/api/pandas.read_excel.html" },
    "pd-merge": { title: "pandas.DataFrame.merge", publisher: "pandas (PyData)", url: "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html" },
    "py-modules": { title: "Modules", publisher: "Python Software Foundation", url: "https://docs.python.org/3/tutorial/modules.html" },
    "py-logging": { title: "Logging HOWTO", publisher: "Python Software Foundation", url: "https://docs.python.org/3/howto/logging.html" },
    "py-errors": { title: "Errors and Exceptions", publisher: "Python Software Foundation", url: "https://docs.python.org/3/tutorial/errors.html" },
    "requests-qs": { title: "Requests: Quickstart", publisher: "Requests documentation", url: "https://requests.readthedocs.io/en/latest/user/quickstart/" },
    "py-float": { title: "Floating-Point Arithmetic: Issues and Limitations", publisher: "Python Software Foundation", url: "https://docs.python.org/3/tutorial/floatingpoint.html" }
  },

  lessons: [
    /* ---------------------------------------------------------------- C6.1 */
    {
      id: "c6-1",
      keypoints: [
        "Chạy script: python3 ten_file.py trong thư mục dự án; gõ python3 không kèm file để mở chế độ thử từng dòng (thoát bằng exit()).",
        "Mỗi dự án một môi trường ảo: python3 -m venv .venv → source .venv/bin/activate → pip install … → deactivate khi xong.",
        "Ghi thư viện vào requirements.txt (pip freeze > requirements.txt) để cài lại y hệt bằng pip install -r requirements.txt.",
        "Không commit .venv; coi nó là thứ xóa đi tạo lại được. Commit requirements.txt.",
        "Thư mục dự án chuẩn: data/ (đầu vào, không commit dữ liệu thật), output/, src/ hoặc file .py, requirements.txt, README.md, .gitignore."
      ],
      title: "Chạy Python: script, môi trường ảo, thư viện",
      minutes: 25,
      level: "Essential",
      prereq: ["c5-2", "c1-1"],
      sources: ["py-venv", "pip-guide"],
      templates: [
        { title: "Khung thư mục một dự án Python nhỏ", text: `bao-cao-ban-hang/
├── .gitignore          # .venv/  data/  output/  .env  __pycache__/
├── README.md           # chạy thế nào, đầu vào, đầu ra, ai phụ trách
├── requirements.txt    # pandas, openpyxl, requests (có phiên bản)
├── .env.example        # tên biến cần có, KHÔNG có giá trị thật
├── config.py           # đường dẫn, tên sheet, tham số
├── report.py           # chương trình chính
├── data/               # file đầu vào (đã ẩn danh khi thử)
└── output/             # file kết quả + log

Lần đầu trên máy mới:
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python report.py` }
      ],
      problem: "Bạn chép một script Python từ AI, chạy thì báo \"ModuleNotFoundError: No module named 'pandas'\". Cài xong trên máy bạn chạy được, sang máy kế toán lại không. Bài này dựng thói quen chạy Python đúng cách để script chạy được ở mọi máy.",
      concepts: [
        { term: "Interpreter", vi: "Trình thông dịch", def: "Chương trình python3 đọc và chạy code Python." },
        { term: "REPL", vi: "Chế độ tương tác", def: "Gõ từng dòng Python và thấy kết quả ngay." },
        { term: "Virtual environment", vi: "Môi trường ảo", def: "Thư mục riêng chứa Python và thư viện cho một dự án." },
        { term: "Package / Library", vi: "Gói / Thư viện", def: "Code người khác viết sẵn, cài bằng pip, ví dụ pandas, requests." },
        { term: "requirements.txt", vi: "Danh sách thư viện", def: "File liệt kê thư viện và phiên bản để cài lại y hệt." }
      ],
      body: `
<p>Môi trường ảo giống <strong>hộp đồ nghề riêng cho từng công trình</strong>: công trình A dùng bộ cờ lê cỡ này, công trình B cỡ khác. Để chung một hộp thì sớm muộn lấy nhầm. requirements.txt là <strong>danh sách đồ nghề</strong> dán trên nắp hộp, để ai cũng chuẩn bị đúng bộ.</p>

<h3>Môi trường ảo</h3>
<ul>
  <li><code>venv</code> tạo môi trường nhẹ, mỗi cái có <strong>bộ thư viện độc lập</strong>, mặc định tách khỏi thư viện của Python gốc [[py-venv]].</li>
  <li>Tạo: <code>python -m venv .venv</code>. Kích hoạt trên bash/zsh: <code>source .venv/bin/activate</code>; thoát: <code>deactivate</code> [[py-venv]].</li>
  <li>Khi đã kích hoạt, <code>pip</code> tự cài vào môi trường ảo mà không cần chỉ định [[py-venv]].</li>
  <li><strong>Không đưa vào Git</strong>; coi là thứ có thể xóa và tạo lại; không đặt code dự án bên trong; muốn tái tạo thì dùng requirements file [[py-venv]].</li>
</ul>
<p>Trên Mac, lệnh thường là <code>python3</code>; sau khi kích hoạt venv thì <code>python</code> và <code>pip</code> trỏ vào bản trong venv (C5.2).</p>

<h3>requirements.txt</h3>
<p>Requirements file liệt kê các gói cần cài để cài một lần bằng <code>python -m pip install -r requirements.txt</code>; thường dùng để giữ kết quả <code>python -m pip freeze &gt; requirements.txt</code> cho việc <strong>cài lặp lại y hệt</strong> [[pip-guide]].</p>
<pre><code># Lần đầu
python3 -m venv .venv
source .venv/bin/activate
python -m pip install pandas openpyxl requests
python -m pip freeze &gt; requirements.txt

# Máy khác / lần sau
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python report.py</code></pre>

<div class="practice">
<h4>Thói quen</h4>
<ul>
  <li>Thấy dấu <code>(.venv)</code> ở đầu dòng lệnh là đã kích hoạt; không thấy thì <code>pip install</code> có thể cài nhầm vào Python của máy.</li>
  <li><code>ModuleNotFoundError</code>: kiểm đã kích hoạt venv chưa, rồi mới cài lại.</li>
  <li>README ghi đúng 4 dòng chạy ở trên; người nhận bàn giao (hoặc chính bạn 6 tháng sau) làm theo được.</li>
  <li>Dữ liệu thật để ngoài repo; thư mục <code>data/</code> nằm trong .gitignore.</li>
</ul>
</div>
`,
      example: `
<p><strong>Tình huống: chẩn đoán.</strong></p>
<pre><code>% python3 report.py
ModuleNotFoundError: No module named 'pandas'
% pip install pandas
... Successfully installed pandas ...
% python3 report.py
ModuleNotFoundError: No module named 'pandas'</code></pre>
<p><em>Đáp án:</em> dòng lệnh không có <code>(.venv)</code>: venv chưa kích hoạt, nên <code>pip</code> và <code>python3</code> có thể là hai Python khác nhau trên máy. Sửa: <code>source .venv/bin/activate</code>, rồi <code>python -m pip install pandas</code> (gọi pip qua chính python đang dùng), rồi <code>python report.py</code>.</p>
`,
      mistakes: [
        "Cài thư viện khi chưa kích hoạt venv.",
        "Commit thư mục .venv.",
        "Không có requirements.txt; máy khác không chạy được.",
        "Để dữ liệu khách thật trong repo.",
        "Đặt code dự án bên trong .venv."
      ],
      quiz: [
        { q: "Kích hoạt môi trường ảo .venv trên Mac (zsh) bằng lệnh nào?", options: ["python .venv", "source .venv/bin/activate", "pip activate", "cd .venv"], answer: 1, explain: "Theo tài liệu venv." },
        { q: "Có nên commit thư mục .venv vào Git?", options: ["Có", "Không; dùng requirements.txt để tạo lại", "Chỉ khi repo private", "Chỉ file activate"], answer: 1, explain: "Venv không đưa vào version control." },
        { q: "pip freeze > requirements.txt dùng để làm gì?", options: ["Xóa thư viện", "Ghi lại thư viện và phiên bản để cài lại y hệt", "Cập nhật Python", "Tạo venv"], answer: 1, explain: "Repeatable installs." }
      ]
    },

    /* ---------------------------------------------------------------- C6.2 */
    {
      id: "c6-2",
      keypoints: [
        "CSV: mở file với newline='' và encoding rõ ràng; csv.DictReader đọc mỗi dòng thành dict theo dòng tiêu đề; mọi giá trị đọc ra là CHỮ, phải tự đổi sang số.",
        "JSON: json.load/json.dump cho file, json.loads/json.dumps cho chuỗi; ensure_ascii=False để giữ tiếng Việt dễ đọc; indent=2 để dễ đọc.",
        "Excel: pandas.read_excel (cần openpyxl cho .xlsx); dtype={\"ma\": str} để giữ mã dạng chữ.",
        "Ghi file kết quả vào output/, không ghi đè file nguồn; \"w\" xóa nội dung cũ.",
        "Đường dẫn: dùng pathlib.Path, không ghi cứng đường dẫn tới máy một người."
      ],
      title: "Đọc và ghi file: CSV, JSON, Excel",
      minutes: 30,
      level: "Essential",
      prereq: ["c6-1", "c1-5"],
      sources: ["py-csv", "py-json", "pd-readexcel", "py-io"],
      problem: "Dữ liệu của bạn đến từ khắp nơi: file Excel kế toán, CSV xuất từ app đơn hàng, JSON từ API. Mỗi định dạng có một bẫy riêng: CSV đọc ra toàn chữ, JSON làm tiếng Việt thành \\u1ea1, Excel làm mất số 0 đầu mã. Biết bẫy là tránh được lỗi số liệu ngay từ bước đọc.",
      concepts: [
        { term: "CSV", vi: "Giá trị ngăn bằng dấu phẩy", def: "File văn bản, mỗi dòng một bản ghi, các cột ngăn bằng dấu phẩy (hoặc dấu khác)." },
        { term: "Encoding (UTF-8)", vi: "Bảng mã", def: "Cách chuyển chữ thành byte; UTF-8 giữ được tiếng Việt." },
        { term: "Serialize / Deserialize", vi: "Chuyển sang chữ / Đọc từ chữ", def: "Đổi dữ liệu thành chuỗi JSON để lưu, và ngược lại." },
        { term: "dtype", vi: "Kiểu dữ liệu cột", def: "Kiểu pandas gán cho một cột: số, chữ, ngày…" },
        { term: "pathlib", vi: "Thư viện đường dẫn", def: "Cách làm việc với đường dẫn file độc lập hệ điều hành." }
      ],
      body: `
<p>Mỗi định dạng file giống <strong>một kiểu đóng gói hàng</strong>: thùng carton (CSV) gọn nhưng mọi thứ bên trong đều chỉ ghi nhãn chữ; hộp nhiều ngăn (JSON) giữ được cấu trúc lồng nhau; pallet có sẵn bảng phân loại (Excel). Mở sai cách thì hàng bị dồn lẫn.</p>

<h3>CSV</h3>
<ul>
  <li>Mỗi dòng đọc bằng <code>csv.reader</code> là một <strong>danh sách chuỗi</strong>; <strong>không tự đổi kiểu</strong> [[py-csv]]. \"25000\" vẫn là chữ cho tới khi bạn <code>int()</code>.</li>
  <li><code>csv.DictReader</code> biến mỗi dòng thành dict; không truyền tên cột thì lấy dòng đầu làm tên cột [[py-csv]].</li>
  <li>Luôn mở file với <code>newline=''</code>; không có thì xuống dòng trong ô có nháy bị đọc sai và có thể thừa ký tự khi ghi [[py-csv]].</li>
  <li>Mặc định đọc bằng UTF-8; file khác bảng mã thì truyền <code>encoding</code> khi mở [[py-csv]]. CSV xuất từ một số phần mềm có thể dùng bảng mã khác: thấy chữ Việt lỗi thì kiểm bảng mã.</li>
  <li><code>DictWriter</code> bắt buộc có <code>fieldnames</code>; dict có khóa lạ thì mặc định báo <code>ValueError</code> [[py-csv]].</li>
</ul>
<pre><code>import csv
from pathlib import Path

src = Path("data/don_hang.csv")
with src.open(newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))

for r in rows:
    r["qty"] = float(r["qty"])          # chữ → số
    r["price"] = int(r["price"])        # VND: số nguyên</code></pre>

<h3>JSON</h3>
<ul>
  <li><code>dump(obj, file)</code> ghi vào file, <code>dumps(obj)</code> trả chuỗi; <code>load(file)</code> đọc từ file, <code>loads(chuoi)</code> đọc từ chuỗi [[py-json]].</li>
  <li><code>ensure_ascii</code> mặc định <code>True</code>: mọi ký tự không phải ASCII bị đổi thành mã thoát (tiếng Việt thành \\uXXXX); đặt <code>False</code> để giữ nguyên [[py-json]].</li>
  <li><code>indent</code> số dương để xuống dòng, thụt lề cho dễ đọc [[py-json]].</li>
  <li>Không gọi <code>dump()</code> nhiều lần nối vào cùng một file: kết quả thành JSON không hợp lệ [[py-json]].</li>
</ul>
<pre><code>import json
with open("output/tong_hop.json", "w", encoding="utf-8") as f:
    json.dump(summary, f, ensure_ascii=False, indent=2)</code></pre>

<h3>Excel bằng pandas</h3>
<ul>
  <li>Với .xlsx, pandas dùng <code>openpyxl</code> (tài liệu ghi engine mặc định sẽ đổi trong phiên bản tương lai; có thể truyền <code>engine</code> rõ ràng); <code>sheet_name</code> mặc định 0 là sheet đầu tiên [[pd-readexcel]].</li>
  <li><code>dtype</code> chỉ định kiểu từng cột, ví dụ <code>dtype={\"Name\": str}</code>; không chỉ định thì pandas tự đoán [[pd-readexcel]].</li>
</ul>
<pre><code>import pandas as pd
df = pd.read_excel("data/ban_hang_t11.xlsx", sheet_name="BanHang",
                   dtype={"ma_khach": str, "ma_hang": str})</code></pre>

<h3>Mở file để ghi</h3>
<p><code>'w'</code> xóa file cùng tên có sẵn, <code>'a'</code> ghi nối; dùng <code>with</code> để file được đóng đúng [[py-io]].</p>

<div class="practice">
<h4>Bẫy dữ liệu thực tế</h4>
<ul>
  <li><strong>Mã có số 0 đầu</strong> (mã khách \"0123\"): nếu ô Excel lưu dạng số thì số 0 đã mất từ trong Excel; nếu lưu dạng chữ thì đọc với <code>dtype=str</code> để giữ.</li>
  <li><strong>Số tiền có dấu chấm phân cách</strong> (\"1.200.000\"): <code>int()</code> báo lỗi; bỏ dấu chấm trước khi đổi, và kiểm số dòng lỗi.</li>
  <li><strong>Ngày</strong>: kiểm cột ngày được đọc thành kiểu ngày hay chữ; lệch định dạng ngày/tháng là lỗi hay gặp.</li>
  <li>Sau khi đọc luôn in: số dòng, tên cột, kiểu cột (<code>df.dtypes</code>), tổng một cột tiền để so với nguồn.</li>
</ul>
</div>
`,
      example: `
<p><strong>Bài tập: script này có 4 vấn đề.</strong></p>
<pre><code>import csv, json
f = open("/Users/an/Desktop/don_hang.csv")
total = 0
for r in csv.DictReader(f):
    total = total + r["thanh_tien"]
json.dump({"tong": total, "ghi_chu": "Tháng 11"}, open("don_hang.csv", "w"))</code></pre>
<p><em>Đáp án:</em> (1) Đường dẫn ghi cứng tới máy một người. (2) Không <code>newline=''</code>, không <code>with</code>, không encoding. (3) <code>r[\"thanh_tien\"]</code> là chữ: <code>0 + \"25000\"</code> báo TypeError (Python không tự đổi). (4) Ghi JSON <strong>đè lên chính file CSV nguồn</strong> với chế độ \"w\"; và không <code>ensure_ascii=False</code> nên \"Tháng\" thành mã thoát.</p>
`,
      mistakes: [
        "Quên đổi chữ sang số sau khi đọc CSV.",
        "Mở CSV không có newline=''.",
        "Ghi JSON tiếng Việt với ensure_ascii mặc định.",
        "Đọc mã khách, mã hàng thành số, mất số 0 đầu.",
        "Ghi kết quả đè file nguồn."
      ],
      quiz: [
        { q: "csv.reader đọc ô \"25000\" thành kiểu gì?", options: ["int", "float", "str (chuỗi)", "Decimal"], answer: 2, explain: "No automatic data type conversion." },
        { q: "Vì sao mở CSV với newline=''?", options: ["Chạy nhanh hơn", "Để xuống dòng trong ô có nháy được đọc đúng, không thừa ký tự khi ghi", "Bắt buộc với UTF-8", "Không cần"], answer: 1, explain: "Theo tài liệu csv." },
        { q: "Muốn file JSON giữ chữ \"Tháng\" dễ đọc, dùng tham số nào?", options: ["indent=2", "ensure_ascii=False", "sort_keys=True", "encoding='ascii'"], answer: 1, explain: "ensure_ascii mặc định True sẽ thoát ký tự không phải ASCII." }
      ]
    },

    /* ---------------------------------------------------------------- C6.3 */
    {
      id: "c6-3",
      keypoints: [
        "Chia script thành hàm, mỗi hàm một việc: đọc → làm sạch → tính → kiểm tra → ghi. Đặt tên theo việc.",
        "Module là một file .py; import ten_file để dùng hàm của file khác.",
        "if __name__ == \"__main__\": main() — phần này chỉ chạy khi file được chạy trực tiếp, không chạy khi được import.",
        "Cấu hình (đường dẫn, tên sheet, tháng) gom ở một chỗ, không rải khắp code; secret lấy từ biến môi trường.",
        "logging thay print cho việc theo dõi: INFO khi chạy đúng, WARNING khi bất thường, ERROR khi không làm được việc; mức mặc định là WARNING."
      ],
      title: "Hàm, module và cấu trúc một script",
      minutes: 30,
      level: "Practical",
      prereq: ["c6-2", "c1-4"],
      sources: ["py-modules", "py-logging", "py-errors"],
      problem: "Script đầu tiên thường là 150 dòng chạy từ trên xuống, mọi thứ trộn lẫn. Tháng sau cần đổi tên sheet thì phải dò khắp file; chạy lỗi giữa chừng không biết hỏng ở bước nào. Cấu trúc tốt làm script dễ sửa, dễ thử từng phần và dễ bàn giao.",
      concepts: [
        { term: "Module", vi: "Mô-đun", def: "Một file .py chứa định nghĩa và câu lệnh Python." },
        { term: "import", vi: "Nhập", def: "Nạp một module để dùng hàm, biến trong đó." },
        { term: "__name__ == \"__main__\"", vi: "Điểm chạy chính", def: "Điều kiện đúng khi file được chạy trực tiếp, sai khi được import." },
        { term: "Logging", vi: "Ghi nhật ký", def: "Ghi lại sự kiện khi chương trình chạy, có mức độ nghiêm trọng." },
        { term: "Log level", vi: "Mức nhật ký", def: "DEBUG, INFO, WARNING, ERROR, CRITICAL theo mức tăng dần." }
      ],
      body: `
<p>Script không chia hàm giống <strong>bếp không chia khu</strong>: rửa, thái, nấu, bày đĩa cùng một chỗ. Chia thành từng khu (hàm) thì món hỏng là biết hỏng ở khu nào, và đổi người phụ bếp vẫn làm tiếp được.</p>

<h3>Module và import</h3>
<p>Module là file chứa định nghĩa và câu lệnh Python, tên module là tên file bỏ <code>.py</code>. <code>import fibo</code> chỉ thêm tên <code>fibo</code>, gọi hàm bằng <code>fibo.fib(...)</code>; module chỉ được import một lần mỗi phiên chạy [[py-modules]].</p>

<h3>Điểm chạy chính</h3>
<p>Khi file chạy như script, Python đặt <code>__name__</code> là <code>\"__main__\"</code>; khi được import, <code>__name__</code> là tên module. Nhờ vậy phần trong <code>if __name__ == \"__main__\":</code> chỉ chạy khi file là file chính, và cùng một file vừa là thư viện vừa là script [[py-modules]].</p>

<h3>Ghi nhật ký</h3>
<ul>
  <li><code>print()</code> để hiện kết quả thông thường cho người dùng; theo dõi trạng thái và điều tra lỗi thì dùng logger: <code>info()</code>, <code>debug()</code> khi cần chi tiết; lỗi thì ném exception, hoặc <code>error()</code>/<code>exception()</code> khi xử lý lỗi mà không ném tiếp [[py-logging]].</li>
  <li>Mức tăng dần: DEBUG, INFO, WARNING, ERROR, CRITICAL; <strong>mặc định là WARNING</strong>, nên <code>info()</code> không hiện nếu chưa cấu hình [[py-logging]].</li>
  <li><code>logging.basicConfig(filename=..., encoding='utf-8', level=logging.INFO)</code> để ghi ra file; phải gọi <strong>trước</strong> mọi lệnh log; mặc định ghi nối vào file [[py-logging]].</li>
</ul>

<h3>Bắt lỗi đúng chỗ</h3>
<p>Bắt lỗi cụ thể nhất có thể, để lỗi không lường trước đi tiếp ra ngoài [[py-errors]]. Trong script báo cáo: bắt lỗi thiếu file để báo rõ ràng; không bọc cả chương trình trong <code>except: pass</code>.</p>

<pre><code>import logging
from pathlib import Path
import pandas as pd

log = logging.getLogger(__name__)

DATA = Path("data")
OUT = Path("output")

def load_sales(month: str) -&gt; pd.DataFrame:
    path = DATA / f"ban_hang_{month}.xlsx"
    df = pd.read_excel(path, dtype={"ma_hang": str, "ma_khach": str})
    log.info("Đọc %s: %d dòng", path.name, len(df))
    return df

def clean(df: pd.DataFrame) -&gt; pd.DataFrame:
    before = len(df)
    df = df.dropna(subset=["ma_hang", "so_luong"])
    if len(df) &lt; before:
        log.warning("Bỏ %d dòng thiếu mã hàng hoặc số lượng", before - len(df))
    return df

def main(month: str) -&gt; None:
    OUT.mkdir(exist_ok=True)
    df = clean(load_sales(month))
    # ... tính, kiểm tra, ghi (C6.5)

if __name__ == "__main__":
    logging.basicConfig(filename="output/report.log", encoding="utf-8",
                        level=logging.INFO,
                        format="%(asctime)s %(levelname)s %(message)s")
    main("2026-11")</code></pre>

<div class="practice">
<h4>Quy tắc chia hàm</h4>
<ul>
  <li>Hàm <strong>đọc</strong> chỉ đọc; hàm <strong>tính</strong> không đọc ghi file (dễ thử bằng dữ liệu nhỏ); hàm <strong>ghi</strong> chỉ ghi.</li>
  <li>Mỗi hàm có tên động từ + đối tượng: <code>load_sales</code>, <code>summarize_by_group</code>, <code>check_totals</code>.</li>
  <li>Hàm dài quá một màn hình là dấu hiệu nên tách.</li>
  <li>Dùng chú thích kiểu (<code>month: str</code>, <code>-&gt; pd.DataFrame</code>) để người đọc và AI biết hàm nhận và trả gì.</li>
</ul>
</div>
`,
      example: `
<p><strong>Bài tập: file utils.py có đoạn dưới. Khi report.py chạy \"import utils\", chuyện gì xảy ra?</strong></p>
<pre><code># utils.py
def to_int_vnd(s):
    return int(str(s).replace(".", "").strip())

print(to_int_vnd("1.200.000"))
delete_old_outputs()</code></pre>
<p><em>Đáp án:</em> mọi câu lệnh ở cấp ngoài cùng của module <strong>chạy ngay khi import</strong>: in 1200000 và gọi <code>delete_old_outputs()</code> (xóa file!) mỗi lần report.py import utils. Sửa: đưa phần chạy thử vào <code>if __name__ == \"__main__\":</code>.</p>
`,
      mistakes: [
        "Viết toàn bộ script ở cấp ngoài cùng, không có hàm.",
        "Để lệnh chạy (xóa, ghi) ở cấp ngoài cùng của module được import.",
        "Dùng print để theo dõi script chạy định kỳ; không có file log.",
        "Gọi log.info nhưng không cấu hình level, không thấy gì.",
        "Rải đường dẫn, tên sheet khắp code."
      ],
      quiz: [
        { q: "Phần trong if __name__ == \"__main__\": chạy khi nào?", options: ["Mọi lúc", "Chỉ khi file được chạy trực tiếp, không khi được import", "Chỉ khi import", "Không bao giờ"], answer: 1, explain: "Theo Python tutorial Modules." },
        { q: "Mức log mặc định của module logging?", options: ["DEBUG", "INFO", "WARNING", "ERROR"], answer: 2, explain: "Vì vậy info() không hiện nếu chưa cấu hình." },
        { q: "Báo \"bỏ 3 dòng thiếu mã hàng\" khi script vẫn chạy tiếp nên dùng mức nào?", options: ["DEBUG", "WARNING", "CRITICAL", "print"], answer: 1, explain: "Điều bất thường nhưng phần mềm vẫn làm được việc." }
      ]
    },

    /* ---------------------------------------------------------------- C6.4 */
    {
      id: "c6-4",
      keypoints: [
        "requests.get(url, params=..., headers=..., timeout=...) gọi API; luôn đặt timeout, thiếu timeout thì chương trình có thể treo mãi.",
        "Kiểm thành công bằng r.raise_for_status() hoặc r.status_code trước khi r.json(); r.json() chạy được không có nghĩa là request thành công.",
        "Bắt lỗi theo loại: Timeout, HTTPError, rồi RequestException (lớp gốc của mọi lỗi requests).",
        "Khóa API lấy từ biến môi trường (os.environ), không ghi trong code; không log khóa.",
        "Gọi nhiều lần: thử lại có giới hạn, có giãn cách; tôn trọng giới hạn tốc độ của API (A3.3)."
      ],
      title: "Gọi API bằng Python",
      minutes: 30,
      level: "Practical",
      prereq: ["c6-3", "b1-1"],
      sources: ["requests-qs"],
      problem: "Lấy tỷ giá, lấy dữ liệu từ dịch vụ bán hàng, đăng bài qua API Facebook, gọi AI: tất cả là gọi API. Code gọi API viết vội thường thiếu ba thứ: timeout, kiểm lỗi HTTP, và giữ khóa an toàn. Thiếu một trong ba là script treo, hiểu sai dữ liệu lỗi thành dữ liệu thật, hoặc lộ khóa.",
      concepts: [
        { term: "requests", vi: "Thư viện HTTP", def: "Thư viện Python phổ biến để gửi request HTTP." },
        { term: "Query parameters", vi: "Tham số truy vấn", def: "Phần ?key=value trên URL, truyền qua params=." },
        { term: "Header", vi: "Phần đầu request", def: "Thông tin kèm request như khóa xác thực, kiểu nội dung." },
        { term: "Timeout", vi: "Thời gian chờ tối đa", def: "Số giây chờ server phản hồi trước khi bỏ cuộc." },
        { term: "Status code", vi: "Mã trạng thái", def: "Số server trả về: 2xx thành công, 4xx lỗi phía gửi, 5xx lỗi server." }
      ],
      body: `
<p>Gọi API giống <strong>gọi điện đặt hàng nhà cung cấp</strong>: nói rõ cần gì (tham số), xưng danh (header có khóa), và không cầm máy chờ mãi khi bên kia không nhấc (timeout). Bên kia trả lời \"hết hàng\" thì đó là câu trả lời lỗi, không phải đơn hàng.</p>

<h3>Gửi request</h3>
<ul>
  <li>Tham số truy vấn truyền bằng dict qua <code>params=</code>; khóa có giá trị <code>None</code> sẽ không được thêm vào URL [[requests-qs]].</li>
  <li>Header truyền bằng dict qua <code>headers=</code> [[requests-qs]].</li>
  <li><strong>Timeout</strong>: tài liệu nói gần như mọi code chạy thật nên dùng tham số này ở gần như mọi request; không có thì chương trình có thể <strong>treo vô thời hạn</strong>; requests mặc định không tự hết giờ. Timeout là thời gian chờ server gửi dữ liệu, không phải tổng thời gian tải [[requests-qs]].</li>
</ul>

<h3>Kiểm kết quả</h3>
<ul>
  <li><code>r.json()</code> chạy được <strong>không có nghĩa là request thành công</strong>: có server trả JSON mô tả lỗi kèm mã 500. Kiểm bằng <code>r.raise_for_status()</code> hoặc so <code>r.status_code</code> [[requests-qs]].</li>
  <li><code>r.json()</code> báo lỗi khi nội dung không phải JSON hợp lệ (ví dụ phản hồi 204 không có nội dung) [[requests-qs]].</li>
  <li>Mọi lỗi requests chủ động ném ra đều kế thừa <code>requests.exceptions.RequestException</code> [[requests-qs]].</li>
</ul>

<pre><code>import os, logging, requests

log = logging.getLogger(__name__)
API_URL = "https://api.example.com/v1/orders"     # minh họa
API_KEY = os.environ["SHOP_API_KEY"]               # đặt trong biến môi trường

def fetch_orders(day: str) -&gt; list[dict]:
    try:
        r = requests.get(API_URL,
                         params={"date": day},
                         headers={"Authorization": "Bearer " + API_KEY},
                         timeout=15)
        r.raise_for_status()
        data = r.json()
    except requests.exceptions.Timeout:
        log.error("API không phản hồi kịp cho ngày %s", day)
        raise
    except requests.exceptions.HTTPError:
        log.error("API trả lỗi %s cho ngày %s", r.status_code, day)
        raise
    log.info("Lấy %d đơn ngày %s", len(data), day)
    return data</code></pre>
<p>Ghi chú: <code>os.environ[\"SHOP_API_KEY\"]</code> báo <code>KeyError</code> nếu chưa đặt biến, tốt hơn là chạy tiếp với khóa rỗng. Log ghi mã trạng thái và ngày, <strong>không ghi khóa</strong>.</p>

<div class="practice">
<h4>Trước khi gọi API thật</h4>
<ul>
  <li>Đọc tài liệu API: xác thực thế nào, giới hạn số lần gọi, phân trang (B6.3), mã lỗi.</li>
  <li>Thử với tài khoản, dữ liệu thử nếu API có môi trường sandbox.</li>
  <li>Thử lại có giới hạn và giãn cách với lỗi tạm thời (5xx, hết giờ); không thử lại với 4xx (sai yêu cầu, sai khóa) (A3.3).</li>
  <li>API ghi dữ liệu (tạo đơn, đăng bài): chống gửi trùng khi thử lại (B7.4).</li>
  <li>Lưu phản hồi thô của vài lần gọi vào file để đối chiếu khi số liệu lạ.</li>
</ul>
</div>
`,
      example: `
<p><strong>Bài tập: tìm 4 vấn đề.</strong></p>
<pre><code>import requests
r = requests.get("https://api.example.com/v1/orders?key=sk_live_8f2a...&amp;date=2026-11-18")
orders = r.json()
print("Lấy được", len(orders), "đơn")</code></pre>
<p><em>Đáp án:</em> (1) <strong>Khóa API ghi thẳng trong code và trên URL</strong>: lộ trong code, trong lịch sử, có thể trong log server; thu hồi khóa. (2) Không có <code>timeout</code>: có thể treo mãi. (3) Không kiểm mã trạng thái: nếu API trả lỗi dạng JSON, <code>len(orders)</code> đếm số trường của thông báo lỗi và in ra như thể là số đơn. (4) Tham số ghép tay vào URL thay vì <code>params=</code>.</p>
`,
      mistakes: [
        "Gọi API không có timeout.",
        "Gọi r.json() mà không kiểm mã trạng thái.",
        "Ghi khóa API trong code hoặc in ra log.",
        "Thử lại vô hạn, hoặc thử lại cả lỗi 4xx.",
        "Bắt mọi lỗi rồi bỏ qua, dữ liệu thiếu mà không ai biết."
      ],
      quiz: [
        { q: "Không đặt timeout cho requests.get thì sao?", options: ["Tự hết giờ sau 30 giây", "Có thể treo vô thời hạn", "Báo lỗi ngay", "Không ảnh hưởng"], answer: 1, explain: "Requests do not time out unless a timeout is set." },
        { q: "r.json() chạy thành công nghĩa là gì?", options: ["Request chắc chắn thành công", "Chỉ là nội dung đọc được dạng JSON; vẫn phải kiểm mã trạng thái", "Server không lỗi", "Có dữ liệu"], answer: 1, explain: "Theo Quickstart." },
        { q: "Khóa API nên để ở đâu?", options: ["Trong code", "Trên URL", "Biến môi trường hoặc file .env không commit", "Trong log"], answer: 2, explain: "B4.3, C3.2." }
      ]
    },

    /* ---------------------------------------------------------------- C6.5 */
    {
      id: "c6-5",
      keypoints: [
        "Một script báo cáo hoàn chỉnh: đọc → kiểm đầu vào → làm sạch (có log số dòng bỏ) → nối bảng có kiểm → tính → ĐỐI CHIẾU → ghi output/ → log.",
        "Nối danh mục bằng merge(how=\"left\", validate=\"many_to_one\", indicator=True): khóa danh mục trùng thì báo lỗi; dòng không khớp có nhãn left_only để liệt kê.",
        "Bước đối chiếu bắt buộc: tổng sau xử lý = tổng nguồn (trừ phần đã ghi rõ lý do loại); lệch thì dừng, không ghi báo cáo.",
        "Tiền VND tính bằng số nguyên; nếu có phần trăm lẻ thì làm tròn một lần ở bước quy định.",
        "Chạy song song với cách làm cũ 1–2 kỳ và so kết quả trước khi thay quy trình cũ."
      ],
      title: "Dự án nhỏ: script báo cáo hoàn chỉnh",
      minutes: 30,
      level: "Practical",
      prereq: ["c6-2", "c6-3", "c2-4", "b7-5"],
      sources: ["pd-merge", "py-logging", "py-float"],
      problem: "Ghép mọi thứ của module thành một công cụ thật: báo cáo doanh thu theo nhóm hàng mỗi tháng từ file bán hàng và danh mục. Đây là loại việc bạn đang làm bằng tay, và cũng là dự án portfolio rõ ràng nhất: \"giảm thời gian làm báo cáo từ X xuống Y, có bước đối chiếu tự động\".",
      concepts: [
        { term: "Pipeline", vi: "Chuỗi xử lý", def: "Các bước nối tiếp từ dữ liệu thô tới kết quả." },
        { term: "Validation", vi: "Kiểm tra hợp lệ", def: "Kiểm đầu vào và kết quả trung gian đúng giả định trước khi đi tiếp." },
        { term: "Reconciliation", vi: "Đối chiếu", def: "So tổng giữa nguồn và kết quả để phát hiện mất hoặc thừa dữ liệu." },
        { term: "Fail fast", vi: "Dừng sớm khi sai", def: "Phát hiện sai thì dừng và báo rõ, không chạy tiếp ra kết quả sai." }
      ],
      body: `
<p>Script báo cáo tốt giống <strong>quy trình kiểm hàng có phiếu</strong>: mỗi khâu ghi số lượng vào, số lượng ra; cuối ngày cộng lại phải khớp, không khớp thì dừng xuất kho và tìm chỗ hụt.</p>

<h3>Nối bảng có kiểm</h3>
<p>Theo tài liệu pandas [[pd-merge]]:</p>
<ul>
  <li><code>how</code> mặc định là <code>'inner'</code>: dòng không khớp bị bỏ không báo.</li>
  <li><code>validate</code> kiểm tính duy nhất của khóa nối: <code>\"many_to_one\"</code> kiểm khóa ở bảng bên phải là duy nhất (danh mục không trùng mã).</li>
  <li><code>indicator=True</code> thêm cột <code>_merge</code> với giá trị <code>left_only</code>, <code>right_only</code>, <code>both</code> cho biết nguồn của từng dòng.</li>
</ul>

<h3>Ghi log và số tiền</h3>
<p>Ghi log ra file với <code>basicConfig</code> trước mọi lệnh log; mặc định ghi nối, <code>filemode='w'</code> để mỗi lần chạy bắt đầu file mới [[py-logging]]. Số thực không chính xác tuyệt đối; cần chính xác kiểu kế toán thì có <code>decimal</code> [[py-float]]. Với VND, giữ thành tiền là số nguyên.</p>

<h3>Script hoàn chỉnh</h3>
<pre><code>"""Báo cáo doanh thu theo nhóm hàng một tháng.
Chạy: python report.py 2026-11
Đầu vào: data/ban_hang_YYYY-MM.xlsx (sheet BanHang), data/danh_muc.xlsx
Đầu ra: output/bao_cao_YYYY-MM.xlsx, output/report.log
"""
import sys, logging
from pathlib import Path
import pandas as pd

log = logging.getLogger("report")
DATA, OUT = Path("data"), Path("output")
REQUIRED = ["ngay", "ma_hang", "so_luong", "don_gia", "trang_thai"]


def load(month: str) -&gt; tuple[pd.DataFrame, pd.DataFrame]:
    sales = pd.read_excel(DATA / f"ban_hang_{month}.xlsx", sheet_name="BanHang",
                          dtype={"ma_hang": str})
    catalog = pd.read_excel(DATA / "danh_muc.xlsx", dtype={"ma_hang": str})
    missing = [c for c in REQUIRED if c not in sales.columns]
    if missing:
        raise ValueError(f"File bán hàng thiếu cột: {missing}")
    log.info("Đọc %d dòng bán hàng, %d mã danh mục", len(sales), len(catalog))
    return sales, catalog


def clean(sales: pd.DataFrame) -&gt; pd.DataFrame:
    n0 = len(sales)
    sales = sales[sales["trang_thai"] == "posted"]                 # bỏ chứng từ hủy
    log.info("Bỏ %d dòng không ở trạng thái posted", n0 - len(sales))
    n1 = len(sales)
    sales = sales.dropna(subset=["ma_hang", "so_luong", "don_gia"])
    if len(sales) &lt; n1:
        log.warning("Bỏ %d dòng thiếu mã/số lượng/đơn giá", n1 - len(sales))
    sales = sales.assign(
        thanh_tien=(sales["so_luong"] * sales["don_gia"]).round(0).astype("int64"))
    return sales


def join_catalog(sales: pd.DataFrame, catalog: pd.DataFrame) -&gt; pd.DataFrame:
    merged = sales.merge(catalog[["ma_hang", "nhom_hang"]], on="ma_hang",
                         how="left", validate="many_to_one", indicator=True)
    unmatched = merged[merged["_merge"] == "left_only"]
    if len(unmatched):
        log.warning("%d dòng có mã chưa có trong danh mục: %s", len(unmatched),
                    sorted(unmatched["ma_hang"].unique())[:20])
        merged["nhom_hang"] = merged["nhom_hang"].fillna("CHUA_PHAN_NHOM")
    return merged.drop(columns="_merge")


def summarize(df: pd.DataFrame) -&gt; pd.DataFrame:
    return (df.groupby("nhom_hang", as_index=False)
              .agg(so_luong=("so_luong", "sum"), doanh_thu=("thanh_tien", "sum"))
              .sort_values("doanh_thu", ascending=False))


def reconcile(detail: pd.DataFrame, summary: pd.DataFrame) -&gt; None:
    a, b = int(detail["thanh_tien"].sum()), int(summary["doanh_thu"].sum())
    if a != b:
        raise ValueError(f"Lệch tổng: chi tiết {a:,} khác tổng hợp {b:,}")
    log.info("Đối chiếu khớp: %s đồng", f"{a:,}")


def main(month: str) -&gt; None:
    sales, catalog = load(month)
    detail = join_catalog(clean(sales), catalog)
    summary = summarize(detail)
    reconcile(detail, summary)
    out = OUT / f"bao_cao_{month}.xlsx"
    with pd.ExcelWriter(out) as w:
        summary.to_excel(w, sheet_name="TongHop", index=False)
        detail.to_excel(w, sheet_name="ChiTiet", index=False)
    log.info("Ghi %s", out)


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    logging.basicConfig(filename=OUT / "report.log", filemode="w", encoding="utf-8",
                        level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
    month = sys.argv[1] if len(sys.argv) &gt; 1 else input("Tháng (YYYY-MM): ")
    try:
        main(month)
        print("Xong. Xem output/ và output/report.log")
    except Exception:
        log.exception("Dừng vì lỗi")
        print("Có lỗi, xem output/report.log")
        sys.exit(1)</code></pre>

<div class="practice">
<h4>Đọc lại script theo C3.3 trước khi dùng thật</h4>
<ul>
  <li>Đầu vào nào bị bỏ, có log số dòng không? (clean: chứng từ không posted, dòng thiếu dữ liệu.)</li>
  <li>Nối bảng có thể mất hay nhân dòng không? (left + validate + indicator.)</li>
  <li>Có bước dừng khi lệch không? (reconcile.) Nên thêm: tổng của file nguồn từ hệ thống bán hàng (con số kế toán đang có) để so.</li>
  <li>Có ghi đè gì không? (chỉ ghi vào output/.)</li>
  <li>Làm tròn thành tiền: ở đây làm tròn từng dòng về đồng; kiểm khớp với cách làm tròn kế toán đang dùng.</li>
</ul>
<h4>Đưa vào dùng</h4>
<ol>
  <li>Chạy với dữ liệu đã ẩn danh, so kết quả với báo cáo làm tay tháng trước.</li>
  <li>Chạy song song 1–2 tháng với cách cũ; mọi chênh lệch ghi vào nhật ký.</li>
  <li>Khớp hết mới thay quy trình cũ; viết README và cách chạy cho người thứ hai.</li>
  <li>Ghi số đo: thời gian làm tay trước đây, thời gian chạy script; đây là bằng chứng cho portfolio.</li>
</ol>
</div>
`,
      example: `
<p><strong>Bài tập: chạy script, log có các dòng sau. Bạn làm gì tiếp?</strong></p>
<pre><code>INFO Đọc 8412 dòng bán hàng, 356 mã danh mục
INFO Bỏ 37 dòng không ở trạng thái posted
WARNING Bỏ 5 dòng thiếu mã/số lượng/đơn giá
WARNING 12 dòng có mã chưa có trong danh mục: ['BUOI-DB', 'CAM-CANH-2', ...]
INFO Đối chiếu khớp: 1,284,560,000 đồng</code></pre>
<p><em>Đáp án:</em> \"Đối chiếu khớp\" chỉ chứng minh tổng hợp khớp chi tiết <em>sau khi lọc</em>. Việc cần làm: (1) mở 5 dòng thiếu dữ liệu ở file nguồn, sửa nguồn hoặc ghi lý do; (2) thêm 12 mã mới vào danh mục rồi chạy lại để không còn nhóm CHUA_PHAN_NHOM; (3) so 1.284.560.000 với tổng doanh thu tháng trên phần mềm bán hàng/kế toán, trừ đúng phần chứng từ hủy.</p>
`,
      mistakes: [
        "Chỉ đối chiếu nội bộ (tổng hợp = chi tiết) mà không so với số nguồn của hệ thống.",
        "merge mặc định inner, mất dòng không báo.",
        "Không log số dòng bị bỏ ở mỗi bước.",
        "Ghi báo cáo dù đối chiếu lệch.",
        "Thay quy trình cũ ngay sau lần chạy đầu tiên."
      ],
      quiz: [
        { q: "validate=\"many_to_one\" trong merge kiểm gì?", options: ["Bảng trái không trùng khóa", "Khóa ở bảng bên phải là duy nhất", "Hai bảng cùng số dòng", "Không kiểm gì"], answer: 1, explain: "check if merge keys are unique in right dataset." },
        { q: "Cột _merge có giá trị left_only nghĩa là gì?", options: ["Dòng chỉ có ở bảng phải", "Mã ở dòng đó chỉ có ở bảng trái (không tìm thấy trong danh mục)", "Dòng bị trùng", "Lỗi"], answer: 1, explain: "indicator=True." },
        { q: "Đối chiếu lệch tổng thì script nên làm gì?", options: ["Vẫn ghi báo cáo", "Dừng, báo lỗi rõ ràng, không ghi báo cáo", "Làm tròn cho khớp", "Bỏ qua"], answer: 1, explain: "Fail fast." }
      ]
    }
  ]
});
