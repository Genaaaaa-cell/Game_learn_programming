# Hợp đồng dữ liệu một lượt chạy · Sprint 1 → Sprint 2

## Hiện tại: lệnh mẫu có kiểu

`SampleControls` gửi `Command[]` từ [mẫu](../../src/features/game/samples.ts) hoặc ô số. [RobotPlayer](../../src/features/game/player.ts) cấp ID tăng trong phiên phòng, đánh số dòng từ 1 và gắn `source: "sample"`. Không lấy nội dung CodeMirror làm đầu vào. Chỉ khởi động lệnh mới khi không còn lượt đang phát. `Ctrl+Enter` đi theo đường xem trước riêng.

```text
CommandEvent → simulateCommand(map, robot, input) → { event: StepEvent, path: Cell[] }
CommandEvent[] → simulateSequence(map, robot, inputs) → { robot, results, blocked }
```

- [Mô phỏng](../../src/engine/simulation/movement.ts) thuần TypeScript, không thay đổi đầu vào. `path` chỉ có ô đi qua; rẽ, `move(0)` hoặc bị chặn ngay đều trả mảng rỗng. `reason` chỉ có khi `blocked`: `wall` hoặc `boundary`. Đích không phải vật cản. Lùi giữ hướng; số ô báo cáo luôn không âm.
- [Chuỗi](../../src/engine/simulation/sequence.ts) nối trạng thái cuối của lệnh trước vào đầu lệnh sau và giữ `blocked` dù đã rẽ thành công. Từ chối trộn ID hoặc số bước không phải số nguyên an toàn bằng `RangeError` trước khi phát. Không tạo mảng theo số bước yêu cầu.
- Trình phát công bố từng ô sau 420 ms; rẽ hoặc lệnh không đi được cũng có một nhịp. Giảm chuyển động bỏ nội suy CSS, dùng nhịp 70 ms. Chỉ công bố kết quả khi hết đường của lệnh đó. Dòng sáng thuộc dải mẫu, không trỏ vào code người chơi. `completed` là phát hết, **không phải qua màn**.
- Khi hủy, vô hiệu hóa ID trước khi xóa timer. Lưu các kết quả đã hoàn tất và `interrupted` (lệnh dở dang, vị trí xuất phát và ô cuối đã tới). Không đưa phần đường dự tính vào lịch sử. Đổi bản đồ giữ bộ đếm; rời trang hủy bộ phát. [Kiểm thử](../../tests/player.test.ts) gọi lại callback cũ ngay trong lượt mới và sau khi kết thúc.

## Điểm nối Python trong Sprint 2

Bộ chạy mới cần adapter xác thực thông điệp tại biên worker, không dùng ép kiểu thay kiểm tra khi chạy. Chỉ nhận `move` với số nguyên an toàn và `turn_right` không đối số, kiểm tra `runId`, nguồn, dòng và thứ tự. Giữ dòng do Python phát, không đánh số lại theo danh sách mẫu. Gọi `simulateCommand` cho từng lệnh có ID hợp lệ; nhận `StepEvent` và đường đi hoặc chuyển lỗi đầu vào thành `GameError` với ID, dòng, `kind` và thông báo. `blocked` không phải ngoại lệ. Tách một thứ tự sự kiện khỏi số dòng nếu cùng dòng phát nhiều lệnh. Không cần đổi thuật toán di chuyển. Thực thi Python, giới hạn, dừng và cách ly là việc của Sprint 2.

## Thiết kế gốc S0-06 và luồng đích

Sprint 0 chỉ hiển thị [dữ liệu mẫu](../../src/levels/crystal.ts) theo [kiểu dùng chung](../../src/types/game.ts). Không phân tích hay thực thi nội dung editor. Luồng dưới đây bổ sung cho [kiến trúc tổng thể](../../README.md), chưa phải engine.

## Một nguồn dữ liệu cho hiển thị và chấm màn

