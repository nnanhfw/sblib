/* Module C5 — Môi trường làm việc
   Nguồn kiểm tra ngày 19/11/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn. */
LMS.addModule({
  id: "c5",
  code: "C5",
  title: "Môi trường làm việc",
  intro: "Trước khi viết code là việc dựng máy để chạy code: mở terminal, gõ lệnh, cài công cụ (Node, Python, Firebase CLI), đặt biến môi trường, và biết làm gì khi lệnh báo \"command not found\". Module này viết cho máy Mac, vì đó là máy bạn đang dùng với Claude Code.",
  checked: "19/11/2026",

  sources: {
    "apple-zsh": { title: "Use zsh as the default shell on your Mac", publisher: "Apple Support", url: "https://support.apple.com/en-us/102360" },
    "apple-env": { title: "Use environment variables in Terminal on Mac", publisher: "Apple Support (Terminal User Guide)", url: "https://support.apple.com/guide/terminal/use-environment-variables-apd382cc5fa-4f58-4449-b20a-41c53c006f8f/mac" },
    "mdn-cli": { title: "Command line crash course", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line" },
    "zsh-params": { title: "Zsh Manual: Parameters Used By The Shell", publisher: "zsh.sourceforge.io", url: "https://zsh.sourceforge.io/Doc/Release/Parameters.html" },
    "brew": { title: "Homebrew", publisher: "brew.sh", url: "https://brew.sh/" },
    "npm-node": { title: "Downloading and installing Node.js and npm", publisher: "npm Docs", url: "https://docs.npmjs.com/downloading-and-installing-node-js-and-npm" },
    "fb-cli": { title: "Firebase CLI reference (cài đặt)", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/cli" },
    "fb-emu-install": { title: "Install, configure and integrate Local Emulator Suite", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/emulator-suite/install_and_configure" },
    "py-venv": { title: "venv: Creation of virtual environments", publisher: "Python Software Foundation", url: "https://docs.python.org/3/library/venv.html" }
  },

  lessons: [
    /* ---------------------------------------------------------------- C5.1 */
    {
      id: "c5-1",
      keypoints: [
        "Terminal là cửa sổ gõ lệnh; shell là chương trình hiểu lệnh. Từ macOS 10.15, shell mặc định là zsh.",
        "Một lệnh = tên lệnh + cờ (tùy chọn, bắt đầu bằng -) + tham số: ls -la src/. Tab để tự hoàn tất tên; mũi tên lên để gọi lại lệnh cũ; Ctrl+C để dừng lệnh đang chạy.",
        "Đường dẫn: tuyệt đối bắt đầu từ / (gốc); tương đối tính từ thư mục hiện tại; ~ là thư mục nhà, . là thư mục hiện tại, .. là thư mục cha.",
        "rm xóa vĩnh viễn, không qua thùng rác; sudo chạy với quyền quản trị; lệnh dạng curl ... | bash chạy script tải từ mạng: chỉ dùng khi nguồn là trang chính thức.",
        "Đọc kỹ lệnh trước khi bấm Enter, nhất là lệnh AI đề xuất: nó làm gì, ở thư mục nào, có xóa hoặc ghi đè không."
      ],
      title: "Terminal trên Mac: lệnh, đường dẫn, an toàn",
      minutes: 30,
      level: "Essential",
      prereq: [],
      sources: ["apple-zsh", "mdn-cli"],
      problem: "Mọi hướng dẫn cài đặt (Firebase emulator, Python, Git) đều bắt đầu bằng \"mở terminal và gõ…\". Claude Code cũng chạy lệnh trong terminal và xin bạn duyệt. Nếu không đọc được một dòng lệnh, bạn không biết mình đang duyệt cái gì.",
      concepts: [
        { term: "Terminal", vi: "Cửa sổ dòng lệnh", def: "Ứng dụng để gõ lệnh dạng chữ thay vì bấm chuột." },
        { term: "Shell (zsh, bash)", vi: "Trình thông dịch lệnh", def: "Chương trình đọc lệnh bạn gõ và chạy nó." },
        { term: "Working directory", vi: "Thư mục hiện tại", def: "Thư mục mà lệnh đang đứng; lệnh pwd in ra nó." },
        { term: "Absolute / Relative path", vi: "Đường dẫn tuyệt đối / tương đối", def: "Tính từ gốc / (tuyệt đối) hoặc từ thư mục hiện tại (tương đối)." },
        { term: "Flag / Option", vi: "Cờ / Tùy chọn", def: "Phần thêm sau tên lệnh, bắt đầu bằng - hoặc --, đổi cách lệnh chạy." },
        { term: "sudo", vi: "Chạy với quyền quản trị", def: "Chạy lệnh với quyền cao nhất trên máy; sai một lệnh là ảnh hưởng toàn máy." }
      ],
      body: `
<p>Terminal giống <strong>nói chuyện với thủ kho qua bộ đàm</strong> thay vì tự đi lấy hàng: bạn đọc đúng mã kệ và mệnh lệnh (\"lấy thùng ở kệ A3\"), thủ kho làm ngay, không hỏi lại. Nói nhầm \"đổ bỏ kệ A\" thì kệ A mất thật.</p>

<h3>Shell trên Mac</h3>
<p>Từ macOS 10.15, Mac dùng <strong>zsh</strong> làm shell mặc định cho đăng nhập và cửa sổ tương tác; macOS 10.14 trở về trước mặc định là bash [[apple-zsh]]. Phần lớn hướng dẫn trên mạng viết cho bash vẫn chạy trên zsh, trừ vài chỗ như tên file cấu hình.</p>

<h3>Đọc một dòng lệnh</h3>
<pre><code>ls -la src/
│   │   └── tham số: thư mục cần liệt kê
│   └────── cờ: -l chi tiết, -a gồm cả file ẩn
└────────── tên lệnh</code></pre>
<p>MDN giới thiệu terminal là giao diện chữ để ra lệnh cho máy, và các lệnh cơ bản: <code>pwd</code> (đang ở đâu), <code>ls</code> (có gì), <code>cd</code> (đi tới), <code>mkdir</code> (tạo thư mục), <code>cp</code>, <code>mv</code>, <code>rm</code>; nhiều lệnh nhận cờ để đổi cách chạy, và có thể nối lệnh bằng dấu <code>|</code> để đưa kết quả lệnh trước vào lệnh sau [[mdn-cli]]. Cú pháp nhanh có trong <a href=\"#bang-tra/terminal\">Bảng tra Terminal</a>.</p>

<h3>Đường dẫn</h3>
<div class="table-wrap"><table>
<thead><tr><th>Ký hiệu</th><th>Nghĩa</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td><code>/</code> ở đầu</td><td>Gốc ổ đĩa (đường dẫn tuyệt đối)</td><td><code>/Users/ten/app-don-hang</code></td></tr>
<tr><td><code>~</code></td><td>Thư mục nhà của bạn</td><td><code>~/app-don-hang</code></td></tr>
<tr><td><code>.</code></td><td>Thư mục hiện tại</td><td><code>./scripts/run.sh</code></td></tr>
<tr><td><code>..</code></td><td>Thư mục cha</td><td><code>cd ..</code></td></tr>
<tr><td>không có / ở đầu</td><td>Tương đối, tính từ thư mục hiện tại</td><td><code>src/app.js</code></td></tr>
</tbody></table></div>
<p>Tên có dấu cách phải đặt trong nháy: <code>cd \"Bao cao\"</code>. Tốt nhất đặt tên thư mục dự án không dấu, không cách.</p>

<h3>Lệnh nguy hiểm</h3>
<p>MDN lưu ý <code>rm</code> xóa vĩnh viễn, không đưa vào thùng rác, nên phải cẩn thận [[mdn-cli]]. Ngoài ra:</p>
<ul>
  <li><code>sudo</code>: chạy với quyền quản trị cả máy. Gần như không cần cho công việc hằng ngày; AI đề xuất sudo thì hỏi lại vì sao.</li>
  <li><code>curl ... | bash</code> hoặc <code>/bin/bash -c \"$(curl ...)\"</code>: tải một script từ mạng rồi chạy ngay. Homebrew và Firebase hướng dẫn cài theo cách này, nhưng chỉ chạy khi chép từ đúng trang chính thức.</li>
  <li><code>&gt;</code> ghi đè file; <code>mv</code> ghi đè file đích nếu trùng tên.</li>
</ul>

<div class="practice">
<h4>Thói quen an toàn</h4>
<ul>
  <li>Trước lệnh ghi, xóa: chạy <code>pwd</code> để chắc đang ở đúng thư mục.</li>
  <li>Dự án đặt trong <code>~/Projects/ten-du-an</code>, có Git; xóa nhầm còn khôi phục được những gì đã commit.</li>
  <li>Khi Claude Code xin chạy lệnh: đọc tên lệnh, cờ, đường dẫn. Không hiểu lệnh thì không duyệt; hỏi \"lệnh này làm gì, ghi vào đâu\".</li>
  <li>Lệnh chạy mãi không dừng (ví dụ <code>firebase emulators:start</code> là chạy liên tục có chủ đích): Ctrl+C để dừng.</li>
</ul>
</div>
`,
      example: `
<p><strong>Bài tập đọc: đoán mỗi lệnh làm gì, lệnh nào cần cẩn thận.</strong></p>
<pre><code>cd ~/Projects/app-don-hang
pwd
ls -la
mkdir backup
cp firestore.rules backup/firestore.rules.bak
rm -rf node_modules
sudo npm install -g firebase-tools</code></pre>
<p><em>Đáp án:</em> vào thư mục dự án app đơn hàng; in thư mục hiện tại (để chắc chắn); liệt kê mọi file kể cả file ẩn; tạo thư mục backup; chép file rules vào backup; <strong>xóa vĩnh viễn</strong> thư mục node_modules và mọi thứ bên trong (an toàn nếu đúng thư mục, vì cài lại được, nhưng gõ nhầm đường dẫn là mất thật); cài Firebase CLI bằng <strong>quyền quản trị</strong>: không nên, xem C5.2 về cách cài Node đúng để khỏi cần sudo.</p>
`,
      mistakes: [
        "Chạy lệnh xóa, ghi mà không kiểm tra đang ở thư mục nào.",
        "Duyệt lệnh Claude Code đề xuất mà không đọc.",
        "Dùng sudo để \"chữa\" lỗi quyền.",
        "Chép lệnh cài đặt từ blog không rõ nguồn.",
        "Đặt tên thư mục dự án có dấu, có khoảng trắng."
      ],
      quiz: [
        { q: "Shell mặc định trên macOS 10.15 trở về sau là gì?", options: ["bash", "zsh", "fish", "PowerShell"], answer: 1, explain: "Theo Apple Support." },
        { q: "rm file.txt làm gì?", options: ["Đưa vào thùng rác", "Xóa vĩnh viễn", "Đổi tên", "Ẩn file"], answer: 1, explain: "Không có hoàn tác." },
        { q: "~/app-don-hang/src là đường dẫn gì?", options: ["Thư mục src trong thư mục app-don-hang ở thư mục nhà của bạn", "Thư mục gốc", "Một file", "Thư mục tạm"], answer: 0, explain: "~ là thư mục nhà." }
      ]
    },

    /* ---------------------------------------------------------------- C5.2 */
    {
      id: "c5-2",
      keypoints: [
        "Biến môi trường là cặp tên=giá trị mà mọi lệnh trong phiên terminal đọc được. env để xem; export TEN=gia_tri để đặt; đóng cửa sổ là mất, muốn giữ thì ghi vào file khởi động của shell (zsh thường dùng ~/.zshrc).",
        "PATH là danh sách thư mục shell tìm lệnh. \"command not found\" thường do công cụ chưa cài, hoặc thư mục cài chưa nằm trong PATH, hoặc cửa sổ terminal cũ chưa nạp PATH mới.",
        "Cài công cụ: Homebrew cho phần mềm chung; Node + npm qua nvm (npm khuyến nghị, tránh lỗi quyền khi cài -g); Firebase CLI bằng npm install -g firebase-tools (cần Node 18+); emulator Firestore cần Java JDK 11+.",
        "Python: mỗi dự án một môi trường ảo (python3 -m venv .venv, source .venv/bin/activate); không commit .venv; ghi thư viện vào requirements.txt.",
        "Kiểm phiên bản sau mỗi lần cài: node -v, npm -v, firebase --version, java -version, python3 --version; which ten_lenh để xem lệnh nằm ở đâu."
      ],
      title: "PATH, biến môi trường và cài công cụ",
      minutes: 30,
      level: "Essential",
      prereq: ["c5-1"],
      sources: ["apple-env", "zsh-params", "brew", "npm-node", "fb-cli", "fb-emu-install", "py-venv"],
      templates: [
        { title: "Checklist dựng máy cho dự án app đơn hàng (emulator)", text: `Ngày: ____/____/______   Máy: Mac (Apple Silicon / Intel)

[ ] Homebrew:          brew --version
[ ] nvm + Node 18+:    node -v   (≥ 18)      npm -v
[ ] Java JDK 11+:      java -version
[ ] Firebase CLI:      npm install -g firebase-tools   →   firebase --version
[ ] Đăng nhập:         firebase login   →   firebase projects:list
[ ] Git:               git --version
[ ] Python (cho báo cáo): python3 --version
[ ] Trong thư mục app đơn hàng: firebase init emulators (chọn Firestore + Authentication)
[ ] Chạy thử:          firebase emulators:start   →   mở http://localhost:4000
[ ] App trỏ vào emulator khi chạy trên localhost (bài C0.5)
[ ] Không có lệnh nào dùng sudo

Lỗi gặp + cách sửa (nhật ký 4 dòng):
- Triệu chứng:
- Nguyên nhân gốc:
- Cách sửa:
- Cách phòng tránh:` }
      ],
      problem: "Bạn gõ firebase emulators:start và terminal trả về \"zsh: command not found: firebase\", dù vừa cài xong. Hoặc emulator báo thiếu Java. Đây là lớp lỗi \"môi trường\": code không sai, máy chưa được dựng đúng. Hiểu PATH và biến môi trường là tự gỡ được phần lớn lỗi này.",
      concepts: [
        { term: "Environment variable", vi: "Biến môi trường", def: "Cặp tên=giá trị mà các chương trình chạy trong phiên đọc được, ví dụ PATH, HOME." },
        { term: "PATH", vi: "Đường tìm lệnh", def: "Danh sách thư mục, ngăn bằng dấu hai chấm, shell tìm theo thứ tự khi bạn gõ một lệnh." },
        { term: "Shell startup file", vi: "File khởi động shell", def: "File shell chạy mỗi khi mở cửa sổ mới, nơi đặt biến môi trường lâu dài." },
        { term: "Package manager", vi: "Trình quản lý gói", def: "Công cụ cài, cập nhật, gỡ phần mềm: Homebrew, npm, pip." },
        { term: "Global install (-g)", vi: "Cài toàn máy", def: "Cài công cụ dòng lệnh dùng ở mọi thư mục, thay vì chỉ trong một dự án." },
        { term: "Version manager (nvm)", vi: "Trình quản lý phiên bản", def: "Cho phép cài và chuyển giữa nhiều phiên bản Node trong thư mục của bạn." }
      ],
      body: `
<p>PATH giống <strong>danh bạ các kệ hàng</strong> thủ kho mang theo: bạn gọi \"lấy firebase\", thủ kho lần lượt tìm ở kệ 1, kệ 2, kệ 3… Hàng có trong kho nhưng nằm ở kệ không có trong danh bạ thì thủ kho vẫn trả lời \"không có\". Đó là \"command not found\".</p>

<h3>Biến môi trường</h3>
<ul>
  <li>Xem tất cả: <code>env</code>. Đặt giá trị: dùng lệnh của shell gán tên với giá trị (với zsh/bash là <code>export TEN=gia_tri</code>) [[apple-env]].</li>
  <li>Biến đặt trong một cửa sổ <strong>mất khi đóng cửa sổ</strong>; muốn giữ qua các phiên phải đặt trong <strong>file khởi động của shell</strong> [[apple-env]]. Với zsh, file hay dùng là <code>~/.zshrc</code>.</li>
  <li>Xem một biến: <code>echo $PATH</code>, <code>echo $HOME</code>.</li>
</ul>

<h3>PATH</h3>
<p>Trong zsh, <code>path</code>/<code>PATH</code> là danh sách thư mục (ngăn bằng dấu hai chấm) để <strong>tìm lệnh</strong> [[zsh-params]]. Khi bạn gõ <code>firebase</code>, shell tìm file tên firebase trong từng thư mục đó theo thứ tự. Môi trường ảo Python hoạt động bằng chính cơ chế này: kích hoạt nó là <strong>thêm thư mục của nó lên đầu PATH</strong>, nên gõ <code>python</code> sẽ chạy Python của môi trường ảo [[py-venv]].</p>

<h3>Cài công cụ cho dự án của bạn</h3>
<div class="table-wrap"><table>
<thead><tr><th>Công cụ</th><th>Cài thế nào</th><th>Ghi chú từ nguồn</th></tr></thead>
<tbody>
<tr><td>Homebrew</td><td>Lệnh cài chép từ trang brew.sh</td><td>Trình quản lý gói; trên Mac Apple Silicon cài vào <code>/opt/homebrew</code>, Mac Intel vào <code>/usr/local</code>; <code>brew install</code> tạo liên kết để lệnh nằm trong PATH [[brew]]</td></tr>
<tr><td>Node.js + npm</td><td>Qua trình quản lý phiên bản như nvm</td><td>npm <strong>khuyến nghị mạnh</strong> dùng nvm; bộ cài Node có thể gây lỗi quyền khi cài gói toàn máy. Kiểm bằng <code>node -v</code>, <code>npm -v</code> [[npm-node]]</td></tr>
<tr><td>Firebase CLI</td><td><code>npm install -g firebase-tools</code></td><td>Cần Node.js 18 trở lên; sau đó <code>firebase login</code>, <code>firebase projects:list</code> để kiểm; cài -g lỗi thì có thể phải sửa quyền npm [[fb-cli]]</td></tr>
<tr><td>Java JDK</td><td>Bộ JDK (ví dụ qua Homebrew)</td><td>Emulator Suite cần JDK 11 trở lên [[fb-emu-install]]</td></tr>
<tr><td>Python</td><td>Có sẵn python3 hoặc cài qua Homebrew; mỗi dự án một <code>.venv</code></td><td><code>python -m venv .venv</code>, <code>source .venv/bin/activate</code>, <code>deactivate</code>; trong venv thì pip cài vào venv; <strong>không commit venv</strong>, coi nó là thứ xóa đi tạo lại được; ghi thư viện vào <code>requirements.txt</code> [[py-venv]]</td></tr>
</tbody></table></div>

<div class="practice">
<h4>Gỡ \"command not found\" theo quy trình</h4>
<ol>
  <li><strong>Đọc lỗi</strong>: tên lệnh có gõ đúng không (hoa thường)?</li>
  <li><strong>Đã cài chưa?</strong> <code>which firebase</code> không in gì nghĩa là shell không tìm thấy.</li>
  <li><strong>Cửa sổ cũ?</strong> Mở cửa sổ terminal mới (để nạp lại file khởi động), thử lại.</li>
  <li><strong>PATH có thư mục cài chưa?</strong> <code>echo $PATH</code>; so với nơi công cụ được cài (ví dụ thư mục của nvm, <code>/opt/homebrew/bin</code>).</li>
  <li><strong>Nhiều phiên bản chồng nhau?</strong> <code>which -a node</code> liệt kê mọi bản; bản đứng trước trong PATH thắng.</li>
</ol>
<p>Không \"chữa\" bằng sudo. Lỗi quyền khi cài npm toàn máy thường là dấu hiệu nên cài Node qua nvm.</p>
<h4>Biến môi trường và bí mật</h4>
<p>Khóa API, token đặt ở biến môi trường hoặc file <code>.env</code> nằm trong <code>.gitignore</code>, không viết vào code (B4.3, C3.2). Không đặt khóa trong <code>~/.zshrc</code> rồi chia sẻ file đó.</p>
</div>
`,
      example: `
<p><strong>Bài tập: đọc phiên terminal này và chẩn đoán.</strong></p>
<pre><code>% npm install -g firebase-tools
... added 600 packages ...
% firebase --version
zsh: command not found: firebase
% which npm
/Users/ten/.nvm/versions/node/v22.11.0/bin/npm
% echo $PATH
/usr/bin:/bin:/usr/sbin:/sbin</code></pre>
<p><em>Đáp án:</em> npm nằm trong thư mục của nvm, nghĩa là cài thành công vào đó; nhưng PATH <strong>không chứa</strong> thư mục <code>.../.nvm/versions/node/.../bin</code>, nên shell không thấy lệnh firebase. Nguyên nhân hay gặp: đây là cửa sổ cũ, hoặc dòng nạp nvm chưa có trong file khởi động <code>~/.zshrc</code>. Cách sửa: mở cửa sổ mới; nếu vẫn lỗi thì kiểm <code>~/.zshrc</code> có đoạn nạp nvm mà trình cài nvm thêm vào không.</p>
`,
      mistakes: [
        "Cài Node bằng bộ cài rồi dùng sudo npm install -g.",
        "Đặt biến bằng export trong một cửa sổ rồi thắc mắc vì sao cửa sổ khác không có.",
        "Commit thư mục .venv hoặc node_modules.",
        "Ghi khóa API vào ~/.zshrc hoặc vào code.",
        "Không kiểm phiên bản sau khi cài, mất thời gian gỡ lỗi sai chỗ."
      ],
      quiz: [
        { q: "\"zsh: command not found: firebase\" ngay sau khi cài thường do đâu?", options: ["Lỗi code app đơn hàng", "Thư mục chứa lệnh chưa có trong PATH hoặc cửa sổ terminal cũ", "Firebase bị sập", "Thiếu Java"], answer: 1, explain: "Shell tìm lệnh theo PATH." },
        { q: "Biến đặt bằng export trong một cửa sổ terminal tồn tại tới khi nào?", options: ["Mãi mãi", "Tới khi đóng cửa sổ đó", "Một ngày", "Tới khi khởi động lại Mac"], answer: 1, explain: "Muốn giữ thì ghi vào file khởi động của shell." },
        { q: "npm khuyến nghị cài Node.js thế nào?", options: ["Bộ cài .pkg rồi dùng sudo", "Qua trình quản lý phiên bản như nvm", "Tải từ blog", "Không cần Node"], answer: 1, explain: "Tránh lỗi quyền khi cài gói toàn máy." },
        { q: "Kích hoạt môi trường ảo Python làm gì với PATH?", options: ["Xóa PATH", "Thêm thư mục của venv lên đầu PATH", "Không đổi gì", "Thêm vào cuối PATH"], answer: 1, explain: "Theo tài liệu venv." }
      ]
    }
  ]
});
