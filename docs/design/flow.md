# LOST SIGNAL — Luồng thao tác

```mermaid
flowchart LR
    A["Trang đầu /"] --> B["Chọn hỗ trợ"] --> C["Giới thiệu"] --> D["Pha lê /play"]
    D --> E["Gợi ý, lỗi, lịch sử hoặc hoàn thành mẫu"] --> D
    D -.-> F["Góc rẽ (tương lai)"] -.-> G["Cảnh kết (tương lai)"]
```

Sprint 0 dừng ở Pha lê. Nét đứt chỉ đường phát triển sau khi có chạy và chấm thật. Bản đồ bên trái, editor và phản hồi bên phải. Các sơ đồ biểu thị bố cục, không yêu cầu nút chuyển sang phòng chưa có.

## Tám phác thảo

```text
01 · Trang đầu
    LOST SIGNAL                Robot nhìn về trạm tối
    Trạm mất liên lạc.         [Bắt đầu chơi]

02 · Chọn mức hỗ trợ
    Bạn muốn chơi thế nào?
    [Gợi ý chủ động]           [Để tôi tự khám phá]
    [Quay lại]                 Có thể đổi trong phòng.

03 · Giới thiệu
    Tín hiệu bị ngắt. Hãy cấp điện cho trạm.
    [Quay lại]                 [Vào phòng Pha lê]

04 · Phòng Pha lê / chờ / đặt lại
    Pha lê · Lấy pha lê        [Đổi chế độ]  [Đặt lại]
    . . . . . .                Python      1  move(1)
    . > . . ◆ .                [Chạy]       [Gợi ý]
    . . . . . .                Mô phỏng — chưa chạy Python
    Chờ [Xem lại hành trình]   Tin nhắn / [Khôi phục code mẫu]

05 · Gợi ý (lớp phụ)
    Bản đồ không đổi           Code đang viết
    Trạng thái trước đó        Số 1 có ý nghĩa gì nhỉ? [Đóng]

06 · Lỗi mẫu
    Bản đồ còn nhìn thấy       Dòng lỗi được đánh dấu
    Robot · Lỗi                [Chạy]  Dấu ( đã có bạn đóng cặp chưa?

07 · Hoàn thành mẫu
    Bản đồ phòng               Code giữ nguyên
    Kết quả minh họa           Không chấm bài. [Đặt lại]

08 · Xem lại hành trình
    Robot [Xem lại hành trình] Dòng nguồn · lệnh · số ô thực đi
    Lịch sử trong phiên        Phân biệt code / lặp tay   [Đóng]
```

`>` là robot nhìn phải, `◆` là pha lê. Lưới 6 × 3, đếm từ 1: hàng 2, cột 2 → 5. Dấu chấm là ô nền; có thể đặt tường ngoài tuyến ba bước. Khi chạy mẫu, đánh dấu dòng đang chạy; khi tạm dừng, giữ dòng và vị trí. Trạng thái bị chặn về sau cần ghi cả số ô yêu cầu và thực đi.

## Quyết định cho bản mẫu

- **Đặt lại** hủy lượt hiện tại, trả robot về vị trí và hướng đầu, bỏ đánh dấu dòng, đóng lớp phụ, về chờ. Giữ code, chế độ hỗ trợ và lịch sử trong phiên. **Khôi phục code mẫu** là thao tác riêng thay nội dung bằng `move(1)`, không tự chạy.
- **Xem lại hành trình** cạnh trạng thái robot. Lịch sử chỉ để xem, không sửa code hoặc thay kết quả. Không gộp lệnh bấm lặp vào code; lưu lượt khám phá riêng với lượt kiểm tra. Phiên mới xóa lịch sử cũ. Sprint 0 chỉ minh họa, không lưu dài hạn.
- Mở rồi đóng gợi ý không thay đổi trạng thái thực thi. Đổi hỗ trợ không xóa tiến độ. Không suy ra đúng/sai từ code khi xem lỗi hay hoàn thành mẫu. Đây là lựa chọn triển khai thử, chưa phải phê duyệt cuối.

## Chuyển trạng thái khi có bộ chạy thật

Bảng mô tả hành vi đích để diễn thử trên giấy, không phải danh sách tính năng đã chạy trong Sprint 0. Cột cuối là nút dùng cho thao tác, không phải nhãn tiếp theo.

| Hiện tại                      | Thao tác                                    | Kết quả                                                             | Nhãn nút            |
| ----------------------------- | ------------------------------------------- | ------------------------------------------------------------------- | ------------------- |
| Chờ                           | Nhập `move(3)` ngay từ đầu và chạy ở Pha lê | Đi 3 ô, bật điện, mở bản ghi và cửa; không chạy lại thừa            | Chạy                |
| Đã chạy, chỉ nối dòng         | Chạy phần mới                               | Tiếp tục từ vị trí hiện tại; giữ dấu dòng cũ                        | Chạy                |
| Đã chạy, code không đổi       | Lặp lệnh hiển thị                           | Thêm bước vào lịch sử, không thêm dòng                              | Lặp lại lệnh cuối   |
| Đã chạy, sửa hoặc xóa dòng cũ | Sửa rồi bấm nút                             | Đứng yên cho tới khi bấm; sau đó về đầu, chạy toàn bộ code mới      | Chạy lại từ đầu     |
| Đang chạy                     | Tạm dừng rồi tiếp tục                       | Giữ con trỏ, không tạo lượt song song                               | Tạm dừng / Tiếp tục |
| Lỗi `move(3` ở lượt đầu       | Sửa ngoặc rồi chạy                          | Chỉ vị trí lỗi, không tự điền; chạy lại sau khi sửa                 | Chạy                |
| Vừa lấy pha lê nhờ lặp        | Rút gọn thành một lệnh rồi chạy lại         | Giữ bản ghi, chỉ mở cửa nếu đạt từ đầu                              | Chạy lại từ đầu     |
| Góc rẽ, tới đích từng dòng    | Kiểm tra tự động                            | Chạy toàn bộ code từ đầu, không tính lặp tay; tua không đổi kết quả | Tua nhanh           |
| Bất kỳ lượt nào               | Hủy lượt                                    | Về chờ, không tự chạy; bỏ kết quả đến muộn                          | Đặt lại             |

**Hai cảnh tương lai:** Góc rẽ giữ editor bên phải, bản đồ trái đi phải 3 ô rồi xuống 2 ô, giới thiệu lệnh rẽ ở góc. Cảnh kết đặt hai hành lang song song phía trên câu hỏi dự đoán, ô trả lời và nút Bỏ qua. Xem [luật chơi](../requirements/product.md) và [14 ca kiểm thử](../requirements/acceptance.md).
