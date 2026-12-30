# LOST SIGNAL · Sprint 1 — Game Engine & Robot Movement

**Kết luận 31/12/2026: Đạt phạm vi demo Sprint 1.** M01–M16 đạt. Không chấm bài hoặc giải thích nội dung Python. Đây là bản làm việc local, không phải xác nhận đã phát hành hay cho phép merge.

[Hướng dẫn chạy](../../README.md) · [Kết quả lệnh và trình duyệt](s1-tests.txt) · [Hợp đồng kỹ thuật](../architecture/runtime.md) · [Quyết định chuyển tiếp Sprint 0](review.md)

## Bản thử và giới hạn

- Khởi đầu tại `57becb9` trên `main` sạch. Trong quá trình làm, kho chuyển tới `feature/sprint-S1-02-03-04` qua `110e450` và `a82a99c`. Mốc kiểm thử là `a82a99c2f2a5c26c05e8a59ae019f5b542326bee` **cộng thay đổi local**. Chỉ checkout commit này sẽ thiếu các phần tích hợp. Không tạo commit hay tag cho bản thử.
- Đã ghi quyết định LF/CRLF, cập nhật biên bản và giữ riêng 8 ca Chrome/Edge chưa thực hiện trên RC2 Sprint 0. Kết quả Sprint 1 không thay đổi quyết định của Sprint 0.
- Windows, Node 26.13.1, npm 11.20.0, Vitest 4.1.12, Vite 7.3.8. Không cài game framework, Pyodide hoặc máy chủ chấm bài. Playwright là phụ thuộc **kiểm thử** của Vitest, không tham gia ứng dụng.
- Tạo thư mục mới từ `git ls-files --cached --others --exclude-standard` và giữ đường dẫn tương đối, không sao chép `.git`, thư viện hay đầu ra build. Cài mới từ lockfile; đối chiếu lại mã, cấu hình và test khi đóng gói. Ảnh và tài liệu có thể bổ sung sau lần chạy này.

## Kết quả từng nhiệm vụ

| ID | Kết quả và bằng chứng | Bàn giao tiếp |
| --- | --- | --- |
| S1-01 | Đạt · [Di chuyển](../../src/engine/simulation/movement.ts), [kiểm thử](../../tests/movement.test.ts). Viết M01–M03 trước; lần chạy đầu thiếu module, sau triển khai đạt. Bốn hướng, lùi, 0, đầu vào sai và không đổi dữ liệu gốc. | S1-02, 03 |
| S1-02 | Đạt · [Xoay](../../src/engine/simulation/movement.ts) không sinh ô, vòng bốn hướng và lùi sau xoay đúng. | S1-03, 05 |
| S1-03 | Đạt · [Chuỗi](../../src/engine/simulation/sequence.ts), [Góc rẽ](../../src/levels/corner.ts), [kiểm thử](../../tests/sequence.test.ts). Giữ dấu va chạm, chạy lệnh tiếp, không tự dừng ở đích. | S1-04, 05 |
| S1-04 | Đạt · [Trình phát](../../src/features/game/player.ts), [timer giả](../../tests/player.test.ts). Hủy trước khi dọn timer; callback cũ bị gọi cưỡng bức cũng không ghi đè. Giữ lịch sử khi đổi bản đồ. | S1-05, 06 |
| S1-05 | Đạt · [Board](../../src/components/game/Board.tsx), [kiểm thử](../../tests/board.test.tsx). Một robot, mũi tên, nhãn hướng và đánh dấu đúng dòng **mẫu**, 18/24 ô. | S1-06, 07 |
| S1-06 | Đạt · [Bộ thử](../../src/features/game/SampleControls.tsx), [nhật ký](../../src/features/game/RunLog.tsx), [phòng](../../src/pages/Play.tsx). Editor không điều khiển robot. Chỉ cho chọn trạng thái minh họa trước khi thử hoặc sau khi đặt lại. | S1-07 |
| S1-07 | Đạt · 46 test node/jsdom và 8 ca trình duyệt riêng, bảng bên dưới. [Giao diện](../../tests/lab.test.tsx) và [trình duyệt](../../tests/movement.browser.tsx). | S1-08 |
| S1-08 | Đạt trong phạm vi bàn giao local · ba demo, chỉ dẫn cài đặt, ảnh, log, danh sách việc tiếp theo. | Chủ dự án review; nhóm runtime Sprint 2 |

## Chạy lại ba demo

