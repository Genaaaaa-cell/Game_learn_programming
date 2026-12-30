# LOST SIGNAL — Yêu cầu sản phẩm

LOST SIGNAL là tên dùng cho bản thử. [Luồng màn hình](../design/flow.md) · [Nghiệm thu](acceptance.md) · [Backlog](../sprints/backlog.md)

## Phạm vi và yêu cầu chức năng

- **Sprint 0:** từ trang đầu chọn hỗ trợ, xem giới thiệu, vào Pha lê, sửa `move(1)` và xem các trạng thái mẫu. Luôn phân biệt **Mô phỏng — chưa chạy Python** với kết quả thật. Chưa thực thi code, di chuyển, chấm bài hay mở cửa theo bài làm.
- **Bản thử hai phòng:** các luật bên dưới là mục tiêu phát triển sau Sprint 0. Cảnh hai robot chỉ hỏi dự đoán.
- **Phần còn lại của chương đầu:** chỉ lập lịch sau đợt thử đạt ngưỡng 4/5. Không thêm tài khoản, lưu bài trên máy chủ hay bảng xếp hạng vào bản thử.

## Yêu cầu phi chức năng

- Kiểm tra Chrome và Edge trên máy tính ở 1280 × 720, 1366 × 768, 1440 × 900 và 1920 × 1080. Nội dung dài cuộn trong vùng riêng, không che bản đồ và nút Chạy.
- Dùng được bằng bàn phím, thấy rõ tiêu điểm. Chữ Việt đủ dấu, trạng thái có chữ hoặc biểu tượng ngoài màu; hướng robot và ranh giới ô dễ nhận biết.
- Không gửi code ra ngoài. Khi tích hợp Python, cô lập khỏi trang, dữ liệu ứng dụng, tệp và mạng; không chỉ dựa vào Web Worker. Giới hạn thời gian, bước và đầu ra; cho dừng, khởi tạo lại, bỏ kết quả từ lượt cũ và báo lỗi tải bộ chạy.

## Quyết định còn mở

- Trước khi chạy thật: chọn bộ chạy, tập con Python, cách cô lập và kiểm chứng hạn mức trên máy đích.
- Trước khi thử với người mới: chốt hai bản đồ biến thể, kiểm tra lời giải cũ không tự qua được và chọn nơi phát hành bản thử riêng.
- Tên phát hành và hình nhận diện cuối cùng chưa chốt. Quy ước đặt lại và vị trí lịch sử trong bản mẫu xem tài liệu luồng; không coi là phê duyệt sản phẩm cuối.

Người chơi lập trình một robot khám phá trạm nghiên cứu mất liên lạc. Mỗi lệnh Python tạo ra thay đổi nhìn thấy được. Người chơi thử, quan sát, dự đoán và tự sửa chương trình thay vì xem lời giải rồi chép lại.

**Câu hỏi cần kiểm chứng:** Người chưa học Python có thể tự khám phá ý nghĩa tham số và thứ tự câu lệnh qua hai căn phòng không?

## 1. Phạm vi bản thử

- Web trên máy tính, tiếng Việt, dành cho người mới ở nhiều độ tuổi. Giọng kể tò mò, không quá trẻ con. Dùng Python thật với các hàm do trò chơi cung cấp, không giới thiệu chúng như hàm mặc định của Python.
- Hai phòng chơi được: **Pha lê** và **Góc rẽ**. Kết thúc bằng cảnh hai robot chờ lệnh và một câu hỏi mở. Chưa cần lập trình màn `if` để thử nghiệm.
- Góc nhìn 2D từ trên xuống, ô sàn dễ đếm, robot có hướng nhìn rõ, hành lang tối và đèn dẫn đường. Cấp điện làm sáng phòng và hé lộ đường đi tiếp.
- Bản đồ bên trái, ô Python bên phải, tin nhắn và kết quả bên dưới ô code. Phân biệt nút chạy, gợi ý, xem lại hành trình và chạy lại từ đầu.
- **Đề xuất giới hạn:** chưa cần tài khoản, máy chủ lưu bài, bảng xếp hạng hoặc bộ sưu tập vật phẩm. Không phụ thuộc vào dự án ứng dụng Windows.

## 2. Luật chạy chương trình

