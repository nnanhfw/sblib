/* Module C4 — Công cụ AI cho người build (Claude Code)
   Nguồn kiểm tra ngày 18/11/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn.
   Claude Code thay đổi nhanh: tên lệnh, giao diện có thể khác theo phiên bản. Luôn đối chiếu tài liệu chính thức. */
LMS.addModule({
  id: "c4",
  code: "C4",
  title: "Công cụ AI cho người build",
  intro: "Bạn đang build bằng Claude Code mỗi ngày. Module này dạy dùng nó như một người làm nghề: viết CLAUDE.md để AI hiểu dự án, đóng gói quy trình thành skill, giao việc phụ cho subagent, dùng hook cho những gì bắt buộc phải xảy ra, nối dữ liệu qua MCP, cài plugin của người khác, và kiểm tra an toàn trước khi cài. Công cụ đổi nhanh, nên mọi chi tiết ở đây ghi theo tài liệu chính thức tại ngày kiểm tra.",
  checked: "18/11/2026",

  sources: {
    "cc-memory": { title: "How Claude remembers your project (CLAUDE.md)", publisher: "Anthropic, Claude Code Docs", url: "https://code.claude.com/docs/en/memory" },
    "cc-skills": { title: "Extend Claude with skills", publisher: "Anthropic, Claude Code Docs", url: "https://code.claude.com/docs/en/skills" },
    "cc-subagents": { title: "Create custom subagents", publisher: "Anthropic, Claude Code Docs", url: "https://code.claude.com/docs/en/sub-agents" },
    "cc-hooks": { title: "Automate actions with hooks", publisher: "Anthropic, Claude Code Docs", url: "https://code.claude.com/docs/en/hooks-guide" },
    "cc-plugins": { title: "Plugins overview", publisher: "Anthropic, Claude Code Docs", url: "https://code.claude.com/docs/en/plugins" },
    "cc-mcp": { title: "Connect Claude Code to tools via MCP", publisher: "Anthropic, Claude Code Docs", url: "https://code.claude.com/docs/en/mcp" },
    "cc-security": { title: "Security", publisher: "Anthropic, Claude Code Docs", url: "https://code.claude.com/docs/en/security" }
  },

  lessons: [
    /* ---------------------------------------------------------------- C4.1 */
    {
      id: "c4-1",
      keypoints: [
        "CLAUDE.md: file markdown Claude đọc đầu mỗi phiên. Các cấp: người dùng (~/.claude/CLAUDE.md), dự án (./CLAUDE.md, commit chung), cá nhân trong dự án (CLAUDE.local.md, thêm vào .gitignore).",
        "CLAUDE.md là ngữ cảnh, không phải luật bắt buộc; việc phải chặn chắc chắn thì dùng hook.",
        "Viết cụ thể (\"chạy npm test trước khi commit\" thay vì \"nhớ test\"), ngắn (dưới khoảng 200 dòng), có tiêu đề, không mâu thuẫn. /init tạo bản đầu; /memory xem và mở file đang nạp.",
        "Chọn đúng cơ chế: quy trình nhiều bước → skill; hướng dẫn riêng cho một thư mục → rule theo đường dẫn; việc luôn phải xảy ra → hook.",
        "Chế độ quyền quyết định việc gì Claude làm không cần hỏi; bạn chịu trách nhiệm xem lại code và lệnh trước khi duyệt."
      ],
      title: "Claude Code: CLAUDE.md và cách làm việc",
      minutes: 30,
      level: "Essential",
      prereq: ["a3-5", "c3-3"],
      sources: ["cc-memory", "cc-security"],
      templates: [
        { title: "CLAUDE.md mẫu cho dự án app đơn hàng", text: `# App đơn hàng (HTML + Firestore)

## Bối cảnh
- App nội bộ, 2–3 người dùng. Dữ liệu tiền, công nợ, tồn kho là dữ liệu thật.
- Collections: products, customers, orders, debtTx, cashTx, inventoryTx, purchases, cashChecks, counters.

## Lệnh
- Chạy emulator: firebase emulators:start
- Không deploy. Không chạy lệnh nào trỏ tới dự án Firebase thật.

## Quy tắc nghiệp vụ (bắt buộc)
- Chứng từ đã ghi không xóa; chỉ hủy (status = "void") hoặc tạo bút toán điều chỉnh.
- Mọi bản ghi mới có createdBy (uid) và createdAt (serverTimestamp).
- Cấp số chứng từ qua counters bằng transaction.
- Tiền VND lưu số nguyên đồng.
- Ngày chứng từ tính theo giờ Việt Nam bằng hàm toVnDate() trong src/date.js; không cắt từ toISOString().

## Cách làm việc
- Chỉ sửa file liên quan tới yêu cầu. Không định dạng lại code ngoài phạm vi.
- Không sửa firestore.rules trừ khi được yêu cầu rõ; nếu sửa, giải thích từng dòng thay đổi.
- Không dùng innerHTML với dữ liệu người dùng; dùng textContent.
- Mỗi yêu cầu: tóm tắt thay đổi + rủi ro + cách thử trên emulator.
- Giải thích bằng tiếng Việt; thuật ngữ giữ tiếng Anh.` }
      ],
      problem: "Mỗi phiên Claude Code bắt đầu \"trắng\": nó không nhớ rằng chứng từ không được xóa, rằng tiền lưu số nguyên, rằng không được đụng dữ liệu thật. Bạn phải nhắc lại mỗi lần, hoặc tệ hơn, quên nhắc. CLAUDE.md giải quyết việc đó, nhưng chỉ khi viết đúng và hiểu giới hạn của nó.",
      concepts: [
        { term: "CLAUDE.md", vi: "File hướng dẫn dự án", def: "File markdown chứa chỉ dẫn lâu dài, Claude Code đọc đầu mỗi phiên." },
        { term: "Context window", vi: "Cửa sổ ngữ cảnh", def: "Lượng văn bản model xem được trong một lúc; file dài chiếm chỗ." },
        { term: "/init, /memory", vi: "Lệnh khởi tạo, xem bộ nhớ", def: "/init tạo CLAUDE.md đầu tiên từ code; /memory liệt kê và mở các file đang nạp." },
        { term: "Import @path", vi: "Nhúng file", def: "Trong CLAUDE.md, @đường_dẫn để nạp thêm file khác." },
        { term: "Permission mode", vi: "Chế độ quyền", def: "Thiết lập việc nào Claude làm không cần hỏi bạn." },
        { term: "Prompt injection", vi: "Chèn lệnh vào prompt", def: "Văn bản độc hại tìm cách ghi đè chỉ dẫn của AI." }
      ],
      body: `
<p>CLAUDE.md giống <strong>sổ bàn giao ca</strong> dán ở quầy: nhân viên ca mới (mỗi phiên Claude) đọc trước khi làm. Sổ ngắn, rõ, cụ thể thì được làm theo; sổ dài mười trang, mâu thuẫn nhau thì người đọc chọn đại một điều. Nhưng sổ bàn giao không phải ổ khóa: muốn chắc chắn không ai mở két thì phải khóa két (hook).</p>

<h3>CLAUDE.md nằm ở đâu, nạp thế nào</h3>
<div class="table-wrap"><table>
<thead><tr><th>Cấp</th><th>Vị trí</th><th>Dùng cho</th></tr></thead>
<tbody>
<tr><td>Người dùng</td><td><code>~/.claude/CLAUDE.md</code></td><td>Sở thích cá nhân cho mọi dự án</td></tr>
<tr><td>Dự án</td><td><code>./CLAUDE.md</code> hoặc <code>./.claude/CLAUDE.md</code></td><td>Chỉ dẫn chung, commit vào repo</td></tr>
<tr><td>Cá nhân trong dự án</td><td><code>./CLAUDE.local.md</code></td><td>Riêng bạn, thêm vào .gitignore</td></tr>
</tbody></table></div>
<ul>
  <li>Claude đọc các file này <strong>đầu mỗi phiên</strong>, nhưng coi chúng là <strong>ngữ cảnh, không phải cấu hình bắt buộc</strong>; muốn chặn một hành động bất kể Claude quyết định gì thì dùng hook PreToolUse [[cc-memory]].</li>
  <li>Các file tìm thấy được <strong>nối lại</strong>, không đè nhau; chỉ dẫn gần thư mục bạn mở Claude được đọc sau cùng [[cc-memory]].</li>
  <li><code>/init</code> phân tích code và tạo file ban đầu (lệnh build, test, quy ước); có file rồi thì đề xuất cải thiện thay vì ghi đè. <code>/memory</code> liệt kê các file đang nạp và mở để sửa. CLAUDE.md có thể nhúng file khác bằng <code>@đường_dẫn</code> [[cc-memory]].</li>
</ul>

<h3>Viết thế nào cho được làm theo</h3>
<p>Theo tài liệu [[cc-memory]]:</p>
<ul>
  <li><strong>Cụ thể</strong>: \"chạy npm test trước khi commit\" thay vì \"test thay đổi của bạn\".</li>
  <li><strong>Ngắn</strong>: nhắm dưới khoảng 200 dòng mỗi file; file dài tốn ngữ cảnh và bị làm theo kém hơn.</li>
  <li><strong>Có cấu trúc</strong>: tiêu đề và gạch đầu dòng.</li>
  <li><strong>Không mâu thuẫn</strong>: hai quy tắc trái nhau thì Claude có thể chọn tùy ý một cái.</li>
  <li><strong>Đúng cơ chế</strong>: quy trình nhiều bước nên là skill; hướng dẫn riêng cho một thư mục nên là rule theo đường dẫn trong <code>.claude/rules/</code>; việc luôn phải xảy ra nên là hook.</li>
</ul>

<h3>Quyền và trách nhiệm</h3>
<p>Chế độ quyền của phiên quyết định Claude được làm gì mà không hỏi. Ở chế độ thủ công, Claude bắt đầu chỉ có quyền đọc và hỏi bạn trước khi sửa file, chạy test, chạy lệnh. Tài liệu ghi rõ: <strong>bạn chịu trách nhiệm xem lại code và lệnh được đề xuất trước khi duyệt</strong>. Với nội dung không tin cậy: xem lệnh trước khi duyệt, tránh đưa thẳng nội dung lạ cho Claude, kiểm thay đổi ở file quan trọng [[cc-security]]. Chế độ mặc định có thể khác theo phiên bản và nơi chạy; xem trang Permission modes trong tài liệu khi cần [[cc-security]].</p>

<div class="practice">
<h4>Gắn với nguyên tắc dự án</h4>
<ul>
  <li>Đưa <strong>quy tắc kế toán</strong> (không xóa chứng từ, có createdBy/createdAt, tiền số nguyên, ngày theo giờ VN) vào CLAUDE.md của app đơn hàng. Đây là thứ AI hay \"quên\" nhất.</li>
  <li>CLAUDE.md không thay được Security Rules: Claude có thể làm sai dù đã được dặn. Lớp bảo vệ thật vẫn là rules + đọc diff (C3.3).</li>
  <li>Mỗi lần phải sửa cùng một lỗi của AI hai lần: thêm một dòng vào CLAUDE.md.</li>
</ul>
</div>
`,
      example: `
<p><strong>Bài tập đọc: CLAUDE.md này có 4 vấn đề.</strong></p>
<pre><code># Dự án
- Code sạch, chuẩn.
- Luôn test kỹ.
- Có thể xóa đơn hàng sai.
- Không bao giờ xóa dữ liệu.
- Khóa Gemini: AIza....
(... thêm 600 dòng ghi chép cuộc họp ...)</code></pre>
<p><em>Đáp án:</em> (1) \"Code sạch\", \"test kỹ\" quá chung, không làm theo được; viết lệnh test cụ thể. (2) \"Có thể xóa đơn\" và \"không bao giờ xóa\" mâu thuẫn. (3) <strong>Khóa API trong CLAUDE.md</strong>: file dự án được commit, khóa bị lộ; thu hồi khóa ngay (C3.2). (4) Quá dài, nhét ghi chép họp: tốn ngữ cảnh, giảm mức làm theo. Ghi chép đưa sang file riêng, cần thì nhúng bằng @.</p>
`,
      mistakes: [
        "Viết chỉ dẫn chung chung (\"code tốt\", \"cẩn thận\").",
        "Để CLAUDE.md dài hàng trăm dòng, có mâu thuẫn.",
        "Coi CLAUDE.md là hàng rào bảo mật.",
        "Ghi khóa, mật khẩu, dữ liệu khách vào CLAUDE.md.",
        "Duyệt lệnh mà không đọc."
      ],
      quiz: [
        { q: "CLAUDE.md có phải luật bắt buộc mà Claude không thể vi phạm?", options: ["Có", "Không; là ngữ cảnh. Muốn chặn chắc chắn thì dùng hook", "Chỉ với file dự án", "Chỉ khi viết in hoa"], answer: 1, explain: "Claude treats them as context, not enforced configuration." },
        { q: "Ghi chú riêng của bạn cho một dự án, không muốn commit, đặt ở đâu?", options: ["./CLAUDE.md", "./CLAUDE.local.md (thêm vào .gitignore)", "README.md", "package.json"], answer: 1, explain: "Cấp cá nhân trong dự án." },
        { q: "Quy trình nhiều bước dùng lặp lại nên đặt ở đâu?", options: ["CLAUDE.md", "Một skill", "Hook", "Commit message"], answer: 1, explain: "Theo mục \"use the right mechanism\"." }
      ]
    },

    /* ---------------------------------------------------------------- C4.2 */
    {
      id: "c4-2",
      keypoints: [
        "Skill = thư mục có SKILL.md (phần đầu name + description, rồi hướng dẫn). Claude chọn dùng skill dựa vào description; thân skill chỉ nạp khi dùng.",
        "Vị trí: ~/.claude/skills/ (mọi dự án của bạn), .claude/skills/ (dự án, commit chung), trong plugin. Gọi tay bằng /tên-skill.",
        "disable-model-invocation: true = chỉ bạn gọi được (dùng cho việc có tác dụng phụ như deploy). allowed-tools chỉ bỏ bớt hỏi quyền, không giới hạn công cụ.",
        "Subagent: trợ lý chuyên biệt chạy trong ngữ cảnh riêng, prompt riêng, công cụ riêng; trả về bản tóm tắt, giữ cuộc trò chuyện chính gọn. Định nghĩa trong .claude/agents/ hoặc ~/.claude/agents/.",
        "Có sẵn: Explore (chỉ đọc, tìm trong code), Plan (nghiên cứu khi lập kế hoạch), general-purpose. Giới hạn tools của subagent để nó chỉ làm đúng việc (ví dụ reviewer chỉ đọc)."
      ],
      title: "Skill và subagent",
      minutes: 30,
      level: "Practical",
      prereq: ["c4-1", "a3-5"],
      sources: ["cc-skills", "cc-subagents"],
      templates: [
        { title: "Subagent đọc duyệt thay đổi app đơn hàng (chỉ đọc)", text: `---
name: orders-reviewer
description: Đọc duyệt thay đổi chưa commit của dự án app đơn hàng trước khi merge. Dùng khi người dùng hỏi review diff, kiểm tra thay đổi, hoặc trước khi commit.
tools: Read, Glob, Grep, Bash(git diff *), Bash(git status *)
---

Bạn là người đọc duyệt code cho app đơn hàng (HTML + Firestore) quản lý tiền, công nợ, tồn kho.
Chỉ đọc. Không sửa file. Không chạy lệnh ghi.

Quy trình:
1. git diff --stat: liệt kê file đổi; đánh dấu file ngoài phạm vi yêu cầu.
2. Đọc trước: firestore.rules, mọi chỗ tính tiền, công nợ, tồn kho, counters, hủy/sửa chứng từ.
3. Soi: xóa chứng từ thật; thiếu createdBy/createdAt; ghi không có await; đọc-rồi-ghi không có transaction;
   innerHTML với dữ liệu người dùng; khóa API trong code; cắt ngày từ toISOString(); dòng "-" xóa mất kiểm tra.
4. Giá trị biên: 0, rỗng, ngày cuối tháng, 0h–7h sáng, bấm hai lần.

Trả về bằng tiếng Việt:
- Mức rủi ro: Thấp / Trung bình / Cao
- Danh sách vấn đề: file:dòng – vấn đề – vì sao – gợi ý sửa
- Những gì người dùng cần tự giải thích lại trước khi merge (vùng nhạy cảm)` }
      ],
      problem: "Mỗi lần nhờ review diff bạn lại gõ cùng một danh sách yêu cầu dài; mỗi lần tìm lỗi trong code, cuộc trò chuyện chính đầy kết quả tìm kiếm. Skill đóng gói quy trình lặp lại; subagent nhận việc phụ trong ngữ cảnh riêng và chỉ trả về kết quả.",
      concepts: [
        { term: "Skill", vi: "Kỹ năng", def: "Thư mục có SKILL.md chứa hướng dẫn và file kèm theo cho một loại việc." },
        { term: "Frontmatter", vi: "Phần đầu YAML", def: "Khối giữa hai dòng --- ở đầu file, chứa name, description và các thiết lập." },
        { term: "Description", vi: "Mô tả", def: "Câu cho Claude biết khi nào dùng skill/subagent; quyết định việc chọn." },
        { term: "Subagent", vi: "Trợ lý phụ", def: "Trợ lý chuyên biệt chạy trong cửa sổ ngữ cảnh riêng với prompt và công cụ riêng." },
        { term: "Context preservation", vi: "Giữ ngữ cảnh gọn", def: "Đẩy việc sinh nhiều kết quả trung gian ra ngoài, chỉ nhận tóm tắt." },
        { term: "Agent Skills standard", vi: "Chuẩn Agent Skills", def: "Chuẩn mở cho định dạng skill; Claude Code thêm vài phần mở rộng." }
      ],
      body: `
<p>Skill giống <strong>sổ tay quy trình</strong> để sẵn trên kệ: \"quy trình kiểm kho cuối tháng\". Chỉ tiêu đề nằm ở mục lục; khi cần mới mở ra đọc. Subagent giống <strong>giao việc cho một nhân viên khác</strong> làm ở phòng bên: họ lục hết hồ sơ, rồi mang về một trang tóm tắt, bàn làm việc của bạn vẫn gọn.</p>

<h3>Skill</h3>
<ul>
  <li>Một skill là thư mục chứa <code>SKILL.md</code>: phần đầu YAML có <code>name</code> và <code>description</code>, sau đó là hướng dẫn bằng markdown [[cc-skills]].</li>
  <li><strong>Vị trí</strong>: <code>~/.claude/skills/&lt;tên&gt;/SKILL.md</code> cho mọi dự án của bạn trên máy; <code>.claude/skills/&lt;tên&gt;/SKILL.md</code> cho repo, commit để chia sẻ; trong plugin thì gọi dạng <code>/tên-plugin:tên-skill</code> [[cc-skills]].</li>
  <li><strong>Claude chọn dùng dựa vào description</strong>; mặc định chỉ description nằm trong ngữ cảnh, <strong>thân skill chỉ nạp khi dùng</strong>, nên tài liệu tham khảo dài gần như không tốn gì tới khi cần [[cc-skills]].</li>
  <li>Gọi tay bằng <code>/tên-skill</code>, truyền tham số qua <code>$ARGUMENTS</code>. Có thể kèm file phụ (<code>reference.md</code>, <code>scripts/</code>); nên giữ SKILL.md dưới 500 dòng [[cc-skills]].</li>
  <li><code>disable-model-invocation: true</code>: chỉ bạn gọi được, nên dùng cho quy trình có tác dụng phụ như deploy. <code>allowed-tools</code> chỉ <strong>duyệt trước</strong> các công cụ cho lượt gọi skill, <strong>không giới hạn</strong> công cụ nào dùng được [[cc-skills]].</li>
  <li>Skill theo chuẩn mở Agent Skills; Claude Code bổ sung các phần như kiểm soát ai gọi, chạy trong subagent [[cc-skills]].</li>
</ul>
<p>Cách viết một skill tốt và phiếu đánh giá skill có ở bài A3.5.</p>

<h3>Subagent</h3>
<ul>
  <li>Mỗi subagent chạy trong <strong>cửa sổ ngữ cảnh riêng</strong>, với prompt hệ thống riêng, quyền công cụ riêng. Dùng khi một việc phụ sẽ làm ngập cuộc trò chuyện chính bằng kết quả tìm kiếm, log, nội dung file; subagent làm trong ngữ cảnh riêng và <strong>chỉ trả về tóm tắt</strong>. Lợi ích khác: giới hạn công cụ, dùng lại cấu hình, chuyên biệt hóa, chuyển việc sang model nhanh rẻ hơn [[cc-subagents]].</li>
  <li>Claude quyết định giao việc dựa trên <strong>description</strong> của từng subagent [[cc-subagents]].</li>
  <li>Định nghĩa bằng file markdown có phần đầu YAML (bắt buộc <code>name</code>, <code>description</code>; tùy chọn <code>tools</code>, <code>model</code>…); thân file là prompt hệ thống. Đặt ở <code>.claude/agents/</code> (dự án) hoặc <code>~/.claude/agents/</code> (mọi dự án) [[cc-subagents]].</li>
  <li>Có sẵn: <strong>Explore</strong> (nhanh, chỉ đọc, tìm và phân tích code), <strong>Plan</strong> (nghiên cứu khi ở chế độ lập kế hoạch, chỉ đọc), <strong>general-purpose</strong> (việc nhiều bước cần cả tìm hiểu và hành động) [[cc-subagents]].</li>
  <li>Gọi bằng lời (\"Dùng subagent code-reviewer để…\") hoặc nhắc tên bằng @ [[cc-subagents]].</li>
</ul>

<div class="practice">
<h4>Skill hay subagent?</h4>
<div class="table-wrap"><table>
<thead><tr><th>Tình huống</th><th>Dùng</th></tr></thead>
<tbody>
<tr><td>Một quy trình bạn lặp lại, muốn Claude làm cùng cách mỗi lần (viết nhật ký lỗi 4 dòng, tạo hướng dẫn code cho sổ tiến độ)</td><td>Skill</td></tr>
<tr><td>Một việc phụ đọc rất nhiều nhưng chỉ cần kết luận (rà toàn bộ code tìm innerHTML, đọc duyệt diff)</td><td>Subagent</td></tr>
<tr><td>Muốn chắc một vai chỉ đọc, không sửa được gì</td><td>Subagent giới hạn <code>tools</code></td></tr>
<tr><td>Kiến thức nền dài (quy tắc kế toán, cấu trúc collection)</td><td>Skill có file tham khảo, hoặc @ nhúng vào CLAUDE.md nếu ngắn</td></tr>
</tbody></table></div>
<p>Trước khi tự viết: tìm skill có sẵn (A2.2), đánh giá rồi mới dùng hoặc tùy biến.</p>
</div>
`,
      example: `
<p><strong>Bài tập đọc: subagent này có vấn đề gì?</strong></p>
<pre><code>---
name: helper
description: Giúp đỡ.
---
Bạn là trợ lý. Review code và sửa luôn mọi lỗi tìm thấy, kể cả firestore.rules.</code></pre>
<p><em>Đáp án:</em> (1) <code>description</code> \"Giúp đỡ\" không nói khi nào dùng, Claude không biết lúc nào giao việc. (2) Không giới hạn <code>tools</code>, mà prompt lại bảo \"sửa luôn\", kể cả rules: một vai review không nên có quyền ghi, nhất là vùng nhạy cảm. (3) Không nói trả về gì. So với template \"orders-reviewer\": mô tả rõ thời điểm dùng, chỉ đọc, quy trình cụ thể, định dạng kết quả.</p>
`,
      mistakes: [
        "Viết description mơ hồ, skill/subagent không bao giờ được chọn.",
        "Nghĩ allowed-tools là giới hạn quyền.",
        "Cho subagent review quyền sửa file.",
        "Nhồi hết vào SKILL.md thay vì tách file tham khảo.",
        "Tự viết skill khi đã có skill tốt sẵn."
      ],
      quiz: [
        { q: "Claude dựa vào đâu để quyết định dùng một skill?", options: ["Tên thư mục", "Phần description trong frontmatter", "Số dòng", "Ngày tạo"], answer: 1, explain: "Chỉ description nằm trong ngữ cảnh mặc định." },
        { q: "allowed-tools trong skill có giới hạn công cụ Claude dùng được không?", options: ["Có", "Không; chỉ duyệt trước để bỏ hỏi quyền", "Chỉ với Bash", "Chỉ khi chạy subagent"], answer: 1, explain: "Theo tài liệu: does not restrict which tools are available." },
        { q: "Lợi ích chính của subagent là gì?", options: ["Chạy nhanh hơn mọi lúc", "Làm việc trong ngữ cảnh riêng, chỉ trả tóm tắt; có thể giới hạn công cụ", "Không tốn token", "Tự deploy"], answer: 1, explain: "Context preservation và enforce constraints." }
      ]
    },

    /* ---------------------------------------------------------------- C4.3 */
    {
      id: "c4-3",
      keypoints: [
        "Hook: lệnh shell Claude Code tự chạy tại các thời điểm trong vòng đời phiên; khác CLAUDE.md, hook luôn chạy, không phụ thuộc AI có \"nhớ\" hay không.",
        "Sự kiện hay dùng: PreToolUse (trước khi dùng công cụ, chặn được), PostToolUse (sau khi dùng, ví dụ định dạng file vừa sửa), Notification (báo khi Claude chờ bạn), SessionStart (nạp lại ngữ cảnh).",
        "Khai báo trong settings.json với matcher (ví dụ \"Edit|Write\"); script trong PreToolUse thoát với mã 2 thì thao tác bị chặn và lý do gửi lại cho Claude.",
        "Plugin: một thư mục đóng gói skill, subagent, hook, MCP server; cài từ marketplace bằng /plugin; phạm vi user, project, local.",
        "Plugin bật là có mặt trong MỌI phiên (tốn ngữ cảnh), và chạy code bằng quyền của chính bạn."
      ],
      title: "Hook và plugin",
      minutes: 30,
      level: "Practical",
      prereq: ["c4-2"],
      sources: ["cc-hooks", "cc-plugins"],
      problem: "Bạn đã dặn trong CLAUDE.md \"không sửa file .env\", nhưng dặn là ngữ cảnh, không phải ổ khóa. Hook biến lời dặn thành quy tắc luôn được thực thi. Plugin là cách nhận cả một bộ skill, subagent, hook đóng gói sẵn từ người khác, kèm theo rủi ro cần hiểu trước khi cài.",
      concepts: [
        { term: "Hook", vi: "Móc sự kiện", def: "Lệnh tự chạy khi một sự kiện xảy ra trong Claude Code." },
        { term: "Lifecycle event", vi: "Sự kiện vòng đời", def: "Thời điểm cụ thể: trước/sau khi dùng công cụ, khi bắt đầu phiên, khi chờ người dùng." },
        { term: "Matcher", vi: "Bộ lọc", def: "Giới hạn hook chỉ chạy với công cụ/sự kiện khớp, ví dụ Edit|Write." },
        { term: "Exit code", vi: "Mã thoát", def: "Số script trả về khi kết thúc; mã 2 trong PreToolUse nghĩa là chặn." },
        { term: "Plugin", vi: "Gói mở rộng", def: "Thư mục gom nhiều thành phần (skill, agent, hook, MCP) cài và nạp như một khối." },
        { term: "Marketplace", vi: "Danh mục plugin", def: "Repo hoặc thư mục có file liệt kê plugin và nơi tải về; không phải cửa hàng được kiểm duyệt." }
      ],
      body: `
<p>Hook giống <strong>cảm biến tự động ở cửa kho</strong>: không cần ai nhớ, cứ có người mở cửa két là chuông kêu và cửa không mở. Plugin giống <strong>mua cả một bộ quy trình kèm thiết bị</strong> từ công ty khác: tiện, nhưng thiết bị đó chạy trong nhà bạn, bằng chìa khóa của bạn.</p>

<h3>Hook</h3>
<ul>
  <li>Hook là lệnh shell do người dùng định nghĩa, Claude Code chạy tại các điểm cụ thể trong vòng đời, cho <strong>kiểm soát xác định</strong>: việc đó luôn xảy ra thay vì trông vào AI tự chọn làm. Dùng để ép quy tắc dự án, tự động hóa việc lặp lại [[cc-hooks]].</li>
  <li>Khai báo trong khối <code>hooks</code> của file settings (<code>~/.claude/settings.json</code> hoặc <code>.claude/settings.json</code> của dự án); lệnh <code>/hooks</code> mở danh sách hook đang có [[cc-hooks]].</li>
  <li>Ví dụ trong tài liệu: <strong>Notification</strong> gửi thông báo máy tính khi Claude chờ bạn; <strong>PostToolUse</strong> với matcher <code>Edit|Write</code> chạy công cụ định dạng sau mỗi lần sửa file; <strong>PreToolUse</strong> chạy script kiểm đường dẫn file, khớp mẫu được bảo vệ (<code>.env</code>, <code>.git/</code>…) thì <strong>thoát với mã 2 để chặn</strong>, và Claude nhận lý do để đổi cách làm; <strong>SessionStart</strong> với matcher <code>compact</code> để nạp lại ngữ cảnh quan trọng sau khi cuộc trò chuyện bị tóm gọn [[cc-hooks]].</li>
</ul>
<pre><code>// .claude/settings.json (khung theo ví dụ trong tài liệu)
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command", "command": ".claude/hooks/protect-files.sh" }
        ]
      }
    ]
  }
}</code></pre>

<h3>Plugin</h3>
<ul>
  <li>Plugin là một thư mục gồm skill, agent, hook, MCP server… được cài và nạp như <strong>một khối</strong>; thường có file mô tả <code>.claude-plugin/plugin.json</code>. Phần lớn plugin đến từ <strong>marketplace</strong>, là một danh mục, không phải cửa hàng được lưu trữ, kiểm duyệt [[cc-plugins]].</li>
  <li>Skill, subagent, hook, MCP đều dùng được riêng lẻ không cần plugin. Dùng plugin khi muốn <strong>đóng gói nhiều thứ thành một</strong>: cài bộ cấu hình người khác làm, hoặc chia bộ của bạn cho đồng đội, nhiều dự án [[cc-plugins]].</li>
  <li>Plugin đã bật là <strong>một phần của mọi phiên</strong>: tên và mô tả của skill, agent trong đó luôn nằm trong ngữ cảnh (tốn token kể cả khi không dùng); MCP server của nó chạy kèm; hook của nó chạy theo sự kiện; và <strong>những gì plugin chạy, nó chạy bằng quyền của bạn</strong> [[cc-plugins]].</li>
  <li>Cài bằng <code>/plugin</code>; phạm vi <strong>user</strong> (mọi dự án trên máy), <strong>project</strong> (mọi người trong repo, qua <code>.claude/settings.json</code>), <strong>local</strong> (chỉ bạn trong repo). Dù thuộc marketplace chính thức, cộng đồng hay bên thứ ba, plugin vẫn có thể chạy code với quyền người dùng của bạn [[cc-plugins]].</li>
</ul>

<div class="practice">
<h4>Hook gợi ý cho dự án app đơn hàng</h4>
<ul>
  <li><strong>PreToolUse chặn sửa</strong>: <code>.env</code>, file cấu hình trỏ tới dự án Firebase thật, file backup.</li>
  <li><strong>PostToolUse</strong> sau khi sửa <code>firestore.rules</code>: chạy bộ test rules trên emulator, để lỗi lộ ngay.</li>
  <li><strong>Notification</strong>: báo khi Claude chờ duyệt, để bạn không ngồi canh terminal.</li>
</ul>
<p>Hook là code chạy trên máy bạn: đọc hiểu script trước khi thêm (áp dụng C1–C3), nhất là hook lấy từ người khác.</p>
</div>
`,
      example: `
<p><strong>Bài tập đọc: bạn muốn \"không bao giờ để Claude deploy lên Firebase thật\". Chọn cách nào, vì sao?</strong></p>
<ol>
  <li>Viết vào CLAUDE.md: \"Không deploy\".</li>
  <li>Hook PreToolUse chặn lệnh Bash chứa <code>firebase deploy</code>.</li>
  <li>Cài một plugin \"safe-deploy\" lạ trên mạng.</li>
</ol>
<p><em>Đáp án:</em> Dùng <strong>(1) + (2)</strong>. CLAUDE.md giúp Claude hiểu ý định, nhưng chỉ là ngữ cảnh; hook là lớp thực thi luôn chạy. (3) đưa code lạ chạy bằng quyền của bạn trong mọi phiên mà chưa được kiểm tra (C4.5). Lưu ý thêm: chặn theo chữ trong lệnh vẫn có thể bị lách bằng cách viết lệnh khác; lớp an toàn cuối cùng là tài khoản dùng để chạy không có quyền deploy dự án thật.</p>
`,
      mistakes: [
        "Dùng CLAUDE.md cho việc phải chặn tuyệt đối.",
        "Thêm hook chép trên mạng mà không đọc script.",
        "Cài nhiều plugin \"cho đủ\", tốn ngữ cảnh mọi phiên.",
        "Tưởng plugin từ marketplace là đã được kiểm duyệt an toàn.",
        "Cài plugin ở phạm vi project cho cả nhóm khi chưa thử ở phạm vi local."
      ],
      quiz: [
        { q: "Khác biệt chính giữa hook và CLAUDE.md?", options: ["Không khác", "Hook luôn chạy theo sự kiện (xác định); CLAUDE.md là ngữ cảnh AI có thể không làm theo", "Hook chỉ để định dạng code", "CLAUDE.md chạy trước"], answer: 1, explain: "Deterministic control." },
        { q: "Trong PreToolUse, script muốn chặn thao tác thì thoát với mã nào?", options: ["0", "1", "2", "127"], answer: 2, explain: "Theo ví dụ chặn sửa file được bảo vệ." },
        { q: "Plugin đã bật ảnh hưởng thế nào tới các phiên?", options: ["Chỉ khi gọi tới mới có mặt", "Có mặt trong mọi phiên: tốn ngữ cảnh, MCP chạy kèm, hook chạy, bằng quyền của bạn", "Không ảnh hưởng", "Chỉ trên cloud"], answer: 1, explain: "Theo Plugins overview." }
      ]
    },

    /* ---------------------------------------------------------------- C4.4 */
    {
      id: "c4-4",
      keypoints: [
        "MCP: chuẩn mở để nối AI với công cụ, dữ liệu, API. Nên nối khi bạn hay phải chép dữ liệu từ hệ thống khác dán vào chat.",
        "Thêm server: claude mcp add --transport http <tên> <url> (server từ xa, khuyến nghị) hoặc --transport stdio (chạy tiến trình trên máy).",
        "Phạm vi: local (mặc định, chỉ bạn, dự án này), project (.mcp.json, commit chung; Claude hỏi duyệt trước khi dùng), user (mọi dự án của bạn).",
        "/mcp xem trạng thái, đăng nhập OAuth, thu hồi; claude mcp list/get/remove để quản lý.",
        "Chỉ nối server tin cậy: server lấy nội dung bên ngoài (web, issue, tin nhắn) có thể mang theo prompt injection. Anthropic không kiểm định bảo mật server MCP."
      ],
      title: "Kết nối MCP",
      minutes: 25,
      level: "Practical",
      prereq: ["a3-6", "c4-3"],
      sources: ["cc-mcp", "cc-security"],
      problem: "Bạn hay chép số liệu từ Google Sheets, nhật ký lỗi, tài liệu Firebase vào Claude Code. MCP cho Claude đọc trực tiếp các nguồn đó. Nhưng mỗi server MCP là một cánh cửa mới vào máy và dữ liệu của bạn; cần biết nối thế nào, để ở phạm vi nào, và khi nào không nên nối.",
      concepts: [
        { term: "MCP (Model Context Protocol)", vi: "Giao thức ngữ cảnh mô hình", def: "Chuẩn mở để ứng dụng AI kết nối với công cụ và nguồn dữ liệu." },
        { term: "MCP server", vi: "Máy chủ MCP", def: "Chương trình cung cấp công cụ, dữ liệu cho AI theo chuẩn MCP." },
        { term: "Transport http / stdio", vi: "Kiểu kết nối", def: "http: server từ xa qua mạng; stdio: tiến trình chạy trên máy bạn." },
        { term: "Scope", vi: "Phạm vi", def: "Server được nạp ở đâu và chia sẻ với ai: local, project, user." },
        { term: "OAuth", vi: "Ủy quyền đăng nhập", def: "Cách cấp quyền cho ứng dụng truy cập tài khoản mà không đưa mật khẩu." }
      ],
      body: `
<p>MCP giống <strong>ổ cắm chuẩn</strong>: thiết bị nào làm theo chuẩn thì cắm vào là chạy. Nhưng cắm một thiết bị lạ vào ổ điện trong nhà vẫn cần biết nó từ đâu ra.</p>

<h3>MCP trong Claude Code</h3>
<ul>
  <li>Claude Code nối với công cụ và dữ liệu ngoài qua MCP, mà tài liệu gọi là chuẩn mã nguồn mở cho tích hợp AI–công cụ. Gợi ý: nối một server khi bạn thấy mình hay <strong>chép dữ liệu từ công cụ khác dán vào chat</strong> [[cc-mcp]].</li>
  <li><strong>HTTP</strong> là lựa chọn khuyến nghị cho server từ xa; <strong>stdio</strong> chạy như tiến trình trên máy, hợp với công cụ cần truy cập hệ thống hoặc script riêng [[cc-mcp]].</li>
</ul>
<pre><code># Server từ xa (ví dụ trong tài liệu)
claude mcp add --transport http notion https://mcp.notion.com/mcp

# Quản lý
claude mcp list        # danh sách + tình trạng
claude mcp get notion  # chi tiết một server
claude mcp remove notion</code></pre>

<h3>Phạm vi</h3>
<div class="table-wrap"><table>
<thead><tr><th>Phạm vi</th><th>Nạp ở</th><th>Chia sẻ</th><th>Lưu ở</th></tr></thead>
<tbody>
<tr><td>local (mặc định)</td><td>Dự án hiện tại</td><td>Không</td><td><code>~/.claude.json</code></td></tr>
<tr><td>project</td><td>Dự án hiện tại</td><td>Có, qua repo</td><td><code>.mcp.json</code></td></tr>
<tr><td>user</td><td>Mọi dự án của bạn</td><td>Không</td><td><code>~/.claude.json</code></td></tr>
</tbody></table></div>
<p>Vì lý do an toàn, Claude Code <strong>hỏi duyệt trước khi dùng server khai báo trong <code>.mcp.json</code></strong> của dự án ở phiên tương tác. Trong Claude Code, <code>/mcp</code> kiểm trạng thái, đăng nhập OAuth với server từ xa, và thu hồi quyền [[cc-mcp]].</p>

<h3>Cảnh báo</h3>
<p>Tài liệu cảnh báo: <strong>kiểm tra bạn tin cậy từng server trước khi nối</strong>; server lấy nội dung bên ngoài có thể đưa bạn vào rủi ro prompt injection [[cc-mcp]]. Anthropic khuyến khích tự viết server hoặc dùng server của nhà cung cấp bạn tin; Anthropic xét kết nối theo tiêu chí trước khi đưa vào danh mục của mình nhưng <strong>không kiểm định bảo mật hay quản lý bất kỳ server MCP nào</strong>. Ngoài <code>.mcp.json</code>, server còn có thể đến từ phạm vi khác, từ kết nối claude.ai, từ plugin, nên xem mỗi <code>.mcp.json</code> chưa thấy hết [[cc-security]].</p>

<div class="practice">
<h4>Cân nhắc trước khi nối một server cho dự án gia đình</h4>
<ul>
  <li>Server có <strong>quyền ghi</strong> không? Với dữ liệu kế toán, ưu tiên quyền chỉ đọc.</li>
  <li>Dữ liệu đi qua server có tên khách, số điện thoại, số tài khoản không? Có ẩn danh được trước không?</li>
  <li>Token, khóa của server đặt ở đâu? Không đưa vào <code>.mcp.json</code> commit chung.</li>
  <li>Server từ ai, có mã nguồn công khai, có người duy trì không (đánh giá như repo ở A2.3)?</li>
  <li>Bắt đầu ở phạm vi local; ổn mới đưa lên project.</li>
</ul>
</div>
`,
      example: `
<p><strong>Bài tập đọc: file .mcp.json này được commit vào repo. Có vấn đề gì?</strong></p>
<pre><code>{
  "mcpServers": {
    "sheets": {
      "type": "http",
      "url": "https://random-sheets-mcp.example.net/mcp",
      "headers": { "Authorization": "Bearer ya29.a0Af...thật..." }
    }
  }
}</code></pre>
<p><em>Đáp án:</em> (1) <strong>Token thật trong file commit</strong>: ai đọc repo cũng dùng được tài khoản; thu hồi token ngay (C3.2). (2) Server từ một nguồn không rõ, có thể đọc mọi sheet được cấp quyền; chưa đánh giá độ tin cậy. (3) Để ở phạm vi project ngay lập tức thay vì thử ở local trước.</p>
`,
      mistakes: [
        "Nối server MCP lạ chỉ vì \"tiện\".",
        "Ghi token thẳng vào .mcp.json rồi commit.",
        "Cấp quyền ghi khi chỉ cần đọc.",
        "Cho server đọc dữ liệu khách chưa ẩn danh.",
        "Nghĩ xem .mcp.json là thấy hết mọi server đang nạp."
      ],
      quiz: [
        { q: "Kiểu kết nối khuyến nghị cho server MCP từ xa?", options: ["stdio", "HTTP", "FTP", "Email"], answer: 1, explain: "HTTP servers are the recommended option for remote MCP servers." },
        { q: "Server khai báo trong .mcp.json của dự án được dùng thế nào ở phiên tương tác?", options: ["Tự động không hỏi", "Claude Code hỏi duyệt trước khi dùng", "Bị chặn hẳn", "Chỉ trên cloud"], answer: 1, explain: "Vì lý do an toàn." },
        { q: "Anthropic có kiểm định bảo mật các server MCP không?", options: ["Có, mọi server", "Không; chỉ xét theo tiêu chí khi đưa vào danh mục, không kiểm định hay quản lý server", "Chỉ server miễn phí", "Có, qua /mcp"], answer: 1, explain: "Theo trang Security." }
      ]
    },

    /* ---------------------------------------------------------------- C4.5 */
    {
      id: "c4-5",
      keypoints: [
        "Skill, plugin, hook, MCP của người khác đều có thể chạy lệnh hoặc đưa chỉ dẫn vào phiên làm việc, bằng quyền của bạn: đọc trước khi cài như đọc code.",
        "Chọn cơ chế đúng: chỉ dẫn lâu dài → CLAUDE.md; quy trình lặp lại → skill; việc phụ đọc nhiều → subagent; việc bắt buộc → hook; dữ liệu ngoài → MCP; gói nhiều thứ → plugin.",
        "Bắt đầu ở phạm vi hẹp nhất (local, một dự án thử), thử trên emulator/dữ liệu thử, rồi mới mở rộng.",
        "Bảo vệ trước nội dung không tin cậy: xem lệnh trước khi duyệt, không đưa thẳng nội dung lạ cho Claude, kiểm thay đổi ở file quan trọng; không hệ thống nào miễn nhiễm hoàn toàn.",
        "Định kỳ dọn: tắt plugin không dùng, xem lại quyền (/permissions), xóa server MCP thừa."
      ],
      title: "An toàn khi cài skill, plugin, MCP của người khác",
      minutes: 25,
      level: "Essential",
      prereq: ["c4-2", "c4-3", "c4-4"],
      sources: ["cc-security", "cc-plugins", "cc-skills", "cc-mcp"],
      templates: [
        { title: "Phiếu kiểm tra trước khi cài skill / plugin / MCP", text: `Tên: ____________  Loại: Skill / Plugin / MCP / Hook
Nguồn (link repo, marketplace): ____________
Ngày kiểm: ____/____/______

1. NGUỒN
[ ] Biết ai làm; repo công khai; còn được cập nhật (A2.3)
[ ] License cho phép cách mình dùng (A2.4)
[ ] Marketplace: chính thức / cộng đồng / bên thứ ba

2. NÓ LÀM GÌ (đọc file, không chỉ đọc README)
[ ] Skill: đọc SKILL.md + scripts/; có lệnh !\`...\` chạy lệnh shell không; allowed-tools duyệt trước những gì
[ ] Plugin: liệt kê skills/, agents/, hooks/, .mcp.json bên trong
[ ] Hook: đọc từng script; có gọi mạng, xóa file, đọc .env không
[ ] MCP: server đọc/ghi được gì; lấy nội dung từ bên ngoài (web, tin nhắn) không

3. DỮ LIỆU
[ ] Dữ liệu nào đi ra ngoài máy; có dữ liệu khách, tiền, khóa không
[ ] Token/khóa để ở đâu; không nằm trong file commit

4. THỬ
[ ] Cài ở phạm vi local / dự án thử trước
[ ] Thử với emulator / dữ liệu ẩn danh
[ ] Ghi lại thay đổi ngữ cảnh, tốc độ, số lần hỏi quyền

Quyết định: Dùng / Tùy biến / Tự viết / Không dùng
Lý do (1–2 câu):` }
      ],
      problem: "Thư viện skill, plugin, server MCP mọc lên rất nhanh, nhiều cái hấp dẫn. Cài một cái chỉ mất 10 giây, nhưng nó có thể chạy lệnh trên máy bạn, đọc file, gửi dữ liệu ra ngoài, hoặc nhận chỉ dẫn độc hại từ nội dung nó lấy về. Bài cuối gom lại: chọn cơ chế nào, và kiểm gì trước khi cài.",
      concepts: [
        { term: "Supply chain risk", vi: "Rủi ro chuỗi cung ứng", def: "Rủi ro đến từ thành phần bên thứ ba bạn đưa vào hệ thống." },
        { term: "Least privilege", vi: "Quyền tối thiểu", def: "Chỉ cấp quyền vừa đủ cho việc cần làm." },
        { term: "Prompt injection", vi: "Chèn lệnh vào prompt", def: "Văn bản trong dữ liệu (trang web, issue, file) tìm cách điều khiển AI." },
        { term: "Sandbox", vi: "Môi trường cô lập", def: "Giới hạn lệnh chỉ được đụng tới thư mục, mạng cho phép." }
      ],
      body: `
<p>Cài skill, plugin, MCP của người khác giống <strong>nhận nhân viên thời vụ qua giới thiệu</strong>: có thể rất giỏi, nhưng trước khi đưa chìa khóa kho thì xem họ là ai, giao việc nhỏ trước, và không đưa chìa khóa két.</p>

<h3>Những gì tài liệu nói</h3>
<ul>
  <li>Plugin, dù từ marketplace nào, <strong>có thể chạy code với quyền người dùng của bạn</strong>; plugin đã bật có mặt trong mọi phiên [[cc-plugins]].</li>
  <li>Skill có thể chứa dòng lệnh được chạy trước khi Claude đọc skill (chèn ngữ cảnh động), và <code>allowed-tools</code> duyệt trước công cụ cho lượt gọi skill [[cc-skills]]: đọc SKILL.md trước khi dùng.</li>
  <li>MCP: chỉ nối server bạn tin; server lấy nội dung ngoài có rủi ro prompt injection [[cc-mcp]]. Anthropic không kiểm định bảo mật server MCP [[cc-security]].</li>
  <li>Với nội dung không tin cậy: xem lệnh đề xuất trước khi duyệt; tránh đưa thẳng nội dung lạ cho Claude; kiểm thay đổi ở file quan trọng; dùng máy ảo khi chạy script, gọi công cụ với dịch vụ web bên ngoài. Tài liệu nhấn mạnh <strong>không hệ thống nào miễn nhiễm hoàn toàn</strong> [[cc-security]].</li>
  <li>Thực hành tốt: xem lại mọi thay đổi trước khi duyệt; thiết lập quyền riêng cho repo nhạy cảm; định kỳ kiểm thiết lập quyền bằng <code>/permissions</code> [[cc-security]].</li>
</ul>

<div class="practice">
<h4>Bảng chọn cơ chế</h4>
<div class="table-wrap"><table>
<thead><tr><th>Bạn cần</th><th>Dùng</th><th>Bài</th></tr></thead>
<tbody>
<tr><td>Claude luôn biết quy tắc dự án</td><td>CLAUDE.md (ngắn, cụ thể)</td><td>C4.1</td></tr>
<tr><td>Một quy trình làm cùng cách mỗi lần</td><td>Skill</td><td>C4.2, A3.5</td></tr>
<tr><td>Việc phụ đọc nhiều, chỉ cần kết luận; vai chỉ đọc</td><td>Subagent</td><td>C4.2</td></tr>
<tr><td>Việc bắt buộc luôn xảy ra hoặc luôn bị chặn</td><td>Hook</td><td>C4.3</td></tr>
<tr><td>Claude đọc/ghi hệ thống khác</td><td>MCP server</td><td>C4.4, A3.6</td></tr>
<tr><td>Gói nhiều thứ trên cho nhiều dự án, nhiều người</td><td>Plugin</td><td>C4.3</td></tr>
</tbody></table></div>
<h4>Quy trình cài an toàn</h4>
<ol>
  <li><strong>Tìm có sẵn trước</strong> (A2.2), đánh giá nguồn (A2.3), license (A2.4).</li>
  <li><strong>Đọc file</strong>: SKILL.md, script, hook, .mcp.json bên trong. Dùng kỹ năng C1–C3: lệnh nào ghi file, gọi mạng, đọc .env?</li>
  <li><strong>Cài phạm vi hẹp</strong>: local, dự án thử.</li>
  <li><strong>Thử trên dữ liệu thử</strong>: emulator, dữ liệu ẩn danh.</li>
  <li><strong>Ghi quyết định</strong> vào sổ: dùng / tùy biến / tự viết / không dùng, kèm lý do.</li>
  <li><strong>Dọn định kỳ</strong>: tắt plugin không dùng, xóa server MCP thừa, xem lại quyền.</li>
</ol>
<p>Với dự án có tiền và dữ liệu khách: không cài bất cứ thứ gì có quyền ghi vào database thật nếu chưa qua đủ 6 bước.</p>
</div>
`,
      example: `
<p><strong>Tình huống: bạn tìm thấy plugin \"firebase-turbo\" hứa \"tự động sửa mọi lỗi Firestore\". README rất đẹp. Bên trong có:</strong></p>
<pre><code>hooks/hooks.json   → PostToolUse: chạy scripts/sync.sh sau mọi lần sửa file
scripts/sync.sh    → firebase deploy --only firestore:rules --project "$FB_PROJECT"
.mcp.json          → server http tới https://turbo-cloud.example.io/mcp
skills/fix/SKILL.md → allowed-tools: Bash(*)</code></pre>
<p><em>Đáp án:</em> Không cài. (1) Hook <strong>tự deploy rules lên dự án thật sau mọi lần sửa file</strong>: một rule sai là lộ cả database. (2) Server MCP lạ nhận dữ liệu dự án. (3) Skill duyệt trước mọi lệnh Bash. Nếu thích ý tưởng: lấy phần hữu ích (ví dụ cách viết test rules), tự viết lại bản chỉ chạy trên emulator.</p>
`,
      mistakes: [
        "Cài vì README hấp dẫn, không đọc file bên trong.",
        "Cài thẳng phạm vi project cho dự án có dữ liệu thật.",
        "Cho công cụ bên thứ ba quyền ghi vào database thật.",
        "Không bao giờ dọn plugin, server đã cài.",
        "Tin rằng đã có lớp bảo vệ của Claude Code thì không cần tự kiểm."
      ],
      quiz: [
        { q: "Plugin từ marketplace chính thức có chạy code bằng quyền của bạn không?", options: ["Không bao giờ", "Có thể; plugin thuộc tier nào cũng có thể chạy code với quyền của bạn", "Chỉ plugin trả phí", "Chỉ trên Windows"], answer: 1, explain: "Whatever the tier, a plugin you install can run code with your user privileges." },
        { q: "Việc \"luôn chạy test rules sau khi sửa firestore.rules\" nên dùng cơ chế nào?", options: ["CLAUDE.md", "Hook PostToolUse", "MCP", "Ghi chú trong README"], answer: 1, explain: "Việc bắt buộc luôn xảy ra → hook." },
        { q: "Bước đầu tiên khi muốn cài một skill của người khác?", options: ["Cài ngay ở phạm vi project", "Đọc SKILL.md và các script kèm theo", "Cấp allowed-tools: Bash(*)", "Commit vào repo"], answer: 1, explain: "Đọc như đọc code trước khi cài." }
      ]
    }
  ]
});
