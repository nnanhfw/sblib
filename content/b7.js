/* Module B7 — Bảo mật và bảo toàn dữ liệu
   Nguồn kiểm tra ngày 18/11/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn.
   Các đoạn Security Rules là khung minh họa để học; trước khi đưa lên dữ liệu thật phải viết test và chạy trên Emulator. */
LMS.addModule({
  id: "b7",
  code: "B7",
  title: "Bảo mật và bảo toàn dữ liệu",
  intro: "Module này biến các nguyên tắc an toàn của dự án thành kỹ năng cụ thể: phân biệt xác thực và phân quyền, viết luật phân quyền theo vai trò, nhận diện các rủi ro web phổ biến nhất, chống tranh chấp và trùng lặp, đối soát để phát hiện dữ liệu lệch, và có kế hoạch khi sự cố xảy ra.",
  checked: "18/11/2026",

  sources: {
    "owasp-authz": { title: "Authorization Cheat Sheet", publisher: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html" },
    "fb-rbac": { title: "Secure data access for users and groups (role-based access)", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/firestore/solutions/role-based-access" },
    "fb-claims": { title: "Control access with custom claims and security rules", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/auth/admin/custom-claims" },
    "fb-conditions": { title: "Writing conditions for Cloud Firestore Security Rules", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/firestore/security/rules-conditions" },
    "fb-tests": { title: "Build unit tests (Security Rules)", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/rules/unit-tests" },
    "fb-apikeys": { title: "Learn about using and managing API keys for Firebase", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/projects/api-keys" },
    "fs-tx": { title: "Transactions and batched writes", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/firestore/manage-data/transactions" },
    "owasp-top10": { title: "OWASP Top 10:2025", publisher: "OWASP Foundation", url: "https://top10.owasp.org/2025/fa/" },
    "owasp-api": { title: "OWASP API Security Top 10 (2023)", publisher: "OWASP Foundation", url: "https://owasp.org/API-Security/editions/2023/en/0x11-t10/" },
    "cwe-362": { title: "CWE-362: Race Condition", publisher: "MITRE CWE", url: "https://cwe.mitre.org/data/definitions/362.html" },
    "stripe-idem": { title: "Idempotent requests", publisher: "Stripe Docs", url: "https://docs.stripe.com/api/idempotent_requests" },
    "sre-integrity": { title: "Site Reliability Engineering, chương Data Integrity", publisher: "Google", url: "https://sre.google/sre-book/data-integrity/" },
    "nist-csf": { title: "Cybersecurity Framework FAQs (CSF 2.0)", publisher: "NIST", url: "https://www.nist.gov/faqs" }
  },

  lessons: [
    /* ---------------------------------------------------------------- B7.1 */
    {
      id: "b7-1",
      keypoints: [
        "Authentication (xác thực) trả lời \"bạn là ai\"; authorization (phân quyền) trả lời \"bạn được làm gì\". Đăng nhập được không có nghĩa là được làm mọi thứ.",
        "Nguyên tắc OWASP: quyền tối thiểu; mặc định từ chối; kiểm quyền ở MỌI request; kiểm ở phía server (với Firebase là Rules), không tin kiểm tra ở giao diện; viết test cho luật phân quyền.",
        "RBAC: gắn quyền theo vai trò (thu ngân, kế toán, quản lý). Với Firestore: lưu vai trò trong document users/{uid} rồi Rules đọc bằng get(), hoặc dùng custom claims đặt từ server.",
        "Custom claims chỉ đặt được từ server (Admin SDK), tối đa 1000 byte, chỉ có hiệu lực khi token được làm mới.",
        "get()/exists() trong Rules bị giới hạn số lần (10 với thao tác một document) và tính phí đọc kể cả khi bị từ chối.",
        "So sánh resource.data (đang lưu) với request.resource.data (sau khi ghi) để chặn sửa những trường không được sửa."
      ],
      title: "Authentication, authorization và RBAC",
      minutes: 30,
      level: "Essential",
      prereq: ["b1-5"],
      sources: ["owasp-authz", "fb-rbac", "fb-claims", "fb-conditions"],
      problem: "Rules hiện tại của app đơn hàng: đăng nhập là đọc ghi được mọi collection. Nghĩa là thu ngân sửa được giá, xóa được công nợ, đổi được counters. Cổng an toàn của app đơn hàng yêu cầu phân quyền theo vai trò dựa trên UID trước khi thêm người dùng. Bài này là nền để làm việc đó.",
      concepts: [
        { term: "Authentication (AuthN)", vi: "Xác thực", def: "Kiểm tra bạn đúng là người bạn nói (đăng nhập)." },
        { term: "Authorization (AuthZ)", vi: "Phân quyền", def: "Quyết định người đã xác thực được làm gì với tài nguyên nào." },
        { term: "RBAC", vi: "Phân quyền theo vai trò", def: "Gán quyền cho vai trò, rồi gán vai trò cho người." },
        { term: "Least privilege", vi: "Quyền tối thiểu", def: "Chỉ cấp đúng quyền cần cho công việc." },
        { term: "Deny by default", vi: "Mặc định từ chối", def: "Không được phép trừ khi có luật cho phép rõ ràng." },
        { term: "Custom claims", vi: "Thuộc tính tùy chỉnh trong token", def: "Thông tin như vai trò gắn vào token đăng nhập Firebase, đặt từ server." },
        { term: "UID", vi: "Mã người dùng", def: "Mã định danh duy nhất Firebase cấp cho mỗi tài khoản." }
      ],
      body: `
<p>Ở khách sạn: lễ tân kiểm chứng minh thư (xác thực), rồi đưa thẻ từ chỉ mở được phòng của bạn, phòng gym, không mở được kho hay phòng khác (phân quyền). Nhân viên dọn phòng có thẻ mở nhiều phòng hơn nhưng không mở được két. Mỗi vai trò một loại thẻ.</p>

<h3>Nguyên tắc phân quyền</h3>
<p>OWASP Authorization Cheat Sheet khuyên [[owasp-authz]]:</p>
<ul>
  <li><strong>Quyền tối thiểu</strong>, và rà soát định kỳ để quyền không phình dần.</li>
  <li><strong>Mặc định từ chối</strong>: không được phép trừ khi được cấp rõ ràng, và giải thích được từng quyền.</li>
  <li><strong>Kiểm quyền ở mọi request</strong>, qua cơ chế tập trung.</li>
  <li><strong>Kiểm ở phía server</strong>: kiểm tra ở giao diện chỉ giúp trải nghiệm, rất dễ bị vượt qua.</li>
  <li>Không dựa vào việc giấu hay làm ngẫu nhiên mã đối tượng; kiểm quyền với <strong>đúng đối tượng</strong> đó mỗi lần.</li>
  <li><strong>Viết test</strong> cho logic phân quyền.</li>
</ul>
<p>Cũng nguồn này lưu ý RBAC khó quản lý khi số vai trò tăng nhiều; khi đó có thể cần phân quyền theo thuộc tính hoặc quan hệ (ví dụ \"chủ sở hữu bản ghi\") [[owasp-authz]]. Với doanh nghiệp nhỏ, vài vai trò kết hợp điều kiện \"người tạo\" thường là đủ.</p>

<h3>RBAC trong Firestore</h3>
<p>Firebase có ví dụ phân quyền theo vai trò: vai trò lưu trong một trường của document, và Rules dùng các hàm trợ giúp như <code>isSignedIn()</code>, <code>getRole()</code> để đọc vai trò rồi quyết định [[fb-rbac]]. Ví dụ đó cũng nêu: thư viện phía server bỏ qua toàn bộ Security Rules, nên truy cập từ server phải được bảo vệ bằng IAM [[fb-rbac]].</p>
<p>Các công cụ viết điều kiện [[fb-conditions]]:</p>
<ul>
  <li><code>request.auth</code>: thông tin người đang đăng nhập (null nếu chưa).</li>
  <li><code>resource.data</code>: dữ liệu đang lưu; <code>request.resource.data</code>: dữ liệu sau khi ghi. So hai cái để chặn sửa trường không được sửa.</li>
  <li><code>get()</code> và <code>exists()</code>: đọc document khác, ví dụ hồ sơ vai trò. Có giới hạn số lần gọi (10 với thao tác một document, 20 với thao tác nhiều document) và <strong>tính phí đọc kể cả khi bị từ chối</strong>.</li>
  <li>Hàm tự định nghĩa để dùng lại điều kiện; mỗi hàm chỉ có một lệnh return.</li>
</ul>

<h3>Custom claims: cách thứ hai</h3>
<p>Theo tài liệu Firebase, custom claims là thuộc tính gắn vào người dùng để kiểm soát truy cập, như vai trò [[fb-claims]]. Chúng <strong>chỉ được đặt từ môi trường server có đặc quyền</strong> (Admin SDK), tối đa <strong>1000 byte</strong>, và chỉ đến được client khi người dùng đăng nhập lại hoặc token được làm mới [[fb-claims]].</p>

<div class="practice">
<h4>Chọn cách nào cho app đơn hàng</h4>
<ul>
  <li><strong>Document vai trò</strong> (<code>users/{uid}</code> có trường <code>role</code>): dễ làm, đổi vai trò có hiệu lực ngay, không cần server. Đổi lại mỗi lần kiểm quyền tốn một lần đọc. Bản thân collection <code>users</code> phải chặn: người dùng không được tự sửa vai trò của mình.</li>
  <li><strong>Custom claims</strong>: không tốn lượt đọc, nhưng cần một đoạn code chạy phía server để đặt, và đổi vai trò có độ trễ.</li>
</ul>
<p>Với 2–3 người dùng, document vai trò là đủ. Kết hợp với danh sách cho phép: tài khoản không có document trong <code>users</code> thì không làm được gì, kể cả khi ai đó tự tạo được tài khoản đăng nhập.</p>
<p>Về việc tắt tự đăng ký tài khoản ở Firebase Authentication: các thảo luận cộng đồng nhắc tới một thiết lập trong mục cài đặt Authentication, nhưng lúc kiểm tra nguồn mình chưa đọc được trang tài liệu chính thức mô tả nó. Hãy kiểm tra trực tiếp trên console. Dù có tắt được hay không, lớp \"danh sách cho phép + phân quyền trong Rules\" vẫn là lớp bảo vệ chính.</p>
</div>
`,
      example: `
<p><strong>Khung Rules phân quyền theo vai trò cho app đơn hàng (minh họa để học, chưa dùng ngay):</strong></p>
<pre><code>rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    function signedIn() { return request.auth != null; }
    function me() {
      return get(/databases/$(database)/documents/users/$(request.auth.uid)).data;
    }
    function isActive() { return signedIn() &amp;&amp; exists(/databases/$(database)/documents/users/$(request.auth.uid)) &amp;&amp; me().active == true; }
    function hasRole(roles) { return isActive() &amp;&amp; me().role in roles; }

    // Hồ sơ vai trò: tự đọc của mình; chỉ quản lý được sửa; không ai tự nâng quyền
    match /users/{uid} {
      allow get: if signedIn() &amp;&amp; request.auth.uid == uid;
      allow write: if hasRole(['manager']);
    }

    // Danh mục sản phẩm: ai đang làm việc cũng đọc; chỉ quản lý sửa giá
    match /products/{id} {
      allow read: if isActive();
      allow write: if hasRole(['manager']);
    }

    // Mọi collection khác: mặc định từ chối (không có luật nào cho phép)
  }
}</code></pre>
<p>Chưa có luật cho một collection nghĩa là bị chặn hoàn toàn. Đó là \"mặc định từ chối\". Mỗi collection cần mở thì viết luật riêng, kèm test.</p>
`,
      mistakes: [
        "Coi \"đã đăng nhập\" là \"được phép\".",
        "Cho người dùng tự sửa document vai trò của chính mình.",
        "Ẩn nút trên giao diện thay vì chặn trong Rules.",
        "Viết một luật chung allow read, write cho mọi collection bằng ký tự đại diện.",
        "Sửa Rules thẳng trên dữ liệu thật, không có test."
      ],
      quiz: [
        { q: "Authorization trả lời câu hỏi nào?", options: ["Bạn là ai", "Bạn được làm gì với tài nguyên nào", "Mật khẩu có mạnh không", "Máy có virus không"], answer: 1, explain: "Authentication là \"bạn là ai\"; authorization là \"được làm gì\"." },
        { q: "Theo OWASP, kiểm quyền nên đặt ở đâu?", options: ["Chỉ ở giao diện", "Phía server (với Firebase là Security Rules)", "Trong email", "Không cần"], answer: 1, explain: "Kiểm ở giao diện dễ bị vượt qua; quyết định quyền phải ở phía server." },
        { q: "Custom claims được đặt ở đâu?", options: ["Bởi người dùng trên trình duyệt", "Chỉ từ môi trường server có đặc quyền (Admin SDK)", "Trong Rules", "Trong file HTML"], answer: 1, explain: "Tài liệu Firebase nêu chỉ đặt từ server." },
        { q: "Dùng request.resource.data và resource.data để làm gì?", options: ["Đổi giao diện", "So dữ liệu sau khi ghi với dữ liệu đang lưu, chặn sửa trường không được sửa", "Tăng tốc", "Sao lưu"], answer: 1, explain: "Đây là cách kiểm tra dữ liệu ghi vào trong Rules." }
      ]
    },

    /* ---------------------------------------------------------------- B7.2 */
    {
      id: "b7-2",
      keypoints: [
        "OWASP Top 10:2025: A01 Broken Access Control, A02 Security Misconfiguration, A03 Software Supply Chain Failures, A04 Cryptographic Failures, A05 Injection, A06 Insecure Design, A07 Authentication Failures, A08 Software or Data Integrity Failures, A09 Security Logging and Alerting Failures, A10 Mishandling of Exceptional Conditions.",
        "A01 phân quyền hỏng vẫn đứng số 1: người dùng làm được việc hoặc xem được dữ liệu không thuộc quyền của họ.",
        "IDOR / BOLA: đổi mã đối tượng trong request để xem dữ liệu người khác; chống bằng kiểm quyền với đúng đối tượng mỗi lần.",
        "Với tool SME, bốn mục cần soi đầu tiên: A01 (Rules), A02 (cấu hình mở, chế độ thử quên tắt), A03 (thư viện, template, skill không rõ nguồn), A09 (không log, không cảnh báo).",
        "Top 10 là danh sách nâng cao nhận thức, không phải checklist kiểm thử đầy đủ."
      ],
      title: "OWASP Top 10 hay gặp",
      minutes: 25,
      level: "Essential",
      prereq: ["b7-1"],
      sources: ["owasp-top10", "owasp-api", "owasp-authz"],
      problem: "Khách hỏi \"hệ thống này có an toàn không?\". Không có khung để trả lời thì bạn chỉ nói được \"chắc là ổn\". OWASP Top 10 là ngôn ngữ chung của nghề để nói về rủi ro bảo mật web, và biết nó giúp bạn tự soát trước khi bàn giao.",
      concepts: [
        { term: "OWASP", vi: "Dự án bảo mật ứng dụng web mở", def: "Tổ chức cộng đồng công bố hướng dẫn và danh sách rủi ro bảo mật." },
        { term: "Broken Access Control", vi: "Phân quyền hỏng", def: "Người dùng làm hoặc xem được thứ không thuộc quyền." },
        { term: "IDOR / BOLA", vi: "Truy cập đối tượng không kiểm quyền", def: "Đổi mã đối tượng trong request để truy cập dữ liệu của người khác." },
        { term: "Security misconfiguration", vi: "Cấu hình sai", def: "Thiết lập bảo mật bỏ trống, để mặc định, hoặc mở quá rộng." },
        { term: "Injection", vi: "Chèn mã", def: "Dữ liệu đầu vào bị hiểu như lệnh, ví dụ SQL injection." },
        { term: "Supply chain", vi: "Chuỗi cung ứng phần mềm", def: "Thư viện, công cụ, gói mà dự án phụ thuộc." }
      ],
      body: `
<p>Giống bảng \"10 nguyên nhân cháy nhà phổ biến nhất\" của đội phòng cháy: không liệt kê mọi tình huống, nhưng soát đủ 10 mục đó là đã tránh được phần lớn rủi ro.</p>

<h3>Danh sách 2025</h3>
<p>OWASP Top 10:2025 gồm [[owasp-top10]]:</p>
<ol>
  <li><strong>A01 Broken Access Control</strong></li>
  <li><strong>A02 Security Misconfiguration</strong></li>
  <li><strong>A03 Software Supply Chain Failures</strong></li>
  <li>A04 Cryptographic Failures</li>
  <li>A05 Injection</li>
  <li>A06 Insecure Design</li>
  <li>A07 Authentication Failures</li>
  <li>A08 Software or Data Integrity Failures</li>
  <li><strong>A09 Security Logging and Alerting Failures</strong></li>
  <li>A10 Mishandling of Exceptional Conditions</li>
</ol>

<h3>A01 và IDOR</h3>
<p>Danh sách rủi ro API của OWASP đặt <strong>Broken Object Level Authorization</strong> ở vị trí số 1: endpoint nhận mã đối tượng nhưng không kiểm người gọi có quyền với đúng đối tượng đó, nên kẻ tấn công thay bằng mã của người khác [[owasp-api]]. OWASP khuyên không dựa vào việc giấu hay làm ngẫu nhiên mã, mà kiểm quyền với đối tượng cụ thể ở mỗi request [[owasp-authz]].</p>

<div class="practice">
<h4>Soát nhanh cho một tool SME (Firebase, n8n, Apps Script)</h4>
<div class="table-wrap"><table>
<thead><tr><th>Mục</th><th>Câu hỏi soát</th></tr></thead>
<tbody>
<tr><td>A01 Phân quyền</td><td>Rules có mặc định từ chối không? Mỗi collection ai đọc, ai ghi? Thử đăng nhập vai trò thấp và đọc dữ liệu của người khác.</td></tr>
<tr><td>A02 Cấu hình</td><td>Còn luật \"chế độ thử\" mở toàn bộ không? Bucket storage có công khai không? Webhook n8n có ai gọi bừa được không?</td></tr>
<tr><td>A03 Chuỗi cung ứng</td><td>Thư viện, template, skill, MCP server đã đánh giá chưa (A2.3)? Có cập nhật bản vá không?</td></tr>
<tr><td>A05 Injection</td><td>Có ghép chuỗi người dùng nhập vào truy vấn, công thức, HTML không? (Nội dung người dùng chèn vào HTML phải được thoát ký tự.)</td></tr>
<tr><td>A07 Xác thực</td><td>Ai tự tạo được tài khoản? Mật khẩu yếu? Tài khoản người đã nghỉ việc đã khóa chưa?</td></tr>
<tr><td>A08 Toàn vẹn dữ liệu</td><td>Dữ liệu ghi vào có được kiểm định dạng và giá trị không?</td></tr>
<tr><td>A09 Log và cảnh báo</td><td>Có audit log không? Lỗi và thao tác bất thường có ai được báo không?</td></tr>
</tbody></table></div>
<p>Top 10 giúp nhận diện rủi ro phổ biến; không thay cho kiểm thử bảo mật đầy đủ khi hệ thống lớn hoặc giữ dữ liệu nhạy cảm.</p>
</div>
`,
      example: `
<p><strong>Thử IDOR trên chính app đơn hàng của bạn (làm trên môi trường thử, không phải dữ liệu thật):</strong></p>
<ol>
  <li>Tạo hai tài khoản thử với vai trò thu ngân.</li>
  <li>Đăng nhập tài khoản A, mở DevTools → Console, thử đọc một document mà chỉ quản lý được đọc (ví dụ hồ sơ vai trò của B).</li>
  <li>Kỳ vọng: bị từ chối (lỗi quyền). Nếu đọc được → A01, sửa Rules.</li>
  <li>Thử ghi đổi trường <code>role</code> của chính A thành <code>manager</code>. Kỳ vọng: bị từ chối.</li>
  <li>Ghi kết quả vào nhật ký lỗi nếu phát hiện vấn đề.</li>
</ol>
`,
      mistakes: [
        "Nghĩ app nội bộ, ít người dùng thì không cần lo bảo mật.",
        "Để luật thử nghiệm mở toàn bộ quên không đóng.",
        "Chèn thẳng nội dung người dùng nhập vào HTML bằng innerHTML.",
        "Không khóa tài khoản nhân viên đã nghỉ.",
        "Coi Top 10 là checklist đầy đủ."
      ],
      quiz: [
        { q: "Mục số 1 của OWASP Top 10:2025 là gì?", options: ["Injection", "Broken Access Control", "Cryptographic Failures", "Insecure Design"], answer: 1, explain: "A01:2025 là Broken Access Control." },
        { q: "IDOR / BOLA là gì?", options: ["Mật khẩu yếu", "Đổi mã đối tượng trong request để truy cập dữ liệu của người khác do thiếu kiểm quyền", "Lỗi mạng", "Mã hóa yếu"], answer: 1, explain: "Chống bằng kiểm quyền với đúng đối tượng ở mỗi request." },
        { q: "Mục mới nào xuất hiện ở vị trí A10:2025?", options: ["SSRF", "Mishandling of Exceptional Conditions", "XSS", "CSRF"], answer: 1, explain: "A10:2025 là Mishandling of Exceptional Conditions." }
      ]
    },

    /* ---------------------------------------------------------------- B7.3 */
    {
      id: "b7-3",
      keypoints: [
        "OWASP API Top 10 (2023) đáng nhớ: API1 kiểm quyền theo đối tượng, API3 kiểm quyền theo từng trường, API4 tiêu thụ tài nguyên không giới hạn, API6 lạm dụng luồng nghiệp vụ, API10 tin dữ liệu API bên ngoài quá mức.",
        "Kiểm quyền theo trường: người dùng được sửa đơn không có nghĩa được sửa trường giá, người tạo, trạng thái.",
        "Giới hạn tần suất và hạn mức cho mọi thứ tốn tiền: gọi AI, gửi SMS, gửi email, đăng bài.",
        "Dữ liệu từ API bên ngoài (Facebook, ngân hàng, AI) phải kiểm như dữ liệu người dùng nhập.",
        "Firebase API key không phải secret nhưng vẫn nên giới hạn và đặt hạn mức; khóa AI, token Page, khóa service account chỉ ở phía server."
      ],
      title: "Bảo mật API và secrets",
      minutes: 25,
      level: "Practical",
      prereq: ["b7-1", "b4-3"],
      sources: ["owasp-api", "fb-apikeys"],
      problem: "Workflow n8n có webhook nhận đơn, Apps Script có web app công khai, app đơn hàng gọi thẳng Firestore, tool marketing giữ token Facebook. Mỗi chỗ là một \"cửa\" vào hệ thống. Không khóa đúng, một người lạ biết đường dẫn có thể tạo đơn giả, gửi hàng nghìn tin nhắn tốn tiền, hoặc đọc dữ liệu khách.",
      concepts: [
        { term: "Endpoint / Webhook", vi: "Điểm cuối / Móc nối", def: "Địa chỉ nhận request; webhook là địa chỉ để hệ thống khác gọi tới khi có sự kiện." },
        { term: "Rate limiting", vi: "Giới hạn tần suất", def: "Giới hạn số request trong một khoảng thời gian." },
        { term: "Mass assignment", vi: "Gán hàng loạt trường", def: "Cho phép client gửi kèm trường không được sửa, ví dụ role, price." },
        { term: "Quota", vi: "Hạn mức", def: "Mức sử dụng tối đa được phép." },
        { term: "Input validation", vi: "Kiểm tra đầu vào", def: "Kiểm định dạng, kiểu, khoảng giá trị trước khi xử lý." },
        { term: "Shared secret", vi: "Mã bí mật dùng chung", def: "Chuỗi bí mật hai bên cùng biết để xác minh request đến từ đúng nguồn." }
      ],
      body: `
<p>Mỗi API là một cửa ra vào. Cửa nào cũng cần biết ai được vào (xác thực), vào được phòng nào (phân quyền theo đối tượng), động vào được đồ gì trong phòng (phân quyền theo trường), và một người vào ra bao nhiêu lần một phút (giới hạn tần suất).</p>

<h3>Những rủi ro API đáng nhớ</h3>
<p>Theo OWASP API Security Top 10 (2023) [[owasp-api]]:</p>
<ul>
  <li><strong>API1 Broken Object Level Authorization:</strong> nhận mã đối tượng mà không kiểm người gọi có quyền với đối tượng đó.</li>
  <li><strong>API3 Broken Object Property Level Authorization:</strong> thiếu kiểm quyền theo từng trường, làm lộ dữ liệu hoặc cho sửa trường không được sửa.</li>
  <li><strong>API4 Unrestricted Resource Consumption:</strong> không giới hạn băng thông, CPU, bộ nhớ, lưu trữ hoặc dịch vụ tính tiền theo lượt (SMS, email, cuộc gọi), dẫn tới quá tải hoặc tăng chi phí.</li>
  <li><strong>API6 Unrestricted Access to Sensitive Business Flows:</strong> luồng nghiệp vụ như đặt vé, đăng bình luận bị tự động hóa lạm dụng vì thiếu chặn.</li>
  <li><strong>API10 Unsafe Consumption of APIs:</strong> lập trình viên tin dữ liệu từ API bên thứ ba hơn dữ liệu người dùng, nên kẻ tấn công nhắm vào dịch vụ tích hợp.</li>
</ul>

<h3>Khóa và secrets</h3>
<p>Nhắc lại từ B4.3: API key của Firebase công khai theo thiết kế, nhưng tài liệu Firebase vẫn khuyên xem xét giới hạn API và hạn mức cho mọi khóa; với đăng nhập bằng mật khẩu, có thể siết hạn mức các endpoint xác thực để hạn chế dò mật khẩu [[fb-apikeys]]. Khóa Gemini API thì tuyệt đối không để trong code [[fb-apikeys]].</p>

<div class="practice">
<h4>Áp dụng cho các \"cửa\" thường gặp</h4>
<div class="table-wrap"><table>
<thead><tr><th>Cửa</th><th>Rủi ro</th><th>Cách khóa</th></tr></thead>
<tbody>
<tr><td>Firestore từ trình duyệt</td><td>API1, API3</td><td>Rules kiểm vai trò, kiểm người tạo, chỉ cho sửa đúng trường (B7.1)</td></tr>
<tr><td>Webhook n8n</td><td>Ai biết URL cũng gọi được</td><td>Bật xác thực cho webhook (header bí mật), kiểm dữ liệu đầu vào, giới hạn tần suất</td></tr>
<tr><td>Apps Script web app</td><td>Chạy với quyền của người tạo nếu cấu hình như vậy</td><td>Chọn đúng chế độ \"chạy với quyền của ai\" và \"ai được truy cập\"; kiểm đầu vào</td></tr>
<tr><td>Gọi API AI</td><td>API4 chi phí</td><td>Chỉ gọi từ server; trần số lần, trần ngân sách; log</td></tr>
<tr><td>Token Facebook Page</td><td>Lộ là bị đăng bài thay</td><td>Chỉ ở server; quyền tối thiểu; thu hồi khi nghi lộ</td></tr>
<tr><td>Dữ liệu từ ngân hàng, Facebook, AI</td><td>API10</td><td>Kiểm định dạng, khoảng giá trị như dữ liệu người dùng nhập</td></tr>
</tbody></table></div>
<p>Bảng này là áp dụng thực hành; với n8n và Apps Script, xem cách bật xác thực và cài đặt quyền trong tài liệu chính thức của từng công cụ khi triển khai.</p>
</div>
`,
      example: `
<p><strong>Chặn sửa trường không được sửa trên đơn hàng (minh họa):</strong></p>
<pre><code>match /orders/{id} {
  // Thu ngân chỉ được đổi trạng thái sang 'cancelled' và thêm thông tin hủy
  allow update: if hasRole(['cashier','manager'])
    &amp;&amp; resource.data.status == 'posted'
    &amp;&amp; request.resource.data.status == 'cancelled'
    &amp;&amp; request.resource.data.cancelledBy == request.auth.uid
    &amp;&amp; request.resource.data.total == resource.data.total
    &amp;&amp; request.resource.data.items == resource.data.items
    &amp;&amp; request.resource.data.createdBy == resource.data.createdBy;
}</code></pre>
<p>So <code>request.resource.data</code> với <code>resource.data</code> để giữ nguyên các trường tiền và người tạo. Đây là chống API3 trong Firestore.</p>
`,
      mistakes: [
        "Webhook không có xác thực, đặt URL \"khó đoán\" và coi là đủ.",
        "Gọi API AI hoặc gửi SMS từ trình duyệt bằng khóa của mình.",
        "Không có trần chi phí cho dịch vụ tính tiền theo lượt.",
        "Cho client gửi cả document đơn hàng và ghi đè nguyên vẹn, kể cả trường giá và người tạo.",
        "Tin số tiền từ dữ liệu ngân hàng hay AI trả về mà không kiểm."
      ],
      quiz: [
        { q: "API3 Broken Object Property Level Authorization là gì?", options: ["Không đăng nhập", "Thiếu kiểm quyền theo từng trường, cho xem hoặc sửa trường không được phép", "Mạng chậm", "Thiếu log"], answer: 1, explain: "Theo OWASP API Top 10 (2023)." },
        { q: "Vì sao phải đặt trần cho việc gọi AI, gửi SMS?", options: ["Cho đẹp", "Tránh tiêu thụ tài nguyên không giới hạn gây quá tải hoặc tốn tiền (API4)", "Vì luật", "Để chạy nhanh"], answer: 1, explain: "API4 nêu dịch vụ tính tiền theo lượt là rủi ro chi phí." },
        { q: "Dữ liệu trả về từ API bên ngoài nên được xử lý thế nào?", options: ["Tin tuyệt đối", "Kiểm như dữ liệu người dùng nhập", "Bỏ qua", "Lưu thẳng"], answer: 1, explain: "API10 cảnh báo việc tin dữ liệu bên thứ ba quá mức." }
      ]
    },

    /* ---------------------------------------------------------------- B7.4 */
    {
      id: "b7-4",
      keypoints: [
        "Race condition: có một khoảng thời gian tài nguyên dùng chung bị đoạn code khác chạy đồng thời sửa mất, gây kết quả sai hoặc vượt quyền.",
        "Ví dụ trong app đơn hàng: hai người cùng bán món cuối trong kho; hai người cùng lấy số hóa đơn; bấm Lưu hai lần.",
        "Chống tranh chấp: gom đọc–kiểm–ghi vào một transaction (Firestore tự chạy lại khi có xung đột).",
        "Chống trùng: khóa chống trùng (idempotency key) cho thao tác tạo; dùng mã do client tạo sẵn làm ID document, gửi lại không sinh bản thứ hai.",
        "Rules bảo vệ counter: chỉ cho tăng đúng 1, và chỉ khi document chứng từ mang số đó được tạo cùng lúc.",
        "Giao diện: khóa nút sau lần bấm đầu và hiện trạng thái \"đang lưu\"; nhưng vẫn phải chống trùng ở phía dữ liệu."
      ],
      title: "Idempotency và race condition",
      minutes: 25,
      level: "Practical",
      prereq: ["b3-3", "b7-1"],
      sources: ["cwe-362", "fs-tx", "stripe-idem", "fb-conditions"],
      problem: "Mạng chập chờn ở quầy, thu ngân bấm Lưu ba lần vì không thấy phản hồi: ba đơn giống hệt. Hai thu ngân cùng bán thùng cam cuối cùng: kho âm một thùng. Đây là lỗi chỉ xuất hiện khi dùng thật với nhiều người, và gây lệch tiền, lệch kho.",
      concepts: [
        { term: "Race condition", vi: "Tranh chấp đồng thời", def: "Kết quả sai vì hai thao tác chạy cùng lúc chen vào nhau." },
        { term: "TOCTOU", vi: "Kiểm lúc này, dùng lúc khác", def: "Kiểm điều kiện rồi mới dùng; trong khoảng giữa, điều kiện đã bị đổi." },
        { term: "Idempotency", vi: "Tính lũy đẳng", def: "Làm lại nhiều lần cho kết quả như làm một lần." },
        { term: "Idempotency key", vi: "Khóa chống trùng", def: "Mã duy nhất cho một thao tác để nhận ra lần gửi lại." },
        { term: "Client-generated ID", vi: "Mã do client tạo", def: "ID document tạo trước ở máy người dùng, dùng lại khi gửi lại." }
      ],
      body: `
<p>Hai người cùng rút tiền từ một tài khoản chung ở hai cây ATM cùng lúc: mỗi máy đều thấy số dư đủ, cả hai đều rút, tài khoản âm. Đó là tranh chấp đồng thời. Còn gửi một bưu kiện hai lần vì không chắc lần đầu đã gửi chưa là vấn đề trùng lặp.</p>

<h3>Race condition</h3>
<p>MITRE mô tả CWE-362: đoạn code cần dùng tài nguyên chung một cách độc quyền tạm thời, nhưng có một khoảng thời gian mà tài nguyên đó bị một đoạn code khác chạy đồng thời sửa [[cwe-362]]. Hậu quả có thể là đọc, sửa sai dữ liệu, hoặc vượt qua kiểm soát truy cập nếu xảy ra ở code bảo mật [[cwe-362]]. Một biến thể hay gặp là \"kiểm lúc này, dùng lúc khác\" (TOCTOU) [[cwe-362]].</p>

<h3>Chống tranh chấp bằng transaction</h3>
<p>Firestore: nếu client khác sửa document mà transaction đã đọc, Firestore chạy lại toàn bộ transaction; transaction không bao giờ ghi dở [[fs-tx]]. Gom \"đọc tồn – kiểm đủ – trừ tồn – ghi đơn\" vào cùng một transaction thì hai người bán món cuối cùng sẽ có một người thành công, người kia nhận báo \"không đủ tồn\".</p>

<h3>Chống trùng</h3>
<p>Stripe mô tả khóa idempotency: client tạo một mã duy nhất cho thao tác tạo hoặc cập nhật; nếu lỗi kết nối, gửi lại với cùng mã thì không tạo đối tượng thứ hai. Stripe gợi ý dùng UUID v4 và không dùng dữ liệu nhạy cảm làm khóa [[stripe-idem]].</p>
<div class="practice">
<p>Trong Firestore, cách tương tự đơn giản: <strong>tạo ID đơn ở máy trước</strong> khi mở màn hình bán, dùng ID đó làm tên document. Bấm Lưu bao nhiêu lần cũng ghi vào cùng một document. Kết hợp Rules chỉ cho <code>create</code> (không cho ghi đè đơn đã có) thì lần gửi lại sẽ bị từ chối thay vì tạo bản mới.</p>
</div>

<h3>Rules bảo vệ counter</h3>
<p>Dùng <code>resource.data</code> (giá trị đang lưu) và <code>request.resource.data</code> (giá trị sau khi ghi) để chỉ cho counter tăng đúng 1 [[fb-conditions]]. Có thể dùng <code>exists()</code>/<code>get()</code> để kiểm document liên quan [[fb-conditions]].</p>
`,
      example: `
<p><strong>Khung Rules cho counter cấp số hóa đơn (minh họa):</strong></p>
<pre><code>match /counters/{name} {
  allow read: if isActive();
  allow update: if isActive()
    &amp;&amp; request.resource.data.next == resource.data.next + 1   // chỉ tăng đúng 1
    &amp;&amp; request.resource.data.keys().hasOnly(['next']);        // không thêm trường lạ
  allow create, delete: if false;                              // không ai tạo hay xóa counter từ app
}</code></pre>
<p>Mức chặt hơn: yêu cầu document hóa đơn mang số mới được tạo trong cùng lần ghi (dùng các hàm đọc trạng thái sau khi ghi của Rules). Phần này nên làm cùng mentor trong task cổng an toàn app đơn hàng, có test trên Emulator.</p>
<p><strong>Phía giao diện:</strong> sau lần bấm đầu, khóa nút Lưu, hiện \"Đang lưu…\"; khi xong hiện số hóa đơn. Đây là để tiện, còn chống trùng thật nằm ở ID tạo trước và Rules.</p>
`,
      mistakes: [
        "Đọc tồn kho ở một bước, ghi đơn ở bước khác ngoài transaction.",
        "Tạo ID đơn mới mỗi lần bấm Lưu, nên bấm hai lần là hai đơn.",
        "Chỉ khóa nút trên giao diện và nghĩ là đã chống trùng.",
        "Để counter sửa tự do: ai cũng đặt được số bất kỳ.",
        "Bật tự động thử lại cho thao tác tạo mà không có khóa chống trùng."
      ],
      quiz: [
        { q: "TOCTOU là gì?", options: ["Một loại mã hóa", "Kiểm điều kiện rồi mới dùng, nhưng điều kiện đã bị đổi ở giữa", "Lỗi mạng", "Một kiểu backup"], answer: 1, explain: "Time-of-check time-of-use là một biến thể của race condition." },
        { q: "Cách đơn giản chống tạo đơn trùng khi bấm Lưu nhiều lần trong Firestore?", options: ["Bấm chậm lại", "Tạo ID đơn trước ở máy, dùng làm tên document, Rules chỉ cho create", "Xóa đơn trùng mỗi tối", "Tắt mạng"], answer: 1, explain: "Cùng ID thì lần gửi lại không sinh document mới." },
        { q: "Rules nào đảm bảo counter chỉ tăng đúng 1?", options: ["allow write: if true", "request.resource.data.next == resource.data.next + 1", "resource.data.next > 0", "Không làm được"], answer: 1, explain: "So giá trị sau khi ghi với giá trị đang lưu." }
      ]
    },

    /* ---------------------------------------------------------------- B7.5 */
    {
      id: "b7-5",
      keypoints: [
        "Toàn vẹn dữ liệu là điều người dùng tin là đúng; mất dữ liệu, hỏng dữ liệu và không truy cập được lâu đều làm mất niềm tin như nhau.",
        "Đối soát (reconciliation) chạy tách khỏi luồng bán hàng, kiểm các \"bất biến\" (điều luôn phải đúng); \"tin hệ thống lưu trữ, nhưng phải kiểm\".",
        "Bất biến ví dụ: tồn = tổng biến động kho; tổng đơn posted trong ngày = tổng thu tiền + tăng công nợ; số hóa đơn liên tục, không trùng.",
        "Bất biến nên tập trung vào những gì sai thì hại thật; quá chặt sẽ báo sai liên tục, quá lỏng sẽ bỏ sót.",
        "Chênh lệch: ghi lại, tìm nguyên nhân gốc, sửa bằng chứng từ điều chỉnh (không sửa đè), ghi nhật ký lỗi 4 dòng."
      ],
      title: "Đối soát dữ liệu",
      minutes: 30,
      level: "Practical",
      prereq: ["b3-2", "b4-5"],
      sources: ["sre-integrity"],
      problem: "Cuối ngày tiền mặt trong két lệch với báo cáo app đơn hàng 120.000 đồng; tồn cam trên hệ thống 40 thùng nhưng kiểm thực tế 37. Hệ thống tốt không phải là hệ thống không bao giờ lệch, mà là hệ thống phát hiện lệch sớm và truy được vì sao.",
      concepts: [
        { term: "Reconciliation", vi: "Đối soát", def: "So hai nguồn dữ liệu đáng lẽ phải khớp để phát hiện chênh lệch." },
        { term: "Invariant", vi: "Bất biến", def: "Điều kiện luôn phải đúng với dữ liệu, ví dụ tồn không âm." },
        { term: "Out-of-band validation", vi: "Kiểm tra ngoài luồng", def: "Kiểm dữ liệu bằng quy trình riêng, không nằm trong luồng xử lý chính." },
        { term: "Discrepancy", vi: "Chênh lệch", def: "Phần không khớp giữa hai nguồn." },
        { term: "Root cause", vi: "Nguyên nhân gốc", def: "Lý do sâu nhất gây ra lỗi, sửa nó thì lỗi không lặp lại." }
      ],
      body: `
<p>Cuối ca, thu ngân đếm két và so với máy tính tiền. Không ai nghĩ việc đếm két là thừa dù máy tính tiền \"luôn đúng\". Đối soát dữ liệu là đếm két cho cả hệ thống.</p>

<h3>Góc nhìn từ Google SRE</h3>
<p>Chương Data Integrity trong sách SRE của Google [[sre-integrity]]:</p>
<ul>
  <li>Toàn vẹn dữ liệu do người dùng định nghĩa: là điều người dùng tin là đúng. Người dùng thường không phân biệt được mất dữ liệu, hỏng dữ liệu hay không truy cập được lâu.</li>
  <li><strong>Kiểm tra ngoài luồng</strong> (out-of-band validation): các trình kiểm chạy tách khỏi luồng phục vụ, trong và giữa các kho dữ liệu, để xác nhận dữ liệu vẫn đúng.</li>
  <li>Nên tập trung vào <strong>bất biến</strong> mà vi phạm sẽ gây hại nghiêm trọng; kiểm quá chặt sẽ vỡ khi có thay đổi hợp lệ, quá lỏng sẽ bỏ sót hỏng thật.</li>
  <li>Một số trình kiểm có thể tự sửa các lệch đã biết. Nguyên tắc: <em>tin hệ thống lưu trữ, nhưng phải kiểm</em>.</li>
</ul>

<div class="practice">
<h4>Bất biến cho hệ thống bán hàng – kho – quỹ</h4>
<div class="table-wrap"><table>
<thead><tr><th>Bất biến</th><th>Kiểm khi nào</th><th>Lệch thì nghi gì</th></tr></thead>
<tbody>
<tr><td>Tồn hiện tại = tổng biến động kho của mặt hàng</td><td>Hằng ngày</td><td>Có thao tác sửa tồn không qua sổ biến động</td></tr>
<tr><td>Không mặt hàng nào tồn âm</td><td>Hằng ngày</td><td>Bán quá tồn do tranh chấp, nhập thiếu phiếu</td></tr>
<tr><td>Tổng tiền đơn posted trong ngày = tiền mặt thu + chuyển khoản + tăng công nợ</td><td>Cuối ngày</td><td>Thu tiền ngoài hệ thống, đơn hủy chưa hoàn</td></tr>
<tr><td>Tiền mặt kiểm đếm = tồn quỹ đầu ngày + thu − chi</td><td>Cuối ca</td><td>Thiếu phiếu chi, nhầm tiền thối</td></tr>
<tr><td>Số hóa đơn liên tục, không trùng, không nhảy</td><td>Hằng ngày</td><td>Counter bị sửa, lỗi transaction</td></tr>
<tr><td>Mọi đơn đã hủy có lý do và có dòng nhập lại kho</td><td>Hằng tuần</td><td>Hủy không đúng quy trình</td></tr>
<tr><td>Tồn hệ thống ≈ tồn kiểm thực tế</td><td>Định kỳ kiểm kho</td><td>Hao hụt, nhập sai, bán không ghi</td></tr>
</tbody></table></div>
<h4>Khi phát hiện chênh lệch</h4>
<ol>
  <li>Ghi lại: ngày, bất biến nào, lệch bao nhiêu, ai phát hiện.</li>
  <li>Khoanh vùng theo quy trình gỡ lỗi: dữ liệu, code, cấu hình, quyền, hay thao tác người.</li>
  <li>Sửa bằng <strong>chứng từ điều chỉnh</strong> có lý do, không sửa đè số liệu.</li>
  <li>Sửa nguyên nhân gốc; ghi nhật ký lỗi 4 dòng (triệu chứng, nguyên nhân gốc, cách sửa, cách phòng tránh).</li>
</ol>
</div>
`,
      example: `
<p><strong>Báo cáo đối soát cuối ngày tự động (mô tả luồng):</strong></p>
<ol>
  <li>23:00 workflow chạy, tính các bất biến cho ngày hôm đó.</li>
  <li>Ghi kết quả vào bảng \"Đối soát\": ngày, bất biến, giá trị A, giá trị B, chênh lệch, trạng thái (Khớp / Lệch).</li>
  <li>Có dòng Lệch → gửi tin cho kế toán kèm danh sách.</li>
  <li>Sáng hôm sau kế toán xử lý từng dòng, ghi nguyên nhân và chứng từ điều chỉnh, đổi trạng thái \"Đã xử lý\".</li>
</ol>
<p>Lưu ý: workflow chỉ <strong>đọc và báo</strong>, không tự sửa số liệu tiền và kho.</p>
`,
      templates: [
        { title: "Bảng theo dõi đối soát", text:
`BẢNG ĐỐI SOÁT — [Tháng]

Ngày | Bất biến | Nguồn A | Giá trị A | Nguồn B | Giá trị B | Chênh lệch | Trạng thái | Nguyên nhân | Chứng từ điều chỉnh | Người xử lý
-----|----------|---------|-----------|---------|-----------|------------|------------|-------------|---------------------|------------
     |          |         |           |         |           |            | Khớp/Lệch/Đã xử lý |       |                     |

DANH SÁCH BẤT BIẾN ĐANG KIỂM
1. ............................ — tần suất: ......
2. ............................ — tần suất: ......

NHẬT KÝ LỖI (mỗi chênh lệch đã tìm ra nguyên nhân)
- Triệu chứng:
- Nguyên nhân gốc:
- Cách sửa:
- Cách phòng tránh:` }
      ],
      mistakes: [
        "Tin hệ thống luôn đúng, không bao giờ đối soát.",
        "Sửa thẳng số tồn hoặc số tiền cho khớp mà không có chứng từ điều chỉnh.",
        "Để workflow đối soát tự sửa dữ liệu tiền và kho.",
        "Đặt bất biến quá chặt, báo sai mỗi ngày, rồi mọi người bỏ qua cảnh báo.",
        "Phát hiện lệch nhưng không tìm nguyên nhân gốc, lệch lặp lại."
      ],
      quiz: [
        { q: "Theo Google SRE, kiểm tra ngoài luồng (out-of-band) là gì?", options: ["Kiểm bằng tay mỗi giờ", "Trình kiểm chạy tách khỏi luồng phục vụ để xác nhận dữ liệu vẫn đúng", "Tắt hệ thống để kiểm", "Kiểm qua email"], answer: 1, explain: "Validators chạy riêng, trong và giữa các kho dữ liệu." },
        { q: "Phát hiện tồn hệ thống lệch tồn thực tế, nên sửa thế nào?", options: ["Ghi đè số tồn cho khớp", "Lập chứng từ điều chỉnh có lý do, tìm nguyên nhân gốc", "Xóa mặt hàng", "Bỏ qua"], answer: 1, explain: "Giữ dấu vết và sửa nguyên nhân." },
        { q: "Bất biến nên tập trung vào gì?", options: ["Mọi thứ có thể kiểm", "Những điều mà vi phạm sẽ gây hại nghiêm trọng", "Chỉ màu giao diện", "Số lần đăng nhập"], answer: 1, explain: "Quá chặt thì báo sai, quá lỏng thì bỏ sót; tập trung vào cái gây hại thật." }
      ]
    },

    /* ---------------------------------------------------------------- B7.6 */
    {
      id: "b7-6",
      keypoints: [
        "NIST CSF 2.0 có sáu chức năng: Govern, Identify, Protect, Detect, Respond, Recover. Dùng làm khung kiểm tra mình đã lo đủ trước, trong và sau sự cố chưa.",
        "Bảo vệ nhiều lớp: soft delete (lớp 1) → sao lưu và khôi phục (lớp 2) → phát hiện sớm bằng đối soát (lớp 3). Nhân bản không thay được khả năng khôi phục vì nó nhân bản cả lỗi.",
        "Không ai thật sự muốn sao lưu; điều người ta muốn là khôi phục được. Chỉ biết khôi phục được khi đã thực sự khôi phục thử.",
        "Test Rules bằng Firebase Emulator Suite và thư viện @firebase/rules-unit-testing trước khi deploy; thư viện này không chạm dữ liệu thật.",
        "Khi sự cố: dừng thiệt hại trước (khóa tài khoản, đóng Rules, thu hồi khóa), giữ bằng chứng, khôi phục, rồi mới tìm nguyên nhân và ghi nhật ký."
      ],
      title: "Ứng phó sự cố và checklist bảo mật tổng hợp",
      minutes: 30,
      level: "Essential",
      prereq: ["b7-1", "b4-4", "a3-7"],
      sources: ["nist-csf", "sre-integrity", "fb-tests"],
      problem: "Bài cuối của module gom mọi thứ thành hai công cụ dùng được ngay: một kịch bản xử lý khi có sự cố (lộ khóa, xóa nhầm, tài khoản bị chiếm, AI làm sai), và một checklist để soát trước khi thêm người dùng hoặc bàn giao cho khách.",
      concepts: [
        { term: "Incident", vi: "Sự cố", def: "Sự việc làm ảnh hưởng tới an toàn, toàn vẹn hoặc khả năng dùng của hệ thống." },
        { term: "Containment", vi: "Khoanh vùng thiệt hại", def: "Hành động ngăn sự cố lan rộng trước khi sửa tận gốc." },
        { term: "Defense in depth", vi: "Bảo vệ nhiều lớp", def: "Nhiều lớp bảo vệ chồng nhau, lớp này hỏng còn lớp khác." },
        { term: "Emulator", vi: "Trình giả lập", def: "Bản chạy cục bộ của dịch vụ để thử nghiệm mà không chạm dữ liệu thật." },
        { term: "Postmortem", vi: "Rà soát sau sự cố", def: "Ghi lại chuyện gì xảy ra, vì sao, và sửa gì để không lặp lại, không đổ lỗi cá nhân." }
      ],
      body: `
<p>Phòng cháy chữa cháy có ba phần: phòng (bình chữa cháy, ổ điện an toàn), phát hiện (đầu báo khói), và xử lý (lối thoát hiểm, ai gọi cứu hỏa, tập dượt). Bảo mật hệ thống cũng cần đủ ba phần, và phải tập dượt trước khi cháy thật.</p>

<h3>Khung NIST CSF 2.0</h3>
<p>NIST Cybersecurity Framework 2.0 gồm sáu chức năng chạy song song và liên tục: <strong>Govern</strong>, <strong>Identify</strong>, <strong>Protect</strong>, <strong>Detect</strong>, <strong>Respond</strong>, <strong>Recover</strong> [[nist-csf]].</p>
<div class="practice">
<div class="table-wrap"><table>
<thead><tr><th>Chức năng</th><th>Với tool SME nghĩa là</th></tr></thead>
<tbody>
<tr><td>Govern</td><td>Ai chịu trách nhiệm bảo mật, quy tắc nào bắt buộc (nguyên tắc dự án)</td></tr>
<tr><td>Identify</td><td>Danh sách hệ thống, dữ liệu, tài khoản, khóa đang có</td></tr>
<tr><td>Protect</td><td>Rules, phân quyền, secrets, sao lưu</td></tr>
<tr><td>Detect</td><td>Audit log, cảnh báo lỗi, đối soát</td></tr>
<tr><td>Respond</td><td>Kịch bản sự cố bên dưới</td></tr>
<tr><td>Recover</td><td>Khôi phục từ sao lưu, đã thử định kỳ</td></tr>
</tbody></table></div>
<p>Cột phải là cách áp dụng thực hành, không phải nội dung của NIST.</p>
</div>

<h3>Bảo vệ nhiều lớp</h3>
<p>Google SRE mô tả ba lớp [[sre-integrity]]: <strong>soft delete</strong> (dữ liệu bị xóa được giấu và giữ một thời gian để khôi phục, chống lỗi người dùng, lỗi lập trình, tài khoản bị chiếm), <strong>sao lưu và khôi phục</strong> nhiều tầng, và <strong>phát hiện sớm</strong> bằng kiểm tra ngoài luồng. Nhân bản dữ liệu <strong>không thay được</strong> khả năng khôi phục, vì nó nhân bản cả dữ liệu hỏng và lệnh xóa nhầm [[sre-integrity]]. Câu nổi tiếng: không ai thật sự muốn sao lưu, điều người ta muốn là <strong>khôi phục</strong>; và chỉ biết khôi phục được khi đã thực sự làm [[sre-integrity]].</p>

<h3>Test Rules trước khi deploy</h3>
<p>Firebase Local Emulator Suite cho chạy và tự động hóa test Security Rules ở máy. Thư viện <code>@firebase/rules-unit-testing</code> giả lập người dùng đã và chưa đăng nhập, luôn kết nối emulator và không bao giờ chạm dữ liệu thật; có hàm <code>assertSucceeds</code> và <code>assertFails</code> để khẳng định thao tác được phép hoặc bị chặn [[fb-tests]]. Lưu ý: nếu emulator không tìm thấy file rules đã khai báo, nó coi mọi project là mở [[fb-tests]], nên phải chắc chắn đã nạp đúng file.</p>
`,
      example: `
<p><strong>Test Rules tối thiểu cho app đơn hàng (ý tưởng, viết bằng thư viện ở trên):</strong></p>
<ul>
  <li>Chưa đăng nhập → đọc <code>orders</code>: <strong>bị chặn</strong>.</li>
  <li>Đăng nhập nhưng không có document trong <code>users</code> → đọc bất kỳ: <strong>bị chặn</strong>.</li>
  <li>Thu ngân → tạo đơn với <code>createdBy</code> là chính mình: <strong>được</strong>; với <code>createdBy</code> người khác: <strong>bị chặn</strong>.</li>
  <li>Thu ngân → sửa giá sản phẩm: <strong>bị chặn</strong>.</li>
  <li>Bất kỳ ai → xóa đơn: <strong>bị chặn</strong>.</li>
  <li>Thu ngân → tự đổi <code>role</code> của mình: <strong>bị chặn</strong>.</li>
  <li>Bất kỳ ai → đặt counter nhảy 2 số: <strong>bị chặn</strong>.</li>
</ul>
<p>Mỗi dòng là một test. Chỉ deploy Rules mới khi toàn bộ test qua.</p>
`,
      templates: [
        { title: "Kịch bản xử lý sự cố", text:
`KỊCH BẢN SỰ CỐ — [Hệ thống]
Người liên hệ chính: ......   Dự phòng: ......

BƯỚC 1. DỪNG THIỆT HẠI (trong vài phút đầu)
[ ] Nghi lộ khóa/token: thu hồi hoặc đổi ngay (Firebase, AI, Facebook...)
[ ] Nghi tài khoản bị chiếm: khóa tài khoản, đăng xuất mọi phiên
[ ] Dữ liệu bị sửa/xóa hàng loạt: siết Rules (chặn ghi tạm thời), tắt workflow/AI liên quan
[ ] Báo người dùng chuyển sang ghi sổ tay tạm thời nếu cần

BƯỚC 2. GIỮ BẰNG CHỨNG
[ ] Chụp/xuất audit log, log workflow, lịch sử thay đổi Rules
[ ] Ghi lại thời điểm phát hiện, ai phát hiện, đã làm gì

BƯỚC 3. KHÔI PHỤC
[ ] Xác định thời điểm dữ liệu còn đúng (RPO)
[ ] Khôi phục từ sao lưu vào database mới, kiểm vài con số trước khi chuyển sang dùng
[ ] Nhập bù dữ liệu từ sổ tay trong thời gian sự cố

BƯỚC 4. SAU SỰ CỐ
[ ] Tìm nguyên nhân gốc (không đổ lỗi cá nhân)
[ ] Sửa nguyên nhân, thêm test/cảnh báo để phát hiện sớm hơn
[ ] Nhật ký 4 dòng: triệu chứng / nguyên nhân gốc / cách sửa / cách phòng tránh
[ ] Cập nhật kịch bản này nếu thiếu bước` },
        { title: "Checklist bảo mật trước khi thêm người dùng hoặc bàn giao", text:
`CHECKLIST BẢO MẬT — [Hệ thống] — [Ngày]

XÁC THỰC VÀ PHÂN QUYỀN
[ ] Kiểm soát được ai tạo tài khoản; chỉ tài khoản trong danh sách cho phép mới làm được việc
[ ] Phân quyền theo vai trò dựa trên UID; người dùng không tự đổi được vai trò
[ ] Rules mặc định từ chối; mỗi collection có luật riêng
[ ] Chặn xóa chứng từ; chỉ hủy/điều chỉnh có lý do
[ ] Chặn sửa trường tiền, người tạo trên chứng từ đã ghi
[ ] Counter chỉ tăng đúng 1, cấp số bằng transaction
[ ] createdBy / createdAt (giờ server) trên mọi chứng từ
[ ] Storage: chỉ người đăng nhập, giới hạn loại và dung lượng file, không công khai

TEST
[ ] Có bộ test Rules chạy trên Emulator, toàn bộ qua
[ ] Đã thử với tài khoản vai trò thấp trên môi trường thử

SECRETS VÀ MÃ NGUỒN
[ ] Code ở repo private; .gitignore đúng; không có secret trong lịch sử
[ ] Khóa AI, token, service account chỉ ở phía server
[ ] Có môi trường thử (staging) tách khỏi dữ liệu thật

PHÁT HIỆN
[ ] Audit log chỉ ghi thêm, ghi trong cùng transaction
[ ] Cảnh báo khi lỗi workflow, khi vượt trần chi phí
[ ] Đối soát hằng ngày các bất biến chính

KHÔI PHỤC
[ ] Sao lưu tự động + bản ở nơi khác; đã thử khôi phục: ngày ......
[ ] Có kịch bản sự cố, mọi người liên quan biết

AI (nếu có)
[ ] Công cụ của AI chỉ đọc hoặc qua người duyệt
[ ] Có bộ đánh giá, trần chi phí, log

Người kiểm: ......   Kết luận: [ ] Đạt   [ ] Chưa đạt — việc còn thiếu: ......` }
      ],
      mistakes: [
        "Chỉ nghĩ tới phòng, không có kế hoạch khi sự cố đã xảy ra.",
        "Khi sự cố, lao vào sửa code ngay mà quên thu hồi khóa và giữ bằng chứng.",
        "Deploy Rules mới không có test.",
        "Chạy emulator mà không nạp đúng file rules, tưởng rules đã chặt.",
        "Sau sự cố không ghi lại, lần sau gặp lại mất thời gian như cũ."
      ],
      quiz: [
        { q: "Sáu chức năng của NIST CSF 2.0 là gì?", options: ["Plan, Do, Check, Act, Report, Close", "Govern, Identify, Protect, Detect, Respond, Recover", "Build, Test, Deploy, Monitor, Fix, Repeat", "Login, Read, Write, Delete, Backup, Restore"], answer: 1, explain: "CSF 2.0 thêm Govern vào năm chức năng cũ." },
        { q: "Vì sao nhân bản dữ liệu không thay được sao lưu?", options: ["Vì đắt", "Vì nó nhân bản cả dữ liệu hỏng và lệnh xóa nhầm", "Vì chậm", "Vì không hợp pháp"], answer: 1, explain: "Theo Google SRE." },
        { q: "Thư viện @firebase/rules-unit-testing kết nối tới đâu?", options: ["Database thật", "Luôn kết nối emulator, không chạm dữ liệu thật", "Google Sheets", "Không kết nối"], answer: 1, explain: "Theo tài liệu Firebase về unit test cho Rules." },
        { q: "Bước đầu tiên khi nghi lộ token Facebook Page?", options: ["Viết báo cáo", "Thu hồi hoặc đổi token để dừng thiệt hại", "Xóa repo", "Chờ xem"], answer: 1, explain: "Dừng thiệt hại trước, rồi mới điều tra." }
      ]
    }
  ]
});
