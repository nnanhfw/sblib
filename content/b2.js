/* Module B2 — Web và app di động
   Nguồn kiểm tra ngày 18/11/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn. */
LMS.addModule({
  id: "b2",
  code: "B2",
  title: "Web và app di động",
  intro: "Khách hay nói \"làm cho chị cái app\". Module này giúp bạn phân biệt website, web app, PWA và app native; biết các cách làm app đa nền tảng; thiết kế một backend phục vụ cả web lẫn điện thoại; và quan trọng nhất: khi nào doanh nghiệp nhỏ thật sự cần app, khi nào một web app cài được lên màn hình là đủ.",
  checked: "18/11/2026",

  sources: {
    "mdn-pwa": { title: "Progressive web apps", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps" },
    "mdn-server": { title: "Introduction to the server side", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction" },
    "rn": { title: "Core Components and Native Components", publisher: "React Native Docs", url: "https://reactnative.dev/docs/intro-react-native-components" },
    "flutter": { title: "Flutter architectural overview", publisher: "Flutter Docs", url: "https://docs.flutter.dev/resources/architectural-overview" },
    "android-webview": { title: "Build web apps in WebView", publisher: "Android Developers", url: "https://developer.android.com/develop/ui/views/layout/webapps/webview" },
    "apple-review": { title: "App Review Guidelines (4.2 Minimum Functionality)", publisher: "Apple Developer", url: "https://developer.apple.com/app-store/review/guidelines/" },
    "azure-bff": { title: "Backends for Frontends pattern", publisher: "Microsoft Azure Architecture Center", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends" },
    "fs-offline": { title: "Access data offline", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/firestore/manage-data/enable-offline" },
    "fcm": { title: "Firebase Cloud Messaging", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/cloud-messaging" },
    "webkit-push": { title: "Web Push for Web Apps on iOS and iPadOS (2023)", publisher: "WebKit Blog (Apple)", url: "https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/" }
  },

  lessons: [
    /* ---------------------------------------------------------------- B2.1 */
    {
      id: "b2-1",
      keypoints: [
        "Website chủ yếu để đọc (trang tĩnh hoặc động); web app để làm việc (nhập, tính, lưu) chạy trong trình duyệt.",
        "PWA: web app làm bằng HTML, CSS, JavaScript nhưng cài được lên máy như app, một codebase cho nhiều thiết bị; service worker giúp chạy khi mạng chập chờn; web app manifest khai tên, biểu tượng, cách hiển thị.",
        "App native: viết riêng cho Android (Kotlin/Java) và iOS (Swift), cài qua kho ứng dụng; truy cập sâu phần cứng nhất, nhưng tốn công nhất.",
        "Chọn theo: cần phần cứng gì, có cần chạy offline lâu không, phân phối thế nào, ai bảo trì."
      ],
      title: "Website, web app, PWA và app native",
      minutes: 25,
      level: "Essential",
      prereq: ["b1-2"],
      sources: ["mdn-server", "mdn-pwa"],
      problem: "\"App\" trong lời khách có thể là một trang giới thiệu quán, một màn hình đặt bàn, hay một ứng dụng trên kho ứng dụng có thông báo đẩy. Báo giá và công sức khác nhau gấp nhiều lần. Phải gọi đúng tên thứ khách cần trước khi bàn tới công nghệ.",
      concepts: [
        { term: "Website", vi: "Trang web", def: "Tập trang để xem thông tin; có thể tĩnh hoặc động." },
        { term: "Web app", vi: "Ứng dụng web", def: "Ứng dụng chạy trong trình duyệt để thao tác, nhập, lưu dữ liệu." },
        { term: "PWA (Progressive Web App)", vi: "Ứng dụng web tiến bộ", def: "Web app cài được lên thiết bị như app, có thể chạy khi mạng kém." },
        { term: "Native app", vi: "Ứng dụng gốc", def: "App viết riêng cho từng hệ điều hành, cài qua kho ứng dụng." },
        { term: "Service worker", vi: "Tiến trình nền của web app", def: "Đoạn script chạy nền, chặn request, phục vụ từ bộ nhớ đệm, chạy việc nền." },
        { term: "Web app manifest", vi: "Tệp khai báo web app", def: "Tệp JSON khai tên, biểu tượng, trang bắt đầu, kiểu hiển thị khi cài." }
      ],
      body: `
<p>Một nhà hàng có <strong>bảng hiệu và thực đơn dán ngoài cửa</strong> (website), <strong>quầy order tại chỗ</strong> (web app), <strong>quầy order mang theo được, mất điện vẫn ghi phiếu rồi đồng bộ sau</strong> (PWA), và <strong>một chi nhánh xây riêng có bếp riêng</strong> (app native). Cái nào cũng có ích, nhưng chi phí khác hẳn nhau.</p>

<h3>Website và web app</h3>
<p>MDN phân biệt trang tĩnh (trả nội dung cố định) và trang động (tạo nội dung khi cần, thường từ database) [[mdn-server]]. Web app là trang động mà người dùng làm việc trên đó: nhập đơn, xem báo cáo, duyệt chứng từ. App đơn hàng của bạn là một web app.</p>

<h3>PWA</h3>
<p>Theo MDN [[mdn-pwa]]:</p>
<ul>
  <li>PWA là ứng dụng làm bằng công nghệ web (HTML, CSS, JavaScript) nhưng mang trải nghiệm giống app của từng nền tảng.</li>
  <li>Như website, PWA chạy trên nhiều nền tảng, thiết bị từ <strong>một codebase</strong>.</li>
  <li>PWA <strong>cài được</strong>: sau khi cài, nó hiện như một app, mở thẳng từ hệ điều hành.</li>
  <li><strong>Service worker</strong> giúp PWA tiếp tục chạy khi kết nối chập chờn: lưu tài nguyên vào bộ nhớ đệm, chặn request và trả từ bộ nhớ đệm; có các API để hoãn việc tới khi mạng ổn định.</li>
  <li><strong>Web app manifest</strong> mô tả PWA: tên, biểu tượng, trang bắt đầu, kiểu hiển thị, màu chủ đạo…</li>
</ul>

<div class="practice">
<h4>So sánh nhanh</h4>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Website</th><th>Web app</th><th>PWA</th><th>App native</th></tr></thead>
<tbody>
<tr><td>Mục đích</td><td>Giới thiệu, đọc</td><td>Làm việc trên trình duyệt</td><td>Làm việc, cài như app</td><td>Trải nghiệm sâu trên điện thoại</td></tr>
<tr><td>Cài đặt</td><td>Không</td><td>Không</td><td>Có, không qua kho ứng dụng (tùy nền tảng)</td><td>Qua kho ứng dụng</td></tr>
<tr><td>Chạy khi mạng kém</td><td>Hạn chế</td><td>Hạn chế</td><td>Có thể, nếu thiết kế</td><td>Có</td></tr>
<tr><td>Cập nhật</td><td>Tức thì</td><td>Tức thì</td><td>Tức thì (qua service worker)</td><td>Qua kho, người dùng cập nhật</td></tr>
<tr><td>Codebase</td><td>1</td><td>1</td><td>1</td><td>Thường 2 (Android, iOS) hoặc 1 nếu đa nền tảng</td></tr>
<tr><td>Công sức</td><td>Thấp</td><td>Trung bình</td><td>Trung bình +</td><td>Cao</td></tr>
</tbody></table></div>
</div>
`,
      example: `
<p><strong>Bốn yêu cầu, bốn câu trả lời:</strong></p>
<ul>
  <li>\"Cần trang cho khách xem thực đơn tiệc cưới và gọi điện đặt\" → website.</li>
  <li>\"Kế toán cần màn hình xem công nợ từng khách\" → web app.</li>
  <li>\"Nhân viên bán hàng cần mở nhanh trên điện thoại, mạng ở chợ chập chờn\" → PWA có hỗ trợ offline.</li>
  <li>\"Cần đọc mã vạch liên tục bằng camera, chạy ổn trên máy cấu hình yếu, hàng chục nghìn người dùng\" → cân nhắc app native hoặc đa nền tảng.</li>
</ul>
`,
      mistakes: [
        "Nghe \"app\" là nghĩ ngay tới kho ứng dụng.",
        "Làm website giới thiệu khi khách cần công cụ làm việc, hoặc ngược lại.",
        "Hứa \"chạy offline\" mà không thiết kế đồng bộ và xử lý xung đột.",
        "Quên rằng app native cần cập nhật qua kho, sửa lỗi chậm hơn web."
      ],
      quiz: [
        { q: "Theo MDN, PWA được làm bằng gì?", options: ["Kotlin và Swift", "Công nghệ web: HTML, CSS, JavaScript", "Chỉ Flutter", "Excel"], answer: 1, explain: "PWA là app làm bằng công nghệ web nhưng trải nghiệm giống app." },
        { q: "Thành phần nào giúp PWA chạy khi mạng chập chờn?", options: ["Web app manifest", "Service worker", "CSS", "Database"], answer: 1, explain: "Service worker lưu đệm và phục vụ request khi mất mạng." },
        { q: "Web app manifest dùng để làm gì?", options: ["Lưu dữ liệu khách", "Khai tên, biểu tượng, trang bắt đầu, kiểu hiển thị khi cài", "Mã hóa", "Gửi email"], answer: 1, explain: "Manifest mô tả PWA và tích hợp với hệ điều hành." }
      ]
    },

    /* ---------------------------------------------------------------- B2.2 */
    {
      id: "b2-2",
      keypoints: [
        "React Native: viết bằng React và JavaScript, nhưng giao diện là thành phần native thật của Android/iOS.",
        "Flutter: bộ công cụ giao diện đa nền tảng (iOS, Android, web, desktop) viết bằng Dart; bản phát hành biên dịch ra mã máy; tự vẽ giao diện bằng engine riêng thay vì dùng widget của hệ điều hành.",
        "WebView: khung hiển thị trang web bên trong app; không có thanh địa chỉ, điều hướng như trình duyệt; chỉ nối JavaScript với code native khi bạn viết toàn bộ nội dung trang.",
        "Bọc nguyên một website vào app rất dễ bị kho ứng dụng từ chối: Apple yêu cầu app phải hơn một website đóng gói lại.",
        "Chọn React Native nếu đội đã quen JavaScript/React; Flutter nếu muốn giao diện giống hệt nhau trên mọi nền tảng; PWA nếu không cần kho ứng dụng."
      ],
      title: "App đa nền tảng: React Native, Flutter, WebView",
      minutes: 25,
      level: "Practical",
      prereq: ["b2-1"],
      sources: ["rn", "flutter", "android-webview", "apple-review"],
      problem: "Khi thật sự cần app trên kho ứng dụng, viết hai app riêng cho Android và iOS là quá sức với một freelancer. Có ba hướng phổ biến để dùng một codebase; mỗi hướng có cái giá riêng, và có một hướng \"tiện\" nhưng dễ bị từ chối.",
      concepts: [
        { term: "Cross-platform", vi: "Đa nền tảng", def: "Một codebase chạy được trên nhiều hệ điều hành." },
        { term: "React Native", vi: "React Native", def: "Framework dùng React/JavaScript để dựng giao diện bằng thành phần native." },
        { term: "Flutter", vi: "Flutter", def: "Bộ công cụ giao diện đa nền tảng dùng ngôn ngữ Dart, tự vẽ giao diện." },
        { term: "WebView", vi: "Khung web trong app", def: "Thành phần hiển thị trang web bên trong một app native." },
        { term: "Hot reload", vi: "Nạp nóng", def: "Thấy thay đổi code ngay khi đang chạy, không phải khởi động lại." },
        { term: "App review", vi: "Kiểm duyệt ứng dụng", def: "Kho ứng dụng xem xét app trước khi cho phát hành." }
      ],
      body: `
<p>Muốn mở quán ở hai thành phố: (1) thuê bếp địa phương nấu theo công thức chung của bạn (React Native: dùng thành phần native thật); (2) mang theo bếp di động của mình, nấu y hệt ở đâu cũng vậy (Flutter: tự vẽ giao diện); (3) đặt một màn hình chiếu bếp chính ở thành phố kia (WebView: hiển thị trang web trong app).</p>

<h3>React Native</h3>
<p>React Native dùng React và JavaScript để dựng giao diện từ <strong>thành phần native</strong>, dựa trên view thật của nền tảng; lúc chạy, React Native tạo view Android và iOS tương ứng cho mỗi thành phần, nên app trông và chạy như app thông thường. Ví dụ thành phần <code>&lt;Text&gt;</code> tương ứng <code>TextView</code> trên Android và <code>UITextView</code> trên iOS [[rn]].</p>

<h3>Flutter</h3>
<p>Theo tài liệu Flutter [[flutter]]:</p>
<ul>
  <li>Bộ công cụ giao diện đa nền tảng cho iOS, Android, web và desktop; viết bằng <strong>Dart</strong>; mã nguồn mở giấy phép BSD.</li>
  <li>Khi phát triển có <strong>hot reload</strong>; bản phát hành biên dịch thẳng ra mã máy; trên web biên dịch ra JavaScript hoặc WebAssembly.</li>
  <li>Flutter <strong>bỏ qua thư viện widget của hệ điều hành</strong>, dùng bộ widget và engine vẽ riêng đi kèm app, nên giao diện giống nhau giữa các phiên bản hệ điều hành.</li>
</ul>

<h3>WebView</h3>
<p>Theo Android Developers [[android-webview]]:</p>
<ul>
  <li>WebView hiển thị trang web bên trong giao diện app; mặc định chỉ hiện trang, <strong>không có thanh địa chỉ hay điều hướng</strong> như trình duyệt; JavaScript tắt mặc định.</li>
  <li>Hợp khi app cần hiển thị nội dung web như một phần giao diện, ví dụ điều khoản, hướng dẫn hay cập nhật thường xuyên.</li>
  <li><strong>Cảnh báo bảo mật:</strong> cầu nối cho JavaScript điều khiển code Android có thể bị lợi dụng; chỉ dùng khi bạn tự viết toàn bộ HTML và JavaScript trong WebView, và đừng để người dùng điều hướng tới trang bạn không sở hữu.</li>
</ul>

<h3>Bọc website thành app: cẩn thận</h3>
<p>Hướng dẫn kiểm duyệt của Apple, mục 4.2: app nên có tính năng, nội dung, giao diện vượt lên trên một website đóng gói lại; nếu không thật sự hữu ích, đặc biệt hay \"giống app\", nó không thuộc về App Store [[apple-review]]. Mục 4.2.2 thêm: ngoài danh mục sản phẩm, app không nên chủ yếu là tài liệu marketing, quảng cáo, trích đoạn web hay tập hợp đường link [[apple-review]].</p>

<div class="practice">
<h4>Chọn hướng nào</h4>
<div class="table-wrap"><table>
<thead><tr><th>Tình huống</th><th>Gợi ý</th></tr></thead>
<tbody>
<tr><td>Đã quen JavaScript/React, muốn chia sẻ logic với web</td><td>React Native</td></tr>
<tr><td>Muốn giao diện giống hệt nhau trên mọi máy, sẵn sàng học Dart</td><td>Flutter</td></tr>
<tr><td>Chỉ cần hiển thị vài trang web trong một app có chức năng riêng</td><td>WebView cho phần đó</td></tr>
<tr><td>Không cần kho ứng dụng, người dùng nội bộ</td><td>PWA (bài B2.4)</td></tr>
</tbody></table></div>
<p>Với hướng nghề của bạn (tự động hóa, giải pháp có AI cho SME), làm app native là kỹ năng \"biết vai trò\" (L1). Khi có job thật cần app, hãy chọn một framework và học sâu lúc đó.</p>
</div>
`,
      example: `
<p><strong>Khách muốn \"app đặt tiệc\" lên cả hai kho ứng dụng:</strong></p>
<ol>
  <li>Hỏi lại theo A1.2: vì sao cần lên kho? Bao nhiêu khách đặt mỗi tháng? Khách có chịu cài app chỉ để đặt một lần tiệc cưới không?</li>
  <li>Nếu câu trả lời là \"để trông chuyên nghiệp\": đề xuất web đặt tiệc chạy tốt trên điện thoại, chi phí thấp hơn nhiều.</li>
  <li>Nếu thật sự cần (ví dụ chương trình khách thân thiết, tích điểm, thông báo đẩy thường xuyên): một app đa nền tảng có chức năng thật, không chỉ bọc website, để không vướng mục 4.2.</li>
</ol>
`,
      mistakes: [
        "Bọc nguyên website bằng WebView rồi nộp lên kho, bị từ chối vì thiếu chức năng.",
        "Cho WebView mở trang của bên thứ ba và cầu nối JavaScript với code native.",
        "Chọn framework theo trào lưu thay vì theo kỹ năng sẵn có và nhu cầu.",
        "Quên chi phí duy trì: cập nhật theo phiên bản hệ điều hành mới, kiểm duyệt mỗi lần phát hành."
      ],
      quiz: [
        { q: "React Native dựng giao diện bằng gì?", options: ["WebView", "Thành phần native thật của Android/iOS", "Ảnh chụp màn hình", "Engine vẽ riêng của Dart"], answer: 1, explain: "React Native tạo view native tương ứng cho mỗi thành phần." },
        { q: "Flutter khác React Native ở cách vẽ giao diện thế nào?", options: ["Dùng WebView", "Tự vẽ bằng bộ widget và engine riêng, không dùng widget của hệ điều hành", "Dùng HTML", "Không có giao diện"], answer: 1, explain: "Theo tài liệu kiến trúc Flutter." },
        { q: "Theo Apple 4.2, app chỉ là website đóng gói lại thì sao?", options: ["Luôn được duyệt", "Có thể bị từ chối vì thiếu tính năng, nội dung vượt lên website", "Được ưu tiên", "Không liên quan"], answer: 1, explain: "App cần vượt lên trên một website đóng gói lại." }
      ]
    },

    /* ---------------------------------------------------------------- B2.3 */
    {
      id: "b2-3",
      keypoints: [
        "Thiết kế API-first: logic nghiệp vụ và phân quyền nằm ở backend (hoặc Rules), mọi giao diện (web, mobile, workflow) dùng chung.",
        "Backends for Frontends (BFF): khi web và mobile cần dữ liệu khác nhau nhiều, thêm lớp backend riêng cho từng giao diện; nếu các giao diện gọi gần giống nhau thì đừng tách.",
        "Phân quyền, giám sát, giới hạn tần suất là việc chung, không đặt trong lớp riêng của từng giao diện.",
        "Firestore offline: Android/iOS bật mặc định, web phải tự bật; ghi khi offline được xếp hàng và đồng bộ khi có mạng; ghi cùng document thì lần ghi sau thắng.",
        "Thông báo đẩy (FCM) gửi từ môi trường tin cậy (server, Cloud Functions), tới Android, Apple và web."
      ],
      title: "Một backend phục vụ cả web và mobile",
      minutes: 25,
      level: "Practical",
      prereq: ["b2-1", "b1-4"],
      sources: ["azure-bff", "fs-offline", "fcm"],
      problem: "Quầy dùng web trên máy tính, quản lý xem báo cáo trên điện thoại, workflow n8n ghi đơn từ form online. Nếu mỗi nơi tự có logic tính tiền, trừ kho riêng, ba nơi sẽ tính khác nhau. Cần một \"bộ não\" chung.",
      concepts: [
        { term: "API-first", vi: "Thiết kế API trước", def: "Định nghĩa API và logic chung trước, rồi các giao diện cùng dùng." },
        { term: "BFF (Backend for Frontend)", vi: "Backend riêng cho từng giao diện", def: "Lớp backend nhỏ phục vụ riêng một loại giao diện, đứng trước backend chung." },
        { term: "Offline-first", vi: "Ưu tiên chạy offline", def: "App ghi cục bộ trước, đồng bộ lên server khi có mạng." },
        { term: "Sync conflict", vi: "Xung đột đồng bộ", def: "Hai nơi sửa cùng dữ liệu khi offline, đồng bộ lại thì lệch nhau." },
        { term: "Push notification", vi: "Thông báo đẩy", def: "Tin nhắn server gửi tới thiết bị dù app không mở." }
      ],
      body: `
<p>Một chuỗi cửa hàng có <strong>một bộ quy định giá và khuyến mãi chung</strong> ở văn phòng, mọi chi nhánh làm theo. Nếu mỗi chi nhánh tự in bảng giá, chẳng mấy chốc giá mỗi nơi một kiểu. Backend chung là văn phòng đó.</p>

<h3>Logic chung, giao diện riêng</h3>
<p>Ở B1 và B7 bạn đã thấy: phân quyền và quy tắc nghiệp vụ phải ở phía sau (backend hoặc Security Rules), không ở giao diện. Hệ quả tự nhiên: web, mobile, workflow đều gọi cùng một lớp đó, và kết quả nhất quán.</p>

<h3>Backends for Frontends</h3>
<p>Microsoft mô tả vấn đề: ứng dụng bắt đầu với giao diện web và một backend chung; thêm app mobile thì nhu cầu hai bên khác nhau (màn hình, hiệu năng), backend chung bị kéo theo nhiều hướng, cập nhật liên tục và xung đột [[azure-bff]]. Giải pháp: thêm một lớp backend riêng cho từng giao diện, chỉ chứa logic riêng của giao diện đó [[azure-bff]].</p>
<p>Lưu ý từ cùng nguồn [[azure-bff]]:</p>
<ul>
  <li>Mỗi lớp thêm là thêm chi phí vận hành, độ trễ, và có thể trùng code.</li>
  <li>Các việc chung như <strong>phân quyền, giám sát, giới hạn tần suất</strong> nên nằm ở thành phần riêng, không trong BFF.</li>
  <li><strong>Không hợp</strong> khi các giao diện gọi backend giống hoặc gần giống nhau, hoặc chỉ có một giao diện.</li>
</ul>

<h3>Chạy khi mất mạng với Firestore</h3>
<p>Theo tài liệu Firebase [[fs-offline]]:</p>
<ul>
  <li>Android và Apple: lưu offline bật mặc định. <strong>Web: tắt mặc định</strong>, phải tự bật khi khởi tạo Firestore.</li>
  <li>Bộ nhớ đệm trên web tồn tại giữa các phiên, nên với app có dữ liệu nhạy cảm, hỏi người dùng có đang dùng máy tin cậy không trước khi bật.</li>
  <li>Thay đổi khi offline được lưu cục bộ và đồng bộ khi có mạng; nhiều thay đổi cùng một document thì <strong>lần ghi sau thắng</strong>.</li>
</ul>
<p>Nhắc lại B3.3: <strong>transaction thất bại khi mất mạng</strong>. Nghĩa là thao tác cần transaction (cấp số hóa đơn, trừ kho) không làm offline được theo kiểu xếp hàng; phải thiết kế riêng.</p>

<h3>Thông báo đẩy</h3>
<p>Firebase Cloud Messaging gửi tin tới app trên Apple, Android và web; tin có thể là thông báo hiển thị hoặc dữ liệu cho app xử lý; tin được gửi từ môi trường tin cậy như Cloud Functions hay server [[fcm]].</p>

<div class="practice">
<h4>Mẫu kiến trúc cho doanh nghiệp nhỏ</h4>
<pre><code>[Web quầy]   [Điện thoại quản lý]   [Workflow n8n / Apps Script]
      \\               |                     /
       \\              |                    /
        ---- Lớp chung: Rules + hàm nghiệp vụ (Cloud Functions nếu cần) ----
                               |
                         [Firestore / DB]</code></pre>
<ul>
  <li>Bắt đầu không có BFF. Chỉ thêm khi thật sự thấy web và mobile cần dữ liệu rất khác nhau.</li>
  <li>Workflow tự động cũng là một \"client\": dùng tài khoản riêng, quyền tối thiểu, đi qua cùng luật.</li>
  <li>Thao tác không được phép offline (cấp số chứng từ): báo rõ cho người dùng khi mất mạng, cho ghi nháp, đồng bộ khi có mạng mới cấp số.</li>
</ul>
</div>
`,
      example: `
<p><strong>Bán hàng ở chợ, mạng chập chờn:</strong></p>
<ul>
  <li>App ghi đơn ở trạng thái <code>draft</code> với ID tạo trước (B7.4), lưu cục bộ.</li>
  <li>Có mạng: chạy transaction chuyển <code>draft</code> → <code>posted</code>, cấp số hóa đơn, trừ kho.</li>
  <li>Màn hình hiển thị rõ đơn nào \"chờ đồng bộ\", đơn nào \"đã ghi\".</li>
  <li>Cuối ngày đối soát (B7.5): không còn đơn \"chờ đồng bộ\" nào bị bỏ quên.</li>
</ul>
`,
      mistakes: [
        "Mỗi giao diện tự tính tiền, trừ kho theo cách riêng.",
        "Thêm BFF cho mỗi giao diện ngay từ đầu dù chúng gọi giống nhau.",
        "Hứa \"chạy offline\" rồi để transaction thất bại im lặng khi mất mạng.",
        "Bật lưu offline trên web cho máy dùng chung mà không cân nhắc dữ liệu nhạy cảm.",
        "Gửi thông báo đẩy từ trình duyệt bằng khóa server."
      ],
      quiz: [
        { q: "Theo Microsoft, khi nào BFF KHÔNG hợp?", options: ["Khi web và mobile cần dữ liệu rất khác nhau", "Khi các giao diện gọi backend giống hoặc gần giống nhau, hoặc chỉ có một giao diện", "Khi có nhiều đội", "Luôn hợp"], answer: 1, explain: "Trùng lặp lúc đó lớn hơn lợi ích." },
        { q: "Firestore trên web lưu offline mặc định thế nào?", options: ["Bật mặc định", "Tắt mặc định, phải tự bật", "Không hỗ trợ", "Chỉ trên Safari"], answer: 1, explain: "Android/Apple bật mặc định; web tắt mặc định." },
        { q: "Hai thay đổi offline cùng một document đồng bộ lên thì sao?", options: ["Gộp tự động thông minh", "Lần ghi sau thắng", "Báo lỗi", "Bị xóa"], answer: 1, explain: "Theo tài liệu Firebase: last write wins." }
      ]
    },

    /* ---------------------------------------------------------------- B2.4 */
    {
      id: "b2-4",
      keypoints: [
        "Hỏi trước: người dùng là nhân viên nội bộ hay khách bên ngoài? Có cần kho ứng dụng không? Cần phần cứng gì? Dùng bao nhiêu lần mỗi ngày?",
        "Nhân viên nội bộ, vài chục người: web app hoặc PWA gần như luôn đủ, cập nhật tức thì, không qua kiểm duyệt.",
        "Thông báo đẩy cho web app trên iPhone/iPad có từ iOS/iPadOS 16.4, nhưng web app phải được thêm ra màn hình chính và người dùng phải bấm cho phép.",
        "Khách hàng bên ngoài dùng một lần (đặt tiệc, đặt bàn) hiếm khi chịu cài app; web chạy tốt trên điện thoại là đủ.",
        "Trở ngại lớn nhất thường không phải công nghệ mà là thói quen người dùng: thiết kế cho cách họ đang làm, thử với người dùng thật trước."
      ],
      title: "Khi nào doanh nghiệp nhỏ thật sự cần app",
      minutes: 25,
      level: "Essential",
      prereq: ["b2-1", "b2-2"],
      sources: ["mdn-pwa", "webkit-push", "apple-review", "fs-offline"],
      problem: "Khách thường nghĩ \"có app\" là hiện đại. Nhưng app trên kho tốn tiền làm, tốn công duy trì, và người dùng chưa chắc chịu cài. Người làm giải pháp giỏi giúp khách chọn thứ rẻ nhất mà vẫn giải quyết đúng vấn đề.",
      concepts: [
        { term: "Distribution", vi: "Phân phối", def: "Cách app tới tay người dùng: link web, cài từ màn hình chính, kho ứng dụng." },
        { term: "Add to Home Screen", vi: "Thêm ra màn hình chính", def: "Cài web app thành biểu tượng trên điện thoại." },
        { term: "Adoption", vi: "Mức chấp nhận", def: "Người dùng có thật sự dùng công cụ mới hay không." },
        { term: "Total cost of ownership", vi: "Tổng chi phí sở hữu", def: "Chi phí làm, duy trì, phát hành, hỗ trợ trong suốt vòng đời." }
      ],
      body: `
<p>Mở quán cafe nhỏ, bạn không xây hẳn một nhà máy rang cà phê. Khi lượng khách và nhu cầu đủ lớn mới tính. App trên kho ứng dụng là \"nhà máy\" đó.</p>

<h3>Những điều đã kiểm chứng</h3>
<ul>
  <li>PWA chạy đa nền tảng từ một codebase, cài được, hoạt động được khi mạng chập chờn nhờ service worker [[mdn-pwa]].</li>
  <li>Thông báo đẩy cho web app trên iPhone, iPad có từ <strong>iOS và iPadOS 16.4</strong>; web app phải được <strong>thêm ra màn hình chính</strong> trước, và yêu cầu quyền phải xuất phát từ thao tác của người dùng như bấm nút đăng ký [[webkit-push]].</li>
  <li>App chỉ là website đóng gói lại dễ bị App Store từ chối (mục 4.2) [[apple-review]].</li>
  <li>Firestore trên web phải tự bật lưu offline [[fs-offline]].</li>
</ul>

<div class="practice">
<h4>Cây quyết định</h4>
<ol>
  <li><strong>Người dùng là ai?</strong>
    <ul>
      <li>Nhân viên nội bộ → sang câu 2.</li>
      <li>Khách bên ngoài dùng thỉnh thoảng (đặt tiệc, đặt bàn, xem thực đơn) → web chạy tốt trên điện thoại. Dừng.</li>
      <li>Khách bên ngoài dùng thường xuyên (tích điểm, đặt hàng hằng tuần) → cân nhắc PWA trước, app trên kho nếu cần hiện diện ở đó.</li>
    </ul>
  </li>
  <li><strong>Cần phần cứng đặc biệt chạy liên tục</strong> (quét mã vạch tốc độ cao, Bluetooth máy in, định vị nền)? Không → PWA. Có → kiểm phần cứng đó trên web trước; không được mới tính app.</li>
  <li><strong>Cần chạy lâu khi không có mạng?</strong> Thiết kế offline cho PWA (B2.3); chỉ khi đòi hỏi quá phức tạp mới tính app.</li>
  <li><strong>Ai duy trì?</strong> App trên kho cần tài khoản nhà phát triển, kiểm duyệt mỗi lần phát hành, cập nhật theo hệ điều hành. Phí tài khoản và điều khoản xem trên trang chính thức của Apple và Google tại thời điểm làm.</li>
</ol>
<h4>Bài học thật về \"mức chấp nhận\"</h4>
<p>Công nghệ thường không phải trở ngại lớn nhất. Nếu nhân viên quầy quen ghi sổ tay và không nhập máy lúc bán, một app đẹp hơn cũng không đổi được thói quen đó. Hãy thiết kế theo cách họ đang làm (ví dụ: ghi sổ như cũ, cuối ca chụp ảnh, hệ thống hỗ trợ nhập), thử với người dùng thật, đo, rồi mới mở rộng. Đây là tinh thần discovery ở A1.2.</p>
</div>
`,
      example: `
<p><strong>Ba mảng của một tổ hợp dịch vụ, ba lựa chọn:</strong></p>
<div class="table-wrap"><table>
<thead><tr><th>Nhu cầu</th><th>Người dùng</th><th>Gợi ý</th></tr></thead>
<tbody>
<tr><td>Khách xem gói tiệc, gửi yêu cầu báo giá</td><td>Khách bên ngoài, vài lần trong đời</td><td>Trang web chạy tốt trên điện thoại + form</td></tr>
<tr><td>Nhân viên nhà hàng ghi order tại bàn</td><td>Nội bộ, nhiều lần mỗi ngày</td><td>PWA cài trên máy tính bảng của quán</td></tr>
<tr><td>Quản lý xem doanh thu cuối ngày</td><td>Nội bộ, vài người</td><td>Web app/báo cáo trên điện thoại, thông báo cuối ngày qua kênh nhắn tin sẵn có</td></tr>
</tbody></table></div>
<p>Không mục nào cần app trên kho ứng dụng.</p>
`,
      mistakes: [
        "Làm app trên kho vì \"trông chuyên nghiệp\".",
        "Bắt khách cài app chỉ để đặt một lần.",
        "Hứa thông báo đẩy trên iPhone cho web app mà không nói người dùng phải thêm ra màn hình chính.",
        "Đổi công cụ mà không thử với người dùng thật, rồi không ai dùng.",
        "Quên chi phí duy trì app trên kho trong báo giá."
      ],
      quiz: [
        { q: "Để web app trên iPhone nhận thông báo đẩy cần điều kiện gì?", options: ["Không cần gì", "iOS 16.4 trở lên, web app được thêm ra màn hình chính, người dùng bấm cho phép", "Phải lên App Store", "Chỉ trên iPad"], answer: 1, explain: "Theo WebKit Blog năm 2023." },
        { q: "Khách đặt tiệc cưới dùng một lần nên dùng gì?", options: ["App native trên hai kho", "Web chạy tốt trên điện thoại", "App desktop", "Gửi file Excel"], answer: 1, explain: "Khách dùng một lần hiếm khi chịu cài app." },
        { q: "Trở ngại lớn nhất khi đưa công cụ mới cho nhân viên thường là gì?", options: ["Thiếu framework", "Thói quen và mức chấp nhận của người dùng", "Màu giao diện", "Tên app"], answer: 1, explain: "Thiết kế theo cách người dùng đang làm và thử với người thật." }
      ]
    }
  ]
});