Từ bản nguồn đầy đủ chạy `npm ci`, `npm run dev`, mở `/play` trên địa chỉ Local do Vite in. Bản build sản xuất không bật bộ thử. Mỗi mẫu chạy **từ vị trí hiện tại**; đặt lại trước mỗi demo. Khi đang phát, Đi, Rẽ phải và Chạy chuỗi mẫu bị khóa; Đặt lại vẫn hoạt động. Đổi bản đồ hủy lượt, không xóa code. Chỉ nhấn Xem trước code / Ctrl+Enter để xem nội dung, không có phân tích cú pháp hay chạy Python.

1. **Pha lê:** nhập `move(7)` trong editor, chọn Đi 3 ô, Chạy chuỗi mẫu. Thấy 3/3, robot ở (5,2), code không đổi. `move(7)` không phải nguồn lệnh.
2. **Góc rẽ:** chọn Va tường rồi rẽ. Quan sát dòng mẫu lần lượt sáng, Terminal hiện 3/99 gặp tường, rẽ phải, 2/2. Trạng thái Có va chạm vẫn còn sau khi tới (5,4). Không có thông báo qua màn.
3. **Hủy:** tắt giảm chuyển động, chạy lại mẫu Góc rẽ. Khi vị trí báo (3,2), Đặt lại ngay rồi Rẽ phải. Mở Xem lại hành trình: lượt cũ đã hủy, lượt mới chỉ xoay tại (2,2). ID phụ thuộc số lượt trong phiên; tải lại để đếm từ 1.

| [Pha lê · 1280×720](../screenshots/s1-crystal.png) | [Góc rẽ · 1366×768](../screenshots/s1-corner.png) | [Hủy và chạy lại · 1366×768](../screenshots/s1-cancel.png) |
| --- | --- | --- |
| ![Editor 7, mẫu 3](../screenshots/s1-crystal.png) | ![Rẽ sau khi gặp tường](../screenshots/s1-corner.png) | ![Lượt 1 hủy, lượt 2 xoay](../screenshots/s1-cancel.png) |

Ảnh WebView từ cùng đợt thử local, không dùng thay kết quả Chrome/Edge. Ảnh Pha lê chụp trước khi thay biểu tượng đích Góc rẽ. Các ảnh không ghép thành một phiên lịch sử liên tục.

## Kiểm thử từ bản sạch

| Lệnh | Kết quả thực tế | Mã thoát |
| --- | --- | ---: |
| `npm ci` | Cài 283 gói, npm báo 0 lỗ hổng. Cảnh báo chính sách install script của esbuild; không thay chính sách. | 0 |
| `npm run typecheck` | Không lỗi TypeScript | 0 |
| `npm run lint` | Không lỗi ESLint | 0 |
| `npm run format:check` | Prettier đạt, không chuẩn hóa lại cả kho | 0 |
| `npm run test` | 7 tệp, 46/46 đạt; 7,97 giây | 0 |
| `npm run build` | 2.310 module, 6,16 giây | 0 |
| `npm run test:browser` | 8/8 đạt; 67,52 giây | 0 |

Giữ 5 test [editor](../../tests/editor.test.tsx) và 7 test gốc [ứng dụng](../../tests/app.test.tsx). Thay truy vấn chữ Chạy bằng Xem trước code vì đổi nhãn, tìm combobox theo tên vì có thêm bộ chọn bản đồ và chuỗi. Không bỏ các khẳng định về Enter, hoàn tác/làm lại, gửi đúng một lần, đổi hỗ trợ hay lịch sử. Hai test ứng dụng bổ sung cho M12/M16, còn lại là test mới ở các tệp engine, điều phối, board và tích hợp.

### Chrome và Edge — kiểm thử thành phần

[Vitest Browser Mode](../../vitest.browser.config.ts) dùng hai kênh `chrome`, `msedge` cài trên máy, chế độ headless; log thương hiệu runtime trong [s1-tests.txt](s1-tests.txt). Mount `App` tại `/play` với MemoryRouter và CSS thật trong môi trường test; không phải kiểm thử tải lại URL từ hosting. Mỗi ô kiểm tra kích thước CSS, 18/24 ô, vùng bản đồ, editor 30 dòng, cuộn Terminal, phím tắt, 3/3, 3/99 rồi rẽ, khóa lệnh, hủy và chạy mới, giảm chuyển động và nút đi/lùi.

