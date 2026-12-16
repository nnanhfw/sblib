/* Module B4 — Quản lý mã nguồn
   Nguồn kiểm tra ngày 18/11/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn. */
LMS.addModule({
  id: "b4",
  code: "B4",
  title: "Quản lý mã nguồn",
  intro: "Code do AI viết càng nhanh thì càng cần quản lý chặt: biết thay đổi gì, lúc nào, quay lại được, không lộ bí mật, có bản sao lưu, và không ai xóa được dấu vết. Module này gồm Git, cách chia thư mục và file, quản lý secrets, sao lưu – khôi phục, và soft delete cùng audit trail cho dữ liệu.",
  checked: "18/11/2026",

  sources: {
    "git-what": { title: "Pro Git: What is Git?", publisher: "git-scm.com (Scott Chacon, Ben Straub)", url: "https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F" },
    "git-branch": { title: "Pro Git: Basic Branching and Merging", publisher: "git-scm.com", url: "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging" },
    "gh-pr": { title: "About pull requests", publisher: "GitHub Docs", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests" },
    "conv-commits": { title: "Conventional Commits 1.0.0", publisher: "conventionalcommits.org", url: "https://www.conventionalcommits.org/en/v1.0.0/" },
    "12f-config": { title: "The Twelve-Factor App: III. Config", publisher: "12factor.net", url: "https://12factor.net/config" },
    "gitignore": { title: "gitignore documentation", publisher: "git-scm.com", url: "https://git-scm.com/docs/gitignore" },
    "gh-sensitive": { title: "Removing sensitive data from a repository", publisher: "GitHub Docs", url: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository" },
    "gh-push": { title: "About push protection", publisher: "GitHub Docs", url: "https://docs.github.com/en/code-security/secret-scanning/introduction/about-push-protection" },
    "fb-apikeys": { title: "Learn about using and managing API keys for Firebase", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/projects/api-keys" },
    "epa-321": { title: "Backup systems are necessary (hướng dẫn an ninh mạng)", publisher: "U.S. Environmental Protection Agency", url: "https://www.epa.gov/system/files/documents/2024-07/backup-systems-necessary_0.pdf" },
    "nist-rpo": { title: "Glossary: recovery point objective", publisher: "NIST CSRC", url: "https://csrc.nist.gov/glossary/term/recovery_point_objective" },
    "nist-rto": { title: "Glossary: recovery time objective", publisher: "NIST CSRC", url: "https://csrc.nist.gov/glossary/term/recovery_time_objective" },
    "fs-backups": { title: "Back up and restore data (scheduled backups)", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/firestore/backups" },
    "fs-rules": { title: "Structuring Cloud Firestore Security Rules", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/firestore/security/rules-structure" },
    "owasp-log": { title: "Logging Cheat Sheet", publisher: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html" },
    "nist-audit": { title: "Glossary: audit trail", publisher: "NIST CSRC", url: "https://csrc.nist.gov/glossary/term/audit_trail" }
  },

  lessons: [
    /* ---------------------------------------------------------------- B4.1 */
    {
      id: "b4-1",
      keypoints: [
        "Git lưu ảnh chụp (snapshot) toàn bộ dự án mỗi lần commit; hầu hết thao tác chạy cục bộ; mọi thứ được kiểm bằng mã băm nên không đổi lén được.",
        "Ba trạng thái: modified (đã sửa) → staged (đã chọn vào lần commit tới, git add) → committed (đã lưu vào kho, git commit).",
        "Nhánh (branch) để làm việc tách biệt: git checkout -b ten-nhanh; xong thì merge về main.",
        "Conflict khi cùng một đoạn bị sửa khác nhau ở hai nhánh: sửa file, xóa dấu <<<<<<< ======= >>>>>>>, git add, git commit.",
        "Pull request: đề xuất gộp thay đổi, xem diff (Files changed), bình luận, duyệt rồi mới merge.",
        "Commit message theo Conventional Commits: type(scope): mô tả — feat, fix, docs, refactor, chore…"
      ],
      title: "Git: commit, branch, pull request, conflict",
      minutes: 30,
      level: "Essential",
      prereq: [],
      sources: ["git-what", "git-branch", "gh-pr", "conv-commits"],
      problem: "Claude Code sửa 12 file trong một lần, app đơn hàng chạy sai, bạn không biết sửa cái gì làm hỏng. Hoặc đang làm tính năng mới thì có lỗi gấp ở bản đang dùng. Git là thứ giúp bạn biết chính xác thay đổi gì, quay lại được, và làm nhiều việc song song không giẫm lên nhau.",
      concepts: [
        { term: "Repository (repo)", vi: "Kho mã", def: "Thư mục dự án cùng toàn bộ lịch sử thay đổi (thư mục .git)." },
        { term: "Commit", vi: "Lần lưu", def: "Một ảnh chụp trạng thái dự án kèm lời mô tả, có mã định danh." },
        { term: "Staging area", vi: "Vùng chờ commit", def: "Nơi chọn những thay đổi sẽ vào lần commit tới." },
        { term: "Branch", vi: "Nhánh", def: "Một đường phát triển riêng, trỏ tới commit mới nhất của nó." },
        { term: "Merge / Conflict", vi: "Gộp / Xung đột", def: "Gộp nhánh; xung đột khi cùng một chỗ bị sửa khác nhau." },
        { term: "Diff", vi: "Phần khác biệt", def: "Các dòng thêm, xóa giữa hai phiên bản." },
        { term: "Pull request (PR)", vi: "Yêu cầu gộp", def: "Đề xuất gộp thay đổi vào nhánh chính, kèm xem xét và bình luận." }
      ],
      body: `
<p>Git giống <strong>chụp ảnh căn phòng sau mỗi lần sắp xếp</strong>: lúc nào cũng xem lại được căn phòng trông thế nào hôm thứ Hai, và so được hai tấm ảnh khác nhau chỗ nào. Nhánh giống <strong>làm thử trên một bản sao của căn phòng</strong>: đẹp thì áp vào phòng thật, xấu thì bỏ.</p>

<h3>Git làm việc thế nào</h3>
<p>Theo sách Pro Git [[git-what]]:</p>
<ul>
  <li>Git lưu <strong>chuỗi ảnh chụp</strong> của dự án: mỗi lần commit, nó ghi lại tất cả file trông thế nào; file không đổi thì chỉ trỏ lại bản đã có.</li>
  <li>Hầu hết thao tác chạy <strong>cục bộ</strong>, nên nhanh và làm được khi mất mạng.</li>
  <li>Mọi thứ được tính mã băm (SHA-1) trước khi lưu, nên nội dung không thể đổi mà Git không phát hiện.</li>
  <li>Git gần như chỉ <strong>thêm</strong> dữ liệu; đã commit thì rất khó mất, nhất là khi thường xuyên đẩy lên một kho khác.</li>
</ul>
<p>Ba trạng thái của file: <strong>modified</strong> (đã sửa, chưa commit), <strong>staged</strong> (đã đánh dấu vào lần commit tới), <strong>committed</strong> (đã lưu an toàn). Quy trình cơ bản: sửa file → chọn thay đổi vào vùng chờ → commit [[git-what]].</p>
<pre><code>git status                 # xem file nào đã sửa
git diff                   # xem sửa gì
git add duong/dan/file.js  # chọn vào lần commit tới
git commit -m "fix(orders): làm tròn tổng tiền theo đồng"</code></pre>

<h3>Nhánh và gộp</h3>
<p>Pro Git dùng tình huống quen thuộc: đang làm tính năng trên nhánh riêng thì có lỗi gấp; bạn chuyển về nhánh chính, tạo nhánh <code>hotfix</code>, sửa, gộp vào nhánh chính, xóa nhánh hotfix rồi quay lại tính năng [[git-branch]]. Tạo và chuyển sang nhánh mới: <code>git checkout -b ten-nhanh</code> [[git-branch]].</p>
<ul>
  <li><strong>Fast-forward:</strong> nếu nhánh đích chưa đi thêm, Git chỉ dời con trỏ lên, không tạo commit mới [[git-branch]].</li>
  <li><strong>Gộp ba chiều:</strong> nếu hai nhánh đã tách nhau, Git dùng hai đầu nhánh và tổ tiên chung để tạo một <em>merge commit</em> [[git-branch]].</li>
</ul>

<h3>Xung đột (conflict)</h3>
<p>Xung đột xảy ra khi cùng một phần của cùng một file bị sửa khác nhau ở hai nhánh. Git dừng và đánh dấu trong file [[git-branch]]:</p>
<pre><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD
(bản trên nhánh hiện tại)
=======
(bản từ nhánh đang gộp vào)
&gt;&gt;&gt;&gt;&gt;&gt;&gt; ten-nhanh</code></pre>
<p>Cách xử lý [[git-branch]]: <code>git status</code> xem file nào xung đột → sửa từng file (giữ một bên, kết hợp, hoặc viết lại) và <strong>xóa hết các dòng đánh dấu</strong> → <code>git add</code> file đã sửa → <code>git commit</code>.</p>

<h3>Pull request</h3>
<p>Pull request là đề xuất gộp thay đổi vào dự án, và là công cụ chính trên GitHub để thảo luận, xem xét trước khi gộp. Tab <strong>Files changed</strong> hiển thị diff; tab Conversation chứa mô tả, bình luận và đánh giá. PR nháp (draft) dùng để chia sẻ việc đang làm, chưa gộp được [[gh-pr]].</p>

<h3>Viết commit message</h3>
<p>Quy ước Conventional Commits: <code>&lt;type&gt;[scope]: &lt;mô tả&gt;</code>. <code>fix</code> là sửa lỗi, <code>feat</code> là tính năng mới; các loại khác như <code>docs</code>, <code>refactor</code>, <code>test</code>, <code>chore</code> cũng được dùng. Thay đổi phá vỡ tương thích đánh dấu bằng <code>!</code> hoặc chân trang <code>BREAKING CHANGE:</code> [[conv-commits]].</p>

<div class="practice">
<h4>Làm việc với Claude Code an toàn</h4>
<ul>
  <li>Mỗi yêu cầu cho Claude Code làm trên <strong>một nhánh riêng</strong>; gom 3–5 lỗi cùng loại thành một yêu cầu.</li>
  <li>Trước khi gộp: <strong>đọc diff</strong> (git diff hoặc tab Files changed), hiểu từng thay đổi. Không hiểu đoạn nào thì hỏi lại trước khi gộp.</li>
  <li><strong>Commit nhỏ</strong>, mỗi commit một ý; hỏng thì quay lại đúng commit đó.</li>
  <li>Thử trên môi trường không phải dữ liệu thật trước khi gộp vào nhánh chạy thật.</li>
</ul>
</div>
`,
      example: `
<p><strong>Sửa lỗi hiển thị số tiền trên app đơn hàng bằng nhánh riêng:</strong></p>
<pre><code>git checkout main
git pull                                  # lấy bản mới nhất
git checkout -b fix/dinh-dang-tien        # nhánh riêng
# ... Claude Code sửa, bạn thử trên bản thử nghiệm ...
git status
git diff                                  # ĐỌC từng dòng thay đổi
git add js/format.js
git commit -m "fix(orders): hiển thị tiền có dấu chấm ngăn cách nghìn"
git push -u origin fix/dinh-dang-tien     # đẩy lên, mở pull request
# xem lại diff trên GitHub, gộp vào main khi đã chắc</code></pre>
`,
      mistakes: [
        "Làm mọi thứ trên nhánh main, không có đường lui.",
        "Commit một lần cả chục thay đổi không liên quan với message \"update\".",
        "Gộp code AI viết mà không đọc diff.",
        "Giải quyết xung đột nhưng quên xóa dòng <<<<<<< hoặc >>>>>>>, khiến code hỏng.",
        "Chỉ commit trên máy, không đẩy lên kho từ xa; hỏng máy là mất."
      ],
      quiz: [
        { q: "Lệnh nào đưa thay đổi vào vùng chờ cho lần commit tới?", options: ["git commit", "git add", "git push", "git status"], answer: 1, explain: "git add chuyển thay đổi sang trạng thái staged." },
        { q: "Khi nào xảy ra merge conflict?", options: ["Khi hai nhánh sửa hai file khác nhau", "Khi cùng một phần của cùng một file bị sửa khác nhau ở hai nhánh", "Khi mất mạng", "Khi commit quá nhiều"], answer: 1, explain: "Theo Pro Git." },
        { q: "Tab nào trong pull request cho xem các dòng code thay đổi?", options: ["Conversation", "Files changed", "Insights", "Settings"], answer: 1, explain: "Files changed hiển thị diff để người xem xét." },
        { q: "Commit message nào theo Conventional Commits?", options: ["update", "sửa lỗi", "fix(orders): làm tròn tổng tiền", "FIX!!!"], answer: 2, explain: "Định dạng type(scope): mô tả." }
      ]
    },

    /* ---------------------------------------------------------------- B4.2 */
    {
      id: "b4-2",
      keypoints: [
        "Chia code theo trách nhiệm: giao diện, logic nghiệp vụ, truy cập dữ liệu, cấu hình, tài liệu; mỗi file một việc rõ ràng.",
        "Logic tiền, kho, công nợ gom vào một chỗ (module nghiệp vụ), giao diện chỉ gọi nó; sửa một quy tắc thì chỉ sửa một nơi.",
        "Cấu hình (khác nhau giữa các môi trường: đường dẫn database, khóa dịch vụ) tách khỏi code; phép thử: công khai mã nguồn lúc nào cũng được mà không lộ thông tin đăng nhập.",
        "Dự án nên có: README (cài và chạy thế nào), .env.example (biến cần có, không có giá trị thật), thư mục docs, file rules bảo mật trong repo.",
        "Một file HTML vài nghìn dòng: tách dần theo từng tính năng khi sửa tới, không đập đi viết lại một lần."
      ],
      title: "Cấu trúc thư mục, chia file, chia module",
      minutes: 25,
      level: "Practical",
      prereq: ["b1-4", "b4-1"],
      sources: ["12f-config"],
      problem: "App đơn hàng hiện là một file HTML lớn; mỗi lần nhờ AI sửa một nút, nó phải đọc cả file, dễ sửa nhầm chỗ khác, và diff thì dài khó đọc. Chia file hợp lý giúp bạn tìm lỗi nhanh, AI sửa chính xác hơn, và bàn giao cho người khác dễ hơn.",
      concepts: [
        { term: "Separation of concerns", vi: "Tách trách nhiệm", def: "Mỗi phần code lo một việc: hiển thị, nghiệp vụ, dữ liệu." },
        { term: "Module", vi: "Mô-đun", def: "Một nhóm code có ranh giới rõ, cung cấp chức năng cho phần khác dùng." },
        { term: "Entry point", vi: "Điểm vào", def: "File chạy đầu tiên của ứng dụng, ví dụ index.html hoặc main.js." },
        { term: "Config", vi: "Cấu hình", def: "Thiết lập thay đổi giữa các môi trường: database, khóa dịch vụ, tên miền." },
        { term: "Environment variable", vi: "Biến môi trường", def: "Giá trị cấu hình đặt bên ngoài code, đọc lúc chạy." },
        { term: "README", vi: "Tệp giới thiệu", def: "Tài liệu đầu tiên của dự án: là gì, cài đặt, chạy, cấu trúc." }
      ],
      body: `
<p>Nhà bếp gọn gàng có <strong>khu sơ chế, khu nấu, khu rửa</strong>; gia vị ở một kệ, ai cũng biết tìm ở đâu. Bếp mà mọi thứ để chung một bàn thì nấu được, nhưng người mới vào là rối, và sửa một chỗ dễ đổ cả bàn.</p>

<h3>Tách cấu hình khỏi code</h3>
<p>The Twelve-Factor App định nghĩa cấu hình là mọi thiết lập có khả năng khác nhau giữa các lần triển khai: thông tin kết nối database, thông tin đăng nhập dịch vụ ngoài, tên miền… và yêu cầu <strong>tách bạch nghiêm ngặt cấu hình khỏi code</strong> [[12f-config]]. Phép thử: nếu lúc nào cũng có thể công khai mã nguồn mà không lộ thông tin đăng nhập nào, thì cấu hình đã được tách đúng [[12f-config]]. Cách được khuyên là lưu cấu hình trong <strong>biến môi trường</strong>: đổi theo từng môi trường mà không sửa code, và khó vô tình bị commit [[12f-config]].</p>

<div class="practice">
<h4>Cấu trúc gợi ý cho một web app nhỏ (HTML + JavaScript + Firebase)</h4>
<pre><code>app-don-hang/
├── README.md              # là gì, cài, chạy, cấu trúc, ai liên hệ
├── .gitignore
├── .env.example           # tên các biến cần có, KHÔNG có giá trị thật
├── firebase.json
├── firestore.rules        # luật bảo mật nằm trong repo, có lịch sử
├── storage.rules
├── public/
│   ├── index.html         # chỉ khung trang
│   ├── css/
│   └── js/
│       ├── main.js        # điểm vào: khởi tạo, gắn sự kiện
│       ├── firebase.js    # kết nối Firebase (một nơi duy nhất)
│       ├── services/      # NGHIỆP VỤ: không đụng tới giao diện
│       │   ├── orders.js      # tạo đơn, hủy đơn (transaction)
│       │   ├── inventory.js   # nhập, xuất, điều chỉnh tồn
│       │   └── debts.js       # công nợ
│       ├── ui/            # GIAO DIỆN: chỉ hiển thị và gọi services
│       │   ├── sales-screen.js
│       │   └── format.js      # định dạng tiền, ngày
│       └── utils/
└── docs/
    ├── data-model.md      # các collection, trường, ý nghĩa
    └── decisions.md       # các quyết định thiết kế và lý do</code></pre>
<h4>Quy tắc chia</h4>
<ul>
  <li><strong>Giao diện không tự ghi dữ liệu.</strong> Nút \"Lưu đơn\" gọi <code>orders.createOrder(...)</code>; mọi quy tắc tiền, kho nằm trong <code>services</code>.</li>
  <li><strong>Một file một việc.</strong> Tên file nói lên việc đó. File dài quá vài trăm dòng là dấu hiệu nên tách.</li>
  <li><strong>Tách dần, không viết lại một lần.</strong> Mỗi lần sửa tính năng nào, tách tính năng đó ra file riêng, thử kỹ, commit. Viết lại toàn bộ một lần là cách nhanh nhất để sinh lỗi mới.</li>
  <li><strong>Tài liệu sống cùng code:</strong> README và docs nằm trong repo, cập nhật cùng commit thay đổi.</li>
</ul>
</div>
`,
      example: `
<p><strong>Tách một tính năng ra khỏi file HTML lớn (thứ tự an toàn):</strong></p>
<ol>
  <li>Tạo nhánh <code>refactor/tach-dinh-dang-tien</code>.</li>
  <li>Tìm mọi chỗ định dạng tiền trong file lớn; chuyển thành một hàm trong <code>js/ui/format.js</code>.</li>
  <li>Thay các chỗ cũ bằng lời gọi hàm mới. Không đổi hành vi.</li>
  <li>Thử: số âm, số 0, số rất lớn, số lẻ.</li>
  <li>Đọc diff, commit: <code>refactor(ui): gom định dạng tiền vào format.js</code>.</li>
</ol>
<p>Lần sau AI cần sửa định dạng tiền, chỉ đọc một file nhỏ.</p>
`,
      mistakes: [
        "Viết lại toàn bộ ứng dụng một lần để \"cho gọn\".",
        "Để logic tính tiền rải rác trong các hàm xử lý nút bấm.",
        "Gõ thẳng đường dẫn, khóa dịch vụ vào nhiều file khác nhau.",
        "Không có README: người nhận bàn giao (hoặc chính bạn 3 tháng sau) không biết chạy thế nào."
      ],
      quiz: [
        { q: "Theo Twelve-Factor, phép thử cấu hình đã tách đúng là gì?", options: ["Code chạy nhanh", "Có thể công khai mã nguồn bất cứ lúc nào mà không lộ thông tin đăng nhập", "Có nhiều file", "Có README"], answer: 1, explain: "Đó là phép thử trong trang Config của 12factor.net." },
        { q: "Nút \"Lưu đơn\" nên làm gì?", options: ["Tự ghi thẳng vào database với mọi quy tắc trong hàm xử lý nút", "Gọi một hàm nghiệp vụ trong services, nơi chứa quy tắc", "Gửi email", "Không làm gì"], answer: 1, explain: "Giao diện chỉ gọi nghiệp vụ; quy tắc tập trung một chỗ." },
        { q: "Cách an toàn để làm gọn một file HTML lớn?", options: ["Xóa và viết lại", "Tách dần từng tính năng khi sửa tới, thử và commit từng bước", "Không bao giờ tách", "Copy sang dự án mới"], answer: 1, explain: "Tách dần giữ hành vi không đổi và dễ quay lại." }
      ]
    },

    /* ---------------------------------------------------------------- B4.3 */
    {
      id: "b4-3",
      keypoints: [
        ".gitignore liệt kê file Git không theo dõi (.env, thư mục build, file tạm); file đã commit thì phải git rm --cached rồi mới ignore được.",
        "Secret (mật khẩu, token, khóa API có quyền) không bao giờ nằm trong code; để trong biến môi trường hoặc trình quản lý secret.",
        "Lỡ commit secret: việc đầu tiên là thu hồi hoặc đổi secret đó; xóa khỏi lịch sử Git rất phức tạp và bản sao, fork vẫn có thể còn.",
        "Bật push protection để GitHub chặn push có chứa secret; tránh git add . và git commit -a khi chưa xem kỹ.",
        "Firebase web API key không phải secret (dùng để định danh dự án); dữ liệu được bảo vệ bằng Security Rules. Ngoại lệ: khóa Gemini API và khóa cho dịch vụ Google Cloud khác thì không được để trong code."
      ],
      title: ".gitignore và quản lý secrets",
      minutes: 30,
      level: "Essential",
      prereq: ["b4-1"],
      sources: ["gitignore", "12f-config", "gh-sensitive", "gh-push", "fb-apikeys"],
      problem: "Bạn chưa đưa code app đơn hàng lên GitHub vì lo lộ thông tin. Lo đúng chỗ, nhưng cần biết cái gì là bí mật thật, cái gì không, và đưa lên thế nào cho an toàn. Lộ một khóa có quyền ghi là có thể mất dữ liệu hoặc mất tiền.",
      concepts: [
        { term: ".gitignore", vi: "Danh sách bỏ qua", def: "Tệp liệt kê đường dẫn Git không theo dõi." },
        { term: "Secret", vi: "Bí mật", def: "Mật khẩu, token, khóa có quyền truy cập; lộ ra là bị dùng trái phép." },
        { term: "Rotate / Revoke", vi: "Đổi / Thu hồi", def: "Tạo khóa mới và vô hiệu khóa cũ." },
        { term: ".env / .env.example", vi: "Tệp biến môi trường", def: ".env chứa giá trị thật (không commit); .env.example chỉ có tên biến (commit được)." },
        { term: "Push protection", vi: "Chặn push có bí mật", def: "Tính năng GitHub chặn lần push chứa thông tin đăng nhập." },
        { term: "Secret manager", vi: "Trình quản lý bí mật", def: "Dịch vụ lưu và cấp phát secret có kiểm soát." }
      ],
      body: `
<p>Chìa khóa nhà không treo ngoài cửa, dù cửa có camera. Còn <strong>số nhà</strong> thì ai cũng biết được, chẳng sao, vì thứ bảo vệ nhà là ổ khóa. Phân biệt \"số nhà\" và \"chìa khóa\" là bước đầu quản lý secret.</p>

<h3>.gitignore</h3>
<p>Theo tài liệu Git [[gitignore]]:</p>
<ul>
  <li><code>.gitignore</code> liệt kê đường dẫn Git không theo dõi, như kết quả build, file tạm.</li>
  <li><strong>Chỉ áp cho file chưa được theo dõi.</strong> File đã commit thì phải bỏ khỏi index bằng <code>git rm --cached &lt;file&gt;</code> rồi thêm vào .gitignore.</li>
  <li>Mẫu cơ bản: <code>*</code> khớp mọi thứ trừ <code>/</code>; dấu <code>/</code> ở cuối chỉ khớp thư mục; <code>!</code> ở đầu để loại trừ; <code>#</code> là ghi chú.</li>
</ul>
<pre><code># .gitignore cho web app nhỏ
.env
.env.*
!.env.example
node_modules/
dist/
*.log
.DS_Store
serviceAccount*.json
backups/</code></pre>

<h3>Secret không nằm trong code</h3>
<p>Theo The Twelve-Factor App, cấu hình như thông tin đăng nhập dịch vụ ngoài phải tách khỏi code và nên lưu trong biến môi trường [[12f-config]].</p>

<h3>Lỡ commit secret thì sao</h3>
<p>Theo GitHub Docs [[gh-sensitive]]:</p>
<ul>
  <li><strong>Việc đầu tiên: thu hồi hoặc đổi secret.</strong> Khi đã thu hồi, secret không dùng được nữa, có khi đủ giải quyết mà không cần sửa lịch sử.</li>
  <li>Viết lại lịch sử Git (ví dụ bằng git-filter-repo) phức tạp, không quay lại được, phải phối hợp với mọi người đã clone.</li>
  <li>Dữ liệu có thể còn trong bản clone, fork, pull request; không xóa được khỏi bản sao của người khác.</li>
  <li>Phòng tránh: đưa file nhạy cảm vào .gitignore, giữ secret ngoài code, dùng trình quản lý secret, bật quét trước commit, bật push protection, <strong>tránh <code>git add .</code> và <code>git commit -a</code></strong>.</li>
</ul>
<p>Push protection của GitHub chặn các lần push chứa thông tin đăng nhập trước khi chúng vào kho; với tài khoản cá nhân, push protection cho người dùng được bật mặc định khi đẩy lên repo công khai [[gh-push]].</p>

<h3>Firebase: cái gì là secret, cái gì không</h3>
<p>Theo tài liệu Firebase [[fb-apikeys]]:</p>
<ul>
  <li>API key của Firebase \"công khai theo thiết kế\": chỉ để định danh dự án và app. Khóa đã giới hạn cho dịch vụ Firebase <strong>không cần coi là secret</strong>, để trong code được.</li>
  <li>Dữ liệu được bảo vệ bằng <strong>Security Rules</strong>, App Check và IAM; tài liệu cảnh báo đừng dựa vào việc giấu API key.</li>
  <li><strong>Ngoại lệ:</strong> khóa Gemini Developer API không bao giờ được để trong code hay tệp cấu hình; khóa cho các API Google Cloud khác nên là khóa riêng có giới hạn.</li>
</ul>

<div class="practice">
<h4>Phân loại cho app đơn hàng</h4>
<div class="table-wrap"><table>
<thead><tr><th>Thứ</th><th>Có phải secret?</th><th>Để ở đâu</th></tr></thead>
<tbody>
<tr><td>Cấu hình Firebase web (apiKey, projectId…)</td><td>Không (theo tài liệu Firebase), miễn Rules chặt</td><td>Trong code được</td></tr>
<tr><td>Service account / Admin SDK key</td><td>Có, quyền cao nhất</td><td>Không bao giờ trong repo; chỉ ở server hoặc trình quản lý secret</td></tr>
<tr><td>Khóa API AI (Gemini, Claude, OpenAI)</td><td>Có</td><td>Phía server, biến môi trường</td></tr>
<tr><td>Token Facebook Page</td><td>Có</td><td>Phía server, biến môi trường</td></tr>
<tr><td>Mật khẩu tài khoản nhân viên</td><td>Có</td><td>Không lưu ở đâu trong code</td></tr>
<tr><td>Dữ liệu khách thật, file backup</td><td>Dữ liệu nhạy cảm</td><td>Không commit; .gitignore thư mục backups</td></tr>
</tbody></table></div>
<p>Kể cả repo private: vẫn giữ secret ngoài code. Repo private có thể được chia sẻ, clone, hoặc lỡ chuyển công khai.</p>
</div>
`,
      example: `
<p><strong>Đưa app đơn hàng lên repo private lần đầu, an toàn:</strong></p>
<ol>
  <li>Tạo <code>.gitignore</code> như mẫu trên <strong>trước</strong> khi <code>git add</code> bất cứ thứ gì.</li>
  <li>Tìm trong code các chuỗi đáng ngờ: \"key\", \"token\", \"secret\", \"password\", \"private_key\". Mỗi cái: phân loại theo bảng trên.</li>
  <li>Chuyển secret thật ra biến môi trường / server; tạo <code>.env.example</code> chỉ có tên biến.</li>
  <li><code>git add</code> <strong>từng file hoặc thư mục cụ thể</strong>, chạy <code>git status</code> xem danh sách trước khi commit.</li>
  <li>Push lên repo private. Lưu ý: push protection mặc định cho tài khoản cá nhân chỉ áp khi đẩy lên repo công khai; với repo private phải bật ở cấp repo và cần GitHub Secret Protection. Vì vậy các bước 2–4 là lớp bảo vệ chính của bạn. Nếu GitHub có chặn vì phát hiện secret: dừng, xử lý, không bỏ qua cảnh báo.</li>
  <li>Nếu phát hiện đã từng commit secret ở đâu đó: đổi secret đó ngay.</li>
</ol>
`,
      mistakes: [
        "Commit file .env hoặc file khóa service account.",
        "Thêm vào .gitignore sau khi đã commit file, tưởng là đã an toàn.",
        "Xóa secret khỏi code ở commit mới nhưng không đổi secret (vẫn nằm trong lịch sử).",
        "Coi repo private là đủ an toàn để để secret trong code.",
        "Cố giấu Firebase apiKey nhưng để Rules mở: giấu khóa không bảo vệ dữ liệu."
      ],
      quiz: [
        { q: "File đã được commit rồi mới thêm vào .gitignore thì sao?", options: ["Tự động bị bỏ theo dõi", "Vẫn được theo dõi; phải git rm --cached", "Bị xóa khỏi máy", "Bị mã hóa"], answer: 1, explain: ".gitignore chỉ áp cho file chưa được theo dõi." },
        { q: "Lỡ commit một token lên GitHub, việc đầu tiên là gì?", options: ["Xóa repo", "Thu hồi hoặc đổi token", "Viết commit mới xóa token là xong", "Đổi tên repo"], answer: 1, explain: "GitHub Docs khuyên thu hồi hoặc đổi secret trước tiên." },
        { q: "Theo tài liệu Firebase, API key của Firebase web có phải secret không?", options: ["Có, tuyệt đối không để trong code", "Không; dữ liệu được bảo vệ bằng Security Rules, App Check, IAM", "Chỉ là secret trên điện thoại", "Tùy màu giao diện"], answer: 1, explain: "Firebase API key công khai theo thiết kế; trừ các ngoại lệ như khóa Gemini." },
        { q: "Thói quen nào GitHub khuyên tránh để không lỡ commit secret?", options: ["git status", "git add . và git commit -a khi chưa xem kỹ", "git diff", "Viết README"], answer: 1, explain: "Hai lệnh này gom mọi thay đổi, dễ kéo theo file nhạy cảm." }
      ]
    },

    /* ---------------------------------------------------------------- B4.4 */
    {
      id: "b4-4",
      keypoints: [
        "Quy tắc 3-2-1: ba bản (một chính, hai sao lưu), trên hai loại phương tiện, một bản ở nơi khác.",
        "Sao lưu chưa thử khôi phục thì chưa chắc dùng được: thử khôi phục định kỳ; cách ly bản sao lưu khỏi mạng/hệ thống chính.",
        "RPO: thời điểm dữ liệu phải khôi phục được về (chấp nhận mất tối đa bao nhiêu dữ liệu). RTO: thời gian tối đa được phép ở trạng thái khôi phục.",
        "Firestore có sao lưu theo lịch (ngày, tuần), giữ tối đa 14 tuần, khôi phục vào database mới; cần gói Blaze.",
        "Git là lịch sử code, không phải sao lưu dữ liệu: code ở GitHub, dữ liệu sao lưu riêng."
      ],
      title: "Backup và restore",
      minutes: 25,
      level: "Essential",
      prereq: ["b3-5"],
      sources: ["epa-321", "nist-rpo", "nist-rto", "fs-backups", "git-what"],
      problem: "Một lệnh sai xóa nhầm collection, một tài khoản bị chiếm, một lần nhập liệu hàng loạt lỗi. Câu hỏi không phải \"có xảy ra không\" mà \"khi xảy ra thì quay lại được không, mất bao nhiêu dữ liệu, mất bao lâu\". Nguyên tắc dự án đã ghi: mọi thao tác trên dữ liệu thật phải có backup và cách quay lui.",
      concepts: [
        { term: "Backup", vi: "Sao lưu", def: "Bản sao dữ liệu để khôi phục khi mất hoặc hỏng." },
        { term: "Restore", vi: "Khôi phục", def: "Đưa dữ liệu từ bản sao lưu trở lại sử dụng." },
        { term: "3-2-1 rule", vi: "Quy tắc 3-2-1", def: "Ba bản, hai loại phương tiện, một bản ở nơi khác." },
        { term: "RPO", vi: "Mục tiêu điểm khôi phục", def: "Thời điểm dữ liệu phải được khôi phục về sau sự cố." },
        { term: "RTO", vi: "Mục tiêu thời gian khôi phục", def: "Thời gian tối đa hệ thống được ở trạng thái khôi phục trước khi ảnh hưởng hoạt động." },
        { term: "Rollback plan", vi: "Kế hoạch quay lui", def: "Các bước đưa hệ thống về trạng thái trước khi thay đổi." }
      ],
      body: `
<p>Giữ giấy tờ nhà: bản gốc trong két, một bản photo công chứng ở tủ, một bản scan gửi người thân ở nơi khác. Cháy nhà vẫn còn một bản. Và thỉnh thoảng phải mở ra xem bản scan còn đọc được không.</p>

<h3>Quy tắc 3-2-1</h3>
<p>Tài liệu hướng dẫn an ninh mạng của Cơ quan Bảo vệ Môi trường Hoa Kỳ (EPA) yêu cầu áp dụng quy tắc 3-2-1 [[epa-321]]: giữ <strong>ba bản</strong> (một chính, hai sao lưu); sao lưu trên <strong>hai loại phương tiện</strong> khác nhau; và <strong>một bản ở nơi khác</strong>. Tài liệu cũng yêu cầu <strong>thử quy trình sao lưu định kỳ</strong> để xác nhận hiệu quả, và <strong>cách ly bản sao lưu khỏi kết nối mạng</strong> [[epa-321]].</p>

<h3>RPO và RTO</h3>
<p>Theo bảng thuật ngữ NIST:</p>
<ul>
  <li><strong>RPO</strong> là thời điểm dữ liệu phải được khôi phục về sau sự cố [[nist-rpo]]. Nói đời thường: chấp nhận mất tối đa bao nhiêu giờ dữ liệu. Sao lưu mỗi đêm nghĩa là có thể mất tới gần một ngày nhập liệu.</li>
  <li><strong>RTO</strong> là tổng thời gian tối đa các thành phần hệ thống được ở trạng thái khôi phục trước khi ảnh hưởng tới hoạt động [[nist-rto]]. Nói đời thường: quầy bán hàng chịu được bao lâu không có hệ thống.</li>
</ul>

<h3>Sao lưu Firestore</h3>
<p>Theo tài liệu Firebase [[fs-backups]]:</p>
<ul>
  <li>Mỗi database có thể có một lịch sao lưu hằng ngày và một lịch hằng tuần.</li>
  <li>Bản sao lưu giữ được tối đa <strong>14 tuần</strong>; khôi phục bằng cách đưa vào <strong>một database mới</strong>.</li>
  <li>Mỗi bản là ảnh chụp nhất quán của dữ liệu tại một thời điểm.</li>
  <li>Tính phí lưu trữ bản sao lưu và phí khôi phục; tính năng cần gói trả phí Blaze.</li>
</ul>

<h3>Git không phải sao lưu dữ liệu</h3>
<p>Git giữ lịch sử code rất bền, nhất là khi thường xuyên đẩy lên một kho khác [[git-what]]. Nhưng dữ liệu khách, đơn hàng, tồn kho nằm trong database, không nằm trong Git, và không được commit vào Git (bài B4.3).</p>

<div class="practice">
<h4>Kế hoạch sao lưu tối thiểu cho doanh nghiệp nhỏ</h4>
<ul>
  <li><strong>Bản 1:</strong> dữ liệu đang chạy (Firestore).</li>
  <li><strong>Bản 2:</strong> sao lưu tự động hằng ngày của nhà cung cấp.</li>
  <li><strong>Bản 3:</strong> xuất định kỳ (ví dụ hằng tuần) ra định dạng đọc được (JSON/CSV) và lưu ở nơi khác tài khoản chính, có quyền truy cập hạn chế.</li>
  <li><strong>Thử khôi phục</strong> mỗi tháng vào một database thử, kiểm vài con số (tổng doanh thu một ngày, tồn một mặt hàng).</li>
  <li><strong>Trước mọi thao tác hàng loạt</strong> (nhập dữ liệu, sửa cấu trúc, chạy script): sao lưu thủ công, ghi lại cách quay lui, rồi mới chạy.</li>
  <li>Ghi RPO, RTO đã thống nhất với chủ doanh nghiệp vào tài liệu vận hành.</li>
</ul>
</div>
`,
      example: `
<p><strong>Trước khi chạy script chuẩn hóa tên khách hàng trên dữ liệu thật:</strong></p>
<ol>
  <li>Chạy script trên bản sao (database thử) trước; so sánh số khách trước và sau.</li>
  <li>Sao lưu thủ công database thật; ghi lại tên bản sao lưu và giờ.</li>
  <li>Script ghi log mọi bản ghi đã đổi: mã, giá trị cũ, giá trị mới.</li>
  <li>Chạy vào lúc không bán hàng; báo trước cho người dùng.</li>
  <li>Kiểm vài khách ngẫu nhiên. Có vấn đề → dùng log để hoàn tác, hoặc khôi phục từ bản sao lưu.</li>
</ol>
`,
      mistakes: [
        "Có lịch sao lưu nhưng chưa bao giờ thử khôi phục.",
        "Mọi bản sao lưu nằm cùng một tài khoản, cùng nơi với dữ liệu chính.",
        "Chạy script sửa hàng loạt trên dữ liệu thật mà không sao lưu trước.",
        "Coi Git là sao lưu dữ liệu, hoặc commit file dữ liệu khách vào Git.",
        "Không thống nhất RPO/RTO, đến khi sự cố mới tranh cãi mất bao nhiêu là chấp nhận được."
      ],
      quiz: [
        { q: "Quy tắc 3-2-1 là gì?", options: ["3 người, 2 máy, 1 mật khẩu", "Ba bản, trên hai loại phương tiện, một bản ở nơi khác", "Sao lưu 3 lần mỗi ngày", "3 tháng, 2 tuần, 1 ngày"], answer: 1, explain: "Theo tài liệu EPA dẫn quy tắc 3-2-1." },
        { q: "RPO trả lời câu hỏi nào?", options: ["Khôi phục mất bao lâu", "Dữ liệu phải khôi phục được về thời điểm nào (mất tối đa bao nhiêu dữ liệu)", "Ai chịu trách nhiệm", "Tốn bao nhiêu tiền"], answer: 1, explain: "RPO là thời điểm dữ liệu phải được khôi phục về." },
        { q: "Khôi phục từ bản sao lưu Firestore theo lịch diễn ra thế nào?", options: ["Ghi đè database hiện tại", "Khôi phục vào một database mới", "Tải về Excel", "Không khôi phục được"], answer: 1, explain: "Tài liệu Firebase nói khôi phục vào database mới." }
      ]
    },

    /* ---------------------------------------------------------------- B4.5 */
    {
      id: "b4-5",
      keypoints: [
        "Soft delete: không xóa bản ghi, đổi trạng thái (đã hủy, lưu trữ) kèm ai, lúc nào, lý do. Chứng từ kế toán luôn dùng cách này.",
        "Firestore Rules tách được create / update / delete; chặn xóa chứng từ bằng allow delete: if false; chỉ cho update trường trạng thái theo điều kiện.",
        "Audit trail: bản ghi theo thời gian đủ chi tiết để dựng lại chuỗi hành động quanh một sự kiện, từ đầu tới kết quả.",
        "Mỗi sự kiện ghi: khi nào, ở đâu, ai, làm gì (kèm đối tượng, kết quả, lý do). Không ghi mật khẩu, token, dữ liệu cá nhân nhạy cảm.",
        "Bảo vệ log: người dùng thường chỉ được ghi thêm, không sửa, không xóa; hạn chế người đọc; phát hiện bị sửa.",
        "Archive: chuyển dữ liệu cũ ít dùng sang nơi khác hoặc trạng thái chỉ đọc, vẫn tra cứu được."
      ],
      title: "Soft delete, archive, audit trail",
      minutes: 30,
      level: "Essential",
      prereq: ["b3-3", "b1-5"],
      sources: ["fs-rules", "nist-audit", "owasp-log"],
      problem: "Nguyên tắc kế toán của dự án: chứng từ đã ghi không xóa, chỉ hủy hoặc điều chỉnh, luôn có dấu vết ai làm, lúc nào. Bài này biến nguyên tắc đó thành thiết kế dữ liệu và luật bảo mật cụ thể.",
      concepts: [
        { term: "Hard delete", vi: "Xóa cứng", def: "Xóa hẳn bản ghi khỏi database." },
        { term: "Soft delete", vi: "Xóa mềm", def: "Giữ bản ghi, đánh dấu đã xóa hoặc đã hủy." },
        { term: "Reversal / Adjustment", vi: "Bút toán đảo / Điều chỉnh", def: "Ghi thêm một chứng từ ngược hoặc điều chỉnh thay vì sửa chứng từ cũ." },
        { term: "Archive", vi: "Lưu trữ", def: "Chuyển dữ liệu cũ sang trạng thái hoặc nơi chỉ đọc." },
        { term: "Audit trail / Audit log", vi: "Nhật ký kiểm tra", def: "Bản ghi theo thời gian về ai làm gì với dữ liệu." },
        { term: "Append-only", vi: "Chỉ ghi thêm", def: "Chỉ được thêm bản ghi mới, không được sửa hay xóa bản cũ." }
      ],
      body: `
<p>Viết sai trong sổ sách giấy, người ta không xé trang mà gạch một đường, ghi bên cạnh lý do, ký tên, ghi ngày. Ai đọc sau cũng thấy cả số cũ, số mới, và người sửa. Hệ thống phần mềm cần làm đúng như vậy.</p>

<h3>Soft delete và điều chỉnh</h3>
<div class="practice">
<ul>
  <li>Chứng từ có trường <code>status</code>: <code>draft</code> → <code>posted</code> → <code>cancelled</code>. Hủy là đổi trạng thái kèm <code>cancelledBy</code>, <code>cancelledAt</code>, <code>cancelReason</code>; không xóa.</li>
  <li>Chứng từ đã <code>posted</code> không sửa số liệu. Sai thì <strong>hủy và lập chứng từ mới</strong>, hoặc lập <strong>chứng từ điều chỉnh</strong> tham chiếu chứng từ cũ.</li>
  <li>Hủy một đơn đã trừ kho thì phải ghi thêm dòng nhập lại kho tương ứng (trong cùng transaction, bài B3.3), không sửa dòng xuất cũ.</li>
  <li>Báo cáo lọc theo <code>status = posted</code>; xem lịch sử thì thấy cả bản đã hủy.</li>
</ul>
</div>

<h3>Thực thi bằng Firestore Security Rules</h3>
<p>Theo tài liệu Firebase, <code>write</code> tách được thành <code>create</code> (tạo document chưa có), <code>update</code> (sửa document đã có) và <code>delete</code>; <code>read</code> tách thành <code>get</code> và <code>list</code>. Mỗi thao tác có điều kiện riêng [[fs-rules]]. Nhờ đó có thể cho tạo, hạn chế sửa, và cấm xóa:</p>
<pre><code>match /orders/{orderId} {
  allow create: if signedIn() &amp;&amp; request.resource.data.createdBy == request.auth.uid;
  allow update: if isCancelOnly();     // chỉ cho đổi status sang 'cancelled' kèm lý do
  allow delete: if false;              // không ai được xóa
}</code></pre>
<p>Đoạn trên là khung minh họa; các hàm như <code>signedIn()</code>, <code>isCancelOnly()</code> và cách viết điều kiện chi tiết học ở B7 và trong task cổng an toàn app đơn hàng.</p>

<h3>Audit trail</h3>
<p>NIST định nghĩa audit trail là bản ghi theo thời gian về các hoạt động của hệ thống, đủ chi tiết để dựng lại và xem xét chuỗi sự kiện quanh một thao tác, từ lúc bắt đầu tới kết quả [[nist-audit]].</p>
<p>OWASP Logging Cheat Sheet hướng dẫn [[owasp-log]]:</p>
<ul>
  <li><strong>Ghi những sự kiện:</strong> đăng nhập thành công và thất bại, bị từ chối quyền, lỗi kiểm tra dữ liệu, thay đổi cấu hình, thay đổi người dùng và quyền, thao tác quản trị, truy cập dữ liệu nhạy cảm, nhập/xuất dữ liệu.</li>
  <li><strong>Mỗi sự kiện có:</strong> khi nào (thời điểm), ở đâu (ứng dụng, màn hình), ai (người dùng), làm gì (loại sự kiện, mô tả); thêm đối tượng bị tác động, kết quả, lý do.</li>
  <li><strong>Không ghi:</strong> mật khẩu, token, khóa, chuỗi kết nối, dữ liệu thẻ thanh toán, dữ liệu cá nhân nhạy cảm; nếu cần thì che, băm hoặc mã hóa.</li>
  <li><strong>Bảo vệ log:</strong> phát hiện bị sửa, hạn chế và rà soát quyền đọc, dùng tài khoản chỉ được ghi.</li>
</ul>

<div class="practice">
<h4>Thiết kế audit log cho app đơn hàng</h4>
<pre><code>auditLogs/{autoId} {
  at: serverTimestamp,          // KHI NÀO (giờ server, không tin giờ máy)
  uid: "...",                   // AI
  action: "order.cancel",       // LÀM GÌ
  target: "orders/HD-0105",     // ĐỐI TƯỢNG
  before: { status: "posted" }, // giá trị trước (chỉ trường thay đổi)
  after:  { status: "cancelled" },
  reason: "Khách đổi ý",        // LÝ DO
  screen: "sales"               // Ở ĐÂU
}
// Rules: create cho người đã đăng nhập (uid phải là chính họ);
//        update, delete: if false (chỉ ghi thêm).</code></pre>
<p>Ghi audit log trong cùng transaction với thao tác chính, để không có thao tác nào thiếu dấu vết.</p>
<h4>Archive</h4>
<p>Dữ liệu cũ (ví dụ đơn hàng hơn 2 năm) có thể chuyển sang trạng thái lưu trữ hoặc xuất ra kho lưu riêng, chỉ đọc, để màn hình hằng ngày nhẹ hơn mà vẫn tra cứu được khi cần.</p>
</div>
`,
      example: `
<p><strong>Luồng hủy đơn HD-0105:</strong></p>
<ol>
  <li>Thu ngân bấm Hủy, bắt buộc nhập lý do.</li>
  <li>Một transaction: đổi <code>status</code> đơn sang <code>cancelled</code> + <code>cancelledBy</code>, <code>cancelledAt</code>, <code>cancelReason</code>; thêm dòng <code>inventoryTx</code> nhập lại hàng; thêm dòng <code>auditLogs</code>.</li>
  <li>Rules kiểm: chỉ trường trạng thái và thông tin hủy được đổi, các trường số tiền giữ nguyên; không ai xóa được.</li>
  <li>Báo cáo ngày không tính đơn đã hủy; màn hình lịch sử hiện đơn gạch ngang kèm lý do.</li>
</ol>
`,
      mistakes: [
        "Cho phép xóa chứng từ \"vì đôi khi nhập nhầm\".",
        "Sửa trực tiếp số liệu chứng từ đã ghi thay vì hủy hoặc điều chỉnh.",
        "Ghi audit log ở bước riêng, mạng rớt là mất dấu vết.",
        "Cho người dùng sửa hoặc xóa audit log.",
        "Ghi cả số điện thoại, token vào log."
      ],
      quiz: [
        { q: "Trong Firestore Rules, chặn xóa document nhưng vẫn cho tạo thế nào?", options: ["Không làm được", "Tách thao tác: allow create có điều kiện, allow delete: if false", "Xóa collection", "Ẩn nút Xóa"], answer: 1, explain: "Rules tách write thành create, update, delete với điều kiện riêng." },
        { q: "Theo OWASP, thứ nào KHÔNG nên ghi vào log?", options: ["Thời điểm", "Người thực hiện", "Mật khẩu và token", "Loại sự kiện"], answer: 2, explain: "Mật khẩu, token, khóa và dữ liệu nhạy cảm phải loại khỏi log." },
        { q: "Chứng từ đã ghi bị sai số tiền, cách đúng là gì?", options: ["Sửa số trực tiếp", "Xóa và nhập lại", "Hủy (giữ bản ghi, kèm lý do) và lập chứng từ mới hoặc chứng từ điều chỉnh", "Bỏ qua"], answer: 2, explain: "Giữ dấu vết, không xóa, không sửa đè." },
        { q: "Audit log nên có quyền gì với người dùng thường?", options: ["Đọc, sửa, xóa", "Chỉ ghi thêm; không sửa, không xóa", "Không ai ghi được", "Ai cũng xóa được"], answer: 1, explain: "Append-only giữ nhật ký đáng tin." }
      ]
    }
  ]
});