1. Editor gửi bản chụp code và phạm vi cần chạy cho bộ điều phối. Bộ điều phối chọn trạng thái xuất phát, cấp `runId` tăng dần, lưu làm `activeRunId` và khóa yêu cầu chạy chồng.
2. Bộ chạy Python tương lai gửi `CommandEvent` theo thứ tự hoặc `GameError`. `line` là dòng trong toàn bộ bản chụp, bắt đầu từ 1, kể cả khi chỉ chạy phần mới. Nút lặp giữ dòng gốc, đổi `source` từ `code` sang `repeat`. Lỗi cú pháp không tạo bước di chuyển.
3. Mô phỏng kiểm tra lệnh rồi ghi `StepEvent` cho từng lệnh, không phải từng khung hình. Ô trên trái là `(col: 1, row: 1)`; cột tăng sang phải, hàng tăng xuống dưới. `before` và `after` là hai ảnh chụp độc lập. `command.steps` giữ dấu; `requested` và `actual` là số ô không âm, cùng bằng 0 khi xoay. Đi lùi không đổi hướng.
4. Renderer đọc `before`, `after` để phát hình; editor tô `line`; Terminal hiện `message`. Validator đọc lịch sử mô phỏng và mục tiêu, không đọc thông báo hay hoạt ảnh. `success` chỉ có nghĩa lệnh thành công, không phải qua màn. Gặp tường vẫn xét lệnh tiếp theo nhưng không công nhận lượt đó. Xem lại không tạo lượt chấm mới.

## Đặt lại và kết quả trả về muộn

Khi dừng, đặt lại hoặc rời phòng, đặt `activeRunId = null` **trước** khi hủy hàng đợi, hoạt ảnh và worker. Không đặt lại bộ đếm ID. Trước mỗi lần cập nhật robot, dòng sáng, Terminal hay kết quả chấm (kể cả callback sau hoạt ảnh), bỏ qua sự kiện nếu `!acceptsResult(activeRunId, event)`. Ví dụ `samples.blocked` được nhận khi ID hiện tại là 2, bị bỏ khi ID là `null` hoặc 3. Kết thúc lượt sau khi xử lý xong hàng đợi thì xóa ID hiện tại.

## Đối chiếu ba mẫu

| Mẫu       | Dòng 1     | Kết quả mong đợi                                                                                                                         |
| --------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `success` | `move(1)`  | Pha lê: từ (2,2) tới (3,2), chưa tới đích.                                                                                               |
| `blocked` | `move(99)` | Ví dụ riêng của Góc rẽ tương lai: nguồn `code`, từ (2,2) tới (5,2), hướng phải, 3/99 ô, `wall` ở (6,2). Không thêm tường này vào Pha lê. |
| `error`   | `move(1`   | `SyntaxError`, tô dòng 1, không đổi vị trí.                                                                                              |

## Ngân sách đề xuất cho Sprint 2

- Sau khi môi trường sẵn sàng, giới hạn mỗi lượt 2 giây chạy code (không tính hoạt ảnh), 1.000 lệnh hoặc bước mô phỏng tích lũy và 8 KiB đầu ra UTF-8. Đếm cả lệnh xoay, lệnh bị chặn; kiểm tra trước khi cấp phát danh sách bước. Vượt bất kỳ ngưỡng nào thì dừng, báo lý do và không chấm đạt.
- Bộ giám sát bên ngoài worker xử lý nút Dừng và hạn thời gian, kể cả khi chương trình không phát lệnh. Hủy worker không phản hồi, khởi tạo môi trường sạch cho lượt tiếp theo.
- Worker chỉ tách luồng. Giới hạn cú pháp và API được phép, cô lập môi trường không có quyền truy cập mạng, tệp người dùng, dữ liệu ứng dụng, DOM hay cầu nối JavaScript tùy ý; kiểm tra kiểu, kích thước và ID của thông điệp ở phía nhận. Chưa mở chạy code không tin cậy khi chưa kiểm chứng các giới hạn này.

## Cấu trúc đã dùng ở Sprint 0

```text
src/
  main.tsx → app/App.tsx → routes/AppRoutes.tsx
  pages/             Home, Play, Showcase (chỉ dev)
  components/ui/     nút, hộp thoại, lựa chọn hỗ trợ, chân trang
  components/game/   bản đồ tĩnh, robot và pha lê
  features/editor/   CodeMirror, chuyển tiếp nội dung, nhận đánh dấu dòng
  levels/            crystal.ts: phòng và sự kiện mẫu
  types/             game.ts: hợp đồng dữ liệu và lọc ID
  styles/            site.css, board.css
public/              signal.svg, images/station.webp
tests/               kiểm thử ứng dụng và editor
```

`App` giữ lựa chọn hỗ trợ và giảm chuyển động; `Play` giữ code, trạng thái mẫu, cửa sổ phụ và lịch sử riêng của phòng. Rời phòng hoặc tải lại sẽ xóa lịch sử. Không phân tích code để chọn trạng thái. Đổi `title` hoặc `mission` trong [crystal.ts](../../src/levels/crystal.ts) để thay nội dung phòng. Ở Sprint 0 chưa có engine. Sprint 1 thêm `engine/simulation/`, `features/game/`, `levels/corner.ts` và bản đồ nhận trạng thái động. `workers/` chưa triển khai.