| Trình duyệt | 1280×720 | 1366×768 | 1440×900 | 1920×1080 |
| --- | --- | --- | --- | --- |
| Google Chrome 159.0.8154.113 | Đạt | Đạt | Đạt | Đạt |
| Microsoft Edge 159.0.4402.78 | Đạt | Đạt | Đạt | Đạt |

Chưa thử 2560×1440 cho Sprint 1, Firefox, Safari, thiết bị di động hoặc máy chủ công khai. Không suy ra kết quả các môi trường đó từ kiểm thử thành phần.

### Đối chiếu M01–M16

Tọa độ tính từ 1, dạng (cột, hàng). Mỗi dòng bắt đầu từ cấu hình gốc phòng, trừ thao tác nối trong cùng dòng.

| Ca | Thao tác | Kết quả quan sát / khẳng định | Đạt |
| --- | --- | --- | --- |
| M01 | Pha lê đi 3 | (3,2) → (4,2) → (5,2), phải, 3/3. Lùi tiếp về (4,2). | Có |
| M02 | Pha lê lùi 1 | (1,2), phải, 1/1. | Có |
| M03 | Đi 0 | 0/0, không đổi, không va chạm. | Có |
| M04 | Pha lê lùi 5 | (1,2), 1/5, `boundary`. | Có |
| M05 | Rẽ phải 4 lần | Xuống, trái, lên, phải; không dời ô. | Có |
| M06 | Rẽ rồi lùi 1 | (2,1), nhìn xuống. | Có |
| M07 | Góc rẽ đi 3 | (5,2), 3/3 không va chạm. | Có |
| M08 | Từ M07 đi thêm 1 | 0/1, `wall`, giữ (5,2). | Có |
| M09 | Góc rẽ đi 99, rẽ, đi 2 | 3/99 `wall`, vẫn tới (5,4) nhìn xuống, lưu cả 3 kết quả. | Có |
| M10 | Góc rẽ đi 3, rẽ, đi 2 | (5,4), xuống, không chặn. | Có |
| M11 | Đi 3, rẽ 2 lần, lùi 1 | 0/1 `wall`, (5,2) nhìn trái. | Có |
| M12 | Thập phân, NaN, vô hạn, ngoài miền an toàn | Từ chối trước khi đi; không tạo lịch sử giả. Số nguyên an toàn lớn nhất dừng ngay khi gặp biên. | Có |
| M13 | Hủy sau ô đầu, chạy ngay và phát lại callback cũ | ID mới không đổi, lịch sử hủy giữ ô đã tới, không mất code. | Có |
| M14 | Bấm chuỗi liên tiếp | Khóa đồng bộ, mỗi lệnh chỉ có một kết quả. | Có |
| M15 | M10 với giảm chuyển động bật/tắt | So sánh trạng thái cuối và toàn bộ lịch sử bằng nhau. | Có |
| M16 | Editor `move(7)`, mẫu `move(3)`, Ctrl+Enter | Robot dừng (5,2); code giữ nguyên, phím tắt chỉ xem trước. | Có |

## Vấn đề đã xử lý và bàn giao

- Đã thay dấu pha lê của Góc rẽ bằng biểu tượng trạm cấp điện có nhãn; kiểm tra lại qua test Board và ảnh. Lần demo hủy đầu không xác định được lúc bấm nên không dùng làm bằng chứng. Lần đo lại phát hiện (3,2) ở 576 ms, kết thúc Đặt lại ở 1.005 ms, trước khi chuỗi 6 nhịp × 420 ms kết thúc. Lịch sử xác nhận đúng ô dừng. Test timer giả độc lập kiểm tra cả callback đến muộn.
- Đã xử lý lỗi TypeScript ở tham số test và lỗi lưu log Windows do dấu `:` trong tên tệp tạm; lượt kiểm tra sạch cuối có đầy đủ log. Không ghi nhận lỗi chặn demo còn mở. Vẫn giữ điều kiện Sprint 0 riêng.
- **Sprint 2, nhóm runtime:** xác thực `CommandEvent` tại biên worker, bảo toàn ID/dòng/nguồn, chuyển lỗi thành `GameError`. Tái dùng thuật toán, không diễn giải văn bản Python trong giao diện. Kiểm tra cách ly DOM, mạng, tệp và dữ liệu ứng dụng; giới hạn thời gian, số bước, đầu ra; dừng được vòng lặp và khởi tạo lại môi trường. Xem [hợp đồng](../architecture/runtime.md). Chủ dự án quyết định khi nào bắt đầu; chưa triển khai.
