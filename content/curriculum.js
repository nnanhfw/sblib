/* Mục lục toàn giáo trình.
   Thêm module mới: tạo file content/<id>.js gọi LMS.addModule(...),
   rồi đổi file: "<id>.js" cho module đó ở đây. Không cần sửa index.html. */
window.LMS = window.LMS || { modules: {}, addModule(m) { this.modules[m.id] = m; } };

window.LMS.curriculum = {
  version: "2026-12-13",
  tracks: [
    {
      id: "A",
      title: "Làm dự án",
      blurb: "Quy trình nhận và làm một dự án dev hoặc automation, từ lúc khách hỏi đến lúc bàn giao.",
      modules: [
        { id: "a1", code: "A1", title: "Quy trình nhận một dự án", file: "a1.js",
          lessons: ["Toàn cảnh vòng đời dự án", "Discovery: hỏi gì để hiểu đúng vấn đề", "Requirement 1 trang", "Ước lượng, báo giá và change request", "Từ thiết kế đến bàn giao", "Dự án dev, automation và AI khác nhau thế nào"] },
        { id: "a2", code: "A2", title: "Không build từ đầu: tìm và tích hợp cái có sẵn", file: "a2.js",
          lessons: ["Tự xây, mua hay tích hợp", "Tìm ở đâu: GitHub, awesome-lists, template n8n, MCP, Agent Skills", "Đánh giá một repo hoặc tool", "License: MIT, Apache, GPL, AGPL", "Fork, tùy biến và vẫn cập nhật được", "Case study: tool marketing Facebook"] },
        { id: "a3", code: "A3", title: "Áp dụng AI và automation vào dự án", file: "a3.js",
          lessons: ["Vẽ quy trình và tìm chỗ đáng tự động hóa", "Quy tắc cố định, AI hay người làm", "Phân luồng workflow: router, phân loại, người duyệt, xử lý lỗi", "Workflow hay Agent", "Xây Skill dùng lại được", "Tool calling và MCP", "Đánh giá, chi phí và rào chắn an toàn"] }
      ]
    },
    {
      id: "B",
      title: "Kiến thức hệ thống",
      blurb: "Bảy chủ đề nền để làm được các bước trong mảng A.",
      modules: [
        { id: "b1", code: "B1", title: "Kiến trúc hệ thống: Frontend, Backend, Database", file: "b1.js",
          lessons: ["Client-server, HTTP, API, JSON", "Frontend, backend, database làm gì", "Đi theo một request", "Monolith, modular monolith, microservices", "Serverless và BaaS (Firebase, Supabase)"] },
        { id: "b2", code: "B2", title: "Web và app di động", file: "b2.js",
          lessons: ["Website, web app, PWA, app native", "App đa nền tảng: React Native, Flutter, WebView", "Một backend cho cả web và mobile", "Khi nào doanh nghiệp nhỏ thật sự cần app"] },
        { id: "b3", code: "B3", title: "Database và lưu trữ tệp", file: "b3.js",
          lessons: ["SQL hay NoSQL", "Thiết kế bảng, ERD, khóa, quan hệ", "Transaction và ACID", "Object storage: file, metadata, signed URL", "Thiết kế phần quản lý chứng từ và ảnh"] },
        { id: "b4", code: "B4", title: "Quản lý mã nguồn", file: "b4.js",
          lessons: ["Git: commit, branch, PR, conflict", "Cấu trúc thư mục, chia file, chia module", ".gitignore và secrets", "Backup và restore", "Soft delete, archive, audit trail"] },
        { id: "b5", code: "B5", title: "UI/UX", file: "b5.js",
          lessons: ["UX khác UI; user flow", "Wireframe, mockup, prototype", "Design system", "UX cho dashboard, bảng, form", "Trạng thái lỗi, rỗng, đang tải", "Accessibility"] },
        { id: "b6", code: "B6", title: "Scale", file: "b6.js",
          lessons: ["Scale up và scale out", "Caching và CDN", "Phân trang, queue, tác vụ nền", "Tối ưu query", "Monitoring", "Khi nào cần và chưa cần scale"] },
        { id: "b7", code: "B7", title: "Bảo mật và bảo toàn dữ liệu", file: "b7.js",
          lessons: ["Authentication, authorization, RBAC", "OWASP Top 10 hay gặp", "Bảo mật API và secrets", "Idempotency và race condition", "Đối soát dữ liệu", "Ứng phó sự cố và checklist bảo mật tổng hợp"] }
      ]
    },
    {
      id: "C",
      title: "Công cụ",
      blurb: "Từng công cụ cụ thể: làm được gì, giới hạn, ba cấp L1–L3 và tài liệu chính thức để học.",
      modules: [
        { id: "c0", code: "C0", title: "Bản đồ công cụ", file: "c0.js",
          lessons: ["SQL", "HTML, CSS và JavaScript", "Python và pandas", "Google Apps Script", "Firebase", "n8n", "AI API: gọi model, tool use, đầu ra có cấu trúc", "Chọn công cụ theo việc và lộ trình L1–L3", "Excel và Google Sheets"] },
        { id: "c1", code: "C1", title: "Nền tảng đọc code", file: "c1.js",
          lessons: ["Code là gì, chạy thế nào, đọc từ đâu", "Biến, kiểu dữ liệu và phép tính", "Điều kiện và vòng lặp", "Hàm: đầu vào, đầu ra và phạm vi", "Danh sách, object và JSON", "Đọc thông báo lỗi và stack trace"] },
        { id: "c2", code: "C2", title: "Đọc từng ngôn ngữ", file: "c2.js",
          lessons: ["HTML: đọc cấu trúc trang và form", "CSS: vì sao giao diện hiện như vậy", "JavaScript trên trình duyệt: DOM, sự kiện, bất đồng bộ", "Python cho dữ liệu: đọc một script báo cáo", "SQL: đọc một truy vấn", "Firestore Security Rules: đọc quyền truy cập"] },
        { id: "c3", code: "C3", title: "Tìm lỗi và lỗ hổng khi đọc code", file: "c3.js",
          lessons: ["Lỗi logic hay gặp trong code nghiệp vụ", "Lỗ hổng bảo mật nhìn thấy được trong code", "Checklist đọc diff do AI tạo"] },
        { id: "c4", code: "C4", title: "Công cụ AI cho người build", file: "c4.js",
          lessons: ["Claude Code: CLAUDE.md và cách làm việc", "Skill và subagent", "Hook và plugin", "Kết nối MCP", "An toàn khi cài skill, plugin, MCP của người khác"] },
        { id: "c5", code: "C5", title: "Môi trường làm việc", file: "c5.js",
          lessons: ["Terminal trên Mac: lệnh, đường dẫn, an toàn", "PATH, biến môi trường và cài công cụ"] },
        { id: "c6", code: "C6", title: "Python thực hành", file: "c6.js",
          lessons: ["Chạy Python: script, môi trường ảo, thư viện", "Đọc và ghi file: CSV, JSON, Excel", "Hàm, module và cấu trúc một script", "Gọi API bằng Python", "Dự án nhỏ: script báo cáo hoàn chỉnh"] },
        { id: "c7", code: "C7", title: "AWS cơ bản", file: "c7.js",
          lessons: ["AWS là gì: tài khoản, region, chi phí, trách nhiệm chung", "IAM: người dùng, vai trò, quyền tối thiểu", "Chạy code: EC2 và Lambda", "Lưu dữ liệu: S3, RDS, DynamoDB", "Mạng và giám sát: VPC, CloudWatch; đối chiếu với Firebase"] },
        { id: "c8", code: "C8", title: "Workflow tự động với n8n và Make", file: "c8.js",
          lessons: ["Bản vẽ một workflow marketing từ đầu đến cuối", "n8n: trigger, item và HTTP Request", "Tạo bài và ảnh bằng AI trong workflow", "Đăng và lên lịch bài Facebook qua Graph API", "Chặng người duyệt: Wait node và cổng phê duyệt", "Xử lý lỗi, thử lại, chống trùng và nhật ký", "Make hay n8n: chọn công cụ cho từng việc", "Dự án thực hành: workflow marketing Facebook hoàn chỉnh"] }
      ]
    },
    {
      id: "D",
      title: "Build case và portfolio",
      blurb: "Biến việc thật đang làm thành 3–5 case study có bằng chứng, rồi lắp thành portfolio để ứng tuyển AI automation remote và nhận freelance. Tám bước, làm lần lượt.",
      modules: [
        { id: "d1", code: "D1", title: "Build case và portfolio từng bước", file: "d1.js",
          lessons: ["Bước 0: Portfolio cho AI automation là gì, người tuyển nhìn gì", "Bước 1: Kiểm kê việc đã làm và chọn case", "Bước 2: Đo trước/sau và gom bằng chứng trong lúc làm", "Bước 3: Xin phép, ẩn danh và làm dữ liệu giả", "Bước 4: Viết case study theo khung", "Bước 5: Demo, repo và README", "Bước 6: Lắp portfolio — trang tổng, GitHub, Upwork, LinkedIn", "Bước 7: Kể case bằng STAR, xin góp ý, giữ portfolio sống"] }
      ]
    },
    {
      id: "80/20",
      tab: "8020",
      title: "Học sâu theo 80/20",
      blurb: "Mỗi môn là 20% nguyên lý giải thích phần lớn vấn đề thực tế, học sâu từng nguyên lý theo thứ tự. Hiển thị ở tab 80/20.",
      modules: [
        { id: "p1", code: "CS", title: "Cybersecurity", file: "p1.js",
          lessons: ["Tư duy an ninh và bộ ba CIA", "Rủi ro và threat modeling", "Xác thực: mật khẩu, MFA, passkey, phiên đăng nhập", "Phân quyền theo thời gian: ngang, dọc, phình dần và quyền của máy", "Ranh giới tin cậy: một nguyên lý cho mọi loại injection", "Mật mã ứng dụng: dùng đúng công cụ, giữ đúng khóa", "Con người: phishing, lừa chuyển tiền và quy trình xác minh", "Cấu hình và bản vá: cửa mở mà không ai biết", "Giả định bị thủng: thiết kế để phát hiện", "Ransomware và kế hoạch ứng phó sự cố", "An ninh AI: khi injection gặp quyền tự chủ"] },
        { id: "p3", code: "API", title: "API, tích hợp và workflow", file: "p3.js",
          lessons: ["Bản đồ một tích hợp: workflow gồm những phần nào", "HTTP đủ dùng: request, response, status code", "Đọc tài liệu API lạ trong 20 phút", "Xác thực: API key, token, OAuth và giữ bí mật", "Webhook và polling: nhận sự kiện cho đúng", "Phân trang và giới hạn tốc độ", "Lỗi, thử lại và idempotency: chạy lại không bị trùng", "Ánh xạ và kiểm tra dữ liệu giữa hai hệ thống", "Thiết kế workflow chịu lỗi: trạng thái, người duyệt, nhánh lỗi", "Vận hành và bàn giao: log, cảnh báo, đối soát, khi API thay đổi", "Bài cuối: rà soát thiết kế một tích hợp thật"] },
        { id: "p4", code: "LLM", title: "LLM trong automation", file: "p4.js",
          lessons: ["LLM hoạt động thế nào, ở mức đủ để thiết kế", "AI, quy tắc cố định hay người: chọn đúng cho từng bước", "Viết prompt cho workflow, không phải cho chat", "Đầu ra có cấu trúc: biến câu chữ thành dữ liệu", "Tool calling: AI đề xuất, code thực hiện", "Cho AI dùng tài liệu riêng: nhét vào prompt hay RAG", "Workflow hay agent: năm mẫu ghép bước AI", "Đánh giá (evals): đo bằng số, không bằng cảm giác", "Chi phí, độ trễ và chọn mô hình", "Rào chắn an toàn cho bước AI", "Bài cuối: thiết kế trọn bước AI cho một workflow thật"] }
      ]
    },
    {
      id: "Code",
      tab: "8020",
      title: "Đọc hiểu code theo 80/20",
      blurb: "Mỗi môn dạy đọc hiểu một ngôn ngữ như một môn học: 20% kiến thức chiếm phần lớn code thực tế, kèm bài tập trace và một bài cuối đọc trọn code thật. Bắt đầu với Python.",
      modules: [
        { id: "p2", code: "PY", title: "Đọc hiểu code Python", file: "p2.js",
          lessons: ["Máy chạy code thế nào: biến, kiểu dữ liệu, phép tính", "list và dict: dữ liệu có cấu trúc, và bẫy tên là nhãn dán", "Rẽ nhánh và vòng lặp: logic nghiệp vụ nằm ở đây", "Hàm: đầu vào, đầu ra, và vì sao print không phải return", "import, method và thư viện: tên này từ đâu ra?", "Lỗi: đọc traceback và hiểu try/except", "Class và các cách viết gọn hay gặp", "Chiến lược đọc cả một dự án", "Bài cuối: đọc trọn một script báo cáo và tìm lỗi"] },
        { id: "p5", code: "JS", title: "Đọc hiểu code JavaScript", file: "p5.js",
          lessons: ["Từ Python sang JavaScript: bản đồ đối chiếu", "Kiểu dữ liệu và bẫy so sánh: ===, null, undefined", "Object và array: ?. ?? destructuring spread", "Hàm, arrow function và callback", "Method của array: map, filter, find, reduce, sort", "Bất đồng bộ: Promise, async/await, fetch", "Module, npm và DOM: tên này từ đâu ra (phiên bản JS)", "JavaScript ở ba nơi bạn dùng: n8n, Apps Script, Firestore", "Bài cuối: đọc và tìm lỗi trong code n8n và Apps Script"] }
      ]
    }
  ]
};

