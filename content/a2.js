/* Module A2 — Không build từ đầu: tìm và tích hợp cái có sẵn
   Nguồn kiểm tra ngày 18/11/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn.
   Phần license là tóm tắt để định hướng, không phải tư vấn pháp lý. */
LMS.addModule({
  id: "a2",
  code: "A2",
  title: "Không build từ đầu: tìm và tích hợp cái có sẵn",
  intro: "Người làm giải pháp giỏi không viết mọi thứ từ con số 0. Họ biết tìm thứ đã có, đánh giá nó có đáng tin không, đọc license để biết được dùng thế nào, rồi tùy biến cho vừa nhu cầu. Module này đi qua đủ vòng đó và kết thúc bằng case study tool marketing Facebook.",
  checked: "18/11/2026",

  sources: {
    "gov-tech": { title: "Choosing technology: an introduction", publisher: "GOV.UK Service Manual", url: "https://www.gov.uk/service-manual/technology/choosing-technology-an-introduction" },
    "gh-search": { title: "Searching for repositories", publisher: "GitHub Docs", url: "https://docs.github.com/en/search-github/searching-on-github/searching-for-repositories" },
    "gh-license": { title: "Licensing a repository", publisher: "GitHub Docs", url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository" },
    "gh-sync": { title: "Syncing a fork", publisher: "GitHub Docs", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork" },
    "dependabot": { title: "About Dependabot alerts", publisher: "GitHub Docs", url: "https://docs.github.com/en/code-security/dependabot/dependabot-alerts/about-dependabot-alerts" },
    "awesome": { title: "sindresorhus/awesome", publisher: "GitHub", url: "https://github.com/sindresorhus/awesome" },
    "n8n-templates": { title: "Workflow templates", publisher: "n8n", url: "https://n8n.io/workflows/" },
    "n8n-license": { title: "Sustainable Use License (LICENSE.md)", publisher: "n8n-io/n8n trên GitHub", url: "https://github.com/n8n-io/n8n/blob/master/LICENSE.md" },
    "mcp-registry": { title: "The MCP Registry", publisher: "Model Context Protocol", url: "https://modelcontextprotocol.io/registry" },
    "skills-repo": { title: "anthropics/skills", publisher: "Anthropic trên GitHub", url: "https://github.com/anthropics/skills" },
    "skills-sec": { title: "Agent Skills overview (Security considerations)", publisher: "Claude Docs (Anthropic)", url: "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview" },
    "scorecard": { title: "OpenSSF Scorecard", publisher: "Open Source Security Foundation", url: "https://github.com/ossf/scorecard" },
    "cal": { title: "Licenses", publisher: "choosealicense.com (GitHub)", url: "https://choosealicense.com/licenses/" },
    "meta-posts": { title: "Pages API: Posts", publisher: "Meta for Developers", url: "https://developers.facebook.com/docs/pages-api/posts" },
    "postiz": { title: "gitroomhq/postiz-app (README)", publisher: "Postiz trên GitHub", url: "https://github.com/gitroomhq/postiz-app" }
  },

  lessons: [
    /* ---------------------------------------------------------------- A2.1 */
    {
      id: "a2-1",
      keypoints: [
        "Ba lựa chọn: tự xây (build), dùng dịch vụ có sẵn (buy/SaaS), ghép từ thành phần có sẵn (integrate/reuse). Phần lớn dự án SME là kết hợp cả ba.",
        "GOV.UK: ưu tiên lựa chọn cho phép đổi ý về sau, tính tổng chi phí sở hữu, tránh hợp đồng dài với một nhà cung cấp, giữ toàn quyền với dữ liệu.",
        "Chỉ tự xây phần làm nên khác biệt; phần phổ thông (đăng nhập, gửi email, lên lịch, thanh toán) nên dùng cái có sẵn.",
        "Tổng chi phí = tiền mua hoặc công làm + công tích hợp + công vận hành, bảo trì nhiều năm.",
        "Câu hỏi quyết định: ai giữ dữ liệu, có xuất ra được không, nếu nhà cung cấp đổi giá hoặc đóng cửa thì sao."
      ],
      title: "Tự xây, mua hay tích hợp",
      minutes: 25,
      level: "Essential",
      prereq: ["a1-2"],
      sources: ["gov-tech"],
      problem: "Có AI viết code nhanh, rất dễ sa vào \"cái gì cũng tự làm\". Kết quả là bạn sở hữu một đống code phải bảo trì mãi, trong khi khách chỉ cần một tính năng mà công cụ có sẵn đã làm tốt hơn. Ngược lại, mua bừa SaaS thì khách bị khóa dữ liệu và chi phí tăng dần.",
      concepts: [
        { term: "Build vs Buy", vi: "Tự xây hay mua", def: "Quyết định tự phát triển một phần hay dùng sản phẩm hoặc dịch vụ có sẵn." },
        { term: "SaaS", vi: "Phần mềm dạng dịch vụ", def: "Phần mềm dùng qua mạng, trả phí định kỳ, nhà cung cấp lo vận hành." },
        { term: "TCO (Total Cost of Ownership)", vi: "Tổng chi phí sở hữu", def: "Toàn bộ chi phí trong suốt vòng đời: mua, tích hợp, vận hành, bảo trì, chuyển đổi." },
        { term: "Vendor lock-in", vi: "Phụ thuộc nhà cung cấp", def: "Tình trạng khó rời một nhà cung cấp vì dữ liệu, tích hợp hoặc hợp đồng." },
        { term: "Commodity", vi: "Phần phổ thông", def: "Chức năng ai cũng cần và đã có nhiều giải pháp tốt, ví dụ đăng nhập, gửi email." },
        { term: "Wardley mapping", vi: "Bản đồ Wardley", def: "Kỹ thuật vẽ các thành phần của hệ thống theo mức độ phổ biến để quyết định xây hay mua." }
      ],
      body: `
<p>Mở một quán ăn, bạn tự nấu món đặc trưng của quán, nhưng không tự làm nước mắm hay tự đúc nồi. Bạn mua những thứ phổ thông và dồn công vào thứ làm khách quay lại. Phần mềm cũng vậy.</p>

<h3>Ba lựa chọn</h3>
<ul>
  <li><strong>Tự xây (build):</strong> viết code riêng. Toàn quyền, nhưng phải bảo trì mãi.</li>
  <li><strong>Mua hoặc thuê (buy / SaaS):</strong> dùng dịch vụ có sẵn. Nhanh, nhưng phụ thuộc nhà cung cấp và chi phí định kỳ.</li>
  <li><strong>Tích hợp (integrate / reuse):</strong> ghép các thành phần có sẵn (thư viện mã nguồn mở, API, template) và viết phần \"keo\" nối chúng lại.</li>
</ul>

<h3>Nguyên tắc từ GOV.UK</h3>
<p>Hướng dẫn chọn công nghệ của GOV.UK Service Manual khuyên [[gov-tech]]:</p>
<ul>
  <li>Ưu tiên lựa chọn cho phép <strong>đổi ý về sau</strong>, thích nghi khi nhu cầu đổi, và quản lý được rủi ro bảo mật.</li>
  <li>Giảm <strong>tổng chi phí sở hữu</strong>, kể cả tránh hợp đồng dài hạn gắn chặt với một công cụ hay nhà cung cấp.</li>
  <li>Dùng lại phần mềm người khác đã làm, và làm phần mềm của mình dễ cho người khác dùng, ví dụ qua API.</li>
  <li><strong>Giữ toàn quyền kiểm soát dữ liệu</strong> mình lưu.</li>
  <li>Biết các thành phần có sẵn nằm ở đâu, ngay cả trước khi biết chính xác mình cần gì.</li>
  <li>Vẽ bản đồ các thành phần, ví dụ bằng Wardley mapping, để quyết định phần nào tự xây, phần nào mua hoặc lấy miễn phí.</li>
</ul>

<div class="practice">
<h4>Năm câu hỏi trước khi quyết định</h4>
<ol>
  <li>Phần này có làm nên khác biệt cho khách không? Không thì ưu tiên dùng có sẵn.</li>
  <li>Đã có công cụ hay thư viện làm được 80% nhu cầu chưa? Phần 20% còn lại có thật cần không?</li>
  <li>Dữ liệu nằm ở đâu, xuất ra được định dạng chuẩn (CSV, JSON) không?</li>
  <li>Nếu nhà cung cấp tăng giá, đổi điều khoản hoặc ngừng dịch vụ thì phương án thoát là gì?</li>
  <li>Ai bảo trì sau khi bạn bàn giao? Khách có tự làm được không?</li>
</ol>
<p>Với khách SME, kết quả thường là: SaaS hoặc mã nguồn mở cho phần phổ thông, cộng một lớp tích hợp nhỏ do bạn viết (script, workflow n8n, Apps Script) để nối vào quy trình riêng của họ.</p>
</div>
`,
      example: `
<p><strong>Hệ thống bán hàng cho chuỗi hoa quả, chia theo phần:</strong></p>
<div class="table-wrap"><table>
<thead><tr><th>Phần</th><th>Phổ thông hay khác biệt?</th><th>Lựa chọn hợp lý</th></tr></thead>
<tbody>
<tr><td>Đăng nhập, phân quyền</td><td>Phổ thông</td><td>Dùng dịch vụ có sẵn (Firebase Auth, Supabase Auth)</td></tr>
<tr><td>Hóa đơn điện tử</td><td>Phổ thông, có quy định pháp lý</td><td>Phần mềm kế toán đang dùng, chỉ làm phần xuất file để import</td></tr>
<tr><td>Đối soát quỹ cuối ngày theo cách của gia đình</td><td>Khác biệt</td><td>Tự xây, nhỏ gọn</td></tr>
<tr><td>Báo cáo hàng bán chạy, chậm</td><td>Nửa nửa</td><td>Bảng tính hoặc công cụ dashboard có sẵn, tự viết truy vấn</td></tr>
<tr><td>Nhắc công nợ qua tin nhắn</td><td>Phổ thông</td><td>Workflow tự động hóa dùng template có sẵn</td></tr>
</tbody></table></div>
`,
      mistakes: [
        "Tự viết lại đăng nhập, gửi email, lên lịch vì \"AI viết nhanh mà\". Viết nhanh nhưng bảo trì mãi.",
        "Chọn SaaS mà không kiểm tra có xuất dữ liệu ra được không.",
        "So sánh giá mua với công tự làm, quên công tích hợp và vận hành nhiều năm.",
        "Không có phương án thoát khi nhà cung cấp đổi giá hoặc đóng dịch vụ."
      ],
      quiz: [
        { q: "Theo GOV.UK, nên ưu tiên lựa chọn công nghệ thế nào?", options: ["Rẻ nhất lúc mua", "Cho phép đổi ý về sau và giảm tổng chi phí sở hữu", "Mới nhất", "Nổi tiếng nhất"], answer: 1, explain: "GOV.UK nhấn mạnh khả năng đổi ý, tổng chi phí sở hữu và tránh hợp đồng dài gắn với một nhà cung cấp." },
        { q: "Phần nào nên tự xây?", options: ["Đăng nhập", "Gửi email", "Phần làm nên khác biệt cho khách mà công cụ có sẵn không làm được", "Lên lịch bài đăng"], answer: 2, explain: "Phần phổ thông nên dùng có sẵn; công sức dồn vào phần khác biệt." },
        { q: "TCO gồm những gì?", options: ["Chỉ giá mua", "Giá mua, tích hợp, vận hành, bảo trì và chuyển đổi", "Chỉ giá thuê server", "Chỉ công lập trình"], answer: 1, explain: "Tổng chi phí sở hữu tính cả vòng đời." }
      ]
    },

    /* ---------------------------------------------------------------- A2.2 */
    {
      id: "a2-2",
      keypoints: [
        "GitHub search có bộ lọc: stars:>500, pushed:>2026-01-01, language:python, license:mit, topic:..., in:readme, archived:false. Mặc định không tính fork.",
        "Awesome lists: các danh sách tài nguyên được chọn lọc theo chủ đề; sindresorhus/awesome là mục lục tổng.",
        "n8n có thư viện hơn 14.000 template workflow do cộng đồng đóng góp, xếp theo nhóm và theo ứng dụng tích hợp.",
        "MCP Registry (registry.modelcontextprotocol.io) là danh mục metadata chính thức của các MCP server công khai; tên server theo kiểu io.github.user/server.",
        "Agent Skill = một thư mục có SKILL.md (name, description, hướng dẫn) cùng script và tài nguyên; anthropics/skills là kho mẫu của Anthropic.",
        "Thứ tự tìm: tài liệu chính thức của dịch vụ → template/tích hợp chính thức → kho cộng đồng lớn → GitHub search."
      ],
      title: "Tìm ở đâu: GitHub, awesome-lists, template n8n, MCP, Agent Skills",
      minutes: 30,
      level: "Practical",
      prereq: ["a2-1"],
      sources: ["gh-search", "awesome", "n8n-templates", "mcp-registry", "skills-repo"],
      problem: "Gõ \"tool đăng bài facebook\" lên Google ra hàng trăm kết quả quảng cáo. Người làm nghề cần biết tìm ở những kho có cấu trúc, lọc được theo độ phổ biến, độ mới và license, để trong 30 phút có danh sách 3–5 ứng viên đáng xem.",
      concepts: [
        { term: "Repository (repo)", vi: "Kho mã nguồn", def: "Nơi chứa code và lịch sử thay đổi của một dự án." },
        { term: "Search qualifier", vi: "Bộ lọc tìm kiếm", def: "Cú pháp như stars:, language: để thu hẹp kết quả tìm trên GitHub." },
        { term: "Awesome list", vi: "Danh sách tuyển chọn", def: "Repo liệt kê tài nguyên tốt về một chủ đề, do cộng đồng duy trì." },
        { term: "Workflow template", vi: "Mẫu quy trình", def: "Workflow tự động hóa dựng sẵn, nhập vào rồi sửa cho hợp." },
        { term: "MCP server", vi: "Máy chủ MCP", def: "Chương trình cung cấp công cụ và dữ liệu cho AI theo chuẩn Model Context Protocol." },
        { term: "Agent Skill", vi: "Kỹ năng cho AI agent", def: "Thư mục hướng dẫn, script và tài nguyên mà agent nạp khi cần để làm một việc chuyên biệt." }
      ],
      body: `
<p>Tìm thợ sửa nhà, bạn không hỏi người lạ ngoài đường mà hỏi hội nhóm có đánh giá, xem công trình cũ của họ. Tìm code cũng vậy: tìm ở kho có số liệu (sao, lần cập nhật, license) để lọc.</p>

<h3>GitHub search với bộ lọc</h3>
<p>Một số bộ lọc theo GitHub Docs [[gh-search]]:</p>
<div class="table-wrap"><table>
<thead><tr><th>Bộ lọc</th><th>Ví dụ</th><th>Ý nghĩa</th></tr></thead>
<tbody>
<tr><td><code>stars:</code></td><td><code>stars:&gt;=500</code></td><td>Từ 500 sao trở lên</td></tr>
<tr><td><code>pushed:</code></td><td><code>pushed:&gt;2026-01-01</code></td><td>Có cập nhật sau ngày đó</td></tr>
<tr><td><code>language:</code></td><td><code>language:python</code></td><td>Viết bằng Python</td></tr>
<tr><td><code>license:</code></td><td><code>license:mit</code></td><td>Dùng license MIT</td></tr>
<tr><td><code>topic:</code></td><td><code>topic:social-media</code></td><td>Gắn chủ đề đó</td></tr>
<tr><td><code>in:</code></td><td><code>in:readme</code></td><td>Tìm trong README (mặc định tìm tên, mô tả, topic)</td></tr>
<tr><td><code>archived:</code></td><td><code>archived:false</code></td><td>Bỏ repo đã lưu trữ (ngừng phát triển)</td></tr>
</tbody></table></div>
<p>Mặc định kết quả không tính fork; cụm từ nhiều chữ đặt trong ngoặc kép [[gh-search]].</p>

<h3>Awesome lists</h3>
<p>Repo <code>sindresorhus/awesome</code> là mục lục trỏ tới rất nhiều \"awesome list\" theo chủ đề; mỗi list là một bộ tài nguyên được chọn lọc như công cụ, thư viện, hướng dẫn về một chủ đề [[awesome]]. Tìm \"awesome selfhosted\", \"awesome n8n\", \"awesome mcp\" thường ra danh sách tốt hơn tìm chung chung.</p>

<h3>Template n8n</h3>
<p>Trang workflow của n8n có hơn 14.000 template do cộng đồng đóng góp, mỗi template ghi tên người tạo, xếp theo nhóm (AI, Sales, Marketing, Document Ops…) và theo ứng dụng tích hợp như Google Sheets, Telegram [[n8n-templates]]. Template là điểm khởi đầu: luôn đọc từng bước trước khi chạy với dữ liệu thật.</p>

<h3>MCP Registry</h3>
<p>MCP Registry là kho metadata chính thức, tập trung, của các MCP server công khai. Tên server theo dạng ngược tên miền như <code>io.github.username/server</code>, gắn với tài khoản GitHub hoặc tên miền đã xác minh [[mcp-registry]]. Registry chỉ lưu thông tin mô tả; ứng dụng nên dùng qua các marketplace xây trên API của registry, không gọi thẳng [[mcp-registry]].</p>

<h3>Agent Skills</h3>
<p>Theo README của <code>anthropics/skills</code>, một skill là thư mục gồm hướng dẫn, script và tài nguyên mà Claude nạp khi cần để làm tốt một việc chuyên biệt. Mỗi skill có file <code>SKILL.md</code> với hai trường bắt buộc là <code>name</code> và <code>description</code> [[skills-repo]]. Kho này có các skill mẫu và các skill xử lý tài liệu (docx, pdf, pptx, xlsx) làm tham khảo; README nhắc phải kiểm thử kỹ trước khi dựa vào chúng cho việc quan trọng [[skills-repo]].</p>

<div class="practice">
<h4>Thứ tự tìm nên theo</h4>
<ol>
  <li><strong>Tài liệu chính thức</strong> của dịch vụ cần tích hợp: có API không, có tích hợp sẵn với n8n, Zapier, Make không.</li>
  <li><strong>Template và tích hợp chính thức</strong> (node n8n có sẵn, MCP server do chính hãng phát hành).</li>
  <li><strong>Kho cộng đồng lớn</strong>: awesome lists, thư viện template.</li>
  <li><strong>GitHub search</strong> với bộ lọc, lấy 3–5 ứng viên rồi đánh giá theo bài A2.3.</li>
</ol>
<p>Ghi kết quả vào Sổ tay: tên, link, license, lần cập nhật cuối, và một câu \"vì sao đáng xem\".</p>
</div>
`,
      example: `
<p><strong>Tìm công cụ lên lịch đăng bài mạng xã hội tự host được:</strong></p>
<pre><code>"social media" scheduling stars:&gt;1000 pushed:&gt;2026-06-01 archived:false</code></pre>
<p>Rồi thử thêm <code>license:mit</code> và so số kết quả. Với từng ứng viên, mở README xem: hỗ trợ Facebook Page không, cài bằng gì (Docker?), license gì.</p>
<p><strong>Tìm template n8n:</strong> vào thư viện template, lọc nhóm Marketing, tìm các template có Facebook và Google Sheets, đọc mô tả xem bài lấy từ đâu, đăng lúc nào, có bước người duyệt không.</p>
`,
      mistakes: [
        "Chọn repo vì nhiều sao mà không xem lần cập nhật cuối; repo bỏ hoang vẫn có thể nhiều sao.",
        "Chạy template n8n hoặc skill tải về ngay với tài khoản và dữ liệu thật mà chưa đọc từng bước.",
        "Chỉ tìm bằng Google, bỏ qua tài liệu chính thức của dịch vụ cần tích hợp.",
        "Tìm xong không ghi lại, tuần sau tìm lại từ đầu."
      ],
      quiz: [
        { q: "Bộ lọc nào loại bỏ repo đã ngừng phát triển (được lưu trữ)?", options: ["stars:>100", "archived:false", "fork:true", "is:public"], answer: 1, explain: "archived:false chỉ giữ repo chưa bị lưu trữ." },
        { q: "MCP Registry chính thức lưu gì?", options: ["Code của mọi MCP server", "Metadata của các MCP server công khai", "Dữ liệu người dùng", "Template n8n"], answer: 1, explain: "Registry là kho metadata; code nằm ở nơi khác như npm, PyPI hoặc GitHub." },
        { q: "File bắt buộc trong một Agent Skill là gì?", options: ["README.md", "package.json", "SKILL.md với name và description", "index.html"], answer: 2, explain: "Mỗi skill có SKILL.md với hai trường bắt buộc name và description." }
      ]
    },

    /* ---------------------------------------------------------------- A2.3 */
    {
      id: "a2-3",
      keypoints: [
        "Đánh giá repo theo 5 nhóm: còn được duy trì không, chất lượng và cộng đồng, bảo mật, license, độ vừa với nhu cầu.",
        "OpenSSF Scorecard chấm tự động các thực hành bảo mật (Maintained, Code-Review, Vulnerabilities, License, Pinned-Dependencies…) thang 0–10; xem tại scorecard.dev/viewer/?uri=github.com/OWNER/REPO.",
        "Dependabot cảnh báo khi dự án phụ thuộc vào gói có lỗ hổng đã biết, kèm phiên bản đã vá.",
        "Skill hoặc MCP server lạ: đọc hết SKILL.md và script, tìm lệnh gọi mạng, truy cập file bất thường; đối xử như cài phần mềm.",
        "Luôn thử trên dữ liệu giả, môi trường riêng trước; ghi kết quả đánh giá vào checklist."
      ],
      title: "Đánh giá một repo hoặc tool",
      minutes: 30,
      level: "Practical",
      prereq: ["a2-2"],
      sources: ["gh-license", "scorecard", "dependabot", "skills-sec"],
      problem: "Một repo nhiều sao có thể đã bỏ hoang hai năm, có lỗ hổng chưa vá, hoặc mang license không cho dùng thương mại. Một skill hay MCP server lạ có thể âm thầm gửi dữ liệu ra ngoài. Cài vào hệ thống của khách mà không đánh giá là đem rủi ro của người khác về nhà mình.",
      concepts: [
        { term: "Maintained", vi: "Còn được duy trì", def: "Repo vẫn có commit, phát hành và người trả lời issue gần đây." },
        { term: "Issue / Pull request", vi: "Báo lỗi / Đề xuất sửa", def: "Nơi cộng đồng báo lỗi và gửi code đóng góp." },
        { term: "Dependency", vi: "Phụ thuộc", def: "Thư viện bên ngoài mà dự án dùng." },
        { term: "Vulnerability", vi: "Lỗ hổng bảo mật", def: "Điểm yếu có thể bị khai thác." },
        { term: "Supply chain attack", vi: "Tấn công chuỗi cung ứng", def: "Tấn công qua thư viện, công cụ hoặc gói mà bạn tin dùng." },
        { term: "Sandbox", vi: "Môi trường cách ly", def: "Nơi thử nghiệm tách khỏi dữ liệu và hệ thống thật." }
      ],
      body: `
<p>Mua xe máy cũ, bạn xem giấy tờ (license), số km và lịch bảo dưỡng (độ duy trì), kiểm tra máy móc (bảo mật), và chạy thử (thử trên dữ liệu giả). Đánh giá repo cũng đi đúng các bước đó.</p>

<h3>License trước tiên</h3>
<p>GitHub Docs nói rõ: repo <strong>không có license</strong> thì luật bản quyền mặc định áp dụng, nghĩa là không ai được sao chép, phân phối hay tạo sản phẩm phái sinh [[gh-license]]. License thường nằm trong file <code>LICENSE</code> ở thư mục gốc, đôi khi ghi trong README; nếu GitHub không hiển thị rõ license ở đầu trang, file có thể chứa nhiều license hoặc phức tạp hơn [[gh-license]]. Chi tiết từng loại học ở A2.4.</p>

<h3>Bảo mật: chấm tự động</h3>
<p><strong>OpenSSF Scorecard</strong> là công cụ tự động kiểm tra các thực hành bảo mật của dự án mã nguồn mở, chấm mỗi mục từ 0 đến 10 và cho điểm tổng. Các mục gồm Maintained, Code-Review, Vulnerabilities, License, Dangerous-Workflow, Pinned-Dependencies, Security-Policy… Xem điểm tại <code>scorecard.dev/viewer/?uri=github.com/OWNER/REPO</code> [[scorecard]].</p>
<p><strong>Dependabot</strong> của GitHub cảnh báo khi dự án phụ thuộc vào gói có lỗ hổng đã biết, kèm mức độ nghiêm trọng và phiên bản đã vá nếu có. Nó không bắt được mọi vấn đề bảo mật [[dependabot]]. Khi fork một repo về, bật Dependabot cho bản fork của bạn.</p>

<h3>Skill và MCP server: cẩn thận gấp đôi</h3>
<p>Tài liệu Claude Docs cảnh báo: skill từ nguồn không tin cậy cần kiểm tra kỹ trước khi dùng; tùy quyền mà Claude có khi chạy skill, skill độc hại có thể dẫn tới rò rỉ dữ liệu hay truy cập hệ thống trái phép [[skills-sec]]. Hướng dẫn cụ thể [[skills-sec]]:</p>
<ul>
  <li>Đọc mọi file trong skill: <code>SKILL.md</code>, script, ảnh, tài nguyên. Tìm lệnh gọi mạng bất ngờ, truy cập file lạ, thao tác không khớp mục đích ghi trên mô tả.</li>
  <li>Skill lấy dữ liệu từ URL bên ngoài đặc biệt rủi ro, vì nội dung lấy về có thể chứa chỉ dẫn độc hại; skill đáng tin cũng có thể bị xâm nhập nếu phụ thuộc bên ngoài thay đổi.</li>
  <li>Đối xử như cài phần mềm, nhất là khi đưa vào hệ thống có dữ liệu nhạy cảm.</li>
</ul>
<div class="practice"><p>Nguyên tắc tương tự áp dụng cho MCP server và node cộng đồng của n8n: chúng chạy với quyền bạn cấp, nên xem nó cần quyền gì và gửi dữ liệu đi đâu.</p></div>
`,
      example: `
<p><strong>Đánh giá nhanh một repo lên lịch bài đăng (làm trong 20 phút):</strong></p>
<ol>
  <li>Mở trang repo: xem license ở cột bên phải, ngày commit gần nhất, số issue mở.</li>
  <li>Mở tab Issues, lọc các issue có chữ \"facebook\": vấn đề gì hay gặp, có ai trả lời không?</li>
  <li>Mở tab Releases: lần phát hành gần nhất khi nào?</li>
  <li>Mở scorecard.dev với đường dẫn repo, ghi điểm Maintained và Vulnerabilities.</li>
  <li>Đọc phần cài đặt trong README: cần Docker không, cần những dịch vụ gì (database, Redis…)?</li>
  <li>Điền checklist bên dưới, quyết định: dùng / thử thêm / bỏ.</li>
</ol>
`,
      templates: [
        { title: "Checklist đánh giá repo, tool, skill", text:
`ĐÁNH GIÁ — [Tên] — [Link] — [Ngày]

1. LICENSE
[ ] Có file LICENSE? Loại: ............
[ ] Cho phép dùng theo cách mình định dùng (thương mại / nội bộ / bàn giao cho khách)?
[ ] Có phần nào license khác (thư mục enterprise, plugin trả phí)?

2. CÒN ĐƯỢC DUY TRÌ
[ ] Commit gần nhất: ......   Phát hành gần nhất: ......
[ ] Issue có người trả lời trong vài tuần gần đây?
[ ] Không bị archived

3. CHẤT LƯỢNG VÀ CỘNG ĐỒNG
[ ] README rõ cách cài, cách cấu hình
[ ] Có tài liệu riêng / ví dụ
[ ] Số người đóng góp > 1

4. BẢO MẬT
[ ] Điểm Scorecard: ......  (Maintained ...., Vulnerabilities ....)
[ ] Có SECURITY.md hoặc kênh báo lỗ hổng
[ ] (Skill/MCP/node) Đã đọc hết code: không gọi mạng lạ, không đọc file ngoài phạm vi
[ ] Quyền cần cấp: ............ — có hợp với mục đích không?

5. ĐỘ VỪA VỚI NHU CẦU
[ ] Làm được các Must have: ............
[ ] Thiếu gì, phải tự làm thêm: ............
[ ] Chi phí vận hành (server, dịch vụ đi kèm): ............
[ ] Dữ liệu xuất ra được không?

6. THỬ NGHIỆM
[ ] Đã chạy trên dữ liệu giả, môi trường riêng
[ ] Kết quả: ............

QUYẾT ĐỊNH: [ ] Dùng   [ ] Thử thêm   [ ] Bỏ
Lý do: ............` }
      ],
      mistakes: [
        "Dùng repo không có license vì \"để công khai trên GitHub thì chắc được dùng\". Không có license nghĩa là không được phép.",
        "Chỉ xem số sao, không xem ngày cập nhật và issue.",
        "Cài skill, MCP server hoặc node cộng đồng vào máy có dữ liệu thật mà chưa đọc code.",
        "Bỏ qua phần phụ thuộc: repo chính ổn nhưng thư viện nó dùng có lỗ hổng."
      ],
      quiz: [
        { q: "Repo công khai trên GitHub nhưng không có file license thì sao?", options: ["Ai cũng được dùng tự do", "Luật bản quyền mặc định áp dụng: không được sao chép, phân phối, tạo sản phẩm phái sinh", "Tự động là MIT", "Chỉ cấm dùng thương mại"], answer: 1, explain: "Theo GitHub Docs, không có license thì bản quyền mặc định áp dụng." },
        { q: "OpenSSF Scorecard dùng để làm gì?", options: ["Đếm số sao", "Tự động chấm các thực hành bảo mật của dự án mã nguồn mở", "Viết code", "Kiểm tra license hợp pháp"], answer: 1, explain: "Scorecard chấm các mục như Maintained, Vulnerabilities, Code-Review trên thang 0–10." },
        { q: "Dấu hiệu nào đáng ngờ khi đọc một skill tải về?", options: ["Có file SKILL.md", "Script gọi tới URL lạ không liên quan mục đích skill", "Có ví dụ", "Có README"], answer: 1, explain: "Claude Docs khuyên tìm các lệnh gọi mạng bất ngờ hoặc thao tác không khớp mục đích." }
      ]
    },

    /* ---------------------------------------------------------------- A2.4 */
    {
      id: "a2-4",
      keypoints: [
        "MIT: được dùng thương mại, sửa, phân phối; chỉ cần giữ thông báo license và bản quyền.",
        "Apache 2.0: như MIT, thêm cấp quyền sáng chế, phải ghi rõ đã sửa gì, không cho dùng thương hiệu.",
        "GPL-3.0: phân phối phần mềm (kể cả bản sửa) thì phải công bố mã nguồn và giữ cùng license GPL.",
        "AGPL-3.0: như GPL, thêm điều kiện: cung cấp bản đã sửa qua mạng cho người khác dùng cũng phải công bố mã nguồn bản sửa.",
        "n8n (Sustainable Use License): được dùng, sửa cho mục đích kinh doanh nội bộ, phi thương mại hoặc cá nhân; chỉ được phân phối miễn phí cho mục đích phi thương mại. Không phải MIT/Apache/GPL.",
        "Không có license = không được dùng. License là tóm tắt định hướng, không phải tư vấn pháp lý; trường hợp lớn cần hỏi người có chuyên môn."
      ],
      title: "License: MIT, Apache, GPL, AGPL và các loại khác",
      minutes: 30,
      level: "Essential",
      prereq: ["a2-3"],
      sources: ["cal", "gh-license", "n8n-license"],
      problem: "Làm freelance, bạn sẽ ghép code người khác vào sản phẩm bàn giao cho khách, có khi còn bán lại. Dùng sai license có thể buộc bạn phải công khai toàn bộ mã nguồn của khách, hoặc vi phạm điều khoản và mất quyền dùng. Đây là kiến thức phân biệt người làm nghề với người chỉ biết \"tải về chạy thử\".",
      concepts: [
        { term: "License", vi: "Giấy phép", def: "Văn bản cho biết bạn được làm gì với mã nguồn của người khác." },
        { term: "Permissive license", vi: "Giấy phép dễ dãi", def: "Cho dùng gần như tự do, chỉ yêu cầu giữ thông báo (MIT, Apache)." },
        { term: "Copyleft", vi: "Giấy phép \"lây\"", def: "Yêu cầu bản sửa và sản phẩm phái sinh dùng cùng license, công bố mã nguồn (GPL, AGPL)." },
        { term: "Distribution", vi: "Phân phối", def: "Đưa bản sao phần mềm cho người khác, ví dụ giao file, bán, cho tải về." },
        { term: "Derivative work", vi: "Sản phẩm phái sinh", def: "Sản phẩm được tạo ra bằng cách sửa hoặc xây trên mã gốc." },
        { term: "Source-available / Fair-code", vi: "Công khai mã nhưng hạn chế", def: "Mã nguồn xem được nhưng license giới hạn cách dùng, ví dụ cấm dùng thương mại." }
      ],
      body: `
<p>Mượn công thức nấu ăn: có người nói \"cứ dùng, ghi tên tôi là được\" (MIT); có người nói \"dùng được, nhưng món nào nấu từ công thức này cũng phải chia sẻ công thức\" (GPL); có người nói \"chỉ nấu ăn trong nhà, không được mở quán bán\" (license hạn chế thương mại). Phải đọc lời dặn trước khi mở quán.</p>

<h3>Bốn license phổ biến</h3>
<p>Theo choosealicense.com do GitHub duy trì [[cal]]:</p>
<div class="table-wrap"><table>
<thead><tr><th>License</th><th>Được phép</th><th>Điều kiện</th><th>Giới hạn</th></tr></thead>
<tbody>
<tr><td><strong>MIT</strong></td><td>Thương mại, phân phối, sửa, dùng riêng</td><td>Giữ thông báo license và bản quyền</td><td>Không bảo hành, không chịu trách nhiệm</td></tr>
<tr><td><strong>Apache 2.0</strong></td><td>Như MIT, thêm quyền sáng chế</td><td>Giữ thông báo; ghi rõ đã thay đổi gì</td><td>Không bảo hành; không dùng thương hiệu</td></tr>
<tr><td><strong>GPL-3.0</strong></td><td>Thương mại, phân phối, sửa, sáng chế, dùng riêng</td><td>Công bố mã nguồn; cùng license; ghi thay đổi; giữ thông báo</td><td>Không bảo hành</td></tr>
<tr><td><strong>AGPL-3.0</strong></td><td>Như GPL</td><td>Như GPL, thêm: <strong>dùng qua mạng cũng tính là phân phối</strong></td><td>Không bảo hành</td></tr>
</tbody></table></div>
<p>Điểm then chốt [[cal]]:</p>
<ul>
  <li><strong>GPL:</strong> phần mềm và bản sửa phải được cung cấp kèm mã nguồn đầy đủ; tác phẩm lớn hơn có dùng phần mềm này cũng chịu cùng license.</li>
  <li><strong>AGPL:</strong> nếu bản đã sửa cung cấp dịch vụ qua mạng, mã nguồn đầy đủ của bản sửa phải được công bố.</li>
  <li><strong>MIT và Apache</strong> cho phép tác phẩm lớn hơn phân phối theo điều khoản khác và không cần kèm mã nguồn.</li>
</ul>

<h3>Không có license</h3>
<p>Không có license thì luật bản quyền mặc định áp dụng: không ai được sao chép, phân phối hay tạo sản phẩm phái sinh [[gh-license]].</p>

<h3>License \"có mã nhưng hạn chế\": ví dụ n8n</h3>
<p>n8n dùng <strong>Sustainable Use License</strong>. Theo file LICENSE trong repo của n8n [[n8n-license]]:</p>
<ul>
  <li>Được dùng hoặc sửa phần mềm cho <strong>mục đích kinh doanh nội bộ</strong> của bạn, hoặc cho mục đích phi thương mại, cá nhân.</li>
  <li>Chỉ được phân phối hoặc cung cấp phần mềm cho người khác <strong>miễn phí và cho mục đích phi thương mại</strong>.</li>
  <li>Các file có <code>.ee</code> trong tên hoặc thư mục không thuộc license này; muốn dùng phải có n8n Enterprise License.</li>
  <li>Vi phạm điều khoản thì license tự chấm dứt.</li>
</ul>
<p>n8n có trang FAQ riêng giải thích các trường hợp như làm dịch vụ tư vấn hay dựng workflow cho khách; mình chưa đọc được trang đó lúc kiểm tra nguồn, nên trước khi nhận việc liên quan đến n8n, hãy đọc FAQ chính thức của n8n.</p>

<div class="practice">
<h4>Áp vào tình huống freelance</h4>
<div class="table-wrap"><table>
<thead><tr><th>Tình huống</th><th>MIT / Apache</th><th>GPL</th><th>AGPL</th></tr></thead>
<tbody>
<tr><td>Dùng nội bộ, không sửa</td><td>Được</td><td>Được</td><td>Được</td></tr>
<tr><td>Sửa và chỉ dùng nội bộ, không ai bên ngoài dùng</td><td>Được</td><td>Được</td><td>Được</td></tr>
<tr><td>Sửa rồi giao bản cài cho khách</td><td>Được, giữ thông báo</td><td>Phải kèm mã nguồn, cùng GPL</td><td>Như GPL</td></tr>
<tr><td>Sửa rồi chạy thành dịch vụ web cho người khác dùng</td><td>Được</td><td>Thường không bị buộc (không phân phối)</td><td>Phải công bố mã nguồn bản sửa</td></tr>
<tr><td>Nhúng vào sản phẩm đóng để bán</td><td>Được</td><td>Rủi ro cao</td><td>Rủi ro cao</td></tr>
</tbody></table></div>
<p>Bảng này là cách hiểu phổ biến để định hướng, không phải tư vấn pháp lý. Dự án có tiền lớn hoặc sản phẩm thương mại nên hỏi người có chuyên môn. Thói quen tốt: ghi danh sách thư viện và license vào tài liệu bàn giao.</p>
</div>
`,
      example: `
<p><strong>Khách muốn bạn dựng công cụ lên lịch bài đăng cho 3 fanpage của họ.</strong></p>
<ul>
  <li>Nếu dùng một tool AGPL, tự host cho riêng công ty khách dùng nội bộ và <strong>không sửa code</strong>: thường không phát sinh nghĩa vụ công bố.</li>
  <li>Nếu bạn <strong>sửa code</strong> tool AGPL rồi mở cho nhiều khách khác dùng qua web như một dịch vụ của bạn: phải công bố mã nguồn bản sửa.</li>
  <li>Nếu bạn định đóng gói thành sản phẩm riêng để bán: ưu tiên thành phần MIT hoặc Apache.</li>
</ul>
`,
      mistakes: [
        "Nghĩ \"mã nguồn mở\" nghĩa là muốn làm gì thì làm. Mỗi license có điều kiện riêng.",
        "Sửa một tool AGPL rồi chạy làm dịch vụ cho nhiều khách mà không công bố mã nguồn bản sửa.",
        "Xóa dòng thông báo bản quyền MIT khỏi code dùng lại.",
        "Bán lại n8n tự host như một sản phẩm của mình mà chưa đọc kỹ Sustainable Use License."
      ],
      quiz: [
        { q: "License nào yêu cầu công bố mã nguồn bản sửa khi cung cấp dịch vụ qua mạng?", options: ["MIT", "Apache 2.0", "GPL-3.0", "AGPL-3.0"], answer: 3, explain: "AGPL coi việc dùng qua mạng như phân phối." },
        { q: "Điều kiện chính của MIT là gì?", options: ["Công bố mã nguồn", "Giữ thông báo license và bản quyền", "Không được dùng thương mại", "Phải dùng cùng license"], answer: 1, explain: "MIT chỉ yêu cầu giữ thông báo license và bản quyền." },
        { q: "Theo LICENSE của n8n, bạn được dùng n8n thế nào?", options: ["Tùy ý, kể cả bán lại", "Cho mục đích kinh doanh nội bộ, phi thương mại hoặc cá nhân", "Chỉ cho sinh viên", "Không được dùng"], answer: 1, explain: "Sustainable Use License cho dùng, sửa cho mục đích kinh doanh nội bộ, phi thương mại hoặc cá nhân." },
        { q: "Apache 2.0 khác MIT ở điểm nào?", options: ["Cấm dùng thương mại", "Có cấp quyền sáng chế và yêu cầu ghi rõ thay đổi", "Bắt công bố mã nguồn", "Không khác"], answer: 1, explain: "Apache thêm quyền sáng chế, điều kiện ghi thay đổi và giới hạn dùng thương hiệu." }
      ]
    },

    /* ---------------------------------------------------------------- A2.5 */
    {
      id: "a2-5",
      keypoints: [
        "Fork = bản sao repo của người khác trong tài khoản của mình; upstream = repo gốc.",
        "Đồng bộ fork: nút Sync fork trên web, lệnh gh repo sync, hoặc git fetch upstream rồi git merge upstream/main; xong phải push lên.",
        "Càng sửa nhiều vào code gốc, càng khó cập nhật (fork drift). Ưu tiên tùy biến qua cấu hình, biến môi trường, plugin, hoặc lớp bọc bên ngoài.",
        "Ghi lại mọi chỗ đã sửa (file CHANGES hoặc commit rõ ràng); Apache còn bắt buộc ghi thay đổi.",
        "\"Biến thành của mình\" là đặt tên, cấu hình, quy trình và lớp tích hợp riêng, không phải xóa thông báo bản quyền."
      ],
      title: "Fork, tùy biến và vẫn cập nhật được",
      minutes: 25,
      level: "Practical",
      prereq: ["a2-4", "b1-1"],
      sources: ["gh-sync", "cal"],
      problem: "Bạn lấy một tool mã nguồn mở, sửa một loạt để hợp với khách. Sáu tháng sau tool gốc vá lỗ hổng bảo mật, nhưng bản của bạn đã lệch quá xa, không cập nhật được. Giờ bạn phải tự vá mãi mãi.",
      concepts: [
        { term: "Fork", vi: "Bản sao repo", def: "Bản sao một repo về tài khoản của mình để sửa độc lập." },
        { term: "Upstream", vi: "Repo gốc", def: "Repo nguồn mà bản fork được sao từ đó." },
        { term: "Sync / Merge upstream", vi: "Đồng bộ với gốc", def: "Kéo thay đổi mới từ repo gốc vào bản fork." },
        { term: "Merge conflict", vi: "Xung đột khi gộp", def: "Khi cùng một đoạn bị sửa khác nhau ở hai nơi, git không tự gộp được." },
        { term: "Fork drift", vi: "Fork trôi xa", def: "Bản fork lệch khỏi gốc nhiều đến mức khó cập nhật." },
        { term: "Configuration over modification", vi: "Cấu hình thay vì sửa code", def: "Tùy biến qua thiết lập, biến môi trường, plugin thay vì sửa code gốc." }
      ],
      body: `
<p>Thuê nhà, bạn có thể treo tranh, đổi rèm, kê lại đồ (tùy biến bên ngoài) và khi chủ nhà sửa mái vẫn ở bình thường. Nếu bạn đập tường, dời bếp (sửa code gốc), lần sau chủ nhà sửa mái sẽ đụng vào đúng chỗ bạn đã đổi.</p>

<h3>Đồng bộ fork với repo gốc</h3>
<p>Theo GitHub Docs có ba cách [[gh-sync]]:</p>
<ul>
  <li><strong>Trên web:</strong> vào trang bản fork, chọn <strong>Sync fork</strong>, xem các commit mới từ gốc rồi bấm <strong>Update branch</strong>. Nếu xung đột, GitHub đề nghị tạo pull request để giải quyết.</li>
  <li><strong>GitHub CLI:</strong> <code>gh repo sync owner/repo-fork -b BRANCH-NAME</code>.</li>
  <li><strong>Dòng lệnh</strong> (sau khi đã khai báo remote upstream):</li>
</ul>
<pre><code>git fetch upstream
git checkout main
git merge upstream/main</code></pre>
<p>Nếu nhánh main của bạn không có commit riêng, việc gộp là fast-forward; nếu có, có thể phải giải quyết xung đột. Đồng bộ ở máy chỉ cập nhật bản local; phải push để cập nhật bản fork trên GitHub [[gh-sync]].</p>

<h3>Ghi rõ thay đổi</h3>
<p>Với Apache 2.0, ghi rõ đã thay đổi gì là điều kiện của license; GPL và AGPL cũng có điều kiện này [[cal]].</p>

<div class="practice">
<h4>Chiến lược tùy biến để vẫn cập nhật được</h4>
<ol>
  <li><strong>Cấu hình trước:</strong> đọc hết phần cấu hình và biến môi trường. Nhiều thứ tưởng phải sửa code thì lại chỉnh được bằng thiết lập.</li>
  <li><strong>Plugin hoặc mở rộng:</strong> nếu tool hỗ trợ plugin, node tùy chỉnh, webhook thì viết phần riêng ở đó.</li>
  <li><strong>Lớp bọc bên ngoài:</strong> để tool gốc nguyên vẹn, viết dịch vụ hoặc workflow nhỏ gọi API của nó.</li>
  <li><strong>Sửa code gốc là bước cuối:</strong> khi buộc phải sửa, giữ thay đổi nhỏ, tách thành commit riêng có mô tả rõ, ghi vào file CHANGES, và đồng bộ với gốc thường xuyên (ví dụ mỗi tháng) để xung đột nhỏ.</li>
  <li><strong>Đóng góp ngược:</strong> sửa lỗi chung thì gửi pull request cho repo gốc; được nhận thì bạn không phải tự giữ bản sửa nữa.</li>
</ol>
<p>\"Biến thành của mình\" nghĩa là tên gọi, cấu hình, quy trình vận hành, tài liệu và lớp tích hợp mang dấu ấn của bạn. Không xóa thông báo bản quyền và license của tác giả gốc.</p>
</div>
`,
      example: `
<p><strong>Tùy biến một tool lên lịch bài đăng cho khách:</strong></p>
<ul>
  <li>Đổi tên hiển thị, logo, múi giờ, ngôn ngữ: qua cấu hình.</li>
  <li>Thêm bước \"người duyệt trước khi đăng\": nếu tool có trạng thái nháp hoặc duyệt, dùng nó; nếu không, đặt workflow ngoài: bài mới vào bảng tính → người duyệt đánh dấu → workflow gọi API của tool để lên lịch.</li>
  <li>Tạo bài từ dữ liệu sản phẩm: viết lớp ngoài đọc danh sách sản phẩm và gọi API của tool, không sửa tool.</li>
</ul>
<p>Kết quả: tool gốc gần như nguyên vẹn, cập nhật bản vá dễ dàng, phần riêng của bạn nằm gọn ở lớp ngoài.</p>
`,
      mistakes: [
        "Sửa thẳng vào code gốc ở hàng chục chỗ, không ghi lại, sau không cập nhật được.",
        "Fork rồi bỏ đó, không đồng bộ, bỏ lỡ bản vá bảo mật.",
        "Xóa thông báo bản quyền để \"thành của mình\".",
        "Sync xong quên push, tưởng bản fork trên GitHub đã cập nhật."
      ],
      quiz: [
        { q: "Sau khi chạy git merge upstream/main trên máy, cần làm gì để bản fork trên GitHub được cập nhật?", options: ["Không cần gì", "Push lên", "Xóa fork", "Tạo issue"], answer: 1, explain: "Đồng bộ chỉ cập nhật bản local; phải push lên GitHub." },
        { q: "Cách tùy biến nào giữ khả năng cập nhật tốt nhất?", options: ["Sửa trực tiếp nhiều file gốc", "Cấu hình, plugin hoặc lớp bọc bên ngoài", "Copy code sang repo mới không ghi nguồn", "Xóa phần không dùng trong code gốc"], answer: 1, explain: "Càng ít đụng vào code gốc, càng dễ kéo bản cập nhật." },
        { q: "\"Upstream\" là gì?", options: ["Bản fork của bạn", "Repo gốc mà bạn fork từ đó", "Nhánh mới", "Server"], answer: 1, explain: "Upstream là repo nguồn." }
      ]
    },

    /* ---------------------------------------------------------------- A2.6 */
    {
      id: "a2-6",
      keypoints: [
        "Đăng bài lên Page qua API: POST /{page-id}/feed với Page access token và quyền như pages_manage_posts; người dùng app phải có quyền tạo nội dung trên Page.",
        "Lên lịch qua API: published=false kèm scheduled_publish_time, trong khoảng 10 phút đến 30 ngày sau thời điểm gửi.",
        "Bốn phương án: dùng công cụ lên lịch có sẵn của nền tảng; tự host tool mã nguồn mở (ví dụ Postiz, AGPL-3.0); workflow n8n + Graph API; tự viết script.",
        "Chọn theo: quy mô, ai vận hành, license, bước người duyệt bắt buộc, chi phí duy trì.",
        "Với MVP marketing tự làm: bắt đầu từ công cụ có sẵn, chỉ tự làm lớp \"chuẩn bị nội dung và duyệt\"; tự động hóa đăng bài khi đã có nhịp đăng ổn định."
      ],
      title: "Case study: tool marketing Facebook",
      minutes: 30,
      level: "Practical",
      prereq: ["a2-1", "a2-4"],
      sources: ["meta-posts", "postiz", "n8n-templates"],
      problem: "Bạn muốn một tool giúp đăng bài đều đặn cho fanpage nông sản và hội trường tiệc cưới, có AI hỗ trợ soạn nhưng mọi bài phải qua người duyệt. Câu hỏi: tự viết từ đầu, tự host một tool mã nguồn mở, ghép workflow, hay dùng thứ có sẵn của nền tảng?",
      concepts: [
        { term: "Graph API", vi: "API của Meta", def: "API chính thức để ứng dụng làm việc với Facebook Page, bài đăng, bình luận." },
        { term: "Page access token", vi: "Mã truy cập Page", def: "Chuỗi bí mật cho phép ứng dụng thay mặt Page thực hiện thao tác." },
        { term: "Permission / Scope", vi: "Quyền", def: "Những gì ứng dụng được phép làm, ví dụ pages_manage_posts." },
        { term: "Self-host", vi: "Tự vận hành", def: "Tự cài và chạy phần mềm trên server của mình thay vì dùng bản đám mây của nhà cung cấp." },
        { term: "Human approval step", vi: "Bước người duyệt", def: "Điểm trong luồng nơi người phải xác nhận trước khi hệ thống hành động." }
      ],
      body: `
<h3>Phía nền tảng cho phép gì</h3>
<p>Theo tài liệu Pages API của Meta [[meta-posts]]:</p>
<ul>
  <li>Đăng bài: <code>POST /{page-id}/feed</code> với nội dung <code>message</code>, có thể kèm <code>link</code>.</li>
  <li>Cần Page access token lấy qua Facebook Login, và các quyền gồm <code>pages_manage_posts</code>, <code>pages_manage_engagement</code>, <code>pages_read_engagement</code>, <code>pages_read_user_engagement</code>.</li>
  <li>Người dùng app phải thực hiện được các tác vụ CREATE_CONTENT, MANAGE, MODERATE trên Page.</li>
  <li>Lên lịch: đặt <code>published=false</code> và gửi <code>scheduled_publish_time</code>. Thời điểm phải nằm trong khoảng <strong>10 phút đến 30 ngày</strong> sau lúc gửi request.</li>
</ul>
<p>Nghĩa là bất kỳ công cụ nào đăng bài tự động đều cần token và quyền này, và token phải được bảo vệ như mật khẩu.</p>

<h3>Có sẵn những gì</h3>
<ul>
  <li><strong>Postiz:</strong> nền tảng quản lý mạng xã hội để lên lịch, tự động hóa và phân tích nội dung; có bản đám mây và bản mã nguồn mở tự host [[postiz]]. README của repo ghi license AGPL-3.0 [[postiz]].</li>
  <li><strong>Template n8n:</strong> thư viện template có nhóm Marketing và lọc được theo ứng dụng tích hợp [[n8n-templates]].</li>
</ul>

<h3>So sánh bốn phương án</h3>
<div class="table-wrap"><table>
<thead><tr><th></th><th>A. Công cụ lên lịch có sẵn của nền tảng</th><th>B. Tự host tool mã nguồn mở</th><th>C. n8n + Graph API</th><th>D. Tự viết script</th></tr></thead>
<tbody>
<tr><td>Thời gian dựng</td><td>Gần như 0</td><td>Vài ngày (cài, cấu hình, xin quyền)</td><td>1–3 ngày</td><td>Lâu nhất</td></tr>
<tr><td>Chi phí duy trì</td><td>Thấp</td><td>Server, cập nhật, sao lưu</td><td>Server n8n hoặc gói cloud</td><td>Tự bảo trì toàn bộ</td></tr>
<tr><td>Bước người duyệt</td><td>Người tự đăng lịch</td><td>Tùy tính năng của tool</td><td>Dễ thêm (bảng duyệt)</td><td>Tự làm</td></tr>
<tr><td>License cần lưu ý</td><td>Điều khoản nền tảng</td><td>AGPL nếu sửa và mở cho người khác</td><td>Sustainable Use License</td><td>Của bạn</td></tr>
<tr><td>Hợp khi</td><td>Một người, vài bài/tuần</td><td>Nhiều kênh, nhiều người, muốn giữ dữ liệu</td><td>Cần nối với bảng sản phẩm, AI soạn nháp</td><td>Nhu cầu rất riêng</td></tr>
</tbody></table></div>
<p>Bảng này là phân tích thực hành dựa trên các nguồn ở trên, không phải trích nguồn.</p>

<div class="practice">
<h4>Lộ trình gợi ý cho MVP marketing tự làm</h4>
<ol>
  <li><strong>Tuần đầu:</strong> phương án A. Đăng tay theo lịch bằng công cụ có sẵn, đo số bài đều đặn và thời gian soạn mỗi bài (số TRƯỚC).</li>
  <li><strong>Khi đã có nhịp:</strong> làm lớp \"chuẩn bị nội dung\": bảng kế hoạch bài + AI soạn nháp + cột người duyệt. Vẫn đăng bằng công cụ có sẵn.</li>
  <li><strong>Khi khâu đăng thật sự tốn công:</strong> mới cân nhắc C (workflow lấy bài đã duyệt, gọi API lên lịch) hoặc B (nếu cần nhiều kênh).</li>
</ol>
<p>Nguyên tắc dự án vẫn giữ: AI chỉ soạn nháp; bài nào cũng qua người duyệt; AI không tự trả lời khách về giá, đặt chỗ, khiếu nại.</p>
</div>
`,
      example: `
<p><strong>Luồng phương án C, mô tả bằng lời (chưa phải code):</strong></p>
<ol>
  <li>Bảng tính \"Kế hoạch bài\": mỗi dòng là một bài, có cột Ngày đăng, Nội dung, Ảnh, Trạng thái (Nháp / Đã duyệt / Đã lên lịch / Lỗi).</li>
  <li>Workflow chạy mỗi giờ: lấy các dòng \"Đã duyệt\" có ngày đăng trong 30 ngày tới.</li>
  <li>Với mỗi dòng: gọi <code>POST /{page-id}/feed</code> với <code>published=false</code> và <code>scheduled_publish_time</code>.</li>
  <li>Thành công: ghi ID bài và đổi trạng thái \"Đã lên lịch\". Lỗi: ghi lỗi, đổi \"Lỗi\", gửi thông báo cho người phụ trách.</li>
  <li>Không bao giờ gửi lại cùng một dòng đã \"Đã lên lịch\", để tránh đăng trùng (POST không idempotent, bài B1.1).</li>
</ol>
`,
      mistakes: [
        "Viết tool đăng bài từ đầu trước khi biết mình đăng bao nhiêu bài mỗi tuần.",
        "Để token của Page trong file công khai, bảng tính chia sẻ rộng hoặc gửi qua chat.",
        "Cho AI đăng thẳng không qua duyệt.",
        "Chọn tool AGPL, sửa rồi mở cho nhiều khách dùng mà quên nghĩa vụ công bố mã nguồn.",
        "Gửi lại request lên lịch khi lỗi mạng mà không kiểm tra bài đã lên lịch chưa, nên đăng trùng."
      ],
      quiz: [
        { q: "Khi lên lịch bài qua Pages API, thời điểm đăng phải nằm trong khoảng nào?", options: ["Bất kỳ lúc nào", "10 phút đến 30 ngày sau lúc gửi request", "1 giờ đến 7 ngày", "Chỉ trong ngày"], answer: 1, explain: "Tài liệu Meta ghi khoảng cho phép từ 10 phút đến 30 ngày." },
        { q: "Quyền nào cần để đăng bài lên Page?", options: ["email", "pages_manage_posts (cùng các quyền Page liên quan)", "user_friends", "Không cần quyền"], answer: 1, explain: "Tài liệu liệt kê pages_manage_posts và các quyền Page khác." },
        { q: "Với MVP marketing một người làm, bước đầu hợp lý là gì?", options: ["Tự viết tool đăng bài đa kênh", "Dùng công cụ có sẵn, đo nhịp đăng trước, rồi mới tự động hóa phần thật sự tốn công", "Mua gói doanh nghiệp đắt nhất", "Cho AI tự đăng hết"], answer: 1, explain: "Đo hiện trạng và tránh build khi chưa cần, đúng tinh thần A1 và A2." }
      ]
    }
  ]
});
