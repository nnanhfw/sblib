/* Module C8 — Workflow tự động với n8n và Make (thực hành: workflow marketing)
   Nguồn kiểm tra ngày 06/12/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn.
   Tên model AI, giá, giới hạn gói, tên menu thay đổi thường xuyên: luôn đối chiếu trang chính thức trước khi làm cho khách.
   Các cấp L1–L3 là khung do sblib đề xuất để tự đánh giá, không phải chuẩn của nhà cung cấp nào. */
LMS.addModule({
  id: "c8",
  code: "C8",
  title: "Workflow tự động với n8n và Make",
  intro: "Module này đi từ \"hiểu n8n là gì\" (C0.6) đến \"dựng được một workflow thật\". Xuyên suốt là một ví dụ: workflow marketing Facebook gồm tạo bài, tạo ảnh, người duyệt, đăng hoặc lên lịch, ghi nhật ký và báo lỗi. Mỗi bài tối đa 30 phút và có đáp án để làm ngay trên môi trường thử, không đụng Page thật. Học theo thứ tự 1 → 8; bài 7 (Make hay n8n) có thể học độc lập.",
  checked: "06/12/2026",

  sources: {
    "n8n-choose": { title: "Choose your n8n", publisher: "n8n Docs", url: "https://docs.n8n.io/choose-n8n/" },
    "n8n-webhook": { title: "Webhook node", publisher: "n8n Docs", url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/" },
    "n8n-http": { title: "HTTP Request node", publisher: "n8n Docs", url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/" },
    "n8n-wait": { title: "Wait node", publisher: "n8n Docs", url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait/" },
    "n8n-errors": { title: "Error handling", publisher: "n8n Docs", url: "https://docs.n8n.io/flow-logic/error-handling/" },
    "n8n-errtrigger": { title: "Error Trigger node", publisher: "n8n Docs", url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.errortrigger/" },
    "n8n-convert": { title: "Convert to File node", publisher: "n8n Docs", url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.converttofile/" },
    "n8n-fbgraph": { title: "Facebook Graph API node", publisher: "n8n Docs", url: "https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.facebookgraphapi/" },
    "fb-posts": { title: "Pages API: Posts", publisher: "Meta for Developers", url: "https://developers.facebook.com/documentation/pages-api/posts" },
    "fb-start": { title: "Pages API: Getting started", publisher: "Meta for Developers", url: "https://developers.facebook.com/documentation/pages-api/getting-started" },
    "fb-app": { title: "Pages API: Create an app", publisher: "Meta for Developers", url: "https://developers.facebook.com/documentation/pages-api/create-an-app" },
    "fb-review": { title: "App Review tutorial", publisher: "Meta for Developers", url: "https://developers.facebook.com/documentation/resp-plat-initiatives/appreview/tutorial" },
    "gemini-img": { title: "Image generation with Gemini", publisher: "Google AI for Developers", url: "https://ai.google.dev/gemini-api/docs/image-generation" },
    "openai-img": { title: "Image generation", publisher: "OpenAI API Docs", url: "https://developers.openai.com/api/docs/guides/image-generation" },
    "claude-so": { title: "Structured outputs", publisher: "Anthropic, Claude Developer Platform", url: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs" },
    "make-errors": { title: "Overview of error handling", publisher: "Make Help Center", url: "https://help.make.com/Overview-of-error-handling" },
    "make-ops": { title: "Operations", publisher: "Make Help Center", url: "https://help.make.com/operations" },
    "make-webhooks": { title: "Webhooks", publisher: "Make Help Center", url: "https://help.make.com/webhooks" }
  },

  lessons: [
    /* ---------------------------------------------------------------- C8.1 */
    {
      id: "c8-1",
      keypoints: [
        "Một workflow marketing chạy được gồm 6 chặng: nguồn ý tưởng → AI tạo bài → AI tạo ảnh → người duyệt → đăng hoặc lên lịch → nhật ký và báo lỗi.",
        "Mỗi bài đăng là một dòng dữ liệu có cột trạng thái (draft, pending_review, approved, scheduled, failed). Workflow chỉ \"đẩy\" dòng đó sang trạng thái kế tiếp.",
        "Tách workflow thành các workflow nhỏ nối với nhau qua trạng thái, dễ thử và dễ sửa hơn một luồng dài.",
        "Chặng duyệt của người là cổng bắt buộc: không có đường tắt từ \"AI tạo xong\" sang \"đăng\".",
        "Mọi chặng đều phải trả lời được: nếu chặng này lỗi thì dòng dữ liệu nằm ở đâu, ai biết, chạy lại có đăng trùng không."
      ],
      title: "Bản vẽ một workflow marketing từ đầu đến cuối",
      minutes: 25,
      level: "Practical",
      prereq: ["a3-1", "a3-3", "c0-6"],
      sources: ["fb-posts"],
      problem: "Nhiều người mở n8n rồi kéo node ngay, vài giờ sau có một luồng dài 25 node, chạy được một lần, không ai dám sửa. Tự động hóa marketing có thêm rủi ro: đăng sai là khách thấy ngay. Bài này vẽ bản thiết kế trước khi kéo node đầu tiên.",
      concepts: [
        { term: "State (trạng thái)", vi: "Trạng thái dòng dữ liệu", def: "Giá trị cho biết một bài đang ở bước nào, ví dụ pending_review." },
        { term: "Pipeline", vi: "Dây chuyền", def: "Chuỗi bước, đầu ra bước trước là đầu vào bước sau." },
        { term: "Human-in-the-loop", vi: "Có người trong vòng", def: "Một bước bắt buộc do người quyết định trước khi luồng chạy tiếp." },
        { term: "Source of truth", vi: "Nguồn sự thật", def: "Nơi duy nhất ghi trạng thái thật của dữ liệu; workflow đọc và ghi vào đây." },
        { term: "Idempotent", vi: "Chạy lại không gây trùng", def: "Chạy một bước hai lần cho kết quả như chạy một lần." }
      ],
      body: `
<p>Hình dung một <strong>băng chuyền đóng gói</strong>: hàng đi qua từng trạm, mỗi trạm làm đúng một việc rồi dán nhãn \"đã qua trạm này\". Nếu một trạm hỏng, hàng dừng tại trạm đó với nhãn rõ ràng, không rơi mất. Workflow marketing cũng vậy: \"hàng\" là một bài đăng, \"nhãn\" là cột trạng thái.</p>

<h3>Sáu chặng</h3>
<div class="table-wrap"><table>
<thead><tr><th>Chặng</th><th>Việc</th><th>Ai làm</th><th>Trạng thái sau chặng</th></tr></thead>
<tbody>
<tr><td>1. Nguồn ý tưởng</td><td>Lấy chủ đề từ lịch đăng (Sheet) theo ngày</td><td>Máy (theo lịch)</td><td><code>planned</code></td></tr>
<tr><td>2. Tạo bài</td><td>AI viết nháp theo phiếu thông tin thương hiệu</td><td>AI</td><td><code>draft</code></td></tr>
<tr><td>3. Tạo ảnh</td><td>AI tạo ảnh hoặc chọn ảnh có sẵn; lưu thành file</td><td>AI</td><td><code>draft_with_image</code></td></tr>
<tr><td>4. Duyệt</td><td>Gửi bài và ảnh cho người; chờ bấm Duyệt hoặc Sửa</td><td><strong>Người</strong></td><td><code>approved</code> hoặc <code>needs_fix</code></td></tr>
<tr><td>5. Đăng hoặc lên lịch</td><td>Gọi Facebook Graph API; lưu ID bài trả về</td><td>Máy</td><td><code>scheduled</code> hoặc <code>published</code></td></tr>
<tr><td>6. Nhật ký, lỗi</td><td>Ghi kết quả; lỗi thì báo người phụ trách</td><td>Máy</td><td><code>failed</code> kèm lý do</td></tr>
</tbody></table></div>

<h3>Ba quyết định thiết kế</h3>
<ul>
  <li><strong>Nguồn sự thật là một Sheet hoặc database, không phải bộ nhớ của n8n.</strong> Workflow đọc dòng ở trạng thái X, làm việc, ghi trạng thái Y. Nhờ vậy xem được tiến độ bằng mắt và chạy lại không mất dữ liệu.</li>
  <li><strong>Tách thành 3 workflow nhỏ:</strong> (A) tạo bài và ảnh, (B) gửi duyệt và nhận kết quả duyệt, (C) đăng và lên lịch. Mỗi cái thử riêng được.</li>
  <li><strong>Lên lịch thay vì đăng ngay.</strong> API Facebook cho lên lịch bài với thời gian đăng trong khoảng từ 10 phút đến 30 ngày kể từ lúc gọi API [[fb-posts]]. Lên lịch cho bạn thêm một khoảng đệm để người còn sửa hoặc hủy.</li>
</ul>

<div class="practice">
<h4>Cột tối thiểu của Sheet \"Bài đăng\"</h4>
<p><code>id</code> · <code>chu_de</code> · <code>noi_dung</code> · <code>anh_url</code> · <code>gio_dang</code> · <code>trang_thai</code> · <code>nguoi_duyet</code> · <code>fb_post_id</code> · <code>loi</code> · <code>cap_nhat_luc</code>. Cột <code>fb_post_id</code> là \"chốt chặn trùng\": đã có giá trị thì chặng đăng bỏ qua dòng đó.</p>
</div>
`,
      example: `
<p><strong>Vẽ thử bằng giấy trước khi mở n8n (15 phút)</strong></p>
<ol>
  <li>Chép bảng sáu chặng ra giấy, thêm cột \"nếu lỗi thì sao\".</li>
  <li>Với mỗi chặng ghi: đọc dòng ở trạng thái nào, ghi sang trạng thái nào.</li>
  <li>Chọn chặng dễ nhất (chặng 1: đọc lịch) để dựng đầu tiên, chạy được rồi mới thêm chặng sau.</li>
</ol>
<p>Dựng theo thứ tự này, mỗi buổi học bạn có một thứ chạy được thay vì một luồng dang dở.</p>
`,
      mistakes: [
        "Kéo node trước, vẽ sau; được một luồng dài không biết dừng ở đâu khi lỗi.",
        "Không có cột trạng thái, chạy lại là đăng trùng bài.",
        "Cho AI đăng thẳng, không có chặng duyệt.",
        "Gộp tạo bài, duyệt và đăng vào một workflow dài nên đổi một chặng là phải thử lại tất cả.",
        "Lưu trạng thái chỉ trong n8n; mất instance là mất cả tiến độ."
      ],
      quiz: [
        { q: "Cột nào giúp tránh đăng trùng khi workflow chạy lại?", options: ["Cột chủ đề", "Cột lưu ID bài đã đăng (fb_post_id)", "Cột ảnh", "Cột người duyệt"], answer: 1, explain: "Đã có ID bài thì chặng đăng bỏ qua dòng đó." },
        { q: "Chặng nào bắt buộc do người làm?", options: ["Tạo bài", "Tạo ảnh", "Duyệt", "Ghi nhật ký"], answer: 2, explain: "Không có đường tắt từ AI sang đăng." },
        { q: "Thời gian đăng của bài lên lịch qua API phải nằm trong khoảng nào?", options: ["1 đến 5 phút", "10 phút đến 30 ngày kể từ lúc gọi API", "Bất kỳ", "Chỉ trong ngày"], answer: 1, explain: "Theo tài liệu Pages API về bài đăng." }
      ]
    },

    /* ---------------------------------------------------------------- C8.2 */
    {
      id: "c8-2",
      keypoints: [
        "Trong n8n, dữ liệu chạy qua workflow dưới dạng danh sách các \"item\"; mỗi node xử lý từng item rồi trả danh sách mới.",
        "Webhook node có URL thử (test) và URL chạy thật (production); URL production chỉ đăng ký khi workflow được publish.",
        "Webhook nên có xác thực (Basic, Header hoặc JWT); URL không xác thực ai biết cũng gọi được.",
        "HTTP Request node gọi được mọi dịch vụ có REST API; ưu tiên credential có sẵn của n8n, không dán token vào node.",
        "Gửi file (ảnh) qua HTTP Request bằng Form-Data với kiểu n8n Binary File, hoặc gửi cả file làm body."
      ],
      title: "n8n: trigger, item và HTTP Request",
      minutes: 30,
      level: "Practical",
      prereq: ["c8-1", "c0-6", "b1-1"],
      sources: ["n8n-webhook", "n8n-http"],
      problem: "Bạn cần nối n8n với dịch vụ chưa có node dựng sẵn, hoặc để một hệ thống khác (form duyệt bài, nút bấm trong Sheet) gọi vào workflow của bạn. Hai node làm việc đó là Webhook (nhận) và HTTP Request (gọi đi), và gần như mọi workflow marketing đều dùng cả hai.",
      concepts: [
        { term: "Item", vi: "Mục dữ liệu", def: "Một bản ghi chạy qua workflow; mười dòng Sheet là mười item." },
        { term: "Expression", vi: "Biểu thức", def: "Đoạn lấy dữ liệu từ node trước để điền vào ô cấu hình của node sau." },
        { term: "Webhook", vi: "Địa chỉ nhận", def: "URL mà hệ thống khác gọi tới để đánh thức workflow." },
        { term: "REST API", vi: "Giao diện gọi qua web", def: "Kiểu API dùng HTTP (GET, POST...) với dữ liệu thường là JSON." },
        { term: "Binary data", vi: "Dữ liệu nhị phân", def: "File như ảnh, PDF; n8n giữ riêng khỏi phần JSON." }
      ],
      body: `
<p>Webhook giống <strong>chuông cửa</strong>: ai bấm đúng nút thì chủ nhà ra mở. HTTP Request giống <strong>bạn đi gõ cửa nhà khác</strong> để hỏi hoặc giao đồ. Cả hai nói chuyện bằng cùng một \"ngôn ngữ\" là HTTP (xem B1.1).</p>

<h3>Webhook node</h3>
<p>Theo tài liệu n8n [[n8n-webhook]]:</p>
<ul>
  <li><strong>URL thử</strong> đăng ký khi bấm Listen for Test Event; dữ liệu hiện ngay trong trình soạn thảo. <strong>URL production</strong> đăng ký khi bạn publish workflow; dữ liệu không hiện trong trình soạn thảo mà xem ở tab Executions.</li>
  <li>Nhận được các phương thức DELETE, GET, HEAD, PATCH, POST, PUT.</li>
  <li>Xác thực: Basic auth, Header auth, JWT, n8n User Auth (OAuth2), hoặc không có.</li>
  <li>Chế độ trả lời: ngay lập tức, khi node cuối xong, hoặc qua node Respond to Webhook.</li>
</ul>

<h3>HTTP Request node</h3>
<p>Theo tài liệu n8n [[n8n-http]]:</p>
<ul>
  <li>Gọi được dịch vụ bất kỳ có REST API; cũng dùng được làm công cụ cho AI agent.</li>
  <li>Xác thực: n8n khuyên dùng <strong>Predefined Credential Type</strong> khi có; nếu không thì dùng credential chung (Basic, Header, OAuth2, Query...).</li>
  <li>Gửi JSON: bật <strong>Send Body</strong>, chọn Body Content Type là JSON, rồi điền bằng các trường hoặc dán JSON.</li>
  <li>Gửi file: trong Form-Data chọn kiểu <strong>n8n Binary File</strong> và tên trường chứa file; hoặc gửi cả file làm body.</li>
  <li>Có tùy chọn <strong>Pagination</strong> để lấy nhiều trang kết quả.</li>
</ul>

<div class="practice">
<h4>Ba thói quen khi dựng workflow</h4>
<ul>
  <li><strong>Chạy từng node, xem JSON ra</strong> trước khi nối node tiếp. Phần lớn lỗi là \"tên trường khác với tưởng tượng\".</li>
  <li><strong>Đặt tên node theo việc</strong> (\"Đọc dòng approved\", \"Lên lịch Facebook\"), không để mặc định \"HTTP Request1\". Sáu tháng sau bạn sẽ cảm ơn chính mình.</li>
  <li><strong>Ghim dữ liệu mẫu</strong> (pin data) trong lúc dựng để khỏi gọi lại dịch vụ thật mỗi lần thử, nhưng nhớ bỏ ghim khi chạy thật.</li>
</ul>
</div>
`,
      example: `
<p><strong>Nút \"Duyệt\" gọi vào workflow</strong></p>
<ol>
  <li>Dựng Webhook node phương thức POST, xác thực Header auth với một khóa bí mật dài (lưu trong Credentials).</li>
  <li>Người duyệt bấm link trong tin nhắn; trang đó (hoặc Apps Script) gọi webhook kèm <code>id</code> bài và <code>quyet_dinh</code>.</li>
  <li>Workflow đọc <code>id</code>, cập nhật dòng Sheet sang <code>approved</code> hoặc <code>needs_fix</code>.</li>
  <li>Kiểm: <code>id</code> không tồn tại hoặc bài không ở <code>pending_review</code> thì trả lỗi, không cập nhật.</li>
</ol>
`,
      mistakes: [
        "Dùng URL thử cho nút bấm thật; ngừng hoạt động khi không còn ở chế độ nghe thử.",
        "Webhook không xác thực nên ai biết URL cũng gửi được lệnh \"duyệt\".",
        "Dán token vào ô header của HTTP Request thay vì dùng Credentials.",
        "Không kiểm trạng thái hiện tại của bài trước khi đổi, dẫn đến duyệt hai lần hoặc duyệt bài đã đăng.",
        "Quên bỏ ghim dữ liệu mẫu nên workflow chạy thật vẫn dùng dữ liệu cũ."
      ],
      quiz: [
        { q: "URL production của Webhook được đăng ký khi nào?", options: ["Khi bấm Listen for Test Event", "Khi publish workflow", "Khi mở n8n", "Luôn có sẵn"], answer: 1, explain: "URL thử đăng ký khi nghe thử; URL production khi publish." },
        { q: "Cách gửi file ảnh trong HTTP Request theo tài liệu n8n?", options: ["Chỉ dán link", "Form-Data với kiểu n8n Binary File", "Không gửi được", "Chỉ qua Code node"], answer: 1, explain: "Hoặc gửi cả file làm body bằng n8n Binary File." },
        { q: "Nên làm gì với token của dịch vụ khi dùng HTTP Request?", options: ["Dán vào ô header", "Dùng Credentials (ưu tiên Predefined Credential Type)", "Ghi vào tên node", "Gửi qua email"], answer: 1, explain: "Credentials được n8n lưu riêng khỏi workflow." }
      ]
    },

    /* ---------------------------------------------------------------- C8.3 */
    {
      id: "c8-3",
      keypoints: [
        "Bước AI trong workflow nên nhận đầu vào cố định (chủ đề, phiếu thương hiệu, độ dài) và trả đầu ra có cấu trúc (JSON: tiêu đề, nội dung, hashtag, mô tả ảnh).",
        "API tạo ảnh của các nhà cung cấp lớn trả ảnh dưới dạng chuỗi base64; trong n8n dùng Convert to File (Move Base64 String to File) để đổi thành file nhị phân.",
        "Ảnh do Gemini tạo có watermark SynthID; một số API ảnh có thể yêu cầu xác minh tổ chức trước khi dùng. Đọc điều khoản và đặt chính sách gắn nhãn ảnh AI.",
        "Tên model, giá và giới hạn đổi thường xuyên: đặt tên model vào một chỗ cấu hình, không rải trong nhiều node.",
        "AI không được bịa giá, khuyến mãi, đánh giá, cam kết: dữ kiện thật đưa vào qua phiếu thông tin, bước duyệt kiểm lại."
      ],
      title: "Tạo bài và ảnh bằng AI trong workflow",
      minutes: 30,
      level: "Practical",
      prereq: ["c8-2", "c0-7", "a3-2"],
      sources: ["claude-so", "n8n-convert", "gemini-img", "openai-img"],
      problem: "Chặng 2 và 3 của workflow (C8.1) cần AI viết nháp và tạo ảnh. Nếu chỉ \"gọi AI rồi dán kết quả\", bạn sẽ nhận văn bản dài ngắn tùy hứng, ảnh nằm trong chuỗi chữ khó hiểu và đôi khi cả thông tin bịa. Bài này dạy cách đưa AI vào luồng có kiểm soát.",
      concepts: [
        { term: "Prompt template", vi: "Mẫu câu lệnh", def: "Câu lệnh có chỗ trống điền từ dữ liệu: chủ đề, thương hiệu, độ dài." },
        { term: "Structured output", vi: "Đầu ra có cấu trúc", def: "Ép AI trả JSON đúng schema để node sau đọc bằng máy." },
        { term: "Base64", vi: "Mã hóa nhị phân thành chữ", def: "Cách biến file ảnh thành chuỗi chữ để truyền trong JSON." },
        { term: "Watermark (SynthID)", vi: "Dấu chìm", def: "Dấu ẩn đánh dấu ảnh do AI tạo." },
        { term: "Brand brief", vi: "Phiếu thông tin thương hiệu", def: "Tài liệu dữ kiện thật: giọng văn, sản phẩm, giá, điều không được nói." }
      ],
      body: `
<p>Nghĩ về AI trong workflow như <strong>một cộng tác viên làm theo biểu mẫu</strong>: bạn đưa tờ yêu cầu có các ô cố định, họ trả lại tờ kết quả cũng có các ô cố định. Nếu để họ viết tự do, tờ trả về mỗi lần một kiểu và máy phía sau không đọc được.</p>

<h3>Chặng tạo bài</h3>
<ol>
  <li><strong>Đầu vào cố định:</strong> chủ đề, mục tiêu bài (giới thiệu hàng, khuyến mãi, hậu trường), độ dài, và <strong>phiếu thông tin thương hiệu</strong> chứa dữ kiện thật.</li>
  <li><strong>Đầu ra có cấu trúc:</strong> yêu cầu JSON gồm <code>noi_dung</code>, <code>hashtag</code>, <code>mo_ta_anh</code>. Với Claude, tính năng structured outputs đảm bảo JSON hợp lệ, đúng kiểu và đủ trường bắt buộc, nhưng vẫn phải xử lý trường hợp model từ chối hoặc bị cắt do hết giới hạn token [[claude-so]] (xem thêm C0.7).</li>
  <li><strong>Kiểm bằng code:</strong> độ dài, không chứa số giá nếu phiếu không cho phép, không có từ cấm. Không đạt thì đánh dấu <code>needs_fix</code>.</li>
</ol>

<h3>Chặng tạo ảnh</h3>
<ul>
  <li>Dùng <code>mo_ta_anh</code> làm câu lệnh cho API tạo ảnh. Tài liệu của Google cho biết ảnh trả về dạng base64 và mọi ảnh tạo ra đều có watermark SynthID [[gemini-img]]. Tài liệu của OpenAI cũng cho biết ảnh trả về dạng base64 và ghi rằng có thể cần hoàn tất xác minh tổ chức (API Organization Verification) trước khi dùng một số model ảnh [[openai-img]].</li>
  <li>Trong n8n, đổi base64 thành file bằng <strong>Convert to File</strong>, thao tác <strong>Move Base64 String to File</strong>: nhập tên trường chứa chuỗi base64, đặt tên file và MIME type [[n8n-convert]].</li>
  <li>Lưu file vào nơi có link ổn định (Drive, storage) rồi ghi link vào cột <code>anh_url</code>; link này được dùng ở chặng duyệt và chặng đăng.</li>
</ul>

<div class="practice">
<h4>Quy tắc an toàn cho nội dung AI</h4>
<ul>
  <li><strong>AI không có quyền bịa dữ kiện.</strong> Giá, khuyến mãi, giờ mở cửa, đánh giá khách hàng chỉ lấy từ phiếu thông tin; thiếu thì để trống, không để AI điền.</li>
  <li><strong>Ảnh sản phẩm thật ưu tiên hơn ảnh AI</strong> với nông sản và món ăn: khách mua đúng thứ họ thấy. Ảnh AI hợp cho nền, minh họa, banner.</li>
  <li><strong>Đặt trần chi phí:</strong> giới hạn số bài và số ảnh tạo mỗi ngày trong workflow; gặp trần thì dừng và báo.</li>
  <li><strong>Không gửi dữ liệu thật chưa ẩn danh</strong> (tên khách, số điện thoại) vào câu lệnh.</li>
</ul>
</div>
`,
      example: `
<p><strong>Mẫu câu lệnh tạo bài (rút gọn)</strong></p>
<pre>Bạn là người viết nội dung cho [THƯƠNG HIỆU].
Dữ kiện được phép dùng: [DÁN PHIẾU THÔNG TIN].
Chủ đề: [CHỦ ĐỀ]. Mục tiêu: [MỤC TIÊU]. Tối đa [N] từ.
Không được: bịa giá, khuyến mãi, đánh giá, cam kết ngoài dữ kiện trên.
Trả về JSON: noi_dung, hashtag (tối đa 5), mo_ta_anh (1 câu, tiếng Anh).</pre>
<p>Nối thêm một node Code kiểm độ dài và từ cấm; sau đó mới ghi nháp vào Sheet với trạng thái <code>draft</code>.</p>
`,
      mistakes: [
        "Để AI viết tự do rồi cắt chữ bằng tay thay vì ép JSON.",
        "Cho AI tự điền giá hoặc khuyến mãi khi phiếu thông tin không có.",
        "Rải tên model trong nhiều node; đổi model phải sửa mười chỗ.",
        "Không đặt trần số lần gọi nên một lỗi lặp làm tốn tiền cả ngày.",
        "Dùng ảnh AI thay ảnh sản phẩm thật cho hàng bán trực tiếp."
      ],
      quiz: [
        { q: "API tạo ảnh trả ảnh ở dạng nào theo tài liệu Google và OpenAI?", options: ["Chỉ link công khai", "Chuỗi base64", "File PDF", "Không trả về"], answer: 1, explain: "Phải giải mã base64 và ghi thành file." },
        { q: "Node nào của n8n đổi chuỗi base64 thành file?", options: ["Wait", "Convert to File (Move Base64 String to File)", "Webhook", "Error Trigger"], answer: 1, explain: "Nhập tên trường chứa base64, tên file và MIME type." },
        { q: "Dữ kiện như giá và khuyến mãi nên đến từ đâu?", options: ["AI tự nghĩ", "Phiếu thông tin thương hiệu do người nhập", "Từ bài viết cũ của đối thủ", "Ngẫu nhiên"], answer: 1, explain: "AI không được bịa dữ kiện; người duyệt kiểm lại." }
      ]
    },

    /* ---------------------------------------------------------------- C8.4 */
    {
      id: "c8-4",
      keypoints: [
        "Để đăng lên Page qua API cần: một Page, tài khoản có quyền tạo nội dung (task CREATE_CONTENT) trên Page, và Page access token.",
        "Các quyền (permission) thường dùng để đăng bài gồm pages_manage_posts và pages_show_list; đăng bài kèm ảnh còn cần các quyền liên quan nội dung Page.",
        "Lên lịch: POST tới /page_id/feed với published=false và scheduled_publish_time trong khoảng 10 phút đến 30 ngày kể từ lúc gọi API.",
        "Đăng ảnh: POST tới /page_id/photos với tham số url; kết quả trả về id ảnh và post_id.",
        "Ứng dụng chỉ sửa được bài do chính nó tạo. App ở chế độ Live chỉ dùng được các quyền đã được duyệt. Thử trên Page thử trước."
      ],
      title: "Đăng và lên lịch bài Facebook qua Graph API",
      minutes: 30,
      level: "Practical",
      prereq: ["c8-2", "b7-3"],
      sources: ["fb-start", "fb-posts", "fb-app", "fb-review", "n8n-fbgraph"],
      problem: "Chặng 5 của workflow là chặng đụng tới \"đời thật\": bài lên Page của doanh nghiệp. Phần khó không nằm ở n8n mà ở phía Meta: quyền, token, chế độ ứng dụng, duyệt. Bài này giúp bạn biết cần chuẩn bị gì trước khi kéo node.",
      concepts: [
        { term: "Graph API", vi: "API đồ thị của Meta", def: "Giao diện để đọc và ghi dữ liệu Facebook như Page, bài đăng, ảnh." },
        { term: "Page access token", vi: "Mã truy cập của Page", def: "Chuỗi bí mật cho phép ứng dụng hành động thay mặt một Page." },
        { term: "Permission", vi: "Quyền", def: "Phạm vi ứng dụng xin, ví dụ pages_manage_posts để đăng bài." },
        { term: "Dev mode / Live mode", vi: "Chế độ phát triển / chạy thật", def: "App ở Live chỉ dùng được quyền đã được duyệt." },
        { term: "App Review", vi: "Duyệt ứng dụng", def: "Quy trình Meta xét ứng dụng và quyền mà nó xin." }
      ],
      body: `
<p>Đăng bài qua API giống <strong>nhờ một người giao hàng có giấy ủy quyền</strong> đi nộp hồ sơ: bạn phải có giấy ủy quyền đúng loại (token), ghi đúng việc được làm (permission), và nơi nhận (Meta) có thể kiểm tra giấy tờ (App Review) nếu người giao là người ngoài.</p>

<h3>Chuẩn bị</h3>
<p>Theo tài liệu Pages API [[fb-start]]:</p>
<ul>
  <li>Cần một Facebook Page (Page chưa publish cũng được) mà người dùng có task <code>CREATE_CONTENT</code>.</li>
  <li>Cần <strong>Page access token</strong>; bước lấy token trả về token ngắn hạn cho từng Page bạn quản lý.</li>
  <li>Các quyền liệt kê trong trang này gồm <code>pages_manage_metadata</code>, <code>pages_manage_posts</code>, <code>pages_manage_read_engagement</code> và <code>pages_show_list</code>. Tài liệu về bài đăng còn nhắc <code>pages_read_engagement</code> và <code>pages_manage_engagement</code> [[fb-posts]]. Đối chiếu bản mới nhất khi làm thật vì danh sách có thể đổi.</li>
  <li>Khi thử, có thể truyền <code>access_token</code> như tham số; trong ứng dụng thật, tài liệu khuyên dùng lớp access token [[fb-start]].</li>
</ul>

<h3>Lên lịch và đăng ảnh</h3>
<p>Theo tài liệu về bài đăng [[fb-posts]]:</p>
<ul>
  <li><strong>Lên lịch:</strong> POST tới <code>/page_id/feed</code> với <code>message</code>, <code>published</code> đặt là <code>"false"</code> và <code>scheduled_publish_time</code> (UNIX timestamp giây, chuỗi ISO 8601...). Thời điểm đăng phải nằm giữa 10 phút và 30 ngày kể từ lúc gọi API. Nếu dùng chuỗi tương đối như <code>+2 weeks</code>, đọc lại bài để xác nhận thời gian thật.</li>
  <li><strong>Ảnh:</strong> POST tới <code>/page_id/photos</code> với <code>url</code> trỏ tới ảnh; phản hồi gồm <code>id</code> ảnh và <code>post_id</code>.</li>
  <li>Tài liệu này không mô tả việc gắn ảnh vào bài chữ qua <code>/feed</code>. Cách làm đã được kiểm chứng là dùng <code>/photos</code> với <code>url</code>. Muốn cách khác thì phải tra thêm tài liệu tham chiếu của Photo và Feed.</li>
  <li>Ứng dụng chỉ cập nhật được bài do chính nó tạo.</li>
</ul>

<h3>Ứng dụng, chế độ Live và duyệt</h3>
<ul>
  <li>Use case \"Manage everything on your Page\" thêm sẵn <code>business_management</code>, <code>pages_show_list</code> và <code>public_profile</code>; cần thử từng use case trước khi gửi App Review [[fb-app]].</li>
  <li>Ứng dụng ở chế độ Live chỉ yêu cầu được các quyền đã duyệt, và hạn chế này áp dụng cho cả người có vai trò trong app [[fb-review]]. Meta có thể yêu cầu xác minh doanh nghiệp (business verification) trong quy trình [[fb-review]].</li>
  <li>Trang hướng dẫn không nói rõ app dùng cho chính Page của bạn có phải qua duyệt hay không. <strong>Đây là câu cần kiểm chứng trực tiếp trong bảng điều khiển ứng dụng của bạn</strong> trước khi hứa tiến độ với khách.</li>
</ul>

<h3>Dùng node nào trong n8n</h3>
<p>n8n có node <strong>Facebook Graph API</strong>: chọn phương thức GET, POST, DELETE, phiên bản Graph API, \"Node\" (ví dụ page ID kèm <code>/feed</code>), và có tùy chọn gửi file nhị phân [[n8n-fbgraph]]. Nếu cần kiểm soát hoàn toàn, dùng HTTP Request (C8.2).</p>

<div class="practice">
<h4>Thứ tự an toàn</h4>
<ol>
  <li>Tạo <strong>một Page thử</strong> (Page riêng, không phải Page bán hàng) để thử mọi lệnh.</li>
  <li>Luôn <strong>lên lịch</strong> tối thiểu 10 phút thay vì đăng ngay; có thời gian hủy khi phát hiện sai.</li>
  <li>Lưu <code>post_id</code> trả về vào Sheet ngay lập tức; mất ID là mất khả năng đối soát.</li>
  <li>Chỉ chuyển sang Page thật khi chạy thử xong một tuần không lỗi.</li>
</ol>
</div>
`,
      example: `
<p><strong>Gọi lên lịch (minh họa cấu trúc, không dùng khóa thật)</strong></p>
<pre>POST https://graph.facebook.com/{phiên_bản}/{PAGE_ID}/feed
message=[nội dung đã duyệt]
published=false
scheduled_publish_time=[UNIX timestamp, ≥ 10 phút và ≤ 30 ngày sau]
access_token=[Page access token — lấy từ Credentials, không viết vào workflow]</pre>
<p>Sau khi gọi: đọc <code>id</code> trong phản hồi, ghi vào cột <code>fb_post_id</code>, đổi trạng thái sang <code>scheduled</code>. Nếu phản hồi lỗi, ghi nguyên văn lỗi vào cột <code>loi</code> và đổi sang <code>failed</code>.</p>
`,
      mistakes: [
        "Thử thẳng trên Page bán hàng và đăng nhầm bài nháp.",
        "Đặt thời gian lên lịch sớm hơn 10 phút nên API từ chối.",
        "Không lưu post_id nên không biết bài nào đã lên lịch, chạy lại thì đăng trùng.",
        "Tin rằng \"có token là đủ\"; quên rằng token hết hạn và quyền đổi theo thời gian.",
        "Hứa với khách tiến độ trong khi chưa biết app có cần qua duyệt hay không."
      ],
      quiz: [
        { q: "Muốn lên lịch bài, tham số published đặt giá trị gì?", options: ["true", "\"false\"", "Để trống", "schedule"], answer: 1, explain: "Mặc định là đăng ngay; đặt false kèm scheduled_publish_time để lên lịch." },
        { q: "Khoảng thời gian cho phép của scheduled_publish_time?", options: ["Bất kỳ", "10 phút đến 30 ngày kể từ lúc gọi API", "Chỉ trong 1 giờ", "Từ 1 tháng đến 1 năm"], answer: 1, explain: "Theo tài liệu Pages API." },
        { q: "Nơi an toàn để chạy thử đầu tiên là?", options: ["Page bán hàng", "Một Page thử riêng", "Trang cá nhân của giám đốc", "Không cần thử"], answer: 1, explain: "Page thử giúp sai không ảnh hưởng khách." }
      ]
    },

    /* ---------------------------------------------------------------- C8.5 */
    {
      id: "c8-5",
      keypoints: [
        "Chặng duyệt dùng node Wait: workflow tạm dừng và chỉ chạy tiếp khi nhận được lời gọi từ bên ngoài (webhook hoặc form).",
        "Trong Wait node, biểu thức $execution.resumeUrl cho địa chỉ để đánh thức đúng lượt chạy; gắn nó vào link Duyệt và link Sửa gửi cho người.",
        "Người duyệt cần thấy đủ: nội dung bài, ảnh, giờ dự kiến đăng; chỉ có hai nút rõ ràng: Duyệt, Cần sửa.",
        "Đặt hạn chờ: quá hạn thì không tự đăng, mà nhắc người hoặc đánh dấu hết hạn.",
        "Cách đơn giản hơn: không dừng workflow, chỉ cập nhật cột trạng thái trong Sheet và để workflow đăng quét các dòng approved theo lịch."
      ],
      title: "Chặng người duyệt: Wait node và cổng phê duyệt",
      minutes: 25,
      level: "Practical",
      prereq: ["c8-2", "c8-3"],
      sources: ["n8n-wait", "n8n-webhook"],
      problem: "Quy tắc của dự án marketing: mọi bài AI tạo phải qua người duyệt trước khi lên lịch. Bài này biến quy tắc đó thành một chặng trong workflow, thay vì một lời nhắc dễ quên.",
      concepts: [
        { term: "Wait node", vi: "Node chờ", def: "Tạm dừng một lượt chạy cho đến khi có sự kiện hoặc hết thời gian." },
        { term: "Resume URL", vi: "Địa chỉ đánh thức", def: "URL riêng cho từng lượt chạy; gọi vào là lượt đó chạy tiếp." },
        { term: "Approval gate", vi: "Cổng phê duyệt", def: "Điểm bắt buộc có quyết định của người mới đi tiếp." },
        { term: "Timeout", vi: "Hạn chờ", def: "Thời gian tối đa chờ trước khi chuyển sang nhánh xử lý khác." },
        { term: "Polling", vi: "Quét định kỳ", def: "Cứ mỗi khoảng thời gian lại kiểm tra dữ liệu, thay vì chờ được gọi." }
      ],
      body: `
<p>Cổng duyệt giống <strong>chốt kiểm tra ở cổng ra của kho</strong>: hàng đã đóng xong nhưng chưa ai được chở đi nếu thủ kho chưa ký. Workflow dừng ở chốt và chỉ đi tiếp khi có chữ ký.</p>

<h3>Cách 1: Wait node (dừng rồi chạy tiếp)</h3>
<p>Theo tài liệu n8n [[n8n-wait]]:</p>
<ul>
  <li>Wait node tạm dừng workflow; có các chế độ chờ theo thời gian, đến một thời điểm, <strong>khi nhận webhook</strong> hoặc <strong>khi gửi form</strong>.</li>
  <li>Ở chế độ webhook, workflow chạy tiếp khi địa chỉ đánh thức nhận được lời gọi. Địa chỉ này lấy bằng biểu thức <code>$execution.resumeUrl</code>; bạn đặt nó vào link gửi cho người duyệt.</li>
  <li>Có thể đặt hạn chờ; hết hạn thì workflow chạy tiếp theo nhánh còn lại. Chi tiết tên tùy chọn trong phiên bản của bạn: <strong>xem trong editor</strong>.</li>
</ul>

<h3>Cách 2: cập nhật Sheet (đơn giản và bền hơn)</h3>
<ol>
  <li>Workflow B gửi bài cho người (Zalo, email hoặc chính Sheet) và đổi trạng thái thành <code>pending_review</code>, rồi kết thúc.</li>
  <li>Người duyệt đổi cột <code>trang_thai</code> thành <code>approved</code> hoặc <code>needs_fix</code> (hoặc bấm nút gọi webhook làm việc đó, xem C8.2).</li>
  <li>Workflow C chạy theo lịch, quét các dòng <code>approved</code> chưa có <code>fb_post_id</code> và đăng.</li>
</ol>

<div class="practice">
<h4>Chọn cách nào?</h4>
<p>Với 1 người duyệt và vài bài mỗi ngày, <strong>Cách 2</strong> dễ hiểu và dễ gỡ lỗi: trạng thái nằm trong Sheet nhìn thấy ngay, không có lượt chạy \"treo\" chờ trong n8n. Wait node phù hợp khi cần phản hồi tức thì và luồng gọn. Dù cách nào, ba điều bắt buộc: (1) người duyệt thấy đủ nội dung + ảnh + giờ đăng, (2) có hạn chờ, (3) chỉ người có quyền mới bấm được nút duyệt.</p>
</div>
`,
      example: `
<p><strong>Tin nhắn gửi người duyệt (mẫu)</strong></p>
<pre>[CHỜ DUYỆT] Bài #[id] — dự kiến đăng [giờ]
[nội dung]
Ảnh: [anh_url]
✅ Duyệt: [link]   ✏️ Cần sửa: [link]
Quá [N] giờ không duyệt, bài sẽ bị hoãn (không tự đăng).</pre>
<p>Kiểm: bấm \"Duyệt\" hai lần, bài vẫn chỉ lên lịch một lần (dựa vào <code>fb_post_id</code>).</p>
`,
      mistakes: [
        "Hết hạn chờ thì tự động đăng \"cho kịp lịch\"; sai tinh thần cổng duyệt.",
        "Người duyệt chỉ nhận chữ, không thấy ảnh.",
        "Link duyệt không giới hạn người bấm nên ai có link cũng duyệt được.",
        "Để hàng chục lượt chạy treo chờ mà không biết, rồi mất khi khởi động lại.",
        "Không kiểm trạng thái hiện tại nên bấm Duyệt trên bài đã đăng vẫn chạy."
      ],
      quiz: [
        { q: "Biểu thức nào cho địa chỉ đánh thức lượt chạy đang chờ?", options: ["$execution.resumeUrl", "$json.url", "$env.token", "$workflow.id"], answer: 0, explain: "Theo tài liệu Wait node của n8n." },
        { q: "Hết hạn chờ duyệt, workflow nên làm gì?", options: ["Tự đăng", "Hoãn và nhắc người", "Xóa bài", "Gọi AI duyệt thay"], answer: 1, explain: "Cổng duyệt không có đường tắt." },
        { q: "Vì sao Cách 2 (cập nhật Sheet) hợp với đội nhỏ?", options: ["Nhanh hơn mọi cách", "Trạng thái nhìn thấy ngay và không có lượt chạy treo", "Không cần Sheet", "Không cần người duyệt"], answer: 1, explain: "Dễ hiểu và dễ gỡ lỗi." }
      ]
    },

    /* ---------------------------------------------------------------- C8.6 */
    {
      id: "c8-6",
      keypoints: [
        "Mọi workflow chạy thật cần một error workflow: khởi đầu bằng Error Trigger, gửi thông báo cho người phụ trách khi có lượt chạy lỗi.",
        "Muốn chủ động báo lỗi theo logic của mình (ví dụ bài vượt độ dài) dùng node Stop and Error.",
        "Error workflow chỉ chạy tự động với lượt chạy ở chế độ production; chạy tay khi thử thì không kích hoạt.",
        "Lỗi tạm thời (mạng, giới hạn gọi) thì thử lại; lỗi do dữ liệu hoặc quyền thì không thử lại mà báo người.",
        "Chống đăng trùng: kiểm fb_post_id trước khi gọi API và ghi lại ngay sau khi gọi thành công."
      ],
      title: "Xử lý lỗi, thử lại, chống trùng và nhật ký",
      minutes: 30,
      level: "Practical",
      prereq: ["c8-4", "c8-5", "a3-3"],
      sources: ["n8n-errors", "n8n-errtrigger", "make-errors"],
      problem: "Workflow \"chạy được\" khác workflow \"chạy tin cậy\". Token hết hạn, API quá tải, ảnh không tải được, AI trả sai định dạng: đều sẽ xảy ra. Điều quyết định là bạn biết ngay hay một tuần sau khách mới nói \"sao Page im ắng\".",
      concepts: [
        { term: "Error workflow", vi: "Workflow xử lý lỗi", def: "Workflow riêng chạy khi một workflow khác lỗi." },
        { term: "Retry", vi: "Thử lại", def: "Gọi lại bước vừa lỗi sau một khoảng chờ." },
        { term: "Idempotency", vi: "Chạy lại không trùng", def: "Thử lại bao nhiêu lần cũng không tạo hai bài." },
        { term: "Dead letter", vi: "Hàng chờ lỗi", def: "Nơi giữ dòng không xử lý được để người xem sau." },
        { term: "Log", vi: "Nhật ký", def: "Bản ghi ai/cái gì/lúc nào/kết quả; phục vụ tra lại." }
      ],
      body: `
<p>Nghĩ về báo lỗi như <strong>chuông báo cháy</strong>: bạn không muốn nó tắt, và cũng không muốn nó réo mỗi lần nấu ăn. Phải có chuông và phải biết lỗi nào đáng réo.</p>

<h3>n8n</h3>
<ul>
  <li><strong>Error workflow:</strong> theo tài liệu n8n, bạn tạo một workflow bắt đầu bằng <strong>Error Trigger</strong>, sau đó chọn nó làm error workflow trong cài đặt workflow cần giám sát [[n8n-errors]]. Một error workflow có thể dùng chung cho nhiều workflow.</li>
  <li><strong>Lưu ý quan trọng:</strong> tài liệu Error Trigger nêu rằng nó chỉ kích hoạt khi lượt chạy tự động bị lỗi; chạy tay trong editor thì không kích hoạt [[n8n-errtrigger]]. Vì vậy muốn thử, hãy bật workflow thật ở môi trường thử.</li>
  <li><strong>Stop and Error:</strong> node cho phép chủ động làm lượt chạy lỗi với thông báo riêng, kích hoạt error workflow [[n8n-errors]].</li>
  <li>Chi tiết cài đặt thử lại cho từng node (Retry On Fail, On Error): tài liệu bạn đã đọc không nêu, nên <strong>xem trực tiếp trong tab Settings của node</strong> ở phiên bản bạn dùng.</li>
</ul>

<h3>Make (để so sánh)</h3>
<p>Make có cơ chế <strong>error handler</strong> gắn vào module; tài liệu liệt kê các hướng xử lý như bỏ qua, thử lại, tiếp tục với giá trị thay thế, và commit hoặc rollback [[make-errors]]. Tên chính xác trong giao diện có thể khác tên trong trang tài liệu (ví dụ Ignore, Break): xem trong scenario của bạn.</p>

<div class="practice">
<h4>Bộ ba chống sự cố cho workflow marketing</h4>
<ol>
  <li><strong>Phân loại lỗi:</strong> tạm thời (mạng, quá tải) → thử lại tối đa 2–3 lần có chờ; vĩnh viễn (token hết hạn, thiếu quyền, bài sai định dạng) → dừng, ghi lỗi, báo người.</li>
  <li><strong>Chống trùng:</strong> trước khi gọi API đăng, đọc dòng và kiểm <code>fb_post_id</code> trống; ngay sau khi nhận ID, ghi vào Sheet. Nếu lỗi xảy ra giữa chừng, đối chiếu thủ công trước khi chạy lại.</li>
  <li><strong>Nhật ký:</strong> mỗi lượt chạy ghi một dòng: thời gian, id bài, bước, kết quả, lỗi. Đây cũng là bằng chứng \"ai làm gì, lúc nào\" theo nguyên tắc dấu vết.</li>
</ol>
<p>Báo lỗi gửi vào nơi bạn <strong>thật sự đọc hằng ngày</strong> (Zalo, email); đặt tên workflow trong tin để biết ngay lỗi từ đâu.</p>
</div>
`,
      example: `
<p><strong>Dựng error workflow tối thiểu (20 phút)</strong></p>
<ol>
  <li>Tạo workflow mới \"Báo lỗi chung\": Error Trigger → một node gửi tin (email hoặc kênh nhắn tin bạn dùng).</li>
  <li>Nội dung tin: tên workflow, tên node lỗi, thông điệp lỗi, link xem lượt chạy.</li>
  <li>Trong workflow \"Đăng và lên lịch\" chọn nó làm error workflow.</li>
  <li>Thử: tạm đổi token sai, bật workflow, để đến lịch chạy; xác nhận nhận được tin. Trả token đúng.</li>
</ol>
`,
      mistakes: [
        "Thử error workflow bằng chạy tay trong editor rồi tưởng nó hỏng.",
        "Thử lại mọi lỗi kể cả lỗi quyền, tạo hàng chục lời gọi vô ích.",
        "Không ghi ID sau khi đăng nên lần chạy lại đăng trùng.",
        "Thông báo lỗi gửi vào kênh không ai đọc.",
        "Không có nhật ký nên không trả lời được \"bài này đăng lúc nào, do lượt chạy nào\"."
      ],
      quiz: [
        { q: "Error workflow của n8n bắt đầu bằng node nào?", options: ["Webhook", "Error Trigger", "Wait", "Merge"], answer: 1, explain: "Rồi chọn nó trong cài đặt workflow cần giám sát." },
        { q: "Vì sao thử error workflow bằng chạy tay không thấy kích hoạt?", options: ["Do lỗi mạng", "Nó chỉ kích hoạt với lượt chạy tự động bị lỗi", "Do thiếu credential", "Do Sheet"], answer: 1, explain: "Theo tài liệu Error Trigger." },
        { q: "Lỗi nào KHÔNG nên thử lại tự động?", options: ["Hết thời gian chờ mạng", "Token hết hạn hoặc thiếu quyền", "Dịch vụ trả 'quá tải tạm thời'", "Kết nối bị ngắt"], answer: 1, explain: "Lỗi vĩnh viễn cần người xử lý." }
      ]
    },

    /* ---------------------------------------------------------------- C8.7 */
    {
      id: "c8-7",
      keypoints: [
        "Make tính tiền theo operation (mỗi lần một module chạy); n8n Cloud và self-host có mô hình riêng, tra bảng giá chính thức khi quyết định.",
        "Webhook của Make có hàng đợi và giới hạn; dữ liệu vượt giới hạn có thể bị từ chối, nên đọc trang Webhooks trước khi thiết kế.",
        "Make mạnh ở giao diện kéo thả, nhiều kết nối sẵn; n8n mạnh ở tùy biến, có thể self-host, nhưng bạn tự chịu vận hành.",
        "Self-host nghĩa là bạn chịu trách nhiệm bảo mật, sao lưu, cập nhật; đã học điều kiện giấy phép ở A2.4.",
        "Chọn công cụ theo 4 câu hỏi: ai bảo trì, dữ liệu nhạy cảm đến đâu, quy mô chạy bao nhiêu, tiền nằm ở đâu."
      ],
      title: "Make hay n8n: chọn công cụ cho từng việc",
      minutes: 25,
      level: "Practical",
      prereq: ["c8-1", "a2-4"],
      sources: ["n8n-choose", "make-ops", "make-webhooks", "make-errors"],
      problem: "Khách hoặc bạn bè thường hỏi \"dùng Make hay n8n?\". Câu trả lời đúng là \"tùy bốn thứ\". Bài này cho bạn khung so sánh có nguồn, không phải kết luận cố định.",
      concepts: [
        { term: "Operation", vi: "Lượt thao tác", def: "Đơn vị tính của Make: mỗi module chạy một lần tính một operation." },
        { term: "Scenario", vi: "Kịch bản (Make)", def: "Tương đương workflow trong n8n." },
        { term: "Self-host", vi: "Tự đặt máy chủ", def: "Tự cài và vận hành phần mềm trên máy chủ của mình." },
        { term: "Vendor lock-in", vi: "Bị khóa nhà cung cấp", def: "Khó chuyển đi vì dữ liệu và logic nằm ở nền tảng đó." },
        { term: "TCO", vi: "Tổng chi phí sở hữu", def: "Cả tiền gói, thời gian vận hành và rủi ro." }
      ],
      body: `
<p>Make và n8n giống <strong>thuê căn hộ có sẵn đồ</strong> và <strong>mua nhà tự sửa</strong>: căn hộ vào ở ngay nhưng theo quy định chủ nhà; nhà tự sửa thoải mái nhưng bạn lo điện nước, mái nhà.</p>

<h3>So sánh theo nguồn đã kiểm chứng</h3>
<div class="table-wrap"><table>
<thead><tr><th>Tiêu chí</th><th>n8n</th><th>Make</th></tr></thead>
<tbody>
<tr><td>Cách tính</td><td>Tùy gói Cloud hoặc self-host; xem trang chọn n8n [[n8n-choose]]</td><td>Theo operation: mỗi module chạy một lần tính một operation [[make-ops]]</td></tr>
<tr><td>Nhận webhook</td><td>Webhook node, URL thử và production [[n8n-webhook]]</td><td>Custom webhook có hàng đợi và giới hạn riêng [[make-webhooks]]</td></tr>
<tr><td>Xử lý lỗi</td><td>Error workflow + Error Trigger [[n8n-errors]]</td><td>Error handler gắn từng module [[make-errors]]</td></tr>
<tr><td>Vận hành</td><td>Cloud do n8n lo; self-host do bạn lo</td><td>Nền tảng đám mây do Make vận hành</td></tr>
</tbody></table></div>

<p><strong>Giá, số operation và giới hạn của từng gói thay đổi.</strong> Không dùng bảng giá từ bài viết hay video cũ; mở trang giá chính thức vào ngày quyết định.</p>

<h3>Bốn câu hỏi chọn công cụ</h3>
<ol>
  <li><strong>Ai bảo trì sau khi bàn giao?</strong> Người không rành kỹ thuật thường hợp công cụ có giao diện đơn giản, hỗ trợ đầy đủ.</li>
  <li><strong>Dữ liệu nhạy cảm đến đâu?</strong> Dữ liệu khách, công nợ: cân nhắc self-host hoặc không đưa qua nền tảng ngoài; xem lại A2.4 về giấy phép khi dùng cho khách.</li>
  <li><strong>Chạy bao nhiêu lần mỗi ngày?</strong> Tính số bước trung bình × số lượt chạy; ước lượng chi phí theo mô hình tính tiền của gói.</li>
  <li><strong>Có cần tùy biến sâu không?</strong> Cần code, xử lý dữ liệu phức tạp thì n8n thường linh hoạt hơn; cần nối nhanh vài dịch vụ phổ biến thì Make gọn.</li>
</ol>

<div class="practice">
<h4>Lời khuyên thực tế cho dự án 2</h4>
<p>Marketing Facebook MVP chạy vài bài mỗi ngày, ít dữ liệu nhạy cảm: <strong>chọn một công cụ và đi hết một vòng</strong> (tạo, duyệt, lên lịch, nhật ký) trước khi so sánh thêm. Đổi công cụ giữa chừng tốn hơn chênh lệch giá. Khi nhận việc freelance, hỏi khách đã dùng gì rồi; đa số muốn bạn làm trên công cụ họ đang trả tiền.</p>
</div>
`,
      example: `
<p><strong>Phiếu chọn công cụ (10 phút)</strong></p>
<pre>Việc: [tên workflow]
Số lượt chạy/ngày: [x]   Số bước/lượt: [y]   → ~[x·y] thao tác/ngày
Dữ liệu nhạy cảm: [có/không — loại gì]
Người bảo trì: [ai]   Ngân sách/tháng: [z]
Chọn: [Make / n8n Cloud / n8n self-host]   Lý do: [1 câu]
Đã kiểm trang giá ngày: [dd/mm/yyyy]</pre>
`,
      mistakes: [
        "Chọn theo video so sánh cũ mà không kiểm giá hiện tại.",
        "Self-host chỉ vì \"rẻ\" mà không tính công bảo mật và sao lưu.",
        "Dùng một scenario với vòng lặp lớn nên số operation tăng vọt.",
        "Chuyển công cụ giữa chừng thay vì hoàn thành vòng đầu.",
        "Đưa dữ liệu khách thật vào nền tảng mà chưa cân nhắc rủi ro."
      ],
      quiz: [
        { q: "Make tính phí theo đơn vị nào?", options: ["Số workflow", "Operation (mỗi module chạy một lần)", "Số người dùng duy nhất", "Số ảnh"], answer: 1, explain: "Theo trang Operations của Make." },
        { q: "Nguồn nào dùng để quyết định giá khi chọn công cụ?", options: ["Video cũ", "Trang giá chính thức vào ngày quyết định", "Bài đăng diễn đàn", "Trí nhớ"], answer: 1, explain: "Giá và giới hạn thay đổi." },
        { q: "Khách đã dùng sẵn một công cụ trả phí thì thường nên?", options: ["Ép đổi sang công cụ bạn quen", "Làm trên công cụ khách đang dùng", "Bỏ dự án", "Chọn ngẫu nhiên"], answer: 1, explain: "Giảm chi phí chuyển đổi cho khách." }
      ]
    },

    /* ---------------------------------------------------------------- C8.8 */
    {
      id: "c8-8",
      keypoints: [
        "Dự án thực hành: dựng workflow marketing đầy đủ trên Page thử, 3 bài, đi từ lịch đăng đến bài lên lịch, chỉ dùng dữ liệu giả.",
        "Làm theo 5 buổi nhỏ, mỗi buổi có một thứ chạy được và có tiêu chí qua.",
        "Danh sách kiểm trước khi chuyển sang Page thật gồm duyệt, trùng, lỗi, quyền, chi phí, nhật ký.",
        "Đo bằng số: bao nhiêu bài tạo, bao nhiêu bị sửa, bao nhiêu lỗi, thời gian người duyệt mất cho mỗi bài.",
        "Kết thúc bằng bản ghi: workflow làm gì, sửa thế nào, quay lui thế nào; đây là tài liệu bàn giao và là bằng chứng cho hồ sơ."
      ],
      title: "Dự án thực hành: workflow marketing Facebook hoàn chỉnh",
      minutes: 30,
      level: "Advanced",
      prereq: ["c8-3", "c8-4", "c8-5", "c8-6"],
      sources: ["fb-posts", "n8n-errors"],
      problem: "Đọc xong bảy bài trước, bạn vẫn chưa biết mình làm được hay không cho đến khi dựng một vòng hoàn chỉnh. Bài này là đề bài có tiêu chí qua, không phải bài giảng thêm.",
      concepts: [
        { term: "MVP", vi: "Bản tối thiểu chạy được", def: "Phiên bản nhỏ nhất đã có giá trị và đo được." },
        { term: "Acceptance criteria", vi: "Tiêu chí nghiệm thu", def: "Điều kiện cụ thể để coi một bước là xong." },
        { term: "Runbook", vi: "Sổ tay vận hành", def: "Hướng dẫn xử lý khi có sự cố, kể cả quay lui." },
        { term: "Dry run", vi: "Chạy khô", def: "Chạy toàn bộ luồng nhưng không gửi ra thế giới thật." },
        { term: "Rollback", vi: "Quay lui", def: "Đưa hệ thống về trạng thái trước khi thay đổi." }
      ],
      body: `
<h3>Đề bài</h3>
<p>Dựng workflow: mỗi sáng đọc một chủ đề từ Sheet → AI tạo bài + mô tả ảnh → tạo ảnh → lưu nháp → gửi người duyệt → bài được duyệt thì lên lịch trên <strong>Page thử</strong> → ghi nhật ký → lỗi thì báo.</p>

<h3>Năm buổi</h3>
<div class="table-wrap"><table>
<thead><tr><th>Buổi</th><th>Làm</th><th>Qua khi</th></tr></thead>
<tbody>
<tr><td>1</td><td>Sheet \"Bài đăng\" + phiếu thông tin thương hiệu (dữ liệu giả); chặng đọc lịch</td><td>Workflow đọc đúng dòng <code>planned</code> của hôm nay</td></tr>
<tr><td>2</td><td>Chặng tạo bài (JSON) + kiểm bằng code</td><td>5/5 chủ đề thử ra JSON hợp lệ; bài vi phạm bị chặn</td></tr>
<tr><td>3</td><td>Chặng tạo ảnh + lưu file + ghi link</td><td>Ảnh mở được từ link, không phải chuỗi base64 thô</td></tr>
<tr><td>4</td><td>Chặng duyệt (Cách 2 hoặc Wait node)</td><td>Bấm Duyệt 2 lần vẫn chỉ một bài</td></tr>
<tr><td>5</td><td>Chặng lên lịch + error workflow + nhật ký</td><td>3 bài lên lịch trên Page thử; một lỗi cố ý được báo</td></tr>
</tbody></table></div>

<h3>Danh sách kiểm trước khi sang Page thật</h3>
<ul>
  <li>Người duyệt đã duyệt từng bài; không có đường đăng không qua duyệt.</li>
  <li>Chạy lại không tạo bài trùng (kiểm <code>fb_post_id</code>).</li>
  <li>Token và khóa nằm trong Credentials; không có trong workflow xuất ra hay Sheet.</li>
  <li>Quyền và chế độ ứng dụng đã xác nhận trong bảng điều khiển Meta [[fb-posts]].</li>
  <li>Error workflow đã thử bằng lỗi cố ý ở chế độ chạy tự động [[n8n-errors]].</li>
  <li>Trần số bài và ảnh mỗi ngày đã đặt; chi phí AI theo dõi được.</li>
  <li>Có cách hủy bài đã lên lịch và ghi trong sổ tay vận hành.</li>
  <li>Không có AI trả lời khách về giá, đặt chỗ, khiếu nại.</li>
</ul>

<div class="practice">
<h4>Số đo cho Dự án 2</h4>
<p>Ghi mỗi tuần: số bài tạo, tỷ lệ bài được duyệt ngay, số lần phải sửa, số lỗi, phút duyệt mỗi bài. Sau 2–4 tuần, các số này cho biết workflow có tiết kiệm thời gian thật không, hay chỉ chuyển công việc từ \"viết\" sang \"sửa\". Nếu chưa tiết kiệm, đừng mở rộng.</p>
</div>
`,
      example: `
<p><strong>Sổ tay vận hành (mẫu, 1 trang)</strong></p>
<pre>Workflow: [tên]   Chủ sở hữu: [tên]   Cập nhật: [ngày]
Làm gì: [3 dòng]
Dữ liệu vào/ra: [Sheet, Page]
Tắt khẩn: [tắt workflow nào, ở đâu]
Hủy bài đã lên lịch: [cách]
Lỗi thường gặp: [token hết hạn → làm gì]
Khóa lưu ở: [Credentials, không ghi ở đây]</pre>
`,
      templates: [
        {
          title: "Phiếu thông tin thương hiệu cho AI",
          text: `THƯƠNG HIỆU: [tên]
GIỌNG VĂN: [thân thiện / chuyên nghiệp ...]
SẢN PHẨM / DỊCH VỤ ĐƯỢC PHÉP NÓI: [danh sách]
GIÁ ĐƯỢC PHÉP NÊU: [có / không; nếu có, bảng giá đã duyệt]
KHUYẾN MÃI HIỆN HÀNH: [nếu có, từ ngày – đến ngày]
THÔNG TIN LIÊN HỆ ĐƯỢC PHÉP: [...]
KHÔNG ĐƯỢC: bịa giá, bịa đánh giá, cam kết chất lượng/ngày giao, nhắc đối thủ.
TỪ CẤM: [...]
CẦN NGƯỜI DUYỆT KIỂM: số liệu, tên riêng, ngày giờ.`
        },
        {
          title: "Phiếu kiểm trước khi chuyển sang Page thật",
          text: `WORKFLOW: [tên]   NGÀY: [dd/mm/yyyy]   NGƯỜI KIỂM: [tên]
[ ] Mọi bài qua người duyệt
[ ] Chạy lại không đăng trùng
[ ] Token/khóa chỉ ở Credentials
[ ] Quyền và chế độ app đã xác nhận
[ ] Error workflow đã thử ở chế độ tự động
[ ] Trần bài/ảnh mỗi ngày đã đặt
[ ] Có cách hủy bài đã lên lịch
[ ] AI không trả lời khách về giá/đặt chỗ/khiếu nại
[ ] Đã chạy thử ≥ 1 tuần trên Page thử không lỗi
QUYẾT ĐỊNH: [chuyển / chưa]   LÝ DO: [...]`
        }
      ],
      mistakes: [
        "Bỏ qua buổi 1 và 2 vì \"đơn giản\", sau đó gỡ lỗi nhầm chặng.",
        "Thử trên Page bán hàng vì \"chỉ một bài thôi\".",
        "Không đo, rồi mở rộng sang thêm kênh khi chưa biết giá trị.",
        "Quên sổ tay vận hành nên không ai (kể cả bạn) biết cách tắt khẩn.",
        "Dùng dữ liệu thật của khách trong lúc thử."
      ],
      quiz: [
        { q: "Trước khi sang Page thật, lỗi nào phải được thử bằng chạy tự động?", options: ["Lỗi chính tả", "Error workflow", "Màu ảnh", "Tên node"], answer: 1, explain: "Error Trigger chỉ kích hoạt với lượt chạy tự động." },
        { q: "Tiêu chí qua cho chặng duyệt trong buổi 4?", options: ["Ảnh đẹp", "Bấm Duyệt hai lần vẫn chỉ một bài", "Bài dài", "Tên workflow"], answer: 1, explain: "Kiểm chống trùng ở cổng duyệt." },
        { q: "Sau 2–4 tuần, bạn dùng số đo để biết điều gì?", options: ["Số người xem", "Workflow có thật sự tiết kiệm thời gian không", "Giá cổ phiếu", "Màu Page"], answer: 1, explain: "Tránh chuyển việc từ viết sang sửa mà không giảm công." }
      ]
    }
  ]
});
