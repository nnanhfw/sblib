/* Module D1 — Build case và portfolio
   Nguồn kiểm tra ngày 13/12/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn. */
LMS.addModule({
  id: "d1",
  code: "D1",
  title: "Build case và portfolio từng bước",
  intro: "Tám bước biến việc thật bạn đang làm (tool hóa đơn, đối soát bán hàng, app đơn hàng, báo cáo trang trại, workflow marketing) thành 3–5 case study có bằng chứng, rồi lắp thành portfolio để ứng tuyển việc AI automation remote và nhận freelance. Không mở dự án mới: case được \"thu hoạch\" từ dự án đang chạy. Làm lần lượt D1.1 → D1.8; mỗi bài có template dùng ngay.",
  checked: "13/12/2026",

  sources: {
    "nng-portfolio": { title: "UX Design Portfolios: Tips for Creating a Great Portfolio", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/ux-design-portfolios/" },
    "nng-case": { title: "Creating a UX Design Portfolio Case Study (video)", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/videos/ux-design-portfolio-case-study/" },
    "upwork-guide": { title: "Upwork Portfolio Guide: Tips, Tricks, and Best Practices", publisher: "Upwork", url: "https://www.upwork.com/resources/portfolio-guide" },
    "upwork-profile": { title: "Tips To Make Your Freelancer Profile Stand Out", publisher: "Upwork", url: "https://www.upwork.com/en-gb/resources/freelancer-profile-tips" },
    "gh-readme": { title: "About the repository README file", publisher: "GitHub Docs", url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes" },
    "gh-profile": { title: "Managing your profile README", publisher: "GitHub Docs", url: "https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme" },
    "gh-pages": { title: "What is GitHub Pages?", publisher: "GitHub Docs", url: "https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages" },
    "vn-pdpl": { title: "Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15", publisher: "Thư viện Pháp luật (toàn văn)", url: "https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Luat-Bao-ve-du-lieu-ca-nhan-2025-so-91-2025-QH15-625628.aspx" },
    "sbv-pdpl": { title: "Tài liệu giới thiệu nội dung cơ bản của Luật Bảo vệ dữ liệu cá nhân", publisher: "Ngân hàng Nhà nước & Bộ Tư pháp", url: "https://sbv.gov.vn/documents/20117/1445080/T%C3%A0i%20li%E1%BB%87u%20gi%E1%BB%9Bi%20thi%E1%BB%87u%20Lu%E1%BA%ADt%20B%E1%BA%A3o%20v%E1%BB%87%20d%E1%BB%AF%20li%E1%BB%87u%20c%C3%A1%20nh%C3%A2n.docx.docx/1334c638-924f-58e2-f754-998f8ba38e5d" },
    "ey-nd356": { title: "Nghị định 356/2025/NĐ-CP hướng dẫn Luật Bảo vệ dữ liệu cá nhân", publisher: "EY Việt Nam", url: "https://www.ey.com/vi_vn/technical/tax/tax-and-law-updates/nghi-dinh-so-356-2025-nd-cp-quy-dinh-chi-tiet-mot-so-dieu-va-bien-phap-thi-hanh-luat-bao-ve-du-lieu-ca-nhan" },
    "faker": { title: "Faker documentation", publisher: "Faker (Read the Docs)", url: "https://faker.readthedocs.io/en/master/" },
    "star-reading": { title: "STAR technique", publisher: "University of Reading", url: "https://www.reading.ac.uk/essentials/Careers/Applications-and-interviews/STAR-technique" },
    "star-wisc": { title: "The STAR Method", publisher: "University of Wisconsin–Madison, SuccessWorks", url: "https://successworks.wisc.edu/the-basics/preparing-for-your-interview-2/the-star-method/" }
  },

  lessons: [
    /* ---------------------------------------------------------------- D1.1 */
    {
      id: "d1-1",
      title: "Bước 0: Portfolio cho AI automation là gì, người tuyển nhìn gì",
      minutes: 30,
      level: "Essential",
      prereq: [],
      sources: ["nng-portfolio", "nng-case", "upwork-guide"],
      keypoints: [
        "Portfolio = 3–5 case study chọn lọc + vài thứ chạy được (demo, repo) + một trang giới thiệu. Ít mà sâu thắng nhiều mà nông.",
        "Người tuyển muốn thấy quá trình, không chỉ thành phẩm: vấn đề, vai trò của bạn, ràng buộc, phương án đã loại và lý do, kết quả đo được.",
        "Họ đọc lướt: xác định trước 3 ý bạn muốn họ nhớ, đặt ở đầu mỗi case.",
        "Với nghề AI automation, thứ khó giả nhất là: số liệu trước/sau, chỗ người duyệt, cách xử lý lỗi, và việc bạn hiểu code AI viết.",
        "Case thật từ doanh nghiệp gia đình có giá trị hơn demo đồ chơi, miễn là đã ẩn danh và được phép."
      ],
      problem: "Bạn đã làm nhiều việc thật (tool hóa đơn giảm từ 1h10 xuống 20 phút, đối soát bán hàng tự động, app đơn hàng có cổng an toàn), nhưng nhà tuyển dụng nước ngoài không nhìn thấy chúng. CV một dòng \"built automation tools\" không ai tin. Cần biến việc đã làm thành bằng chứng người lạ đọc 2 phút là hiểu và tin.",
      concepts: [
        { term: "Portfolio", vi: "Hồ sơ năng lực", def: "Tập hợp có chọn lọc các sản phẩm và câu chuyện công việc, chứng minh bạn làm được việc người tuyển cần." },
        { term: "Case study", vi: "Nghiên cứu tình huống", def: "Bài kể một dự án: bối cảnh, vấn đề, cách làm, quyết định, kết quả, bài học." },
        { term: "Demo", vi: "Bản chạy thử", def: "Phiên bản chạy được (thường với dữ liệu giả) để người xem tự bấm hoặc xem video." },
        { term: "Impact / Outcome", vi: "Tác động / Kết quả", def: "Thay đổi đo được nhờ giải pháp: thời gian, lỗi, tiền, số bước thủ công." },
        { term: "Scannable", vi: "Đọc lướt được", def: "Trình bày sao cho người đọc 30 giây vẫn nắm ý chính: tiêu đề rõ, số liệu ở đầu, hình sơ đồ." }
      ],
      body: `
<p>Portfolio giống <strong>quầy nếm thử ở chợ</strong>: khách không mua vì bạn nói \"hoa quả nhà tôi ngon\", mà vì được cắn một miếng. Case study là miếng nếm thử: người tuyển \"cắn\" một dự án của bạn và tự kết luận bạn làm được việc.</p>

<h3>Người tuyển nhìn gì</h3>
<p>Nielsen Norman Group (viết cho ngành thiết kế sản phẩm, nhưng nguyên lý dùng chung cho người làm giải pháp) nhấn mạnh: họ muốn thấy <strong>quá trình</strong> chứ không chỉ sản phẩm bóng bẩy — vấn đề, vai trò của bạn, ràng buộc, mốc thời gian, các lần làm lại; cả <strong>phương án đã loại và vì sao</strong>; và giá trị tạo ra cho người dùng và tổ chức [[nng-portfolio]]. Họ hiếm khi đọc hết, nên bạn phải chọn trước ba ý muốn họ mang về [[nng-portfolio]]. Video hướng dẫn case study của NN/g cũng xoay quanh ba thứ: mô tả giải pháp, quá trình dẫn tới nó, và tác động kinh doanh [[nng-case]].</p>

<h3>Bao nhiêu là đủ</h3>
<p>NN/g khuyên 3–5 case chi tiết, chọn sao cho thể hiện các kỹ năng khác nhau; chất lượng hơn số lượng [[nng-portfolio]]. Upwork cũng gợi ý 3–5 mẫu tốt cho mỗi kỹ năng và đưa số liệu kết quả vào khi có thể [[upwork-guide]].</p>

<h3>Ba lớp của một portfolio AI automation</h3>
<div class="table-wrap"><table>
<thead><tr><th>Lớp</th><th>Là gì</th><th>Ví dụ của bạn</th></tr></thead>
<tbody>
<tr><td>Case study (bắt buộc)</td><td>Bài viết 1–2 trang có số liệu, sơ đồ, quyết định</td><td>Tự động xuất hóa đơn: 70 → 20 phút/ngày</td></tr>
<tr><td>Bằng chứng chạy được</td><td>Video 2–3 phút, repo sạch, demo dữ liệu giả</td><td>Video quy trình Sheet → hóa đơn với dữ liệu giả</td></tr>
<tr><td>Trang tổng</td><td>Một trang: bạn là ai, làm được gì, 3 case, liên hệ</td><td>GitHub profile README hoặc trang portfolio</td></tr>
</tbody></table></div>

<div class="practice">
<h4>Riêng với nghề AI automation</h4>
<ul>
  <li>Ai cũng có thể bảo AI dựng một chatbot. Thứ phân biệt bạn: <strong>quy trình thật, dữ liệu bẩn thật, người dùng không rành công nghệ thật</strong> (nhân viên quầy chỉ ghi sổ tay — đó là ràng buộc đáng kể ra).</li>
  <li>Luôn cho thấy <strong>rào chắn</strong>: người duyệt trước khi xuất hóa đơn, không xóa chứng từ, đối soát chênh lệch. Nhà tuyển dụng sợ nhất automation chạy sai mà không ai biết.</li>
  <li>Nói thẳng bạn dùng AI để build (Claude Code), và bạn kiểm soát nó thế nào (đọc diff, test trên dữ liệu thử). Đây là điểm cộng, không phải điểm trừ.</li>
  <li>Một case \"thất bại có bài học\" (OCR sổ tay bị dừng vì kém chính xác) cho thấy bạn biết dừng đúng lúc — nên có, nhưng ngắn.</li>
</ul>
</div>

<h3>Tám bước của module này</h3>
<ol>
  <li>D1.2 Kiểm kê việc đã làm, chấm điểm, chọn 3–4 case.</li>
  <li>D1.3 Đo trước/sau và gom bằng chứng ngay trong lúc làm.</li>
  <li>D1.4 Xin phép, ẩn danh, làm dữ liệu giả.</li>
  <li>D1.5 Viết case study theo khung.</li>
  <li>D1.6 Làm demo, repo và README.</li>
  <li>D1.7 Lắp portfolio: trang tổng, GitHub, Upwork, LinkedIn.</li>
  <li>D1.8 Luyện kể bằng STAR, xin góp ý, cập nhật định kỳ.</li>
</ol>
`,
      example: `
<p><strong>So sánh hai cách viết cùng một việc.</strong></p>
<p><em>Yếu:</em> \"Built an invoice automation tool using Google Apps Script.\"</p>
<p><em>Mạnh:</em> \"Cut daily e-invoice preparation at a 50-person family business from 70 to 20 minutes by turning hand-copied sales data into a Google Sheets + Apps Script pipeline — with a human approval step before anything reaches the tax e-invoice system.\"</p>
<p>Câu thứ hai có: ai dùng, con số trước/sau, công cụ, và rào chắn. Người đọc 10 giây đã biết bạn giải quyết vấn đề kinh doanh, không chỉ biết viết script.</p>
`,
      mistakes: [
        "Liệt kê công cụ (Python, n8n, Firebase) thay vì vấn đề đã giải và kết quả.",
        "Đưa 10 dự án nông thay vì 3–4 case sâu.",
        "Chỉ khoe màn hình đẹp, không có số liệu trước/sau.",
        "Giấu chuyện dùng AI để build, rồi bị hỏi vặn không trả lời được code làm gì.",
        "Chờ \"xong hết\" mới làm portfolio, đến lúc đó đã quên số liệu ban đầu."
      ],
      quiz: [
        { q: "Theo NN/g, nên có khoảng bao nhiêu case study chi tiết?", options: ["1", "3–5", "10–15", "Càng nhiều càng tốt"], answer: 1, explain: "3–5, chọn để thể hiện các kỹ năng khác nhau." },
        { q: "Điều người tuyển muốn thấy ngoài sản phẩm cuối là gì?", options: ["Màu sắc giao diện", "Quá trình: vấn đề, vai trò, ràng buộc, phương án đã loại", "Số dòng code", "Danh sách khóa học"], answer: 1, explain: "Họ đánh giá cách bạn suy nghĩ và ra quyết định." },
        { q: "Vì sao nên chọn trước 3 ý chính cho mỗi case?", options: ["Cho đẹp", "Vì người tuyển hiếm khi đọc hết, cần nắm ý trong thời gian ngắn", "Vì giới hạn ký tự", "Không cần"], answer: 1, explain: "Portfolio phải đọc lướt được." }
      ]
    },

    /* ---------------------------------------------------------------- D1.2 */
    {
      id: "d1-2",
      title: "Bước 1: Kiểm kê việc đã làm và chọn case",
      minutes: 30,
      level: "Practical",
      prereq: ["d1-1"],
      sources: ["nng-portfolio", "upwork-guide"],
      keypoints: [
        "Liệt kê mọi việc đã tự động hóa hoặc cải tiến, kể cả việc dở dang và thất bại.",
        "Chấm 5 tiêu chí (1–3 điểm): khớp việc muốn ứng tuyển, đo được kết quả, chia sẻ được sau ẩn danh, độ sâu kỹ thuật, có rào chắn/quyết định đáng kể.",
        "Chọn 3–4 case phủ các kỹ năng khác nhau: script/data, app có database, AI/agent, workflow có người duyệt.",
        "Mỗi case viết ngay một câu \"headline\": làm gì cho ai, kết quả bao nhiêu.",
        "Case chưa đủ số liệu thì đưa vào danh sách \"đang thu bằng chứng\" (D1.3), không bịa số."
      ],
      problem: "Bạn có quá nhiều mảnh: Apps Script hóa đơn, app đơn hàng (Firestore), skill đối soát Zalo → Sổ ghi chép, báo cáo lãi lỗ trang trại, workflow marketing Facebook, OCR đã dừng. Làm hết thành case thì không bao giờ xong; chọn theo cảm tính thì dễ chọn cái đẹp nhưng không khớp việc muốn xin.",
      concepts: [
        { term: "Project inventory", vi: "Bảng kiểm kê dự án", def: "Danh sách mọi việc đã làm, kèm thông tin để so sánh và chọn." },
        { term: "Selection matrix", vi: "Ma trận chấm điểm", def: "Bảng chấm các lựa chọn theo cùng tiêu chí để chọn khách quan hơn." },
        { term: "Target role", vi: "Vị trí mục tiêu", def: "Loại việc bạn muốn được tuyển, ví dụ AI Automation Engineer, Solutions Builder." },
        { term: "Headline", vi: "Câu tiêu đề", def: "Một câu tóm tắt case: hành động + đối tượng + kết quả đo được." }
      ],
      body: `
<p>Chọn case giống <strong>chọn trái cây bày lên mâm trưng bày</strong>: cả vườn đều là hàng nhà trồng, nhưng mâm chỉ để được vài quả — chọn quả đúng vụ khách đang tìm, đẹp, và cắt ra được cho nếm.</p>

<h3>Quy trình</h3>
<ol>
  <li><strong>Kiểm kê</strong>: liệt kê mọi việc, ưu tiên việc khớp với loại việc bạn muốn làm tiếp — NN/g gọi đây là bước đầu tiên [[nng-portfolio]].</li>
  <li><strong>Chấm điểm</strong> bằng ma trận bên dưới (template).</li>
  <li><strong>Chọn 3–4</strong> sao cho mỗi case cho thấy một kỹ năng khác — NN/g khuyên bộ case nên thể hiện phạm vi kỹ năng [[nng-portfolio]]; Upwork khuyên đặt việc liên quan nhất lên 3–4 ô đầu [[upwork-guide]].</li>
  <li><strong>Viết headline</strong> cho từng case trước khi viết gì khác.</li>
</ol>

<h3>Gợi ý từ việc bạn đang có</h3>
<div class="table-wrap"><table>
<thead><tr><th>Ứng viên</th><th>Kỹ năng thể hiện</th><th>Lưu ý</th></tr></thead>
<tbody>
<tr><td>Tự động xuất hóa đơn (Sheets + Apps Script)</td><td>Automation nghiệp vụ, đo được thời gian</td><td>Đã có số 70 → 20 phút; chạm dữ liệu công ty → bắt buộc ẩn danh, dùng dữ liệu giả</td></tr>
<tr><td>Đối soát bán hàng bằng AI skill (Zalo → Sổ ghi chép)</td><td>AI agent, dữ liệu không cấu trúc, đối chiếu</td><td>Case AI mạnh nhất; cần đo: thời gian, số lệch phát hiện</td></tr>
<tr><td>app đơn hàng (Firestore) + cổng an toàn</td><td>App có database, phân quyền, toàn vẹn dữ liệu</td><td>Kể phần rules, transaction, không xóa chứng từ</td></tr>
<tr><td>Workflow marketing Facebook có người duyệt</td><td>Workflow n8n/Make, human-in-the-loop</td><td>Còn đang khám phá — để sau khi có kết quả</td></tr>
<tr><td>Báo cáo lãi lỗ trang trại theo tháng</td><td>Data pipeline, quy ước tính</td><td>Tốt cho hướng data; tách phiên thu thập/báo cáo là điểm hay</td></tr>
<tr><td>OCR sổ tay (đã dừng)</td><td>Đánh giá, biết dừng</td><td>Viết ngắn dạng \"what I learned\"</td></tr>
</tbody></table></div>

<div class="practice">
<h4>Bộ 3 gợi ý cho việc AI automation remote</h4>
<p>(1) Đối soát bán hàng bằng AI — chứng minh AI + kiểm soát; (2) Tự động hóa đơn — chứng minh tác động đo được; (3) app đơn hàng có cổng an toàn — chứng minh nền hệ thống và dữ liệu. Thứ tư (sau): workflow marketing khi có số liệu. Ba case này đều là việc đang chạy, nên làm portfolio không vi phạm quy tắc tối đa 2 dự án: bạn chỉ <em>ghi chép</em> thêm, không build thêm.</p>
</div>
`,
      example: `
<p><strong>Chấm thử hai ứng viên (1 = yếu, 3 = mạnh).</strong></p>
<div class="table-wrap"><table>
<thead><tr><th>Tiêu chí</th><th>Đối soát bằng AI</th><th>OCR sổ tay</th></tr></thead>
<tbody>
<tr><td>Khớp việc muốn xin</td><td>3</td><td>2</td></tr>
<tr><td>Đo được kết quả</td><td>2 (cần đo thêm)</td><td>2 (độ chính xác thấp)</td></tr>
<tr><td>Chia sẻ được sau ẩn danh</td><td>2</td><td>2</td></tr>
<tr><td>Độ sâu kỹ thuật</td><td>3</td><td>2</td></tr>
<tr><td>Có quyết định/rào chắn đáng kể</td><td>3</td><td>3 (quyết định dừng)</td></tr>
<tr><td><strong>Tổng</strong></td><td><strong>13</strong></td><td><strong>11</strong></td></tr>
</tbody></table></div>
<p>Kết luận: đối soát là case chính (cần đo thêm ở D1.3); OCR thành bài ngắn \"lessons learned\".</p>
`,
      templates: [
        { title: "Ma trận chọn case", text: `Vị trí mục tiêu: ______________________ (vd: AI Automation Engineer, remote)

| # | Ứng viên case | Khớp việc (1-3) | Đo được (1-3) | Chia sẻ được (1-3) | Độ sâu (1-3) | Quyết định/rào chắn (1-3) | Tổng | Chọn? |
|---|---------------|-----------------|---------------|--------------------|--------------|---------------------------|------|-------|
| 1 |               |                 |               |                    |              |                           |      |       |
| 2 |               |                 |               |                    |              |                           |      |       |
| 3 |               |                 |               |                    |              |                           |      |       |
| 4 |               |                 |               |                    |              |                           |      |       |

Headline (1 câu/case): [Làm gì] cho [ai] → [kết quả đo được]
1.
2.
3.

Kỹ năng mỗi case phủ (không trùng nhau quá nhiều):
- Case 1:
- Case 2:
- Case 3:` }
      ],
      mistakes: [
        "Chọn case vì code đẹp, không vì khớp việc muốn xin.",
        "Ba case cùng một kỹ năng (ba script Apps Script giống nhau).",
        "Đưa dự án chưa xong và chưa có số liệu lên làm case chính.",
        "Bỏ qua case thất bại có bài học tốt.",
        "Mở thêm dự án mới chỉ để có case, làm dở dự án đang chạy."
      ],
      quiz: [
        { q: "Bước đầu tiên khi chọn case là gì?", options: ["Thiết kế website", "Kiểm kê mọi việc đã làm và ưu tiên việc khớp việc muốn làm tiếp", "Quay video", "Viết CV"], answer: 1, explain: "Kiểm kê rồi mới chọn." },
        { q: "Bộ case tốt nên…", options: ["Cùng một kỹ năng để chứng tỏ chuyên sâu", "Phủ các kỹ năng khác nhau", "Chỉ có case thành công", "Có ít nhất 10 case"], answer: 1, explain: "Mỗi case cho thấy một mặt năng lực." },
        { q: "Case chưa có số liệu thì làm gì?", options: ["Ước đoán một con số đẹp", "Đưa vào danh sách thu bằng chứng và đo thật", "Bỏ hẳn", "Ghi \"rất hiệu quả\""], answer: 1, explain: "Không bịa số; đo ở D1.3." }
      ]
    },

    /* ---------------------------------------------------------------- D1.3 */
    {
      id: "d1-3",
      title: "Bước 2: Đo trước/sau và gom bằng chứng trong lúc làm",
      minutes: 30,
      level: "Practical",
      prereq: ["d1-2"],
      sources: ["nng-portfolio", "upwork-guide"],
      keypoints: [
        "Đo baseline (cách cũ) trước khi thay quy trình; sau khi chạy ổn đo lại cùng cách đo.",
        "Đo bằng cách lặp lại được: bấm giờ 5 ngày, lấy trung bình; ghi rõ cách đo trong case.",
        "Chỉ số hay dùng: phút/ngày, số bước thủ công, số lỗi/chênh lệch phát hiện, thời gian từ sự kiện đến báo cáo.",
        "Mỗi case một thư mục evidence/: ảnh chụp (đã che), sơ đồ, nhật ký quyết định, nhật ký lỗi 4 dòng, diff quan trọng.",
        "Ghi quyết định ngay lúc quyết: chọn gì, loại gì, vì sao. Một tháng sau sẽ không nhớ."
      ],
      problem: "Ba tháng sau bạn ngồi viết case và nhận ra: không còn nhớ cách cũ mất bao lâu, không có ảnh màn hình trước khi sửa, không nhớ vì sao bỏ phương án A. Case thiếu số liệu và thiếu phần \"vì sao\" — đúng hai thứ người tuyển tìm.",
      concepts: [
        { term: "Baseline", vi: "Mức nền", def: "Số đo của cách làm cũ, dùng làm mốc so sánh." },
        { term: "Metric", vi: "Chỉ số", def: "Đại lượng đo được, có đơn vị và cách đo rõ ràng." },
        { term: "Decision log", vi: "Nhật ký quyết định", def: "Ghi lại mỗi quyết định thiết kế: phương án đã cân nhắc, chọn gì, lý do." },
        { term: "Evidence", vi: "Bằng chứng", def: "Tài liệu chứng minh: ảnh, số đo, file, video, diff." }
      ],
      body: `
<p>Gom bằng chứng giống <strong>chụp ảnh căn phòng trước khi sơn lại</strong>: sơn xong mới nhớ ra thì tường cũ đã mất, không còn gì để so \"trước – sau\".</p>

<h3>Đo cái gì</h3>
<p>NN/g nhấn mạnh người tuyển muốn thấy bạn bắt đầu từ một cơ hội và tạo ra giá trị thật [[nng-portfolio]]; Upwork khuyên đưa số liệu kết quả vào khi có thể [[upwork-guide]]. Với automation, chọn 1–3 chỉ số:</p>
<div class="table-wrap"><table>
<thead><tr><th>Loại</th><th>Chỉ số</th><th>Cách đo đơn giản</th></tr></thead>
<tbody>
<tr><td>Thời gian</td><td>Phút/ngày cho một việc</td><td>Bấm giờ 5 ngày cách cũ, 5 ngày cách mới, lấy trung bình</td></tr>
<tr><td>Chất lượng</td><td>Số lỗi, số chênh lệch phát hiện</td><td>Đếm trong nhật ký đối soát theo tuần</td></tr>
<tr><td>Thao tác</td><td>Số bước thủ công, số lần chép tay</td><td>Viết quy trình cũ/mới thành danh sách bước, đếm</td></tr>
<tr><td>Độ trễ</td><td>Từ lúc bán đến lúc có báo cáo</td><td>Ghi giờ sự kiện và giờ có số</td></tr>
</tbody></table></div>

<div class="practice">
<h4>Nguyên tắc trung thực</h4>
<ul>
  <li>Ghi <strong>cách đo</strong> cạnh con số: \"trung bình 5 ngày làm việc, tự bấm giờ\". Con số có cách đo đáng tin hơn con số tròn đẹp.</li>
  <li>Không có baseline thì nói thật: \"ước lượng của người làm trước đây\", và gắn nhãn ước lượng.</li>
  <li>Kể cả mặt chưa tốt: \"vẫn cần người kiểm 5 phút/ngày\". Người tuyển tin case có giới hạn hơn case hoàn hảo.</li>
</ul>
<h4>Thư mục bằng chứng</h4>
<pre><code>portfolio/
└── case-doi-soat/
    ├── evidence/
    │   ├── baseline.md        (cách cũ, số đo, ngày đo)
    │   ├── after.md           (cách mới, số đo, ngày đo)
    │   ├── decisions.md       (nhật ký quyết định)
    │   ├── incidents.md       (nhật ký lỗi 4 dòng)
    │   └── screenshots/       (đã che dữ liệu thật)
    └── case-study.md          (viết ở D1.5)</code></pre>
<p>Thư mục này để <strong>ngoài</strong> repo code công ty và không đẩy lên GitHub công khai cho tới khi đã ẩn danh (D1.4).</p>
</div>
`,
      example: `
<p><strong>Một dòng nhật ký quyết định tốt:</strong></p>
<pre><code>2026-12-02 | Đối soát bán hàng
Vấn đề: báo cáo nộp tiền trên Zalo là ảnh + tin nhắn tự do.
Phương án: (A) OCR ảnh  (B) AI đọc tin nhắn + ảnh, đối chiếu Sổ ghi chép  (C) bắt nhân viên nhập form
Chọn: B
Lý do: A đã thất bại ở dự án OCR sổ tay (sai nhiều); C không khả thi vì nhân viên quầy không nhập máy.
Rào chắn: AI chỉ ghi vào cột "đề xuất", người kiểm duyệt trước khi chốt.</code></pre>
<p>Dòng này sau này thành nguyên đoạn \"Options considered\" trong case study.</p>
`,
      templates: [
        { title: "Phiếu đo trước/sau", text: `Case: ______________________
Chỉ số: ______________________ (đơn vị: ______)
Cách đo: ______________________ (vd: bấm giờ từ lúc mở file đến lúc gửi duyệt)

BASELINE (cách cũ)
| Ngày | Số đo | Ghi chú |
|------|-------|---------|
|      |       |         |
Trung bình: ______

SAU (cách mới) — đo sau khi chạy ổn ít nhất 1 tuần
| Ngày | Số đo | Ghi chú |
|------|-------|---------|
|      |       |         |
Trung bình: ______

Thay đổi: ______ (→ ___%)
Giới hạn/điều kiện: ______________________
Nhãn: [ ] đo thật   [ ] ước lượng` },
        { title: "Nhật ký quyết định", text: `Ngày | Case
Vấn đề:
Phương án đã cân nhắc: (A) ... (B) ... (C) ...
Chọn:
Lý do:
Rủi ro còn lại / rào chắn:
Bằng chứng kèm theo (file, ảnh):` }
      ],
      mistakes: [
        "Thay quy trình xong mới nghĩ tới đo baseline.",
        "Ghi số mà không ghi cách đo.",
        "Chụp màn hình còn tên khách, số điện thoại, số tiền thật.",
        "Không ghi phương án đã loại — mất phần \"tư duy\" của case.",
        "Làm tròn số theo hướng có lợi."
      ],
      quiz: [
        { q: "Baseline là gì?", options: ["Số đo sau khi cải tiến", "Số đo của cách làm cũ để so sánh", "Mục tiêu muốn đạt", "Số dòng code"], answer: 1, explain: "Mốc so sánh trước khi thay đổi." },
        { q: "Vì sao ghi cách đo cạnh con số?", options: ["Cho dài", "Để người đọc tin và có thể kiểm lại", "Bắt buộc theo luật", "Không cần"], answer: 1, explain: "Con số có cách đo đáng tin hơn." },
        { q: "Nhật ký quyết định nuôi phần nào của case study?", options: ["Ảnh bìa", "Phần phương án đã cân nhắc và lý do chọn", "Phần liên hệ", "Phần kỹ năng"], answer: 1, explain: "Đúng thứ người tuyển muốn thấy." }
      ]
    },

    /* ---------------------------------------------------------------- D1.4 */
    {
      id: "d1-4",
      title: "Bước 3: Xin phép, ẩn danh và làm dữ liệu giả",
      minutes: 30,
      level: "Essential",
      prereq: ["d1-3"],
      sources: ["vn-pdpl", "sbv-pdpl", "ey-nd356", "upwork-profile", "nng-portfolio", "faker", "gh-pages"],
      keypoints: [
        "Xin phép giám đốc bằng văn bản (tin nhắn cũng được) trước khi công khai bất kỳ case nào chạm việc công ty; nói rõ sẽ ẩn gì.",
        "Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 có hiệu lực từ 01/01/2026 (kèm Nghị định 356/2025): tên, SĐT, địa chỉ khách, nhân viên là dữ liệu cá nhân — không đưa vào portfolio.",
        "Ngoài dữ liệu cá nhân còn bí mật kinh doanh: giá nhập, doanh thu thật, công nợ, tên nhà cung cấp, cấu hình hệ thống.",
        "Demo luôn chạy trên dữ liệu giả sinh bằng script (vd Faker, có seed để tái tạo), không phải dữ liệu thật đã sửa tay.",
        "Con số kết quả có thể giữ dạng tương đối (phút tiết kiệm, %), không cần tiết lộ doanh thu tuyệt đối."
      ],
      problem: "Case tốt nhất của bạn nằm trên dữ liệu thật của doanh nghiệp gia đình: tên khách buôn, số tiền nộp, công nợ. Đưa lên mạng nguyên trạng là vi phạm quyền riêng tư của khách, lộ thông tin kinh doanh, và với người tuyển nước ngoài còn là dấu hiệu bạn không biết giữ dữ liệu khách hàng — đúng điều họ sợ nhất khi thuê người làm automation.",
      concepts: [
        { term: "Personal data", vi: "Dữ liệu cá nhân", def: "Thông tin xác định hoặc giúp xác định một con người cụ thể." },
        { term: "De-identification / Anonymization", vi: "Khử nhận dạng / Ẩn danh hóa", def: "Xử lý dữ liệu sao cho không còn xác định được người cụ thể." },
        { term: "Redaction", vi: "Che, bôi đen", def: "Che phần nhạy cảm trên ảnh hoặc tài liệu trước khi chia sẻ." },
        { term: "Synthetic data", vi: "Dữ liệu tổng hợp/giả", def: "Dữ liệu tạo bằng chương trình, có cấu trúc giống dữ liệu thật nhưng không phải của ai." },
        { term: "Seed", vi: "Hạt giống ngẫu nhiên", def: "Số khởi tạo giúp bộ sinh ngẫu nhiên tạo ra đúng cùng dữ liệu mỗi lần chạy." },
        { term: "Trade secret", vi: "Bí mật kinh doanh", def: "Thông tin có giá trị kinh doanh mà doanh nghiệp giữ kín: giá vốn, khách hàng, nhà cung cấp." }
      ],
      body: `
<p>Ẩn danh giống <strong>quay video hướng dẫn nấu ăn trong bếp nhà mình</strong>: khoe được món và cách làm, nhưng trước khi đăng bạn cất hóa đơn đi chợ, che tờ lịch có số điện thoại người nhà dán trên tủ lạnh.</p>

<h3>Khung pháp lý tại Việt Nam</h3>
<p>Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 được Quốc hội thông qua ngày 26/6/2025 và có hiệu lực từ 01/01/2026 [[sbv-pdpl]]. Luật định nghĩa dữ liệu cá nhân là thông tin xác định hoặc giúp xác định một con người cụ thể, và đặt nguyên tắc chỉ thu thập, xử lý đúng phạm vi, mục đích cụ thể [[vn-pdpl]]. Nghị định 356/2025/NĐ-CP hướng dẫn luật này, thay Nghị định 13/2023 và cũng có hiệu lực từ 01/01/2026 [[ey-nd356]]. Dữ liệu khách bạn có là để bán hàng và kế toán — dùng nó để làm portfolio là một mục đích khác, nên cách an toàn là <strong>không đưa dữ liệu cá nhân thật vào portfolio</strong>.</p>
<p class="note">Đây là thông tin chung, không phải tư vấn pháp lý. Trường hợp không rõ, hỏi người có chuyên môn pháp lý.</p>

<h3>Xin phép</h3>
<p>Upwork nói rõ bạn có thể đưa dự án từ công việc trước hay khách ngoài nền tảng vào portfolio <em>nếu có sự cho phép của họ</em> [[upwork-profile]]. Với doanh nghiệp gia đình cũng vậy: xin giám đốc đồng ý, ghi lại bằng tin nhắn.</p>

<h3>Ẩn danh thế nào</h3>
<p>NN/g gợi ý cho việc bị ràng buộc bảo mật: làm mờ hoặc che thông tin nhận dạng, đặc biệt dữ liệu tài chính; dựng lại thiết kế ở dạng chung, bỏ logo, thương hiệu và chữ của khách; hoặc chỉ khoe ảnh quá trình như bản phác, sơ đồ [[nng-portfolio]].</p>
<div class="table-wrap"><table>
<thead><tr><th>Loại thông tin</th><th>Xử lý</th></tr></thead>
<tbody>
<tr><td>Tên, SĐT, địa chỉ khách và nhân viên</td><td>Thay bằng dữ liệu giả</td></tr>
<tr><td>Mã số thuế, số tài khoản, số hóa đơn thật</td><td>Bỏ hoặc thay mẫu giả rõ ràng (vd 0000000000)</td></tr>
<tr><td>Giá nhập, doanh thu, công nợ tuyệt đối</td><td>Dùng tỷ lệ, %, hoặc số giả cùng cỡ</td></tr>
<tr><td>Tên công ty, thương hiệu, nhà cung cấp</td><td>\"A family-owned agri-food & hospitality business (~50 staff, Vietnam)\"</td></tr>
<tr><td>Project ID Firebase, URL nội bộ, khóa API</td><td>Không bao giờ xuất hiện; kiểm lại cả ảnh chụp và lịch sử Git</td></tr>
<tr><td>Ảnh nhóm Zalo, sổ tay</td><td>Không dùng ảnh thật; vẽ lại sơ đồ luồng</td></tr>
</tbody></table></div>

<h3>Dữ liệu giả cho demo</h3>
<p>Faker là thư viện Python sinh dữ liệu giả như tên, địa chỉ, văn bản, dùng để khởi tạo database, thử tải, hoặc ẩn danh dữ liệu thật [[faker]]. Gọi <code>Faker.seed(4321)</code> để mỗi lần chạy ra cùng một bộ dữ liệu; tài liệu lưu ý kết quả có thể đổi giữa các bản vá nên nên ghim phiên bản [[faker]]. Bạn vẫn phải tự kiểm tra locale tiếng Việt có sẵn trong bản đang cài.</p>
<p>Nếu dùng GitHub Pages: tài khoản miễn phí chỉ xuất bản từ repo công khai, và GitHub khuyến cáo không đặt thông tin nhạy cảm lên site Pages [[gh-pages]]. Nghĩa là mọi thứ trong repo demo coi như công khai.</p>

<div class="practice">
<h4>Kiểm lần cuối trước khi đăng</h4>
<ul>
  <li>Tìm trong toàn bộ thư mục: số điện thoại (chuỗi 10 số bắt đầu bằng 0), tên khách quen, tên công ty, \"firebaseapp\", \"apiKey\".</li>
  <li>Mở từng ảnh ở 200% xem có chữ nhỏ lọt không (thanh tab trình duyệt, tên file, tên sheet).</li>
  <li>Repo mới tạo từ đầu cho demo, không fork repo công ty (lịch sử commit cũ có thể chứa dữ liệu thật).</li>
  <li>Nhờ một người khác đọc case và hỏi: \"đọc xong có đoán được công ty nào, khách nào không?\"</li>
</ul>
</div>
`,
      example: `
<p><strong>Script sinh dữ liệu bán hàng giả cho demo đối soát.</strong></p>
<pre><code>from faker import Faker
import csv, random

Faker.seed(2026)          # cố định để demo lần nào cũng giống nhau
random.seed(2026)
fake = Faker("vi_VN")     # nếu bản cài chưa có locale này, đổi sang "en_US"

products = ["Cam", "Bưởi", "Táo", "Nho", "Xoài"]
with open("demo_sales.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["date", "customer", "product", "qty_kg", "unit_price", "paid"])
    for _ in range(200):
        qty = random.randint(1, 50)
        price = random.choice([20000, 35000, 50000, 80000])
        paid = qty * price if random.random() > 0.1 else qty * price - 50000  # 10% lệch có chủ đích
        w.writerow([fake.date_between("-30d", "today"), fake.name(),
                    random.choice(products), qty, price, paid])</code></pre>
<p>Đọc code: dòng <code>seed</code> làm dữ liệu lặp lại được; dòng <code>paid</code> cố ý tạo 10% giao dịch lệch tiền để demo đối soát có cái mà bắt. Tên khách là tên giả do Faker sinh.</p>
`,
      templates: [
        { title: "Tin nhắn xin phép giám đốc", text: `Anh/chị ơi, em muốn dùng [tên việc, vd: tool xuất hóa đơn] làm ví dụ trong hồ sơ năng lực để xin việc/nhận freelance.
Em sẽ:
- KHÔNG đưa tên công ty, tên khách, SĐT, số tiền, giá nhập, nhà cung cấp.
- Chỉ mô tả cách làm và kết quả dạng tương đối (vd: giảm từ ~70 xuống ~20 phút/ngày).
- Demo dùng dữ liệu giả hoàn toàn.
Em gửi anh/chị xem bản nháp trước khi đăng. Anh/chị đồng ý không ạ?` },
        { title: "Checklist ẩn danh trước khi đăng", text: `Case: ______________   Ngày kiểm: ______

[ ] Đã có đồng ý (lưu tin nhắn)
[ ] Không còn: tên/SĐT/địa chỉ khách, nhân viên
[ ] Không còn: MST, số tài khoản, số hóa đơn thật
[ ] Không còn: giá nhập, doanh thu/công nợ tuyệt đối thật
[ ] Không còn: tên công ty, thương hiệu, nhà cung cấp
[ ] Không còn: project ID, URL nội bộ, API key (kiểm cả lịch sử Git)
[ ] Ảnh đã xem ở 200%, không lọt chữ nhỏ
[ ] Demo chạy trên dữ liệu giả sinh bằng script (có seed)
[ ] Một người khác đọc và không đoán ra công ty/khách
[ ] Giám đốc đã xem bản nháp` }
      ],
      mistakes: [
        "Làm mờ tên khách nhưng để nguyên số điện thoại hoặc số tiền.",
        "Fork repo code công ty để làm demo — lịch sử commit cũ vẫn chứa dữ liệu và khóa.",
        "Dùng dữ liệu thật rồi sửa tay vài chỗ thay vì sinh dữ liệu giả.",
        "Đưa ảnh chụp nhóm Zalo thật vào case.",
        "Nghĩ \"việc nhà mình\" nên không cần xin phép."
      ],
      quiz: [
        { q: "Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 có hiệu lực từ ngày nào?", options: ["01/07/2025", "01/01/2026", "26/06/2025", "Chưa có hiệu lực"], answer: 1, explain: "Thông qua 26/6/2025, hiệu lực 01/01/2026." },
        { q: "Vì sao demo nên dùng dữ liệu sinh bằng script có seed?", options: ["Cho nhanh", "Không chứa dữ liệu thật và tái tạo được y hệt mỗi lần", "Bắt buộc của GitHub", "Để có nhiều dữ liệu hơn"], answer: 1, explain: "An toàn và lặp lại được." },
        { q: "Trên GitHub Pages tài khoản miễn phí, repo demo là…", options: ["Riêng tư", "Công khai — coi mọi thứ trong đó là công khai", "Chỉ bạn bè xem được", "Tự xóa sau 30 ngày"], answer: 1, explain: "Free chỉ xuất bản từ repo công khai." }
      ]
    },

    /* ---------------------------------------------------------------- D1.5 */
    {
      id: "d1-5",
      title: "Bước 4: Viết case study theo khung",
      minutes: 30,
      level: "Practical",
      prereq: ["d1-4"],
      sources: ["nng-portfolio", "nng-case", "star-reading"],
      keypoints: [
        "Khung 10 phần: TL;DR, Context, Problem, Constraints, My role, Options considered, Solution (sơ đồ), Safeguards, Results, Lessons & next.",
        "TL;DR ở đầu: 3 dòng, có con số — nhiều người chỉ đọc tới đây.",
        "Viết bằng tiếng Anh (ứng tuyển nước ngoài), câu ngắn, động từ chủ động, \"I\" cho việc bạn làm.",
        "Luôn có một sơ đồ luồng (input → xử lý → người duyệt → output) và một đoạn \"how I used AI to build it\".",
        "Dài 600–1.000 chữ; phần nào không có bằng chứng thì cắt, không tô vẽ."
      ],
      problem: "Bạn có số liệu, nhật ký quyết định, ảnh đã ẩn danh — nhưng ngồi trước trang trắng không biết bắt đầu từ đâu, viết thành nhật ký kỹ thuật dài lê thê, hoặc viết như quảng cáo không ai tin.",
      concepts: [
        { term: "TL;DR", vi: "Tóm tắt siêu ngắn", def: "Viết tắt \"too long; didn't read\": vài dòng đầu tóm toàn bộ case." },
        { term: "Constraints", vi: "Ràng buộc", def: "Điều kiện giới hạn lựa chọn: ngân sách, người dùng, công cụ có sẵn, thời gian." },
        { term: "Human-in-the-loop", vi: "Người trong vòng lặp", def: "Thiết kế có bước con người duyệt hoặc sửa trước khi hệ thống hành động." },
        { term: "Architecture diagram", vi: "Sơ đồ kiến trúc", def: "Hình vẽ các thành phần và luồng dữ liệu giữa chúng." },
        { term: "STAR", vi: "Tình huống – Nhiệm vụ – Hành động – Kết quả", def: "Khung kể chuyện: Situation, Task, Action, Result." }
      ],
      body: `
<p>Case study giống <strong>một tập phim tài liệu ngắn về sửa nhà</strong>: mở đầu cho xem ngôi nhà xuống cấp ra sao, chủ nhà có bao nhiêu tiền và thời gian, thợ cân nhắc mấy cách sửa, chọn cách nào vì sao, quay cảnh làm, rồi cảnh trước – sau.</p>

<h3>Khung 10 phần</h3>
<p>Khung dưới bám theo những gì NN/g nói người tuyển cần: vấn đề, vai trò, ràng buộc, các lần làm lại, phương án đã loại, giá trị tạo ra [[nng-portfolio]]; và ba trục giải pháp – quá trình – tác động kinh doanh [[nng-case]]. Phần Problem → Results chính là STAR mở rộng: tình huống, nhiệm vụ, hành động bạn làm (nói \"tôi\" chứ không \"chúng tôi\"), kết quả [[star-reading]].</p>
<div class="table-wrap"><table>
<thead><tr><th>#</th><th>Phần</th><th>Trả lời câu hỏi</th><th>Độ dài</th></tr></thead>
<tbody>
<tr><td>1</td><td>TL;DR</td><td>Làm gì, cho ai, kết quả bao nhiêu?</td><td>3 dòng</td></tr>
<tr><td>2</td><td>Context</td><td>Doanh nghiệp kiểu gì, quy trình cũ chạy thế nào?</td><td>1 đoạn</td></tr>
<tr><td>3</td><td>Problem</td><td>Đau ở đâu, tốn bao nhiêu (số baseline)?</td><td>1 đoạn</td></tr>
<tr><td>4</td><td>Constraints</td><td>Ràng buộc nào loại bớt phương án?</td><td>3–5 gạch đầu dòng</td></tr>
<tr><td>5</td><td>My role</td><td>Bạn làm phần nào, một mình hay cùng ai?</td><td>1–2 câu</td></tr>
<tr><td>6</td><td>Options considered</td><td>Đã cân nhắc gì, loại gì, vì sao?</td><td>Bảng nhỏ</td></tr>
<tr><td>7</td><td>Solution</td><td>Sơ đồ luồng + mô tả từng khối; how I used AI</td><td>Sơ đồ + 2 đoạn</td></tr>
<tr><td>8</td><td>Safeguards</td><td>Người duyệt, xử lý lỗi, không xóa chứng từ, đối soát</td><td>3–5 gạch</td></tr>
<tr><td>9</td><td>Results</td><td>Số sau, so baseline, cách đo, giới hạn</td><td>Bảng nhỏ</td></tr>
<tr><td>10</td><td>Lessons & next</td><td>Học được gì, sẽ làm khác gì?</td><td>3 gạch</td></tr>
</tbody></table></div>

<div class="practice">
<h4>Cách viết nhanh với AI mà vẫn là của bạn</h4>
<ol>
  <li>Đổ nhật ký quyết định, phiếu đo, nhật ký lỗi (đã ẩn danh) vào; nhờ AI <strong>xếp vào khung</strong>, không nhờ viết từ đầu.</li>
  <li>Tự viết lại TL;DR và Options bằng lời mình — đây là phần người phỏng vấn sẽ hỏi vặn.</li>
  <li>Đối chiếu từng con số với phiếu đo. Con số nào không có trong phiếu: xóa.</li>
  <li>Đọc to bản tiếng Anh; câu nào bạn không giải thích được bằng lời thì viết lại đơn giản hơn.</li>
</ol>
<h4>Đoạn \"How I used AI to build it\"</h4>
<p>Hai đến bốn câu: dùng công cụ gì (Claude Code), giao cho AI phần nào, bạn kiểm soát thế nào (đọc diff, test trên emulator/dữ liệu giả, tự giải thích được phần rules). Đây là kỹ năng thị trường đang tìm.</p>
</div>
`,
      example: `
<p><strong>TL;DR và Options mẫu cho case hóa đơn</strong> (thay số bằng số trong phiếu đo của bạn):</p>
<pre><code>TL;DR
At a ~50-person family agri-food & hospitality business in Vietnam, I turned
manual e-invoice preparation into a Google Sheets + Apps Script pipeline.
Daily prep time dropped from ~70 to ~20 minutes (5-day average, self-timed),
with a human approval step before anything reaches the e-invoice system.

Options considered
| Option                         | Why not / why                                      |
|--------------------------------|----------------------------------------------------|
| Buy an invoicing add-on        | Didn't fit our accounting software's import format |
| Python script on my laptop     | Only I could run it; no shared access for team     |
| Sheets + Apps Script (chosen)  | Team already lives in Sheets; free; easy to audit  |</code></pre>
`,
      templates: [
        { title: "Khung case study (tiếng Anh)", text: `# [Headline: what I did → measurable result]

## TL;DR
- Context: [type of business, size, country]
- What I built: [one line]
- Result: [before → after, how measured]

## Context
[How the process worked before. Who did it. Tools used.]

## Problem
[What hurt. Baseline numbers + how measured.]

## Constraints
- [e.g. counter staff only write in paper notebooks]
- [e.g. no budget for paid APIs]
- [e.g. e-invoices must be human-approved]

## My role
[Solo / with whom. What exactly I did.]

## Options considered
| Option | Pros | Cons | Decision |
|--------|------|------|----------|
|        |      |      |          |

## Solution
[Diagram: input → processing → human review → output]
[What each block does, 1–2 lines each]

How I used AI to build it: [tools, what AI wrote, how I reviewed/tested]

## Safeguards
- [human approval step]
- [error handling / retries / logging]
- [no deletion of records — cancel/adjust only]
- [reconciliation check]

## Results
| Metric | Before | After | How measured |
|--------|--------|-------|--------------|
|        |        |       |              |
Limitations: [what still needs a human, what can break]

## Lessons & next steps
-
-
- ` }
      ],
      mistakes: [
        "Mở đầu bằng lịch sử công ty dài dòng thay vì TL;DR có số.",
        "Viết \"we\" khắp nơi, người đọc không biết bạn làm phần nào.",
        "Liệt kê tính năng mà không nói vì sao chọn cách đó.",
        "Không có sơ đồ — người đọc phải tự hình dung luồng dữ liệu.",
        "Để AI viết toàn bộ rồi không giải thích được khi bị hỏi."
      ],
      quiz: [
        { q: "Phần nào đặt đầu tiên trong case study?", options: ["Lessons learned", "TL;DR có con số", "Danh sách công cụ", "Lịch sử công ty"], answer: 1, explain: "Nhiều người chỉ đọc phần đầu." },
        { q: "Trong STAR, khi kể Action nên dùng…", options: ["\"Chúng tôi\" cho khiêm tốn", "\"Tôi\" — nói rõ việc bạn làm", "Câu bị động", "Không cần chủ ngữ"], answer: 1, explain: "Người tuyển đánh giá đóng góp của bạn." },
        { q: "Con số trong case không có trong phiếu đo thì…", options: ["Giữ nếu hợp lý", "Xóa hoặc ghi rõ là ước lượng", "Làm tròn lên", "Chuyển thành %"], answer: 1, explain: "Chỉ giữ số có bằng chứng." }
      ]
    },

    /* ---------------------------------------------------------------- D1.6 */
    {
      id: "d1-6",
      title: "Bước 5: Demo, repo và README",
      minutes: 30,
      level: "Practical",
      prereq: ["d1-5"],
      sources: ["gh-readme", "gh-pages", "upwork-guide"],
      keypoints: [
        "Mỗi case chính có ít nhất một bằng chứng chạy được: video 2–3 phút HOẶC demo bấm thử HOẶC repo chạy với dữ liệu giả.",
        "Repo demo tạo mới từ đầu, chỉ chứa code đã làm sạch + dữ liệu giả + README; không fork repo công ty.",
        "README theo 5 câu GitHub gợi ý: làm gì, vì sao hữu ích, bắt đầu thế nào, hỏi ở đâu, ai làm.",
        "Video: 20 giây vấn đề → 90 giây chạy luồng chính → 30 giây kết quả và rào chắn. Không cần mặt, cần giọng rõ hoặc phụ đề.",
        "Host không tốn tiền API: artifact Claude (trang tĩnh/dữ liệu giả), GitHub Pages (repo công khai), video unlisted."
      ],
      problem: "Người tuyển đọc case xong muốn \"nếm\" — nhưng tool thật chạy trong Google Sheet công ty và Firestore thật. Bạn không thể đưa link đó. Không có gì để bấm, case dễ bị nghi là chỉ nói.",
      concepts: [
        { term: "Repository (repo)", vi: "Kho mã nguồn", def: "Thư mục dự án được Git quản lý, thường lưu trên GitHub." },
        { term: "README", vi: "File giới thiệu", def: "File đầu tiên người xem đọc khi mở repo, giải thích dự án." },
        { term: "Static site", vi: "Trang tĩnh", def: "Trang web chỉ gồm HTML/CSS/JS, không cần server chạy code riêng." },
        { term: "Walkthrough video", vi: "Video hướng dẫn chạy", def: "Video ngắn quay màn hình đi qua luồng chính của sản phẩm." },
        { term: "Sandbox", vi: "Môi trường thử cách ly", def: "Bản chạy tách khỏi hệ thống thật, dùng dữ liệu giả, phá cũng không sao." }
      ],
      body: `
<p>Demo giống <strong>căn hộ mẫu</strong> của dự án chung cư: không ai ở thật, đồ đạc là đồ trưng bày, nhưng khách đi vào thấy được bố cục, ánh sáng, chất lượng hoàn thiện.</p>

<h3>Chọn loại bằng chứng</h3>
<div class="table-wrap"><table>
<thead><tr><th>Loại</th><th>Hợp với</th><th>Công sức</th></tr></thead>
<tbody>
<tr><td>Video quay màn hình 2–3 phút</td><td>Mọi case, nhất là case chạy trong Sheets/Zalo</td><td>Thấp</td></tr>
<tr><td>Demo bấm thử (trang tĩnh + dữ liệu giả)</td><td>App đơn hàng, dashboard đối soát</td><td>Trung bình</td></tr>
<tr><td>Repo chạy được + README</td><td>Script Python/Apps Script, workflow n8n (xuất JSON)</td><td>Trung bình</td></tr>
</tbody></table></div>
<p>Upwork cho phép gắn ảnh, video, tài liệu, hoặc nhúng link tới nơi lưu khác cho mỗi mục portfolio [[upwork-guide]] — nên video và repo dùng lại được ở mọi nơi.</p>

<h3>README</h3>
<p>GitHub liệt kê những gì README thường trả lời: dự án làm gì, vì sao hữu ích, người dùng bắt đầu thế nào, hỏi trợ giúp ở đâu, ai duy trì [[gh-readme]]. Với repo portfolio, thêm: sơ đồ, link case study, link video, và dòng \"data in this repo is synthetic\".</p>

<h3>Host ở đâu</h3>
<ul>
  <li><strong>Artifact trên Claude</strong>: hợp với trang demo tĩnh dùng dữ liệu giả, không chạy API trả phí — đúng ý bạn.</li>
  <li><strong>GitHub Pages</strong>: dịch vụ host trang tĩnh từ repo; site cá nhân nằm trong repo tên <code>&lt;username&gt;.github.io</code>, site dự án nằm ở <code>&lt;username&gt;.github.io/&lt;repo&gt;</code>; tài khoản miễn phí chỉ xuất bản từ repo công khai [[gh-pages]].</li>
  <li><strong>Video</strong>: YouTube/Loom chế độ không công khai (unlisted), dán link vào case.</li>
</ul>

<div class="practice">
<h4>Kịch bản video 3 phút</h4>
<ol>
  <li>0:00–0:20 — Vấn đề: \"Every day someone copied ~X sales lines by hand into the e-invoice system.\"</li>
  <li>0:20–1:50 — Chạy luồng chính trên dữ liệu giả, nói đang làm gì.</li>
  <li>1:50–2:30 — Rào chắn: cho thấy bước duyệt, một lỗi được bắt, nhật ký.</li>
  <li>2:30–3:00 — Kết quả và link case study.</li>
</ol>
<p>Quay một lần, cắt bỏ chỗ chờ. Không quay màn hình có tab Zalo, Gmail, file thật đang mở.</p>
<h4>Trước khi public repo</h4>
<p>Chạy lại checklist ẩn danh (D1.4) trên <strong>toàn bộ lịch sử Git</strong>, không chỉ bản cuối. Có <code>.gitignore</code> cho <code>.env</code>, khóa, file dữ liệu thật (B4.3).</p>
</div>
`,
      example: `
<p><strong>README mẫu cho repo demo đối soát.</strong></p>
<pre><code># AI-assisted sales reconciliation (demo)

Matches free-text cash-deposit reports against the sales ledger and flags
mismatches for a human to review. Built for a small Vietnamese retailer;
this repo runs on synthetic data only.

## Why it's useful
Daily reconciliation went from ~X min of manual checking to ~Y min of
reviewing flagged rows. See the full case study: [link]

## Quick start
    python -m venv .venv && source .venv/bin/activate
    pip install -r requirements.txt
    python generate_demo_data.py      # creates demo_sales.csv (seeded)
    python reconcile.py demo_sales.csv

## How it works
[diagram.png]  reports → parser → matcher → "suggested" column → human approves

## Safeguards
- AI never writes final values; it only fills a "suggested" column
- Every run writes a log; mismatches are never auto-fixed

## Contact
[Your name] — [email] · [LinkedIn]</code></pre>
`,
      templates: [
        { title: "Checklist repo demo", text: `Repo: ______________________

[ ] Tạo repo MỚI (không fork repo công ty)
[ ] Chỉ có: code đã làm sạch, script sinh dữ liệu giả, dữ liệu giả, README, sơ đồ
[ ] .gitignore có: .env, *.key, data_real/, .venv/, node_modules/
[ ] README trả lời: làm gì / vì sao hữu ích / chạy thế nào / hỏi ở đâu / ai làm
[ ] README ghi rõ: "All data in this repo is synthetic"
[ ] Có link case study + link video
[ ] Người khác clone về chạy theo README được (nhờ bạn thử, hoặc tự thử trên máy sạch)
[ ] Đã chạy checklist ẩn danh D1.4 trên toàn bộ lịch sử commit
[ ] License (nếu muốn cho người khác dùng): chọn và thêm file LICENSE` }
      ],
      mistakes: [
        "Đưa link Google Sheet hoặc app thật của công ty làm demo.",
        "Repo không có README, hoặc README chỉ có tên dự án.",
        "Video 10 phút quay cả lúc chờ tải.",
        "Demo cần khóa API trả phí mới chạy, người xem không thử được.",
        "Chỉ kiểm dữ liệu nhạy cảm ở bản cuối, quên lịch sử commit."
      ],
      quiz: [
        { q: "GitHub gợi ý README nên trả lời mấy nhóm câu hỏi chính?", options: ["2", "5: làm gì, vì sao hữu ích, bắt đầu thế nào, hỏi ở đâu, ai làm", "10", "Không có gợi ý"], answer: 1, explain: "Theo GitHub Docs." },
        { q: "Vì sao repo demo nên tạo mới thay vì fork repo công ty?", options: ["Cho tên đẹp", "Lịch sử commit cũ có thể chứa dữ liệu thật và khóa", "GitHub bắt buộc", "Fork tốn tiền"], answer: 1, explain: "Lịch sử Git giữ mọi thứ từng commit." },
        { q: "Với tài khoản GitHub miễn phí, GitHub Pages xuất bản từ…", options: ["Repo riêng tư", "Repo công khai", "Google Drive", "Bất kỳ đâu"], answer: 1, explain: "Free chỉ từ repo công khai." }
      ]
    },

    /* ---------------------------------------------------------------- D1.7 */
    {
      id: "d1-7",
      title: "Bước 6: Lắp portfolio — trang tổng, GitHub, Upwork, LinkedIn",
      minutes: 30,
      level: "Practical",
      prereq: ["d1-6"],
      sources: ["nng-portfolio", "gh-profile", "gh-pages", "upwork-guide", "upwork-profile"],
      keypoints: [
        "Một trang tổng làm \"nhà\": headline nghề, 3 thẻ case (mỗi thẻ: 1 câu + 1 con số + link), giới thiệu ngắn, liên hệ.",
        "GitHub profile README: repo trùng tên username, public, có README.md ở gốc — hiện ngay đầu trang profile.",
        "Upwork: mỗi mục tiêu đề ngắn (≤40 ký tự), mô tả <300 ký tự, ≤5 skill, caption theo STAR, 3–5 mục mỗi kỹ năng.",
        "Dùng một template thống nhất cho mọi case để portfolio trông liền mạch.",
        "Mỗi đơn ứng tuyển: sắp lại thứ tự case cho khớp mô tả công việc."
      ],
      problem: "Bạn đã có 3 case, video, repo — nhưng chúng rải ở nhiều nơi. Người tuyển nhận một link phải tự đi tìm. Mỗi nền tảng (GitHub, Upwork, LinkedIn) lại có định dạng riêng, viết lại mỗi chỗ một kiểu tốn thời gian và dễ lệch thông tin.",
      concepts: [
        { term: "Landing page", vi: "Trang tổng / trang đích", def: "Trang đầu tiên người xem tới, dẫn đến các phần khác." },
        { term: "Profile README", vi: "README hồ sơ GitHub", def: "README đặc biệt hiển thị ở đầu trang hồ sơ GitHub của bạn." },
        { term: "Case card", vi: "Thẻ case", def: "Ô tóm tắt một case: tiêu đề, một câu, một con số, link." },
        { term: "Tailoring", vi: "May đo theo việc", def: "Chỉnh thứ tự, nhấn mạnh case cho khớp từng tin tuyển dụng." }
      ],
      body: `
<p>Portfolio giống <strong>cửa hàng có một mặt tiền và nhiều quầy</strong>: mặt tiền (trang tổng) cho khách biết bán gì; các quầy (GitHub, Upwork, LinkedIn) bày cùng hàng nhưng theo cách quen của từng khu chợ.</p>

<h3>Thứ tự lắp</h3>
<ol>
  <li><strong>Template thống nhất</strong>: NN/g khuyên dựng một khuôn chung để các dự án trông liền mạch [[nng-portfolio]]. Dùng khung D1.5 cho mọi case.</li>
  <li><strong>Trang tổng</strong>: NN/g so sánh định dạng web (dễ chia link), PDF/slide (dễ chỉnh theo từng đơn), và vật thể cầm tay cho phỏng vấn [[nng-portfolio]]. Với việc remote: một trang web + một bản PDF xuất ra để đính kèm.</li>
  <li><strong>GitHub profile README</strong>: GitHub hiển thị README hồ sơ khi bạn có repo trùng tên username, repo đó public, và có file README.md ở gốc có nội dung [[gh-profile]]. Nếu muốn, trang tổng có thể host ở <code>&lt;username&gt;.github.io</code> [[gh-pages]].</li>
  <li><strong>Upwork</strong>: tiêu đề ngắn (giới hạn 40 ký tự), mô tả dưới 300 ký tự, tối đa 5 skill; caption ảnh có thể viết theo STAR; nên có 3–5 mẫu tốt mỗi kỹ năng và kiểm trên cả máy tính lẫn điện thoại trước khi đăng [[upwork-guide]]. Upwork cho phép đưa việc ngoài nền tảng nếu được phép, và gợi ý dùng mockup với khách hư cấu khi chưa có dự án trả phí [[upwork-profile]].</li>
  <li><strong>LinkedIn</strong>: dùng mục Featured gắn link trang tổng và 3 case; headline nghề khớp trang tổng.</li>
</ol>
<p class="note">Giới hạn ký tự của Upwork có thể đổi; kiểm lại trên màn hình khi điền.</p>

<div class="practice">
<h4>Headline nghề cho bạn (chọn một, sửa theo ý)</h4>
<ul>
  <li>\"AI automation builder for SMB back-office: invoicing, reconciliation, reporting.\"</li>
  <li>\"I turn messy small-business operations (paper, chat groups, spreadsheets) into reliable automated workflows — with humans in the loop.\"</li>
</ul>
<p>Nền kế toán nội bộ + hóa là điểm khác biệt: bạn hiểu chứng từ, đối soát, tồn kho. Đặt nó vào câu giới thiệu, không giấu.</p>
<h4>May đo cho từng đơn</h4>
<p>Đọc tin tuyển, gạch 3 từ khóa (vd \"n8n\", \"data pipelines\", \"LLM agents\"). Đưa case khớp nhất lên đầu; trong thư ứng tuyển nhắc đúng case đó bằng một câu có số.</p>
</div>
`,
      example: `
<p><strong>Trang tổng tối giản (nội dung):</strong></p>
<pre><code>[Tên] — AI automation builder for small-business operations
Accountant-turned-builder. I automate invoicing, reconciliation and reporting
for a ~50-person agri-food & hospitality business in Vietnam.

CASE STUDIES
┌──────────────────────────────────────────────────────────┐
│ AI-assisted sales reconciliation                         │
│ Flags cash/report mismatches from chat-group reports.    │
│ ~X → ~Y min/day · human approves every fix   [Read →]   │
├──────────────────────────────────────────────────────────┤
│ E-invoice prep automation                                │
│ Sheets + Apps Script pipeline with approval step.        │
│ ~70 → ~20 min/day                            [Read →]   │
├──────────────────────────────────────────────────────────┤
│ Point-of-sale ledger with data-integrity guards          │
│ Firestore rules, no-delete records, atomic counters.     │
│ [result metric]                              [Read →]   │
└──────────────────────────────────────────────────────────┘

About · How I work (AI-assisted, review every diff) · Contact: [email] · [LinkedIn] · [GitHub]</code></pre>
`,
      templates: [
        { title: "GitHub profile README", text: `# Hi, I'm [Name] 👋
AI automation builder for small-business back-office — invoicing, reconciliation, reporting.
Background: internal accountant + chemical/pharma engineering. Based in Vietnam, working remote.

## Case studies
- **[Case 1 headline]** — [1 line + metric] → [link]
- **[Case 2 headline]** — [1 line + metric] → [link]
- **[Case 3 headline]** — [1 line + metric] → [link]

## Tools I use
Google Sheets / Apps Script · Python (pandas) · SQL · Firebase/Firestore · n8n · Claude Code

## How I work
Humans approve anything that touches money or invoices. I measure before/after.
I build with AI and review every diff.

## Contact
[email] · [LinkedIn]` },
        { title: "Mục portfolio Upwork", text: `Title (≤40 ký tự): ______________________________
Role: ______________________________
Description (<300 ký tự):
______________________________________________

Skills (≤5): [ ] [ ] [ ] [ ] [ ]

Media:
1. Ảnh sơ đồ — caption (STAR):
   S: ...  T: ...  A: ...  R: ...
2. Video walkthrough (link)
3. Link case study / repo

[ ] Đã xem trên điện thoại
[ ] Đã có đồng ý của chủ dữ liệu (D1.4)` }
      ],
      mistakes: [
        "Mỗi nền tảng một con số khác nhau cho cùng một case.",
        "Trang tổng không có link liên hệ hoặc link hỏng.",
        "Profile README để repo riêng tư nên không hiện.",
        "Dùng một thứ tự case cho mọi đơn ứng tuyển.",
        "Giấu nền kế toán vì nghĩ \"không liên quan\" — thực ra là lợi thế."
      ],
      quiz: [
        { q: "Điều kiện để GitHub hiện profile README?", options: ["Repo tên bất kỳ", "Repo trùng tên username, public, có README.md ở gốc có nội dung", "Repo riêng tư", "Cần tài khoản trả phí"], answer: 1, explain: "Theo GitHub Docs." },
        { q: "Upwork gợi ý bao nhiêu mẫu tốt cho mỗi kỹ năng?", options: ["1", "3–5", "15", "Không giới hạn"], answer: 1, explain: "Theo Upwork Portfolio Guide." },
        { q: "Vì sao cần template thống nhất cho mọi case?", options: ["Cho nhanh", "Portfolio trông liền mạch, người đọc biết tìm thông tin ở đâu", "GitHub bắt buộc", "Không cần"], answer: 1, explain: "NN/g khuyên dựng khuôn chung." }
      ]
    },

    /* ---------------------------------------------------------------- D1.8 */
    {
      id: "d1-8",
      title: "Bước 7: Kể case bằng STAR, xin góp ý, giữ portfolio sống",
      minutes: 30,
      level: "Practical",
      prereq: ["d1-7"],
      sources: ["star-reading", "star-wisc", "nng-portfolio", "upwork-guide"],
      keypoints: [
        "Mỗi case chuẩn bị 3 bản kể: 30 giây (TL;DR), 2 phút (STAR), 10 phút (đi qua sơ đồ và một quyết định khó).",
        "STAR: Situation – Task – Action – Result; ở Action nói việc \"tôi\" làm, ở Result có số và bài học.",
        "Chuẩn bị sẵn câu trả lời cho 5 câu hỏi vặn: vì sao chọn cách này, cái gì hỏng, AI viết phần nào, bảo mật dữ liệu thế nào, làm lại sẽ khác gì.",
        "Xin góp ý từ 2–3 người, sửa theo phản hồi phỏng vấn — portfolio là bản nháp liên tục.",
        "Lịch bảo trì: mỗi tháng thêm số liệu mới; mỗi quý thay case yếu nhất."
      ],
      problem: "Portfolio dẫn tới phỏng vấn, và người phỏng vấn sẽ nói \"walk me through this project\". Nếu kể lan man hoặc bị hỏi vặn \"phần này AI viết hay bạn viết?\" mà lúng túng, case tốt cũng mất điểm. Sau vài tháng không cập nhật, portfolio cũ dần so với việc thật bạn đang làm.",
      concepts: [
        { term: "Behavioral interview", vi: "Phỏng vấn hành vi", def: "Dạng phỏng vấn hỏi \"kể về lần bạn đã…\" để đánh giá qua việc đã làm." },
        { term: "Walkthrough", vi: "Đi qua dự án", def: "Trình bày dự án theo trình tự, thường kèm màn hình hoặc sơ đồ." },
        { term: "Feedback loop", vi: "Vòng phản hồi", def: "Chu kỳ: đưa ra → nhận góp ý → sửa → đưa ra lại." },
        { term: "Iteration", vi: "Lặp cải tiến", def: "Mỗi lần sửa là một vòng, bản sau tốt hơn bản trước." }
      ],
      body: `
<p>Kể case giống <strong>hướng dẫn viên dẫn khách tham quan vườn</strong>: có bản 30 giây ở cổng (\"vườn cam 3 ha, năng suất gấp đôi nhờ tưới nhỏ giọt\"), bản 2 phút khi đi dạo, và bản chi tiết khi khách dừng lại hỏi \"sao chọn tưới nhỏ giọt mà không phun mưa?\".</p>

<h3>STAR</h3>
<p>STAR là khung trả lời câu hỏi phỏng vấn hành vi bằng cách kể tình huống, nhiệm vụ, hành động và kết quả [[star-wisc]]. Đại học Reading lưu ý: phần Task nêu mục đích và mốc thời gian, phần Action kể việc <em>bạn</em> đã làm thay vì nói \"chúng tôi\" [[star-reading]]. UW–Madison nhắc giữ trọng tâm ở bạn và đủ chi tiết ở phần hành động [[star-wisc]].</p>

<h3>Năm câu hỏi vặn phải chuẩn bị</h3>
<ol>
  <li><strong>Why this approach?</strong> → lấy từ nhật ký quyết định.</li>
  <li><strong>What broke / what would you do differently?</strong> → lấy từ nhật ký lỗi 4 dòng.</li>
  <li><strong>Which parts did AI write, and how did you verify them?</strong> → đọc diff, test dữ liệu giả, tự giải thích rules.</li>
  <li><strong>How did you protect the data?</strong> → ẩn danh, phân quyền, không xóa chứng từ.</li>
  <li><strong>How would it scale to a bigger client?</strong> → nêu giới hạn hiện tại và bước tiếp (B6).</li>
</ol>

<h3>Góp ý và lặp</h3>
<p>NN/g coi lấy phản hồi và sửa dần — kể cả từ phản ứng trong các buổi phỏng vấn — là một bước của việc làm portfolio [[nng-portfolio]]. Upwork khuyên giữ portfolio cập nhật bằng cách thay mẫu cũ [[upwork-guide]].</p>

<div class="practice">
<h4>Nhờ góp ý đúng cách</h4>
<ul>
  <li>Người đọc 1 (không chuyên): \"Đọc 30 giây, bạn hiểu tôi làm gì không?\"</li>
  <li>Người đọc 2 (dân kỹ thuật/mentor): \"Chỗ nào bạn sẽ hỏi vặn?\"</li>
  <li>Người đọc 3 (người trong doanh nghiệp): \"Có lộ thông tin gì không?\"</li>
</ul>
<h4>Lịch giữ portfolio sống</h4>
<div class="table-wrap"><table>
<thead><tr><th>Khi nào</th><th>Làm gì</th></tr></thead>
<tbody>
<tr><td>Mỗi khi xong một task trong sổ tiến độ</td><td>Thêm 1 dòng vào nhật ký quyết định/lỗi của case liên quan (5 phút)</td></tr>
<tr><td>Cuối tháng</td><td>Cập nhật số liệu sau; thêm ảnh mới đã ẩn danh</td></tr>
<tr><td>Cuối quý</td><td>Thay case yếu nhất; sửa headline theo việc đang nhắm</td></tr>
<tr><td>Sau mỗi buổi phỏng vấn</td><td>Ghi câu hỏi bị hỏi; sửa case cho trả lời sẵn câu đó</td></tr>
</tbody></table></div>
</div>
`,
      example: `
<p><strong>Bản kể 2 phút (STAR) cho case đối soát.</strong></p>
<pre><code>S: Our family business sells 200–300 retail and wholesale orders a day.
   Cash-deposit reports arrive in a chat group as photos and free text,
   and someone had to match them against the sales ledger by hand.
T: I was the accountant responsible for daily reconciliation, and I wanted
   to cut the manual matching while making sure no mismatch slipped through.
A: I built an AI-assisted workflow: it reads the chat reports, proposes
   matched amounts in a "suggested" column, and highlights differences.
   I kept humans in charge — nothing is final until I approve it. I built it
   with Claude Code, reviewed every change, and tested on synthetic data first.
R: Daily checking went from ~X to ~Y minutes, and it caught [N] mismatches
   in the first month that would have been missed. Biggest lesson: start
   by fixing date mismatches, which caused most false alarms.</code></pre>
<p>Thay X, Y, N bằng số trong phiếu đo; không có số thì nói phần định tính và ghi rõ đang đo.</p>
`,
      templates: [
        { title: "Phiếu STAR cho một case", text: `Case: ______________________

30 GIÂY (TL;DR):


2 PHÚT (STAR):
S (bối cảnh):
T (nhiệm vụ, mục tiêu, thời hạn):
A (tôi đã làm gì — 3 hành động chính):
  1.
  2.
  3.
R (kết quả có số + bài học):

5 CÂU HỎI VẶN:
1. Why this approach? →
2. What broke / what would you change? →
3. Which parts did AI write, how did you verify? →
4. How did you protect the data? →
5. How would it scale? →

Góp ý đã nhận (ngày, ai, nội dung, đã sửa chưa):
- ` }
      ],
      mistakes: [
        "Kể theo thứ tự thời gian từng ngày thay vì theo STAR.",
        "Phần Result không có số hoặc không có bài học.",
        "Lúng túng khi bị hỏi AI viết phần nào.",
        "Chỉ xin góp ý từ người thân, không ai hỏi vặn kỹ thuật.",
        "Làm portfolio một lần rồi bỏ đó nhiều tháng."
      ],
      quiz: [
        { q: "STAR là viết tắt của…", options: ["Start, Talk, Act, Repeat", "Situation, Task, Action, Result", "Skill, Tool, Approach, Review", "Story, Theme, Argument, Reason"], answer: 1, explain: "Tình huống – Nhiệm vụ – Hành động – Kết quả." },
        { q: "Ở phần Action nên…", options: ["Nói \"chúng tôi\"", "Nói rõ việc chính bạn làm", "Bỏ qua cho ngắn", "Chỉ kể công cụ"], answer: 1, explain: "Người tuyển đánh giá đóng góp cá nhân." },
        { q: "Bao lâu nên thay case yếu nhất?", options: ["Không bao giờ", "Khoảng mỗi quý", "Mỗi ngày", "Chỉ khi bị từ chối"], answer: 1, explain: "Giữ portfolio phản ánh việc mới nhất." }
      ]
    }
  ]
});
