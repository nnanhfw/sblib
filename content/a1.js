/* Module A1 — Quy trình nhận một dự án
   Nguồn kiểm tra ngày 18/11/2026. Ký hiệu [[key]] trong bài = trích nguồn có key đó.
   Khối class="practice" = kinh nghiệm làm nghề, không phải trích nguồn. */
LMS.addModule({
  id: "a1",
  code: "A1",
  title: "Quy trình nhận một dự án",
  intro: "Module này trả lời câu hỏi: khi một khách nhắn \"làm cho chị cái tool\", mình làm gì trước, làm gì sau, và giấy tờ nào cần có ở mỗi bước. Học xong, bạn có bộ câu hỏi discovery, mẫu requirement 1 trang, mẫu change request và checklist bàn giao để dùng ngay.",
  checked: "18/11/2026",

  sources: {
    "gov-phases": { title: "Agile delivery (các giai đoạn discovery, alpha, beta, live)", publisher: "GOV.UK Service Manual", url: "https://www.gov.uk/service-manual/phases" },
    "gov-agile": { title: "Agile and government services: an introduction", publisher: "GOV.UK Service Manual", url: "https://www.gov.uk/service-manual/agile" },
    "gov-discovery": { title: "How the discovery phase works", publisher: "GOV.UK Service Manual", url: "https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works" },
    "gov-alpha": { title: "How the alpha phase works", publisher: "GOV.UK Service Manual", url: "https://www.gov.uk/service-manual/phases/alpha" },
    "shapeup": { title: "Shape Up, chương Set Boundaries", publisher: "Basecamp (Ryan Singer)", url: "https://basecamp.com/shapeup/1.2-chapter-03" },
    "fowler": { title: "FixedPrice (2003)", publisher: "Martin Fowler", url: "https://martinfowler.com/bliki/FixedPrice.html" },
    "moscow": { title: "MoSCoW Prioritisation", publisher: "Agile Business Consortium (DSDM)", url: "https://www.agilebusiness.org/dsdm-project-framework/moscow-prioririsation.html" },
    "pmi": { title: "Top five causes of scope creep (Larson & Larson, 2009)", publisher: "Project Management Institute", url: "https://www.pmi.org/learning/library/top-five-causes-scope-creep-6675" },
    "atl-stories": { title: "User stories with examples and a template", publisher: "Atlassian Agile Coach", url: "https://www.atlassian.com/agile/project-management/user-stories" },
    "atl-ac": { title: "Acceptance criteria", publisher: "Atlassian", url: "https://www.atlassian.com/work-management/project-management/acceptance-criteria" },
    "invest": { title: "INVEST (glossary)", publisher: "Agile Alliance", url: "https://www.agilealliance.org/glossary/invest/" },
    "gherkin": { title: "Gherkin reference: Given, When, Then", publisher: "Cucumber", url: "https://cucumber.io/docs/gherkin/reference/" },
    "scrum": { title: "The Scrum Guide", publisher: "Schwaber & Sutherland", url: "https://scrumguides.org/scrum-guide.html" },
    "diataxis": { title: "Diátaxis: Start here", publisher: "Diátaxis (Daniele Procida)", url: "https://diataxis.fr/start-here/" },
    "sre": { title: "Site Reliability Engineering, chương Eliminating Toil", publisher: "Google", url: "https://sre.google/sre-book/eliminating-toil/" },
    "google-ml": { title: "Rules of Machine Learning", publisher: "Google for Developers", url: "https://developers.google.com/machine-learning/guides/rules-of-ml" },
    "ant-agents": { title: "Building effective agents", publisher: "Anthropic Engineering", url: "https://www.anthropic.com/engineering/building-effective-agents" },
    "ant-evals": { title: "Define success criteria and build evaluations", publisher: "Claude Docs (Anthropic)", url: "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests" }
  },

  lessons: [
    /* ---------------------------------------------------------------- A1.1 */
    {
      id: "a1-1",
      keypoints: ["Vòng đời theo GOV.UK: Discovery → Alpha → Beta → Live, cuối cùng là Retirement (ngừng dịch vụ).", "Bản freelance 7 bước: discovery → đề xuất, báo giá → thiết kế, prototype → MVP theo vòng lặp → nghiệm thu (UAT) → bàn giao → bảo trì.", "Discovery có thể kết luận \"không cần xây\". Dừng lại lúc này không phải thất bại mà là tiết kiệm.", "Không nhận nguyên giải pháp khách tự nghĩ ra; đổi nó thành câu hỏi về vấn đề.", "Thống nhất trước thế nào là \"xong\", nếu không lúc nghiệm thu mỗi bên hiểu một kiểu."],
      title: "Toàn cảnh vòng đời dự án",
      minutes: 20,
      level: "Essential",
      prereq: [],
      sources: ["gov-phases", "gov-agile", "gov-discovery", "gov-alpha"],
      problem: "Một quán cafe nhắn: \"Em làm cho chị cái app đặt bàn nhé, hết bao nhiêu?\". Người mới thường làm một trong hai việc: báo một con số ngay, hoặc mở máy ra code luôn. Cả hai đều dễ dẫn đến làm sai thứ khách cần, báo giá lỗ, hoặc cãi nhau lúc nghiệm thu vì mỗi bên hiểu \"xong\" theo một kiểu.",
      concepts: [
        { term: "Project lifecycle", vi: "Vòng đời dự án", def: "Chuỗi giai đoạn một dự án đi qua, từ lúc có ý tưởng đến lúc vận hành và ngừng dùng." },
        { term: "Discovery", vi: "Giai đoạn tìm hiểu", def: "Hiểu vấn đề, người dùng và ràng buộc trước khi cam kết xây gì." },
        { term: "Alpha / Prototype", vi: "Bản thử", def: "Thử nhanh vài cách giải để xem cách nào đáng làm thật." },
        { term: "Beta / MVP", vi: "Bản chạy thật đầu tiên", def: "Bản đủ dùng cho người dùng thật, được cải tiến dần. MVP = Minimum Viable Product, sản phẩm nhỏ nhất mà vẫn dùng được." },
        { term: "UAT (User Acceptance Testing)", vi: "Nghiệm thu", def: "Người dùng hoặc khách kiểm tra sản phẩm theo tiêu chí đã thống nhất trước." },
        { term: "Waterfall vs Agile", vi: "Thác nước và linh hoạt", def: "Waterfall làm tuần tự từng bước một lần. Agile làm nhỏ, lặp lại nhiều vòng, điều chỉnh theo phản hồi." }
      ],
      body: `
<p>Hãy hình dung việc <strong>may đo một bộ áo dài</strong>. Thợ may không cắt vải ngay. Họ hỏi mặc dịp gì, đo người, cho chọn vải và báo giá, may lược để thử dáng, sửa, rồi mới may hoàn chỉnh và giao. Sau khi giao còn sửa nhỏ nếu mặc thấy chật. Làm phần mềm cũng đi theo đúng nhịp đó.</p>

<h3>Bốn giai đoạn theo GOV.UK</h3>
<p>Bộ hướng dẫn Service Manual của chính phủ Anh chia việc làm một dịch vụ số thành các giai đoạn <strong>discovery, alpha, beta, live</strong>, và cuối cùng là ngừng dịch vụ (retirement) [[gov-phases]].</p>
<ul>
  <li><strong>Discovery:</strong> hiểu vấn đề, người dùng và ràng buộc trước khi cam kết xây. Kết quả của discovery phải cho thấy có nên đi tiếp hay không [[gov-discovery]].</li>
  <li><strong>Alpha:</strong> thử các cách giải khác nhau cho vấn đề đã tìm thấy ở discovery [[gov-alpha]].</li>
  <li><strong>Beta:</strong> xây bản thật, cho người dùng thật dùng và cải tiến.</li>
  <li><strong>Live:</strong> vận hành và tiếp tục cải tiến.</li>
</ul>
<p>Điểm khác của cách làm agile: các việc thu thập yêu cầu, lập kế hoạch, thiết kế, xây và kiểm thử được làm <em>song song</em>, bắt đầu nhỏ từ discovery và alpha, thay vì làm xong hẳn bước này mới sang bước kia [[gov-agile]].</p>

<h3>Phiên bản cho freelancer</h3>
<p>Một dự án nhỏ của freelancer không cần đủ thủ tục như dự án chính phủ, nhưng vẫn nên đi qua 7 bước. Mỗi bước có một câu hỏi cần trả lời và một thứ giấy tờ ra tay.</p>
<div class="table-wrap"><table>
<thead><tr><th>#</th><th>Bước</th><th>Câu hỏi cần trả lời</th><th>Đầu ra</th></tr></thead>
<tbody>
<tr><td>1</td><td>Tiếp nhận và discovery</td><td>Vấn đề thật là gì? Có cần xây không?</td><td>Tóm tắt discovery 1 trang</td></tr>
<tr><td>2</td><td>Đề xuất và báo giá</td><td>Làm gì, không làm gì, bao lâu, bao nhiêu?</td><td>Requirement 1 trang, báo giá</td></tr>
<tr><td>3</td><td>Thiết kế và prototype</td><td>Cách giải nào ổn nhất?</td><td>Sơ đồ luồng, wireframe, bản thử</td></tr>
<tr><td>4</td><td>Xây MVP theo vòng lặp</td><td>Phần quan trọng nhất đã chạy chưa?</td><td>Bản chạy được, demo định kỳ</td></tr>
<tr><td>5</td><td>Kiểm thử và nghiệm thu (UAT)</td><td>Đã đạt tiêu chí thống nhất chưa?</td><td>Biên bản nghiệm thu</td></tr>
<tr><td>6</td><td>Bàn giao và đào tạo</td><td>Khách tự dùng và tự duy trì được chưa?</td><td>Tài liệu, tài khoản, mã nguồn</td></tr>
<tr><td>7</td><td>Bảo trì và hỗ trợ</td><td>Ai sửa khi lỗi, trong bao lâu?</td><td>Thỏa thuận bảo hành, bảo trì</td></tr>
</tbody></table></div>

<div class="practice"><p>Bảng 7 bước trên là cách sắp xếp lại các giai đoạn GOV.UK cho quy mô freelance, không phải chuẩn chính thức. Mỗi bước chi tiết nằm ở các bài A1.2 đến A1.5.</p></div>

<h3>Discovery có thể kết luận "không cần xây"</h3>
<p>Đây là ý mà người mới hay bỏ qua. GOV.UK nói rõ: dừng sau discovery không phải thất bại, vì nó tiết kiệm thời gian và tiền [[gov-discovery]]. Discovery cũng nên xét cả các phương án <strong>không cần xây</strong>, ví dụ đổi quy trình, dùng lại dữ liệu đã có, hoặc cải thiện hướng dẫn cho nhân viên [[gov-discovery]].</p>
<p>Với freelancer, nói thật "việc này dùng Google Form và một bảng tính là đủ" thường giữ được khách lâu dài hơn là bán cho họ một app không cần thiết.</p>
`,
      example: `
<p><strong>Quán cafe muốn "app đặt bàn".</strong> Đi qua vòng đời:</p>
<ol>
  <li><strong>Discovery:</strong> hỏi ra là quán có 12 bàn, chỉ đông tối thứ 6 và thứ 7, khách đặt chủ yếu qua tin nhắn Facebook. Vấn đề thật: nhân viên quên ghi, hai khách bị xếp trùng một bàn.</li>
  <li><strong>Đề xuất:</strong> chưa cần app. Làm một bảng đặt bàn dùng chung, có cảnh báo trùng giờ, và một form cho khách tự đặt.</li>
  <li><strong>Prototype:</strong> dựng bảng và form trong 1 buổi, cho chủ quán dùng thử 1 cuối tuần.</li>
  <li><strong>MVP:</strong> sửa theo góp ý, thêm tin nhắn nhắc khách trước giờ đến.</li>
  <li><strong>Nghiệm thu:</strong> chạy 2 cuối tuần liền không có bàn bị trùng.</li>
  <li><strong>Bàn giao:</strong> hướng dẫn 1 trang cho nhân viên, chuyển quyền sở hữu file sang tài khoản của quán.</li>
  <li><strong>Bảo trì:</strong> hỗ trợ 1 tháng miễn phí, sau đó tính theo lần.</li>
</ol>
`,
      mistakes: [
        "Báo giá ngay khi chưa hiểu vấn đề. Con số đưa ra lúc này gần như chắc chắn sai, và khách sẽ bám vào nó.",
        "Nhận nguyên giải pháp khách tự nghĩ ra (\"chị cần app\") mà không hỏi vấn đề đằng sau. GOV.UK khuyên chuyển giải pháp có sẵn thành câu hỏi về vấn đề.",
        "Không thống nhất trước thế nào là \"xong\", nên lúc nghiệm thu mỗi bên hiểu một kiểu.",
        "Quên bước bảo trì: giao xong mới phát hiện không ai thỏa thuận ai sửa khi lỗi."
      ],
      quiz: [
        { q: "Theo GOV.UK, nếu discovery cho thấy không nên xây dịch vụ thì sao?", options: ["Đó là thất bại, nên tránh", "Dừng lại là hợp lý vì tiết kiệm thời gian và tiền", "Vẫn phải sang alpha cho đủ quy trình", "Phải làm lại discovery"], answer: 1, explain: "GOV.UK nói dừng sau discovery không phải thất bại, vì nó tiết kiệm thời gian và tiền." },
        { q: "Giai đoạn nào dùng để thử nhiều cách giải khác nhau trước khi làm thật?", options: ["Discovery", "Alpha", "Beta", "Live"], answer: 1, explain: "Alpha là nơi thử các cách giải cho vấn đề đã tìm thấy ở discovery." },
        { q: "Điểm khác chính của agile so với waterfall là gì?", options: ["Agile không cần tài liệu", "Agile làm các việc yêu cầu, thiết kế, xây, kiểm thử song song và bắt đầu nhỏ", "Agile luôn nhanh hơn", "Agile không cần khách tham gia"], answer: 1, explain: "Agile làm song song các việc và bắt đầu nhỏ. Agile vẫn có tài liệu và rất cần khách tham gia." }
      ]
    },

    /* ---------------------------------------------------------------- A1.2 */
    {
      id: "a1-2",
      keypoints: ["Khách nói bằng giải pháp, mình đi tìm vấn đề. Ví dụ Shape Up: yêu cầu phân quyền 6 tuần hóa ra chỉ cần một cảnh báo làm trong 1 ngày.", "Discovery tìm 4 thứ: người dùng và bối cảnh; ràng buộc (cứng/mềm); cơ hội cải thiện, kể cả phương án không cần xây; cách đo thành công và vấn đề hiện tốn bao nhiêu.", "Không bắt đầu xây trong lúc discovery.", "Đo số hiện trạng (baseline) ngay từ đầu; không có số TRƯỚC thì không chứng minh được hiệu quả.", "Mẹo hỏi: hỏi về lần gần nhất, xin xem tận mắt, gặp cả người dùng hằng ngày chứ không chỉ chủ."],
      title: "Discovery: hỏi gì để hiểu đúng vấn đề",
      minutes: 30,
      level: "Essential",
      prereq: ["a1-1"],
      sources: ["gov-discovery", "shapeup"],
      problem: "Khách thường nói bằng giải pháp: \"cần app\", \"cần phân quyền chi tiết\", \"cần AI\". Nếu làm đúng thứ khách nói, bạn có thể mất 6 tuần cho thứ đáng lẽ chỉ cần 1 ngày.",
      concepts: [
        { term: "Problem vs Solution", vi: "Vấn đề và giải pháp", def: "Vấn đề là điều đang gây khó khăn. Giải pháp là một cách xử lý. Một vấn đề có nhiều giải pháp." },
        { term: "AS-IS process", vi: "Quy trình hiện tại", def: "Công việc đang được làm thế nào, ai làm, mất bao lâu, dùng công cụ gì." },
        { term: "Hard / Soft constraint", vi: "Ràng buộc cứng và mềm", def: "Ràng buộc cứng không đổi được (luật, hợp đồng). Ràng buộc mềm đổi được nếu đổi quy trình." },
        { term: "Stakeholder", vi: "Người liên quan", def: "Mọi người bị ảnh hưởng hoặc có quyền quyết định: chủ, người dùng hằng ngày, kế toán, người nghiệm thu." },
        { term: "Baseline metric", vi: "Số đo hiện trạng", def: "Con số đo trước khi làm (thời gian, số lỗi) để sau này chứng minh hiệu quả." }
      ],
      body: `
<p>Đi khám bệnh, bác sĩ giỏi không kê thuốc theo lời bệnh nhân \"cho tôi thuốc đau đầu\". Họ hỏi đau từ bao giờ, đau chỗ nào, ngủ thế nào. Discovery là bước \"hỏi bệnh\" của dự án.</p>

<h3>Ví dụ kinh điển từ Shape Up</h3>
<p>Trong sách Shape Up của Basecamp, một khách yêu cầu quy tắc phân quyền phức tạp, ước tính mất khoảng 6 tuần. Hỏi sâu hơn thì vấn đề thật là: có người lưu trữ (archive) một file và file đó biến mất với tất cả mọi người. Cách sửa cuối cùng là thêm một cảnh báo ở nút archive, giải thích hậu quả. Việc đó mất 1 ngày thay vì 6 tuần [[shapeup]].</p>

<h3>Discovery cần tìm ra 4 thứ</h3>
<p>Theo GOV.UK Service Manual [[gov-discovery]]:</p>
<ol>
  <li><strong>Người dùng và bối cảnh:</strong> họ đang cố đạt điều gì, đang làm thế nào, việc này nằm trong hành trình lớn hơn nào.</li>
  <li><strong>Ràng buộc:</strong> luật, hợp đồng, công nghệ cũ, quy trình hiện có. Tách ràng buộc cứng (không đổi được) với ràng buộc mềm (đổi được nếu đổi quy trình).</li>
  <li><strong>Cơ hội cải thiện:</strong> dữ liệu đã có thể dùng lại, và cả các phương án không cần xây.</li>
  <li><strong>Cách đo thành công:</strong> dữ liệu sẽ thu, chỉ số sẽ dùng, và <strong>vấn đề hiện đang tốn bao nhiêu</strong>.</li>
</ol>
<p>Cũng theo GOV.UK, trong discovery <strong>không bắt đầu xây</strong>, và không nhận một giải pháp định sẵn mà không đặt câu hỏi [[gov-discovery]].</p>

<h3>Discovery kéo dài bao lâu?</h3>
<p>Với dự án chính phủ, GOV.UK nói không có thời gian cố định, thường khoảng 4 đến 8 tuần, tùy mức độ vấn đề đã được nghiên cứu trước đó [[gov-discovery]]. Dự án freelance nhỏ thì ngắn hơn nhiều.</p>
<div class="practice"><p>Với tool nội bộ cho doanh nghiệp nhỏ, discovery thường gói trong 1–3 buổi: 1 buổi phỏng vấn chủ, 1 buổi ngồi xem người dùng làm việc thật, và 1 buổi gửi lại bản tóm tắt để khách xác nhận. Dự án lớn nên tính phí discovery riêng.</p></div>

<h3>Mẹo hỏi</h3>
<div class="practice">
<ul>
  <li><strong>Hỏi về lần gần nhất,</strong> không hỏi chung chung. \"Lần gần nhất bị sai số liệu là khi nào, chuyện gì xảy ra?\" cho câu trả lời thật hơn \"có hay sai không?\".</li>
  <li><strong>Xin xem tận mắt.</strong> Người ta thường mô tả quy trình gọn hơn thực tế. Ngồi cạnh xem họ làm 30 phút sẽ thấy các bước bị bỏ quên.</li>
  <li><strong>Nói chuyện với người dùng hằng ngày,</strong> không chỉ với chủ. Chủ biết mục tiêu, nhân viên biết chỗ vướng.</li>
  <li><strong>Đo hiện trạng ngay.</strong> Không có số TRƯỚC thì sau này không chứng minh được tool có hiệu quả.</li>
  <li><strong>Hỏi \"nếu không làm gì thì sao?\"</strong> Câu trả lời cho biết vấn đề đáng bao nhiêu công sức.</li>
</ul>
</div>
`,
      example: `
<p><strong>Khách: \"Làm cho anh tool tự đăng bài Facebook.\"</strong> Sau discovery:</p>
<ul>
  <li><strong>Vấn đề thật:</strong> nhân viên quên đăng hoặc đăng lệch giờ, ảnh sản phẩm không đồng bộ giữa các page.</li>
  <li><strong>Hiện trạng:</strong> mỗi tuần khoảng 10 bài, mỗi bài mất 15 phút soạn và đăng tay.</li>
  <li><strong>Ràng buộc cứng:</strong> phải đăng qua cách Meta cho phép. Ràng buộc mềm: hiện chỉ một người có quyền admin page.</li>
  <li><strong>Phương án không cần xây:</strong> thử công cụ lên lịch bài đăng có sẵn trước.</li>
  <li><strong>Đo thành công:</strong> không còn bài bị trễ lịch; thời gian soạn đăng giảm rõ rệt so với hiện trạng.</li>
</ul>
`,
      templates: [
        { title: "Bộ câu hỏi discovery (dùng cho cả dự án dev và automation)", text:
`1. VẤN ĐỀ
- Chuyện gì đang làm anh/chị khó chịu nhất? Kể lần gần nhất nó xảy ra.
- Nếu không làm gì thì sao? Mỗi tháng mất bao nhiêu thời gian, tiền hoặc khách?
- Vì sao muốn giải quyết vào lúc này?

2. NGƯỜI DÙNG
- Ai sẽ dùng hằng ngày? Họ rành máy tính, điện thoại đến đâu?
- Ai quyết định cuối cùng? Ai nghiệm thu?

3. QUY TRÌNH HIỆN TẠI (AS-IS)
- Các bước đang làm, theo thứ tự. Mỗi bước ai làm, dùng công cụ gì?
- (Automation) Việc này lặp lại bao nhiêu lần/ngày hoặc /tuần? Mỗi lần mất bao lâu?
- (Automation) Đầu vào là gì (file, tin nhắn, form)? Đầu ra là gì?
- Những trường hợp ngoại lệ hay gặp? Khi sai thì phát hiện bằng cách nào?

4. DỮ LIỆU VÀ HỆ THỐNG
- Dữ liệu đang nằm ở đâu (Excel, phần mềm nào, giấy)?
- Phần mềm đang dùng có xuất file hoặc có API không? Ai giữ tài khoản quản trị?
- Dữ liệu nào nhạy cảm (khách hàng, tài chính)?

5. RÀNG BUỘC
- Thời hạn? Ngân sách? Thiết bị dùng (máy tính, điện thoại)?
- Quy định nào bắt buộc phải tuân theo (hóa đơn, thuế, bảo mật)?
- Điều gì không được thay đổi?

6. THÀNH CÔNG
- Làm xong rồi, nhìn vào đâu để biết là thành công? Con số nào?
- Điều gì xảy ra thì coi là thất bại?

7. KẾT THÚC BUỔI
- Tôi tóm tắt lại: vấn đề là..., người dùng là..., thành công là... Đúng chưa?
- Tôi có thể ngồi xem người dùng làm việc thật một buổi không?` },
        { title: "Tóm tắt discovery 1 trang", text:
`TÓM TẮT DISCOVERY — [Tên dự án] — [Ngày]

Vấn đề (1–2 câu):
Ai bị ảnh hưởng:
Hiện trạng đo được (số TRƯỚC):
Quy trình hiện tại (các bước chính):
Ràng buộc cứng:
Ràng buộc mềm:
Phương án đã xét (kể cả không cần xây):
Phương án đề xuất và lý do:
Cách đo thành công:
Rủi ro, điều chưa rõ:
Bước tiếp theo:
Khách xác nhận: [tên, ngày]` }
      ],
      mistakes: [
        "Hỏi \"anh muốn có những tính năng gì?\". Câu này mời khách thiết kế giải pháp thay vì kể vấn đề.",
        "Chỉ nói chuyện với chủ doanh nghiệp, không gặp người dùng hằng ngày.",
        "Không đo hiện trạng, nên sau này không chứng minh được hiệu quả.",
        "Bắt đầu code trong lúc discovery \"cho nhanh\". Code viết lúc chưa hiểu vấn đề thường phải bỏ đi."
      ],
      quiz: [
        { q: "Trong ví dụ Shape Up, yêu cầu phân quyền 6 tuần được giải bằng gì?", options: ["Một hệ thống phân quyền đơn giản hơn", "Một cảnh báo ở nút archive, làm trong 1 ngày", "Thuê thêm người", "Bỏ tính năng archive"], answer: 1, explain: "Vấn đề thật là file archive biến mất với mọi người. Một cảnh báo giải thích hậu quả là đủ, mất 1 ngày." },
        { q: "Theo GOV.UK, phần \"đo thành công\" trong discovery nên gồm gì?", options: ["Chỉ số lượng người dùng", "Dữ liệu sẽ thu, chỉ số sẽ dùng, và vấn đề hiện đang tốn bao nhiêu", "Số dòng code", "Đánh giá cảm tính của khách"], answer: 1, explain: "GOV.UK yêu cầu xác định dữ liệu, chỉ số và lượng hóa chi phí hiện tại của vấn đề." },
        { q: "Ràng buộc nào là ràng buộc mềm?", options: ["Quy định của luật thuế về hóa đơn", "Điều khoản trong hợp đồng đã ký", "Hiện chỉ một nhân viên được giao nhập liệu", "Giới hạn của API bên thứ ba"], answer: 2, explain: "Việc phân công nhân viên đổi được nếu đổi quy trình. Luật, hợp đồng, giới hạn API của bên khác là ràng buộc cứng với bạn." }
      ]
    },

    /* ---------------------------------------------------------------- A1.3 */
    {
      id: "a1-3",
      keypoints: ["User story: Là [ai], tôi muốn [mục tiêu], để [lợi ích]. Phần \"muốn\" không mô tả giao diện.", "INVEST để kiểm tra story: Independent, Negotiable, Valuable, Estimable, Small, Testable.", "Acceptance criteria dạng Given (bối cảnh) / When (hành động) / Then (kết quả quan sát được).", "Acceptance criteria riêng cho từng story; Definition of Done là chuẩn chung cho mọi story.", "MoSCoW: Must / Should / Could / Won't have this time. Luôn ghi nhóm Won't để chốt những gì không có trong giá."],
      title: "Requirement 1 trang: user story, acceptance criteria, phạm vi",
      minutes: 30,
      level: "Essential",
      prereq: ["a1-2"],
      sources: ["atl-stories", "atl-ac", "invest", "gherkin", "moscow", "scrum"],
      problem: "Discovery xong, bạn và khách đã hiểu vấn đề. Giờ cần viết ra giấy: làm gì, không làm gì, và thế nào là xong. Không có tờ này thì mỗi lần khách nói \"tưởng có cái này\" là một lần tranh cãi.",
      concepts: [
        { term: "User story", vi: "Câu chuyện người dùng", def: "Mô tả ngắn một kết quả người dùng muốn đạt, viết từ góc nhìn của họ." },
        { term: "Epic", vi: "Nhóm story lớn", def: "Một hạng mục lớn, chia nhỏ thành nhiều story." },
        { term: "Acceptance criteria (AC)", vi: "Tiêu chí nghiệm thu", def: "Điều kiện cụ thể để một story được coi là xong, kiểm tra được." },
        { term: "Definition of Done (DoD)", vi: "Định nghĩa hoàn thành", def: "Chuẩn chất lượng chung áp dụng cho mọi hạng mục, ví dụ đã test, đã có hướng dẫn." },
        { term: "MoSCoW", vi: "Phân loại ưu tiên", def: "Must have, Should have, Could have, Won't have this time." },
        { term: "Scope", vi: "Phạm vi", def: "Những gì dự án sẽ làm ra và phần việc cần để làm ra chúng." }
      ],
      body: `
<p>Giống như <strong>đặt bánh sinh nhật</strong>: \"bánh ngon\" thì không ai kiểm tra được. \"Bánh 20cm, cốt vani, chữ 'Chúc mừng 30 tuổi', giao trước 17h thứ Bảy\" thì ai nhìn cũng biết đạt hay không. Requirement là tờ phiếu đặt bánh của dự án.</p>

<h3>User story</h3>
<p>Atlassian đưa ra cấu trúc: <em>As a [persona], I [want to], [so that]</em>, tức \"Là [ai], tôi muốn [mục tiêu], để [lợi ích]\" [[atl-stories]]. Ba lưu ý từ cùng nguồn:</p>
<ul>
  <li>Persona là một người cụ thể mà nhóm hiểu rõ.</li>
  <li>Phần \"muốn\" nêu mục tiêu của người dùng, <strong>không mô tả giao diện</strong>.</li>
  <li>Story là đơn vị việc nhỏ nhất, làm xong được trong một sprint. Story quá lớn thì chia nhỏ hoặc gom thành epic [[atl-stories]].</li>
</ul>
<p>Để kiểm tra story có tốt không, dùng checklist <strong>INVEST</strong>: Independent (độc lập), Negotiable (thương lượng được), Valuable (có giá trị), Estimable (ước lượng được), Small (nhỏ), Testable (kiểm tra được). Bill Wake đề xuất INVEST năm 2003 [[invest]].</p>

<h3>Acceptance criteria</h3>
<p>Acceptance criteria mô tả <strong>kết quả cuối cần đạt</strong>, không mô tả cách làm. Một story phải thỏa các tiêu chí này mới được coi là hoàn thành [[atl-ac]]. Atlassian coi đây là chữ \"Confirmation\" trong 3C (Card, Conversation, Confirmation): nhờ nó mà story kiểm tra được [[atl-stories]].</p>
<p>Cách viết dễ kiểm tra nhất là dạng <strong>Given / When / Then</strong> của Gherkin [[gherkin]]:</p>
<ul>
  <li><strong>Given</strong> (Cho trước): bối cảnh ban đầu, đưa hệ thống về một trạng thái đã biết.</li>
  <li><strong>When</strong> (Khi): hành động hoặc sự kiện xảy ra.</li>
  <li><strong>Then</strong> (Thì): kết quả mong đợi, nên là thứ quan sát được từ bên ngoài như màn hình, báo cáo, tin nhắn.</li>
</ul>

<h3>Acceptance criteria khác Definition of Done</h3>
<p>Scrum Guide định nghĩa Definition of Done là mô tả chính thức trạng thái của sản phẩm khi đạt chuẩn chất lượng yêu cầu [[scrum]]. Nói đơn giản: <strong>AC riêng cho từng story</strong>, còn <strong>DoD áp dụng chung</strong> cho mọi story.</p>
<div class="practice"><p>Ví dụ DoD cho dự án freelance: đã chạy thử trên máy của khách, có hướng dẫn sử dụng, không còn lỗi đã biết ở mức nghiêm trọng, mã nguồn đã đẩy lên repo của khách.</p></div>

<h3>Phạm vi với MoSCoW</h3>
<p>MoSCoW của Agile Business Consortium chia yêu cầu thành 4 nhóm [[moscow]]:</p>
<ul>
  <li><strong>Must have:</strong> phần tối thiểu dùng được. Mẹo kiểm tra: nếu thiếu cái này thì có hủy dự án không? Có thì là Must.</li>
  <li><strong>Should have:</strong> quan trọng nhưng không sống còn, thiếu thì đau nhưng vẫn có cách xoay tạm.</li>
  <li><strong>Could have:</strong> muốn có, ít ảnh hưởng. Đây là phần bị cắt đầu tiên khi trễ hạn.</li>
  <li><strong>Won't have this time:</strong> đã thống nhất <em>không làm trong đợt này</em>. Ghi ra để tránh bị đưa lại vào một cách không chính thức.</li>
</ul>
<p>Nhóm Won't là phần quan trọng nhất với freelancer: nó ghi rõ những gì <strong>không có</strong> trong giá.</p>
`,
      example: `
<p><strong>Story:</strong> Là người quản lý fanpage, tôi muốn lên lịch bài đăng trước 7 ngày, để không phải đăng tay mỗi tối.</p>
<p><strong>Acceptance criteria:</strong></p>
<ul>
  <li><strong>Given</strong> tôi đã soạn một bài có ảnh và chọn giờ đăng là 19:00 thứ Sáu, <strong>When</strong> đến 19:00 thứ Sáu, <strong>Then</strong> bài xuất hiện trên fanpage và trạng thái bài đổi thành \"Đã đăng\".</li>
  <li><strong>Given</strong> lần đăng bị lỗi (mất mạng, hết quyền), <strong>When</strong> hệ thống thử đăng, <strong>Then</strong> tôi nhận thông báo lỗi kèm lý do và bài giữ trạng thái \"Chờ đăng lại\".</li>
  <li><strong>Given</strong> tôi chọn giờ đăng ở quá khứ, <strong>When</strong> bấm Lưu, <strong>Then</strong> hệ thống không cho lưu và báo giờ không hợp lệ.</li>
</ul>
<p><strong>MoSCoW:</strong> Must: lên lịch và đăng 1 page. Should: thông báo lỗi. Could: gợi ý giờ đăng tốt. Won't (đợt này): đăng Instagram, TikTok; tự viết nội dung bằng AI.</p>
`,
      templates: [
        { title: "Requirement 1 trang", text:
`REQUIREMENT — [Tên dự án] — Phiên bản [1.0] — [Ngày]

1. BỐI CẢNH VÀ VẤN ĐỀ (lấy từ tóm tắt discovery)

2. MỤC TIÊU ĐO ĐƯỢC
- Hiện trạng: ...    Mục tiêu sau khi làm: ...

3. NGƯỜI DÙNG
- [Vai trò]: dùng để ...

4. PHẠM VI (MoSCoW)
Must have:
Should have:
Could have:
Won't have this time:

5. USER STORIES VÀ ACCEPTANCE CRITERIA
US-01: Là ..., tôi muốn ..., để ...
  - Given ... When ... Then ...
  - Given ... When ... Then ...
US-02: ...

6. DEFINITION OF DONE (áp dụng cho mọi story)
- [ ] Đã chạy thử trên thiết bị thật của khách
- [ ] Có hướng dẫn sử dụng
- [ ] Không còn lỗi nghiêm trọng đã biết
- [ ] Mã nguồn và tài khoản đã chuyển cho khách

7. RÀNG BUỘC VÀ GIẢ ĐỊNH
- Ràng buộc: ...
- Giả định (nếu sai thì phạm vi và giá thay đổi): ...

8. RỦI RO ĐÃ BIẾT

9. CÁCH NGHIỆM THU
- Ai nghiệm thu, nghiệm thu theo AC ở mục 5, trong bao nhiêu ngày.

10. XÁC NHẬN
Khách hàng: [tên, ngày]     Người thực hiện: [tên, ngày]` }
      ],
      mistakes: [
        "AC mơ hồ như \"chạy nhanh\", \"dễ dùng\". Không ai kiểm tra được. Viết thành con số hoặc hành vi quan sát được.",
        "Story mô tả giao diện (\"tôi muốn một nút màu xanh\") thay vì mục tiêu.",
        "Không ghi nhóm Won't have, nên khách nghĩ thứ đó đã nằm trong giá.",
        "Đưa quá nhiều vào Must have. Khi mọi thứ đều là Must thì không còn chỗ để cắt khi trễ."
      ],
      quiz: [
        { q: "Phần \"tôi muốn...\" trong user story nên viết thế nào?", options: ["Mô tả chi tiết giao diện", "Nêu mục tiêu của người dùng, không mô tả giao diện", "Ghi tên công nghệ sẽ dùng", "Ghi thời hạn"], answer: 1, explain: "Atlassian khuyên phần này nêu mục tiêu, không mô tả UI." },
        { q: "Trong Given/When/Then, phần Then nên là gì?", options: ["Cách code bên trong", "Kết quả quan sát được từ bên ngoài hệ thống", "Tên người làm", "Bối cảnh ban đầu"], answer: 1, explain: "Then mô tả kết quả mong đợi, tốt nhất là thứ thấy được như màn hình, báo cáo, tin nhắn." },
        { q: "Vì sao nên ghi rõ nhóm \"Won't have this time\"?", options: ["Cho tài liệu dài hơn", "Để làm rõ phạm vi và tránh bị đưa lại vào một cách không chính thức", "Vì luật yêu cầu", "Để khách trả thêm tiền"], answer: 1, explain: "Agile Business Consortium nói nhóm này giúp làm rõ phạm vi và tránh yêu cầu bị đưa lại không chính thức." },
        { q: "Khác biệt giữa acceptance criteria và Definition of Done?", options: ["Không khác gì nhau", "AC riêng cho từng story, DoD là chuẩn chung cho mọi story", "DoD do khách viết, AC do dev viết", "AC chỉ dùng trong waterfall"], answer: 1, explain: "AC xác định khi nào một story cụ thể xong. DoD là chuẩn chất lượng chung." }
      ]
    },

    /* ---------------------------------------------------------------- A1.4 */
    {
      id: "a1-4",
      keypoints: ["Estimate: từ thiết kế ra con số. Appetite: chốt con số thời gian trước, rồi thiết kế cho vừa.", "Fixed time, variable scope: giữ hạn chót, co giãn phạm vi.", "Fowler: cố định giá và thời gian, để phạm vi mở; khó hơn dự kiến thì nói sớm.", "MoSCoW: Must tối đa khoảng 60% công sức, giữ khoảng 20% Could làm vùng đệm để cắt khi trễ.", "Scope creep là thay đổi KHÔNG được duyệt. Mọi thay đổi đi qua change request: ghi lại → đánh giá tác động → khách chọn (đổi hạng mục / thêm tiền và thời gian / để đợt sau) → duyệt bằng văn bản."],
      title: "Ước lượng, báo giá và change request",
      minutes: 30,
      level: "Practical",
      prereq: ["a1-3"],
      sources: ["shapeup", "fowler", "moscow", "pmi"],
      problem: "Khách hỏi \"bao lâu, bao nhiêu tiền?\". Nói thấp thì làm lỗ, nói cao thì mất khách. Đang làm thì khách thêm \"tiện thì làm luôn cái này nhé\", và dự án cứ phình ra mà giá không đổi.",
      concepts: [
        { term: "Estimate", vi: "Ước lượng", def: "Đi từ một thiết kế cụ thể ra con số thời gian." },
        { term: "Appetite", vi: "Ngân sách thời gian", def: "Quyết định trước sẵn sàng bỏ bao nhiêu thời gian, rồi thiết kế cho vừa." },
        { term: "Fixed time, variable scope", vi: "Cố định thời gian, linh hoạt phạm vi", def: "Hạn chót giữ nguyên, phạm vi co giãn để kịp hạn mà vẫn giữ chất lượng." },
        { term: "Scope creep", vi: "Phình phạm vi", def: "Thêm tính năng, yêu cầu hoặc việc mà không được duyệt, vượt ra ngoài phạm vi đã thống nhất." },
        { term: "Change request", vi: "Yêu cầu thay đổi", def: "Yêu cầu thay đổi phạm vi được ghi lại, đánh giá tác động và duyệt chính thức." },
        { term: "Milestone", vi: "Mốc", def: "Điểm kiểm tra trong dự án, thường gắn với một phần sản phẩm và một đợt thanh toán." }
      ],
      body: `
<p>Đặt tiệc cưới là ví dụ dễ hiểu: <strong>ngày cưới và ngân sách thường cố định</strong>, còn thực đơn thì linh hoạt. Món nào đắt quá thì đổi món khác, chứ không dời ngày cưới. Ước lượng dự án phần mềm nên nghĩ theo cách đó.</p>

<h3>Appetite thay vì ước lượng</h3>
<p>Shape Up phân biệt hai cách nghĩ. <strong>Ước lượng</strong> bắt đầu từ một thiết kế rồi ra con số. <strong>Appetite</strong> bắt đầu từ con số (sẵn sàng bỏ bao nhiêu thời gian) rồi định hình thiết kế cho vừa [[shapeup]]. Basecamp dùng hai cỡ:</p>
<ul>
  <li><strong>Small batch:</strong> một designer và một hai lập trình viên làm trong 1–2 tuần.</li>
  <li><strong>Big batch:</strong> cùng nhóm đó làm trọn 6 tuần.</li>
</ul>
<p>Nếu phạm vi quá lớn kể cả với 6 tuần, hãy thu hẹp vấn đề, hoặc tách ra một phần có ý nghĩa vừa 6 tuần [[shapeup]].</p>
<p>Nguyên tắc <strong>fixed time, variable scope</strong>: hạn chót giữ nguyên, phạm vi co giãn. Hạn chót buộc mình đánh đổi, cắt phần phụ để giữ chất lượng phần chính [[shapeup]].</p>

<h3>Giá cố định nhưng phạm vi mở</h3>
<p>Martin Fowler (2003) chỉ ra rằng kiểu hợp đồng \"giá cố định\" truyền thống thực chất cố định cả giá, thời gian lẫn phạm vi. Muốn vậy thì yêu cầu phải chi tiết, ổn định và chính xác, điều hiếm khi có [[fowler]]. Ông đề xuất: <strong>cố định giá và thời gian, để phạm vi mở</strong>. Khách và người làm cùng chọn tập tính năng tốt nhất cho ngày phát hành. Nếu dự án khó hơn dự kiến thì nói ra sớm và điều chỉnh kế hoạch [[fowler]].</p>
<p>MoSCoW đi cùng cách này rất khớp. Agile Business Consortium khuyên phần Must have <strong>không quá khoảng 60%</strong> công sức, và giữ khoảng <strong>20% là Could have</strong> làm vùng đệm dự phòng [[moscow]]. Khi trễ, cắt Could trước.</p>

<h3>Scope creep và change request</h3>
<p>Bài của PMI (Larson & Larson, 2009) định nghĩa scope creep là việc thêm tính năng, chức năng, yêu cầu hoặc phần việc <strong>mà không được duyệt</strong>, vượt ra ngoài phạm vi đã thống nhất [[pmi]]. Chữ quan trọng là \"không được duyệt\": thay đổi không có lỗi, thay đổi không qua duyệt mới có lỗi.</p>
<p>Cũng bài đó nêu 5 nguyên nhân hay gặp [[pmi]]:</p>
<ol>
  <li>Phạm vi xác định không rõ hoặc thiếu chi tiết.</li>
  <li>Thiếu hoặc yếu khâu quản lý phạm vi và yêu cầu.</li>
  <li>Không có quy trình thu thập yêu cầu nhất quán.</li>
  <li>Người tài trợ ít tham gia, các bên liên quan tham gia hạn chế.</li>
  <li>Dự án kéo dài.</li>
</ol>

<div class="practice">
<h4>Quy trình change request gọn cho freelancer</h4>
<ol>
  <li>Khách đề xuất thay đổi. Bạn ghi lại bằng văn bản, kể cả khi khách nói miệng.</li>
  <li>Bạn đánh giá tác động: thêm bao nhiêu thời gian, chi phí, rủi ro; có phải bỏ bớt gì không.</li>
  <li>Đưa khách 2 lựa chọn: (a) đổi lấy một hạng mục Could/Should có công tương đương, hoặc (b) thêm thời gian và chi phí.</li>
  <li>Khách duyệt bằng văn bản rồi mới làm. Cập nhật requirement lên phiên bản mới.</li>
</ol>
<h4>Các cách tính giá thường gặp</h4>
<ul>
  <li><strong>Theo giờ hoặc ngày:</strong> hợp với việc chưa rõ phạm vi, bảo trì, tư vấn.</li>
  <li><strong>Trọn gói theo phạm vi:</strong> hợp khi requirement đã rõ. Phải có mục Won't have và quy trình change request.</li>
  <li><strong>Tách giai đoạn:</strong> discovery tính giá riêng; sau discovery mới báo giá phần xây.</li>
  <li><strong>Thanh toán theo mốc:</strong> mỗi mốc gắn với một phần sản phẩm nghiệm thu được.</li>
  <li><strong>Phí bảo trì định kỳ</strong> sau thời gian bảo hành.</li>
</ul>
<p>Đây là thông lệ nghề, không phải tư vấn pháp lý. Hợp đồng thật nên được người có chuyên môn xem.</p>
</div>
`,
      example: `
<p><strong>Tool lên lịch bài Facebook.</strong> Appetite: 2 tuần (small batch).</p>
<ul>
  <li>Must (khoảng 60% công): lên lịch, đăng 1 page, xem trạng thái bài.</li>
  <li>Should: thông báo khi đăng lỗi.</li>
  <li>Could (khoảng 20%, vùng đệm): gợi ý giờ đăng, sao chép bài cũ.</li>
  <li>Won't: Instagram, TikTok, AI viết nội dung.</li>
</ul>
<p>Tuần 2, khách muốn thêm đăng sang page thứ hai. Bạn ghi change request, ước tính thêm 2 ngày, đưa 2 lựa chọn: bỏ phần \"gợi ý giờ đăng\" (Could) để đổi, hoặc lùi hạn 2 ngày kèm chi phí. Khách chọn đổi. Cập nhật requirement lên v1.1.</p>
`,
      templates: [
        { title: "Phiếu change request", text:
`CHANGE REQUEST — CR-[số] — [Ngày]
Dự án: [tên]     Requirement đang áp dụng: v[...]

Người đề xuất:
Nội dung thay đổi:
Lý do:

ĐÁNH GIÁ TÁC ĐỘNG (người thực hiện điền)
- Thời gian thêm:
- Chi phí thêm:
- Rủi ro mới:
- Ảnh hưởng tới phần đã làm:

LỰA CHỌN
[ ] A. Đổi lấy hạng mục: ............ (bỏ khỏi phạm vi, không đổi giá và hạn)
[ ] B. Thêm thời gian ...... và chi phí ......
[ ] C. Để sang đợt sau (đưa vào Won't have this time)

QUYẾT ĐỊNH
Khách duyệt: [tên, ngày]
Requirement cập nhật lên: v[...]` }
      ],
      mistakes: [
        "Đồng ý thay đổi bằng lời trong lúc nói chuyện mà không ghi lại.",
        "Báo giá trọn gói khi requirement còn mơ hồ, không có mục Won't have.",
        "Đưa toàn bộ phạm vi vào Must have, không còn vùng đệm để cắt khi gặp khó.",
        "Giấu chuyện trễ đến phút cuối. Fowler khuyên nói sớm khi dự án khó hơn dự kiến."
      ],
      quiz: [
        { q: "Appetite khác estimate ở điểm nào?", options: ["Appetite chính xác hơn", "Appetite bắt đầu từ con số thời gian rồi thiết kế cho vừa; estimate bắt đầu từ thiết kế rồi ra con số", "Appetite chỉ dùng cho dự án lớn", "Không khác"], answer: 1, explain: "Đây là định nghĩa trong Shape Up." },
        { q: "Theo PMI, điều gì làm một thay đổi trở thành scope creep?", options: ["Thay đổi lớn", "Thay đổi không được duyệt", "Thay đổi do khách đề xuất", "Thay đổi sau khi bàn giao"], answer: 1, explain: "Scope creep là phần thêm vào mà không được duyệt, vượt phạm vi đã thống nhất." },
        { q: "Agile Business Consortium khuyên phần Must have chiếm tối đa khoảng bao nhiêu công sức?", options: ["100%", "80%", "60%", "20%"], answer: 2, explain: "Khoảng 60%, kèm khoảng 20% Could have làm vùng đệm." },
        { q: "Fowler đề xuất cố định những gì?", options: ["Giá, thời gian và phạm vi", "Giá và thời gian, để phạm vi mở", "Chỉ phạm vi", "Không cố định gì"], answer: 1, explain: "Cố định giá và thời gian, khách và người làm cùng chọn tập tính năng tốt nhất." }
      ]
    },

    /* ---------------------------------------------------------------- A1.5 */
    {
      id: "a1-5",
      keypoints: ["Prototype để học nhanh, không phải để giữ lại.", "Làm theo vòng ngắn và demo đều; sprint trong Scrum dài tối đa 1 tháng.", "Nghiệm thu đi lần lượt từng acceptance criteria; lỗi ngoài AC đưa về change request.", "Tài liệu theo Diátaxis: Tutorial (học), How-to (làm một việc cụ thể), Reference (tra cứu), Explanation (hiểu vì sao).", "Bàn giao: repo và tài khoản đứng tên khách, không gửi secret qua chat, đã thử khôi phục backup ít nhất một lần."],
      title: "Từ thiết kế đến bàn giao: mỗi bước cần tài liệu gì",
      minutes: 25,
      level: "Practical",
      prereq: ["a1-3"],
      sources: ["gov-alpha", "scrum", "diataxis"],
      problem: "Code chạy rồi nhưng khách không biết dùng, không có mật khẩu quản trị, không ai biết sửa khi lỗi. Dự án coi như chưa xong. Nhiều freelancer mất khách ở đúng bước cuối này.",
      concepts: [
        { term: "Wireframe", vi: "Khung giao diện", def: "Bản vẽ thô bố cục màn hình, chưa có màu sắc." },
        { term: "Iteration / Sprint", vi: "Vòng lặp", def: "Một khoảng thời gian ngắn làm xong một phần chạy được rồi xem lại." },
        { term: "Demo", vi: "Trình diễn", def: "Cho khách xem phần đã chạy được sau mỗi vòng lặp." },
        { term: "Handover", vi: "Bàn giao", def: "Chuyển sản phẩm, tài khoản, mã nguồn, tài liệu và kiến thức cho khách." },
        { term: "Warranty", vi: "Bảo hành", def: "Khoảng thời gian người làm sửa miễn phí các lỗi thuộc phạm vi đã nghiệm thu." }
      ],
      body: `
<p>Mua một chiếc xe máy, bạn nhận xe kèm sổ hướng dẫn, chìa khóa dự phòng, giấy tờ đứng tên mình, và lịch bảo dưỡng. Bàn giao phần mềm cũng phải đủ như thế.</p>

<h3>Thiết kế và prototype</h3>
<p>Ở giai đoạn alpha, GOV.UK nói đây là nơi thử các cách giải khác nhau cho vấn đề tìm thấy ở discovery [[gov-alpha]]. Mục đích của prototype là học nhanh, không phải để giữ lại.</p>
<div class="practice"><p>Với dự án nhỏ, đầu ra của bước này thường gồm: sơ đồ luồng công việc (ai làm gì, theo thứ tự nào), wireframe các màn hình chính, mô hình dữ liệu sơ bộ (bảng nào, cột nào), và danh sách rủi ro kỹ thuật cần thử trước, ví dụ \"API bên kia có cho làm việc này không\".</p></div>

<h3>Xây theo vòng lặp</h3>
<p>Scrum chia việc thành các sprint có độ dài cố định, tối đa một tháng [[scrum]]. Freelancer không nhất thiết theo Scrum, nhưng nên giữ ý chính: làm thành từng đợt ngắn, mỗi đợt có một phần chạy được để khách xem.</p>
<div class="practice"><p>Nhịp hay dùng: mỗi tuần một lần demo 15–30 phút. Khách thấy tiến độ thật, góp ý sớm, và bạn phát hiện hiểu sai trước khi đi quá xa.</p></div>

<h3>Kiểm thử và nghiệm thu</h3>
<p>Nghiệm thu dựa trên acceptance criteria đã viết ở requirement (bài A1.3). Đi lần lượt từng AC cùng khách, ghi đạt hay không đạt. Lỗi ngoài AC thì đưa về quy trình change request (bài A1.4).</p>

<h3>Tài liệu bàn giao theo Diátaxis</h3>
<p>Diátaxis chia tài liệu thành 4 loại, mỗi loại phục vụ một nhu cầu [[diataxis]]:</p>
<div class="table-wrap"><table>
<thead><tr><th>Loại</th><th>Nhu cầu</th><th>Trong dự án freelance</th></tr></thead>
<tbody>
<tr><td>Tutorial</td><td>Học, có người dẫn dắt</td><td>Buổi đào tạo hoặc video \"lần đầu sử dụng\"</td></tr>
<tr><td>How-to guide</td><td>Làm xong một việc cụ thể</td><td>\"Cách thêm sản phẩm mới\", \"Cách xuất báo cáo tháng\"</td></tr>
<tr><td>Reference</td><td>Tra cứu thông tin kỹ thuật chính xác</td><td>Danh sách cấu hình, biến môi trường, cấu trúc dữ liệu</td></tr>
<tr><td>Explanation</td><td>Hiểu bức tranh lớn và lý do</td><td>\"Vì sao thiết kế như vậy\", sơ đồ kiến trúc</td></tr>
</tbody></table></div>
<p>Cột thứ ba là cách áp dụng cho freelance, không phải nội dung của Diátaxis.</p>
`,
      example: `
<p><strong>Bàn giao tool lên lịch bài Facebook:</strong></p>
<ul>
  <li><strong>Tutorial:</strong> buổi hướng dẫn 30 phút có ghi màn hình cho nhân viên quản lý page.</li>
  <li><strong>How-to:</strong> 3 trang ngắn: lên lịch bài, sửa bài đã lên lịch, xử lý khi bài báo lỗi.</li>
  <li><strong>Reference:</strong> danh sách tài khoản, quyền cần có trên page, nơi lưu cấu hình.</li>
  <li><strong>Explanation:</strong> sơ đồ: tool lấy bài từ đâu, gọi API nào, lưu trạng thái ở đâu.</li>
  <li><strong>Tài sản:</strong> repo chuyển sang tài khoản GitHub của khách; khách tự đổi mật khẩu các tài khoản; đã thử khôi phục từ bản backup một lần.</li>
</ul>
`,
      templates: [
        { title: "Checklist bàn giao", text:
`CHECKLIST BÀN GIAO — [Dự án] — [Ngày]

SẢN PHẨM
[ ] Đã nghiệm thu đủ acceptance criteria (đính kèm biên bản)
[ ] Danh sách lỗi đã biết và cách xử lý tạm (nếu có)

TÀI SẢN VÀ QUYỀN
[ ] Mã nguồn nằm trên repo do khách sở hữu
[ ] Mọi tài khoản dịch vụ (hosting, database, API) đứng tên khách
[ ] Khách đã tự đổi mật khẩu; người làm không còn giữ quyền không cần thiết
[ ] Khóa API, mật khẩu KHÔNG gửi qua chat hay email thường

DỮ LIỆU
[ ] Có backup và đã thử khôi phục ít nhất một lần
[ ] Ghi rõ dữ liệu lưu ở đâu, ai có quyền truy cập

TÀI LIỆU (Diátaxis)
[ ] Tutorial / buổi đào tạo cho người dùng
[ ] How-to cho các việc thường làm
[ ] Reference: cấu hình, biến môi trường, cấu trúc dữ liệu
[ ] Explanation: sơ đồ kiến trúc, lý do thiết kế

SAU BÀN GIAO
[ ] Thời gian bảo hành: ......  Phạm vi bảo hành: ......
[ ] Kênh báo lỗi và thời gian phản hồi
[ ] Phí bảo trì sau bảo hành (nếu có)

Khách xác nhận: [tên, ngày]` }
      ],
      mistakes: [
        "Để tài khoản hosting hoặc API đứng tên người làm. Khi hai bên không còn làm việc, khách bị kẹt.",
        "Gửi mật khẩu, khóa API qua tin nhắn thường.",
        "Chỉ viết tài liệu kỹ thuật cho dev, không có hướng dẫn cho người dùng.",
        "Có backup nhưng chưa bao giờ thử khôi phục, nên không biết backup có dùng được không."
      ],
      quiz: [
        { q: "Theo Scrum Guide, một sprint dài tối đa bao lâu?", options: ["1 tuần", "2 tuần", "1 tháng", "3 tháng"], answer: 2, explain: "Sprint là sự kiện có độ dài cố định, từ một tháng trở xuống." },
        { q: "Tài liệu \"Cách xuất báo cáo tháng\" thuộc loại nào trong Diátaxis?", options: ["Tutorial", "How-to guide", "Reference", "Explanation"], answer: 1, explain: "How-to giúp người đã biết dùng làm xong một việc cụ thể." },
        { q: "Vì sao tài khoản dịch vụ nên đứng tên khách?", options: ["Cho đẹp hồ sơ", "Để khách không bị phụ thuộc vào người làm khi hai bên ngừng hợp tác", "Vì rẻ hơn", "Vì bắt buộc theo Scrum"], answer: 1, explain: "Đây là thông lệ bàn giao an toàn: khách sở hữu tài sản của mình." }
      ]
    },

    /* ---------------------------------------------------------------- A1.6 */
    {
      id: "a1-6",
      keypoints: ["Toil (Google SRE): thủ công, lặp lại, tự động hóa được, bị động, không giá trị lâu dài, tăng theo quy mô. Dùng làm checklist chọn việc để tự động hóa.", "Automation phải có log, cảnh báo lỗi và chạy lại an toàn; rủi ro lớn nhất là lỗi im lặng.", "Google Rules of ML: #1 đừng ngại ra mắt mà không dùng ML; #2 làm cách đo trước.", "Workflow = đường code định sẵn, ổn định. Agent = mô hình tự quyết bước tiếp, linh hoạt nhưng tốn và khó kiểm soát hơn. Luôn bắt đầu từ giải pháp đơn giản nhất.", "Dự án AI: tiêu chí thành công cụ thể, đo được, khả thi, liên quan; bộ đánh giá có ca biên; chấm bằng code trước, rồi AI theo rubric, cuối cùng mới đến người.", "Không tự động hóa một quy trình đang sai: nó chỉ làm việc sai chạy nhanh hơn."],
      title: "Dự án dev, automation và AI khác nhau thế nào",
      minutes: 30,
      level: "Essential",
      prereq: ["a1-1"],
      sources: ["sre", "google-ml", "ant-agents", "ant-evals"],
      problem: "Ba dự án nghe giống nhau (\"làm tool\") nhưng rủi ro khác nhau. Áp cách làm của dự án dev cho dự án AI dễ dẫn tới tool \"chạy được lúc demo\" nhưng sai lặt vặt khi dùng thật, mà không ai đo được sai bao nhiêu.",
      concepts: [
        { term: "Toil", vi: "Việc vặt vận hành", def: "Việc làm tay, lặp lại, tự động hóa được, không tạo giá trị lâu dài và tăng theo quy mô." },
        { term: "Deterministic", vi: "Tất định", def: "Cùng đầu vào luôn ra cùng đầu ra. Code thông thường là tất định." },
        { term: "Probabilistic", vi: "Xác suất", def: "Cùng đầu vào có thể ra kết quả khác nhau. Mô hình AI thuộc loại này." },
        { term: "Eval (evaluation)", vi: "Bộ đánh giá", def: "Tập ca kiểm thử và cách chấm để đo AI làm đúng bao nhiêu phần trăm." },
        { term: "Workflow vs Agent", vi: "Luồng cố định và tác tử", def: "Workflow đi theo đường code định sẵn. Agent để mô hình AI tự quyết bước tiếp theo." },
        { term: "Human-in-the-loop", vi: "Có người duyệt", def: "Một bước trong luồng nơi con người kiểm tra trước khi hành động được thực hiện." }
      ],
      body: `
<p>Ba kiểu thợ: <strong>thợ xây</strong> làm ngôi nhà mới (dự án dev), <strong>thợ lắp băng chuyền</strong> thay việc khuân vác bằng tay (automation), và <strong>tuyển một nhân viên mới</strong> thông minh nhưng đôi khi nhầm (AI). Với nhân viên mới, bạn phải thử việc, kiểm tra và giao quyền dần. Dự án AI cũng vậy.</p>

<h3>Dự án automation: việc nào đáng tự động hóa?</h3>
<p>Sách SRE của Google định nghĩa <strong>toil</strong> là việc vận hành có các đặc điểm [[sre]]:</p>
<ul>
  <li><strong>Thủ công:</strong> phải có người làm tay.</li>
  <li><strong>Lặp lại:</strong> làm đi làm lại, không phải vấn đề mới.</li>
  <li><strong>Tự động hóa được:</strong> máy làm được, hoặc thiết kế lại để không cần làm.</li>
  <li><strong>Bị động:</strong> phản ứng theo tình huống, không mang tính chiến lược.</li>
  <li><strong>Không có giá trị lâu dài:</strong> làm xong mọi thứ vẫn y như cũ.</li>
  <li><strong>Tăng tuyến tính:</strong> quy mô càng lớn càng phải làm nhiều.</li>
</ul>
<p>Danh sách này dùng tốt làm <strong>checklist chọn việc để tự động hóa</strong>: việc càng có nhiều đặc điểm trên càng đáng làm.</p>
<div class="practice"><p>Trước khi nhận, tính nhanh: thời gian mỗi lần × số lần mỗi tháng = thời gian tiết kiệm mỗi tháng. So với chi phí làm và bảo trì. Rủi ro riêng của automation: các trường hợp ngoại lệ, phụ thuộc hệ thống bên thứ ba (API đổi là gãy), và <strong>lỗi im lặng</strong> (chạy sai mà không ai biết). Vì vậy luôn cần ghi log, cảnh báo khi lỗi, và cơ chế chạy lại an toàn. Các kỹ thuật này học ở A3 và B7.</p></div>

<h3>Dự án AI: bắt đầu từ cách đo</h3>
<p>Quy tắc số 1 trong \"Rules of Machine Learning\" của Google: <em>đừng ngại ra mắt sản phẩm mà không dùng machine learning</em>, vì machine learning cần dữ liệu. Quy tắc số 2: thiết kế và cài đặt cách đo trước [[google-ml]].</p>
<p>Anthropic khuyên tìm <strong>giải pháp đơn giản nhất có thể</strong> và chỉ thêm phức tạp khi thật cần. Với nhiều ứng dụng, một lần gọi mô hình có thêm truy xuất dữ liệu và ví dụ mẫu là đủ [[ant-agents]]. Anthropic phân biệt [[ant-agents]]:</p>
<ul>
  <li><strong>Workflow:</strong> mô hình và công cụ được điều phối theo đường code định sẵn. Hợp với việc đã xác định rõ, cần kết quả ổn định.</li>
  <li><strong>Agent:</strong> mô hình tự điều hướng quy trình và cách dùng công cụ. Hợp với việc mở, không đoán trước được số bước, nhưng tốn hơn và dễ cộng dồn lỗi, nên cần thử kỹ trong môi trường cách ly.</li>
</ul>
<p>Tài liệu Claude Docs về đánh giá nói tiêu chí thành công tốt phải <strong>cụ thể, đo được, khả thi và liên quan</strong> tới mục đích [[ant-evals]]. Bộ đánh giá nên sát với việc thật và có các ca biên khó. Cách chấm ưu tiên theo thứ tự: chấm bằng code (nhanh, tin cậy nhất), chấm bằng mô hình AI theo rubric rõ ràng, và chấm bằng người (chất lượng cao nhưng chậm, tốn) [[ant-evals]].</p>

<h3>So sánh nhanh</h3>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Dev</th><th>Automation</th><th>AI</th></tr></thead>
<tbody>
<tr><td>Mục tiêu</td><td>Một phần mềm mới</td><td>Thay việc thủ công lặp lại</td><td>Xử lý việc cần \"hiểu\" (đọc, phân loại, tóm tắt)</td></tr>
<tr><td>Discovery hỏi thêm</td><td>Người dùng, luồng màn hình</td><td>Tần suất, thời gian/lần, ngoại lệ, hệ thống liên quan</td><td>Dữ liệu mẫu thật, mức sai chấp nhận được, ai duyệt kết quả</td></tr>
<tr><td>Thành công đo bằng</td><td>Đạt acceptance criteria</td><td>Thời gian tiết kiệm, số lỗi giảm</td><td>Tỷ lệ đúng trên bộ đánh giá</td></tr>
<tr><td>Rủi ro chính</td><td>Phạm vi phình, UX kém</td><td>Lỗi im lặng, hệ thống bên ngoài thay đổi</td><td>Sai không đều, chi phí theo lượt dùng, dữ liệu nhạy cảm</td></tr>
<tr><td>Nghiệm thu</td><td>Theo từng AC</td><td>Chạy song song với cách cũ, đối chiếu kết quả</td><td>Chạy bộ đánh giá, đạt ngưỡng đã thống nhất</td></tr>
<tr><td>Bảo trì</td><td>Sửa lỗi, thêm tính năng</td><td>Theo dõi log, sửa khi bên ngoài đổi</td><td>Theo dõi chất lượng, chạy lại đánh giá khi đổi mô hình hoặc prompt</td></tr>
</tbody></table></div>
<div class="practice"><p>Bảng này là tổng hợp từ thực hành, dựa trên các nguyên tắc trích ở trên. Thực tế nhiều dự án là hỗn hợp: một tool có phần dev (giao diện), phần automation (chạy theo lịch) và phần AI (đọc ảnh). Hãy áp đúng cách làm cho từng phần.</p></div>
`,
      example: `
<p><strong>Tool nhập sổ bán hàng bằng ảnh chụp</strong> là dự án hỗn hợp:</p>
<ul>
  <li><strong>Phần AI (đọc chữ viết tay):</strong> cần bộ đánh giá gồm khoảng vài chục ảnh sổ thật đã ẩn danh, có đáp án đúng. Đo tỷ lệ đúng theo từng ô (tên hàng, số lượng, đơn giá). Ca biên: chữ gạch xóa, ảnh nghiêng, số 1 và 7 dễ nhầm.</li>
  <li><strong>Phần automation (đẩy dữ liệu vào bảng):</strong> chạy song song với cách nhập tay một thời gian, đối chiếu tổng tiền từng ngày.</li>
  <li><strong>Human-in-the-loop:</strong> người kiểm tra các dòng AI không chắc chắn trước khi ghi vào sổ chính.</li>
</ul>
`,
      mistakes: [
        "Làm dự án AI mà không có bộ đánh giá, chỉ thử vài ví dụ đẹp lúc demo.",
        "Chọn agent khi một workflow cố định là đủ, nên tốn chi phí và khó kiểm soát.",
        "Tự động hóa một quy trình đang sai. Tự động hóa chỉ làm việc sai chạy nhanh hơn.",
        "Không có cảnh báo khi automation lỗi, nên dữ liệu sai tích lũy nhiều ngày mới phát hiện."
      ],
      quiz: [
        { q: "Đặc điểm nào KHÔNG thuộc định nghĩa toil của Google SRE?", options: ["Lặp lại", "Tự động hóa được", "Tạo giá trị lâu dài", "Tăng tuyến tính theo quy mô"], answer: 2, explain: "Toil là việc không tạo giá trị lâu dài: làm xong mọi thứ vẫn như cũ." },
        { q: "Rule #1 trong Rules of Machine Learning của Google là gì?", options: ["Luôn dùng mô hình lớn nhất", "Đừng ngại ra mắt sản phẩm mà không dùng machine learning", "Thu thập càng nhiều dữ liệu càng tốt", "Dùng deep learning trước"], answer: 1, explain: "Machine learning cần dữ liệu; chưa có thì cứ ra mắt bằng cách đơn giản trước." },
        { q: "Theo Anthropic, khi nào nên chọn workflow thay vì agent?", options: ["Khi việc mở, không đoán được số bước", "Khi việc đã xác định rõ và cần kết quả ổn định", "Khi muốn tốn ít công nhất", "Không bao giờ"], answer: 1, explain: "Workflow cho tính dự đoán được và ổn định với việc xác định rõ." },
        { q: "Cách chấm nào Claude Docs ưu tiên khi làm được?", options: ["Chấm bằng người", "Chấm bằng code", "Không cần chấm", "Hỏi khách"], answer: 1, explain: "Chấm bằng code nhanh, tin cậy và mở rộng tốt nhất; dùng AI hoặc người khi cần đánh giá tinh tế hơn." }
      ]
    }
  ]
});