| Tình huống                  | Hành vi quan sát được                                                                                                         |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Lần đầu bấm Chạy            | Chạy code từ điểm xuất phát. Tô sáng dòng đang chạy và đánh dấu dòng đã chạy.                                                 |
| Viết thêm dòng mới          | Chỉ chạy phần mới từ vị trí hiện tại.                                                                                         |
| Không sửa gì                | Nút đổi thành **Lặp lại lệnh cuối**, hiện rõ lệnh sắp chạy. Không tự thêm dòng vào code.                                      |
| Sửa hoặc xóa dòng đã chạy   | Robot giữ nguyên vị trí. Nút đổi thành **Chạy lại từ đầu**. Khi bấm, đặt lại vị trí, hướng và chạy toàn bộ bản code mới.      |
| Xem lại hành trình          | Tái hiện từng bước, tô sáng dòng tương ứng, đánh dấu các lần lặp thủ công chưa có trong code. Xem lại không thay đổi kết quả. |
| `move(n)`                   | Đi n ô theo hướng hiện tại. `move(-1)` lùi một ô, không đổi hướng.                                                            |
| `turn_right()`              | Xoay phải 90° tại chỗ.                                                                                                        |
| Lệnh đi xa hơn khoảng trống | Dừng sát tường, ghi nhận số ô đi được rồi thực hiện lệnh kế tiếp. Cho phép khi khám phá, không hợp lệ khi xét qua màn.        |
| Lỗi cú pháp                 | Chỉ đúng vị trí lỗi và đặt câu hỏi. Ví dụ với `move(3` hỏi “Dấu ( đã có bạn đóng cặp chưa?”. Không tự sửa.                    |

**Phân biệt khám phá và qua màn.** Chạm đích trong khi thử lệnh chưa đủ để mở cửa. Chương trình phải đưa robot từ điểm xuất phát tới đích trong một lần chạy, không dựa vào nút lặp thủ công hay để tường chặn bớt bước. Đi quá rồi lùi lại trên đường trống vẫn hợp lệ. Chỉ bắt rút gọn ở màn dạy kỹ năng đó. Chấm theo hành vi, không so khớp nguyên văn với đáp án mẫu.

## 3. Phòng 1 — Pha lê

**Mục tiêu:** tự hiểu con số trong `move()` điều khiển quãng đường. Robot nhìn thẳng về viên pha lê cách 3 ô. Trong ô code đã có `move(1)`. Không giải thích tham số ngay.

1. Cho thử chạy. Người chơi có thể sửa số hoặc lặp lệnh từ vị trí vừa dừng.
2. Khi lấy được pha lê, điện bật và màn hình hiện bản ghi: **“Liên lạc đã bị ngắt bằng tay. Nguồn thao tác: bên trong trạm.”** Danh tính và động cơ chưa được tiết lộ.
3. Nếu đã tự viết `move(3)` và chạy thành công từ đầu, mở cửa ngay. Không kiểm tra lại điều đã chứng minh được.
4. Nếu đi bằng 3 lần bấm hoặc 3 dòng `move(1)`, ghi nhận đã lấy pha lê nhưng cửa vẫn đóng. Hiện: **“Từ điểm xuất phát, đến pha lê bằng một dòng lệnh.”** Người chơi tự sửa và bấm chạy lại. Bản ghi không biến mất.
5. Gợi ý đầu: “Số 1 trong `move(1)` có ý nghĩa gì nhỉ?” Tiếp theo: “Thử đếm số ô từ điểm xuất phát đến pha lê.” Lời giải đầy đủ là bước riêng, không tự mở.

**Quy tắc đề xuất để tránh hiểu nhầm:** một dòng ở phòng này nghĩa là một lệnh di chuyển đủ quãng đường, không phải nhiều lệnh ghép bằng dấu chấm phẩy.

## 4. Phòng 2 — Góc rẽ

**Mục tiêu:** tự ghép các lệnh theo thứ tự. Bố cục thử: robot quay sang phải màn hình, đi 3 ô tới góc, rồi cần quay xuống và đi 2 ô tới trạm cấp điện. Phía trước góc là tường.

- Cho người chơi tự thử trước. Ngay khi robot đứng sát tường và không thể đi thẳng, bảng điều khiển bật sáng và giới thiệu `turn_right()` là xoay phải tại chỗ. Không cần đâm vào tường. Không đưa sẵn cả tuyến.
- Khi đến đích bằng từng dòng, game **tự phát lại toàn bộ chương trình** từ đầu, cho phép tua nhanh. Nếu vừa chạy đúng trọn chương trình từ đầu, không cần phát lại lần nữa.
- Nếu code thiếu các lần lặp thủ công, cho xem hành trình khám phá với dấu đánh dấu lần lặp và để người chơi tự bổ sung. Nếu thừa bước do bị tường chặn, chỉ ra số bước thực tế. Không ép tìm đường ngắn nhất.
- Khi xác minh đạt, bật điện và mở cảnh kết. Tuyến tham chiếu nội bộ: `move(3)` → `turn_right()` → `move(2)`. Không hiển thị sẵn cho người thử.

**Cảnh kết:** hai hành lang cạnh nhau, một bên có tường chắn. Robot thứ hai bật sáng. Cả hai báo “Đang chờ lệnh”. Hỏi: **“Nếu cả hai robot dùng chung một chương trình, làm sao để chỉ robot gặp tường rẽ phải?”** Có ô viết ý tưởng bằng lời và nút bỏ qua. Không đòi cú pháp, không chấm điểm, không bắt gửi dữ liệu.

## 5. Gợi ý và lời giải

- **Gợi ý chủ động:** sau hai lần liên tiếp mắc cùng lỗi hoặc kẹt cùng chỗ, hỏi một câu gợi mở. Không ngắt khi người chơi thử hướng mới hoặc vẫn di chuyển có tiến triển.
- **Để tôi tự khám phá:** không tự bật gợi ý. Cả hai chế độ đều có nút xin gợi ý, đổi chế độ không mất tiến độ. Phản hồi trực tiếp về hành động và thẻ lệnh mới vẫn hiện ở cả hai chế độ.
- Khi hết gợi ý, cho chọn **Xem lời giải hoàn chỉnh**. Minh họa từng dòng rồi đổi nhẹ bản đồ để người chơi tự áp dụng trước khi qua màn. Ví dụ đổi quãng đường từ 3 thành 5 ô hoặc đổi chiều dài đoạn sau góc. Không coi người xem lời giải là thất bại trong game; chỉ ghi nhận riêng khi đánh giá khả năng tự học.

## 6. Chương đầu sau bản thử

Các mục sau thuộc hướng phát triển đã thống nhất, **không nằm trong hai phòng thử nghiệm**.

| Khu vực                  | Trải nghiệm cần giữ                                                                                                                                                                                                                                                                                                                                             |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hai robot — `if`, `else` | Cùng code chạy trên hai bản đồ. Ban đầu hai nhánh bị đảo. Giữ ô code bên phải, mở rộng phía trái. Mỗi robot có màu và ký hiệu riêng bên cạnh dòng đang thực hiện. Lần đầu rẽ nhánh, dừng ở `True` và `False`, mời đoán hành động, không trừ điểm. Nếu đoán sai, tua lại và giải thích theo từng dòng. Cho phép sửa bằng `not` và phát lại lúc điều kiện bị đảo. |
| Cầu thang — `for`        | Sau bậc đầu, khoanh nhóm lệnh và cho “Lặp lại nhóm này”. Sau vài lượt hỏi cách để Python tự lặp. Cho thử `for i in range(2):`. Ghi nhận lên đỉnh bằng sao chép nhưng cần dùng vòng lặp thực sự để leo đủ 6 bậc trước khi mở cửa.                                                                                                                                |
| Mê cung tổng hợp         | Ô code trống, cho xem lại hai bài tự viết. Dùng `for` và `if` trên hai mê cung khác nhau. Một robot đến đích ở lượt 6, robot kia cần 8 lượt. Không tự dừng robot; tua lại lúc đi quá, gợi ý lần lượt `at_goal()` và `break`.                                                                                                                                    |
| Phòng phụ                | Bản ghi manh mối gắn △ với 3 và ○ với 7. Mã trực tiếp `unlock("37")` mở cửa. Két bên trong đổi giá trị mỗi lần chạy để khuyến khích `unlock(triangle + circle)`. Bảng thử cho dự đoán rồi bật/tắt ngoặc kép để phân biệt ghép chuỗi và cộng số. Nhật ký cho thấy robot từng nhận `move(3)` sau khi trạm mất liên lạc.                                           |
| Cuối chương              | Nữ kỹ sư đã cắt liên lạc để ngăn tín hiệu lạ điều khiển robot. Robot hỏi: “Bạn là người vừa gõ những lệnh đó à?” Người chơi dùng `print("...")` để trả lời. Robot đáp: “Vậy ai đã gửi những lệnh trước khi bạn đến?” Chưa tiết lộ người chơi là ai.                                                                                                             |

Đường chính mở kỹ năng mới. Phòng phụ không chặn tiến độ và không giữ manh mối bắt buộc để hiểu kết thúc.
