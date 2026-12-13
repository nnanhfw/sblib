/* Bảng tra công cụ — cú pháp hay dùng, kèm lưu ý.
   Nguồn kiểm tra ngày 18/11/2026. Mỗi bảng ghi nguồn chính thức; ví dụ là minh họa. */
window.LMS = window.LMS || { modules: {}, addModule(m) { this.modules[m.id] = m; } };

window.LMS.toolsheets = [
  {
    id: "sql", title: "SQL (PostgreSQL)", lessons: ["c0-1", "c2-5", "b6-4"],
    sources: [
      ["SELECT (thứ tự xử lý)", "https://www.postgresql.org/docs/current/sql-select.html"],
      ["Joins Between Tables", "https://www.postgresql.org/docs/current/tutorial-join.html"],
      ["Aggregate Functions", "https://www.postgresql.org/docs/current/tutorial-agg.html"],
      ["Comparison (NULL)", "https://www.postgresql.org/docs/current/functions-comparison.html"],
      ["Deletions", "https://www.postgresql.org/docs/current/tutorial-delete.html"],
      ["Using EXPLAIN", "https://www.postgresql.org/docs/current/using-explain.html"]
    ],
    groups: [
      { title: "Đọc dữ liệu", rows: [
        ["SELECT a, b FROM t;", "Lấy cột a, b từ bảng t", "Ghi rõ cột thay vì SELECT *"],
        ["WHERE status = 'posted'", "Lọc dòng trước khi gom nhóm", "Chuỗi dùng nháy đơn"],
        ["ORDER BY created_at DESC, id", "Sắp xếp", "Không có ORDER BY thì thứ tự không được đảm bảo"],
        ["LIMIT 50", "Lấy tối đa 50 dòng", "Luôn đi cùng ORDER BY"],
        ["DISTINCT", "Bỏ dòng trùng", "Thấy DISTINCT để \"chữa\" trùng: nghi JOIN nhân dòng"]
      ]},
      { title: "Tổng hợp", rows: [
        ["SUM(x), COUNT(*), AVG(x), MIN(x), MAX(x)", "Hàm tổng hợp", "COUNT(cot) bỏ qua NULL; COUNT(*) đếm mọi dòng"],
        ["GROUP BY customer_id", "Gom nhóm", "Gom theo mã/ID, không theo tên"],
        ["HAVING SUM(total) > 10000000", "Lọc nhóm sau khi tính tổng", "Không đặt hàm tổng hợp trong WHERE"],
        ["SUM(x) OVER (PARTITION BY k ORDER BY d)", "Lũy kế theo nhóm (window function)", "Giữ nguyên từng dòng"]
      ]},
      { title: "Nối bảng", rows: [
        ["FROM a JOIN b ON b.id = a.b_id", "Nối trong: chỉ dòng khớp", "Dòng không khớp bị bỏ"],
        ["FROM a LEFT JOIN b ON ...", "Giữ mọi dòng bảng a; cột b là NULL nếu không khớp", "Dùng cho báo cáo cần đủ danh sách"],
        ["o.total, c.code", "Ghi bí danh bảng trước cột", "Tránh lỗi khi thêm cột trùng tên"]
      ]},
      { title: "NULL và ngày", rows: [
        ["x IS NULL / x IS NOT NULL", "Kiểm rỗng", "Không viết x = NULL"],
        ["COALESCE(x, 0)", "Thay NULL bằng 0", "Chỉ khi 0 đúng nghĩa nghiệp vụ"],
        ["created_at >= '2026-11-01' AND created_at < '2026-12-01'", "Lọc trọn tháng", "Không dùng <= ngày cuối với cột có giờ"]
      ]},
      { title: "Sửa dữ liệu (cẩn thận)", rows: [
        ["BEGIN; ... ROLLBACK; / COMMIT;", "Chạy trong transaction để quay lui được", "Xem trước bằng SELECT cùng WHERE"],
        ["UPDATE t SET x = 1 WHERE id = 5;", "Sửa dòng", "Thiếu WHERE là sửa toàn bảng"],
        ["DELETE FROM t WHERE ...;", "Xóa dòng", "Thiếu WHERE là xóa toàn bảng, không hỏi xác nhận. Chứng từ: hủy, không xóa"]
      ]},
      { title: "Hiệu năng", rows: [
        ["EXPLAIN SELECT ...", "Xem kế hoạch truy vấn", "Seq Scan trên bảng lớn: cân nhắc index"],
        ["EXPLAIN ANALYZE ...", "Chạy thật và đo", "Với UPDATE/DELETE: bọc BEGIN … ROLLBACK"],
        ["CREATE INDEX ten ON t (cot1, cot2);", "Tạo chỉ mục", "Làm chậm ghi; bỏ index không dùng"]
      ]}
    ]
  },

  {
    id: "sheets", title: "Excel và Google Sheets", lessons: ["c0-9"],
    sources: [
      ["XLOOKUP (Excel)", "https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929"],
      ["XLOOKUP (Sheets)", "https://support.google.com/docs/answer/12405947"],
      ["FILTER (Excel)", "https://support.microsoft.com/en-us/office/filter-function-f4f7cb66-82eb-4767-8f7c-4877ad80c759"],
      ["FILTER (Sheets)", "https://support.google.com/docs/answer/3093197"],
      ["SUMIFS (Excel)", "https://support.microsoft.com/en-us/office/sumifs-function-c9e748f5-7ea7-455d-9406-611cebce642b"],
      ["QUERY (Sheets)", "https://support.google.com/docs/answer/3093343"],
      ["ARRAYFORMULA (Sheets)", "https://support.google.com/docs/answer/3093275"],
      ["IMPORTRANGE (Sheets)", "https://support.google.com/docs/answer/3093340"]
    ],
    groups: [
      { title: "Tra cứu", rows: [
        ["=XLOOKUP(ma, DM!A:A, DM!C:C, \"Không có\")", "Tìm mã trong cột A, trả giá trị cột C; không thấy thì trả \"Không có\"", "Mặc định khớp chính xác. Cả Excel (365/2021/2024) và Sheets đều có; Excel 2016/2019 không có"],
        ["=VLOOKUP(ma, A:D, 3, FALSE)", "Cách cũ: tìm ở cột đầu, trả cột thứ 3", "Phải ghi FALSE để khớp chính xác; chèn cột là hỏng"],
        ["=IFERROR(cong_thuc, 0)", "Lỗi thì trả 0", "Dễ giấu lỗi thật; dùng có chủ đích"]
      ]},
      { title: "Tổng có điều kiện", rows: [
        ["=SUMIFS(TT!F:F, TT!B:B, \"KH01\", TT!D:D, \">=\"&H1)", "Tổng cột F khi B = KH01 và D ≥ H1", "SUMIFS: cột cần cộng ở ĐẦU; SUMIF: ở CUỐI"],
        ["=COUNTIFS(B:B, \"KH01\", E:E, \"posted\")", "Đếm dòng thỏa nhiều điều kiện", ""],
        ["\"*cam*\"  /  \"~*\"", "Ký tự đại diện: * nhiều ký tự, ? một ký tự; ~ để tìm đúng dấu * hoặc ?", ""]
      ]},
      { title: "Lọc và mảng động", rows: [
        ["=FILTER(A2:E, E2:E=\"posted\")", "Trả các dòng thỏa điều kiện", "Excel: không thấy gì và thiếu if_empty → #CALC!. Sheets: không thấy gì → #N/A"],
        ["=FILTER(A2:E, E2:E=\"posted\", \"Không có\")", "Excel: tham số thứ 3 là giá trị khi rỗng", "Sheets: tham số thứ 3 trở đi là điều kiện tiếp theo, không phải giá trị khi rỗng"],
        ["=SORT(...), =UNIQUE(...)", "Sắp xếp, lấy giá trị duy nhất (kết quả tràn xuống ô bên dưới)", "Để trống vùng kết quả tràn ra"],
        ["=ARRAYFORMULA(B2:B*C2:C)", "Sheets: áp công thức cho cả cột một lần", "Excel 365 tính mảng tự động, không cần hàm này"]
      ]},
      { title: "Chỉ có ở Google Sheets", rows: [
        ["=QUERY(A1:E, \"select B, sum(E) where D = 'posted' group by B\", 1)", "Truy vấn kiểu SQL trên vùng dữ liệu", "Mỗi cột nên một kiểu dữ liệu; cột trộn kiểu thì giá trị thiểu số thành rỗng"],
        ["=IMPORTRANGE(\"url_file\", \"Sheet1!A1:D\")", "Lấy dữ liệu từ file Sheets khác", "Lần đầu phải bấm Allow Access; ai sửa được file đích sẽ đọc được vùng nguồn"]
      ]},
      { title: "Chữ và ngày", rows: [
        ["=TEXT(A2, \"dd/mm/yyyy\")", "Đổi số/ngày thành chữ theo định dạng", "Kết quả là chữ, không tính toán tiếp được"],
        ["=VALUE(\"1200000\")", "Đổi chữ thành số", "Kiểm dấu phân cách theo cài đặt vùng (locale)"],
        ["=TRIM(A2)", "Bỏ khoảng trắng thừa", "Mã khách có khoảng trắng là nguyên nhân hay gặp khi tra cứu không ra"],
        ["=EOMONTH(A2, 0)", "Ngày cuối tháng của A2", ""]
      ]}
    ]
  },

  {
    id: "git", title: "Git", lessons: ["b4-1", "c3-3"],
    sources: [
      ["git-diff", "https://git-scm.com/docs/git-diff"],
      ["git-revert", "https://git-scm.com/docs/git-revert"],
      ["git-restore", "https://git-scm.com/docs/git-restore"],
      ["Git Reference", "https://git-scm.com/docs"]
    ],
    groups: [
      { title: "Hằng ngày", rows: [
        ["git status", "Xem file đã đổi, đã add", "Chạy trước mọi lệnh khác"],
        ["git diff", "Xem thay đổi chưa add", "+ thêm, - xóa"],
        ["git diff --stat", "Tổng quan file nào đổi bao nhiêu dòng", "Bước 1 khi đọc diff AI"],
        ["git add duong/dan/file", "Đưa file vào hàng chờ commit", "Tránh git add . khi có file lạ"],
        ["git diff --staged", "Xem đúng thứ sắp commit", "Đồng nghĩa --cached"],
        ["git commit -m \"Mô tả ngắn\"", "Ghi một mốc", "Commit nhỏ, một ý"],
        ["git log --oneline -10", "10 commit gần nhất", ""]
      ]},
      { title: "Nhánh và đồng bộ", rows: [
        ["git switch -c ten-nhanh", "Tạo và chuyển sang nhánh mới", "Làm việc mới trên nhánh riêng"],
        ["git switch main", "Về nhánh main", ""],
        ["git pull", "Lấy và gộp thay đổi từ remote", ""],
        ["git push -u origin ten-nhanh", "Đẩy nhánh lên remote", "Repo private; không đẩy secret"]
      ]},
      { title: "Quay lui", rows: [
        ["git restore --staged file", "Bỏ file khỏi hàng chờ commit", "Không đụng nội dung file"],
        ["git restore file", "Trả file về bản đã add/commit", "Mất thay đổi chưa commit của file đó"],
        ["git revert <commit>", "Tạo commit mới đảo ngược một commit cũ", "Giữ lịch sử; an toàn cho nhánh đã chia sẻ"],
        ["git reset --hard", "Bỏ mọi thay đổi chưa commit", "Nguy hiểm: mất việc đang làm"]
      ]}
    ]
  },

  {
    id: "terminal", title: "Terminal (macOS/Linux)", lessons: ["b4-2"],
    sources: [
      ["Command line crash course (MDN)", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line"]
    ],
    groups: [
      { title: "Di chuyển và xem", rows: [
        ["pwd", "In thư mục hiện tại", ""],
        ["ls  /  ls -lah", "Liệt kê file / kèm chi tiết, file ẩn", "Nhiều cờ gộp được: -lah"],
        ["cd ten-thu-muc  /  cd ..", "Vào thư mục / lên một cấp", "Bấm Tab để tự hoàn tất tên"],
        ["cat file.txt", "In nội dung file", "File dài dùng less"],
        ["man ls", "Xem hướng dẫn và các tùy chọn của lệnh", "Thoát bằng q"]
      ]},
      { title: "Tạo, chép, đổi tên, xóa", rows: [
        ["mkdir ten", "Tạo thư mục", ""],
        ["cp a.txt a.txt.bak", "Chép file", "Sao lưu trước khi sửa tay"],
        ["mv cu.txt moi.txt", "Di chuyển hoặc đổi tên", "Ghi đè nếu đích đã có"],
        ["rm file", "Xóa file", "Xóa vĩnh viễn, không vào thùng rác"],
        ["rm -r thu-muc", "Xóa thư mục và mọi thứ bên trong", "Kiểm kỹ đường dẫn; không có hoàn tác"]
      ]},
      { title: "Nối lệnh và tìm", rows: [
        ["ls | wc -l", "Đếm số mục (đưa đầu ra lệnh trước làm đầu vào lệnh sau)", "Dấu | là pipe"],
        ["grep -rn \"innerHTML\" src/", "Tìm chữ trong cả thư mục, kèm số dòng", "Dùng cho vòng \"đẩy cửa\" C3.2"],
        ["lệnh > file.txt  /  >> file.txt", "Ghi đầu ra ra file / ghi nối", "> ghi đè file có sẵn"]
      ]}
    ]
  },

  {
    id: "python", title: "Python và pandas", lessons: ["c0-3", "c1-2", "c2-4"],
    sources: [
      ["Python Tutorial", "https://docs.python.org/3/tutorial/index.html"],
      ["Input and Output", "https://docs.python.org/3/tutorial/inputoutput.html"],
      ["Errors and Exceptions", "https://docs.python.org/3/tutorial/errors.html"],
      ["Floating-Point Arithmetic", "https://docs.python.org/3/tutorial/floatingpoint.html"],
      ["pandas: Getting started", "https://pandas.pydata.org/docs/getting_started/index.html"],
      ["DataFrame.merge", "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html"]
    ],
    groups: [
      { title: "Python cơ bản", rows: [
        ["python3 -m venv .venv  →  source .venv/bin/activate", "Tạo và bật môi trường ảo (macOS/Linux)", "Mỗi dự án một môi trường"],
        ["for x in items:  /  for i in range(n):", "Duyệt phần tử / lặp n lần (0 tới n-1)", "Thụt lề là khối lệnh"],
        ["d.get(\"k\", 0)", "Đọc khóa có thể thiếu", "d[\"k\"] thiếu khóa → KeyError"],
        ["f\"Tổng: {total:,}\"", "Chèn giá trị vào chuỗi, phân cách hàng nghìn", ""],
        ["with open(p, \"w\", encoding=\"utf-8\") as f:", "Mở file để ghi, tự đóng", "\"w\" xóa nội dung cũ; \"a\" ghi nối"],
        ["from decimal import Decimal; Decimal(\"0.1\")", "Số thập phân chính xác", "Tạo từ chuỗi, không từ số thực"],
        ["try: ... except KeyError as e: ...", "Bắt lỗi cụ thể", "Không dùng except: pass"]
      ]},
      { title: "pandas", rows: [
        ["df = pd.read_excel(\"f.xlsx\", sheet_name=\"Ban\")", "Đọc Excel", "Cần openpyxl cho .xlsx"],
        ["df.head(), df.shape, df.dtypes", "Xem vài dòng, số dòng × cột, kiểu từng cột", "Kiểm kiểu số tiền sau khi đọc"],
        ["df[df[\"qty\"] > 0]", "Lọc dòng", ""],
        ["df[\"tt\"] = df[\"qty\"] * df[\"price\"]", "Thêm cột tính toán cho mọi dòng", ""],
        ["df.groupby(\"nhom\", as_index=False).agg(dt=(\"tt\", \"sum\"))", "Tổng theo nhóm", ""],
        ["df.merge(dm, on=\"ma\", how=\"left\", validate=\"many_to_one\", indicator=True)", "Nối bảng, giữ mọi dòng df, kiểm khóa bên phải duy nhất, đánh dấu nguồn từng dòng", "Mặc định how là inner; cột _merge = left_only là dòng không tìm thấy"],
        ["df.dropna(subset=[\"ma\", \"qty\"])", "Bỏ dòng thiếu ở các cột chỉ định", "dropna() không subset bỏ cả dòng thiếu ghi chú"],
        ["out.to_excel(\"output/bc.xlsx\", index=False)", "Ghi Excel", "Không ghi đè file nguồn"]
      ]}
    ]
  },

  {
    id: "js", title: "JavaScript và DOM", lessons: ["c1-2", "c1-5", "c2-3"],
    sources: [
      ["Grammar and types", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types"],
      ["Strict equality", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality"],
      ["Arrays", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Arrays"],
      ["DOM scripting", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting"],
      ["Events", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events"],
      ["Promises", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Promises"],
      ["innerHTML", "https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML"],
      ["Date", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date"]
    ],
    groups: [
      { title: "Ngôn ngữ", rows: [
        ["const a = 1; let b = 2;", "Hằng / biến gán lại được", "const vẫn sửa được nội dung object, mảng"],
        ["a === b,  a !== b", "So sánh không đổi kiểu", "Tránh =="],
        ["Number(x)", "Đổi chữ thành số", "\"37\" + 7 = \"377\""],
        ["x ?? 0", "Lấy 0 khi x là null/undefined", "Khác x || 0: || đổi cả 0 và \"\" thành 0"],
        ["o?.lines?.[0]?.price", "Đọc sâu, trả undefined thay vì lỗi nếu thiếu", "Đừng dùng để giấu dữ liệu sai"],
        ["arr.map(f), arr.filter(f), arr.reduce(f, 0)", "Biến đổi / lọc / cộng dồn", "Trả mảng/giá trị mới"],
        ["JSON.parse(s), JSON.stringify(o)", "Chữ → object / object → chữ", ""],
        ["new Date(2026, 10, 30)", "Ngày 30/11/2026 giờ địa phương", "Tháng đánh số từ 0"]
      ]},
      { title: "DOM và sự kiện", rows: [
        ["document.querySelector(\"#id\")", "Tìm phần tử đầu tiên khớp", "Không thấy → null"],
        ["document.querySelectorAll(\".cls\")", "Tìm mọi phần tử khớp", ""],
        ["el.textContent = s", "Đặt chữ thuần", "An toàn với dữ liệu người dùng"],
        ["el.innerHTML = s", "Chèn HTML", "Nguy cơ XSS nếu s đến từ người dùng"],
        ["el.classList.add(\"x\")", "Thêm class", ""],
        ["el.addEventListener(\"click\", (e) => {...})", "Gắn xử lý sự kiện", "e.target là phần tử bị bấm"],
        ["e.preventDefault()", "Chặn hành động mặc định (gửi form)", ""]
      ]},
      { title: "Bất đồng bộ", rows: [
        ["async function f() { const r = await fetch(u); }", "Chờ kết quả mạng", "await chỉ dùng trong hàm async"],
        ["if (!r.ok) throw new Error(\"HTTP \" + r.status);", "Kiểm lỗi HTTP", "fetch không tự báo lỗi khi 404/500"],
        ["try { ... } catch (err) { ... } finally { ... }", "Bắt lỗi, luôn dọn dẹp", "finally: mở khóa nút, tắt trạng thái đang tải"]
      ]}
    ]
  },

  {
    id: "rules", title: "Firestore Security Rules", lessons: ["c2-6", "b7-1", "b7-4"],
    sources: [
      ["Structuring rules", "https://firebase.google.com/docs/firestore/security/rules-structure"],
      ["Writing conditions", "https://firebase.google.com/docs/firestore/security/rules-conditions"],
      ["Get started", "https://firebase.google.com/docs/firestore/security/get-started"]
    ],
    groups: [
      { title: "Khung", rows: [
        ["rules_version = '2';", "Dùng phiên bản 2", "Đặt ở dòng đầu"],
        ["service cloud.firestore { match /databases/{database}/documents { ... } }", "Khung bắt buộc", ""],
        ["match /orders/{orderId} { ... }", "Áp cho mọi document trong orders", "Không tự áp cho subcollection"],
        ["match /{document=**}", "Khớp mọi document mọi cấp", "Nguy hiểm: chỉ cần MỘT rule cho phép là được"]
      ]},
      { title: "Quyền", rows: [
        ["allow get, list: if ...;", "Đọc một / truy vấn", ""],
        ["allow create: if ...;", "Tạo mới", ""],
        ["allow update: if ...;", "Sửa", "So request.resource.data với resource.data"],
        ["allow delete: if false;", "Cấm xóa", "Chứng từ chỉ hủy"]
      ]},
      { title: "Điều kiện", rows: [
        ["request.auth != null", "Đã đăng nhập", "Không đủ để coi là có quyền"],
        ["request.auth.uid", "UID người gọi", ""],
        ["request.resource.data.createdBy == request.auth.uid", "Ép ghi đúng người tạo", ""],
        ["request.resource.data.total is int && request.resource.data.total >= 0", "Kiểm kiểu và miền giá trị", ""],
        ["request.resource.data.total == resource.data.total", "Cấm đổi số tiền khi update", ""],
        ["get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role", "Đọc vai trò từ document khác", "Mỗi lần get() tính một lượt đọc; có giới hạn số lần"]
      ]}
    ]
  },

  {
    id: "gas", title: "Google Apps Script", lessons: ["c0-4"],
    sources: [
      ["Best practices", "https://developers.google.com/apps-script/guides/support/best-practices"],
      ["Quotas", "https://developers.google.com/apps-script/guides/services/quotas"],
      ["Installable triggers", "https://developers.google.com/apps-script/guides/triggers/installable"],
      ["LockService", "https://developers.google.com/apps-script/reference/lock/lock-service"]
    ],
    groups: [
      { title: "Sheets", rows: [
        ["const sh = SpreadsheetApp.getActive().getSheetByName(\"Ban\");", "Lấy sheet theo tên", "Đổi tên sheet là hỏng; tên đặt ở một chỗ"],
        ["const data = sh.getDataRange().getValues();", "Đọc cả vùng thành mảng 2 chiều một lần", "Đọc/ghi theo khối nhanh hơn rất nhiều so với từng ô"],
        ["sh.getRange(2, 1, rows.length, rows[0].length).setValues(rows);", "Ghi cả khối một lần", "Kích thước mảng phải khớp vùng"],
        ["data[i][3]", "Ô dòng i, cột thứ 4", "Chỉ số mảng từ 0; getRange đếm dòng/cột từ 1"]
      ]},
      { title: "Chạy an toàn", rows: [
        ["const lock = LockService.getScriptLock(); if (!lock.tryLock(30000)) return;", "Không cho hai lần chạy chồng nhau", "Lấy lock chưa phải giữ lock; phải tryLock/waitLock"],
        ["PropertiesService.getScriptProperties().setProperty(\"nextRow\", \"120\")", "Lưu vị trí để chạy tiếp lần sau", "Dùng khi chia lô vì giới hạn 6 phút"],
        ["CacheService.getScriptCache().put(k, v, 1500)", "Lưu tạm giữa các lần chạy", "Không phải nơi lưu chính"],
        ["Logger.log(x) / console.log(x)", "Ghi log để xem ở lịch sử thực thi", "Không log dữ liệu khách"]
      ]},
      { title: "Trigger", rows: [
        ["ScriptApp.newTrigger(\"fn\").timeBased().everyHours(1).create();", "Trigger chạy mỗi giờ", "Chạy bằng tài khoản người tạo; giờ chạy có thể lệch"],
        ["function onEdit(e) { ... }", "Trigger đơn giản khi sửa ô", "Không gọi được dịch vụ cần cấp quyền; dùng trigger cài đặt"]
      ]}
    ]
  }
];