/* Lộ trình học: lõi trước, rồi học theo task. Chỉ chứa id bài và id bảng tra. */
window.LMS.roadmap = {
  core: ["c1-1", "c1-2", "c1-3", "c1-4", "c1-5", "c1-6", "c5-1", "c5-2", "c3-3", "c4-1", "c2-6", "b7-1"],
  coreWhy: "Mười hai bài này là nền để đọc được các bài khác và kiểm soát được code AI viết. Mỗi ngày một bài, khoảng hai tuần; vẫn build song song.",
  tasks: [
    { group: "App đơn hàng: cổng an toàn", task: "Dựng môi trường thử (emulator, staging)", lessons: ["c5-2", "c0-5", "b4-4"], tools: ["terminal", "rules"] },
    { group: "App đơn hàng: cổng an toàn", task: "Phân quyền theo UID, viết rules", lessons: ["c2-6", "b7-1"], tools: ["rules"] },
    { group: "App đơn hàng: cổng an toàn", task: "Chặn xóa chứng từ; chỉ hủy hoặc điều chỉnh", lessons: ["b4-5", "c2-6"], tools: ["rules"] },
    { group: "App đơn hàng: cổng an toàn", task: "Bảo vệ counters, cấp số bằng transaction", lessons: ["b3-3", "b7-4"], tools: ["rules", "js"] },
    { group: "App đơn hàng: cổng an toàn", task: "Ghi createdBy / createdAt, ngày theo giờ VN", lessons: ["b4-5", "c3-1"], tools: ["js"] },
    { group: "App đơn hàng: cổng an toàn", task: "Code trên repo private, tách secrets", lessons: ["b4-1", "b4-3", "c3-2"], tools: ["git"] },
    { group: "App đơn hàng: sửa lỗi", task: "Lỗi hiển thị, nhập liệu", lessons: ["c2-1", "c2-2", "c2-3"], tools: ["js"] },
    { group: "App đơn hàng: sửa lỗi", task: "Đọc diff Claude Code trước khi merge", lessons: ["c3-3", "c4-2"], tools: ["git"] },
    { group: "Báo cáo, đối soát", task: "Báo cáo bán hàng, công nợ", lessons: ["c2-5", "c6-5", "c0-9"], tools: ["sql", "sheets", "python"] },
    { group: "Báo cáo, đối soát", task: "Đối soát dữ liệu hằng ngày", lessons: ["b7-5", "c3-1"], tools: ["sql", "sheets"] },
    { group: "Báo cáo, đối soát", task: "Tool hóa đơn Apps Script", lessons: ["c0-4", "c0-9"], tools: ["gas", "sheets"] },
    { group: "Marketing Facebook", task: "Tìm tool có sẵn, đánh giá, license", lessons: ["a2-2", "a2-3", "a2-4", "a2-6"], tools: [] },
    { group: "Marketing Facebook", task: "Luồng duyệt bài → lên lịch", lessons: ["a3-3", "c0-6"], tools: [] },
    { group: "Marketing Facebook", task: "AI viết nháp, người duyệt", lessons: ["a3-2", "a3-7", "c0-7"], tools: [] },
    { group: "Marketing Facebook", task: "Dựng workflow marketing tự động (n8n/Make)", lessons: ["c8-1", "c8-2", "c8-3", "c8-8"], tools: [] },
    { group: "Marketing Facebook", task: "Đăng và lên lịch bài qua Graph API", lessons: ["c8-4", "c8-5"], tools: [] },
    { group: "Marketing Facebook", task: "Báo lỗi, chống đăng trùng, nhật ký", lessons: ["c8-6"], tools: [] },
    { group: "Làm việc với Claude Code", task: "CLAUDE.md, skill, subagent, hook", lessons: ["c4-1", "c4-2", "c4-3", "c4-5"], tools: ["terminal", "git"] },
    { group: "Python và dữ liệu", task: "Viết script tự động hóa báo cáo", lessons: ["c6-1", "c6-2", "c6-3", "c6-5"], tools: ["python", "terminal"] },
    { group: "Python và dữ liệu", task: "Lấy dữ liệu qua API", lessons: ["c6-4", "b1-1"], tools: ["python"] },
    { group: "Freelance", task: "Đọc kiến trúc AWS của khách", lessons: ["c7-1", "c7-2", "c7-5"], tools: [] },
    { group: "Freelance", task: "Nhận và báo giá một dự án", lessons: ["a1-1", "a1-2", "a1-3", "a1-4"], tools: [] },
    { group: "Freelance", task: "Chọn công cụ cho khách", lessons: ["c0-8", "a2-1", "b6-6", "c8-7"], tools: [] },
    { group: "Portfolio", task: "Chọn 3–4 case từ việc đang làm", lessons: ["d1-1", "d1-2"], tools: [] },
    { group: "Portfolio", task: "Đo trước/sau, ghi nhật ký quyết định", lessons: ["d1-3"], tools: [] },
    { group: "Portfolio", task: "Xin phép, ẩn danh, sinh dữ liệu giả", lessons: ["d1-4", "b4-3"], tools: ["python", "git"] },
    { group: "Portfolio", task: "Viết case study, làm demo và README", lessons: ["d1-5", "d1-6"], tools: ["git"] },
    { group: "Portfolio", task: "Lắp portfolio, luyện kể STAR", lessons: ["d1-7", "d1-8"], tools: [] }
  ]
};
