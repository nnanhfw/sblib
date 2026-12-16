/* Module B6 — Scale
   Nguồn kiểm tra ngày 18/11/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn. */
LMS.addModule({
  id: "b6",
  code: "B6",
  title: "Scale",
  intro: "Scale là làm cho hệ thống vẫn nhanh và ổn khi dữ liệu và người dùng tăng. Với doanh nghiệp nhỏ, phần lớn thời gian câu trả lời đúng là \"chưa cần scale\", nhưng phải biết đo để chứng minh điều đó, và biết những thói quen rẻ tiền giúp hệ thống không chậm dần: phân trang, chỉ mục, bộ nhớ đệm, hàng đợi, và giám sát.",
  checked: "18/11/2026",

  sources: {
    "azure-scale": { title: "Recommendations for optimizing scaling and partitioning", publisher: "Microsoft Azure Well-Architected Framework", url: "https://learn.microsoft.com/en-us/azure/well-architected/performance-efficiency/scale-partition" },
    "12f-processes": { title: "The Twelve-Factor App: VI. Processes", publisher: "12factor.net", url: "https://12factor.net/processes" },
    "mdn-cache": { title: "HTTP caching", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching" },
    "mdn-cdn": { title: "CDN (glossary)", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Glossary/CDN" },
    "azure-cache": { title: "Caching guidance", publisher: "Microsoft Azure Architecture Center", url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching" },
    "azure-queue": { title: "Queue-Based Load Leveling pattern", publisher: "Microsoft Azure Architecture Center", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling" },
    "pg-limit": { title: "LIMIT and OFFSET", publisher: "PostgreSQL Documentation", url: "https://www.postgresql.org/docs/current/queries-limit.html" },
    "pg-index": { title: "Indexes: Introduction", publisher: "PostgreSQL Documentation", url: "https://www.postgresql.org/docs/current/indexes-intro.html" },
    "pg-explain": { title: "Using EXPLAIN", publisher: "PostgreSQL Documentation", url: "https://www.postgresql.org/docs/current/using-explain.html" },
    "fs-cursors": { title: "Paginate data with query cursors", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/firestore/query-data/query-cursors" },
    "fs-bp": { title: "Best practices for Cloud Firestore", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/firestore/best-practices" },
    "fs-index": { title: "Index types in Cloud Firestore", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/firestore/query-data/index-overview" },
    "sre-mon": { title: "Site Reliability Engineering, chương Monitoring Distributed Systems", publisher: "Google", url: "https://sre.google/sre-book/monitoring-distributed-systems/" },
    "fowler-premium": { title: "MicroservicePremium (2015)", publisher: "Martin Fowler", url: "https://martinfowler.com/bliki/MicroservicePremium.html" }
  },

  lessons: [
    /* ---------------------------------------------------------------- B6.1 */
    {
      id: "b6-1",
      keypoints: [
        "Scale up (dọc): thêm sức cho một máy (máy lớn hơn). Đơn giản, không cần thiết kế phân tán, nhưng đắt dần và có giới hạn.",
        "Scale out (ngang): thêm nhiều máy chia tải. Chịu lỗi tốt, thêm bớt theo nhu cầu, nhưng ứng dụng phải chia được và không giữ trạng thái trong từng máy.",
        "Stateless: tiến trình không giữ dữ liệu cần lưu lâu; dữ liệu nằm ở dịch vụ bên ngoài (database, cache); không dùng sticky session.",
        "Tự động scale nên có trần để không phát sinh chi phí bất ngờ; nếu không đặt trần được thì đặt cảnh báo.",
        "Với BaaS/serverless (Firebase), nhà cung cấp lo phần lớn việc scale; việc của bạn là thiết kế dữ liệu và truy vấn đúng."
      ],
      title: "Scale up và scale out",
      minutes: 25,
      level: "Practical",
      prereq: ["b1-4", "b1-5"],
      sources: ["azure-scale", "12f-processes"],
      problem: "Khách hỏi: \"Sau này mở thêm chi nhánh, hệ thống có chịu được không?\". Bạn cần trả lời bằng hiểu biết chứ không bằng cảm giác: hệ thống lớn lên theo cách nào, điều gì cản nó lớn lên, và bao giờ mới phải lo.",
      concepts: [
        { term: "Scalability", vi: "Khả năng mở rộng", def: "Khả năng giữ hiệu năng khi tải tăng bằng cách thêm tài nguyên." },
        { term: "Vertical scaling (scale up)", vi: "Mở rộng dọc", def: "Tăng sức một máy: thêm CPU, RAM." },
        { term: "Horizontal scaling (scale out)", vi: "Mở rộng ngang", def: "Thêm nhiều máy cùng chia tải." },
        { term: "Load balancer", vi: "Bộ cân bằng tải", def: "Thành phần chia request cho nhiều máy." },
        { term: "Stateless", vi: "Không giữ trạng thái", def: "Mỗi request xử lý được ở bất kỳ máy nào vì máy không giữ dữ liệu riêng." },
        { term: "Autoscaling", vi: "Tự động mở rộng", def: "Tự thêm bớt tài nguyên theo chỉ số tải." }
      ],
      body: `
<p>Quán cafe đông khách có hai cách: thuê một pha chế siêu nhanh (scale up), hoặc thêm quầy và thêm người pha chế (scale out). Cách thứ hai chỉ chạy nếu công thức ghi ra giấy cho ai cũng làm được, chứ không nằm trong đầu một người (stateless).</p>

<h3>Dọc và ngang</h3>
<p>Theo Microsoft Azure Well-Architected [[azure-scale]]:</p>
<ul>
  <li><strong>Scale up</strong> thêm năng lực tính toán cho một tài nguyên có sẵn, ví dụ máy lớn hơn. Hợp với việc khó chia nhỏ, hoặc kiến trúc không hỗ trợ chạy nhiều máy.</li>
  <li><strong>Scale out</strong> thêm máy để chia tải. Hợp với ứng dụng thiết kế để chạy trên nhiều nút và việc chia được thành phần chạy độc lập.</li>
  <li>Nên thử cả hai trong môi trường giống thật để xem cách nào hợp.</li>
</ul>

<h3>Điều kiện để scale out</h3>
<p>Thêm máy không giúp gì nếu ứng dụng không dùng được chúng. Khuyến nghị [[azure-scale]]: bỏ trạng thái phiên trên server (đưa ra cache hoặc database), bỏ việc gắn người dùng vào một máy cố định, chuyển việc nặng sang tác vụ nền. The Twelve-Factor App cũng yêu cầu tiến trình <strong>không giữ trạng thái, không chia sẻ gì</strong>; dữ liệu cần tồn tại nằm ở dịch vụ bên ngoài như database; sticky session là vi phạm nguyên tắc [[12f-processes]].</p>

<h3>Tự động scale và chi phí</h3>
<p>Khuyến nghị [[azure-scale]]: ưu tiên dịch vụ có sẵn tự scale; <strong>đặt trần</strong> cho tự động scale để tránh chi phí không cần thiết, không đặt được thì đặt cảnh báo khi chạm mức tối đa; dùng chỉ số tải có ý nghĩa (CPU, bộ nhớ, độ dài hàng đợi); để khoảng cách giữa ngưỡng tăng và giảm để không tăng giảm liên tục. Scale có thể làm tăng tổng chi phí khi nhu cầu cao kéo dài.</p>

<div class="practice">
<h4>Với Firebase và các dịch vụ serverless</h4>
<p>Nhà cung cấp lo phần lớn chuyện thêm máy. Việc của bạn là: thiết kế dữ liệu và truy vấn hợp lý (B6.3, B6.4), đặt cảnh báo ngân sách, và tránh các điểm nóng như một document bị ghi liên tục (B6.6). Kiến thức scale up/out cần khi bạn tự vận hành server, hoặc khi đọc tài liệu kiến trúc của khách.</p>
</div>
`,
      example: `
<p><strong>Vì sao app đơn hàng dạng HTML + Firestore \"scale\" khá dễ:</strong></p>
<ul>
  <li>File HTML là tĩnh: phục vụ được từ CDN, không giữ trạng thái người dùng.</li>
  <li>Trạng thái (đơn, tồn, công nợ) nằm ở Firestore, dịch vụ được quản lý.</li>
  <li>Không có server riêng giữ phiên, nên không có chuyện \"phải về đúng máy\".</li>
</ul>
<p>Thứ có thể nghẽn không phải số máy, mà là thiết kế: một document <code>counters</code> mà mọi đơn đều ghi vào, hoặc màn hình tải toàn bộ đơn của cả năm.</p>
`,
      mistakes: [
        "Giữ giỏ hàng hay phiên đăng nhập trong bộ nhớ của một server rồi thêm server thứ hai.",
        "Bật tự động scale không có trần chi phí.",
        "Nâng cấp máy chủ khi vấn đề thật là truy vấn tải quá nhiều dữ liệu.",
        "Nghĩ \"serverless\" là không bao giờ phải lo hiệu năng."
      ],
      quiz: [
        { q: "Scale out là gì?", options: ["Nâng cấp một máy mạnh hơn", "Thêm nhiều máy cùng chia tải", "Giảm số người dùng", "Xóa dữ liệu cũ"], answer: 1, explain: "Mở rộng ngang bằng cách thêm instance." },
        { q: "Điều kiện để scale out hiệu quả là gì?", options: ["Ứng dụng giữ phiên trong bộ nhớ từng máy", "Tiến trình không giữ trạng thái; dữ liệu ở dịch vụ bên ngoài", "Dùng sticky session", "Một máy duy nhất"], answer: 1, explain: "Twelve-Factor và Azure đều yêu cầu stateless." },
        { q: "Azure khuyên gì về tự động scale?", options: ["Không giới hạn", "Đặt trần hoặc cảnh báo để tránh chi phí không cần thiết", "Tắt hẳn", "Chỉ scale vào cuối tuần"], answer: 1, explain: "Constrain autoscaling with upper limits." }
      ]
    },

    /* ---------------------------------------------------------------- B6.2 */
    {
      id: "b6-2",
      keypoints: [
        "Cache là bản sao tạm của dữ liệu ở chỗ gần hơn, nhanh hơn; hợp với dữ liệu đọc nhiều, ít đổi (danh mục, bảng giá).",
        "Cache luôn có thể cũ: đặt thời hạn; khi ghi thì xóa bản cache hoặc ghi cả hai; cache không phải nguồn sự thật, mất cache thì phải đọc lại từ database được.",
        "HTTP: Cache-Control max-age cho biết còn \"tươi\" bao lâu; ETag + 304 Not Modified để kiểm lại rẻ; no-cache = lưu nhưng phải kiểm lại mỗi lần; no-store = không được lưu.",
        "File tĩnh (JS, CSS, ảnh) đặt tên có phiên bản rồi cho cache dài; HTML trang chính dùng no-cache để luôn lấy bản mới.",
        "CDN: mạng máy chủ đặt nhiều nơi, giữ bản sao để phục vụ từ máy gần người dùng nhất."
      ],
      title: "Caching và CDN",
      minutes: 30,
      level: "Practical",
      prereq: ["b1-3"],
      sources: ["azure-cache", "mdn-cache", "mdn-cdn"],
      problem: "Mỗi lần mở màn hình bán hàng, app tải lại toàn bộ danh mục 800 sản phẩm dù cả tuần không đổi. Hoặc ngược lại: vừa sửa giá xong nhưng máy quầy vẫn hiện giá cũ vì trình duyệt giữ bản cũ. Cache dùng đúng thì nhanh và rẻ; dùng sai thì sai giá.",
      concepts: [
        { term: "Cache", vi: "Bộ nhớ đệm", def: "Nơi giữ bản sao tạm của dữ liệu để lấy nhanh hơn." },
        { term: "Cache hit / miss", vi: "Trúng / Trượt cache", def: "Tìm thấy / không tìm thấy dữ liệu trong cache." },
        { term: "TTL / Expiration", vi: "Thời hạn sống", def: "Thời gian bản cache còn được coi là dùng được." },
        { term: "Stale data", vi: "Dữ liệu cũ", def: "Bản cache đã lệch so với nguồn." },
        { term: "Cache-aside", vi: "Cache bên cạnh", def: "Đọc cache trước; không có thì đọc nguồn rồi lưu vào cache." },
        { term: "CDN", vi: "Mạng phân phối nội dung", def: "Nhiều máy chủ ở nhiều nơi giữ bản sao để phục vụ người dùng từ chỗ gần nhất." },
        { term: "ETag", vi: "Thẻ phiên bản", def: "Mã phiên bản của tài nguyên, dùng để hỏi \"có đổi không\"." }
      ],
      body: `
<p>Thu ngân dán <strong>bảng giá photo</strong> cạnh quầy thay vì mỗi lần lại chạy vào văn phòng hỏi giá. Nhanh hơn nhiều, nhưng khi giá đổi mà quên thay bảng thì bán sai giá. Cache chính là bảng giá photo đó.</p>

<h3>Khi nào cache, và rủi ro dữ liệu cũ</h3>
<p>Theo hướng dẫn caching của Microsoft [[azure-cache]]:</p>
<ul>
  <li>Nên cache dữ liệu <strong>đọc nhiều, ít đổi</strong>, như thông tin sản phẩm, bảng giá. Dữ liệu thay đổi liên tục thì cache ít có lợi.</li>
  <li>Cache giữ <strong>ảnh chụp</strong> dữ liệu tại một thời điểm, nên có thể cũ. Khi ghi, hoặc <strong>xóa bản cache</strong> sau khi cập nhật nguồn (đơn giản, có thể thấy dữ liệu cũ thoáng qua), hoặc <strong>ghi cả hai cùng lúc</strong> (tươi hơn, chậm hơn).</li>
  <li>Đặt <strong>thời hạn</strong>: ngắn quá thì mất lợi ích, dài quá thì dễ cũ.</li>
  <li><strong>Cache-aside</strong>: xem cache trước, không có thì đọc nguồn rồi lưu lại.</li>
  <li><strong>Cache không phải nguồn sự thật</strong>: có thể mất bất cứ lúc nào; dữ liệu quan trọng phải ở kho lâu dài; mất cache thì ứng dụng phải đọc lại từ nguồn được.</li>
</ul>

<h3>HTTP caching trong trình duyệt</h3>
<p>Theo MDN [[mdn-cache]]:</p>
<ul>
  <li><code>Cache-Control: max-age=...</code> cho biết bản lưu còn \"tươi\" bao nhiêu giây; hết hạn thì thành \"cũ\" và phải kiểm lại.</li>
  <li>Kiểm lại bằng <code>ETag</code> và <code>If-None-Match</code>: không đổi thì server trả <strong>304 Not Modified</strong> không kèm nội dung, rất nhẹ.</li>
  <li><code>no-cache</code>: được lưu nhưng phải kiểm lại trước mỗi lần dùng (hợp với HTML). <code>no-store</code>: không được lưu.</li>
  <li><strong>Cache busting</strong>: file tĩnh đặt tên có phiên bản hoặc mã băm (ví dụ <code>app.v123.js</code>) rồi cho cache rất dài; HTML trang chính không đổi tên được nên dùng <code>no-cache</code> kèm ETag.</li>
</ul>

<h3>CDN</h3>
<p>MDN định nghĩa CDN là nhóm máy chủ đặt ở nhiều nơi, giữ bản sao dữ liệu để phục vụ request từ máy gần người dùng nhất, nên nhanh và ít bị ảnh hưởng khi lưu lượng cao; thường dùng cho file tĩnh như CSS, JavaScript, và cả website tĩnh [[mdn-cdn]].</p>

<div class="practice">
<h4>Áp dụng cho tool nội bộ</h4>
<ul>
  <li>Danh mục sản phẩm: tải một lần khi mở app, giữ trong bộ nhớ; lắng nghe thay đổi (Firestore có thể báo khi dữ liệu đổi) thay vì tải lại liên tục.</li>
  <li><strong>Không cache</strong> tồn kho, số dư công nợ, số tiền khi chốt đơn: luôn đọc từ nguồn trong transaction (B3.3).</li>
  <li>Sau khi phát hành bản mới của file HTML/JS mà máy quầy vẫn chạy bản cũ: kiểm header cache và cách đặt tên file.</li>
</ul>
</div>
`,
      example: `
<p><strong>Header cache cho một web app nhỏ (minh họa):</strong></p>
<pre><code># index.html — luôn kiểm bản mới
Cache-Control: no-cache

# /assets/app.3f9c2a.js, /assets/style.3f9c2a.css — tên đổi mỗi lần build
Cache-Control: max-age=31536000, immutable

# Ảnh sản phẩm ít đổi
Cache-Control: max-age=604800</code></pre>
<p>Phát hành bản mới: tên file JS đổi, HTML trỏ tới tên mới, máy quầy lấy bản mới ngay mà vẫn tận dụng cache cho file không đổi.</p>
`,
      mistakes: [
        "Cache tồn kho hoặc giá rồi chốt đơn theo bản cache.",
        "Cho HTML cache dài, người dùng kẹt ở bản cũ sau khi cập nhật.",
        "Coi cache là nơi lưu chính, mất cache là mất dữ liệu.",
        "Không đặt thời hạn, bản cũ tồn tại mãi.",
        "Tải lại toàn bộ danh mục mỗi lần mở màn hình."
      ],
      quiz: [
        { q: "Theo Microsoft, nên cache loại dữ liệu nào?", options: ["Dữ liệu đổi liên tục", "Dữ liệu đọc nhiều, ít đổi như bảng giá, danh mục", "Mật khẩu", "Số dư công nợ khi chốt đơn"], answer: 1, explain: "Read often and changed rarely." },
        { q: "no-cache nghĩa là gì?", options: ["Không được lưu", "Được lưu nhưng phải kiểm lại trước mỗi lần dùng", "Lưu mãi", "Xóa cache"], answer: 1, explain: "no-store mới là không được lưu." },
        { q: "Server trả 304 Not Modified nghĩa là gì?", options: ["Lỗi", "Nội dung không đổi, dùng lại bản đã lưu", "Không tìm thấy", "Chuyển hướng vĩnh viễn"], answer: 1, explain: "Kiểm lại bằng ETag; không đổi thì trả 304 không kèm nội dung." }
      ]
    },

    /* ---------------------------------------------------------------- B6.3 */
    {
      id: "b6-3",
      keypoints: [
        "Đừng tải hết: phân trang mọi danh sách có thể dài (đơn hàng, giao dịch kho, nhật ký).",
        "LIMIT luôn đi cùng ORDER BY theo khóa duy nhất; OFFSET lớn chậm vì các dòng bị bỏ qua vẫn phải tính.",
        "Firestore: không dùng offset (dòng bỏ qua vẫn bị đọc và tính phí); phân trang bằng orderBy + limit + startAfter(document cuối trang trước).",
        "Hàng đợi (queue) đứng giữa nơi gửi việc và nơi xử lý, hấp thụ lúc dồn dập để bên xử lý chạy đều.",
        "Hàng đợi thường giao ít nhất một lần, nên bên xử lý phải chống trùng; tin lỗi mãi đưa vào hàng đợi riêng; không hợp khi cần phản hồi tức thì hoặc khối lượng nhỏ và ổn định."
      ],
      title: "Phân trang, hàng đợi và tác vụ nền",
      minutes: 25,
      level: "Practical",
      prereq: ["b6-1", "b3-1"],
      sources: ["pg-limit", "fs-bp", "fs-cursors", "azure-queue"],
      problem: "Năm đầu, màn hình \"Danh sách đơn\" mở trong 1 giây. Năm thứ hai, nó tải 70.000 đơn và mất 20 giây, kèm hóa đơn Firestore tăng vọt vì mỗi lần mở là đọc hết. Hoặc cuối tháng, tạo 300 hóa đơn điện tử cùng lúc làm dịch vụ bên kia từ chối. Hai thói quen giải quyết: phân trang và hàng đợi.",
      concepts: [
        { term: "Pagination", vi: "Phân trang", def: "Chia danh sách thành từng trang, mỗi lần chỉ tải một trang." },
        { term: "LIMIT / OFFSET", vi: "Giới hạn / Bỏ qua", def: "Lấy N dòng / bỏ qua M dòng đầu trong SQL." },
        { term: "Cursor", vi: "Con trỏ", def: "Vị trí bắt đầu trang tiếp theo, thường là bản ghi cuối của trang trước." },
        { term: "Queue", vi: "Hàng đợi", def: "Nơi xếp việc chờ xử lý theo lượt." },
        { term: "Background job", vi: "Tác vụ nền", def: "Việc chạy phía sau, không bắt người dùng chờ." },
        { term: "Dead-letter queue", vi: "Hàng đợi lỗi", def: "Nơi gom tin xử lý thất bại nhiều lần để người xem." }
      ],
      body: `
<p>Thư viện không đưa bạn cả kho sách mỗi lần bạn hỏi; họ đưa danh sách 20 cuốn một trang. Bưu điện không giao hết thư trong một giờ; họ xếp vào hàng và giao dần.</p>

<h3>Phân trang trong SQL</h3>
<p>Theo tài liệu PostgreSQL [[pg-limit]]:</p>
<ul>
  <li>Dùng <code>LIMIT</code> thì phải có <code>ORDER BY</code> cho ra thứ tự duy nhất, nếu không sẽ nhận một tập dòng không đoán trước được; phân trang không có thứ tự cố định cho kết quả không nhất quán.</li>
  <li>Các dòng bị <code>OFFSET</code> bỏ qua <strong>vẫn phải được tính</strong> trong server, nên OFFSET lớn có thể kém hiệu quả.</li>
</ul>

<h3>Phân trang trong Firestore</h3>
<p>Theo tài liệu Firebase: <strong>không dùng offset, dùng cursor</strong>; document bị bỏ qua vẫn được lấy bên trong, làm chậm và bị <strong>tính phí đọc</strong> [[fs-bp]]. Cách làm: truy vấn có <code>orderBy</code> và <code>limit</code>; lấy document cuối trang làm mốc; trang sau dùng cùng thứ tự, thêm <code>startAfter(mốc)</code> và <code>limit</code> [[fs-cursors]].</p>
<pre><code>// Trang 1
q1 = query(orders, orderBy("createdAt", "desc"), limit(50))
// Trang 2: bắt đầu sau document cuối của trang 1
q2 = query(orders, orderBy("createdAt", "desc"), startAfter(lastDocOfPage1), limit(50))</code></pre>

<h3>Hàng đợi và tác vụ nền</h3>
<p>Mẫu Queue-Based Load Leveling của Microsoft [[azure-queue]]:</p>
<ul>
  <li><strong>Vấn đề:</strong> nhiều tác vụ gọi một dịch vụ cùng lúc tạo đợt dồn dập, làm dịch vụ chậm, hết thời gian chờ, hoặc từ chối.</li>
  <li><strong>Giải pháp:</strong> đặt hàng đợi ở giữa; bên gửi xếp việc vào rồi đi tiếp; bên xử lý lấy ra theo nhịp của mình. Có thể chuẩn bị tài nguyên theo tải trung bình thay vì tải đỉnh.</li>
  <li><strong>Lưu ý:</strong> theo dõi độ dài hàng đợi; hàng đợi một chiều nên cần cách báo kết quả riêng; thường giao <strong>ít nhất một lần</strong> nên bên xử lý phải <strong>chống trùng</strong> (B7.4); tin lỗi mãi đưa vào <strong>hàng đợi lỗi</strong>; xử lý song song thì không đảm bảo thứ tự.</li>
  <li><strong>Không nên dùng</strong> khi người gọi cần phản hồi tức thì, hoặc khi khối lượng nhỏ và ổn định.</li>
</ul>
`,
      example: `
<p><strong>Xuất 300 hóa đơn cuối tháng:</strong></p>
<ol>
  <li>Người dùng bấm \"Chuẩn bị xuất hóa đơn tháng 11\" → hệ thống tạo 300 dòng trạng thái <code>queued</code>, trả lời ngay \"Đã xếp 300 hóa đơn, sẽ xử lý dần\".</li>
  <li>Tác vụ nền lấy từng lô nhỏ, tạo file, đổi trạng thái <code>ready_for_review</code>.</li>
  <li>Dòng lỗi thử lại có giới hạn (A3.3); vẫn lỗi thì <code>failed</code> + lý do, vào danh sách cần người xem.</li>
  <li>Người duyệt xem và phát hành (nguyên tắc dự án: hóa đơn điện tử luôn có người duyệt).</li>
</ol>
<p>Màn hình tiến độ hiển thị: đã xử lý bao nhiêu, còn bao nhiêu, lỗi bao nhiêu (B5.5).</p>
`,
      mistakes: [
        "Màn hình danh sách tải toàn bộ dữ liệu.",
        "Dùng offset trong Firestore cho trang sau.",
        "LIMIT không có ORDER BY, mỗi lần ra một tập khác.",
        "Bắt người dùng ngồi chờ một việc nặng chạy hết trong request.",
        "Bên xử lý hàng đợi không chống trùng, tin giao lại hai lần thành hai chứng từ."
      ],
      quiz: [
        { q: "Vì sao Firestore khuyên không dùng offset?", options: ["Vì không hỗ trợ", "Vì document bị bỏ qua vẫn được đọc bên trong, làm chậm và bị tính phí", "Vì sai thứ tự", "Vì bảo mật"], answer: 1, explain: "Theo Best practices của Firestore." },
        { q: "PostgreSQL yêu cầu gì khi dùng LIMIT để phân trang?", options: ["Không cần gì", "ORDER BY cho thứ tự duy nhất", "Luôn dùng OFFSET 0", "Dùng DISTINCT"], answer: 1, explain: "Không có thứ tự cố định thì kết quả không nhất quán." },
        { q: "Vì sao bên xử lý hàng đợi phải chống trùng?", options: ["Vì hàng đợi thường giao ít nhất một lần, có thể giao lại", "Vì chậm", "Vì luật", "Không cần"], answer: 0, explain: "At-least-once delivery." }
      ]
    },

    /* ---------------------------------------------------------------- B6.4 */
    {
      id: "b6-4",
      keypoints: [
        "Index giống mục lục cuối sách: tìm thẳng tới dòng cần thay vì đọc hết bảng; đổi lại làm chậm ghi và tốn dung lượng.",
        "Đặt index cho cột hay dùng trong điều kiện lọc, nối bảng; bỏ index không dùng.",
        "EXPLAIN xem kế hoạch truy vấn: Seq Scan (đọc cả bảng) hay Index Scan; EXPLAIN ANALYZE chạy thật, nên bọc lệnh sửa dữ liệu trong BEGIN … ROLLBACK.",
        "Firestore: mọi truy vấn dùng index; index một trường tự tạo; truy vấn nhiều trường cần index thủ công (lỗi kèm link tạo); tốc độ phụ thuộc số kết quả trả về, không phụ thuộc tổng dữ liệu.",
        "Firestore: tránh ID tăng dần (CUST1, CUST2…) vì tạo điểm nóng; trường tăng dần như thời gian trong collection ghi nhiều, nếu có index, giới hạn tốc độ ghi collection ở 500 lượt/giây."
      ],
      title: "Tối ưu truy vấn",
      minutes: 30,
      level: "Practical",
      prereq: ["b3-2", "b6-3"],
      sources: ["pg-index", "pg-explain", "fs-index", "fs-bp"],
      problem: "Báo cáo công nợ theo khách chạy mất cả phút. Trước khi nghĩ tới \"nâng cấp máy\", hãy hỏi: truy vấn có đang đọc cả bảng không? Phần lớn vấn đề hiệu năng của hệ thống nhỏ nằm ở truy vấn và chỉ mục, sửa gần như miễn phí.",
      concepts: [
        { term: "Index", vi: "Chỉ mục", def: "Cấu trúc sắp xếp riêng giúp tìm dòng nhanh mà không đọc cả bảng." },
        { term: "Query plan", vi: "Kế hoạch truy vấn", def: "Cách database định chạy một truy vấn: đọc bảng, dùng index nào." },
        { term: "Seq Scan / Index Scan", vi: "Quét tuần tự / Quét theo chỉ mục", def: "Đọc toàn bộ bảng / đi thẳng qua index tới dòng cần." },
        { term: "Composite index", vi: "Chỉ mục nhiều trường", def: "Index trên tổ hợp nhiều trường cho truy vấn lọc và sắp xếp theo nhiều trường." },
        { term: "Hotspot", vi: "Điểm nóng", def: "Một phần dữ liệu bị ghi dồn dập, gây chậm." }
      ],
      body: `
<p>Tìm chữ \"transaction\" trong một cuốn sách 600 trang: đọc từng trang (quét tuần tự) hoặc lật mục lục cuối sách tới đúng trang (dùng chỉ mục). Nhưng mỗi lần thêm trang vào sách, người biên tập phải cập nhật mục lục: chỉ mục làm việc ghi chậm hơn.</p>

<h3>Index trong PostgreSQL</h3>
<p>Theo tài liệu PostgreSQL [[pg-index]]:</p>
<ul>
  <li>Index giống mục lục cuối sách, giúp database tìm dòng mà không phải đọc cả bảng.</li>
  <li>Database tự cập nhật index khi bảng đổi, và chỉ dùng index khi thấy rẻ hơn đọc tuần tự.</li>
  <li>Cái giá: <strong>mỗi lần thêm, sửa, xóa phải cập nhật index</strong>, làm chậm ghi; tốn dung lượng.</li>
  <li>Đặt index cho cột hay dùng trong điều kiện tìm, nối bảng; <strong>bỏ index ít hoặc không dùng</strong>.</li>
</ul>

<h3>Đọc kế hoạch truy vấn</h3>
<p>Theo tài liệu PostgreSQL [[pg-explain]]:</p>
<ul>
  <li><code>EXPLAIN</code> cho thấy kế hoạch database chọn, kèm chi phí ước tính.</li>
  <li><strong>Seq Scan</strong> đọc cả bảng; dùng khi điều kiện không chọn lọc hoặc bảng nhỏ. <strong>Index Scan</strong> hợp với tra cứu rất chọn lọc.</li>
  <li><code>EXPLAIN ANALYZE</code> <strong>chạy thật</strong> truy vấn để lấy thời gian thực; với lệnh sửa dữ liệu, bọc trong <code>BEGIN; … ROLLBACK;</code>. So số dòng ước tính với thực tế; lệch lớn thường do thống kê cũ.</li>
</ul>
<pre><code>EXPLAIN ANALYZE
SELECT customer_id, SUM(total) FROM orders
WHERE status = 'posted' AND created_at &gt;= '2026-11-01'
GROUP BY customer_id;
-- Thấy "Seq Scan on orders" trên bảng lớn → cân nhắc index:
CREATE INDEX orders_status_created_idx ON orders (status, created_at);</code></pre>

<h3>Index trong Firestore</h3>
<p>Theo tài liệu Firebase:</p>
<ul>
  <li><strong>Mọi truy vấn đều dùng index</strong>. Index cho từng trường tự tạo; tổ hợp nhiều trường phải tạo thủ công, và nếu thiếu, Firestore báo lỗi kèm link để tạo [[fs-index]].</li>
  <li>Tốc độ truy vấn <strong>phụ thuộc kích thước kết quả</strong>, không phụ thuộc tổng số document [[fs-index]]. Vì vậy phân trang và lọc tốt quan trọng hơn số dữ liệu.</li>
  <li>Tránh ID tăng dần như <code>Customer1</code>, <code>Customer2</code> vì tạo <strong>điểm nóng</strong> làm tăng độ trễ [[fs-bp]].</li>
  <li>Trường tăng dần (như thời gian) trong collection ghi nhiều, nếu được index, <strong>giới hạn tốc độ ghi collection ở 500 lượt/giây</strong>; không truy vấn trường đó thì miễn index [[fs-bp]].</li>
  <li>Miễn index cho chuỗi dài không truy vấn để giảm chi phí lưu trữ [[fs-bp]].</li>
</ul>

<div class="practice">
<p>Lưu ý về mã chứng từ: số hóa đơn hiển thị (HD-0105) có thể tăng dần cho kế toán, nhưng <strong>ID document</strong> nên để Firestore tự sinh hoặc ID ngẫu nhiên tạo trước (B7.4); lưu số hóa đơn thành một trường riêng.</p>
</div>
`,
      example: `
<p><strong>Quy trình khi một báo cáo chậm:</strong></p>
<ol>
  <li>Đo: chạy mất bao lâu, trả về bao nhiêu dòng, đọc bao nhiêu dòng.</li>
  <li>SQL: chạy <code>EXPLAIN ANALYZE</code>; thấy Seq Scan trên bảng lớn với điều kiện chọn lọc → thử index theo đúng cột lọc.</li>
  <li>Firestore: kiểm truy vấn có <code>limit</code> không, có đọc cả collection rồi lọc ở trình duyệt không (dời điều kiện vào truy vấn).</li>
  <li>Báo cáo tổng hợp lớn (doanh thu năm): tính sẵn theo ngày vào một collection tổng hợp, báo cáo đọc bảng tổng hợp.</li>
  <li>Đo lại, so với số trước.</li>
</ol>
`,
      mistakes: [
        "Nâng cấp máy trước khi xem kế hoạch truy vấn.",
        "Thêm index cho mọi cột \"cho chắc\", làm chậm ghi.",
        "Chạy EXPLAIN ANALYZE cho lệnh UPDATE/DELETE trên dữ liệu thật mà không bọc ROLLBACK.",
        "Đọc cả collection Firestore rồi lọc bằng JavaScript.",
        "Dùng số hóa đơn tăng dần làm ID document."
      ],
      quiz: [
        { q: "Cái giá của index là gì?", options: ["Không có", "Làm chậm thêm/sửa/xóa và tốn dung lượng", "Làm sai dữ liệu", "Tắt bảo mật"], answer: 1, explain: "Theo tài liệu PostgreSQL." },
        { q: "EXPLAIN ANALYZE khác EXPLAIN thế nào?", options: ["Không khác", "EXPLAIN ANALYZE chạy thật truy vấn để lấy thời gian thực", "EXPLAIN ANALYZE nhanh hơn", "EXPLAIN ANALYZE xóa dữ liệu"], answer: 1, explain: "Vì chạy thật nên lệnh sửa dữ liệu phải bọc trong transaction và rollback." },
        { q: "Theo Firestore, tốc độ truy vấn phụ thuộc vào gì?", options: ["Tổng số document trong database", "Kích thước tập kết quả trả về", "Màu giao diện", "Số người dùng"], answer: 1, explain: "Query performance depends on the size of the result set." }
      ]
    },

    /* ---------------------------------------------------------------- B6.5 */
    {
      id: "b6-5",
      keypoints: [
        "Bốn tín hiệu vàng: Latency (độ trễ, tách request thành công và lỗi), Traffic (lưu lượng), Errors (tỷ lệ lỗi, kể cả trả 200 mà nội dung sai), Saturation (mức đầy của tài nguyên hạn chế nhất).",
        "Cảnh báo dựa trên triệu chứng người dùng thấy (chậm, lỗi); nguyên nhân dùng để gỡ lỗi.",
        "Mỗi cảnh báo phải khẩn cấp và hành động được; cảnh báo vô ích làm người ta bỏ qua cả cảnh báo thật.",
        "Giữ đơn giản; bỏ những cảnh báo, biểu đồ không ai dùng.",
        "Với tool SME: theo dõi lỗi workflow, độ dài hàng đợi, chi phí dịch vụ, kết quả đối soát hằng ngày."
      ],
      title: "Monitoring",
      minutes: 25,
      level: "Practical",
      prereq: ["b6-3", "b7-5"],
      sources: ["sre-mon"],
      problem: "Workflow tạo hóa đơn ngừng chạy từ thứ Ba, đến thứ Sáu kế toán mới phát hiện. Hoặc ngược lại: điện thoại báo \"cảnh báo\" 30 lần mỗi ngày nên không ai đọc nữa. Giám sát tốt là biết đúng điều cần biết, đúng lúc, và không nhiều hơn.",
      concepts: [
        { term: "Monitoring", vi: "Giám sát", def: "Thu thập và theo dõi số liệu về tình trạng hệ thống." },
        { term: "Latency", vi: "Độ trễ", def: "Thời gian xử lý một request." },
        { term: "Traffic", vi: "Lưu lượng", def: "Mức nhu cầu lên hệ thống, ví dụ số request mỗi giây." },
        { term: "Saturation", vi: "Mức bão hòa", def: "Hệ thống \"đầy\" tới đâu ở tài nguyên hạn chế nhất." },
        { term: "Alert", vi: "Cảnh báo", def: "Thông báo đòi người phải xử lý." },
        { term: "Alert fatigue", vi: "Mệt mỏi vì cảnh báo", def: "Quá nhiều cảnh báo khiến người ta bỏ qua cả cảnh báo thật." }
      ],
      body: `
<p>Bảng đồng hồ xe máy chỉ có vài thứ: tốc độ, xăng, đèn báo lỗi. Không ai lái xe với 50 kim đồng hồ. Và đèn báo lỗi chỉ sáng khi thật sự có chuyện, nếu không người lái sẽ quen và lờ đi.</p>

<h3>Bốn tín hiệu vàng</h3>
<p>Sách SRE của Google nói nếu chỉ đo được bốn thứ cho hệ thống người dùng dùng trực tiếp, hãy đo [[sre-mon]]:</p>
<ul>
  <li><strong>Latency:</strong> request mất bao lâu. Tách request thành công và lỗi, vì lỗi chậm có thể còn tệ hơn lỗi nhanh.</li>
  <li><strong>Traffic:</strong> nhu cầu lên hệ thống, như số request mỗi giây.</li>
  <li><strong>Errors:</strong> tỷ lệ request lỗi, gồm lỗi rõ ràng, lỗi ngầm (trả thành công mà nội dung sai), và lỗi theo cam kết (quá chậm so với mức hứa).</li>
  <li><strong>Saturation:</strong> hệ thống đầy tới đâu, tập trung vào tài nguyên hạn chế nhất; nhiều hệ thống chậm đi từ trước khi tới 100%.</li>
</ul>

<h3>Cảnh báo thế nào cho đúng</h3>
<p>Theo cùng nguồn [[sre-mon]]:</p>
<ul>
  <li>Giám sát trả lời hai câu: <strong>cái gì hỏng</strong> (triệu chứng) và <strong>vì sao</strong> (nguyên nhân). Cảnh báo theo <strong>triệu chứng</strong> người dùng gặp; nguyên nhân chủ yếu để gỡ lỗi.</li>
  <li>Mỗi cảnh báo phải <strong>khẩn cấp, hành động được</strong>, cần phán đoán của người; là vấn đề mới; và tự hỏi: có đợi tới sáng được không, có tự động hóa được không.</li>
  <li>Cảnh báo dày đặc gây mệt mỏi, người ta bắt đầu <strong>bỏ qua cả cảnh báo thật</strong>.</li>
  <li><strong>Giữ đơn giản</strong>; bỏ tín hiệu, cảnh báo hiếm khi dùng.</li>
</ul>

<div class="practice">
<h4>Bảng giám sát tối thiểu cho tool SME</h4>
<div class="table-wrap"><table>
<thead><tr><th>Theo dõi</th><th>Cảnh báo khi</th><th>Gửi ai, qua đâu</th></tr></thead>
<tbody>
<tr><td>Workflow định kỳ (xuất hóa đơn, đối soát)</td><td>Không chạy thành công trong khung giờ dự kiến</td><td>Người phụ trách, tin nhắn</td></tr>
<tr><td>Tỷ lệ lỗi workflow</td><td>Có mục lỗi chưa xử lý quá 1 ngày</td><td>Người phụ trách</td></tr>
<tr><td>Độ dài hàng đợi</td><td>Tăng liên tục, không giảm</td><td>Người kỹ thuật</td></tr>
<tr><td>Đối soát hằng ngày (B7.5)</td><td>Có dòng Lệch</td><td>Kế toán</td></tr>
<tr><td>Chi phí dịch vụ (Firebase, AI)</td><td>Vượt ngân sách đặt trước</td><td>Chủ, người kỹ thuật</td></tr>
<tr><td>Độ trễ màn hình chính</td><td>Không cảnh báo; xem hằng tuần</td><td>Báo cáo tuần</td></tr>
</tbody></table></div>
<p>Một kênh cảnh báo duy nhất, ít tin nhưng tin nào cũng phải xử lý. Mỗi cảnh báo kèm \"việc cần làm\" (link tới kịch bản sự cố, B7.6).</p>
</div>
`,
      example: `
<p><strong>Kiểm \"nhịp tim\" cho workflow xuất hóa đơn:</strong></p>
<ul>
  <li>Mỗi lần chạy xong, workflow ghi một dòng \"lastSuccessAt\".</li>
  <li>Một workflow kiểm tra khác chạy lúc 9 giờ sáng: nếu lastSuccessAt cũ hơn 26 giờ → gửi tin \"Workflow xuất hóa đơn chưa chạy thành công từ [thời điểm]. Xem log tại [link]. Kịch bản: [link].\"</li>
  <li>Không gửi tin \"chạy thành công\" mỗi ngày (gây nhiễu).</li>
</ul>
<p>Mốc thời gian trong ví dụ là minh họa; chọn theo lịch chạy thật.</p>
`,
      mistakes: [
        "Không giám sát gì, chờ người dùng báo.",
        "Gửi tin cho mọi sự kiện, kể cả \"đã chạy xong\".",
        "Cảnh báo không kèm việc cần làm.",
        "Chỉ đo request thành công, bỏ qua lỗi chậm hoặc trả 200 mà nội dung sai.",
        "Không có cảnh báo chi phí."
      ],
      quiz: [
        { q: "Bốn tín hiệu vàng là gì?", options: ["CPU, RAM, ổ đĩa, mạng", "Latency, Traffic, Errors, Saturation", "Người dùng, đơn hàng, doanh thu, lợi nhuận", "Log, trace, metric, alert"], answer: 1, explain: "Theo chương Monitoring của Google SRE." },
        { q: "Nên cảnh báo dựa trên gì?", options: ["Mọi nguyên nhân có thể", "Triệu chứng người dùng gặp", "Màu biểu đồ", "Số dòng code"], answer: 1, explain: "Nguyên nhân chủ yếu để gỡ lỗi." },
        { q: "Vì sao quá nhiều cảnh báo là nguy hiểm?", options: ["Tốn tiền", "Người ta mệt và bỏ qua cả cảnh báo thật", "Làm chậm hệ thống", "Không có"], answer: 1, explain: "Alert fatigue." }
      ]
    },

    /* ---------------------------------------------------------------- B6.6 */
    {
      id: "b6-6",
      keypoints: [
        "Đo trước, scale sau: dựa vào số liệu (độ trễ, lỗi, chi phí), không dựa vào cảm giác hay dự đoán xa.",
        "Phần lớn hệ thống SME nằm rất xa giới hạn của dịch vụ được quản lý; vấn đề thường là truy vấn không phân trang, thiếu index, điểm nóng ghi.",
        "Thứ tự xử lý khi chậm: sửa truy vấn/phân trang → index → cache dữ liệu đọc nhiều → tác vụ nền/hàng đợi → mới tới thay đổi kiến trúc.",
        "Hàng đợi, microservices, nhiều máy đều có \"phí\" phức tạp; không dùng khi khối lượng nhỏ và ổn định.",
        "Firestore: tốc độ ghi tối đa vào một document phụ thuộc tải, nên thử tải để biết; document ghi liên tục (bộ đếm) là nơi nghẽn đầu tiên."
      ],
      title: "Khi nào cần và chưa cần scale",
      minutes: 25,
      level: "Essential",
      prereq: ["b6-1", "b6-4", "b6-5"],
      sources: ["fs-bp", "azure-queue", "azure-scale", "fowler-premium", "sre-mon"],
      problem: "Kỹ sư mới hay mắc một trong hai lỗi: thiết kế cho \"triệu người dùng\" khi khách có ba nhân viên, hoặc không nghĩ gì tới hiệu năng cho tới khi hệ thống ì ạch. Bài cuối gom lại: làm sao biết đã tới lúc chưa, và nếu tới thì làm gì trước.",
      concepts: [
        { term: "Premature optimization", vi: "Tối ưu quá sớm", def: "Tốn công làm hệ thống \"chịu tải lớn\" trước khi có bằng chứng cần." },
        { term: "Load test", vi: "Thử tải", def: "Giả lập nhiều người dùng, request để đo hệ thống chịu được bao nhiêu." },
        { term: "Bottleneck", vi: "Nút cổ chai", def: "Điểm hạn chế làm cả hệ thống chậm theo." },
        { term: "Capacity planning", vi: "Lập kế hoạch năng lực", def: "Dự tính tài nguyên cần cho mức tải dự kiến." }
      ],
      body: `
<p>Mở quán ăn: không ai xây bếp 50 người nấu khi mới có 10 bàn. Nhưng chủ quán giỏi vẫn để ý: giờ cao điểm khách chờ bao lâu, món nào hay hết, bếp nào luôn quá tải. Khi số liệu cho thấy nghẽn, họ sửa đúng chỗ nghẽn.</p>

<h3>Những điều nguồn chính thống nói</h3>
<ul>
  <li>Google SRE: bốn tín hiệu (độ trễ, lưu lượng, lỗi, bão hòa) là thứ cần đo trước tiên [[sre-mon]]. Không đo thì không biết có cần scale không.</li>
  <li>Firestore: tốc độ ghi tối đa vào <strong>một document</strong> phụ thuộc nhiều vào tải, nên <strong>thử tải</strong> để biết [[fs-bp]]. Trường thời gian được index trong collection ghi nhiều giới hạn tốc độ ghi collection ở 500 lượt/giây [[fs-bp]].</li>
  <li>Microsoft: hàng đợi <strong>không đáng</strong> khi khối lượng nhỏ và ổn định, vì thêm phức tạp không cần thiết [[azure-queue]]. Scale có thể làm tăng tổng chi phí; nên đặt trần [[azure-scale]].</li>
  <li>Fowler: microservices kéo theo \"phí\" phức tạp; nếu hệ thống giữ được đơn giản thì hãy giữ [[fowler-premium]].</li>
</ul>

<div class="practice">
<h4>Ước lượng nhanh bằng số liệu thật</h4>
<p>Doanh nghiệp bán lẻ và buôn 200–300 giao dịch/ngày, dịch vụ 50–80 giao dịch/ngày: khoảng 400 giao dịch/ngày. Kể cả dồn hết vào 8 giờ làm việc, đó là chưa tới 1 giao dịch mỗi phút, so với mức 500 lượt ghi mỗi <em>giây</em> ở trên. Kết luận: <strong>không cần scale</strong>. Thứ cần lo là thiết kế đúng (phân trang, index, không đọc cả collection) và các điểm nóng tiềm ẩn như document bộ đếm.</p>
<h4>Thứ tự xử lý khi hệ thống chậm</h4>
<ol>
  <li><strong>Đo</strong> chỗ nào chậm (màn hình nào, truy vấn nào, lúc nào).</li>
  <li><strong>Sửa truy vấn:</strong> phân trang, lọc ở database thay vì ở trình duyệt (B6.3).</li>
  <li><strong>Index</strong> đúng cột lọc, sắp xếp (B6.4).</li>
  <li><strong>Cache</strong> dữ liệu đọc nhiều, ít đổi (B6.2).</li>
  <li><strong>Tác vụ nền / hàng đợi</strong> cho việc nặng, không bắt người chờ (B6.3).</li>
  <li><strong>Tổng hợp sẵn</strong> số liệu báo cáo theo ngày.</li>
  <li>Chỉ sau đó mới tính tới đổi kiến trúc, thêm máy, tách dịch vụ.</li>
</ol>
<h4>Dấu hiệu thật sự cần nghĩ tới scale</h4>
<ul>
  <li>Độ trễ tăng đều theo số người dùng dù truy vấn đã tối ưu.</li>
  <li>Hàng đợi dài ra liên tục.</li>
  <li>Lỗi do giới hạn của dịch vụ (vượt hạn mức, bị từ chối vì quá tải).</li>
  <li>Chi phí tăng nhanh hơn doanh thu tương ứng.</li>
</ul>
</div>
`,
      example: `
<p><strong>Trả lời khách \"mở thêm 3 chi nhánh có chịu nổi không?\":</strong></p>
<ol>
  <li>Số liệu hiện tại: bao nhiêu giao dịch/ngày, màn hình chậm nhất mất bao lâu, chi phí dịch vụ mỗi tháng.</li>
  <li>Nhân theo kế hoạch (ví dụ gấp 4): vẫn rất xa giới hạn của dịch vụ được quản lý.</li>
  <li>Rủi ro thật cần chuẩn bị: phân quyền theo chi nhánh (B7.1), dữ liệu có trường chi nhánh để lọc và báo cáo, đối soát theo chi nhánh (B7.5), cảnh báo chi phí (B6.5).</li>
  <li>Kết luận cho khách: \"Không cần đổi kiến trúc; cần bổ sung chi nhánh vào dữ liệu và phân quyền, ước tính … ngày công.\"</li>
</ol>
`,
      mistakes: [
        "Thiết kế microservices, hàng đợi, nhiều máy cho vài trăm giao dịch mỗi ngày.",
        "Nâng gói dịch vụ đắt hơn thay vì sửa truy vấn đọc cả collection.",
        "Kết luận \"hệ thống chậm\" mà không đo chỗ nào chậm.",
        "Bỏ qua điểm nóng ghi như document bộ đếm dùng chung.",
        "Không đặt cảnh báo chi phí khi bật tự động scale."
      ],
      quiz: [
        { q: "Hệ thống chậm, bước đầu tiên nên làm là gì?", options: ["Thêm máy", "Đo xem chỗ nào chậm", "Chuyển sang microservices", "Mua gói đắt nhất"], answer: 1, explain: "Không đo thì không biết sửa đúng chỗ." },
        { q: "Theo Microsoft, khi nào không nên dùng hàng đợi?", options: ["Khi có đợt dồn dập", "Khi khối lượng nhỏ và ổn định, hoặc cần phản hồi tức thì", "Khi dịch vụ hay lỗi", "Luôn nên dùng"], answer: 1, explain: "Thêm phức tạp không đáng." },
        { q: "Với khoảng 400 giao dịch/ngày, hệ thống Firestore cần gì nhất?", options: ["Scale ngang nhiều máy", "Thiết kế đúng: phân trang, index, tránh điểm nóng như document bộ đếm", "Tách microservices", "Không cần gì"], answer: 1, explain: "Khối lượng rất xa giới hạn; rủi ro nằm ở thiết kế." }
      ]
    }
  ]
});
