# LOST SIGNAL — Backlog Sprint 0

Danh sách 15 issue cục bộ, chưa đăng lên GitHub. Mỗi mục là một phiếu độc lập; ô trống không biểu thị kết quả review. [Quy ước Git](../git.md) · [Luồng](../design/flow.md)

**Mục tiêu:** Từ một bản sao sạch của repository, người khác có thể chạy website, vào phòng Pha lê, chỉnh sửa Python và xem các trạng thái giao diện mô phỏng. Chưa yêu cầu thực thi Python, di chuyển robot thật hay chấm bài.

**Mốc tham chiếu:** [main tại c479b42](https://github.com/Genaaaaa-cell/Game_learn_programming/tree/c479b42). Đây là kế hoạch giao việc, không phải báo cáo hoàn thành. Giữ lại nội dung đã có trong [README.md](../../README.md); không viết lại tài liệu chỉ để đủ số lượng.

- **Input:** dữ liệu, quyết định hoặc kết quả của task trước cần có để bắt đầu.
- **Output:** sản phẩm cụ thể bàn giao cho người làm task tiếp theo. Đường dẫn trong bảng và tên thư mục là vị trí đề xuất trong repository.
- **Nghiệm thu:** phép kiểm tra có thể lặp lại. Chỉ đánh dấu hoàn thành khi có bằng chứng; ghi rõ nếu chưa kiểm tra được.
- **P0:** bắt buộc. **P1:** có thể giảm độ chi tiết hình ảnh, không được bỏ luồng vào game. Chưa cần chốt logo hoàn chỉnh để làm bố cục.

## Thứ tự thực hiện

| Đợt | Task                                                      | Mốc bàn giao                                           |
| --- | --------------------------------------------------------- | ------------------------------------------------------ |
| A   | S0-01 → S0-02; sau đó S0-03 và S0-04 có thể làm song song | Đúng kho, có tài liệu và website chạy được             |
| B   | S0-05 → S0-06; song song S0-07 → S0-08 và S0-09           | Kiến trúc, hình ảnh và luồng màn hình thống nhất       |
| C   | S0-10 và S0-11 → S0-12 và S0-13                           | Chơi thử luồng giao diện từ trang đầu tới phòng Pha lê |
| D   | S0-14 → S0-15                                             | Kết quả kiểm thử và quyết định đóng Sprint             |

## S0-01 · Xác nhận môi trường phát triển — P0

**Input:** [repository GitHub](https://github.com/Genaaaaa-cell/Game_learn_programming), máy Windows, Git, Node.js, npm và thư mục làm việc dự kiến. Không phụ thuộc task khác.

**Việc cần làm**

- [ ] Tìm bản dự án đang làm trước khi clone. Nếu đã có, kiểm tra đúng kho và giữ nguyên thay đổi chưa commit. Nếu chưa có, clone vào thư mục mới.
- [ ] Mở đúng thư mục gốc làm workspace. Kiểm tra phiên bản công cụ và khả năng ghi trong thư mục dự án.
- [ ] Ghi lại đường dẫn, nhánh đang làm, commit gốc và các thay đổi cục bộ cần giữ. Không ghi URL chứa thông tin đăng nhập.

**Output:** một workspace phát triển được xác định rõ, cùng bản ghi phiên bản Git/Node/npm, nhánh, commit và trạng thái ban đầu. Dùng cho S0-02, S0-03 và S0-04.

**Nghiệm thu:** `git rev-parse --show-toplevel`, `git status -sb`, `git log -1 --oneline`, `node -v` và `npm -v` chạy được. Remote trỏ đúng dự án. Không yêu cầu có `package.json` ở bước này.

## S0-02 · Quản lý mã nguồn — P0

**Input:** workspace S0-01, [quy tắc phát triển hiện tại](../../README.md), cấu hình Git đang có.

**Việc cần làm**

- [ ] Bổ sung quy tắc loại trừ `node_modules/`, đầu ra build, coverage, log và biến môi trường cá nhân. Giữ các quy tắc cũ còn cần thiết; không bỏ qua mã nguồn hay lockfile.
- [ ] Ghi quy ước nhánh, commit và review. Ví dụ: `feature/S0-04-frontend`, `feat: khởi tạo giao diện web`.
- [ ] Chuẩn bị mẫu báo lỗi và yêu cầu tính năng. Soạn danh sách issue S0-01 tới S0-15 ở local; chỉ đăng lên GitHub nếu chủ dự án yêu cầu.

**Output:** cấu hình bỏ qua tệp đã cập nhật, hướng dẫn Git ngắn, hai mẫu issue và danh sách task sẵn sàng sử dụng.

**Nghiệm thu:** `git check-ignore -v --no-index node_modules/react/index.js dist/index.html .env` cho thấy cả ba bị bỏ qua. `git check-ignore --no-index src/main.tsx package.json package-lock.json` không in đường dẫn nào. Không cần push để chứng minh hoàn thành.

## S0-03 · Chuẩn hóa tài liệu sản phẩm — P0

**Input:** S0-01, README hiện có, [thiết kế game](../requirements/product.md), [tiêu chí và 14 ca kiểm thử](../requirements/acceptance.md), phiếu giao việc này.

**Việc cần làm**

- [ ] Giữ README làm trang dẫn đường. Đưa vào kho các phần còn thiếu: yêu cầu sản phẩm, luật chơi, backlog, tiêu chí nghiệm thu, 14 ca kiểm thử và danh sách quyết định chưa chốt.
- [ ] Phân biệt ba phạm vi: giao diện Sprint 0, bản thử hai phòng, phần còn lại của chương đầu. Tách yêu cầu chức năng khỏi yêu cầu về trình duyệt, khả năng đọc và an toàn.
- [ ] Dùng liên kết tương đối trong kho thay cho đường dẫn cá nhân. Ghi rõ tên LOST SIGNAL đang dùng cho bản thử.

**Output:** tài liệu tra cứu trong `docs/`, có mục lục trong README, mô tả đủ 15 task và 14 ca P1–P4, G1–G5, C1–C5. Không bắt buộc mỗi mục là một tài liệu riêng.

**Nghiệm thu:** từ README, người khác tìm được mục tiêu, người dùng, cách qua hai phòng, việc chưa làm trong Sprint 0 và tiêu chí 4/5. Không có liên kết phụ thuộc máy tác giả. Mỗi mã ca kiểm thử dẫn tới thao tác và kết quả mong đợi.

## S0-04 · Khởi tạo frontend — P0

**Input:** S0-01, quy tắc bỏ qua thư viện S0-02, phiên bản Node tương thích với bộ công cụ đã chọn. Nếu đã có frontend ở máy phát triển thì kiểm tra và bổ sung, không khởi tạo chồng.

**Việc cần làm**

- [ ] Khởi tạo React + TypeScript + Vite, giữ nguyên lịch sử Git và tài liệu. Cấu hình Tailwind CSS, React Router, Lucide React, ESLint, Prettier và Vitest.
- [ ] Tạo trang tối giản hiển thị LOST SIGNAL thay cho trang chào Vite. Thêm một kiểm thử xác nhận ứng dụng render tiêu đề.
- [ ] Khai báo các lệnh `dev`, `build`, `lint`, `test`, `typecheck` và lệnh kiểm tra định dạng. Cấu hình test chạy một lượt để có thể nghiệm thu tự động.

**Output:** mã nguồn frontend tối giản, manifest npm, lockfile, cấu hình công cụ, trang chạy local, một kiểm thử thật và hướng dẫn khởi động. Đây là bản web đầu tiên, chưa phải giao diện game.

**Nghiệm thu:** trên bản sao sạch, `npm ci` thành công; `npm run dev` hiển thị trang có tiêu đề LOST SIGNAL. `npm run typecheck`, `npm run lint`, `npm run test`, `npm run build` đều trả mã thành công. Chạy định dạng theo script đã khai báo. Không tính test rỗng là đạt.

## S0-05 · Tổ chức mã nguồn — P0

**Input:** frontend S0-04 và [cấu trúc mục tiêu](../../README.md).

**Việc cần làm**

- [ ] Tách khởi tạo ứng dụng, định tuyến, trang, thành phần giao diện dùng chung và dữ liệu phòng mẫu. Chỉ tạo thư mục có nội dung sử dụng được.
- [ ] Khai báo ít nhất hai tuyến: `/` và `/play`. Dữ liệu màn chơi không viết trực tiếp vào component hiển thị.
- [ ] Ghi ranh giới giữa giao diện, dữ liệu màn, logic mô phỏng và bộ chạy Python tương lai. Không cài Python hay viết engine tại đây.

**Output:** ứng dụng có hai tuyến tối giản, cấu trúc mã rõ trách nhiệm, cấu hình phòng mẫu có thể thay thế và sơ đồ thư mục phản ánh đúng phần đã tạo.

**Nghiệm thu:** mở trực tiếp và tải lại cả hai tuyến trên môi trường local. Đổi tên hoặc mục tiêu phòng trong dữ liệu mẫu không cần sửa component bố cục. Các kiểm tra của S0-04 vẫn đạt.

## S0-06 · Định nghĩa dữ liệu và kiến trúc — P0

**Input:** luật chơi S0-03, cấu trúc S0-05 và [sơ đồ kiến trúc hiện có](../../README.md).

**Việc cần làm**

- [ ] Định nghĩa kiểu TypeScript cho robot, hướng, ô, bản đồ, mục tiêu, lệnh, trạng thái thực thi, sự kiện mỗi bước và lỗi. Chọn quy ước tọa độ, ghi rõ cột/hàng bắt đầu từ 0 hay 1.
- [ ] Mô tả dữ liệu từ editor đến bộ chạy, mô phỏng, hiển thị và chấm màn. Mỗi lượt có mã nhận dạng để kết quả cũ không ghi đè lượt mới sau khi đặt lại.
- [ ] Tạo dữ liệu mẫu cho một bước thành công, một bước bị chặn và một lỗi cú pháp. Ghi giới hạn thời gian, số bước, đầu ra và nguyên tắc dừng/cách ly cho Sprint 2; không coi Web Worker là biện pháp cách ly duy nhất.

**Output:** tài liệu kiến trúc bổ sung, bộ kiểu dữ liệu dùng chung và ba ví dụ hợp lệ. Ví dụ bị chặn: dòng 1 yêu cầu đi 99 ô, thực đi 3, lý do `wall`, lưu vị trí trước/sau và nguồn lệnh.

**Nghiệm thu:** cả ba mẫu qua kiểm tra kiểu. Người làm giao diện có thể tô đúng dòng, mô tả bước bị chặn và bỏ qua kết quả thuộc lượt đã hủy mà không cần tự đoán dữ liệu. Không yêu cầu thực thi Python thật.

## S0-07 · Nhận diện trò chơi — P1

**Input:** bối cảnh trạm nghiên cứu mất liên lạc, đối tượng nhiều độ tuổi và mô tả hình ảnh S0-03.

**Việc cần làm**

- [ ] Chốt tên hiển thị tạm, hướng mỹ thuật 2D nhìn từ trên, hình dáng robot, pha lê, sàn và tường.
- [ ] Vẽ mẫu hoặc dùng hình khối nguyên bản cho logo chữ, robot có chỉ hướng và pha lê. Ghi nguồn và quyền dùng nếu có tài nguyên bên ngoài.
- [ ] Minh họa trạng thái mất điện và có điện. Không bắt buộc đặt tên riêng cho robot hoặc hoàn thiện logo thương mại trong Sprint này.

**Output:** một bảng mẫu hình ảnh và bộ hình tối thiểu đủ dùng ở trang đầu và phòng Pha lê, có thể là SVG hoặc CSS.

**Nghiệm thu:** nhìn ở kích thước ô thực tế vẫn nhận ra hướng robot, đâu là đích và đâu là tường, kể cả khi không phân biệt được màu. Hình mẫu được phép thay sau mà không ảnh hưởng logic.

## S0-08 · Hệ thống giao diện — P0

**Input:** ứng dụng S0-04, hướng hình ảnh S0-07 hoặc bộ hình tạm thống nhất.

**Việc cần làm**

- [ ] Quy định màu nền, bảng điều khiển, chữ, lỗi, thành công, kích thước chữ, khoảng cách và kiểu viền. Chọn font hiển thị đầy đủ tiếng Việt và font đơn cách cho code.
- [ ] Làm nút chữ, nút biểu tượng, khung, hộp thoại, thông báo, tooltip, thanh tiến độ, chỉ báo trạng thái, trạng thái tải và thông báo lỗi. Có thể dùng chung một thành phần cho nhiều biến thể.
- [ ] Thể hiện trạng thái thường, rê chuột, chọn bằng bàn phím, đang xử lý và vô hiệu hóa. Không chỉ dựa vào màu để báo lỗi.

**Output:** bộ giá trị giao diện dùng chung, các thành phần tái sử dụng và một cách xem thử từng trạng thái trong môi trường phát triển.

**Nghiệm thu:** hiển thị đúng “Đặt lại”, “Gợi ý”, “Đang xử lý”; dùng Tab thấy vị trí đang chọn, nút bị khóa không phát hành động. Đổi màu chính ở một nơi cập nhật các nút dùng chung.

## S0-09 · Phác thảo màn hình và luồng thao tác — P0

**Input:** S0-03, nhận diện tạm S0-07 và bản phác thảo phòng đầu trong README.

**Việc cần làm**

- [ ] Vẽ đường đi: Trang đầu → Chọn mức hỗ trợ → Giới thiệu ngắn → Phòng Pha lê → Góc rẽ → Cảnh kết. Đánh dấu hai bước cuối là thiết kế tương lai, không phải màn chơi bắt buộc của Sprint 0.
- [ ] Phác trạng thái gợi ý, lỗi, hoàn thành, đặt lại, xem lại hành trình. Ghi sự khác nhau giữa Chạy, Lặp lại lệnh cuối, Chạy lại từ đầu và Đặt lại.
- [ ] Chốt hai quyết định còn mở. Đề xuất: Đặt lại đưa robot về đầu và giữ code, khôi phục code mẫu là thao tác riêng; đặt Xem lại hành trình cạnh trạng thái robot. Ghi rõ lịch sử nào được giữ/xóa.

**Output:** sơ đồ luồng, wireframe cho tám màn hình/trạng thái đã nêu trong backlog và bảng `trạng thái hiện tại → thao tác → kết quả → nhãn nút`. Ghi quyết định được chọn, không coi đề xuất là đã duyệt.

**Nghiệm thu:** diễn lại trên giấy được các trường hợp nhập đúng ngay, thêm dòng, bấm lặp, sửa dòng đã chạy, gặp lỗi và đặt lại. Không còn hành động có hai cách hiểu ở màn sẽ triển khai.

## S0-10 · Trang bắt đầu — P1

**Input:** định tuyến S0-05, bộ giao diện S0-08, luồng S0-09 và hình tạm S0-07.

**Việc cần làm**

- [ ] Dựng trang `/` với tên game, bối cảnh, robot và nút **Bắt đầu chơi**. Không yêu cầu đăng nhập.
- [ ] Nút bắt đầu chuyển đến bước chọn hỗ trợ. Chỉ hiện cài đặt nếu có tùy chọn hoạt động thật, chẳng hạn giảm chuyển động.
- [ ] Bảo đảm có thể bắt đầu bằng chuột và bàn phím. Tối giản hiệu ứng nếu thiếu thời gian.

**Output:** trang đầu chạy được, có điểm vào luồng chơi và trạng thái quay lại rõ ràng.

**Nghiệm thu:** truy cập `/`, bấm hoặc dùng Enter trên nút bắt đầu, thấy bước chọn hỗ trợ. Kiểm tra tích hợp với S0-13 trước khi đóng task. Không có nút trang trí không hoạt động.

## S0-11 · Bố cục màn hình chơi — P0

**Input:** cấu trúc S0-05, dữ liệu mẫu S0-06, giao diện S0-08 và wireframe S0-09.

**Việc cần làm**

- [ ] Tạo tiêu đề phòng, nhiệm vụ, vùng bản đồ, trạng thái robot, khu vực editor, thanh điều khiển và đầu ra bên dưới code.
- [ ] Chia hai cột theo tỷ lệ khởi điểm 60/40; cho phép thay đổi theo kích thước màn hình. Giới hạn cuộn bên trong editor và phần thông báo dài.
- [ ] Tạo vị trí gắn editor thật, bản đồ, gợi ý và phản hồi; không gắn cứng luật chấm bài vào bố cục.

**Output:** trang `/play` có bố cục hai cột hoạt động với dữ liệu mẫu. Các thành phần của S0-12 và S0-13 có thể được gắn vào độc lập.

**Nghiệm thu:** ở 1280 × 720 và 1366 × 768 nhìn thấy cùng lúc nhiệm vụ, bản đồ, vùng sửa code và nút Chạy. Thông báo dài không đẩy nút Chạy khỏi khung nhìn hoặc che bản đồ.

## S0-12 · Trình soạn thảo Python — P0

**Input:** vùng editor S0-11, dữ liệu lỗi và dòng nguồn S0-06, CodeMirror 6 cùng hỗ trợ Python.

**Việc cần làm**

- [ ] Tích hợp số dòng, tô cú pháp, thụt lề, hoàn tác/làm lại, giao diện tối và code ban đầu `move(1)`.
- [ ] Cho nút Chạy và `Ctrl+Enter` gọi cùng hành động, truyền đúng nội dung hiện tại. Hiển thị rõ đây là xem trước, chưa chạy Python.
- [ ] Nhận dữ liệu bên ngoài để đánh dấu dòng lỗi và dòng đang thực thi. Giữ nội dung khi mở gợi ý hay đổi chế độ hỗ trợ.

**Output:** editor chỉnh sửa được, trả nội dung cho giao diện và nhận được tín hiệu đánh dấu dòng. Không cần Pyodide.

**Nghiệm thu:** đổi `move(1)` thành `move(3)`, hoàn tác rồi làm lại. Nút và phím tắt đều gửi đúng `move(3)` đúng một lần. Dữ liệu lỗi mẫu làm nổi bật đúng dòng; đóng gợi ý không mất code. Không tuyên bố code chạy thành công.

## S0-13 · Trạng thái và luồng giao diện game — P0

**Input:** dữ liệu S0-06, bộ hình S0-07, thành phần S0-08, luồng S0-09, trang S0-10 và bố cục S0-11. Có thể phát triển song song S0-12, nghiệm thu chung sau khi tích hợp.

**Việc cần làm**

- [ ] Nối chọn “Gợi ý chủ động” hoặc “Để tôi tự khám phá” với phần giới thiệu ngắn và phòng đầu. Cho đổi chế độ không mất code.
- [ ] Dựng bản đồ 6 cột × 3 hàng theo số đếm từ 1. Robot ở hàng 2 cột 2 nhìn sang phải, pha lê hàng 2 cột 5. Có mẫu tường nhưng không chắn đường đi 3 ô.
- [ ] Cung cấp cách xem thử trạng thái chờ, chạy, tạm dừng, lỗi, gợi ý, hoàn thành và đặt lại. Tách gợi ý khỏi trạng thái chạy để khi đóng không làm mất trạng thái trước.
- [ ] Hiển thị nhãn **Mô phỏng — chưa chạy Python**. Không chấm đúng hoặc mở cửa dựa trên nội dung code giả. Chỉ dùng dữ liệu mẫu để xem trước kết quả.

**Output:** luồng tương tác từ trang đầu vào phòng Pha lê, bản đồ tĩnh, editor thật và các trạng thái giao diện có thể gọi lại để kiểm tra.

**Nghiệm thu:** thử được cả hai lựa chọn hỗ trợ; robot cách pha lê 3 bước; mở/đóng gợi ý, xem lỗi, đổi chế độ và đặt lại đều đúng S0-09. Có thể trình diễn bảy trạng thái mà không cần Python thật.

## S0-14 · Kiểm thử và sửa lỗi — P0

**Input:** bản tích hợp S0-10 đến S0-13, công cụ kiểm tra S0-04, Chrome và Edge trên máy tính.

**Việc cần làm**

- [ ] Trên bản sao sạch, cài từ lockfile, chạy kiểm tra kiểu, lint, định dạng, test và build. Ghi phiên bản, lệnh, mã thoát và lỗi nếu có.
- [ ] Trên Chrome và Edge, kiểm tra 1280 × 720, 1366 × 768, 1440 × 900 và 1920 × 1080. Nếu có điều kiện, thử thêm 2560 × 1440. Ghi rõ trình duyệt hoặc kích thước chưa kiểm tra.
- [ ] Kiểm tra từ trang đầu vào game, bàn phím, phím tắt, font tiếng Việt, thông báo dài, lỗi console, giữ code và nhãn mô phỏng. Chụp bằng chứng khi có lỗi, sửa rồi chạy lại trường hợp liên quan.

**Output:** bảng kết quả `môi trường | bước thử | mong đợi | thực tế | đạt/chưa đạt/chưa thử | bằng chứng`, danh sách lỗi còn lại và kết quả kiểm tra sau sửa.

**Nghiệm thu:** các lệnh bắt buộc thành công, đủ 8 tổ hợp trình duyệt/kích thước bắt buộc, không còn lỗi chặn luồng. Không lấy 14 ca gameplay tương lai làm điều kiện đóng Sprint 0; không ghi đạt nếu chưa chạy.

## S0-15 · Review và đóng Sprint — P0

**Input:** bằng chứng từng task, báo cáo S0-14, danh sách thay đổi Git, lỗi còn mở và phạm vi Sprint 1.

**Việc cần làm**

- [ ] Đối chiếu từng output với điều kiện nghiệm thu. Nếu thiếu bằng chứng, ghi “chưa xác minh”; không coi merge là nghiệm thu.
- [ ] Cập nhật README với cách cài, chạy và giới hạn bản mô phỏng. Đính kèm ảnh trang đầu, phòng Pha lê và trạng thái lỗi. Ghi những việc chuyển tiếp và lý do.
- [ ] Kiểm tra thay đổi không chứa bí mật hoặc thư viện cài đặt. Chuẩn bị mô tả commit/PR và backlog Sprint 1 về di chuyển, xoay, va chạm, đặt lại. Chỉ commit, push hoặc merge khi có yêu cầu cụ thể.

**Output:** báo cáo Sprint Review với trạng thái 15 task, hướng dẫn chạy, ảnh minh chứng, phiên bản được kiểm tra, lỗi tồn, backlog Sprint 1 và quyết định **Đóng / Chưa đóng** kèm lý do.

**Nghiệm thu:** người khác có thể làm theo hướng dẫn trên bản sao sạch, mở website và xem đúng luồng. Mọi P0 có bằng chứng đạt; phần hình ảnh P1 chưa làm phải được ghi nhận và đồng ý chuyển tiếp. Không đóng nếu luồng bắt đầu chơi bị thiếu hoặc có kiểm tra bắt buộc chưa thực hiện.

---

## Mẫu bàn giao dùng cho từng task

| Trường           | Nội dung cần ghi                                                    |
| ---------------- | ------------------------------------------------------------------- |
| ID và trạng thái | S0-… · Chưa làm / Đang làm / Bị chặn / Chờ kiểm tra / Đã nghiệm thu |
| Input thực nhận  | Phiên bản, tài liệu, quyết định, đầu ra task trước                  |
| Output thực tế   | Liên kết tới thay đổi, màn hình, dữ liệu hoặc tài liệu đã tạo       |
| Cách kiểm tra    | Lệnh hoặc thao tác để người khác lặp lại                            |
| Kết quả          | Mong đợi so với thực tế, đính kèm bằng chứng                        |
| Còn thiếu        | Vướng mắc, điều chưa xác minh và task nhận bàn giao tiếp theo       |
