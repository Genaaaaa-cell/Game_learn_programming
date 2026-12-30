# Tiêu chí nghiệm thu LOST SIGNAL

## Sprint 0 — giao diện

Đối chiếu [15 đầu việc](../sprints/backlog.md) trên bản cài sạch. Phải vào được phòng với cả hai chế độ, sửa được code, xem trạng thái mẫu và đặt lại đúng [quy ước](../design/flow.md). Chỉ đóng khi đủ bằng chứng P0, đủ ma trận trình duyệt, không còn lỗi chặn; phần hình ảnh P1 chuyển tiếp cần được đồng ý.

## Bản thử hai phòng — 14 ca tương lai

Không dùng kết quả mô phỏng để đánh dấu đạt. Bắt đầu mỗi ca với phiên sạch, đúng phòng và bản đồ chuẩn theo [luật chơi](product.md). P = Pha lê, G = Góc rẽ, C = dùng chung. Ghi phiên bản, môi trường, kết quả thực tế, bằng chứng và lỗi theo mã ca.

| Mã  | Thao tác kiểm tra                       | Kết quả bắt buộc                                                         |
| --- | --------------------------------------- | ------------------------------------------------------------------------ |
| P1  | Ngay từ đầu sửa thành `move(3)`         | Bật điện, đọc được bản ghi và mở cửa ngay.                               |
| P2  | Chạy `move(1)` rồi lặp 2 lần            | Đến pha lê, code vẫn một dòng cũ, cửa đóng. Sửa đúng và chạy lại mới mở. |
| P3  | Chạy 3 dòng `move(1)`                   | Ghi nhận tới đích, yêu cầu rút gọn.                                      |
| P4  | Mở lời giải đầy đủ                      | Đổi bản đồ, chưa qua màn nếu chưa tự áp dụng.                            |
| G1  | Dừng đúng góc, không va tường           | Hiện lệnh rẽ. Chạy thêm dòng chỉ thực hiện phần mới.                     |
| G2  | Dùng `move(99)` rồi rẽ và tới đích      | Robot vẫn rẽ, không được công nhận vì đi thiếu bước.                     |
| G3  | Tới đích nhờ lặp tay, code chưa đủ      | Tự kiểm tra thất bại, thấy lần lặp bị thiếu, không mất hành trình cũ.    |
| G4  | Viết từng dòng đủ cho cả tuyến          | Tự phát lại từ đầu, tua nhanh vẫn qua màn.                               |
| G5  | Đi 2 ô, lùi 1, đi thêm 2 rồi rẽ và đi 2 | Không đổi hướng khi lùi; qua màn vì đi đủ và đúng đích.                  |
| C1  | Sửa hoặc xóa dòng đã chạy               | Đứng yên tới lúc bấm chạy lại; không cộng dồn vị trí cũ.                 |
| C2  | Nhập thiếu ngoặc, sau đó sửa            | Gợi mở đúng chỗ, không tự điền; sửa xong chạy được.                      |
| C3  | Kẹt hai lần, đổi chế độ rồi thử lại     | Chỉ chủ động nhắc ở chế độ đã cho phép. Không mất tiến độ.               |
| C4  | Chạy chương trình không kết thúc        | Dừng được, giao diện phản hồi và có thể chơi tiếp.                       |
| C5  | Bỏ qua dự đoán rồi làm mới lượt thử     | Không chặn kết thúc, người tiếp theo bắt đầu sạch.                       |

**Đạt khi:** toàn bộ ca trên đạt, không còn lỗi chặn tiến độ. Giữ nguyên cùng một phiên bản trong đợt quan sát.

## Kịch bản quan sát 5 người

**Chuẩn bị:** 5 người mới học, chơi riêng trên máy tính, cùng phiên bản, bắt đầu sạch mỗi lượt. Không cho xem tài liệu này. Dùng phiếu ghi chú theo số thứ tự, không cần ghi hình hay lưu nội dung code cá nhân.

**Lời mở đầu:** “Bạn hãy thử điều khiển robot để khám phá trạm. Bạn có thể dùng bất cứ chức năng nào trong game. Mình đang thử xem trò chơi hướng dẫn có dễ hiểu không, không kiểm tra bạn.”

1. Để người chơi tự chọn mức hỗ trợ. Không giải thích con số, chỉ vị trí nút, gợi ý cách rẽ hoặc đọc hộ lời giải.
2. Ghi lại thời điểm họ hiểu ý nghĩa con số, nhận ra lệnh rẽ, phân biệt lặp thủ công và code, cùng những chỗ phải dừng lâu. Ghi riêng lỗi của game.
3. Nếu người chơi muốn dừng, tôn trọng quyết định. Nếu phải trợ giúp để tiếp tục, ghi rõ thời điểm và không tính lượt đó là tự hoàn thành.
4. Sau cảnh kết, hỏi: “Bạn muốn thử gì tiếp theo?” và “Bạn còn thắc mắc gì về trạm?” Không gợi ý đáp án và không bắt buộc trả lời.

| Người | Chế độ | Qua Pha lê | Qua Góc rẽ | Gợi ý đã dùng | Xem lời giải ở phòng nào? | Người quan sát giúp? | Tự hoàn thành? | Chỗ kẹt / ý tưởng tiếp theo |
| ----- | ------ | ---------- | ---------- | ------------- | ------------------------- | -------------------- | -------------- | --------------------------- |
| 01    |        |            |            |               |                           |                      |                |                             |
| 02    |        |            |            |               |                           |                      |                |                             |
| 03    |        |            |            |               |                           |                      |                |                             |
| 04    |        |            |            |               |                           |                      |                |                             |
| 05    |        |            |            |               |                           |                      |                |                             |

**Quyết định:** ít nhất **4/5** tự vượt cả hai phòng, không xem lời giải hoàn chỉnh ở bất cứ phòng nào và không được người tổ chức chỉ cách. Gợi ý từng bước, thẻ lệnh, tua nhanh và xem lại hành trình của chính mình đều hợp lệ. Không lấy mức tò mò, tốc độ hay việc trả lời câu hỏi cuối làm điều kiện. Nếu chưa đạt, sửa chỗ kẹt phổ biến và thử lại với người mới trước khi mở rộng. Đây là tiêu chí để quyết định làm tiếp, không phải kết luận về mọi người học.
