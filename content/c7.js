/* Module C7 — AWS cơ bản
   Nguồn kiểm tra ngày 19/11/2026. [[key]] = trích nguồn; class="practice" = kinh nghiệm, không trích nguồn.
   Điều khoản Free Tier, giá, danh sách region thay đổi thường xuyên: luôn mở lại trang chính thức. */
LMS.addModule({
  id: "c7",
  code: "C7",
  title: "AWS cơ bản",
  intro: "AWS là nhà cung cấp cloud lớn, hay xuất hiện trong mô tả việc freelance và trong hệ thống của khách lớn hơn. Bạn đang dùng Firebase (thuộc Google Cloud), nên module này không dạy làm mọi thứ trên AWS, mà dạy đủ để: hiểu khách đang dùng gì, đọc được kiến trúc, mở tài khoản không bị mất tiền, và đối chiếu từng dịch vụ AWS với thứ bạn đã biết trong Firebase.",
  checked: "19/11/2026",

  sources: {
    "aws-srm": { title: "Shared Responsibility Model", publisher: "Amazon Web Services", url: "https://aws.amazon.com/compliance/shared-responsibility-model/" },
    "aws-regions": { title: "AWS Regions", publisher: "AWS Documentation", url: "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html" },
    "aws-free": { title: "AWS Free Tier", publisher: "Amazon Web Services", url: "https://aws.amazon.com/free/" },
    "aws-budgets": { title: "Managing your costs with AWS Budgets", publisher: "AWS Documentation", url: "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html" },
    "aws-root": { title: "Root user best practices for your AWS account", publisher: "AWS Documentation (IAM)", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html" },
    "aws-iam-bp": { title: "Security best practices in IAM", publisher: "AWS Documentation (IAM)", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
    "aws-ec2": { title: "Amazon EC2 concepts", publisher: "AWS Documentation", url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html" },
    "aws-lambda": { title: "What is AWS Lambda?", publisher: "AWS Documentation", url: "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html" },
    "aws-s3": { title: "What is Amazon S3?", publisher: "AWS Documentation", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html" },
    "aws-rds": { title: "What is Amazon RDS?", publisher: "AWS Documentation", url: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html" },
    "aws-dynamo": { title: "What is Amazon DynamoDB?", publisher: "AWS Documentation", url: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html" },
    "aws-vpc": { title: "What is Amazon VPC?", publisher: "AWS Documentation", url: "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html" },
    "aws-cw": { title: "What is Amazon CloudWatch?", publisher: "AWS Documentation", url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html" },
    "fb-projects": { title: "Understand Firebase projects", publisher: "Firebase (Google)", url: "https://firebase.google.com/docs/projects/learn-more" }
  },

  lessons: [
    /* ---------------------------------------------------------------- C7.1 */
    {
      id: "c7-1",
      keypoints: [
        "Trách nhiệm chung: AWS lo an ninh CỦA cloud (hạ tầng); khách hàng lo an ninh TRONG cloud (dữ liệu, cấu hình, quyền). Dịch vụ càng \"tự quản\" thì phần của khách càng nhỏ.",
        "Region là vị trí vật lý của hạ tầng; không có region tại Việt Nam; gần nhất không cần bật thêm là Singapore (ap-southeast-1).",
        "Tài khoản root: chỉ dùng cho việc bắt buộc; bật MFA; không tạo access key cho root; tạo người dùng quản trị riêng cho việc hằng ngày.",
        "Free Tier đổi theo thời gian: tại ngày kiểm tra, tài khoản mới nhận credit và gói Free tự đóng sau 6 tháng hoặc khi hết credit. Luôn đọc lại điều khoản.",
        "AWS Budgets gửi cảnh báo khi vượt hoặc dự báo vượt ngân sách; cảnh báo không tự chặn chi tiêu và có thể đến trễ."
      ],
      title: "AWS là gì: tài khoản, region, chi phí, trách nhiệm chung",
      minutes: 30,
      level: "Essential",
      prereq: ["b1-5", "b6-1"],
      sources: ["aws-srm", "aws-regions", "aws-root", "aws-free", "aws-budgets"],
      problem: "Mở tài khoản AWS để học là việc 10 phút, nhưng có hai cách mất tiền phổ biến: quên tắt tài nguyên đang chạy, và tài khoản bị lộ thông tin đăng nhập rồi bị dùng để chạy máy chủ. Bài đầu tiên lo phần nền: AWS chịu trách nhiệm gì, bạn chịu gì, và dựng tài khoản an toàn trước khi bấm tạo bất cứ thứ gì.",
      concepts: [
        { term: "Cloud provider", vi: "Nhà cung cấp cloud", def: "Công ty cho thuê hạ tầng tính toán, lưu trữ, mạng qua internet, trả theo mức dùng." },
        { term: "Region / Availability Zone", vi: "Vùng / Vùng khả dụng", def: "Region là khu vực địa lý của hạ tầng; mỗi region có nhiều Availability Zone tách biệt." },
        { term: "Shared Responsibility Model", vi: "Mô hình trách nhiệm chung", def: "Cách chia việc bảo mật giữa nhà cung cấp cloud và khách hàng." },
        { term: "Root user", vi: "Tài khoản gốc", def: "Tài khoản tạo bằng email đăng ký, có toàn quyền kể cả thanh toán." },
        { term: "MFA", vi: "Xác thực nhiều lớp", def: "Đăng nhập cần thêm một yếu tố ngoài mật khẩu, như mã trên điện thoại hoặc khóa bảo mật." },
        { term: "AWS Budgets", vi: "Ngân sách AWS", def: "Công cụ theo dõi chi phí và gửi cảnh báo theo ngưỡng." }
      ],
      body: `
<p>Thuê cloud giống <strong>thuê mặt bằng trong một trung tâm thương mại</strong>: ban quản lý lo tường, điện, bảo vệ tòa nhà; bạn lo cửa hàng của mình: khóa cửa, ai giữ chìa, hàng trong kho. Tiền thuê tính theo giờ đèn sáng: quên tắt đèn thì vẫn tính tiền.</p>

<h3>Trách nhiệm chung</h3>
<p>AWS chịu trách nhiệm \"an ninh <strong>của</strong> cloud\", tức hạ tầng chạy các dịch vụ; khách hàng chịu trách nhiệm \"an ninh <strong>trong</strong> cloud\", phần việc cụ thể tùy dịch vụ dùng. Với EC2 (máy chủ ảo), khách tự lo hệ điều hành, gồm cập nhật và vá bảo mật; với dịch vụ đã trừu tượng hóa như S3, DynamoDB, AWS vận hành hạ tầng và nền tảng, khách lo dữ liệu, mã hóa và quyền truy cập [[aws-srm]]. Firebase cũng vậy: Google lo máy chủ Firestore, còn Security Rules sai là trách nhiệm của bạn.</p>

<h3>Region</h3>
<p>Region được mô tả bằng vị trí vật lý của hạ tầng; tài khoản quyết định region nào dùng được. Tại ngày kiểm tra, bảng region <strong>không có Việt Nam</strong>; gần nhất và bật sẵn là <strong>Singapore (ap-southeast-1)</strong>; Hong Kong, Jakarta, Malaysia, Thailand cần bật thêm (opt-in) [[aws-regions]]. Tài nguyên tạo ở region nào thì nằm ở region đó: tìm không thấy máy chủ vừa tạo thường là do đang xem nhầm region.</p>

<h3>Bảo vệ tài khoản gốc</h3>
<ul>
  <li>Không dùng root trừ khi việc đó bắt buộc phải dùng; <strong>tạo người dùng quản trị cho việc hằng ngày</strong> [[aws-root]].</li>
  <li><strong>Bật MFA</strong> cho root vì nó làm được mọi việc đặc quyền [[aws-root]].</li>
  <li><strong>Không tạo access key cho root</strong>: root có toàn quyền mọi dịch vụ, kể cả thông tin thanh toán [[aws-root]].</li>
</ul>

<h3>Chi phí</h3>
<ul>
  <li><strong>Free Tier</strong> (tại ngày kiểm tra): tài khoản mới nhận 100 USD credit ngay, có thể nhận thêm tới 100 USD khi thử các dịch vụ chính; gói Free <strong>tự đóng sau 6 tháng hoặc khi hết credit</strong>, tùy cái nào đến trước; gói Free chỉ dùng được một số dịch vụ và không tính phí trừ khi nâng lên gói trả phí [[aws-free]]. Điều khoản này thay đổi theo thời gian: đọc lại trang chính thức khi mở tài khoản.</li>
  <li><strong>AWS Budgets</strong> theo dõi chi phí, gửi thông báo khi vượt hoặc dự báo vượt ngưỡng (qua email hoặc SNS), và có thể gắn hành động như áp chính sách chặn tạo thêm tài nguyên [[aws-budgets]].</li>
  <li>Lưu ý: <strong>có độ trễ</strong> giữa lúc phát sinh phí và lúc nhận thông báo, nên chi phí có thể đã vượt ngưỡng trước khi bạn biết; dữ liệu Budgets cập nhật tối đa ba lần mỗi ngày [[aws-budgets]].</li>
</ul>

<div class="practice">
<h4>Checklist mở tài khoản để học</h4>
<ol>
  <li>Đọc điều khoản Free Tier hiện hành; chọn gói phù hợp mục đích học.</li>
  <li>Bật MFA cho root; cất thông tin root, không dùng hằng ngày.</li>
  <li>Tạo người dùng quản trị riêng (C7.2), đăng nhập bằng người dùng đó.</li>
  <li>Tạo Budget ngân sách nhỏ, cảnh báo ở mức thấp (ví dụ 50% và 80%).</li>
  <li>Chọn một region cố định (Singapore) cho mọi bài thực hành.</li>
  <li>Mỗi buổi thực hành xong: xóa tài nguyên đã tạo, ghi vào sổ những gì đã tạo và đã xóa.</li>
</ol>
</div>
`,
      example: `
<p><strong>Tình huống: chỗ nào sai?</strong></p>
<p>Bạn mở tài khoản, đăng nhập bằng email gốc, tạo access key cho tài khoản đó để dán vào script Python, tạo một máy chủ EC2 ở region mặc định để thử, rồi tắt trình duyệt. Một tuần sau email báo phí.</p>
<p><em>Đáp án:</em> (1) Dùng root hằng ngày. (2) Tạo access key cho root, lại dán vào script: lộ là mất toàn quyền tài khoản kể cả thanh toán. (3) Không bật MFA. (4) Không đặt Budget. (5) Không xóa EC2 sau khi thử; và có thể tạo ở region khác với region bạn hay xem nên không thấy nó đang chạy.</p>
`,
      mistakes: [
        "Dùng tài khoản root cho mọi việc.",
        "Không bật MFA.",
        "Tạo access key cho root.",
        "Không đặt Budget, hoặc nghĩ Budget tự chặn chi tiêu.",
        "Thử xong không xóa tài nguyên; quên đang ở region nào."
      ],
      quiz: [
        { q: "Theo mô hình trách nhiệm chung, ai chịu trách nhiệm vá hệ điều hành của một máy EC2?", options: ["AWS", "Khách hàng", "Không ai", "Microsoft"], answer: 1, explain: "Với EC2, khách quản lý guest OS." },
        { q: "AWS Budgets có tự chặn chi tiêu khi vượt ngưỡng không?", options: ["Có, luôn luôn", "Không mặc định; gửi cảnh báo (có thể trễ), chỉ chặn nếu bạn cấu hình hành động", "Chỉ với Free Tier", "Có, sau 24 giờ"], answer: 1, explain: "Theo tài liệu Budgets." },
        { q: "Có nên tạo access key cho tài khoản root?", options: ["Có, cho tiện", "Không", "Chỉ khi có MFA", "Chỉ trên máy cá nhân"], answer: 1, explain: "Root có toàn quyền kể cả thanh toán." }
      ]
    },

    /* ---------------------------------------------------------------- C7.2 */
    {
      id: "c7-2",
      keypoints: [
        "IAM quản lý ai (người dùng, nhóm, vai trò) được làm gì (policy) trên tài nguyên nào.",
        "Người dùng là người nên đăng nhập bằng thông tin tạm thời qua liên kết danh tính (IAM Identity Center); ứng dụng chạy trên AWS dùng IAM role, không dùng access key dài hạn.",
        "Quyền tối thiểu: chỉ cấp quyền cần cho việc đó; bắt đầu từ policy có sẵn rồi thu hẹp dần; dùng IAM Access Analyzer để kiểm.",
        "Bật MFA, ưu tiên loại chống lừa đảo như passkey, khóa bảo mật; định kỳ xóa người dùng, role, quyền, khóa không dùng.",
        "Firebase/Google Cloud cũng có IAM (dùng chung giữa Firebase và Google Cloud); khác với Security Rules (quyền của người dùng app)."
      ],
      title: "IAM: người dùng, vai trò, quyền tối thiểu",
      minutes: 30,
      level: "Essential",
      prereq: ["c7-1", "b7-1"],
      sources: ["aws-iam-bp", "aws-root", "fb-projects"],
      problem: "Phần lớn sự cố bảo mật trên cloud không đến từ AWS bị tấn công, mà từ quyền cấp quá rộng: một access key quyền admin dán trong code, một script chỉ cần đọc S3 nhưng được quyền xóa mọi thứ. IAM là nơi bạn quyết định điều đó.",
      concepts: [
        { term: "IAM", vi: "Quản lý danh tính và truy cập", def: "Dịch vụ quản lý ai được truy cập tài nguyên nào với quyền gì." },
        { term: "IAM user / group", vi: "Người dùng / Nhóm", def: "Danh tính có thông tin đăng nhập dài hạn / tập người dùng chung quyền." },
        { term: "IAM role", vi: "Vai trò", def: "Danh tính có quyền nhưng không gắn với một người; dịch vụ hoặc người \"đảm nhận\" để nhận thông tin tạm thời." },
        { term: "Policy", vi: "Chính sách quyền", def: "Tài liệu JSON liệt kê hành động được phép hoặc bị cấm trên tài nguyên nào." },
        { term: "Access key", vi: "Khóa truy cập", def: "Cặp khóa để chương trình gọi AWS; là thông tin dài hạn, dễ lộ." },
        { term: "Least privilege", vi: "Quyền tối thiểu", def: "Chỉ cấp quyền cần thiết cho đúng việc." }
      ],
      body: `
<p>IAM giống <strong>hệ thống thẻ ra vào</strong> của một tòa văn phòng: mỗi người một thẻ (user), thẻ chỉ mở được các phòng cần cho công việc (policy), khách đến làm việc một buổi được cấp <strong>thẻ tạm</strong> trả lại cuối ngày (role, thông tin tạm thời). Đưa thẻ tổng cho nhân viên thời vụ là thứ không bao giờ làm.</p>

<h3>Thực hành tốt theo AWS</h3>
<p>Trang IAM security best practices liệt kê, gồm [[aws-iam-bp]]:</p>
<ul>
  <li><strong>Người dùng là người</strong> đăng nhập qua liên kết với nhà cung cấp danh tính, dùng <strong>thông tin tạm thời</strong>; AWS gợi ý IAM Identity Center để quản lý tập trung.</li>
  <li><strong>Ứng dụng chạy trên AWS dùng IAM role</strong>; không cần phát access key dài hạn cho chúng.</li>
  <li><strong>Bật MFA</strong>, ưu tiên loại chống lừa đảo như passkey, khóa bảo mật.</li>
  <li>Trường hợp buộc dùng access key dài hạn: <strong>thay khóa khi cần</strong>, ví dụ khi nhân viên nghỉ việc.</li>
  <li><strong>Quyền tối thiểu</strong>: chỉ cấp quyền cần để làm việc đó; có thể bắt đầu từ policy do AWS quản lý rồi thu hẹp dần.</li>
  <li><strong>IAM Access Analyzer</strong> có thể tạo policy chi tiết dựa trên hoạt động thực tế và kiểm tra policy trước khi lưu.</li>
  <li><strong>Định kỳ rà soát và xóa</strong> người dùng, role, quyền, policy, thông tin đăng nhập không còn dùng.</li>
</ul>
<p>Và với tài khoản root: tạo người dùng quản trị cho việc hằng ngày thay vì dùng root [[aws-root]].</p>

<h3>Đọc một policy</h3>
<pre><code>{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject"],
      "Resource": "arn:aws:s3:::huytoan-bao-cao/exports/*"
    }
  ]
}</code></pre>
<p>Đọc: cho phép (<code>Effect</code>) đúng một hành động (<code>Action</code>: đọc object) trên đúng các file trong thư mục <code>exports/</code> của một bucket (<code>Resource</code>). Policy minh họa; tên bucket là giả định. Dấu hiệu nguy hiểm khi đọc policy: <code>\"Action\": \"*\"</code> hoặc <code>\"Resource\": \"*\"</code>.</p>

<h3>So với Firebase</h3>
<p>Dự án Firebase thực chất là một dự án Google Cloud có thêm cấu hình Firebase, và quyền IAM của dự án <strong>dùng chung</strong> giữa Firebase và Google Cloud [[fb-projects]]. Vậy có hai lớp quyền khác nhau:</p>
<div class="table-wrap"><table>
<thead><tr><th>Lớp</th><th>Firebase / Google Cloud</th><th>AWS</th></tr></thead>
<tbody>
<tr><td>Ai quản trị dự án, chạy script server</td><td>Google Cloud IAM (vai trò của tài khoản, service account)</td><td>IAM user, role, policy</td></tr>
<tr><td>Người dùng app được đọc ghi gì</td><td>Firebase Auth + Security Rules</td><td>Thường là code backend kiểm quyền, hoặc dịch vụ như Cognito</td></tr>
</tbody></table></div>
<p>Nhắc lại từ C0.5: Admin SDK chạy bằng quyền IAM, bỏ qua Security Rules.</p>

<div class="practice">
<h4>Áp dụng khi làm cho khách</h4>
<ul>
  <li>Xin quyền <strong>đủ cho việc</strong>, có thời hạn; không nhận tài khoản root hay quyền admin toàn tài khoản.</li>
  <li>Khi bàn giao: liệt kê mọi user, role, key đã tạo; xóa những gì của riêng bạn.</li>
  <li>Script chạy trên máy bạn cần gọi AWS: dùng cách đăng nhập tạm thời theo hướng dẫn hiện hành của AWS thay vì access key dài hạn; nếu buộc dùng key, để ngoài code, quyền tối thiểu.</li>
</ul>
</div>
`,
      example: `
<p><strong>Bài tập đọc: policy này cấp cho script xuất báo cáo. Có vấn đề gì?</strong></p>
<pre><code>{
  "Version": "2012-10-17",
  "Statement": [
    { "Effect": "Allow", "Action": "s3:*", "Resource": "*" }
  ]
}</code></pre>
<p><em>Đáp án:</em> script chỉ cần ghi file vào một thư mục của một bucket, nhưng policy cho <strong>mọi hành động S3</strong> (kể cả xóa bucket, đổi quyền công khai) trên <strong>mọi bucket</strong>. Thu hẹp: <code>\"Action\": [\"s3:PutObject\"]</code>, <code>\"Resource\": \"arn:aws:s3:::ten-bucket/exports/*\"</code>. Và cấp qua role nếu script chạy trên AWS.</p>
`,
      mistakes: [
        "Cấp quyền admin \"cho nhanh\".",
        "Dùng access key dài hạn cho ứng dụng chạy trên AWS thay vì role.",
        "Policy có Action hoặc Resource là \"*\" không cần thiết.",
        "Không thu hồi quyền sau khi dự án kết thúc.",
        "Nhầm IAM (quyền quản trị) với Security Rules (quyền người dùng app)."
      ],
      quiz: [
        { q: "Ứng dụng chạy trên AWS nên lấy quyền gọi dịch vụ khác bằng cách nào?", options: ["Access key của root", "IAM role (thông tin tạm thời)", "Mật khẩu người dùng", "Không cần quyền"], answer: 1, explain: "No need to distribute long lived credentials to workloads." },
        { q: "Quyền tối thiểu nghĩa là gì?", options: ["Cấp ít người dùng", "Chỉ cấp quyền cần để làm việc đó", "Không cấp quyền nào", "Cấp quyền đọc cho mọi người"], answer: 1, explain: "Grant only the permissions required." },
        { q: "Quyền IAM trong dự án Firebase quan hệ thế nào với Google Cloud?", options: ["Tách biệt hoàn toàn", "Dùng chung giữa Firebase và Google Cloud", "Firebase không có IAM", "Chỉ áp cho Firestore"], answer: 1, explain: "Theo Understand Firebase projects." }
      ]
    },

    /* ---------------------------------------------------------------- C7.3 */
    {
      id: "c7-3",
      keypoints: [
        "EC2 là máy chủ ảo: bạn chọn loại máy (CPU, RAM), ảnh hệ điều hành (AMI), tường lửa (security group), khóa đăng nhập (key pair); trả theo giây khi chạy (tối thiểu 60 giây).",
        "Với EC2 bạn tự lo hệ điều hành và vá bảo mật; máy chạy cả khi không có ai dùng.",
        "Lambda là serverless: chạy code khi có sự kiện, không quản lý máy chủ; tính tiền theo số lần gọi và thời gian chạy; mặc định tối đa 15 phút mỗi lần gọi.",
        "Chọn: việc ngắn, chạy theo sự kiện, khối lượng thất thường → Lambda (tương đương Cloud Functions for Firebase). Việc chạy liên tục, cần cài phần mềm riêng, cần kiểm soát hệ điều hành → EC2.",
        "Security group mở cổng quản trị (SSH) cho mọi địa chỉ là lỗi cấu hình phổ biến."
      ],
      title: "Chạy code: EC2 và Lambda",
      minutes: 30,
      level: "Practical",
      prereq: ["c7-2", "b1-5"],
      sources: ["aws-ec2", "aws-lambda", "aws-srm"],
      problem: "Khách muốn \"đưa script đồng bộ đơn hàng lên cloud chạy mỗi giờ\". Thuê một máy chủ chạy 24/7 cho việc 30 giây mỗi giờ là lãng phí và thêm việc vá hệ điều hành; nhưng không phải việc nào cũng hợp với serverless. Bài này giúp chọn đúng.",
      concepts: [
        { term: "EC2 instance", vi: "Máy chủ ảo EC2", def: "Một máy chủ ảo trên AWS." },
        { term: "Instance type", vi: "Loại máy", def: "Cấu hình CPU, bộ nhớ, mạng, lưu trữ của máy ảo." },
        { term: "AMI", vi: "Ảnh máy", def: "Mẫu cấu hình sẵn gồm hệ điều hành và phần mềm để tạo máy ảo." },
        { term: "Security group", vi: "Nhóm bảo mật", def: "Tường lửa ảo quy định cổng, giao thức, địa chỉ nào được kết nối vào máy." },
        { term: "Serverless function", vi: "Hàm không máy chủ", def: "Đoạn code chạy khi có sự kiện, nhà cung cấp lo máy chủ." },
        { term: "Trigger / Event source", vi: "Nguồn kích hoạt", def: "Thứ gọi hàm chạy: lịch, request HTTP, file mới, tin nhắn hàng đợi." }
      ],
      body: `
<p>EC2 giống <strong>thuê nguyên một chiếc xe tải kèm tài xế riêng</strong>: chở được mọi thứ, chạy bao lâu cũng được, nhưng trả tiền cả lúc xe đứng chờ, và tự lo bảo dưỡng. Lambda giống <strong>gọi xe công nghệ</strong>: có việc mới gọi, trả theo chuyến, không lo bảo dưỡng, nhưng mỗi chuyến có giới hạn quãng đường.</p>

<h3>EC2</h3>
<p>EC2 cung cấp năng lực tính toán theo nhu cầu; một instance là <strong>máy chủ ảo</strong> trên AWS. Các khái niệm cần biết [[aws-ec2]]:</p>
<ul>
  <li><strong>Instance type</strong>: mỗi loại cân bằng khác nhau giữa CPU, bộ nhớ, mạng, lưu trữ.</li>
  <li><strong>AMI</strong>: mẫu cấu hình sẵn gồm hệ điều hành và phần mềm.</li>
  <li><strong>Security group</strong>: tường lửa ảo quy định giao thức, cổng, dải địa chỉ được kết nối vào máy.</li>
  <li><strong>Key pair</strong>: AWS giữ khóa công khai, bạn giữ khóa riêng ở nơi an toàn.</li>
  <li><strong>On-Demand</strong>: trả theo giây, tối thiểu 60 giây, không cam kết dài hạn.</li>
  <li>Ổ lưu tạm (instance store) <strong>mất dữ liệu</strong> khi dừng hoặc xóa máy.</li>
</ul>
<p>Với EC2, khách hàng tự quản lý hệ điều hành, gồm cập nhật và vá bảo mật [[aws-srm]].</p>

<h3>Lambda</h3>
<ul>
  <li>Dịch vụ tính toán serverless: <strong>chạy code mà không phải cấp phát hay quản lý máy chủ</strong> [[aws-lambda]].</li>
  <li>Chạy khi có sự kiện hoặc lời gọi API: viết một hàm xử lý, nối với nguồn kích hoạt như API Gateway, S3, SQS, EventBridge [[aws-lambda]].</li>
  <li>Tính tiền theo số lần gọi và thời gian chạy (GB-giây); không cam kết trước [[aws-lambda]].</li>
  <li>Mặc định tối đa <strong>15 phút mỗi lần gọi</strong> với loại hàm sự kiện (một số chế độ khác có giới hạn khác) [[aws-lambda]].</li>
</ul>

<div class="practice">
<h4>Chọn EC2 hay Lambda</h4>
<div class="table-wrap"><table>
<thead><tr><th>Câu hỏi</th><th>Nghiêng về Lambda</th><th>Nghiêng về EC2</th></tr></thead>
<tbody>
<tr><td>Chạy bao lâu mỗi lần?</td><td>Vài giây đến vài phút</td><td>Liên tục, hoặc rất lâu</td></tr>
<tr><td>Khi nào chạy?</td><td>Theo lịch, theo sự kiện, thất thường</td><td>Luôn phải sẵn sàng, tải đều</td></tr>
<tr><td>Cần cài phần mềm đặc biệt, quyền hệ điều hành?</td><td>Không</td><td>Có</td></tr>
<tr><td>Ai vá hệ điều hành?</td><td>AWS</td><td>Bạn</td></tr>
</tbody></table></div>
<p>Với việc của bạn: script đồng bộ mỗi giờ, xử lý khi có file mới, webhook nhận tin → Lambda. Trong Firebase, thứ tương đương là Cloud Functions for Firebase. Vẫn áp dụng: chống chạy trùng (B7.4), thử lại có giới hạn (A3.3), log và cảnh báo (B6.5).</p>
<h4>Lỗi cấu hình EC2 hay gặp</h4>
<ul>
  <li>Security group mở cổng SSH (22) hoặc cổng database cho <code>0.0.0.0/0</code> (mọi địa chỉ internet).</li>
  <li>Để khóa riêng (file .pem) trong repo hoặc thư mục chia sẻ.</li>
  <li>Quên dừng/xóa máy thử.</li>
</ul>
</div>
`,
      example: `
<p><strong>Ba yêu cầu, chọn gì?</strong></p>
<ol>
  <li>Mỗi đêm 1 giờ sáng, tổng hợp đơn trong ngày ra file CSV (chạy khoảng 1 phút).</li>
  <li>Chạy một phần mềm kế toán cũ cần Windows và cài đặt riêng, nhân viên đăng nhập cả ngày.</li>
  <li>Khi khách gửi form đặt tiệc, gửi tin cho quản lý.</li>
</ol>
<p><em>Đáp án:</em> (1) Lambda theo lịch, hoặc nếu đang dùng Firebase thì hàm theo lịch của Cloud Functions; tính tiền vài phút mỗi tháng thay vì máy chạy 24/7. (2) EC2 (máy ảo Windows), vì cần phần mềm riêng và chạy liên tục; bạn chịu trách nhiệm vá. (3) Hàm serverless theo sự kiện (Lambda hoặc Cloud Functions), hoặc n8n nếu đã có (C0.6).</p>
`,
      mistakes: [
        "Thuê EC2 chạy 24/7 cho việc vài phút mỗi ngày.",
        "Đưa việc chạy lâu hơn giới hạn thời gian vào Lambda.",
        "Mở SSH cho mọi địa chỉ.",
        "Không vá hệ điều hành EC2 vì nghĩ \"AWS lo\".",
        "Lưu dữ liệu quan trọng ở ổ lưu tạm của máy."
      ],
      quiz: [
        { q: "Lambda tính tiền thế nào?", options: ["Theo tháng cố định", "Theo số lần gọi và thời gian chạy", "Theo số người dùng", "Miễn phí"], answer: 1, explain: "Per-request + GB-seconds." },
        { q: "Security group của EC2 là gì?", options: ["Nhóm người dùng", "Tường lửa ảo quy định cổng, địa chỉ được kết nối vào máy", "Ổ cứng", "Bản sao lưu"], answer: 1, explain: "A virtual firewall." },
        { q: "Hàm Lambda loại sự kiện mặc định chạy tối đa bao lâu mỗi lần?", options: ["30 giây", "15 phút", "1 giờ", "Không giới hạn"], answer: 1, explain: "Up to 15 minutes per invocation by default." }
      ]
    },

    /* ---------------------------------------------------------------- C7.4 */
    {
      id: "c7-4",
      keypoints: [
        "S3: lưu file dạng object trong bucket, mỗi object có key duy nhất. Block Public Access bật mặc định: giữ nguyên trừ khi chắc chắn cần mở.",
        "S3 Versioning giữ mọi phiên bản của object để khôi phục khi ghi đè hoặc xóa nhầm.",
        "RDS: database quan hệ được quản lý (PostgreSQL, MySQL…); AWS lo sao lưu, vá phần mềm, phát hiện lỗi; bạn lo thiết kế bảng và tối ưu truy vấn.",
        "DynamoDB: NoSQL serverless dạng key-value và document, không quản lý máy chủ, trả theo lượt đọc ghi (chế độ on-demand). Gần với Firestore.",
        "Chọn theo dữ liệu: file → S3; dữ liệu nghiệp vụ có quan hệ, cần JOIN, báo cáo → RDS (PostgreSQL); truy cập theo khóa, quy mô lớn, mẫu truy vấn biết trước → DynamoDB."
      ],
      title: "Lưu dữ liệu: S3, RDS, DynamoDB",
      minutes: 30,
      level: "Practical",
      prereq: ["c7-3", "b3-1", "b3-4"],
      sources: ["aws-s3", "aws-rds", "aws-dynamo"],
      problem: "Khách có hóa đơn PDF, dữ liệu bán hàng và nhật ký thiết bị, và hỏi \"lưu trên AWS thế nào?\". Ba loại dữ liệu này hợp với ba dịch vụ khác nhau. Bài B3 đã dạy phân biệt database và kho file; bài này gắn tên dịch vụ AWS vào đúng chỗ.",
      concepts: [
        { term: "Object storage", vi: "Lưu trữ đối tượng", def: "Lưu file kèm metadata, truy cập bằng khóa, không theo cây thư mục thật." },
        { term: "Bucket / Object / Key", vi: "Thùng / Đối tượng / Khóa", def: "Bucket chứa object; object là file và metadata; key là định danh duy nhất của object trong bucket." },
        { term: "Versioning", vi: "Lưu phiên bản", def: "Giữ nhiều phiên bản của cùng một object." },
        { term: "Managed database", vi: "Database được quản lý", def: "Nhà cung cấp lo cài đặt, sao lưu, vá; bạn lo dữ liệu và truy vấn." },
        { term: "Key-value / Document", vi: "Khóa-giá trị / Tài liệu", def: "Mô hình NoSQL truy cập bản ghi bằng khóa; document lưu dữ liệu lồng nhau như JSON." }
      ],
      body: `
<p>Ba kiểu kho: <strong>kho chứa thùng hàng</strong> (S3: cất file, mỗi thùng một mã), <strong>sổ cái có các cột liên kết với nhau</strong> (RDS: bảng, quan hệ, đối chiếu), và <strong>tủ hồ sơ rút theo mã</strong> (DynamoDB: biết mã là lấy ra ngay, nhưng muốn tổng hợp chéo thì phải chuẩn bị từ trước).</p>

<h3>S3</h3>
<ul>
  <li>Dịch vụ lưu trữ đối tượng: dữ liệu lưu thành object trong <strong>bucket</strong>; object là file kèm metadata; mỗi object có <strong>key</strong> là định danh duy nhất trong bucket [[aws-s3]].</li>
  <li><strong>Block Public Access bật mặc định</strong> ở cấp bucket; AWS khuyên giữ bật trừ khi chắc chắn cần tắt cho trường hợp cụ thể [[aws-s3]].</li>
  <li><strong>Versioning</strong> giữ nhiều phiên bản của object để lấy lại và khôi phục; khi bật, mỗi object thêm vào có version ID riêng [[aws-s3]].</li>
</ul>
<p>Tương đương trong Firebase: Cloud Storage for Firebase (B3.4). Cùng nguyên tắc: file riêng tư mặc định, cấp quyền xem có thời hạn, database chỉ lưu đường dẫn và metadata.</p>

<h3>RDS</h3>
<ul>
  <li>Dịch vụ giúp dựng, vận hành, mở rộng database quan hệ trên AWS; hỗ trợ IBM Db2, MariaDB, SQL Server, MySQL, Oracle, PostgreSQL [[aws-rds]].</li>
  <li>RDS lo <strong>sao lưu, vá phần mềm, phát hiện lỗi và phục hồi</strong>; bạn vẫn lo <strong>thiết kế và tối ưu truy vấn</strong>, vì hiệu năng phụ thuộc thiết kế, kích thước, phân bố dữ liệu và mẫu truy vấn [[aws-rds]].</li>
  <li>Có sao lưu tự động hoặc snapshot thủ công để khôi phục [[aws-rds]].</li>
</ul>
<p>Mọi thứ ở C0.1, C2.5, B6.4 (SQL, JOIN, index, EXPLAIN) áp dụng thẳng cho RDS PostgreSQL.</p>

<h3>DynamoDB</h3>
<ul>
  <li>Database NoSQL serverless, quản lý hoàn toàn, phân tán, hiệu năng mili giây một chữ số ở mọi quy mô; hỗ trợ mô hình key-value và document [[aws-dynamo]].</li>
  <li>Không phải cấp máy chủ, vá, cài đặt; chế độ on-demand trả theo lượt đọc ghi [[aws-dynamo]].</li>
</ul>
<p>Về tư duy, DynamoDB gần Firestore: thiết kế dữ liệu theo cách sẽ truy vấn, không JOIN tùy ý như SQL.</p>

<div class="practice">
<h4>Chọn nơi lưu</h4>
<div class="table-wrap"><table>
<thead><tr><th>Dữ liệu</th><th>AWS</th><th>Firebase / Google</th></tr></thead>
<tbody>
<tr><td>Ảnh, PDF hóa đơn, file xuất</td><td>S3</td><td>Cloud Storage for Firebase</td></tr>
<tr><td>Đơn hàng, công nợ, kho cần JOIN, báo cáo, transaction nhiều bảng</td><td>RDS (PostgreSQL)</td><td>Cloud SQL; hoặc Supabase (PostgreSQL)</td></tr>
<tr><td>Truy cập theo khóa, đồng bộ app, mẫu truy vấn biết trước</td><td>DynamoDB</td><td>Firestore</td></tr>
</tbody></table></div>
<p>Với khách SME làm kế toán, báo cáo nhiều: PostgreSQL thường hợp hơn NoSQL. Với app nhỏ cần realtime, offline: Firestore/DynamoDB tiện hơn. Dù chọn gì: bật sao lưu và thử khôi phục (B4.4).</p>
<h4>Lỗi hay gặp</h4>
<ul>
  <li>Tắt Block Public Access để \"chia sẻ cho nhanh\" một file, lộ cả bucket.</li>
  <li>Database RDS cho phép kết nối từ mọi địa chỉ internet.</li>
  <li>Không bật versioning cho bucket chứa chứng từ.</li>
</ul>
</div>
`,
      example: `
<p><strong>Thiết kế lưu trữ cho bài toán \"hóa đơn PDF + dữ liệu bán hàng\" trên AWS:</strong></p>
<ul>
  <li>PDF hóa đơn: S3 bucket riêng tư, versioning bật, key dạng <code>invoices/2026/11/HD-0105.pdf</code>.</li>
  <li>Bảng hóa đơn trong RDS PostgreSQL: số hóa đơn, khách, tổng tiền, trạng thái, <code>s3_key</code>, người tạo, thời điểm tạo.</li>
  <li>Người dùng xem PDF: backend kiểm quyền rồi tạo đường dẫn tạm có thời hạn (tương tự signed URL ở B3.4).</li>
  <li>Quyền: script xuất hóa đơn có role chỉ được ghi vào <code>invoices/</code> (C7.2).</li>
</ul>
`,
      mistakes: [
        "Lưu file PDF trực tiếp vào database.",
        "Tắt Block Public Access.",
        "Chọn NoSQL cho dữ liệu kế toán cần đối chiếu, JOIN nhiều.",
        "Nghĩ \"được quản lý\" là không cần tối ưu truy vấn.",
        "Không thử khôi phục từ bản sao lưu."
      ],
      quiz: [
        { q: "Block Public Access của bucket S3 mới mặc định thế nào?", options: ["Tắt", "Bật", "Tùy region", "Không tồn tại"], answer: 1, explain: "Turned on at the bucket level by default." },
        { q: "Với RDS, việc nào vẫn thuộc về bạn?", options: ["Sao lưu tự động", "Vá phần mềm database", "Thiết kế bảng và tối ưu truy vấn", "Phát hiện lỗi phần cứng"], answer: 2, explain: "Theo tài liệu RDS." },
        { q: "Dịch vụ AWS nào gần với Firestore nhất về mô hình dữ liệu?", options: ["RDS", "DynamoDB", "S3", "EC2"], answer: 1, explain: "NoSQL key-value và document." }
      ]
    },

    /* ---------------------------------------------------------------- C7.5 */
    {
      id: "c7-5",
      keypoints: [
        "VPC là mạng riêng ảo; subnet là dải địa chỉ trong một Availability Zone; internet gateway nối VPC với internet; route table quyết định đường đi.",
        "Mẫu cơ bản: thứ cần nhận truy cập từ internet ở subnet có đường ra internet; database ở subnet không có đường trực tiếp ra internet.",
        "CloudWatch: metrics (số đo), logs (nhật ký), alarms (cảnh báo theo ngưỡng, có thể tự kích hoạt hành động). Áp dụng bốn tín hiệu vàng (B6.5).",
        "Dự án Firebase là dự án Google Cloud có thêm cấu hình Firebase; gần như mỗi dịch vụ AWS lõi có bản tương đương ở Google Cloud/Firebase.",
        "Freelance: học khái niệm qua Firebase bạn đang dùng; học thao tác AWS khi dự án của khách cần, bắt đầu từ IAM và chi phí."
      ],
      title: "Mạng và giám sát: VPC, CloudWatch; đối chiếu với Firebase",
      minutes: 30,
      level: "Practical",
      prereq: ["c7-4", "b6-5"],
      sources: ["aws-vpc", "aws-cw", "fb-projects"],
      problem: "Đọc sơ đồ kiến trúc AWS của khách, bạn sẽ gặp các hộp VPC, subnet, gateway và một biểu đồ CloudWatch. Không cần là kỹ sư mạng, nhưng cần đọc được: cái gì công khai ra internet, cái gì nằm kín bên trong, và hệ thống đang được theo dõi thế nào.",
      concepts: [
        { term: "VPC", vi: "Mạng riêng ảo", def: "Mạng ảo riêng trên AWS, giống mạng nội bộ trong một trung tâm dữ liệu." },
        { term: "Subnet", vi: "Mạng con", def: "Dải địa chỉ IP trong VPC, nằm trong một Availability Zone." },
        { term: "Internet gateway", vi: "Cổng internet", def: "Thành phần nối VPC với internet." },
        { term: "Route table", vi: "Bảng định tuyến", def: "Quy định lưu lượng từ subnet hoặc gateway đi về đâu." },
        { term: "Metric / Log / Alarm", vi: "Số đo / Nhật ký / Cảnh báo", def: "Ba thành phần chính của CloudWatch." }
      ],
      body: `
<p>VPC giống <strong>khuôn viên một khu nhà máy có tường rào</strong>: có cổng chính ra đường lớn (internet gateway), có khu tiếp khách gần cổng (subnet công khai), có kho két nằm sâu bên trong không có lối ra đường (subnet riêng), và bảng chỉ dẫn đường đi nội bộ (route table).</p>

<h3>VPC</h3>
<ul>
  <li>VPC là mạng ảo rất giống một mạng truyền thống bạn vận hành trong trung tâm dữ liệu của mình [[aws-vpc]].</li>
  <li><strong>Subnet</strong> là một dải địa chỉ IP trong VPC và phải nằm trong một Availability Zone [[aws-vpc]].</li>
  <li><strong>Gateway</strong> nối VPC với mạng khác; internet gateway nối VPC ra internet [[aws-vpc]].</li>
  <li><strong>Route table</strong> quyết định lưu lượng từ subnet hoặc gateway đi về đâu [[aws-vpc]].</li>
</ul>
<div class="practice"><p>Cách hiểu thông dụng: subnet có đường đi tới internet gateway thường gọi là <strong>subnet công khai</strong>, không có thì là <strong>subnet riêng</strong>. Mẫu cơ bản: máy chủ web hoặc bộ cân bằng tải ở subnet công khai; database (RDS) ở subnet riêng, chỉ nhận kết nối từ máy chủ ứng dụng qua security group.</p></div>

<h3>CloudWatch</h3>
<ul>
  <li>Theo dõi tài nguyên AWS và ứng dụng chạy trên AWS theo thời gian thực [[aws-cw]].</li>
  <li><strong>Metrics</strong> thu thập số đo hiệu năng theo chu kỳ; <strong>Logs</strong> từ dịch vụ AWS và ứng dụng lưu theo nhóm và luồng [[aws-cw]].</li>
  <li><strong>Alarms</strong> theo dõi metric theo ngưỡng bạn đặt, tự cảnh báo khi vượt và có thể kích hoạt hành động tự động [[aws-cw]].</li>
</ul>
<p>Nguyên tắc chọn cảnh báo vẫn như B6.5: bốn tín hiệu vàng, cảnh báo theo triệu chứng, ít và hành động được.</p>

<h3>Đối chiếu với thứ bạn đang dùng</h3>
<p>Dự án Firebase thực chất là dự án Google Cloud có thêm cấu hình Firebase [[fb-projects]]. Vì vậy kiến thức Firebase của bạn chuyển sang AWS khá trực tiếp:</p>
<div class="practice">
<div class="table-wrap"><table>
<thead><tr><th>Việc</th><th>AWS</th><th>Firebase / Google Cloud</th><th>Bài</th></tr></thead>
<tbody>
<tr><td>Quyền quản trị</td><td>IAM</td><td>Google Cloud IAM</td><td>C7.2</td></tr>
<tr><td>Đăng nhập người dùng app</td><td>Cognito</td><td>Firebase Authentication</td><td>B7.1</td></tr>
<tr><td>Máy chủ ảo</td><td>EC2</td><td>Compute Engine</td><td>C7.3</td></tr>
<tr><td>Hàm serverless</td><td>Lambda</td><td>Cloud Functions for Firebase</td><td>C7.3</td></tr>
<tr><td>Lưu file</td><td>S3</td><td>Cloud Storage for Firebase</td><td>C7.4, B3.4</td></tr>
<tr><td>Database quan hệ</td><td>RDS</td><td>Cloud SQL</td><td>C7.4</td></tr>
<tr><td>NoSQL</td><td>DynamoDB</td><td>Firestore</td><td>C7.4</td></tr>
<tr><td>Mạng riêng</td><td>VPC</td><td>VPC</td><td>C7.5</td></tr>
<tr><td>Giám sát, log</td><td>CloudWatch</td><td>Cloud Monitoring, Cloud Logging</td><td>C7.5, B6.5</td></tr>
<tr><td>Ngân sách, cảnh báo chi phí</td><td>AWS Budgets</td><td>Cloud Billing budgets</td><td>C7.1</td></tr>
</tbody></table></div>
<p>Bảng đối chiếu là kinh nghiệm làm nghề để định hướng; tên và tính năng chi tiết của từng dịch vụ cần kiểm trên tài liệu chính thức khi dùng.</p>
<h4>Lộ trình AWS hợp lý cho bạn</h4>
<ol>
  <li>Bây giờ: học khái niệm qua Firebase/Google Cloud đang dùng (IAM, Storage, Functions, giám sát, ngân sách).</li>
  <li>Khi có thời gian rảnh: mở tài khoản AWS an toàn (C7.1), làm một dự án nhỏ: Lambda theo lịch ghi file vào S3, có role quyền tối thiểu, có Budget và alarm.</li>
  <li>Khi có khách dùng AWS: đọc kiến trúc của họ theo bảng trên, xin quyền tối thiểu, bắt đầu từ IAM và chi phí.</li>
</ol>
</div>
`,
      example: `
<p><strong>Bài tập đọc sơ đồ: cấu hình này có vấn đề gì?</strong></p>
<pre><code>VPC
├── Subnet A (có route tới Internet Gateway)
│   ├── EC2 web-app       security group: mở 443 cho 0.0.0.0/0, mở 22 cho 0.0.0.0/0
│   └── RDS postgres      security group: mở 5432 cho 0.0.0.0/0
└── Subnet B (không có route ra internet)
    └── (trống)
CloudWatch: không có alarm nào</code></pre>
<p><em>Đáp án:</em> (1) <strong>Database nằm ở subnet có đường ra internet</strong> và mở cổng 5432 cho mọi địa chỉ: chuyển RDS sang subnet B, chỉ cho phép kết nối từ security group của web-app. (2) SSH (22) mở cho mọi địa chỉ: giới hạn địa chỉ quản trị hoặc dùng cách truy cập quản trị không mở cổng. (3) Không có cảnh báo nào: tối thiểu cảnh báo lỗi, độ trễ, và ngân sách (B6.5, C7.1).</p>
`,
      mistakes: [
        "Đặt database ở subnet công khai, mở cổng cho mọi địa chỉ.",
        "Không có alarm nào, chờ khách báo lỗi.",
        "Tạo quá nhiều alarm, không ai đọc.",
        "Học thuộc 200 dịch vụ AWS thay vì nắm 7 dịch vụ lõi.",
        "Nghĩ kiến thức Firebase không dùng được cho AWS."
      ],
      quiz: [
        { q: "Subnet trong AWS VPC nằm trong mấy Availability Zone?", options: ["Nhiều", "Đúng một", "Không thuộc AZ nào", "Tùy loại"], answer: 1, explain: "A subnet must reside in a single Availability Zone." },
        { q: "CloudWatch alarm làm gì?", options: ["Lưu file", "Theo dõi metric theo ngưỡng, cảnh báo và có thể kích hoạt hành động", "Tạo máy chủ", "Quản lý người dùng"], answer: 1, explain: "Theo What is CloudWatch." },
        { q: "Dự án Firebase quan hệ thế nào với Google Cloud?", options: ["Không liên quan", "Là dự án Google Cloud có thêm cấu hình Firebase", "Chạy trên AWS", "Là một phần của Firestore"], answer: 1, explain: "Theo Understand Firebase projects." }
      ]
    }
  ]
});
