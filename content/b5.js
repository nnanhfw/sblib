/* Module B5 — UI/UX
   Nguồn kiểm tra ngày 18/11/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn. */
LMS.addModule({
  id: "b5",
  code: "B5",
  title: "UI/UX",
  intro: "Tool tốt mà khó dùng thì nhân viên quay lại sổ tay. Module này tập trung vào UX cho công cụ nội bộ và hệ thống quản lý: hiểu UX khác UI, vẽ luồng thao tác, thử bằng bản phác trước khi code, dùng lại hệ thống thiết kế có sẵn, thiết kế bảng, form, dashboard, các trạng thái lỗi, rỗng, đang tải, và làm cho mọi người đều dùng được.",
  checked: "18/11/2026",

  sources: {
    "nng-ux": { title: "The Definition of User Experience (UX)", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/definition-user-experience/" },
    "nng-flow": { title: "User Journeys vs. User Flows", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/user-journeys-vs-user-flows/" },
    "nng-heur": { title: "10 Usability Heuristics for User Interface Design", publisher: "Nielsen Norman Group (Jakob Nielsen)", url: "https://www.nngroup.com/articles/ten-usability-heuristics/" },
    "nng-heur-complex": { title: "10 Usability Heuristics Applied to Complex Applications", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/usability-heuristics-complex-applications/" },
    "nng-heur-workbook": { title: "Heuristic Evaluation Workbook (PDF)", publisher: "Nielsen Norman Group", url: "https://media.nngroup.com/media/articles/attachments/Heuristic_Evaluation_Workbook_1_Fillable.pdf" },
    "nng-heur10": { title: "Help and Documentation (Usability Heuristic #10)", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/help-and-documentation/" },
    "nng-proto": { title: "UX Prototypes: Low Fidelity vs. High Fidelity", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/ux-prototype-hi-lo-fidelity/" },
    "nng-ds": { title: "Design Systems 101", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/design-systems-101/" },
    "nng-tables": { title: "Data Tables: Four Major User Tasks", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/data-tables/" },
    "nng-errors": { title: "Error-Message Guidelines", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/error-message-guidelines/" },
    "nng-empty": { title: "Designing Empty States in Complex Applications", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/empty-state-interface-design/" },
    "nng-response": { title: "Response Times: The 3 Important Limits", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/response-times-3-important-limits/" },
    "govuk-question": { title: "Question pages", publisher: "GOV.UK Design System", url: "https://design-system.service.gov.uk/patterns/question-pages/" },
    "govuk-validation": { title: "Recover from validation errors", publisher: "GOV.UK Design System", url: "https://design-system.service.gov.uk/patterns/validation/" },
    "wai-intro": { title: "Introduction to Web Accessibility", publisher: "W3C Web Accessibility Initiative", url: "https://www.w3.org/WAI/fundamentals/accessibility-intro/" },
    "wcag-glance": { title: "WCAG 2 at a Glance", publisher: "W3C Web Accessibility Initiative", url: "https://www.w3.org/WAI/standards-guidelines/wcag/glance/" },
    "wcag-contrast": { title: "Understanding SC 1.4.3: Contrast (Minimum)", publisher: "W3C (WCAG 2.2)", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" }
  },

  lessons: [
    /* ---------------------------------------------------------------- B5.1 */
    {
      id: "b5-1",
      keypoints: [
        "UX là mọi khía cạnh trong trải nghiệm của người dùng với dịch vụ và sản phẩm; UI (giao diện) chỉ là một phần. Giao diện đẹp mà thiếu dữ liệu người cần thì UX vẫn kém.",
        "Usability (tính dễ dùng) là thuộc tính của UI: dễ học, thao tác hiệu quả, dễ chịu khi dùng.",
        "User journey: góc nhìn rộng, nhiều kênh, nhiều ngày, có cảm xúc. User flow: các bước để làm xong một việc trong một sản phẩm, trong vài phút.",
        "Với tool nội bộ: vẽ user flow cho 3–5 việc làm nhiều nhất, đếm số bước và số lần gõ phím; giảm bước ở việc làm nhiều nhất trước.",
        "10 nguyên tắc dễ dùng của Jakob Nielsen (1994): trạng thái hệ thống rõ ràng; khớp với thế giới thật; người dùng kiểm soát và tự do; nhất quán và theo chuẩn; phòng lỗi; nhận ra thay vì phải nhớ; linh hoạt và hiệu quả; thẩm mỹ tối giản; giúp nhận ra, chẩn đoán, khắc phục lỗi; trợ giúp và tài liệu."
      ],
      title: "UX khác UI; user flow",
      minutes: 30,
      level: "Essential",
      prereq: ["a3-1"],
      sources: ["nng-ux", "nng-flow", "nng-heur", "nng-heur-complex", "nng-heur-workbook", "nng-heur10"],
      problem: "Bạn làm màn hình bán hàng rất đẹp, nhưng thu ngân cần 9 lần bấm để bán một túi cam, trong khi ghi sổ chỉ mất 5 giây. Họ sẽ quay lại ghi sổ. Vấn đề không nằm ở màu sắc mà ở luồng thao tác.",
      concepts: [
        { term: "UX (User Experience)", vi: "Trải nghiệm người dùng", def: "Toàn bộ trải nghiệm của người dùng với dịch vụ, sản phẩm của một tổ chức." },
        { term: "UI (User Interface)", vi: "Giao diện người dùng", def: "Phần người dùng nhìn và thao tác: màn hình, nút, chữ." },
        { term: "Usability", vi: "Tính dễ dùng", def: "Mức độ dễ học, hiệu quả và dễ chịu khi dùng giao diện." },
        { term: "User flow", vi: "Luồng thao tác", def: "Các bước người dùng đi qua để làm xong một việc trong sản phẩm." },
        { term: "User journey", vi: "Hành trình người dùng", def: "Toàn bộ quá trình đạt một mục tiêu, có thể qua nhiều kênh, nhiều ngày." }
      ],
      body: `
<p>Một nhà hàng có nội thất rất đẹp (UI), nhưng phải chờ 40 phút mới có món, thực đơn không có món bạn muốn, và thanh toán rườm rà. Trải nghiệm (UX) vẫn tệ. Ngược lại, quán ven đường đơn giản nhưng nhanh, đúng món, trả tiền gọn thì khách quay lại.</p>

<h3>UX, UI và usability</h3>
<p>Theo Nielsen Norman Group [[nng-ux]]:</p>
<ul>
  <li><strong>UX</strong> bao gồm mọi khía cạnh trong tương tác của người dùng cuối với công ty, dịch vụ và sản phẩm. Nó vượt ra ngoài việc đưa đúng thứ khách nói muốn hay thêm tính năng cho đủ danh sách.</li>
  <li><strong>UI không phải UX</strong>: một trang đánh giá phim có thể có ô tìm kiếm hoàn hảo nhưng UX vẫn kém nếu database chỉ có phim của hãng lớn, còn người dùng lại tìm phim độc lập.</li>
  <li><strong>Usability</strong> là thuộc tính chất lượng của UI: dễ học, hiệu quả khi dùng, dễ chịu. Quan trọng, nhưng UX rộng hơn.</li>
</ul>

<h3>User flow và user journey</h3>
<p>Cũng theo NN/g [[nng-flow]]:</p>
<ul>
  <li><strong>User journey</strong>: góc nhìn rộng về cách một người đạt mục tiêu với công ty, thường qua nhiều kênh và kéo dài nhiều ngày; thể hiện hành động, suy nghĩ, cảm xúc và các điểm chạm.</li>
  <li><strong>User flow</strong>: các bước điển hình để hoàn thành <strong>một việc</strong> trong <strong>một sản phẩm</strong>, thường trong vài phút; thể hiện bước của người dùng và phản hồi của hệ thống, không có cảm xúc. Hình thức thường là sơ đồ luồng.</li>
  <li>Một user flow có thể là phần phóng to của một bước trong user journey.</li>
</ul>

<h3>10 nguyên tắc dễ dùng (usability heuristics)</h3>
<p>Jakob Nielsen đưa ra 10 nguyên tắc chung cho thiết kế tương tác; gọi là \"heuristic\" vì đây là quy tắc kinh nghiệm rộng, không phải hướng dẫn chi tiết [[nng-heur]]. Chúng được giới thiệu từ năm 1994 và vẫn dùng tốt cho cả ứng dụng nghiệp vụ phức tạp [[nng-heur-complex]]. Tên 10 nguyên tắc theo NN/g [[nng-heur]]:</p>
<ol>
  <li><strong>Visibility of System Status:</strong> luôn cho người dùng biết chuyện gì đang diễn ra, bằng phản hồi phù hợp trong thời gian hợp lý [[nng-heur-workbook]].</li>
  <li><strong>Match Between the System and the Real World:</strong> nói ngôn ngữ của người dùng, dùng từ ngữ, khái niệm quen thuộc thay vì thuật ngữ nội bộ; theo quy ước đời thực, trình bày theo thứ tự tự nhiên [[nng-heur-workbook]].</li>
  <li><strong>User Control and Freedom</strong> (người dùng kiểm soát và tự do)</li>
  <li><strong>Consistency and Standards</strong> (nhất quán và theo chuẩn)</li>
  <li><strong>Error Prevention</strong> (phòng lỗi)</li>
  <li><strong>Recognition Rather than Recall</strong> (nhận ra thay vì phải nhớ)</li>
  <li><strong>Flexibility and Efficiency of Use</strong> (linh hoạt và hiệu quả)</li>
  <li><strong>Aesthetic and Minimalist Design</strong> (thẩm mỹ tối giản)</li>
  <li><strong>Help Users Recognize, Diagnose, and Recover from Errors</strong> (giúp nhận ra, chẩn đoán, khắc phục lỗi)</li>
  <li><strong>Help and Documentation:</strong> tốt nhất là dùng được không cần tài liệu, nhưng nếu cần thì tài liệu phải dễ tìm, tập trung vào việc của người dùng, liệt kê các bước cụ thể và không quá dài [[nng-heur10]].</li>
</ol>
<p>Phần trong ngoặc là tên dịch sang tiếng Việt của mình. Trang gốc liệt kê đủ 10 nguyên tắc nhưng lúc kiểm tra nguồn không tải được toàn văn, nên chỉ những nguyên tắc có định nghĩa đọc được từ trang khác của NN/g mới kèm giải thích. Nếu muốn đọc giải thích tiếng Việt, có bài tổng hợp của Capi Demy; khi có chỗ khác nhau, ưu tiên bản gốc.</p>

<div class="practice">
<h4>Cách làm với tool nội bộ</h4>
<ol>
  <li>Liệt kê 3–5 việc người dùng làm nhiều nhất (ví dụ: bán lẻ một món, bán buôn nhiều món có công nợ, thu nợ, kiểm tồn).</li>
  <li>Vẽ user flow cho từng việc theo hiện trạng (dùng ký hiệu sơ đồ ở A3.1).</li>
  <li>Đếm: số màn hình, số lần bấm, số lần gõ, số lần phải nhớ thông tin từ màn hình trước.</li>
  <li>Giảm ở việc làm nhiều nhất trước: điền sẵn giá trị hay dùng, tìm nhanh khách và hàng, phím tắt, nhớ lựa chọn lần trước.</li>
  <li>Ngồi xem người dùng thật làm (A1.2) trước và sau khi sửa.</li>
</ol>
</div>
`,
      example: `
<p><strong>User flow \"bán lẻ một món\" trước và sau:</strong></p>
<pre><code>TRƯỚC (9 bước):
Mở menu → Bán hàng → Tạo đơn mới → Chọn khách (lẻ) → Tìm hàng → Chọn hàng
→ Nhập số lượng → Chọn cách thanh toán → Lưu

SAU (4 bước):
Màn hình bán hàng mở sẵn, khách mặc định "khách lẻ", thanh toán mặc định "tiền mặt"
→ Gõ 2–3 chữ tên hàng, Enter → Gõ số lượng, Enter → Lưu (phím tắt)</code></pre>
<p>Không đổi màu, không thêm tính năng; chỉ bỏ bước thừa và đặt mặc định hợp lý.</p>
`,
      mistakes: [
        "Dồn công vào màu sắc, hiệu ứng trong khi luồng thao tác dài.",
        "Thiết kế theo cấu trúc database (màn hình theo từng bảng) thay vì theo việc người dùng làm.",
        "Không xem người dùng thật thao tác.",
        "Thêm tính năng cho đủ danh sách thay vì làm tốt 3–5 việc chính."
      ],
      quiz: [
        { q: "Theo NN/g, UX khác UI thế nào?", options: ["Giống nhau", "UI chỉ là một phần; UX bao gồm mọi khía cạnh trải nghiệm với dịch vụ, sản phẩm", "UX là màu sắc", "UI rộng hơn UX"], answer: 1, explain: "Ví dụ trang phim: tìm kiếm hoàn hảo nhưng thiếu dữ liệu thì UX vẫn kém." },
        { q: "User flow thể hiện gì?", options: ["Cảm xúc qua nhiều tháng", "Các bước làm xong một việc trong một sản phẩm và phản hồi của hệ thống", "Màu sắc", "Logo"], answer: 1, explain: "User flow là góc nhìn hẹp, một việc, một sản phẩm." },
        { q: "Nguyên tắc số 1 trong 10 heuristics của Nielsen là gì?", options: ["Thẩm mỹ tối giản", "Visibility of System Status: luôn cho người dùng biết chuyện gì đang diễn ra", "Trợ giúp và tài liệu", "Phòng lỗi"], answer: 1, explain: "Phản hồi phù hợp trong thời gian hợp lý; nối với B5.5 về trạng thái đang tải." },
        { q: "Với tool nội bộ, nên tối ưu trước việc nào?", options: ["Việc hiếm khi làm", "Việc người dùng làm nhiều nhất", "Trang giới thiệu", "Màn hình cài đặt"], answer: 1, explain: "Giảm bước ở việc lặp lại nhiều nhất tiết kiệm nhiều thời gian nhất." }
      ]
    },

    /* ---------------------------------------------------------------- B5.2 */
    {
      id: "b5-2",
      keypoints: [
        "Prototype là một giả thuyết thiết kế; cách thử trực tiếp nhất là xem người dùng thao tác với nó.",
        "Độ trung thực (fidelity) có ba mặt độc lập: tương tác, hình ảnh, nội dung.",
        "Bản phác thấp (giấy, wireframe): làm nhanh, sửa nhanh, người dùng dám chê; hợp lúc đầu.",
        "Bản phác cao (gần giống thật, bấm được): thử luồng, thành phần cụ thể, thời gian phản hồi thực tế.",
        "Sửa prototype rẻ hơn rất nhiều so với sửa code; chỉ thử sản phẩm cuối là rủi ro."
      ],
      title: "Wireframe, mockup, prototype",
      minutes: 25,
      level: "Practical",
      prereq: ["b5-1"],
      sources: ["nng-proto"],
      problem: "Với AI, dựng một màn hình chạy được chỉ mất vài phút, nên rất dễ bỏ qua bước phác thảo. Nhưng code chạy được làm mọi người ngại chê và ngại đổi. Phác thảo trước là cách rẻ nhất để biết mình có đang làm đúng thứ cần làm.",
      concepts: [
        { term: "Wireframe", vi: "Khung giao diện", def: "Bản vẽ thô bố cục, đen trắng, chưa có màu và nội dung thật." },
        { term: "Mockup", vi: "Bản mẫu hình ảnh", def: "Bản vẽ gần giống thật về màu sắc, chữ, nhưng chưa bấm được." },
        { term: "Prototype", vi: "Bản thử", def: "Bản có thể thao tác để thử với người dùng." },
        { term: "Fidelity", vi: "Độ trung thực", def: "Mức độ giống sản phẩm cuối về tương tác, hình ảnh, nội dung." },
        { term: "Usability test", vi: "Thử nghiệm tính dễ dùng", def: "Quan sát người dùng thật làm việc với bản thử để tìm chỗ vướng." }
      ],
      body: `
<p>Kiến trúc sư không đổ bê tông rồi mới hỏi chủ nhà có thích không. Họ phác trên giấy, làm mô hình, chỉnh vài lần rồi mới xây.</p>

<h3>Prototype và độ trung thực</h3>
<p>Theo NN/g [[nng-proto]]:</p>
<ul>
  <li>Prototype là một thiết kế ứng viên, một <strong>giả thuyết</strong> về cách giải bài toán thiết kế; cách thử trực tiếp nhất là xem người dùng làm việc với nó.</li>
  <li>Độ trung thực thay đổi độc lập ở ba mặt: <strong>tương tác</strong> (bấm được hay một người đóng vai \"máy tính\" đổi trang), <strong>hình ảnh</strong> (bố cục, khoảng cách thật hay phác đen trắng), <strong>nội dung</strong> (nội dung thật hay chữ giữ chỗ).</li>
  <li><strong>Bản thấp</strong> hợp giai đoạn khám phá: làm nhanh, sửa ngay giữa các buổi thử, người dùng bớt áp lực và dám chê hơn, người làm cũng dễ đổi ý.</li>
  <li><strong>Bản cao</strong> hợp để thử luồng thao tác, thành phần cụ thể, chi tiết hiển thị và thời gian phản hồi thực tế.</li>
  <li><strong>Sửa prototype rẻ hơn rất nhiều so với viết lại code</strong>; chỉ thử sản phẩm cuối thì vấn đề lộ ra sau khi đã đầu tư nhiều.</li>
</ul>

<div class="practice">
<h4>Quy trình gọn cho người làm một mình</h4>
<ol>
  <li><strong>Giấy hoặc bảng trắng (15 phút):</strong> vẽ 2–3 cách bố trí màn hình chính. Chưa màu, chưa chữ đẹp.</li>
  <li><strong>Thử với 1–2 người dùng (15 phút):</strong> đưa giấy, hỏi \"bạn sẽ bấm vào đâu để bán một túi cam?\". Ghi chỗ họ lúng túng.</li>
  <li><strong>Bản bấm được (AI dựng HTML nhanh):</strong> dữ liệu giả, không nối database thật. Thử luồng 3–5 việc chính.</li>
  <li><strong>Chỉ khi luồng ổn</strong> mới làm thật, nối dữ liệu, phân quyền.</li>
</ol>
<p>Điều cần nhớ khi dùng AI dựng bản thử: nói rõ với người dùng đây là bản thử để họ dám góp ý, và đừng tiếc bỏ đi.</p>
</div>
`,
      example: `
<p><strong>Phác màn hình đối soát quỹ cuối ngày (wireframe dạng chữ):</strong></p>
<pre><code>┌───────────────────────────────────────────────┐
│ Đối soát quỹ — Ngày [__/__]    Ca: [Sáng ▾]  │
├───────────────────────────────────────────────┤
│ Theo hệ thống:  Tiền mặt  [ 4.250.000 ]       │
│                 Chuyển khoản [ 1.800.000 ]    │
│ Kiểm đếm thực:  Tiền mặt  [ ________ ]        │
│ Chênh lệch:     [ tự tính ]                   │
│ Lý do (nếu lệch): [____________________]      │
│                                [ Xác nhận ]   │
└───────────────────────────────────────────────┘</code></pre>
<p>Đưa bản phác này cho người đang đối soát bằng tay, hỏi: thiếu thông tin gì? Thứ tự có hợp với cách họ đếm tiền không? Số liệu trong khung là ví dụ.</p>
`,
      mistakes: [
        "Bỏ qua phác thảo vì AI viết code nhanh.",
        "Làm bản thử quá đẹp ngay từ đầu, người dùng ngại chê.",
        "Nối bản thử vào dữ liệu thật.",
        "Thử với chủ doanh nghiệp thay vì người dùng hằng ngày."
      ],
      quiz: [
        { q: "Theo NN/g, ba mặt của độ trung thực là gì?", options: ["Màu, chữ, ảnh", "Tương tác, hình ảnh, nội dung", "Tốc độ, giá, chất lượng", "Web, mobile, desktop"], answer: 1, explain: "Ba mặt thay đổi độc lập." },
        { q: "Bản thử thấp có lợi gì?", options: ["Giống hệt sản phẩm cuối", "Làm nhanh, sửa nhanh, người dùng dám chê hơn", "Thay được sản phẩm", "Không cần người dùng"], answer: 1, explain: "Hợp giai đoạn khám phá." },
        { q: "Vì sao nên thử bằng prototype trước khi code thật?", options: ["Vì bắt buộc", "Vì sửa prototype rẻ hơn rất nhiều so với sửa code", "Vì đẹp hơn", "Vì nhanh hơn chạy thật"], answer: 1, explain: "Tìm vấn đề khi thay đổi còn rẻ." }
      ]
    },

    /* ---------------------------------------------------------------- B5.3 */
    {
      id: "b5-3",
      keypoints: [
        "Design system: bộ chuẩn với thành phần và mẫu dùng lại được để thiết kế nhất quán, bớt làm lại.",
        "Gồm: style guide (màu, chữ, giọng văn), component library (nút, ô nhập… có tên, trạng thái, code), pattern library (bố cục, mẫu trang).",
        "Dùng hệ thống mở có sẵn là rẻ nhất; tùy biến tốn hơn; tự xây tốn nhất. Tùy biến quá nhiều thì mất phần tiết kiệm.",
        "Dự án ngắn, bản thử: hệ thống đầy đủ khó hoàn vốn. Với freelancer: dùng một bộ có sẵn + vài quy ước riêng (màu, khoảng cách, cách viết nút)."
      ],
      title: "Design system",
      minutes: 20,
      level: "Practical",
      prereq: ["b5-1"],
      sources: ["nng-ds"],
      problem: "Mỗi lần nhờ AI làm một màn hình mới, nút lại một màu, ô nhập lại một kiểu, thông báo lỗi chỗ trên chỗ dưới. Người dùng phải học lại ở mỗi màn hình. Một bộ quy ước chung giải quyết chuyện này, nhưng không cần to tát.",
      concepts: [
        { term: "Design system", vi: "Hệ thống thiết kế", def: "Bộ chuẩn, thành phần và mẫu dùng lại để thiết kế nhất quán." },
        { term: "Style guide", vi: "Hướng dẫn phong cách", def: "Quy định màu, chữ, logo, giọng văn." },
        { term: "Component library", vi: "Thư viện thành phần", def: "Các phần tử giao diện dùng lại: nút, ô nhập, bảng, thông báo." },
        { term: "Pattern library", vi: "Thư viện mẫu", def: "Cách ghép thành phần thành bố cục, mẫu trang." },
        { term: "Design token", vi: "Biến thiết kế", def: "Giá trị đặt tên như màu chính, khoảng cách, cỡ chữ, dùng chung mọi nơi." }
      ],
      body: `
<p>Một chuỗi cửa hàng có <strong>bộ nhận diện</strong>: cùng màu bảng hiệu, cùng mẫu hóa đơn, cùng cách xếp kệ. Khách vào cửa hàng nào cũng biết tìm thứ gì ở đâu. Design system là bộ nhận diện cho giao diện phần mềm.</p>

<h3>Design system là gì</h3>
<p>Theo NN/g [[nng-ds]]:</p>
<ul>
  <li>Design system là bộ chuẩn để quản lý thiết kế, dùng <strong>thành phần và mẫu dùng lại được</strong>, giữ nhất quán và giảm làm thừa.</li>
  <li><strong>Style guide:</strong> quy định thương hiệu (màu, chữ, logo), nội dung (giọng văn, ngôn ngữ), thiết kế hình ảnh và tương tác.</li>
  <li><strong>Component library:</strong> phần tử giao diện dùng lại, mỗi cái có tên riêng, mô tả cách dùng, thuộc tính, các trạng thái, đoạn code.</li>
  <li><strong>Pattern library:</strong> nhóm phần tử như đầu trang, bố cục, mẫu trang.</li>
  <li>Lợi ích: làm nhanh và nhất quán, người thiết kế dồn công vào luồng và thứ tự ưu tiên thông tin, có ngôn ngữ chung, dễ hướng dẫn người mới.</li>
</ul>

<h3>Khi nào đáng làm</h3>
<p>Cũng theo NN/g [[nng-ds]]: xây và duy trì design system tốn thời gian, cần đội riêng. <strong>Dùng một hệ thống mở có sẵn là rẻ nhất</strong>, tùy biến tốn hơn, tự xây tốn nhất; tùy biến quá nhiều làm mất phần tiết kiệm. Với bản thử hoặc dự án ngắn, hệ thống đầy đủ khó hoàn vốn; nó đáng nhất khi tổ chức dự kiến nhiều năm làm thiết kế lặp lại ở quy mô lớn.</p>

<div class="practice">
<h4>\"Design system tối thiểu\" cho freelancer</h4>
<ul>
  <li>Chọn <strong>một bộ thành phần có sẵn</strong> (thư viện giao diện phổ biến) và dùng nhất quán cho mọi dự án.</li>
  <li>Ghi một trang quy ước: 1 màu chính, 1 màu nguy hiểm (xóa, lỗi), 1 màu thành công; cỡ chữ 3 mức; khoảng cách theo bội số của 4 hoặc 8; bo góc một giá trị.</li>
  <li>Quy ước chữ trên nút: động từ nói đúng việc (\"Lưu đơn\", \"Hủy đơn\"), không dùng \"OK\".</li>
  <li>Quy ước vị trí: nút chính bên trái hoặc phải nhất quán; thông báo lỗi luôn cạnh ô nhập (B5.5).</li>
  <li>Đưa trang quy ước này vào SKILL.md hoặc hướng dẫn cho AI, để mọi màn hình AI dựng đều theo cùng một kiểu.</li>
</ul>
</div>
`,
      example: `
<p><strong>Biến thiết kế tối thiểu (CSS) dùng chung cho mọi màn hình:</strong></p>
<pre><code>:root {
  --color-primary: #116466;    /* nút chính, liên kết */
  --color-danger:  #b3261e;    /* hủy, lỗi */
  --color-success: #2f7d3b;    /* đã lưu, khớp */
  --text-sm: 14px; --text-md: 16px; --text-lg: 20px;
  --space-1: 4px; --space-2: 8px; --space-3: 16px; --space-4: 24px;
  --radius: 8px;
}</code></pre>
<p>Mọi màn hình chỉ dùng các biến này. Đổi màu chính một lần, cả hệ thống đổi theo. (Màu trong ví dụ là minh họa; kiểm độ tương phản theo B5.6.)</p>
`,
      mistakes: [
        "Tự xây cả bộ thành phần từ đầu cho một tool nhỏ.",
        "Mỗi màn hình một kiểu nút, kiểu thông báo.",
        "Tùy biến thư viện có sẵn quá nhiều, mất lợi ích cập nhật.",
        "Không ghi quy ước lại, nên AI và chính bạn mỗi lần làm một kiểu."
      ],
      quiz: [
        { q: "Theo NN/g, cách rẻ nhất để có design system là gì?", options: ["Tự xây từ đầu", "Dùng một hệ thống mở có sẵn", "Thuê đội lớn", "Không dùng"], answer: 1, explain: "Dùng có sẵn rẻ nhất; tùy biến tốn hơn; tự xây tốn nhất." },
        { q: "Component library chứa gì?", options: ["Dữ liệu khách", "Phần tử giao diện dùng lại, có tên, mô tả, trạng thái, code", "Báo cáo", "Mật khẩu"], answer: 1, explain: "Theo Design Systems 101 của NN/g." },
        { q: "Khi nào design system đầy đủ khó hoàn vốn?", options: ["Dự án nhiều năm", "Bản thử hoặc dự án ngắn", "Đội lớn", "Nhiều sản phẩm"], answer: 1, explain: "Nó đáng nhất khi có nhiều năm thiết kế lặp lại ở quy mô lớn." }
      ]
    },

    /* ---------------------------------------------------------------- B5.4 */
    {
      id: "b5-4",
      keypoints: [
        "Bảng dữ liệu phục vụ 4 việc: tìm bản ghi, so sánh, xem/sửa/thêm một dòng, thao tác trên bản ghi (kể cả hàng loạt).",
        "Bảng lớn: cố định dòng tiêu đề và cột đầu; cột định danh dễ đọc đặt đầu; cột liên quan đặt cạnh nhau; bộ lọc dễ thấy và báo rõ khi đang lọc.",
        "Form: mỗi trang/bước một việc; hỏi mỗi thông tin một lần, điền sẵn khi có; ghi \"(không bắt buộc)\" cho ô tùy chọn thay vì đánh dấu sao ô bắt buộc.",
        "Kiểm lỗi form khi người dùng bấm tiếp tục, không phải khi rời ô hay đang gõ; luôn kiểm cả phía server.",
        "Dashboard: tóm tắt trước, chi tiết sau; mỗi con số trả lời một câu hỏi quản lý; trạng thái cần chú ý phải nhìn ra ngay."
      ],
      title: "UX cho dashboard, bảng dữ liệu, form",
      minutes: 30,
      level: "Practical",
      prereq: ["b5-1"],
      sources: ["nng-tables", "govuk-question", "govuk-validation"],
      problem: "Hệ thống quản lý doanh nghiệp gần như chỉ có ba loại màn hình: bảng (danh sách đơn, khách, hàng), form (nhập đơn, phiếu nhập, phiếu chi) và dashboard (doanh thu, tồn, công nợ). Làm tốt ba loại này là làm tốt phần lớn giao diện.",
      concepts: [
        { term: "Data table", vi: "Bảng dữ liệu", def: "Hiển thị nhiều bản ghi theo dòng và cột để tìm, so sánh, thao tác." },
        { term: "Sticky header", vi: "Tiêu đề cố định", def: "Dòng tiêu đề (và cột đầu) giữ nguyên khi cuộn." },
        { term: "Batch action", vi: "Thao tác hàng loạt", def: "Chọn nhiều dòng rồi làm một việc cho tất cả." },
        { term: "Validation", vi: "Kiểm tra dữ liệu nhập", def: "Kiểm dữ liệu người dùng nhập có hợp lệ không." },
        { term: "Dashboard", vi: "Bảng điều khiển", def: "Màn hình tổng hợp chỉ số để theo dõi và ra quyết định nhanh." },
        { term: "KPI", vi: "Chỉ số chính", def: "Con số đo mức độ đạt mục tiêu quan trọng." }
      ],
      body: `
<h3>Bảng dữ liệu</h3>
<p>NN/g nêu bốn việc chính người dùng làm với bảng [[nng-tables]]:</p>
<ol>
  <li><strong>Tìm bản ghi</strong> theo điều kiện: bằng lọc, sắp xếp, tìm kiếm, cuộn và nhìn.</li>
  <li><strong>So sánh</strong> dữ liệu: bảng giúp đặt các giá trị cạnh nhau, giảm phải nhớ.</li>
  <li><strong>Xem, sửa, thêm một dòng</strong>: dòng rộng khó đọc và sửa; có thể sửa ngay trong dòng (chỉ hợp bảng hẹp), cửa sổ bật lên, hoặc khung bên cạnh.</li>
  <li><strong>Thao tác trên bản ghi</strong>, kể cả hàng loạt bằng ô chọn ở mỗi dòng.</li>
</ol>
<p>Khuyến nghị [[nng-tables]]: bảng lớn hơn màn hình thì <strong>cố định dòng tiêu đề và cột đầu</strong>; đường kẻ, sọc xen kẽ, làm nổi dòng khi rê chuột giúp dò; bộ lọc dễ thấy, có dấu hiệu rõ khi đang lọc; <strong>đặt cột định danh dễ đọc đầu tiên</strong>, các cột liên quan cạnh nhau.</p>

<h3>Form</h3>
<p>GOV.UK Design System khuyên [[govuk-question]]:</p>
<ul>
  <li><strong>Bắt đầu với \"mỗi trang một việc\"</strong>, gộp nhiều câu hỏi trên một trang chỉ khi nghiên cứu cho thấy hợp lý.</li>
  <li><strong>Hỏi mỗi thông tin một lần</strong> trong cả hành trình; điền sẵn khi cần lại.</li>
  <li>Ghi \"(không bắt buộc)\" cho ô tùy chọn; <strong>không đánh dấu sao</strong> cho ô bắt buộc.</li>
  <li>Cho phép trả lời \"Tôi không biết\" khi đó là câu trả lời hợp lệ.</li>
</ul>
<p>Về kiểm lỗi [[govuk-validation]]:</p>
<ul>
  <li><strong>Không kiểm khi người dùng rời ô</strong>; đợi tới khi họ bấm tiếp tục hoặc gửi. Tránh kiểm khi đang gõ, vì làm khó người gõ chậm.</li>
  <li>Hiện lại trang với <strong>dữ liệu đã nhập còn nguyên</strong>, có tóm tắt lỗi ở đầu trang và thông báo cạnh từng ô lỗi.</li>
  <li><strong>Luôn kiểm cả phía server</strong>, vì kiểm ở trình duyệt có thể bị vượt qua hoặc không tải được.</li>
</ul>

<div class="practice">
<h4>Lưu ý riêng cho công cụ nội bộ nhập liệu nhiều</h4>
<p>\"Mỗi trang một việc\" hợp với người dùng lần đầu, ít dùng. Với thu ngân nhập hàng trăm đơn mỗi ngày, ưu tiên <strong>tốc độ</strong>: một màn hình, điều hướng bằng bàn phím (Tab, Enter), điền sẵn mặc định, tìm nhanh bằng vài chữ. Nguyên tắc chung vẫn giữ: hỏi một lần, giữ dữ liệu khi lỗi, thông báo lỗi cạnh ô, kiểm phía server.</p>
<h4>Dashboard</h4>
<ul>
  <li><strong>Tóm tắt trước, chi tiết sau:</strong> hàng trên cùng là 3–5 con số quan trọng nhất; bấm vào mới xem chi tiết.</li>
  <li>Mỗi con số trả lời <strong>một câu hỏi quản lý</strong> cụ thể (\"hôm nay bán được bao nhiêu so với cùng ngày tuần trước?\"), kèm mốc so sánh.</li>
  <li>Thứ cần chú ý (tồn sắp hết, công nợ quá hạn, quỹ lệch) hiện bằng <strong>nhãn trạng thái</strong>, không chỉ bằng con số.</li>
  <li>Số canh phải và cùng số chữ số thập phân để dễ so cột; ghi rõ đơn vị và thời điểm cập nhật.</li>
  <li>Phân biệt số kế toán (đã ghi sổ) và số vận hành (đang chạy trong ngày).</li>
</ul>
</div>
`,
      example: `
<p><strong>Bảng danh sách đơn hàng cho kế toán:</strong></p>
<ul>
  <li>Cột đầu: số hóa đơn (định danh dễ đọc). Kế tiếp: ngày, khách, tổng tiền, đã thu, còn nợ, trạng thái.</li>
  <li>Bộ lọc nhanh phía trên: khoảng ngày, trạng thái, khách; khi đang lọc hiện dòng \"Đang lọc: Tháng 11, Còn nợ\" kèm nút Bỏ lọc.</li>
  <li>Dòng tiêu đề cố định khi cuộn; cột tiền canh phải.</li>
  <li>Bấm một dòng mở khung chi tiết bên phải, vẫn thấy danh sách.</li>
  <li>Thao tác hàng loạt chỉ những việc an toàn (xuất file, in); hủy đơn làm từng đơn, có nhập lý do.</li>
</ul>
`,
      mistakes: [
        "Bảng không cố định tiêu đề, cuộn xuống không biết cột nào là gì.",
        "Lọc rồi quên, tưởng mất dữ liệu vì không có dấu hiệu đang lọc.",
        "Báo lỗi ngay khi người dùng vừa rời ô hoặc đang gõ.",
        "Lỗi form thì xóa hết dữ liệu đã nhập.",
        "Dashboard chi chít biểu đồ không trả lời câu hỏi nào.",
        "Cho thao tác hàng loạt nguy hiểm (hủy, xóa) không có bước xác nhận."
      ],
      quiz: [
        { q: "Theo NN/g, cột nào nên đặt đầu bảng?", options: ["Cột ngẫu nhiên", "Cột định danh dễ đọc của bản ghi", "Cột ghi chú", "Cột ID nội bộ khó đọc"], answer: 1, explain: "Giúp người dùng nhận ra bản ghi ngay." },
        { q: "Theo GOV.UK, nên kiểm lỗi form khi nào?", options: ["Khi rời ô", "Khi đang gõ", "Khi người dùng bấm tiếp tục hoặc gửi", "Không kiểm"], answer: 2, explain: "Không kiểm khi rời ô; tránh kiểm khi đang gõ." },
        { q: "GOV.UK khuyên đánh dấu ô thế nào?", options: ["Sao đỏ cho ô bắt buộc", "Ghi \"(không bắt buộc)\" cho ô tùy chọn, không dùng dấu sao", "In đậm tất cả", "Không đánh dấu"], answer: 1, explain: "Theo mẫu Question pages." }
      ]
    },

    /* ---------------------------------------------------------------- B5.5 */
    {
      id: "b5-5",
      keypoints: [
        "Thời gian phản hồi: dưới 0,1 giây thấy như tức thì; dưới 1 giây không đứt mạch suy nghĩ; tới 10 giây là giới hạn giữ chú ý. Trên 1 giây báo đang xử lý; trên 10 giây hiện phần trăm và cho hủy.",
        "Thông báo lỗi: đặt cạnh chỗ lỗi, lời thường không mã khó hiểu, nói chính xác chuyện gì, gợi ý cách sửa, giữ dữ liệu đã nhập, không trách người dùng.",
        "Trạng thái rỗng: nói rõ hệ thống đã xong và không có kết quả (khác với đang tải hay bị lỗi); giải thích tính năng; có nút làm việc chính.",
        "Không hiện \"Không có dữ liệu\" khi còn đang tải, vì người dùng mất tin khi dữ liệu xuất hiện sau đó.",
        "Mỗi màn hình có ít nhất 4 trạng thái cần thiết kế: đang tải, có dữ liệu, rỗng, lỗi."
      ],
      title: "Trạng thái lỗi, rỗng, đang tải",
      minutes: 25,
      level: "Essential",
      prereq: ["b5-4"],
      sources: ["nng-response", "nng-errors", "nng-empty", "govuk-validation"],
      problem: "Bấm Lưu, màn hình đứng yên 3 giây. Thu ngân bấm thêm hai lần (và nếu không chống trùng như B7.4 thì ra ba đơn). Mở danh sách công nợ thấy trống trơn: là không ai nợ, đang tải, hay bị lỗi? Những trạng thái \"phụ\" này quyết định người dùng tin hay không tin hệ thống.",
      concepts: [
        { term: "Loading state", vi: "Trạng thái đang tải", def: "Giao diện khi hệ thống đang xử lý." },
        { term: "Empty state", vi: "Trạng thái rỗng", def: "Giao diện khi không có dữ liệu để hiển thị." },
        { term: "Error state", vi: "Trạng thái lỗi", def: "Giao diện khi thao tác thất bại." },
        { term: "Progress indicator", vi: "Chỉ báo tiến độ", def: "Thanh phần trăm, bộ đếm hoặc biểu tượng xoay cho biết hệ thống đang làm." },
        { term: "Feedback", vi: "Phản hồi", def: "Tín hiệu hệ thống cho người dùng biết thao tác đã được nhận và kết quả ra sao." }
      ],
      body: `
<p>Gọi điện cho tổng đài: nhạc chờ cho biết cuộc gọi đang được giữ (đang tải); \"hiện không có nhân viên rảnh, vui lòng gọi lại sau 18 giờ\" (lỗi có hướng dẫn); im lặng tuyệt đối thì bạn cúp máy. Giao diện cũng phải \"lên tiếng\" ở mọi trạng thái.</p>

<h3>Đang tải: ba ngưỡng thời gian</h3>
<p>Theo NN/g [[nng-response]]:</p>
<ul>
  <li><strong>0,1 giây:</strong> cảm giác tức thì, không cần phản hồi gì ngoài kết quả.</li>
  <li><strong>1 giây:</strong> mạch suy nghĩ chưa đứt, người dùng nhận ra có chờ.</li>
  <li><strong>10 giây:</strong> giới hạn giữ chú ý; lâu hơn người dùng muốn làm việc khác.</li>
  <li>Trên 1 giây: cho thấy hệ thống đang làm. Trên 10 giây: chỉ báo phần trăm, nói còn chờ bao lâu, <strong>cho cách hủy</strong>. Không biết khối lượng: hiện tiến độ cụ thể (đang xử lý mục nào); biểu tượng xoay là lựa chọn cuối.</li>
</ul>

<h3>Lỗi</h3>
<p>Theo NN/g [[nng-errors]]:</p>
<ul>
  <li>Đặt thông báo <strong>cạnh chỗ lỗi</strong>, dùng tín hiệu dễ thấy và không chỉ dựa vào màu.</li>
  <li><strong>Lời thường</strong>, không thuật ngữ hay mã khó hiểu (mã kỹ thuật chỉ để chẩn đoán).</li>
  <li><strong>Nói chính xác</strong> chuyện gì; \"Đã có lỗi xảy ra\" không giúp gì.</li>
  <li><strong>Gợi ý cách sửa.</strong></li>
  <li><strong>Giữ dữ liệu đã nhập</strong> để sửa thay vì nhập lại.</li>
  <li><strong>Không trách người dùng</strong>; tránh chữ \"không hợp lệ\", \"sai\", tập trung vào yêu cầu của hệ thống.</li>
</ul>
<p>GOV.UK bổ sung: tóm tắt lỗi ở đầu trang, thông báo cạnh từng ô, giữ nguyên dữ liệu đã nhập [[govuk-validation]].</p>

<h3>Rỗng</h3>
<p>Theo NN/g [[nng-empty]]:</p>
<ol>
  <li><strong>Nói rõ trạng thái hệ thống:</strong> khung trống khiến người dùng không biết đang tải, bị lỗi hay không có gì. Khi đã xong mà không có kết quả, hiện câu ngắn kiểu \"Không có bản ghi nào trong khoảng ngày đã chọn\". <strong>Đừng hiện \"Không có dữ liệu\" khi còn đang tải</strong>: thấy dữ liệu xuất hiện sau đó, người dùng sẽ mất tin vào ứng dụng.</li>
  <li><strong>Gợi ý cách dùng:</strong> dùng khoảng trống để giải thích tính năng và cách làm nó có dữ liệu.</li>
  <li><strong>Đường tắt cho việc chính:</strong> nút tạo mới, link hướng dẫn, hoặc dữ liệu mẫu.</li>
</ol>
`,
      example: `
<p><strong>Bốn trạng thái của màn hình \"Công nợ khách hàng\":</strong></p>
<div class="table-wrap"><table>
<thead><tr><th>Trạng thái</th><th>Hiển thị</th></tr></thead>
<tbody>
<tr><td>Đang tải</td><td>Khung bảng với dòng mờ giữ chỗ + chữ \"Đang tải công nợ…\"</td></tr>
<tr><td>Có dữ liệu</td><td>Bảng, tổng nợ ở đầu, nhãn \"Quá hạn\" màu cảnh báo kèm chữ</td></tr>
<tr><td>Rỗng</td><td>\"Không có khách nào còn nợ trong khoảng ngày đã chọn.\" + nút \"Xem tất cả thời gian\"</td></tr>
<tr><td>Lỗi</td><td>\"Không tải được công nợ vì mất kết nối. Kiểm tra mạng rồi bấm Thử lại.\" + nút Thử lại; dữ liệu lọc vẫn giữ</td></tr>
</tbody></table></div>
<p><strong>Nút Lưu đơn:</strong> bấm → nút đổi thành \"Đang lưu…\" và khóa lại → xong hiện \"Đã lưu HD-0105\" → lỗi hiện lý do cụ thể và giữ nguyên đơn.</p>
`,
      mistakes: [
        "Bấm nút không có phản hồi gì trong vài giây.",
        "\"Đã có lỗi xảy ra\" mà không nói lỗi gì, sửa thế nào.",
        "Hiện \"Không có dữ liệu\" trong lúc còn đang tải.",
        "Lỗi thì xóa sạch dữ liệu người dùng đã nhập.",
        "Chỉ dùng màu đỏ để báo lỗi, không có chữ.",
        "Chỉ thiết kế trạng thái \"có dữ liệu đẹp\"."
      ],
      quiz: [
        { q: "Theo NN/g, khi xử lý lâu hơn 10 giây nên làm gì?", options: ["Không cần gì", "Chỉ báo phần trăm và cho cách hủy", "Tắt màn hình", "Hiện quảng cáo"], answer: 1, explain: "10 giây là giới hạn giữ chú ý." },
        { q: "Vì sao không hiện \"Không có dữ liệu\" khi còn đang tải?", options: ["Vì tốn bộ nhớ", "Vì khi dữ liệu xuất hiện sau đó, người dùng mất tin vào ứng dụng", "Vì chậm", "Vì luật"], answer: 1, explain: "Theo hướng dẫn về empty state của NN/g." },
        { q: "Thông báo lỗi nào tốt nhất?", options: ["\"Lỗi 500\"", "\"Dữ liệu không hợp lệ\"", "\"Số lượng phải lớn hơn 0. Nhập lại số lượng cho dòng Cam.\" cạnh ô số lượng", "\"Đã có lỗi xảy ra\""], answer: 2, explain: "Cạnh chỗ lỗi, chính xác, có cách sửa, không trách người dùng." }
      ]
    },

    /* ---------------------------------------------------------------- B5.6 */
    {
      id: "b5-6",
      keypoints: [
        "Accessibility: thiết kế để người khuyết tật nhận biết, hiểu, điều hướng, tương tác được; đồng thời giúp người dùng điện thoại, người lớn tuổi, người bị thương tạm thời, người dùng dưới nắng gắt hay mạng chậm.",
        "WCAG có 4 nguyên tắc: Perceivable (nhận biết được), Operable (thao tác được), Understandable (hiểu được), Robust (tương thích).",
        "Độ tương phản chữ tối thiểu (mức AA): 4,5:1 cho chữ thường; 3:1 cho chữ lớn (từ 18pt, hoặc 14pt đậm). Ngưỡng là tuyệt đối: 4,499:1 là không đạt.",
        "Việc làm ngay: mọi thao tác dùng được bằng bàn phím; ô nhập có nhãn; không truyền thông tin chỉ bằng màu; ảnh có mô tả; chữ đủ lớn và đủ tương phản."
      ],
      title: "Accessibility",
      minutes: 25,
      level: "Practical",
      prereq: ["b5-1"],
      sources: ["wai-intro", "wcag-glance", "wcag-contrast"],
      problem: "Màn hình quầy đặt gần cửa, nắng chiếu vào; nhân viên lớn tuổi nhìn chữ nhỏ khó; thu ngân muốn bấm phím thay vì chuột cho nhanh. Accessibility không chỉ dành cho người khuyết tật: làm tốt nó thì mọi người đều dùng dễ hơn.",
      concepts: [
        { term: "Accessibility (a11y)", vi: "Khả năng tiếp cận", def: "Thiết kế để mọi người, kể cả người khuyết tật, dùng được." },
        { term: "WCAG", vi: "Hướng dẫn tiếp cận nội dung web", def: "Bộ tiêu chuẩn của W3C về khả năng tiếp cận web." },
        { term: "Contrast ratio", vi: "Tỷ lệ tương phản", def: "Độ chênh sáng giữa chữ và nền, ví dụ 4,5:1." },
        { term: "Screen reader", vi: "Trình đọc màn hình", def: "Phần mềm đọc to nội dung màn hình cho người khiếm thị." },
        { term: "Keyboard accessible", vi: "Dùng được bằng bàn phím", def: "Mọi chức năng thao tác được chỉ bằng bàn phím." }
      ],
      body: `
<p>Bậc thềm dốc ở cửa hàng giúp người đi xe lăn, nhưng cũng giúp người đẩy xe hàng, mẹ đẩy xe nôi, người kéo vali. Thiết kế cho người gặp khó khăn nhất thường làm mọi người dễ hơn.</p>

<h3>Accessibility là gì, giúp ai</h3>
<p>Theo W3C WAI [[wai-intro]]:</p>
<ul>
  <li>Web accessibility là thiết kế và xây dựng website, công cụ để người khuyết tật nhận biết, hiểu, điều hướng, tương tác và đóng góp được; bao gồm khuyết tật thính giác, nhận thức, thần kinh, vận động, lời nói và thị giác.</li>
  <li>Nó cũng giúp người không khuyết tật trong nhiều tình huống: dùng điện thoại màn hình nhỏ, <strong>người lớn tuổi</strong>, người bị thương tạm thời như gãy tay, người ở nơi <strong>nắng gắt</strong> hoặc không bật được âm thanh, người dùng <strong>mạng chậm hoặc đắt</strong>.</li>
  <li>Có lợi ích kinh doanh (trải nghiệm tốt hơn, tiếp cận rộng hơn) và ở nhiều nơi là yêu cầu pháp lý.</li>
</ul>

<h3>Bốn nguyên tắc WCAG</h3>
<p>Theo W3C [[wcag-glance]]:</p>
<ul>
  <li><strong>Perceivable (nhận biết được):</strong> có văn bản thay thế, phụ đề, bố cục thích ứng, dễ nhìn dễ nghe.</li>
  <li><strong>Operable (thao tác được):</strong> mọi thứ dùng được bằng bàn phím, đủ thời gian, giúp điều hướng.</li>
  <li><strong>Understandable (hiểu được):</strong> chữ dễ đọc, hành vi dễ đoán, giúp tránh và sửa lỗi.</li>
  <li><strong>Robust (tương thích):</strong> tương thích tối đa với công cụ người dùng hiện tại và tương lai.</li>
</ul>

<h3>Độ tương phản</h3>
<p>WCAG 2.2, tiêu chí 1.4.3 (mức AA) [[wcag-contrast]]: chữ thường cần tỷ lệ tương phản <strong>ít nhất 4,5:1</strong> với nền; chữ lớn cần <strong>ít nhất 3:1</strong>. Chữ lớn là từ 18pt (khoảng 24px), hoặc từ 14pt (khoảng 18,5px) nếu đậm. Ngưỡng là tuyệt đối: 4,499:1 không đạt 4,5:1.</p>

<div class="practice">
<h4>Checklist nhanh cho tool nội bộ</h4>
<ul>
  <li>Thử dùng toàn bộ luồng chính <strong>chỉ bằng bàn phím</strong> (Tab, Shift+Tab, Enter, Space, Esc). Thấy rõ đang ở ô nào (viền focus).</li>
  <li>Mọi ô nhập có <strong>nhãn</strong> gắn với ô (không chỉ chữ mờ bên trong ô).</li>
  <li>Không truyền thông tin <strong>chỉ bằng màu</strong>: \"Quá hạn\" có chữ, không chỉ có màu đỏ.</li>
  <li>Kiểm tương phản bằng công cụ kiểm tra độ tương phản (có trong DevTools của trình duyệt).</li>
  <li>Chữ nội dung không nhỏ hơn khoảng 16px; nút đủ lớn để bấm trên điện thoại.</li>
  <li>Thử màn hình ở chỗ sáng nhất của quầy, và với người dùng lớn tuổi nhất.</li>
</ul>
</div>
`,
      example: `
<p><strong>Sửa nhãn trạng thái \"Quá hạn\" trên bảng công nợ:</strong></p>
<pre><code>&lt;!-- Trước: chỉ có màu, chữ xám nhạt trên nền trắng --&gt;
&lt;td style="color:#f28b82"&gt;1.200.000&lt;/td&gt;

&lt;!-- Sau: có chữ trạng thái, màu đủ tương phản, không chỉ dựa vào màu --&gt;
&lt;td&gt;1.200.000 &lt;span class="tag tag-danger"&gt;Quá hạn 12 ngày&lt;/span&gt;&lt;/td&gt;</code></pre>
<p>Kiểm tỷ lệ tương phản của chữ trong nhãn so với nền nhãn đạt ít nhất 4,5:1.</p>
`,
      mistakes: [
        "Chữ xám nhạt trên nền trắng cho \"đẹp\".",
        "Báo trạng thái chỉ bằng màu.",
        "Ô nhập chỉ có chữ gợi ý mờ bên trong, gõ vào là mất nhãn.",
        "Không dùng được bằng bàn phím, thu ngân phải với chuột liên tục.",
        "Bỏ viền focus để \"gọn\", người dùng bàn phím không biết đang ở đâu."
      ],
      quiz: [
        { q: "Theo W3C, accessibility giúp những ai?", options: ["Chỉ người khiếm thị", "Người khuyết tật và cả người lớn tuổi, người dùng điện thoại, người ở nơi nắng gắt, mạng chậm…", "Chỉ lập trình viên", "Chỉ người trẻ"], answer: 1, explain: "WAI liệt kê nhiều tình huống ngoài khuyết tật." },
        { q: "Bốn nguyên tắc WCAG là gì?", options: ["Nhanh, rẻ, đẹp, bền", "Perceivable, Operable, Understandable, Robust", "Màu, chữ, ảnh, nút", "Web, mobile, desktop, TV"], answer: 1, explain: "POUR." },
        { q: "Tỷ lệ tương phản tối thiểu cho chữ thường (mức AA)?", options: ["2:1", "3:1", "4,5:1", "7:1"], answer: 2, explain: "Theo SC 1.4.3; chữ lớn là 3:1." }
      ]
    }
  ]
});
