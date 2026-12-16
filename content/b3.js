/* Module B3 — Database và lưu trữ tệp
   Nguồn kiểm tra ngày 18/11/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn. */
LMS.addModule({
  id: "b3",
  code: "B3",
  title: "Database và lưu trữ tệp",
  intro: "Dữ liệu là tài sản của khách; thiết kế sai từ đầu thì sửa rất đắt. Module này giúp bạn chọn kiểu database, vẽ ERD, đặt khóa và ràng buộc, hiểu transaction để tiền và tồn kho không lệch, và biết file (ảnh, chứng từ) nên nằm ở đâu, được bảo vệ thế nào.",
  checked: "18/11/2026",

  sources: {
    "pg-glossary": { title: "Glossary", publisher: "PostgreSQL Documentation", url: "https://www.postgresql.org/docs/current/glossary.html" },
    "pg-constraints": { title: "Constraints", publisher: "PostgreSQL Documentation", url: "https://www.postgresql.org/docs/current/ddl-constraints.html" },
    "pg-tx": { title: "Tutorial: Transactions", publisher: "PostgreSQL Documentation", url: "https://www.postgresql.org/docs/current/tutorial-transactions.html" },
    "pg-numeric": { title: "Numeric Types", publisher: "PostgreSQL Documentation", url: "https://www.postgresql.org/docs/current/datatype-numeric.html" },
    "fs-model": { title: "Cloud Firestore Data model", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/firestore/data-model" },
    "fs-tx": { title: "Transactions and batched writes", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/firestore/manage-data/transactions" },
    "fs-quotas": { title: "Usage and limits", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/firestore/quotas" },
    "ms-normal": { title: "Description of the database normalization basics", publisher: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/office/troubleshoot/access/database-normalization-description" },
    "ibm-erd": { title: "What is an entity relationship diagram (ERD)?", publisher: "IBM", url: "https://www.ibm.com/think/topics/entity-relationship-diagram" },
    "s3": { title: "What is Amazon S3?", publisher: "AWS Documentation", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html" },
    "gcs-signed": { title: "Signed URLs", publisher: "Google Cloud Storage Docs", url: "https://docs.cloud.google.com/storage/docs/access-control/signed-urls" },
    "fb-storage-rules": { title: "Understand Firebase Security Rules for Cloud Storage", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/storage/security" }
  },

  lessons: [
    /* ---------------------------------------------------------------- B3.1 */
    {
      id: "b3-1",
      keypoints: [
        "Database quan hệ (SQL, ví dụ PostgreSQL): dữ liệu trong bảng có cột cố định, liên kết bằng khóa; database tự kiểm ràng buộc (khóa, NOT NULL, CHECK…).",
        "Firestore (NoSQL dạng document): không có bảng, dòng; dữ liệu là document (các trường) nằm trong collection, có thể có subcollection; không có schema cố định; mỗi document tối đa 1 MiB.",
        "SQL mạnh ở quan hệ phức tạp, báo cáo, ràng buộc toàn vẹn; NoSQL dạng document mạnh ở đồng bộ thời gian thực, dựng nhanh, cấu trúc linh hoạt.",
        "Với Firestore, toàn vẹn dữ liệu (định dạng, quan hệ) phải tự giữ bằng Security Rules và code, vì database không tự ép.",
        "Hệ thống quản lý doanh nghiệp nhiều quan hệ và báo cáo: nghiêng về SQL; có thể giữ app trên Firestore và xuất dữ liệu sang SQL để làm báo cáo."
      ],
      title: "SQL hay NoSQL",
      minutes: 25,
      level: "Essential",
      prereq: ["b1-2"],
      sources: ["pg-glossary", "pg-constraints", "fs-model", "fs-quotas"],
      problem: "App đơn hàng của bạn đang dùng Firestore; báo cáo thì bạn quen SQL. Khách mới hỏi \"nên dùng database gì\". Không hiểu hai kiểu khác nhau thế nào thì chọn theo thói quen, và trả giá khi cần báo cáo hoặc khi dữ liệu bắt đầu lệch.",
      concepts: [
        { term: "Relational database", vi: "Database quan hệ", def: "Dữ liệu tổ chức thành bảng có cột cố định, liên kết qua khóa, truy vấn bằng SQL." },
        { term: "NoSQL / Document database", vi: "Database dạng tài liệu", def: "Dữ liệu là các document chứa trường và giá trị, không bắt buộc cấu trúc cố định." },
        { term: "Schema", vi: "Lược đồ", def: "Bản mô tả cấu trúc dữ liệu: bảng, cột, kiểu, ràng buộc." },
        { term: "Collection / Document", vi: "Tập hợp / Tài liệu", def: "Trong Firestore: collection chứa các document; document chứa các trường." },
        { term: "Constraint", vi: "Ràng buộc", def: "Quy tắc database tự kiểm khi ghi, như không được để trống, không được trùng." },
        { term: "Integrity", vi: "Tính toàn vẹn", def: "Dữ liệu đúng, đủ, nhất quán với các quy tắc đã đặt." }
      ],
      body: `
<p>Database quan hệ giống <strong>sổ sách kẻ sẵn cột</strong>: mỗi trang một loại (sổ khách, sổ đơn), cột cố định, ghi sai ô là bị trả lại. Document database giống <strong>tủ hồ sơ</strong>: mỗi tập hồ sơ một bìa, bên trong ghi gì cũng được, lấy nguyên tập ra rất nhanh, nhưng không ai tự kiểm hồ sơ có đủ giấy không.</p>

<h3>Database quan hệ (SQL)</h3>
<p>Dữ liệu nằm trong bảng; các bảng nối với nhau bằng khóa. Database tự kiểm các <strong>ràng buộc</strong> bạn khai báo: CHECK (điều kiện phải đúng), NOT NULL (không được trống), UNIQUE (không trùng), PRIMARY KEY (khóa chính), FOREIGN KEY (khóa ngoại, giữ toàn vẹn tham chiếu) [[pg-constraints]]. Nhờ đó, một đơn hàng không thể trỏ tới một khách không tồn tại: khóa ngoại yêu cầu giá trị phải khớp với một dòng ở bảng kia [[pg-glossary]].</p>

<h3>Firestore (NoSQL dạng document)</h3>
<p>Theo tài liệu Firebase [[fs-model]]:</p>
<ul>
  <li>Firestore là database NoSQL hướng document, <strong>không có bảng hay dòng</strong>.</li>
  <li><strong>Document</strong> là đơn vị lưu trữ: các trường gắn với giá trị (chuỗi, số, thời gian, mảng, map lồng nhau…). <strong>Collection</strong> chứa document; document có thể chứa <strong>subcollection</strong>.</li>
  <li><strong>Không có schema cố định:</strong> các document trong cùng collection có thể có trường và kiểu khác nhau, dù giữ thống nhất sẽ dễ truy vấn hơn.</li>
  <li>Collection và document được tạo ngầm khi ghi dữ liệu vào.</li>
</ul>
<p>Mỗi document tối đa <strong>1 MiB</strong> [[fs-quotas]].</p>

<div class="practice">
<h4>So sánh để chọn</h4>
<div class="table-wrap"><table>
<thead><tr><th></th><th>SQL (PostgreSQL, MySQL…)</th><th>Firestore</th></tr></thead>
<tbody>
<tr><td>Cấu trúc</td><td>Bảng, cột cố định</td><td>Collection, document linh hoạt</td></tr>
<tr><td>Database tự kiểm toàn vẹn</td><td>Có: khóa, ràng buộc</td><td>Không; phải dùng Security Rules và code</td></tr>
<tr><td>Nối dữ liệu nhiều bảng, báo cáo</td><td>Rất mạnh (JOIN, GROUP BY)</td><td>Hạn chế; thường phải chép dữ liệu hoặc xử lý ở code</td></tr>
<tr><td>Đồng bộ thời gian thực tới trình duyệt</td><td>Cần thêm lớp</td><td>Có sẵn</td></tr>
<tr><td>Dựng MVP</td><td>Cần thiết kế trước</td><td>Rất nhanh</td></tr>
</tbody></table></div>
<p>Với hệ thống quản lý bán hàng, kho, công nợ: dữ liệu có nhiều quan hệ và cần báo cáo, nên SQL thường hợp hơn về lâu dài. Nếu đã chạy trên Firestore, cách thực tế là giữ app, siết Security Rules để giữ toàn vẹn, và định kỳ xuất dữ liệu sang bảng tính hoặc SQL để làm báo cáo.</p>
</div>
`,
      example: `
<p><strong>Cùng một đơn hàng, hai cách lưu:</strong></p>
<pre><code>-- SQL: 3 bảng, nối bằng khóa
customers(id, name, phone)
orders(id, customer_id → customers.id, created_at, status)
order_items(order_id → orders.id, product_id → products.id, qty, unit_price)

// Firestore: một document đơn, chép sẵn thông tin cần hiển thị
orders/HD-00123 {
  customerId: "C001", customerName: "Chị A",
  items: [ { productId: "CAM-01", name: "Cam", qty: 5, unitPrice: 30000 } ],
  status: "posted", createdAt: ..., createdBy: "uid..."
}</code></pre>
<p>Cách Firestore đọc nhanh vì lấy một document là đủ hiển thị. Đổi lại, nếu khách đổi tên thì tên cũ vẫn nằm trong các đơn cũ; và không có gì ngăn ghi <code>qty</code> là chữ trừ khi Security Rules kiểm.</p>
`,
      mistakes: [
        "Chọn Firestore rồi quên rằng database không tự kiểm kiểu dữ liệu và quan hệ.",
        "Nhét file ảnh, PDF vào document (giới hạn 1 MiB) thay vì dùng kho lưu file.",
        "Thiết kế Firestore như bảng SQL rồi đọc chéo hàng chục document cho một màn hình.",
        "Chọn SQL nhưng không khai báo khóa ngoại, ràng buộc, nên mất lợi thế lớn nhất."
      ],
      quiz: [
        { q: "Firestore tổ chức dữ liệu thế nào?", options: ["Bảng và dòng", "Collection chứa document; document chứa các trường", "File Excel", "Chỉ khóa – giá trị phẳng"], answer: 1, explain: "Firestore không có bảng hay dòng; dữ liệu là document trong collection." },
        { q: "Khóa ngoại (foreign key) đảm bảo điều gì?", options: ["Tốc độ", "Giá trị phải khớp với một dòng có thật ở bảng được tham chiếu", "Mã hóa dữ liệu", "Không trùng trong cùng bảng"], answer: 1, explain: "Khóa ngoại giữ toàn vẹn tham chiếu." },
        { q: "Mỗi document Firestore tối đa bao nhiêu?", options: ["10 KB", "1 MiB", "100 MiB", "Không giới hạn"], answer: 1, explain: "Theo trang Usage and limits, tối đa 1 MiB." }
      ]
    },

    /* ---------------------------------------------------------------- B3.2 */
    {
      id: "b3-2",
      keypoints: [
        "ERD vẽ thực thể (đối tượng cần lưu), thuộc tính, quan hệ; ba kiểu quan hệ: 1–1, 1–nhiều, nhiều–nhiều (cần bảng trung gian).",
        "Khóa chính: định danh duy nhất mỗi dòng (= UNIQUE + NOT NULL), mỗi bảng tối đa một. Khóa ngoại: trỏ tới dòng ở bảng khác.",
        "Ràng buộc: CHECK (giá > 0), NOT NULL, UNIQUE; ON DELETE RESTRICT chặn xóa dòng cha đang được dùng, CASCADE xóa kéo theo dòng con.",
        "Chuẩn hóa (tới dạng 3): không lặp nhóm cột, mỗi dữ kiện nằm một chỗ, trường phải phụ thuộc vào khóa của bảng.",
        "Tiền dùng kiểu numeric (chính xác), không dùng số thực dấu phẩy động; với chứng từ: dùng RESTRICT, không CASCADE."
      ],
      title: "Thiết kế bảng, ERD, khóa và quan hệ",
      minutes: 30,
      level: "Essential",
      prereq: ["b3-1"],
      sources: ["ibm-erd", "pg-glossary", "pg-constraints", "ms-normal", "pg-numeric"],
      problem: "File Excel bán hàng có cột Khách 1, Khách 2, tên khách gõ mỗi lần một kiểu, địa chỉ chép ở mọi dòng. Muốn báo cáo công nợ theo khách thì phải gộp tay. Thiết kế dữ liệu là để tránh đúng những chuyện này ngay từ đầu.",
      concepts: [
        { term: "ERD", vi: "Sơ đồ thực thể – quan hệ", def: "Hình vẽ các đối tượng cần lưu và cách chúng liên quan." },
        { term: "Entity / Attribute", vi: "Thực thể / Thuộc tính", def: "Đối tượng cần lưu (Khách, Đơn) / đặc điểm của nó (tên, ngày)." },
        { term: "Cardinality", vi: "Bản số quan hệ", def: "Một–một, một–nhiều, nhiều–nhiều." },
        { term: "Primary key", vi: "Khóa chính", def: "Cột (hoặc nhóm cột) định danh duy nhất mỗi dòng." },
        { term: "Foreign key", vi: "Khóa ngoại", def: "Cột trỏ tới khóa của bảng khác." },
        { term: "Normalization", vi: "Chuẩn hóa", def: "Tổ chức bảng để loại dữ liệu lặp và giữ phụ thuộc hợp lý." },
        { term: "Junction table", vi: "Bảng trung gian", def: "Bảng nối hai bảng có quan hệ nhiều–nhiều." }
      ],
      body: `
<p>Thiết kế database giống <strong>sắp xếp tủ hồ sơ cho văn phòng</strong>: mỗi ngăn một loại hồ sơ, mỗi hồ sơ một mã số, và hồ sơ này ghi mã của hồ sơ kia thay vì chép lại toàn bộ nội dung.</p>

<h3>ERD</h3>
<p>IBM mô tả ERD là bản đồ trực quan cho thấy các mục trong database liên quan với nhau thế nào [[ibm-erd]]. Thành phần [[ibm-erd]]: <strong>thực thể</strong> (người, sự kiện, đối tượng cần lưu thông tin), <strong>thuộc tính</strong> (đặc điểm của thực thể), <strong>quan hệ</strong>. Ba kiểu quan hệ [[ibm-erd]]:</p>
<ul>
  <li><strong>Một–một:</strong> mỗi bản ghi bên này khớp đúng một bản ghi bên kia.</li>
  <li><strong>Một–nhiều:</strong> một bản ghi bên này liên quan nhiều bản ghi bên kia (một khách có nhiều đơn).</li>
  <li><strong>Nhiều–nhiều:</strong> cả hai phía đều nhiều (một đơn có nhiều sản phẩm, một sản phẩm nằm trong nhiều đơn). Trong database quan hệ, cần một bảng trung gian, ví dụ <code>order_items</code>.</li>
</ul>
<p>Kiểu ký hiệu \"chân quạ\" dùng đường ba nhánh để đánh dấu phía \"nhiều\" [[ibm-erd]].</p>

<h3>Khóa và ràng buộc</h3>
<p>Theo tài liệu PostgreSQL:</p>
<ul>
  <li><strong>Khóa chính</strong> là ràng buộc duy nhất đặc biệt, không cho giá trị rỗng; mỗi bảng chỉ có một [[pg-glossary]]. Nó tương đương UNIQUE cộng NOT NULL [[pg-constraints]].</li>
  <li><strong>Khóa ngoại</strong> yêu cầu giá trị ở cột này xác định một dòng ở bảng khác [[pg-glossary]].</li>
  <li><strong>CHECK</strong> yêu cầu một điều kiện đúng, ví dụ <code>price &gt; 0</code> [[pg-constraints]].</li>
  <li>Khi xóa dòng được tham chiếu: <strong>RESTRICT</strong> chặn xóa ngay; <strong>CASCADE</strong> xóa luôn các dòng tham chiếu, dùng khi dòng con không thể tồn tại thiếu dòng cha, như dòng hàng của một đơn [[pg-constraints]].</li>
</ul>

<h3>Chuẩn hóa</h3>
<p>Theo Microsoft Learn, mục tiêu chuẩn hóa là <strong>loại dữ liệu thừa</strong> (địa chỉ khách lưu một chỗ, đổi một lần) và <strong>giữ phụ thuộc hợp lý</strong> (dữ kiện nằm ở bảng nó mô tả) [[ms-normal]]. Ba dạng chuẩn đầu, nói đơn giản [[ms-normal]]:</p>
<ul>
  <li><strong>Dạng 1:</strong> không lặp nhóm cột (Nhà cung cấp 1, 2, 3); mỗi nhóm dữ liệu một bảng, mỗi dòng có khóa chính.</li>
  <li><strong>Dạng 2:</strong> giá trị dùng cho nhiều bản ghi đặt ở bảng riêng, nối bằng khóa ngoại.</li>
  <li><strong>Dạng 3:</strong> bỏ các trường không phụ thuộc vào khóa của bảng.</li>
</ul>
<p>Dạng chuẩn 3 là đủ cho phần lớn ứng dụng; chuẩn hóa tuyệt đối có khi không thực tế, nhưng nếu vi phạm thì ứng dụng phải lường trước dữ liệu thừa và mâu thuẫn [[ms-normal]].</p>

<h3>Kiểu dữ liệu cho tiền</h3>
<p>PostgreSQL khuyên dùng kiểu <code>numeric</code> cho số tiền vì nó chính xác; các kiểu số thực dấu phẩy động là xấp xỉ, lưu rồi đọc lại có thể lệch chút ít, và so sánh bằng nhau có thể không như mong đợi [[pg-numeric]].</p>

<div class="practice">
<h4>Quy tắc cho dữ liệu kế toán, chứng từ</h4>
<ul>
  <li>Chứng từ không bao giờ bị xóa: dùng <code>RESTRICT</code>, không dùng <code>CASCADE</code> từ bảng danh mục xuống chứng từ; muốn bỏ thì đổi trạng thái \"đã hủy\".</li>
  <li><strong>Giá trên dòng hàng lưu lại tại thời điểm bán</strong> (<code>unit_price</code> trong <code>order_items</code>), không tra lại bảng giá hiện tại. Đây là \"chép có chủ đích\": giá hôm nay đổi không được làm thay đổi hóa đơn hôm qua.</li>
  <li>Mỗi bảng chứng từ có <code>created_by</code>, <code>created_at</code>, <code>status</code>.</li>
</ul>
</div>
`,
      example: `
<p><strong>ERD rút gọn cho bán hàng và kho (dạng chữ):</strong></p>
<pre><code>customers (id PK, name, phone, ...)
products  (id PK, sku UNIQUE, name, unit, ...)
orders    (id PK, customer_id FK → customers RESTRICT,
           status CHECK in ('draft','posted','cancelled'),
           created_by, created_at)
order_items (order_id FK → orders, product_id FK → products RESTRICT,
             qty numeric CHECK (qty &gt; 0), unit_price numeric CHECK (unit_price &gt;= 0),
             PRIMARY KEY (order_id, product_id))
inventory_tx (id PK, product_id FK → products, qty_change numeric,
              reason, ref_order_id FK → orders NULL, created_by, created_at)

customers 1 ──&lt; orders 1 ──&lt; order_items &gt;── 1 products
products  1 ──&lt; inventory_tx</code></pre>
<p>Tồn kho không lưu thành một con số bị ghi đè, mà tính từ tổng <code>inventory_tx</code>: mọi biến động đều có dòng, lý do và người làm, đúng nguyên tắc truy được nguyên nhân từng thay đổi.</p>
`,
      mistakes: [
        "Lưu tên khách (chữ) trong bảng đơn thay vì mã khách, nên một khách thành nhiều cách viết.",
        "Dùng kiểu số thực (float) cho tiền.",
        "Đặt CASCADE từ khách xuống đơn hàng: xóa một khách là mất cả lịch sử đơn.",
        "Lưu tồn kho chỉ là một con số bị ghi đè, không có sổ biến động để truy vết.",
        "Lặp cột Sản phẩm 1, Sản phẩm 2… trong bảng đơn thay vì bảng dòng hàng."
      ],
      quiz: [
        { q: "Quan hệ giữa Đơn hàng và Sản phẩm là gì, và cần gì?", options: ["Một–một, không cần gì", "Nhiều–nhiều, cần bảng trung gian (dòng hàng)", "Một–nhiều, không cần bảng", "Không có quan hệ"], answer: 1, explain: "Một đơn nhiều sản phẩm, một sản phẩm nhiều đơn: cần bảng order_items." },
        { q: "PostgreSQL khuyên dùng kiểu nào cho tiền?", options: ["real", "double precision", "numeric", "text"], answer: 2, explain: "numeric chính xác; kiểu dấu phẩy động là xấp xỉ." },
        { q: "Với bảng chứng từ, nên đặt hành vi xóa dòng cha nào?", options: ["CASCADE", "RESTRICT", "SET NULL", "Không cần"], answer: 1, explain: "RESTRICT chặn xóa dòng đang được tham chiếu, giữ lịch sử chứng từ." },
        { q: "Dạng chuẩn 1 yêu cầu gì?", options: ["Không lặp nhóm cột, mỗi dòng có khóa chính", "Mọi thứ trong một bảng", "Không dùng khóa", "Chỉ dùng số"], answer: 0, explain: "Theo Microsoft Learn, dạng chuẩn 1 bỏ nhóm cột lặp và cần khóa chính." }
      ]
    },

    /* ---------------------------------------------------------------- B3.3 */
    {
      id: "b3-3",
      keypoints: [
        "Transaction gom nhiều bước thành một thao tác \"tất cả hoặc không gì\": BEGIN … COMMIT; có lỗi thì ROLLBACK hủy toàn bộ.",
        "ACID: Atomicity (trọn gói), Consistency (luôn thỏa ràng buộc), Isolation (giao dịch khác không thấy kết quả dở dang), Durability (đã commit thì còn kể cả khi sập).",
        "Bán hàng = tạo đơn + trừ kho + ghi công nợ: phải nằm trong một transaction, nếu không sẽ có đơn mà kho chưa trừ.",
        "Firestore: transaction đọc trước rồi ghi; nếu có người sửa document đã đọc thì Firestore chạy lại cả transaction; không ghi dở; thất bại khi mất mạng; batched write chỉ ghi, cũng trọn gói.",
        "Cấp số chứng từ (counter) phải đọc–tăng–ghi trong một transaction, nếu không hai người bấm cùng lúc sẽ ra số trùng."
      ],
      title: "Transaction và ACID",
      minutes: 30,
      level: "Essential",
      prereq: ["b3-2"],
      sources: ["pg-tx", "pg-glossary", "fs-tx"],
      problem: "Hai nhân viên bấm Lưu đơn cùng lúc và cả hai nhận số hóa đơn HD-0105. Hoặc mạng rớt giữa chừng: đơn đã ghi, kho chưa trừ. Mấy lỗi này không lộ khi bạn thử một mình, chỉ lộ khi dùng thật, và mỗi lần lộ là một buổi đối soát.",
      concepts: [
        { term: "Transaction", vi: "Giao dịch database", def: "Nhóm lệnh hoạt động như một lệnh duy nhất: cùng thành công hoặc cùng thất bại." },
        { term: "Commit / Rollback", vi: "Xác nhận / Hủy", def: "Ghi vĩnh viễn kết quả / bỏ toàn bộ thay đổi trong transaction." },
        { term: "ACID", vi: "Bốn tính chất ACID", def: "Atomicity, Consistency, Isolation, Durability." },
        { term: "Race condition", vi: "Tranh chấp đồng thời", def: "Kết quả sai do hai thao tác cùng lúc chen nhau." },
        { term: "Batched write", vi: "Ghi theo lô", def: "Nhiều thao tác ghi áp dụng trọn gói, không kèm đọc." },
        { term: "Counter", vi: "Bộ đếm", def: "Document hoặc dòng giữ số thứ tự để cấp mã chứng từ." }
      ],
      body: `
<p>Chuyển khoản ngân hàng: trừ tiền tài khoản A và cộng vào tài khoản B phải xảy ra <strong>cùng nhau</strong>. Nếu mới trừ A thì mất điện, tiền không được biến mất. Transaction là lời hứa \"hoặc làm trọn, hoặc như chưa làm gì\".</p>

<h3>Transaction trong PostgreSQL</h3>
<p>Tài liệu PostgreSQL dùng đúng ví dụ chuyển tiền: các cập nhật phải hoặc cùng xảy ra, hoặc không cái nào xảy ra; không thể để sự cố khiến người nhận được tiền mà người gửi không bị trừ [[pg-tx]]. Transaction gom nhiều bước thành một thao tác \"tất cả hoặc không gì\", được gọi là <strong>atomic</strong> [[pg-tx]].</p>
<pre><code>BEGIN;
UPDATE accounts SET balance = balance - 100.00 WHERE name = 'Alice';
UPDATE accounts SET balance = balance + 100.00 WHERE name = 'Bob';
COMMIT;      -- hoặc ROLLBACK; để hủy toàn bộ</code></pre>
<p>Ví dụ lấy từ tài liệu PostgreSQL [[pg-tx]]. Các thay đổi của một transaction đang mở là <strong>vô hình</strong> với transaction khác cho tới khi hoàn tất, rồi hiện ra cùng lúc [[pg-tx]]. Trước khi báo hoàn tất, mọi cập nhật đã được ghi xuống bộ nhớ lâu dài [[pg-tx]].</p>

<h3>ACID</h3>
<p>Theo bảng thuật ngữ PostgreSQL, ACID là bộ tính chất nhằm đảm bảo dữ liệu hợp lệ khi chạy đồng thời và cả khi lỗi, mất điện [[pg-glossary]]:</p>
<ul>
  <li><strong>Atomicity:</strong> mọi thao tác hoàn tất như một khối, hoặc không thao tác nào; sau sự cố không thấy kết quả dở dang.</li>
  <li><strong>Consistency:</strong> dữ liệu luôn thỏa ràng buộc toàn vẹn; vi phạm chưa được giải quyết lúc commit thì transaction tự bị hủy.</li>
  <li><strong>Isolation:</strong> tác động của transaction không hiện ra với transaction đồng thời trước khi commit.</li>
  <li><strong>Durability:</strong> đã commit thì thay đổi vẫn còn kể cả khi hệ thống sập.</li>
</ul>

<h3>Transaction trong Firestore</h3>
<p>Theo tài liệu Firebase [[fs-tx]]:</p>
<ul>
  <li>Cả transaction và batched write đều trọn gói. Transaction gồm đọc và ghi; batched write chỉ có ghi.</li>
  <li>Trong transaction, <strong>mọi lệnh đọc phải chạy trước mọi lệnh ghi</strong>.</li>
  <li>Nếu client khác sửa một document mà transaction đã đọc, Firestore <strong>chạy lại toàn bộ</strong> transaction. Vì hàm có thể chạy nhiều lần, nó <strong>không nên trực tiếp thay đổi trạng thái ứng dụng</strong> (ví dụ hiện thông báo, gửi tin).</li>
  <li>Transaction <strong>thất bại khi client mất mạng</strong>, và không bao giờ ghi dở.</li>
  <li>Ví dụ trong tài liệu là tăng một bộ đếm; với bộ đếm đơn giản còn có thể dùng <code>FieldValue.increment()</code>.</li>
</ul>

<div class="practice">
<h4>Cấp số chứng từ: vì sao phải dùng transaction</h4>
<p>Cách sai: đọc counter = 104 → cộng 1 → ghi 105 → tạo đơn HD-0105. Nếu hai máy cùng đọc 104, cả hai cùng ra HD-0105. Cách đúng: <strong>đọc counter, tạo đơn với số mới, ghi counter mới</strong> trong cùng một transaction; nếu có máy khác vừa đổi counter, Firestore tự chạy lại và máy sau nhận số 106. Kèm theo, Security Rules chỉ cho counter tăng đúng 1 và chỉ khi đơn tương ứng được tạo cùng lúc.</p>
<p><code>FieldValue.increment()</code> tăng an toàn nhưng không trả về số mới cho bạn dùng làm mã chứng từ trong cùng thao tác, nên với cấp số hóa đơn, transaction là lựa chọn rõ ràng hơn.</p>
</div>
`,
      example: `
<p><strong>Lưu một đơn bán trong Firestore (mã giả, chưa phải code chạy được):</strong></p>
<pre><code>runTransaction(async (tx) =&gt; {
  // 1. ĐỌC trước
  const counter = await tx.get(counterRef);              // { next: 105 }
  const stock   = await tx.get(stockRef("CAM-01"));      // { qty: 40 }
  if (stock.qty &lt; 5) throw "Không đủ tồn";              // dừng, không ghi gì

  // 2. GHI sau
  const no = "HD-" + counter.next;
  tx.set(orderRef(no), { ..., status: "posted", createdBy: uid, createdAt: serverTime });
  tx.set(inventoryTxRef(), { productId: "CAM-01", qtyChange: -5, refOrder: no, ... });
  tx.update(stockRef("CAM-01"), { qty: stock.qty - 5 });
  tx.update(counterRef, { next: counter.next + 1 });
});
// Chỉ hiện thông báo "Đã lưu HD-..." SAU khi transaction thành công,
// không đặt trong hàm transaction (vì hàm có thể chạy lại).</code></pre>
`,
      mistakes: [
        "Ghi đơn, rồi trừ kho bằng một lệnh riêng: mạng rớt giữa chừng là lệch.",
        "Cấp số hóa đơn bằng đọc rồi ghi ngoài transaction, dẫn tới trùng số.",
        "Đặt lệnh gửi tin, hiện thông báo trong hàm transaction Firestore, nên có thể chạy nhiều lần.",
        "Ghi trước rồi mới đọc trong transaction Firestore (sai thứ tự bắt buộc).",
        "Không tính tới trường hợp mất mạng: transaction thất bại, phải báo người dùng lưu lại."
      ],
      quiz: [
        { q: "Atomicity nghĩa là gì?", options: ["Chạy nhanh", "Mọi thao tác hoàn tất như một khối hoặc không thao tác nào", "Dữ liệu được mã hóa", "Chỉ một người dùng"], answer: 1, explain: "Theo bảng thuật ngữ PostgreSQL." },
        { q: "Trong transaction Firestore, nếu người khác sửa document bạn đã đọc thì sao?", options: ["Ghi đè dữ liệu của họ", "Firestore chạy lại toàn bộ transaction", "Báo lỗi vĩnh viễn", "Bỏ qua"], answer: 1, explain: "Firestore tự chạy lại transaction; vì vậy hàm không nên thay đổi trạng thái ứng dụng." },
        { q: "Vì sao cấp số hóa đơn phải dùng transaction?", options: ["Cho đẹp", "Để hai người bấm cùng lúc không nhận cùng một số", "Vì nhanh hơn", "Vì bắt buộc theo luật"], answer: 1, explain: "Đọc–tăng–ghi ngoài transaction gây tranh chấp đồng thời." },
        { q: "Isolation đảm bảo gì?", options: ["Dữ liệu không bị mất khi sập", "Giao dịch khác không thấy kết quả dở dang trước khi commit", "Không trùng khóa", "Chỉ admin được đọc"], answer: 1, explain: "Tác động chỉ hiện ra sau khi commit." }
      ]
    },

    /* ---------------------------------------------------------------- B3.4 */
    {
      id: "b3-4",
      keypoints: [
        "Database lưu dữ liệu có cấu trúc; file (ảnh, PDF) để ở kho lưu file (object storage) và database chỉ giữ đường dẫn + thông tin mô tả.",
        "Object storage (S3, Cloud Storage, Firebase Storage): bucket chứa object; object = dữ liệu + metadata; mỗi object có một key duy nhất trong bucket (ví dụ chung-tu/2026/11/abc.jpg).",
        "Versioning giữ nhiều phiên bản của object, giúp khôi phục khi lỡ xóa hoặc ghi đè.",
        "Signed URL: link có hạn để tải lên/tải về không cần tài khoản; có link là có quyền nên coi như mật khẩu; tối đa 7 ngày (Google Cloud Storage).",
        "Firebase Storage Security Rules kiểm quyền theo đường dẫn, kiểm được kích thước và loại file (request.resource.size, contentType); mặc định yêu cầu đăng nhập."
      ],
      title: "Object storage: file, metadata, signed URL",
      minutes: 25,
      level: "Practical",
      prereq: ["b3-1", "b1-5"],
      sources: ["fs-quotas", "s3", "gcs-signed", "fb-storage-rules"],
      problem: "Ảnh chụp hóa đơn, chứng từ, hợp đồng tiệc cưới, ảnh sản phẩm: mỗi tháng hàng nghìn file. Bỏ vào database thì vượt giới hạn và tốn kém; để trong nhóm chat thì thất lạc; chia sẻ link công khai thì ai cũng xem được.",
      concepts: [
        { term: "Object storage", vi: "Kho lưu đối tượng", def: "Dịch vụ lưu file dưới dạng object trong bucket, truy cập qua key." },
        { term: "Bucket", vi: "Thùng chứa", def: "Nơi chứa các object, có tên và vùng lưu trữ." },
        { term: "Object key", vi: "Khóa đối tượng", def: "Định danh duy nhất của file trong bucket, trông giống đường dẫn." },
        { term: "Metadata", vi: "Thông tin mô tả", def: "Thông tin đi kèm file: loại, kích thước, ngày, thông tin tùy chỉnh." },
        { term: "Versioning", vi: "Lưu phiên bản", def: "Giữ nhiều phiên bản của cùng một object để khôi phục." },
        { term: "Signed URL", vi: "Link ký có hạn", def: "Link có chữ ký cho phép truy cập một file trong thời gian giới hạn." }
      ],
      body: `
<p>Văn phòng để <strong>sổ đăng ký văn bản</strong> trên bàn (database: số văn bản, ngày, người gửi, vị trí cất) và <strong>bản gốc trong kho lưu trữ</strong> (object storage). Không ai kẹp bản gốc vào sổ đăng ký.</p>

<h3>Vì sao không để file trong database</h3>
<p>Ví dụ với Firestore, mỗi document tối đa 1 MiB [[fs-quotas]]. Một ảnh chụp điện thoại thường đã lớn hơn. Cách làm chuẩn: file ở kho lưu file, database giữ đường dẫn và thông tin mô tả.</p>

<h3>Object storage</h3>
<p>Theo tài liệu Amazon S3 [[s3]]:</p>
<ul>
  <li><strong>Bucket</strong> là thùng chứa object; tên và vùng chọn lúc tạo và không đổi được.</li>
  <li><strong>Object</strong> gồm <strong>dữ liệu</strong> (nội dung file) và <strong>metadata</strong> (cặp tên–giá trị mô tả: ngày sửa, Content-Type, và thông tin tùy chỉnh).</li>
  <li><strong>Key</strong> là định danh duy nhất của object trong bucket, ví dụ <code>photos/puppy.jpg</code>.</li>
  <li><strong>Versioning:</strong> khi bật, giữ nhiều phiên bản của object, giúp khôi phục khi lỡ xóa hoặc ghi đè.</li>
</ul>
<p>Google Cloud Storage và Firebase Storage dùng khái niệm tương tự.</p>

<h3>Signed URL</h3>
<p>Theo tài liệu Google Cloud Storage [[gcs-signed]]:</p>
<ul>
  <li>Signed URL cho quyền truy cập <strong>có thời hạn</strong> vào một file cụ thể; chuỗi truy vấn chứa thông tin xác thực và chữ ký.</li>
  <li><strong>Ai có link cũng dùng được</strong> khi link còn hạn, dù không có tài khoản. Có link là có quyền, nên coi link như thông tin đăng nhập.</li>
  <li>Thời hạn tối đa <strong>7 ngày</strong>.</li>
  <li>Hợp cho tải lên, tải về khi không muốn bắt người dùng có tài khoản.</li>
</ul>

<h3>Bảo vệ file trong Firebase Storage</h3>
<p>Theo tài liệu Firebase [[fb-storage-rules]]:</p>
<ul>
  <li>Security Rules cho Storage là luật phân quyền theo file và đường dẫn, chạy trên server, áp cho cả đọc và ghi. Luật mặc định yêu cầu người dùng đã đăng nhập.</li>
  <li>Rules kiểm được file sắp tải lên qua <code>request.resource</code>, ví dụ chỉ cho ghi ảnh dưới 5 MB:</li>
</ul>
<pre><code>match /images/{imageId} {
  allow write: if request.resource.size &lt; 5 * 1024 * 1024
               &amp;&amp; request.resource.contentType.matches('image/.*');
}</code></pre>
<p>Ví dụ lấy từ tài liệu Firebase [[fb-storage-rules]]. Khi đăng nhập, <code>request.auth.uid</code> chứa mã người dùng để phân quyền theo người [[fb-storage-rules]].</p>
`,
      example: `
<p><strong>Ảnh hóa đơn chi phí:</strong></p>
<ul>
  <li><strong>File</strong> ở storage với key <code>chung-tu/2026/11/9f2c...e1.jpg</code> (tên ngẫu nhiên, không chứa tên khách hay số tiền).</li>
  <li><strong>Một bản ghi</strong> trong database: mã chứng từ liên quan, key của file, loại file, kích thước, người tải lên, thời điểm, trạng thái.</li>
  <li><strong>Rules:</strong> chỉ nhân viên đã đăng nhập được tải lên thư mục chứng từ; chỉ ảnh hoặc PDF; dưới một ngưỡng dung lượng; không ai được xóa (chỉ admin, qua quy trình).</li>
  <li><strong>Chia sẻ cho kế toán ngoài:</strong> signed URL hạn 1 ngày, không phải link công khai vĩnh viễn.</li>
</ul>
`,
      mistakes: [
        "Lưu ảnh dạng chuỗi base64 trong document database.",
        "Đặt tên file chứa thông tin nhạy cảm (tên khách, số điện thoại).",
        "Để thư mục storage đọc công khai cho tiện.",
        "Gửi signed URL hạn dài qua nhóm chat đông người.",
        "Không kiểm loại và kích thước file trong rules, nên ai cũng tải được file bất kỳ."
      ],
      quiz: [
        { q: "Một object trong S3 gồm gì?", options: ["Chỉ dữ liệu", "Dữ liệu và metadata, định danh bằng key", "Chỉ tên file", "Bảng và cột"], answer: 1, explain: "Theo tài liệu S3." },
        { q: "Rủi ro chính của signed URL là gì?", options: ["Chậm", "Ai có link đều truy cập được khi link còn hạn", "Không tải được ảnh", "Tốn dung lượng"], answer: 1, explain: "Có link là có quyền, nên coi như thông tin đăng nhập." },
        { q: "Trong Firebase Storage Rules, kiểm kích thước file sắp tải lên bằng gì?", options: ["request.auth.uid", "request.resource.size", "resource.name", "Không kiểm được"], answer: 1, explain: "request.resource mô tả file sắp ghi, gồm size và contentType." }
      ]
    },

    /* ---------------------------------------------------------------- B3.5 */
    {
      id: "b3-5",
      keypoints: [
        "Mỗi file chứng từ = một bản ghi metadata trong database + một object trong storage; hai bên nối bằng key.",
        "Tên file trong storage nên ngẫu nhiên hoặc theo mã, phân thư mục theo năm/tháng; không chứa dữ liệu nhạy cảm.",
        "Chống trùng: tính mã băm (hash) nội dung file, cùng hash = cùng file.",
        "Không xóa cứng chứng từ: đánh dấu đã hủy/lưu trữ (soft delete) kèm lý do và người làm; bật versioning để khôi phục.",
        "Dọn \"file mồ côi\" (có file, không có bản ghi) và \"bản ghi mồ côi\" (có bản ghi, mất file) bằng đối soát định kỳ.",
        "Ghi bản ghi metadata ở trạng thái \"đang tải\" trước, tải file xong mới đổi \"đã tải\"; lỗi giữa chừng thì biết ngay mục nào dở."
      ],
      title: "Thiết kế phần quản lý chứng từ và ảnh",
      minutes: 30,
      level: "Practical",
      prereq: ["b3-2", "b3-4"],
      sources: ["s3", "fb-storage-rules", "fs-quotas"],
      problem: "Kế toán cần tìm lại ảnh hóa đơn nhập hàng tháng 3 để đối chiếu, giám đốc cần hợp đồng tiệc cưới của khách X, kiểm toán hỏi chứng từ đã hủy có còn không. Nếu file nằm rải rác trong nhóm chat và máy cá nhân, mỗi câu hỏi là một buổi lục tìm.",
      concepts: [
        { term: "Document management", vi: "Quản lý tài liệu", def: "Lưu, phân loại, tìm, phân quyền và giữ lịch sử tài liệu." },
        { term: "Hash", vi: "Mã băm", def: "Chuỗi ngắn tính từ nội dung file; nội dung giống hệt cho cùng mã." },
        { term: "Soft delete", vi: "Xóa mềm", def: "Đánh dấu là đã xóa hoặc hủy thay vì xóa thật, để còn truy vết và khôi phục." },
        { term: "Orphan file", vi: "File mồ côi", def: "File còn trong storage nhưng không có bản ghi nào trỏ tới." },
        { term: "Retention", vi: "Thời gian lưu giữ", def: "Khoảng thời gian bắt buộc hoặc quy định phải giữ tài liệu." },
        { term: "Audit trail", vi: "Dấu vết kiểm tra", def: "Ghi lại ai làm gì, lúc nào với tài liệu." }
      ],
      body: `
<p>Bài này gom kiến thức B3.1–B3.4 thành một thiết kế dùng được. Phần lớn là thực hành nghề, các điểm có nguồn được ghi rõ.</p>

<h3>Kiến trúc hai phần</h3>
<ul>
  <li><strong>Storage</strong> giữ file. Mỗi object có key duy nhất và metadata đi kèm [[s3]].</li>
  <li><strong>Database</strong> giữ bản ghi mô tả: file thuộc chứng từ nào, ai tải, lúc nào, trạng thái. Không để nội dung file trong database vì giới hạn kích thước document (Firestore: 1 MiB) [[fs-quotas]].</li>
</ul>

<h3>Bảo vệ và khôi phục</h3>
<ul>
  <li>Rules của storage kiểm người tải lên đã đăng nhập, loại và kích thước file [[fb-storage-rules]].</li>
  <li>Bật versioning (nếu dịch vụ hỗ trợ) để khôi phục khi lỡ ghi đè hoặc xóa [[s3]].</li>
</ul>

<div class="practice">
<h4>Các quyết định thiết kế</h4>
<ol>
  <li><strong>Đặt tên key:</strong> <code>loai/nam/thang/ma-ngau-nhien.ext</code>, ví dụ <code>hoa-don-nhap/2026/11/7c1e...b9.pdf</code>. Không chứa tên khách, số tiền, số điện thoại.</li>
  <li><strong>Chống trùng:</strong> tính mã băm (ví dụ SHA-256) của nội dung khi tải lên; nếu đã có bản ghi cùng mã băm thì cảnh báo \"file này đã có, gắn với chứng từ X\".</li>
  <li><strong>Trạng thái hai bước:</strong> tạo bản ghi \"đang tải\" → tải file → đổi \"đã tải\". Bản ghi kẹt ở \"đang tải\" quá lâu nghĩa là lỗi giữa chừng.</li>
  <li><strong>Không xóa cứng chứng từ:</strong> đổi trạng thái \"đã hủy\" kèm lý do, người, thời điểm. Chỉ quản trị mới được dọn file thật, theo quy trình, sau thời gian lưu giữ.</li>
  <li><strong>Phân quyền:</strong> nhân viên quầy chỉ tải lên và xem file mình tải; kế toán xem tất cả chứng từ; hồ sơ nhân sự chỉ người được giao.</li>
  <li><strong>Đối soát định kỳ:</strong> liệt kê file không có bản ghi (mồ côi) và bản ghi trỏ tới file không tồn tại; xử lý bằng tay.</li>
  <li><strong>Sao lưu:</strong> ngoài versioning, có bản sao ở nơi khác; thử khôi phục định kỳ.</li>
</ol>
<p>Thời gian phải lưu giữ chứng từ kế toán do quy định pháp luật đặt ra; hãy tra văn bản hiện hành hoặc hỏi người phụ trách kế toán, không đoán.</p>
</div>
`,
      example: `
<p><strong>Luồng tải ảnh hóa đơn nhập hàng từ điện thoại:</strong></p>
<ol>
  <li>Nhân viên chọn phiếu nhập PN-0231, chụp ảnh.</li>
  <li>App tính mã băm, kiểm trùng. Trùng → hỏi lại.</li>
  <li>App tạo bản ghi <code>attachments</code>: { phieu: PN-0231, key, hash, size, type, uploadedBy, uploadedAt, status: \"uploading\" }.</li>
  <li>Tải file lên key đã tạo; rules kiểm đăng nhập, loại ảnh, dung lượng.</li>
  <li>Thành công → status \"uploaded\". Lỗi → status \"failed\", hiện nút thử lại.</li>
  <li>Kế toán mở PN-0231 thấy danh sách ảnh; xem qua link có hạn.</li>
</ol>
`,
      templates: [
        { title: "Thiết kế bảng metadata chứng từ đính kèm", text:
`BẢNG / COLLECTION: attachments

Trường            | Kiểu       | Bắt buộc | Ghi chú
------------------|------------|----------|------------------------------------------
id                | chuỗi      | có       | khóa chính
ref_type          | chuỗi      | có       | loại chứng từ: order / purchase / expense / contract
ref_id            | chuỗi      | có       | mã chứng từ liên quan (PN-0231...)
storage_key       | chuỗi      | có       | key trong storage, tên ngẫu nhiên
sha256            | chuỗi      | có       | mã băm nội dung, dùng chống trùng
content_type      | chuỗi      | có       | image/jpeg, application/pdf...
size_bytes        | số         | có       | dung lượng
status            | chuỗi      | có       | uploading / uploaded / failed / cancelled
uploaded_by       | uid        | có       | ai tải
uploaded_at       | thời gian  | có       | lúc nào (giờ server)
cancelled_by      | uid        | không    | ai hủy
cancelled_at      | thời gian  | không    |
cancel_reason     | chuỗi      | không    | bắt buộc khi status = cancelled

QUY TẮC
- Không xóa bản ghi; hủy bằng status = cancelled + lý do
- Phân quyền: ............
- Đối soát mồ côi: mỗi ...... (tuần/tháng)
- Sao lưu: ............   Đã thử khôi phục lần cuối: ......` }
      ],
      mistakes: [
        "Để file chứng từ trong nhóm chat làm nơi lưu chính.",
        "Cho xóa file chứng từ trực tiếp từ app của nhân viên.",
        "Tên file chứa thông tin cá nhân của khách.",
        "Không có trạng thái \"đang tải\", nên lỗi giữa chừng để lại bản ghi trỏ vào file không có.",
        "Có versioning nhưng chưa từng thử khôi phục."
      ],
      quiz: [
        { q: "File ảnh chứng từ nên nằm ở đâu?", options: ["Trong document database", "Trong object storage; database giữ bản ghi mô tả và key", "Trong nhóm chat", "Trong email"], answer: 1, explain: "Tách file và metadata: storage cho file, database cho thông tin tìm kiếm." },
        { q: "Mã băm nội dung dùng để làm gì?", options: ["Mã hóa file", "Phát hiện file trùng", "Nén file", "Đặt mật khẩu"], answer: 1, explain: "Cùng nội dung cho cùng mã băm, nên phát hiện được file tải lên hai lần." },
        { q: "\"File mồ côi\" là gì?", options: ["File không có tên", "File còn trong storage nhưng không có bản ghi nào trỏ tới", "File bị hỏng", "File của người đã nghỉ"], answer: 1, explain: "Cần đối soát định kỳ để phát hiện." }
      ]
    }
  ]
});
