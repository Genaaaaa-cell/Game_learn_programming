# LOST SIGNAL · Sprint Review 0 — 30/12/2026

**Quyết định: CHƯA ĐÓNG.** Bản mô phỏng chạy được và kiểm tra tự động đạt. Chưa có kết quả trực tiếp cho 8 tổ hợp Chrome/Edge. Không dùng WebView hoặc jsdom thay cho hai trình duyệt đó. Chưa thử với 5 người, chưa kiểm thử gameplay hai phòng. Không yêu cầu chuyển tiếp phần mỹ thuật P1.

[Khởi động và ảnh](../../README.md) · [Phiếu gốc, input và tiêu chí từng task](backlog.md) · [Trang đầu](../screenshots/home.png) · [Phòng](../screenshots/play.png) · [Lỗi](../screenshots/error.png)

## Biên bản chuyển tiếp ngày 31/12/2026

- Đầu Sprint 1, `main` sạch tại `57becb9` (merge PR #2). Mốc `c479b42` bên dưới là gốc lịch sử của RC2, không phải HEAD hiện tại. Việc merge không thay thế nghiệm thu.
- `git ls-files --eol` cho thấy index LF, bản làm việc Windows CRLF. Dùng [Prettier endOfLine: auto](../../.prettierrc.json) để kiểm tra cả hai kiểu checkout, không đổi cấu hình Git hay viết lại hàng loạt tệp. Không trộn hai kiểu trong cùng tệp.
- Ma trận Chrome/Edge của S0-14 vẫn **chưa xác minh**; giữ quyết định chưa đóng Sprint 0. Theo phạm vi Sprint 1 do chủ dự án giao, tiếp tục phát triển engine độc lập, giữ 8 tổ hợp ở danh sách kiểm tra chuyển tiếp. Không lấy WebView hay jsdom làm kết quả Chrome/Edge.

- [Nghiệm thu Sprint 1](sprint-1.md) có ma trận kiểm thử thành phần trên hai trình duyệt cho **bản mới**. Đây không phải bằng chứng chạy lại đầy đủ T1–T4 trên ZIP RC2 cũ. Không đổi trạng thái hồi tố.

## Vòng sửa lỗi RC2 · S0-14 → S0-15

Bản đối chiếu ban đầu là ZIP 40 tệp. Bản sửa RC2 giữ nguyên lockfile và luật mô phỏng. Các kết quả 11/11 bên dưới thuộc lần chạy trước khi thêm kiểm thử hồi quy. Không chuyển kết quả WebView sang cột Chrome hoặc Edge.

| Ca / môi trường | Thao tác, mong đợi | Bằng chứng và kết quả |
| --- | --- | --- |
| Bản ZIP gốc, WebView 1366×768 | `npm run dev` từ thư mục giải nén; Tab hai lần, Enter → tự khám phá → giới thiệu → vào phòng; sửa thành `move(3)`, Undo/Redo, Chạy và Ctrl+Enter, tạm dừng, mở/đóng gợi ý, đặt lại | Đạt: đúng 2 [bản ghi sau đặt lại](../screenshots/zip-history.png), giữ code và tạm dừng khi đóng gợi ý. Không ghi nhận lỗi console. |
| UI-01, WebView 1366×768 | Mở chọn hỗ trợ bằng bàn phím, xem dòng hướng dẫn đầu tiên | [Trước sửa](../screenshots/close-before.png): tooltip che 13,44 px theo chiều dọc. [Sau sửa](../screenshots/close-after.png): nhãn Đóng nằm trong nút, cách lời hướng dẫn 18 px. Đạt. |
| UI-02, WebView 1366×768 | Enter trên Đóng, Enter lại ngay không nhấn Tab, Escape | Trước sửa tiêu điểm mất khi đóng. Sau sửa mở lại ngay được, cả hai thao tác đóng đều trả [tiêu điểm về nút mở](../screenshots/focus-restored.png). Đạt. [Thành phần](../../src/components/ui/Controls.tsx) · [Kiểm thử hồi quy](../../tests/app.test.tsx). |
| DEV-01, Vite trên Windows | Chép ảnh vào `docs/screenshots/` khi dev server đang chạy, tải lại trang | Trước sửa Vite thoát vì `EBUSY` khi theo dõi ảnh vừa chép. [Cấu hình](../../vite.config.ts) loại đúng thư mục ảnh bằng chứng khỏi theo dõi. Sau khi chép ảnh mới, tải lại và thực hiện UI-02 thành công. Không loại trừ `public/` hay `src/`. |

**Kiểm tra tự động RC2 trên bản sao độc lập:** `npm ci` → 0, `npm run typecheck` → 0, `npm run lint` → 0, `npm run format:check` → 0, `npm run test` → 0 (12/12 trong 2 tệp), `npm run build` → 0 (4,37 giây). Cảnh báo install script của esbuild vẫn còn, npm báo 0 lỗ hổng. Đã đối chiếu nội dung mã nguồn, cấu hình, tài nguyên và test của bản đóng gói với bản sao kiểm thử. Mốc Git vẫn là `c479b42`; RC2 là nhãn bản bàn giao local, không phải Git tag.

**Việc còn thiếu để đóng Sprint:** chạy T1–T4 trên chính RC2, trong hai trình duyệt và bốn kích thước của ma trận bên dưới. Mọi dòng chưa thử được giữ nguyên. Không yêu cầu phần chơi thật của Sprint sau.

## Nguồn kiểm tra

- Windows, Git 2.56.0.windows.2, Node v26.13.1, npm 11.20.0, Vite 7.3.8, Vitest 4.1.12. Phiên bản `lost-signal@0.1.0`, thay đổi local trên `c479b42`, không có commit mới.
- Thư mục làm việc: `~/Game_learn_programming` (trong PowerShell, `~` là thư mục người dùng). `git rev-parse --show-toplevel` xác định đúng gốc; `git status -sb` ban đầu chỉ có `## main...origin/main`. `git log -1 --oneline` → `c479b42 Merge pull request #1 from Genaaaaa-cell/feature/sprint-0`. Remote khớp `Genaaaaa-cell/Game_learn_programming`. Không có thay đổi cũ phải khôi phục. Ghi tệp dự án thành công; chưa thay đổi lựa chọn workspace trong IDE của người dùng.
- Tạo thư mục mới, sao chép các tệp trong `git ls-files --cached --others --exclude-standard`, giữ cấu trúc tương đối. Không chép `.git`, `node_modules`, `dist`, cache hay biến môi trường. Không phải clone lại `main`, vì nhánh trên GitHub chưa chứa bản local. Sau lượt kiểm tra chỉ bổ sung tài liệu/ảnh, đối chiếu lại mã và cấu hình với bản thử.

## Bảng kết quả S0-14

| Môi trường | Bước thử | Mong đợi | Thực tế | Kết quả | Bằng chứng |
| --- | --- | --- | --- | --- | --- |
| Bản sạch | `npm ci` | cài theo lockfile | 271 gói thêm, npm báo 0 lỗ hổng, exit 0 | Đạt | [Lockfile](../../package-lock.json); npm cảnh báo chính sách install script của esbuild, không đổi chính sách |
| Bản sạch | `npm run typecheck` | không lỗi kiểu | exit 0 | Đạt | [TS](../../tsconfig.json) |
| Bản sạch | `npm run lint` | không lỗi | exit 0 | Đạt | [ESLint](../../eslint.config.js) |
| Bản sạch | `npm run format:check` | đúng định dạng | All matched files use Prettier code style, exit 0 | Đạt | [Scripts](../../package.json) |
| Bản sạch | `npm run test` | tất cả test đạt | 2 tệp, 11/11, exit 0 | Đạt | [Ứng dụng](../../tests/app.test.tsx), [editor](../../tests/editor.test.tsx) |
| Bản sạch | `npm run build` | có dist | 2.300 module, 20,25 s, exit 0 | Đạt | JS chính 283,18 kB, editor 378,29 kB, syntax 92,30 kB |
| WebView, dev local | `npm run dev` → `/`, chọn hỗ trợ, giới thiệu, `/play`, tải lại từng tuyến | trang đúng, không lỗi console | mở được, không ghi nhận lỗi console | Đạt trong WebView | [Trang đầu](../screenshots/home.png), [phòng](../screenshots/play.png) |
| WebView, dev local | sửa `move(3)`, Ctrl+Enter, gợi ý, Escape, đổi hỗ trợ, đặt lại | giữ code, không chạy thật | thấy lượt #1, mở lại lịch sử và khôi phục mẫu được | Đạt trong WebView | [Kiểm thử lặp lại](../../tests/app.test.tsx) |
| WebView, dev local | Chọn Mẫu → Lỗi cú pháp | dòng 1, cảnh báo có dấu, còn thấy nút Chạy | đúng; lỗi mẫu độc lập với nội dung | Đạt trong WebView | [Ảnh lỗi](../screenshots/error.png) |
| WebView 1280×720 | Dán 30 dòng `move(n) # dong n` với n từ 1 đến 30, Chạy, cuộn Terminal | vùng cuộn độc lập | cuộn tới dòng 21–26; nhiệm vụ, bản đồ, Chạy vẫn hiện; chiều cao Terminal 140,8 px | Đạt trong WebView | quan sát trực tiếp, [sau tải lại](../screenshots/play.png) |

### Tái nghiệm thu từ ZIP · 30/12/2026, 15:01–15:03 (UTC+7)

Đã giải nén `LOST-SIGNAL-Sprint-0.zip` vào thư mục mới, không dùng lại `node_modules` hay `dist`. Trước khi bổ sung mục này và ảnh mới, 40/40 tệp trong gói khớp theo byte với bản local. Giữ nguyên gói đã thử để đối chiếu, SHA-256 `5486281F2372E3687191EF3FCB31368E3616290E800CCE3670E1CEAD57F4596C`.

| Môi trường | Bước thử | Mong đợi | Thực tế | Kết quả | Bằng chứng |
| --- | --- | --- | --- | --- | --- |
| ZIP sạch, Node 26.13.1, npm 11.20.0 | `npm ci`, `npm run typecheck`, `npm run lint`, `npm run format:check` | cài được và không lỗi | mã thoát lần lượt 0, 0, 0, 0; vẫn có cảnh báo install script của esbuild | Đạt | 271 gói cài thêm, Prettier xác nhận định dạng |
| Cùng thư mục giải nén | `npm run test`, `npm run build` | test đạt, tạo bản build có tài nguyên | mã thoát 0, 0; 11/11 test, 2.300 module, build 2,98 giây | Đạt | đối chiếu SHA-256 của `signal.svg` và `images/station.webp` giữa `public/` và `dist/`: cùng nội dung |
| WebView, máy chủ dev local, 1280×720 | Mở `/`, đợi tải xong tài nguyên rồi chụp | có nền, robot, logo, chữ có dấu | ảnh sớm chưa hiện nền; khi tải xong hiển thị đủ, không ghi nhận lỗi console | Đạt trong WebView | [Trang đầu sau khi tải](../screenshots/home-loaded.png) |

**S0-14 vẫn chờ kiểm tra; S0-15 chưa đóng.** Phiên này không cung cấp công cụ điều khiển trực tiếp Chrome và Edge dù hai trình duyệt đã được cài trên máy. Không thay thế bằng chứng trình duyệt bằng kết quả WebView. Cần ghi kết quả thực tế và bằng chứng T1–T4 cho cả 8 dòng dưới trước khi xét đóng.

### Ma trận còn thiếu

Chạy quy trình **T** bên dưới cho từng dòng. Các phiên bản được đọc từ tệp cài trên Windows, không phải bằng chứng đã mở. Công cụ kiểm thử tương tác chỉ cung cấp WebView. WebView đã kiểm tra bố cục ở bốn cỡ bắt buộc và 2560×1440; không suy ra kết quả cho Chrome hay Edge.

| Môi trường (viewport CSS, 100%) | Bước | Mong đợi | Thực tế | Trạng thái | Bằng chứng |
| --- | --- | --- | --- | --- | --- |
| Chrome 159.0.8154.113 · 1280×720 | T | đạt T1–T4 | — | Chưa thử | — |
| Chrome · 1366×768 | T | đạt T1–T4 | — | Chưa thử | — |
| Chrome · 1440×900 | T | đạt T1–T4 | — | Chưa thử | — |
| Chrome · 1920×1080 | T | đạt T1–T4 | — | Chưa thử | — |
| Edge 159.0.4402.78 · 1280×720 | T | đạt T1–T4 | — | Chưa thử | — |
| Edge · 1366×768 | T | đạt T1–T4 | — | Chưa thử | — |
| Edge · 1440×900 | T | đạt T1–T4 | — | Chưa thử | — |
| Edge · 1920×1080 | T | đạt T1–T4 | — | Chưa thử | — |

1. **T1**: mở `/`, tải lại, Tab tới Bắt đầu chơi, Enter. Thử lần lượt hai lựa chọn và phần giới thiệu. Mở thẳng `/play` rồi tải lại. Luôn thấy nhãn mô phỏng trong phòng, text tiếng Việt đúng, không lỗi console.
2. **T2**: thấy cùng lúc nhiệm vụ, bản đồ 6×3, robot nhìn phải, đích cách 3 ô, editor và Chạy. Sửa thành `move(3)`, Ctrl+Z rồi Ctrl+Y. Bấm Chạy rồi Ctrl+Enter trong editor. Đúng hai bản ghi chứa `move(3)`.
3. **T3**: mở Gợi ý, Escape, đổi hỗ trợ, lần lượt chọn các trạng thái Mẫu. Dòng 1 sáng hoặc báo lỗi đúng mẫu; đóng lớp phụ không mất trạng thái. Đặt lại giữ code/lịch sử; khôi phục code mẫu riêng. Không di chuyển, không chấm. Kiểm tra giảm chuyển động, nút khóa và tiêu điểm ở `/ui`.
4. **T4**: thử 30 dòng như bảng trên, cuộn tới cuối, vẫn thấy bản đồ và Chạy. Chụp ảnh nếu lỗi, ghi phiên bản, kích thước, kết quả thực tế và kiểm tra lại sau sửa. 2560×1440 là tùy chọn.

## Review từng đầu việc

Trạng thái dưới đây áp dụng cho phạm vi Sprint 0. Xem [backlog](backlog.md) để đối chiếu đầy đủ từng input, output và tiêu chí; dấu mũi tên ở cột cuối chỉ nơi nhận bàn giao.

| ID · trạng thái | Input thực nhận | Output, cách kiểm tra và kết quả | Còn thiếu / chuyển tiếp |
| --- | --- | --- | --- |
| S0-01 · Đã nghiệm thu môi trường CLI | kho c479b42, Windows | đúng gốc, nhánh, phiên bản và quyền ghi như trên | người dùng có thể chọn gốc làm workspace IDE → 02–04 |
| S0-02 · Đã nghiệm thu | 01, ignore Python | [Git](../git.md), [lỗi](../../.github/ISSUE_TEMPLATE/bug_report.md), [tính năng](../../.github/ISSUE_TEMPLATE/feature_request.md), 15 issue local. `git check-ignore -v --no-index node_modules/react/index.js dist/index.html .env` khớp dòng 226, 13, 153; `git check-ignore --no-index src/main.tsx package.json package-lock.json` không in gì, exit 1 đúng kỳ vọng | không đăng issue → 04 |
| S0-03 · Đã nghiệm thu | README và thiết kế 1.0 | [Yêu cầu](../requirements/product.md), [14 ca](../requirements/acceptance.md); đối chiếu P1–4, G1–5, C1–5 theo thao tác và kết quả | chưa chạy gameplay → 06,09 |
| S0-04 · Đã nghiệm thu | 01–02 | [Manifest](../../package.json), bảng lệnh sạch; test tiêu đề và trang thật | → 05,08 |
| S0-05 · Đã nghiệm thu | 04 | [Router](../../src/routes/AppRoutes.tsx), [dữ liệu](../../src/levels/crystal.ts); tải lại hai tuyến, tên và nhiệm vụ lấy từ cấu hình | → 06,10,11 |
| S0-06 · Đã nghiệm thu | 03,05 | [Hợp đồng](../architecture/runtime.md), [kiểu](../../src/types/game.ts), ba mẫu qua typecheck; test 3/99, wall và ID hủy | chưa cài Python → 11,12 |
| S0-07 · Đã nghiệm thu mẫu P1 | 03 | [Nhận diện](../design/visuals.md), ảnh phòng cho thấy mũi tên, pha lê và nan tường riêng biệt | không yêu cầu logo thương mại → 08,09 |
| S0-08 · Đã nghiệm thu WebView | 04,07 | [Bộ UI](../../src/components/ui/Controls.tsx), [bảng mẫu](../../src/pages/Showcase.tsx); test nút khóa, ảnh chữ Việt | Tab hiện viền cam, tooltip hiện khi rê chuột, Tab bỏ qua hai nút khóa → [Ảnh bảng mẫu](../screenshots/ui.png) |
| S0-09 · Đã nghiệm thu thiết kế thử | 03,07, README | [8 phác thảo và bảng trạng thái](../design/flow.md); diễn lại giải ngay, nối dòng, lặp, sửa, lỗi và reset theo từng hàng | quyết định prototype không phải phê duyệt cuối → 10–13 |
| S0-10 · Đã nghiệm thu mẫu P1 | 05,07–09 | [Trang đầu](../../src/pages/Home.tsx); bấm vào phòng trong WebView, Enter và hai lựa chọn qua Vitest | → 13 |
| S0-11 · Đã nghiệm thu bố cục WebView | 05,06,08,09 | [Phòng](../../src/pages/Play.tsx); viewport nhỏ và 30 dòng vẫn thấy nút và bản đồ | kiểm tra chéo → 14 |
| S0-12 · Đã nghiệm thu tích hợp | 06,11 | [CodeMirror](../../src/features/editor/PythonEditor.tsx); undo/redo, click, phím tắt một lần, giữ code và đánh dấu dòng qua 11 test chung | → 13,14 |
| S0-13 · Đã nghiệm thu WebView | 06–12 | hai chế độ, bản đồ tĩnh, chọn trạng thái riêng, đóng gợi ý giữ lỗi, reset giữ lịch sử | đã thử sáu lựa chọn Mẫu + Gợi ý; phòng sáng ở Hoàn thành, đóng Gợi ý giữ Tạm dừng → 14 |
| S0-14 · Chờ kiểm tra | bản tích hợp | lệnh và WebView đạt trong phạm vi đã chạy | còn 8 tổ hợp → 15 |
| S0-15 · Chưa đóng | 01–14, Git status | [README](../../README.md), ba ảnh và review này | chỉ xét đóng sau khi P0 còn lại đạt |

## Kiểm tra gói bàn giao

Đối chiếu tệp nguồn, kiểm thử, tài nguyên và cấu hình theo byte với bản cài sạch. Đã kiểm tra liên kết nội bộ và quét theo mẫu đối với khóa, URL chứa thông tin đăng nhập và đường dẫn cá nhân; không phát hiện trường hợp khớp. Không kèm thư viện cài đặt hoặc đầu ra build. Kiểm tra này không bảo đảm phát hiện mọi loại bí mật.

## Lỗi, kiểm tra lại và chuyển tiếp

- Lượt tích hợp đầu: jsdom thiếu phép đo Range và báo lỗi phân tích CSS của editor. Thêm phép đo giả chỉ trong test không có layout, cập nhật jsdom. Bản sạch chạy lại 11 test không còn thông báo này. Không dùng số đo giả để đánh giá bố cục.
- Build đầu cảnh báo gói JS hơn 500 kB. Tách editor và parser, chạy lại build sạch: gói lớn nhất 378,29 kB. Không ghi nhận lỗi chặn luồng trong các môi trường đã thử. Mức hỗ trợ và giảm chuyển động chỉ nằm trong phiên React, không lưu sau khi tải lại.
- Git: thay đổi `.gitignore`, README; thêm cấu hình, lockfile, `src`, `public`, `tests`, `docs`, hai mẫu issue. Không stage, commit, push, merge hay deploy. Trước khi phát hành lại, kiểm tra `git status -sb` và `git ls-files --others --exclude-standard`.
- **Commit đề xuất**: `feat: dựng bản mô phỏng LOST SIGNAL từ trang đầu tới phòng Pha lê`. **PR nháp**: Sprint 0 — React/Vite, editor Python và trạng thái mẫu. Thử theo README và T1–T4. Không có engine/worker. Chưa đủ điều kiện merge; đính kèm ảnh và kết quả trình duyệt sau khi thử. Chưa tạo PR.

### Backlog Sprint 1 (chưa triển khai)

| Mục | Phép thử đích |
| --- | --- |
| S1-01 Di chuyển | Một lệnh mẫu đi từng ô; lùi không đổi hướng. Tách mô phỏng khỏi tốc độ vẽ. |
| S1-02 Xoay | Rẽ phải 90° tại chỗ, bốn lần trở về hướng đầu. |
| S1-03 Va chạm | Yêu cầu 99 ô tại Góc rẽ chỉ đi 3, ghi `wall`, vẫn xử lý lệnh tiếp theo. |
| S1-04 Đặt lại | Khôi phục vị trí/hướng, hủy ID đang chạy, từ chối sự kiện cũ; giữ code và lịch sử theo quyết định thử. |

Lý do chuyển tiếp: đây là hành vi mô phỏng thật ngoài Sprint 0. Dùng lệnh mẫu cho Sprint 1; bộ chạy Python và kiểm chứng cách ly dành cho Sprint 2.
